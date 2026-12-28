import { describe, expect, it } from 'vitest';
import { CNOT, DOELEN, HA, begin, delers, gelijk, groverRondes, kansen, markeer, periode, poorten, spiegel, verstrengeld, welkeOm, kansFoutDrie } from '../src/quantum-core.ts';
import { FOUT_RONDES, KANS_RONDES, RITME_KEUZES, RITME_RONDES } from '../src/content/quantum-lessen.ts';

/* De getallen uit de lessen van Quantumcomputers van binnen (18-6) kloppen met de rekenregels van de proefjes. */
describe('quantumcomputers van binnen', () => {
  it('maakt elk doel van de poortpuzzel met de kortste rij', () => {
    for (const d of DOELEN) expect(gelijk(poorten(d.kort), d.s)).toBe(true);
    expect(gelijk(poorten('HZH'), [0, 1])).toBe(true);
  });
  it('maakt met H op A en A stuurt B een verstrengeld paar', () => {
    const s = CNOT(HA([1, 0, 0, 0]));
    expect(verstrengeld(s)).toBe(true);
    expect(kansen(s).map((k) => Math.round(k * 100))).toEqual([50, 0, 0, 50]);
    expect(verstrengeld(HA([1, 0, 0, 0]))).toBe(false);
  });
  it('rekent Grover bij 8 vakjes uit zoals de les: 78, 94,5 en 33 procent', () => {
    let s = begin(8);
    const na: number[] = [];
    for (let i = 0; i < 3; i++) { s = spiegel(markeer(s, 5)); na.push(kansen(s)[5]); }
    expect(na.map((k) => Math.round(k * 1000) / 10)).toEqual([78.1, 94.5, 33]);
    expect(groverRondes(8)).toBe(2);
    expect(groverRondes(1_000_000)).toBe(785);
  });
  it('vindt het ritme en de delers uit de les', () => {
    expect(periode(7, 15)).toBe(4);
    expect(delers(7, 15)).toEqual([3, 5]);
    expect(delers(2, 21)).toEqual([7, 3]);
    for (const r of RITME_RONDES) expect(RITME_KEUZES).toContain(periode(r.a, r.n));
  });
  it('vindt elke fout en rekent de kans van de herhalingscode uit', () => {
    expect(FOUT_RONDES.map(welkeOm)).toEqual([1, 2, 3, 0]);
    expect(Math.round(kansFoutDrie(0.01) * 10000)).toBe(3);
    for (const r of KANS_RONDES) expect(Math.abs(r.b * r.b * 100 - r.goed)).toBeLessThan(1);
  });
});
