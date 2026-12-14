/**
 * Rekenregels voor de stap-voor-staplessen van het AI-pad (keuze Rene, 14 dec 2026: meer en diepere lessen).
 * Elke les rekent één begrip helemaal uit, met kleine getallen die je zelf kunt narekenen.
 * Teksten staan als [Nederlands, Engels].
 */
import { fires, neuronSum } from './ai-core';
import type { Words } from './content/pc-lessen';

/* ---------- Wat is een model? ---------- */
/** Het fietsmodel: zon telt 2, warm 1, regen −3. Ja vanaf 2. */
export const BIKE_MODEL = { w: [2, 1, -3], threshold: 2 } as const;
export const BIKE_INPUTS: Words[] = [['zon', 'sun'], ['warm', 'warm'], ['regen', 'rain']];
export const bikeModel = (x: number[]): { sum: number; yes: boolean } => {
  const sum = neuronSum(x, [...BIKE_MODEL.w]);
  return { sum, yes: sum >= BIKE_MODEL.threshold };
};
/** Doel van het proefje: een dag met zon waarop het model toch nee zegt. */
export const sunnyNo = (x: number[]): boolean => x[0] === 1 && !bikeModel(x).yes;

/* ---------- Reken een neuron na ---------- */
/** Een filmneuron: grappig, lang, eng. */
export const FILM_INPUTS: Words[] = [['grappig', 'funny'], ['lang', 'long'], ['eng', 'scary']];
export const FILM_W = [3, -1, -2];
export const FILM_THRESHOLD = 2;
export const FILM_CASES: number[][] = [[1, 1, 0], [1, 1, 1], [0, 0, 0], [1, 0, 1], [0, 1, 0], [1, 0, 0]];
export const filmSteps = (x: number[]): { products: number[]; sum: number; yes: boolean } => {
  const products = x.map((v, i) => v * FILM_W[i]);
  const sum = products.reduce((a, b) => a + b, 0);
  return { products, sum, yes: fires(x, FILM_W, FILM_THRESHOLD) };
};
export const FILM_GOAL = 3;

/* ---------- Eén leerstap van dichtbij ---------- */
export interface StepState { w: number[]; threshold: number }
export const STEP_START: StepState = { w: [0, 0, 0], threshold: 1 };
/** Twee voorbeelden na elkaar: een zonnige warme dag (ja), daarna een regendag (nee). */
export const STEP_EXAMPLES: { x: number[]; yes: boolean }[] = [{ x: [1, 1, 0], yes: true }, { x: [0, 0, 1], yes: false }];
/** Eén leerstap, met alle tussenstappen om te laten zien. */
export function learnOnce(s: StepState, ex: { x: number[]; yes: boolean }): { sum: number; guess: boolean; error: number; next: StepState; after: boolean } {
  const sum = neuronSum(ex.x, s.w), guess = sum >= s.threshold;
  const error = (ex.yes ? 1 : 0) - (guess ? 1 : 0);
  const next = { w: s.w.map((v, i) => v + error * ex.x[i]), threshold: s.threshold - error };
  return { sum, guess, error, next, after: fires(ex.x, next.w, next.threshold) };
}

/* ---------- Een klein netwerk narekenen ---------- */
/** Twee neuronen in de verborgen laag en één uitgang: samen precies één van de twee (ANDERS, XOR). */
export const NET2 = { a: { w: [1, 1], th: 1 }, b: { w: [-1, -1], th: -1 }, out: { w: [1, 1], th: 2 } } as const;
export function net2(x: number[]): { a: number; b: number; sa: number; sb: number; so: number; out: number } {
  const sa = neuronSum(x, [...NET2.a.w]), sb = neuronSum(x, [...NET2.b.w]);
  const a = +(sa >= NET2.a.th), b = +(sb >= NET2.b.th);
  const so = a * NET2.out.w[0] + b * NET2.out.w[1];
  return { a, b, sa, sb, so, out: +(so >= NET2.out.th) };
}

/* ---------- Een plaatje is getallen ---------- */
/** Een plaatje van 5 bij 5: welk plaatje hoort bij deze getallen? Een pijl omhoog. */
export const PIX_TARGET = ['00100', '01110', '10101', '00100', '00100'].join('').split('').map(Number);
export const PIX_SIZE = 5;
export const pixRows = (g: number[]): string[] => Array.from({ length: PIX_SIZE }, (_, r) => g.slice(r * PIX_SIZE, r * PIX_SIZE + PIX_SIZE).join(' '));
export const pixSame = (g: number[]): boolean => g.every((v, i) => v === PIX_TARGET[i]);
/** Grijswaarden: 0 is zwart, 255 is wit. */
export const GRAYS = [0, 64, 128, 192, 255];

/* ---------- Tekst in stukjes ---------- */
/** Elke zin met zijn stukjes (tokens) en het nummer van elk stukje in de woordenlijst van het model. */
export const TOKEN_SENTENCES: { nl: [string, number][]; en: [string, number][] }[] = [
  { nl: [['De', 812], [' kat', 4120], [' slaapt', 9031], ['.', 13]], en: [['The', 464], [' cat', 3797], [' sleeps', 46542], ['.', 13]] },
  { nl: [['Ik', 1452], [' fiets', 30115], [' naar', 2112], [' school', 5410], ['.', 13]], en: [['I', 40], [' cycle', 6772], [' to', 284], [' school', 1524], ['.', 13]] },
  { nl: [['Onge', 25711], ['loof', 40981], ['lijk', 7720], ['!', 0]], en: [['Un', 3118], ['belie', 35514], ['vable', 11203], ['!', 0]] },
];
export const tokenCount = (k: number, en: boolean): number => TOKEN_SENTENCES[k][en ? 'en' : 'nl'].length;

/* ---------- Woorden als plekken ---------- */
/** Elk woord met twee getallen: hoe levend (0-9) en hoe groot (0-9). */
export const PLACES: { w: Words; v: [number, number] }[] = [
  { w: ['muis', 'mouse'], v: [9, 1] }, { w: ['kat', 'cat'], v: [9, 3] }, { w: ['hond', 'dog'], v: [9, 4] }, { w: ['olifant', 'elephant'], v: [9, 9] },
  { w: ['steen', 'stone'], v: [0, 1] }, { w: ['fiets', 'bike'], v: [1, 4] }, { w: ['auto', 'car'], v: [1, 6] }, { w: ['bus', 'bus'], v: [1, 8] },
];
/** Afstand: het verschil in levend plus het verschil in groot. */
export const placeDist = (a: number, b: number): number => Math.abs(PLACES[a].v[0] - PLACES[b].v[0]) + Math.abs(PLACES[a].v[1] - PLACES[b].v[1]);
export const nearestPlace = (a: number): number => PLACES.map((_, i) => i).filter((i) => i !== a).sort((x, y) => placeDist(a, x) - placeDist(a, y) || x - y)[0];

/* ---------- Van scores naar kansen ---------- */
export const CHANCE_CONTEXT: Words = ['Morgen schijnt de …', 'Tomorrow the … will shine'];
export const CHANCE_WORDS: Words[] = [['zon', 'sun'], ['maan', 'moon'], ['lamp', 'lamp']];
export const CHANCE_START = [5, 2, 1];
export const CHANCE_MAX = 9;
/** De eenvoudige manier: elke score gedeeld door het totaal. */
export const shares = (s: number[]): number[] => { const tot = s.reduce((a, b) => a + b, 0); return s.map((x) => (tot ? x / tot : 0)); };
export const chanceGoal = (s: number[]): boolean => s.reduce((a, b) => a + b, 0) > 0 && shares(s)[0] === 0.5;

/* ---------- Een antwoord woord voor woord ---------- */
/** Elke stap: de drie beste kandidaten met hun kans; het model kiest hier steeds de eerste. */
export const WFW_START: Words = ['Vraag: Waarom is de lucht blauw? Antwoord:', 'Question: Why is the sky blue? Answer:'];
export const WFW_STEPS: { top: [Words, number][] }[] = [
  { top: [[['Zonlicht', 'Sunlight'], 0.46], [['Omdat', 'Because'], 0.31], [['De', 'The'], 0.12]] },
  { top: [[['bevat', 'contains'], 0.52], [['is', 'is'], 0.22], [['wordt', 'gets'], 0.11]] },
  { top: [[['alle', 'all'], 0.61], [['veel', 'many'], 0.24], [['blauw', 'blue'], 0.05]] },
  { top: [[['kleuren', 'colours'], 0.88], [['soorten', 'kinds'], 0.06], [['licht', 'light'], 0.03]] },
  { top: [[['.', '.'], 0.38], [['en', 'and'], 0.35], [[',', ','], 0.14]] },
  { top: [[['Blauw', 'Blue'], 0.41], [['De', 'The'], 0.27], [['Lucht', 'Air'], 0.17]] },
  { top: [[['licht', 'light'], 0.72], [['wordt', 'gets'], 0.12], [['is', 'is'], 0.08]] },
  { top: [[['verstrooit', 'scatters'], 0.49], [['botst', 'bounces'], 0.21], [['wordt', 'gets'], 0.18]] },
  { top: [[['het', 'the'], 0.57], [['meest', 'most'], 0.33], [['snel', 'fast'], 0.04]] },
  { top: [[['meest', 'most'], 0.83], [['sterkst', 'strongest'], 0.1], [['eerst', 'first'], 0.03]] },
  { top: [[['.', '.'], 0.9], [['in', 'in'], 0.05], [['door', 'through'], 0.02]] },
];
/** De tekst na n stappen. */
export const wfwText = (n: number, en: boolean): string => WFW_STEPS.slice(0, n).reduce((s, st) => { const x = st.top[0][0][en ? 1 : 0]; return s + (/^[.,]$/.test(x) ? '' : ' ') + x; }, '');

/* ---------- Een antwoord controleren ---------- */
export const CHECK_SOURCE: Words = ['Uit de bron (een museumsite): De Afsluitdijk is 32 kilometer lang en werd in 1932 gesloten. Er ligt een snelweg op.', 'From the source (a museum site): The Afsluitdijk is 32 kilometres long and was closed in 1932. A motorway runs along it.'];
export const CHECK_CLAIMS: { w: Words; ok: boolean }[] = [
  { w: ['De Afsluitdijk is 32 kilometer lang.', 'The Afsluitdijk is 32 kilometres long.'], ok: true },
  { w: ['De dijk werd in 1932 gesloten.', 'The dyke was closed in 1932.'], ok: true },
  { w: ['Er werkten 5000 mensen tegelijk aan de dijk.', '5,000 people worked on the dyke at the same time.'], ok: false },
  { w: ['De dijk is de langste dijk ter wereld.', 'The dyke is the longest dyke in the world.'], ok: false },
];

/* ---------- Waarom neuronen? ---------- */
/** Kat of geen kat: vier aanwijzingen, vier dieren. Het neuron zegt kat vanaf 1. */
export const CLUES: Words[] = [['puntoren', 'pointy ears'], ['snorharen', 'whiskers'], ['blaft', 'barks'], ['veren', 'feathers']];
export const ANIMALS: { w: Words; x: number[]; cat: boolean }[] = [
  { w: ['kat', 'cat'], x: [1, 1, 0, 0], cat: true },
  { w: ['hond', 'dog'], x: [1, 1, 1, 0], cat: false },
  { w: ['vogel', 'bird'], x: [0, 0, 0, 1], cat: false },
  { w: ['kat met hangoren', 'cat with folded ears'], x: [0, 1, 0, 0], cat: true },
];
export const CLUE_TH = 1;
export const CLUE_STEPS = [0, 1, 2, -2, -1];
export const clueSays = (w: number[], x: number[]): boolean => neuronSum(x, w) >= CLUE_TH;
export const cluesOk = (w: number[]): boolean => ANIMALS.every((a) => clueSays(w, a.x) === a.cat);

/* ---------- Wat is een gewicht? ---------- */
/** Gemiddeld cijfer met gewichten: een proefwerk telt drie keer. */
export const weighted = (marks: number[], ws: number[]): number => marks.reduce((s, m, i) => s + m * ws[i], 0) / ws.reduce((a, b) => a + b, 0);
/** Alle acht dagen van zon, warm en regen. Noor fietst als het niet regent en de zon schijnt of het warm is. */
export const DAYS: number[][] = Array.from({ length: 8 }, (_, i) => [(i >> 2) & 1, (i >> 1) & 1, i & 1]);
export const noorCycles = (x: number[]): boolean => x[2] === 0 && (x[0] === 1 || x[1] === 1);
export const WEIGHT_TH = 1;
export const weightSays = (w: number[], x: number[]): boolean => neuronSum(x, w) >= WEIGHT_TH;
export const weightRight = (w: number[]): number => DAYS.filter((x) => weightSays(w, x) === noorCycles(x)).length;
