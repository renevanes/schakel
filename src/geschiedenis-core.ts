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

/** Een computer met het programma in zijn geheugen: vier plekken, elk met één opdracht. */
export type Opdracht = 'laad5' | 'plus3' | 'min3' | 'keer2' | 'toon' | 'stop';
export const OPDRACHTEN: Opdracht[] = ['laad5', 'plus3', 'min3', 'keer2', 'toon', 'stop'];
export const PROGRAMMA_START: Opdracht[] = ['laad5', 'plus3', 'toon', 'stop'];
export interface Machine { pc: number; acc: number; out: number[]; stopped: boolean }
export const machineStart = (): Machine => ({ pc: 0, acc: 0, out: [], stopped: false });
/** Halen en doen: de opdracht op plek pc uitvoeren en de teller één verder zetten. */
export function machineStep(prog: Opdracht[], m: Machine): Machine {
  if (m.stopped) return m;
  const op = prog[m.pc] ?? 'stop', next = { ...m, out: [...m.out], pc: m.pc + 1 };
  if (op === 'laad5') next.acc = 5;
  else if (op === 'plus3') next.acc = m.acc + 3;
  else if (op === 'min3') next.acc = m.acc - 3;
  else if (op === 'keer2') next.acc = m.acc * 2;
  else if (op === 'toon') next.out.push(m.acc);
  else return { ...m, stopped: true };
  if (next.pc >= prog.length) next.stopped = true;
  return next;
}

/** Ringkerngeheugen: acht ringetjes, de linkse is 128 waard. Lezen geeft het getal en zet alle ringetjes op 0. */
export const coresValue = (cores: number[]): number => cores.reduce((n, b) => n * 2 + b, 0);
export const readCores = (cores: number[]): { value: number; cores: number[] } => ({ value: coresValue(cores), cores: cores.map(() => 0) });
export const writeCores = (value: number): number[] => Array.from({ length: 8 }, (_, i) => (value >> (7 - i)) & 1);

/** De wet van Moore: 2300 transistors in 1971, elke twee jaar twee keer zoveel. */
export const mooreCount = (jaar: number): number => 2300 * 2 ** ((jaar - 1971) / 2);

/** Letters van puntjes: een rij van vijf puntjes als getal (16, 8, 4, 2, 1). */
export const rowValue = (row: number[]): number => row.reduce((n, b) => n * 2 + b, 0);

/** Pakketjes: wat er binnen is, wat al op volgorde ligt, en of een tik klopte. */
export interface Post { arrived: number[]; placed: number[] }
export const postStart = (aankomst: number[]): Post => ({ arrived: [...aankomst], placed: [] });
/** Tik een binnengekomen pakketje aan. Alleen het volgende nummer mag erbij. */
export function postTap(p: Post, n: number): { post: Post; ok: boolean } {
  if (!p.arrived.includes(n) || n !== p.placed.length) return { post: p, ok: false };
  return { post: { arrived: p.arrived.filter((x) => x !== n), placed: [...p.placed, n] }, ok: true };
}
/** Vraag de pakketjes die nog ontbreken opnieuw aan; geeft de nummers die opnieuw komen. */
export function postAsk(p: Post, total: number): { post: Post; asked: number[] } {
  const asked = Array.from({ length: total }, (_, i) => i).filter((i) => !p.placed.includes(i) && !p.arrived.includes(i));
  return { post: { ...p, arrived: [...p.arrived, ...asked] }, asked };
}

/** De accu: verbruik in watt bij een kloksnelheid in gigahertz (0,3 W rust, de rest groeit met de snelheid tot de derde macht). */
export const phoneWatt = (ghz: number): number => 0.3 + 1.2 * (ghz / 3) ** 3;
export const batteryHours = (ghz: number, wh: number): number => wh / phoneWatt(ghz);

/** Waar de computer heen gaat. Licht tekent lijnen tot ongeveer de helft van zijn golflengte. */
export const smalsteLijn = (nm: number): number => nm / 2;
export const lichtScherp = (nm: number, lijn: number): boolean => smalsteLijn(nm) <= lijn;
/** Hoeveel tikken van de snelle klok een chip nodig heeft voor alle sommen. */
export const rekenTijd = (sommen: number, kernen: number, tik: number): number => Math.ceil(sommen / kernen) * tik;

/** Een qubit als twee hoeveelheden: voor 0 en voor 1. De kans is de hoeveelheid in het kwadraat. */
export type Qubit = [number, number];
const R2 = Math.SQRT1_2;
const schoon = (x: number): number => (Math.abs(x) < 1e-9 ? 0 : Math.abs(Math.abs(x) - 1) < 1e-9 ? Math.sign(x) : x);
export const halveDraai = ([a, b]: Qubit): Qubit => [schoon((a + b) * R2), schoon((a - b) * R2)];
export const omdraaien = ([a, b]: Qubit): Qubit => [b, a];
export const kansen = ([a, b]: Qubit): [number, number] => [a * a, b * b];
/** Meten: met toeval r (0 tot 1) kiest de qubit 0 of 1 en blijft dat. */
export const meet = (q: Qubit, r: number): { uitkomst: 0 | 1; q: Qubit } => (r < kansen(q)[0] ? { uitkomst: 0, q: [1, 0] } : { uitkomst: 1, q: [0, 1] });
export const isZeker = (q: Qubit, bit: 0 | 1): boolean => Math.abs(kansen(q)[bit] - 1) < 1e-9;

/** Blokken van RISC-V: wat ontbreekt en wat te veel is voor een apparaat. */
export function blokkenKeuze(gekozen: string[], nodig: string[]): { mist: string[]; teVeel: string[] } {
  return { mist: nodig.filter((b) => !gekozen.includes(b)), teVeel: gekozen.filter((b) => !nodig.includes(b)) };
}
