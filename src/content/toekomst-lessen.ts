/**
 * Extra route Waar de computer heen gaat (keuze Rene, 15 dec 2026): vier kijklessen zonder spullen over wat er nu
 * en straks verandert aan computers. Zelfde vorm als Hoe de computer ontstond (geschiedenis-lessen.ts): elke les
 * begint bij een vraag van nu, laat het idee zien en wijst aan waar je het terugziet in een bouwles (built).
 * Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { TOEKOMST_LESSEN } from '../lessen/computer/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const TOEKOMST_CHAPTER_ID = 27;
export const TOEKOMST_CHAPTER = {
  key: String(TOEKOMST_CHAPTER_ID),
  title: ['Waar de computer heen gaat', 'Where the computer is going'] as Words,
  sub: ['Zonder spullen: kleinere chips, chips voor AI, quantumcomputers en zuinig rekenen', 'Without parts: smaller chips, chips for AI, quantum computers and thrifty computing'] as Words,
  icon: 'story',
};

/** Licht om een chip mee te tekenen: naam en golflengte in nanometer. De lijnen in het proefje zijn LIJN_NM breed. */
export const LICHT: { key: string; naam: Words; nm: number }[] = [
  { key: 'gewoon', naam: ['Gewoon licht', 'Ordinary light'], nm: 500 },
  { key: 'duv', naam: ['Diep ultraviolet', 'Deep ultraviolet'], nm: 193 },
  { key: 'euv', naam: ['Extreem ultraviolet', 'Extreme ultraviolet'], nm: 13.5 },
];
export const LIJN_NM = 20;
/** Het proefje met rekenkernen: zoveel vermenigvuldigingen, en twee chips met hun aantal kernen en tijd per tik. */
export const SOMMEN = 64;
export const KERNEN: { key: string; naam: Words; kernen: number; tik: number }[] = [
  { key: 'cpu', naam: ['Processor', 'Processor'], kernen: 4, tik: 1 },
  { key: 'ai', naam: ['AI-chip', 'AI chip'], kernen: 64, tik: 2 },
];
/** Blokken van de open opdrachtentaal en de apparaten in het proefje, met de blokken die ze nodig hebben. */
export const BLOKKEN: { key: string; naam: Words }[] = [
  { key: 'I', naam: ['hele getallen, vergelijken en springen', 'whole numbers, comparing and jumping'] },
  { key: 'M', naam: ['keer en gedeeld door', 'times and divided by'] },
  { key: 'F', naam: ['kommagetallen', 'decimal numbers'] },
  { key: 'V', naam: ['veel getallen tegelijk', 'many numbers at once'] },
];
export const APPARATEN: { naam: Words; doet: Words; nodig: string[] }[] = [
  { naam: ['Thermostaat', 'Thermostat'], doet: ['Leest de temperatuur, vergelijkt hem met 20 graden en zet de verwarming aan of uit.', 'Reads the temperature, compares it with 20 degrees and switches the heating on or off.'], nodig: ['I'] },
  { naam: ['Weegschaal', 'Scales'], doet: ['Weegt in hele grammen en rekent de prijs uit: gewicht keer prijs per kilo, gedeeld door duizend.', 'Weighs in whole grams and works out the price: weight times price per kilo, divided by a thousand.'], nodig: ['I', 'M'] },
  { naam: ['Camera met AI', 'Camera with AI'], doet: ['Herkent gezichten met een neuraal netwerk: duizenden kommagetallen tegelijk vermenigvuldigen.', 'Recognises faces with a neural network: multiplying thousands of decimal numbers at once.'], nodig: ['I', 'M', 'F', 'V'] },
];


/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const TOEKOMST_LESSONS: PcLesson[] = TOEKOMST_LESSEN.map(naarKijkles);
