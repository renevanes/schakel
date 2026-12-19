/**
 * Programmeren: de blokken, het nagebootste bordje en de vertaling naar Python. Geen DOM; draait ook in de tests.
 *
 * Een programma bestaat uit vijf rijtjes blokken: bij start, steeds, bij knop A, bij knop B en bij schudden.
 * Het bordje voert ze precies zo uit als de Python-code die eruit komt: eerst start, daarna steeds opnieuw
 * de knoppen en het schudden nakijken en dan het rijtje steeds, met 20 milliseconden rust per ronde.
 * Zo doet het echte bordje met de gemaakte code hetzelfde als het bordje op je scherm.
 */

export type ImageName = 'hart' | 'kleinhart' | 'blij' | 'verdrietig' | 'boos' | 'ja' | 'nee' | 'vierkant' | 'ruit' | 'pijl' | 'alles';
/** Elk plaatje als vijf rijen van vijf, 9 is fel en 0 is uit. */
export const IMAGES: Record<ImageName, string> = {
  hart: '09090:99999:99999:09990:00900',
  kleinhart: '00000:09090:09990:00900:00000',
  blij: '00000:09090:00000:90009:09990',
  verdrietig: '00000:09090:00000:09990:90009',
  boos: '90009:09090:00000:99999:90909',
  ja: '00000:00009:00090:90900:09000',
  nee: '90009:09090:00900:09090:90009',
  vierkant: '99999:90009:90009:90009:99999',
  ruit: '00900:09090:90009:09090:00900',
  pijl: '00900:09990:90909:00900:00900',
  alles: '99999:99999:99999:99999:99999',
};

/** geluid: het geluidsniveau van de microfoon, van 0 tot 255. magneet: de sterkte van het magneetveld in nanotesla. Beide alleen op de micro:bit V2. */
export type Sensor = 'temperatuur' | 'licht' | 'kompas' | 'kantel' | 'geluid' | 'magneet' | RobotSensor | PinSensor;/** Wat er op de grote aansluitingen 0, 1 en 2 binnenkomt, van 0 tot 1023 (read_analog). */
export type PinSensor = 'pin0' | 'pin1' | 'pin2';
export const PIN_SENSORS: PinSensor[] = ['pin0', 'pin1', 'pin2'];
export type Pin = 0 | 1 | 2;
/** De sensoren van de robotauto: afstand in centimeters, en 1 als een lijnvolger op zwart staat. */
export type RobotSensor = 'afstand' | 'lijnL' | 'lijnR';
export const ROBOT_SENSORS: RobotSensor[] = ['afstand', 'lijnL', 'lijnR'];
export type Expr =
  | { k: 'getal'; v: number }
  | { k: 'var'; n: string }
  | { k: 'willekeurig'; min: number; max: number }
  | { k: 'sensor'; s: Sensor }
  | { k: 'knop'; b: 'A' | 'B' }
  | { k: 'vergelijk'; op: '<' | '>' | '='; a: Expr; b: Expr }
  | { k: 'reken'; op: '+' | '-' | '/'; a: Expr; b: Expr };

export type Stmt =
  | { k: 'plaatje'; p: ImageName }
  | { k: 'toongetal'; e: Expr }
  | { k: 'tekst'; t: string }
  | { k: 'wis' }
  | { k: 'lichtje'; x: number; y: number; aan: boolean }
  | { k: 'wacht'; ms: number }
  | { k: 'herhaal'; n: number; body: Stmt[] }
  | { k: 'als'; c: Expr; dan: Stmt[]; anders: Stmt[] }
  | { k: 'zet'; n: string; e: Expr }
  | { k: 'verhoog'; n: string; e: Expr }
  | { k: 'motoren'; l: number; r: number }
  | { k: 'stop' }
  | { k: 'pin'; p: Pin; aan: boolean }
  | { k: 'servo'; p: Pin; hoek: number }
  | { k: 'grafiek'; e: Expr }
  /** Diep slapen op de ESP32: daarna begint het programma opnieuw bij start, met lege variabelen. */
  | { k: 'slaap'; ms: number }
  /** Een getal naar het andere bordje sturen (ESP-NOW). Daar komt het in de variabele bericht. */
  | { k: 'stuur'; e: Expr };

export type Slot = 'start' | 'steeds' | 'knopA' | 'knopB' | 'schud';
export const SLOTS: Slot[] = ['start', 'knopA', 'knopB', 'schud', 'steeds'];
export type Program = Record<Slot, Stmt[]>;
export const emptyProgram = (): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [] });

/* ---------- Letters en cijfers: een eigen lettertype van vijf bij vijf ---------- */
const FONT: Record<string, string> = {
  '0': '09900:90990:99090:90090:09900', '1': '00900:09900:00900:00900:09990', '2': '99900:00090:09900:90000:99990',
  '3': '99990:00090:00900:90090:09900', '4': '00990:09090:90090:99999:00090', '5': '99999:90000:99990:00009:99990',
  '6': '00090:00900:09990:90009:09990', '7': '99999:00090:00900:09000:90000', '8': '09990:90009:09990:90009:09990',
  '9': '09990:90009:09990:00900:09000', ' ': '00000:00000:00000:00000:00000', '-': '00000:00000:09990:00000:00000',
  '!': '09000:09000:09000:00000:09000', '?': '09990:90009:00990:00000:00900', '.': '00000:00000:00000:00000:09000',
  A: '09900:90090:99990:90090:90090', B: '99900:90090:99900:90090:99900', C: '09990:90000:90000:90000:09990',
  D: '99900:90090:90090:90090:99900', E: '99990:90000:99900:90000:99990', F: '99990:90000:99900:90000:90000',
  G: '09990:90000:90090:90090:09990', H: '90090:90090:99990:90090:90090', I: '99900:09000:09000:09000:99900',
  J: '99999:00090:00090:90090:09900', K: '90090:90900:99000:90900:90090', L: '90000:90000:90000:90000:99990',
  M: '90009:99099:90909:90009:90009', N: '90009:99009:90909:90099:90009', O: '09900:90090:90090:90090:09900',
  P: '99900:90090:99900:90000:90000', Q: '09900:90090:90090:09900:00990', R: '99900:90090:99900:90090:90009',
  S: '09990:90000:09900:00090:99900', T: '99999:00900:00900:00900:00900', U: '90090:90090:90090:90090:09900',
  V: '90009:90009:90009:09090:00900', W: '90009:90009:90909:99099:90009', X: '90090:90090:09900:90090:90090',
  Y: '90009:09090:00900:00900:00900', Z: '99990:00900:09000:90000:99990',
};
export const glyph = (ch: string): string => FONT[ch.toUpperCase()] ?? FONT['?'];
const rows = (pattern: string): number[] => pattern.split(':').join('').split('').map(Number);

/* ---------- Het bordje ---------- */
export interface Inputs { temperatuur: number; licht: number; kompas: number; kantel: number; geluid: number; magneet: number; pin0: number; pin1: number; pin2: number }
/** Het magneetveld van de aarde in Nederland, ongeveer, in nanotesla. Zoveel meet het bordje zonder magneet in de buurt. */
export const AARDVELD = 50000;
/** De kompaschip van de micro:bit meet hooguit zoveel nanotesla; dichter bij een magneet blijft het getal hier staan. */
export const MAGNEET_MAX = 5000000;
/** Het veld bij een kleine staafmagneet op zoveel centimeter van het bordje, in nanotesla. Het zwakt af met de afstand tot de derde macht. */
export const magneetVeld = (cm: number): number => Math.min(MAGNEET_MAX, Math.round(AARDVELD + 2e7 / Math.max(0.5, cm) ** 3));
export const defaultInputs = (): Inputs => ({ temperatuur: 21, licht: 128, kompas: 0, kantel: 0, geluid: 20, magneet: AARDVELD, pin0: 0, pin1: 0, pin2: 0 });
/**
 * Een temperatuur die vanzelf verloopt, zoals thee die afkoelt (van 80 naar 20) of een blikje dat opwarmt (van 5 naar 20).
 * Het verschil met naar halveert elke halftijd seconden: de afkoelkromme van Newton.
 */
export interface Verloop { van: number; naar: number; halftijd: number }
/**
 * De wereld om het bordje in een les. begin: waar de sensoren starten. temperatuur: een verloop in de tijd; dat wint van het schuifje.
 * sneller: zoveel keer sneller loopt de tijd op het scherm, zodat een half uur afkoelen in een halve minuut past.
 */
export interface Omgeving { begin?: Partial<Inputs>; temperatuur?: Verloop; sneller?: number }
/** De temperatuur van een verloop na ms milliseconden. */
export const verloopOp = (v: Verloop, ms: number): number => v.naar + (v.van - v.naar) * 0.5 ** (ms / 1000 / Math.max(0.001, v.halftijd));
/** out: wat het programma op een aansluiting zet (0 of 1); servo: de hoek van een servo op die aansluiting, of null. */
/** shell: wat een Pico met print() naar de computer schrijft, de laatste regels. plot: de getallen van Zet in grafiek, de laatste. */
/** asleep: het bordje slaapt diep. awakeMs en sleepMs: hoe lang het wakker was en sliep, voor de gemiddelde stroom. */
export interface Board extends Inputs { leds: number[]; t: number; held: { A: boolean; B: boolean }; pressed: { A: boolean; B: boolean }; shaken: boolean; vars: Record<string, number>; out: number[]; servo: (number | null)[]; shell: string[]; plot: number[]; asleep: boolean; awakeMs: number; sleepMs: number }
export const newBoard = (): Board => ({ leds: Array(25).fill(0), t: 0, held: { A: false, B: false }, pressed: { A: false, B: false }, shaken: false, vars: {}, ...defaultInputs(), out: [0, 0, 0], servo: [null, null, null], shell: [], plot: [], asleep: false, awakeMs: 0, sleepMs: 0 });
/** Stroom van een ESP32-C3 in milliampère: wakker zonder wifi, en in diepe slaap (de chip zelf, zonder de rest van het bordje). */
export const ESP32_MA = { awake: 25, asleep: 0.01 };
/** De gemiddelde stroom tot nu toe, in milliampère. */
export const averageMa = (b: Board): number => { const all = b.awakeMs + b.sleepMs; return all ? (b.awakeMs * ESP32_MA.awake + b.sleepMs * ESP32_MA.asleep) / all : ESP32_MA.awake; };
/** Zoveel regels van de shell onthoudt het bordje op het scherm. */
export const SHELL_LINES = 40;
/** Zoveel punten van de grafiek onthoudt het bordje op het scherm. */
export const PLOT_POINTS = 60;

/* ---------- Onderdelen aan de aansluitingen ---------- */
/**
 * Ingangen: bodemvochtsensor, deurcontact (schakelaar), draaiknop, en op de Pico een knop en een lichtsensor.
 * Uitgangen: lamp, ventilator, pomp, zoemer, servo, en op de Pico een lampje op het prikbord.
 */
export type PartKind = 'vocht' | 'schakelaar' | 'draaiknop' | 'lamp' | 'ventilator' | 'pomp' | 'zoemer' | 'servo' | 'lampje' | 'knop' | 'ldr';
export const INPUT_PARTS: PartKind[] = ['vocht', 'schakelaar', 'draaiknop', 'knop', 'ldr'];
/**
 * pin is de aansluiting in het programma (0, 1 of 2). Op de Pico zegt gp aan welk pootje (GP0 tot GP28) het onderdeel
 * echt vastzit; 25 is het lampje op de Pico zelf. Een knop op de Pico speelt knop A of B (key).
 */
/** ruis: een sensor die bij elke meting tot zoveel hoger of lager uitkomt, zoals een echte sensor in de grond. */
export interface KitPart { pin: Pin; kind: PartKind; gp?: number; key?: 'A' | 'B'; color?: 'rood' | 'geel' | 'groen'; ruis?: number }
/**
 * Wat er in een les aan het bordje vastzit. board: 'pico' is een Raspberry Pi Pico op het prikbord in plaats van een micro:bit,
 * 'esp32' een ESP32-C3 met wifi. web: het bordje maakt een webpagina in je thuis-wifi met knop A en B (en hun tekst) en de waarden.
 */
/** radio: er is een tweede bordje met hetzelfde programma en dezelfde onderdelen, dat berichten opvangt. power: laat de gemiddelde stroom zien. */
export interface Kit { parts: KitPart[]; board?: 'pico' | 'esp32'; web?: { a?: [string, string]; b?: [string, string] }; radio?: boolean; power?: boolean }
export const isPico = (kit?: Kit): boolean => kit?.board === 'pico';
export const isEsp32 = (kit?: Kit): boolean => kit?.board === 'esp32';
/** Een bordje met MicroPython op een prikbord (Pico of ESP32): geen scherm, wel een shell. */
export const isMpy = (kit?: Kit): boolean => isPico(kit) || isEsp32(kit);
/** Een pomp maakt de grond natter: zoveel per seconde op de vochtsensor. */
const PUMP_PER_S = 250;

/** Een eenvoudige voorspelbare dobbelsteen, zodat een test steeds hetzelfde ziet. */
function rng(seed: number): () => number { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

const SCROLL_MS = 150, SHOW_MS = 400, LOOP_MS = 20, PHYS_MS = 10;
/** Zoveel stappen mag één ronde zonder wachten duren, zodat een programma het scherm nooit laat vastlopen. */
const MAX_STEPS = 20000;

export class CodeError extends Error {}
/** Het bordje is wakker geworden uit diepe slaap: het programma begint opnieuw. */
const WAKE = Symbol('wakker');

/**
 * Voert een programma uit. Elke yield geeft een aantal milliseconden dat het bordje wacht.
 * De speler (op het scherm of in de test) laat de tijd lopen en zet knoppen en sensoren.
 */
export class Runner {
  board = newBoard();
  private gen: Generator<number, void, void>;
  private wait = 0;
  private random: () => number;
  private noise: () => number;
  steps = 0;
  /** De robotauto, als het programma in een speelveld rijdt. */
  robot: Robot | null;
  /** Het andere bordje, dat ontvangt wat dit bordje stuurt. */
  peer: Runner | null = null;
  constructor(readonly prog: Program, seed = 1, world?: World, readonly kit?: Kit, readonly omgeving?: Omgeving) {
    this.random = rng(seed); this.noise = rng(seed + 7919); this.gen = this.main(); this.robot = world ? new Robot(world, rng(seed + 7)) : null;
    Object.assign(this.board, omgeving?.begin ?? {});
    this.course();
  }
  /** Een temperatuurverloop volgt de klok van het bordje. */
  private course(): void { const v = this.omgeving?.temperatuur; if (v) this.board.temperatuur = verloopOp(v, this.board.t); }

  private value(e: Expr): number {
    const b = this.board;
    switch (e.k) {
      case 'getal': return e.v;
      case 'var': return b.vars[e.n] ?? 0;
      case 'willekeurig': return Math.min(e.min, e.max) + Math.floor(this.random() * (Math.abs(e.max - e.min) + 1));
      case 'sensor': return e.s === 'afstand' || e.s === 'lijnL' || e.s === 'lijnR' ? (this.robot ? this.robot.sense(e.s) : 0) : this.read(e.s);
      case 'knop': return b.held[e.b] ? 1 : 0;
      case 'vergelijk': { const x = this.value(e.a), y = this.value(e.b); return (e.op === '<' ? x < y : e.op === '>' ? x > y : x === y) ? 1 : 0; }
      case 'reken': { const x = this.value(e.a), y = this.value(e.b); return e.op === '+' ? x + y : e.op === '-' ? x - y : divide(x, y); }
    }
  }
  /** Een sensor lezen. Een sensor met ruis komt elke keer een beetje anders uit, net als echt. */
  private read(s: Exclude<Sensor, RobotSensor>): number {
    const v = Math.round(this.board[s]), part = this.kit?.parts.find((x) => 'pin' + x.pin === s && x.ruis);
    return part ? Math.max(0, Math.min(1023, v + Math.round((this.noise() * 2 - 1) * part.ruis!))) : v;
  }

  private show(pattern: string): void { this.board.leds = rows(pattern); }
  /** De Pico heeft geen scherm: wat je laat zien, schrijft hij als regel in de shell op de computer. */
  private print(line: string): void { const sh = this.board.shell; sh.push(line); if (sh.length > SHELL_LINES) sh.splice(0, sh.length - SHELL_LINES); }

  private *scroll(text: string): Generator<number, void, void> {
    /* Alle letters naast elkaar met één lege kolom ertussen, en het scherm schuift er kolom voor kolom overheen. */
    const cols: number[][] = [];
    for (let i = 0; i < 5; i++) cols.push([0, 0, 0, 0, 0]);
    for (const ch of text) { const g = rows(glyph(ch)); for (let x = 0; x < 5; x++) cols.push([0, 1, 2, 3, 4].map((y) => g[y * 5 + x])); cols.push([0, 0, 0, 0, 0]); }
    for (let i = 0; i < 5; i++) cols.push([0, 0, 0, 0, 0]);
    for (let start = 0; start + 5 <= cols.length; start++) {
      const leds = Array(25).fill(0);
      for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) leds[y * 5 + x] = cols[start + x][y];
      this.board.leds = leds;
      yield SCROLL_MS;
    }
  }

  private *run(list: Stmt[]): Generator<number, void, void> {
    for (const s of list) {
      if (++this.steps > MAX_STEPS) throw new CodeError('te veel stappen zonder wachten');
      const b = this.board;
      switch (s.k) {
        case 'plaatje': this.show(IMAGES[s.p]); break;
        case 'toongetal': {
          if (isMpy(this.kit)) { this.print(String(this.value(s.e))); break; }
          const text = String(this.value(s.e));
          for (const [i, ch] of [...text].entries()) { this.show(glyph(ch)); if (i < text.length - 1 || text.length > 1) yield SHOW_MS; }
          break;
        }
        case 'tekst': if (isMpy(this.kit)) this.print(s.t); else yield* this.scroll(s.t); break;
        case 'wis': b.leds = Array(25).fill(0); break;
        case 'lichtje': if (s.x >= 0 && s.x < 5 && s.y >= 0 && s.y < 5) b.leds[s.y * 5 + s.x] = s.aan ? 9 : 0; break;
        case 'wacht': if (s.ms > 0) yield s.ms; break;
        case 'herhaal': for (let i = 0; i < s.n; i++) yield* this.run(s.body); break;
        case 'als': yield* this.run(this.value(s.c) ? s.dan : s.anders); break;
        case 'zet': b.vars[s.n] = this.value(s.e); break;
        case 'verhoog': b.vars[s.n] = (b.vars[s.n] ?? 0) + this.value(s.e); break;
        case 'motoren': this.robot?.drive(s.l, s.r); break;
        case 'stop': this.robot?.drive(0, 0); break;
        case 'pin': b.out[s.p] = s.aan ? 1 : 0; break;
        case 'servo': b.servo[s.p] = Math.max(0, Math.min(180, s.hoek)); break;
        case 'grafiek': { const v = this.value(s.e); b.plot.push(v); if (b.plot.length > PLOT_POINTS) b.plot.splice(0, b.plot.length - PLOT_POINTS); if (isMpy(this.kit)) this.print('(' + v + ',)'); break; }
        case 'stuur': this.peer?.receive(this.value(s.e)); break;
        case 'slaap':
          b.out = b.out.map(() => 0); b.servo = b.servo.map(() => null); b.asleep = true;
          if (s.ms > 0) yield s.ms;
          b.asleep = false; b.vars = {};
          throw WAKE;
      }
    }
  }

  private *main(): Generator<number, void, void> {
    for (;;) {
      try { yield* this.program(); return; } catch (e) { if (e !== WAKE) throw e; }
    }
  }
  private *program(): Generator<number, void, void> {
    yield* this.run(this.prog.start);
    for (;;) {
      this.steps = 0;
      const b = this.board;
      if (b.pressed.A) { b.pressed.A = false; yield* this.run(this.prog.knopA); }
      if (b.pressed.B) { b.pressed.B = false; yield* this.run(this.prog.knopB); }
      if (b.shaken) { b.shaken = false; yield* this.run(this.prog.schud); }
      yield* this.run(this.prog.steeds);
      yield LOOP_MS;
    }
  }

  /** Laat de tijd ms milliseconden lopen. */
  advance(ms: number): void {
    const end = this.board.t + ms;
    while (this.board.t < end) {
      if (this.wait <= 0) { const r = this.gen.next(); if (r.done) { this.board.t = end; return; } this.wait = r.value; }
      /* Met een robot rekenen we in stapjes van hooguit 10 ms, zodat hij niet door een muur heen springt. */
      const step = Math.min(this.wait, end - this.board.t, this.robot ? PHYS_MS : Infinity);
      this.wait -= step; this.board.t += step;
      this.course();
      if (this.board.asleep) this.board.sleepMs += step; else this.board.awakeMs += step;
      this.robot?.step(step);
      if (this.kit) this.plant(step);
    }
  }
  /** Een pomp die aanstaat maakt de grond bij de vochtsensor natter. */
  private plant(ms: number): void {
    const pump = this.kit!.parts.find((x) => x.kind === 'pomp'), wet = this.kit!.parts.find((x) => x.kind === 'vocht');
    if (!pump || !wet || !this.board.out[pump.pin]) return;
    const k = ('pin' + wet.pin) as PinSensor;
    this.board[k] = Math.min(1023, this.board[k] + (PUMP_PER_S * ms) / 1000);
  }
  /** Een knop indrukken en loslaten, zoals een vinger dat doet. */
  press(b: 'A' | 'B'): void { this.board.pressed[b] = true; }
  hold(b: 'A' | 'B', on: boolean): void { this.board.held[b] = on; if (on) this.board.pressed[b] = true; }
  shake(): void { this.board.shaken = true; }
  /** Een sensor op een waarde zetten. Met een temperatuurverloop telt alleen het verloop. */
  set(input: keyof Inputs, v: number): void { if (input !== 'temperatuur' || !this.omgeving?.temperatuur) this.board[input] = v; }
  /** Een bericht van het andere bordje komt binnen. Een slapend bordje hoort niets. */
  receive(v: number): void { if (!this.board.asleep) this.board.vars.bericht = v; }
}
/** Twee bordjes met hetzelfde programma die elkaar berichten sturen. */
export const pair = (a: Runner, b: Runner): void => { a.peer = b; b.peer = a; };

/** Het scherm als tekst van vijf rijen, handig om te vergelijken. Alles boven 0 telt als aan. */
export const screen = (leds: number[]): string => [0, 1, 2, 3, 4].map((y) => leds.slice(y * 5, y * 5 + 5).map((v) => (v ? '9' : '0')).join('')).join(':');
export const isImage = (leds: number[], p: ImageName): boolean => screen(leds) === IMAGES[p];
export const isGlyph = (leds: number[], ch: string): boolean => screen(leds) === glyph(ch);
export const litCount = (leds: number[]): number => leds.filter((v) => v > 0).length;

/** Delen zonder komma, naar beneden afgerond zoals // in Python. Delen door 0 geeft 0, zodat het bordje niet vastloopt. */
export const divide = (a: number, b: number): number => (b ? Math.floor(a / b) : 0);

/* ---------- Naar Python, voor het echte bordje ---------- */
const PY_SENSOR: Record<Sensor, string> = { temperatuur: 'temperature()', licht: 'display.read_light_level()', kompas: 'compass.heading()', kantel: 'accelerometer.get_x()', geluid: 'microphone.sound_level()', magneet: 'compass.get_field_strength()', afstand: 'afstand()', lijnL: 'lijn_links()', lijnR: 'lijn_rechts()', pin0: 'pin0.read_analog()', pin1: 'pin1.read_analog()', pin2: 'pin2.read_analog()' };
const pyName = (n: string): string => { const c = n.normalize('NFD').replace(/[^A-Za-z0-9_]/g, '_').replace(/^(\d)/, '_$1'); return c || 'x'; };
function pyExpr(e: Expr): string {
  switch (e.k) {
    case 'getal': return String(e.v);
    case 'var': return pyName(e.n);
    case 'willekeurig': return 'random.randint(' + Math.min(e.min, e.max) + ', ' + Math.max(e.min, e.max) + ')';
    case 'sensor': return PY_SENSOR[e.s];
    case 'knop': return 'button_' + e.b.toLowerCase() + '.is_pressed()';
    case 'vergelijk': return pyExpr(e.a) + ' ' + (e.op === '=' ? '==' : e.op) + ' ' + pyExpr(e.b);
    case 'reken': return e.op === '/' ? 'deel(' + pyExpr(e.a) + ', ' + pyExpr(e.b) + ')' : '(' + pyExpr(e.a) + ' ' + e.op + ' ' + pyExpr(e.b) + ')';
  }
}
function pyLines(list: Stmt[], pad: string, vars: Set<string>): string[] {
  const out: string[] = [];
  for (const s of list) {
    switch (s.k) {
      case 'plaatje': out.push(pad + 'display.show(Image("' + IMAGES[s.p] + '"))  # ' + s.p); break;
      case 'toongetal': out.push(pad + 'display.show(' + pyExpr(s.e) + ')'); break;
      case 'tekst': out.push(pad + 'display.scroll(' + JSON.stringify(s.t) + ')'); break;
      case 'wis': out.push(pad + 'display.clear()'); break;
      case 'lichtje': out.push(pad + 'display.set_pixel(' + s.x + ', ' + s.y + ', ' + (s.aan ? 9 : 0) + ')'); break;
      case 'wacht': out.push(pad + 'sleep(' + s.ms + ')'); break;
      case 'herhaal': out.push(pad + 'for _ in range(' + s.n + '):', ...body(s.body, pad + '    ', vars)); break;
      case 'als': out.push(pad + 'if ' + pyExpr(s.c) + ':', ...body(s.dan, pad + '    ', vars)); if (s.anders.length) out.push(pad + 'else:', ...pyLines(s.anders, pad + '    ', vars)); break;
      case 'zet': vars.add(pyName(s.n)); out.push(pad + pyName(s.n) + ' = ' + pyExpr(s.e)); break;
      case 'verhoog': vars.add(pyName(s.n)); out.push(pad + pyName(s.n) + ' += ' + pyExpr(s.e)); break;
      case 'motoren': out.push(pad + 'motoren(' + s.l + ', ' + s.r + ')'); break;
      case 'stop': out.push(pad + 'motoren(0, 0)'); break;
      case 'pin': out.push(pad + 'pin' + s.p + '.write_digital(' + (s.aan ? 1 : 0) + ')'); break;
      case 'servo': out.push(pad + 'servo(pin' + s.p + ', ' + Math.max(0, Math.min(180, s.hoek)) + ')'); break;
      case 'grafiek': out.push(pad + 'print((' + pyExpr(s.e) + ',))  # ' + PLOT_NOTE); break;
      case 'slaap': out.push(pad + 'deepsleep(' + Math.max(0, s.ms) + ')'); break;
      case 'stuur': out.push(pad + 'stuur(' + pyExpr(s.e) + ')'); break;
    }
  }
  return out;
}
const body = (list: Stmt[], pad: string, vars: Set<string>): string[] => { const l = pyLines(list, pad, vars); return l.length ? l : [pad + 'pass']; };
const usesRandom = (p: Program): boolean => JSON.stringify(p).includes('"willekeurig"');
const usesDivide = (p: Program): boolean => JSON.stringify(p).includes('"op":"/"');
/** Een getal tussen haakjes met een komma erachter: zo tekent de Plotter van Mu of Thonny er een grafiek van. */
const PLOT_NOTE = 'grafiek: zie Plotter in Mu of Thonny';
const DIVIDE_PY = [
  '# Delen zonder komma. Delen door 0 geeft 0, net als op het scherm.',
  'def deel(a, b):',
  '    return a // b if b else 0',
  '',
];
export const usesRobot = (p: Program): boolean => /"k":"(motoren|stop)"|"s":"(afstand|lijnL|lijnR)"/.test(JSON.stringify(p));
/** Hulpjes voor de robotauto Cutebot: motoren via I2C, de afstandssensor en de twee lijnvolgers. */
const ROBOT_PY = [
  'import machine',
  'import utime',
  '',
  '# Robotauto Cutebot. Nog niet op een echte auto nagebouwd: kijk of vooruit en de lijnvolgers bij jou kloppen.',
  'def motoren(links, rechts):',
  '    # Het motorbord luistert op I2C-adres 0x10. Wiel 1 is links, 2 is rechts; richting 2 is vooruit, 1 achteruit.',
  '    for wiel, v in ((1, links), (2, rechts)):',
  '        i2c.write(0x10, bytes([wiel, 2 if v >= 0 else 1, min(100, abs(v)), 0]))',
  '',
  'def afstand():',
  '    # Afstandssensor: een geluidspuls op pin 8, de echo komt terug op pin 12.',
  '    pin8.write_digital(0)',
  '    utime.sleep_us(2)',
  '    pin8.write_digital(1)',
  '    utime.sleep_us(10)',
  '    pin8.write_digital(0)',
  '    t = machine.time_pulse_us(pin12, 1, 25000)',
  '    return 255 if t < 0 else int(t / 58)',
  '',
  'def lijn_links():',
  '    return 1 if pin13.read_digital() == 0 else 0',
  '',
  'def lijn_rechts():',
  '    return 1 if pin14.read_digital() == 0 else 0',
  '',
];

/** Het programma als MicroPython voor de micro:bit. Hetzelfde gedrag als de Runner hierboven. */
export const usesServo = (p: Program): boolean => JSON.stringify(p).includes('"k":"servo"');
/** Hulpje voor een servo: een puls van 0,5 tot 2,5 milliseconde, elke 20 milliseconden. */
const SERVO_PY = [
  '# Servo: van 0 tot 180 graden.',
  'def servo(pin, hoek):',
  '    pin.set_analog_period(20)',
  '    pin.write_analog(int(26 + hoek * 102 / 180))',
  '',
];
export function toPython(p: Program, kit?: Kit): string {
  if (isMpy(kit)) return toPico(p, kit!);
  const vars = new Set<string>();
  const start = pyLines(p.start, '', vars);
  const loop: string[] = [];
  const handler = (cond: string, list: Stmt[]) => { if (list.length) loop.push('    if ' + cond + ':', ...body(list, '        ', vars)); };
  handler('button_a.was_pressed()', p.knopA);
  handler('button_b.was_pressed()', p.knopB);
  handler("accelerometer.was_gesture('shake')", p.schud);
  loop.push(...pyLines(p.steeds, '    ', vars));
  const inLoop = [...vars];
  const globals = inLoop.length && (p.knopA.length || p.knopB.length || p.schud.length || p.steeds.length);
  return ['from microbit import *', ...(usesRandom(p) ? ['import random'] : []), ...(usesRobot(p) ? ROBOT_PY : ['']), ...(usesServo(p) ? SERVO_PY : []), ...(usesDivide(p) ? DIVIDE_PY : []),
    /* Een variabele die je nergens bij start een waarde geeft, begint op 0, net als op het scherm. */
    ...inLoop.filter((v) => !start.some((l) => l.startsWith(v + ' = '))).map((v) => v + ' = 0'),
    ...start, ...(globals || start.length ? [''] : []), 'while True:', ...loop, '    sleep(' + LOOP_MS + ')', ''].join('\n');
}

/** Tel de blokken, ook die binnen herhaal en als. */
export function countBlocks(p: Program): number {
  const n = (l: Stmt[]): number => l.reduce((s, x) => s + 1 + (x.k === 'herhaal' ? n(x.body) : x.k === 'als' ? n(x.dan) + n(x.anders) : 0), 0);
  return SLOTS.reduce((s, k) => s + n(p[k]), 0);
}

/* ---------- Delen: een programma in een korte code ---------- */
export function encodeProgram(p: Program): string {
  const json = JSON.stringify(p);
  const bytes = new TextEncoder().encode(json);
  let bin = ''; for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decodeProgram(code: string): Program | null {
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'));
    const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))) as Program;
    return SLOTS.every((k) => Array.isArray(p[k])) ? p : null;
  } catch { return null; }
}

/* ---------- De robotauto in een speelveld ---------- */
/** Een speelveld in centimeters, met y naar beneden. Muren zijn lijnstukken; de lijn is een rij punten. */
export interface Seg { x1: number; y1: number; x2: number; y2: number }
/** miss: hoe vaak de echo van de afstandssensor niet terugkomt (0 tot 1). Dan meet de sensor niets en geeft hij de grootste afstand. */
export interface World { w: number; h: number; walls: Seg[]; line?: [number, number][]; flag?: { x: number; y: number; r: number }; start: { x: number; y: number; h: number }; miss?: number }
/** Een rechthoek als vier muren. */
export const box = (x: number, y: number, w: number, h: number): Seg[] => [{ x1: x, y1: y, x2: x + w, y2: y }, { x1: x + w, y1: y, x2: x + w, y2: y + h }, { x1: x + w, y1: y + h, x2: x, y2: y + h }, { x1: x, y1: y + h, x2: x, y2: y }];

/** Afmetingen van de auto: wielen 8 cm uit elkaar, 5 cm straal, snelheid 100 is 30 cm per seconde. */
export const CAR = { wheelbase: 8, radius: 5, perUnit: 0.3, sonar: 200, lineHalf: 1.5, eyeAhead: 4, eyeSide: 1.2 };

function distToSeg(px: number, py: number, s: Seg): number {
  const dx = s.x2 - s.x1, dy = s.y2 - s.y1, l2 = dx * dx + dy * dy;
  const u = l2 ? Math.max(0, Math.min(1, ((px - s.x1) * dx + (py - s.y1) * dy) / l2)) : 0;
  return Math.hypot(px - (s.x1 + u * dx), py - (s.y1 + u * dy));
}
function rayToSeg(px: number, py: number, ux: number, uy: number, s: Seg): number {
  const ex = s.x2 - s.x1, ey = s.y2 - s.y1, den = ux * ey - uy * ex;
  if (Math.abs(den) < 1e-9) return Infinity;
  const tt = ((s.x1 - px) * ey - (s.y1 - py) * ex) / den, uu = ((s.x1 - px) * uy - (s.y1 - py) * ux) / den;
  return tt >= 0 && uu >= 0 && uu <= 1 ? tt : Infinity;
}
export function lineDistance(w: World, x: number, y: number): number {
  const pts = w.line ?? []; let best = Infinity;
  for (let i = 0; i + 1 < pts.length; i++) best = Math.min(best, distToSeg(x, y, { x1: pts[i][0], y1: pts[i][1], x2: pts[i + 1][0], y2: pts[i + 1][1] }));
  return best;
}

export class Robot {
  x: number; y: number; h: number;
  vl = 0; vr = 0;
  bumps = 0;
  /** Hoeveel centimeter de auto heeft gereden. */
  odo = 0;
  trail: [number, number][] = [];
  private touching = false;
  constructor(readonly world: World, private readonly random: () => number = rng(1)) { this.x = world.start.x; this.y = world.start.y; this.h = (world.start.h * Math.PI) / 180; this.trail.push([this.x, this.y]); }
  drive(l: number, r: number): void { this.vl = Math.max(-100, Math.min(100, l)); this.vr = Math.max(-100, Math.min(100, r)); }
  get moving(): boolean { return this.vl !== 0 || this.vr !== 0; }
  /** Rijd ms milliseconden verder. Raakt de auto een muur, dan blijft hij staan waar hij was. */
  step(ms: number): void {
    if (!this.moving) return;
    const dt = ms / 1000, vl = this.vl * CAR.perUnit, vr = this.vr * CAR.perUnit;
    const v = (vl + vr) / 2, w = (vl - vr) / CAR.wheelbase;
    const h = this.h + w * dt, x = this.x + Math.cos(this.h + (w * dt) / 2) * v * dt, y = this.y + Math.sin(this.h + (w * dt) / 2) * v * dt;
    const hit = this.world.walls.some((s) => distToSeg(x, y, s) < CAR.radius) || x < CAR.radius || y < CAR.radius || x > this.world.w - CAR.radius || y > this.world.h - CAR.radius;
    if (hit) { if (!this.touching) this.bumps++; this.touching = true; this.h = h; return; }
    this.touching = false;
    this.odo += Math.hypot(x - this.x, y - this.y);
    this.x = x; this.y = y; this.h = h;
    const last = this.trail[this.trail.length - 1];
    if (Math.hypot(last[0] - x, last[1] - y) > 2) this.trail.push([x, y]);
  }
  /** Waar een lijnvolger zit: iets voor de auto, links of rechts van het midden. */
  eye(side: -1 | 1): [number, number] {
    const c = Math.cos(this.h), s = Math.sin(this.h);
    return [this.x + c * CAR.eyeAhead - s * CAR.eyeSide * side, this.y + s * CAR.eyeAhead + c * CAR.eyeSide * side];
  }
  sense(s: RobotSensor): number {
    if (s === 'afstand') {
      if (this.world.miss && this.random() < this.world.miss) return CAR.sonar;
      const ux = Math.cos(this.h), uy = Math.sin(this.h), sx = this.x + ux * CAR.radius, sy = this.y + uy * CAR.radius;
      const edges = box(0, 0, this.world.w, this.world.h);
      const d = Math.min(...[...this.world.walls, ...edges].map((w) => rayToSeg(sx, sy, ux, uy, w)));
      return Math.min(CAR.sonar, Math.round(d));
    }
    const [ex, ey] = this.eye(s === 'lijnL' ? -1 : 1);
    return lineDistance(this.world, ex, ey) <= CAR.lineHalf ? 1 : 0;
  }
}

/* ---------- Naar MicroPython voor de Raspberry Pi Pico ---------- */
const PICO_NAME: Partial<Record<PartKind, string>> = { lampje: 'lampje', knop: 'knop', ldr: 'licht' };
/** Wat er aan het pootje hangt: voor een knop knop_a, anders lampje0, licht1 en zo verder. */
const picoVar = (part: KitPart): string => (part.kind === 'knop' ? 'knop_' + (part.key ?? 'A').toLowerCase() : (PICO_NAME[part.kind] ?? 'pin') + part.pin);
/** Een stukje Python met de Pico-namen in plaats van de micro:bit-namen. */
function picoLines(list: Stmt[], pad: string, vars: Set<string>, kit: Kit): string[] {
  const part = (p: Pin) => kit.parts.find((x) => x.pin === p && !INPUT_PARTS.includes(x.kind));
  return pyLines(list, pad, vars).map((l) => l
    .replace(/display\.show\((.*)\)$/, 'print($1)')
    .replace(/display\.scroll\((.*)\)$/, 'print($1)')
    .replace(/\bsleep\((\d+)\)$/, 'time.sleep_ms($1)')
    .replace(/pin(\d)\.write_digital\(([01])\)/, (_m, p: string, v: string) => (part(+p as Pin) ? picoVar(part(+p as Pin)!) : 'pin' + p) + '.value(' + v + ')')
    .replace(/pin(\d)\.read_analog\(\)/g, (_m, p: string) => { const s = kit.parts.find((x) => x.pin === +p && INPUT_PARTS.includes(x.kind)); return (s ? picoVar(s) : 'pin' + p) + '.read_u16() // 64'; })
    .replace(/button_([ab])\.is_pressed\(\)/g, 'knop_$1.value()')
    .replace(/temperature\(\)/g, 'temperatuur()'));
}
const TEMP_PY = [
  '# De temperatuursensor zit in de Pico zelf, op ingang 4.',
  'def temperatuur():',
  '    v = ADC(4).read_u16() * 3.3 / 65535',
  '    return round(27 - (v - 0.706) / 0.001721)',
  '',
];
/** Platte tekst veilig in een stukje HTML in een Python-string. */
const htmlText = (x: string): string => x.replace(/[&<>"'\\]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '\\': '' })[c]!);
/** Een Python-tekst tussen aanhalingstekens, veilig voor elk teken. */
const pyString = (x: string): string => '"' + x.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/[\r\n]/g, '') + '"';
/**
 * Vul de wifi-naam en het wachtwoord in de code, vlak voor kopiëren of overzetten. Schakel bewaart ze niet.
 * Lege velden laten de voorbeeldtekst staan.
 */
export function fillWifi(py: string, name?: string, pass?: string): string {
  if (name) py = py.replace('WIFI_NAAM = "jouw-wifi"', () => 'WIFI_NAAM = ' + pyString(name));
  if (pass) py = py.replace('WIFI_WACHTWOORD = "jouw-wachtwoord"', () => 'WIFI_WACHTWOORD = ' + pyString(pass));
  return py;
}

/**
 * Wifi en een kleine webserver voor de ESP32. De server wacht niet: web() kijkt elke ronde of er een verzoek is.
 * /a en /b drukken knop A of B in en sturen je terug naar de pagina, zodat je de nieuwe waarden ziet.
 */
function webPy(kit: Kit, vars: string[]): string[] {
  const buttons = (['a', 'b'] as const).filter((k) => kit.web?.[k]).map((k) => '<form action=\"/' + k + '\"><button>' + htmlText(kit.web![k]![0]) + '</button></form>').join('');
  const rows = vars.map((v) => "'<p>" + v + ": <b>' + str(" + v + ") + '</b></p>'");
  return [
    '# Vul hier de naam en het wachtwoord van je wifi in. Ze blijven op je bordje.',
    'WIFI_NAAM = "jouw-wifi"',
    'WIFI_WACHTWOORD = "jouw-wachtwoord"',
    '',
    'wlan = network.WLAN(network.STA_IF)',
    'wlan.active(True)',
    'wlan.connect(WIFI_NAAM, WIFI_WACHTWOORD)',
    'while not wlan.isconnected():',
    '    time.sleep_ms(200)',
    'print("Open op je telefoon: http://" + wlan.ifconfig()[0])',
    'server = socket.socket()',
    'server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)',
    "server.bind(('', 80))",
    'server.listen(2)',
    'server.setblocking(False)',
    '',
    'def pagina():',
    "    html = '<!DOCTYPE html><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width\"><meta http-equiv=\"refresh\" content=\"5; url=/\"><title>Schakel</title>'",
    ...rows.map((r) => '    html += ' + r),
    ...(buttons ? ["    html += '" + buttons + "'"] : []),
    '    return html',
    '',
    'def web():',
    '    try:',
    '        verbinding, adres = server.accept()',
    '    except OSError:',
    "        return ''",
    "    knop = ''",
    '    try:',
    '        verbinding.setblocking(True)',
    '        verzoek = verbinding.recv(512)',
    "        if verzoek.startswith(b'GET /a'):",
    "            knop = 'A'",
    "        elif verzoek.startswith(b'GET /b'):",
    "            knop = 'B'",
    '        if knop:',
    "            verbinding.send(b'HTTP/1.0 303 See Other\\r\\nLocation: /\\r\\n\\r\\n')",
    '        else:',
    "            verbinding.send(b'HTTP/1.0 200 OK\\r\\nContent-Type: text/html; charset=utf-8\\r\\n\\r\\n')",
    '            verbinding.send(pagina())',
    '    except OSError:',
    '        pass',
    '    verbinding.close()',
    '    return knop',
    '',
  ];
}
/** ESP-NOW: korte radioberichten rechtstreeks tussen ESP32's, zonder router. Naar het adres van iedereen, dus elk bordje in de buurt hoort het. */
const RADIO_PY = [
  '# ESP-NOW: berichten rechtstreeks naar andere ESP32\'s, zonder router.',
  'wlan = network.WLAN(network.STA_IF)',
  'wlan.active(True)',
  'radio = espnow.ESPNow()',
  'radio.active(True)',
  "IEDEREEN = b'\\xff' * 6",
  'radio.add_peer(IEDEREEN)',
  '',
  'def stuur(getal):',
  '    radio.send(IEDEREEN, str(getal), False)',
  '',
];
export const usesSleep = (p: Program): boolean => JSON.stringify(p).includes('"k":"slaap"');
function toPico(p: Program, kit: Kit): string {
  const vars = new Set<string>();
  const start = picoLines(p.start, '', vars, kit);
  const loop: string[] = [];
  const esp = isEsp32(kit), gpName = esp ? 'GPIO' : 'GP';
  const setup = kit.parts.map((part) => {
    const gp = part.gp ?? 0, where = gp === 25 && !esp ? '"LED"' : String(gp);
    if (part.kind === 'knop') return picoVar(part) + ' = Pin(' + where + ', Pin.IN, Pin.PULL_DOWN)  # knop ' + (part.key ?? 'A') + ' op ' + gpName + gp + ', andere kant naar 3V3';
    if (part.kind === 'ldr') return picoVar(part) + ' = ADC(' + (esp ? 'Pin(' + gp + '), atten=ADC.ATTN_11DB' : gp) + ')  # lichtsensor op ' + gpName + gp;
    return picoVar(part) + ' = Pin(' + where + ', Pin.OUT)  # ' + (gp === 25 && !esp ? 'het lampje op de Pico' : 'lampje op ' + gpName + gp);
  });
  const web = esp && kit.web, radio = esp && !!kit.radio;
  const keys = kit.parts.filter((x) => x.kind === 'knop');
  if (web) loop.push('    gevraagd = web()');
  if (radio) { vars.add('bericht'); loop.push('    van, data = radio.recv(0)', '    if data:', '        bericht = int(data)'); }
  for (const [slot, key] of [['knopA', 'A'], ['knopB', 'B']] as const) {
    const k = keys.find((x) => (x.key ?? 'A') === key), list = p[slot];
    const viaWeb = !!web && !!kit.web![key === 'A' ? 'a' : 'b'];
    if ((!k && !viaWeb) || !list.length) continue;
    const l = picoLines(list, '        ', vars, kit), fromWeb = viaWeb ? "gevraagd == '" + key + "'" : '';
    if (!k) { loop.push('    if ' + fromWeb + ':', ...(l.length ? l : ['        pass'])); continue; }
    const v = picoVar(k);
    /* Net als button_a.was_pressed(): alleen op het moment dat de knop van los naar ingedrukt gaat. */
    loop.push('    nu = ' + v + '.value()', (viaWeb ? '    if (nu and not was_' + key.toLowerCase() + ') or ' + fromWeb + ':' : '    if nu and not was_' + key.toLowerCase() + ':'), ...(l.length ? l : ['        pass']), '    was_' + key.toLowerCase() + ' = nu');
  }
  loop.push(...picoLines(p.steeds, '    ', vars, kit));
  const edges = keys.filter((k) => p[k.key === 'B' ? 'knopB' : 'knopA'].length).map((k) => 'was_' + (k.key ?? 'A').toLowerCase());
  const inLoop = [...vars, ...edges];
  const globals = inLoop.length && loop.length;
  const usesTemp = JSON.stringify(p).includes('"s":"temperatuur"');
  return ['from machine import Pin, ADC' + (usesSleep(p) ? ', deepsleep' : ''), 'import time', ...(usesRandom(p) ? ['import random'] : []), ...(web || radio ? ['import network'] : []), ...(web ? ['import socket'] : []), ...(radio ? ['import espnow'] : []), '', ...setup, '', ...(usesTemp && !esp ? TEMP_PY : []), ...(usesDivide(p) ? DIVIDE_PY : []),
    ...(radio ? RADIO_PY : []),
    ...(web ? webPy(kit, [...vars].filter((v) => !radio || v !== 'bericht')) : []),
    ...inLoop.filter((v) => !start.some((l) => l.startsWith(v + ' = '))).map((v) => v + ' = 0'),
    ...start, ...(globals || start.length ? [''] : []), 'while True:', ...loop, '    time.sleep_ms(' + LOOP_MS + ')', ''].join('\n');
}

/* ---------- Een programma van buiten nakijken (van Sam, of uit een bestand) ---------- */
const SENSORS: Sensor[] = ['temperatuur', 'licht', 'kompas', 'kantel', 'geluid', 'magneet', ...ROBOT_SENSORS, ...PIN_SENSORS];
const clampN = (v: unknown, lo: number, hi: number, fallback = 0): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : fallback);
const varName = (v: unknown): string | null => (typeof v === 'string' && /^[a-z][a-z0-9_]{0,15}$/i.test(v) ? v.toLowerCase() : null);
const pinOf = (v: unknown): Pin | null => (v === 0 || v === 1 || v === 2 ? v : null);

/**
 * Maakt van onbekende JSON een veilig programma: alleen bekende blokken, getallen binnen de grenzen,
 * hooguit 6 lagen diep en 200 blokken. Een blok dat niet klopt valt weg. null als er niets bruikbaars over is.
 */
export function cleanProgram(raw: unknown, robot = false): Program | null {
  if (!raw || typeof raw !== 'object') return null;
  let count = 0;
  const expr = (e: unknown, depth: number): Expr | null => {
    if (!e || typeof e !== 'object' || depth > 6) return null;
    const x = e as Record<string, unknown>;
    switch (x.k) {
      case 'getal': return { k: 'getal', v: clampN(x.v, -100000, 100000) };
      case 'var': { const n = varName(x.n); return n ? { k: 'var', n } : null; }
      case 'willekeurig': return { k: 'willekeurig', min: clampN(x.min, -10000, 10000), max: clampN(x.max, -10000, 10000, 10) };
      case 'sensor': return SENSORS.includes(x.s as Sensor) ? { k: 'sensor', s: x.s as Sensor } : null;
      case 'knop': return x.b === 'A' || x.b === 'B' ? { k: 'knop', b: x.b } : null;
      case 'vergelijk': case 'reken': {
        const a = expr(x.a, depth + 1), b = expr(x.b, depth + 1);
        if (!a || !b) return null;
        if (x.k === 'vergelijk') return ['<', '>', '='].includes(x.op as string) ? { k: 'vergelijk', op: x.op as '<' | '>' | '=', a, b } : null;
        return x.op === '+' || x.op === '-' || x.op === '/' ? { k: 'reken', op: x.op, a, b } : null;
      }
      default: return null;
    }
  };
  const list = (v: unknown, depth: number): Stmt[] => (Array.isArray(v) ? v.map((s) => stmt(s, depth)).filter((s): s is Stmt => !!s) : []);
  const stmt = (s: unknown, depth: number): Stmt | null => {
    if (!s || typeof s !== 'object' || depth > 6 || ++count > 200) return null;
    const x = s as Record<string, unknown>;
    switch (x.k) {
      case 'plaatje': return typeof x.p === 'string' && x.p in IMAGES ? { k: 'plaatje', p: x.p as ImageName } : null;
      case 'toongetal': { const e = expr(x.e, depth); return e ? { k: 'toongetal', e } : null; }
      case 'tekst': return typeof x.t === 'string' && x.t.trim() ? { k: 'tekst', t: x.t.replace(/[^\x20-\x7e]/g, '').slice(0, 40) } : null;
      case 'wis': return { k: 'wis' };
      case 'lichtje': return { k: 'lichtje', x: clampN(x.x, 0, 4), y: clampN(x.y, 0, 4), aan: x.aan !== false };
      case 'wacht': return { k: 'wacht', ms: clampN(x.ms, 0, 60000, 500) };
      case 'herhaal': return { k: 'herhaal', n: clampN(x.n, 1, 1000, 2), body: list(x.body, depth + 1) };
      case 'als': { const c = expr(x.c, depth); return c ? { k: 'als', c, dan: list(x.dan, depth + 1), anders: list(x.anders, depth + 1) } : null; }
      case 'zet': case 'verhoog': { const n = varName(x.n), e = expr(x.e, depth); return n && e ? { k: x.k, n, e } : null; }
      case 'motoren': return robot ? { k: 'motoren', l: clampN(x.l, -100, 100), r: clampN(x.r, -100, 100) } : null;
      case 'stop': return robot ? { k: 'stop' } : null;
      case 'pin': { const p = pinOf(x.p); return p !== null ? { k: 'pin', p, aan: x.aan !== false } : null; }
      case 'servo': { const p = pinOf(x.p); return p !== null ? { k: 'servo', p, hoek: clampN(x.hoek, 0, 180, 90) } : null; }
      case 'grafiek': { const e = expr(x.e, depth); return e ? { k: 'grafiek', e } : null; }
      case 'slaap': return { k: 'slaap', ms: clampN(x.ms, 0, 3600000, 10000) };
      case 'stuur': { const e = expr(x.e, depth); return e ? { k: 'stuur', e } : null; }
      default: return null;
    }
  };
  const r = raw as Record<string, unknown>, out = emptyProgram();
  for (const k of SLOTS) out[k] = list(r[k], 0);
  return SLOTS.some((k) => out[k].length) ? out : null;
}
