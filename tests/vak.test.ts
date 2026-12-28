import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { VAK_CHAPTER_ID, VAK_LESSONS } from '../src/content/vak-lessen.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { bitsToCode, charge, flipflopsFor, halfTime, lockStep, rcOk, tau, traceOhm, traceOk, uartBytes, uartFrame, COUNTDOWN, MAJORITY, bandwidth, decode, encode, hcReads, memBytes, nandCmos, places, clockNs, divider, dividerOk, formula, gateCount, mhz, parallel, timingOk } from '../src/vak-core.ts';

describe('vakroute Computer bouwen', () => {
  it('heeft lessen met genoeg uitleg, een eigen proefje en vragen', () => {
    expect(new Set(VAK_LESSONS.map((l) => l.widget.w)).size).toBe(VAK_LESSONS.length);
    const src = readFileSync('src/vak.ts', 'utf8') + readFileSync('src/analoog.ts', 'utf8') + readFileSync('src/fpga.ts', 'utf8') + readFileSync('src/quantum.ts', 'utf8');
    for (const l of VAK_LESSONS) {
      expect(l.slug).toMatch(/^vak-/);
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(5);
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(3);
      for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
      expect(src, l.widget.w).toContain('\n  ' + l.widget.w + ': ');
    }
  });
  it('staat als extra route in Computer bouwen, met route en leerdoelvraag', () => {
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === VAK_CHAPTER_ID)).toBe(true);
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderVakLesson(h)');
    expect(readFileSync('src/content/pad-programma.ts', 'utf8')).toContain("'" + VAK_CHAPTER_ID + "-1': [");
  });
  it('rekent de voorbeelden uit de kaarten goed uit', () => {
    expect(divider(10, 10).out).toBe(2.5);
    expect(divider(30, 10).out).toBe(1.25);
    expect(divider(20, 10).out).toBeCloseTo(1.67, 2);
    expect(parallel(4, 4)).toBe(2);
    expect(dividerOk(10, 10)).toBe(false);
    expect(dividerOk(10, 20)).toBe(true);
    expect(formula(MAJORITY)).toBe('A·B + A·C + B·C');
    expect(gateCount(MAJORITY)).toBe(4);
    expect(formula([0, 0, 0, 0, 0, 0, 1, 1])).toBe('A·B');
    expect(formula([1, 1, 1, 1, 0, 0, 0, 0])).toBe('¬A');
    expect(formula([0, 0, 0, 0, 0, 0, 0, 0])).toBe('0');
    expect(clockNs(5, false)).toBe(90);
    expect(Math.round(mhz(90))).toBe(11);
    expect(clockNs(5, true)).toBe(70);
    expect(timingOk(8, false)).toBe(false);
    expect(timingOk(8, true)).toBe(true);
    expect([[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => nandCmos(a, b).out)).toEqual([1, 1, 1, 0]);
    expect(hcReads(3.3)).toBeUndefined();
    expect(hcReads(4.9)).toBe(1);
    expect(COUNTDOWN.map(([o, p]) => encode(o, p))).toEqual([30, 80, 63, 113, 0]);
    expect(encode(2, 9)).toBe(41);
    expect(decode(99)).toEqual({ op: 6, place: 3 });
    expect(places(10)).toBe(1024);
    expect(memBytes(16, 8)).toBe(65536);
    expect(bandwidth(16, 100)).toBe(200e6);
    expect(tau(10, 100)).toBeCloseTo(1, 6);
    expect(charge(1, 10, 100) / 5).toBeCloseTo(0.63, 2);
    expect(halfTime(10, 68)).toBeCloseTo(0.47, 2);
    expect(rcOk(10, 68)).toBe(true);
    expect(rcOk(47, 22)).toBe(false);
    expect([1, 0, 1].reduce(lockStep, 0)).toBe(3);
    expect([1, 1, 0, 0, 1, 0, 1].reduce(lockStep, 0)).toBe(3);
    expect([1, 0, 0].reduce(lockStep, 0)).toBe(0);
    expect(flipflopsFor(4)).toBe(2);
    expect(flipflopsFor(3)).toBe(2);
    expect(flipflopsFor(5)).toBe(3);
    expect(traceOhm(1, 20)).toBeCloseTo(0.097, 3);
    expect(traceOk(1, 20)).toBe(true);
    expect(traceOk(0.3, 20)).toBe(false);
    expect(uartFrame(83)).toEqual([0, 1, 1, 0, 0, 1, 0, 1, 0, 1]);
    expect(bitsToCode(uartFrame(83).slice(1, 9))).toBe(83);
    expect(uartBytes(9600)).toBe(960);
  });
});
