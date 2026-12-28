import { describe, expect, it } from 'vitest';
import { ALL, fewest, lamp, puzzleOf, solvesSwitches } from '../src/puzzle-core.ts';

describe('puzzel van de dag', () => {
  const days = Array.from({ length: 1000 }, (_, i) => 20000 + i);
  it('is elke dag hetzelfde en wisselt van soort', () => {
    expect(puzzleOf(20500)).toEqual(puzzleOf(20500));
    expect(new Set(days.slice(0, 3).map((d) => puzzleOf(d).kind)).size).toBe(3);
  });
  it('heeft altijd een oplossing, en bij de poortpuzzel precies één passende keuze', () => {
    for (const d of days) {
      const p = puzzleOf(d);
      if (p.kind === 'schakel') { expect(fewest(p.g1, p.g2)).toBeGreaterThan(0); expect(ALL.some((x) => solvesSwitches(p, x))).toBe(true); }
      if (p.kind === 'poort') {
        expect(p.options).toContain(p.g2);
        expect(p.options.filter((g) => p.rows.every((x) => lamp(p.g1, g, x) === lamp(p.g1, p.g2, x)))).toEqual([p.g2]);
      }
    }
  });
});
