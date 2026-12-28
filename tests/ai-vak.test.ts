import { describe, expect, it } from 'vitest';
import { METEN, TRAINEN, WISKUNDE } from '../src/lessen/ai/index.ts';
import { naarKijkles } from '../src/lessen/les.ts';
import { AI_BOUW_LESSONS, AI_BOUW_PARTS, AI_TECH_LESSONS } from '../src/content/ai-lessen.ts';
import { GEHEUGEN_KEUZES, GEHEUGEN_RONDES, INZET_KEUZES, SCHAAL_KEUZES, SCHAAL_RONDES, UITROL_START, UITROL_STAPPEN } from '../src/content/ai-schaal-lessen.ts';
import { euroPerMiljoen, kaartUren, kaartenNodig, kvGB, schaalTokens, trainGB } from '../src/ai-vak-core.ts';
import { loraOk, loraParams, loraShare, modelGB, quantOk, quantize, confusion, evalOk, stdErr, ATT_Q, LINE_IMG, TINY_START, attOk, attend, convParams, convSize, convolve, kernelOk, tinyPass, tinyStep, MATRIX_START, MATRIX_W, VALLEY_START, chainSlope, crossEntropy, descend, dot, layerParams, lossOk, matVec, matrixOk, mse, relu, scoreSlopes, softmax, valleyLoss, valleyOk } from '../src/ai-vak-core.ts';

const AI_VAK_LESSONS = [...WISKUNDE, ...METEN].map(naarKijkles);
const AI_SCHAAL_LESSONS = TRAINEN.map(naarKijkles);
const slugs = (ls: { slug: string }[]): string[] => ls.map((l) => l.slug);

describe('vakroute Hoe AI werkt', () => {
  it('staat aaneen in AI van binnen (wiskunde) en AI bouwen en inzetten (meten), met niveauteksten op elke kaart', () => {
    for (const [deel, alle] of [[WISKUNDE.map(naarKijkles), AI_TECH_LESSONS], [METEN.map(naarKijkles), AI_BOUW_LESSONS]] as const) {
      const at = alle.findIndex((l) => l.slug === deel[0].slug);
      expect(at).toBeGreaterThanOrEqual(0);
      expect(slugs(alle.slice(at, at + deel.length))).toEqual(slugs(deel));
    }
    for (const l of AI_VAK_LESSONS) {
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(5);
      for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
    }
  });
  it('rekent de voorbeelden uit de kaarten goed uit', () => {
    expect(dot([2, 0, 1], [1, 3, 2])).toBe(4);
    const c = confusion(0.5);
    expect([c.tp, c.fp, c.fn, c.tn]).toEqual([8, 3, 1, 8]);
    expect(c.precision).toBeCloseTo(0.73, 2);
    expect(c.recall).toBeCloseTo(0.89, 2);
    expect(c.f1).toBeCloseTo(0.8, 2);
    expect(evalOk(0.5)).toBe(true);
    expect(evalOk(0.8)).toBe(false);
    expect(evalOk(0.3)).toBe(false);
    expect(stdErr(0.9, 100)).toBeCloseTo(0.03, 3);
    expect(loraParams(4096, 8)).toBe(65536);
    expect(loraShare(4096, 8)).toBeCloseTo(0.0039, 4);
    expect(loraParams(1000, 4)).toBe(8000);
    expect([1, 2, 4, 8, 16, 32, 64].filter((r) => loraOk(4096, r))).toEqual([8, 16]);
    expect(modelGB(7, 16)).toBe(14);
    expect(modelGB(7, 4)).toBe(3.5);
    expect(modelGB(13, 8)).toBe(13);
    expect(quantize(0.37, 4)).toBeCloseTo(0.33, 2);
    expect([16, 8, 4, 2].filter((b) => quantOk(7, b))).toEqual([4]);
    expect(2 * stdErr(0.9, 10000)).toBeCloseTo(0.006, 3);
    expect(matVec(MATRIX_W, MATRIX_START)).toEqual([7, -1]);
    expect(relu([7, -1])).toEqual([7, 0]);
    expect(matrixOk(MATRIX_START)).toBe(false);
    expect(matrixOk([1, 0, 2])).toBe(true);
    expect(layerParams(784, 100)).toBe(78500);
    expect(layerParams(10, 5)).toBe(55);
    expect(valleyLoss(VALLEY_START)).toBe(4);
    expect(descend(5, 0.1)).toBeCloseTo(4.6);
    expect(valleyLoss(4.6)).toBeCloseTo(2.56);
    expect(descend(5, 1.1)).toBeCloseTo(0.6);
    expect(chainSlope(3)).toBe(18);
    let w = VALLEY_START; for (let i = 0; i < 20; i++) w = descend(w, 0.1);
    expect(valleyOk(w)).toBe(true);
    const p = softmax([2, 1, 0]);
    expect(p.map((x) => +x.toFixed(2))).toEqual([0.67, 0.24, 0.09]);
    expect(crossEntropy(p, 0)).toBeCloseTo(0.41, 2);
    expect(scoreSlopes(p, 0)[0]).toBeCloseTo(-0.33, 2);
    expect(mse([18], [20])).toBe(4);
    expect(lossOk([2, 1, 0])).toBe(false);
    expect(lossOk([5, 1, 0])).toBe(true);
    const p0 = tinyPass(TINY_START);
    expect([p0.y, p0.loss, p0.dw2, p0.dw1]).toEqual([6, 4, 8, 12]);
    const s1 = tinyStep(TINY_START);
    expect(s1.w1).toBeCloseTo(1.4); expect(s1.w2).toBeCloseTo(2.6);
    expect(tinyPass(s1).loss).toBeCloseTo(0.1296);
    expect(tinyPass({ w1: -1, w2: 3 }).dw1).toBe(0);
    expect(convolve([[0, 0, 1, 1, 1]], [[-1, 1]])).toEqual([[0, 1, 0, 0]]);
    expect(convSize(28, 5)).toBe(24); expect(convSize(28, 5, 2)).toBe(28);
    expect(convParams(3, 1, 32)).toBe(320); expect(convParams(3, 64, 64)).toBe(36928);
    expect(kernelOk([[0, 1, 0], [0, 1, 0], [0, 1, 0]])).toBe(true);
    expect(kernelOk([[0, 0, 0], [0, 0, 0], [0, 0, 0]])).toBe(false);
    expect(LINE_IMG).toHaveLength(5);
    const a = attend(ATT_Q);
    expect(a.weights.map((x) => +x.toFixed(2))).toEqual([0.14, 0.58, 0.28]);
    expect(a.out.map((x) => +x.toFixed(2))).toEqual([2.87, 0.71]);
    expect(attOk(ATT_Q)).toBe(false); expect(attOk([2, -1])).toBe(true);
  });
});

describe('Grote modellen trainen en bewaken', () => {
  it('staat als deel 5 in AI bouwen en inzetten, met niveauteksten op elke kaart', () => {
    const deel = AI_BOUW_PARTS.find((x) => x.nr === 5);
    expect(deel?.first).toBe('ai-vak-schaal-rekenwerk');
    const at = AI_BOUW_LESSONS.findIndex((l) => l.slug === AI_SCHAAL_LESSONS[0].slug);
    expect(slugs(AI_BOUW_LESSONS.slice(at, at + 4))).toEqual(slugs(AI_SCHAAL_LESSONS));
    for (const l of AI_SCHAAL_LESSONS) {
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(5);
      for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
    }
  });
  it('rekent de voorbeelden uit de kaarten goed uit', () => {
    expect(schaalTokens(1)).toBe(20);
    expect(kaartUren(1, 20)).toBe(120);
    expect(kaartUren(5, 100)).toBe(3000);
    expect(trainGB(7)).toBe(112);
    expect(kaartenNodig(7)).toBe(2);
    expect(kaartenNodig(70)).toBe(14);
    expect(euroPerMiljoen(3.6, 1000)).toBe(1);
    expect(kvGB(4000, 0.5)).toBe(2);
  });
  it('heeft bij elke ronde het goede antwoord tussen de keuzes', () => {
    const schaal = SCHAAL_RONDES.map((r) => (r.soort === 'tokens' ? schaalTokens(r.n) : r.soort === 'uren' ? kaartUren(r.n, r.d) : kaartUren(r.n, r.d) / r.kaarten));
    expect(schaal).toEqual([20, 120, 3000, 30]);
    for (const v of schaal) expect(SCHAAL_KEUZES).toContain(v);
    const geheugen = GEHEUGEN_RONDES.map((r) => (r.vraag === 'gb' ? trainGB(r.n) : kaartenNodig(r.n)));
    expect(geheugen).toEqual([16, 112, 2, 14]);
    for (const v of geheugen) expect(GEHEUGEN_KEUZES).toContain(v);
    for (const v of [10, 1280, 1, 2]) expect(INZET_KEUZES).toContain(v);
    expect([...UITROL_START].sort()).toEqual(UITROL_STAPPEN.map((_, i) => i));
  });
});
