import { focusTextField } from './text-focus.ts';
/**
 * De begrippenlijst, het scherm per begrip, de zoekfunctie en het uitlegvel dat opent als je op een woord tikt.
 * De rekenkern (welke begrippen waar staan, zoeken) staat in begrippen-core.ts.
 */
import { didYouMean, fold, newChips, pathLessons, priorTerms, related, search, searchIndexOf, searchItems, snippet, termMap, zoekBreed, zonderVulwoorden, type HitKind, type Hit, type SearchItem, type TermMap } from './begrippen-core.ts';
import { highlight } from './zoek-core.ts';
import { zoekPlekken } from './zoek-plekken.ts';
import { ONDERWERPEN } from './content/onderwerpen.ts';
import buddyConfig from './buddy-config.json' with { type: 'json' };
import { ZONDER_DIENSTEN } from './pakket.ts';
import { libraryBase, type LibItem } from './bibliotheek-index.ts';
import { verderKijken, verderLessen } from './verder-kijken.ts';
import { lessonTerms, ROUTE_TERMS_MAX, routeNewTerms, termSpots, termVerder, type TermSpot, type TermSpots } from './begrippen-plekken.ts';
import { VAKTERMEN } from './content/vaktermen.ts';
import { TERM_MODULE } from './content/term-links.ts';
import { chipById } from './content/chips.ts';
import { chipLayers, chipLessonCard, chipPinout, chipShort, pinText } from './chip-view.ts';
import type { Lesson } from './content/types.ts';
import { lang, t } from './i18n.ts';
import { blader, standVan, zetStand } from './blader.ts';
import { itemThumb } from './pages.ts';
import { icon } from './icons.ts';
import { alsUitstap, anderPad } from './uitstapjes.ts';
import { kruimelTekst, thuisVan } from './les-plek.ts';
import { artThumb, termArt, termSvg } from './term-art.ts';
import { buildThumb, codeThumb, kijkThumb } from './item-art.ts';
import { LEVELS, levelIcon } from './levels.ts';
import { $, C, icon as pathIcon, linkTerms, view } from './shared.ts';
import { les } from './les-laden.ts';
import { activeRouteSlugs, homeOf, kijkLesson, pathOfLesson } from './paths.ts';
import { esc } from './html.ts';

const modules = () => les().theory.theoryParts().flatMap((p) => p.modules);
let mapCache: TermMap | null = null, itemCache: SearchItem[] | null = null, itemLessen: LibItem[] | null = null;
const map = (): TermMap => (mapCache ??= termMap(C, modules(), lang));
/** Alles wat je kunt zoeken, met alle lessen uit de bibliotheek. Komen er lessen van een organisatie bij, dan bouwt hij de lijst opnieuw. */
const items = (): SearchItem[] => {
  const lessen = libraryBase(C);
  if (!itemCache || itemLessen !== lessen) { itemCache = [...searchItems(C, modules(), lang, lessen, les().kijkTerms), ...zoekPlekken(C)]; itemLessen = lessen; }
  return itemCache;
};
let spotCache: TermSpots | null = null;
/** Waar elk begrip staat in alle lessen, ook de kijk- en programmeerlessen. Rekent Schakel uit de lessen zelf uit. */
const spots = (): TermSpots => (spotCache ??= termSpots(C, modules(), lang, map(), les().kijkTerms));

/** Waar een les staat, zoals boven de titel van de les: pad › hoofdstuk. */
const plekVan = (slug: string): string => { const th = thuisVan(C, slug); return th ? kruimelTekst(th) : ''; };
const lessonLink = (L: Lesson, cls = 'term-les'): string => '<a class="' + cls + '" href="#les-' + L.id + '">' + icon('wrench') + L.title + '</a>';
/** Het labeltje Met vakwoorden of Technisch: hetzelfde icoon als op het niveauknopje in de les. */
const levelTag = (S: TermSpot): string => (S.level ? '<span class="term-lvl lvl-' + S.level + '">' + levelIcon(S.level) + LEVELS.find((x) => x.key === S.level)!.short + '</span>' : '');
/** Het plaatje van een les: dezelfde tekening als op de padpagina. */
const spotThumb = (S: TermSpot): string => { const fb = pathIcon(S.icon ?? 'story'); return S.lesson ? buildThumb(S.lesson) : S.code ? codeThumb(S.code, fb) : kijkThumb(S.slug, fb); };
/** Een les als rij: plaatje, lesnaam met hoofdstuk eronder, en rechts het niveaulabel. */
const spotRow = (S: TermSpot, main = false): string => '<a class="term-row' + (main ? ' main' : '') + '" href="' + S.href + '">' + spotThumb(S) +
  '<span class="term-row-text"><b>' + S.title + '</b><small>' + (plekVan(S.slug) || S.chapter || '') + '</small></span>' + levelTag(S) + '</a>';
/** Een les in een zin: alleen de naam, met het niveaulabel erachter. */
const spotLink = (S: TermSpot): string => '<a class="term-les" href="' + S.href + '">' + icon(S.lesson ? 'wrench' : S.code ? 'board' : 'eye') + S.title + '</a>' + levelTag(S);
/** Het beeld op een begriptegel: de tekening van het begrip, anders het icoon van het hoofdstuk waar je het leert. */
function tileArt(id: string): string {
  const svg = termSvg(id);
  if (svg) return '<span class="term-tile-art">' + artThumb(svg) + '</span>';
  if (chipById(id)) return '<span class="term-tile-art ic-only">' + icon('chip') + '</span>';
  const pic = pathIcon(spots().home.get(id)?.icon ?? ''), empty = pathIcon('');
  return '<span class="term-tile-art ic-only">' + (pic !== empty ? pic : icon('book')) + '</span>';
}
/** Hooguit zoveel lessen onder Hier kom je het weer tegen, zodat de pagina kort blijft. */
const MAX_SEEN = 12;
/** De beginletter voor de index. Begint een begrip met een cijfer, dan staat het onder #. */
const letterOf = (id: string): string => { const c = fold(C.glossary[id].t).charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : '#'; };
const sortedTerms = (): string[] => Object.keys(C.glossary).sort((a, b) => fold(C.glossary[a].t).localeCompare(fold(C.glossary[b].t), lang));

function termTile(id: string, withText = false): string {
  const g = C.glossary[id];
  return '<a class="term-tile" href="#begrip-' + id + '">' + tileArt(id) + '<span class="term-tile-text"><b>' + g.t + '</b>' + (g.kid ? '<small>' + g.kid + '</small>' : '') + (withText ? '<span>' + g.s + '</span>' : '') + '</span></a>';
}
function searchBox(value: string, placeholder: string): string {
  return '<form class="search-box" role="search" data-search>' + icon('search') + '<label class="sr" for="q">' + t('Zoeken') + '</label><input class="search" id="q" type="search" enterkeyhint="search" placeholder="' + placeholder + '" autocomplete="off" value="' + esc(value) + '"></form>';
}

/** Een stukje tekst met de gevonden woorden opgelicht, ook als ze anders geschreven of verkeerd getikt zijn. */
const marked = (text: string, q: string): string => highlight(text, q, lang).map((p) => (p.hit ? '<mark>' + esc(p.text) + '</mark>' : esc(p.text))).join('');
/** Bedoelde je …? met een link naar dezelfde zoekopdracht goed geschreven. */
const suggestLink = (fixed: string): string => '<p class="search-fix">' + t('Bedoelde je') + ' <a href="#zoeken?q=' + encodeURIComponent(fixed) + '">' + esc(fixed) + '</a>?</p>';

/* ================= De index: A tot Z ================= */
let letter = '';
export function renderGlossary(): void {
  const ids = sortedTerms(), letters = [...new Set(ids.map(letterOf))];
  view.innerHTML = '<section class="stack"><h1>' + t('Begrippen') + '</h1><p class="lead">' + t('Elk woord in gewone taal, met waar je het leert en waar het mee samenhangt.') + '</p>' +
    searchBox('', t('Zoek een woord, bijvoorbeeld stroomrem')) +
    '<a class="link bron-link" href="#bronnen">' + icon('book') + t('Alle bronnen') + '</a>' +
    '<nav class="letters" aria-label="' + t('Beginletter') + '"><button type="button" data-letter="" aria-pressed="' + (letter === '') + '">' + t('Alle') + '</button>' +
    '<button type="button" data-letter="chips" aria-pressed="' + (letter === 'chips') + '">' + icon('chip') + t('Blokjes') + '</button>' +
    letters.map((l) => '<button type="button" data-letter="' + l + '" aria-pressed="' + (letter === l) + '">' + l + '</button>').join('') + '</nav>' +
    '<div id="glist"></div><p class="note" id="gmore"></p></section>';
  const input = $<HTMLInputElement>('#q');
  const draw = (begin = true): void => {
    const q = input.value.trim();
    const shown = q ? search(items(), q, lang).filter((h) => h.kind === 'begrip').map((h) => h.key)
      : ids.filter((id) => !letter || (letter === 'chips' ? !!chipById(id) : letterOf(id) === letter));
    const fixed = q && !shown.length ? didYouMean(items(), q, lang) : null;
    if (shown.length) blader($('#glist'), 'begrippen', shown, (deel) => '<div class="term-grid">' + deel.map((id) => termTile(id)).join('') + '</div>', { per: { smal: 6, midden: 12, breed: 20 }, begin });
    else $('#glist').innerHTML = '<p class="note">' + t('Dit woord staat er nog niet in. Probeer een ander woord.') + '</p>' + (fixed ? suggestLink(fixed) : '');
    $('#gmore').innerHTML = q ? '<a href="#zoeken?q=' + encodeURIComponent(input.value.trim()) + '">' + icon('search') + t('Zoek ook in lessen, theorie en onderdelen') + '</a>' : '';
    view.querySelectorAll<HTMLElement>('[data-letter]').forEach((b) => b.setAttribute('aria-pressed', String(!q && b.dataset.letter === letter)));
  };
  input.oninput = () => draw();
  $<HTMLFormElement>('[data-search]').onsubmit = (e) => { e.preventDefault(); if (input.value.trim()) location.hash = '#zoeken?q=' + encodeURIComponent(input.value.trim()); };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-letter]');
    if (!b) return;
    letter = b.dataset.letter!; input.value = ''; draw();
  };
  draw(false);
}

/* ================= Eén begrip ================= */
type TermTab = 'uitleg' | 'binnen' | 'lessen' | 'samen';

/** Een les waarin je (een deel van) een chip zelf bouwt: een bouwles of een kijkles uit Nog dieper. */
function buildLink(slug: string): string {
  const L = C.lessons.find((l) => l.slug === slug);
  if (L) return lessonLink(L);
  const d = slug.startsWith('diep-') ? kijkLesson(slug) : undefined;
  return d ? '<a class="term-les" href="#' + d.slug + '">' + icon('eye') + d.title[lang === 'en' ? 1 : 0] + '</a>' : '';
}
export function renderTerm(id: string): void {
  const g = C.glossary[id];
  if (!g) { location.replace('#begrippen'); return; }
  const chip = chipById(id);
  const sp = spots(), home = sp.home.get(id), seen = (sp.all.get(id) ?? []).filter((S) => S.slug !== home?.slug), rel = related(id, C.glossary);
  const mod = TERM_MODULE[id] ? modules().find((x) => x.slug === TERM_MODULE[id]) : undefined;
  const ids = sortedTerms(), at = ids.indexOf(id), prev = ids[at - 1], next = ids[at + 1];
  let tab: TermTab = 'uitleg';
  const panel = (): string => {
    if (tab === 'lessen') return (home ? '<h2>' + t('Hier leer je het') + '</h2>' + spotRow(home, true) +
      (home.level ? '<p class="note">' + t('Het staat in de uitleg bij dit niveau. Kies het bovenin de les.') + '</p>' : '') : '') +
      (seen.length ? '<h2>' + t('Hier kom je het weer tegen') + '</h2><div class="term-lessons">' + seen.slice(0, MAX_SEEN).map((S) => spotRow(S)).join('') + '</div>' +
        (seen.length > MAX_SEEN ? '<p class="note">' + t('En nog in ') + (seen.length - MAX_SEEN) + t(' andere lessen.') + '</p>' : '') : '') +
      (mod ? '<h2>' + t('Theorie met proefjes') + '</h2><a class="term-les" href="#theorie-' + mod.slug + '">' + icon('book') + mod.title + '</a>' : '');
    if (tab === 'binnen' && chip) return linkTerms('<p class="lead">' + chip[lang].inside + '</p><h2>' + t('Laag voor laag') + '</h2>' + chipLayers(chip) +
      '<h2>' + t('Bouw hem zelf') + '</h2>' + (chip.build.length ? '<div class="term-lessons">' + chip.build.map(buildLink).join('') + '</div>' : '<p class="note">' + t('De bouwles voor dit blokje komt eraan.') + '</p>') +
      '<h2>' + t('Hoe een chip gemaakt wordt') + '</h2>' + buildLink('diep-zo-maak-je-een-chip'), [id]);
    if (tab === 'samen') return rel.length ? '<p class="note">' + t('Deze begrippen horen erbij. Tik erop voor hun eigen uitleg.') + '</p><div class="term-grid">' + rel.map((r) => termTile(r, true)).join('') + '</div>' : '<p class="note">' + t('Nog geen verwante begrippen.') + '</p>';
    if (chip) return linkTerms('<p class="lead">' + g.s + '</p><p>' + g.x + '</p><h2>' + t('De pootjes') + '</h2><div class="chip-split"><p>' + pinText(chip[lang].pins) + '</p>' + chipPinout(chip) + '</div>' +
      '<button class="btn" type="button" data-tab="binnen">' + icon('cube') + t('Van binnen') + '</button>', [id]);
    return termArt(id) + linkTerms('<p class="lead">' + g.s + '</p><h2>' + t('Hoe het precies zit') + '</h2><p>' + g.x + '</p>' +
      (mod ? '<h2>' + t('Uitgebreide uitleg') + '</h2><ol class="term-cards">' + mod.cards.map((c) => '<li><b>' + c.h + '</b> ' + c.p + '</li>').join('') + '</ol>' +
        '<a class="btn" href="#theorie-' + mod.slug + '">' + icon('book') + t('Probeer het met proefjes') + '</a>' : ''), [id]);
  };
  const tabs: [TermTab, string][] = [['uitleg', icon('book') + t('Uitleg')], ...(chip ? [['binnen', icon('cube') + t('Van binnen')] as [TermTab, string]] : []), ['lessen', icon('list') + t('In de lessen')], ['samen', icon('share') + t('Hangt samen met')]];
  view.innerHTML = '<section class="stack term-page"><a class="back" href="#begrippen">' + t('← Begrippen') + '</a><p class="kicker">' + (chip ? t('Blokje') : t('Begrip')) + '</p><h1>' + g.t + '</h1>' +
    (g.kid ? '<p class="note">' + kidLabel(id) + '<b>' + g.kid + '</b></p>' : '') +
    (home ? '<p class="note">' + t('Eerst uitgelegd in ') + spotLink(home) + '</p>' : '') +
    '<div class="term-tabs" role="tablist">' + tabs.map(([k, label]) => '<button type="button" role="tab" data-tab="' + k + '" aria-selected="' + (k === tab) + '">' + label + '</button>').join('') + '</div>' +
    '<div class="card stack" id="tpanel" role="tabpanel"></div>' +
    (verderLessen(termVerder(spots(), id, C, lang, (slug) => homeOf(C, slug)?.item.goal ?? '')) || (home ? verderKijken(home.slug) : '')) +
    /* De naam van het vorige en volgende begrip staat als gewone tekst boven de knop, zodat een lange naam niet uit de knop loopt. */
    '<nav class="term-nav">' + (prev ? '<div class="term-step"><span class="note">' + C.glossary[prev].t + '</span><a class="btn" href="#begrip-' + prev + '">' + icon('back') + t('Vorige') + '</a></div>' : '<span></span>') +
    (next ? '<div class="term-step next"><span class="note">' + C.glossary[next].t + '</span><a class="btn" href="#begrip-' + next + '">' + t('Volgende') + icon('next') + '</a></div>' : '') + '</nav></section>';
  const draw = (): void => {
    $('#tpanel').innerHTML = panel();
    view.querySelectorAll<HTMLElement>('[role="tab"][data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tab]');
    if (b) { tab = b.dataset.tab as TermTab; draw(); window.scrollTo({ top: 0 }); }
  };
  draw();
}

/* ================= Zoeken ================= */
const HIT_ICON: Record<HitKind, string> = { les: 'eye', pad: 'map', lab: 'wrench', begrip: 'book', theorie: 'book', onderdeel: 'chip' };
const GROUPS: [HitKind, () => string][] = [['les', () => t('Lessen')], ['pad', () => t('Paden en hoofdstukken')], ['lab', () => t('Zelf proberen')], ['begrip', () => t('Begrippen')], ['theorie', () => t('Theorie')], ['onderdeel', () => t('Onderdelen')]];
/** Past niet elk woord, dan zeggen we dat erbij. */
const nietAlles = (): string => '<p class="note">' + t('Niet alle woorden passen samen. Dit komt in de buurt.') + '</p>';
/** De lessen die bij een zoekvraag in gewone taal passen, de beste eerst. Wacht eerst op loadBouwLessen(). */
export const zoekLessen = (q: string): string[] => zoekBreed(items(), q, lang).hits.filter((h) => h.kind === 'les').map((h) => h.key);
/** Niets gevonden is geen eindpunt: kies een onderwerp of vraag het Sam. */
const nietsGevonden = (): string => '<p class="note">' + t('Niets gevonden. Probeer een ander of korter woord, of kies een onderwerp.') + '</p><div class="row chips">' +
  ONDERWERPEN.map((o) => '<a class="pill term-chip" href="#onderwerp-' + o.key + '">' + o.title[lang === 'en' ? 1 : 0] + '</a>').join('') + '</div>' +
  '<div class="row">' + (buddyConfig.url && !ZONDER_DIENSTEN ? '<a class="btn" href="#chat">' + icon('question') + t('Vraag het Sam') + '</a>' : '') + '<a class="btn" href="#begrippen">' + icon('book') + t('Alle begrippen') + '</a></div>';
export function renderSearch(): void {
  const q0 = decodeURIComponent(/[?&]q=([^&]*)/.exec(location.hash)?.[1] ?? '');
  view.innerHTML = '<section class="stack"><h1>' + t('Zoeken') + '</h1>' + searchBox(q0, t('Wat wil je weten?')) + '<div id="sresults" class="stack" aria-live="polite"></div></section>';
  const input = $<HTMLInputElement>('#q');
  const draw = (): void => {
    const q = input.value.trim();
    if (!q) { $('#sresults').innerHTML = '<p class="note">' + t('Zoek in gewone woorden, bijvoorbeeld hoe werkt wifi. Je vindt er alle lessen en begrippen mee, ook zonder internet. Een tikfout mag.') + '</p>'; return; }
    const { hits, precies } = zoekBreed(items(), q, lang), licht = zonderVulwoorden(q, lang);
    /* Alleen een voorstel als niets precies past: bij geen treffer, of als alles via een tikfout gevonden is. */
    const fixed = !hits.length || hits.every((h) => h.how === 'vergevend') ? didYouMean(items(), q, lang) : null;
    if (!hits.length) { $('#sresults').innerHTML = (fixed ? suggestLink(fixed) : '') + nietsGevonden(); return; }
    /* Per soort een tab, en daarbinnen steeds evenveel treffers met hun plaatje: geen lange pagina. */
    const beeld = (h: Hit): string => {
      if (h.kind === 'begrip') return tileArt(h.key);
      const les = h.kind === 'les' ? homeOf(C, h.key) : undefined;
      return les ? itemThumb(les.path, les.item) : '<span class="term-tile-art ic-only">' + icon(HIT_ICON[h.kind]) + '</span>';
    };
    const treffer = (h: Hit): string => '<li><a class="hit" href="' + h.href + '">' + beeld(h) + '<span class="hit-t"><b>' + h.title + '</b>' + (h.kind === 'les' && plekVan(h.key) ? '<small>' + plekVan(h.key) + '</small>' : h.sub ? '<small>' + h.sub + '</small>' : '') + '<span>' + marked(snippet(h.kind === 'begrip' ? C.glossary[h.key].s : h.body, licht, 110, lang), licht) + '</span></span></a></li>';
    const soorten = GROUPS.map(([kind, name]) => ({ kind, name: name(), list: hits.filter((h) => h.kind === kind) })).filter((x) => x.list.length);
    const wil = standVan<string>('zoeksoort', ''), nu = soorten.find((x) => x.kind === wil) ?? soorten[0];
    $('#sresults').innerHTML = (fixed ? suggestLink(fixed) : '') + (precies ? '' : nietAlles()) + '<div class="row chips search-soorten" role="group" aria-label="' + t('Soort') + '">' +
      soorten.map((x) => '<button type="button" class="chip" data-soort="' + x.kind + '" aria-pressed="' + (x === nu) + '">' + x.name + ' <small>' + x.list.length + '</small></button>').join('') + '</div><div id="streffers"></div>';
    blader($('#streffers'), 'treffers-' + nu.kind, nu.list, (deel) => '<ol class="hits">' + deel.map(treffer).join('') + '</ol>', { per: { smal: 5, midden: 8, breed: 10 } });
  };
  input.oninput = () => { history.replaceState(null, '', '#zoeken' + (input.value.trim() ? '?q=' + encodeURIComponent(input.value.trim()) : '')); draw(); };
  $<HTMLFormElement>('[data-search]').onsubmit = (e) => { e.preventDefault(); input.blur(); };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-soort]');
    if (!b) return;
    zetStand('zoeksoort', b.dataset.soort); draw();
    view.querySelector<HTMLElement>('[data-soort="' + b.dataset.soort + '"]')?.focus({ preventScroll: true });
  };
  draw();
  /* De zoekindex alvast bouwen terwijl je nog niets typt, zodat de eerste letter meteen resultaat geeft. */
  if (!q0) { setTimeout(() => searchIndexOf(items(), lang), 50); focusTextField(input, view.querySelector('h1')); }
}

/** Bij een vakterm is het gewone woord een korte omschrijving, geen naam die de lessen gebruiken. */
const kidLabel = (id: string): string => (VAKTERMEN[id] ? t('In gewone woorden: ') : t('In de lessen noemen we dit: '));

/* ================= Het uitlegvel ================= */
/** Waar een begrip wordt uitgelegd. Staat die les in een ander pad, dan is het een uitstapje met de weg terug naar je les. */
function homeRow(home: TermSpot): string {
  const other = anderPad(home.slug);
  return other ? '<p class="note">' + t('Dieper in ') + other.title + ':</p>' + alsUitstap(spotRow(home)) : '<p class="note">' + t('Uitgelegd in deze les:') + '</p>' + spotRow(home);
}
/** Vult het uitlegvel voor een begrip: uitleg, waar je het leerde, verwante begrippen en de weg naar het hele verhaal. */
export function termSheet(id: string): string {
  const g = C.glossary[id], home = spots().home.get(id), here = home?.href === location.hash || (!!home && location.hash.startsWith(home.href + '/'));
  const rel = related(id, C.glossary).slice(0, 6);
  return '<p class="note">' + t('Zo heet het echt') + '</p><h2 id="sheet-title">' + g.t + '</h2>' +
    (g.kid ? '<p class="note">' + kidLabel(id) + g.kid + '.</p>' : '') +
    termArt(id, true) + linkTerms('<p>' + g.s + '</p><p class="x">' + g.x + '</p>', [id]) +
    (home && !here ? homeRow(home) : home ? '<p class="note">' + t('Dit leer je in deze les.') + '</p>' : '') +
    (rel.length ? '<div class="sheet-rel"><b>' + t('Hangt samen met') + '</b><div class="row chips">' + rel.map((r) => '<button class="pill term-chip" type="button" data-term="' + r + '">' + C.glossary[r].t + '</button>').join('') + '</div></div>' : '') +
    '<div class="row"><a class="btn" id="sheet-learn" href="#begrip-' + id + '">' + icon('book') + t('Alles over ') + g.t + '</a><button class="btn primary" id="sheet-close" type="button">' + t('Sluiten') + '</button></div>';
}

/* ================= Begrip opzoeken in de les ================= */
/** Begrippen als knopjes: tik er een aan voor het uitlegvel. */
const termChips = (ids: string[]): string => '<div class="row chips">' + ids.map((id) => '<button class="pill term-chip" type="button" data-term="' + id + '">' + C.glossary[id].t + '</button>').join('') + '</div>';

/** Begrippen waarvan de naam of een schrijfwijze bij het zoekwoord past, ook met een tikfout. De beste eerst, hooguit twaalf. */
export function matchTerms(query: string): string[] {
  return search(items(), query, lang).filter((h) => h.kind === 'begrip' && h.inName).map((h) => h.key).slice(0, 12);
}

/**
 * Het boekje bovenin een les: de begrippen op dit scherm en een zoekveld voor elk ander begrip.
 * Je blijft in de les; een begrip opent het gewone uitlegvel.
 */
export function lessonTermsSheet(): string {
  const here = [...new Set([...view.querySelectorAll<HTMLElement>('[data-term]')].map((b) => b.dataset.term!).filter((id) => C.glossary[id]))].slice(0, 16);
  /* Eén zoekknop in de les (Rene, 14 dec 2026): begrippen eerst en zonder de les te verlaten, daaronder ook lessen, theorie en onderdelen. */
  return '<h2 id="sheet-title">' + t('Zoeken') + '</h2>' +
    (here.length ? '<p class="note">' + t('Begrippen op dit scherm') + '</p>' + termChips(here) : '') +
    '<label class="search-box">' + icon('search') + '<span class="sr">' + t('Zoeken') + '</span><input class="search" type="search" data-term-find enterkeyhint="search" autocomplete="off" placeholder="' + t('Zoek een woord, les of onderdeel') + '"></label>' +
    '<div data-term-hits class="stack" aria-live="polite"></div>' +
    '<div class="row"><a class="btn" href="#begrippen">' + icon('book') + t('Alle begrippen') + '</a><button class="btn primary" id="sheet-close" type="button">' + t('Sluiten') + '</button></div>';
}

/** Vult de zoekresultaten onder het zoekveld: begrippen als knopjes (uitleg in de les), de rest als links. */
export function showTermHits(box: HTMLElement, query: string): void {
  const q = query.trim();
  if (!q) { box.innerHTML = ''; return; }
  const terms = matchTerms(query), hits = zoekBreed(items(), q, lang).hits.filter((h) => h.kind !== 'begrip');
  const groups = GROUPS.filter(([kind]) => kind !== 'begrip').map(([kind, name]) => {
    const list = hits.filter((h) => h.kind === kind).slice(0, 4);
    return list.length ? '<div class="stack search-group"><p class="note">' + name() + '</p>' +
      list.map((h) => '<a class="hit" href="' + h.href + '"><b>' + h.title + '</b>' + (h.sub ? '<small>' + h.sub + '</small>' : '') + '</a>').join('') + '</div>' : '';
  }).join('');
  const fixed = !terms.length && !groups ? didYouMean(items(), q, lang) : null;
  box.innerHTML = !terms.length && !groups ? '<p class="note">' + t('Niets gevonden. Probeer een ander of korter woord.') + '</p>' +
    (fixed ? '<p class="search-fix">' + t('Bedoelde je') + ' <button class="link" type="button" data-term-q="' + esc(fixed) + '">' + esc(fixed) + '</button>?</p>' : '') :
    (terms.length ? '<p class="note">' + t('Begrippen') + '</p>' + termChips(terms) : '') + groups +
    '<a class="link" href="#zoeken?q=' + encodeURIComponent(q) + '">' + t('Alle resultaten') + '</a>';
}

/** De begrippen die je in deze les leert (hier staat hun uitleg), als knopjes voor het uitlegvel. Voor de samenvatting op Klaar. */
export function learnedTerms(slug: string, max = 8): string {
  const ids = [...spots().home.entries()].filter(([, S]) => S.slug === slug && !S.level).map(([id]) => id).slice(0, max);
  return ids.length ? termChips(ids) : '';
}

/* ================= Nieuw blokje in de les ================= */
/** De chips die in deze les voor het eerst voorkomen, als theoriescherm vooraan de les. */
export const newChipCards = (L: Lesson): { label: string; html: string }[] =>
  newChips(map(), L).map((c) => ({ label: t('Nieuw blokje: ') + c.type, html: chipLessonCard(c) }));

/** Op het voorblad: welke blokjes in deze les nieuw zijn, aantikbaar voor het uitlegvel. */
export function newChipNote(L: Lesson): string {
  const list = newChips(map(), L);
  if (!list.length) return '';
  return '<div class="prior new-chips"><b>' + icon('chip') + (list.length > 1 ? t('Nieuwe blokjes in deze les') : t('Nieuw blokje in deze les')) + '</b><div class="row chips">' +
    list.map((c) => '<button class="pill term-chip" type="button" data-term="' + c.id + '">' + c.type + ' <small>' + c[lang].kid + '</small></button>').join('') + '</div></div>';
}

/* ================= Voorkennis bij het lesbegin ================= */
/** De begrippen uit eerdere lessen die in deze les terugkomen, als aantikbare kaartjes. */
export function priorKnowledge(L: Lesson): string {
  /* Eerst wat deze les verder uitbouwt (names), daarna de rest. De waarden van stroomremmen laten we weg: die staan in de bouwstappen. */
  const list = priorTerms(map(), L, pathLessons(C)).filter((p) => !/^r\d/.test(p.term))
    .sort((a, b) => Number(L.names.includes(b.term)) - Number(L.names.includes(a.term))).slice(0, 4);
  if (!list.length) return '';
  /* Ingeklapt tot één regel met de namen; openklappen geeft de kaartjes om aan te tikken. */
  return '<details class="prior cover-fold"><summary>' + icon('book') + '<span><b>' + (pathOfLesson(L).key === 'computer' ? t('Dit ken je al') : t('Uit Computer bouwen')) + '</b><small>' + list.map(({ term }) => C.glossary[term].t).join(', ') + '</small></span></summary><div class="row chips">' +
    list.map(({ term, lesson }) => '<button class="pill term-chip" type="button" data-term="' + term + '">' + C.glossary[term].t + ' <small>' + (chipById(term) ? chipShort(chipById(term)!.type) + ' · ' : '') + lesson.title + '</small></button>').join('') +
    '</div></details>';
}

/* ================= Nieuwe woorden in je route ================= */
let termsCache: Map<string, string[]> | undefined;
/**
 * Op het voorblad, als je een route volgt: de begrippen die in deze les voor het eerst in je route voorkomen en
 * nog niet in een eerdere les van de route zijn uitgelegd. Tik erop voor de uitleg, voordat je begint.
 */
export function routeTermsNote(slug: string): string {
  const slugs = activeRouteSlugs(C, slug);
  if (!slugs) return '';
  const ids = routeNewTerms(spots(), (termsCache ??= lessonTerms(spots())), slugs, slug).filter((id) => C.glossary[id]).slice(0, ROUTE_TERMS_MAX);
  if (!ids.length) return '';
  return '<div class="prior new-chips route-terms"><b>' + icon('book') + t('Nieuwe woorden in je route') + '</b><p class="note">' + t('Tik een woord aan voor de uitleg.') + '</p><div class="row chips">' +
    /* Een chip nooit kaal: met wat hij doet erbij. */
    ids.map((id) => { const c = chipById(id); return '<button class="pill term-chip" type="button" data-term="' + id + '">' + (c ? c.type + ' <small>' + c[lang].kid + '</small>' : C.glossary[id].t) + '</button>'; }).join('') + '</div></div>';
}

/* ================= Mijn notities ================= */
/** Bovenin een vastgepind venster: al je vastgepinde begrippen, tik er een aan om het te lezen. */
export function notesBar(ids: string[], cur: string | undefined): string {
  return '<div class="notes-bar"><b>' + icon('pin') + t('Mijn notities') + '</b><div class="row chips">' +
    ids.filter((id) => C.glossary[id]).map((id) => '<button type="button" class="pill term-chip' + (id === cur ? ' on' : '') + '" data-note-show="' + id + '" aria-pressed="' + (id === cur) + '">' + C.glossary[id].t + '</button>').join('') + '</div></div>';
}
/** Onder een vastgepind begrip: ruimte voor je eigen aantekening. Het toetsenbord gaat pas open als je erin tikt. */
export function noteBox(id: string, text: string): string {
  return '<div class="note-box"><label for="note-text">' + t('Mijn aantekening') + '</label><textarea id="note-text" data-note-text="' + id + '" rows="3" maxlength="4000" placeholder="' + esc(t('Schrijf hier wat je wilt onthouden.')) + '">' + esc(text) + '</textarea>' +
    '<p class="note">' + t('Je notities blijven op dit apparaat. Maak de speld los om dit begrip uit je notities te halen.') + '</p></div>';
}
