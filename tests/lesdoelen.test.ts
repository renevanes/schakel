import { describe, expect, it } from 'vitest';
import { GOALS, GOALS_SOURCE } from '../src/content/lesdoelen';
import { PATHS } from '../src/paths';
import { gaps, groupsOf } from '../src/content/lesdoelen';

describe('Lesdoelen', () => {
  it('heeft elk kerndoel één keer per school, met tekst in twee talen', () => {
    for (const s of ['po', 'vo'] as const) {
      const codes = GOALS.filter((g) => g.school === s).map((g) => g.code);
      expect(new Set(codes).size).toBe(codes.length);
      expect(codes.length).toBe(9);
    }
    for (const g of GOALS) for (const x of [g.title, g.what]) expect(x.every((v) => v.length > 3)).toBe(true);
    expect(GOALS_SOURCE).toMatch(/^https:\/\//);
  });
  it('wijst alleen naar paden die bestaan, en elk pad komt minstens één keer voor', () => {
    const keys = PATHS.map((p) => p.key);
    for (const g of GOALS) {
      expect(g.paths.length).toBeGreaterThan(0);
      for (const [k, c, why] of g.paths) { expect(keys).toContain(k); expect(['goed', 'deels']).toContain(c); expect(why[0] && why[1]).toBeTruthy(); }
    }
    for (const k of keys) expect(GOALS.some((g) => g.paths.some((p) => p[0] === k))).toBe(true);
  });
  it('groepeert per kerndoel en noemt eerlijk wat niet goed gedekt is', () => {
    expect(groupsOf('po')).toEqual(['22', '23', '24']);
    expect(groupsOf('vo')).toEqual(['21', '22', '23']);
    expect(gaps('po').map((g) => g.code)).toContain('24B');
    expect(gaps('vo').map((g) => g.code)).toContain('21B');
  });
});
