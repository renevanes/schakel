import { describe, expect, it } from 'vitest';
import { LES_MET_STAPPEN, lessonHref, readLessonAddress, stepIndex, stepKey } from '../src/lesson-links.ts';
import { parseLessonHash } from '../src/course-route.ts';
import { sceneExamples } from '../src/scene-examples.ts';
import { sceneReading } from '../src/lesson-scenes.ts';
import { nl } from '../src/content/nl.ts';
import { PATHS, pathItems } from '../src/paths.ts';
import type { State } from '../src/core.ts';

describe('Deelbare lesadressen', () => {
  it('houdt de les, bouwstap en werkmodus samen zonder oude leslinks te breken', () => {
    const href = lessonHref('les-22', stepKey('bouw', 2), 'digital');
    expect(href).toBe('#les-22?stap=bouw-3&werk=digital');
    expect(readLessonAddress(href)).toEqual({ base: 'les-22', step: 'bouw-3', work: 'digital' });
    expect(parseLessonHash(href.slice(1))).toEqual({ id: 22, work: 'digital' });
    expect(readLessonAddress('#les-22?werk=real')).toEqual({ base: 'les-22', work: 'real' });
    expect(lessonHref('les-22', 'overzicht')).toBe('#les-22');
  });
  it('adresseert stappen per soort, zonder taal of uitlegtempo', () => {
    for (const [base, kind] of [['code-iets', 'opdracht'], ['pc-iets', 'vraag'], ['diep-iets', 'maak'], ['les-22', 'theorie']]) {
      const got = readLessonAddress(lessonHref(base, stepKey(kind, 1)));
      expect(stepIndex(got.step, kind, 2)).toBe(1);
      expect(stepIndex(got.step, kind, 1)).toBe(-1);
    }
    for (const key of [undefined, 'vraag-0', 'vraag-02', 'vraag-2x', 'vraag-9999']) expect(stepIndex(key, 'vraag', 3)).toBe(-1);
    expect(readLessonAddress('#code-iets?stap=%3Cx%3E&werk=vreemd')).toEqual({ base: 'code-iets' });
  });
  it('opent elke les ook op een vaste stap, niet alleen op het voorblad', () => {
    for (const p of PATHS) for (const it of pathItems(nl, p)) if (!it.lesson) expect(LES_MET_STAPPEN.test(it.href.slice(1)), it.href).toBe(true);
  });
  it('laat in het voorproefje van les 22 de echte teller per tik oplopen', () => {
    const lesson = nl.lessons.find(l => l.id === 22)!;
    let before: State = {}, leds = lesson.logic(before);
    const values = sceneExamples[lesson.slug].map(frame => {
      leds = lesson.logic(frame, leds, before); before = frame;
      return sceneReading(lesson.slug, frame, leds)!.output;
    });
    expect(values).toEqual([0, 1, 1, 2, 2, 3, 3]);
  });
});
