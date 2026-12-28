/**
 * Puzzel van de dag: een korte denkpuzzel met poortwachters. Elke dag een andere, voor iedereen dezelfde.
 * Drie soorten, om de beurt:
 * - schakel: zet de schakelaars zo dat de lamp brandt, met zo weinig mogelijk schakelaars aan;
 * - poort: welke poortwachter staat op de plek van het vraagteken, als je de tabel ziet;
 * - voorspel: de schakelaars staan vast, brandt de lamp?
 * Alle puzzels gebruiken twee poorten achter elkaar: A en B gaan in de eerste, dat antwoord en C in de tweede.
 * Geen DOM; draait ook in de tests.
 */
import { GATES, type GateName } from './theory-core.ts';

export type PuzzleKind = 'schakel' | 'poort' | 'voorspel';
export interface Puzzle { day: number; kind: PuzzleKind; g1: GateName; g2: GateName; inputs: [boolean, boolean, boolean]; rows: [boolean, boolean, boolean][]; options: GateName[] }

const TWO: GateName[] = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'];

export const lamp = (g1: GateName, g2: GateName, [a, b, c]: readonly boolean[]): boolean => GATES[g2](GATES[g1](a, b), c);

/** Alle acht standen van A, B en C. */
export const ALL: [boolean, boolean, boolean][] = Array.from({ length: 8 }, (_, i) => [!!(i & 4), !!(i & 2), !!(i & 1)]);
const ones = (x: readonly boolean[]): number => x.filter(Boolean).length;

/** Het kleinste aantal schakelaars dat aan moet om de lamp te laten branden, of -1 als het niet kan. */
export function fewest(g1: GateName, g2: GateName): number {
  const ok = ALL.filter((x) => lamp(g1, g2, x)).map(ones);
  return ok.length ? Math.min(...ok) : -1;
}

/** Een vaste reeks toevalsgetallen per dag, zodat iedereen dezelfde puzzel krijgt. */
function rng(seed: number): () => number {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
const pick = <T>(r: () => number, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];

export function puzzleOf(day: number): Puzzle {
  const r = rng(day + 7919), kind: PuzzleKind = (['schakel', 'poort', 'voorspel'] as const)[((day % 3) + 3) % 3];
  for (;;) {
    const g1 = pick(r, TWO), g2 = pick(r, TWO), inputs: [boolean, boolean, boolean] = [r() < 0.5, r() < 0.5, r() < 0.5];
    if (kind === 'schakel') {
      /* Interessant als de lamp niet al brandt met alles uit, en niet bij elke stand. */
      const n = fewest(g1, g2), on = ALL.filter((x) => lamp(g1, g2, x)).length;
      if (n < 1 || on > 5) continue;
      return { day, kind, g1, g2, inputs: [false, false, false], rows: [], options: [] };
    }
    if (kind === 'poort') {
      /* Drie rijen uit de tabel waarbij precies één van de vier keuzes past. */
      const others = TWO.filter((g) => g !== g2).sort(() => r() - 0.5).slice(0, 3), options = [g2, ...others].sort(() => r() - 0.5);
      const rows = [...ALL].sort(() => r() - 0.5).slice(0, 3);
      const fits = options.filter((g) => rows.every((x) => lamp(g1, g, x) === lamp(g1, g2, x)));
      if (fits.length !== 1) continue;
      return { day, kind, g1, g2, inputs, rows, options };
    }
    return { day, kind, g1, g2, inputs, rows: [], options: [] };
  }
}

/** Is een stand van de schakelaars een goed antwoord op een schakelpuzzel? */
export const solvesSwitches = (p: Puzzle, x: readonly boolean[]): boolean => lamp(p.g1, p.g2, x) && ones(x) === fewest(p.g1, p.g2);
