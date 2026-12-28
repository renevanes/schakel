/**
 * Hoe AI werkt, Onder de motorkap, deel Modellen die zien en horen (Rene, 19 dec 2026): vijf kijklessen op Technisch niveau
 * over taalmodellen die plaatjes, tekst in beeld, stem en video begrijpen, en waar dat misgaat. AI_TECH_PARTS nr 14.
 * Het maken van beeld en geluid en het knippen in tegels staan al in ai-diep/beeld-en-geluid.ts (nr 9). Proefjes in src/ai-denken.ts.
 * Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
/** Beeldtokens: (zijde / tegel)². */
export const TEGEL_RONDES: { px: number; tegel: number; n: number }[] = [
  { px: 224, tegel: 16, n: 196 },
  { px: 448, tegel: 14, n: 1024 },
  { px: 336, tegel: 14, n: 576 },
  { px: 224, tegel: 14, n: 256 },
];
export const TEGEL_KEUZES = [196, 256, 576, 1024];

export const DELEN_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Een foto van je fietsband met een lekke plek', 'A photo of your bike tyre with a puncture'], yes: true },
  { what: ['Een foto van je paspoort', 'A photo of your passport'], yes: false },
  { what: ['Een grafiek uit een openbaar rapport', 'A chart from a public report'], yes: true },
  { what: ['Een brief met je adres en je burgerservicenummer', 'A letter with your address and your citizen service number'], yes: false },
  { what: ['Een schermafbeelding met je wachtwoord in beeld', 'A screenshot with your password visible'], yes: false },
];

export const STEM_STAPPEN: Words[] = [
  ['Je stelt hardop een vraag', 'You ask a question out loud'],
  ['Spraakherkenning maakt er tekst van', 'Speech recognition turns it into text'],
  ['Het taalmodel schrijft het antwoord', 'The language model writes the answer'],
  ['Een stemmodel maakt van het antwoord geluid', 'A voice model turns the answer into sound'],
  ['Je hoort het antwoord uit de luidspreker', 'You hear the answer from the loudspeaker'],
];
export const STEM_START = [2, 0, 4, 1, 3];

/** Beelden uit een filmpje: seconden × beelden per seconde. */
export const FILM_RONDES: { sec: number; fps: number; n: number }[] = [
  { sec: 60, fps: 1, n: 60 },
  { sec: 60, fps: 2, n: 120 },
  { sec: 30, fps: 1, n: 30 },
  { sec: 300, fps: 2, n: 600 },
];
export const FILM_KEUZES = [30, 60, 120, 600];

export const MIS_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Zeggen dat er een hond op de foto staat', 'Saying there is a dog in the photo'], yes: false },
  { what: ['Tellen hoeveel van de veertien knikkers rood zijn', 'Counting how many of the fourteen marbles are red'], yes: true },
  { what: ['Een groot bord met het woord STOP lezen', 'Reading a large sign with the word STOP'], yes: false },
  { what: ['Zeggen of de kat links of rechts van de stoel zit', 'Saying whether the cat sits left or right of the chair'], yes: true },
  { what: ['Een klein getal op een display in de verte lezen', 'Reading a small number on a distant display'], yes: true },
];

