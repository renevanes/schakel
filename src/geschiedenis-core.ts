/**
 * Hoe de computer ontstond: de rekenregels van de proefjes, zonder scherm. De teksten staan in content/geschiedenis-lessen.ts.
 */

/** Draai wiel i (0 = links, het hoogste) één tand verder, zoals in de machine van Pascal: van 9 naar 0 duwt het wiel links ervan mee. */
export function turnWheel(digits: number[], i: number): { digits: number[]; carries: number } {
  const out = [...digits];
  let at = i, carries = 0;
  while (at >= 0) {
    out[at] = (out[at] + 1) % 10;
    if (out[at] !== 0) break;
    carries++;
    at--;
  }
  return { digits: out, carries: at < 0 ? carries - 1 : carries };
}
/** Plus 1: het wiel van de enen (rechts) een tand verder. */
export const plusOne = (digits: number[]): { digits: number[]; carries: number } => turnWheel(digits, digits.length - 1);

/** Staat de kaart van het weefgetouw precies als het patroon? Elke rij is een string van 0 en 1. */
export const sameCard = (card: number[][], pattern: string[]): boolean => pattern.every((row, r) => [...row].every((c, k) => (card[r]?.[k] ?? 0) === +c));

/** Twee schakelaars achter elkaar (EN) of naast elkaar (OF): brandt het lampje? */
export const booleLamp = (parallel: boolean, a: boolean, b: boolean): boolean => (parallel ? a || b : a && b);

/** De Turingmachine die één bij een binair getal optelt. De kop begint rechts. */
export interface Turing { tape: number[]; head: number; stopped: boolean; carries: number; last?: { read: number; wrote: number; move: 'links' | 'stop' } }
export const turingStart = (tape: number[]): Turing => ({ tape: [...tape], head: tape.length - 1, stopped: false, carries: 0 });
export function turingStep(m: Turing): Turing {
  if (m.stopped) return m;
  /* Voorbij de linkerkant is de strook leeg: daar staat een 0, en de strook groeit een vakje. */
  if (m.head < 0) return { tape: [1, ...m.tape], head: 0, stopped: true, carries: m.carries, last: { read: 0, wrote: 1, move: 'stop' } };
  const read = m.tape[m.head], tape = [...m.tape];
  if (read === 1) { tape[m.head] = 0; return { tape, head: m.head - 1, stopped: false, carries: m.carries + 1, last: { read, wrote: 0, move: 'links' } }; }
  tape[m.head] = 1;
  return { tape, head: m.head, stopped: true, carries: m.carries, last: { read, wrote: 1, move: 'stop' } };
}
/** Het getal op de strook. */
export const tapeValue = (tape: number[]): number => tape.reduce((n, b) => n * 2 + b, 0);
