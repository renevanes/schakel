import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { DELEN_TASK, KEER_TASK, MIN_TASK, NUMBER_TARGETS, PLUS_TASK, REKEN_CHAPTER_ID, REKEN_LESSONS, REKEN_LINKS } from '../src/content/reken-lessen.ts';
import { bouwSlugs, currentPath, pathItems, pathOf } from '../src/paths.ts';
import { addColumns, calc, divideSteps, fromLamps, lampOn, shiftLeft, shiftRight, subColumns, timesSteps, toLamps } from '../src/reken-core.ts';

describe('Rekenen met lampjes', () => {
  it('heeft zes lessen met uitleg, een proefje, vragen en een bouwles, in het Nederlands en het Engels', () => {
    expect(REKEN_LESSONS).toHaveLength(6);
    const src = readFileSync('src/reken.ts', 'utf8');
    for (const l of REKEN_LESSONS) {
      expect(l.slug).toMatch(/^reken-[a-z0-9-]+$/);
      expect(src, l.widget.w).toMatch(new RegExp('const ' + l.widget.w + ': Widget'));
      expect(l.cards.length).toBeGreaterThanOrEqual(3);
      expect(l.quiz.length).toBeGreaterThanOrEqual(3);
      const words = [l.title, l.goal, l.learn, l.widget.h, l.widget.p, l.widget.goal, ...l.cards.flatMap((c) => [c.h, c.p]), ...l.quiz.flatMap((q) => [q.q, q.why, ...q.opts])];
      for (const [a, b] of words) { expect(a.trim(), l.slug).not.toBe(''); expect(b.trim(), l.slug).not.toBe(''); expect(a + b, l.slug).not.toMatch(/\bjaar\b|\byears?\b/); }
      for (const b of bouwSlugs(l)) expect(nl.lessons.some((x) => x.slug === b), b).toBe(true);
      for (const c of l.cards) for (const x of [c.levels?.bouwer, c.levels?.maker]) { expect(x?.[0].length, l.slug).toBeGreaterThan(60); expect(x?.[1].length, l.slug).toBeGreaterThan(60); }
    }
  });
  it('heeft uitstapjes vanuit bestaande bouwlessen naar een les die bestaat', () => {
    for (const [from, to] of Object.entries(REKEN_LINKS)) {
      expect(nl.lessons.some((x) => x.slug === from), from).toBe(true);
      expect(REKEN_LESSONS.some((x) => x.slug === to), to).toBe(true);
    }
    for (const l of REKEN_LESSONS) expect(Object.values(REKEN_LINKS)).toContain(l.slug);
  });
  it('is een extra route in Computer bouwen, met een speelplaats', () => {
    const p = pathOf('computer')!;
    expect(pathOf('rekenen')).toBeUndefined();
    expect(p.chapters).toContain(REKEN_CHAPTER_ID);
    expect(p.extra).toContain(REKEN_CHAPTER_ID);
    for (const c of [nl, en]) expect(c.chapters.filter((x) => x.id === REKEN_CHAPTER_ID)).toHaveLength(1);
    const items = pathItems(nl, p).filter((i) => i.chapter.key === String(REKEN_CHAPTER_ID));
    expect(items.map((i) => i.href)).toEqual(REKEN_LESSONS.map((l) => '#' + l.slug));
    expect(currentPath(nl, { done: {}, started: { [REKEN_LESSONS[3].slug]: 9 } }).key).toBe('computer');
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderRekenLesson(h)');
    expect(readFileSync('src/pages.ts', 'utf8')).toContain('#reken-speelplaats');
  });
  it('rekent goed, kolom voor kolom', () => {
    for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) {
      expect(fromLamps(addColumns(a, b).sum)).toBe(a + b);
      const s = subColumns(a, b);
      if (a >= b) expect(fromLamps(s.diff)).toBe(a - b);
      expect(s.ok).toBe(a >= b);
      expect(calc('keer', a, b).value).toBe(a * b);
      if (b) { const d = divideSteps(a, b); expect(d.times * b + d.rest).toBe(a); expect(d.rest).toBeLessThan(b); expect(calc('delen', a, b)).toEqual({ value: Math.floor(a / b), rest: a % b, ok: true }); }
    }
    expect(addColumns(1, 1, 1).carry).toEqual([1, 0]);
    expect(addColumns(6, 7).carry).toEqual([0, 1, 1, 0, 0]);
    expect(addColumns(1, 1).sum).toEqual([0, 0, 0, 1, 0]);
    expect(subColumns(2, 1).borrow).toEqual([0, 0, 0, 1]);
    expect(timesSteps(5, 3)).toEqual([0, 5, 10, 15]);
    expect(divideSteps(13, 4)).toEqual({ left: [13, 9, 5, 1], times: 3, rest: 1 });
    expect(fromLamps(shiftLeft(toLamps(5, 4)))).toBe(10);
    expect(shiftRight(toLamps(7, 4))).toEqual({ bits: [0, 0, 1, 1], rest: 1 });
    expect(calc('delen', 3, 0).ok).toBe(false);
    expect([lampOn(false, true, false), lampOn(true, true, false), lampOn(false, true, true)]).toEqual([false, true, true]);
  });
  it('geeft opdrachten die met vier lampjes kunnen', () => {
    for (const n of NUMBER_TARGETS) expect(n).toBeLessThan(16);
    for (const x of [PLUS_TASK, MIN_TASK, KEER_TASK, DELEN_TASK]) { expect(x.a).toBeLessThan(16); expect(x.b).toBeLessThan(16); }
    expect(MIN_TASK.a).toBeGreaterThanOrEqual(MIN_TASK.b);
  });
});
