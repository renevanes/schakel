import { describe, expect, it } from 'vitest';
import { course, levels } from '../src/content/course';
import { courseHash, parseCourseHash, parseLessonHash, practiceHash } from '../src/course-route';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { theory } from '../src/content/theorie';

describe('leerlijn naast de bouwopdrachten', () => {
  it('loopt van stroomkring tot programma met drie niveaus in twee talen', () => {
    expect(course[0].key).toBe('schakelaar');
    expect(course.at(-1)?.key).toBe('programma');
    expect(new Set(course.map(ch => ch.key)).size).toBe(course.length);
    for (const ch of course) {
      expect(ch.flow.length).toBeGreaterThan(1);
      expect(ch.sources.length).toBeGreaterThan(0);
      expect(ch.sources.every(source => new URL(source.url).protocol === 'https:')).toBe(true);
      for (const level of levels) {
        expect(ch.text[level].length).toBeGreaterThan(0);
        expect(ch.text[level].every(pair => pair.every(text => text.length > 10))).toBe(true);
      }
    }
  });

  it('verwijst naar bestaande theorie en opdrachten in beide talen', () => {
    const terms = new Set(theory.flatMap(part => part.modules.map(m => m.slug)));
    for (const ch of course) {
      expect(terms.has(ch.theory), ch.key).toBe(true);
      const lesson = nl.lessons.find(l => l.id === ch.practice.lesson);
      expect(lesson, ch.key).toBeDefined();
      expect(en.lessons.find(l => l.id === ch.practice.lesson)?.slug, ch.key).toBe(lesson?.slug);
    }
    expect(nl.lessons.find(l => l.id === course.at(-1)?.practice.lesson)?.slug).toBe('eerste-programma');
  });

  it('geeft iedere opdracht een terugweg naar het juiste hoofdstuk, niveau en de vraag', () => {
    for (const chapter of course) for (const level of levels) {
      expect(parseCourseHash(courseHash(chapter, level))).toEqual({ chapter, level, backToTask:false });
      const lesson = parseLessonHash(practiceHash(chapter, level));
      expect(lesson?.id).toBe(chapter.practice.lesson);
      expect(parseCourseHash(lesson!.returnTo!)).toEqual({ chapter, level, backToTask:true });
    }
  });

  it('laat oude leslinks werken en negeert een terugweg voor een andere opdracht', () => {
    expect(parseLessonHash('les-19')).toEqual({ id:19, returnTo:undefined });
    expect(parseLessonHash('les-19?terug=cursus-programma-ontwerpen-opdracht')?.returnTo).toBeUndefined();
    expect(parseCourseHash('cursus-onbekend-ontwerpen')).toBeUndefined();
    expect(parseCourseHash('cursus-opteller-extra')).toBeUndefined();
  });
});
