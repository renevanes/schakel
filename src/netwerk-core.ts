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

/**
 * De vingerafdruk (hash) van een tekst: FNV-1a met 32 bits, als 8 tekens. Een speelgoedversie: echte vingerafdrukken (SHA-256)
 * zijn 256 bits lang, maar ook hier verandert één letter de hele uitkomst.
 */
export function fingerprint(text: string): string {
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(text)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).toUpperCase().padStart(8, '0');
}
/** Machtsverheffen en alleen de rest na delen houden: het rekenwerk van een sleutelpaar, met kleine getallen. */
export function powMod(base: number, exp: number, mod: number): number {
  let r = 1;
  for (let i = 0; i < exp; i++) r = (r * base) % mod;
  return r;
}

/* Het internet van binnen */
/** Seconden om een aantal megabit binnen te halen over een verbinding van zoveel megabit per seconde. */
export const downloadSec = (megabit: number, mbitPerSec: number): number => megabit / mbitPerSec;
/** Milliseconden die licht in glas over een kabel doet (200 kilometer per milliseconde). */
export const glasMs = (km: number): number => km / 200;
/** Heen en terug via een satelliet: vier keer de hoogte, radio 300 kilometer per milliseconde, afgerond. */
export const satMs = (km: number): number => Math.round((4 * km) / 300);

/* Altijd aan */
/** De controleschijf: op elke plek een 1 als het aantal enen oneven is (ANDERS van de bits). */
export const pariteit = (a: string, b: string): string => [...a].map((x, i) => (x === b[i] ? '0' : '1')).join('');
/** Uren dat iets uit is, van zoveel uren, bij zoveel procent aan. Twee die elkaar overnemen: allebei tegelijk uit. */
export const uitUren = (uren: number, pct: number, twee = false): number => Math.round(uren * ((100 - pct) / 100) ** (twee ? 2 : 1) * 1000) / 1000;
/** Hoeveel servers je nodig hebt voor zoveel vragen per seconde, plus reserve. */
export const serversNodig = (vragen: number, perServer: number, reserve = 0): number => Math.ceil(vragen / perServer) + reserve;

/* Onder de motorkap */
/** Hoe lang het slot over nee doet, in microseconden: 20 plus 8 per goed cijfer vooraan. Veilig vergelijken kijkt altijd alle cijfers na. */
export const slotTijd = (code: string, gok: string, veilig = false): number => {
  let n = 0;
  if (veilig) n = code.length; else while (n < code.length && gok[n] === code[n]) n++;
  return 20 + 8 * n;
};

/** Hoeveel adressen er in een blok /prefix passen; bruikbaar = zonder het eerste en het laatste adres. */
export const adressenIn = (prefix: number, bruikbaar = false): number => 2 ** (32 - prefix) - (bruikbaar ? 2 : 0);

/** Vakroute draadloos. Twee wifi-kanalen op 2,4 GHz storen elkaar niet als ze minstens 5 nummers uit elkaar liggen (25 MHz, meer dan een signaal breed is). */
export const kanalenVrij = (a: number, b: number): boolean => Math.abs(a - b) >= 5;
/** Het midden van een wifi-kanaal op 2,4 GHz, in megahertz. */
export const kanaalMHz = (k: number): number => 2407 + 5 * k;
/** Signaal in dBm op een afstand in meters, als je op 1 meter op1m meet: elke verdubbeling kost 6 dB (20 log₁₀), plus het verlies door muren. Afgerond op hele dB. */
export const dbmOpAfstand = (op1m: number, meter: number, muur = 0): number => Math.round(op1m - 20 * Math.log10(meter) - muur);
/** Hoeveel bits per punt het rooster aankan bij deze signaal-ruisverhouding (dB), volgens een tabel [drempel, bits] van fijn naar grof. */
export const bitsBijSnr = (snr: number, tabel: [number, number][]): number => tabel.find(([d]) => snr >= d)?.[1] ?? 0;

/** De kortste weg (Dijkstra) van één router naar alle andere, over verbindingen die twee kanten op werken. */
export function kortsteWeg(verbindingen: [string, string, number][], van: string): Record<string, number> {
  const afstand: Record<string, number> = { [van]: 0 };
  const klaar = new Set<string>();
  for (;;) {
    const open = Object.keys(afstand).filter((r) => !klaar.has(r));
    if (!open.length) return afstand;
    const r = open.reduce((a, b) => (afstand[b] < afstand[a] ? b : a));
    klaar.add(r);
    for (const [a, b, k] of verbindingen) {
      const buur = a === r ? b : b === r ? a : '';
      if (buur && !klaar.has(buur) && (afstand[buur] === undefined || afstand[r] + k < afstand[buur])) afstand[buur] = afstand[r] + k;
    }
  }
}
