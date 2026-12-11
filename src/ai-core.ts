/**
 * De rekenregels achter de proefjes van Van opdracht tot AI. Geen DOM; draait ook in de tests.
 * De compiler en de AI-controle maken echte programma's voor de computer van Schakel (cpu8.ts).
 */
import type { Words } from './content/pc-lessen';
import { run } from './cpu8';

/* ---------- De compiler ---------- */
export type Op = '+' | '-';
export interface Line { place: number; value: number; code: number; arg: number; data: boolean }
/** Vertaal toon a ± b ± c naar opdrachtgetallen: Laad, Plus of Min per getal, Toon, Stop, en daarachter de getallen. */
export function compile(nums: number[], ops: Op[]): Line[] {
  const start = nums.length + 2, lines: Line[] = [];
  nums.forEach((_, i) => {
    const code = i === 0 ? 1 : ops[i - 1] === '+' ? 2 : 3;
    lines.push({ place: i, value: code * 16 + start + i, code, arg: start + i, data: false });
  });
  lines.push({ place: nums.length, value: 5 * 16, code: 5, arg: 0, data: false });
  lines.push({ place: nums.length + 1, value: 0, code: 0, arg: 0, data: false });
  nums.forEach((n, i) => lines.push({ place: start + i, value: n & 255, code: 0, arg: 0, data: true }));
  return lines;
}
export const memoryOf = (lines: Line[]): number[] => { const mem = Array(16).fill(0) as number[]; for (const l of lines) mem[l.place] = l.value; return mem; };
/** Laat de computer van Schakel het programma uitvoeren; geeft wat er op de uitgang staat. */
export const runLines = (lines: Line[]): { out: number; ticks: number; halted: boolean } => { const c = run(memoryOf(lines)); return { out: c.out, ticks: c.ticks, halted: c.halted }; };

/* ---------- Het besturingssysteem ---------- */
export type Task = 'muziek' | 'browser' | 'download' | 'wissel';
export const OS_TASKS: Exclude<Task, 'wissel'>[] = ['muziek', 'browser', 'download'];
/** Langer wachten dan dit en de muziek hapert. */
export const MUSIC_WAIT = 8;
/** Om de beurt quantum tikken per programma, en na elke beurt één tik om te wisselen. */
export function schedule(quantum: number, ticks = 36): Task[] {
  const out: Task[] = [];
  for (let k = 0; out.length < ticks; k = (k + 1) % OS_TASKS.length) {
    for (let i = 0; i < quantum && out.length < ticks; i++) out.push(OS_TASKS[k]);
    if (out.length < ticks) out.push('wissel');
  }
  return out;
}
/** Hoe lang de muziek het langst moest wachten tussen twee eigen tikken, hoeveel wissels en welk deel nuttig werk. */
export function osStats(line: Task[]): { wait: number; switches: number; useful: number } {
  let wait = 0, last = -1;
  line.forEach((x, i) => { if (x === 'muziek') { if (last >= 0) wait = Math.max(wait, i - last - 1); last = i; } });
  const switches = line.filter((x) => x === 'wissel').length;
  return { wait, switches, useful: (line.length - switches) / line.length };
}
/** De grootste beurt waarbij de muziek niet hapert: dat is het doel. */
export const bestQuantum = (): number => { let q = 1; while (osStats(schedule(q + 1)).wait <= MUSIC_WAIT) q++; return q; };

/* ---------- Een neuron ---------- */
export const INPUTS3: [number, number, number][] = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [(n >> 2) & 1, (n >> 1) & 1, n & 1]);
export const neuronSum = (x: number[], w: number[]): number => x.reduce((s, v, i) => s + v * w[i], 0);
export const fires = (x: number[], w: number[], threshold: number): boolean => neuronSum(x, w) >= threshold;
/** De meerderheid: ja als minstens twee van de drie aan staan. Dit bouw je ook op het prikbord. */
export const majority = (x: number[]): boolean => x[0] + x[1] + x[2] >= 2;
export const isMajority = (w: number[], threshold: number): boolean => INPUTS3.every((x) => fires(x, w, threshold) === majority(x));

/* ---------- Leren van voorbeelden ---------- */
/** Gaan we fietsen? Ingangen zon, warm, regen. Ja als het droog is en zonnig of warm. */
export const BIKE: { x: [number, number, number]; yes: boolean }[] = [
  { x: [1, 1, 0], yes: true }, { x: [0, 0, 1], yes: false }, { x: [1, 0, 0], yes: true }, { x: [1, 1, 1], yes: false },
  { x: [0, 1, 0], yes: true }, { x: [0, 0, 0], yes: false }, { x: [1, 0, 1], yes: false },
];
export interface Learner { w: number[]; threshold: number; next: number; steps: number }
export const LEARN_START: Learner = { w: [0, 0, 0], threshold: 1, next: 0, steps: 0 };
/** Eén voorbeeld bekijken. Fout gegokt: gewichten van de ingangen die aan stonden een stapje bij, en de drempel andersom. */
export function learnStep(l: Learner): Learner {
  const ex = BIKE[l.next], guess = fires(ex.x, l.w, l.threshold);
  const d = guess === ex.yes ? 0 : ex.yes ? 1 : -1;
  return { w: l.w.map((v, i) => v + d * ex.x[i]), threshold: l.threshold - d, next: (l.next + 1) % BIKE.length, steps: l.steps + 1 };
}
export const learnedRight = (l: Learner): boolean[] => BIKE.map((ex) => fires(ex.x, l.w, l.threshold) === ex.yes);

/* ---------- Een taalmodel ---------- */
export const CORPUS: Words[] = [
  ['de computer telt met lampjes.', 'the computer counts with lights.'],
  ['de computer onthoudt een getal.', 'the computer remembers a number.'],
  ['het lampje gaat aan.', 'a light goes on.'],
  ['het lampje gaat uit.', 'a light goes off.'],
  ['de knop zet het lampje aan.', 'the button turns the light on.'],
  ['de teller telt de tikken.', 'the counter counts the ticks.'],
  ['de tikker geeft de tikken.', 'the ticker gives the ticks.'],
  ['het geheugen onthoudt het programma.', 'a memory remembers the program.'],
  ['de computer leest het programma.', 'the computer reads the program.'],
  ['het programma zegt wat de computer doet.', 'the program says what the computer does.'],
  ['de processor doet wat het programma zegt.', 'the processor does what the program says.'],
  ['het scherm laat het getal zien.', 'a screen shows the number.'],
];
export type Bigrams = Map<string, Map<string, number>>;
const tokens = (line: string): string[] => line.replace(/\./g, ' .').split(/\s+/).filter(Boolean);
/** Tel per woord welke woorden erna komen. */
export function bigrams(lines: string[]): Bigrams {
  const m: Bigrams = new Map();
  for (const line of lines) {
    const ws = tokens(line);
    ws.slice(0, -1).forEach((a, i) => { const f = m.get(a) ?? new Map<string, number>(); f.set(ws[i + 1], (f.get(ws[i + 1]) ?? 0) + 1); m.set(a, f); });
  }
  return m;
}
/** De woorden die na word kunnen komen, de vaakste eerst. */
export const followers = (m: Bigrams, word: string): [string, number][] => [...(m.get(word) ?? new Map<string, number>()).entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
export const firstWords = (lines: string[]): string[] => [...new Set(lines.map((l) => tokens(l)[0]))];

/* ---------- AI laten programmeren ---------- */
/** Wat de AI schreef voor tel 30 en 12 op en laat het zien: Min had Plus moeten zijn. */
export const AI_PROGRAM: number[] = [1 * 16 + 4, 3 * 16 + 5, 5 * 16, 0, 30, 12];
/** De opdrachten die je op een regel kunt kiezen: Laad, Plus, Min, Toon, Stop. */
export const SWAP_CODES = [1, 2, 3, 5, 0];
/** Zet op regel i een andere opdracht; de plek blijft wat de AI schreef. */
export function setCode(prog: number[], i: number, code: number): number[] {
  const out = [...prog];
  out[i] = code * 16 + (code === 5 || code === 0 ? 0 : AI_PROGRAM[i] & 15);
  return out;
}
export const runProgram = (prog: number[]): { out: number; halted: boolean } => { const mem = Array(16).fill(0) as number[]; prog.forEach((v, i) => { mem[i] = v; }); const c = run(mem, 200); return { out: c.out, halted: c.halted }; };

/* ---------- Slim en veilig ---------- */
export type Bin = 'ai' | 'check' | 'niet';
export const SORT_TASKS: { what: Words; bin: Bin }[] = [
  { what: ['Ideeën bedenken voor de naam van je robot', 'Coming up with ideas for your robot’s name'], bin: 'ai' },
  { what: ['Een lange tekst kort samenvatten', 'Summarising a long text'], bin: 'ai' },
  { what: ['Een jaartal voor je werkstuk', 'A year for your school report'], bin: 'check' },
  { what: ['Code voor je bordje laten schrijven', 'Having code written for your board'], bin: 'check' },
  { what: ['Je wachtwoord om in te loggen', 'Your password to log in'], bin: 'niet' },
  { what: ['Het adres en telefoonnummer van een vriend', 'A friend’s address and phone number'], bin: 'niet' },
];
