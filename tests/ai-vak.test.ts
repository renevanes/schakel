import { describe, expect, it } from 'vitest';
import { AI_VAK_LESSONS } from '../src/content/ai-vak-lessen';
import { AI_TECH_LESSONS } from '../src/content/ai-lessen';
import { MATRIX_START, MATRIX_W, VALLEY_START, chainSlope, crossEntropy, descend, dot, layerParams, lossOk, matVec, matrixOk, mse, relu, scoreSlopes, softmax, valleyLoss, valleyOk } from '../src/ai-vak-core';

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
  });
});
