import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { KIJK } from '../src/paths.ts';
import { ROUND, buildCards, kijkCards, rank, ready, todayCards, todayCount } from '../src/herhalen-core.ts';
import { recordAnswer } from '../src/practice-core.ts';

const w = (x: readonly [string, string]): string => x[0];
const kijk = KIJK.flatMap((k) => k.lessons);

describe('herhalen', () => {
  it('maakt van elke kijkles en bouwles geldige vragen, met het antwoord niet altijd vooraan', () => {
    const firsts: number[] = [];
    for (const L of kijk) for (const c of kijkCards(L, w)) {
      expect(c.options[c.answer], c.id).toBeTruthy();
      expect(new Set(c.options).size, c.id).toBe(c.options.length);
      firsts.push(c.answer);
    }
    expect(new Set(firsts).size).toBeGreaterThan(1);
    for (const L of nl.lessons.slice(0, 5)) for (const c of buildCards(nl, L, { part: 'p', word: 'w' })) expect(c.options[c.answer]).toBeTruthy();
    expect(new Set(kijk.flatMap((L) => kijkCards(L, w).map((c) => c.id))).size).toBe(kijk.reduce((n, L) => n + L.quiz.filter((q) => !q.kind).length, 0));
  });
  it('neemt alleen lessen die klaar zijn en niet vandaag begonnen', () => {
    const today = 20000, day = (d: number) => new Date(d * 86400000).getTime() + 12 * 3600000;
    expect(ready('a', {}, {}, today)).toBe(false);
    expect(ready('a', { a: true }, undefined, today)).toBe(true);
    expect(ready('a', { a: true }, { a: day(today) }, today)).toBe(false);
    expect(ready('a', { a: true }, { a: day(today - 1) }, today)).toBe(true);
  });
  it('laat fout eerst terugkomen, wacht bij goed steeds langer en geeft hooguit vijf per dag', () => {
    const cards = kijk.slice(0, 4).flatMap((L) => kijkCards(L, w));
    const fout = recordAnswer(undefined, 10, false), goed = recordAnswer(undefined, 10, true);
    expect(rank('x', { x: fout }, 10)).toBe(3);
    expect(rank('x', { x: fout }, 11)).toBe(0);
    expect(rank('x', { x: goed }, 10)).toBe(3);
    expect(rank('x', { x: goed }, 11)).toBe(1);
    expect(rank('x', {}, 11)).toBe(2);
    const log = { [cards[3].id]: fout };
    const round = todayCards(cards, log, 11);
    expect(round).toHaveLength(ROUND);
    expect(round[0].id).toBe(cards[3].id);
    let m = goed; const gaps: number[] = [];
    for (let d = 11; gaps.length < 5; d = m.due) { const n = recordAnswer(m, d, true); gaps.push(n.due - d); m = n; }
    expect(gaps).toEqual([3, 7, 14, 30, 30]);
    expect(todayCount(cards.map((c) => c.id), log, 11)).toBe(ROUND);
    expect(todayCount([cards[3].id], { [cards[3].id]: goed }, 10)).toBe(0);
    /* Na een ronde van vijf is het klaar voor vandaag. */
    const vijf = Object.fromEntries(cards.slice(5, 10).map((c) => [c.id, recordAnswer(undefined, 11, true)]));
    expect(todayCards(cards, vijf, 11)).toHaveLength(0);
    expect(todayCount(cards.map((c) => c.id), vijf, 11)).toBe(0);
  });
});
