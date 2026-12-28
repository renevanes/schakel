import { describe, it, expect } from 'vitest';
import { en } from '../src/content/en.ts';
import { nl } from '../src/content/nl.ts';
import { dailyCards, dailyWins, lessonCards, practiceRetry, recordAnswer } from '../src/practice-core.ts';

describe('oefenrondes',()=>{
  it('geeft voor elke les drie verschillende oefeningen met een geldig antwoord in beide talen',()=>{
    for(const content of [nl,en]) for(const lesson of content.lessons) {
      const cards=lessonCards(content,lesson);
      expect(new Set(cards.map(c=>c.id)).size).toBe(3);
      for(const c of cards) {
        expect(c.options[c.answer]).toBeTruthy();
        expect(c.why.length).toBeGreaterThan(0);
        expect(new Set(c.options).size).toBe(c.options.length);
        if (c.kind !== 'predict') expect(c.options).toHaveLength(4); // De voorspelling neemt de lesinhoud ongewijzigd over.
        const retry = practiceRetry(c);
        expect(retry.options[retry.answer]).toBe(c.options[c.answer]);
        expect(retry.options.every((option, i) => option !== c.options[i])).toBe(true);
      }
    }
  });
  it('laat een gemiste vraag voorgaan en telt een herhaalde vraag eens per dag',()=>{
    const cards=nl.lessons.slice(0,2).flatMap(l=>lessonCards(nl,l));
    const key=cards[4].id;
    const miss=recordAnswer(undefined,10,false);
    expect(dailyCards(cards,{[key]:miss},10)[0].id).toBe(key);
    const win=recordAnswer(miss,10,true);
    const again=recordAnswer(win,10,true);
    expect(again.due).toBe(win.due);
    expect(dailyWins({[key]:again},10)).toBe(1);
    expect(dailyWins({[key]:again},11)).toBe(0);
    expect(recordAnswer(again,11,true).due).toBe(14);
  });
});
