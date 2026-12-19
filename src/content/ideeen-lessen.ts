/**
 * Extra route Ideeën achter de computer (plan invalshoeken, keuze Rene 15 dec 2026): negen kijklessen zonder spullen
 * over de ideeën onder elke computer: algoritmes, zoeken en sorteren, inpakken, fouten herstellen, hoe snel werk groeit,
 * een opdracht die zichzelf aanroept en wat een computer nooit kan uitrekenen. Ze staan ook in de route Computerwetenschap.
 * De proefjes staan in ideeen.ts, de rekenregels in ideeen-core.ts. Teksten als [Nederlands, Engels].
 */
import type { PcLesson, Words } from './pc-lessen';
import { IDEEEN_LESSEN } from '../lessen/computer';
import { naarKijkles } from '../lessen/les';

export const IDEEEN_CHAPTER_ID = 30;
export const IDEEEN_CHAPTER = {
  key: String(IDEEEN_CHAPTER_ID),
  title: ['Ideeën achter de computer', 'Ideas behind the computer'] as Words,
  sub: ['Zonder spullen: algoritmes, zoeken, sorteren, inpakken en de grens van wat uit te rekenen is', 'Without parts: algorithms, searching, sorting, packing and the limit of what can be worked out'] as Words,
  icon: 'story',
};
/** Twee delen (sleutel '30-1' en '30-2'). */
export const IDEEEN_PARTS: { title: Words; sub: Words; first: string }[] = [
  { title: ['Zoeken en sorteren', 'Searching and sorting'], sub: ['Wat een algoritme is, sorteren, slim zoeken en de kortste route', 'What an algorithm is, sorting, clever searching and the shortest route'], first: 'idee-wat-een-algoritme-is' },
  { title: ['Inpakken, herstellen en grenzen', 'Packing, repairing and limits'], sub: ['Inpakken zonder verlies, fouten zelf herstellen, hoe snel het werk groeit, een opdracht die zichzelf aanroept en wat een computer nooit kan', 'Packing without loss, fixing errors by itself, how fast the work grows, an instruction that calls itself and what a computer can never do'], first: 'idee-inpakken-zonder-verlies' },
];

/* ---------- De gegevens van de proefjes ---------- */
/** Een stappenplan om de grootste kaart te vinden, in de goede volgorde; ALGO_START is de gehusselde volgorde. */
export const ALGO_STEPS: Words[] = [
  ['Pak de eerste kaart en onthoud zijn getal als grootste tot nu toe', 'Take the first card and remember its number as the biggest so far'],
  ['Pak de volgende kaart', 'Take the next card'],
  ['Is dit getal groter dan het grootste tot nu toe? Onthoud dan dit getal', 'Is this number bigger than the biggest so far? Then remember this number'],
  ['Zijn er nog kaarten? Ga dan terug naar de tweede stap', 'Are there more cards? Then go back to the second step'],
  ['Zeg het getal dat je onthouden hebt', 'Say the number you remembered'],
];
export const ALGO_START = [3, 1, 4, 0, 2];
/** De rij die je sorteert door buren te wisselen. */
export const SORT_START = [5, 2, 8, 1, 9, 3];
/** Raad het getal: tussen 1 en GUESS_MAX. */
export const GUESS_MAX = 100;
/** De kaart met plaatsen en wegen voor De kortste route. Afstand in minuten. */
export const PLACES: { name: Words; x: number; y: number }[] = [
  { name: ['Thuis', 'Home'], x: 30, y: 70 },
  { name: ['Bakker', 'Baker'], x: 120, y: 30 },
  { name: ['Park', 'Park'], x: 110, y: 120 },
  { name: ['Station', 'Station'], x: 210, y: 40 },
  { name: ['School', 'School'], x: 270, y: 100 },
];
export const ROADS: [number, number, number][] = [[0, 1, 4], [0, 2, 2], [2, 1, 1], [1, 3, 5], [2, 3, 8], [2, 4, 10], [3, 4, 2]];
export const ROUTE_FROM = 0, ROUTE_TO = 4;
/** Een rij van 16 puntjes (1 = zwart) om in te pakken. */
export const PACK_START = [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0];
/** Fouten herstellen: 3 × 3 bits met een controlebit per rij en kolom. Onderweg valt één bit om. */
export const GRID: number[] = [1, 0, 1, 0, 1, 1, 1, 1, 0];
export const GRID_FLIP = 5;
/** Hoe snel groeit het werk: lijsten van deze lengtes. */
export const GROW_SIZES = [10, 100, 1000, 1000000];
/** De toren: drie schijven. */
export const TOWER_DISKS = 3;
/** Stopt dit stappenplan? */
export const PROGRAMS: { what: Words; stops: boolean }[] = [
  { what: ['Begin bij 1. Tel steeds 1 op. Stop als het getal 10 is.', 'Start at 1. Keep adding 1. Stop when the number is 10.'], stops: true },
  { what: ['Begin bij 1. Tel steeds 2 op. Stop als het getal 10 is.', 'Start at 1. Keep adding 2. Stop when the number is 10.'], stops: false },
  { what: ['Begin bij 10. Haal er steeds 1 af. Stop bij 0.', 'Start at 10. Keep taking 1 away. Stop at 0.'], stops: true },
  { what: ['Herhaal voor altijd: lampje aan, lampje uit.', 'Repeat forever: light on, light off.'], stops: false },
  { what: ['Begin bij 6. Even? Deel door 2. Oneven? Keer 3 plus 1. Stop bij 1.', 'Start at 6. Even? Divide by 2. Odd? Times 3 plus 1. Stop at 1.'], stops: true },
];

type Level = [bouwer: Words, maker: Words];

/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const IDEEEN_LESSONS: PcLesson[] = IDEEEN_LESSEN.map(naarKijkles);
