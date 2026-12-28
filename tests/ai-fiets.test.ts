import { describe, expect, it } from 'vitest';
import { RITTEN, RITTEN_START, TOETS, besteModel, doorgeschoten, foutVan, geleerd, goedGeraden, grensStap, leerstap, rittenKlaar, rittenTekst, rittenUit, stapgroottes, toetsKlopt, voorspel, vreemd, type Fietsmodel, type Rit } from '../src/ai-fiets-core.ts';

const train = (d: readonly Rit[], stap: number, n: number): Fietsmodel => { let m = { perKm: 0, vast: 0 }; for (let i = 0; i < n; i++) m = leerstap(m, d, stap); return m; };

describe('Maak zelf een model: de fietstocht', () => {
  it('de getallen in de lessen kloppen', () => {
    expect(foutVan({ perKm: 0, vast: 0 }, RITTEN)).toBeCloseTo(282.8, 5);
    expect(foutVan({ perKm: 4, vast: 1 }, RITTEN)).toBeCloseTo(0.6, 5);
    const een = train(RITTEN, 0.01, 1);
    expect(een.perKm).toBeCloseTo(1.3, 5); expect(een.vast).toBeCloseTo(0.304, 5); expect(foutVan(een, RITTEN)).toBeCloseTo(132.7, 1);
    expect(foutVan(train(RITTEN, 0.01, 10), RITTEN)).toBeCloseTo(0.58, 2);
    const laat = train(RITTEN, 0.01, 500);
    expect(laat.perKm).toBeCloseTo(3.9, 1); expect(laat.vast).toBeCloseTo(1.9, 1); expect(foutVan(laat, RITTEN)).toBeCloseTo(0.19, 2);
    expect([1, 2, 3].map((n) => Math.round(foutVan(train(RITTEN, 0.08, n), RITTEN)))).toEqual([657, 1528, 3554]);
    const best = besteModel(RITTEN);
    expect(best.perKm).toBeCloseTo(3.87, 2); expect(best.vast).toBeCloseTo(2.03, 2); expect(foutVan(best, RITTEN)).toBeCloseTo(0.18, 2);
    expect(voorspel(best, 4)).toBeCloseTo(17.5, 1); expect(Math.round(voorspel(best, 100))).toBe(389);
    expect(besteModel(RITTEN_START).perKm).toBeCloseTo(3.1, 1); expect(Math.round(besteModel(RITTEN_START).vast)).toBe(11);
    expect(grensStap(RITTEN)).toBeCloseTo(0.063, 3);
  });
  it('de foute rit valt op en de verbeterde lijst is goed', () => {
    expect(RITTEN_START.filter((r) => vreemd(r, RITTEN_START))).toEqual([[3, 45]]);
    expect(rittenKlaar(RITTEN_START)).toBe(false);
    expect(rittenKlaar(RITTEN)).toBe(true);
    expect(rittenKlaar(RITTEN.slice(1))).toBe(false);
  });
  it('raden lukt met de knoppen en niet zonder te draaien', () => {
    expect(goedGeraden({ perKm: 2, vast: 0 }, RITTEN)).toBe(false);
    expect(goedGeraden({ perKm: 4, vast: 1.5 }, RITTEN)).toBe(true);
  });
  it('ook met eigen ritten leert het model met een kleine en middelste stap, en schiet het door met de grote', () => {
    expect(stapgroottes(RITTEN)).toEqual([0.01, 0.03, 0.08]);
    for (const d of [RITTEN, [[0.5, 4], [1, 6], [1.5, 8], [2, 9], [2.5, 12]], [[10, 38], [20, 77], [35, 130], [50, 190], [80, 320]], [[1, 13], [2, 24], [3, 37], [4, 49], [5, 58]]] as Rit[][]) {
      const [klein, middel, groot] = stapgroottes(d);
      expect(foutVan(train(d, klein, 100), d)).toBeLessThan(foutVan({ perKm: 0, vast: 0 }, d) / 20);
      expect(geleerd(train(d, middel, 20000), d)).toBe(true);
      expect(doorgeschoten(train(d, groot, 200), d)).toBe(true);
    }
    expect(geleerd(train(RITTEN, 0.03, 100), RITTEN)).toBe(true);
    expect(geleerd(train(RITTEN, 0.01, 10), RITTEN)).toBe(false);
  });
  it('de toets heeft ritten die kloppen en ritten die misgaan', () => {
    expect(TOETS.map((_, i) => toetsKlopt(i))).toEqual([true, false, true, false, false]);
  });
  it('eigen ritten gaan heel in en uit de opslag, en rommel telt niet', () => {
    const d: Rit[] = [[1.5, 7], [2, 10], [3, 13.5], [5, 22], [6, 25]];
    expect(rittenUit(rittenTekst(d))).toEqual(d);
    for (const s of [undefined, '', 'x:y', '1:2', '1:6,2:10,3:45,5:22,6:25']) expect(rittenUit(s)).toBeNull();
  });
});
