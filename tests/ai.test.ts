import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { AI_CHAPTER_ID, AI_LESSONS } from '../src/content/ai-lessen';
import { currentPath, pathItems, pathOf } from '../src/paths';
import { AI_PROGRAM, BIKE, CORPUS, INPUTS3, LEARN_START, MUSIC_WAIT, SORT_TASKS, bestQuantum, bigrams, compile, firstWords, followers, isMajority, learnStep, learnedRight, osStats, runLines, runProgram, schedule, setCode } from '../src/ai-core';

describe('Van opdracht tot AI', () => {
  it('heeft zeven kijklessen met uitleg, een proefje en vragen, in het Nederlands en het Engels', () => {
    expect(AI_LESSONS).toHaveLength(7);
    expect(new Set(AI_LESSONS.map((l) => l.slug)).size).toBe(7);
    expect(new Set(AI_LESSONS.map((l) => l.widget.w)).size).toBe(7);
    const src = readFileSync('src/ai.ts', 'utf8');
    for (const l of AI_LESSONS) {
      expect(l.slug).toMatch(/^ai-[a-z0-9-]+$/);
      expect(src, l.widget.w).toContain('\n  ' + l.widget.w + ': {');
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(3);
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(3);
      const words = [l.title, l.goal, l.learn, l.widget.h, l.widget.p, l.widget.goal, ...l.cards.flatMap((c) => [c.h, c.p]), ...l.quiz.flatMap((q) => [q.q, q.why, ...q.opts])];
      for (const [a, b] of words) { expect(a.trim(), l.slug).not.toBe(''); expect(b.trim(), l.slug).not.toBe(''); }
      if (l.built) expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.built.slug).toBe(true);
    }
  });
  it('is een eigen pad met hoofdstuk 10, in beide talen', () => {
    const p = pathOf('ai')!;
    expect(p.chapters).toEqual([AI_CHAPTER_ID]);
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === AI_CHAPTER_ID)).toBe(true);
    const items = pathItems(nl, p);
    expect(items.filter((i) => !i.lesson).map((i) => i.href)).toEqual(AI_LESSONS.map((l) => '#' + l.slug));
    for (const ai of AI_LESSONS.filter((l) => l.bouw && nl.lessons.some((x) => x.slug === l.bouw))) {
      const at = items.findIndex((i) => i.slug === ai.slug);
      expect(items[at + 1].slug, ai.slug).toBe(ai.bouw);
    }
    expect(currentPath(nl, { done: {}, started: { [AI_LESSONS[3].slug]: 99 } }).key).toBe('ai');
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderAiLesson(h)');
  });
  it('de compiler maakt een programma dat de computer van Schakel echt uitrekent', () => {
    const lines = compile([30, 12, 5], ['+', '-']);
    expect(lines.filter((l) => !l.data).map((l) => l.value)).toEqual([16 + 5, 32 + 6, 48 + 7, 80, 0]);
    expect(runLines(lines).out).toBe(37);
    expect(runLines(compile([20, 20, 2], ['+', '+'])).out).toBe(42);
  });
  it('het besturingssysteem: kleine beurten kosten wissels, grote laten de muziek haperen', () => {
    const one = osStats(schedule(1)), two = osStats(schedule(2)), three = osStats(schedule(3));
    expect(one.switches).toBeGreaterThan(two.switches);
    expect(two.wait).toBeLessThanOrEqual(MUSIC_WAIT);
    expect(three.wait).toBeGreaterThan(MUSIC_WAIT);
    expect(bestQuantum()).toBe(2);
  });
  it('een neuron met gewichten 1, 1, 1 en drempel 2 is de meerderheid, met drempel 3 niet', () => {
    expect(INPUTS3).toHaveLength(8);
    expect(isMajority([1, 1, 1], 2)).toBe(true);
    expect(isMajority([1, 1, 1], 3)).toBe(false);
    expect(isMajority([2, 1, 1], 3)).toBe(false);
  });
  it('het neuron leert alle fietsvoorbeelden goed', () => {
    let l = LEARN_START;
    for (let i = 0; i < 100 && !learnedRight(l).every(Boolean); i++) l = learnStep(l);
    expect(learnedRight(l).every(Boolean)).toBe(true);
    expect(l.steps).toBeLessThan(50);
    expect(BIKE).toHaveLength(7);
  });
  it('het taalmodel telt welke woorden na elkaar komen, en kan een zin van zes woorden maken', () => {
    for (const k of [0, 1]) {
      const lines = CORPUS.map((x) => x[k]), m = bigrams(lines);
      expect(firstWords(lines).length).toBeGreaterThan(1);
      expect(followers(m, firstWords(lines)[0]).length).toBeGreaterThan(1);
      expect(lines.some((x) => x.split(' ').length >= 6)).toBe(true);
    }
  });
  it('het AI-programma geeft eerst 18 en na het verbeteren 42', () => {
    expect(runProgram(AI_PROGRAM)).toEqual({ out: 18, halted: true });
    expect(runProgram(setCode(AI_PROGRAM, 1, 2))).toEqual({ out: 42, halted: true });
    expect(new Set(SORT_TASKS.map((x) => x.bin)).size).toBe(3);
  });
});
