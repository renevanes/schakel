/**
 * De ingestuurde lessen die in de site zitten: alle Markdown in bibliotheek/<maker>/ (docs/insturen.md).
 * bibliotheek.ts zet ze in de bibliotheek op Lessen; src/organisatie/bron.ts (bron 'bibliotheek') speelt ze af als #bib-<les>.
 * Geen DOM.
 */
import type { Bestanden, EigenInhoud } from './organisatie/lezen.ts';
import { leesBibliotheek, type Bibliotheek, type Maker } from './bibliotheek-insturen.ts';
import { SCHAKEL, type ExtraLibItem } from './bibliotheek-index.ts';
import { lang } from './i18n.ts';

const ruw = import.meta.glob('/bibliotheek/*/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const BESTANDEN: Bestanden = Object.fromEntries(Object.entries(ruw).map(([p, s]) => [p.replace(/^\/bibliotheek\//, ''), s]));
let bib: Bibliotheek | undefined;
export const bibliotheek = (): Bibliotheek => (bib ??= leesBibliotheek(BESTANDEN));

/** Alle ingestuurde lessen en begrippen samen, voor de lesspeler. */
export function bibInhoud(): EigenInhoud | undefined {
  const { makers } = bibliotheek();
  if (!makers.length) return undefined;
  return { lessen: makers.flatMap((m) => m.inhoud.lessen), begrippen: makers.flatMap((m) => m.inhoud.begrippen), meldingen: [] };
}
/** De maker van een ingestuurde les. */
export const makerVan = (slug: string): Maker | undefined => bibliotheek().makers.find((m) => m.lessen.some((l) => l.les.slug === slug));

/** De ingestuurde lessen als tegels voor de bibliotheek (lesvorm Lezen en doen, maker de naam van de maker). */
export function bibItems(): ExtraLibItem[] {
  const w = (x: readonly [string, string]) => x[lang === 'en' ? 1 : 0];
  return bibliotheek().makers.flatMap((m) => m.lessen.map((l): ExtraLibItem => ({
    slug: 'bib-' + l.les.slug, href: '#bib-' + l.les.slug, title: w(l.les.titel), goal: w(l.les.doel), pathTitle: w(m.naam), chapterKey: m.map, chapter: '',
    extra: l.niveau === 'verdieping', soort: 'lezen', min: l.minuten, max: l.minuten, niveau: l.niveau, onderwerpen: l.onderwerpen, beroepen: l.beroepen,
    maker: w(m.naam) || SCHAKEL,
  })));
}
