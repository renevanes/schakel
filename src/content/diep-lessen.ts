/**
 * Nog dieper: een route in Computer bouwen onder de stroomdeurtjes. Wat thuis veilig kan, maak je zelf:
 * een stroomrem van potlood, een schakelaar van een paperclip en een relais van een spijker met draad.
 * Een transistor en een chip maak je niet thuis; die lessen laten zien hoe het in een fabriek gaat.
 * Elke les heeft uitleg, een proefje op het scherm en vragen (renderKijkLesson in pc.ts). Teksten als [Nederlands, Engels].
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { DIEP_LESSEN } from '../lessen/computer/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const DIEP_CHAPTER_ID = 12;
export const DIEP_CHAPTER = { key: String(DIEP_CHAPTER_ID), title: ['Nog dieper', 'Even deeper'] as Words, sub: ['Maak zelf een stroomrem, een schakelaar en een relais, en zie hoe een chip ontstaat', 'Make your own brake, switch and relay, and see how a chip is made'] as Words, icon: 'npn' };

/* ---------- De gegevens van de proefjes ---------- */
/** Potloodstreep: zoveel ohm per centimeter bij één laag potlood. Echte strepen verschillen sterk. */
export const PENCIL_OHM_PER_CM = 10_000;
/** Relais: zoveel ohm draad per winding (gelakt koperdraad van 0,2 mm om een spijker), plus de batterijen zelf. */
export const COIL_OHM_PER_TURN = 0.025, BATTERY_OHM = 0.5;
/** Zoveel ampère-windingen trekken een paperclip naar de spijker. Boven deze stroom wordt de draad te warm. */
export const PULL_AT = 100, HOT_AMP = 1.5;
/** Het aantal stroomdeurtjes in een processor door de jaren heen (afgerond). */
export const CHIP_YEARS: { year: number; count: number; what: Words }[] = [
  { year: 1971, count: 2_300, what: ['De eerste processor op één chip', 'The first processor on one chip'] },
  { year: 1985, count: 275_000, what: ['Een processor voor de pc’s van halverwege de jaren tachtig', 'A processor for the PCs of the mid-eighties'] },
  { year: 2000, count: 42_000_000, what: ['Een processor voor een gewone pc', 'A processor for an ordinary PC'] },
  { year: 2011, count: 1_160_000_000, what: ['Een processor met vier kernen', 'A processor with four cores'] },
  { year: 2020, count: 16_000_000_000, what: ['Een chip voor een laptop', 'A chip for a laptop'] },
  { year: 2023, count: 92_000_000_000, what: ['Een van de grootste chips voor een laptop', 'One of the largest chips for a laptop'] },
];

/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const DIEP_LESSONS: PcLesson[] = DIEP_LESSEN.map(naarKijkles);
