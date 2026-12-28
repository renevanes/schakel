import { describe, expect, it } from 'vitest';
import { MAX_VRAAG, aantalGetallen, fout, kansenNa, leerStap, lees, maakPraat, nieuwGeheugen, plaatsVan, plekken } from '../src/praat-net.ts';

const maat = { woorden: 9, d: 8, lang: MAX_VRAAG + 6 }, stuk = { tekst: [3, 4, 5, 1, 6, 7, 8, 2], vanaf: 3 };

describe('Tekstmodel met aandacht', () => {
  it('de onderdelen sluiten op elkaar aan en vullen alle getallen', () => {
    let van = 0;
    for (const p of plekken(maat)) { expect(p.van).toBe(van); van += p.rijen * p.kol; }
    expect(aantalGetallen(maat)).toBe(van);
    expect(maakPraat(maat).w).toHaveLength(van);
  });
  it('de aandacht is per woord samen 1 en kijkt nooit vooruit', () => {
    const m = maakPraat(maat), l = lees(m, stuk.tekst, stuk.vanaf);
    for (let t = 0; t < l.n; t++) {
      const rij = [...l.aandacht.slice(t * l.n, (t + 1) * l.n)];
      expect(rij.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 5);
      expect(rij.slice(t + 1).every((a) => a === 0)).toBe(true);
    }
    expect([...kansenNa(m, l, 3)].reduce((a, b) => a + b, 0)).toBeCloseTo(1, 5);
  });
  it('het antwoord begint altijd op dezelfde plaats', () => {
    expect(plaatsVan(3, 3)).toBe(MAX_VRAAG); expect(plaatsVan(7, 7)).toBe(MAX_VRAAG); expect(plaatsVan(2, 3)).toBe(2);
  });
  it('de hellingen kloppen met narekenen in elk onderdeel', () => {
    const m = maakPraat(maat, 5), g = new Float32Array(m.w.length); fout(m, stuk, g);
    for (const p of plekken(maat)) {
      /* De drie steilste getallen van elk onderdeel: daar valt een fout het meest op. */
      const top = Array.from({ length: p.rijen * p.kol }, (_, i) => p.van + i).sort((a, b) => Math.abs(g[b]) - Math.abs(g[a])).slice(0, 3);
      for (const i of top) {
        const w = m.w[i], h = 0.005; m.w[i] = w + h; const na = fout(m, stuk); m.w[i] = w - h; const voor = fout(m, stuk); m.w[i] = w;
        expect(Math.abs((na - voor) / (2 * h) - g[i]), p.deel + ' ' + i).toBeLessThan(0.02 * Math.abs(g[i]) + 0.002);
      }
    }
  });
  it('leert een zin uit het hoofd', () => {
    const m = maakPraat(maat), geheugen = nieuwGeheugen(m), begin = fout(m, stuk);
    for (let i = 0; i < 60; i++) leerStap(m, geheugen, [stuk]);
    expect(fout(m, stuk)).toBeLessThan(begin / 10);
  });
});
