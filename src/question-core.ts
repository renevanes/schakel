/** Lesvragen bewaren IDs, nooit letters, schermposities of vertalingen. */
import type { PcQuestion, Words } from './content/pc-lessen.ts';

type Text = readonly [string, string];
type QuestionSpec<S> = {
  id: string;
  prompt: S;
  explain: S;
  options: readonly { id: string; text: S }[];
} & ({ kind: 'single'; answer: string } | { kind: 'multiple' | 'order'; answer: readonly string[] });
export type BilingualQuestion = QuestionSpec<Text>;
export type Question = QuestionSpec<string>;
export type QuestionRound = 'first' | 'retry';
export type Attempt = Partial<Record<QuestionRound, string[]>> & { rotation?: number };
export type QuestionStatus = 'unanswered' | 'correct' | 'wrong' | 'improved';
export type AttemptBook = Record<string, Attempt>;

export function localQuestion(question: BilingualQuestion, language: 'nl' | 'en'): Question {
  const pos = language === 'en' ? 1 : 0;
  return { ...question, prompt: question.prompt[pos], explain: question.explain[pos], options: question.options.map(o => ({ id: o.id, text: o.text[pos] })) };
}

/** Bestaande, geïndexeerde lesinhoud krijgt een adapter zonder nieuwe of verzonnen antwoordopties.
 * answer: het goede antwoord, de lijst goede antwoorden (meer goed), of niets bij ordenen: dan staan de opties in de goede volgorde. */
export function indexedQuestion(id: string, prompt: string, options: readonly string[], answer: number | readonly number[] | undefined, explain: string): Question {
  const opts = options.map((text, i) => ({ id: String(i), text }));
  if (typeof answer === 'number') return { id, kind: 'single', prompt, explain, options: opts, answer: String(answer) };
  return { id, kind: answer ? 'multiple' : 'order', prompt, explain, options: opts, answer: answer ? answer.map(String) : opts.map(o => o.id) };
}

/** Een vraag uit een kijkles. Ordenen en meer goed krijgen een eigen id, zodat een antwoord op de oude vraag met één goed antwoord niet meetelt. */
export const kijkQuestion = (q: PcQuestion, n: number, w: (x: Words) => string): Question =>
  indexedQuestion('quiz-' + n + (q.kind ? '-' + q.kind : ''), w(q.q), q.opts.map(w), q.a, w(q.why));

/** Voor statische broncontrole: meerdere keuzes hebben minstens vier zinvolle, verschillende teksten nodig.
 * Of de afleiders inhoudelijk kloppen, blijft een inhoudelijke beoordeling. */
export function validQuestion(q: Question): boolean {
  const ids = q.options.map(o => o.id), labels = q.options.map(o => o.text.trim().normalize('NFKC').toLowerCase().replace(/\s+/g, ' '));
  const answer = correctIds(q);
  return !!q.id && !!q.prompt.trim() && ids.length >= (q.kind === 'order' ? 2 : 4) &&
    ids.every(Boolean) && new Set(ids).size === ids.length && labels.every(Boolean) && new Set(labels).size === labels.length &&
    validPick(q, answer) && (q.kind !== 'multiple' || answer.length > 1 && answer.length < ids.length);
}

const correctIds = (q: Question): readonly string[] => q.kind === 'single' ? [q.answer] : q.answer;
function validPick(q: Question, selection: readonly string[]): boolean {
  if (!Array.isArray(selection) || !selection.length || new Set(selection).size !== selection.length) return false;
  if (q.kind === 'single' && selection.length !== 1 || q.kind === 'order' && selection.length !== q.options.length) return false;
  return selection.every(id => typeof id === 'string' && q.options.some(o => o.id === id));
}

export function correctQuestion(q: Question, selection: readonly string[]): boolean {
  if (!validPick(q, selection)) return false;
  const answer = correctIds(q);
  return selection.length === answer.length && (q.kind === 'order' ?
    selection.every((id, i) => id === answer[i]) : answer.every(id => selection.includes(id)));
}

export function readAttempt(q: Question, state: Attempt | undefined): Attempt {
  if (!Array.isArray(state?.first) || !validPick(q, state.first)) return {};
  const first = state.first;
  const rotation = Number.isSafeInteger(state.rotation) && state.rotation! > 0 ? state.rotation : undefined;
  const retry = !correctQuestion(q, first) && Array.isArray(state.retry) && validPick(q, state.retry) ? state.retry : undefined;
  return { first, ...(retry ? { retry } : {}), ...(rotation ? { rotation } : {}) };
}

export function questionStatus(q: Question, attempt: Attempt | undefined): QuestionStatus {
  const { first, retry } = readAttempt(q, attempt);
  return !first ? 'unanswered' : correctQuestion(q, first) ? 'correct' : retry && correctQuestion(q, retry) ? 'improved' : 'wrong';
}

export function canRetry(q: Question, attempt?: Attempt): boolean {
  const { first, retry } = readAttempt(q, attempt);
  return !!first && !retry && !correctQuestion(q, first);
}

/** Een uitdrukkelijk gekozen oefenronde houdt het oorspronkelijke foute antwoord vast. */
export function reopenIncorrect(q: Question, attempt?: Attempt): Attempt | undefined {
  const clean = readAttempt(q, attempt);
  if (!clean.retry || correctQuestion(q, clean.retry)) return;
  return { first: clean.first, rotation: Math.min(1_000_000, (clean.rotation ?? 0) + 1) };
}

export function recordAnswer(q: Question, before: Attempt | undefined, round: QuestionRound, selection: readonly string[]): Attempt | undefined {
  const state = readAttempt(q, before);
  if (!validPick(q, selection) || state[round] || round === 'retry' && !canRetry(q, state)) return;
  return { ...state, [round]: [...selection] };
}

function seed(text: string): number {
  let n = 2166136261;
  for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619);
  return n >>> 0;
}
function shuffled(ids: readonly string[], text: string): string[] {
  let n = seed(text);
  const out = [...ids];
  for (let i = out.length - 1; i > 0; i--) {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    const j = Math.floor(n / 4294967296 * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Eerste volgorde is stabiel bij een herlaadactie. Bij herkansen moet een juist antwoord ook echt op
 * een andere plek staan. Verschillende niet-nulrotaties zorgen dat er ook tussen opeenvolgende
 * oefenrondes geen optie op dezelfde plek terugkomt. De willekeur zit in de eerste volgorde. */
export function questionOrder(q: Question, key: string, round: QuestionRound, rotation = 0): string[] {
  const ids = q.options.map(o => o.id), first = shuffled(ids, key + ':first');
  if (q.kind === 'order' && q.options.length > 1 && correctQuestion(q, first)) first.push(first.shift()!);
  if (round === 'first' || ids.length < 2) return first;
  const acceptable = (order: string[]) => order.every((id, i) => id !== first[i]) && (q.kind !== 'order' || !correctQuestion(q, order));
  const options = Array.from({ length: first.length - 1 }, (_, n) => first.slice(n + 1).concat(first.slice(0, n + 1))).filter(acceptable);
  if (options.length) return options[(seed(key) + (Number.isSafeInteger(rotation) && rotation > 0 ? rotation : 0)) % options.length];
  // Bij twee ordeningsstappen is er maar één foute volgorde. Start dan met de andere.
  return first.slice(1).concat(first[0]);
}

export const questionKey = (lesson: string, q: Question): string => lesson + ':' + q.id;
export function questionSummary(questions: readonly Question[], attemptFor: (q: Question) => Attempt | undefined) {
  const counts = { unanswered: 0, correct: 0, wrong: 0, improved: 0 };
  for (const q of questions) counts[questionStatus(q, attemptFor(q))]++;
  return counts;
}
