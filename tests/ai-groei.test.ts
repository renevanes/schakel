import { describe, expect, it } from 'vitest';
import {
  KANS_START, NAMEN_DOEL, PLAATSEN, PLAATS_OEFEN, PLAATS_TOETS, PLANTEN, TEKENS, WIND_OEFEN, WIND_TOETS,
  kansCitroen, kansFout, kansGoed, kansStap, letterFout, letterGetallen, letterKansen, letterNet, letterStap, plantGoed, plantNet, plantStap, trainWind, twijfelt, verzinVijf, voorbeelden, windFout, type Invoer,
} from '../src/ai-groei-core.ts';
import { paramCount, rng } from '../src/ai-nn.ts';

describe('Modellen die meer kunnen', () => {
  it('wind helpt, de jas alleen bij het oefenen', () => {
    const fout = (aan: Invoer[]) => { const m = trainWind(aan); return [windFout(m, WIND_OEFEN, aan), windFout(m, WIND_TOETS, aan)]; };
    const [km, wind, jas] = [fout([]), fout(['wind']), fout(['wind', 'jas'])];
    expect(km[0]).toBeCloseTo(18.25, 2);
    expect(wind[0]).toBeCloseTo(0.22, 2); expect(wind[1]).toBeCloseTo(0.3, 2);
    expect(jas[0]).toBeCloseTo(0.05, 2); expect(jas[1]).toBeCloseTo(0.8, 2);
    const m = trainWind(['wind']);
    expect(m.w[0]).toBeCloseTo(3.83, 2); expect(m.w[1]).toBeCloseTo(2.27, 2); expect(m.b).toBeCloseTo(2.23, 2);
    expect(trainWind(['wind', 'jas']).w[2]).toBeCloseTo(0.83, 2);
  });
  it('het fruitmodel leert alle zestien vruchten en houdt twijfel over', () => {
    let m = KANS_START;
    expect(kansFout(m)).toBeCloseTo(0.69, 2);
    for (let i = 0; i < 100; i++) m = kansStap(m);
    expect(m.w[0]).toBeCloseTo(5.14, 2); expect(m.w[1]).toBeCloseTo(2.84, 2); expect(m.b).toBeCloseTo(-0.28, 2);
    expect(kansFout(m)).toBeCloseTo(0.11, 2); expect(kansGoed(m)).toBe(16);
    expect(kansCitroen(m, 1.3, 8)).toBeCloseTo(0.96, 2); expect(kansCitroen(m, 4, 10)).toBeGreaterThan(0.999);
    expect(twijfelt(kansCitroen(m, 1.15, 7))).toBe(true);
    for (let i = 100; i < 1000; i++) m = kansStap(m);
    expect(m.w[0]).toBeCloseTo(11.7, 1); expect(m.w[1]).toBeCloseTo(6.7, 1);
    const raster = [0.9, 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3].flatMap((l) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => kansCitroen(m, l, g)));
    expect(raster.some(twijfelt)).toBe(true);
  });
  it('één neuron haalt de bocht niet, drie en zes wel', () => {
    expect(PLANTEN.filter((p) => p.goed)).toHaveLength(30); expect(PLANTEN).toHaveLength(60);
    expect([2, 3, 6].map((h) => paramCount(plantNet(h)))).toEqual([9, 13, 25]);
    const na = (h: number, stappen: number) => { let n = plantNet(h); for (let i = 0; i < stappen; i++) n = plantStap(n); return plantGoed(n); };
    expect(na(1, 1000)).toBeLessThan(45);
    expect(na(2, 1000)).toBeLessThan(57);
    expect(na(3, 1000)).toBe(60); expect(na(6, 1000)).toBe(60);
  });
  it('het lettermodel leert namen, haalt het doel niet met één letter terug en gaat met drie overleren', () => {
    expect([PLAATSEN.length, PLAATS_OEFEN.length, PLAATS_TOETS.length]).toEqual([128, 103, 25]);
    expect(new Set(PLAATSEN).size).toBe(128);
    for (const p of PLAATSEN) expect(p).toMatch(/^[a-z]{3,}$/);
    expect(letterFout(letterNet(1), voorbeelden(PLAATS_OEFEN, 1))).toBeCloseTo(Math.log(TEKENS), 5);
    const loop = (terug: number, stappen: number[]) => {
      let m = letterNet(terug), n = 0; const d = voorbeelden(PLAATS_OEFEN, terug), q = voorbeelden(PLAATS_TOETS, terug);
      expect(d).toHaveLength(867); expect(letterGetallen(m)).toBe(terug * 729);
      return stappen.map((s) => { for (; n < s; n++) m = letterStap(m, d, 10); return [letterFout(m, d), letterFout(m, q), m] as const; });
    };
    const een = loop(1, [50, 100, 200, 300]);
    expect(Math.min(...een.map((x) => x[1]))).toBeGreaterThan(NAMEN_DOEL);
    expect(loop(2, [100])[0][1]).toBeLessThan(NAMEN_DOEL);
    const [honderd, eind] = loop(3, [100, 600]);
    expect(honderd[1]).toBeCloseTo(2.19, 2); expect(eind[0]).toBeCloseTo(1.4, 1); expect(eind[1]).toBeCloseTo(2.4, 1);
    expect(letterKansen(honderd[2], [1, 2, 3]).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9);
    const namen = verzinVijf(honderd[2], rng(3));
    expect(namen).toHaveLength(5);
    for (const n of namen) expect(n).toMatch(/^[A-Z][a-z]{2,13}$/);
  });
});
