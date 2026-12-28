/**
 * De theorie: van één schakelaar tot een processor, in korte kaarten met een proefje erbij.
 * Elke module eindigt met opdrachten; sommige verwijzen naar een spelletje of een bouwles.
 * De modules staan elk in een eigen bestand in src/lessen/computer/theorie (Nederlands en Engels samen).
 */

import { THEORIE_DELEN } from '../lessen/computer/theorie/index.ts';
import { naarModule } from '../lessen/theorie.ts';

/** w: het proefje op de kaart. Zie theory.ts voor wat elk proefje doet. */
export type Widget =
  | { t: 'switch' } | { t: 'gate'; g: 'NOT' | 'AND' | 'OR' } | { t: 'gates' } | { t: 'series' } | { t: 'parallel' } | { t: 'nand' }
  | { t: 'bits'; width: number } | { t: 'count' } | { t: 'bucket' } | { t: 'tick' }
  | { t: 'electrons' } | { t: 'ohm' } | { t: 'material' } | { t: 'doping' } | { t: 'diode' } | { t: 'npn' }
  | { t: 'columns' } | { t: 'halfadder' } | { t: 'sub' } | { t: 'latch' } | { t: 'dff' } | { t: 'counter' } | { t: 'alu' } | { t: 'cycle' } | { t: 'computer' };

export interface TheoryCard { h: string; p: string; w?: Widget; goal?: string }
export interface TheoryQuestion { q: string; opts: string[]; a: number; why: string }
export interface TheoryModule {
  slug: string; title: string; sub: string; icon: string;
  cards: TheoryCard[]; quiz: TheoryQuestion[];
  /** Een spelletje dat bij deze module hoort, en een bouwles waarin je het echt maakt. */
  game?: 'poortpuzzel' | 'bits-op-tijd' | 'optelrace' | 'poortdetective'; lesson?: string;
}
export interface TheoryPart { title: string; modules: TheoryModule[] }

export const theory: TheoryPart[] = THEORIE_DELEN.map((d) => ({ title: d.titel[0], modules: d.modules.map(naarModule) }));

/** Hoeveel kaarten een module heeft vóór de voorbeelden: daarna begint de tekening uit theory-art-verdieping.ts. */
export const THEORY_BASE: Record<string, number> = Object.fromEntries(THEORIE_DELEN.flatMap((d) => d.modules.map((m) => [m.slug, m.kaarten.length])));

export const theoryModules = (): TheoryModule[] => theory.flatMap((p) => p.modules);
