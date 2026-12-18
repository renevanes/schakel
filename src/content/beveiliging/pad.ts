/**
 * Pad Beveiliging (keuze Rene, 18 dec 2026): versleuteling in alle details, certificaten en het slotje, en inloggen
 * en toegang (SSO, SAML, OAuth). Eén hoofdstuk met delen (BEV_PARTS), net als Hoe apparaten werken; elk deel eindigt
 * met een mijlpaal. Elke les heeft uitleg op drie niveaus (levels: bouwer = Met vakwoorden, maker = Technisch), een
 * tekening per kaart (lesson-art-beveiliging.ts), een eigen proefje (beveiliging.ts, rekenwerk in beveiliging-core.ts)
 * en vragen. De lessen staan per deel in deze map. Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, Words } from '../pc-lessen';
import { GEHEIMSCHRIFT_LESSEN } from './geheimschrift';

export const BEV_CHAPTER_ID = 35;
export const BEV_CHAPTER = {
  key: String(BEV_CHAPTER_ID),
  title: ['Beveiliging', 'Security'] as Words,
  sub: ['Geheimschrift, sleutels, certificaten en inloggen', 'Secret writing, keys, certificates and logging in'] as Words,
  icon: 'shield',
};

/** De delen van het hoofdstuk, elk met een eigen mijlpaal op de padpagina (sleutel '35-1', '35-2' ...). */
export const BEV_PARTS: { title: Words; sub: Words; first: string }[] = [
  { title: ['Geheimschrift', 'Secret writing'], sub: ['Van letters verschuiven en de Enigma tot het kladblok, toeval, DES, AES en blokken aan elkaar', 'From shifting letters and the Enigma to the notepad, chance, DES, AES and blocks in a row'], first: 'bev-geheimschrift-door-de-eeuwen' },
];

/* ---------- De gegevens van de proefjes ---------- */
/** Sleutelwoord: het bericht en de sleutel (verschuiving per letter), per taal. */
export const SLEUTELWOORD: { tekst: Words; sleutel: [number[], number[]] } = {
  tekst: ['MORGEN OM ACHT UUR BIJ DE OUDE BRUG', 'MEET ME AT EIGHT BY THE OLD BRIDGE'],
  sleutel: [[10, 0, 19], [2, 0, 19]],
};
/** Enigma: de geheimtekst en het bekende woord (crib). Alleen plek 4 past. */
export const CRIB = { geheim: 'WQEKTXMBRELR', woord: 'WETTER' };
/** Kladblok: de onderschepte geheimtekst (vijf bits per letter) en de twee woorden die hij moet zeggen, per taal. */
export const KLADBLOK = { geheim: [16, 23, 5], woorden: [['AAN', 'UIT'], ['YES', 'NAY']] as [string, string][] };
/** Raad de volgende: drie rijen uit de slechte toevalsmaker (keer 5, plus 3, rest na delen door 16). */
export const TOEVAL_RONDES = [7, 2, 12];
/** Mini-DES: het blok (links, rechts) en de twee rondesleutels, elk vier bits. */
export const FEISTEL = { blok: [0b1011, 0b0110] as [number, number], sleutels: [6, 11] };
/** Lawine: het bericht van 16 bits waarmee je begint. */
export const LAWINE_BEGIN = 0x1234;
/** Rijen schuiven: de bytes van het raster, rij voor rij. */
export const RASTER = [['d4', 'e0', 'b8', '1e'], ['27', 'bf', 'b4', '41'], ['11', '98', '5d', '52'], ['ae', 'f1', 'e5', '30']];

export const BEV_LESSONS: PcLesson[] = [...GEHEIMSCHRIFT_LESSEN];
