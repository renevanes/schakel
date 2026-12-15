import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { GESCHIEDENIS_CHAPTER_ID, GESCHIEDENIS_LESSONS, RUIT, TIJD, TURING_START } from '../src/content/geschiedenis-lessen';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { PATHS } from '../src/paths';
import { booleLamp, plusOne, sameCard, tapeValue, turingStart, turingStep, turnWheel, type Turing } from '../src/geschiedenis-core';

describe('route Hoe de computer ontstond', () => {
  it('heeft lessen met genoeg uitleg op elk niveau, een eigen proefje en vragen', () => {
    expect(new Set(GESCHIEDENIS_LESSONS.map((l) => l.widget.w)).size).toBe(GESCHIEDENIS_LESSONS.length);
    const src = readFileSync('src/geschiedenis.ts', 'utf8');
    for (const l of GESCHIEDENIS_LESSONS) {
      expect(l.slug).toMatch(/^geschiedenis-[a-z0-9-]+$/);
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(5);
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(3);
      for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
      expect(src, l.widget.w).toMatch(new RegExp('\\b' + l.widget.w + '[,:]'));
    }
  });
  it('wijst bij elke les aan waar je het idee terugziet in een bouwles', () => {
    for (const l of GESCHIEDENIS_LESSONS) {
      expect(l.built, l.slug).toBeTruthy();
      expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.slug + ' → ' + l.built!.slug).toBe(true);
    }
  });
  it('zet elke les op de tijdlijn, van oud naar nieuw, met een jaartal dat ook in de les staat', () => {
    const years = GESCHIEDENIS_LESSONS.map((l) => TIJD[l.slug]?.jaar);
    expect(years.every((y) => typeof y === 'number')).toBe(true);
    expect([...years].sort((a, b) => a - b)).toEqual(years);
    for (const l of GESCHIEDENIS_LESSONS) expect(l.cards.map((c) => c.p[0]).join(' '), l.slug).toContain(String(TIJD[l.slug].jaar));
    expect(Object.keys(TIJD).every((k) => GESCHIEDENIS_LESSONS.some((l) => l.slug === k))).toBe(true);
  });
  it('staat als extra route in Computer bouwen, met route en leerdoelvraag', () => {
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === GESCHIEDENIS_CHAPTER_ID)).toBe(true);
    const p = PATHS.find((x) => x.key === 'computer')!;
    expect(p.chapters).toContain(GESCHIEDENIS_CHAPTER_ID);
    expect(p.extra).toContain(GESCHIEDENIS_CHAPTER_ID);
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderGeschiedenisLesson(h)');
    expect(readFileSync('src/content/pad-programma.ts', 'utf8')).toContain("'" + GESCHIEDENIS_CHAPTER_ID + "': [");
  });
  it('rekent de proefjes goed uit', () => {
    expect(plusOne([0, 9, 7])).toEqual({ digits: [0, 9, 8], carries: 0 });
    expect(plusOne([0, 9, 9])).toEqual({ digits: [1, 0, 0], carries: 2 });
    expect(plusOne([0, 0, 9])).toEqual({ digits: [0, 1, 0], carries: 1 });
    expect(turnWheel([0, 9, 0], 1)).toEqual({ digits: [1, 0, 0], carries: 1 });
    expect(plusOne([9, 9, 9]).digits).toEqual([0, 0, 0]);
    expect(sameCard(RUIT.map((r) => [...r].map(Number)), RUIT)).toBe(true);
    expect(sameCard(RUIT.map((r) => [...r].map(() => 0)), RUIT)).toBe(false);
    expect([[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => booleLamp(false, !!a, !!b))).toEqual([false, false, false, true]);
    expect([[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => booleLamp(true, !!a, !!b))).toEqual([false, true, true, true]);
    let m: Turing = turingStart(TURING_START);
    while (!m.stopped) m = turingStep(m);
    expect(m.tape).toEqual([1, 0, 0, 0]);
    expect(m.carries).toBe(3);
    expect(tapeValue(TURING_START) + 1).toBe(tapeValue(m.tape));
    m = turingStart([1, 1]);
    while (!m.stopped) m = turingStep(m);
    expect(m.tape).toEqual([1, 0, 0]);
  });
});
