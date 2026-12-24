/**
 * Lessen als bibliotheek (keuze Rene, 20 dec 2026): #leren toont alle lessen op één plek, met zoeken en filters op
 * onderwerp, niveau, duur, lesvorm en beroep (en maker, zodra er lessen van een organisatie zijn). De tabs Paden en Routes
 * tonen de paden en routes zoals eerder op Lessen. De filterstaat staat in het adres (#leren?duur=kort&q=batterij), zodat je
 * een gefilterde lijst kunt delen; filteren past het adres aan met history.replaceState, zonder dat de pagina opnieuw tekent.
 * Bij het openen laadt niets extra: de lijst komt uit bibliotheek-index.ts, de tekeningen via loadLessonArt (eerst een leeg vakje).
 * Pas als iemand zoekt, laadt de zoeklijst van de zoekknop erbij, zodat je ook in gewone taal en op begrip vindt.
 */
import { C, loadBouwLessen, store, view } from './shared';
import { lang, t } from './i18n';
import { icon as btnIcon } from './icons';
import { tipAttrs } from './tips';
import { ONDERWERPEN } from './content/onderwerpen';
import { BEROEPEN } from './content/beroepen';
import { DUREN, LESVORMEN, NIVEAUS, SCHAKEL, beroepText, libraryBase, onderwerpText, registerLibItems, type LibItem } from './bibliotheek-index';
import { bibItems } from './bibliotheek-bron';
import { DIMS, countLib, emptyFilters, filterLib, hasFilters, libHash, parseLibHash, presentValues, type Dim, type LibState, type LibTab } from './bibliotheek-filter';
import { zoekLessen } from './begrippen';
import { itemThumb, learnPaths, statusChip } from './pages';
import { alleHoofdstukken, type HoofdstukVraag } from './ontdekken-core';
import { routeSection } from './route-page';
import './bibliotheek.css';

/* De ingestuurde lessen uit bibliotheek/<maker>/ (docs/insturen.md) staan achter de lessen van de paden. */
registerLibItems(bibItems());

const PAGE = 24;
const lng = (): 'nl' | 'en' => (lang === 'en' ? 'en' : 'nl');
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const lessen = (n: number): string => n + (n === 1 ? t(' les') : t(' lessen'));

const DIM_NAME: Record<Dim, () => string> = {
  onderwerp: () => t('Onderwerp'), niveau: () => t('Niveau'), duur: () => t('Duur'), vorm: () => t('Lesvorm'), beroep: () => t('Beroep'), maker: () => t('Maker'),
};
const DIM_ICON: Record<Dim, string> = { onderwerp: 'folder', niveau: 'target', duur: 'clock', vorm: 'eye', beroep: 'wrench', maker: 'user' };
const VALUE_NAME: Record<string, () => string> = {
  kennismaken: () => t('Kennismaken'), kern: () => t('Kern'), verdieping: () => t('Verdieping'),
  kort: () => t('Kort, tot 10 min'), middel: () => t('Middel, 10 tot 20 min'), lang: () => t('Lang, meer dan 20 min'),
  kijken: () => t('Kijken en proberen'), bouwen: () => t('Bouwen'), programmeren: () => t('Programmeren'), lezen: () => t('Lezen en doen'),
};
/** De naam van een filterwaarde op het scherm. */
function valueName(d: Dim, v: string): string {
  if (d === 'onderwerp') return ONDERWERPEN.some((o) => o.key === v) ? onderwerpText(v as never, lng()).title : v;
  if (d === 'beroep') return BEROEPEN.some((b) => b.key === v) ? beroepText(v as never, lng()).title : v;
  if (d === 'maker') return v === SCHAKEL ? 'Schakel' : v;
  return VALUE_NAME[v]?.() ?? v;
}
/** De volgorde van de waarden per filter. */
const ORDER: Record<Dim, () => readonly string[]> = {
  onderwerp: () => ONDERWERPEN.map((o) => o.key), niveau: () => NIVEAUS, duur: () => DUREN, vorm: () => LESVORMEN, beroep: () => BEROEPEN.map((b) => b.key), maker: () => [SCHAKEL],
};

/* Zoeken in gewone taal, met dezelfde zoekmachine als de zoekknop: pas laden als iemand zoekt. */
let geladen = false, bezig: Promise<void> | undefined, laatste: { q: string; m: Map<string, number> } | undefined;
function loadZoek(then: () => void): void {
  if (geladen) return;
  bezig ??= loadBouwLessen().then(() => { geladen = true; });
  void bezig.then(then, () => { /* zonder de zoeklijst zoekt het gewoon op titel en doel */ });
}
/** De lessen bij de zoektekst met hun plek in de uitslag, of niets zolang de zoeklijst nog laadt. */
function gevonden(q: string): Map<string, number> | undefined {
  if (!geladen || !q.trim()) return undefined;
  if (laatste?.q !== q) laatste = { q, m: new Map(zoekLessen(q).map((slug, n) => [slug, n])) };
  return laatste.m;
}

/** Een les als tegel, zoals in de andere lesoverzichten: plaatje, titel, doel, waar hij staat, duur en lesvorm, en je voortgang. */
/** Een les als tegel. reden: waarom Sam hem aanraadt, in plaats van het doel. */
export function tile(i: LibItem, reden?: string): string {
  const thumb = i.path && i.item ? itemThumb(i.path, i.item) : '<span class="lthumb" aria-hidden="true">' + btnIcon('book') + '</span>';
  const time = (i.min === i.max ? String(i.min) : i.min + '–' + i.max) + t(' min');
  return '<li><a href="' + i.href + '" class="lesson-row has-thumb lib-tile' + (store.done[i.slug] ? ' done' : '') + (i.path ? ' pad-' + i.path.key : '') + '">' + thumb +
    '<span class="lr-t"><b>' + i.title + '</b><small>' + (reden ? esc(reden) : i.goal) + '</small>' +
    '<span class="lib-where">' + (i.maker !== SCHAKEL ? t('Gemaakt door ') + esc(i.maker) + (i.pathTitle && i.pathTitle !== i.maker ? ' · ' + i.pathTitle : '') : i.pathTitle + (i.chapter && i.chapter !== i.pathTitle ? ' · ' + i.chapter : '')) + '</span>' +
    '<span class="lib-meta">' + btnIcon('clock') + '<span>' + time + '</span><span>' + valueName('vorm', i.soort) + '</span>' + (i.niveau !== 'kern' ? '<span>' + valueName('niveau', i.niveau) + '</span>' : '') + '</span>' +
    statusChip(i.slug) + '</span></a></li>';
}

/** Zoveel hoofdstukken staan er eerst, en komen er steeds bij. */
const GROEPEN = 6;
/** Zonder zoekwoord staan de lessen per hoofdstuk, met de vraag van dat hoofdstuk erboven. */
function perHoofdstuk(list: LibItem[], toon: number): string {
  const plek = new Map(alleHoofdstukken(C).flatMap((h) => h.tab.list.map((l) => [l.slug, h] as const)));
  const per = new Map<string, { h?: HoofdstukVraag; titel: string; items: LibItem[] }>();
  for (const i of list) {
    const h = i.path ? plek.get(i.slug) : undefined, key = h?.id ?? i.pathTitle + '|' + i.chapter, g = per.get(key);
    if (g) g.items.push(i); else per.set(key, { h, titel: i.chapter || i.pathTitle, items: [i] });
  }
  const regel = (i: LibItem): string => '<li><a href="' + i.href + '"' + (store.done[i.slug] ? ' class="done"' : '') + '>' + btnIcon(store.done[i.slug] ? 'check' : 'next') + '<span>' + i.title + '</span><small>' + (i.min === i.max ? String(i.min) : i.min + '–' + i.max) + t(' min') + '</small></a></li>';
  const groep = ({ h, titel, items }: { h?: HoofdstukVraag; titel: string; items: LibItem[] }): string => '<li class="card lib-hs' + (h ? ' pad-' + h.pad.key : '') + '"><h2>' + (h ? '<a href="#pad-' + h.pad.key + '/' + h.tab.id + '">' + h.vraag + '</a>' : titel) + '</h2>' +
    '<p class="lib-where">' + (h ? h.pad.title + ' · ' + h.tab.title : items[0].pathTitle) + '</p><ul class="lib-lessen">' + items.map(regel).join('') + '</ul></li>';
  return '<p class="lib-count" role="status">' + lessen(list.length) + t(' in ') + per.size + (per.size === 1 ? t(' hoofdstuk') : t(' hoofdstukken')) + '</p><ol class="lib-hoofdstukken">' + [...per.values()].slice(0, toon).map(groep).join('') + '</ol>' +
    (per.size > toon ? '<div class="row lib-more"><button type="button" class="btn" data-groepen>' + btnIcon('plus') + t('Meer hoofdstukken') + '</button></div>' : '');
}

/** Lessen: de bibliotheek, met de tabs Alle lessen, Paden en Routes. */
export function renderLearn(): void {
  const items = libraryBase(C);
  const s: LibState = parseLibHash(location.hash);
  /* De filters die er zijn: een filter met maar één waarde (zoals maker, zolang alles van Schakel is) heeft geen knop. */
  const values = Object.fromEntries(DIMS.map((d) => [d, presentValues(items, d, ORDER[d]())])) as Record<Dim, string[]>;
  const dims = DIMS.filter((d) => values[d].length > 1);
  for (const d of DIMS) s.f[d] = s.f[d].filter((v) => dims.includes(d) && values[d].includes(v));
  let open: Dim | null = null, shown = PAGE, groepen = GROEPEN, timer = 0;
  /* Alleen Onderwerp staat er meteen; de andere filters achter Meer filters (plan Vinden en ontdekken, 24 dec 2026). */
  let alles = dims.some((d) => d !== 'onderwerp' && s.f[d].length > 0);

  const tabs: [LibTab, string, string][] = [['lessen', 'list', t('Alle lessen')], ['paden', 'map', t('Paden')], ['routes', 'route', t('Routes')]];
  view.innerHTML = '<section class="stack lib-head"><h1>' + t('Lessen') + '</h1><p class="lead">' +
    t('Alle lessen op één plek. Zoek een les of kies wat je wilt leren. Liever een vaste volgorde? Kies een pad of een route.') + '</p>' +
    '<div class="otabs lib-tabs" role="tablist">' + tabs.map(([k, ic, label]) => '<button type="button" role="tab" id="lib-tab-' + k + '" aria-controls="lib-panel" data-lib-tab="' + k + '" aria-selected="' + (s.tab === k) + '">' + btnIcon(ic) + label + '</button>').join('') + '</div></section>' +
    '<div class="stack" role="tabpanel" id="lib-panel"></div>';
  const panel = view.querySelector<HTMLElement>('#lib-panel')!;
  const keep = (): void => { history.replaceState(history.state, '', libHash(s)); };

  const filterRow = (): string => dims.filter((d) => alles || d === 'onderwerp').map((d) => {
    const n = s.f[d].length;
    return '<button type="button" class="chip lib-dim" data-dim="' + d + '" aria-expanded="' + (open === d) + '" aria-controls="lib-vals">' + btnIcon(DIM_ICON[d]) + DIM_NAME[d]() +
      '<b class="lib-n"' + (n ? '' : ' hidden') + '>' + n + '</b>' + btnIcon(open === d ? 'up' : 'down', 'ic lib-caret') + '</button>';
  }).join('') + (dims.length > 1 ? '<button type="button" class="chip lib-dim" data-alles aria-expanded="' + alles + '">' + btnIcon(alles ? 'minus' : 'filter') + (alles ? t('Minder filters') : t('Meer filters')) + '</button>' : '');
  const valuePanel = (): string => {
    if (!open) return '';
    const d = open, n = countLib(items, s, d, gevonden(s.q));
    return '<p class="lib-vals-head"><b>' + DIM_NAME[d]() + '</b><button type="button" class="lib-close" data-close' + tipAttrs(t('Sluiten'), t('Sluit deze keuzes. Wat je gekozen hebt blijft staan.'), true) + ' aria-label="' + esc(t('Sluiten')) + '">' + btnIcon('x') + '</button></p>' +
      '<div class="lib-chips">' + values[d].map((v) => {
        const on = s.f[d].includes(v), k = n.get(v) ?? 0;
        return '<button type="button" class="chip" aria-pressed="' + on + '" data-val="' + d + '|' + esc(v) + '"' + (!k && !on ? ' disabled' : '') + '>' + valueName(d, v) + ' <small class="lib-k">' + k + '</small></button>';
      }).join('') + '</div>';
  };
  const chosen = (): string => {
    const on = dims.flatMap((d) => s.f[d].map((v) => [d, v] as const));
    if (!on.length) return '';
    return on.map(([d, v]) => '<button type="button" class="chip lib-off" data-off="' + d + '|' + esc(v) + '" aria-label="' + esc(t('Haal weg: ') + valueName(d, v)) + '">' + valueName(d, v) + btnIcon('x', 'ic lib-x') + '</button>').join('') +
      '<button type="button" class="btn lib-clear" data-clear>' + btnIcon('eraser') + t('Wis filters') + '</button>';
  };
  const results = (): string => {
    const list = filterLib(items, s, gevonden(s.q));
    if (!list.length) return '<p class="lib-count" role="status">' + lessen(0) + '</p><div class="card stack lib-empty"><p>' + t('Geen lessen met deze keuze. Haal een filter weg of zoek op een ander woord.') + '</p>' +
      '<div class="row"><button type="button" class="btn" data-clear>' + btnIcon('eraser') + t('Wis filters') + '</button></div></div>';
    if (!s.q.trim()) return perHoofdstuk(list, groepen);
    return '<p class="lib-count" role="status">' + lessen(list.length) + '</p><ol class="lesson-rows lib-rows">' + list.slice(0, shown).map((i) => tile(i)).join('') + '</ol>' +
      (list.length > shown ? '<div class="row lib-more"><button type="button" class="btn" data-more>' + btnIcon('plus') + t('Meer lessen') + '</button></div>' : '');
  };
  const part = (sel: string): HTMLElement => panel.querySelector<HTMLElement>(sel)!;
  /* Na een keuze: alleen de knoppen, de keuzes en de uitkomst opnieuw. Het zoekveld blijft staan, met de cursor erin. */
  const update = (): void => {
    if (s.tab !== 'lessen') return;
    part('.lib-filters').innerHTML = filterRow();
    const vals = part('#lib-vals');
    vals.innerHTML = valuePanel();
    vals.hidden = !open;
    const ch = part('.lib-chosen');
    ch.innerHTML = chosen();
    ch.hidden = !ch.innerHTML;
    part('.lib-results').innerHTML = results();
  };
  const drawPanel = (): void => {
    view.querySelectorAll<HTMLElement>('[data-lib-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.libTab === s.tab)));
    panel.setAttribute('aria-labelledby', 'lib-tab-' + s.tab);
    if (s.tab === 'paden') { panel.innerHTML = learnPaths(); return; }
    if (s.tab === 'routes') { panel.innerHTML = routeSection('h2'); return; }
    panel.innerHTML = '<form class="search-box lib-search" role="search" data-lib-search>' + btnIcon('search') + '<label class="sr" for="lib-q">' + t('Zoek een les') + '</label>' +
      '<input class="search" id="lib-q" type="search" enterkeyhint="search" autocomplete="off" placeholder="' + esc(t('Zoek, bijvoorbeeld wifi')) + '" value="' + esc(s.q) + '"></form>' +
      '<div class="lib-filters" role="group" aria-label="' + esc(t('Filters')) + '"></div><div class="card lib-vals" id="lib-vals" hidden></div>' +
      '<div class="lib-chosen" aria-label="' + esc(t('Gekozen filters')) + '" role="group" hidden></div><div class="lib-results"></div>';
    update();
    const input = panel.querySelector<HTMLInputElement>('#lib-q')!;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        s.q = input.value; shown = PAGE; keep(); update();
        if (s.q.trim()) loadZoek(() => { if (s.tab === 'lessen' && view.contains(input)) update(); });
      }, 200);
    });
    panel.querySelector('form')!.addEventListener('submit', (e) => { e.preventDefault(); input.blur(); });
    if (s.q.trim()) loadZoek(() => { if (s.tab === 'lessen' && view.contains(input)) update(); });
  };
  drawPanel();

  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || !view.contains(b)) return;
    const d = b.dataset;
    if (d.libTab) { s.tab = d.libTab as LibTab; open = null; keep(); drawPanel(); return; }
    if (d.alles !== undefined) { alles = !alles; if (open !== 'onderwerp') open = null; update(); panel.querySelector<HTMLElement>('[data-alles]')?.focus(); return; }
    if (d.groepen !== undefined) { groepen += GROEPEN; part('.lib-results').innerHTML = results(); return; }
    if (d.dim) { open = open === d.dim ? null : d.dim as Dim; update(); return; }
    if (d.close !== undefined) { open = null; update(); return; }
    const toggle = (raw: string, on: boolean): void => {
      const [dim, v] = raw.split('|') as [Dim, string];
      s.f[dim] = on ? [...s.f[dim], v] : s.f[dim].filter((x) => x !== v);
      shown = PAGE; groepen = GROEPEN; keep(); update();
    };
    if (d.val) { const [dim, v] = d.val.split('|') as [Dim, string]; toggle(d.val, !s.f[dim].includes(v)); return; }
    if (d.off) { toggle(d.off, false); return; }
    if (d.clear !== undefined) {
      s.f = emptyFilters(); s.q = ''; open = null; shown = PAGE;
      const input = panel.querySelector<HTMLInputElement>('#lib-q');
      if (input) input.value = '';
      keep(); update(); return;
    }
    if (d.more !== undefined) { shown += PAGE; part('.lib-results').innerHTML = results(); }
  };
  /* Zo blijft een gedeeld adres met filters bij het eerste openen staan, en wordt een onbekende waarde opgeruimd. */
  if (hasFilters(s) || s.tab !== 'lessen') keep();
}

