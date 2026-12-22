/**
 * Bronnen (wens Rene, 22 dec 2026): waar je de uitleg in Schakel kunt nakijken en verder kunt lezen.
 * - #bronnen: de index van alle bronnen, met zoeken, per soort en per pad.
 * - #bron-<id>: één bron, met de hoofdstukken en lessen waar hij bij hoort. Zo kom je van een bron terug bij de les.
 * - #bronnen-<hoofdstuk> en #bronnen-<les>: de bronnen bij een hoofdstuk of bij een les.
 * De bronnen en waar ze bij horen staan in content/bronnen.ts.
 */
import { BRONNEN, bronVan, HOOFDSTUK_BRONNEN, hoofdstukkenMet, LES_BRONNEN, lessenMet, type Bron, type BronSoort } from './content/bronnen';
import { chapterOf, homeOf, PATHS, pathTabs, type PathDef, type PathTab } from './paths';
import { lesAdres } from './bronnen-link';
import { fold } from './begrippen-core';
import { $, C, view } from './shared';
import { icon, nameLinks } from './icons';
import { lang, t } from './i18n';
import './bronnen.css';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const SOORTEN: [BronSoort, string, string][] = [
  ['boek', t('Boek of cursus'), 'book'], ['uitleg', t('Uitleg en naslag'), 'info'], ['onderzoek', t('Onderzoek'), 'search'], ['instantie', t('Overheid en instanties'), 'list'],
  ['standaard', t('Standaard'), 'check'], ['maker', t('Van de maker'), 'wrench'], ['museum', t('Museum en geschiedenis'), 'eye'],
];
const soortNaam = (b: Bron): string => SOORTEN.find(([k]) => k === b.soort)![1];
const taalNaam = (b: Bron): string => (b.taal === 'nl' ? t('Nederlandstalig') : t('Engelstalig'));

interface Hoofdstuk { path: PathDef; tab: PathTab }
let hoofdstukCache: Map<string, Hoofdstuk> | null = null;
/** Alle hoofdstukken van alle paden, op hun sleutel. */
const hoofdstukken = (): Map<string, Hoofdstuk> => (hoofdstukCache ??= new Map(PATHS.flatMap((path) => pathTabs(C, path).map((tab): [string, Hoofdstuk] => [tab.id, { path, tab }]))));

/** Eén bron als rij: naam, maker en soort. Een tik opent de bron in Schakel, met waar hij bij hoort. */
const rij = (b: Bron): string => '<li><a class="bron-rij" href="#bron-' + b.id + '"><span class="bron-tekst"><b>' + esc(w(b.naam)) + '</b><small>' + esc(w(b.maker)) + ' · ' + soortNaam(b) + '</small><span>' + esc(w(b.wat)) + '</span></span>' + icon('next') + '</a></li>';
const rijen = (ids: readonly string[]): string => '<ul class="bron-lijst">' + ids.map((id) => rij(bronVan(id)!)).join('') + '</ul>';
const eigenWoorden = (): string => '<p class="note">' + t('De lessen zijn in eigen woorden geschreven. Bij deze bronnen kun je de uitleg nakijken en verder lezen.') + '</p>';

export function renderBronnen(h: string): void {
  if (h.startsWith('bron-')) { eenBron(h.slice(5)); return; }
  const key = h.startsWith('bronnen-') ? h.slice(8) : '';
  if (key && hoofdstukken().has(key)) bijHoofdstuk(key);
  else if (key && homeOf(C, key)) bijLes(key);
  else if (key) location.replace('#bronnen');
  else index();
}

/* ================= De index ================= */
/** Zoveel bronnen tegelijk, zodat de pagina kort blijft. */
const STAP = 20;
let soort: BronSoort | '' = '', pad = '';
/** De paden waarin een bron voorkomt, via een hoofdstuk of een les. */
const padenVan = (id: string): Set<string> => new Set([...hoofdstukkenMet(id).map((x) => hoofdstukken().get(x)?.path.key), ...lessenMet(id).map((s) => homeOf(C, s)?.path.key)].filter((x) => x !== undefined));

function index(): void {
  const alle = [...BRONNEN].sort((a, b) => fold(w(a.naam)).localeCompare(fold(w(b.naam)), lang)), paden = new Map(alle.map((b) => [b.id, padenVan(b.id)]));
  const zoektekst = new Map(alle.map((b) => [b.id, fold([...b.naam, ...b.maker, w(b.wat)].join(' '))]));
  let max = STAP;
  view.innerHTML = '<section class="stack"><h1>' + t('Bronnen') + '</h1><p class="lead">' + t('Hier kun je de uitleg in Schakel nakijken en verder lezen. Tik op een bron en je ziet bij welke lessen hij hoort.') + '</p>' +
    '<form class="search-box" role="search" data-search>' + icon('search') + '<label class="sr" for="bron-q">' + t('Zoeken') + '</label><input class="search" id="bron-q" type="search" enterkeyhint="search" placeholder="' + t('Zoek een naam of maker') + '" autocomplete="off"></form>' +
    '<div class="bron-kies"><label for="bron-soort">' + t('Soort') + '<select class="search" id="bron-soort"><option value="">' + t('Alle soorten') + '</option>' + SOORTEN.map(([k, naam]) => '<option value="' + k + '"' + (k === soort ? ' selected' : '') + '>' + naam + '</option>').join('') + '</select></label>' +
    '<label for="bron-pad">' + t('Pad') + '<select class="search" id="bron-pad"><option value="">' + t('Alle paden') + '</option>' + PATHS.map((p) => '<option value="' + p.key + '"' + (p.key === pad ? ' selected' : '') + '>' + p.title + '</option>').join('') + '</select></label></div>' +
    '<p class="note" id="bron-aantal" role="status"></p><ul class="bron-lijst" id="bron-lijst"></ul><div class="row"><button class="btn" type="button" id="bron-meer">' + icon('more') + t('Toon meer') + '</button></div>' + eigenWoorden() + '</section>';
  const input = $<HTMLInputElement>('#bron-q'), meer = $<HTMLButtonElement>('#bron-meer');
  const teken = (): void => {
    const woorden = fold(input.value.trim()).split(/\s+/).filter(Boolean);
    const gevonden = alle.filter((b) => (!soort || b.soort === soort) && (!pad || paden.get(b.id)!.has(pad)) && woorden.every((x) => zoektekst.get(b.id)!.includes(x)));
    $('#bron-lijst').innerHTML = gevonden.slice(0, max).map(rij).join('');
    $('#bron-aantal').textContent = !gevonden.length ? t('Geen bron gevonden. Probeer een ander woord, of kies alle soorten en alle paden.') : gevonden.length === 1 ? t('1 bron') : gevonden.length + t(' bronnen');
    meer.hidden = gevonden.length <= max;
  };
  input.oninput = () => { max = STAP; teken(); };
  $<HTMLFormElement>('[data-search]').onsubmit = (e) => { e.preventDefault(); input.blur(); };
  $<HTMLSelectElement>('#bron-soort').onchange = (e) => { soort = (e.target as HTMLSelectElement).value as BronSoort | ''; max = STAP; teken(); };
  $<HTMLSelectElement>('#bron-pad').onchange = (e) => { pad = (e.target as HTMLSelectElement).value; max = STAP; teken(); };
  meer.onclick = () => {
    const eerste = max;
    max += STAP; teken();
    view.querySelectorAll<HTMLElement>('#bron-lijst .bron-rij')[eerste]?.focus({ preventScroll: true });
  };
  teken();
}

/* ================= Eén bron ================= */
function eenBron(id: string): void {
  const b = bronVan(id);
  if (!b) { location.replace('#bronnen'); return; }
  const lessen = lessenMet(id).flatMap((s) => { const x = homeOf(C, s); return x ? [{ href: x.item.href, title: x.item.title + ' · ' + x.path.title }] : []; });
  const delen = hoofdstukkenMet(id).flatMap((k) => { const x = hoofdstukken().get(k); return x ? [{ href: '#pad-' + x.path.key + '/' + k, title: x.tab.title + ' · ' + x.path.title }] : []; });
  const datum = new Date(b.nagekeken + 'T12:00:00').toLocaleDateString(t('nl-NL'), { day: 'numeric', month: 'long', year: 'numeric' });
  view.innerHTML = '<section class="stack"><a class="back" href="#bronnen">' + t('← Bronnen') + '</a><p class="kicker">' + soortNaam(b) + '</p><h1>' + esc(w(b.naam)) + '</h1><p class="note">' + esc(w(b.maker)) + ' · ' + taalNaam(b) + '</p>' +
    '<p class="lead">' + esc(w(b.wat)) + '</p>' +
    /* Een pakket (src/pakket.ts) linkt niet naar andere sites: dan is het adres leeg. */
    (b.url ? '<div class="row"><a class="btn primary" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + icon('next') + t('Open de bron') + '</a></div><p class="note">' + esc(new URL(b.url).hostname.replace(/^www\./, '')) + ' · ' + t('nagekeken op ') + datum + '</p>'
      : '<p class="note">' + t('Deze versie van Schakel linkt niet naar andere sites. Zoek de bron op met zijn naam en maker.') + '</p>') + '</section>' +
    (lessen.length ? '<section class="card stack"><h2>' + t('Bij deze lessen') + '</h2>' + nameLinks(lessen) + '</section>' : '') +
    (delen.length ? '<section class="card stack"><h2>' + t('Bij deze hoofdstukken') + '</h2>' + nameLinks(delen) + '</section>' : '');
}

/* ================= Bij een hoofdstuk en bij een les ================= */
const alleBronnen = (): string => '<a class="link bron-link" href="#bronnen">' + icon('list') + t('Alle bronnen') + '</a>';

function bijHoofdstuk(key: string): void {
  const { path, tab } = hoofdstukken().get(key)!;
  /* Wat al bij het hele hoofdstuk staat, hoeft niet nog een keer onder een les. */
  const extra = (slug: string): string[] => (LES_BRONNEN[slug] ?? []).filter((id) => !HOOFDSTUK_BRONNEN[key]?.includes(id));
  const perLes = tab.list.filter((l) => extra(l.slug).length);
  view.innerHTML = '<section class="stack"><a class="back" href="#pad-' + path.key + '/' + key + '">← ' + tab.title + '</a><p class="kicker">' + t('Bronnen') + '</p><h1>' + tab.title + '</h1>' + eigenWoorden() + rijen(HOOFDSTUK_BRONNEN[key] ?? []) +
    (perLes.length ? '<h2>' + t('Bij één les') + '</h2>' + perLes.map((l) => '<h3 class="bron-les"><a href="' + l.href + '">' + l.title + '</a></h3>' + rijen(extra(l.slug))).join('') : '') + alleBronnen() + '</section>';
}

function bijLes(slug: string): void {
  const { item } = homeOf(C, slug)!, thuis = chapterOf(C, slug), eigen = LES_BRONNEN[slug] ?? [];
  const rest = (thuis ? HOOFDSTUK_BRONNEN[thuis.tab.id] ?? [] : []).filter((id) => !eigen.includes(id));
  view.innerHTML = '<section class="stack"><a class="back" href="' + esc(lesAdres.get(slug) ?? item.href) + '">← ' + item.title + '</a><p class="kicker">' + t('Bronnen') + '</p><h1>' + item.title + '</h1>' + eigenWoorden() + rijen(eigen) +
    (rest.length ? (eigen.length ? '<h2>' + t('Bij het hele hoofdstuk') + '</h2>' : '') + rijen(rest) : '') + alleBronnen() + '</section>';
}
