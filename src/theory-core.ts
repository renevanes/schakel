/**
 * De rekenkern van de theorie en de spelletjes. Geen DOM, zodat de tests alles kunnen narekenen:
 * poorten, binaire getallen, optellen met onthouden, aftrekken met omkeren, de flipflop
 * en de opgaven van de poortpuzzel en de poortdetective.
 */

export type GateName = 'NOT' | 'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';
export const GATES: Record<GateName, (a: boolean, b: boolean) => boolean> = {
  NOT: (a) => !a,
  AND: (a, b) => a && b,
  OR: (a, b) => a || b,
  NAND: (a, b) => !(a && b),
  NOR: (a, b) => !(a || b),
  XOR: (a, b) => a !== b,
  XNOR: (a, b) => a === b,
};
export const gate = (g: GateName, a: boolean, b = false): boolean => GATES[g](a, b);
export const inputsOf = (g: GateName): 1 | 2 => (g === 'NOT' ? 1 : 2);

/** De waarheidstabel: elke stand van de ingangen met het antwoord van de poort. */
export function truthTable(g: GateName): { a: boolean; b: boolean; out: boolean }[] {
  const rows = inputsOf(g) === 1 ? [[false, false], [true, false]] : [[false, false], [false, true], [true, false], [true, true]];
  return rows.map(([a, b]) => ({ a, b, out: gate(g, a, b) }));
}

/* ---------- Binair ---------- */
/** Een getal als bits, de hoogste waarde eerst: 5 met 4 bits is [1,0,1] voorafgegaan door 0. */
export const toBits = (n: number, width: number): boolean[] => Array.from({ length: width }, (_, i) => !!((n >> (width - 1 - i)) & 1));
export const fromBits = (bits: boolean[]): number => bits.reduce((s, b) => s * 2 + (b ? 1 : 0), 0);
/** De waarde van elke plaats, de hoogste eerst: 8, 4, 2, 1. */
export const weights = (width: number): number[] => Array.from({ length: width }, (_, i) => 2 ** (width - 1 - i));

/** Optellen onder elkaar, zoals op papier: per kolom de som en wat je onthoudt naar de volgende kolom. */
export function addColumns(a: number, b: number, width: number): { sum: boolean[]; carries: boolean[]; overflow: boolean } {
  const A = toBits(a, width), B = toBits(b, width), sum: boolean[] = Array(width).fill(false), carries: boolean[] = Array(width).fill(false);
  let c = false;
  for (let i = width - 1; i >= 0; i--) {
    carries[i] = c;
    sum[i] = (A[i] !== B[i]) !== c;
    c = (A[i] && B[i]) || (c && (A[i] !== B[i]));
  }
  return { sum, carries, overflow: c };
}

/** Eén kolom van de opteller (de volledige opteller): twee bits en wat er binnenkomt. */
export function fullAdder(a: boolean, b: boolean, cin: boolean): { s: boolean; cout: boolean } {
  const half = a !== b;
  return { s: half !== cin, cout: (a && b) || (half && cin) };
}

/** Aftrekken zoals het rekenblok het doet: B omkeren, 1 erbij en optellen. Het antwoord past in width bits. */
export function subtract(a: number, b: number, width: number): { result: number; flipped: number; borrow: boolean } {
  const mask = 2 ** width - 1, flipped = ~b & mask;
  const total = a + flipped + 1;
  return { result: total & mask, flipped, borrow: total <= mask };
}

/** Het rekenblok (ALU): één schakeling, een keuzedraadje bepaalt de som. */
export type AluOp = 'add' | 'sub' | 'and' | 'or' | 'xor';
export function alu(op: AluOp, a: number, b: number, width = 4): number {
  const mask = 2 ** width - 1;
  switch (op) {
    case 'add': return (a + b) & mask;
    case 'sub': return subtract(a, b, width).result;
    case 'and': return a & b;
    case 'or': return a | b;
    case 'xor': return a ^ b;
  }
}

/** De flipflop van twee NOF-poorten: S zet hem aan, R zet hem uit, beide los houdt vast wat er was. */
export function latch(q: boolean, s: boolean, r: boolean): boolean {
  if (s && r) return false;            // verboden stand: hier kiezen we uit, zoals de meeste schema's laten zien
  if (s) return true;
  if (r) return false;
  return q;
}

/** De D-flipflop: kijkt alleen naar D op het moment dat de klok van 0 naar 1 gaat. */
export function dFlipFlop(q: boolean, d: boolean, clockWas: boolean, clockNow: boolean): boolean {
  return !clockWas && clockNow ? d : q;
}

/* ---------- Toeval met een zaadje, zodat een opgave na herladen dezelfde blijft en de tests vast zijn ---------- */
export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = <T>(r: () => number, list: readonly T[]): T => list[Math.floor(r() * list.length)];

/* ---------- Poortpuzzel ---------- */
/** Een schakeling als boom: een poort met ingangen die zelf een poort zijn, of een schakelaar (nummer). */
export type Node = number | { g: GateName; in: Node[] };
export interface Puzzle { level: number; inputs: number; root: Node; target: boolean }

export function evaluate(n: Node, sw: boolean[]): boolean {
  if (typeof n === 'number') return sw[n];
  return gate(n.g, evaluate(n.in[0], sw), n.in[1] === undefined ? false : evaluate(n.in[1], sw));
}
export const solutions = (p: Puzzle): boolean[][] =>
  Array.from({ length: 2 ** p.inputs }, (_, m) => toBits(m, p.inputs)).filter((sw) => evaluate(p.root, sw) === p.target);

const TWO: GateName[] = ['AND', 'OR', 'XOR', 'NAND', 'NOR'];
/** Niveau 1: één poort. Niveau 2: twee poorten achter elkaar. Niveau 3 en hoger: drie poorten, soms met een omkeerder. */
export function makePuzzle(level: number, seed: number): Puzzle {
  const r = rng(seed * 7919 + level);
  for (let tries = 0; tries < 50; tries++) {
    let root: Node, inputs: number;
    const maybeNot = (n: Node): Node => (level >= 4 && r() < 0.35 ? { g: 'NOT', in: [n] } : n);
    if (level <= 1) { root = { g: pick(r, TWO), in: [0, 1] }; inputs = 2; }
    else if (level === 2) { root = { g: pick(r, TWO), in: [{ g: pick(r, TWO), in: [0, 1] }, 2] }; inputs = 3; }
    else { root = { g: pick(r, TWO), in: [maybeNot({ g: pick(r, TWO), in: [0, 1] }), maybeNot({ g: pick(r, TWO), in: [2, 3] })] }; inputs = 4; }
    const start = evaluate(root, Array(inputs).fill(false));
    const p: Puzzle = { level, inputs, root, target: !start };
    const n = solutions(p).length;
    /* Er moet een oplossing zijn, maar niet zo veel dat je hem per ongeluk vindt. */
    if (n > 0 && n <= Math.max(1, 2 ** inputs / 2)) return p;
  }
  return { level, inputs: 2, root: { g: 'AND', in: [0, 1] }, target: true };
}

/* ---------- Poortdetective ---------- */
export const DETECTIVE_SETS: GateName[][] = [['AND', 'OR', 'NOT'], ['AND', 'OR', 'XOR', 'NAND', 'NOR'], ['AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR']];
export function makeMystery(level: number, seed: number): GateName {
  const set = DETECTIVE_SETS[Math.min(level, DETECTIVE_SETS.length) - 1];
  return pick(rng(seed * 104729 + level), set);
}
/** Welke poorten passen nog bij wat je hebt uitgeprobeerd? Zo zie je wanneer je genoeg weet. */
export function stillPossible(level: number, probes: { a: boolean; b: boolean; out: boolean }[]): GateName[] {
  const set = DETECTIVE_SETS[Math.min(level, DETECTIVE_SETS.length) - 1];
  return set.filter((g) => probes.every((p) => gate(g, p.a, inputsOf(g) === 1 ? false : p.b) === p.out));
}

/* ---------- Bits op tijd en Optelrace ---------- */
export function bitsTarget(level: number, seed: number): { width: number; n: number } {
  const width = level <= 1 ? 4 : level === 2 ? 6 : 8;
  return { width, n: 1 + Math.floor(rng(seed * 31 + level)() * (2 ** width - 1)) };
}
export function sumTask(level: number, seed: number): { width: number; a: number; b: number } {
  const r = rng(seed * 131 + level), width = level <= 1 ? 3 : 4, max = 2 ** width;
  return { width, a: Math.floor(r() * max), b: Math.floor(r() * max) };
}
