import type { Content, Lesson } from './content/types.ts';

export interface PracticeMark { day: number; correct: boolean; due: number; streak: number; lastWin?: number }
export type PracticeLog = Record<string, PracticeMark>;
export interface Card {
  id: string; lesson: Lesson; kind: 'predict' | 'part' | 'word';
  question: string; options: string[]; answer: number; why: string; image?: string;
}

// Calendar days follow the learner's device, including across daylight-saving changes.
export const localDay = (date = new Date()) =>
  Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;

const featured = ['led','bb','res','btn','npn','ldr','npn','c08','c86','led','c86','c283','c00','cap','c74','c74','c283','c00','c08','c4017','seg','c161','wire','npn','npn','npn','c283','c161','c193'];

export function shuffle<T>(values: T[]): T[] {
  const arr = [...values];
  for (let i=arr.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}

export function lessonCards(content: Content, lesson: Lesson): Card[] {
  const partId = featured[lesson.id-1] ?? 'bb';
  const part = content.parts[partId];
  const word = content.glossary[lesson.names[0]];
  function choices(key: string, related: string[], others: string[]) {
    const wrong = [...new Set([...shuffle(related), ...shuffle(others)])].filter(name => name !== key).slice(0, 3);
    const options = shuffle([key,...wrong]);
    return {options,answer:options.indexOf(key)};
  }
  // With chip questions the printed part number is the clue; use the actual shop names.
  const partNames = Object.values(content.parts).map(p => p.name);
  const partRelated = Object.entries(content.parts).filter(([id, p]) => id !== partId && (p.spec === part.spec || p.spec.includes('DIP') && part.spec.includes('DIP'))).map(([, p]) => p.name);
  const wordRelated = lesson.names.filter(name => name !== lesson.names[0]).flatMap(name => content.glossary[name]?.t ?? []);
  const pred=lesson.predict, indexes=shuffle(pred.opts.map((_,i)=>i));
  return [
    {id:lesson.slug+'/prediction',lesson,kind:'predict',question:pred.q,options:indexes.map(i=>pred.opts[i]),answer:indexes.indexOf(pred.a),why:pred.why},
    {id:lesson.slug+'/part',lesson,kind:'part',question:'',image:partId,...choices(part.name, partRelated, partNames),why:part.what},
    {id:lesson.slug+'/word',lesson,kind:'word',question:word.s,...choices(word.t, wordRelated, Object.values(content.glossary).map(term => term.t)),why:word.s},
  ];
}

/** De oefenronde is los van de les, maar ook hier mag de plek van het antwoord niets verklappen. */
export function practiceRetry(card: Card): Card {
  if (card.options.length < 2) return card;
  const shift = 1 + Math.floor(Math.random() * (card.options.length - 1));
  const options = card.options.slice(shift).concat(card.options.slice(0, shift));
  return { ...card, options, answer: (card.answer - shift + options.length) % options.length };
}

export function dailyCards(cards: Card[], log: PracticeLog, today: number): Card[] {
  const rank=(c:Card) => {
    const m=log[c.id];
    if (!m) return 2;
    if (!m.correct) return 0;
    return m.due<=today ? 1 : 3;
  };
  return shuffle(cards).sort((a,b)=>rank(a)-rank(b) || (log[a.id]?.due??0)-(log[b.id]?.due??0)).slice(0,3);
}

export function recordAnswer(previous: PracticeMark | undefined, today:number, correct:boolean): PracticeMark {
  const streak = correct ? (previous?.correct && previous.day===today ? previous.streak : (previous?.streak??0)+1) : 0;
  const interval=[1,3,7,14,30][Math.min(4,Math.max(0,streak-1))];
  return {day:today,correct,streak,due:correct ? today+interval : today,lastWin:correct ? today : previous?.lastWin};
}
export const dailyWins=(log:PracticeLog,today:number)=>Object.values(log).filter(m=>m.lastWin===today).length;
