/**
 * Hoe AI werkt, Verdieping op Technisch niveau: Grote modellen trainen en bewaken (keuze Rene, 18 dec 2026).
 * Vier kijklessen over AI in de praktijk: hoeveel rekenwerk een training kost, hoe je het verdeelt over duizenden
 * kaarten, hoe je een model inzet voor veel gebruikers en hoe je het daarna bewaakt.
 * Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 * Proefjes in ai-vak.ts, rekenregels in ai-vak-core.ts.
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Rekenwerk: n = miljard gewichten, d = miljard woordstukjes, kaarten = aantal videokaarten. */
export type SchaalRonde = { soort: 'tokens'; n: number } | { soort: 'uren'; n: number; d: number } | { soort: 'kaarten'; n: number; d: number; kaarten: number };
export const SCHAAL_RONDES: SchaalRonde[] = [
  { soort: 'tokens', n: 1 },
  { soort: 'uren', n: 1, d: 20 },
  { soort: 'uren', n: 5, d: 100 },
  { soort: 'kaarten', n: 5, d: 100, kaarten: 100 },
];
export const SCHAAL_KEUZES = [20, 30, 120, 300, 3000, 6000];

/** Geheugen bij het trainen: 16 bytes per gewicht, kaarten van 80 GB. n = miljard gewichten. */
export const BYTES_PER_GEWICHT = 16;
export const KAART_GB = 80;
export const GEHEUGEN_RONDES: { n: number; vraag: 'gb' | 'kaarten' }[] = [
  { n: 1, vraag: 'gb' },
  { n: 7, vraag: 'gb' },
  { n: 7, vraag: 'kaarten' },
  { n: 70, vraag: 'kaarten' },
];
export const GEHEUGEN_KEUZES = [1, 2, 14, 16, 112, 1120];

/** Inzetten: seconden voor een antwoord, woordstukjes per seconde samen, euro per miljoen, en gigabyte gespreksgeheugen. */
export type InzetRonde = { soort: 'sec'; tokens: number; perSec: number } | { soort: 'samen'; gebruikers: number; perSec: number } | { soort: 'euro'; uur: number; perSec: number } | { soort: 'kv'; tokens: number; mbPerToken: number };
export const INZET_RONDES: InzetRonde[] = [
  { soort: 'sec', tokens: 500, perSec: 50 },
  { soort: 'samen', gebruikers: 32, perSec: 40 },
  { soort: 'euro', uur: 3.6, perSec: 1000 },
  { soort: 'kv', tokens: 4000, mbPerToken: 0.5 },
];
export const INZET_KEUZES = [1, 2, 10, 32, 40, 1280];

/** Een nieuw model uitrollen, in de goede volgorde. Het proefje begint door elkaar. */
export const UITROL_STAPPEN: Words[] = [
  ['Meet het nieuwe model op een vaste toetsset', 'Measure the new model on a fixed test set'],
  ['Laat 1 procent van de gebruikers het nieuwe model gebruiken', 'Let 1 percent of the users use the new model'],
  ['Vergelijk fouten, klachten en snelheid met het oude model', 'Compare errors, complaints and speed with the old model'],
  ['Zet het voor iedereen aan als het beter is', 'Switch it on for everyone if it is better'],
  ['Blijf meten, en zet het oude terug als het misgaat', 'Keep measuring, and put the old one back if it goes wrong'],
];
export const UITROL_START = [2, 0, 4, 1, 3];

