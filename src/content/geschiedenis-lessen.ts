/**
 * Extra route Hoe de computer ontstond (keuze Rene, 15 dec 2026): kijklessen zonder spullen over de geschiedenis
 * van de computer. Elke les begint bij een probleem van toen, laat het idee zien dat het oploste en wijst aan waar
 * je dat idee terugziet in wat je in Schakel bouwt (built). Teksten staan als [Nederlands, Engels]; levels:
 * bouwer = Met vakwoorden, maker = Technisch. De rekenregels van de proefjes staan in geschiedenis-core.ts.
 */
import { WERELD_TIJD } from './geschiedenis-wereld.ts';
import type { PcLesson, Words } from './pc-lessen.ts';
import { GESCHIEDENIS_LESSEN } from '../lessen/computer/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const GESCHIEDENIS_CHAPTER_ID = 26;
export const GESCHIEDENIS_CHAPTER = {
  key: String(GESCHIEDENIS_CHAPTER_ID),
  title: ['Hoe de computer ontstond', 'How the computer came about'] as Words,
  sub: ['Zonder spullen: van telraam tot telefoon, en waar je elk idee terugziet in wat je bouwt', 'Without parts: from abacus to phone, and where you see each idea again in what you build'] as Words,
  icon: 'story',
};
/** Drie delen (sleutel '26-1' tot '26-3'). */
export const GESCHIEDENIS_PARTS: { title: Words; sub: Words; first: string }[] = [
  { title: ['Van kralen tot relais', 'From beads to relays'], sub: ['Rekenen met kralen en tandwielen, gaatjes die sturen, waar en niet waar, een draaiend geheugen en klikkende relais', 'Calculating with beads and gears, holes that steer, true and false, a spinning memory and clicking relays'], first: 'geschiedenis-kralen-en-tandwielen' },
  { title: ['Programma en geheugen', 'Program and memory'], sub: ['Een programma in het geheugen, een computer die muziek speelt, hoe computers onthouden, rekenen met golven en van transistor tot chip', 'A program in memory, a computer that plays music, how computers remember, calculating with waves and from transistor to chip'], first: 'geschiedenis-een-programma-in-het-geheugen' },
  { title: ['Een computer voor iedereen', 'A computer for everyone'], sub: ['De processor op één chip, de thuiscomputer, flash, computers die met elkaar praten en de computer in je zak', 'The processor on one chip, the home computer, flash, computers that talk to each other and the computer in your pocket'], first: 'geschiedenis-een-processor-op-een-chip' },
];

/** Waar elke les op de tijdlijn staat: het jaar van het eerste idee en een kort label. */
export const TIJD: Record<string, { jaar: number; label: Words }> = {
  ...WERELD_TIJD,
  'geschiedenis-kralen-en-tandwielen': { jaar: 1642, label: ['tandwielen', 'gears'] },
  'geschiedenis-gaatjes-die-sturen': { jaar: 1804, label: ['ponskaarten', 'punched cards'] },
  'geschiedenis-waar-en-niet-waar': { jaar: 1854, label: ['waar en niet waar', 'true and false'] },
  'geschiedenis-klikkende-relais': { jaar: 1936, label: ['relais', 'relays'] },
  'geschiedenis-een-programma-in-het-geheugen': { jaar: 1948, label: ['programma in het geheugen', 'stored program'] },
  'geschiedenis-hoe-computers-onthouden': { jaar: 1953, label: ['ringkernen', 'core memory'] },
  'geschiedenis-van-transistor-tot-chip': { jaar: 1958, label: ['de chip', 'the chip'] },
  'geschiedenis-een-processor-op-een-chip': { jaar: 1971, label: ['processor op een chip', 'processor on a chip'] },
  'geschiedenis-een-computer-voor-iedereen': { jaar: 1977, label: ['thuiscomputers', 'home computers'] },
  'geschiedenis-computers-gaan-praten': { jaar: 1989, label: ['het web', 'the web'] },
  'geschiedenis-de-computer-in-je-zak': { jaar: 2007, label: ['smartphone', 'smartphone'] },
};

/** Het patroon dat je in het proefje Gaatjes die sturen in de kaart ponst: een ruitje, rij voor rij. */
export const RUIT: string[] = ['0001000', '0010100', '0100010', '0010100', '0001000'];
/** Het getal waarmee de Turingmachine begint: 0111 is zeven. */
export const TURING_START = [0, 1, 1, 1];
/** Het getal dat je in het proefje Hoe computers onthouden in de ringetjes zet. */
export const RINGKERN_DOEL = 25;
/** Het programma dat je met de schakelaars invoert: drie getallen voor de plekken 0, 1 en 2. */
export const VOORPANEEL = [62, 5, 118];
/** De letter A van vijf puntjes breed: per rij het getal (16, 8, 4, 2, 1). */
export const LETTER_A = [14, 17, 17, 31, 17, 17, 17];
/** Het bericht dat in vier pakketjes reist, en de volgorde waarin ze binnenkomen (pakketje 1 raakt eerst kwijt). */
export const PAKKETJES: [string, string][] = [['HOE ', 'HOW '], ['HET ', 'THE '], ['NET ', 'NET '], ['WERKT', 'WORKS']];
export const AANKOMST = [2, 0, 3];
/** De accu van een telefoon in wattuur, en hoe lang een dag is. */
export const ACCU_WH = 15;
export const DAG_UUR = 16;
/** Echte chips voor het proefje over de wet van Moore: jaar, naam en aantal transistors. */
export const CHIPS_MOORE: [number, string, number][] = [
  [1971, 'Intel 4004', 2300], [1978, 'Intel 8086', 29000], [1985, 'Intel 80386', 275000], [1993, 'Intel Pentium', 3100000],
  [2000, 'Intel Pentium 4', 42000000], [2006, 'Intel Core 2 Duo', 291000000], [2013, 'Apple A7', 1000000000], [2020, 'Apple A14', 11800000000],
];


/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const GESCHIEDENIS_LESSONS: PcLesson[] = GESCHIEDENIS_LESSEN.map(naarKijkles);
