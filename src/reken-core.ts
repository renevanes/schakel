/**
 * Rekenen met lampjes: de rekenregels achter de proefjes en de speelplaats. Geen DOM; draait ook in de tests.
 * Een getal is een rij lampjes, links de grootste waarde: [8, 4, 2, 1] bij vier lampjes.
 */

/** Het getal n als lampjes (1 = aan), links de grootste waarde. */
export const toLamps = (n: number, width: number): number[] => Array.from({ length: width }, (_, i) => (n >> (width - 1 - i)) & 1);
/** De lampjes terug naar een getal. */
export const fromLamps = (bits: number[]): number => bits.reduce((n, b) => n * 2 + (b ? 1 : 0), 0);
/** De waarde van elk lampje: [8, 4, 2, 1] bij vier. */
export const lampValues = (width: number): number[] => Array.from({ length: width }, (_, i) => 2 ** (width - 1 - i));

/** Optellen kolom voor kolom, van rechts naar links, zoals op papier. carry[k] is de 1 die kolom k (in de rij van width + 1) van zijn rechterbuur krijgt. */
export function addColumns(a: number, b: number, width = 4): { sum: number[]; carry: number[]; total: number } {
  const A = toLamps(a, width), B = toLamps(b, width), sum = Array(width + 1).fill(0) as number[], carry = Array(width + 1).fill(0) as number[];
  let c = 0;
  for (let i = width - 1; i >= 0; i--) {
    carry[i + 1] = c;
    const s = A[i] + B[i] + c;
    sum[i + 1] = s & 1;
    c = s >> 1;
  }
  sum[0] = c; carry[0] = c;
  return { sum, carry, total: a + b };
}

/** Aftrekken kolom voor kolom met lenen. borrow[i] is 1 als kolom i (van links, zelfde breedte) moest lenen. Kan niet onder 0. */
export function subColumns(a: number, b: number, width = 4): { diff: number[]; borrow: number[]; total: number; ok: boolean } {
  const A = toLamps(a, width), B = toLamps(b, width), diff = Array(width).fill(0) as number[], borrow = Array(width).fill(0) as number[];
  let lend = 0;
  for (let i = width - 1; i >= 0; i--) {
    let d = A[i] - B[i] - lend;
    lend = 0;
    if (d < 0) { d += 2; lend = 1; borrow[i] = 1; }
    diff[i] = d;
  }
  return { diff, borrow, total: a - b, ok: a >= b };
}

/** Keer als vaak optellen: begin bij 0 en tel a er b keer bij. Elke stap: wat er nu staat. */
export const timesSteps = (a: number, b: number): number[] => Array.from({ length: b + 1 }, (_, k) => a * k);

/** Delen als vaak aftrekken: haal b eraf zolang het past. Elke stap: wat er nog over is. De laatste is de rest. */
export function divideSteps(a: number, b: number): { left: number[]; times: number; rest: number } {
  if (b <= 0) return { left: [a], times: 0, rest: a };
  const left = [a];
  while (left[left.length - 1] >= b) left.push(left[left.length - 1] - b);
  return { left, times: left.length - 1, rest: left[left.length - 1] };
}

/** Keer 2: alle lampjes één plek naar links, rechts komt een 0 bij. */
export const shiftLeft = (bits: number[]): number[] => [...bits.slice(1), 0];
/** Delen door 2: alle lampjes één plek naar rechts. Het lampje dat er rechts af valt, is de rest. */
export const shiftRight = (bits: number[]): { bits: number[]; rest: number } => ({ bits: [0, ...bits.slice(0, -1)], rest: bits[bits.length - 1] });

/** Twee schakelaars en een lampje: na elkaar (allebei dicht) of naast elkaar (één is genoeg). */
export const lampOn = (parallel: boolean, a: boolean, b: boolean): boolean => (parallel ? a || b : a && b);

/** De speelplaats: rekent met twee getallen van 0 tot 15. Bij min en delen kan het niet altijd. */
export type Op = 'plus' | 'min' | 'keer' | 'delen';
export function calc(op: Op, a: number, b: number): { value: number; rest?: number; ok: boolean } {
  if (op === 'plus') return { value: a + b, ok: true };
  if (op === 'min') return { value: Math.max(0, a - b), ok: a >= b };
  if (op === 'keer') return { value: a * b, ok: true };
  if (b === 0) return { value: 0, ok: false };
  return { value: Math.floor(a / b), rest: a % b, ok: true };
}
