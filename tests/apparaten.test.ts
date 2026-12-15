import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { APP_CHAPTER_ID, APP_LESSONS, APP_PARTS, KLANK_DOELEN, OOR_GELUIDEN, ONWEER_SECONDEN, TOON_DOELEN, VERSTERKER } from '../src/content/apparaten-lessen';
import { PAD_VERHAAL_IDS } from '../src/content/pad-verhaal';
import { besteVersterking, afgeplat, isToon, onweerKm, oorVeilig, schuifNaarHz, uitTop, veiligeUren, zelfdeKlank, zelfdeToon } from '../src/apparaten-core';
import { PATHS } from '../src/paths';

describe('pad Hoe apparaten werken', () => {
  it('heeft lessen met kaarten, niveaus en vragen', () => {
    const slugs = new Set<string>();
    for (const L of APP_LESSONS) {
      expect(L.slug.startsWith('app-'), L.slug).toBe(true);
      expect(slugs.has(L.slug), L.slug).toBe(false);
      slugs.add(L.slug);
      expect(L.cards.length, L.slug).toBeGreaterThanOrEqual(4);
      for (const c of L.cards) expect(c.levels, L.slug).toBeTruthy();
      expect(L.quiz.length, L.slug).toBeGreaterThanOrEqual(3);
      for (const q of L.quiz) { expect(q.a).toBe(0); expect(q.opts.length).toBe(4); }
    }
  });

  it('heeft voor elk proefje een werkend onderdeel', () => {
    const src = readFileSync('src/apparaten.ts', 'utf8');
    const m = src.match(/widgets: \{([^}]*)\}/);
    expect(m).toBeTruthy();
    const keys = m![1].split(',').map((x) => x.split(':')[0].trim());
    for (const L of APP_LESSONS) expect(keys, L.slug).toContain(L.widget.w);
  });

  it('staat als pad met verhaal en hoofdstuk, en elk deel begint bij een bestaande les', () => {
    const p = PATHS.find((x) => x.key === 'apparaten');
    expect(p?.chapters).toEqual([PAD_VERHAAL_IDS.apparaten, APP_CHAPTER_ID]);
    for (const d of APP_PARTS) expect(APP_LESSONS.some((L) => L.slug === d.first), d.first).toBe(true);
  });

  it('rekent geluid goed uit', () => {
    expect(onweerKm(3)).toBe(1);
    expect(onweerKm(12)).toBe(4);
    for (const s of ONWEER_SECONDEN) expect(onweerKm(s)).toBeGreaterThan(0);
    expect(zelfdeToon(205, 4, [200, 4])).toBe(true);
    expect(zelfdeToon(230, 4, [200, 4])).toBe(false);
    expect(zelfdeToon(200, 3, [200, 4])).toBe(false);
    expect(TOON_DOELEN.length).toBeGreaterThan(0);
    expect(veiligeUren(85)).toBe(8);
    expect(veiligeUren(88)).toBe(4);
    for (const g of OOR_GELUIDEN) expect(typeof oorVeilig(g.db, g.uur)).toBe('boolean');
    expect(OOR_GELUIDEN.some((g) => oorVeilig(g.db, g.uur))).toBe(true);
    expect(OOR_GELUIDEN.some((g) => !oorVeilig(g.db, g.uur))).toBe(true);
    expect(isToon(19)).toBe(false);
    expect(isToon(20)).toBe(true);
    expect(schuifNaarHz(0)).toBe(1);
    expect(schuifNaarHz(100)).toBe(1000);
    expect(zelfdeKlank(KLANK_DOELEN[0], [...KLANK_DOELEN[0]])).toBe(true);
    expect(zelfdeKlank(KLANK_DOELEN[0], KLANK_DOELEN[1])).toBe(false);
  });

  it('vindt de grootste versterking zonder afplatten', () => {
    const v = besteVersterking(VERSTERKER.in, VERSTERKER.voeding);
    expect(v).toBe(16);
    expect(afgeplat(VERSTERKER.in, v, VERSTERKER.voeding)).toBe(false);
    expect(afgeplat(VERSTERKER.in, v + 1, VERSTERKER.voeding)).toBe(true);
    expect(uitTop(VERSTERKER.in, 30, VERSTERKER.voeding)).toBe(VERSTERKER.voeding);
  });
});
