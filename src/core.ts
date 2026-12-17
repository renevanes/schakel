/**
 * Kern van Schakel: het breadboard, de onderdelen en de controles.
 * Geen DOM en geen 3D. Dit bestand draait ook in de tests.
 *
 * Eén beschrijving van een schakeling voedt alles: het 3D-beeld, de simulatie,
 * het stroompad en de netlijst-test. Een fout kan zo niet op één plek goed staan
 * en op een andere plek fout.
 */

export type Side = 'L' | 'R';
export type ChipType = '74HC00' | '74HC08' | '74HC32' | '74HC86' | '74HC283' | '74HC74' | '74HC161' | '74HC192' | '74HC193' | '74HC4511' | 'NE555' | '74HC14' | '74HC4017' | '74HC157' | '74HC138' | '74HC245' | 'AS6C1008' | 'AT28C256' | '74HC148' | 'LCD1602' | 'LM393';
export type LedColor = 'red' | 'green' | 'yellow';

/**
 * Gaatjes op het eerste bord schrijf je zonder bord ervoor: 'a5', 'L+:12'. Bij meer borden naast elkaar
 * zet je het nummer van het bord ervoor: '2:a5', '2:L+:12'. Onderdelen met een rij in plaats van gaatjes
 * (knop, stroomdeurtje, blokje, schermpje) hebben daarvoor board.
 */
export interface Wire { t: 'wire'; from: string; to?: string; color?: string; toggle?: string; hi?: string; lo?: string }
export interface Res { t: 'res'; from: string; to: string; ohm: number }
export interface Led { t: 'led'; a: string; k: string; color: LedColor; id: string; label?: string }
export interface Btn { t: 'btn'; row: number; id: string; board?: number }
export interface Npn { t: 'npn'; col: string; row: number; board?: number }
export interface Chip { t: 'chip'; type: ChipType; row: number; id: string; board?: number }
export interface Power { t: 'power'; side: Side }
/** Elco: de plus-poot is de lange, de streep op de behuizing wijst naar min. */
export interface Cap { t: 'cap'; plus: string; min: string; uf: number }
/** Lichtsensor: hoe meer licht, hoe makkelijker de stroom erdoor gaat. */
export interface Ldr { t: 'ldr'; from: string; to: string }
/**
 * Cijferschermpje (7-segment, gemeenschappelijke kathode). Het ligt over de gleuf met de pootjes in
 * kolom c (pin 1 tot 5, van boven naar beneden) en kolom g (pin 10 tot 6). Pin 3 en 8 zijn allebei min (COM).
 */
export interface Seg { t: 'seg'; row: number; id: string; board?: number }
/**
 * Draaiknop (potmeter) van 10k: drie pootjes onder elkaar, het middelste is de loper. id is de ingang die de stand
 * kiest: uit is laag (de loper op 40% van de weg van het onderste naar het bovenste pootje), aan is hoog (60%).
 */
export interface Pot { t: 'pot'; col: string; row: number; id: string; board?: number }
/**
 * Zoemertje zonder eigen toon (passieve zoemer): een spoeltje met een plaatje dat meetrilt. Op een vaste spanning tikt het
 * één keer; gaat de spanning heel snel aan en uit, dan hoor je een toon. Het plus-pootje is het lange.
 */
export interface Buzzer { t: 'buzzer'; plus: string; min: string; id: string }
export type Part = Wire | Res | Led | Btn | Npn | Chip | Power | Cap | Ldr | Seg | Pot | Buzzer;

/** Stand van knoppen en ingangsdraadjes: true is ingedrukt of op plus. */
export type State = Record<string, boolean>;
/**
 * Per LED-id: 1 is aan, 0 is uit. Een sleutel die met _ begint is geen lampje maar iets wat de les onthoudt,
 * zoals het getal in een geheugen. De controles slaan die over.
 */
export type Leds = Record<string, number>;
export const hidden = (key: string): boolean => key.startsWith('_') || key.startsWith('~');
/** Wat een scherm laat zien, als getal per vakje: '~U33.0' is de letter linksboven. Geen lampje, wel nagerekend. */
export const isScreenKey = (key: string): boolean => key.startsWith('~');
/** Wat de schakeling onthoudt tussen twee standen: uitgangen van poorten en flip-flops. */
export type Mem = Record<string, number>;

/** links: tussen deze twee punten hoort een onderdeel van dit soort te zitten, eventueel met een waarde. */
export interface Check { p?: string[]; same?: [string, string][]; diff?: [string, string][]; links?: [string, string, 'res' | 'cap' | 'ldr', number?][] }

export interface Circuit {
  rows?: number;
  /** Aantal borden naast elkaar. Zonder: één bord. */
  boards?: number;
  steps: { add: Part[] }[];
  inputs: { id: string }[];
  /** prev en was zijn de lampjes en de stand van vlak daarvoor; nodig voor schakelingen met geheugen. */
  logic: (s: State, prev?: Leds, was?: State) => Leds;
  /** Schakelingen met geheugen worden getest met een reeks standen in volgorde. */
  sequence?: State[];
  /** Bij meer dan 12 ingangen zijn alle standen te veel om na te rekenen. Dan worden alleen deze standen getest. */
  cases?: State[];
  /** true: de LED's worden ook uit de bedrading zelf berekend en vergeleken met logic. */
  simulate?: boolean;
  /** Een rondleiding langs onderdelen: ze staan op het bord, maar vormen geen schakeling. */
  tour?: boolean;
  checks: Check[];
  /** Per zoemer de toon in hertz die de schakeling hoort te maken. checkCircuit rekent hem na met buzzerTones. */
  tones?: (s: State) => Record<string, number>;
}

/** Eén gaatje op het bord. net is de metalen strip waar het gaatje aan vastzit. board is 1 voor het eerste bord. */
export interface Hole { col: string; row: number; net: string; key: string; rail?: boolean; board: number }

interface QuadDef { pins: 14; vcc: 14; gnd: 7; outs: Record<number, [number, number]>; fn: (a: number, b: number) => number }
interface AdderDef { pins: 16; vcc: 16; gnd: 8; adder: { a: number[]; b: number[]; cin: number; s: number[]; cout: number } }
interface FlopDef { pins: 14; vcc: 14; gnd: 7; flops: { clr: number; d: number; clk: number; pre: number; q: number; nq: number }[] }
/**
 * De tikker: de uitgang volgt state.tick zolang reset hoog is. Met een keramisch condensatortje (minder dan 1 µF)
 * op de drempel tikt hij honderden keren per seconde; dan volgt hij state.fast. De timing zelf wordt niet nagerekend.
 */
/** Vergelijker (LM393): de uitgang is hoog als de spanning op plus hoger is dan op min. Rekent met spanningen. */
interface CmpDef { pins: 8; vcc: 8; gnd: 4; cmp: { plus: number; minus: number; out: number }[] }
interface TimerDef { pins: 8; vcc: 8; gnd: 1; timer: { out: number; reset: number; threshold: number } }
/**
 * Teller: telt één op als de klok van 0 naar 1 gaat en beide enable-ingangen hoog zijn. clr laag zet hem meteen op 0,
 * load laag neemt bij de volgende tik de data over. q en data lopen van waarde 1 naar 8.
 */
interface BinCounterDef { pins: 16; vcc: 16; gnd: 8; counter: { clk: number; clr: number; load: number; data: number[]; en: number[]; q: number[]; rco: number } }
/**
 * Op-en-af-teller (74HC193 tot 15, 74HC192 tot 9). Telt op als up van 0 naar 1 gaat terwijl down hoog is, en af
 * andersom. load laag neemt de data meteen over, clr hoog zet hem meteen op 0. carry is laag zolang hij op het
 * hoogste getal staat en up laag is; borrow is laag zolang hij op 0 staat en down laag is. Zo koppel je tellers.
 */
interface UpDownDef { pins: 16; vcc: 16; gnd: 8; updown: { up: number; down: number; load: number; clr: number; data: number[]; q: number[]; carry: number; borrow: number; max: number } }
/** Vertaler naar een cijfer: vier bits in, zeven segmenten uit. lt laag zet alles aan, bi laag zet alles uit, le hoog houdt vast. */
interface DecoderDef { pins: 16; vcc: 16; gnd: 8; decoder: { in: number[]; lt: number; bi: number; le: number; seg: Record<string, number> } }
/** Tienteller (74HC4017): bij elke tik gaat de volgende van tien uitgangen aan. */
interface CounterDef { pins: 16; vcc: 16; gnd: 8; outputs: number[]; co: number }
/** Kiezer (74HC157): vier keer kiezen tussen A en B. s hoog kiest B; e hoog zet alle uitgangen laag. */
interface MuxDef { pins: 16; vcc: 16; gnd: 8; mux: { s: number; e: number; a: number[]; b: number[]; y: number[] } }
/** Vertaler 3 naar 8 (74HC138): de uitgang met het nummer van a gaat laag, als e[0] en e[1] laag zijn en e[2] hoog. */
interface Dec3Def { pins: 16; vcc: 16; gnd: 8; dec3: { a: number[]; e: number[]; y: number[] } }
/**
 * Poortje (74HC245): acht doorgangen die open of dicht kunnen. oe laag zet ze open; dir hoog laat A naar B gaan,
 * dir laag B naar A. Dicht staan de uitgangen los, zodat een andere chip dezelfde draadjes kan gebruiken.
 */
interface BusDef { pins: 20; vcc: 20; gnd: 10; bus: { dir: number; oe: number; a: number[]; b: number[] } }
/**
 * Geheugenchip (AS6C1008, 128K x 8). a loopt van A0 tot A16, io van DQ0 tot DQ7. ce laag en ce2 hoog kiezen de chip.
 * we laag schrijft dan het getal op io in de plek van a; oe laag (en we hoog) zet het getal uit die plek op io.
 * Anders staan de io-pootjes los. De chip is breed (600 mil): hij staat met zijn pootjes in kolom c en g.
 * Pootje 1 hoort nergens bij (NC).
 * Ook de EEPROM (AT28C256, 32K x 8, 28 pootjes) werkt zo, zonder ce2. Hij schrijft alleen als oe hoog is, en met keeps
 * onthoudt hij zijn getallen ook als de stroom eraf gaat.
 */
interface SramDef { pins: 28 | 32; vcc: number; gnd: number; wide: true; sram: { a: number[]; io: number[]; ce: number; ce2?: number; oe: number; we: number; keeps?: true } }
/**
 * Toetsenchip (74HC148): acht ingangen, actief laag. De hoogste ingang die laag is wint. a geeft zijn nummer omgekeerd
 * (actief laag). gs is laag als er een toets is, eo is laag als de chip aan staat maar niemand drukt. Met eo naar ei
 * van een tweede chip maak je er zestien toetsen van. ei hoog zet de chip uit: dan zijn alle uitgangen hoog.
 */
interface EncDef { pins: 16; vcc: 16; gnd: 8; enc: { i: number[]; ei: number; a: number[]; gs: number; eo: number } }
/**
 * Lettervenster 16×2 (LCD1602 met een HD44780). Zestien pootjes op één rij, in kolom a. rs hoog is een letter,
 * rs laag een commando. Bij de daling van e leest het scherm d (8 bits). Pootje 5 (lezen of schrijven) hoort op min.
 */
interface LcdDef { pins: 16; vcc: 2; gnd: 1; sip: true; lcd: { rs: number; e: number; d: number[] } }
type ChipDef = CmpDef | LcdDef | EncDef | QuadDef | AdderDef | FlopDef | TimerDef | BinCounterDef | UpDownDef | DecoderDef | CounterDef | MuxDef | Dec3Def | BusDef | SramDef;

/** Welke segmenten branden per cijfer. De 74HC4511 laat 6 en 9 zonder staartje zien, en 10 tot en met 15 als leeg. */
export const DIGITS: Record<number, string> = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'cdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcfg' };
/** Pinnummer van elk segment op het schermpje. */
export const SEG_PINS: Record<string, number> = { e: 1, d: 2, c: 4, dp: 5, b: 6, a: 7, f: 9, g: 10 };
export const SEGMENTS = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

const quad = (fn: (a: number, b: number) => number): QuadDef => ({ pins: 14, vcc: 14, gnd: 7, outs: { 3: [1, 2], 6: [4, 5], 8: [9, 10], 11: [12, 13] }, fn });
const updown = (max: number): UpDownDef => ({ pins: 16, vcc: 16, gnd: 8, updown: { up: 5, down: 4, load: 11, clr: 14, data: [15, 1, 10, 9], q: [3, 2, 6, 7], carry: 12, borrow: 13, max } });

export const CHIPS: Record<ChipType, ChipDef> = {
  '74HC14': { pins: 14, vcc: 14, gnd: 7, outs: { 2: [1,1], 4: [3,3], 6: [5,5], 8: [9,9], 10: [11,11], 12: [13,13] }, fn: a => 1-a },
  '74HC4017': { pins: 16, vcc: 16, gnd: 8, outputs: [3,2,4,7,10,1,5,6,9,11], co: 12 },
  '74HC00': quad((a, b) => (a && b ? 0 : 1)),
  '74HC08': quad((a, b) => (a && b ? 1 : 0)),
  '74HC32': quad((a, b) => (a || b ? 1 : 0)),
  '74HC86': quad((a, b) => (a !== b ? 1 : 0)),
  '74HC283': { pins: 16, vcc: 16, gnd: 8, adder: { a: [5, 3, 14, 12], b: [6, 2, 15, 11], cin: 7, s: [4, 1, 13, 10], cout: 9 } },
  '74HC74': { pins: 14, vcc: 14, gnd: 7, flops: [{ clr: 1, d: 2, clk: 3, pre: 4, q: 5, nq: 6 }, { clr: 13, d: 12, clk: 11, pre: 10, q: 9, nq: 8 }] },
  '74HC161': { pins: 16, vcc: 16, gnd: 8, counter: { clk: 2, clr: 1, load: 9, data: [3, 4, 5, 6], en: [7, 10], q: [14, 13, 12, 11], rco: 15 } },
  '74HC192': updown(9),
  '74HC193': updown(15),
  '74HC4511': { pins: 16, vcc: 16, gnd: 8, decoder: { in: [7, 1, 2, 6], lt: 3, bi: 4, le: 5, seg: { a: 13, b: 12, c: 11, d: 10, e: 9, f: 15, g: 14 } } },
  NE555: { pins: 8, vcc: 8, gnd: 1, timer: { out: 3, reset: 4, threshold: 6 } },
  '74HC157': { pins: 16, vcc: 16, gnd: 8, mux: { s: 1, e: 15, a: [2, 5, 11, 14], b: [3, 6, 10, 13], y: [4, 7, 9, 12] } },
  '74HC138': { pins: 16, vcc: 16, gnd: 8, dec3: { a: [1, 2, 3], e: [4, 5, 6], y: [15, 14, 13, 12, 11, 10, 9, 7] } },
  '74HC245': { pins: 20, vcc: 20, gnd: 10, bus: { dir: 1, oe: 19, a: [2, 3, 4, 5, 6, 7, 8, 9], b: [18, 17, 16, 15, 14, 13, 12, 11] } },
  AS6C1008: { pins: 32, vcc: 32, gnd: 16, wide: true, sram: { a: [12, 11, 10, 9, 8, 7, 6, 5, 27, 26, 23, 25, 4, 28, 3, 31, 2], io: [13, 14, 15, 17, 18, 19, 20, 21], ce: 22, ce2: 30, oe: 24, we: 29 } },
  '74HC148': { pins: 16, vcc: 16, gnd: 8, enc: { i: [10, 11, 12, 13, 1, 2, 3, 4], ei: 5, a: [9, 7, 6], gs: 14, eo: 15 } },
  LCD1602: { pins: 16, vcc: 2, gnd: 1, sip: true, lcd: { rs: 4, e: 6, d: [7, 8, 9, 10, 11, 12, 13, 14] } },
  LM393: { pins: 8, vcc: 8, gnd: 4, cmp: [{ plus: 3, minus: 2, out: 1 }, { plus: 5, minus: 6, out: 7 }] },
  AT28C256: { pins: 28, vcc: 28, gnd: 14, wide: true, sram: { a: [10, 9, 8, 7, 6, 5, 4, 3, 25, 24, 21, 23, 2, 26, 1], io: [11, 12, 13, 15, 16, 17, 18, 19], ce: 20, oe: 22, we: 27, keeps: true } },
};

/** Ingang die de stroom eraf haalt: alles gaat uit, en alleen een geheugen dat blijft (EEPROM) onthoudt zijn getallen. */
export const POWER_OFF = 'OFF';
/** Kiest de chip mee? ce laag, en ce2 hoog als de chip dat pootje heeft. */
const selected = (pinOf: (p: number) => number, m: SramDef['sram']): boolean => !pinOf(m.ce) && (m.ce2 === undefined || !!pinOf(m.ce2));

/** Een onderdeel met al zijn pootjes op één rij (zoals het lettervenster) staat in kolom a. */
export const isSip = (type: ChipType): boolean => 'sip' in CHIPS[type];
/** Hoeveel rijen een blokje inneemt. */
export const chipRows = (type: ChipType): number => (isSip(type) ? CHIPS[type].pins : CHIPS[type].pins / 2);

/* ---------- Het lettervenster: wat het onthoudt en hoe een letter of commando het verandert ---------- */
/** 32 vakjes (twee regels van 16) met lettercodes, de plek van de cursor (adres zoals de HD44780) en of het scherm aan staat. */
/** two: of het scherm op twee regels staat. Een echt scherm (HD44780) begint met één regel; commando 56 zet het op twee. */
export interface LcdState { chars: number[]; cur: number; on: number; two: number }
export const LCD_START = (): LcdState => ({ chars: Array(32).fill(32), cur: 0, on: 0, two: 0 });
const lcdIndex = (addr: number): number => (addr < 16 ? addr : addr >= 0x40 && addr < 0x50 ? addr - 0x40 + 16 : -1);
/** Wat het scherm doet met één letter (rs 1) of commando (rs 0). Alleen de commando's die Schakel gebruikt. */
export function lcdApply(st: LcdState, rs: number, d: number): LcdState {
  const next = { chars: [...st.chars], cur: st.cur, on: st.on, two: st.two };
  if (rs) {
    const i = lcdIndex(next.cur);
    if (i >= 0) next.chars[i] = d;
    next.cur = next.cur + 1 === 0x28 ? 0x40 : next.cur + 1 === 0x68 ? 0 : next.cur + 1;
  } else if (d >= 0x80) next.cur = d & 0x7f;
  else if (d >= 0x20 && d < 0x40) next.two = (d >> 3) & 1;
  else if (d >= 0x08 && d < 0x10) next.on = (d >> 2) & 1;
  else if (d === 0x01) { next.chars.fill(32); next.cur = 0; }
  else if (d === 0x02 || d === 0x03) next.cur = 0;
  return next;
}
const lcdRead = (val: Mem, id: string): LcdState => ({ chars: Array.from({ length: 32 }, (_, i) => val[id + '.l' + i] ?? 32), cur: val[id + '.cur'] ?? 0, on: val[id + '.on'] ?? 0, two: val[id + '.two'] ?? 0 });
const lcdStore = (id: string, st: LcdState): [string, number][] => [...st.chars.map((c, i): [string, number] => [id + '.l' + i, c]), [id + '.cur', st.cur], [id + '.on', st.on], [id + '.two', st.two]];
/** Het scherm als uitkomst: per vakje een lettercode, en of het aan staat. */
export function lcdLeds(id: string, st: LcdState): Leds {
  const out: Leds = { ['~' + id + '.on']: st.on };
  /* Op één regel laat het scherm de tweede regel leeg, ook als daar letters in het geheugen staan. */
  st.chars.forEach((c, i) => { out['~' + id + '.' + i] = i >= 16 && !st.two ? 32 : c; });
  return out;
}

/** Een brede chip (600 mil) staat met zijn pootjes in kolom c en g in plaats van e en f. */
export const isWide = (type: ChipType): boolean => 'wide' in CHIPS[type];
/** Pootjes die los kunnen staan: dan mag een andere chip hetzelfde draadje gebruiken, maar nooit tegelijk. */
export function busPins(type: ChipType): number[] {
  const def = CHIPS[type];
  if ('bus' in def) return [...def.bus.a, ...def.bus.b];
  if ('sram' in def) return def.sram.io;
  return [];
}

/** Alle pootjes van een chip die een signaal afgeven. */
export function outPins(type: ChipType): number[] {
  const def = CHIPS[type];
  if ('outs' in def) return Object.keys(def.outs).map(Number);
  if ('adder' in def) return [...def.adder.s, def.adder.cout];
  if ('flops' in def) return def.flops.flatMap((f) => [f.q, f.nq]);
  if ('counter' in def) return [...def.counter.q, def.counter.rco];
  if ('updown' in def) return [...def.updown.q, def.updown.carry, def.updown.borrow];
  if ('decoder' in def) return Object.values(def.decoder.seg);
  if ('outputs' in def) return [...def.outputs, def.co];
  if ('mux' in def) return def.mux.y;
  if ('dec3' in def) return def.dec3.y;
  if ('enc' in def) return [...def.enc.a, def.enc.gs, def.enc.eo];
  if ('lcd' in def) return [];
  if ('cmp' in def) return def.cmp.map((c) => c.out);
  if ('bus' in def || 'sram' in def) return busPins(type);
  return [def.timer.out];
}

/* ---------- Onderdelen maken (korte schrijfwijze voor de lessen) ---------- */
export const W = (from: string, to: string, color?: string): Wire => ({ t: 'wire', from, to, color });
/** Een ingangsdraadje dat de leerling in plus of min steekt. */
export const TG = (from: string, id: string, side: Side): Wire => ({ t: 'wire', from, toggle: id, hi: side + '+', lo: side + '-' });
export const R = (from: string, to: string, ohm: number): Res => ({ t: 'res', from, to, ohm });
export const LED = (a: string, k: string, color: LedColor, id: string, label?: string): Led => ({ t: 'led', a, k, color, id, label });
export const BTN = (row: number, id: string): Btn => ({ t: 'btn', row, id });
export const NPN = (col: string, row: number): Npn => ({ t: 'npn', col, row });
export const POT = (col: string, row: number, id: string): Pot => ({ t: 'pot', col, row, id });
/** De draaiknop: 10k, en de loper op 40% (laag) of 60% (hoog) van onder naar boven. */
export const POT_OHM = 10_000, POT_LOW = 0.4, POT_HIGH = 0.6;
export const CHIP = (type: ChipType, row: number, id: string, board?: number): Chip => ({ t: 'chip', type, row, id, ...(board && board > 1 ? { board } : {}) });
export const PWR = (side: Side): Power => ({ t: 'power', side });
export const CAP = (plus: string, min: string, uf: number): Cap => ({ t: 'cap', plus, min, uf });
export const LDR = (from: string, to: string): Ldr => ({ t: 'ldr', from, to });
export const SEG = (row: number, id: string, board?: number): Seg => ({ t: 'seg', row, id, ...(board && board > 1 ? { board } : {}) });
export const BUZ = (plus: string, min: string, id: string): Buzzer => ({ t: 'buzzer', plus, min, id });

/* ---------- Gaatjes en pootjes ---------- */
const LEFT = 'abcde';
const COLS = 'abcdefghij';
export const ROWS = 30;

/** Wat voor een gaatje komt om het bord aan te wijzen: niets op het eerste bord, '2:' op het tweede. */
export const onBoard = (board: number | undefined, hole: string): string => (board && board > 1 ? board + ':' + hole : hole);

const parsed = new Map<string, Hole>();
/** 'a5' is kolom a, rij 5. 'L+' is de linker plus-rij; 'L+:12' kiest het gaatje bij rij 12. '2:a5' zit op het tweede bord. */
export function parseHole(h: string, partnerRow?: number): Hole {
  const memo = h + '@' + (partnerRow ?? '');
  const seen = parsed.get(memo);
  if (seen) return seen;
  const b = /^(\d+):(.+)$/.exec(h), board = b ? +b[1] : 1, rest = b ? b[2] : h, pre = board > 1 ? board + ':' : '';
  let out: Hole | null = null;
  let m = /^([a-j])(\d+)$/.exec(rest);
  if (m) { const row = +m[2]; out = { col: m[1], row, net: pre + 'r' + row + (LEFT.includes(m[1]) ? 'L' : 'R'), key: pre + rest, board }; }
  m = /^([LR][+-])(?::(\d+))?$/.exec(rest);
  if (m) { const row = m[2] ? +m[2] : partnerRow ?? 1; out = { col: m[1], row, net: pre + m[1], key: pre + m[1] + ':' + row, rail: true, board }; }
  if (!out || board < 1) throw new Error('Onbekend gat: ' + h);
  parsed.set(memo, out);
  return out;
}

/** Pin 1 zit linksboven; daarna tegen de klok in. De hoogste pin zit dus tegenover pin 1. */
export function pinHole(chip: Chip, n: number): string {
  const N = CHIPS[chip.type].pins, half = N / 2;
  if (n < 1 || n > N) throw new Error('Pin bestaat niet: ' + n);
  if (isSip(chip.type)) return onBoard(chip.board, 'a' + (chip.row + n - 1));
  const [l, r] = isWide(chip.type) ? ['c', 'g'] : ['e', 'f'];
  return onBoard(chip.board, n <= half ? l + (chip.row + n - 1) : r + (chip.row + (N - n)));
}

/** Alle aansluitpunten van een onderdeel, in vaste volgorde. */
export function terminals(p: Part, state: State = {}): Hole[] {
  switch (p.t) {
    case 'wire': {
      const to = p.toggle ? (state[p.toggle] ? p.hi! : p.lo!) : p.to!;
      const b = parseHole(to, parseHole(p.from).row);
      return [parseHole(p.from, b.row), b];
    }
    case 'res': { const b = parseHole(p.to); const a = parseHole(p.from, b.row); return [a, parseHole(p.to, a.row)]; }
    case 'led': { const a = parseHole(p.a); return [a, parseHole(p.k, a.row)]; }
    case 'btn': return ['e' + p.row, 'f' + p.row, 'e' + (p.row + 2), 'f' + (p.row + 2)].map((h) => parseHole(onBoard(p.board, h)));
    case 'npn': case 'pot': return [0, 1, 2].map((i) => parseHole(onBoard(p.board, p.col + (p.row + i))));
    case 'chip': { const out: Hole[] = []; for (let n = 1; n <= CHIPS[p.type].pins; n++) out.push(parseHole(pinHole(p, n))); return out; }
    case 'power': return [parseHole(p.side + '+:1'), parseHole(p.side + '-:1')];
    case 'cap': case 'buzzer': { const a = parseHole(p.plus); return [a, parseHole(p.min, a.row)]; }
    case 'ldr': { const a = parseHole(p.from); return [a, parseHole(p.to, a.row)]; }
    case 'seg': return Array.from({ length: 10 }, (_, i) => parseHole(segHole(p, i + 1)));
  }
}

/** Het gaatje van een pootje van het cijferschermpje. */
export function segHole(p: Seg, n: number): string {
  return onBoard(p.board, n <= 5 ? 'c' + (p.row + n - 1) : 'g' + (p.row + 10 - n));
}

/** Alles wat licht geeft of geluid maakt: gewone lampjes, elk segment van een cijferschermpje en zoemers. a is plus, k is min. */
export interface Lamp { id: string; a: Hole; k: Hole; part: Led | Seg | Buzzer }
export function lamps(parts: Part[]): Lamp[] {
  return parts.flatMap((p): Lamp[] => {
    if (p.t === 'led' || p.t === 'buzzer') { const [a, k] = terminals(p); return [{ id: p.id, a, k, part: p }]; }
    if (p.t === 'seg') return SEGMENTS.map((s) => ({ id: p.id + '.' + s, a: parseHole(segHole(p, SEG_PINS[s])), k: parseHole(segHole(p, 3)), part: p }));
    return [];
  });
}

export const allParts = (c: Circuit): Part[] => c.steps.flatMap((s) => s.add);

/* ---------- Netten: wat zit elektrisch aan elkaar vast ---------- */
export interface Nets { net: (hole: string) => string; find: (net: string) => string; chips: Record<string, Chip> }

export function buildNets(c: Circuit, state: State = {}): Nets {
  const parent: Record<string, string> = {};
  const find = (x: string): string => { if (!(x in parent)) parent[x] = x; while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const union = (a: string, b: string) => { parent[find(a)] = find(b); };
  const chips: Record<string, Chip> = {};
  for (const p of allParts(c)) {
    if (p.t === 'wire') { const [a, b] = terminals(p, state); union(a.net, b.net); }
    if (p.t === 'chip') chips[p.id] = p;
    if (p.t === 'seg') union(parseHole(segHole(p, 3)).net, parseHole(segHole(p, 8)).net);
    if (p.t === 'btn') {
      /* De pootjes tegenover elkaar zitten altijd aan elkaar; drukken verbindt de twee rijen. */
      const [e0, f0, e2, f2] = terminals(p).map((h) => h.net);
      union(e0, f0); union(e2, f2);
      if (state[p.id]) union(e0, e2);
    }
  }
  const net = (h: string): string => {
    const m = /^@(\w+)\.(\d+)$/.exec(h);
    return find(parseHole(m ? pinHole(chips[m[1]], +m[2]) : h).net);
  };
  return { net, find, chips };
}

/* ---------- Simulatie uit de bedrading, voor lessen met chips ---------- */
/** Zoveel tikken houdt een vol emmertje (condensator van 10 µF of meer) een transistor nog open. */
export const BUCKET_TICKS = 3;
export interface Settled { leds: Leds; mem: Mem }

/**
 * Rekent uit welke lampjes branden, alleen op basis van de bedrading.
 * mem is wat de schakeling van de vorige stand onthoudt; geef het terug bij de volgende aanroep.
 */
export function settle(c: Circuit, state: State = {}, mem: Mem = {}): Settled {
  const N = buildNets(c, state), parts = allParts(c);
  const supply = parts.find((p): p is Power => p.t === 'power');
  if (!supply) throw new Error('Geen voeding');
  if (state[POWER_OFF]) {
    /* Zonder stroom gaat alles uit. Alleen een geheugen dat blijft houdt zijn getallen vast. */
    const keep = new Set(parts.filter((p): p is Chip => p.t === 'chip' && 'sram' in CHIPS[p.type] && !!(CHIPS[p.type] as SramDef).sram.keeps).map((p) => p.id + '.m'));
    const leds: Leds = {};
    for (const l of lamps(parts)) leds[l.id] = 0;
    for (const p of parts) if (p.t === 'chip' && 'lcd' in CHIPS[p.type]) Object.assign(leds, lcdLeds(p.id, LCD_START()));
    return { leds, mem: Object.fromEntries(Object.entries(mem).filter(([k]) => [...keep].some((x) => k.startsWith(x)))) };
  }
  const hiNet = N.net(supply.side + '+'), loNet = N.net(supply.side + '-');
  type Driver = { chip: Chip; pin: number };
  const pinNets = new Map<string, string>();
  const netOf = (chip: Chip, p: number): string => {
    const k = chip.id + '.' + p;
    let n = pinNets.get(k);
    if (n === undefined) { n = N.net(pinHole(chip, p)); pinNets.set(k, n); }
    return n;
  };
  /* Op een net mag één gewone uitgang zitten, of meer uitgangen die los kunnen (poortje, geheugenchip). */
  const drivers: Record<string, Driver[]> = {};
  /* Een vergelijker (LM393) heeft een open uitgang: hij trekt alleen naar min. Hoog wordt hij pas door een stroomrem naar plus. */
  const loose = (d: Driver): boolean => busPins(d.chip.type).includes(d.pin) || 'cmp' in CHIPS[d.chip.type];
  const srams: Chip[] = [];
  for (const chip of Object.values(N.chips)) {
    const def = CHIPS[chip.type];
    if (netOf(chip, def.vcc) !== hiNet || netOf(chip, def.gnd) !== loNet) throw new Error(chip.id + ' heeft geen voeding');
    if ('sram' in def) srams.push(chip);
    /* Een 74HC245 met pootje 1 vast aan plus of min stuurt maar naar één kant. De andere kant is dan alleen ingang. */
    const oneWay = 'bus' in def && def.bus.dir ? (netOf(chip, def.bus.dir) === hiNet ? def.bus.a : netOf(chip, def.bus.dir) === loNet ? def.bus.b : []) : [];
    for (const pin of outPins(chip.type)) {
      if (oneWay.includes(pin)) continue;
      const n = netOf(chip, pin), d = { chip, pin }, list = (drivers[n] ??= []);
      if (list.length && (!loose(d) || list.some((x) => !loose(x)))) throw new Error('Twee uitgangen op één net: ' + list[0].chip.id + '.' + list[0].pin + ' en ' + chip.id + '.' + pin);
      list.push(d);
    }
  }
  const behindMap = new Map<string, string[]>();
  const divider = new Map<string, { to: string; ohms: number; sensor: boolean }[]>();
  for (const p of parts) {
    if (p.t !== 'res' && p.t !== 'ldr') continue;
    const [x, y] = terminals(p).map((t) => N.find(t.net));
    const ohms = p.t === 'res' ? p.ohm : state.N ? 1_000_000 : 5_000;
    for (const [from,to] of [[x,y],[y,x]]) divider.set(from, [...(divider.get(from) ?? []), {to, ohms, sensor: p.t === 'ldr'}]);
    if (p.t === 'res') { behindMap.set(x, [...(behindMap.get(x) ?? []), y]); behindMap.set(y, [...(behindMap.get(y) ?? []), x]); }
  }
  const behind = (n: string): string[] => behindMap.get(n) ?? [];
  /* Spanningen voor de vergelijker: stroomremmen, lichtsensors en de twee helften van een draaiknop als geleiders. */
  const ohmEdges = new Map<string, { to: string; g: number }[]>();
  const addOhm = (a: string, b: string, ohms: number): void => { if (a === b) return; for (const [x, y] of [[a, b], [b, a]]) ohmEdges.set(x, [...(ohmEdges.get(x) ?? []), { to: y, g: 1 / ohms }]); };
  for (const p of parts) {
    if (p.t === 'res' || p.t === 'ldr') { const [x, y] = terminals(p).map((t) => N.find(t.net)); addOhm(x, y, p.t === 'res' ? p.ohm : state.N ? 1_000_000 : 5_000); }
    if (p.t === 'pot') { const [top, w, bottom] = terminals(p).map((t) => N.find(t.net)), f = state[p.id] ? POT_HIGH : POT_LOW; addOhm(top, w, POT_OHM * (1 - f)); addOhm(w, bottom, POT_OHM * f); }
  }
  /** De spanning op een net (0 tot 5 volt): vast als er een sterk signaal op staat, anders uitgerekend over de weerstanden. */
  const netVolt = (n: string): number | null => {
    const fixed = (m: string): number | null => { const v = strong(m); return v === null ? null : v * 5; };
    if (fixed(n) !== null) return fixed(n);
    const free = [n], idx = new Map([[n, 0]]);
    for (let i = 0; i < free.length; i++) for (const e of ohmEdges.get(free[i]) ?? []) if (fixed(e.to) === null && !idx.has(e.to)) { idx.set(e.to, free.length); free.push(e.to); }
    const v = free.map(() => 0);
    if (!free.some((m) => (ohmEdges.get(m) ?? []).some((e) => fixed(e.to) !== null))) return null;
    for (let it = 0; it < 400; it++) free.forEach((m, i) => { let g = 0, gv = 0; for (const e of ohmEdges.get(m) ?? []) { const f = fixed(e.to); g += e.g; gv += e.g * (f ?? v[idx.get(e.to)!]); } v[i] = g ? gv / g : 0; });
    return v[0];
  };
  const volt = (chip: Chip, p: number): number => { const v = netVolt(netOf(chip, p)); if (v === null) { if (!strict) return 0; throw new Error(chip.id + ' pin ' + p + ' zweeft'); } return v; };
  const val: Mem = { ...mem }, key = (d: Driver) => d.chip.id + '.' + d.pin;
  /* Een transistor die openstaat trekt zijn collector naar de emitter. low bevat die collectors. */
  const transistors = parts.filter((p): p is Npn => p.t === 'npn').map((p) => terminals(p).map((t) => N.find(t.net)));
  const low = new Set<string>();
  /*
   * Welke transistors openstaan, onthouden tussen twee standen (mem 'npn.<nummer>'). Zo houden twee stroomdeurtjes
   * die elkaar vasthouden (een latch) hun stand, net als op het echte bord.
   */
  const open = transistors.map((_, i) => mem['npn.' + i] === 1);
  const pullLow = (): void => { low.clear(); transistors.forEach(([c], i) => { if (open[i]) low.add(c); }); };
  pullLow();
  /** Staat deze uitgang aan? Een gewone uitgang altijd; een poortje of geheugenchip alleen als hij open staat. */
  const active = (d: Driver): boolean => {
    const def = CHIPS[d.chip.type];
    if ('bus' in def) { const b = def.bus; if (pin(d.chip, b.oe)) return false; return pin(d.chip, b.dir) ? b.b.includes(d.pin) : b.a.includes(d.pin); }
    if ('sram' in def) { const m = def.sram; return selected((p) => pin(d.chip, p), m) && !pin(d.chip, m.oe) && !!pin(d.chip, m.we); }
    if ('cmp' in def) { const c = def.cmp.find((x) => x.out === d.pin)!; return volt(d.chip, c.plus) <= volt(d.chip, c.minus); }
    return true;
  };
  const driving = (n: string): Driver | undefined => {
    const list = drivers[n];
    if (!list) return undefined;
    if (list.length === 1 && !loose(list[0])) return list[0];
    const on = list.filter(active);
    /* Tijdens het rekenen kan een poortwachter nog even achterlopen. Pas als alles stilstaat telt een botsing. */
    if (on.length > 1 && strict) throw new Error('Twee uitgangen tegelijk aan op één net: ' + on.map((d) => d.chip.id).join(' en '));
    return on[0];
  };
  let strict = true;
  const strong = (n: string): number | null => { if (n === hiNet) return 1; if (n === loNet || low.has(n)) return 0; const d = driving(n); return d ? val[key(d)] ?? 1 : null; };
  /** Een sterk signaal, of anders het signaal dat via weerstanden binnenkomt (tot drie weerstanden ver). */
  const plain = (n: string, depth = 3, seen: Set<string> = new Set()): number | null => {
    const s = strong(n);
    if (s !== null || !depth) return s;
    seen.add(n);
    for (const other of behind(n)) { if (seen.has(other)) continue; const v = value(other, depth - 1, seen); if (v !== null) return v; }
    return null;
  };
  /** Een emmertje dat nergens anders stroom krijgt, geeft nog even 1 zolang het niet leeg is. Zie BUCKET_TICKS. */
  const value = (n: string, depth = 3, seen: Set<string> = new Set()): number | null => {
    const v = plain(n, depth, seen);
    return v === null && buckets.has(n) ? ((val['cap.' + n] ?? 0) > 0 ? 1 : 0) : v;
  };
  /** Nachtlampje: modelleer licht en donker aan een spanningsdeler, niet de analoge helderheid.
      De ingang geleidt vanaf ongeveer 0,6 V bij de lesvoeding van 5 V. */
  const baseValue = (n: string): number | null => {
    const edges = divider.get(n) ?? [];
    const direct = strong(n);
    if (direct !== null || !edges.some(edge => edge.sensor)) return direct ?? value(n);
    let sum = 0, weighted = 0;
    for (const edge of edges) {
      const v = strong(edge.to);
      if (v !== null) { sum += 1 / edge.ohms; weighted += v / edge.ohms; }
    }
    return sum > 0 ? +(weighted / sum >= 0.6 / 5) : value(n);
  };
  const pin = (chip: Chip, p: number): number => { const v = value(netOf(chip, p)); if (v === null) { if (!strict) return 0; throw new Error(chip.id + ' pin ' + p + ' zweeft'); } return v; };
  /* Een tikker met een keramisch condensatortje op de drempel is de snelle tikker. */
  const caps = parts.filter((p): p is Cap => p.t === 'cap').map((p) => ({ uf: p.uf, nets: terminals(p).map((t) => N.find(t.net)) }));
  /*
   * Het lekkende emmertje: een grote condensator met één poot op min en de andere op een net zonder uitgang van een chip.
   * Krijgt het net via stroomremmen een 1, dan loopt het emmertje vol. Daarna houdt het net nog BUCKET_TICKS tikken een 1 vast,
   * en bij elke tik van de tikker lekt er een stukje weg. Zo rekent Schakel na dat het lampje even blijft nabranden.
   */
  const buckets = new Set(caps.filter((k) => k.uf >= 10 && k.nets.includes(loNet)).map((k) => k.nets.find((x) => x !== loNet)).filter((x): x is string => !!x && x !== hiNet && !drivers[x]));
  /*
   * Een omkeerder met drempel (74HC14) met een groot emmertje op zijn ingang en een stroomrem van zijn uitgang terug
   * naar die ingang is ook een tikker: het emmertje loopt vol en leeg en de omkeerder klapt telkens om. Net als bij de
   * NE555 rekent Schakel de tik niet stap voor stap na, maar volgt de uitgang de tikker.
   */
  const resNets = parts.filter((p): p is Res => p.t === 'res').map((r) => terminals(r).map((t) => N.find(t.net)));
  const rcTicker = new Set(Object.values(N.chips).flatMap((chip) => {
    const def = CHIPS[chip.type];
    if (chip.type !== '74HC14' || !('outs' in def)) return [];
    return Object.entries(def.outs).filter(([out, [inp]]) => {
      const i = netOf(chip, inp), o = netOf(chip, +out);
      return caps.some((k) => k.uf >= 10 && k.nets.includes(i) && k.nets.includes(loNet)) && resNets.some((r) => r.includes(i) && r.includes(o));
    }).map(([out]) => chip.id + '.' + out);
  }));
  const fastTimer = new Set(Object.values(N.chips).filter((chip) => {
    const def = CHIPS[chip.type];
    return 'timer' in def && caps.some((k) => k.uf < 1 && k.nets.includes(netOf(chip, def.timer.threshold)));
  }).map((chip) => chip.id));
  const inputsOf = (d: Driver): number[] => {
    const def = CHIPS[d.chip.type];
    if ('outs' in def) return def.outs[d.pin];
    if ('adder' in def) return [...def.adder.a, ...def.adder.b, def.adder.cin];
    if ('flops' in def) { const f = def.flops.find((x) => x.q === d.pin || x.nq === d.pin)!; return [f.clr, f.d, f.clk, f.pre]; }
    if ('counter' in def) { const c = def.counter; return [c.clk, c.clr, c.load, ...c.data, ...c.en]; }
    if ('updown' in def) { const u = def.updown; return [u.up, u.down, u.load, u.clr, ...u.data]; }
    if ('decoder' in def) return [...def.decoder.in, def.decoder.lt, def.decoder.bi, def.decoder.le];
    if ('outputs' in def) return [13,14,15];
    if ('mux' in def) { const m = def.mux, i = m.y.indexOf(d.pin); return [m.s, m.e, m.a[i], m.b[i]]; }
    if ('dec3' in def) return [...def.dec3.a, ...def.dec3.e];
    if ('enc' in def) return [...def.enc.i, def.enc.ei];
    if ('bus' in def) { const b = def.bus, i = b.b.indexOf(d.pin); return [b.dir, b.oe, i >= 0 ? b.a[i] : b.b[b.a.indexOf(d.pin)]]; }
    if ('sram' in def) { const m = def.sram; return [...m.a, m.ce, ...(m.ce2 === undefined ? [] : [m.ce2]), m.oe, m.we]; }
    if ('lcd' in def || 'cmp' in def) return [];
    return [def.timer.reset];
  };
  /* Alleen de uitgangen die een lampje beïnvloeden doen mee. Ongebruikte poorten mogen zweven. */
  const needed: Driver[] = [], seen = new Set<string>();
  const need = (n: string): void => {
    for (const m of [n, ...behind(n)]) for (const d of drivers[m] ?? []) {
      if (seen.has(key(d))) continue;
      seen.add(key(d)); needed.push(d);
      for (const p of inputsOf(d)) need(netOf(d.chip, p));
    }
  };
  const lit = lamps(parts);
  for (const l of lit) for (const t of [l.a, l.k]) need(N.find(t.net));
  /* Ook wat een transistor aanstuurt kan van een chip komen. */
  for (const [, b] of transistors) need(b);
  /* Een lettervenster heeft geen uitgangen, maar luistert wel: wat op zijn pootjes staat moet uitgerekend worden. */
  const lcds = Object.values(N.chips).filter((c) => 'lcd' in CHIPS[c.type]);
  for (const c of lcds) { const m = (CHIPS[c.type] as LcdDef).lcd; for (const p of [m.rs, m.e, ...m.d]) need(netOf(c, p)); }

  const bits = (ps: number[], get: (p: number) => number) => ps.reduce((sum, p, b) => sum + (get(p) << b), 0);
  /** De stand van een op-en-af-teller. Wissen en laden werken meteen, zonder tik. */
  const upDown = (chip: Chip, u: UpDownDef['updown']): number =>
    pin(chip, u.clr) ? 0 : !pin(chip, u.load) ? bits(u.data, (p) => pin(chip, p)) : bits(u.q, (q) => val[chip.id + '.' + q] ?? 0);
  /** De plek in de geheugenchip die de adrespootjes nu aanwijzen. */
  const address = (chip: Chip, m: SramDef['sram']): number => bits(m.a, (p) => pin(chip, p));
  const evaluate = (d: Driver): number => {
    const def = CHIPS[d.chip.type];
    if ('mux' in def) { const m = def.mux, i = m.y.indexOf(d.pin); return pin(d.chip, m.e) ? 0 : pin(d.chip, m.s) ? pin(d.chip, m.b[i]) : pin(d.chip, m.a[i]); }
    if ('enc' in def) {
      const m = def.enc;
      if (pin(d.chip, m.ei)) return 1;
      let k = -1;
      m.i.forEach((p, n) => { if (!pin(d.chip, p)) k = n; });
      if (d.pin === m.gs) return k < 0 ? 1 : 0;
      if (d.pin === m.eo) return k < 0 ? 0 : 1;
      return k < 0 ? 1 : (k >> m.a.indexOf(d.pin)) & 1 ? 0 : 1;
    }
    if ('dec3' in def) { const m = def.dec3, on = !pin(d.chip, m.e[0]) && !pin(d.chip, m.e[1]) && pin(d.chip, m.e[2]); return on && m.y[bits(m.a, (p) => pin(d.chip, p))] === d.pin ? 0 : 1; }
    if ('bus' in def) { const b = def.bus, i = b.b.indexOf(d.pin); return pin(d.chip, i >= 0 ? b.a[i] : b.b[b.a.indexOf(d.pin)]); }
    if ('sram' in def) { const m = def.sram; return ((val[d.chip.id + '.m' + address(d.chip, m)] ?? 0) >> m.io.indexOf(d.pin)) & 1; }
    if ('outs' in def) { if (rcTicker.has(key(d))) return state.tick ? 1 : 0; const ins = def.outs[d.pin]; return def.fn(pin(d.chip, ins[0]), pin(d.chip, ins[1])); }
    if ('adder' in def) {
      const ad = def.adder; let a = 0, b = 0;
      ad.a.forEach((p, i) => { a += pin(d.chip, p) << i; }); ad.b.forEach((p, i) => { b += pin(d.chip, p) << i; });
      const sum = a + b + pin(d.chip, ad.cin), i = ad.s.indexOf(d.pin);
      return i >= 0 ? (sum >> i) & 1 : (sum >> 4) & 1;
    }
    /* Uitgang CO (pootje 12) is hoog bij 0 tot en met 4 en laag bij 5 tot en met 9: zo tikt hij een volgende teller één keer per tien. */
    if ('outputs' in def) { const n = val[d.chip.id + '.count'] ?? 0; return d.pin === def.co ? Number(n < 5) : Number(def.outputs[n] === d.pin); }
    if ('timer' in def) return pin(d.chip, def.timer.reset) && (fastTimer.has(d.chip.id) ? state.fast : state.tick) ? 1 : 0;
    if ('counter' in def) {
      const c = def.counter, q = (p: number): number => (pin(d.chip, c.clr) ? val[d.chip.id + '.' + p] ?? 0 : 0);
      /* RCO (pootje 15) is hoog als de teller op 15 staat en ENT (pootje 10) hoog is: dan kan de volgende teller meetellen. */
      return d.pin === c.rco ? Number(c.q.every((p) => q(p)) && !!pin(d.chip, c.en[1])) : q(d.pin);
    }
    if ('updown' in def) {
      const u = def.updown, n = upDown(d.chip, u), i = u.q.indexOf(d.pin);
      if (i >= 0) return (n >> i) & 1;
      if (d.pin === u.carry) return n === u.max && !pin(d.chip, u.up) ? 0 : 1;
      return n === 0 && !pin(d.chip, u.down) ? 0 : 1;
    }
    if ('decoder' in def) {
      const dc = def.decoder, seg = Object.keys(dc.seg).find((s) => dc.seg[s] === d.pin)!;
      if (!pin(d.chip, dc.lt)) return 1;
      if (!pin(d.chip, dc.bi)) return 0;
      if (pin(d.chip, dc.le)) return val[key(d)] ?? 0;
      const n = dc.in.reduce((sum, p, i) => sum + (pin(d.chip, p) << i), 0);
      return (DIGITS[n] ?? '').includes(seg) ? 1 : 0;
    }
    if ('lcd' in def) return 0;
    if ('cmp' in def) { const c = def.cmp.find((x) => x.out === d.pin)!; return volt(d.chip, c.plus) > volt(d.chip, c.minus) ? 1 : 0; }
    const f = def.flops.find((x) => x.q === d.pin || x.nq === d.pin)!;
    return val[key(d)] ?? (d.pin === f.q ? 0 : 1);
  };
  const relax = (): void => {
    strict = false;
    try { settleNets(); } finally { strict = true; }
    /* Nu alles stilstaat: zweeft er echt iets, of staan er echt twee uitgangen tegelijk aan? */
    for (const d of needed) if (!loose(d) || active(d)) evaluate(d);
    for (const n of Object.keys(drivers)) if (drivers[n].some(loose)) driving(n);
  };
  const settleNets = (): void => {
    for (let i = 0; i < 400; i++) {
      let changed = false;
      for (const d of needed) { if (loose(d) && !active(d)) continue; const v = evaluate(d); if (val[key(d)] !== v) { val[key(d)] = v; changed = true; } }
      /*
       * Meer transistors kunnen dezelfde collector hebben: één open transistor is genoeg. Zet telkens één transistor om
       * en kijk dan opnieuw, zoals op het echte bord altijd één deurtje net iets eerder is. Anders blijven twee
       * deurtjes die elkaar vasthouden eeuwig samen omklappen.
       */
      const flip = transistors.findIndex(([, b, e], i) => (baseValue(b) === 1 && strong(e) === 0) !== open[i]);
      if (flip >= 0) { open[flip] = !open[flip]; pullLow(); changed = true; }
      if (changed) continue;
      /*
       * Een geheugenchip schrijft zolang ce en we laag zijn: het getal op de io-pootjes gaat in de aangewezen plek.
       * Dat gebeurt pas als de rest stilstaat, zodat een poortwachter die nog achterloopt geen verkeerde plek beschrijft.
       */
      for (const chip of srams) {
        const m = (CHIPS[chip.type] as SramDef).sram;
        if (!selected((p) => pin(chip, p), m) || pin(chip, m.we)) continue;
        /* Een EEPROM schrijft alleen als oe hoog is. Met oe laag zet hij juist zijn eigen getal op de bus. */
        if (m.keeps && !pin(chip, m.oe)) continue;
        const k = chip.id + '.m' + address(chip, m), v = bits(m.io, (p) => pin(chip, p));
        if (val[k] !== v) { val[k] = v; changed = true; }
      }
      if (!changed) return;
    }
    throw new Error('De schakeling komt niet tot rust');
  };

  /*
   * Onderdelen met geheugen kijken alleen als hun klok van 0 naar 1 gaat. Ze kijken allemaal op hetzelfde moment:
   * eerst lezen ze hun ingangen, daarna veranderen ze samen. Verandert daardoor een andere klok, dan volgt er een
   * nieuwe ronde, net zoals een teller zijn buurman laat tellen.
   */
  type Update = [string, number];
  const looks: (() => Update[])[] = [], done = new Set<string>();
  for (const d of needed) {
    const def = CHIPS[d.chip.type], chip = d.chip;
    if ('flops' in def) {
      const i = def.flops.findIndex((x) => x.q === d.pin || x.nq === d.pin), f = def.flops[i], id = chip.id + '.clk' + i;
      if (done.has(id)) continue;
      done.add(id);
      looks.push(() => {
        const clk = pin(chip, f.clk), before = val[id] ?? clk;
        let q = val[chip.id + '.' + f.q] ?? 0;
        if (!pin(chip, f.pre)) q = 1; else if (!pin(chip, f.clr)) q = 0; else if (!before && clk) q = pin(chip, f.d);
        /* Zijn PRE en CLR allebei laag, dan zijn Q en niet-Q op een echte 74HC74 allebei hoog. */
        const both = !pin(chip, f.pre) && !pin(chip, f.clr);
        return [[chip.id + '.' + f.q, q], [chip.id + '.' + f.nq, both || !q ? 1 : 0], [id, clk]];
      });
    } else if ('counter' in def) {
      const c = def.counter, id = chip.id + '.cnt';
      if (done.has(id)) continue;
      done.add(id);
      looks.push(() => {
        const clk = pin(chip, c.clk), before = val[id] ?? clk;
        let n = bits(c.q, (q) => val[chip.id + '.' + q] ?? 0);
        if (!pin(chip, c.clr)) n = 0;
        else if (!before && clk) n = !pin(chip, c.load) ? bits(c.data, (p) => pin(chip, p)) : c.en.every((p) => pin(chip, p)) ? (n + 1) & 15 : n;
        return [...c.q.map((q, b): Update => [chip.id + '.' + q, (n >> b) & 1]), [id, clk]];
      });
    } else if ('updown' in def) {
      const u = def.updown, id = chip.id + '.ud';
      if (done.has(id)) continue;
      done.add(id);
      looks.push(() => {
        const up = pin(chip, u.up), down = pin(chip, u.down), upBefore = val[id + 'u'] ?? up, downBefore = val[id + 'd'] ?? down;
        let n = upDown(chip, u);
        if (!pin(chip, u.clr) && pin(chip, u.load)) {
          if (!upBefore && up && down) n = n >= u.max ? 0 : n + 1;
          else if (!downBefore && down && up) n = n === 0 ? u.max : n - 1;
        }
        return [...u.q.map((q, b): Update => [chip.id + '.' + q, (n >> b) & 1]), [id + 'u', up], [id + 'd', down]];
      });
    } else if ('outputs' in def) {
      const id = chip.id + '.clock';
      if (done.has(id)) continue;
      done.add(id);
      looks.push(() => {
        const clk = pin(chip, 14), before = val[id] ?? clk, count = val[chip.id + '.count'] ?? 0;
        return [[chip.id + '.count', pin(chip, 15) ? 0 : !before && clk && !pin(chip, 13) ? (count + 1) % 10 : count], [id, clk]];
      });
    }
  }
  /* Het lettervenster leest bij de daling van e: een letter (rs hoog) of een commando (rs laag). */
  for (const c of lcds) {
    const m = (CHIPS[c.type] as LcdDef).lcd;
    looks.push(() => {
      const e = pin(c, m.e), before = val[c.id + '.e'] ?? e, ups: Update[] = [[c.id + '.e', e]];
      if (before && !e) ups.push(...lcdStore(c.id, lcdApply(lcdRead(val, c.id), pin(c, m.rs), bits(m.d, (p) => pin(c, p)))));
      return ups;
    });
  }
  for (let round = 0; ; round++) {
    relax();
    if (!looks.length) break;
    if (round > 300) throw new Error('De schakeling komt niet tot rust');
    const updates = looks.flatMap((look) => look());
    let changed = false;
    for (const [k, v] of updates) if (val[k] !== v) { val[k] = v; changed = true; }
    if (!changed) break;
  }
  if (buckets.size) {
    /* Na het rekenen: vult een emmertje zich, of lekt het een stukje weg bij een nieuwe tik? */
    const rising = !!state.tick && !val['cap.tick'];
    let changed = false;
    for (const n of buckets) {
      const now = val['cap.' + n] ?? 0, next = plain(n) === 1 ? BUCKET_TICKS : rising ? Math.max(0, now - 1) : now;
      if (next !== now) { val['cap.' + n] = next; changed = true; }
    }
    val['cap.tick'] = state.tick ? 1 : 0;
    if (changed) relax();
  }
  const out: Leds = {};
  for (const l of lit) out[l.id] = value(N.find(l.a.net)) === 1 && value(N.find(l.k.net)) === 0 ? 1 : 0;
  for (const c of lcds) Object.assign(out, lcdLeds(c.id, lcdRead(val, c.id)));
  open.forEach((o, i) => { val['npn.' + i] = o ? 1 : 0; });
  return { leds: out, mem: val };
}
export const simulate = (c: Circuit, state: State = {}, mem: Mem = {}): Leds => settle(c, state, mem).leds;

/** De toon van een NE555 die vanzelf tikt, in hertz. r1 en r2 in ohm, het emmertje in microfarad. */
export const ne555Hz = (r1: number, r2: number, uf: number): number => 1.44 / ((r1 + 2 * r2) * uf * 1e-6);
/** De stroomrem tussen het bovenste en het middelste pootje van een draaiknop, laag of hoog gedraaid. */
export const potTop = (high: unknown): number => POT_OHM * (1 - (high ? POT_HIGH : POT_LOW));

/**
 * De toon van elke zoemer, in hertz. Een zoemer klinkt als hij tussen min en de uitgang van een snelle tikker zit
 * (een NE555 met een emmertje kleiner dan 1 µF), rechtstreeks of via één stroomrem. De toon volgt uit de stroomremmen
 * tussen plus en pootje 7 (R1) en tussen pootje 7 en 6 (R2), ook de helften van een draaiknop:
 * frequentie = 1,44 ÷ ((R1 + 2 × R2) × C).
 */
export function buzzerTones(c: Circuit, state: State = {}): Record<string, number> {
  const parts = allParts(c), supply = parts.find((p): p is Power => p.t === 'power'), out: Record<string, number> = {};
  if (!supply || state[POWER_OFF]) return out;
  const N = buildNets(c, state), hi = N.net(supply.side + '+'), lo = N.net(supply.side + '-');
  const ohms: { a: string; b: string; ohm: number }[] = [];
  for (const p of parts) {
    if (p.t === 'res') { const [a, b] = terminals(p).map((h) => N.find(h.net)); ohms.push({ a, b, ohm: p.ohm }); }
    if (p.t === 'pot') { const [top, w, bottom] = terminals(p).map((h) => N.find(h.net)), up = potTop(state[p.id]); ohms.push({ a: top, b: w, ohm: up }, { a: w, b: bottom, ohm: POT_OHM - up }); }
  }
  /** De stroomrem tussen twee netten: meer stroomremmen naast elkaar tellen samen. 0 als er geen tussen zit. */
  const between = (x: string, y: string): number => { const g = ohms.filter((o) => (o.a === x && o.b === y) || (o.a === y && o.b === x)).reduce((s, o) => s + 1 / o.ohm, 0); return g ? 1 / g : 0; };
  for (const z of parts) {
    if (z.t !== 'buzzer') continue;
    const [plus, min] = terminals(z).map((h) => N.find(h.net));
    if (min !== lo) continue;
    for (const chip of Object.values(N.chips)) {
      if (chip.type !== 'NE555') continue;
      const net = (n: number) => N.net(pinHole(chip, n)), o = net(3), dis = net(7), thr = net(6);
      if (net(8) !== hi || net(1) !== lo || net(4) !== hi || net(2) !== thr || (o !== plus && !between(o, plus))) continue;
      const uf = parts.filter((p): p is Cap => p.t === 'cap' && p.uf < 1).find((p) => { const n = terminals(p).map((h) => N.find(h.net)); return n.includes(thr) && n.includes(lo); })?.uf;
      const r1 = between(hi, dis), r2 = between(dis, thr);
      if (uf && r1 && r2) out[z.id] = ne555Hz(r1, r2, uf);
    }
  }
  return out;
}

/* ---------- Stroompad: de weg van plus, door een brandend lampje, naar min ---------- */
export interface FlowStep { from: Hole; to: Hole; part: Part | null }
export interface FlowPath { led: string; steps: FlowStep[] }

const order = (h: Hole): number => (h.rail ? h.row : COLS.indexOf(h.col));

export function flowPaths(c: Circuit, state: State, leds: Leds): FlowPath[] {
  const parts = allParts(c), supply = parts.find((p): p is Power => p.t === 'power');
  if (!supply) return [];
  const N = buildNets(c, state);
  const plusNet = N.net(supply.side + '+'), minNet = N.net(supply.side + '-');
  const holes = new Map<string, Hole>();
  const adj = new Map<string, { to: string; part: Part | null }[]>();
  const link = (a: Hole, b: Hole, part: Part | null) => {
    for (const h of [a, b]) { if (!holes.has(h.key)) { holes.set(h.key, h); adj.set(h.key, []); } }
    adj.get(a.key)!.push({ to: b.key, part }); adj.get(b.key)!.push({ to: a.key, part });
  };
  for (const p of parts) {
    const t = terminals(p, state);
    t.forEach((h) => { if (!holes.has(h.key)) { holes.set(h.key, h); adj.set(h.key, []); } });
    if (p.t === 'wire' || p.t === 'res') link(t[0], t[1], p);
    if (p.t === 'btn') { link(t[0], t[1], p); link(t[2], t[3], p); if (state[p.id]) { link(t[0], t[2], p); link(t[1], t[3], p); } }
    if (p.t === 'npn') link(t[0], t[2], p);
    if (p.t === 'pot') { link(t[0], t[1], p); link(t[1], t[2], p); }
    if (p.t === 'seg') { for (const l of lamps([p])) link(l.a, l.k, p); link(t[2], t[7], p); }
    if (p.t === 'chip') {
      for (const pin of outPins(p.type)) link(t[CHIPS[p.type].vcc - 1], t[pin - 1], p);
    }
  }
  /* Gaatjes op dezelfde strip zitten onder het bord aan elkaar. */
  const strips = new Map<string, Hole[]>();
  for (const h of holes.values()) { const list = strips.get(h.net) ?? []; list.push(h); strips.set(h.net, list); }
  for (const list of strips.values()) { list.sort((a, b) => order(a) - order(b)); for (let i = 0; i < list.length - 1; i++) link(list[i], list[i + 1], null); }

  const walk = (start: string, goal: string, avoid: string): FlowStep[] | null => {
    const prev = new Map<string, { from: string; part: Part | null }>(), queue = [start], seen = new Set([start]);
    while (queue.length) {
      const cur = queue.shift()!;
      if (cur === goal) {
        const steps: FlowStep[] = [];
        for (let k = goal; k !== start;) { const p = prev.get(k)!; steps.unshift({ from: holes.get(p.from)!, to: holes.get(k)!, part: p.part }); k = p.from; }
        return steps;
      }
      for (const e of adj.get(cur) ?? []) {
        if (seen.has(e.to) || (e.to !== goal && N.find(holes.get(e.to)!.net) === avoid)) continue;
        seen.add(e.to); prev.set(e.to, { from: cur, part: e.part }); queue.push(e.to);
      }
    }
    return null;
  };
  const [plus, min] = terminals(supply);
  const out: FlowPath[] = [];
  for (const l of lamps(parts)) {
    if (!leds[l.id]) continue;
    const up = walk(plus.key, l.a.key, minNet), down = walk(l.k.key, min.key, plusNet);
    if (up && down) out.push({ led: l.id, steps: [...up, { from: l.a, to: l.k, part: l.part }, ...down] });
  }
  return out;
}

/* ---------- Controle van een hele schakeling. Een lege lijst betekent: goed. ---------- */
const MAX_INPUTS = 12;
export function checkCircuit(c: Circuit): string[] {
  const errors: string[] = [], parts = allParts(c);
  if (!parts.length) return errors;
  const used = new Set<string>();
  const boards = c.boards ?? 1, railNets = (N: Nets, sign: '+' | '-') => Array.from({ length: boards }, (_, b) => ['L', 'R'].map((side) => N.net(onBoard(b + 1, side + sign)))).flat();
  for (const p of parts) for (const t of terminals(p)) {
    if (t.row < 1 || t.row > (c.rows ?? ROWS) || t.board > boards) errors.push('Gat buiten het bord: ' + t.key);
    if (used.has(t.key)) errors.push('Twee pootjes in gat ' + t.key);
    used.add(t.key);
  }
  if (c.tour) return errors;
  const ids = c.inputs.map((i) => i.id), runs: State[] = [];
  if (c.sequence) runs.push(...c.sequence);
  else if (c.cases) runs.push(...c.cases);
  else if (ids.length > MAX_INPUTS) errors.push('Te veel ingangen om elke stand na te rekenen: geef cases op');
  else for (let m = 0; m < 1 << ids.length; m++) { const st: State = {}; ids.forEach((id, i) => { st[id] = !!(m & (1 << i)); }); runs.push(st); }
  let mem: Mem = {}, prev: Leds = {}, was: State = {};
  runs.forEach((st, n) => {
    const label = (c.sequence ? 'stap ' + (n + 1) + ' ' : '') + JSON.stringify(st), N = buildNets(c, st);
    for (const side of ['L', 'R']) if (N.net(side + '+') === N.net(side + '-')) errors.push('Kortsluiting tussen plus en min bij ' + label);
    if (N.net('L+') === N.net('R-') || N.net('R+') === N.net('L-')) errors.push('Kortsluiting tussen links en rechts bij ' + label);
    if (boards > 1) { const minus = new Set(railNets(N, '-')); if (railNets(N, '+').some((n) => minus.has(n))) errors.push('Kortsluiting tussen plus en min bij ' + label); }
    const want = c.sequence ? c.logic(st, prev, was) : c.logic(st);
    const shown = Object.keys(want).filter((k) => !hidden(k)), screen = Object.keys(want).filter(isScreenKey);
    if (c.simulate) {
      try {
        const r = settle(c, st, c.sequence ? mem : {});
        mem = r.mem;
        for (const k of shown) if ((want[k] ? 1 : 0) !== r.leds[k]) errors.push('LED ' + k + ' wijkt af bij ' + label);
        for (const k of screen) if (want[k] !== (r.leds[k] ?? 0)) errors.push('Scherm ' + k + ' wijkt af bij ' + label);
      } catch (e) { errors.push((e as Error).message + ' bij ' + label); }
    }
    const paths = flowPaths(c, st, want);
    for (const k of shown.filter((x) => want[x])) if (!paths.some((p) => p.led === k)) errors.push('LED ' + k + ' brandt zonder gesloten kring bij ' + label);
    if (c.tones) {
      const hear = c.tones(st), got = buzzerTones(c, st);
      for (const k of new Set([...Object.keys(hear), ...Object.keys(got)])) if (!hear[k] || !got[k] || Math.abs(got[k] - hear[k]) > hear[k] * 0.01) errors.push('Zoemer ' + k + ' klinkt op ' + Math.round(got[k] ?? 0) + ' Hz in plaats van ' + Math.round(hear[k] ?? 0) + ' Hz bij ' + label);
    }
    prev = want; was = st;
  });
  for (const chk of c.checks) {
    const st: State = {};
    (chk.p ?? []).forEach((id) => { st[id] = true; });
    const N = buildNets(c, st);
    (chk.same ?? []).forEach(([a, b]) => { if (N.net(a) !== N.net(b)) errors.push(a + ' hoort verbonden te zijn met ' + b); });
    (chk.diff ?? []).forEach(([a, b]) => { if (N.net(a) === N.net(b)) errors.push(a + ' mag niet verbonden zijn met ' + b); });
    (chk.links ?? []).forEach(([a, b, kind, size]) => {
      const want = [N.net(a), N.net(b)].sort().join('|');
      const ok = parts.some((p) => p.t === kind && terminals(p).map((t) => N.find(t.net)).sort().join('|') === want && (size === undefined || (p.t === 'res' ? p.ohm : p.t === 'cap' ? p.uf : size) === size));
      if (!ok) errors.push('Tussen ' + a + ' en ' + b + ' ontbreekt een onderdeel (' + kind + (size ? ' ' + size : '') + ')');
    });
  }
  return errors;
}

/** Het getal dat de ingangen samen voorstellen, bijvoorbeeld A1 tot en met A4, of A1 tot en met A8. */
export const num = (s: State, k: string): number => Array.from({ length: 8 }, (_, i): number => (s[k + (i + 1)] ? 1 << i : 0)).reduce((a, b) => a + b, 0);
/** De stand van de ingangen voor getal v, met bits ingangen: numState('A', 5) zet A1 en A3 aan. */
export const numState = (k: string, v: number, bits = 8): State => Object.fromEntries(Array.from({ length: bits }, (_, i) => [k + (i + 1), !!((v >> i) & 1)]));

