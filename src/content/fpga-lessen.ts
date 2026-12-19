/**
 * Computer bouwen, Verdieping, deel Programmeerbare chips (plan verdieping, fase 3, 18 dec 2026): vijf kijklessen op
 * Technisch niveau over chips die je zelf bedraadt (FPGA): wat erin zit, opzoektabellen, een schakeling in tekst,
 * van tekst naar chip en wanneer een eigen chip loont. Ze horen bij VAK_LESSONS (vak-lessen.ts, deel 18-5).
 * De proefjes staan in src/fpga.ts. Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen';

const q = (qq: Words, opts: Words[], why: Words) => ({ q: qq, opts, a: 0, why });

/* ---------------------------------------------------------------- Gegevens voor de proefjes */
export const PAST_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Duizend lampjes op precies hetzelfde moment laten knipperen', 'Making a thousand lights blink at exactly the same moment'], yes: true },
  { what: ['Een tekstverwerker met menu’s en knoppen draaien', 'Running a word processor with menus and buttons'], yes: false },
  { what: ['Beeld van een camera bewerken terwijl het binnenkomt', 'Processing camera images while they come in'], yes: true },
  { what: ['Een website laten zien in een browser', 'Showing a website in a browser'], yes: false },
  { what: ['Binnen 10 nanoseconden antwoorden op een signaal', 'Answering a signal within 10 nanoseconds'], yes: true },
];

/** Opzoektabel met n ingangen: 2^n rijen. */
export const TABEL_RONDES: { n: number; goed: number }[] = [{ n: 2, goed: 4 }, { n: 3, goed: 8 }, { n: 4, goed: 16 }, { n: 6, goed: 64 }];
export const TABEL_KEUZES = [4, 6, 8, 12, 16, 24, 64];

export const TEKST_LABELS: Words[] = [['EN-poort (AND)', 'AND gate'], ['ANDERS-poort (XOR)', 'XOR gate'], ['NIET-poort (NOT)', 'NOT gate'], ['Flipflop', 'Flip-flop'], ['Teller', 'Counter']];
export const TEKST_RIJEN: { what: Words; right: number }[] = [
  { what: ['assign y = a & b;', 'assign y = a & b;'], right: 0 },
  { what: ['assign y = a ^ b;', 'assign y = a ^ b;'], right: 1 },
  { what: ['assign y = ~a;', 'assign y = ~a;'], right: 2 },
  { what: ['bij elke tik: q <= d;', 'on every tick: q <= d;'], right: 3 },
  { what: ['bij elke tik: n <= n + 1;', 'on every tick: n <= n + 1;'], right: 4 },
];

export const BOUW_STAPPEN: Words[] = [
  ['De schakeling in tekst schrijven', 'Write the circuit in text'],
  ['Nabootsen met een testbank', 'Simulate with a testbench'],
  ['Synthese: tekst wordt poorten en flipflops', 'Synthesis: text becomes gates and flip-flops'],
  ['Plaatsen: elk blokje krijgt een plek', 'Placing: every block gets a spot'],
  ['Routeren: draden door de schakelaars kiezen', 'Routing: choose wires through the switches'],
  ['De tijd van elke weg nakijken', 'Check the time of every path'],
  ['De bitstroom in de chip laden', 'Load the bitstream into the chip'],
];
export const BOUW_START = [3, 0, 5, 1, 6, 2, 4];

/** Omslagpunt: vaste kosten van een eigen chip gedeeld door het verschil in prijs per stuk. */
export const OMSLAG_RONDES: { vast: number; fpga: number; eigen: number; goed: number }[] = [
  { vast: 480000, fpga: 50, eigen: 2, goed: 10000 }, { vast: 960000, fpga: 50, eigen: 2, goed: 20000 },
  { vast: 2000000, fpga: 25, eigen: 5, goed: 100000 }, { vast: 225000, fpga: 50, eigen: 5, goed: 5000 },
];
export const OMSLAG_KEUZES = [5000, 10000, 20000, 50000, 100000];

