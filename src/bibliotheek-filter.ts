/**
 * Zoeken en filteren in de bibliotheek (Lessen), zonder DOM: welke lessen passen bij de zoektekst en de gekozen filters,
 * hoeveel lessen elke filterwaarde heeft, en de filterstaat in het adres (#leren?onderwerp=natuurkunde&duur=kort&q=batterij),
 * zodat je een gefilterde lijst kunt delen. Meerdere waarden binnen één filter: een les past bij één ervan (OF).
 * Tussen filters: een les past bij allemaal (EN). tests/bibliotheek.test.ts kijkt dit na.
 */
import { foldText } from './zoek-core.ts';
import type { LibItem } from './bibliotheek-index.ts';

/** De filters, in de volgorde van de knoppen. maker verschijnt pas als er lessen van een andere maker zijn. */
export const DIMS = ['onderwerp', 'niveau', 'duur', 'vorm', 'beroep', 'maker'] as const;
export type Dim = typeof DIMS[number];
export type LibTab = 'lessen' | 'paden' | 'routes';
export const LIB_TABS: LibTab[] = ['lessen', 'paden', 'routes'];

export interface LibState { tab: LibTab; q: string; f: Record<Dim, string[]> }

export const emptyFilters = (): Record<Dim, string[]> => ({ onderwerp: [], niveau: [], duur: [], vorm: [], beroep: [], maker: [] });
export const emptyState = (): LibState => ({ tab: 'lessen', q: '', f: emptyFilters() });

/** De waarden van een les voor één filter. */
export function valuesOf(i: LibItem, d: Dim): string[] {
  switch (d) {
    case 'onderwerp': return i.onderwerpen;
    case 'niveau': return [i.niveau];
    case 'duur': return [i.duur];
    case 'vorm': return [i.soort];
    case 'beroep': return i.beroepen;
    case 'maker': return [i.maker];
  }
}

/** Hoe het adres een filter noemt. */
const PARAM: Record<Dim, string> = { onderwerp: 'onderwerp', niveau: 'niveau', duur: 'duur', vorm: 'lesvorm', beroep: 'beroep', maker: 'maker' };

/** Leest de filterstaat uit een adres als #leren?onderwerp=ai,data&q=chip&tab=paden. Onbekende stukken tellen niet. */
export function parseLibHash(hash: string): LibState {
  const s = emptyState(), i = hash.indexOf('?');
  if (i < 0) return s;
  const params = new URLSearchParams(hash.slice(i + 1));
  const tab = params.get('tab');
  if (tab && (LIB_TABS as string[]).includes(tab)) s.tab = tab as LibTab;
  s.q = (params.get('q') ?? '').trim();
  for (const d of DIMS) {
    const v = params.get(PARAM[d]);
    if (v) s.f[d] = [...new Set(v.split(',').map((x) => x.trim()).filter(Boolean))];
  }
  return s;
}

/** Het adres bij een filterstaat. Zonder filters, zoektekst en tab is het gewoon #leren. */
export function libHash(s: LibState): string {
  const parts: string[] = [];
  if (s.tab !== 'lessen') parts.push('tab=' + s.tab);
  for (const d of DIMS) if (s.f[d].length) parts.push(PARAM[d] + '=' + s.f[d].map(encodeURIComponent).join(','));
  if (s.q.trim()) parts.push('q=' + encodeURIComponent(s.q.trim()));
  return '#leren' + (parts.length ? '?' + parts.join('&') : '');
}

/** Staat er een filter of zoektekst aan? */
export const hasFilters = (s: LibState): boolean => !!s.q.trim() || DIMS.some((d) => s.f[d].length > 0);

/** De tekst waarin gezocht wordt: titel, doel, hoofdstuk, pad en (als ze er zijn) de begrippen. */
const hay = new WeakMap<LibItem, string>();
function haystack(i: LibItem, terms?: Map<string, string>): string {
  let h = hay.get(i);
  if (h === undefined) { h = foldText([i.title, i.goal, i.chapter, i.pathTitle].join(' ')); hay.set(i, h); }
  const extra = terms?.get(i.slug);
  return extra ? h + ' ' + foldText(extra) : h;
}

/** Past de les bij de zoektekst? Elk woord moet erin staan; hoofdletters en accenten tellen niet. */
export function matchesQuery(i: LibItem, q: string, terms?: Map<string, string>): boolean {
  const words = foldText(q).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const h = haystack(i, terms);
  return words.every((w) => h.includes(w));
}

/** Past de les bij de gekozen filters, eventueel zonder één filter (voor de tellingen)? */
function matchesFilters(i: LibItem, f: Record<Dim, string[]>, skip?: Dim): boolean {
  return DIMS.every((d) => d === skip || !f[d].length || valuesOf(i, d).some((v) => f[d].includes(v)));
}

/** Past de les bij de zoektekst? gevonden: de treffers van het zoeken in gewone taal, zodra dat geladen is; tot dan tellen de letterlijke woorden. */
const past = (i: LibItem, q: string, gevonden?: ReadonlyMap<string, number>): boolean => (q.trim() && gevonden ? gevonden.has(i.slug) : matchesQuery(i, q));

/** De lessen die bij de zoektekst en de filters passen: de beste treffers eerst, en zonder zoektekst in de volgorde van de paden. */
export function filterLib(items: LibItem[], s: LibState, gevonden?: ReadonlyMap<string, number>): LibItem[] {
  const list = items.filter((i) => matchesFilters(i, s.f) && past(i, s.q, gevonden));
  return s.q.trim() && gevonden ? list.sort((a, b) => gevonden.get(a.slug)! - gevonden.get(b.slug)!) : list;
}

/**
 * Per waarde van een filter: hoeveel lessen je krijgt als je hem erbij kiest. De andere filters en de zoektekst tellen mee,
 * dit filter zelf niet, zodat je ziet wat er nog te kiezen is.
 */
export function countLib(items: LibItem[], s: LibState, d: Dim, gevonden?: ReadonlyMap<string, number>): Map<string, number> {
  const n = new Map<string, number>();
  for (const i of items) {
    if (!matchesFilters(i, s.f, d) || !past(i, s.q, gevonden)) continue;
    for (const v of new Set(valuesOf(i, d))) n.set(v, (n.get(v) ?? 0) + 1);
  }
  return n;
}

/** De waarden van een filter die in de hele bibliotheek voorkomen: een filterwaarde zonder lessen toon je niet. */
export function presentValues(items: LibItem[], d: Dim, order: readonly string[]): string[] {
  const seen = new Set(items.flatMap((i) => valuesOf(i, d)));
  return [...order.filter((v) => seen.has(v)), ...[...seen].filter((v) => !order.includes(v)).sort()];
}
