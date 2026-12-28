/**
 * De rekenregels achter de proefjes van Van jouw computer naar je laptop. Geen DOM; draait ook in de tests.
 */
import type { Words } from './content/pc-lessen.ts';

/** Hoeveel jaar jouw computer (één tik per seconde) bezig is met wat een laptop van ghz gigahertz in één seconde doet. */
export const yearsAtOneTick = (ghz: number): number => (ghz * 1e9) / (365.25 * 24 * 3600);

/** Lekkend geheugen: elk emmertje heeft een vulling van 0 tot 1. Boven de helft lees je een 1. */
export const DRAM_LEAK = 0.06;
export const readBit = (level: number): boolean => level >= 0.5;
/** Eén stapje lekken: elk emmertje verliest een beetje. */
export const leak = (levels: number[], by = DRAM_LEAK): number[] => levels.map((x) => Math.max(0, x - by));
/** Verversen: wat je nu als 1 leest, wordt weer vol; de rest wordt leeg. */
export const refresh = (levels: number[]): number[] => levels.map((x) => (readBit(x) ? 1 : 0));
export const levelsOf = (n: number): number[] => Array.from({ length: 8 }, (_, i) => ((n >> (7 - i)) & 1 ? 1 : 0));
export const valueOf = (bits: boolean[]): number => bits.reduce((sum, b) => sum * 2 + (b ? 1 : 0), 0);

/** Opstarten: de goede volgorde. De proef schudt ze door elkaar. */
export const BOOT_STEPS: Words[] = [
  ['Je drukt op de aan-knop', 'You press the power button'],
  ['De voeding geeft alle onderdelen stroom', 'The power supply powers all the parts'],
  ['De processor begint op de vaste plek: de opstartchip', 'The processor starts at the fixed place: the start-up chip'],
  ['De opstartchip test het werkgeheugen en de onderdelen', 'The start-up chip tests the working memory and the parts'],
  ['De opstartchip zoekt een schijf om van op te starten', 'The start-up chip looks for a disk to start from'],
  ['Het besturingssysteem wordt van de SSD in het werkgeheugen geladen', 'The operating system is loaded from the SSD into working memory'],
  ['Het besturingssysteem laat het inlogscherm zien', 'The operating system shows the login screen'],
];
/** Een vaste door-elkaar-volgorde, zodat de proef bij iedereen hetzelfde begint. */
export const BOOT_START = [3, 0, 5, 2, 6, 1, 4];
/** Welke plekken goed staan. */
export const bootRight = (order: number[]): boolean[] => order.map((step, i) => step === i);

/** Stel een pc samen: de soorten onderdelen. Geen merken of prijzen, alleen wat je moet weten om te kiezen. */
export interface PcPick { cpu: string; board: string; ram: string; disk: string; gpu: string; cooler: string; psu: string }
export type PcSlot = keyof PcPick;
interface Option { id: string; name: Words; socket?: string; ddr?: string; watt?: number; max?: number; kind?: 'ssd' | 'hdd' }
export const PC_OPTIONS: Record<PcSlot, { name: Words; options: Option[] }> = {
  cpu: { name: ['Processor', 'Processor'], options: [
    { id: 'am5-6', name: ['6 kernen, socket AM5, 65 W', '6 cores, socket AM5, 65 W'], socket: 'AM5', watt: 65 },
    { id: 'am5-12', name: ['12 kernen, socket AM5, 120 W', '12 cores, socket AM5, 120 W'], socket: 'AM5', watt: 120 },
    { id: 'lga-14', name: ['14 kernen, socket LGA1851, 125 W', '14 cores, socket LGA1851, 125 W'], socket: 'LGA1851', watt: 125 },
  ] },
  board: { name: ['Moederbord', 'Motherboard'], options: [
    { id: 'am5', name: ['Socket AM5, voor DDR5', 'Socket AM5, for DDR5'], socket: 'AM5', ddr: 'DDR5' },
    { id: 'am4', name: ['Socket AM4, voor DDR4', 'Socket AM4, for DDR4'], socket: 'AM4', ddr: 'DDR4' },
    { id: 'lga', name: ['Socket LGA1851, voor DDR5', 'Socket LGA1851, for DDR5'], socket: 'LGA1851', ddr: 'DDR5' },
  ] },
  ram: { name: ['Werkgeheugen', 'Working memory'], options: [
    { id: 'ddr4-16', name: ['16 GB DDR4', '16 GB DDR4'], ddr: 'DDR4' },
    { id: 'ddr5-16', name: ['16 GB DDR5', '16 GB DDR5'], ddr: 'DDR5' },
    { id: 'ddr5-32', name: ['32 GB DDR5', '32 GB DDR5'], ddr: 'DDR5' },
  ] },
  disk: { name: ['Opslag', 'Storage'], options: [
    { id: 'none', name: ['Geen', 'None'] },
    { id: 'ssd', name: ['SSD van 1 TB (M.2)', '1 TB SSD (M.2)'], kind: 'ssd' },
    { id: 'hdd', name: ['Harde schijf van 2 TB', '2 TB hard disk'], kind: 'hdd' },
  ] },
  gpu: { name: ['Videokaart', 'Graphics card'], options: [
    { id: 'none', name: ['Geen: beeld uit de processor', 'None: graphics from the processor'], watt: 0 },
    { id: 'mid', name: ['Middenklasse, 220 W', 'Mid-range, 220 W'], watt: 220 },
    { id: 'top', name: ['Topmodel, 575 W', 'Top model, 575 W'], watt: 575 },
  ] },
  cooler: { name: ['Koeler', 'Cooler'], options: [
    { id: 'none', name: ['Geen', 'None'], max: 0 },
    { id: 'small', name: ['Kleine koeler, tot 95 W', 'Small cooler, up to 95 W'], max: 95 },
    { id: 'big', name: ['Grote koeler, tot 220 W', 'Large cooler, up to 220 W'], max: 220 },
  ] },
  psu: { name: ['Voeding', 'Power supply'], options: [
    { id: '450', name: ['450 W', '450 W'], watt: 450 },
    { id: '650', name: ['650 W', '650 W'], watt: 650 },
    { id: '850', name: ['850 W', '850 W'], watt: 850 },
    { id: '1000', name: ['1000 W', '1000 W'], watt: 1000 },
    { id: '1200', name: ['1200 W', '1200 W'], watt: 1200 },
  ] },
};
export const PC_START: PcPick = { cpu: 'am5-6', board: 'am4', ram: 'ddr4-16', disk: 'none', gpu: 'mid', cooler: 'none', psu: '450' };
/** Wat de rest van de pc ongeveer gebruikt: werkgeheugen, opslag, ventilatoren en het moederbord zelf. */
export const REST_WATT = 75;

const pick = (slot: PcSlot, id: string): Option => PC_OPTIONS[slot].options.find((o) => o.id === id) ?? PC_OPTIONS[slot].options[0];

export interface PcVerdict { problems: Words[]; warnings: Words[]; need: number; advice: number }
/** Kijk een samengestelde pc na: problems laten hem niet werken, warnings werken wel maar zijn niet slim. */
export function checkPc(p: PcPick): PcVerdict {
  const cpu = pick('cpu', p.cpu), board = pick('board', p.board), ram = pick('ram', p.ram), disk = pick('disk', p.disk), gpu = pick('gpu', p.gpu), cooler = pick('cooler', p.cooler), psu = pick('psu', p.psu);
  const problems: Words[] = [], warnings: Words[] = [];
  if (cpu.socket !== board.socket) problems.push(['De processor past niet in het moederbord: socket ' + cpu.socket + ' tegenover socket ' + board.socket + '.', 'The processor does not fit the motherboard: socket ' + cpu.socket + ' versus socket ' + board.socket + '.']);
  if (ram.ddr !== board.ddr) problems.push(['Het werkgeheugen past niet: het moederbord wil ' + board.ddr + ', je koos ' + ram.ddr + '.', 'The working memory does not fit: the motherboard wants ' + board.ddr + ', you chose ' + ram.ddr + '.']);
  if (!disk.kind) problems.push(['Er is geen opslag. Waar moet het besturingssysteem dan staan?', 'There is no storage. Where would the operating system live?']);
  if ((cooler.max ?? 0) === 0) problems.push(['Er zit geen koeler op de processor. Binnen een paar seconden is hij te heet en schakelt de pc uit.', 'There is no cooler on the processor. Within seconds it is too hot and the PC switches off.']);
  else if ((cooler.max ?? 0) < (cpu.watt ?? 0)) problems.push(['De koeler kan ' + cooler.max + ' W afvoeren, maar de processor maakt ' + cpu.watt + ' W warmte.', 'The cooler can remove ' + cooler.max + ' W, but the processor makes ' + cpu.watt + ' W of heat.']);
  const need = (cpu.watt ?? 0) + (gpu.watt ?? 0) + REST_WATT, advice = Math.ceil(need * 4 / 3);
  if ((psu.watt ?? 0) < need) problems.push(['De voeding geeft ' + psu.watt + ' W, maar alles samen vraagt ongeveer ' + need + ' W.', 'The power supply gives ' + psu.watt + ' W, but everything together asks about ' + need + ' W.']);
  else if ((psu.watt ?? 0) < advice) warnings.push(['De voeding is net genoeg. Neem er liever een van ' + advice + ' W of meer, zodat hij niet te warm wordt.', 'The power supply is just enough. Better take one of ' + advice + ' W or more, so it does not get too hot.']);
  if (disk.kind === 'hdd') warnings.push(['Een harde schijf werkt, maar opstarten en apps openen gaat veel sneller met een SSD.', 'A hard disk works, but starting up and opening apps is much faster with an SSD.']);
  return { problems, warnings, need, advice };
}

/* ---------- Microcode: per opdracht welke stuurdraadjes bij Doen aan gaan ---------- */
/** De stuurdraadjes van de computer van Schakel. Bit i van een microcodewoord is draadje i. */
export const MICRO_LINES: Words[] = [
  ['Plek uit de opdracht', 'Place from the instruction'],
  ['Geheugen op de bus', 'Memory on the bus'],
  ['Werkgetal op de bus', 'Working number on the bus'],
  ['Schrijven in het geheugen', 'Write to memory'],
  ['Werkgetal laden', 'Load working number'],
  ['Som kiezen', 'Choose the sum'],
  ['Aftrekken', 'Subtract'],
  ['Uitgang laden', 'Load output'],
  ['Teller laden (springen)', 'Load counter (jump)'],
];
/** De opdrachten met de draadjes die bij Doen aan staan, zoals je ze in De computer van Schakel bedraadde. */
export const MICRO_OPS: { name: Words; code: number; on: number[] }[] = [
  { name: ['Laad', 'Load'], code: 1, on: [0, 1, 4] },
  { name: ['Plus', 'Plus'], code: 2, on: [0, 1, 4, 5] },
  { name: ['Min', 'Minus'], code: 3, on: [0, 1, 4, 5, 6] },
  { name: ['Bewaar', 'Store'], code: 4, on: [0, 2, 3] },
  { name: ['Toon', 'Show'], code: 5, on: [7] },
  { name: ['Spring', 'Jump'], code: 6, on: [8] },
];
/** Het getal dat voor deze opdracht in de microcodechip staat. */
export const microWord = (on: number[]): number => on.reduce((sum, i) => sum | (1 << i), 0);
/** Welke opdrachten goed ingevuld zijn. */
export const microRight = (filled: number[]): boolean[] => MICRO_OPS.map((op, i) => filled[i] === microWord(op.on));
/** Laad staat al ingevuld als voorbeeld; de rest begint leeg. */
export const MICRO_START = (): number[] => MICRO_OPS.map((op, i) => (i === 0 ? microWord(op.on) : 0));

/** 32-bit en 64-bit: het grootste getal met n bits, en hoeveel bytes je met n adresbits aanwijst. */
export const BITS_MIN = 4, BITS_MAX = 64, BITS_START = 8;
/** Het doel van het proefje: zoveel adresbits zijn precies genoeg voor 16 gigabyte. */
export const BITS_DOEL = 34;
export const biggest = (bits: number): bigint => (1n << BigInt(bits)) - 1n;
/** 2^bits bytes als een heel getal met een eenheid: 0 byte, 1 kilobyte, 2 megabyte, 3 gigabyte (elk 1024 keer zo groot). Boven de gigabyte blijft het gigabyte, zoals in de les. */
export const addressable = (bits: number): { n: number; unit: number } => {
  const unit = Math.min(3, Math.floor(bits / 10));
  return { n: 2 ** (bits - unit * 10), unit };
};
