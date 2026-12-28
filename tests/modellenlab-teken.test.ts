import { describe, expect, it } from 'vitest';
import { train } from '../src/ai-nn.ts';
import { projReady } from '../src/ai-core.ts';
import { plaatsen } from '../src/net3d-core.ts';
import { LEERSTAP_T, NEURONEN_T, kaart, nieuwNet, oefen, uitslag, voorbeelden } from '../src/modellenlab-teken-core.ts';

const namen = ['a', 'b', 'c'], toets = (overal: boolean, neuronen: number, zaad: number): [oefen: number, toets: number] => { const p = voorbeelden(namen, overal), u = uitslag(train(nieuwNet(neuronen, zaad), oefen(p), LEERSTAP_T, 200), p); return [u.oefenen[0] / u.oefenen[1], u.toets[0] / u.toets[1]]; };
describe('Modellenlab, tekeningen herkennen', () => {
  it('heeft van elke soort genoeg voorbeelden, en nergens twee keer dezelfde', () => {
    for (const overal of [false, true]) { const p = voorbeelden(namen, overal); expect(projReady(p)).toBe(true); expect(new Set(p.ex.map((e) => e.px)).size).toBe(p.ex.length); }
  });
  it('herkent na 200 rondes nieuwe vormen in het midden, maar niet overal op het vel', () => {
    for (const n of NEURONEN_T) for (const z of [7, 8, 9, 10, 11]) {
      const [a, b] = toets(false, n, z), [c, d] = toets(true, n, z);
      expect(a, 'midden ' + n + ' ' + z).toBeGreaterThan(0.95); expect(b, 'midden ' + n + ' ' + z).toBeGreaterThanOrEqual(0.8);
      expect(c, 'overal ' + n + ' ' + z).toBeGreaterThan(0.85); expect(d, 'overal ' + n + ' ' + z).toBeLessThan(0.7);
    }
  });
  it('vergelijkt gewichten met het zwaarste', () => expect(kaart([2, -4, 0])).toEqual([0.5, -1, 0]));
  it('zet een tekening in 3D rechtop neer: het tweede puntje staat rechts van het eerste, het zesde ernaast in de diepte', () => {
    const { punten: [p] } = plaatsen({ lijnen: [], lagen: [{ kop: '', sub: '', vlak: true, bollen: Array.from({ length: 25 }, () => ({ aan: 0 })) }, { kop: '', sub: '', bollen: [{ aan: 0 }] }] }, true);
    expect(p[1][0]).toBeGreaterThan(p[0][0]); expect(p[5][0]).toBe(p[0][0]); expect(p[5][2]).toBeGreaterThan(p[0][2]);
  });
});
