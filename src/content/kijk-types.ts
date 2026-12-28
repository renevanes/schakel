/** Typen voor de lijst van kijklessen (kijk-index.gen.ts). Geen code. */
import type { PcLesson, Words } from './pc-lessen.ts';
/** Een kijkles zonder kaarten, vragen, proefje en Dit leer je. n: aantal kaarten, vragen en maakstappen (-1: niets te maken).
 * noReview: de vragen (plek in quiz) die niet in Herhalen komen, omdat je ordent of meer antwoorden kiest. */
export type LightLesson = Omit<PcLesson, 'cards' | 'quiz' | 'make' | 'widget' | 'learn'> & { n: [number, number, number]; noReview?: number[] };
export interface KijkIndexChapter {
  mod: string; id: number;
  chapter: { key: string; title: Words; sub: Words; icon: string };
  parts?: { title: Words; sub: Words; first: string; nr?: number }[];
  lessons: LightLesson[];
}
