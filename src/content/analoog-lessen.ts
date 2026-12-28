/**
 * Computer bouwen, Verdieping, deel Analoge elektronica (plan verdieping, fase 3, 18 dec 2026): zes kijklessen op
 * Technisch niveau over wat tussen 0 en 1 gebeurt: de transistor als versterker, de opamp, meten met een
 * oscilloscoop, spanningsregelaars, van getal naar spanning en storing tegengaan. Ze horen bij VAK_LESSONS
 * (vak-lessen.ts, deel 18-4). De proefjes staan in src/analoog.ts. Teksten als [Nederlands, Engels];
 * levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';


/* ---------------------------------------------------------------- Gegevens voor de proefjes */
/** Basisstroom in microampère; de versterking is 100. */
export const VERSTERK_RONDES: { ub: number; goed: number }[] = [{ ub: 10, goed: 1 }, { ub: 50, goed: 5 }, { ub: 200, goed: 20 }, { ub: 2, goed: 0.2 }];
export const VERSTERK_KEUZES = [0.2, 1, 2, 5, 10, 20, 100];

/** Niet-omkerende versterker: terugkoppelrem en rem naar de min in kΩ; versterking 1 + Rf/Rg. */
export const OPAMP_RONDES: { rf: number; rg: number; goed: number }[] = [{ rf: 9, rg: 1, goed: 10 }, { rf: 1, rg: 1, goed: 2 }, { rf: 47, rg: 1, goed: 48 }, { rf: 10, rg: 10, goed: 2 }];
export const OPAMP_KEUZES = [1, 2, 9, 10, 47, 48];

export const SCOOP_LABELS: Words[] = [['Tijd per hokje', 'Time per division'], ['Volt per hokje', 'Volts per division'], ['Trigger', 'Trigger'], ['Tastkop op 10×', 'Probe at 10×']];
export const SCOOP_RIJEN: { what: Words; right: number }[] = [
  { what: ['Je ziet maar een stukje van één golf', 'You only see part of one wave'], right: 0 },
  { what: ['De golf is een plat streepje', 'The wave is a flat line'], right: 1 },
  { what: ['Het beeld loopt steeds weg', 'The picture keeps running away'], right: 2 },
  { what: ['De schakeling werkt anders zodra je meet', 'The circuit works differently as soon as you measure'], right: 3 },
  { what: ['Je ziet honderd golven door elkaar', 'You see a hundred waves mixed together'], right: 0 },
];

/** Lineaire spanningsregelaar: warmte = (Uin − Uuit) × I, in watt. */
export const WARMTE_RONDES: { uin: string; uuit: string; ma: number; goed: number }[] = [
  { uin: '12', uuit: '5', ma: 500, goed: 3.5 }, { uin: '9', uuit: '5', ma: 100, goed: 0.4 }, { uin: '5', uuit: '3,3', ma: 200, goed: 0.34 }, { uin: '24', uuit: '5', ma: 1000, goed: 19 },
];
export const WARMTE_KEUZES = [0.34, 0.4, 1.7, 3.5, 7, 19];

/** 8-bits omzetter van getal naar spanning, 0 tot 3,3 volt. */
export const DAC_RONDES: { code: number; goed: number }[] = [{ code: 0, goed: 0 }, { code: 128, goed: 1.65 }, { code: 64, goed: 0.83 }, { code: 32, goed: 0.41 }];
export const DAC_KEUZES = [0, 0.41, 0.83, 1.28, 1.65, 3.3];

export const STORING_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Een condensator van 100 nF vlak bij elke chip', 'A 100 nF capacitor right next to every chip'], yes: true },
  { what: ['Lange losse draden voor een zwak signaal', 'Long loose wires for a weak signal'], yes: false },
  { what: ['De twee draden van een signaal om elkaar heen draaien', 'Twisting the two wires of a signal around each other'], yes: true },
  { what: ['De min van elk deel via een andere omweg aansluiten', 'Connecting the minus of each part via a different detour'], yes: false },
  { what: ['Een metalen kastje om de gevoelige schakeling', 'A metal box around the sensitive circuit'], yes: true },
];

