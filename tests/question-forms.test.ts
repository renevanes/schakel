import { describe, it, expect } from 'vitest';
import { extraLessonQuestions } from '../src/content/lesson-questions-extra.ts';
import { AI_LESSONS } from '../src/content/ai-lessen.ts';
import { PC_LESSONS } from '../src/content/pc-lessen.ts';
import { NET_LESSONS } from '../src/content/netwerk-lessen.ts';
import { REKEN_LESSONS } from '../src/content/reken-lessen.ts';
import { correctQuestion, localQuestion, questionKey, questionOrder, validQuestion } from '../src/question-core.ts';

describe('afwisselende vragen op bestaande lesroutes', () => {
  const sources = [...AI_LESSONS, ...PC_LESSONS, ...NET_LESSONS, ...REKEN_LESSONS];
  it('houdt de lesroute, IDs en betekenis gelijk in NL en EN', () => {
    for (const [slug, qs] of Object.entries(extraLessonQuestions)) {
      expect(sources.some(lesson => lesson.slug === slug), slug).toBe(true);
      expect(new Set(qs.map(q => q.id)).size).toBe(qs.length);
      for (const item of qs) {
        const nl = localQuestion(item, 'nl'), en = localQuestion(item, 'en');
        expect(validQuestion(nl), slug + ':NL').toBe(true);
        expect(validQuestion(en), slug + ':EN').toBe(true);
        expect(nl.prompt).not.toBe(en.prompt);
        expect(nl.explain).not.toBe(en.explain);
        expect(questionOrder(nl, questionKey(slug, nl), 'first')).toEqual(questionOrder(en, questionKey(slug, en), 'first'));
        expect(correctQuestion(nl, typeof item.answer === 'string' ? [item.answer] : item.answer)).toBe(true);
      }
    }
  });
  it('toont beide extra vraagvormen inhoudelijk in de routebank', () => {
    expect(Object.values(extraLessonQuestions).flat().map(x => x.kind)).toEqual(expect.arrayContaining(['multiple','order']));
    expect(extraLessonQuestions['net-pakketjes'][0].options.map(x => x.id)).toContain('missing');
    expect(extraLessonQuestions['ai-oefenen-en-toetsen'][0].answer).toEqual(['held-out', 'variety']);
  });
});
