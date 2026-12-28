import { describe, expect, it } from 'vitest';
import { PLANTEN } from '../src/ai-groei-core.ts';
import { paramCount } from '../src/ai-nn.ts';
import {
  BORD_STAPPEN, BORD_TOETS, KRING_STAPPEN, KRING_TOETS, bordData, bordNet, bordStap, deelGoed, gewichten, kring, kringNet, kringStap, neuronErbij,
  perLaag, plantGoed, plantNet, plantStap, snoei, snoeiMasker, snoeiStap, taalmodelGetallen, tekstBij, telParameters,
} from '../src/ai-vorm-core.ts';

const gem = (a: number[]): number => Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 100);
const vijf = [1, 2, 3, 4, 5];

describe('De bouw van een netwerk en De juiste grootte vinden', () => {
  it('de getelde parameters uit de lessen kloppen, en komen overeen met het echte netwerk', () => {
    expect(perLaag([4, 11, 3])).toEqual([{ gewichten: 44, drempels: 11 }, { gewichten: 33, drempels: 3 }]);
    expect([[4, 11, 3], [4, 8, 5, 3], [10, 10, 10, 1], [10, 20, 20, 1], [10, 10, 10, 10, 1], [784, 100, 10], [2, 16, 1], [2, 6, 6, 1], [2, 5, 1], [2, 12, 1], [5, 8, 2], [6, 10, 1], [6, 11, 1]].map(telParameters))
      .toEqual([91, 103, 231, 661, 341, 79510, 65, 67, 21, 49, 66, 81, 89]);
    expect(paramCount(bordNet([6, 6]))).toBe(67);
  });
  it('GPT-2 en GPT-3 volgen uit het aantal blokken en de breedte', () => {
    expect(taalmodelGetallen(96, 12288).samen / 1e9).toBeCloseTo(174.6, 1);
    expect(taalmodelGetallen(48, 1600).samen / 1e9).toBeCloseTo(1.55, 1);
    expect(taalmodelGetallen(96, 6144).lagen * 4).toBe(taalmodelGetallen(96, 12288).lagen);
    expect(tekstBij(10e9) / 10e9).toBeCloseTo(20, 5);
  });
  it('op het schaakbord winnen twee lagen van één brede, gemiddeld over vijf starts', () => {
    const toets = (vorm: number[]): number[] => vijf.map((z) => { const d = bordData(z, 120); let n = bordNet(vorm, z); for (let i = 0; i < BORD_STAPPEN; i++) n = bordStap(n, d); return deelGoed(n, BORD_TOETS); });
    /* Dit trainen is grillig: een ander toestel rondt een klein beetje anders af en komt een paar punten anders uit. */
    const [breed, twee, drie] = [[16], [6, 6], [5, 5, 5]].map((v) => gem(toets(v)));
    for (const [x, les] of [[breed, 68], [twee, 74], [drie, 73]]) expect(Math.abs(x - les)).toBeLessThanOrEqual(3);
    expect(Math.min(twee, drie)).toBeGreaterThan(breed + 1);
  }, 120000);
  it('te klein, genoeg en te weinig voorbeelden bij de kring', () => {
    const uitslag = (h: number, n: number): number[] => {
      const r = vijf.map((z) => { const d = kring(z * 7, n, 0.12); let k = kringNet(h, z); for (let i = 0; i < KRING_STAPPEN; i++) k = kringStap(k, d); return [deelGoed(k, d), deelGoed(k, KRING_TOETS)]; });
      return [gem(r.map((x) => x[0])), gem(r.map((x) => x[1]))];
    };
    expect([1, 2, 3, 5, 12].map((h) => uitslag(h, 90))).toEqual([[70, 61], [82, 73], [87, 84], [90, 92], [92, 90]]);
    expect(uitslag(12, 30)).toEqual([100, 81]);
  }, 120000);
  it('een neuron erbij verandert eerst niets en helpt daarna', () => {
    let n = plantNet(1); const uit: number[] = [];
    for (let k = 0; k < 3; k++) { for (let i = 0; i < 1000; i++) n = plantStap(n); uit.push(plantGoed(n)); const p = paramCount(n); n = neuronErbij(n); expect(paramCount(n)).toBe(p + 4); uit.push(plantGoed(n)); }
    expect(uit).toEqual([42, 42, 53, 53, 60, 60]);
  });
  it('de helft van de gewichten kan weg, driekwart niet', () => {
    let b = plantNet(6); for (let i = 0; i < 2000; i++) b = plantStap(b);
    expect([gewichten(b), plantGoed(b)]).toEqual([18, PLANTEN.length]);
    const na = (weg: number): number[] => { const m = snoeiMasker(b, weg); let n = snoei(b, m); const eerst = plantGoed(n); for (let i = 0; i < 1000; i++) n = snoeiStap(n, m); return [m.flat(2).filter(Boolean).length, eerst, plantGoed(n)]; };
    expect(na(0.5)).toEqual([9, 53, 60]); expect(na(0.75)).toEqual([5, 41, 46]);
  });
  it('trainen verandert alle dertien getallen, niet het aantal', () => {
    const a = plantNet(3); let n = a; for (let i = 0; i < 1000; i++) n = plantStap(n);
    expect([paramCount(a), paramCount(n)]).toEqual([13, 13]);
    expect([a.w[0][0], n.w[0][0]].flat().map((v) => +v.toFixed(2))).toEqual([0.27, -1.05, 2.87, -7.64]);
    expect(n.w.flat(2).every((v, i) => v !== a.w.flat(2)[i])).toBe(true);
  });
});
