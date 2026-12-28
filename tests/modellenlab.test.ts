import { describe, expect, it } from 'vitest';
import { MAX_NAAM, getal } from '../src/modellenlab-basis.ts';
import { MAX_RIJEN, MIN_RIJEN, VOORBEELDEN, beste, buiten, ernaast, gebrek, leeg, leer, leesLijst, oefenRijen, ontspoord, stapgroottes, toets, toetsRijen, uitgeleerd, vanVoorbeeld, vreemdeRij, type Getal } from '../src/modellenlab-core.ts';
import { inpakken, uitpakken, zuiver } from '../src/modellenlab-pak.ts';
import { MAX_STAPPEN, MIN_WOORDEN, NAAM_VOORBEELDEN, besteStap, leesWoorden, lerenVan, letterKans, toets as toetsNaam, vanNaamVoorbeeld, type Naam } from '../src/modellenlab-naam-core.ts';
import { MIN_SOORT, SOORT_VOORBEELDEN, aantal, begin, bewaarNet, genoeg, goed, kans, netVan, samples, stap, toets as toetsSoort, vanSoortVoorbeeld, verdeel, type Soort } from '../src/modellenlab-soort-core.ts';

const train = (p: Getal, maat: number, n: number): Getal => {
  const o = oefenRijen(p), stap = stapgroottes(o, p.aan)[maat];
  return { ...p, m: { ...leer(leeg(p.aan), o, p.aan, stap, n), n } };
};

describe('Modellenlab: een getal voorspellen', () => {
  for (const v of VOORBEELDEN) {
    it(v.sleutel + ': leert uit de voorbeelden en doorstaat de toets', () => {
      const p = vanVoorbeeld(v, 0), o = oefenRijen(p);
      expect(gebrek(p)).toBeNull();
      expect(vreemdeRij(p)).toBe(-1);
      expect(toetsRijen(p).length).toBeGreaterThanOrEqual(2);
      expect(v.invoer.every((x) => x.every((s) => s.length <= MAX_NAAM))).toBe(true);
      const klaar = train(p, 1, 200);
      expect(uitgeleerd(klaar.m!, o, p.aan)).toBe(true);
      expect(toets(klaar).oordeel).toBe('goed');
      expect(uitgeleerd(train(p, 0, 5).m!, o, p.aan)).toBe(false);
      expect(uitgeleerd(train(p, 0, 1000).m!, o, p.aan)).toBe(true);
      expect(ontspoord(train(p, 2, 200).m!, o, p.aan)).toBe(true);
    });
    it(v.sleutel + ': een typefout valt op', () => {
      const p = vanVoorbeeld(v, 0), n = p.invoer.length;
      p.rijen[4][n] *= 10;
      expect(vreemdeRij(p)).toBe(4);
    });
  }
  it('vindt hetzelfde model als de rekenregel in één keer', () => {
    const p = vanVoorbeeld(VOORBEELDEN[0], 0), o = oefenRijen(p), a = train(p, 1, 2000).m!, b = beste(o, p.aan);
    a.w.forEach((x, i) => expect(x).toBeCloseTo(b.w[i], 3));
    expect(a.b).toBeCloseTo(b.b, 3);
  });
  it('wind meenemen maakt de fietstocht beter', () => {
    const p = vanVoorbeeld(VOORBEELDEN[0], 0), t = toetsRijen(p), o = oefenRijen(p);
    expect(ernaast(beste(o, [0, 1]), t, [0, 1])).toBeLessThan(ernaast(beste(o, [0]), t, [0]));
  });
  it('zegt eerlijk dat toeval niet te leren is', () => {
    const p: Getal = { bank: 'getal', titel: '', invoer: ['x'], uit: 'y', aan: [0], maat: 1, rijen: [[1, 5], [2, 9], [3, 1], [4, 8], [5, 2], [6, 1], [7, 9], [8, 4], [9, 2], [10, 9]] };
    expect(toets(train(p, 1, 200)).oordeel).toBe('gok');
  });
  it('weet wanneer er te weinig gegevens zijn, of steeds dezelfde', () => {
    const p = vanVoorbeeld(VOORBEELDEN[1], 0);
    expect(gebrek({ ...p, rijen: p.rijen.slice(0, MIN_RIJEN - 1) })).toBe('weinig');
    expect(gebrek({ ...p, rijen: Array.from({ length: 8 }, (_, i) => [5, i]) })).toBe('zelfde');
    expect(Number.isFinite(beste([[5, 1], [5, 2]], [0]).w[0])).toBe(true);
  });
  it('waarschuwt bij invoer buiten het bekende', () => {
    const p = vanVoorbeeld(VOORBEELDEN[0], 0);
    expect(buiten(p, [4, 2])).toEqual([]);
    expect(buiten(p, [50, 2])).toEqual([0]);
  });
});

describe('Modellenlab: gegevens lezen, bewaren en delen', () => {
  it('leest getallen met komma en punt', () => {
    expect(getal('3,5')).toBe(3.5); expect(getal(' -2.25 ')).toBe(-2.25); expect(getal('')).toBeNaN(); expect(getal('1e9')).toBeNaN(); expect(getal('99999999')).toBeNaN();
  });
  it('leest een geplakte lijst en telt wat niet past', () => {
    expect(leesLijst('km\tmin\n1\t6\n2,5\t10\n\n3\t4\t5', 2)).toEqual({ rijen: [[1, 6], [2.5, 10]], over: 2 });
    expect(leesLijst('1;6\n2 ; 8', 2).rijen).toEqual([[1, 6], [2, 8]]);
    expect(leesLijst('1 6', 2).rijen).toEqual([[1, 6]]);
  });
  it('komt heel terug uit een link', () => {
    const p = train(vanVoorbeeld(VOORBEELDEN[2], 0), 1, 100), q = uitpakken(inpakken(p)) as Getal;
    expect(q.rijen).toEqual(p.rijen); expect(q.m!.n).toBe(100); expect(q.m!.w[0]).toBeCloseTo(p.m!.w[0], 5);
    expect(uitpakken(inpakken({ ...p, titel: 'Café é' }))!.titel).toBe('Café é');
  });
  it('weigert een kapotte of te grote link', () => {
    const p = vanVoorbeeld(VOORBEELDEN[1], 0);
    expect(uitpakken('rommel')).toBeNull();
    for (const fout of [null, {}, { ...p, invoer: [] }, { ...p, aan: [7] }, { ...p, rijen: [[1]] }, { ...p, rijen: [[1, '<b>']] }, { ...p, rijen: Array(MAX_RIJEN + 1).fill([1, 2]) }]) expect(zuiver(fout)).toBeNull();
    expect(zuiver({ ...p, titel: 'x'.repeat(99), m: { w: [1, 2], b: 0, n: 1 } })).toMatchObject({ titel: 'x'.repeat(MAX_NAAM) });
    expect(zuiver({ ...p, m: { w: [1, 2], b: 0, n: 1 } })!.m).toBeUndefined();
  });
});

const leerSoort = (p: Soort, neuronen: number, n: number, maat = 1): Soort => {
  const q: Soort = { ...p, neuronen, maat }, d = samples(q, verdeel(q).oefen); let net = begin(q);
  for (let i = 0; i < n; i++) net = stap(net, d, maat);
  return { ...q, m: bewaarNet(net, n) };
};
describe('Modellenlab: soorten herkennen', () => {
  for (const v of SOORT_VOORBEELDEN) {
    it(v.sleutel + ': leert de soorten uit elkaar te houden', () => {
      const p = vanSoortVoorbeeld(v, 0), d = verdeel(p);
      expect(genoeg(p)).toBe(true);
      expect(aantal(d.toets, 0)).toBeGreaterThanOrEqual(5); expect(aantal(d.toets, 1)).toBeGreaterThanOrEqual(5);
      const klaar = leerSoort(p, v.neuronen, 1500);
      expect(goed(netVan(klaar), klaar, d.oefen) / d.oefen.length).toBeGreaterThanOrEqual(0.93);
      expect(toetsSoort(klaar).oordeel).toBe('goed');
      expect([...v.soorten, v.assen[0][0], v.assen[1][0], v.titel].every((x) => x.every((s) => s.length <= MAX_NAAM))).toBe(true);
    });
  }
  it('zonder verborgen laag lukken de ring en het kruis niet', () => {
    for (const k of ['plant', 'hoeken']) { const u = toetsSoort(leerSoort(vanSoortVoorbeeld(SOORT_VOORBEELDEN.find((v) => v.sleutel === k)!, 0), 0, 1500)); expect(u.oordeel).not.toBe('goed'); }
  });
  it('komt heel terug uit een link en weigert rommel', () => {
    const p = leerSoort(vanSoortVoorbeeld(SOORT_VOORBEELDEN[1], 0), 4, 50), q = uitpakken(inpakken(p)) as Soort;
    expect(q).toEqual(p);
    expect(kans(netVan(q), q, 5, 5)).toBeCloseTo(kans(netVan(p), p, 5, 5), 6);
    for (const fout of [{ ...p, soorten: ['a'] }, { ...p, stippen: [[99, 1, 0]] }, { ...p, stippen: [[1, 1, 2]] }, { ...p, neuronen: 500 }, { ...p, assen: [{ naam: 'x', van: 5, tot: 5 }, p.assen[1]] }]) expect(zuiver(fout)).toBeNull();
    expect((zuiver({ ...p, neuronen: 2 }) as Soort).m).toBeUndefined();
    expect(genoeg({ ...p, stippen: p.stippen.filter((s) => s[2] === 0) })).toBe(false);
    expect(MIN_SOORT).toBeGreaterThanOrEqual(6);
  });
});

describe('Modellenlab: namen verzinnen', () => {
  const leerNaam = (p: Naam, n: number): Naam => ({ ...p, m: { n } });
  for (const v of NAAM_VOORBEELDEN) for (const taal of [0, 1] as const) {
    it(v.sleutel + (taal ? ' (Engels)' : '') + ': de lijst klopt en is te leren', () => {
      const p = vanNaamVoorbeeld(v, taal);
      expect(leesWoorden(p.woorden.join(', '))).toEqual({ woorden: p.woorden, over: 0 });
      expect(p.woorden.length).toBeGreaterThanOrEqual(MIN_WOORDEN);
      const u = toetsNaam(leerNaam(p, Math.max(5, besteStap(lerenVan(leerNaam(p, 100))))));
      expect(u.oordeel).toBe('goed'); expect(u.toets).toBeGreaterThan(1.5 * u.gok);
    });
  }
  it('leert een lijst uit het hoofd als je te lang traint', () => {
    const p = leerNaam({ ...vanNaamVoorbeeld(NAAM_VOORBEELDEN[1], 0), terug: 3 }, MAX_STAPPEN), l = lerenVan(p);
    expect(toetsNaam(p).oordeel).toBe('onthouden');
    expect(besteStap(l)).toBeLessThan(100);
  });
  it('leest woorden met hoofdletters, accenten en rommel', () => {
    expect(leesWoorden('Café, Zoë\n’s-Gravenhage; café a 12 x'.replace('a 12 x', 'a'))).toEqual({ woorden: ['cafe', 'zoe', 'gravenhage'], over: 3 });
  });
  it('komt terug uit een link en rekent hetzelfde model uit', () => {
    const p = leerNaam(vanNaamVoorbeeld(NAAM_VOORBEELDEN[0], 0), 20), voor = letterKans(lerenVan(p).model, 'utrecht'), q = uitpakken(inpakken(p)) as Naam;
    expect(q).toEqual(p); lerenVan(leerNaam(p, 5));
    expect(letterKans(lerenVan(q).model, 'utrecht')).toEqual(voor);
    for (const fout of [{ ...p, woorden: ['<b>'] }, { ...p, woorden: ['kat', 'kat'] }, { ...p, terug: 9 }, { ...p, woorden: Array.from({ length: 500 }, () => 'kat') }]) expect(zuiver(fout)).toBeNull();
    expect((zuiver({ ...p, m: { n: 1e9 } }) as Naam).m).toBeUndefined();
  });
});
