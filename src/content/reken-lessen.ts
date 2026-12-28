/**
 * Rekenen met lampjes: het instappad dat zo eenvoudig mogelijk laat zien hoe je met schakelaars en lampjes rekent.
 * Zes kijklessen met uitleg, een proefje op het scherm en vragen, plus de Rekenspeelplaats (src/reken.ts).
 * Bij elke les hoort een bouwles uit Computer bouwen waarin je het echt maakt (bouw).
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { REKEN_LESSEN } from '../lessen/computer/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const REKEN_CHAPTER_ID = 14;
export const REKEN_CHAPTER = { key: String(REKEN_CHAPTER_ID), title: ['Rekenen met lampjes', 'Calculating with lights'] as Words, sub: ['Van een schakelaar en een lampje tot plus, min, keer en delen', 'From a switch and a light to plus, minus, times and divide'] as Words, icon: 'calc' };

/** De opdrachten in de proefjes. */
export const NUMBER_TARGETS = [5, 9, 14];
export const PLUS_TASK = { a: 6, b: 7 };
export const MIN_TASK = { a: 12, b: 5 };
export const KEER_TASK = { a: 3, b: 5 };
export const DELEN_TASK = { a: 13, b: 4 };

/** Uitstapjes: bij deze bouwlessen staat een kaart naar de kijkles die het eenvoudig laat zien. */
export { REKEN_LINKS } from './reken-links.ts';


/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const REKEN_LESSONS: PcLesson[] = REKEN_LESSEN.map(naarKijkles);
