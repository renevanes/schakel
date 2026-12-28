/** Het pad Wiskunde achter techniek: opbouw, lessen en de getallen achter de proefjes. */
import { describe, expect, it } from 'vitest';
import { PATHS } from '../src/paths.ts';
import { PAD_VERHAAL_IDS } from '../src/content/pad-verhaal.ts';
import { WISKUNDE_VERHAAL } from '../src/content/pad-verhaal-wiskunde.ts';
import {
  ACCU_LIJN, AFLEES_DOELEN, AS_MAX, BITS_DOELEN, EENHEDEN_KEUZES, EENHEDEN_RONDES, GROEI_MAX_JAAR, HELLING_RONDES, LOG_KEUZES, LOG_RONDES, METINGEN, METING_KEUZES, METING_RONDES,
  NOTATIE_KEUZES, NOTATIE_RONDES, OMGEKEERD_DOELEN, OMGEKEERD_MAX, OMGEKEERD_MIN, OMGEKEERD_STAP, OMGEKEERD_WATT, PIEK_DOELEN, PROCENT_KEUZES, PROCENT_RONDES, STAVEN,
  VERHOUDING_MAX, VERHOUDING_RONDES, VERHOUDING_STAP, VOORVOEGSELS, VOORVOEGSEL_RIJEN, WISKUNDE_CHAPTER_ID, WISKUNDE_LESSONS, WISKUNDE_PARTS, gewoneGroei, verdubbelGroei, zonKw,
} from '../src/content/wiskunde-lessen.ts';

describe('pad Wiskunde achter techniek', () => {
  it('heeft een verhaal en één hoofdstuk met vijf delen die elk met een bestaande les beginnen', () => {
    const p = PATHS.find((x) => x.key === 'wiskunde');
    expect(p?.chapters).toEqual([PAD_VERHAAL_IDS.wiskunde, WISKUNDE_CHAPTER_ID]);
    expect(WISKUNDE_VERHAAL.lessons).toHaveLength(3);
    expect(WISKUNDE_PARTS).toHaveLength(6);
    for (const d of WISKUNDE_PARTS) expect(WISKUNDE_LESSONS.some((L) => L.slug === d.first), d.first).toBe(true);
    expect(new Set(WISKUNDE_LESSONS.map((L) => L.slug)).size).toBe(WISKUNDE_LESSONS.length);
  });
  it('geeft elke les minstens vijf kaarten met twee niveaus, drie vragen, drie kernpunten en een eigen proefje', () => {
    const widgets = new Set<string>();
    for (const L of WISKUNDE_LESSONS) {
      expect(L.slug.startsWith('wis-'), L.slug).toBe(true);
      expect(L.cards.length, L.slug).toBeGreaterThanOrEqual(5);
      expect(L.quiz.length, L.slug).toBeGreaterThanOrEqual(3);
      expect(L.widget, L.slug).toBeTruthy();
      widgets.add(L.widget!.w);
    }
    expect(widgets.size).toBe(WISKUNDE_LESSONS.length);
  });
});

describe('de getallen achter de proefjes kloppen', () => {
  it('Verhouding: elke hoogte ligt op de schuif', () => {
    for (const r of VERHOUDING_RONDES) { const h = (r.breed * r.v[1]) / r.v[0]; expect(h % VERHOUDING_STAP).toBe(0); expect(h).toBeLessThanOrEqual(VERHOUDING_MAX); }
  });
  it('Procenten, eenheden, notatie, logaritmen en metingen: het goede antwoord staat tussen de keuzes', () => {
    expect(PROCENT_RONDES.map((r) => r.goed)).toEqual([4000 * 0.2, 1000 * 0.2, (20 / 25) * 100, 100 * 1.21].map((x) => Math.round(x * 100) / 100));
    for (const [rondes, keuzes] of [[PROCENT_RONDES, PROCENT_KEUZES], [EENHEDEN_RONDES, EENHEDEN_KEUZES], [LOG_RONDES, LOG_KEUZES], [METING_RONDES, METING_KEUZES]] as const)
      for (const r of rondes) expect(keuzes).toContain(r.goed);
    expect(EENHEDEN_RONDES.map((r) => r.goed)).toEqual([36 / 3.6, 100 / 8, 2 * 3600, (3 * 3.6)]);
    expect(LOG_RONDES.map((r) => r.goed)).toEqual([Math.log10(1000), Math.log2(1024), 6, Math.log2(32)]);
    for (const r of NOTATIE_RONDES) {
      expect(NOTATIE_KEUZES).toContain(r.macht);
      expect(+r.voor[1] * 10 ** r.macht).toBeCloseTo(+r.getal[1].replace(/,/g, ''), 9);
    }
    const som = METINGEN.reduce((a, b) => a + b, 0), rij = [...METINGEN].sort((a, b) => a - b);
    expect(METING_RONDES.map((r) => r.goed)).toEqual([som / METINGEN.length, rij[2], (som - 212) / 4]);
  });
  it('Omgekeerd evenredig: elke spanning bij een doelstroom ligt op de schuif', () => {
    for (const a of OMGEKEERD_DOELEN) { const u = OMGEKEERD_WATT / a; expect(u % OMGEKEERD_STAP).toBe(0); expect(u).toBeGreaterThanOrEqual(OMGEKEERD_MIN); expect(u).toBeLessThanOrEqual(OMGEKEERD_MAX); }
  });
  it('Bits: het doel is het kleinste aantal bits dat genoeg is', () => {
    for (const d of BITS_DOELEN) { expect(2 ** d.bits).toBeGreaterThanOrEqual(d.n); expect(2 ** (d.bits - 1)).toBeLessThan(d.n); }
  });
  it('Voorvoegsels: elke keuze komt precies één keer voor', () => {
    expect(VOORVOEGSEL_RIJEN.map((r) => r.right).sort()).toEqual(VOORVOEGSELS.map((_, i) => i));
  });
  it('Groei: verdubbelen haalt de gewone groei in jaar 10 in, en is na 20 jaar 25 keer zo groot', () => {
    expect(verdubbelGroei(8)).toBeLessThan(gewoneGroei(8));
    expect(verdubbelGroei(10)).toBeGreaterThan(gewoneGroei(10));
    expect(Math.round(verdubbelGroei(GROEI_MAX_JAAR) / gewoneGroei(GROEI_MAX_JAAR))).toBe(25);
  });
  it('Grafieken: aflezen, helling, piek en as kloppen', () => {
    for (const p of AFLEES_DOELEN) expect(ACCU_LIJN.filter((x) => x === p)).toHaveLength(1);
    expect(new Set(HELLING_RONDES.map((r) => r.vast + '/' + r.cent)).size).toBe(HELLING_RONDES.length);
    const uren = Array.from({ length: 15 }, (_, i) => 6 + i);
    expect(uren.reduce((b, u) => (zonKw(u) > zonKw(b) ? u : b))).toBe(PIEK_DOELEN[0].uur);
    expect(zonKw(PIEK_DOELEN[1].uur)).toBe(0);
    expect(zonKw(PIEK_DOELEN[2].uur)).toBeCloseTo(zonKw(10), 9);
    expect((STAVEN.b - AS_MAX) / (STAVEN.a - AS_MAX)).toBe(3);
  });
});
