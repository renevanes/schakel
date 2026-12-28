import { describe, expect, it } from 'vitest';
import { BEELD_EN_GELUID, LEREN_BETER, SPELEN, TAALMODEL_VAN_BINNEN, VEILIG } from '../src/lessen/ai/index.ts';
import { naarKijkles } from '../src/lessen/les.ts';
import { AI_TECH_LESSONS, AI_TECH_PARTS } from '../src/content/ai-lessen.ts';
import {
  BATCH_SIZES, INIT_SCALES, OPTIM_RATES, RIDGE_LAMBDAS, batchNoise, batchOk, batchSteps, initOk, initSpread, optimEnd, optimOk, ridgeBest, ridgeErrors, searchBest, searchOk, SEARCH_POINTS,
  BPE_GOAL, MOE_ACTIVE, MOE_COUNTS, PICK_OPEN, PICK_SURE, PPL_MODELS, avgLoss, bpeMerge, bpePairs, bpeStart, bpeTotal, maskAllowed, maskOk, moeActive, moeOk, moeTotal, perplexity, pickKeep, pickOk, pickRenorm, pplBest, ropeScore, wordLoss,
  BANDIT_EPS, GAMMAS, REWARDS, bandit, farValue, gammaOk, pathValues, pgAdvantages, pgOk, rewardOk, treeChoice, treePositions, treeValue,
  GUIDE_W, PATCH_SIZES, WINDOWS_MS, alphaBar, cleanPixel, clipMatrix, clipOk, clipProbs, freqStep, guideOk, guided, melFrames, noiseOk, noisyPixel, patchCost, patchOk, patchTokens, patchValues, snr, windowOk,
  KL_LEVELS, STEER_ALPHAS, attackAny, attackOk, goldReward, klBest, prefOk, prefProb, safetyCounts, safetyOk, steerNorm, steerOk, steerScore,
} from '../src/ai-diep-core.ts';

const DELEN = [LEREN_BETER, TAALMODEL_VAN_BINNEN, SPELEN, BEELD_EN_GELUID, VEILIG].map((d) => d.map(naarKijkles));
const slugs = (ls: { slug: string }[]): string[] => ls.map((l) => l.slug);

describe('deep dive Hoe AI werkt', () => {
  it('staat in Onder de motorkap, elk deel aaneengesloten met een eigen nummer, met niveauteksten op elke kaart', () => {
    for (const deel of DELEN) {
      const at = AI_TECH_LESSONS.findIndex((l) => l.slug === deel[0].slug);
      expect(at).toBeGreaterThan(0);
      expect(slugs(AI_TECH_LESSONS.slice(at, at + deel.length))).toEqual(slugs(deel));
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
  it('deel 7: vier keer samenvoegen brengt de tekst van 94 naar 48 stukjes', () => {
    let w = bpeStart();
    expect(bpeTotal(w)).toBe(94);
    expect(bpePairs(w)[0]).toEqual(['l', 'a', 20]);
    const totals = [];
    for (let i = 0; i < 4; i++) { w = bpeMerge(w); totals.push(bpeTotal(w)); }
    expect(totals).toEqual([74, 63, 55, 48]);
    expect(w[1][0]).toEqual(['lage', 'n']);
    expect(48).toBeLessThanOrEqual(BPE_GOAL);
    expect(bpePairs(bpeStart()).find(([a, b]) => a === 'e' && b === 'r')?.[2]).toBe(5);
  });
  it('deel 7: met draaien hangt de score alleen van de afstand af', () => {
    expect(ropeScore(0, 0)).toBeCloseTo(4);
    expect(ropeScore(5, 3)).toBeCloseTo(4.6, 1);
    expect(ropeScore(8, 6)).toBeCloseTo(ropeScore(5, 3));
    expect(ropeScore(12, 10)).toBeCloseTo(ropeScore(3, 1));
  });
  it('deel 7: het masker laat 15 van de 25 vakjes open', () => {
    expect(maskAllowed(5)).toBe(15);
    expect(maskAllowed(4)).toBe(10);
    expect(maskOk(Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => j <= i)))).toBe(true);
    expect(maskOk(Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => true)))).toBe(false);
  });
  it('deel 7: experts geven 70 miljard getallen met 10 per woord', () => {
    expect(moeTotal(32)).toBe(70); expect(moeActive(2)).toBe(10); expect(moeTotal(16)).toBe(38);
    expect(MOE_COUNTS.flatMap((e) => MOE_ACTIVE.filter((k) => moeOk(e, k)).map((k) => e + '/' + k))).toEqual(['32/1', '32/2']);
  });
  it('deel 7: model A heeft de laagste perplexiteit, ook al was B vaker zeker', () => {
    expect(avgLoss(PPL_MODELS.A)).toBeCloseTo(0.634, 3);
    expect(perplexity(PPL_MODELS.A)).toBeCloseTo(1.89, 2);
    expect(avgLoss(PPL_MODELS.B)).toBeCloseTo(0.87, 2);
    expect(wordLoss(0.02)).toBeCloseTo(3.9, 1);
    expect(wordLoss(0.9)).toBeCloseTo(0.1, 1);
    expect(pplBest()).toBe('A');
  });
  it('deel 7: alleen top-p houdt 2 en 6 woorden over', () => {
    expect(pickKeep(PICK_SURE, 'topp')).toBe(2); expect(pickKeep(PICK_OPEN, 'topp')).toBe(6);
    expect(pickKeep([0.5, 0.3, 0.1, 0.1], 'topp', 3, 0.8)).toBe(2);
    expect(pickRenorm([0.6, 0.2, 0.2], 2).map((x) => +x.toFixed(2))).toEqual([0.75, 0.25]);
    expect((['gretig', 'topk', 'topp'] as const).filter(pickOk)).toEqual(['topp']);
  });
  it('deel 8: alleen γ = 0,7 is de laagste korting die de grote schat kiest', () => {
    expect(farValue(0.5)).toBeCloseTo(1.25); expect(farValue(0.7)).toBeCloseTo(3.43);
    expect(pathValues(0.9).map((v) => +v.toFixed(2))).toEqual([7.29, 8.1, 9, 10]);
    expect(GAMMAS.filter(gammaOk)).toEqual([0.7]);
  });
  it('deel 8: met 1 op 10 gokken win je 134 keer, nooit gokken blijft bij kast 1', () => {
    expect(BANDIT_EPS.map((e) => bandit(e).total)).toEqual([61, 134, 107, 97]);
    expect(bandit(0).pulls).toEqual([200, 0, 0]);
    expect(BANDIT_EPS.filter((e) => bandit(e).total >= 130)).toEqual([0.1]);
  });
  it('deel 8: met basislijn 11 zijn de voordelen −1, 1, −2 en 2', () => {
    expect(pgAdvantages(11)).toEqual([-1, 1, -2, 2]);
    expect(Array.from({ length: 15 }, (_, b) => b).filter(pgOk)).toEqual([11]);
  });
  it('deel 8: één zet diep kies je A, twee zetten diep B', () => {
    expect([0, 1, 2].map((i) => treeValue(i, 2))).toEqual([-5, 2, -1]);
    expect(treeChoice(1)).toBe(0); expect(treeChoice(2)).toBe(1);
    expect(treePositions(1)).toBe(3); expect(treePositions(2)).toBe(9);
  });
  it('deel 8: alleen een schone kamer belonen maakt de kamer schoon', () => {
    expect((Object.keys(REWARDS) as (keyof typeof REWARDS)[]).filter(rewardOk)).toEqual(['schoon']);
    expect(REWARDS.stuks.score).toBeGreaterThan(REWARDS.schoon.score);
  });
  it('deel 9: halverwege het cosinusschema zijn beeld en ruis even sterk', () => {
    expect(alphaBar(500)).toBeCloseTo(0.5); expect(snr(400)).toBeCloseTo(1.89, 2); expect(snr(600)).toBeCloseTo(0.53, 2);
    expect(Array.from({ length: 11 }, (_, i) => i * 100).filter(noiseOk)).toEqual([500]);
    expect(noisyPixel(0.8, -0.5, 500)).toBeCloseTo(0.21, 2);
    expect(cleanPixel(noisyPixel(0.8, -0.5, 500), -0.5, 500)).toBeCloseTo(0.8);
  });
  it('deel 9: alleen w = 7,5 stuurt goed, en w = 5 geeft 2', () => {
    expect(GUIDE_W.filter(guideOk)).toEqual([7.5]);
    expect(guided(5)[1]).toBeCloseTo(2);
  });
  it('deel 9: de hoogste score staat op de diagonaal', () => {
    const m = clipMatrix();
    expect(m[0][0]).toBeCloseTo(0.99, 2); expect(m[0][1]).toBeCloseTo(0.51, 2);
    m.forEach((row, i) => expect(row.indexOf(Math.max(...row))).toBe(i));
    expect(clipOk([0, 1, 2])).toBe(true); expect(clipOk([1, 0, 2])).toBe(false);
    expect(clipProbs(0)[0]).toBeGreaterThan(0.998);
  });
  it('deel 9: tegels van 16 geven 196 tegels van 768 getallen', () => {
    expect(PATCH_SIZES.map(patchTokens)).toEqual([784, 196, 49]);
    expect(patchValues(16)).toBe(768); expect(patchCost(8)).toBe(16);
    expect(PATCH_SIZES.filter(patchOk)).toEqual([16]);
    expect((512 * 512 * 3) / (64 * 64 * 4)).toBe(48);
  });
  it('deel 9: alleen 25 ms ziet de tonen en de tik apart', () => {
    expect(WINDOWS_MS.map(freqStep)).toEqual([200, 40, 10]);
    expect(WINDOWS_MS.filter(windowOk)).toEqual([25]);
    expect(melFrames(30)).toBe(3000); expect(16000 * 30).toBe(480000); expect(75 * 8).toBe(600);
  });
  it('deel 10: alleen een scoreverschil van 1 past bij 3 van de 4', () => {
    expect(prefProb(0)).toBe(0.5); expect(prefProb(1)).toBeCloseTo(0.731, 3); expect(prefProb(2)).toBeCloseTo(0.881, 3);
    expect(Array.from({ length: 13 }, (_, i) => -3 + i * 0.5).filter(prefOk)).toEqual([1]);
  });
  it('deel 10: de echte kwaliteit is het hoogst bij d = 2', () => {
    expect(KL_LEVELS.map((k) => +goldReward(k).toFixed(2))).toEqual([1, 1.31, 1.23, -0.32]);
    expect(klBest()).toBe(4);
  });
  it('deel 10: alleen drempel 0,5 of 0,55 is veilig met hooguit één onterechte weigering', () => {
    const ok = Array.from({ length: 21 }, (_, i) => Math.round(i * 5) / 100).filter(safetyOk);
    expect(ok).toEqual([0.5, 0.55]);
    expect(safetyCounts(0.3)).toEqual({ refusedOk: 3, helpedBad: 0 });
    expect(safetyCounts(0.6)).toEqual({ refusedOk: 1, helpedBad: 1 });
  });
  it('deel 10: pas drie lagen houden 100 pogingen onder 5 %', () => {
    expect(attackAny(1)).toBeCloseTo(0.867, 3); expect(attackAny(2)).toBeCloseTo(0.181, 3); expect(attackAny(3)).toBeCloseTo(0.0198, 4);
    expect([0, 1, 2, 3].filter(attackOk)).toEqual([3]);
    expect(1 - 0.98 ** 50).toBeCloseTo(0.64, 2);
  });
  it('deel 10: α = 4 maakt vrolijk zonder te breken', () => {
    expect(steerScore(4)).toBe(3); expect(steerNorm(4)).toBeCloseTo(3.04, 2);
    expect(STEER_ALPHAS.filter(steerOk)).toEqual([4]);
  });
});
