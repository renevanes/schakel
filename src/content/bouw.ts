/**
 * Laden per pad voor de bouwlessen (keuze Rene, 18 dec 2026). Vooraf staat alleen de lijst klaar (bouw-index.gen.ts):
 * nummer, naam, doel, hoofdstuk, duur en spullen. Elke les is eerst een lege huls met die gegevens. Zodra iemand een
 * bouwles opent, laadt vulBouw de lessen zelf (nl-bouw.ts, en-bouw.ts) en vult de hulzen aan. Dezelfde objecten blijven
 * dus in gebruik, zodat alle verwijzingen blijven kloppen.
 * Vraagt iets een deel van een les op voordat die geladen is, dan geeft dat een duidelijke fout in plaats van een lege les.
 */
import type { Lesson } from './types.ts';
import { BOUW_INDEX } from './bouw-index.gen.ts';

export interface BouwInfo {
  id: number; slug: string; chapter: number; estimate: Lesson['estimate']; parts: [string, number][];
  title: [string, string]; tech: [string, string]; goal: [string, string];
  play?: Lesson['play']; own?: boolean; tour?: boolean;
  /** Hoeveel bouwstappen de les heeft. */
  stappen: number;
  /** Het begrip waarvan de tekening het plaatje van de les is (lessonArtId in item-art.ts). */
  art?: string;
}

/** Het hoofdstuk De computer van Schakel (computer.ts). */
export const COMPUTER_CHAPTER = 8;

/** Alles van een les dat pas met de les zelf komt. */
const ZWAAR = ['intro', 'tryText', 'predict', 'steps', 'inputs', 'say', 'help', 'snap', 'names', 'deeper', 'expect', 'challenge', 'coach', 'numbers',
  'rows', 'boards', 'logic', 'sequence', 'cases', 'simulate', 'checks', 'tones'] as const;

/** Het plaatje van elke bouwles, al vooraf bekend. */
export const BOUW_ART: Record<string, string | undefined> = Object.fromEntries(BOUW_INDEX.map((x) => [x.slug, x.art]));

/** Hoeveel bouwstappen een les heeft, ook als hij nog niet geladen is. */
const STAPPEN: Record<string, number> = Object.fromEntries(BOUW_INDEX.map((x) => [x.slug, x.stappen]));
export const stapAantal = (L: Lesson): number => STAPPEN[L.slug] ?? L.steps.length;

/** De bouwlessen als hulzen: de lijstgegevens in de gekozen taal, de rest volgt met vulBouw. */
export function bouwHulzen(taal: 'nl' | 'en'): Lesson[] {
  const i = taal === 'en' ? 1 : 0;
  return BOUW_INDEX.map((x) => {
    const o: Record<string, unknown> = { id: x.id, slug: x.slug, chapter: x.chapter, estimate: x.estimate, parts: x.parts, title: x.title[i], tech: x.tech[i], goal: x.goal[i] };
    if (x.play) o.play = x.play;
    if (x.own) o.own = true;
    if (x.tour) o.tour = true;
    for (const k of ZWAAR) Object.defineProperty(o, k, { configurable: true, enumerable: false, get() { throw new Error('Bouwles nog niet geladen: ' + x.slug + ' (' + k + ')'); } });
    return o as unknown as Lesson;
  });
}

/** Vult de hulzen met de echte lessen (zelfde volgorde en slugs). */
export function vulBouw(hulzen: Lesson[], lessen: Lesson[]): void {
  const bij = new Map(lessen.map((l) => [l.slug, l]));
  for (const h of hulzen) {
    const l = bij.get(h.slug);
    if (!l) throw new Error('Bouwles ontbreekt: ' + h.slug);
    const rec = l as unknown as Record<string, unknown>;
    for (const k of new Set([...Object.keys(rec), ...ZWAAR])) Object.defineProperty(h, k, { configurable: true, enumerable: k in rec, writable: true, value: rec[k] });
  }
}
