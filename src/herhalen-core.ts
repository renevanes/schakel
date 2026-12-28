/**
 * Herhalen (keuze Rene, 16 dec 2026): elke dag vijf vragen uit lessen die je al deed, uit alle paden, met gespreide
 * herhaling. Wat je fout had komt de volgende dag terug, wat je goed had na 1, 3, 7, 14 en 30 dagen (recordAnswer).
 * Alles blijft op je eigen toestel, in store.practice. Een les komt pas de dag nadat je eraan begon in de herhaling,
 * zodat je niet dezelfde vragen krijgt die je net in de les beantwoordde.
 */
import type { Content, Lesson } from './content/types.ts';
import type { PcLesson } from './content/pc-lessen.ts';
import { lessonCards, localDay, shuffle, type PracticeLog } from './practice-core.ts';

/** Eén herhaalvraag, uit een bouwles of een kijkles. */
export interface ReviewCard {
  id: string; slug: string; title: string; href: string;
  /** De vraag; bij een onderdeel- of woordvraag staat de vraagzin in ask en de omschrijving in question. */
  ask?: string; question: string; options: string[]; answer: number; why: string; image?: string;
  /** De bouwles, als de vraag daaruit komt (voor de link naar oefenen en bouwen). */
  lesson?: Lesson;
}

/** Zoveel vragen zitten er in één ronde, en zoveel goed is je dagdoel. */
export const ROUND = 5;

type Pick = (x: readonly [string, string]) => string;

/** De vragen van een kijkles, met de antwoorden in een andere volgorde dan in de les. Ordenen en meer goed blijven in de les. */
export function kijkCards(L: PcLesson, w: Pick, href = '#' + L.slug): ReviewCard[] {
  return L.quiz.flatMap((q, n) => {
    if (q.kind) return [];
    const order = shuffle(q.opts.map((_, i) => i));
    return [{ id: L.slug + '/quiz-' + n, slug: L.slug, title: w(L.title), href, question: w(q.q), options: order.map((i) => w(q.opts[i])), answer: order.indexOf(q.a), why: w(q.why) }];
  });
}

/** Welke vragen van een kijkles niet in Herhalen komen (ordenen en meer goed), voor de lijst van kijklessen. */
export const notInReview = (L: PcLesson): number[] => L.quiz.flatMap((q, n) => q.kind ? [n] : []);

/** De oefenvragen van een bouwles: voorspellen, onderdeel herkennen en een woord. */
export function buildCards(c: Content, L: Lesson, ask: { part: string; word: string }): ReviewCard[] {
  return lessonCards(c, L).map((k) => ({
    id: k.id, slug: L.slug, title: L.title, href: '#les-' + L.id, lesson: L, image: k.image,
    ask: k.kind === 'part' ? ask.part : k.kind === 'word' ? ask.word : undefined,
    question: k.question, options: k.options, answer: k.answer, why: k.why,
  }));
}

/** Een les doet mee als hij klaar is en je er vóór vandaag aan begon (of als we niet weten wanneer). */
export function ready(slug: string, done: Record<string, boolean>, started: Record<string, number> | undefined, today: number): boolean {
  if (!done[slug]) return false;
  const at = started?.[slug];
  return at === undefined || localDay(new Date(at)) < today;
}

/** 0: had je fout, 1: moet vandaag terug, 2: nog nooit herhaald, 3: nog niet aan de beurt. */
export function rank(id: string, log: PracticeLog, today: number): number {
  const m = log[id];
  if (!m) return 2;
  if (!m.correct) return m.day < today ? 0 : 3;
  return m.due <= today ? 1 : 3;
}

/** Zoveel vragen mag je vandaag nog herhalen: ROUND per dag, min wat je vandaag al beantwoordde. */
export const leftToday = (log: PracticeLog, today: number): number => Math.max(0, ROUND - Object.values(log).filter((m) => m.day === today).length);

/** De vragen voor vandaag: eerst wat je fout had, dan wat terug moet, dan nieuwe; samen nooit meer dan ROUND per dag. */
export function todayCards(cards: ReviewCard[], log: PracticeLog, today: number): ReviewCard[] {
  return shuffle(cards).map((c) => ({ c, r: rank(c.id, log, today) })).filter((x) => x.r < 3)
    .sort((a, b) => a.r - b.r || (log[a.c.id]?.due ?? 0) - (log[b.c.id]?.due ?? 0)).slice(0, leftToday(log, today)).map((x) => x.c);
}

/** Hoeveel vragen er vandaag klaarstaan, hooguit ROUND. */
export const todayCount = (ids: string[], log: PracticeLog, today: number): number => Math.min(leftToday(log, today), ids.filter((id) => rank(id, log, today) < 3).length);
