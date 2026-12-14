/**
 * Vakroute Computer bouwen: de rekenregels van de proefjes, zonder scherm (keuze Rene, 14 dec 2026: per pad
 * een vakroute op Technisch niveau). De teksten staan in content/vak-lessen.ts, het scherm in vak.ts.
 */

/** Spanningsdeler: de spanning over R2 (volt), de stroom (mA) en het vermogen in beide stroomremmen samen (mW). Weerstanden in kΩ. */
export function divider(r1: number, r2: number, u = 5): { out: number; mA: number; mW: number } {
  const mA = u / (r1 + r2);
  return { out: (u * r2) / (r1 + r2), mA, mW: u * mA };
}
/** Het doel van het proefje: tussen 3,2 en 3,4 volt uit 5 volt. */
export const DIVIDER_GOAL: [number, number] = [3.2, 3.4];
export const dividerOk = (r1: number, r2: number): boolean => { const v = divider(r1, r2).out; return v >= DIVIDER_GOAL[0] && v <= DIVIDER_GOAL[1]; };
/** Twee stroomremmen naast elkaar (kΩ). */
export const parallel = (r1: number, r2: number): number => (r1 * r2) / (r1 + r2);

/** Een productterm over A, B en C: per ingang 1 (moet aan), 0 (moet uit) of -1 (doet niet mee). */
export type Term = [number, number, number];
const NAMES = ['A', 'B', 'C'];
/** De rij in de waarheidstabel: A is het hoogste bit, rij 0 = 000, rij 7 = 111. */
export const rowBits = (row: number): [number, number, number] => [(row >> 2) & 1, (row >> 1) & 1, row & 1];
const covers = (t: Term, row: number): boolean => rowBits(row).every((b, i) => t[i] === -1 || t[i] === b);
const literals = (t: Term): number => t.filter((x) => x !== -1).length;
const ALL_TERMS: Term[] = [];
for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) for (const c of [-1, 0, 1]) ALL_TERMS.push([a, b, c]);

/**
 * De kortste formule (som van producten) bij een waarheidstabel van drie ingangen: zo min mogelijk termen,
 * daarna zo min mogelijk letters. Zoekt alle mogelijkheden af; bij drie ingangen is dat snel genoeg.
 */
export function minimalTerms(table: number[]): Term[] | 0 | 1 {
  const ones = table.flatMap((v, r) => (v ? [r] : []));
  if (!ones.length) return 0;
  if (ones.length === 8) return 1;
  const imp = ALL_TERMS.filter((t) => [0, 1, 2, 3, 4, 5, 6, 7].every((r) => !covers(t, r) || table[r] === 1));
  let best: Term[] | undefined;
  const cost = (ts: Term[]): number => ts.length * 100 + ts.reduce((s, t) => s + literals(t), 0);
  const search = (start: number, chosen: Term[]) => {
    if (best && cost(chosen) >= cost(best)) return;
    if (ones.every((r) => chosen.some((t) => covers(t, r)))) { best = [...chosen]; return; }
    if (chosen.length >= 4) return;
    for (let i = start; i < imp.length; i++) search(i + 1, [...chosen, imp[i]]);
  };
  search(0, []);
  return best!;
}
/** Een formule als tekst: A·B + ¬A·C. */
export function formula(table: number[]): string {
  const m = minimalTerms(table);
  if (m === 0 || m === 1) return String(m);
  const key = (s: string): string => s.replace(/¬/g, '');
  return m.map((t) => t.map((x, i) => (x === -1 ? '' : (x ? '' : '¬') + NAMES[i])).filter(Boolean).join('·')).sort((a, b) => key(a).localeCompare(key(b))).join(' + ');
}
/** Hoeveel poorten de formule kost: een EN-poort per term met meer dan één letter, één OF-poort, NIET-poorten apart. */
export function gateCount(table: number[]): number {
  const m = minimalTerms(table);
  if (m === 0 || m === 1) return 0;
  const and = m.filter((t) => literals(t) > 1).length, or = m.length > 1 ? 1 : 0;
  const not = new Set(m.flatMap((t) => t.flatMap((x, i) => (x === 0 ? [i] : [])))).size;
  return and + or + not;
}
/** De meerderheidsschakeling: 1 als minstens twee van de drie ingangen 1 zijn. */
export const MAJORITY = [0, 1, 2, 3, 4, 5, 6, 7].map((r) => (rowBits(r).reduce((a, b) => a + b, 0) >= 2 ? 1 : 0));

/** Tijden in nanoseconden: één poort, van klok tot uitgang van het geheugenvakje, en de klaarzettijd. */
export const GATE_NS = 10, CLK_Q_NS = 20, SETUP_NS = 20;
/** De kortste kloktijd (ns) bij een rij van n poorten, eventueel in twee stukken gehakt met een tussenregister. */
export const clockNs = (gates: number, split: boolean): number => CLK_Q_NS + (split ? Math.ceil(gates / 2) : gates) * GATE_NS + SETUP_NS;
/** Kloksnelheid in MHz bij een kloktijd in ns. */
export const mhz = (ns: number): number => 1000 / ns;
/** Het doel van het proefje: acht poorten achter elkaar, en toch minstens 12 MHz. */
export const TIMING_GATES = 8, TIMING_GOAL_MHZ = 12;
export const timingOk = (gates: number, split: boolean): boolean => gates === TIMING_GATES && mhz(clockNs(gates, split)) >= TIMING_GOAL_MHZ;

/** Een NEN-poort van vier stroomdeurtjes: twee p-type naast elkaar naar plus, twee n-type achter elkaar naar min. */
export function nandCmos(a: number, b: number): { pA: boolean; pB: boolean; nA: boolean; nB: boolean; out: number } {
  const pA = a === 0, pB = b === 0, nA = a === 1, nB = b === 1;
  return { pA, pB, nA, nB, out: pA || pB ? 1 : 0 };
}
/** Spanningsgrenzen van de 74HC-reeks bij 5 volt: vanaf 3,5 V een 1, tot 1,5 V een 0. */
export const HC_HIGH = 3.5, HC_LOW = 1.5;
export const hcReads = (volt: number): 0 | 1 | undefined => (volt >= HC_HIGH ? 1 : volt <= HC_LOW ? 0 : undefined);

/** De opdrachten van de computer van Schakel: opdrachtgetal = 16 × nummer + plek. */
export const OPS = ['Stop', 'Laad', 'Plus', 'Min', 'Bewaar', 'Toon', 'Spring', 'Spring als over'] as const;
export const encode = (op: number, place: number): number => 16 * op + place;
export const decode = (code: number): { op: number; place: number } => ({ op: code >> 4, place: code & 15 });
/** Het aftelprogramma van het proefje: [opdracht, plek]. */
export const COUNTDOWN: [number, number][] = [[1, 14], [5, 0], [3, 15], [7, 1], [0, 0]];

/** Hoeveel plekken een bus met n adresdraden kan aanwijzen, en hoeveel bytes dat is bij een breedte in bits. */
export const places = (lines: number): number => 2 ** lines;
export const memBytes = (lines: number, width: number): number => places(lines) * (width / 8);
/** Bandbreedte in bytes per seconde: breedte in bytes keer overdrachten per seconde. */
export const bandwidth = (width: number, mhzClock: number): number => (width / 8) * mhzClock * 1e6;
export const BUS_GOAL = 65536;

/** RC: tijdconstante in seconden (R in kΩ, C in µF) en de spanning na t seconden bij opladen vanaf 0. */
export const tau = (rk: number, cu: number): number => (rk * 1e3 * cu * 1e-6);
export const charge = (t: number, rk: number, cu: number, u = 5): number => u * (1 - Math.exp(-t / tau(rk, cu)));
/** Tijd tot de helft van de spanning: τ × ln 2. */
export const halfTime = (rk: number, cu: number): number => tau(rk, cu) * Math.LN2;
export const CAPS = [1, 2.2, 4.7, 10, 22, 47, 68, 100];
export const rcOk = (rk: number, cu: number): boolean => { const h = halfTime(rk, cu); return h >= 0.45 && h <= 0.55; };

/** Toestandsmachine die het geheime klopje 1, 0, 1 herkent (Moore): toestand 3 is open. */
export const LOCK_NEXT: number[][] = [[0, 1], [2, 1], [0, 3], [2, 1]];
export const lockStep = (state: number, bit: number): number => LOCK_NEXT[state][bit];
/** Aantal geheugenvakjes voor n toestanden, binair gecodeerd. */
export const flipflopsFor = (states: number): number => Math.ceil(Math.log2(states));

/** Koperspoor: weerstand in ohm (35 µm koper, ρ = 1,7 × 10⁻⁸ Ωm), breedte in mm, lengte in cm. */
export const traceOhm = (widthMm: number, lengthCm: number): number => (1.7e-8 * lengthCm * 1e-2) / (widthMm * 1e-3 * 35e-6);
export const WIDTHS = [0.15, 0.2, 0.3, 0.5, 1, 2];
export const traceOk = (widthMm: number, lengthCm: number, amp = 1): boolean => lengthCm >= 20 && traceOhm(widthMm, lengthCm) * amp < 0.1;

/** Een seriële zending (UART): startbit 0, acht databits met de kleinste eerst, stopbit 1. */
export const uartFrame = (code: number): number[] => [0, ...Array.from({ length: 8 }, (_, i) => (code >> i) & 1), 1];
export const bitsToCode = (bits: number[]): number => bits.reduce((s, b, i) => s + (b << i), 0);
/** Bytes per seconde bij een snelheid in bits per seconde: tien bits per byte. */
export const uartBytes = (baud: number): number => baud / 10;
export const UART_GOAL = 'S';
