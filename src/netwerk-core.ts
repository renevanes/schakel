/**
 * De rekenregels achter de proefjes van Netwerk en veiligheid. Geen DOM; draait ook in de tests.
 */
/** De bits van een getal, de hoogste eerst, zoals ze over de draad gaan. */
export const bitsOf = (n: number): number[] => Array.from({ length: 8 }, (_, i) => (n >> (7 - i)) & 1);
export const numberOf = (bits: number[]): number => bits.reduce((s, b) => s * 2 + b, 0);
/** Het bericht dat over de draad gaat. */
export const WIRE_WORD = 'HOI';

/** Hoeveel verschillende tekens een wachtwoord kan gebruiken, aan de hand van wat erin staat. */
export function charset(pw: string): number {
  let n = 0;
  if (/[a-z]/.test(pw)) n += 26;
  if (/[A-Z]/.test(pw)) n += 26;
  if (/[0-9]/.test(pw)) n += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) n += 33;
  return n;
}
/** Tien miljard pogingen per seconde. */
export const GUESSES_PER_SECOND = 1e10;
/** Gemiddeld aantal seconden om te raden: de helft van alle mogelijkheden. Te groot wordt Infinity. */
export const guessSeconds = (pw: string): number => (pw ? Math.pow(charset(pw), pw.length) / 2 / GUESSES_PER_SECOND : 0);
export const YEAR = 365.25 * 24 * 3600;

/** Letters verschuiven: Caesar. Een negatieve sleutel schuift terug. */
export const shift = (text: string, key: number): string => text.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + key) % 26 + 26) % 26 + 65));
