/**
 * Pad Beveiliging: het rekenwerk achter de proefjes (geen DOM, ook in de tests).
 * Kleine, echte versies van wat grote versleuteling doet: letters verschuiven met een sleutelwoord, ANDERS (XOR)
 * met een sleutel, een mini-DES met twee rondes (Feistel), een klein blokcijfer van 16 bits voor het lawine-effect,
 * het schuiven van rijen in AES en een plaatje versleuteld in blokken (ECB en CBC).
 */
export const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Schuif een letter n plekken op in het alfabet (n mag negatief zijn). Andere tekens blijven staan. */
export function schuif(c: string, n: number): string {
  const i = ABC.indexOf(c);
  return i < 0 ? c : ABC[(((i + n) % 26) + 26) % 26];
}

/** Versleutel met een sleutelwoord (Vigenère): de k-de letter schuift met sleutel[k mod lengte]. terug draait het om. */
export function vigenere(tekst: string, sleutel: number[], terug = false): string {
  let k = 0;
  return [...tekst].map((c) => (ABC.includes(c) ? schuif(c, (terug ? -1 : 1) * sleutel[k++ % sleutel.length]) : c)).join('');
}

/** Enigma: op welke plekken kan een stukje bekende tekst (crib) staan? Een letter wordt nooit zichzelf. */
export const cribPast = (geheim: string, crib: string, plek: number): boolean => [...crib].every((c, i) => geheim[plek + i] !== undefined && geheim[plek + i] !== c);
export const cribPlekken = (geheim: string, crib: string): number[] => Array.from({ length: geheim.length - crib.length + 1 }, (_, p) => p).filter((p) => cribPast(geheim, crib, p));

/** Een letter als vijf bits: A = 0 tot Z = 25. Getallen 26 tot 31 zijn geen letter. */
export const letterBits = (c: string): number => ABC.indexOf(c);
export const bitsLetter = (n: number): string => ABC[n] ?? '?';
/** Ontcijfer een rij letters met een sleutel van vijf bits per letter: geheim ANDERS (XOR) sleutel. */
export const xorTekst = (geheim: number[], sleutel: number[]): string => geheim.map((g, i) => bitsLetter(g ^ sleutel[i])).join('');
/** De sleutel die van geheim precies deze tekst maakt. Bij een kladblok bestaat die voor elke tekst. */
export const sleutelVoor = (geheim: number[], tekst: string): number[] => [...tekst].map((c, i) => geheim[i] ^ letterBits(c));

/** Een slechte toevalsmaker (lineair congruent): keer a, plus c, en de rest na delen door m. */
export const slechtToeval = (x: number, a = 5, c = 3, m = 16): number => (a * x + c) % m;
export function toevalsRij(start: number, n: number): number[] {
  const out = [start];
  while (out.length < n) out.push(slechtToeval(out[out.length - 1]));
  return out;
}

/** De vervangtabel (S-box) van vier bits: de eerste rij van de eerste tabel van DES. */
export const SBOX = [14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7];
export const SBOX_TERUG = SBOX.map((_, i) => SBOX.indexOf(i));
/** De rondefunctie van de mini-DES: ANDERS met de rondesleutel, dan door de vervangtabel. */
export const f = (r: number, k: number): number => SBOX[(r ^ k) & 15];
/** Eén Feistelronde heen: links wordt het oude rechts, rechts wordt links ANDERS f(rechts). */
export const feistelHeen = ([l, r]: [number, number], k: number): [number, number] => [r, l ^ f(r, k)];
/** Eén Feistelronde terug: met dezelfde f, alleen de helften andersom. f hoeft zelf niet terug te kunnen. */
export const feistelTerug = ([l, r]: [number, number], k: number): [number, number] => [r ^ f(l, k), l];
export const feistel = (blok: [number, number], sleutels: number[]): [number, number] => sleutels.reduce((s, k) => feistelHeen(s, k), blok);
export const nibble = (n: number): string => n.toString(2).padStart(4, '0');

/** Een klein blokcijfer van 16 bits (vervangen, verplaatsen, sleutel erbij), om het lawine-effect te zien. */
export const RONDESLEUTELS = [0x3a94, 0xd16c, 0x5be2, 0x8f07, 0x2c5d];
/** Verplaatsen: bit j van groepje i gaat naar bit i van groepje j (een kwartslag van het raster van 4 × 4). */
export function verplaats(x: number): number {
  let y = 0;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (x & (1 << (i * 4 + j))) y |= 1 << (j * 4 + i);
  return y;
}
const vervang = (x: number): number => [0, 1, 2, 3].reduce((y, i) => y | (SBOX[(x >> (i * 4)) & 15] << (i * 4)), 0);
export function klein(x: number, rondes: number): number {
  for (let r = 0; r < rondes; r++) {
    x = vervang(x ^ RONDESLEUTELS[r]);
    if (r < rondes - 1) x = verplaats(x);
  }
  return (x ^ RONDESLEUTELS[rondes]) & 0xffff;
}
export const bitsVerschil = (a: number, b: number): number => { let x = (a ^ b) & 0xffff, n = 0; while (x) { n += x & 1; x >>= 1; } return n; };

/** AES schuift rij r van het raster r plekken naar links. */
export const schuifRij = <T,>(rij: T[], n: number): T[] => rij.map((_, i) => rij[(i + n) % rij.length]);
export const rijGoed = <T,>(rij: T[], begin: T[], r: number): boolean => rij.every((x, i) => x === schuifRij(begin, r)[i]);

/** Een plaatje van 8 × 8 puntjes als 16 blokken van 4 bits (2 per rij). Versleuteld met ECB of CBC. */
export const HART = ['01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000', '00000000'];
export const blokken = (beeld: string[]): number[] => beeld.flatMap((r) => [parseInt(r.slice(0, 4), 2), parseInt(r.slice(4), 2)]);
const E = (b: number): number => SBOX[(b ^ 9) & 15];
export const ecb = (bs: number[]): number[] => bs.map(E);
export function cbc(bs: number[], iv = 5): number[] {
  let vorige = iv;
  return bs.map((b) => (vorige = E(b ^ vorige)));
}

/* ---------- Vingerafdrukken en sleutelparen ---------- */
/** De kans dat in een groep van k mensen twee op dezelfde dag jarig zijn (365 dagen). */
export function verjaardagKans(k: number, dagen = 365): number {
  let anders = 1;
  for (let i = 0; i < k; i++) anders *= (dagen - i) / dagen;
  return 1 - anders;
}
/** Machtsverheffen met resten, met kwadrateren en vermenigvuldigen. */
export function machtMod(grondtal: number, macht: number, n: number): number {
  let uit = 1n, g = BigInt(grondtal) % BigInt(n), m = BigInt(macht);
  const N = BigInt(n);
  while (m > 0n) { if (m & 1n) uit = (uit * g) % N; g = (g * g) % N; m >>= 1n; }
  return Number(uit);
}
/** Het omgekeerde van e modulo phi: het getal d met e × d = 1 modulo phi. */
export function omgekeerde(e: number, phi: number): number {
  for (let d = 1; d < phi; d++) if ((e * d) % phi === 1) return d;
  return -1;
}
/** Een klein stempel met een sleutel, gemaakt zoals HMAC: twee lagen vingerafdruk met de sleutel erin. */
function fnv(tekst: string): number {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(tekst)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h;
}
export const stempel = (sleutel: string, bericht: string): string => fnv(sleutel + 'buiten' + fnv(sleutel + 'binnen' + bericht).toString(16)).toString(16).toUpperCase().padStart(8, '0');

/** Codes die steeds veranderen (speelgoedversie van TOTP): de tijdstap en de mini-code. Een echte app gebruikt HMAC. */
export const tijdstap = (seconden: number): number => Math.floor(seconden / 30);
export const miniCode = (geheim: number, seconden: number): number => (geheim * tijdstap(seconden) + 3) % 9;

/** Base64url van een tekst (alleen ASCII), zoals in een webtoken (JWT). */
export const base64url = (tekst: string): string => btoa(tekst).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const vanBase64url = (stuk: string): string => atob(stuk.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((stuk.length + 3) % 4));
