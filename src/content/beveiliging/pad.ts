/**
 * Pad Beveiliging (keuze Rene, 18 dec 2026): versleuteling in alle details, certificaten en het slotje, en inloggen
 * en toegang (SSO, SAML, OAuth). Eén hoofdstuk met delen (BEV_PARTS), net als Hoe apparaten werken; elk deel eindigt
 * met een mijlpaal. Elke les heeft uitleg op drie niveaus (levels: bouwer = Met vakwoorden, maker = Technisch), een
 * tekening per kaart (lesson-art-beveiliging.ts), een eigen proefje (beveiliging.ts, rekenwerk in beveiliging-core.ts)
 * en vragen. De lessen staan per deel in deze map. Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, Words } from '../pc-lessen';
import { GEHEIMSCHRIFT_LESSEN } from './geheimschrift';
import { SLEUTEL_LESSEN } from './sleutels';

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
  { title: ['Vingerafdrukken en sleutelparen', 'Fingerprints and key pairs'], sub: ['Hashes, wachtwoorden bewaren, stempels met een sleutel, RSA, krommen, twee soorten sleutels samen en quantumcomputers', 'Hashes, storing passwords, stamps with a key, RSA, curves, two kinds of keys together and quantum computers'], first: 'bev-een-goede-vingerafdruk' },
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

/** Wachtwoord bewaren: manieren om een wachtwoord op te slaan, en of dat veilig genoeg is als de lijst lekt. */
export const BEWAARWIJZEN: { what: Words; yes: boolean }[] = [
  { what: ['Het wachtwoord gewoon als tekst', 'The password as plain text'], yes: false },
  { what: ['De vingerafdruk met SHA-256, zonder zout', 'The fingerprint with SHA-256, without salt'], yes: false },
  { what: ['Versleuteld met een sleutel op dezelfde server', 'Encrypted with a key on the same server'], yes: false },
  { what: ['Met bcrypt, met een eigen zout per gebruiker', 'With bcrypt, with its own salt per user'], yes: true },
  { what: ['De vingerafdruk met MD5, met zout', 'The fingerprint with MD5, with salt'], yes: false },
  { what: ['Met Argon2, met zout en veel geheugen', 'With Argon2, with salt and lots of memory'], yes: true },
];
/** Stempel: het bedrag in het betaalbericht en de geheime sleutel van jou en de bank. */
export const STEMPEL = { bedrag: 100, sleutel: 'k7#Rq', aan: 'Sam' };
/** Rekenen met resten: [a, b, n, soort] voor a + b, a × b of a tot de macht b, modulo n. */
export const KLOK_SOMMEN: { a: number; b: number; n: number; soort: '+' | '×' | '^' }[] = [{ a: 9, b: 5, n: 12, soort: '+' }, { a: 3, b: 4, n: 7, soort: '^' }, { a: 2, b: 10, n: 11, soort: '^' }];
export const KLOK_KEUZES = [1, 2, 3, 4, 5, 6];
/** RSA met kleine getallen: p, q, de openbare macht e en het bericht m. */
export const RSA_KLEIN = { p: 5, q: 11, e: 3, m: 7 };
export const RSA_KEUZES = [13, 16, 27, 40, 50, 55];
/** Even sterk: per ronde [soort, veiligheid in bits] en het goede antwoord. */
export const LENGTE_RONDES: { soort: 'rsa' | 'kromme'; bits: number; goed: number }[] = [
  { soort: 'kromme', bits: 128, goed: 256 }, { soort: 'rsa', bits: 128, goed: 3072 }, { soort: 'kromme', bits: 192, goed: 384 }, { soort: 'rsa', bits: 192, goed: 7680 },
];
export const LENGTE_KEUZES = [256, 384, 512, 2048, 3072, 7680];
/** Twee soorten sleutels samen: de stappen van een versleuteld bericht, en de husselde beginvolgorde. */
export const HYBRIDE_STAPPEN: Words[] = [
  ['Je telefoon maakt een nieuwe, toevallige AES-sleutel', 'Your phone makes a new, random AES key'],
  ['Hij versleutelt het bericht snel met die AES-sleutel', 'It quickly encrypts the message with that AES key'],
  ['Hij pakt de AES-sleutel in met de openbare sleutel van de ander', 'It wraps the AES key with the other side’s public key'],
  ['Hij stuurt het versleutelde bericht en de ingepakte sleutel samen', 'It sends the encrypted message and the wrapped key together'],
  ['De ander haalt de AES-sleutel eruit met zijn geheime sleutel', 'The other side gets the AES key out with their secret key'],
  ['De ander ontsleutelt het bericht met de AES-sleutel', 'The other side decrypts the message with the AES key'],
];
export const HYBRIDE_START = [2, 4, 0, 5, 1, 3];
/** Quantumcomputer: welke versleuteling breekt er (yes = gebroken). */
export const QUANTUM_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['RSA met 3072 bits', 'RSA with 3072 bits'], yes: true },
  { what: ['AES met 256 bits', 'AES with 256 bits'], yes: false },
  { what: ['Sleutel afspreken op Curve25519', 'Agreeing a key on Curve25519'], yes: true },
  { what: ['De vingerafdruk SHA-384', 'The fingerprint SHA-384'], yes: false },
  { what: ['Sleutel afspreken met ML-KEM', 'Agreeing a key with ML-KEM'], yes: false },
  { what: ['Sleutel afspreken met Diffie-Hellman', 'Agreeing a key with Diffie-Hellman'], yes: true },
];

export const BEV_LESSONS: PcLesson[] = [...GEHEIMSCHRIFT_LESSEN, ...SLEUTEL_LESSEN];
