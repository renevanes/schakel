/**
 * Kijklessen hebben dezelfde soorten vragen als bouw- en programmeerlessen: één goed, meer goed en ordenen
 * (voorstel 14 van het inhoudsplan). Elk hoofdstuk heeft minstens één vraag die je ordent of waar meer antwoorden goed zijn.
 */
import { describe, expect, it } from 'vitest';
import { KIJK, kijkReviewable } from '../src/paths.ts';
import { kijkQuestion, validQuestion } from '../src/question-core.ts';
import { kijkCards } from '../src/herhalen-core.ts';
import type { PcLesson } from '../src/content/pc-lessen.ts';

/** Een hoofdstuk: een kijkhoofdstuk zonder delen, of één deel (tab) van een hoofdstuk met delen. */
function hoofdstukken(): { naam: string; lessen: PcLesson[] }[] {
  return KIJK.flatMap((k) => {
    if (!k.parts) return [{ naam: k.chapter.title[0], lessen: k.lessons }];
    const begin = k.parts.map((p) => k.lessons.findIndex((l) => l.slug === p.first));
    return k.parts.map((p, i) => ({ naam: k.chapter.title[0] + ' · ' + p.title[0], lessen: k.lessons.slice(begin[i], begin[i + 1] ?? k.lessons.length) }));
  });
}

describe('vraagvormen in kijklessen', () => {
  it('elke vraag is geldig in het Nederlands en het Engels', () => {
    for (const k of KIJK) for (const L of k.lessons) L.quiz.forEach((q, n) => {
      for (const taal of [0, 1] as const) {
        const vraag = kijkQuestion(q, n, (x) => x[taal]);
        expect(validQuestion(vraag), L.slug + ':' + n).toBe(true);
        if (q.kind) expect(q.opts.length, L.slug + ':' + n).toBeGreaterThanOrEqual(4);
      }
    });
  });

  it('elk hoofdstuk heeft een vraag om te ordenen of met meer goede antwoorden', () => {
    const zonder = hoofdstukken().filter((h) => !h.lessen.some((L) => L.quiz.some((q) => q.kind))).map((h) => h.naam);
    expect(zonder).toEqual([]);
  });

  it('ordenen en meer goed blijven uit Herhalen, ook voordat de lessen geladen zijn', () => {
    for (const k of KIJK) for (const L of k.lessons) {
      expect(kijkCards(L, (x) => x[0]).map((c) => c.id), L.slug).toEqual(kijkReviewable(L.slug).map((n) => L.slug + '/quiz-' + n));
    }
  });

  it('een vraag die van vorm verandert telt een oud antwoord niet mee', () => {
    const L = KIJK.flatMap((k) => k.lessons).find((l) => l.quiz.some((q) => q.kind))!;
    const n = L.quiz.findIndex((q) => q.kind);
    expect(kijkQuestion(L.quiz[n], n, (x) => x[0]).id).toBe('quiz-' + n + '-' + L.quiz[n].kind);
  });
});
