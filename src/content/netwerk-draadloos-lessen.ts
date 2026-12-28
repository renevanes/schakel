/**
 * Vakroute: draadloos. Het negende deel van Netwerk en veiligheid, op Technisch niveau (keuze Rene, 18 dec 2026).
 * Vier kijklessen die verder gaan dan Wifi, bluetooth en 5G zijn ook radio (pad Hoe apparaten werken): hoe wifi-kanalen
 * elkaar storen, hoe apparaten om de beurt zenden, hoe sterk een signaal verderop nog is (dBm) en hoe de verbinding
 * daaruit haar snelheid kiest. Elke kaart heeft een tekst voor Met vakwoorden (bouwer) en Technisch (maker).
 * Proefjes in netwerk.ts, rekenregels in netwerk-core.ts. Sleutel van het deel: 13-9 (nr in NET_PARTS).
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Paren wifi-kanalen op 2,4 GHz. Het proefje vraagt of ze elkaar storen; het antwoord rekent kanalenVrij() in netwerk-core uit. */
export const KANAAL_PAREN: [number, number][] = [[1, 6], [1, 3], [6, 11], [6, 8], [11, 13], [1, 11]];

/** Om de beurt zenden, in de goede volgorde. Het proefje begint door elkaar. */
export const BEURT_STAPPEN: Words[] = [
  ['Luister of iemand anders aan het zenden is', 'Listen whether anyone else is sending'],
  ['Is het stil? Wacht dan nog een vaste korte tijd', 'Is it quiet? Then wait a fixed short time more'],
  ['Tel een willekeurig aantal piepkleine tijdvakjes af', 'Count down a random number of tiny time slots'],
  ['Zend het pakketje', 'Send the packet'],
  ['De ontvanger wacht heel even en stuurt een bevestiging', 'The receiver waits a moment and sends a confirmation'],
];
export const BEURT_START = [3, 0, 4, 2, 1];

/** Signaal over afstand: op 1 meter meet je −20 dBm. Per ronde de afstand in meters en het verlies door muren in dB. */
export const DBM_OP_1M = -20;
export const DBM_RONDES: { m: number; muur: number }[] = [
  { m: 2, muur: 0 },
  { m: 4, muur: 0 },
  { m: 8, muur: 0 },
  { m: 8, muur: 10 },
];
export const DBM_KEUZES = [-20, -23, -26, -29, -32, -38, -40, -48];

/** Hoeveel bits per punt het rooster aankan bij een signaal-ruisverhouding (in dB) van minstens zoveel. Vuistregel, van fijn naar grof. */
export const QAM_TABEL: [snr: number, bits: number][] = [[35, 10], [29, 8], [22, 6], [16, 4], [10, 2], [5, 1]];
/** Het proefje: signaal en ruis in dBm. */
export const SNELHEID_RONDES: { signaal: number; ruis: number }[] = [
  { signaal: -60, ruis: -90 },
  { signaal: -75, ruis: -90 },
  { signaal: -55, ruis: -92 },
  { signaal: -70, ruis: -88 },
];
export const SNELHEID_KEUZES = [1, 2, 4, 6, 8, 10];

