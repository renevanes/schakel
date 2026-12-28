/**
 * Het verhaal: het eerste deel van Computer bouwen (keuze Rene, 12 dec 2026).
 * Drie korte kijklessen zonder spullen: wat een computer doet, dat hij vol schakelaartjes zit, en hoe hij van een kamer vol buizen kromp tot een chip.
 * Elke les heeft uitleg, een proefje op het scherm en drie vragen. Het lesscherm is renderKijkLesson uit pc.ts; de proefjes staan in src/verhaal.ts.
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { VERHAAL_LESSEN } from '../lessen/computer/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const VERHAAL_CHAPTER_ID = 15;
export const VERHAAL_CHAPTER = { key: String(VERHAAL_CHAPTER_ID), title: ['Wat een computer doet', 'What a computer does'] as Words, sub: ['Wat een computer doet, waar hij van gemaakt is en hoe hij steeds kleiner werd', 'What a computer does, what it is made of and how it kept getting smaller'] as Words, icon: 'story' };

/** In het proefje van les 1 typ je een woord van minstens zoveel letters. */
export const LETTERS_MIN = 3;

/** Het proefje van les 3: van de oudste naar de nieuwste computer. */
export const TIJDLIJN: Words[] = [
  ['1941: de Z3 rekent met relais', '1941: the Z3 calculates with relays'],
  ['1945: de ENIAC vult een zaal met radiobuizen', '1945: the ENIAC fills a hall with radio tubes'],
  ['1947: de transistor wordt uitgevonden', '1947: the transistor is invented'],
  ['1971: een hele processor op één chip', '1971: a whole processor on one chip'],
  ['Nu: miljarden transistors in je telefoon', 'Now: billions of transistors in your phone'],
];

/** Rekenwerk voor het proefje Je naam in lampjes. */
/** De acht bits van een getal tot 255, links de hoogste. */
export const bitsOf = (n: number): number[] => Array.from({ length: 8 }, (_, i) => (n >> (7 - i)) & 1);
/** Het getal van een letter zoals een computer het opslaat (ASCII/Latin-1); tekens daarbuiten passen niet in acht lampjes. */
export const codeOf = (ch: string): number | undefined => { const c = ch.codePointAt(0)!; return c < 256 ? c : undefined; };



/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const VERHAAL_LESSONS: PcLesson[] = VERHAAL_LESSEN.map(naarKijkles);
