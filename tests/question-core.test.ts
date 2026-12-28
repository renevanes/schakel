import { describe, expect, it } from 'vitest';
import { canRetry, correctQuestion, indexedQuestion, localQuestion, questionKey, questionOrder, questionStatus, questionSummary, readAttempt, recordAnswer, reopenIncorrect, validQuestion, type BilingualQuestion, type Question } from '../src/question-core.ts';
import { withoutProfileData } from '../src/progress-core.ts';

const one = indexedQuestion('samen', 'Hoeveel is 1 + 1 in binair?', ['10', '00', '11', '01'], 0, '10 heeft een tweetal.');
const many: Question = { ...one, id: 'veel', kind: 'multiple', answer: ['0', '3'] };
const order: Question = { ...one, id: 'volg', kind: 'order', answer: ['0', '3', '1', '2'] };

describe('gedeelde lesvragen', () => {
  it('houdt de beginvolgorde vast en verplaatst bij herkansing ieder item', () => {
    for (const q of [one, many, order]) for (let i = 0; i < 128; i++) {
      const key = questionKey('les-' + i, q), a = questionOrder(q, key, 'first'), b = questionOrder(q, key, 'retry');
      expect(questionOrder(q, key, 'first')).toEqual(a);
      expect(questionOrder(q, key, 'retry')).toEqual(b);
      expect([...b].sort()).toEqual([...a].sort());
      expect(a.every((id, n) => id !== b[n])).toBe(true);
      if (q.kind === 'order') expect([a,b].every(x => !correctQuestion(q, x))).toBe(true);
    }
  });

  it('beoordeelt één keuze, een verzameling keuzes en een volgorde verschillend', () => {
    expect(correctQuestion(one, ['0'])).toBe(true);
    expect(correctQuestion(one, ['0', '3'])).toBe(false);
    expect(correctQuestion(many, ['3', '0'])).toBe(true);
    expect(correctQuestion(many, ['3', '3'])).toBe(false);
    expect(correctQuestion(many, ['3'])).toBe(false);
    expect(correctQuestion(order, ['0','3','1','2'])).toBe(true);
    expect(correctQuestion(order, ['0','1','3','2'])).toBe(false);
  });

  it('verplaatst ook bij twee extra oefenrondes alle antwoordposities', () => {
    for (const q of [one, many, order]) for (let i = 0; i < 128; i++) {
      const key = 'repeat-' + i;
      const rounds = [questionOrder(q, key, 'first'), ...[0, 1, 2, 3].map(n => questionOrder(q, key, 'retry', n))];
      rounds.slice(1).forEach((current, round) => {
        expect(current.every((id, index) => id !== rounds[round][index])).toBe(true);
        if (q.kind === 'order') expect(correctQuestion(q, current)).toBe(false);
      });
    }
  });

  it('herkent eerste resultaten en onthoudt na opslaan/herladen precies één herkansing', () => {
    expect(questionStatus(one, undefined)).toBe('unanswered');
    expect(recordAnswer(one, undefined, 'retry', ['0'])).toBeUndefined();
    const wrong = recordAnswer(one, undefined, 'first', ['3']);
    expect(questionStatus(one, wrong)).toBe('wrong');
    expect(canRetry(one, wrong)).toBe(true);
    expect(recordAnswer(one, wrong, 'first', ['0'])).toBeUndefined();
    const improved = recordAnswer(one, wrong, 'retry', ['0']);
    const reloaded = JSON.parse(JSON.stringify(improved));
    expect(questionStatus(one, reloaded)).toBe('improved');
    expect(canRetry(one, reloaded)).toBe(false);
    expect(recordAnswer(one, reloaded, 'retry', ['0'])).toBeUndefined();
    const failedRetry = recordAnswer(one, wrong, 'retry', ['2']);
    expect(questionStatus(one, failedRetry)).toBe('wrong');
    expect(canRetry(one, failedRetry)).toBe(false);
    const reopened = reopenIncorrect(one, failedRetry)!;
    expect(questionStatus(one, reopened)).toBe('wrong');
    expect(canRetry(one, reopened)).toBe(true);
    expect(questionOrder(one, 'samen', 'retry', reopened.rotation)).not.toEqual(questionOrder(one, 'samen', 'retry'));
    expect(reopenIncorrect(one, improved)).toBeUndefined();
    expect(questionStatus(one, { first: ['0'] })).toBe('correct');
    expect(readAttempt(one, { first: ['bestaat-niet'] })).toEqual({});
    expect(questionSummary([one, many, order], q => q === one ? reloaded : q === many ? { first: ['1'] } : undefined))
      .toEqual({ correct: 0, improved: 1, unanswered: 1, wrong: 1 });
  });

  it('weigert te korte of dubbele keuzevragen en bewaart de IDs bij vertalen', () => {
    expect(validQuestion(one)).toBe(true);
    expect(validQuestion({ ...one, options: one.options.slice(0, 3) })).toBe(false);
    expect(validQuestion({ ...one, options: [...one.options.slice(0,3), {id:'3',text:' 10 '} ] })).toBe(false);
    const bilingual: BilingualQuestion = {kind:'single', id:'duur', prompt:['Duur?', 'Duration?'], explain:['Daarom', 'Because'],
      options:[{id:'lang',text:['Lang','Long']},{id:'kort',text:['Kort','Short']},{id:'even',text:['Even lang','As long']},{id:'stop',text:['Stopt','Stops']}], answer:'lang'};
    const nl = localQuestion(bilingual, 'nl'), en = localQuestion(bilingual, 'en');
    expect(questionOrder(nl, questionKey('de-les', nl), 'retry')).toEqual(questionOrder(en, questionKey('de-les', en), 'retry'));
    expect(validQuestion(nl)).toBe(true);
    expect(validQuestion(en)).toBe(true);
  });

  it('wis de pogingen alleen samen met de lesvoortgang', () => {
    const current = { done:{}, have:{}, test:{}, order:[], questionAttempts:{'les:check':{first:['0']}} };
    expect(withoutProfileData(current, new Set(['learning'])).questionAttempts).toBeUndefined();
    expect(withoutProfileData(current, new Set(['tests'])).questionAttempts).toEqual(current.questionAttempts);
  });
});
