import { describe, expect, it } from 'vitest';
import { CYBER_CHAPTERS, CYBER_LESSONS } from '../src/content/cyber-lessen';
import { search, searchItems } from '../src/begrippen-core';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { currentPath, pathItems, pathOf, pathProgress } from '../src/paths';

describe('Cybersecurity', () => {
  const path = pathOf('cyber')!;
  it('heeft negen kijklessen op volgorde en drie complete hoofdstukken in beide talen', () => {
    expect(CYBER_LESSONS).toHaveLength(9);
    expect(new Set(CYBER_LESSONS.map((l) => l.slug)).size).toBe(9);
    expect(new Set([...nl.chapters.map((c) => c.id)]).size).toBe(nl.chapters.length);
    for (const ch of CYBER_CHAPTERS) {
      expect(CYBER_LESSONS.filter((l) => l.chapterId === ch.id)).toHaveLength(3);
      expect(nl.chapters.find((c) => c.id === ch.id)?.title).toBe(ch.title[0]);
      expect(en.chapters.find((c) => c.id === ch.id)?.title).toBe(ch.title[1]);
    }
    expect(pathItems(nl, path).map((l) => l.href)).toEqual(CYBER_LESSONS.map((l) => '#' + l.slug));
  });

  it('heeft drie versies van alle kaarten, navolgbare proefjes en verklarende vragen', () => {
    for (const l of CYBER_LESSONS) {
      expect(l.cards).toHaveLength(3);
      expect(l.widget.w).toBe(l.slug);
      for (const card of l.cards) {
        expect(card.p.every((t) => t.length)).toBe(true);
        expect(card.levels?.bouwer?.every((t) => t.length)).toBe(true);
        expect(card.levels?.maker?.every((t) => t.length)).toBe(true);
      }
      expect(l.quiz.length).toBeGreaterThanOrEqual(2);
      for (const quiz of l.quiz) {
        expect(quiz.opts[quiz.a]).toBeDefined();
        expect(quiz.why.every((t) => t.length)).toBe(true);
      }
      const x = l.exercise;
      if (x.kind === 'match') expect(x.rows.every((r) => !!x.options[r.right])).toBe(true);
      if (x.kind === 'sort') expect(x.rows.some((r) => r.yes) && x.rows.some((r) => !r.yes)).toBe(true);
      if (x.kind === 'order') {
        expect([...x.start].sort()).toEqual(x.items.map((_, i) => i));
        expect(x.start).not.toEqual(x.items.map((_, i) => i));
      }
    }
  });

  it('is vindbaar via zoeken; de lesvoortgang telt mee in het eigen pad', () => {
    const slug = 'cyber-backup-en-herstel';
    expect(search(searchItems(nl, [], 'nl'), '3-2-1').some((it) => it.href === '#' + slug)).toBe(true);
    expect(search(searchItems(en, [], 'en'), 'restore backup').some((it) => it.href === '#' + slug)).toBe(true);
    expect(pathProgress(nl, { done: { [slug]: true } }, path)).toMatchObject({ done: 1, total: 9 });
    expect(currentPath(nl, { done: {}, started: { [slug]: 10 } }).key).toBe('cyber');
  });
});
