/**
 * Pad Energie en elektriciteit (keuze Rene, 20 dec 2026): de nieuwe lessen, de verhuisde delen uit Hoe apparaten werken
 * en de rekenregels achter de nieuwe proefjes.
 */
import { HERSTART_START, HERSTART_STAPPEN } from '../src/content/energie-lessen.ts';
import { SCHIJN_KEUZES, SCHIJN_RONDES } from '../src/content/apparaten/vakroute-energie.ts';
import { schijnbaarVermogen } from '../src/apparaten-core.ts';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COP_KEUZES, COP_RONDES, ENERGIE_CHAPTER_ID, ENERGIE_KETEN, ENERGIE_KETEN_START, ENERGIE_LESSONS, ENERGIE_PARTS, JOULE_KEUZES, JOULE_RONDES, RAAM_KEUZES, RAAM_M2, RAAM_RONDES, RAAM_VERSCHIL, RENDEMENT_KEUZES, RENDEMENT_RONDES, TIL_KEUZES, TIL_RONDES, WATER_KEUZES, WATER_KJ, WATER_RONDES, WARMTE_WEGEN, WARMTE_WEG_RIJEN } from '../src/content/energie-lessen.ts';
import { APP_LESSONS, APP_PARTS } from '../src/content/apparaten-lessen.ts';
import { PAD_VERHAAL_IDS } from '../src/content/pad-verhaal.ts';
import { PATHS } from '../src/paths.ts';
import * as T from '../src/content/energie-thuis.ts';
import { KERNENERGIE_PROEVEN } from '../src/content/kernenergie-proeven.ts';

describe('pad Energie en elektriciteit', () => {
  it('staat als pad met verhaal en hoofdstuk, met Energie uitgerekend bij Verdieping', () => {
    const p = PATHS.find((x) => x.key === 'energie');
    expect(p?.chapters).toEqual([PAD_VERHAAL_IDS.energie, ENERGIE_CHAPTER_ID]);
    expect(p?.extraParts).toEqual([ENERGIE_CHAPTER_ID + '-7']);
    for (const d of ENERGIE_PARTS) expect(ENERGIE_LESSONS.some((L) => L.slug === d.first), d.first).toBe(true);
  });

  it('heeft de energiedelen niet meer in Hoe apparaten werken, en de verhuisde lessen houden hun naam', () => {
    const weg = ['app-wat-er-in-een-batterij-gebeurt', 'app-watt-en-kilowattuur', 'app-het-stroomnet', 'app-stroom-maakt-een-magneet', 'app-vak-accu-doorgerekend'];
    for (const s of weg) {
      expect(APP_LESSONS.some((L) => L.slug === s), s).toBe(false);
      expect(ENERGIE_LESSONS.some((L) => L.slug === s), s).toBe(true);
    }
    expect(APP_PARTS.some((d) => /Batterij|Stroom in huis|stroomnet|Magneten|Energie uitgerekend/.test(d.title[0]))).toBe(false);
    expect(new Set(ENERGIE_LESSONS.map((L) => L.slug)).size).toBe(ENERGIE_LESSONS.length);
  });

  it('heeft nieuwe lessen met vijf kaarten, niveaus, vragen en kernpunten', () => {
    const nieuw = ENERGIE_LESSONS.filter((L) => L.slug.startsWith('energie-'));
    expect(nieuw.length).toBe(26);
    for (const L of nieuw) {
      expect(L.cards.length, L.slug).toBeGreaterThanOrEqual(5);
      for (const c of L.cards) expect(c.levels?.bouwer && c.levels?.maker, L.slug).toBeTruthy();
      expect(L.quiz.length, L.slug).toBeGreaterThanOrEqual(3);
      expect(L.quiz.some((q) => q.kind === 'multiple' || q.kind === 'order'), L.slug).toBe(true);
    }
  });

  it('heeft voor elk proefje een werkend onderdeel', () => {
    const src = readFileSync('src/energie.ts', 'utf8');
    const m = src.match(/widgets: \{([^}]*)\}/);
    expect(m).toBeTruthy();
    const keys = m![1].split(',').map((x) => x.split(':')[0].trim()).concat(Object.keys(KERNENERGIE_PROEVEN));
    for (const L of ENERGIE_LESSONS) expect(keys, L.slug).toContain(L.widget.w);
  });

  it('rekent het schijnbare vermogen goed uit en begint het herstarten door elkaar', () => {
    expect([...HERSTART_START].sort()).toEqual(HERSTART_STAPPEN.map((_, i) => i));
    expect(SCHIJN_RONDES.map((r) => schijnbaarVermogen(r.p, r.q))).toEqual([1000, 500, 1300, 800]);
    for (const r of SCHIJN_RONDES) expect(SCHIJN_KEUZES).toContain(schijnbaarVermogen(r.p, r.q));
  });

  it('rekent de proefjes van Wat energie is goed uit, met het antwoord altijd tussen de keuzes', () => {
    expect([...ENERGIE_KETEN_START].sort()).toEqual(ENERGIE_KETEN.map((_, i) => i));
    expect(TIL_RONDES.map((r) => Math.round(r.kg * 10 * r.m))).toEqual([10, 1, 40, 1500]);
    for (const r of TIL_RONDES) expect(TIL_KEUZES).toContain(Math.round(r.kg * 10 * r.m));
    expect(JOULE_RONDES.map((r) => r.w * r.s)).toEqual([600, 3000, 18000, 360000]);
    for (const r of JOULE_RONDES) expect(JOULE_KEUZES).toContain(r.w * r.s);
    for (const r of RENDEMENT_RONDES) {
      expect(r.nuttig).toBeLessThan(r.erin);
      expect(RENDEMENT_KEUZES).toContain(Math.round((r.nuttig / r.erin) * 100));
    }
  });

  it('rekent de proefjes van Warmte goed uit', () => {
    expect(WATER_RONDES.map((r) => Math.round(r.liter * WATER_KJ * r.graden))).toEqual([42, 84, 168, 420]);
    for (const r of WATER_RONDES) expect(WATER_KEUZES).toContain(Math.round(r.liter * WATER_KJ * r.graden));
    expect(RAAM_RONDES.map((r) => Math.round(r.u * RAAM_M2 * RAAM_VERSCHIL))).toEqual([180, 90, 36, 18]);
    for (const r of RAAM_RONDES) expect(RAAM_KEUZES).toContain(Math.round(r.u * RAAM_M2 * RAAM_VERSCHIL));
    for (const r of COP_RONDES) expect(COP_KEUZES).toContain(r.vraag === 'warmte' ? r.kwh * r.cop : r.kwh / r.cop);
    for (const r of WARMTE_WEG_RIJEN) expect(r.right).toBeLessThan(WARMTE_WEGEN.length);
    expect(new Set(WARMTE_WEG_RIJEN.map((r) => r.right)).size).toBe(WARMTE_WEGEN.length);
  });

  it('stuurt de oude hoofdstukadressen door naar het nieuwe pad', () => {
    const src = readFileSync('src/pages.ts', 'utf8');
    for (const [oud, nieuw] of [['29-6', '42-3'], ['29-13', '42-4'], ['29-14', '42-5'], ['29-7', '42-6'], ['29-12', '42-7']])
      expect(src, oud).toContain("'apparaten/" + oud + "': 'energie/" + nieuw + "'");
  });

  it('heeft de delen Energie thuis en Water in huis met elk vijf lessen, en rekent hun proefjes goed uit', () => {
    for (const nr of [8, 9]) {
      const d = ENERGIE_PARTS.find((x) => x.nr === nr);
      expect(d, String(nr)).toBeTruthy();
      expect(ENERGIE_LESSONS.some((L) => L.slug === d!.first)).toBe(true);
    }
    expect([...T.VERBRUIK_START].sort()).toEqual(T.VERBRUIK_POSTEN.map((_, i) => i));
    expect([...T.ZUIVER_START].sort()).toEqual(T.ZUIVER_STAPPEN.map((_, i) => i));
    expect([...T.WATER_START].sort()).toEqual(T.WATER_POSTEN.map((_, i) => i));
    for (const r of T.SLUIP_RONDES) expect(T.SLUIP_KEUZES).toContain(Math.round((r.w * T.JAAR_UUR) / 1000));
    for (const r of T.KOSTEN_RONDES) expect(T.KOSTEN_KEUZES).toContain(Math.round(r.kwh * T.KWH_PRIJS));
    for (const r of T.GAS_RONDES) expect(T.GAS_KEUZES).toContain(r * T.GAS_KWH);
    for (const r of T.DOUCHE_RONDES) expect(T.DOUCHE_KEUZES).toContain(r.min * r.lpm);
    for (const r of T.DRUK_RONDES) expect(T.DRUK_KEUZES).toContain(r / 10);
    for (const r of T.WARM_RONDES) expect(T.WARM_KEUZES).toContain(Math.round(r * T.WARM_KWH_PER_LITER * 10) / 10);
    expect(T.RIOOL_MAG.some((x) => x.mag) && T.RIOOL_MAG.some((x) => !x.mag)).toBe(true);
  });
});
