import { DIEP_LESSONS } from '../src/content/diep-lessen';
import { PC_LESSONS } from '../src/content/pc-lessen';
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { PATHS, currentPath, lessonStatus, pathItems, pathLessons, pathOfLesson, pathProgress } from '../src/paths';

describe('de leerpaden', () => {
  it('zet elke les in precies één pad en elk hoofdstuk in een pad', () => {
    for (const c of [nl, en]) {
      for (const l of c.lessons) expect(PATHS.filter((p) => p.chapters.includes(l.chapter)).length, l.slug).toBe(1);
      for (const ch of c.chapters) expect(PATHS.some((p) => p.chapters.includes(ch.id)), ch.title).toBe(true);
      expect(PATHS.flatMap((p) => pathLessons(c, p)).length).toBe(c.lessons.length);
    }
  });
  it('geeft een pad zonder lessen geplande hoofdstukken en zegt wat je nodig hebt', () => {
    for (const p of PATHS) {
      expect(p.needs.length, p.key).toBeGreaterThan(20);
      if (!pathItems(nl, p).length) expect(p.planned.length, p.key).toBeGreaterThanOrEqual(3);
      for (const slug of p.after) expect(nl.lessons.some((l) => l.slug === slug), slug).toBe(true);
    }
  });
  it('kent vier statussen, van nieuw tot echt gebouwd', () => {
    const s = { done: { a: true, b: true }, started: { a: 1, c: 2 }, builder: { builds: ['b'] } };
    expect(lessonStatus(s, 'a')).toBe('klaar');
    expect(lessonStatus(s, 'b')).toBe('gebouwd');
    expect(lessonStatus(s, 'c')).toBe('bezig');
    expect(lessonStatus(s, 'd')).toBe('nieuw');
  });
  it('telt de voortgang per pad en wijst de volgende les aan', () => {
    const computer = PATHS[0], ls = pathLessons(nl, computer);
    const empty = pathProgress(nl, { done: {} }, computer);
    expect(empty).toMatchObject({ done: 0, built: 0, share: 0 });
    expect(empty.next?.slug).toBe(ls[0].slug);
    const s = { done: { [ls[0].slug]: true }, started: { [ls[3].slug]: 5 }, builder: { builds: [ls[1].slug] } };
    const p = pathProgress(nl, s, computer);
    /* Alleen de hoofdroute telt; Eigen chips en Nog dieper zijn extra routes met een eigen teller. */
    const eigen = ls.filter((l) => l.chapter === 6).length;
    expect(p).toMatchObject({ done: 2, built: 1, started: 1, total: ls.length - eigen + PC_LESSONS.length, extra: { total: eigen + DIEP_LESSONS.length, done: 0 } });
    /* Een les waar je mee bezig bent, gaat voor op een nieuwe. */
    expect(p.next?.slug).toBe(ls[3].slug);
  });
  it('zet de programmeerlessen in het pad Programmeren, met een eigen adres', () => {
    const items = pathItems(nl, PATHS.find((p) => p.key === 'programmeren')!);
    expect(items.length).toBeGreaterThanOrEqual(10);
    for (const i of items) expect(i.href).toBe('#code-' + i.slug);
    expect(currentPath(nl, { done: {}, started: { [items[2].slug]: 99 } }).key).toBe('programmeren');
  });
  it('weet in welk pad je het laatst bezig was', () => {
    const l = nl.lessons[5];
    expect(currentPath(nl, { done: {}, started: { [l.slug]: 9 } }).key).toBe(pathOfLesson(l).key);
    expect(currentPath(nl, { done: {} }).key).toBe('computer');
  });
});
