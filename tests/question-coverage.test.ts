import { expect, test } from 'vitest';
import { en } from '../src/content/en.ts';
import { nl } from '../src/content/nl.ts';
import { beginner } from '../src/content/course-beginner.ts';
import { theoryEn } from '../src/content/en-theorie.ts';
import { lessonQuestions } from '../src/content/lesson-questions.ts';
import { extraLessonQuestions } from '../src/content/lesson-questions-extra.ts';
import { theoryModules } from '../src/content/theorie.ts';
import { codeSet, KIJK, PATHS } from '../src/paths.ts';

const normal = (option: string) => option.normalize('NFC').trim().toLowerCase();
function checkChoices(id: string, a: number, dutch: readonly string[], english: readonly string[]) {
  expect(dutch.length, id).toBeGreaterThanOrEqual(4);
  expect(english.length, id).toBe(dutch.length);
  expect(Number.isInteger(a) && a >= 0 && a < dutch.length, id).toBe(true);
  for (const opts of [dutch, english]) {
    expect(opts.every(option => normal(option).length > 0), id).toBe(true);
    expect(new Set(opts.map(normal)).size, id).toBe(opts.length);
  }
}

test('elke bestaande beoordeelde lesvraag krijgt minstens vier verschillende NL/EN-keuzes', () => {
  let total = 0;
  for (const lesson of nl.lessons) {
    const english = en.lessons.find(other => other.slug === lesson.slug);
    expect(english?.predict.a, lesson.slug).toBe(lesson.predict.a);
    checkChoices(lesson.slug, lesson.predict.a, lesson.predict.opts, english?.predict.opts ?? []);
    total++;
  }
  for (const chapter of KIJK) for (const lesson of chapter.lessons) lesson.quiz.forEach((q, i) => {
    if (q.kind === 'order') return;
    checkChoices(lesson.slug + ':' + i, typeof q.a === 'number' ? q.a : q.a[0], q.opts.map(x => x[0]), q.opts.map(x => x[1]));
    total++;
  });
  for (const [slug, v] of Object.entries(beginner)) {
    checkChoices(slug + ':begrip', v.check.answer, v.check.options.map(x => x[0]), v.check.options.map(x => x[1]));
    total++;
  }
  for (const m of theoryModules()) m.quiz.forEach((q, i) => {
    checkChoices(m.slug + ':' + i, q.a, q.opts, theoryEn[m.slug]?.quiz[i]?.[1] ?? []);
    total++;
  });
  // Een niet-ingeladen lesfamilie mag geen lege groene inventaris opleveren.
  expect(total).toBeGreaterThanOrEqual(426);
});

test('nieuwe vraagvormen gebruiken bestaande lessen, vaste IDs en controleerbare antwoorden', () => {
  const coding = PATHS.filter(p => p.code).flatMap(p => codeSet(p.key).lessons.map(l => 'code-' + l.slug));
  const real = new Set([...coding, ...KIJK.flatMap(ch => ch.lessons.map(l => l.slug)), ...nl.lessons.map(l => l.slug)]);
  expect(coding.length).toBeGreaterThanOrEqual(36);
  expect(coding.filter(slug => !lessonQuestions[slug]?.length)).toEqual([]);
  const global = new Set<string>(), kinds = new Set<string>();
  for (const registry of [lessonQuestions, extraLessonQuestions]) {
    for (const [slug, qs] of Object.entries(registry)) {
      expect(real.has(slug), slug).toBe(true);
      for (const q of qs) {
        expect(global.has(q.id), q.id).toBe(false);
        global.add(q.id);
        kinds.add(q.kind);
        expect(q.prompt.every(text => text.trim()) && q.explain.every(text => text.trim()), q.id).toBe(true);
        checkChoices(q.id, 0, q.options.map(o => o.text[0]), q.options.map(o => o.text[1]));
        const ids = new Set(q.options.map(o => o.id));
        expect(ids.size, q.id).toBe(q.options.length);
        const answer = typeof q.answer === 'string' ? [q.answer] : q.answer;
        expect(new Set(answer).size, q.id).toBe(answer.length);
        expect(answer.every(id => ids.has(id)), q.id).toBe(true);
        if (q.kind === 'order') expect(answer.length, q.id).toBe(ids.size);
        if (q.kind === 'multiple') {
          expect(answer.length, q.id).toBeGreaterThan(1);
          expect(answer.length, q.id).toBeLessThan(ids.size);
        }
      }
    }
  }
  expect([...kinds].sort()).toEqual(['multiple', 'order', 'single']);
});
