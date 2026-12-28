/**
 * Computer bouwen, deel Quantumcomputers van binnen (18-6): de gegevens van de proefjes. De lessen zelf staan in
 * src/lessen/computer/quantum/, de rekenregels in quantum-core.ts en de proefjes in quantum.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/** Kansen uitrekenen: hoeveelheid bij 0 en bij 1, en de kans op 1 in procenten. */
export const KANS_RONDES: { a: number; b: number; goed: number }[] = [
  { a: 0.6, b: 0.8, goed: 64 },
  { a: 0.8, b: 0.6, goed: 36 },
  { a: 0.71, b: 0.71, goed: 50 },
  { a: 0, b: 1, goed: 100 },
];
export const KANS_KEUZES = [0, 36, 50, 60, 64, 80, 100];

/** Vind het ritme: a en N, en of je de rij al ziet. */
export const RITME_RONDES: { a: number; n: number; toon: boolean }[] = [
  { a: 7, n: 15, toon: true },
  { a: 2, n: 15, toon: true },
  { a: 4, n: 15, toon: false },
  { a: 2, n: 21, toon: false },
];
export const RITME_KEUZES = [2, 3, 4, 5, 6];

/** Welke qubit viel om: de twee vergelijkingen (true = anders). */
export const FOUT_RONDES: [boolean, boolean][] = [[true, false], [true, true], [false, true], [false, false]];

/** Soorten qubits en beschrijvingen om te koppelen. */
export const SOORTEN: Words[] = [
  ['Supergeleidend', 'Superconducting'],
  ['Ionen in een val', 'Ions in a trap'],
  ['Atomen in licht', 'Atoms in light'],
  ['Spin in silicium', 'Spin in silicon'],
  ['Fotonen', 'Photons'],
];
export const SOORT_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een kringetje van aluminium op een chip, gekoeld tot een honderdste graad boven het absolute nulpunt', 'A little aluminium circuit on a chip, cooled to a hundredth of a degree above absolute zero'], right: 0 },
  { what: ['Een rij geladen atomen die zweven in elektrische velden, bestuurd met lasers', 'A row of charged atoms floating in electric fields, controlled with lasers'], right: 1 },
  { what: ['Duizenden atomen zonder lading, elk op een eigen plekje in laserbundels', 'Thousands of atoms without charge, each in its own spot in laser beams'], right: 2 },
  { what: ['Eén elektron opgesloten in een hokje in een chip, zoals in een processor', 'One electron locked in a little box in a chip, as in a processor'], right: 3 },
  { what: ['Lichtdeeltjes die door glasvezel van stad naar stad reizen', 'Particles of light that travel through fibre from city to city'], right: 4 },
];
