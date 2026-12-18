import { describe, expect, it } from 'vitest';
import { AI_DIEP_LEREN } from '../src/content/ai-diep/leren-beter';
import { AI_TECH_LESSONS, AI_TECH_PARTS } from '../src/content/ai-lessen';
import {
  BATCH_SIZES, INIT_SCALES, OPTIM_RATES, RIDGE_LAMBDAS, batchNoise, batchOk, batchSteps, initOk, initSpread, optimEnd, optimOk, ridgeBest, ridgeErrors, searchBest, searchOk, SEARCH_POINTS,
} from '../src/ai-diep-core';

const DELEN = [AI_DIEP_LEREN];

describe('deep dive Hoe AI werkt', () => {
  it('staat in Onder de motorkap, elk deel aaneengesloten met een eigen nummer, met niveauteksten op elke kaart', () => {
    for (const deel of DELEN) {
      const at = AI_TECH_LESSONS.indexOf(deel[0]);
      expect(at).toBeGreaterThan(0);
      expect(AI_TECH_LESSONS.slice(at, at + deel.length)).toEqual(deel);
      expect(AI_TECH_PARTS.some((p) => p.first === deel[0].slug && p.nr! >= 6)).toBe(true);
      for (const l of deel) {
        expect(l.slug).toMatch(/^ai-vak-/);
        expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(6);
        expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(4);
        for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
      }
    }
  });
  it('deel 6: alleen vaart en Adam komen met het goede leertempo beneden, gewoon bergaf nooit', () => {
    expect(OPTIM_RATES.filter((r) => optimOk('gewoon', r))).toEqual([]);
    expect(OPTIM_RATES.filter((r) => optimOk('momentum', r))).toEqual([0.05]);
    expect(OPTIM_RATES.filter((r) => optimOk('adam', r))).toEqual([0.3]);
    expect(optimEnd('gewoon', 0.3)).toBe(Infinity);
    expect(optimEnd('gewoon', 0.05)).toBeGreaterThan(0.5);
  });
  it('deel 6: alleen een portie van 32 heeft weinig ruis en genoeg stappen', () => {
    expect(batchSteps(32)).toBe(38);
    expect(batchSteps(64, 6400)).toBe(100);
    expect(batchNoise(32)).toBeCloseTo(0.18, 2);
    expect(batchNoise(4) / batchNoise(16)).toBeCloseTo(2);
    expect(BATCH_SIZES.filter(batchOk)).toEqual([32]);
  });
  it('deel 6: zonder strafje overleert de kromme, met 0,01 raakt hij nieuwe punten het best, met 1 te vlak', () => {
    const e0 = ridgeErrors(0), e1 = ridgeErrors(0.01), e2 = ridgeErrors(1);
    expect(e0.train).toBeLessThan(1e-6);
    expect(e0.val).toBeGreaterThan(2.5);
    expect(e0.biggest).toBeGreaterThan(40);
    expect(e1.train).toBeCloseTo(0.012, 3);
    expect(e1.val).toBeCloseTo(0.015, 3);
    expect(e2.val).toBeCloseTo(0.14, 2);
    expect(ridgeBest()).toBe(0.01);
    expect(RIDGE_LAMBDAS).toContain(0.01);
  });
  it('deel 6: beginwaarden 0,1 of rechtzetten houden het signaal in balans', () => {
    expect(initSpread(0.2, false).at(-1)).toBe(2 ** 20);
    expect(initSpread(0.05, false).at(-1)).toBeCloseTo(2 ** -20);
    expect(INIT_SCALES.filter((s) => initOk(s, false))).toEqual([0.1]);
    expect(INIT_SCALES.every((s) => initOk(s, true))).toBe(true);
  });
  it('deel 6: willekeurig zoeken vindt een score van 0,9, het rooster niet', () => {
    expect(new Set(SEARCH_POINTS.rooster.map(([l]) => l)).size).toBe(3);
    expect(new Set(SEARCH_POINTS.willekeurig.map(([l]) => l)).size).toBe(9);
    expect(searchOk('rooster')).toBe(false);
    expect(searchOk('willekeurig')).toBe(true);
    expect(searchBest('rooster')).toBeCloseTo(0.85, 2);
  });
});
