import { describe, expect, it } from 'vitest';
import { beginner } from '../src/content/course-beginner.ts';
import { programState } from '../src/course-demo.ts';
import { course, levels } from '../src/content/course.ts';
import { courseHash, coursePages, parseCourseHash, parseLessonHash } from '../src/course-route.ts';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { theory } from '../src/content/theorie.ts';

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

  it('stuurt oude hoofdstuklinks naar de les waar de theorie nu in staat', () => {
    for (const chapter of course) for (const level of levels) for (const page of coursePages)
      expect(parseCourseHash(courseHash(chapter, level, page))?.chapter.practice.lesson).toBe(chapter.practice.lesson);
    expect(parseCourseHash('cursus-onbekend-ontwerpen')).toBeUndefined();
    expect(parseCourseHash('cursus-opteller-extra')).toBeUndefined();
  });

  it('laat oude leslinks werken, ook met een terugweg of werkmodus', () => {
    expect(parseLessonHash('les-19')).toEqual({ id:19 });
    expect(parseLessonHash('les-19?terug=cursus-programma-ontwerpen-opdracht')).toEqual({ id:19 });
    expect(parseLessonHash('les-19?werk=digital')).toEqual({ id:19, work:'digital' });
  });

  it('geeft elk hoofdstuk precies één les, zodat de theorie maar op één plek staat', () => {
    expect(new Set(course.map(ch => ch.practice.lesson)).size).toBe(course.length);
  });
});

describe('leren vanaf het eerste lampje', () => {
  it('geeft elk hoofdstuk drie uitgewerkte stappen, een term, proef en vraag', () => {
    expect(Object.keys(beginner)).toEqual(course.map(ch => ch.key));
    for (const chapter of Object.values(beginner)) {
      expect(chapter.steps).toHaveLength(3);
      expect(chapter.steps.some(step => step.term)).toBe(true);
      for (const step of chapter.steps) {
        expect(step.body.every(line => line.length > 40)).toBe(true);
      }
      expect(chapter.check.options[0]).not.toEqual(chapter.check.options[1]);
      expect(chapter.tryIt.every(line => line.length > 30)).toBe(true);
    }
  });

  it('verandert het getoonde getal door de opdrachtvolgorde, niet het werkgetal', () => {
    expect(programState(0)).toMatchObject({ at:-1, work:0, display:0, stopped:false });
    expect(programState(2)).toMatchObject({ work:3, display:0 });
    expect(programState(3)).toMatchObject({ work:3, display:3, stopped:false });
    expect(programState(2,true)).toMatchObject({ work:2, display:2 });
    expect(programState(4,true)).toMatchObject({ work:3, display:2, stopped:true });
    expect(programState(5,true)).toEqual(programState(4,true));
  });
});
