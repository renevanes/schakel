/**
 * Hoe apparaten werken, Vakroute: energie uitgerekend (keuze Rene, 18 dec 2026). Deel 29-12, op Technisch niveau.
 * Vier lessen die verder gaan dan de delen Energie en Magneten en motoren: een accu doorrekenen, verlies in de draad,
 * een motor regelen en het beste punt van een zonnepaneel. Proefjes in apparaten.ts, rekenregels in apparaten-core.ts.
 */

/* ---------- De gegevens van de proefjes ---------- */
/** Stroom en spanning uit de maat: werkelijk vermogen (watt) en blindvermogen (var). De kabel draagt √(p² + q²) voltampère. */
export const SCHIJN_RONDES: { p: number; q: number }[] = [{ p: 800, q: 600 }, { p: 300, q: 400 }, { p: 1200, q: 500 }, { p: 800, q: 0 }];
export const SCHIJN_KEUZES = [500, 800, 1000, 1300, 1700];
/** Accu doorrekenen. wh: a volt × b milliampère-uur; uur: a wattuur ÷ b watt; laad: a milliampère-uur ÷ b ampère. */
export type VakAccuRonde = { soort: 'wh' | 'uur' | 'laad'; a: number; b: number };
export const VAK_ACCU_RONDES: VakAccuRonde[] = [
  { soort: 'wh', a: 3.75, b: 4000 },
  { soort: 'uur', a: 15, b: 3 },
  { soort: 'wh', a: 36, b: 14000 },
  { soort: 'laad', a: 4000, b: 2 },
];
export const VAK_ACCU_KEUZES = [2, 4, 5, 15, 20, 504];

/** Verlies in de draad: hetzelfde vermogen (watt) bij twee spanningen, over een kabel van VERLIES_OHM. */
export const VERLIES_WATT = 23000;
export const VERLIES_OHM = 0.5;
export const VERLIES_RONDES: { volt: number; vraag: 'stroom' | 'verlies' }[] = [
  { volt: 230, vraag: 'stroom' },
  { volt: 230, vraag: 'verlies' },
  { volt: 2300, vraag: 'stroom' },
  { volt: 2300, vraag: 'verlies' },
];
export const VERLIES_KEUZES = [1, 10, 50, 100, 500, 5000];

/** Een motor regelen: voeding, weerstand van de spoel en de rondes (pwm = procent aan, of tegenspanning in volt). */
export const VAK_MOTOR_VOLT = 12;
export const VAK_MOTOR_OHM = 0.5;
export const VAK_MOTOR_RONDES: ({ pwm: number } | { tegen: number })[] = [{ pwm: 25 }, { pwm: 75 }, { tegen: 0 }, { tegen: 10 }];
export const VAK_MOTOR_KEUZES = [3, 4, 6, 9, 12, 24];

/** Punten op de lijn van een zonnepaneel: [volt, ampère]. Het beste punt is waar volt × ampère het grootst is. */
export const PANEEL_PUNTEN: [number, number][] = [[10, 10], [34, 9], [40, 6], [44, 2]];
export const PANEEL_KEUZES = [88, 100, 240, 306, 340, 400];

