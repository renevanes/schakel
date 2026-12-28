import { expect, test } from 'vitest';
import { lessonQuestions, werkingVragen } from '../src/content/lesson-questions.ts';
import { codeSet, PATHS } from '../src/paths.ts';

const coding = PATHS.filter(p => p.code).flatMap(p => codeSet(p.key).lessons.map(l => 'code-' + l.slug));

test('elke programmeerles heeft drie vragen, waarvan twee over hoe het werkt', () => {
  expect(coding.filter(slug => (lessonQuestions[slug]?.length ?? 0) < 3)).toEqual([]);
  expect(coding.filter(slug => (werkingVragen[slug]?.length ?? 0) < 2)).toEqual([]);
  expect(Object.keys(werkingVragen).filter(slug => !coding.includes(slug))).toEqual([]);
});

/** Wie gokt op het langste antwoord, mag er niet mee wegkomen: het goede antwoord is nooit langer dan elk fout antwoord. */
test('bij een meerkeuzevraag is het goede antwoord niet het langste', () => {
  const wrong: string[] = [];
  for (const qs of Object.values(lessonQuestions)) for (const q of qs) {
    if (q.kind !== 'single') continue;
    for (const lang of [0, 1] as const) {
      const length = (id: string) => q.options.find(o => o.id === id)!.text[lang].length;
      const longestWrong = Math.max(...q.options.filter(o => o.id !== q.answer).map(o => length(o.id)));
      if (length(q.answer as string) > longestWrong) wrong.push(q.id + (lang ? ' (en)' : ''));
    }
  }
  expect(wrong).toEqual([]);
});
