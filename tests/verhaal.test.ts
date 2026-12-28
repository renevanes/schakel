import { describe, expect, it } from 'vitest';
import { VERHAAL_CHAPTER_ID, VERHAAL_LESSONS, bitsOf, codeOf } from '../src/content/verhaal-lessen.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { PATHS, pathItems } from '../src/paths.ts';

describe('Het verhaal: het begin van Computer bouwen', () => {
  it('staat vooraan in Computer bouwen, vóór Je spullen, en telt mee in de hoofdroute', () => {
    const p = PATHS.find((x) => x.key === 'computer')!;
    expect(p.chapters[0]).toBe(VERHAAL_CHAPTER_ID);
    expect(p.extra).not.toContain(VERHAAL_CHAPTER_ID);
    const items = pathItems(nl, p);
    expect(items.slice(0, 3).map((i) => i.slug)).toEqual(VERHAAL_LESSONS.map((l) => l.slug));
    expect(items[3].slug).toBe('je-spullen');
    for (const c of [nl, en]) expect(c.chapters.filter((x) => x.id === VERHAAL_CHAPTER_ID)).toHaveLength(1);
  });
  it('heeft drie korte lessen zonder spullen, elk met uitleg, een proefje en drie vragen', () => {
    expect(VERHAAL_LESSONS).toHaveLength(3);
    for (const l of VERHAAL_LESSONS) {
      expect(l.slug).toMatch(/^verhaal-/);
      expect(l.cards.length).toBeGreaterThanOrEqual(3);
      expect(l.cards.length).toBeLessThanOrEqual(5);
      expect(l.quiz.length).toBeGreaterThanOrEqual(3);
      expect(l.make).toBeUndefined();
      for (const qq of l.quiz) if (!qq.kind) expect(qq.a).toBe(0);
    }
  });
  it('rekent letters om naar getallen en acht lampjes', () => {
    expect(codeOf('A')).toBe(65);
    expect(bitsOf(65)).toEqual([0, 1, 0, 0, 0, 0, 0, 1]);
    expect(bitsOf(255)).toEqual([1, 1, 1, 1, 1, 1, 1, 1]);
    expect(codeOf('😀')).toBeUndefined();
  });
});
