/**
 * Van jouw computer naar je laptop: kijklessen die elk onderdeel van een gewone pc koppelen aan wat je zelf bouwde.
 * Je bouwt hier niets op het prikbord. Elke les heeft uitleg, één proefje op het scherm en vragen.
 * Teksten staan als [Nederlands, Engels], net als in code-lessen.ts.
 */
import { PC_LESSEN } from '../lessen/computer';
import { naarKijkles } from '../lessen/les';
export type Words = [string, string];

/** Het proefje op het scherm. Zie src/pc.ts. */
export type PcWidget = 'speed' | 'dram' | 'flash' | 'mobo' | 'watt' | 'pixels' | 'boot' | 'builder' | 'micro' | 'bits';
/** De plekken op de plaat van het moederbord. */
export type BoardSpot = 'cpu' | 'ram' | 'ssd' | 'pcie' | 'power' | 'chipset' | 'bios' | 'io';

/**
 * Een uitlegkaart. levels: de uitleg met vakwoorden (bouwer) of technisch (maker); zonder levels is er één tekst.
 * erbij: de niveaus die een aanvulling zijn. Die staan onder de gewone tekst; een ander niveau komt ervoor in de plaats (kaartTekst).
 */
export interface PcCard { h: Words; p: Words; levels?: { bouwer?: Words; maker?: Words }; erbij?: ('bouwer' | 'maker')[] }
/**
 * Een vraag, net als de vragen van bouw- en programmeerlessen (question-core.ts). a: het goede antwoord.
 * Meer goed (kind 'multiple'): a zijn alle goede antwoorden. Ordenen (kind 'order'): opts staan in de goede volgorde.
 * Maak ze met order en multi uit kijk-vragen.ts.
 */
export type PcQuestion = { q: Words; opts: Words[]; why: Words } & ({ kind?: undefined; a: number } | { kind: 'multiple'; a: number[] } | { kind: 'order'; a?: undefined });
export interface PcLesson {
  slug: string;
  title: Words;
  goal: Words;
  /** Wat je hier leert, in één zin. */
  learn: Words;
  /** Waar dit onderdeel op het moederbord zit (alleen bij de pc-lessen). */
  spot?: BoardSpot;
  /**
   * Bouwlessen bij deze les (slugs), of een kijkles waarin je iets zelf maakt (met make).
   * Een bouwles uit hetzelfde hoofdstuk staat in het pad direct na deze les.
   */
  bouw?: string | string[];
  /** De bouwles waarin je dit zelf maakte (slug), en wat je toen bouwde. */
  built?: { slug: string; what: Words };
  cards: PcCard[];
  /** Iets wat je thuis zelf maakt: wat je nodig hebt, de stappen en waar je op let (route Nog dieper). */
  make?: { need: Words[]; steps: Words[]; safe: Words };
  /** Het proefje, met de opdracht erbij. */
  widget: { w: string; h: Words; p: Words; goal: Words };
  quiz: PcQuestion[];
}

/** Het hoofdstuk in Computer bouwen, na De computer van Schakel. Bouwlessen met dit hoofdstuk staan tussen de kijklessen in. */
export const PC_CHAPTER_ID = 9;
export const PC_CHAPTER = { key: String(PC_CHAPTER_ID), title: ['Van jouw computer naar je laptop', 'From your computer to your laptop'] as Words, sub: ['Elk onderdeel van een gewone pc, en wat jij er al van bouwde', 'Every part of an ordinary PC, and what you already built of it'] as Words, icon: 'computer' };
/** Drie delen, elk met een mijlpaal op de padpagina (sleutel '9-1', '9-2', '9-3'). */
export const PC_PARTS: { title: Words; sub: Words; first: string }[] = [
  { title: ['Rekenen en onthouden in je laptop', 'Calculating and remembering in your laptop'], sub: ['De processor, microcode, werkgeheugen, opslag en 32- of 64-bit in een gewone laptop', 'The processor, microcode, memory, storage and 32- or 64-bit in an ordinary laptop'], first: 'pc-processor' },
  { title: ['Van moederbord tot opstarten', 'From motherboard to starting up'], sub: ['Het moederbord, voeding en warmte, scherm en videokaart, opstarten en zelf een pc samenstellen', 'The motherboard, power and heat, screen and graphics card, starting up and putting your own PC together'], first: 'pc-moederbord' },
  { title: ['Sneller door tegelijk', 'Faster by working at once'], sub: ['De lopende band in de processor, dichtbij is sneller, werk verdelen over kernen, de videokaart en waarom twee keer zoveel niet twee keer zo snel is', 'The assembly line in the processor, close by is faster, dividing work over cores, the graphics card and why twice as many is not twice as fast'], first: 'pc-lopende-band' },
];

export { BOARD_SPOTS } from './moederbord';

const q = (qq: Words, opts: Words[], why: Words): PcQuestion => ({ q: qq, opts, a: 0, why });


/** De lessen zelf staan in src/lessen/computer/, elk in één bestand. */
export const PC_LESSONS: PcLesson[] = PC_LESSEN.map(naarKijkles);

export const findPcLesson = (slug: string): PcLesson | undefined => PC_LESSONS.find((l) => l.slug === slug);

