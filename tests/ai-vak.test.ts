import { describe, expect, it } from 'vitest';
import { AI_VAK_LESSONS } from '../src/content/ai-vak-lessen';
import { AI_TECH_LESSONS } from '../src/content/ai-lessen';
import { confusion, evalOk, stdErr, ATT_Q, LINE_IMG, TINY_START, attOk, attend, convParams, convSize, convolve, kernelOk, tinyPass, tinyStep, MATRIX_START, MATRIX_W, VALLEY_START, chainSlope, crossEntropy, descend, dot, layerParams, lossOk, matVec, matrixOk, mse, relu, scoreSlopes, softmax, valleyLoss, valleyOk } from '../src/ai-vak-core';

describe('vakroute Hoe AI werkt', () => {
  it('staat achteraan in Onder de motorkap, met niveauteksten op elke kaart', () => {
    expect(AI_TECH_LESSONS.slice(-AI_VAK_LESSONS.length)).toEqual(AI_VAK_LESSONS);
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
