/**
 * Rekenregels voor de proefjes van Computer bouwen, deel Quantumcomputers van binnen (18-6). Geen DOM.
 * Een toestand is een rij hoeveelheden (amplitudes), één per stand: bij één qubit [0, 1], bij twee [00, 01, 10, 11].
 * Alle poorten in de proefjes houden de hoeveelheden reëel, dus gewone getallen zijn genoeg.
 */
const R2 = Math.SQRT1_2;
const schoon = (x: number): number => (Math.abs(x) < 1e-9 ? 0 : Math.abs(Math.abs(x) - 1) < 1e-9 ? Math.sign(x) : x);
export type Toestand = number[];

/** De kans op elke stand: de hoeveelheid in het kwadraat. */
export const kansen = (s: Toestand): number[] => s.map((a) => a * a);
export const gelijk = (a: Toestand, b: Toestand): boolean => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-9);

/* ---------- Eén qubit ---------- */
export const X = ([a, b]: Toestand): Toestand => [b, a];
export const Z = ([a, b]: Toestand): Toestand => [a, schoon(-b)];
export const H = ([a, b]: Toestand): Toestand => [schoon((a + b) * R2), schoon((a - b) * R2)];
export const POORT: Record<string, (s: Toestand) => Toestand> = { X, Z, H };
/** Doelen voor de poortpuzzel, met de kortste rij poorten die er komt vanaf zeker 0. */
export const DOELEN: { s: Toestand; kort: string }[] = [
  { s: [0, 1], kort: 'X' },
  { s: [R2, -R2], kort: 'HZ' },
  { s: [-R2, R2], kort: 'HZX' },
];
export const poorten = (rij: string, s: Toestand = [1, 0]): Toestand => [...rij].reduce((q, p) => POORT[p](q), s);

/* ---------- Twee qubits: standen 00, 01, 10, 11; de eerste is qubit A ---------- */
export const HA = ([a, b, c, d]: Toestand): Toestand => [schoon((a + c) * R2), schoon((b + d) * R2), schoon((a - c) * R2), schoon((b - d) * R2)];
export const XA = ([a, b, c, d]: Toestand): Toestand => [c, d, a, b];
/** A stuurt B (CNOT): is A 1, dan draait B om. */
export const CNOT = ([a, b, c, d]: Toestand): Toestand => [a, b, d, c];
/** Verstrengeld: de uitkomst van A zegt zeker wat B wordt, terwijl elk apart een mengsel is. */
export function verstrengeld(s: Toestand): boolean {
  const k = kansen(s);
  const zelfde = k[1] < 1e-9 && k[2] < 1e-9 && k[0] > 1e-9 && k[3] > 1e-9;
  const anders = k[0] < 1e-9 && k[3] < 1e-9 && k[1] > 1e-9 && k[2] > 1e-9;
  return zelfde || anders;
}
/** Meten: met toeval r (0 tot 1) kies je een stand; daarna is de toestand zeker die stand. */
export function meet(s: Toestand, r: number): { stand: number; s: Toestand } {
  const k = kansen(s);
  let som = 0, stand = k.length - 1;
  for (let i = 0; i < k.length; i++) { som += k[i]; if (r < som) { stand = i; break; } }
  return { stand, s: s.map((_, i) => (i === stand ? 1 : 0)) };
}

/* ---------- Grover: zoeken in N vakjes ---------- */
export const begin = (n: number): Toestand => Array.from({ length: n }, () => 1 / Math.sqrt(n));
/** Markeren: het gezochte vakje krijgt een min. */
export const markeer = (s: Toestand, doel: number): Toestand => s.map((a, i) => (i === doel ? -a : a));
/** Spiegelen om het gemiddelde: wat onder het gemiddelde zit, komt er evenver boven. */
export const spiegel = (s: Toestand): Toestand => { const m = s.reduce((x, y) => x + y, 0) / s.length; return s.map((a) => 2 * m - a); };
/** Hoeveel keer markeren en spiegelen het best is: ongeveer π/4 × √N. */
export const groverRondes = (n: number): number => Math.floor((Math.PI / 4) * Math.sqrt(n));

/* ---------- Shor: het ritme van a mod N ---------- */
export const machten = (a: number, n: number, lengte: number): number[] => { const out: number[] = []; let x = 1; for (let i = 0; i < lengte; i++) { x = (x * a) % n; out.push(x); } return out; };
/** De periode: na hoeveel keer vermenigvuldigen je weer op 1 uitkomt. */
export const periode = (a: number, n: number): number => { let x = a % n, r = 1; while (x !== 1) { x = (x * a) % n; r++; } return r; };
export const ggd = (a: number, b: number): number => (b === 0 ? a : ggd(b, a % b));
/** Met een even periode r vind je twee delers: ggd(a^(r/2) − 1, N) en ggd(a^(r/2) + 1, N). */
export function delers(a: number, n: number): [number, number] | null {
  const r = periode(a, n);
  if (r % 2) return null;
  const h = machten(a, n, r / 2)[r / 2 - 1];
  const p = ggd(h - 1 + n, n), q = ggd(h + 1, n);
  return p > 1 && p < n && q > 1 && q < n ? [p, q] : null;
}

/* ---------- Fouten verbeteren met drie qubits ---------- */
/** Twee controles: is qubit 1 gelijk aan 2, en 2 gelijk aan 3? Uit de uitkomsten volgt welke omviel (0 = geen). */
export const controles = (bits: number[]): [boolean, boolean] => [bits[0] !== bits[1], bits[1] !== bits[2]];
export const welkeOm = ([c1, c2]: [boolean, boolean]): number => (c1 && c2 ? 2 : c1 ? 1 : c2 ? 3 : 0);
/** De kans dat drie qubits samen fout gaan als elk met kans p omvalt: twee of drie tegelijk. */
export const kansFoutDrie = (p: number): number => 3 * p * p * (1 - p) + p * p * p;
