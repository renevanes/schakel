/**
 * De computer van Schakel: een echte 8-bit computer met een geheugenchip, op eigen borden. Elke les bouwt verder op
 * het bouwwerk van de vorige les. De gaatjes worden uitgedeeld zoals in De grote rekenmachine (rekenmachine.ts).
 */
import { CAP, LCD_START, PWR, R, W, lcdApply, lcdLeds, num, numState, onBoard, type LcdState, type Leds, type Part, type State, type Wire } from '../core';
import { Plan, kit, lessonOf, press, type Language, type Meta, type Spec, type Words } from './rekenmachine';
import type { Lesson } from './types';

export const COMPUTER_CHAPTER = 8;

/* ---------- Wat de schakeling doet ---------- */

/** De geheugenchip: P1-P4 kiezen de plek, D1-D8 het getal, Schrijf zet het getal op die plek. Q1-Q8 laten de draadjes van de chip zien. */
function memoryLogic(s: State, prev: Leds = {}): Leds {
  const place = num(s, 'P'), out: Leds = {};
  for (const [k, x] of Object.entries(prev)) if (k.startsWith('_m')) out[k] = x;
  let shown: number;
  if (s.S) { shown = num(s, 'D'); out['_m' + place] = shown; } else shown = out['_m' + place] ?? 0;
  for (let i = 0; i < 8; i++) out['Q' + (i + 1)] = (shown >> i) & 1;
  out._read = shown;
  return out;
}

/** De programmateller: Stap telt één verder, Terug maakt hem 0. Met het draadje Teller op 1 kiest de teller de plek. */
function counterLogic(s: State, prev: Leds = {}, was: State = {}): Leds {
  let pc = prev._pc ?? 0;
  if (s.W) pc = 0; else if (s.T && !was.T) pc = (pc + 1) & 15;
  const out = memoryLogic({ ...s, ...numState('P', s.H ? pc : num(s, 'P'), 4) }, prev);
  for (let i = 0; i < 4; i++) out['A' + (i + 1)] = (pc >> i) & 1;
  delete out._read;
  out._pc = pc;
  return out;
}

/**
 * De computer per les. Elke tik wisselt de fase. Bij Halen neemt het opdrachtregister het getal van de bus over en telt
 * de teller één verder. Vanaf De vertaler leest de chip bij Doen de plek uit de opdracht, en voert Doen de opdracht uit.
 */
function cpuLogic(level: number): Lesson['logic'] {
  /* Vanaf Het lettervenster telt bit 7 niet mee: 13 is Toon met bit 7, het Commando voor het scherm. */
  const op = (x: number) => (level >= 10 ? (x >> 4) & 7 : x >> 4);
  return (s, prev = {}, was = {}) => {
    let pc = prev._pc ?? 0, f = prev._f ?? 0, ir = prev._ir ?? 0, a = prev._a ?? 0, o = prev._o ?? 0, flag = prev._c ?? 0;
    const place = (st: State, pcv: number, fv: number, irv: number) => (st.H ? (level >= 4 && fv ? irv & 15 : pcv) : num(st, 'P'));
    /* Bij Bewaar zet het tweede poortje het werkgetal op de bus, en schrijft de chip het weg. */
    const view = (st: State, pcv: number, fv: number, irv: number, av: number, mem: Leds) => {
      const store = level >= 6 && fv && op(irv) === 4;
      return memoryLogic({ ...st, ...numState('P', place(st, pcv, fv, irv), 4), ...(store ? { ...numState('D', av), S: true } : {}) }, mem);
    };
    /* Vanaf Jouw programma kiest het draadje Vanzelf: de knop Stap of de tikker. De 74HC14 draait de tikker om. */
    const clock = (st: State) => (level >= 7 && st.V ? !st.tick : !!st.T);
    if (s.W) { pc = 0; f = 0; ir = 0; a = 0; o = 0; flag = 0; } else if (clock(s) && !clock(was) && !(level >= 6 && f && op(ir) === 0)) {
      const bus = view({ ...was, S: false }, pc, f, ir, a, prev)._read;
      if (!f) { ir = bus; pc = (pc + 1) & 15; } else if (level >= 4) {
        const code = op(ir), k = ir & 15;
        if (code === 1) a = bus; else if (code === 5) o = a;
        else if (level >= 5 && (code === 2 || code === 3)) {
          const r = code === 2 ? a + bus : a + 256 - bus;
          if (level >= 6) flag = r >> 8;
          a = r & 255;
        } else if (level >= 6 && (code === 6 || (code === 7 && (level >= 11 && ir & 128 ? a === 0 : flag)))) pc = k;
      }
      f = f ? 0 : 1;
    }
    const out = view(s, pc, f, ir, a, prev);
    if (level >= 5) { const m = (ir >> 4) & 1, b = out._read; out.over = (a + (m ? 255 - b : b) + m) >> 8; }
    delete out._read;
    for (let i = 0; i < 4; i++) out['A' + (i + 1)] = (pc >> i) & 1;
    for (let i = 0; i < 8; i++) out['I' + (i + 1)] = (ir >> i) & 1;
    if (level >= 4) for (let i = 0; i < 8; i++) { out['R' + (i + 1)] = (a >> i) & 1; out['O' + (i + 1)] = (o >> i) & 1; }
    if (level >= 6) out.vlag = flag;
    if (level >= 7) out.tik = +!!s.tick;
    Object.assign(out, { halen: +!f, doen: f, _pc: pc, _f: f, _ir: ir, _a: a, _o: o, _c: flag });
    return out;
  };
}

/** De computer met geheugen dat blijft: zonder stroom gaat alles uit en vergeten de registers alles, het geheugen niet. */
function lasting(run = cpuLogic(7)): Lesson['logic'] {
  const dark = Object.keys(run({ W: true }, {}, {})).filter((k) => !k.startsWith('_'));
  return (s, prev = {}, was = {}) => {
    if (!s.OFF) return run(s, s.OFF === was.OFF ? prev : Object.fromEntries(Object.entries(prev).filter(([k]) => k.startsWith('_m'))), was);
    const out: Leds = {};
    for (const k of dark) out[k] = 0;
    for (const [k, x] of Object.entries(prev)) if (k.startsWith('_m')) out[k] = x;
    return out;
  };
}

/** Het toetsenbord: bij elke nieuwe toets schuift het getypte getal vier bits op, en komt de toets er onderin bij. */
function keyboardLogic(run = lasting()): Lesson['logic'] {
  const key = (st: State) => { let k = -1; for (let n = 0; n < 16; n++) if (st['K' + n]) k = n; return k; };
  return (s, prev = {}, was = {}) => {
    let typed = prev._k ?? 0;
    if (s.OFF) typed = 0; else if (key(s) >= 0 && key(was) < 0) typed = ((typed << 4) | key(s)) & 255;
    const out = run({ ...s, ...numState('D', typed) }, prev, was);
    if (!s.OFF) for (let i = 0; i < 8; i++) out['G' + (i + 1)] = (typed >> i) & 1; else for (let i = 0; i < 8; i++) out['G' + (i + 1)] = 0;
    out._k = typed;
    return out;
  };
}

/**
 * Het lettervenster: e is hoog tijdens Doen van Toon (ook met bit 7). Als e daalt, leest het scherm het werkgetal:
 * zonder bit 7 als letter, met bit 7 (Commando, 208) als commando.
 */
export const LCD_ID = 'U34';
function screenLogic(level = 10): Lesson['logic'] {
  const run = keyboardLogic(lasting(cpuLogic(level)));
  const e = (l: Leds) => l._f === 1 && ((l._ir ?? 0) >> 4 & 7) === 5;
  const read = (l: Leds): LcdState => ({ chars: Array.from({ length: 32 }, (_, i) => l['~' + LCD_ID + '.' + i] ?? 32), cur: l._lcur ?? 0, on: l['~' + LCD_ID + '.on'] ?? 0, two: l._ltwo ?? 0 });
  return (s, prev = {}, was = {}) => {
    const out = run(s, prev, was);
    let st = s.OFF ? LCD_START() : read(prev);
    if (!s.OFF && e(prev) && !e(out)) st = lcdApply(st, (out._ir ?? 0) & 128 ? 0 : 1, out._a ?? 0);
    Object.assign(out, lcdLeds(LCD_ID, st), { _lcur: st.cur, _ltwo: st.two });
    return out;
  };
}

/* ---------- De lessen ---------- */

interface Built { nl: Lesson[]; en: Lesson[] }
let built: Built | null = null;

const toggle = (P: Plan, ref: string, id: string, board = 1): Wire => {
  const from = P.hole(ref), left = 'abcde'.includes(from.replace(/^\d+:/, '')[0]);
  const w: Wire = { t: 'wire', from, toggle: id, hi: onBoard(board, (left ? 'L' : 'R') + '+'), lo: onBoard(board, (left ? 'L' : 'R') + '-') };
  P.take([w]);
  return w;
};

/** De lessen van de computer van Schakel, in het Nederlands en het Engels, met dezelfde onderdelen. */
export function computer(): Built {
  if (built) return built;
  const P = new Plan(), names = new Map<Part, Words>(), k = kit(P);
  const name = <T extends Part>(p: T, w: Words): T => { names.set(p, w); return p; };
  const lessons: { meta: Meta; specs: Spec[]; boards: number; logic: Lesson['logic'] }[] = [];
  let all: Part[] = [];
  const finish = (meta: Meta, specs: Spec[], boards: number, logic: Lesson['logic']) => {
    lessons.push({ meta, specs, boards, logic });
    all = specs.flatMap((x) => x.add).filter((p) => p.t !== 'power');
  };
  const carry = (gone: Part[], title: Words, why: Words, without: Words): Spec => {
    P.drop(gone);
    return { title, why, without, add: all.filter((p) => !gone.includes(p)), gone, kept: true };
  };
  /* Wat de ene les neerzet en een volgende weer weghaalt. */
  const later: Record<string, Part[]> = {};

  /* ----- Les: De geheugenchip ----- */
  {
    const specs: Spec[] = [];
    const rails = [
      W(P.rail(1, 'L', '+', 30), P.rail(1, 'R', '+', 30)), W(P.rail(1, 'L', '-', 31), P.rail(1, 'R', '-', 31)),
      W(P.rail(1, 'L', '+', 60), P.rail(1, 'R', '+', 60)), W(P.rail(1, 'L', '-', 61), P.rail(1, 'R', '-', 61)),
    ];
    specs.push({ title: ['Pak een nieuw bord: dit wordt bord 1 van je computer. Verbind links en rechts de plus-rijen en de min-rijen.', 'Take a new board: this becomes board 1 of your computer. Join the plus rails and the minus rails on the left and right.'], add: rails,
      why: ['Je computer krijgt eigen borden. Je rekenmachine van 255 mag blijven staan. De geheugenchip krijgt stroom van beide kanten, dus beide kanten moeten plus en min hebben.', 'Your computer gets its own boards. Your calculator up to 255 can stay as it is. The memory chip gets power from both sides, so both sides need plus and minus.'],
      without: ['Zonder deze draadjes heeft maar één kant van het bord stroom.', 'Without these leads only one side of the board has power.'] });
    /* Het poortje krijgt zijn plek meteen, zodat de lampjes er niet onder komen. */
    const U1 = k.chip('AS6C1008', 1, 'U1', 1), U2 = k.chip('74HC245', 34, 'U2', 1);
    specs.push({ title: ['Druk de geheugenchip in: de brede AS6C1008, inkeping naar rij 1. Hij is zo breed dat hij in kolom c en kolom g staat.', 'Press in the memory chip: the wide AS6C1008, notch towards row 1. It is so wide that it sits in column c and column g.'], add: [U1],
      why: ['Dit is het werkgeheugen (RAM) van je computer. Er passen 131072 getallen in. Jouw computer gebruikt er 16: genoeg voor een klein programma.', 'This is the working memory (RAM) of your computer. It holds 131072 numbers. Your computer uses 16 of them: enough for a small program.'],
      without: ['Zonder geheugen kan de computer geen programma onthouden.', 'Without memory the computer cannot remember a program.'] });
    later.sram = [U1, ...k.supply('U1')];
    specs.push({ title: ['Geef de geheugenchip stroom, met een schijfje van 100 nF ernaast.', 'Power the memory chip, with a 100 nF disc next to it.'], add: later.sram.slice(1),
      why: ['Pootje 32 gaat naar plus en pootje 16 naar min. Het schijfje vangt kleine stroomschokjes op.', 'Pin 32 goes to plus and pin 16 to minus. The disc catches tiny power hiccups.'],
      without: ['Zonder stroom vergeet de chip alles. Zonder schijfje kan hij soms een getal verkeerd onthouden.', 'Without power the chip forgets everything. Without the disc it can sometimes remember a number wrongly.'] });
    const free = ['U1.5', 'U1.6', 'U1.7', 'U1.8', 'U1.4', 'U1.3', 'U1.2', 'U1.27', 'U1.26', 'U1.23', 'U1.25', 'U1.28', 'U1.31'];
    specs.push({ title: ['Je gebruikt maar 16 plekken. Zet de dertien andere adrespootjes op min.', 'You only use 16 places. Put the thirteen other address pins on minus.'], add: (later.free = k.ties(free, '-')),
      why: ['Elk adrespootje is een bit van het plaatsnummer. Op min is dat bit altijd 0. Zo blijven alleen de plekken 0 tot en met 15 over.', 'Each address pin is one bit of the place number. On minus that bit is always 0. That leaves only places 0 to 15.'],
      without: ['Een pootje dat zweeft kiest soms 0 en soms 1. Dan leest de chip steeds een andere plek.', 'A pin that floats picks 0 at one moment and 1 at the next. Then the chip keeps reading a different place.'] });
    specs.push({ title: ['Zet de chip aan: pootje 22 en pootje 24 naar min, pootje 30 naar plus.', 'Switch the chip on: pin 22 and pin 24 to minus, pin 30 to plus.'], add: [k.tie('U1.22', '-'), ...(later.oe = [k.tie('U1.24', '-')]), ...(later.ce2 = [k.tie('U1.30', '+')])],
      why: ['Pootje 22 en pootje 30 zeggen samen: deze chip doet mee. Pootje 24 laag zegt: zet wat je onthoudt op je datapootjes.', 'Pin 22 and pin 30 together say: this chip takes part. Pin 24 low says: put what you remember on your data pins.'],
      without: ['Dan slaapt de chip, en zie je niets uit het geheugen.', 'Then the chip sleeps, and you see nothing from the memory.'] });
    const pins = ['U1.12', 'U1.11', 'U1.10', 'U1.9'];
    const plek = ['U1.12', 'U1.11', 'U1.10', 'U1.9'].map((ref, i) => name(toggle(P, ref, 'P' + (i + 1)), ['Plek ' + (1 << i), 'Place ' + (1 << i)]));
    specs.push({ title: ['Vier draadjes kiezen de plek: 1, 2, 4 en 8. Steek het andere eind in min voor 0 en in plus voor 1.', 'Four leads choose the place: 1, 2, 4 and 8. Put the other end in minus for 0 and in plus for 1.'], add: plek,
      why: ['Elke plek in het geheugen heeft een nummer: het adres. Met vier draadjes kies je een adres van 0 tot en met 15.', 'Every place in the memory has a number: the address. With four leads you choose an address from 0 to 15.'],
      without: ['Zonder deze draadjes weet de chip niet welke plek je bedoelt.', 'Without these leads the chip does not know which place you mean.'] });
    const lamps = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'].map((ref, i) => k.lamp(ref, 'Q' + (i + 1), String(1 << i), 'red'));
    specs.push({ title: ['Rode lampjes op de datapootjes van de chip: 1 tot en met 8.', 'Red lights on the data pins of the chip: 1 to 8.'], add: lamps.slice(0, 4).flat(),
      why: ['Op de datapootjes zet de chip het getal dat op de gekozen plek staat. Elk lampje krijgt een stroomrem van 1k.', 'The chip puts the number from the chosen place on its data pins. Every light gets a 1k brake.'],
      without: ['Dan werkt het geheugen wel, maar zie je niet wat erin staat.', 'Then the memory works, but you cannot see what is in it.'] });
    specs.push({ title: ['En 16 tot en met 128.', 'And 16 to 128.'], add: lamps.slice(4).flat(),
      why: ['Acht lampjes samen zijn een getal tot 255, net als in je rekenmachine.', 'Eight lights together are a number up to 255, just like in your calculator.'],
      without: ['Dan zie je alleen de kleine helft van het getal.', 'Then you only see the small half of the number.'] });
    specs.push({ title: ['Druk het poortje in: een 74HC245, inkeping naar rij 1. Geef het stroom, met een schijfje.', 'Press in the gate: a 74HC245, notch towards row 1. Power it, with a disc.'], add: [U2, ...k.supply('U2')],
      why: ['Het poortje zet jouw getal op de datapootjes, maar alleen als je op Schrijf drukt. De rest van de tijd staat het open en mag de chip zelf praten.', 'The gate puts your number on the data pins, but only when you press Write. The rest of the time it stays out of the way and the chip may talk.'],
      without: ['Zonder poortje duwen jouw draadjes en de chip tegelijk op dezelfde pootjes. Wie wint is dan toeval.', 'Without the gate your leads and the chip push on the same pins at the same time. Who wins is then pure chance.'] });
    const data = later.data = ['U2.2', 'U2.3', 'U2.4', 'U2.5', 'U2.6', 'U2.7', 'U2.8', 'U2.9'].map((ref, i) => name(toggle(P, ref, 'D' + (i + 1)), ['Getal ' + (1 << i), 'Number ' + (1 << i)]));
    specs.push({ title: ['Acht draadjes maken het getal dat je wilt bewaren: 1 tot en met 128. Pootje 1 van het poortje naar plus.', 'Eight leads make the number you want to store: 1 to 128. Pin 1 of the gate to plus.'], add: [...data, k.tie('U2.1', '+')],
      why: ['Pootje 1 op plus zegt: van links naar rechts. Wat links op het poortje staat, komt rechts eruit.', 'Pin 1 on plus says: from left to right. What is on the left of the gate comes out on the right.'],
      without: ['Zweeft pootje 1, dan weet het poortje niet welke kant op.', 'If pin 1 floats, the gate does not know which way to go.'] });
    const bus = ['U2.18', 'U2.17', 'U2.16', 'U2.15', 'U2.14', 'U2.13', 'U2.12', 'U2.11'].map((ref, i) => name(k.wire(ref, ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'][i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)]));
    specs.push({ title: ['Blauwe draadjes van de rechterkant van het poortje naar de datapootjes van de chip, voor 1 tot en met 8.', 'Blue leads from the right side of the gate to the data pins of the chip, for 1 to 8.'], add: bus.slice(0, 4),
      why: ['Dit zijn de eerste draadjes van de bus: de weg waarover getallen reizen. Straks praten er meer blokjes over dezelfde bus.', 'These are the first leads of the bus: the road numbers travel along. Later more blocks will talk over the same bus.'],
      without: ['Mist er één, dan komt dat bit nooit in het geheugen. Het getal is dan precies zoveel te klein.', 'If one is missing, that bit never reaches the memory. The number is then too small by exactly that amount.'] });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: bus.slice(4),
      why: ['Acht draadjes naast elkaar: een bus van acht bits.', 'Eight leads side by side: a bus of eight bits.'],
      without: ['Dan onthoudt het geheugen alleen de kleine helft van je getal.', 'Then the memory only keeps the small half of your number.'] });
    const S = k.button(50, 'S', 1), node = onBoard(1, 'e50');
    P.name('Snode', node, onBoard(1, 'f50'));
    specs.push({ title: ['De knop Schrijf, over de gleuf. Een stroomrem van 10k houdt hem hoog. De andere kant gaat naar min.', 'The Write button, across the gap. A 10k brake keeps it high. The other side goes to minus.'],
      add: [name(S, ['Knop Schrijf', 'Write button']), R(P.hole('Snode'), P.railBy(node, '+'), 10000), W(P.hole(onBoard(1, 'e52')), P.railBy(onBoard(1, 'e52'), '-'))],
      why: ['Loslaten is 1: lezen. Indrukken is 0: schrijven. Bij veel chips betekent 0 juist: doe het.', 'Released is 1: read. Pressed is 0: write. For many chips 0 means: do it.'],
      without: ['Zonder stroomrem zweeft de knop als je hem loslaat.', 'Without the brake the button floats when you let go.'] });
    specs.push({ title: ['Schrijf gaat naar pootje 29 van de chip en pootje 19 van het poortje.', 'Write goes to pin 29 of the chip and pin 19 of the gate.'], add: [...(later.we = [k.wire('Snode', 'U1.29', 'purple')]), k.wire('Snode', 'U2.19', 'purple')],
      why: ['Druk je op Schrijf, dan gaat het poortje open en zet het jouw getal op de bus. Tegelijk zegt pootje 29: onthoud wat op de bus staat. Laat je los, dan sluit het poortje en laat de chip weer zien wat hij weet.', 'When you press Write, the gate opens and puts your number on the bus. At the same time pin 29 says: remember what is on the bus. When you let go, the gate closes and the chip shows what it knows again.'],
      without: ['Zonder pootje 29 onthoudt de chip niets. Zonder pootje 19 komt jouw getal nooit op de bus.', 'Without pin 29 the chip remembers nothing. Without pin 19 your number never reaches the bus.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1: rood op plus, zwart op min.', 'Connect the power to board 1: red to plus, black to minus.'], add: [PWR('L')],
      why: ['Na het aanzetten staan er willekeurige getallen in het geheugen. Schrijf eerst je eigen getallen erin.', 'After switching on there are random numbers in the memory. Write your own numbers into it first.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    later.plek = plek;
    finish(geheugenchip(), specs, 1, (st, prev) => { const o = memoryLogic(st, prev); delete o._read; return o; });
    P.name('A0', pins[0]); P.name('A1', pins[1]); P.name('A2', pins[2]); P.name('A3', pins[3]);
  }

  /* ----- Les: De programmateller ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.plek,
      ['Je geheugen van de vorige les is bord 1. Trek de vier draadjes Plek uit de chip.', 'Your memory from the previous lesson is board 1. Pull the four Place leads out of the chip.'],
      ['De plek komt straks van een kiezer. Die kiest tussen jouw draadjes en de programmateller.', 'The place will come from a chooser. It chooses between your leads and the program counter.'],
      ['Blijven ze zitten, dan duwen de draadjes en de kiezer tegen elkaar in. Dan weet je niet welke plek de chip leest.', 'If they stay in, the leads and the chooser push against each other. Then you cannot tell which place the chip reads.']));
    specs.push({ title: ['Leg bord 2 rechts naast bord 1 en geef het stroom.', 'Place board 2 to the right of board 1 and give it power.'], add: k.board(2),
      why: ['Twee draadjes brengen plus en min van bord 1 naar bord 2. De andere draadjes verbinden de rijen van bord 2.', 'Two leads bring plus and minus from board 1 to board 2. The other leads join the rails of board 2.'],
      without: ['Zonder deze draadjes heeft bord 2 geen stroom, of maar op een deel van de rijen.', 'Without these leads board 2 has no power, or only on part of its rails.'] });
    const U3 = k.chip('74HC161', 2, 'U3', 2), U4 = k.chip('74HC157', 12, 'U4', 2), U5 = k.chip('74HC14', 23, 'U5', 2);
    specs.push({ title: ['Druk drie blokjes in op bord 2, inkepingen naar rij 1: een 74HC161, een 74HC157 en een 74HC14. Geef ze stroom, elk met een schijfje.', 'Press three blocks into board 2, notches towards row 1: a 74HC161, a 74HC157 and a 74HC14. Power them, each with a disc.'], add: [U3, U4, U5, ...k.supply('U3'), ...k.supply('U4'), ...k.supply('U5')],
      why: ['De 74HC161 wordt de programmateller: hij wijst aan welke plek aan de beurt is. De 74HC157 is de kiezer. De 74HC14 maakt van een druk op de knop één nette tik.', 'The 74HC161 becomes the program counter: it points at the place whose turn it is. The 74HC157 is the chooser. The 74HC14 turns a press of the button into one clean tick.'],
      without: ['Zonder stroom doen de blokjes niets. Zonder schijfje telt de teller soms een stap te veel.', 'Without power the blocks do nothing. Without the disc the counter sometimes counts one step too many.'] });
    const enable = k.ties(['U3.7', 'U3.10'], '+');
    later.enable = enable;
    specs.push({ title: ['Zet de teller op tellen: pootjes 7, 9 en 10 naar plus. Pootjes 3 tot en met 6 naar min.', 'Set the counter to count: pins 7, 9 and 10 to plus. Pins 3 to 6 to minus.'], add: [...enable, ...(later.pcload = [k.tie('U3.9', '+'), ...k.ties(['U3.3', 'U3.4', 'U3.5', 'U3.6'], '-')])],
      why: ['Met 7 en 10 op plus telt de teller bij elke tik één verder. Met 9 op plus laadt hij niets. De pootjes 3 tot en met 6 gebruik je pas later, bij Spring.', 'With 7 and 10 on plus the counter moves one on at every tick. With 9 on plus it loads nothing. You only use pins 3 to 6 later, for Jump.'],
      without: ['Zweeft een van deze pootjes, dan telt de teller soms niet of springt hij naar een rare plek.', 'If one of these pins floats, the counter sometimes does not count or jumps to a strange place.'] });
    const T = k.button(32, 'T', 2), tnode = onBoard(2, 'e32');
    P.name('Tnode', tnode, onBoard(2, 'f32'));
    specs.push({ title: ['De knop Stap, over de gleuf. Een stroomrem van 100k houdt hem hoog, het schijfje dempt het natrillen. De 74HC14 geeft de tik aan de teller.', 'The Step button, across the gap. A 100k brake keeps it high, the disc damps the bouncing. The 74HC14 gives the tick to the counter.'],
      add: [name(T, ['Knop Stap', 'Step button']), R(P.hole('Tnode'), P.railBy(tnode, '+'), 100000), CAP(P.hole(onBoard(2, 'f32')), P.railBy(onBoard(2, 'f32'), '-'), 0.1), W(P.hole(onBoard(2, 'e34')), P.railBy(onBoard(2, 'e34'), '-')), ...(later.tnode = [k.wire('Tnode', 'U5.1')]), k.wire('U5.2', 'U3.2', 'purple')],
      why: ['Druk je op Stap, dan wordt pootje 2 van de 74HC14 hoog. Op dat moment telt de teller één verder.', 'When you press Step, pin 2 of the 74HC14 goes high. At that moment the counter moves one on.'],
      without: ['Zonder 74HC14 en schijfje telt één druk soms twee of drie keer.', 'Without the 74HC14 and the disc one press sometimes counts two or three times.'] });
    const Wb = k.button(37, 'W', 2), wnode = onBoard(2, 'e37');
    P.name('Wnode', wnode, onBoard(2, 'f37'));
    specs.push({ title: ['De knop Terug, ook over de gleuf. Een stroomrem van 10k houdt hem hoog. Drukken zet de teller op 0.', 'The Back button, also across the gap. A 10k brake keeps it high. Pressing it sets the counter to 0.'],
      add: [name(Wb, ['Knop Terug', 'Back button']), R(P.hole('Wnode'), P.railBy(wnode, '+'), 10000), W(P.hole(onBoard(2, 'e39')), P.railBy(onBoard(2, 'e39'), '-')), k.wire('Wnode', 'U3.1')],
      why: ['Pootje 1 van de 74HC161 wist de teller zolang het laag is. Zo begint je programma altijd op plek 0.', 'Pin 1 of the 74HC161 clears the counter while it is low. That way your program always starts at place 0.'],
      without: ['Na het aanzetten staat de teller op een willekeurige plek.', 'After switching on the counter points at a random place.'] });
    specs.push({ title: ['Vijf ingangen van de 74HC14 gebruik je nog niet. Zet ze op min.', 'You do not use five inputs of the 74HC14 yet. Put them on minus.'], add: (later.u5free = k.ties(['U5.3', 'U5.5', 'U5.9', 'U5.11', 'U5.13'], '-')),
      why: ['Een ingang die nergens aan zit, reageert op je hand in de buurt. Op min houdt hij zich rustig.', 'An input that is not connected reacts to your hand nearby. On minus it stays calm.'],
      without: ['Dan kan het blokje warm worden of rare dingen doen.', 'Then the block can get warm or behave strangely.'] });
    const counted = ['U3.14', 'U3.13', 'U3.12', 'U3.11'].map((q, i) => k.lamp(q, 'A' + (i + 1), String(1 << i), 'yellow'));
    specs.push({ title: ['Gele lampjes laten zien waar de teller staat: 1, 2, 4 en 8.', 'Yellow lights show where the counter points: 1, 2, 4 and 8.'], add: counted.flat(),
      why: ['Tel de waarden op van de gele lampjes die branden. Dat is de plek die aan de beurt is.', 'Add up the values of the yellow lights that are on. That is the place whose turn it is.'],
      without: ['Dan telt de teller wel, maar zie je niet waar hij is.', 'Then the counter still counts, but you cannot see where it is.'] });
    const hand = ['U4.2', 'U4.5', 'U4.11', 'U4.14'].map((ref, i) => name(toggle(P, ref, 'P' + (i + 1), 2), ['Plek ' + (1 << i), 'Place ' + (1 << i)]));
    const H = name(toggle(P, 'U4.1', 'H', 2), ['Draadje Teller', 'Counter lead']);
    specs.push({ title: ['De vier draadjes Plek komen nu in de kiezer, op bord 2. Pootje 15 naar min. Het draadje Teller in pootje 1: min is jij kiest, plus is de teller kiest.', 'The four Place leads now go into the chooser, on board 2. Pin 15 to minus. The Counter lead in pin 1: minus means you choose, plus means the counter chooses.'], add: [...hand, k.tie('U4.15', '-'), H],
      why: ['Zo kun je nog steeds zelf een programma in het geheugen zetten. Daarna laat je de teller de plekken langslopen.', 'That way you can still put a program into the memory yourself. Then you let the counter walk past the places.'],
      without: ['Zonder draadje Teller weet de kiezer niet naar wie hij moet luisteren.', 'Without the Counter lead the chooser does not know whom to listen to.'] });
    later.pcmux = [k.wire('U3.14', 'U4.3', 'yellow'), k.wire('U3.13', 'U4.6', 'yellow'), k.wire('U3.12', 'U4.10', 'yellow'), k.wire('U3.11', 'U4.13', 'yellow')];
    specs.push({ title: ['De teller gaat naar de andere ingangen van de kiezer.', 'The counter goes to the other inputs of the chooser.'], add: later.pcmux,
      why: ['Elke ingang van de kiezer heeft een tweelingbroer. Pootje 1 bepaalt wie van de twee doorgaat.', 'Every input of the chooser has a twin. Pin 1 decides which of the two goes through.'],
      without: ['Mist er één, dan slaat de teller plekken over als hij kiest.', 'If one is missing, the counter skips places when it chooses.'] });
    const addr = ['U4.4', 'U4.7', 'U4.9', 'U4.12'].map((ref, i) => name(k.wire(ref, 'A' + i, 'orange'), ['Adres ' + (1 << i), 'Address ' + (1 << i)]));
    specs.push({ title: ['Lange oranje draadjes van de kiezer naar de adrespootjes van de geheugenchip op bord 1.', 'Long orange leads from the chooser to the address pins of the memory chip on board 1.'], add: addr,
      why: ['Dit is de adresbus. Wat de kiezer doorlaat, is de plek die de chip leest of schrijft.', 'This is the address bus. What the chooser lets through is the place the chip reads or writes.'],
      without: ['Mist er één, dan zweeft dat adrespootje en leest de chip steeds een andere plek.', 'If one is missing, that address pin floats and the chip keeps reading a different place.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Na het aanzetten staat de teller ergens. Terug zet hem op plek 0.', 'After switching on the counter points somewhere. Back puts it on place 0.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(programmateller(), specs, 2, counterLogic);
  }

  /* ----- Les: Halen en doen ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.enable,
      ['Je computer van de vorige les. Trek de draadjes van pootje 7 en pootje 10 van de teller op bord 2 naar plus eruit.', 'Your computer from the previous lesson. Pull out the leads from pin 7 and pin 10 of the counter on board 2 to plus.'],
      ['De teller mag niet meer bij elke tik verder. Straks zegt een geheugenvakje wanneer het mag: alleen bij Halen.', 'The counter may no longer move on at every tick. Soon a memory box says when it may: only at Fetch.'],
      ['Blijven ze zitten, dan duwen ze tegen het geheugenvakje in. Dan telt de teller twee keer per opdracht.', 'If they stay in, they push against the memory box. Then the counter counts twice per instruction.']));
    specs.push({ title: ['Leg bord 3 rechts naast bord 2 en geef het stroom.', 'Place board 3 to the right of board 2 and give it power.'], add: k.board(3),
      why: ['Op bord 3 komt de besturing: het deel dat zegt wat er bij elke tik gebeurt.', 'Board 3 gets the control: the part that says what happens at every tick.'],
      without: ['Zonder deze draadjes heeft bord 3 geen stroom, of maar op een deel van de rijen.', 'Without these leads board 3 has no power, or only on part of its rails.'] });
    const U6 = k.chip('74HC74', 2, 'U6', 3), U7 = k.chip('74HC161', 11, 'U7', 3), U8 = k.chip('74HC161', 21, 'U8', 3);
    specs.push({ title: ['Druk drie blokjes in op bord 3, inkepingen naar rij 1: een 74HC74 en twee 74HC161. Geef ze stroom, elk met een schijfje.', 'Press three blocks into board 3, notches towards row 1: a 74HC74 and two 74HC161. Power them, each with a disc.'], add: [U6, U7, U8, ...k.supply('U6'), ...k.supply('U7'), ...k.supply('U8')],
      why: ['Het geheugenvakje in de 74HC74 onthoudt de fase: Halen of Doen. De twee 74HC161 worden samen het opdrachtregister: daar staat de opdracht die de computer nu uitvoert.', 'The memory box in the 74HC74 remembers the phase: Fetch or Do. The two 74HC161 together become the instruction register: it holds the instruction the computer is carrying out now.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    specs.push({ title: ['Het vakje Fase: pootje 4 naar plus, pootje 6 terug naar pootje 2. Het tweede vakje gebruik je niet: pootjes 10 en 13 naar plus, 11 en 12 naar min.', 'The Phase box: pin 4 to plus, pin 6 back to pin 2. You do not use the second box: pins 10 and 13 to plus, 11 and 12 to minus.'],
      add: [k.tie('U6.4', '+'), k.wire('U6.6', 'U6.2'), ...k.ties(['U6.10', 'U6.13'], '+'), ...k.ties(['U6.11', 'U6.12'], '-')],
      why: ['Pootje 6 is het omgekeerde van wat het vakje onthoudt. Gaat dat terug naar de ingang, dan wisselt het vakje bij elke tik: Halen, Doen, Halen, Doen.', 'Pin 6 is the opposite of what the box remembers. When that goes back to the input, the box flips at every tick: Fetch, Do, Fetch, Do.'],
      without: ['Zonder dat draadje blijft de fase hangen en doet de computer steeds hetzelfde.', 'Without that lead the phase gets stuck and the computer keeps doing the same thing.'] });
    specs.push({ title: ['Stap en Terug gaan ook naar bord 3: de tik naar pootje 3 van de 74HC74 en pootje 2 van beide 74HC161, Terug naar hun pootje 1.', 'Step and Back also go to board 3: the tick to pin 3 of the 74HC74 and pin 2 of both 74HC161, Back to their pin 1.'],
      add: [...(later.phaseclk = [k.wire('U3.2', 'U6.3', 'purple'), k.wire('U6.3', 'U7.2', 'purple')]), k.wire('U7.2', 'U8.2', 'purple'), k.wire('Wnode', 'U6.1'), k.wire('U6.1', 'U7.1'), k.wire('U7.1', 'U8.1')],
      why: ['Alle blokjes met geheugen krijgen dezelfde tik. Terug zet alles in één keer op de beginstand: plek 0, fase Halen, opdracht leeg.', 'All blocks with memory get the same tick. Back puts everything in its starting state at once: place 0, phase Fetch, instruction empty.'],
      without: ['Zonder tik gebeurt er op bord 3 niets. Zonder Terug kan de fase na het aanzetten verkeerd om staan.', 'Without a tick nothing happens on board 3. Without Back the phase can be the wrong way round after switching on.'] });
    specs.push({ title: ['De fase stuurt de teller: pootje 6 van de 74HC74 naar pootje 7 en 10 van de teller op bord 2.', 'The phase steers the counter: pin 6 of the 74HC74 to pins 7 and 10 of the counter on board 2.'], add: [k.wire('U6.6', 'U3.7', 'orange'), k.wire('U3.7', 'U3.10', 'orange')],
      why: ['Pootje 6 is hoog bij Halen. Alleen dan telt de teller één verder. Zo gaat hij één plek verder per opdracht, niet per tik.', 'Pin 6 is high at Fetch. Only then does the counter move one on. That way it moves one place per instruction, not per tick.'],
      without: ['Dan blijft de teller staan, of zweeft hij en telt hij als het hem uitkomt.', 'Then the counter stands still, or it floats and counts whenever it likes.'] });
    specs.push({ title: ['Het opdrachtregister: pootje 9 van beide 74HC161 naar pootje 5 van de 74HC74. Pootjes 7 en 10 naar min.', 'The instruction register: pin 9 of both 74HC161 to pin 5 of the 74HC74. Pins 7 and 10 to minus.'], add: [k.wire('U6.5', 'U7.9', 'orange'), k.wire('U7.9', 'U8.9', 'orange'), ...k.ties(['U7.7', 'U7.10', 'U8.7', 'U8.10'], '-')],
      why: ['Pootje 5 is laag bij Halen. Pootje 9 laag zegt: neem bij de tik over wat er binnenkomt. Bij Doen houdt het register de opdracht vast.', 'Pin 5 is low at Fetch. Pin 9 low says: take over what comes in at the tick. At Do the register holds on to the instruction.'],
      without: ['Dan neemt het register bij elke tik iets nieuws over, of nooit.', 'Then the register takes over something new at every tick, or never.'] });
    const bus = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'], into = ['U7.3', 'U7.4', 'U7.5', 'U7.6', 'U8.3', 'U8.4', 'U8.5', 'U8.6'];
    const fetch = bus.map((b, i) => name(k.wire(b, into[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)]));
    specs.push({ title: ['Lange blauwe draadjes van de bus op bord 1 naar het opdrachtregister, voor 1 tot en met 8.', 'Long blue leads from the bus on board 1 to the instruction register, for 1 to 8.'], add: fetch.slice(0, 4),
      why: ['De kleine helft van de opdracht zegt straks met welke plek de computer iets doet.', 'The small half of the instruction will say which place the computer works with.'],
      without: ['Mist er één, dan komt de opdracht verkeerd aan.', 'If one is missing, the instruction arrives wrong.'] });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: fetch.slice(4),
      why: ['De grote helft van de opdracht zegt wat de computer moet doen: laden, optellen, springen.', 'The big half of the instruction says what the computer must do: load, add, jump.'],
      without: ['Dan weet de computer straks niet welke opdracht het is.', 'Then the computer will not know which instruction it is.'] });
    const ir = ['U7.14', 'U7.13', 'U7.12', 'U7.11', 'U8.14', 'U8.13', 'U8.12', 'U8.11'].map((q, i) => k.lamp(q, 'I' + (i + 1), String(1 << i), 'green'));
    specs.push({ title: ['Groene lampjes op het opdrachtregister: 1 tot en met 8.', 'Green lights on the instruction register: 1 to 8.'], add: ir.slice(0, 4).flat(),
      why: ['Zo zie je welke plek de opdracht noemt.', 'This way you see which place the instruction names.'],
      without: ['Dan werkt het wel, maar zie je de opdracht niet.', 'Then it works, but you cannot see the instruction.'] });
    specs.push({ title: ['En 16 tot en met 128.', 'And 16 to 128.'], add: ir.slice(4).flat(),
      why: ['Zo zie je welke opdracht het is.', 'This way you see which instruction it is.'],
      without: ['Dan zie je maar de helft van de opdracht.', 'Then you only see half of the instruction.'] });
    specs.push({ title: ['Twee lampjes voor de fase: geel voor Halen op pootje 6, rood voor Doen op pootje 5.', 'Two lights for the phase: yellow for Fetch on pin 6, red for Do on pin 5.'], add: [...k.lamp('U6.6', 'halen', 'Halen', 'yellow'), ...k.lamp('U6.5', 'doen', 'Doen', 'red')],
      why: ['Zo zie je wat de computer bij de volgende tik gaat doen.', 'This way you see what the computer will do at the next tick.'],
      without: ['Dan moet je de tikken zelf bijhouden.', 'Then you have to keep track of the ticks yourself.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Terug zet de teller op 0 en de fase op Halen. Dan begint je computer netjes bij de eerste opdracht.', 'Back puts the counter on 0 and the phase on Fetch. Then your computer starts neatly at the first instruction.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(halenEnDoen(), specs, 3, cpuLogic(3));
  }

  /* ----- Les: De vertaler ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.pcmux,
      ['Je computer van de vorige les. Trek de vier gele draadjes van de teller naar de kiezer op bord 2 eruit.', 'Your computer from the previous lesson. Pull out the four yellow leads from the counter to the chooser on board 2.'],
      ['Bij Doen moet de chip straks de plek uit de opdracht lezen, niet de plek van de teller. Een tweede kiezer komt ertussen.', 'At Do the chip must soon read the place from the instruction, not the place of the counter. A second chooser goes in between.'],
      ['Blijven ze zitten, dan duwen de teller en de tweede kiezer tegen elkaar in.', 'If they stay in, the counter and the second chooser push against each other.']));
    const U14 = k.chip('74HC157', 44, 'U14', 2), U13 = k.chip('74HC138', 40, 'U13', 3);
    specs.push({ title: ['Druk een tweede 74HC157 in op bord 2, onder de knoppen. Geef hem stroom, met een schijfje. Pootje 15 naar min.', 'Press a second 74HC157 into board 2, below the buttons. Power it, with a disc. Pin 15 to minus.'], add: [U14, ...k.supply('U14'), k.tie('U14.15', '-')],
      why: ['Deze kiezer kiest tussen de teller en de kleine helft van de opdracht. Bij Halen de teller, bij Doen de opdracht.', 'This chooser chooses between the counter and the small half of the instruction. At Fetch the counter, at Do the instruction.'],
      without: ['Dan leest de computer bij Doen de verkeerde plek.', 'Then the computer reads the wrong place at Do.'] });
    specs.push({ title: ['De teller naar de ingangen voor 0 van de nieuwe kiezer, en de kleine helft van de opdracht van bord 3 naar de ingangen voor 1.', 'The counter to the 0 inputs of the new chooser, and the small half of the instruction from board 3 to the 1 inputs.'],
      add: [...['U3.14', 'U3.13', 'U3.12', 'U3.11'].map((q, i) => k.wire(q, ['U14.2', 'U14.5', 'U14.11', 'U14.14'][i], 'yellow')), ...['U7.14', 'U7.13', 'U7.12', 'U7.11'].map((q, i) => k.wire(q, ['U14.3', 'U14.6', 'U14.10', 'U14.13'][i], 'green'))],
      why: ['Elke ingang heeft weer een tweelingbroer. De teller is de ene, de plek uit de opdracht de andere.', 'Every input has a twin again. The counter is one, the place from the instruction the other.'],
      without: ['Mist er één, dan slaat de computer plekken over.', 'If one is missing, the computer skips places.'] });
    specs.push({ title: ['De fase kiest: pootje 5 van de 74HC74 naar pootje 1 van de nieuwe kiezer. Zijn uitgangen naar de oude kiezer.', 'The phase chooses: pin 5 of the 74HC74 to pin 1 of the new chooser. Its outputs go to the old chooser.'],
      add: [k.wire('U6.5', 'U14.1', 'orange'), ...['U14.4', 'U14.7', 'U14.9', 'U14.12'].map((y, i) => k.wire(y, ['U4.3', 'U4.6', 'U4.10', 'U4.13'][i], 'orange'))],
      why: ['Pootje 5 is hoog bij Doen. Dan laat de nieuwe kiezer de plek uit de opdracht door. De oude kiezer laat die door naar de chip als het draadje Teller op 1 staat.', 'Pin 5 is high at Do. Then the new chooser lets the place from the instruction through. The old chooser passes it on to the chip when the Counter lead is on 1.'],
      without: ['Dan blijft de chip steeds de plek van de teller lezen.', 'Then the chip keeps reading the place of the counter.'] });
    specs.push({ title: ['De vertaler: een 74HC138 op bord 3. Geef hem stroom, met een schijfje.', 'The translator: a 74HC138 on board 3. Power it, with a disc.'], add: [U13, ...k.supply('U13')],
      why: ['De vertaler kijkt naar de grote helft van de opdracht en maakt precies één uitgang laag: de uitgang van die opdracht.', 'The translator looks at the big half of the instruction and makes exactly one output low: the output of that instruction.'],
      without: ['Zonder vertaler weet de computer niet wat een opdracht betekent.', 'Without the translator the computer does not know what an instruction means.'] });
    specs.push({ title: ['De grote helft van de opdracht naar de vertaler: 16, 32 en 64 naar pootje 1, 2 en 3, en 128 naar pootje 4. Pootje 5 naar min, en de fase Doen naar pootje 6.', 'The big half of the instruction to the translator: 16, 32 and 64 to pins 1, 2 and 3, and 128 to pin 4. Pin 5 to minus, and the phase Do to pin 6.'],
      add: [k.wire('U8.14', 'U13.1', 'green'), k.wire('U8.13', 'U13.2', 'green'), k.wire('U8.12', 'U13.3', 'green'), ...(later.ir7 = [k.wire('U8.11', 'U13.4', 'green')]), k.tie('U13.5', '-'), k.wire('U6.5', 'U13.6', 'orange')],
      why: ['Pootje 6 zet de vertaler alleen aan bij Doen. Pootje 4 zet hem uit bij opdrachten van 8 en hoger: die gebruikt je computer niet.', 'Pin 6 only switches the translator on at Do. Pin 4 switches it off for instructions 8 and higher: your computer does not use those.'],
      without: ['Dan voert de computer ook bij Halen opdrachten uit, en gaat alles door elkaar.', 'Then the computer also carries out instructions at Fetch, and everything gets mixed up.'] });
    specs.push({ title: ['Leg bord 4 rechts naast bord 3 en geef het stroom.', 'Place board 4 to the right of board 3 and give it power.'], add: k.board(4),
      why: ['Op bord 4 komen het werkgetal en de uitgang.', 'Board 4 gets the working number and the output.'],
      without: ['Zonder deze draadjes heeft bord 4 geen stroom, of maar op een deel van de rijen.', 'Without these leads board 4 has no power, or only on part of its rails.'] });
    const U9 = k.chip('74HC161', 1, 'U9', 4), U10 = k.chip('74HC161', 14, 'U10', 4), U11 = k.chip('74HC161', 32, 'U11', 4), U12 = k.chip('74HC161', 45, 'U12', 4);
    specs.push({ title: ['Druk vier 74HC161 in op bord 4, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'Press four 74HC161 into board 4, notches towards row 1. Power them, each with a disc.'], add: [U9, U10, U11, U12, ...['U9', 'U10', 'U11', 'U12'].flatMap((id) => k.supply(id))],
      why: ['De bovenste twee onthouden samen het werkgetal: het getal waar de computer mee rekent. De onderste twee onthouden de uitgang: wat de computer laat zien.', 'The top two together remember the working number: the number the computer calculates with. The bottom two remember the output: what the computer shows.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    specs.push({ title: ['Alle vier zijn registers: pootjes 7 en 10 naar min. De tik en Terug van bord 3 naar pootje 2 en pootje 1 van elk.', 'All four are registers: pins 7 and 10 to minus. The tick and Back from board 3 to pin 2 and pin 1 of each.'],
      add: [...k.ties(['U9.7', 'U9.10', 'U10.7', 'U10.10', 'U11.7', 'U11.10', 'U12.7', 'U12.10'], '-'), k.wire('U8.2', 'U9.2', 'purple'), k.wire('U9.2', 'U10.2', 'purple'), k.wire('U10.2', 'U11.2', 'purple'), k.wire('U11.2', 'U12.2', 'purple'), k.wire('U8.1', 'U9.1'), k.wire('U9.1', 'U10.1'), k.wire('U10.1', 'U11.1'), k.wire('U11.1', 'U12.1')],
      why: ['Met 7 en 10 op min tellen ze niet. Ze nemen alleen iets over als hun pootje 9 laag is bij een tik.', 'With 7 and 10 on minus they do not count. They only take something over when their pin 9 is low at a tick.'],
      without: ['Dan tellen de registers vanzelf op, of krijgen ze nooit een tik.', 'Then the registers count up by themselves, or never get a tick.'] });
    const bus = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'], intoA = ['U9.3', 'U9.4', 'U9.5', 'U9.6', 'U10.3', 'U10.4', 'U10.5', 'U10.6'];
    const toA = bus.map((b, i) => name(k.wire(b, intoA[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)]));
    later.busA = toA;
    specs.push({ title: ['Lange blauwe draadjes van de bus op bord 1 naar het werkgetal, voor 1 tot en met 8.', 'Long blue leads from the bus on board 1 to the working number, for 1 to 8.'], add: toA.slice(0, 4),
      why: ['Bij de opdracht Laad neemt het werkgetal over wat op de bus staat.', 'For the Load instruction the working number takes over what is on the bus.'],
      without: ['Mist er één, dan laadt de computer een verkeerd getal.', 'If one is missing, the computer loads a wrong number.'] });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: toA.slice(4),
      why: ['De tweede 74HC161 krijgt de grote helft.', 'The second 74HC161 gets the big half.'],
      without: ['Dan laadt de computer alleen de kleine helft.', 'Then the computer only loads the small half.'] });
    const aOut = ['U9.14', 'U9.13', 'U9.12', 'U9.11', 'U10.14', 'U10.13', 'U10.12', 'U10.11'], intoO = ['U11.3', 'U11.4', 'U11.5', 'U11.6', 'U12.3', 'U12.4', 'U12.5', 'U12.6'];
    specs.push({ title: ['Het werkgetal naar de uitgang: van elke uitgang van de bovenste twee blokjes naar de ingang van de onderste twee.', 'The working number to the output: from every output of the top two blocks to the input of the bottom two.'], add: aOut.map((q, i) => k.wire(q, intoO[i], 'yellow')),
      why: ['Bij de opdracht Toon neemt de uitgang het werkgetal over. Daarna blijft het staan, ook als het werkgetal verandert.', 'For the Show instruction the output takes over the working number. Then it stays, even when the working number changes.'],
      without: ['Dan kan de computer niets laten zien.', 'Then the computer cannot show anything.'] });
    specs.push({ title: ['De vertaler stuurt: uitgang Laad (pootje 14) naar pootje 9 van het werkgetal, uitgang Toon (pootje 10) naar pootje 9 van de uitgang.', 'The translator steers: output Load (pin 14) to pin 9 of the working number, output Show (pin 10) to pin 9 of the output.'],
      add: [later.loadA = [k.wire('U13.14', 'U9.9', 'orange')], k.wire('U9.9', 'U10.9', 'orange'), k.wire('U13.10', 'U11.9', 'orange'), k.wire('U11.9', 'U12.9', 'orange')].flat(),
      why: ['Opdracht 1 is Laad: de vertaler maakt pootje 14 laag. Opdracht 5 is Toon: pootje 10 wordt laag. Precies dat register neemt bij de tik iets over.', 'Instruction 1 is Load: the translator makes pin 14 low. Instruction 5 is Show: pin 10 goes low. Exactly that register takes something over at the tick.'],
      without: ['Dan laden de registers nooit, of bij elke opdracht.', 'Then the registers never load, or at every instruction.'] });
    const aLamps = aOut.map((q, i) => k.lamp(q, 'R' + (i + 1), String(1 << i), 'red'));
    specs.push({ title: ['Rode lampjes op het werkgetal.', 'Red lights on the working number.'], add: aLamps.flat(),
      why: ['Zo zie je met welk getal de computer werkt.', 'This way you see which number the computer works with.'],
      without: ['Dan werkt het wel, maar zie je het werkgetal niet.', 'Then it works, but you cannot see the working number.'] });
    const oLamps = ['U11.14', 'U11.13', 'U11.12', 'U11.11', 'U12.14', 'U12.13', 'U12.12', 'U12.11'].map((q, i) => k.lamp(q, 'O' + (i + 1), String(1 << i), 'green'));
    specs.push({ title: ['Groene lampjes op de uitgang.', 'Green lights on the output.'], add: oLamps.flat(),
      why: ['Dit is het scherm van je computer: hier zie je het antwoord van je programma.', 'This is the screen of your computer: here you see the answer of your program.'],
      without: ['Dan rekent je computer wel, maar zie je het antwoord niet.', 'Then your computer calculates, but you cannot see the answer.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Terug zet ook het werkgetal en de uitgang op 0.', 'Back also sets the working number and the output to 0.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(vertaler(), specs, 4, cpuLogic(4));
  }

  /* ----- Les: Rekenen uit het geheugen ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.busA, ...later.loadA],
      ['Je computer van de vorige les. Trek de acht blauwe draadjes van de bus naar het werkgetal eruit, en het oranje draadje van pootje 14 van de vertaler.', 'Your computer from the previous lesson. Pull out the eight blue leads from the bus to the working number, and the orange lead from pin 14 of the translator.'],
      ['Het werkgetal krijgt straks zijn getal van een kiezer: van de bus bij Laad, van het rekenhart bij Plus en Min. En het laadt nu bij drie opdrachten in plaats van één.', 'The working number will get its number from a chooser: from the bus at Load, from the calculating heart at Plus and Minus. And it now loads at three instructions instead of one.'],
      ['Blijven ze zitten, dan duwen de bus en de kiezer tegen elkaar in.', 'If they stay in, the bus and the chooser push against each other.']));
    specs.push({ title: ['Leg bord 5 rechts naast bord 4 en geef het stroom.', 'Place board 5 to the right of board 4 and give it power.'], add: k.board(5),
      why: ['Op bord 5 komt het rekenhart van je computer, net als in Rekenen tot 255.', 'Board 5 gets the calculating heart of your computer, just like in Calculating up to 255.'],
      without: ['Zonder deze draadjes heeft bord 5 geen stroom, of maar op een deel van de rijen.', 'Without these leads board 5 has no power, or only on part of its rails.'] });
    const U16 = k.chip('74HC86', 1, 'U16', 5), U17 = k.chip('74HC86', 11, 'U17', 5), U18 = k.chip('74HC283', 21, 'U18', 5), U19 = k.chip('74HC283', 31, 'U19', 5);
    const U20 = k.chip('74HC157', 42, 'U20', 5), U21 = k.chip('74HC157', 53, 'U21', 5), U15 = k.chip('74HC08', 51, 'U15', 3);
    specs.push({ title: ['Het rekenhart op bord 5: twee 74HC86 en twee 74HC283, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'The calculating heart on board 5: two 74HC86 and two 74HC283, notches towards row 1. Power them, each with a disc.'], add: [U16, U17, U18, U19, ...['U16', 'U17', 'U18', 'U19'].flatMap((id) => k.supply(id))],
      why: ['De 74HC283 tellen op, de 74HC86 draaien het getal om als de computer moet aftrekken. Precies zoals in je rekenmachine van 255.', 'The 74HC283 add, the 74HC86 flip the number when the computer has to subtract. Exactly like in your calculator up to 255.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    const bus = ['U7.3', 'U7.4', 'U7.5', 'U7.6', 'U8.3', 'U8.4', 'U8.5', 'U8.6'];
    const xin = ['U16.1', 'U16.4', 'U16.9', 'U16.12', 'U17.1', 'U17.4', 'U17.9', 'U17.12'], xm = ['U16.2', 'U16.5', 'U16.10', 'U16.13', 'U17.2', 'U17.5', 'U17.10', 'U17.13'], xout = ['U16.3', 'U16.6', 'U16.8', 'U16.11', 'U17.3', 'U17.6', 'U17.8', 'U17.11'];
    const ain = ['U18.5', 'U18.3', 'U18.14', 'U18.12', 'U19.5', 'U19.3', 'U19.14', 'U19.12'], bin = ['U18.6', 'U18.2', 'U18.15', 'U18.11', 'U19.6', 'U19.2', 'U19.15', 'U19.11'], sum = ['U18.4', 'U18.1', 'U18.13', 'U18.10', 'U19.4', 'U19.1', 'U19.13', 'U19.10'];
    const aOut = ['U9.14', 'U9.13', 'U9.12', 'U9.11', 'U10.14', 'U10.13', 'U10.12', 'U10.11'];
    specs.push({ title: ['Lange blauwe draadjes van de bus naar de poortwachters op bord 5. Je tapt de bus af bij het opdrachtregister op bord 3.', 'Long blue leads from the bus to the gatekeepers on board 5. You tap the bus at the instruction register on board 3.'], add: bus.map((b, i) => name(k.wire(b, xin[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)])),
      why: ['Bij Plus en Min komt het tweede getal uit het geheugen, over de bus.', 'For Plus and Minus the second number comes from the memory, over the bus.'],
      without: ['Mist er één, dan rekent de computer met een verkeerd getal.', 'If one is missing, the computer calculates with a wrong number.'] });
    specs.push({ title: ['Aftrekken: bit 16 van de opdracht (bord 3) naar de andere ingang van alle acht poortwachters, en naar pootje 7 van de eerste opteller.', 'Subtract: bit 16 of the instruction (board 3) to the other input of all eight gatekeepers, and to pin 7 of the first adder.'],
      add: [k.wire('U8.14', xm[0], 'yellow'), ...xm.slice(1).map((x, i) => k.wire(xm[i], x, 'yellow')), k.wire(xm[0], 'U18.7', 'yellow')],
      why: ['Plus is opdracht 2 (0010), Min is opdracht 3 (0011). Het enige verschil is bit 16. Is het 1, dan draaien de poortwachters het getal om en komt er 1 bij: zo wordt optellen aftrekken.', 'Plus is instruction 2 (0010), Minus is instruction 3 (0011). The only difference is bit 16. When it is 1, the gatekeepers flip the number and 1 is added: that turns adding into subtracting.'],
      without: ['Dan kan de computer alleen optellen, of rekent hij onzin.', 'Then the computer can only add, or it calculates nonsense.'] });
    specs.push({ title: ['De poortwachters naar de B-ingangen van de optellers. Pootje 9 van de eerste opteller naar pootje 7 van de tweede.', 'The gatekeepers to the B inputs of the adders. Pin 9 of the first adder to pin 7 of the second.'], add: [...xout.map((x, i) => k.wire(x, bin[i], 'blue')), k.wire('U18.9', 'U19.7', 'green')],
      why: ['Wat niet past in de eerste opteller, gaat over één draadje naar de tweede. Daar is het 16 waard.', 'What does not fit in the first adder goes over one lead to the second. There it is worth 16.'],
      without: ['Zonder dat draadje telt de computer alleen tot 15 goed.', 'Without that lead the computer only adds correctly up to 15.'] });
    specs.push({ title: ['Lange draadjes van het werkgetal op bord 4 naar de A-ingangen van de optellers.', 'Long leads from the working number on board 4 to the A inputs of the adders.'], add: aOut.map((q, i) => name(k.wire(q, ain[i], 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Het rekenhart rekent werkgetal plus (of min) het getal van de bus.', 'The calculating heart computes working number plus (or minus) the number from the bus.'],
      without: ['Mist er één, dan klopt de som niet.', 'If one is missing, the sum is wrong.'] });
    specs.push({ title: ['Een rood lampje Over op pootje 9 van de tweede opteller.', 'A red light Over on pin 9 of the second adder.'], add: k.lamp('U19.9', 'over', ['Over', 'Over'][0], 'red'),
      why: ['Bij Plus brandt het als de som niet in 255 past. Bij Min brandt het juist als het getal van de bus erin past. Straks kan de computer daarop springen.', 'At Plus it lights up when the sum does not fit in 255. At Minus it lights up when the number from the bus fits. Soon the computer can jump on it.'],
      without: ['Dan rekent de computer wel, maar zie je niet wanneer hij overloopt.', 'Then the computer calculates, but you cannot see when it overflows.'] });
    specs.push({ title: ['Twee kiezers op bord 5, onderaan. Geef ze stroom, met een schijfje. Pootje 15 van beide naar min.', 'Two choosers at the bottom of board 5. Power them, with a disc. Pin 15 of both to minus.'], add: [U20, U21, ...k.supply('U20'), ...k.supply('U21'), ...k.ties(['U20.15', 'U21.15'], '-')],
      why: ['Deze kiezers bepalen wat het werkgetal overneemt: het getal van de bus of de som van het rekenhart.', 'These choosers decide what the working number takes over: the number from the bus or the sum of the calculating heart.'],
      without: ['Zonder kiezers krijgt het werkgetal niets binnen.', 'Without choosers the working number gets nothing in.'] });
    const ma = ['U20.2', 'U20.5', 'U20.11', 'U20.14', 'U21.2', 'U21.5', 'U21.11', 'U21.14'], mb = ['U20.3', 'U20.6', 'U20.10', 'U20.13', 'U21.3', 'U21.6', 'U21.10', 'U21.13'], my = ['U20.4', 'U20.7', 'U20.9', 'U20.12', 'U21.4', 'U21.7', 'U21.9', 'U21.12'];
    const intoA = ['U9.3', 'U9.4', 'U9.5', 'U9.6', 'U10.3', 'U10.4', 'U10.5', 'U10.6'];
    specs.push({ title: ['De bus naar de ingangen voor 0 van de kiezers, de som naar de ingangen voor 1.', 'The bus to the 0 inputs of the choosers, the sum to the 1 inputs.'], add: [...xin.map((x, i) => k.wire(x, ma[i], 'blue')), ...sum.map((x, i) => k.wire(x, mb[i], 'green'))],
      why: ['Elke ingang heeft weer een tweelingbroer: het getal van de bus en de som.', 'Every input has a twin again: the number from the bus and the sum.'],
      without: ['Mist er één, dan laadt of rekent de computer dat bit verkeerd.', 'If one is missing, the computer loads or calculates that bit wrongly.'] });
    specs.push({ title: ['Bit 32 van de opdracht naar pootje 1 van beide kiezers. Lange draadjes van de kiezers naar de ingangen van het werkgetal op bord 4.', 'Bit 32 of the instruction to pin 1 of both choosers. Long leads from the choosers to the inputs of the working number on board 4.'],
      add: [k.wire('U8.13', 'U20.1', 'yellow'), k.wire('U20.1', 'U21.1', 'yellow'), ...my.map((y, i) => k.wire(y, intoA[i], 'orange'))],
      why: ['Laad is 0001, Plus is 0010, Min is 0011. Bit 32 is 0 bij Laad en 1 bij Plus en Min. Zo kiest de opdracht zelf: bus of som.', 'Load is 0001, Plus is 0010, Minus is 0011. Bit 32 is 0 for Load and 1 for Plus and Minus. That way the instruction chooses itself: bus or sum.'],
      without: ['Dan laadt het werkgetal altijd de bus, of altijd de som.', 'Then the working number always loads the bus, or always the sum.'] });
    specs.push({ title: ['Een 74HC08 (EN) op bord 3, onder de vertaler. Geef hem stroom, met een schijfje.', 'A 74HC08 (AND) on board 3, below the translator. Power it, with a disc.'], add: [U15, ...k.supply('U15'), ...(later.u15free = k.ties(['U15.9', 'U15.10', 'U15.12', 'U15.13'], '-'))],
      why: ['Het werkgetal moet nu bij drie opdrachten laden: Laad, Plus en Min. Twee EN-poortwachters (AND) maken van drie stuurdraadjes één. De twee andere gebruik je niet: hun ingangen op min.', 'The working number must now load at three instructions: Load, Plus and Minus. Two AND gatekeepers turn three control leads into one. You do not use the other two: their inputs on minus.'],
      without: ['Zonder stroom doet het blokje niets.', 'Without power the block does nothing.'] });
    specs.push({ title: ['Uitgangen 14, 13 en 12 van de vertaler door de twee poortwachters, en het antwoord naar pootje 9 van het werkgetal op bord 4.', 'Outputs 14, 13 and 12 of the translator through the two gatekeepers, and the answer to pin 9 of the working number on board 4.'],
      add: [k.wire('U13.14', 'U15.1', 'orange'), k.wire('U13.13', 'U15.2', 'orange'), k.wire('U15.3', 'U15.4', 'orange'), k.wire('U13.12', 'U15.5', 'orange'), k.wire('U15.6', 'U9.9', 'orange')],
      why: ['De uitgangen van de vertaler zijn laag als hun opdracht aan de beurt is. EN (AND) geeft pas 1 als alles 1 is. Is er één laag, dan wordt het antwoord laag, en laadt het werkgetal.', 'The outputs of the translator are low when their instruction is next. AND only gives 1 when everything is 1. If one is low, the answer goes low, and the working number loads.'],
      without: ['Dan laadt het werkgetal bij Plus en Min niet, en rekent de computer niets uit.', 'Then the working number does not load at Plus and Minus, and the computer calculates nothing.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Nu kan je computer laden, rekenen en laten zien.', 'Now your computer can load, calculate and show.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(rekenen(), specs, 5, cpuLogic(5));
  }

  /* ----- Les: Springen, bewaren en stoppen ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.pcload, ...later.we, ...later.phaseclk, ...later.u15free],
      ['Je computer van de vorige les. Haal deze draadjes eruit: vijf bij de teller op bord 2, Schrijf naar pootje 29 op bord 1, twee paarse tikdraadjes op bord 3 en vier draadjes naar min bij de 74HC08.', 'Your computer from the previous lesson. Take out these leads: five at the counter on board 2, Write to pin 29 on board 1, two purple tick leads on board 3 and four leads to minus at the 74HC08.'],
      ['De teller moet straks een nieuwe plek kunnen laden, de chip moet ook bij Bewaar schrijven, en Stop moet de tik kunnen tegenhouden.', 'The counter must soon be able to load a new place, the chip must also write at Store, and Stop must be able to hold back the tick.'],
      ['Blijven ze zitten, dan duwen ze tegen de nieuwe poortwachters in.', 'If they stay in, they push against the new gatekeepers.']));
    specs.push({ title: ['De tik gaat voortaan direct van de teller naar het opdrachtregister: van pootje 2 van de teller op bord 2 naar pootje 2 van de eerste 74HC161 op bord 3.', 'From now on the tick goes straight from the counter to the instruction register: from pin 2 of the counter on board 2 to pin 2 of the first 74HC161 on board 3.'], add: [k.wire('U3.2', 'U7.2', 'purple')],
      why: ['Het vakje Fase krijgt zijn tik straks via een poortwachter. De rest van de computer krijgt de tik zoals altijd.', 'The Phase box will get its tick through a gatekeeper. The rest of the computer gets the tick as always.'],
      without: ['Dan krijgen de registers op bord 3, 4 en 5 geen tik meer.', 'Then the registers on boards 3, 4 and 5 no longer get a tick.'] });
    const U22 = k.chip('74HC245', 54, 'U22', 1);
    specs.push({ title: ['Een tweede poortje onderaan bord 1: een 74HC245. Geef het stroom, met een schijfje. Pootje 1 naar plus.', 'A second gate at the bottom of board 1: a 74HC245. Power it, with a disc. Pin 1 to plus.'], add: [U22, ...k.supply('U22'), k.tie('U22.1', '+')],
      why: ['Dit poortje zet bij Bewaar het werkgetal op de bus, zodat de chip het kan onthouden.', 'This gate puts the working number on the bus at Store, so the chip can remember it.'],
      without: ['Dan kan de computer niets in zijn geheugen terugzetten.', 'Then the computer cannot put anything back into its memory.'] });
    const aOut = ['U9.14', 'U9.13', 'U9.12', 'U9.11', 'U10.14', 'U10.13', 'U10.12', 'U10.11'], gA = ['U22.2', 'U22.3', 'U22.4', 'U22.5', 'U22.6', 'U22.7', 'U22.8', 'U22.9'], gB = ['U22.18', 'U22.17', 'U22.16', 'U22.15', 'U22.14', 'U22.13', 'U22.12', 'U22.11'];
    const io = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'];
    specs.push({ title: ['Lange rode draadjes van het werkgetal op bord 4 naar de linkerkant van het nieuwe poortje.', 'Long red leads from the working number on board 4 to the left side of the new gate.'], add: aOut.map((q, i) => name(k.wire(q, gA[i], 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Zo kan het werkgetal over de bus terug naar het geheugen.', 'That way the working number can travel back over the bus to the memory.'],
      without: ['Mist er één, dan bewaart de computer dat bit verkeerd.', 'If one is missing, the computer stores that bit wrongly.'] });
    specs.push({ title: ['Blauwe draadjes van de rechterkant van het nieuwe poortje naar de datapootjes van de chip.', 'Blue leads from the right side of the new gate to the data pins of the chip.'], add: gB.map((b, i) => name(k.wire(b, io[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)])),
      why: ['Nu praten er drie blokjes op de bus: de chip, jouw poortje en dit poortje. Er mag er steeds maar één tegelijk aan staan.', 'Now three blocks talk on the bus: the chip, your gate and this gate. Only one of them may be on at a time.'],
      without: ['Dan komt het werkgetal nooit bij de chip.', 'Then the working number never reaches the chip.'] });
    specs.push({ title: ['Bewaar: uitgang 11 van de vertaler naar pootje 19 van het nieuwe poortje. De 74HC08 op bord 3 maakt van Schrijf en Bewaar samen het schrijfdraadje voor pootje 29 van de chip.', 'Store: output 11 of the translator to pin 19 of the new gate. The 74HC08 on board 3 combines Write and Store into the write lead for pin 29 of the chip.'],
      add: [k.wire('U13.11', 'U22.19', 'orange'), k.wire('Snode', 'U15.12', 'purple'), k.wire('U13.11', 'U15.13', 'orange'), ...(later.we6 = [k.wire('U15.11', 'U1.29', 'purple')])],
      why: ['Opdracht 4 is Bewaar. Bij Doen gaat het poortje open en wordt pootje 29 laag: de chip onthoudt het werkgetal op de plek uit de opdracht. Met de knop Schrijf kun je nog steeds zelf schrijven.', 'Instruction 4 is Store. At Do the gate opens and pin 29 goes low: the chip remembers the working number at the place from the instruction. With the Write button you can still write yourself.'],
      without: ['Dan kan de computer niets bewaren, of kun jij geen programma meer intypen.', 'Then the computer cannot store anything, or you can no longer type in a program.'] });
    specs.push({ title: ['Spring: de kleine helft van de opdracht op bord 3 naar pootjes 3 tot en met 6 van de teller op bord 2.', 'Jump: the small half of the instruction on board 3 to pins 3 to 6 of the counter on board 2.'], add: ['U7.14', 'U7.13', 'U7.12', 'U7.11'].map((q, i) => k.wire(q, ['U3.3', 'U3.4', 'U3.5', 'U3.6'][i], 'green')),
      why: ['Bij Spring laadt de teller deze plek in plaats van één verder te tellen. Dan gaat het programma daar verder.', 'At Jump the counter loads this place instead of counting one on. Then the program carries on there.'],
      without: ['Dan springt de computer naar een verkeerde plek.', 'Then the computer jumps to a wrong place.'] });
    specs.push({ title: ['Leg bord 6 rechts naast bord 5 en geef het stroom. Druk er een 74HC161 in voor het vlaggetje, met stroom en een schijfje.', 'Place board 6 to the right of board 5 and give it power. Press a 74HC161 into it for the flag, with power and a disc.'], add: [...k.board(6), k.chip('74HC161', 2, 'U23', 6), ...k.supply('U23')],
      why: ['Het vlaggetje onthoudt of de laatste Plus of Min over de rand ging. Bij Min betekent dat: het paste nog.', 'The flag remembers whether the last Plus or Minus went over the edge. At Minus that means: it still fitted.'],
      without: ['Zonder vlaggetje kan de computer niet kiezen of hij springt.', 'Without the flag the computer cannot choose whether to jump.'] });
    specs.push({ title: ['Het vlaggetje: Over van bord 5 naar pootje 3. Pootjes 4, 5, 6, 7 en 10 naar min. Tik en Terug van bord 4. Poortwachter 3 van de 74HC08 op bord 3 (uitgang 13 en 12 van de vertaler) naar pootje 9.', 'The flag: Over from board 5 to pin 3. Pins 4, 5, 6, 7 and 10 to minus. Tick and Back from board 4. Gatekeeper 3 of the 74HC08 on board 3 (outputs 13 and 12 of the translator) to pin 9.'],
      add: [k.wire('U19.9', 'U23.3', 'red'), ...k.ties(['U23.4', 'U23.5', 'U23.6', 'U23.7', 'U23.10'], '-'), k.wire('U12.2', 'U23.2', 'purple'), k.wire('U12.1', 'U23.1'), k.wire('U13.13', 'U15.9', 'orange'), k.wire('U13.12', 'U15.10', 'orange'), k.wire('U15.8', 'U23.9', 'orange'), ...k.lamp('U23.14', 'vlag', 'Vlag', 'yellow')],
      why: ['Alleen bij Plus en Min neemt het vlaggetje Over over. Een geel lampje laat zien wat het onthoudt.', 'Only at Plus and Minus does the flag take over Over. A yellow light shows what it remembers.'],
      without: ['Dan onthoudt het vlaggetje niets, of iets van de verkeerde opdracht.', 'Then the flag remembers nothing, or something from the wrong instruction.'] });
    const U25 = k.chip('74HC00', 55, 'U25', 4), U24 = k.chip('74HC08', 53, 'U24', 2);
    specs.push({ title: ['Twee blokjes met poortwachters: een 74HC00 (NEN) onderaan bord 4 en een 74HC08 (EN) onderaan bord 2. Geef ze stroom, elk met een schijfje. De ingangen die je niet gebruikt naar min.', 'Two blocks with gatekeepers: a 74HC00 (NAND) at the bottom of board 4 and a 74HC08 (AND) at the bottom of board 2. Power them, each with a disc. The inputs you do not use to minus.'],
      add: [U25, U24, ...k.supply('U25'), ...k.supply('U24'), ...(later.u25free = k.ties(['U25.9', 'U25.10'], '-')), ...k.ties(['U25.12', 'U25.13', 'U24.9', 'U24.10', 'U24.12', 'U24.13'], '-')],
      why: ['Ze beslissen of de teller springt, en of de tik door mag naar het vakje Fase.', 'They decide whether the counter jumps, and whether the tick may pass to the Phase box.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    specs.push({ title: ['Spring als over: uitgang 7 van de vertaler (pootje 7) naar beide ingangen van de eerste NEN (NAND). Zijn antwoord en het vlaggetje naar de tweede NEN.', 'Jump if over: output 7 of the translator (pin 7) to both inputs of the first NAND. Its answer and the flag to the second NAND.'],
      add: [k.wire('U13.7', 'U25.1', 'orange'), k.wire('U25.1', 'U25.2', 'orange'), k.wire('U25.3', 'U25.4', 'orange'), ...(later.flagj = [k.wire('U23.14', 'U25.5', 'yellow')])],
      why: ['De tweede NEN (NAND) wordt laag als het Spring als over is én het vlaggetje aan staat. Dan moet de teller springen.', 'The second NAND goes low when it is Jump if over and the flag is on. Then the counter must jump.'],
      without: ['Dan springt de computer nooit, of altijd.', 'Then the computer never jumps, or always.'] });
    specs.push({ title: ['Op bord 2: Spring (pootje 9 van de vertaler) en de tweede NEN (NAND) naar de eerste EN (AND), en zijn antwoord naar pootje 9 van de teller.', 'On board 2: Jump (pin 9 of the translator) and the second NAND to the first AND, and its answer to pin 9 of the counter.'],
      add: [k.wire('U13.9', 'U24.1', 'orange'), k.wire('U25.6', 'U24.2', 'orange'), k.wire('U24.3', 'U3.9', 'orange')],
      why: ['Pootje 9 laag zegt tegen de teller: laad bij de tik de plek uit de opdracht. Dat gebeurt bij Spring altijd, en bij Spring als over alleen met het vlaggetje aan.', 'Pin 9 low tells the counter: load the place from the instruction at the tick. That always happens at Jump, and at Jump if over only with the flag on.'],
      without: ['Dan telt de teller gewoon door en springt het programma nooit.', 'Then the counter just counts on and the program never jumps.'] });
    specs.push({ title: ['Stop: de tik van pootje 2 van de 74HC14 en uitgang 0 van de vertaler (pootje 15) naar de tweede EN (AND). Zijn antwoord naar pootje 3 van de 74HC74 op bord 3.', 'Stop: the tick from pin 2 of the 74HC14 and output 0 of the translator (pin 15) to the second AND. Its answer to pin 3 of the 74HC74 on board 3.'],
      add: [k.wire('U5.2', 'U24.4', 'purple'), k.wire('U13.15', 'U24.5', 'orange'), k.wire('U24.6', 'U6.3', 'purple')],
      why: ['Opdracht 0 is Stop. Bij Doen maakt de vertaler pootje 15 laag, en dan komt er geen tik meer bij het vakje Fase. De computer blijft staan tot je op Terug drukt.', 'Instruction 0 is Stop. At Do the translator makes pin 15 low, and then no more ticks reach the Phase box. The computer stays put until you press Back.'],
      without: ['Dan loopt de computer na het einde van je programma gewoon door, door de getallen heen.', 'Then the computer just carries on after the end of your program, right through the numbers.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Je computer kent nu alle acht opdrachten.', 'Your computer now knows all eight instructions.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(springen(), specs, 6, cpuLogic(6));
  }

  /* ----- Les: Jouw programma ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.tnode,
      ['Je computer van de vorige les. Trek het draadje van de knop Stap naar pootje 1 van de 74HC14 op bord 2 eruit.', 'Your computer from the previous lesson. Pull out the lead from the Step button to pin 1 of the 74HC14 on board 2.'],
      ['Op die plek komt een draadje waarmee je kiest: zelf tikken met Stap, of de tikker laten tikken.', 'In its place comes a lead you use to choose: tick yourself with Step, or let the ticker tick.'],
      ['Blijft het zitten, dan duwen de knop en de tikker tegen elkaar in.', 'If it stays in, the button and the ticker push against each other.']));
    const tk = k.ticker('U26', 59, 3, 100);
    specs.push({ title: ['De tikker onderaan bord 3: een NE555 met een [[emmertje|condensator]] van 100 µF, net als in de les De tikker.', 'The ticker at the bottom of board 3: an NE555 with a 100 µF [[bucket|condensator]], just like in the lesson The ticker.'], add: [tk.chip, ...tk.parts],
      why: ['De tikker tikt ongeveer elke anderhalve seconde. Zo loopt je computer vanzelf, ook als jij niet drukt.', 'The ticker ticks about every one and a half seconds. That way your computer runs by itself, even when you do not press.'],
      without: ['Zonder tikker moet je voor elke stap zelf op Stap drukken.', 'Without the ticker you have to press Step yourself for every step.'] });
    const out = P.spare('U26.3');
    const V: Wire = { t: 'wire', from: P.hole('U5.1'), toggle: 'V', hi: P.hole(out), lo: P.hole('Tnode') };
    P.take([V]);
    specs.push({ title: ['Een draadje van pootje 3 van de tikker naar een lege rij ernaast. Het draadje Vanzelf in pootje 1 van de 74HC14: het andere eind bij de knop Stap of bij de tikker.', 'A lead from pin 3 of the ticker to an empty row next to it. The Auto lead in pin 1 of the 74HC14: the other end at the Step button or at the ticker.'],
      add: [k.wire('U26.3', out, 'purple'), name(V, ['Draadje Vanzelf', 'Auto lead'])],
      why: ['Steek je het eind bij de knop, dan tik jij. Steek je het bij de tikker, dan tikt de computer zelf. De 74HC14 maakt van allebei een nette tik.', 'If you put the end at the button, you tick. If you put it at the ticker, the computer ticks by itself. The 74HC14 turns both into a clean tick.'],
      without: ['Zweeft het draadje, dan tikt de computer als het hem uitkomt.', 'If the lead floats, the computer ticks whenever it likes.'] });
    specs.push({ title: ['Een geel lampje T knippert mee met de tikker.', 'A yellow light T blinks along with the ticker.'], add: k.lamp('U26.3', 'tik', 'T', 'yellow'),
      why: ['Zo zie je wanneer de tikker tikt.', 'This way you see when the ticker ticks.'],
      without: ['Dan werkt het wel, maar zie je de maat niet.', 'Then it works, but you cannot see the beat.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1, typ je programma in en druk op Terug.', 'Connect the power to board 1, type in your program and press Back.'], add: [PWR('L')],
      why: ['Je computer is af: zes borden vol blokjes die samen een programma uitvoeren.', 'Your computer is finished: six boards full of blocks that together run a program.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(jouwProgramma(), specs, 6, cpuLogic(7));
  }

  /* ----- Les: Geheugen dat blijft ----- */
  {
    const specs: Spec[] = [];
    /* Van de vrije adrespootjes horen pootje 2 (A16) en 31 (A15) bij de oude chip. De EEPROM heeft ze niet. */
    const old = [later.sram[0], later.sram[1], later.sram[3], later.free[6], later.free[12], ...later.oe, ...later.we6, later.u5free[0], later.u5free[1]];
    specs.push(carry(old,
      ['Je computer van de vorige les. Trek de geheugenchip voorzichtig uit bord 1, met zijn twee stroomdraadjes en het schijfje. Haal ook deze draadjes eruit: van pootje 2, 24 en 31 van de chip, het paarse draadje naar pootje 29, en de draadjes van pootje 3 en 5 van de 74HC14 op bord 2 naar min.', 'Your computer from the previous lesson. Carefully pull the memory chip out of board 1, with its two power leads and the disc. Also take out these leads: from pins 2, 24 and 31 of the chip, the purple lead to pin 29, and the leads from pins 3 and 5 of the 74HC14 on board 2 to minus.'],
      ['Op de plek van de geheugenchip komt geheugen dat blijft: een EEPROM. Die heeft 28 pootjes in plaats van 32, en hij wil op een andere manier horen dat hij moet schrijven.', 'In the place of the memory chip comes memory that lasts: an EEPROM. It has 28 legs instead of 32, and it wants to be told to write in a different way.'],
      ['Blijven de oude draadjes zitten, dan komen ze straks op de verkeerde pootjes van de nieuwe chip.', 'If the old leads stay in, they end up on the wrong legs of the new chip.']));
    const U27 = k.chip('AT28C256', 3, 'U27', 1);
    specs.push({ title: ['Druk het geheugen dat blijft in: de AT28C256, inkeping naar rij 3. Hij is net zo breed als de oude chip, maar korter: hij staat in rij 3 tot en met 16. Zet een schijfje bij pootje 28.', 'Press in the memory that lasts: the AT28C256, notch towards row 3. It is just as wide as the old chip, but shorter: it sits in rows 3 to 16. Put a disc next to pin 28.'], add: [U27, CAP(P.hole('U27.28'), P.railBy('U27.28', '-'), 0.1)],
      why: ['De makers hebben de pootjes zo gekozen dat ze passen: op rij 3 tot en met 16 doet elk pootje hetzelfde als bij de oude chip. Je draadjes voor de plek, de bus en pootje 20 (bij de oude chip 22) zitten dus meteen goed. Ook de stroom: pootje 28 komt op het draadje naar plus van de oude pootje 30, pootje 14 op het draadje naar min.', 'The makers chose the legs so they fit: in rows 3 to 16 every leg does the same as on the old chip. Your leads for the place, the bus and pin 20 (pin 22 on the old chip) are right straight away. The power too: pin 28 lands on the lead to plus of the old pin 30, pin 14 on the lead to minus.'],
      without: ['Zonder stroom onthoudt hij wel alles, maar kan hij niets laten zien.', 'Without power it still remembers everything, but it cannot show anything.'] });
    specs.push({ title: ['Het schrijfdraadje van de 74HC08 op bord 3 (pootje 11) naar pootje 3 van de 74HC14 op bord 2. Pootje 4 naar pootje 5, en ook naar pootje 22 van de nieuwe chip. Pootje 6 naar pootje 27.', 'The write lead from the 74HC08 on board 3 (pin 11) to pin 3 of the 74HC14 on board 2. Pin 4 to pin 5, and also to pin 22 of the new chip. Pin 6 to pin 27.'],
      add: [k.wire('U15.11', 'U5.3', 'purple'), k.wire('U5.4', 'U5.5', 'purple'), k.wire('U5.4', 'U27.22', 'purple'), k.wire('U5.6', 'U27.27', 'purple')],
      why: ['Pootje 22 laag zegt: laat zien wat je weet. Pootje 27 laag zegt: schrijf. Een EEPROM schrijft alleen als pootje 22 hoog is. De eerste omdraaier maakt pootje 22 hoog zodra je schrijft, de tweede draait het terug voor pootje 27. Zo staat 22 al hoog vlak voordat 27 laag wordt.', 'Pin 22 low says: show what you know. Pin 27 low says: write. An EEPROM only writes when pin 22 is high. The first inverter makes pin 22 high as soon as you write, the second turns it back for pin 27. That way 22 is already high just before 27 goes low.'],
      without: ['Zonder deze draadjes leest de chip wel, maar schrijft hij nooit. Je programma komt er dan niet in.', 'Without these leads the chip reads, but never writes. Your program never gets in.'] });
    specs.push({ title: ['Sluit de voeding aan, typ je programma in en haal daarna de stroom eraf. Sluit hem weer aan en druk op Terug.', 'Connect the power, type in your program and then take the power off. Connect it again and press Back.'], add: [PWR('L')],
      why: ['Je programma staat er nog. Zo bewaart ook je laptop zijn programma’s en foto’s: in geheugen dat blijft.', 'Your program is still there. That is also how your laptop keeps its programs and photos: in memory that lasts.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(geheugenDatBlijft(), specs, 6, lasting());
  }

  /* ----- Les: Het toetsenbord ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.data, ...later.u25free, later.u5free[2], later.u5free[3]],
      ['Je computer van de vorige les. Trek de acht draadjes Getal uit het poortje op bord 1. Haal ook vier draadjes naar min weg: bij pootje 9 en 10 van de 74HC00 op bord 4, en bij pootje 9 en 11 van de 74HC14 op bord 2.', 'Your computer from the previous lesson. Pull the eight Number leads out of the gate on board 1. Also take out four leads to minus: at pins 9 and 10 of the 74HC00 on board 4, and at pins 9 and 11 of the 74HC14 on board 2.'],
      ['Het getal dat je wilt schrijven komt straks van het toetsenbord. De vrije poortwachters helpen daarbij.', 'The number you want to write will come from the keyboard. The free gatekeepers help with that.'],
      ['Blijven de draadjes zitten, dan duwen ze tegen het toetsenbord in.', 'If the leads stay in, they push against the keyboard.']));
    specs.push({ title: ['Leg bord 7 rechts naast bord 6 en geef het stroom.', 'Place board 7 to the right of board 6 and give it power.'], add: k.board(7),
      why: ['Bord 7 wordt je toetsenbord: zestien knoppen onder elkaar.', 'Board 7 becomes your keyboard: sixteen buttons in a row.'],
      without: ['Zonder stroom geven de knoppen niets door.', 'Without power the buttons pass nothing on.'] });
    const keys = Array.from({ length: 16 }, (_, n) => {
      const row = 1 + 3 * n, b = k.button(row, 'K' + n, 7), node = onBoard(7, 'e' + row), low = onBoard(7, 'e' + (row + 2));
      P.name('K' + n + 'node', node, onBoard(7, 'f' + row));
      return [name(b, ['Toets ' + n, 'Key ' + n]), R(P.hole('K' + n + 'node'), P.railBy(node, '+'), 10000), W(P.hole(low), P.railBy(low, '-'))];
    });
    specs.push({ title: ['Zestien knoppen over de gleuf van bord 7, van boven naar beneden toets 0 tot en met 7. Elke knop krijgt een stroomrem van 10k naar plus. De andere kant gaat naar min.', 'Sixteen buttons across the gap of board 7, from top to bottom key 0 to 7. Every button gets a 10k brake to plus. The other side goes to minus.'], add: keys.slice(0, 8).flat(),
      why: ['Losgelaten houdt de stroomrem de knop hoog. Druk je, dan wordt hij laag: deze toets is aan de beurt.', 'Released, the brake keeps the button high. When you press, it goes low: this key is the one.'],
      without: ['Zonder stroomrem zweeft een knop die je loslaat, en denkt het toetsenbord soms dat je drukt.', 'Without the brake a released button floats, and the keyboard sometimes thinks you are pressing.'] });
    specs.push({ title: ['En toets 8 tot en met 15, op dezelfde manier.', 'And keys 8 to 15, the same way.'], add: keys.slice(8).flat(),
      why: ['Zestien toetsen: precies alle getallen die in vier bits passen, van 0 tot en met 15.', 'Sixteen keys: exactly all numbers that fit in four bits, from 0 to 15.'],
      without: ['Dan kun je alleen kleine getallen typen.', 'Then you can only type small numbers.'] });
    const U30 = k.chip('74HC148', 14, 'U30', 6), U31 = k.chip('74HC148', 24, 'U31', 6), U32 = k.chip('74HC00', 34, 'U32', 6);
    const ins = [10, 11, 12, 13, 1, 2, 3, 4];
    specs.push({ title: ['Twee toetsenchips op bord 6: 74HC148, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'Two key chips on board 6: 74HC148, notches towards row 1. Power them, each with a disc.'], add: [U30, U31, ...k.supply('U30'), ...k.supply('U31')],
      why: ['Elke toetsenchip luistert naar acht toetsen, en zegt met drie draadjes welke het is. De onderste doet toets 0 tot en met 7, de bovenste 8 tot en met 15.', 'Each key chip listens to eight keys, and says with three leads which one it is. The lower one does keys 0 to 7, the upper one 8 to 15.'],
      without: ['Zonder toetsenchip heb je zestien draadjes nodig voor zestien toetsen. Met de chip zijn het er vier.', 'Without a key chip you need sixteen leads for sixteen keys. With the chip it is four.'] });
    specs.push({ title: ['Lange draadjes van de knoppen naar de toetsenchips: toets 0 tot en met 7 naar de onderste, 8 tot en met 15 naar de bovenste. Pootje 5 van de bovenste naar min, pootje 15 van de bovenste naar pootje 5 van de onderste.', 'Long leads from the buttons to the key chips: keys 0 to 7 to the lower one, 8 to 15 to the upper one. Pin 5 of the upper one to minus, pin 15 of the upper one to pin 5 of the lower one.'],
      add: [...Array.from({ length: 16 }, (_, n) => name(k.wire('K' + n + 'node', (n < 8 ? 'U31.' : 'U30.') + ins[n % 8], 'white'), ['Toets ' + n, 'Key ' + n])), k.tie('U30.5', '-'), k.wire('U30.15', 'U31.5', 'orange')],
      why: ['Druk je op twee toetsen tegelijk, dan wint de hoogste. Pootje 15 zegt tegen de onderste chip: boven drukt niemand, jij mag. Zo werken ze samen als één chip met zestien toetsen.', 'If you press two keys at once, the highest wins. Pin 15 tells the lower chip: nobody is pressing up here, your turn. That way they work together as one chip with sixteen keys.'],
      without: ['Zonder pootje 15 praten beide chips tegelijk, en krijg je een mengsel van twee toetsen.', 'Without pin 15 both chips talk at once, and you get a mix of two keys.'] });
    specs.push({ title: ['Een 74HC00 (NEN) op bord 6, met stroom en een schijfje. Pootjes 9, 7 en 6 van beide toetsenchips gaan per paar naar een NEN. Pootje 14 van de bovenste naar beide ingangen van de vierde.', 'A 74HC00 (NAND) on board 6, with power and a disc. Pins 9, 7 and 6 of both key chips go in pairs to a NAND. Pin 14 of the upper one to both inputs of the fourth.'],
      add: [U32, ...k.supply('U32'), k.wire('U30.9', 'U32.1', 'orange'), k.wire('U31.9', 'U32.2', 'orange'), k.wire('U30.7', 'U32.4', 'orange'), k.wire('U31.7', 'U32.5', 'orange'), k.wire('U30.6', 'U32.9', 'orange'), k.wire('U31.6', 'U32.10', 'orange'), k.wire('U30.14', 'U32.12', 'orange'), k.wire('U32.12', 'U32.13', 'orange')],
      why: ['De toetsenchips zeggen hun nummer omgekeerd: 0 is aan (actief laag). Een NEN (NAND) draait het om en voegt de twee chips samen. Pootje 14 van de bovenste is laag als er een toets van 8 of hoger is: dat wordt het vierde bit, 8.', 'The key chips say their number upside down: 0 is on (active low). A NAND turns it round and combines the two chips. Pin 14 of the upper one is low when a key of 8 or higher is pressed: that becomes the fourth bit, 8.'],
      without: ['Dan krijg je het nummer van de toets omgekeerd, of alleen van de helft van de toetsen.', 'Then you get the key number upside down, or only for half of the keys.'] });
    specs.push({ title: ['Pootje 14 van beide toetsenchips naar de vrije NEN (NAND) onderaan bord 4 (pootje 9 en 10).', 'Pin 14 of both key chips to the free NAND at the bottom of board 4 (pins 9 and 10).'], add: [k.wire('U30.14', 'U25.9', 'orange'), k.wire('U31.14', 'U25.10', 'orange')],
      why: ['Pootje 14 is laag zodra er op een toets gedrukt wordt. De NEN (NAND) maakt daarvan één draadje dat hoog is bij elke toets: Toets.', 'Pin 14 goes low as soon as a key is pressed. The NAND turns that into one lead that is high at every key: Key.'],
      without: ['Zonder dit draadje weet de computer niet wanneer je een toets indrukt.', 'Without this lead the computer does not know when you press a key.'] });
    const U28 = k.chip('74HC161', 30, 'U28', 3), U29 = k.chip('74HC161', 23, 'U29', 4);
    specs.push({ title: ['Twee 74HC161 als geheugenvakjes: één op bord 3 (rij 30) en één op bord 4 (rij 23). Geef ze stroom, met een schijfje. Pootje 1 naar plus, pootjes 7, 9 en 10 naar min.', 'Two 74HC161 as memory boxes: one on board 3 (row 30) and one on board 4 (row 23). Power them, with a disc. Pin 1 to plus, pins 7, 9 and 10 to minus.'],
      add: [U28, U29, ...k.supply('U28'), ...k.supply('U29'), k.tie('U28.1', '+'), k.tie('U29.1', '+'), ...k.ties(['U28.7', 'U28.9', 'U28.10', 'U29.7', 'U29.9', 'U29.10'], '-')],
      why: ['Met pootje 9 op min laden ze bij elke tik het getal op hun ingangen. Ze onthouden samen het getal dat je typt: de onderste helft en de bovenste helft.', 'With pin 9 on minus they load the number on their inputs at every tick. Together they remember the number you type: the lower half and the upper half.'],
      without: ['Zonder vakjes vergeet de computer je toets zodra je loslaat.', 'Without boxes the computer forgets your key as soon as you let go.'] });
    specs.push({ title: ['De vier antwoorden van de NEN (NAND) op bord 6 (pootje 3, 6, 8 en 11) naar pootje 3 tot en met 6 van het vakje op bord 3. Zijn uitgangen (pootje 14 tot en met 11) naar pootje 3 tot en met 6 van het vakje op bord 4.', 'The four answers of the NAND on board 6 (pins 3, 6, 8 and 11) to pins 3 to 6 of the box on board 3. Its outputs (pins 14 to 11) to pins 3 to 6 of the box on board 4.'],
      add: [...['U32.3', 'U32.6', 'U32.8', 'U32.11'].map((q, i) => k.wire(q, 'U28.' + (3 + i), 'green')), ...['U28.14', 'U28.13', 'U28.12', 'U28.11'].map((q, i) => k.wire(q, 'U29.' + (3 + i), 'green'))],
      why: ['Bij elke toets schuift het getal een plaats op: wat in het onderste vakje stond gaat naar het bovenste, en de nieuwe toets komt onderin. Twee toetsen maken zo één getal: 2 en 10 wordt 2 × 16 + 10 = 42.', 'At every key the number shifts up one place: what was in the lower box moves to the upper one, and the new key comes in at the bottom. Two keys make one number this way: 2 and 10 becomes 2 × 16 + 10 = 42.'],
      without: ['Dan onthoudt de computer alleen je laatste toets.', 'Then the computer only remembers your last key.'] });
    const sp = P.spare('U5.9');
    specs.push({ title: ['De tik voor de vakjes: Toets (pootje 8 van de NEN (NAND) op bord 4) naar een lege rij bij de 74HC14 op bord 2. Een stroomrem van 100k naar pootje 9, een schijfje van 100 nF naar min. Pootje 8 naar pootje 11, en pootje 10 naar pootje 2 van beide vakjes.', 'The tick for the boxes: Key (pin 8 of the NAND on board 4) to an empty row near the 74HC14 on board 2. A 100k brake to pin 9, a 100 nF disc to minus. Pin 8 to pin 11, and pin 10 to pin 2 of both boxes.'],
      add: [k.wire('U25.8', sp, 'purple'), R(P.hole(sp), P.hole('U5.9'), 100000), CAP(P.hole('U5.9'), P.railBy('U5.9', '-'), 0.1), k.wire('U5.8', 'U5.11', 'purple'), k.wire('U5.10', 'U28.2', 'purple'), k.wire('U5.10', 'U29.2', 'purple')],
      why: ['Een knop stuitert: één druk is eerst een paar keer aan en uit. De stroomrem en het schijfje wachten een honderdste seconde, en de 74HC14 maakt er één nette tik van. Dan staat het nummer van de toets al klaar.', 'A button bounces: one press is first on and off a few times. The brake and the disc wait a hundredth of a second, and the 74HC14 turns it into one clean tick. By then the number of the key is ready.'],
      without: ['Zonder schijfje schuift één druk soms twee of drie keer, en staat er een rare waarde in de vakjes.', 'Without the disc one press sometimes shifts two or three times, and a strange value ends up in the boxes.'] });
    const typed = [...['U28.14', 'U28.13', 'U28.12', 'U28.11'], ...['U29.14', 'U29.13', 'U29.12', 'U29.11']];
    const gwires = typed.map((q, i) => name(k.wire(q, 'U2.' + (2 + i), 'blue'), ['Getypt ' + (1 << i), 'Typed ' + (1 << i)]));
    const glamps = typed.map((_, i) => k.lamp('U2.' + (2 + i), 'G' + (i + 1), String(1 << i), 'green'));
    specs.push({ title: ['Lange blauwe draadjes van de vakjes naar de linkerkant van het poortje op bord 1, waar de draadjes Getal zaten. Groene lampjes laten zien wat je typt.', 'Long blue leads from the boxes to the left side of the gate on board 1, where the Number leads were. Green lights show what you type.'],
      add: [...gwires, ...glamps.flat()],
      why: ['Het getypte getal gaat naar het poortje, net als eerst je draadjes. Druk je op Schrijf, dan gaat het in het geheugen.', 'The typed number goes to the gate, just like your leads did. When you press Write, it goes into the memory.'],
      without: ['Dan typ je wel, maar komt er niets in het geheugen.', 'Then you type, but nothing goes into the memory.'] });
    specs.push({ title: ['Sluit de voeding aan. Kies een plek, typ twee toetsen en druk op Schrijf.', 'Connect the power. Choose a place, type two keys and press Write.'], add: [PWR('L')],
      why: ['Eerste toets: de opdracht. Tweede toets: de plek. Typ 1 en 8, en je hebt Laad plek 8.', 'First key: the instruction. Second key: the place. Type 1 and 8, and you have Load place 8.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(hetToetsenbord(), specs, 7, keyboardLogic());
  }

  /* ----- Les: Het lettervenster ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.ir7,
      ['Je computer van de vorige les. Haal het groene draadje van pootje 11 van het tweede opdrachtvakje op bord 3 naar pootje 4 van de vertaler eruit.', 'Your computer from the previous lesson. Take out the green lead from pin 11 of the second instruction box on board 3 to pin 4 of the translator.'],
      ['Bit 7 van de opdracht krijgt een nieuwe taak: het zegt straks tegen het scherm of het werkgetal een letter is of een commando.', 'Bit 7 of the instruction gets a new job: it will tell the screen whether the working number is a letter or a command.'],
      ['Blijft het zitten, dan doet de vertaler niets bij een opdracht met bit 7, ook niet bij Commando.', 'If it stays in, the translator does nothing for an instruction with bit 7, not even for Command.']));
    specs.push({ title: ['Pootje 4 van de vertaler naar min.', 'Pin 4 of the translator to minus.'], add: [k.tie('U13.4', '-')],
      why: ['Nu kijkt de vertaler alleen naar bit 4, 5 en 6. Opdracht 13 (208) doet dan hetzelfde als Toon (80), maar met bit 7 aan.', 'Now the translator only looks at bits 4, 5 and 6. Instruction 13 (208) then does the same as Show (80), but with bit 7 on.'],
      without: ['Zweeft pootje 4, dan doet de vertaler soms niets.', 'If pin 4 floats, the translator sometimes does nothing.'] });
    const U33 = k.chip('74HC00', 41, 'U33', 6);
    specs.push({ title: ['Een 74HC00 (NEN) op bord 6, rij 41, met stroom en een schijfje. Pootjes 9, 10, 12 en 13 naar min.', 'A 74HC00 (NAND) on board 6, row 41, with power and a disc. Pins 9, 10, 12 and 13 to minus.'], add: [U33, ...k.supply('U33'), ...(later.u33free = k.ties(['U33.9', 'U33.10', 'U33.12', 'U33.13'], '-'))],
      why: ['Twee poortwachters draaien straks een seintje om: één voor het moment van schrijven, één voor letter of commando.', 'Two gatekeepers will turn a signal around: one for the moment of writing, one for letter or command.'],
      without: ['Zonder deze blokjes krijgt het scherm zijn seintjes verkeerd om.', 'Without these blocks the screen gets its signals the wrong way round.'] });
    specs.push({ title: ['Uitgang 5 van de vertaler (pootje 10 op bord 3) naar pootje 1 en 2 van de 74HC00. Bit 7 (pootje 11 van het tweede opdrachtvakje) naar pootje 4 en 5.', 'Output 5 of the translator (pin 10 on board 3) to pins 1 and 2 of the 74HC00. Bit 7 (pin 11 of the second instruction box) to pins 4 and 5.'],
      add: [k.wire('U13.10', 'U33.1', 'orange'), k.wire('U33.1', 'U33.2', 'orange'), k.wire('U8.11', 'U33.4', 'green'), k.wire('U33.4', 'U33.5', 'green')],
      why: ['Uitgang 5 is laag tijdens Doen van Toon en Commando. Omgedraaid wordt dat Schrijf voor het scherm (E). Bit 7 omgedraaid zegt: letter (1) of commando (0) (RS).', 'Output 5 is low during Do of Show and Command. Turned around that becomes Write for the screen (E). Bit 7 turned around says: letter (1) or command (0) (RS).'],
      without: ['Dan weet het scherm niet wanneer het moet lezen, of leest het een letter als commando.', 'Then the screen does not know when to read, or reads a letter as a command.'] });
    const U34 = k.chip('LCD1602', 48, LCD_ID, 6);
    specs.push({ title: ['Steek het lettervenster met zijn zestien pootjes in kolom a van bord 6, rij 48 tot en met 63. Pootje 1 en 16 naar min, pootje 2 naar plus, pootje 5 naar min. Een stroomrem van 1k van pootje 3 naar min, en een van 220 van pootje 15 naar plus.', 'Put the letter window with its sixteen pins in column a of board 6, rows 48 to 63. Pins 1 and 16 to minus, pin 2 to plus, pin 5 to minus. A 1k brake from pin 3 to minus, and a 220 one from pin 15 to plus.'],
      add: [U34, ...k.supply(LCD_ID), k.tie(LCD_ID + '.5', '-'), k.tie(LCD_ID + '.16', '-'), R(P.hole(LCD_ID + '.3'), P.railBy(LCD_ID + '.3', '-'), 1000), R(P.hole(LCD_ID + '.15'), P.railBy(LCD_ID + '.15', '+'), 220)],
      why: ['In het scherm zit een eigen chipje (HD44780) dat de letters tekent. Pootje 3 regelt hoe donker de letters zijn, pootje 15 en 16 zijn het lampje erachter. Pootje 5 op min zegt: alleen schrijven.', 'The screen has its own little chip (HD44780) that draws the letters. Pin 3 sets how dark the letters are, pins 15 and 16 are the light behind it. Pin 5 on minus says: only write.'],
      without: ['Zonder de stroomrem op pootje 3 zie je soms alleen blokjes, of helemaal niets.', 'Without the brake on pin 3 you sometimes see only blocks, or nothing at all.'] });
    specs.push({ title: ['Pootje 3 van de 74HC00 naar pootje 6 van het scherm (E). Pootje 6 naar pootje 4 van het scherm (RS).', 'Pin 3 of the 74HC00 to pin 6 of the screen (E). Pin 6 to pin 4 of the screen (RS).'], add: [k.wire('U33.3', LCD_ID + '.6', 'purple'), k.wire('U33.6', LCD_ID + '.4', 'green')],
      why: ['E gaat omhoog aan het begin van Doen en weer omlaag aan het eind. Precies bij het omlaaggaan leest het scherm.', 'E goes up at the start of Do and down again at the end. Exactly when it goes down, the screen reads.'],
      without: ['Dan leest het scherm nooit iets.', 'Then the screen never reads anything.'] });
    /* Het werkgetal ligt ook op de ingangen van het uitgangsvakje; daar is nog plek om af te tappen. */
    const aOut = ['U11.3', 'U11.4', 'U11.5', 'U11.6', 'U12.3', 'U12.4', 'U12.5', 'U12.6'];
    specs.push({ title: ['Lange rode draadjes van het werkgetal naar pootje 7 tot en met 14 van het scherm. Tap het af bij pootje 3 tot en met 6 van de twee uitgangsvakjes op bord 4.', 'Long red leads from the working number to pins 7 to 14 of the screen. Tap it off at pins 3 to 6 of the two output boxes on board 4.'], add: aOut.map((q, i) => name(k.wire(q, LCD_ID + '.' + (7 + i), 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Het scherm krijgt het werkgetal. Elke letter heeft een eigen nummer: A is 65, B is 66, en zo verder (ASCII).', 'The screen gets the working number. Every letter has its own number: A is 65, B is 66, and so on (ASCII).'],
      without: ['Mist er één, dan krijg je een andere letter.', 'If one is missing, you get a different letter.'] });
    specs.push({ title: ['Sluit de voeding aan. Typ het programma voor HOI in en laat het lopen.', 'Connect the power. Type in the program for HOI and let it run.'], add: [PWR('L')],
      why: ['Eerst zet een commando het scherm aan, daarna schrijft Toon drie letters.', 'First a command switches the screen on, then Show writes three letters.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(hetLettervenster(), specs, 7, screenLogic());
  }

  /* ----- Les: Spring als nul ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.flagj, ...later.u33free],
      ['Je computer van de vorige les. Haal het gele draadje van het vlaggetje (pootje 14 op bord 6) naar de NEN (NAND) op bord 4 eruit, en de vier draadjes naar min bij de 74HC00 op bord 6.', 'Your computer from the previous lesson. Take out the yellow lead from the flag (pin 14 on board 6) to the NAND on board 4, and the four leads to minus at the 74HC00 on board 6.'],
      ['Spring als over kijkt straks niet meer altijd naar het vlaggetje. Met bit 7 aan kijkt hij of het werkgetal 0 is. De twee vrije NEN-poorten (NAND) van de 74HC00 maken die keuze.', 'Jump if over will no longer always look at the flag. With bit 7 on it checks whether the working number is 0. The two free NAND gates of the 74HC00 make that choice.'],
      ['Blijven ze zitten, dan duwen ze tegen de nieuwe draadjes in.', 'If they stay in, they push against the new leads.']));
    const U35 = k.chip('74HC32', 49, 'U35', 7), U36 = k.chip('74HC32', 57, 'U36', 7);
    specs.push({ title: ['Twee 74HC32 (OF) onderaan bord 7, op rij 49 en rij 57, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'Two 74HC32 (OR) at the bottom of board 7, at row 49 and row 57, notches towards row 1. Power them, each with a disc.'], add: [U35, U36, ...k.supply('U35'), ...k.supply('U36')],
      why: ['Samen hebben ze acht OF-poortwachters (OR). Zeven ervan kijken of er ergens in het werkgetal een 1 staat.', 'Together they have eight OR gatekeepers. Seven of them check whether there is a 1 anywhere in the working number.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    const aOut = ['U11.3', 'U11.4', 'U11.5', 'U11.6', 'U12.3', 'U12.4', 'U12.5', 'U12.6'], ins = ['U35.1', 'U35.2', 'U35.4', 'U35.5', 'U35.9', 'U35.10', 'U35.12', 'U35.13'];
    specs.push({ title: ['Lange rode draadjes van het werkgetal naar de acht ingangen van de bovenste 74HC32. Tap het af bij pootje 3 tot en met 6 van de twee uitgangsvakjes op bord 4.', 'Long red leads from the working number to the eight inputs of the upper 74HC32. Tap it off at pins 3 to 6 of the two output boxes on board 4.'],
      add: aOut.map((q, i) => name(k.wire(q, ins[i], 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Elke poortwachter kijkt naar twee bits: 1 en 2, 4 en 8, 16 en 32, 64 en 128. Hij geeft 1 als er minstens één aan staat.', 'Each gatekeeper looks at two bits: 1 and 2, 4 and 8, 16 and 32, 64 and 128. It gives 1 if at least one of them is on.'],
      without: ['Mist er één, dan denkt de computer dat het werkgetal 0 is terwijl dat bit nog aan staat.', 'If one is missing, the computer thinks the working number is 0 while that bit is still on.'] });
    specs.push({ title: ['De vier antwoorden gaan naar de onderste 74HC32: pootje 3 en 6 naar pootje 1 en 2, pootje 8 en 11 naar pootje 4 en 5. Pootje 3 en 6 van de onderste naar zijn pootje 9 en 10.', 'The four answers go to the lower 74HC32: pins 3 and 6 to pins 1 and 2, pins 8 and 11 to pins 4 and 5. Pins 3 and 6 of the lower one to its pins 9 and 10.'],
      add: [k.wire('U35.3', 'U36.1', 'orange'), k.wire('U35.6', 'U36.2', 'orange'), k.wire('U35.8', 'U36.4', 'orange'), k.wire('U35.11', 'U36.5', 'orange'), k.wire('U36.3', 'U36.9', 'orange'), k.wire('U36.6', 'U36.10', 'orange')],
      why: ['Zo worden acht bits vier antwoorden, dan twee, dan één. Pootje 8 van de onderste is 1 als er ergens een 1 in het werkgetal staat, en 0 als het werkgetal 0 is. Dat is de nul-vlag, omgekeerd.', 'That way eight bits become four answers, then two, then one. Pin 8 of the lower one is 1 if there is a 1 anywhere in the working number, and 0 if the working number is 0. That is the zero flag, the other way round.'],
      without: ['Dan kijkt de computer maar naar een deel van het werkgetal.', 'Then the computer only looks at part of the working number.'] });
    specs.push({ title: ['Het laatste OF-poortje (pootje 12 en 13 van de onderste 74HC32): pootje 6 van de 74HC00 op bord 6 naar pootje 12, pootje 8 naar pootje 13.', 'The last OR gate (pins 12 and 13 of the lower 74HC32): pin 6 of the 74HC00 on board 6 to pin 12, pin 8 to pin 13.'],
      add: [k.wire('U33.6', 'U36.12', 'green'), k.wire('U36.8', 'U36.13', 'orange')],
      why: ['Pootje 6 van de 74HC00 is bit 7 omgedraaid. Pootje 11 van de 74HC32 wordt alleen 0 als bit 7 aan staat én het werkgetal 0 is.', 'Pin 6 of the 74HC00 is bit 7 turned around. Pin 11 of the 74HC32 only becomes 0 when bit 7 is on and the working number is 0.'],
      without: ['Dan springt Spring als nul nooit.', 'Then Jump if zero never jumps.'] });
    specs.push({ title: ['De twee vrije NEN-poorten (NAND) van de 74HC00 op bord 6: pootje 6 en het vlaggetje (pootje 14 van de 74HC161) naar pootje 9 en 10. Het antwoord daarvan (pootje 8) naar pootje 12, en pootje 11 van de onderste 74HC32 naar pootje 13. Pootje 11 van de 74HC00 naar de NEN op bord 4, waar het vlaggetje zat.', 'The two free NAND gates of the 74HC00 on board 6: pin 6 and the flag (pin 14 of the 74HC161) to pins 9 and 10. Its answer (pin 8) to pin 12, and pin 11 of the lower 74HC32 to pin 13. Pin 11 of the 74HC00 to the NAND on board 4, where the flag was.'],
      add: [k.wire('U33.6', 'U33.9', 'green'), k.wire('U23.14', 'U33.10', 'yellow'), k.wire('U33.8', 'U33.12', 'orange'), k.wire('U36.11', 'U33.13', 'orange'), k.wire('U33.11', 'U25.5', 'yellow')],
      why: ['Pootje 11 is nu het seintje Springen mag. Zonder bit 7 is dat het vlaggetje, zoals altijd. Met bit 7 is het 1 als het werkgetal 0 is. Zo kiest bit 7 tussen Spring als over (112) en Spring als nul (240).', 'Pin 11 is now the signal Jumping allowed. Without bit 7 that is the flag, as always. With bit 7 it is 1 when the working number is 0. That way bit 7 chooses between Jump if over (112) and Jump if zero (240).'],
      without: ['Dan springt de computer nooit meer bij Spring als over en Spring als nul.', 'Then the computer never jumps at Jump if over and Jump if zero any more.'] });
    specs.push({ title: ['Sluit de voeding aan. Typ het programma voor 6 × 7 in en laat het lopen.', 'Connect the power. Type in the program for 6 × 7 and let it run.'], add: [PWR('L')],
      why: ['De lus telt plek 12 af en springt eruit zodra die 0 is.', 'The loop counts place 12 down and jumps out as soon as it is 0.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(springAlsNul(), specs, 7, screenLogic(11));
  }

  const nl = lessons.map((l) => lessonOf(l.meta, l.specs, l.boards, 0, names, { chapter: COMPUTER_CHAPTER, logic: l.logic }));
  const en = lessons.map((l, i) => {
    const e = lessonOf(l.meta, l.specs, l.boards, 1, names, { chapter: COMPUTER_CHAPTER, logic: l.logic });
    return { ...e, steps: e.steps.map((s, j) => ({ ...s, add: nl[i].steps[j].add })) };
  });
  built = { nl, en };
  return built;
}

/* ---------- Wat de leerling leest ---------- */

const at = (place: number, value: number, extra: State = {}): State => ({ ...numState('P', place, 4), ...numState('D', value), ...extra });
const write = (place: number, value: number): State[] => press(at(place, value), 'S');

function geheugenchip(): Meta {
  return {
    slug: 'de-geheugenchip', id: 33, level: 1,
    title: ['De geheugenchip', 'The memory chip'], tech: ['Werkgeheugen (RAM) en een bus', 'Working memory (RAM) and a bus'],
    goal: ['Bouw het geheugen van je computer: zestien plekken waar elk een getal tot 255 in past.', 'Build the memory of your computer: sixteen places that each hold a number up to 255.'],
    intro: {
      what: ['Een nieuw bord met een geheugenchip, een poortje (74HC245), twaalf draadjes, een knop Schrijf en acht rode lampjes.', 'A new board with a memory chip, a gate (74HC245), twelve leads, a Write button and eight red lights.'],
      happens: ['Kies met vier draadjes een plek, bijvoorbeeld 3. Maak met acht draadjes een getal, bijvoorbeeld 5, en druk op Schrijf. Kies daarna een andere plek en kom terug: op plek 3 staat nog steeds 5.', 'Choose a place with four leads, for example 3. Make a number with eight leads, for example 5, and press Write. Then choose another place and come back: place 3 still holds 5.'],
      plan: [['Zet de geheugenchip op een nieuw bord en geef hem stroom.', 'Put the memory chip on a new board and power it.'], ['Kies de plek met vier draadjes en zet lampjes op de datapootjes.', 'Choose the place with four leads and put lights on the data pins.'], ['Zet het poortje en de knop Schrijf erbij.', 'Add the gate and the Write button.'], ['Schrijf getallen op een paar plekken en lees ze terug.', 'Write numbers to a few places and read them back.']],
      learn: ['Je ziet hoe een computer veel getallen onthoudt: elk getal heeft een eigen plek met een nummer, het adres. Je leert ook wat een bus is, en waarom er altijd maar één blokje tegelijk op mag praten.', 'You see how a computer remembers many numbers: each number has its own place with a number, the address. You also learn what a bus is, and why only one block at a time may talk on it.'],
    },
    tryText: ['Kies plek 3, maak het getal 5 en druk op Schrijf. Kies plek 9, maak 200 en druk weer op Schrijf. Ga terug naar plek 3: wat zie je?', 'Choose place 3, make the number 5 and press Write. Choose place 9, make 200 and press Write again. Go back to place 3: what do you see?'],
    predict: {
      q: ['Op plek 3 staat 5. Je maakt met de draadjes het getal 77, maar je drukt niet op Schrijf. Wat laten de lampjes zien?', 'Place 3 holds 5. You make the number 77 with the leads, but you do not press Write. What do the lights show?'],
      opts: [['5', '5'], ['77', '77'], ['82', '82'], ["3","3"]], a: 0,
      why: ['Zonder Schrijf blijft het poortje dicht. De lampjes laten zien wat de chip op plek 3 onthoudt: 5. Pas als je op Schrijf drukt, komt 77 erin.', 'Without Write the gate stays closed. The lights show what the chip remembers in place 3: 5. Only when you press Write does 77 go in.'],
      set: [...write(3, 5), at(3, 77)],
    },
    inputs: [
      ...[4, 3, 2, 1].map((i) => ({ id: 'P' + i, label: ['Plek ' + (1 << (i - 1)), 'Place ' + (1 << (i - 1))] as Words, kind: 'bit' as const })),
      ...[8, 7, 6, 5, 4, 3, 2, 1].map((i) => ({ id: 'D' + i, label: ['Getal ' + (1 << (i - 1)), 'Number ' + (1 << (i - 1))] as Words, kind: 'bit' as const })),
      { id: 'S', label: ['Schrijf', 'Write'], kind: 'press', tap: true },
    ],
    say: (lang: Language) => (s, leds = {}) => {
      const place = num(s, 'P'), d = num(s, 'D'), q = Array.from({ length: 8 }, (_, i) => (leds['Q' + (i + 1)] ? 1 << i : 0)).reduce((a, b) => a + b, 0);
      if (s.S) return ['Je drukt op Schrijf. Het poortje zet ', 'You press Write. The gate puts '][lang] + d + [' op de bus, en de chip onthoudt het op plek ', ' on the bus, and the chip stores it in place '][lang] + place + '.';
      return ['Plek ', 'Place '][lang] + place + [' laat ', ' shows '][lang] + q + [' zien. Druk op Schrijf om er ', '. Press Write to store '][lang] + d + [' neer te zetten.', ' there.'][lang];
    },
    help: [
      [['Branden er lampjes die je niet verwacht, ook bij een lege plek?', 'Do lights come on that you do not expect, even at an empty place?'], ['Na het aanzetten staan er willekeurige getallen in de chip. Schrijf eerst op elke plek die je gebruikt een eigen getal.', 'After switching on there are random numbers in the chip. First write your own number to every place you use.']],
      [['Verandert er niets als je op Schrijf drukt?', 'Does nothing change when you press Write?'], ['Volg de paarse draadjes van de knop naar pootje 29 van de chip en pootje 19 van het poortje. Kijk of pootje 1 van het poortje op plus zit.', 'Follow the purple leads from the button to pin 29 of the chip and pin 19 of the gate. Check that pin 1 of the gate is on plus.']],
      [['Klopt één lampje steeds niet?', 'Is one light always wrong?'], ['Volg het blauwe draadje van dat bit, van het poortje naar de chip. Kijk ook of het draadje van dat getal goed in het poortje zit.', 'Follow the blue lead of that bit, from the gate to the chip. Also check that the lead of that number sits properly in the gate.']],
      [['Lijken twee plekken hetzelfde getal te hebben?', 'Do two places seem to have the same number?'], ['Dan zweeft een adrespootje of mist een draadje Plek. Kijk of alle dertien vrije adrespootjes op min zitten.', 'Then an address pin floats or a Place lead is missing. Check that all thirteen free address pins are on minus.']],
    ],
    snap: ['Het geheugen is een kast met genummerde laatjes. De vier draadjes Plek kiezen een laatje: het adres. Bij lezen zet de chip wat in het laatje ligt op de bus. Bij schrijven zet het poortje jouw getal op de bus, en stopt de chip het in het laatje. Er praat altijd maar één blokje tegelijk op de bus.', 'The memory is a cupboard with numbered drawers. The four Place leads choose a drawer: the address. When reading, the chip puts what is in the drawer on the bus. When writing, the gate puts your number on the bus, and the chip puts it in the drawer. Only one block at a time talks on the bus.'],
    names: ['register', 'bit', 'chip'],
    deeper: [
      { level: 1, h: ['Waarom zestien plekken?', 'Why sixteen places?'], p: ['Vier draadjes maken getallen van 0 tot en met 15: zestien adressen. Je computer heeft straks een programmateller van vier bits, dus meer plekken kan hij toch niet aanwijzen. Zestien is genoeg voor een programma dat aftelt of optelt.', 'Four leads make numbers from 0 to 15: sixteen addresses. Your computer will get a program counter of four bits, so it could not point to more places anyway. Sixteen is enough for a program that counts down or adds up.'] },
      { level: 1, h: ['Vergeet hij het als je de stroom uitzet?', 'Does it forget when you switch off?'], p: ['Ja. Dit soort geheugen heet RAM. Het onthoudt alleen zolang het stroom heeft. Daarom typ je na het aanzetten eerst je programma in. Een telefoon bewaart zijn foto’s in een ander soort geheugen, dat het ook zonder stroom onthoudt.', 'Yes. This kind of memory is called RAM. It only remembers while it has power. That is why you type in your program first after switching on. A phone keeps its photos in another kind of memory that remembers without power too.'] },
      { level: 2, h: ['Drie standen', 'Three states'], p: ['Een gewoon blokje zegt altijd 0 of 1. De datapootjes van de chip en de uitgangen van het poortje kunnen ook zwijgen: ze zijn dan los. Zo kunnen ze op dezelfde draadjes zitten. Praten ze tegelijk, dan duwen ze tegen elkaar in. Schakel meldt dat als: twee uitgangen tegelijk aan.', 'An ordinary block always says 0 or 1. The data pins of the chip and the outputs of the gate can also be silent: they are then loose (tri-state). That way they can share the same leads. If they talk at the same time, they push against each other. Schakel reports that as: two outputs on at the same time.'] },
      { level: 2, h: ['Actief laag', 'Active low'], p: ['Pootje 29 van de chip heet WE met een streepje erboven: write enable, actief laag. Het streepje betekent: 0 is aan. Veel stuurpootjes werken zo, omdat een 0 in het begin van de digitale techniek makkelijker en sneller te maken was.', 'Pin 29 of the chip is called WE with a bar over it: write enable, active low. The bar means: 0 is on. Many control pins work like that, because in the early days of digital electronics a 0 was easier and faster to make.'] },
    ],
    challenge: ['Schrijf op plek 0 tot en met 3 de getallen 1, 2, 4 en 8. Kun je zonder te kijken zeggen wat er op plek 2 staat? Wat gebeurt er als je bij Schrijf vasthoudt en dan een andere plek kiest?', 'Write the numbers 1, 2, 4 and 8 to places 0 to 3. Can you say without looking what is in place 2? What happens if you hold Write and then choose another place?'],
    coach: ['Laat je kind een getal op een plek schrijven en het een paar plekken verder weer opzoeken. Vergelijk het met een kast met laatjes: het laatje heeft een nummer, en er ligt een briefje in. Vraag waarom je de plek kiest vóór je op Schrijf drukt.', 'Ask your child to write a number to a place and find it again a few places later. Compare it with a cupboard with drawers: the drawer has a number, and there is a note inside. Ask why you choose the place before you press Write.'],
    sequence: [
      at(0, 0), ...write(0, 0), ...write(3, 5), at(3, 77), ...write(9, 200), at(9, 0), at(3, 0), ...write(15, 255), at(15, 1), ...write(3, 77), at(0, 99), at(3, 99), at(9, 99),
    ],
    numbers: { Q: ['Uit het geheugen', 'From memory'], P: ['Plek', 'Place'], D: ['Getal', 'Number'] },
  };
}

function programmateller(): Meta {
  const base = geheugenchip();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true };
  return {
    ...base,
    slug: 'de-programmateller', id: 34, level: 2,
    title: ['De programmateller', 'The program counter'], tech: ['Een teller die het adres aanwijst', 'A counter that points at the address'],
    goal: ['Laat een teller de plekken van het geheugen één voor één aanwijzen, zoals een computer zijn programma leest.', 'Let a counter point at the places of the memory one by one, the way a computer reads its program.'],
    intro: {
      what: ['Bord 2 met een teller (74HC161), een kiezer (74HC157), een 74HC14, de knoppen Stap en Terug en vier gele lampjes.', 'Board 2 with a counter (74HC161), a chooser (74HC157), a 74HC14, the Step and Back buttons and four yellow lights.'],
      happens: ['Zet met de hand vier getallen op plek 0 tot en met 3. Zet het draadje Teller op 1 en druk op Terug. Bij elke druk op Stap gaat de teller één plek verder, en zie je het volgende getal.', 'Put four numbers into places 0 to 3 by hand. Set the Counter lead to 1 and press Back. At every press on Step the counter moves one place on, and you see the next number.'],
      plan: [['Haal de draadjes Plek uit de geheugenchip.', 'Take the Place leads out of the memory chip.'], ['Zet de teller, de kiezer en de knoppen op bord 2.', 'Put the counter, the chooser and the buttons on board 2.'], ['Verbind de kiezer met de adrespootjes van de chip.', 'Connect the chooser to the address pins of the chip.'], ['Schrijf vier getallen en loop ze langs met Stap.', 'Write four numbers and walk past them with Step.']],
      learn: ['Je ziet hoe een computer weet welke opdracht aan de beurt is: de programmateller wijst steeds de volgende plek aan. Je leert ook wat een kiezer (multiplexer) doet.', 'You see how a computer knows which instruction is next: the program counter keeps pointing at the next place. You also learn what a chooser (multiplexer) does.'],
    },
    tryText: ['Zet Teller op 0. Schrijf 1 op plek 0, 2 op plek 1, 4 op plek 2 en 8 op plek 3. Zet Teller op 1, druk op Terug en dan een paar keer op Stap. Wat doen de rode lampjes?', 'Set Counter to 0. Write 1 to place 0, 2 to place 1, 4 to place 2 and 8 to place 3. Set Counter to 1, press Back and then press Step a few times. What do the red lights do?'],
    predict: {
      q: ['De teller staat op 3 en het draadje Teller staat op 1. Je drukt één keer op Stap. Welke plek leest de chip nu?', 'The counter is at 3 and the Counter lead is on 1. You press Step once. Which place does the chip read now?'],
      opts: [['4', '4'], ['3', '3'], ['0', '0'], ["5","5"]], a: 0,
      why: ['Bij elke tik telt de teller één verder: van 3 naar 4. Omdat Teller op 1 staat, laat de kiezer de teller door naar de chip.', 'At every tick the counter moves one on: from 3 to 4. Because Counter is on 1, the chooser lets the counter through to the chip.'],
      set: [{ W: true }, {}, ...[0, 1, 2].flatMap(() => press(run, 'T')), ...press(run, 'T'), run],
    },
    inputs: [{ id: 'H', label: ['Teller', 'Counter'], kind: 'bit' }, { id: 'T', label: ['Stap', 'Step'], kind: 'press', tap: true }, { id: 'W', label: ['Terug', 'Back'], kind: 'press', tap: true }, ...base.inputs],
    say: (lang: Language) => (s, leds = {}) => {
      const pc = [1, 2, 3, 4].reduce((a, i) => a + (leds['A' + i] ? 1 << (i - 1) : 0), 0);
      if (s.W) return ['Je drukt op Terug: de teller wijst plek 0 aan.', 'You press Back: the counter points at place 0.'][lang];
      if (s.T) return ['Stap: de teller wijst nu plek ', 'Step: the counter now points at place '][lang] + pc + '.';
      if (!s.H) return base.say(lang)(s, leds) + [' De teller staat op ', ' The counter is at '][lang] + pc + ['. Zet Teller op 1 om hem te laten kiezen.', '. Set Counter to 1 to let it choose.'][lang];
      return base.say(lang)({ ...s, ...numState('P', pc, 4) }, leds);
    },
    help: [
      [['Gaan de gele lampjes niet verder bij Stap?', 'Do the yellow lights not move on at Step?'], ['Kijk of pootjes 7, 9 en 10 van de 74HC161 op plus zitten. Volg dan het paarse draadje van pootje 2 van de 74HC14 naar pootje 2 van de teller.', 'Check that pins 7, 9 and 10 of the 74HC161 are on plus. Then follow the purple lead from pin 2 of the 74HC14 to pin 2 of the counter.']],
      [['Springt de teller twee of drie plekken bij één druk?', 'Does the counter jump two or three places at one press?'], ['Kijk of het schijfje van 100 nF bij de knop Stap zit, en de stroomrem van 100k naar plus.', 'Check that the 100 nF disc sits by the Step button, and the 100k brake to plus.']],
      [['Klopt het getal niet bij de plek van de teller?', 'Does the number not match the place of the counter?'], ['Volg de gele draadjes van de teller naar de kiezer en de oranje draadjes naar de chip. Een omgedraaid paar laat de chip de verkeerde plek lezen.', 'Follow the yellow leads from the counter to the chooser and the orange leads to the chip. A swapped pair makes the chip read the wrong place.']],
      base.help[0],
    ],
    snap: ['De programmateller wijst één plek in het geheugen aan. Bij elke tik telt hij één verder, dus de chip laat steeds het volgende getal zien. De kiezer bepaalt wie het adres maakt: jij met de draadjes, of de teller. Zo leest een computer zijn programma: plek voor plek.', 'The program counter points at one place in the memory. At every tick it moves one on, so the chip shows the next number each time. The chooser decides who makes the address: you with the leads, or the counter. That is how a computer reads its program: place by place.'],
    names: ['teller', 'programma', 'klok'],
    deeper: [
      { level: 1, h: ['Na plek 15', 'After place 15'], p: ['De teller heeft vier lampjes. Na 15 begint hij weer bij 0, net als een klok die na 12 weer bij 1 begint. Een programma dat niet stopt, loopt dus rond.', 'The counter has four lights. After 15 it starts at 0 again, just like a clock that starts at 1 again after 12. A program that does not stop goes round and round.'] },
      { level: 1, h: ['Waarom zelf schrijven?', 'Why write by hand?'], p: ['Je computer heeft geen toetsenbord. Je zet het programma er dus met de hand in: plek kiezen, getal maken, Schrijf. Zo deden de eerste computers het ook, met rijen schakelaars op de voorkant.', 'Your computer has no keyboard. So you put the program in by hand: choose a place, make a number, Write. The first computers worked like that too, with rows of switches on the front.'] },
      { level: 2, h: ['Multiplexer', 'Multiplexer'], p: ['De 74HC157 is een multiplexer: vier keer een keuze uit twee. Pootje 1 (S) laag laat de A-ingangen door, hoog de B-ingangen. Pootje 15 (E) laag zet de kiezer aan. In een processor kiezen zulke multiplexers steeds welke bron een bus of adres mag sturen.', 'The 74HC157 is a multiplexer: four times a choice of two. Pin 1 (S) low lets the A inputs through, high the B inputs. Pin 15 (E) low switches the chooser on. In a processor such multiplexers keep choosing which source may drive a bus or address.'] },
      { level: 2, h: ['PC', 'PC'], p: ['In het Engels heet de programmateller program counter, kort PC. Ook in je laptop zit er een, alleen met 64 bits in plaats van 4. Een sprong in een programma is niets anders dan een nieuw getal in de PC laden. Dat ga je later met pootje 9 doen.', 'The program counter is called PC for short. Your laptop has one too, only with 64 bits instead of 4. A jump in a program is nothing more than loading a new number into the PC. You will do that later with pin 9.'] },
    ],
    challenge: ['Zet op plek 0 tot en met 7 de getallen 1, 2, 4, 8, 16, 32, 64 en 128. Loop ze langs met Stap: wat zie je? Hoe vaak moet je op Stap drukken tot je weer bij plek 0 bent?', 'Put the numbers 1, 2, 4, 8, 16, 32, 64 and 128 in places 0 to 7. Walk past them with Step: what do you see? How many times do you press Step until you are back at place 0?'],
    coach: ['Laat je kind een lichtje laten wandelen: op elke plek een ander lampje. Vraag bij elke druk op Stap welk lampje er nu komt. Zo voelt je kind hoe een computer stap voor stap zijn programma leest.', 'Ask your child to make a light walk: a different light at every place. At every press on Step ask which light comes next. That way your child feels how a computer reads its program step by step.'],
    sequence: [
      { W: true }, {}, ...press(st(0, 1), 'S'), ...press(st(1, 2), 'S'), ...press(st(2, 4), 'S'), ...press(st(3, 8), 'S'), st(3, 0),
      { ...run, W: true }, run, ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(st(5, 0), 'T'), st(0, 0),
      { ...run, W: true }, run, ...press(run, 'T'), ...press({ ...run, ...numState('D', 99) }, 'S'), run, { ...run, ...numState('D', 99) }, st(1, 0),
    ],
    numbers: { ...base.numbers, A: ['Teller', 'Counter'] },
  };
}

function halenEnDoen(): Meta {
  const base = programmateller();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true };
  const op = (leds: Leds) => [1, 2, 3, 4, 5, 6, 7, 8].reduce((a, i) => a + (leds['I' + i] ? 1 << (i - 1) : 0), 0);
  return {
    ...base,
    slug: 'halen-en-doen', id: 35, level: 3,
    title: ['Halen en doen', 'Fetch and do'], tech: ['De opdrachtcyclus en het opdrachtregister', 'The instruction cycle and the instruction register'],
    goal: ['Laat je computer in twee tikken een opdracht ophalen uit het geheugen en klaarzetten om uit te voeren.', 'Let your computer fetch an instruction from the memory in two ticks and get it ready to carry out.'],
    intro: {
      what: ['Bord 3 met een geheugenvakje voor de fase (74HC74), een opdrachtregister van twee 74HC161, acht groene lampjes en twee lampjes Halen en Doen.', 'Board 3 with a memory box for the phase (74HC74), an instruction register of two 74HC161, eight green lights and two lights Fetch and Do.'],
      happens: ['Bij Halen neemt het opdrachtregister het getal over dat op de plek van de teller staat, en telt de teller één verder. Bij Doen gebeurt er nu nog niets: dat bouw je in de volgende lessen. Zo loopt je computer zijn programma af: steeds om en om Halen en Doen.', 'At Fetch the instruction register takes over the number at the place of the counter, and the counter moves one on. At Do nothing happens yet: you build that in the next lessons. That is how your computer walks through its program: Fetch and Do, taking turns.'],
      plan: [['Laat de teller alleen bij Halen tellen.', 'Let the counter count only at Fetch.'], ['Zet het vakje Fase en het opdrachtregister op bord 3.', 'Put the Phase box and the instruction register on board 3.'], ['Verbind de bus met het opdrachtregister.', 'Connect the bus to the instruction register.'], ['Schrijf een paar opdrachten en tik ze langs.', 'Write a few instructions and tick past them.']],
      learn: ['Je ziet hoe elke computer werkt: opdracht halen, opdracht doen, steeds opnieuw. Dat heet de opdrachtcyclus. Je leert ook waarom de opdracht in een eigen register komt.', 'You see how every computer works: fetch an instruction, do it, again and again. That is called the instruction cycle. You also learn why the instruction goes into a register of its own.'],
    },
    tryText: ['Zet Teller op 0 en schrijf 17 op plek 0 en 34 op plek 1. Zet Teller op 1 en druk op Terug. Druk vier keer op Stap en kijk naar de groene lampjes en naar Halen en Doen.', 'Set Counter to 0 and write 17 to place 0 and 34 to place 1. Set Counter to 1 and press Back. Press Step four times and watch the green lights and Fetch and Do.'],
    predict: {
      q: ['Het lampje Halen brandt en de teller staat op 2. Je drukt één keer op Stap. Waar staat de teller daarna?', 'The Fetch light is on and the counter is at 2. You press Step once. Where is the counter after that?'],
      opts: [['Op 3, en Doen brandt', 'At 3, and Do is on'], ['Op 2, en Doen brandt', 'At 2, and Do is on'], ['Op 4, en Halen brandt', 'At 4, and Fetch is on'], ["Op 2, en Halen brandt nog","At 2, and Fetch is still on"]], a: 0,
      why: ['Bij Halen haalt de computer de opdracht van plek 2 en telt de teller één verder. Daarna is het tijd voor Doen.', 'At Fetch the computer fetches the instruction from place 2 and the counter moves one on. After that it is time for Do.'],
      set: [{ ...run, W: true }, run, ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), run],
    },
    say: (lang: Language) => (s, leds = {}) => {
      if (s.W) return ['Je drukt op Terug: teller op 0, fase Halen.', 'You press Back: counter on 0, phase Fetch.'][lang];
      const o = op(leds), phase = leds.doen ? ['Doen', 'Do'][lang] : ['Halen', 'Fetch'][lang];
      return ['In het opdrachtregister staat ', 'The instruction register holds '][lang] + o + ' (' + (o >> 4) + ' · ' + (o & 15) + ['). De volgende tik is ', '). The next tick is '][lang] + phase + '.';
    },
    help: [
      [['Gaan Halen en Doen niet om en om?', 'Do Fetch and Do not take turns?'], ['Kijk naar het draadje van pootje 6 naar pootje 2 van de 74HC74, en naar het paarse draadje van de tik naar pootje 3.', 'Check the lead from pin 6 to pin 2 of the 74HC74, and the purple tick lead to pin 3.']],
      [['Telt de teller bij elke tik in plaats van om de tik?', 'Does the counter count at every tick instead of every other tick?'], ['Kijk of de draadjes van pootje 7 en 10 van de teller naar plus er echt uit zijn, en of pootje 6 van de 74HC74 eraan zit.', 'Check that the leads from pins 7 and 10 of the counter to plus are really out, and that pin 6 of the 74HC74 is connected.']],
      [['Blijven de groene lampjes uit?', 'Do the green lights stay off?'], ['Volg het oranje draadje van pootje 5 van de 74HC74 naar pootje 9 van beide 74HC161. Kijk of pootje 7 en 10 op min zitten.', 'Follow the orange lead from pin 5 of the 74HC74 to pin 9 of both 74HC161. Check that pins 7 and 10 are on minus.']],
      [['Is één groen lampje steeds fout?', 'Is one green light always wrong?'], ['Volg het blauwe draadje van dat bit, van de geheugenchip naar het opdrachtregister.', 'Follow the blue lead of that bit, from the memory chip to the instruction register.']],
    ],
    snap: ['Een computer doet steeds twee dingen om en om. Halen: de opdracht van de plek van de teller gaat naar het opdrachtregister, en de teller telt één verder. Doen: de besturing kijkt naar de opdracht en voert hem uit. Het vakje Fase onthoudt welke van de twee aan de beurt is.', 'A computer keeps doing two things in turn. Fetch: the instruction at the place of the counter goes to the instruction register, and the counter moves one on. Do: the control looks at the instruction and carries it out. The Phase box remembers which of the two is next.'],
    names: ['register', 'flipflop', 'klok'],
    deeper: [
      { level: 1, h: ['Twee helften', 'Two halves'], p: ['Een opdracht is acht bits. De grote helft (16 tot en met 128) zegt wat de computer moet doen. De kleine helft (1 tot en met 8) zegt met welke plek. 17 is dus opdracht 1 met plek 1.', 'An instruction is eight bits. The big half (16 to 128) says what the computer must do. The small half (1 to 8) says which place. So 17 is instruction 1 with place 1.'] },
      { level: 1, h: ['Waarom een eigen register?', 'Why a register of its own?'], p: ['Bij Doen wil de computer straks iets anders van het geheugen lezen, bijvoorbeeld een getal. De bus laat dan dat getal zien. Het opdrachtregister houdt de opdracht vast, zodat de besturing hem niet kwijtraakt.', 'At Do the computer will soon want to read something else from the memory, such as a number. The bus then shows that number. The instruction register holds on to the instruction, so the control does not lose it.'] },
      { level: 2, h: ['Fetch-execute', 'Fetch-execute'], p: ['In het Engels heet dit de fetch-execute cycle. Echte processors splitsen het vaak in meer stappen: halen, ontcijferen, uitvoeren, terugschrijven. Snelle processors doen die stappen voor verschillende opdrachten tegelijk, als een lopende band (pipeline).', 'This is called the fetch-execute cycle. Real processors often split it into more steps: fetch, decode, execute, write back. Fast processors do those steps for different instructions at the same time, like an assembly line (pipeline).'] },
      { level: 2, h: ['Een 74HC161 als register', 'A 74HC161 as a register'], p: ['Met ENP en ENT (pootje 7 en 10) laag telt de 74HC161 niet. Met LOAD (pootje 9) laag neemt hij bij de tik de data over. Zo wordt een teller een gewoon register van vier bits, met een stuurpootje om te laden.', 'With ENP and ENT (pins 7 and 10) low the 74HC161 does not count. With LOAD (pin 9) low it takes over the data at the tick. That turns a counter into an ordinary four-bit register, with a control pin for loading.'] },
    ],
    challenge: ['Schrijf op plek 0 tot en met 3 de getallen 16, 33, 50 en 67. Wat zie je in de groene lampjes na elke Halen? Hoeveel keer druk je op Stap tot alle vier opgehaald zijn?', 'Write the numbers 16, 33, 50 and 67 to places 0 to 3. What do you see in the green lights after every Fetch? How many times do you press Step until all four have been fetched?'],
    coach: ['Speel het samen na: jij bent de teller en wijst een regel aan, je kind is het register en schrijft over wat er staat. Wissel steeds: halen, doen. Vraag waarom de teller alleen bij halen verdergaat.', 'Act it out together: you are the counter and point at a line, your child is the register and copies what is there. Keep switching: fetch, do. Ask why the counter only moves on at fetch.'],
    sequence: [
      { W: true }, {}, ...press(st(0, 17), 'S'), ...press(st(1, 34), 'S'), ...press(st(2, 255), 'S'), st(2, 0),
      { ...run, W: true }, run, ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'), ...press(run, 'T'),
      { ...run, W: true }, run, ...press(run, 'T'),
    ],
    numbers: { ...base.numbers, I: ['Opdracht', 'Instruction'] },
  };
}

function vertaler(): Meta {
  const base = halenEnDoen();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true }, steps = (n: number): State[] => Array.from({ length: n }, () => press(run, 'T')).flat();
  const sum = (leds: Leds, k: string) => [1, 2, 3, 4, 5, 6, 7, 8].reduce((a, i) => a + (leds[k + i] ? 1 << (i - 1) : 0), 0);
  return {
    ...base,
    slug: 'de-vertaler', id: 36, level: 4,
    title: ['De vertaler', 'The translator'], tech: ['Een decoder voor de opdrachten Laad en Toon', 'A decoder for the Load and Show instructions'],
    goal: ['Laat je computer zijn eerste opdrachten uitvoeren: Laad een getal uit het geheugen en Toon het op de uitgang.', 'Let your computer carry out its first instructions: Load a number from the memory and Show it on the output.'],
    intro: {
      what: ['Een tweede kiezer op bord 2, een vertaler (74HC138) op bord 3, en bord 4 met het werkgetal en de uitgang: vier 74HC161 en zestien lampjes.', 'A second chooser on board 2, a translator (74HC138) on board 3, and board 4 with the working number and the output: four 74HC161 and sixteen lights.'],
      happens: ['Je programma: op plek 0 de opdracht 20 (Laad plek 4), op plek 1 de opdracht 80 (Toon), op plek 4 het getal 42. Laad is opdracht 1 en Toon is opdracht 5. Een opdracht is 16 × het nummer + de plek: 16 × 1 + 4 = 20 en 16 × 5 = 80. Tik vier keer: na Laad staat 42 in het werkgetal, na Toon ook op de uitgang.', 'Your program: at place 0 the instruction 20 (Load place 4), at place 1 the instruction 80 (Show), at place 4 the number 42. Load is instruction 1 and Show is instruction 5. An instruction is 16 × the number + the place: 16 × 1 + 4 = 20 and 16 × 5 = 80. Tick four times: after Load the working number holds 42, after Show the output too.'],
      plan: [['Zet een tweede kiezer op bord 2.', 'Put a second chooser on board 2.'], ['Zet de vertaler op bord 3.', 'Put the translator on board 3.'], ['Zet het werkgetal en de uitgang op bord 4.', 'Put the working number and the output on board 4.'], ['Typ een programma in en laat het lopen.', 'Type in a program and let it run.']],
      learn: ['Je ziet hoe een computer een getal begrijpt als opdracht. De vertaler (decoder) maakt van de grote helft van de opdracht één stuurdraadje. Zo voert de computer zijn eerste programma uit.', 'You see how a computer understands a number as an instruction. The translator (decoder) turns the big half of the instruction into one control lead. That is how the computer runs its first program.'],
    },
    tryText: ['Zet Teller op 0. Schrijf 20 op plek 0, 80 op plek 1 en 42 op plek 4. Zet Teller op 1, druk op Terug en tik vier keer met Stap. Kijk naar het werkgetal en de uitgang.', 'Set Counter to 0. Write 20 to place 0, 80 to place 1 and 42 to place 4. Set Counter to 1, press Back and tick four times with Step. Watch the working number and the output.'],
    predict: {
      q: ['In het opdrachtregister staat 23 en het is tijd voor Doen. Wat doet de computer bij de volgende tik?', 'The instruction register holds 23 and it is time for Do. What does the computer do at the next tick?'],
      opts: [['Hij laadt het getal van plek 7 in het werkgetal', 'It loads the number from place 7 into the working number'], ['Hij laat 23 zien op de uitgang', 'It shows 23 on the output'], ['Hij springt naar plek 7', 'It jumps to place 7'], ["Hij schrijft 23 op plek 7","It writes 23 into place 7"]], a: 0,
      why: ['23 = 16 + 7. De grote helft is 1: Laad. De kleine helft is 7: de plek. Dus het getal van plek 7 komt in het werkgetal.', '23 = 16 + 7. The big half is 1: Load. The small half is 7: the place. So the number from place 7 goes into the working number.'],
      set: [{ W: true }, {}, ...press(st(0, 23), 'S'), ...press(st(7, 9), 'S'), { ...run, W: true }, run, ...press(run, 'T'), run],
    },
    say: (lang: Language) => (s, leds = {}) => {
      if (s.W) return ['Je drukt op Terug: alles begint opnieuw bij plek 0.', 'You press Back: everything starts again at place 0.'][lang];
      const o = sum(leds, 'I'), code = o >> 4, what = code === 1 ? ['Laad plek ', 'Load place '][lang] + (o & 15) : code === 5 ? ['Toon', 'Show'][lang] : ['opdracht ', 'instruction '][lang] + code;
      const next = leds.doen ? ['De volgende tik doet: ', 'The next tick does: '][lang] + what + '.' : ['De volgende tik haalt een nieuwe opdracht.', 'The next tick fetches a new instruction.'][lang];
      return ['Werkgetal ', 'Working number '][lang] + sum(leds, 'R') + [', uitgang ', ', output '][lang] + sum(leds, 'O') + '. ' + next;
    },
    help: [
      [['Verandert het werkgetal niet bij Laad?', 'Does the working number not change at Load?'], ['Volg het oranje draadje van pootje 14 van de 74HC138 naar pootje 9 van beide 74HC161 bovenaan bord 4. Kijk of pootje 6 van de vertaler de fase Doen krijgt.', 'Follow the orange lead from pin 14 of the 74HC138 to pin 9 of both 74HC161 at the top of board 4. Check that pin 6 of the translator gets the phase Do.']],
      [['Laadt de computer het verkeerde getal?', 'Does the computer load the wrong number?'], ['Kijk naar de tweede kiezer op bord 2: de groene draadjes van de opdracht en het oranje draadje van de fase naar pootje 1.', 'Check the second chooser on board 2: the green leads from the instruction and the orange phase lead to pin 1.']],
      [['Blijft de uitgang leeg bij Toon?', 'Does the output stay empty at Show?'], ['Volg het oranje draadje van pootje 10 van de vertaler naar pootje 9 van de onderste twee 74HC161, en de gele draadjes van het werkgetal naar de uitgang.', 'Follow the orange lead from pin 10 of the translator to pin 9 of the bottom two 74HC161, and the yellow leads from the working number to the output.']],
      base.help[0],
    ],
    snap: ['De grote helft van de opdracht is een nummer. De vertaler maakt voor elk nummer één ander draadje laag, maar alleen bij Doen. Dat draadje zegt tegen één register: neem bij de tik over. Laad pakt een getal van de bus, Toon kopieert het werkgetal naar de uitgang. Zo is een getal een opdracht geworden.', 'The big half of the instruction is a number. The translator makes one different lead low for every number, but only at Do. That lead tells one register: take over at the tick. Load takes a number from the bus, Show copies the working number to the output. That is how a number has become an instruction.'],
    names: ['decoder', 'register', 'programma'],
    deeper: [
      { level: 1, h: ['Opdrachten zijn getallen', 'Instructions are numbers'], p: ['In het geheugen staan opdrachten en getallen door elkaar. De chip weet niet wat wat is. Alleen het moment bepaalt het: bij Halen is het een opdracht, bij Doen een getal.', 'Instructions and numbers sit side by side in the memory. The chip does not know which is which. Only the moment decides: at Fetch it is an instruction, at Do a number.'] },
      { level: 1, h: ['Opdracht maken', 'Making an instruction'], p: ['Een opdracht is 16 × het nummer + de plek. Laad plek 4 is 16 × 1 + 4 = 20. Toon is 16 × 5 = 80; de plek doet er bij Toon niet toe.', 'An instruction is 16 × the number + the place. Load place 4 is 16 × 1 + 4 = 20. Show is 16 × 5 = 80; the place does not matter for Show.'] },
      { level: 2, h: ['3-naar-8 decoder', '3-to-8 decoder'], p: ['De 74HC138 heeft drie ingangen en acht uitgangen. Bij elk getal van 0 tot en met 7 wordt precies één uitgang laag. Met drie enable-pootjes zet je hem aan of uit. Zo maakt hij van de opcode losse stuursignalen.', 'The 74HC138 has three inputs and eight outputs. For every number from 0 to 7 exactly one output goes low. With three enable pins you switch it on or off. That way it turns the opcode into separate control signals.'] },
      { level: 2, h: ['Von Neumann', 'Von Neumann'], p: ['Programma en getallen in hetzelfde geheugen: dat idee heet de von-neumannarchitectuur, naar een wiskundige uit 1945. Bijna elke computer werkt nog zo.', 'Program and numbers in the same memory: that idea is called the von Neumann architecture, after a mathematician from 1945. Almost every computer still works like that.'] },
    ],
    challenge: ['Schrijf een programma dat eerst het getal van plek 8 laat zien en daarna dat van plek 9. Welke opdrachten zet je op plek 0 tot en met 3?', 'Write a program that first shows the number from place 8 and then the one from place 9. Which instructions do you put in places 0 to 3?'],
    coach: ['Laat je kind een opdracht ontcijferen: wat betekent 20? Eerst 16 eraf: dat is 1, dus Laad, en 4 blijft over: de plek. Vraag daarna wat 80 betekent. Zo leert je kind de taal van de computer lezen.', 'Ask your child to decode an instruction: what does 20 mean? Take off 16 first: that is 1, so Load, and 4 is left: the place. Then ask what 80 means. That way your child learns to read the language of the computer.'],
    sequence: [
      { W: true }, {}, ...press(st(0, 20), 'S'), ...press(st(1, 80), 'S'), ...press(st(2, 21), 'S'), ...press(st(3, 80), 'S'), ...press(st(4, 42), 'S'), ...press(st(5, 200), 'S'), st(5, 0),
      { ...run, W: true }, run, ...steps(8), { ...run, W: true }, run, ...steps(2), st(4, 0), ...press(st(4, 0), 'T'), run,
    ],
    numbers: { ...base.numbers, R: ['Werkgetal', 'Working number'], O: ['Uitgang', 'Output'] },
  };
}

function rekenen(): Meta {
  const base = vertaler();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true }, steps = (n: number): State[] => Array.from({ length: n }, () => press(run, 'T')).flat();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(st(p, v), 'S'));
  return {
    ...base,
    slug: 'rekenen-uit-het-geheugen', id: 37, level: 5,
    title: ['Rekenen uit het geheugen', 'Calculating from memory'], tech: ['De ALU met de opdrachten Plus en Min', 'The ALU with the Plus and Minus instructions'],
    goal: ['Geef je computer een rekenhart. Met Plus en Min rekent hij met getallen uit zijn geheugen.', 'Give your computer a calculating heart. With Plus and Minus it calculates with numbers from its memory.'],
    intro: {
      what: ['Bord 5 met een rekenhart (twee 74HC86 en twee 74HC283) en twee kiezers, en een 74HC08 op bord 3.', 'Board 5 with a calculating heart (two 74HC86 and two 74HC283) and two choosers, and a 74HC08 on board 3.'],
      happens: ['Je programma: Laad plek 8 (24), Plus plek 9 (41), Toon (80). Plus is opdracht 2, dus Plus plek 9 is 16 × 2 + 9 = 41. Op plek 8 staat 30 en op plek 9 staat 12. Na zes tikken staat 42 op de uitgang.', 'Your program: Load place 8 (24), Plus place 9 (41), Show (80). Plus is instruction 2, so Plus place 9 is 16 × 2 + 9 = 41. Place 8 holds 30 and place 9 holds 12. After six ticks 42 is on the output.'],
      plan: [['Haal de bus van het werkgetal af.', 'Take the bus off the working number.'], ['Zet het rekenhart op bord 5.', 'Put the calculating heart on board 5.'], ['Laat kiezers kiezen tussen de bus en de som.', 'Let choosers choose between the bus and the sum.'], ['Laat het werkgetal laden bij Laad, Plus en Min.', 'Let the working number load at Load, Plus and Minus.']],
      learn: ['Je ziet hoe een processor rekent: het werkgetal en een getal uit het geheugen gaan samen door het rekenhart (ALU), en de uitkomst gaat terug in het werkgetal.', 'You see how a processor calculates: the working number and a number from the memory go through the calculating heart (ALU) together, and the result goes back into the working number.'],
    },
    tryText: ['Typ het programma in: 24 op plek 0, 41 op plek 1, 80 op plek 2, 30 op plek 8 en 12 op plek 9. Zet Teller op 1, druk op Terug en tik zes keer. Maak er daarna Min van: Min is opdracht 3, dus zet 16 × 3 + 9 = 57 op plek 1.', 'Type in the program: 24 at place 0, 41 at place 1, 80 at place 2, 30 at place 8 and 12 at place 9. Set Counter to 1, press Back and tick six times. Then make it Minus: Minus is instruction 3, so put 16 × 3 + 9 = 57 at place 1.'],
    predict: {
      q: ['Het werkgetal is 30. De opdracht is 57 en op plek 9 staat 12. Wat is het werkgetal na Doen?', 'The working number is 30. The instruction is 57 and place 9 holds 12. What is the working number after Do?'],
      opts: [['18', '18'], ['42', '42'], ['12', '12'], ["30","30"]], a: 0,
      why: ['57 = 48 + 9: opdracht 3 (Min) met plek 9. 30 − 12 = 18.', '57 = 48 + 9: instruction 3 (Minus) with place 9. 30 − 12 = 18.'],
      set: [{ W: true }, {}, ...program([[0, 24], [1, 57], [8, 30], [9, 12]]), { ...run, W: true }, run, ...steps(4), run],
    },
    help: [
      [['Klopt Laad nog, maar rekent Plus verkeerd?', 'Does Load still work, but Plus calculates wrongly?'], ['Volg de rode draadjes van het werkgetal naar de A-ingangen van de optellers, en het groene draadje van pootje 9 naar pootje 7.', 'Follow the red leads from the working number to the A inputs of the adders, and the green lead from pin 9 to pin 7.']],
      [['Telt Min op in plaats van af te trekken?', 'Does Minus add instead of subtract?'], ['Volg het gele draadje van bit 16 van de opdracht naar de poortwachters en naar pootje 7 van de eerste opteller.', 'Follow the yellow lead from bit 16 of the instruction to the gatekeepers and to pin 7 of the first adder.']],
      [['Verandert het werkgetal bij Plus helemaal niet?', 'Does the working number not change at all at Plus?'], ['Kijk naar de 74HC08 op bord 3: uitgang 13 en 12 van de vertaler moeten erin, en pootje 6 naar pootje 9 van het werkgetal. Kijk ook naar het gele draadje van bit 32 naar de kiezers.', 'Check the 74HC08 on board 3: outputs 13 and 12 of the translator must go in, and pin 6 to pin 9 of the working number. Also check the yellow lead from bit 32 to the choosers.']],
      base.help[3],
    ],
    snap: ['Het rekenhart rekent altijd: werkgetal plus het getal op de bus, of min als bit 16 aan staat. Bij Plus en Min laat de kiezer die som door, en neemt het werkgetal hem bij de tik over. Bij Laad laat de kiezer de bus zelf door. Zo rekent een processor: werkgetal, getal uit het geheugen, uitkomst terug.', 'The calculating heart always calculates: working number plus the number on the bus, or minus when bit 16 is on. At Plus and Minus the chooser lets that sum through, and the working number takes it over at the tick. At Load the chooser lets the bus itself through. That is how a processor calculates: working number, number from the memory, result back.'],
    names: ['alu', 'register', 'carry'],
    deeper: [
      { level: 1, h: ['Rekenen met wat er staat', 'Calculating with what is there'], p: ['Je verandert het programma niet als je andere getallen wilt optellen. Je verandert alleen plek 8 en 9. Zo werkt elk programma: dezelfde opdrachten, andere getallen.', 'You do not change the program when you want to add other numbers. You only change places 8 and 9. Every program works like that: the same instructions, other numbers.'] },
      { level: 1, h: ['Het lampje Over', 'The Over light'], p: ['30 + 240 past niet in acht lampjes. Het werkgetal laat dan 14 zien, en het lampje Over brandt: er was 256 te veel. In de volgende les laat je de computer op dat lampje springen.', '30 + 240 does not fit in eight lights. The working number then shows 14, and the Over light is on: there was 256 too much. In the next lesson you let the computer jump on that light.'] },
      { level: 2, h: ['De opcode kiest zelf', 'The opcode chooses itself'], p: ['De bits van de opcode sturen hier direct: bit 4 (16) zet aftrekken aan, bit 5 (32) kiest tussen rekenhart (ALU) en bus. Zo heb je weinig poorten nodig. Echte processors kiezen hun opcodes ook zo dat bits iets betekenen.', 'The bits of the opcode steer directly here: bit 4 (16) is subtract, bit 5 (32) chooses ALU or bus. That way you need few gates. Real processors also choose their opcodes so that bits mean something.'] },
      { level: 2, h: ['Accumulatormachine', 'Accumulator machine'], p: ['Jouw computer heeft één werkgetal (accumulator). Elke som gaat erdoor. Zo werkten veel vroege processors, zoals de 6502 in oude spelcomputers.', 'Your computer has one working number (accumulator). Every sum goes through it. Many early processors worked like that, such as the 6502 in old game consoles.'] },
    ],
    challenge: ['Schrijf een programma dat 10 + 20 + 30 uitrekent en laat zien. Hoeveel plekken heb je nodig? Kan het ook met minder?', 'Write a program that calculates and shows 10 + 20 + 30. How many places do you need? Can it be done with fewer?'],
    coach: ['Laat je kind een som bedenken en die eerst op papier als programma schrijven: welke opdracht op welke plek, welke getallen achteraan. Typ het dan in en laat de computer het narekenen.', 'Ask your child to think of a sum and first write it on paper as a program: which instruction at which place, which numbers at the end. Then type it in and let the computer calculate it.'],
    sequence: [
      { W: true }, {}, ...program([[0, 24], [1, 41], [2, 80], [3, 57], [4, 80], [5, 42], [6, 80], [8, 30], [9, 12], [10, 240]]), st(10, 0),
      { ...run, W: true }, run, ...steps(14), { ...run, W: true }, run, ...steps(5),
    ],
    numbers: base.numbers,
  };
}

/** Aftellen van 3 naar 0: het voorbeeldprogramma uit het ontwerp. */
const COUNTDOWN: [number, number][] = [[0, 30], [1, 80], [2, 63], [3, 113], [4, 0], [14, 3], [15, 1]];

function springen(): Meta {
  const base = rekenen();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const run = { H: true }, steps = (n: number): State[] => Array.from({ length: n }, () => press(run, 'T')).flat();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(st(p, v), 'S'));
  return {
    ...base,
    slug: 'springen-bewaren-en-stoppen', id: 38, level: 6,
    title: ['Springen, bewaren en stoppen', 'Jump, store and stop'], tech: ['Sprongen, een vlag en terugschrijven naar het geheugen', 'Jumps, a flag and writing back to memory'],
    goal: ['Leer je computer de laatste vier opdrachten: Bewaar, Spring, Spring als over en Stop. Dan kan hij herhalen en beslissen.', 'Teach your computer the last four instructions: Store, Jump, Jump if over and Stop. Then it can repeat and decide.'],
    intro: {
      what: ['Een tweede poortje op bord 1, een vlaggetje op bord 6, een 74HC00 op bord 4 en een 74HC08 op bord 2.', 'A second gate on board 1, a flag on board 6, a 74HC00 on board 4 and a 74HC08 on board 2.'],
      happens: ['Je programma telt af: Laad plek 14 (30), Toon (80), Min plek 15 (63), Spring als over naar plek 1 (113), Stop (0). Bewaar is opdracht 4, Spring 6, Spring als over 7 en Stop 0. Spring als over naar plek 1 is dus 16 × 7 + 1 = 113. Met 3 op plek 14 en 1 op plek 15 zie je 3, 2, 1, 0 op de uitgang, en dan stopt de computer.', 'Your program counts down: Load place 14 (30), Show (80), Minus place 15 (63), Jump if over to place 1 (113), Stop (0). Store is instruction 4, Jump 6, Jump if over 7 and Stop 0. So Jump if over to place 1 is 16 × 7 + 1 = 113. With 3 at place 14 and 1 at place 15 you see 3, 2, 1, 0 on the output, and then the computer stops.'],
      plan: [['Haal een paar draadjes weg die in de weg zitten.', 'Remove a few leads that are in the way.'], ['Bewaar: een tweede poortje zet het werkgetal op de bus.', 'Store: a second gate puts the working number on the bus.'], ['Spring en Spring als over: de teller laadt een nieuwe plek.', 'Jump and Jump if over: the counter loads a new place.'], ['Stop: de tik naar het vakje Fase wordt tegengehouden.', 'Stop: the tick to the Phase box is held back.']],
      learn: ['Je ziet hoe een computer herhaalt en beslist. Een sprong zet de programmateller terug, en het vlaggetje zegt of dat moet. Zo kan een klein programma heel lang doorgaan, en weet het zelf wanneer het klaar is.', 'You see how a computer repeats and decides. A jump puts the program counter back, and the flag says whether it should. That way a small program can go on for a long time, and know by itself when it is done.'],
    },
    tryText: ['Typ het aftelprogramma in: 30, 80, 63, 113 en 0 op plek 0 tot en met 4, en 3 en 1 op plek 14 en 15. Zet Teller op 1, druk op Terug en tik tot de computer stopt. Wat zie je op de uitgang?', 'Type in the countdown program: 30, 80, 63, 113 and 0 at places 0 to 4, and 3 and 1 at places 14 and 15. Set Counter to 1, press Back and tick until the computer stops. What do you see on the output?'],
    predict: {
      q: ['Het werkgetal is 0 en de computer doet Min plek 15 (daar staat 1). Springt hij daarna bij Spring als over?', 'The working number is 0 and the computer does Minus place 15 (it holds 1). Does it jump after that at Jump if over?'],
      opts: [['Nee, 1 past niet in 0: hij stopt', 'No, 1 does not fit in 0: it stops'], ['Ja, hij springt terug', 'Yes, it jumps back'], ['Hij laat 255 zien', 'It shows 255'], ["Hij blijft wachten tot plek 15 op 0 gezet wordt","It keeps waiting until place 15 is set to 0"]], a: 0,
      why: ['Bij Min gaat het vlaggetje aan als het getal erin paste. 0 − 1 past niet, dus het vlaggetje blijft uit en de computer gaat door naar Stop.', 'At Minus the flag comes on when the number fitted. 0 − 1 does not fit, so the flag stays off and the computer carries on to Stop.'],
      set: [{ W: true }, {}, ...program(COUNTDOWN), { ...run, W: true }, run, ...steps(30), run],
    },
    say: (lang: Language) => (s, leds = {}) => {
      const o = [1, 2, 3, 4, 5, 6, 7, 8].reduce((x, i) => x + (leds['I' + i] ? 1 << (i - 1) : 0), 0);
      if (leds.doen && o >> 4 === 0 && !s.W) return ['De computer staat op Stop. Druk op Terug om opnieuw te beginnen.', 'The computer is on Stop. Press Back to start again.'][lang];
      const said = base.say(lang)(s, leds);
      return said + (leds.vlag ? [' Het vlaggetje is aan.', ' The flag is on.'][lang] : '');
    },
    help: [
      [['Springt de computer nooit terug?', 'Does the computer never jump back?'], ['Kijk naar het vlaggetje op bord 6: krijgt het bij Min een tik en het oranje draadje van de 74HC08 op pootje 9? Volg dan de twee NEN-poortwachters (NAND) op bord 4 en de EN (AND) op bord 2 naar pootje 9 van de teller.', 'Check the flag on board 6: does it get a tick and the orange lead from the 74HC08 on pin 9 at Minus? Then follow the two NAND gatekeepers on board 4 and the AND on board 2 to pin 9 of the counter.']],
      [['Springt de computer naar een rare plek?', 'Does the computer jump to a strange place?'], ['Volg de groene draadjes van de kleine helft van de opdracht naar pootjes 3 tot en met 6 van de teller.', 'Follow the green leads from the small half of the instruction to pins 3 to 6 of the counter.']],
      [['Blijft het geheugen na Bewaar hetzelfde?', 'Does the memory stay the same after Store?'], ['Volg uitgang 11 van de vertaler naar pootje 19 van het nieuwe poortje en naar de 74HC08. Pootje 11 van de 74HC08 moet naar pootje 29 van de chip.', 'Follow output 11 of the translator to pin 19 of the new gate and to the 74HC08. Pin 11 of the 74HC08 must go to pin 29 of the chip.']],
      [['Loopt de computer door na Stop?', 'Does the computer carry on after Stop?'], ['Het vakje Fase moet zijn tik krijgen van de EN (AND) op bord 2, niet meer rechtstreeks van de teller. Kijk of pootje 15 van de vertaler naar die EN gaat.', 'The Phase box must get its tick from the AND on board 2, no longer straight from the counter. Check that pin 15 of the translator goes to that AND.']],
    ],
    snap: ['Bewaar zet het werkgetal terug in het geheugen. Spring laadt een nieuwe plek in de programmateller, zodat het programma ergens anders verder gaat. Spring als over doet dat alleen als het vlaggetje aan staat: zo beslist de computer zelf. Stop houdt de tik tegen. Met deze acht opdrachten kun je echte programma’s schrijven.', 'Store puts the working number back into the memory. Jump loads a new place into the program counter, so the program carries on somewhere else. Jump if over only does that when the flag is on: that is how the computer decides by itself. Stop holds back the tick. With these eight instructions you can write real programs.'],
    names: ['programma', 'carry', 'flipflop'],
    deeper: [
      { level: 1, h: ['Een lus', 'A loop'], p: ['Het aftelprogramma heeft maar vijf opdrachten, maar de computer voert er veel meer uit. Spring als over stuurt hem steeds terug naar plek 1. Zo’n rondje heet een lus.', 'The countdown program has only five instructions, but the computer carries out many more. Jump if over keeps sending it back to place 1. Such a round is called a loop.'] },
      { level: 1, h: ['Getal of opdracht?', 'Number or instruction?'], p: ['Bewaar kan ook op een plek schrijven waar een opdracht staat. Dan verandert je programma zichzelf. Vroege programmeurs gebruikten die truc echt, maar het maakt fouten zoeken lastig.', 'Store can also write to a place that holds an instruction. Then your program changes itself. Early programmers really used that trick, but it makes finding mistakes hard.'] },
      { level: 2, h: ['Carry-vlag', 'Carry flag'], p: ['Het vlaggetje is de carry-vlag. Bij aftrekken is carry 1 als er niet geleend hoeft te worden: A ≥ B. Daarom betekent Spring als over na Min: spring als het nog paste. Echte processors hebben ook een nul-vlag en een min-vlag.', 'The flag is the carry flag. When subtracting, carry is 1 if no borrow is needed: A ≥ B. That is why Jump if over after Minus means: jump if it still fitted. Real processors also have a zero flag and a negative flag.'] },
      { level: 2, h: ['De klok tegenhouden', 'Gating the clock'], p: ['Stop werkt door de klok van de fase-flipflop te blokkeren (clock gating). Omdat alle andere registers alleen in een bepaalde fase iets doen, staat de hele machine dan stil. Clock gating wordt in chips ook gebruikt om stroom te sparen.', 'Stop works by blocking the clock of the phase flip-flop (clock gating). Because all other registers only act in a certain phase, the whole machine stands still. Clock gating is also used in chips to save power.'] },
    ],
    challenge: ['Maak het aftelprogramma zo dat het van 10 aftelt in stapjes van 2. Welke getallen verander je? En kun je een programma maken dat 5 + 5 + 5 + 5 uitrekent met een lus?', 'Change the countdown program so it counts down from 10 in steps of 2. Which numbers do you change? And can you make a program that calculates 5 + 5 + 5 + 5 with a loop?'],
    coach: ['Loop het aftelprogramma samen op papier na: schrijf bij elke tik op wat de teller, het werkgetal en het vlaggetje doen. Vraag je kind waar de lus begint en waarom hij ophoudt.', 'Walk through the countdown program together on paper: write down at every tick what the counter, the working number and the flag do. Ask your child where the loop starts and why it stops.'],
    sequence: [
      { W: true }, {}, ...program([...COUNTDOWN, [5, 0], [6, 30], [7, 46], [8, 77], [9, 29], [10, 80], [11, 0], [12, 0], [13, 0]]), st(13, 0),
      { ...run, W: true }, run, ...steps(36),
      ...program([[0, 102]]), { ...run, W: true }, run, ...steps(16),
    ],
    numbers: base.numbers,
  };
}

/** 6 × 7 met een lus: zeven keer 6 erbij, met een teller op plek 12. */
const TIMES: [number, number][] = [[0, 29], [1, 46], [2, 77], [3, 28], [4, 63], [5, 76], [6, 112], [7, 29], [8, 80], [9, 0], [12, 6], [13, 0], [14, 6], [15, 1]];

function jouwProgramma(): Meta {
  const base = springen();
  const st = (place: number, value: number, extra: State = {}): State => at(place, value, extra);
  const auto = { H: true, V: true }, ticks = (n: number): State[] => Array.from({ length: n }, () => [{ ...auto, tick: true }, { ...auto, tick: false }]).flat();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(st(p, v), 'S'));
  return {
    ...base,
    slug: 'jouw-programma', id: 39, level: 7,
    title: ['Jouw programma', 'Your program'], tech: ['Een klok en een programma met een lus', 'A clock and a program with a loop'],
    goal: ['Laat je computer vanzelf lopen en schrijf je eigen programma: 6 × 7 met een lus.', 'Let your computer run by itself and write your own program: 6 × 7 with a loop.'],
    intro: {
      what: ['Een tikker (NE555) onderaan bord 3, een draadje Vanzelf en een geel lampje. Verder is je computer af.', 'A ticker (NE555) at the bottom of board 3, an Auto lead and a yellow light. Apart from that your computer is finished.'],
      happens: ['Je computer kan niet keer rekenen. Maar met een lus telt hij zeven keer 6 bij elkaar op, en een teller op plek 12 zegt wanneer hij klaar is. Na ongeveer honderd tikken staat 42 op de uitgang.', 'Your computer cannot multiply. But with a loop it adds 6 seven times, and a counter at place 12 says when it is done. After about a hundred ticks 42 is on the output.'],
      plan: [['Zet de tikker op bord 3.', 'Put the ticker on board 3.'], ['Kies met het draadje Vanzelf: knop of tikker.', 'Choose with the Auto lead: button or ticker.'], ['Typ het programma voor 6 × 7 in.', 'Type in the program for 6 × 7.'], ['Laat het lopen en schrijf daarna je eigen programma.', 'Let it run and then write your own program.']],
      learn: ['Je ziet dat een computer met een paar simpele opdrachten alles kan, als je ze slim achter elkaar zet. Keer bestaat niet in je computer, maar je programma maakt het toch. Zo werkt alle software.', 'You see that a computer can do anything with a few simple instructions, if you put them in a clever order. Times does not exist in your computer, but your program makes it anyway. That is how all software works.'],
    },
    tryText: ['Typ het programma in (zie de tabel bij Verder). Zet Teller op 1 en Vanzelf op 1, druk op Terug en kijk hoe het werkgetal groeit: 6, 12, 18 … tot 42 op de uitgang staat.', 'Type in the program (see the table under Next). Set Counter to 1 and Auto to 1, press Back and watch the working number grow: 6, 12, 18 … until 42 is on the output.'],
    predict: {
      q: ['Op plek 12 zet je 2 in plaats van 6. Wat staat er aan het eind op de uitgang?', 'At place 12 you put 2 instead of 6. What is on the output at the end?'],
      opts: [['18', '18'], ['12', '12'], ['42', '42'], ["6","6"]], a: 0,
      why: ['De lus loopt één keer meer dan het getal op plek 12: bij 2, 1 en 0 paste er nog 1 af. Dus drie keer 6: 18.', 'The loop runs once more than the number at place 12: at 2, 1 and 0 one more could still be taken off. So three times 6: 18.'],
      set: [{ W: true }, {}, ...program([...TIMES.filter(([p]) => p !== 12), [12, 2]]), { ...auto, W: true }, auto, ...ticks(60), auto],
    },
    inputs: [{ id: 'V', label: ['Vanzelf', 'Auto'], kind: 'bit' }, { id: 'tick', label: ['Tik', 'Tick'], kind: 'clock' }, ...base.inputs],
    help: [
      [['Loopt de computer niet vanzelf?', 'Does the computer not run by itself?'], ['Kijk of het gele lampje T knippert. Zo niet, kijk dan naar de NE555: pootje 4 naar plus, de twee stroomremmen en het emmertje van 100 µF. Steekt het draadje Vanzelf bij de tikker?', 'Check that the yellow light T blinks. If not, check the NE555: pin 4 to plus, the two brakes and the 100 µF bucket. Is the Auto lead in at the ticker?']],
      [['Komt er een ander getal dan 42 uit?', 'Does a number other than 42 come out?'], ['Lees je programma na, plek voor plek, met Teller op 0. Staat er op plek 13 een 0 voordat je begint?', 'Read through your program, place by place, with Counter on 0. Is there a 0 at place 13 before you start?']],
      [['Stopt de computer nooit?', 'Does the computer never stop?'], ['Kijk of plek 15 een 1 heeft en plek 9 een 0. Zonder Stop loopt de computer door je getallen heen.', 'Check that place 15 holds 1 and place 9 holds 0. Without Stop the computer runs right through your numbers.']],
      base.help[0],
    ],
    snap: ['Je computer kent maar acht opdrachten, maar met een lus kan hij keer rekenen: steeds 6 erbij, en een teller die aftelt. De tikker geeft de maat, Halen en Doen wisselen elkaar af, en het programma in het geheugen zegt wat er gebeurt. Dit is een echte computer, en jij hebt hem gebouwd en geprogrammeerd.', 'Your computer only knows eight instructions, but with a loop it can multiply: 6 more each time, and a counter that counts down. The ticker gives the beat, Fetch and Do take turns, and the program in the memory says what happens. This is a real computer, and you built and programmed it.'],
    names: ['programma', 'klok', 'teller'],
    deeper: [
      { level: 1, h: ['Het programma voor 6 × 7', 'The program for 6 × 7'], p: ['0: 29 Laad 13 · 1: 46 Plus 14 · 2: 77 Bewaar 13 · 3: 28 Laad 12 · 4: 63 Min 15 · 5: 76 Bewaar 12 · 6: 112 Spring als over 0 · 7: 29 Laad 13 · 8: 80 Toon · 9: 0 Stop. Getallen: 12: 6 (teller) · 13: 0 (antwoord) · 14: 6 · 15: 1.', '0: 29 Load 13 · 1: 46 Plus 14 · 2: 77 Store 13 · 3: 28 Load 12 · 4: 63 Minus 15 · 5: 76 Store 12 · 6: 112 Jump if over 0 · 7: 29 Load 13 · 8: 80 Show · 9: 0 Stop. Numbers: 12: 6 (counter) · 13: 0 (answer) · 14: 6 · 15: 1.'] },
      { level: 1, h: ['Hoe snel is dit?', 'How fast is this?'], p: ['Jouw tikker tikt ongeveer één keer per anderhalve seconde, dus 6 × 7 duurt een paar minuten. De processor in een telefoon tikt miljarden keren per seconde en heeft een eigen keer-blokje.', 'Your ticker ticks about once every one and a half seconds, so 6 × 7 takes a few minutes. The processor in a phone ticks billions of times per second and has its own multiply block.'] },
      { level: 2, h: ['Turingvolledig?', 'Turing complete?'], p: ['Met optellen, aftrekken, bewaren en een voorwaardelijke sprong kun je in principe alles uitrekenen wat een computer kan. Alleen het geheugen van 16 plekken houdt je tegen. Daarom heet zo’n instructieset bijna turingvolledig.', 'With add, subtract, store and a conditional jump you can in principle compute anything a computer can. Only the memory of 16 places holds you back. That is why such an instruction set is called almost Turing complete.'] },
      { level: 2, h: ['Microcode in draadjes', 'Microcode in wires'], p: ['Jouw besturing is hardwired: de vertaler en de poortwachters bepalen per opdracht wat er gebeurt. Grotere processors zetten die stappen in een eigen geheugen, de microcode. Dan kun je opdrachten toevoegen zonder te solderen.', 'Your control is hardwired: the translator and the gatekeepers decide per instruction what happens. Bigger processors put those steps in a memory of their own, the microcode. Then you can add instructions without soldering.'] },
    ],
    challenge: ['Pas het programma aan voor 9 × 9. Wat verander je? Bedenk daarna zelf een programma: tel af van 10 naar 0 in stappen van 2, of tel de getallen 1 tot en met 5 op.', 'Change the program for 9 × 9. What do you change? Then think up a program yourself: count down from 10 to 0 in steps of 2, or add up the numbers 1 to 5.'],
    coach: ['Laat je kind het programma eerst op papier schrijven, als een tabel met plek, getal en betekenis. Typ het dan samen in en kijk of het klopt. Een fout zoeken in je eigen programma is precies wat programmeurs elke dag doen.', 'Ask your child to write the program on paper first, as a table with place, number and meaning. Then type it in together and check that it works. Finding a mistake in your own program is exactly what programmers do every day.'],
    sequence: [
      { W: true }, {}, ...program(TIMES), st(15, 0),
      { ...auto, W: true }, auto, ...ticks(105),
      { H: true }, ...press({ H: true }, 'T'), { H: true, W: true }, { H: true }, ...press({ H: true }, 'T'), ...press({ H: true }, 'T'),
    ],
    numbers: base.numbers,
  };
}

/** Laad 8, Plus 9, Toon, Stop, met 30 en 12: na de stroom eraf staat het programma er nog, en komt er 42 uit. */
const LASTING: [number, number][] = [[0, 24], [1, 41], [2, 80], [3, 0], [8, 30], [9, 12]];

function geheugenDatBlijft(): Meta {
  const base = jouwProgramma();
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => press(at(p, v), 'S'));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  return {
    ...base,
    slug: 'geheugen-dat-blijft', id: 41, level: 8,
    title: ['Geheugen dat blijft', 'Memory that lasts'], tech: ['EEPROM: geheugen zonder stroom', 'EEPROM: memory without power'],
    goal: ['Geef je computer geheugen dat blijft: je programma staat er nog als je de stroom eraf haalt.', 'Give your computer memory that lasts: your program is still there when you take the power off.'],
    intro: {
      what: ['Een AT28C256 (EEPROM) op de plek van de geheugenchip, en vier paarse draadjes naar de 74HC14. Verder blijft je computer zoals hij was.', 'An AT28C256 (EEPROM) in the place of the memory chip, and four purple leads to the 74HC14. Apart from that your computer stays as it was.'],
      happens: ['Je typt een programma in en haalt de stroom eraf. Alle lampjes gaan uit en de registers vergeten alles. Maar als de stroom terug is en je op Terug drukt, loopt je programma gewoon weer: na acht tikken staat 42 op de uitgang.', 'You type in a program and take the power off. All the lights go out and the registers forget everything. But when the power is back and you press Back, your program simply runs again: after eight ticks 42 is on the output.'],
      plan: [['Trek de oude geheugenchip eruit.', 'Pull out the old memory chip.'], ['Druk de EEPROM in, twee rijen lager.', 'Press in the EEPROM, two rows lower.'], ['Laat de 74HC14 het schrijven regelen.', 'Let the 74HC14 handle the writing.'], ['Typ een programma in, haal de stroom eraf en kijk wat er blijft.', 'Type in a program, take the power off and see what stays.']],
      learn: ['Je ziet het verschil tussen werkgeheugen (RAM), dat alles vergeet zonder stroom, en geheugen dat blijft. Zo werken ook de SSD in je laptop en het geheugen van je telefoon.', 'You see the difference between working memory (RAM), which forgets everything without power, and memory that lasts. The SSD in your laptop and the memory of your phone work like this too.'],
    },
    tryText: ['Typ het programma in: 24, 41, 80 en 0 op plek 0 tot en met 3, en 30 en 12 op plek 8 en 9. Druk op Stroom eruit en laat weer los. Zet Teller op 1, druk op Terug en tik acht keer.', 'Type in the program: 24, 41, 80 and 0 at places 0 to 3, and 30 and 12 at places 8 and 9. Press Power off and let go again. Set Counter to 1, press Back and tick eight times.'],
    predict: {
      q: ['Je programma staat erin en de computer heeft net 42 laten zien. Je haalt de stroom eraf en zet hem weer aan. Wat staat er dan op de uitgang?', 'Your program is in and the computer has just shown 42. You take the power off and switch it on again. What is on the output then?'],
      opts: [['0, tot je het programma weer laat lopen', '0, until you run the program again'], ['Nog steeds 42', 'Still 42'], ['Een willekeurig getal', 'A random number'], ["18: hij begint meteen halverwege het programma","18: it immediately starts halfway through the program"]], a: 0,
      why: ['De uitgang is een register: dat vergeet alles zonder stroom. Alleen het geheugen onthoudt het programma. Laat je het opnieuw lopen, dan komt er weer 42 uit.', 'The output is a register: it forgets everything without power. Only the memory keeps the program. If you run it again, 42 comes out again.'],
      set: [{ W: true }, {}, ...program(LASTING), { H: true, W: true }, { H: true }, ...step(8), { OFF: true }, {}],
    },
    inputs: [{ id: 'OFF', label: ['Stroom eruit', 'Power off'], kind: 'press' }, ...base.inputs],
    help: [
      [['Komt je programma er niet in?', 'Does your program not go in?'], ['Kijk of pootje 22 van de nieuwe chip hoog wordt als je op Schrijf drukt. Volg de paarse draadjes van pootje 11 van de 74HC08 naar pootje 3 van de 74HC14, en van pootje 4 en 6 naar de chip.', 'Check that pin 22 of the new chip goes high when you press Write. Follow the purple leads from pin 11 of the 74HC08 to pin 3 of the 74HC14, and from pins 4 and 6 to the chip.']],
      [['Zie je steeds 255?', 'Do you keep seeing 255?'], ['Een nieuwe EEPROM is vaak helemaal gevuld met enen. Schrijf eerst op elke plek die je gebruikt je eigen getal.', 'A new EEPROM is often filled with ones. First write your own number to every place you use.']],
      [['Is een getal na een tijdje toch anders?', 'Is a number different after a while?'], ['Na elk getal is de chip ongeveer een honderdste seconde bezig met schrijven. Druk Schrijf niet heel snel achter elkaar, en laat de tikker niet sneller tikken dan in de les De tikker.', 'After each number the chip spends about a hundredth of a second writing. Do not press Write very quickly in a row, and do not let the ticker tick faster than in the lesson The ticker.']],
      base.help[0],
    ],
    snap: ['Werkgeheugen (RAM) houdt elke bit vast met stroom, dus zonder stroom is alles weg. Een EEPROM sluit elke bit op als een klein beetje lading achter een isolerend laagje. Dat blijft zitten, ook zonder stroom. Daarom staat je programma er nog als je de stroom terugzet. De registers vergeten wel alles: daarom begin je met Terug.', 'Working memory (RAM) holds every bit with power, so without power everything is gone. An EEPROM locks every bit in as a tiny bit of charge behind an insulating layer. That stays put, even without power. That is why your program is still there when you switch the power back on. The registers do forget everything: that is why you start with Back.'],
    names: ['eeprom', 'register', 'programma'],
    deeper: [
      { level: 1, h: ['Waarom niet alles als EEPROM?', 'Why not make everything EEPROM?'], p: ['Schrijven in een EEPROM duurt ongeveer een honderdste seconde, en elke plek kan maar zo’n honderdduizend keer beschreven worden. Werkgeheugen schrijft miljoenen keren sneller en slijt niet. Daarom heeft een computer allebei: werkgeheugen om mee te rekenen, en geheugen dat blijft om te bewaren.', 'Writing to an EEPROM takes about a hundredth of a second, and each place can only be written about a hundred thousand times. Working memory writes millions of times faster and does not wear out. That is why a computer has both: working memory to calculate with, and memory that lasts to keep things.'] },
      { level: 1, h: ['Je laptop doet hetzelfde', 'Your laptop does the same'], p: ['Als je laptop aangaat, staat alles nog in de SSD: geheugen dat blijft, een snel familielid van de EEPROM (flash). Bij het opstarten haalt hij het besturingssysteem van de SSD naar het werkgeheugen. Pas dan kan hij snel werken.', 'When your laptop switches on, everything is still in the SSD: memory that lasts, a fast relative of the EEPROM (flash). When starting up, it copies the operating system from the SSD into working memory. Only then can it work quickly.'] },
      { level: 2, h: ['Zwevende poort', 'Floating gate'], p: ['In elke cel zit een transistor met een extra poort die nergens aan vastzit, helemaal ingepakt in isolatie. Met een hoge spanning duw je er elektronen doorheen (tunnelen). Daarna kunnen ze er jarenlang niet meer uit. De chip maakt die hoge spanning zelf, uit je 5 volt.', 'Every cell holds a transistor with an extra gate that is connected to nothing, fully wrapped in insulation. With a high voltage you push electrons through it (tunnelling). After that they cannot get out for years. The chip makes that high voltage itself, from your 5 volts.'] },
      { level: 2, h: ['Data polling', 'Data polling'], p: ['Tijdens het schrijven geeft de chip bij lezen bit 7 omgekeerd terug. Zo kan een processor wachten tot het schrijven klaar is. Jouw computer tikt zo langzaam dat het altijd al klaar is.', 'While writing, the chip returns bit 7 inverted when read. That way a processor can wait until the writing is done. Your computer ticks so slowly that it is always done already.'] },
    ],
    challenge: ['Zet het programma voor 6 × 7 uit de vorige les in de EEPROM. Haal de stroom eraf, wacht een dag, en laat het lopen. Kun je een programma bedenken dat zelf iets in het geheugen bewaart, zodat het de volgende keer verder telt?', 'Put the program for 6 × 7 from the previous lesson into the EEPROM. Take the power off, wait a day, and run it. Can you think of a program that stores something in the memory itself, so it counts on the next time?'],
    coach: ['Vraag waar je laptop zijn foto’s bewaart als hij uit staat, en waar hij mee werkt als hij aan staat. Laat de stroom eraf halen en vraag van tevoren wat er straks nog brandt.', 'Ask where your laptop keeps its photos when it is off, and what it works with when it is on. Have the power taken off and ask beforehand what will still be lit afterwards.'],
    sequence: [
      { W: true }, {}, ...program(LASTING), { H: true, W: true }, { H: true }, ...step(8),
      { OFF: true }, {}, { H: true }, { H: true, W: true }, { H: true }, ...step(8), { H: true, OFF: true }, { H: true },
    ],
    numbers: base.numbers,
  };
}

function hetToetsenbord(): Meta {
  const base = geheugenDatBlijft();
  const place = (p: number, extra: State = {}): State => ({ ...numState('P', p, 4), ...extra });
  /** Kies de plek, typ twee toetsen en druk op Schrijf. */
  const type = (p: number, v: number): State[] => [...press(place(p), 'K' + (v >> 4)), ...press(place(p), 'K' + (v & 15)), ...press(place(p), 'S')];
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => type(p, v));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  const keys = Array.from({ length: 16 }, (_, n) => ({ id: 'K' + n, label: [String(n), String(n)] as Words, kind: 'press' as const, tap: true }));
  return {
    ...base,
    slug: 'het-toetsenbord', id: 42, level: 9,
    title: ['Het toetsenbord', 'The keyboard'], tech: ['Toetsenchips en een schuifregister', 'Key chips and a shift register'],
    goal: ['Geef je computer een toetsenbord: typ je programma met zestien toetsen in plaats van met acht draadjes.', 'Give your computer a keyboard: type your program with sixteen keys instead of eight leads.'],
    intro: {
      what: ['Bord 7 met zestien knoppen, twee toetsenchips (74HC148) en een 74HC00 op bord 6, twee geheugenvakjes (74HC161) en acht groene lampjes.', 'Board 7 with sixteen buttons, two key chips (74HC148) and a 74HC00 on board 6, two memory boxes (74HC161) and eight green lights.'],
      happens: ['Je typt elk getal met twee toetsen: eerst de opdracht, dan de plek. 1 en 8 is Laad plek 8: 16 × 1 + 8 = 24. De groene lampjes laten zien wat je getypt hebt. Met Schrijf zet je het in het geheugen.', 'You type every number with two keys: first the instruction, then the place. 1 and 8 is Load place 8: 16 × 1 + 8 = 24. The green lights show what you have typed. With Write you put it into the memory.'],
      plan: [['Zet zestien knoppen op bord 7.', 'Put sixteen buttons on board 7.'], ['Laat twee toetsenchips zeggen welke toets je indrukt.', 'Let two key chips say which key you press.'], ['Laat twee geheugenvakjes de toetsen onthouden en opschuiven.', 'Let two memory boxes remember the keys and shift them along.'], ['Typ een programma in en laat het lopen.', 'Type in a program and let it run.']],
      learn: ['Je ziet hoe een toetsenbord werkt: elke toets wordt een getal, en de computer onthoudt de toetsen achter elkaar. Het toetsenbord van je laptop doet hetzelfde, met een eigen klein chipje.', 'You see how a keyboard works: every key becomes a number, and the computer remembers the keys one after another. Your laptop keyboard does the same, with a small chip of its own.'],
    },
    tryText: ['Kies plek 0 en typ 1 en 8, dan Schrijf. Plek 1: 2 en 9. Plek 2: 5 en 0. Plek 3: 0 en 0. Plek 8: 1 en 14 (30). Plek 9: 0 en 12 (12). Zet Teller op 1, druk op Terug en tik acht keer.', 'Choose place 0 and type 1 and 8, then Write. Place 1: 2 and 9. Place 2: 5 and 0. Place 3: 0 and 0. Place 8: 1 and 14 (30). Place 9: 0 and 12 (12). Set Counter to 1, press Back and tick eight times.'],
    predict: {
      q: ['Je typt 2 en daarna 10. Welk getal laten de groene lampjes zien?', 'You type 2 and then 10. Which number do the green lights show?'],
      opts: [['42', '42'], ['12', '12'], ['210', '210'], ["10: alleen de laatste toets telt","10: only the last key counts"]], a: 0,
      why: ['De eerste toets schuift naar boven: 2 × 16 = 32. De tweede komt onderin: 32 + 10 = 42.', 'The first key shifts up: 2 × 16 = 32. The second comes in at the bottom: 32 + 10 = 42.'],
      set: [{ W: true }, {}, ...press({}, 'K2'), ...press({}, 'K10')],
    },
    inputs: [...keys, ...base.inputs.filter((i) => !/^D\d$/.test(i.id))],
    help: [
      [['Schuift een toets twee keer op?', 'Does one key shift twice?'], ['De knop stuitert. Kijk of het schijfje van 100 nF bij pootje 9 van de 74HC14 zit, en de stroomrem van 100k ervoor.', 'The button bounces. Check that the 100 nF disc is at pin 9 of the 74HC14, with the 100k brake in front of it.']],
      [['Komt er een verkeerd nummer bij één toets?', 'Does one key give a wrong number?'], ['Volg het witte draadje van die knop naar zijn toetsenchip. Toets 0 hoort bij pootje 10, toets 7 bij pootje 4.', 'Follow the white lead of that button to its key chip. Key 0 belongs at pin 10, key 7 at pin 4.']],
      [['Werken de toetsen 0 tot en met 7 niet?', 'Do keys 0 to 7 not work?'], ['Pootje 15 van de bovenste chip moet naar pootje 5 van de onderste. Anders staat de onderste uit.', 'Pin 15 of the upper chip must go to pin 5 of the lower one. Otherwise the lower one is switched off.']],
      base.help[0],
    ],
    snap: ['Elke toets trekt één draadje laag. De toetsenchips maken daar een nummer van vier bits van, en een NEN (NAND) zegt: er is een toets. Op dat moment schuiven twee geheugenvakjes het getypte getal vier bits op en zetten de nieuwe toets onderin. Twee toetsen vullen zo één getal van acht bits: eerst de opdracht, dan de plek.', 'Every key pulls one lead low. The key chips turn that into a number of four bits, and a NAND says: there is a key. At that moment two memory boxes shift the typed number up four bits and put the new key at the bottom. Two keys fill one number of eight bits this way: first the instruction, then the place.'],
    names: ['register', 'bit', 'programma'],
    deeper: [
      { level: 1, h: ['Zestien toetsen, vier bits', 'Sixteen keys, four bits'], p: ['Met vier bits maak je zestien getallen. Daarom past elke toets in een halve geheugenplek, en vullen twee toetsen een hele. Programmeurs schrijven zulke halve getallen als 0 tot en met 9 en A tot en met F: hexadecimaal.', 'With four bits you make sixteen numbers. That is why each key fits in half a memory place, and two keys fill a whole one. Programmers write such halves as 0 to 9 and A to F: hexadecimal.'] },
      { level: 1, h: ['Het toetsenbord van je laptop', 'Your laptop keyboard'], p: ['Een laptop heeft meer dan honderd toetsen. Daar zit een eigen klein computertje onder dat steeds alle toetsen afloopt (een matrix) en per toets een nummer doorgeeft. Het idee is hetzelfde: elke toets een nummer.', 'A laptop has more than a hundred keys. Underneath sits a small computer of its own that keeps scanning all keys (a matrix) and passes on a number per key. The idea is the same: every key a number.'] },
      { level: 2, h: ['Prioriteit', 'Priority'], p: ['De 74HC148 heet een priority encoder: druk je op meer toetsen tegelijk, dan geeft hij het hoogste nummer. Met EO naar EI geef je de voorrang door aan een tweede chip, zodat je er zestien hebt.', 'The 74HC148 is a priority encoder: if you press several keys at once, it gives the highest number. With EO to EI you pass the priority on to a second chip, so you have sixteen.'] },
      { level: 2, h: ['Ontdenderen', 'Debouncing'], p: ['De RC-tijd van 100k en 100 nF is 10 ms. De Schmitt-trigger van de 74HC14 maakt van de langzame flank één scherpe. Zo krijgt het schuifregister precies één klok per toets, en staat de code van de 148 al stil.', 'The RC time of 100k and 100 nF is 10 ms. The Schmitt trigger of the 74HC14 turns the slow edge into one sharp one. That way the shift register gets exactly one clock per key, and the code of the 148 is already stable.'] },
    ],
    challenge: ['Typ het programma voor 6 × 7 uit Jouw programma in met het toetsenbord. Hoeveel toetsen druk je in? En hoeveel draadjes had je eerst moeten verzetten?', 'Type the program for 6 × 7 from Your program in with the keyboard. How many keys do you press? And how many leads would you have had to move before?'],
    coach: ['Vraag eerst welk getal 3 en 5 samen worden, en controleer het dan met de groene lampjes. Laat daarna een programma van een papiertje overtypen, opdracht en plek per regel.', 'Ask first which number 3 and 5 make together, then check it with the green lights. Then have a program typed over from a piece of paper, instruction and place per line.'],
    sequence: [
      { W: true }, {}, ...program(LASTING), { H: true, W: true }, { H: true }, ...step(8),
      ...press({ H: true }, 'K2'), { H: true, K2: true, K10: true }, { H: true }, ...press({ H: true }, 'K10'), { H: true, OFF: true }, { H: true },
    ],
    numbers: { ...base.numbers, G: ['Getypt', 'Typed'] },
  };
}

/** HOI: zet het scherm aan (12) en schrijf H (72), O (79) en I (73). */
const HOI: [number, number][] = [[0, 28], [1, 208], [2, 29], [3, 80], [4, 30], [5, 80], [6, 31], [7, 80], [8, 0], [12, 12], [13, 72], [14, 79], [15, 73]];

function hetLettervenster(): Meta {
  const base = hetToetsenbord();
  const place = (p: number, extra: State = {}): State => ({ ...numState('P', p, 4), ...extra });
  const type = (p: number, v: number): State[] => [...press(place(p), 'K' + (v >> 4)), ...press(place(p), 'K' + (v & 15)), ...press(place(p), 'S')];
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => type(p, v));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  return {
    ...base,
    slug: 'het-lettervenster', id: 43, level: 10,
    title: ['Het lettervenster', 'The letter window'], tech: ['Een LCD met letters en commando’s', 'An LCD with letters and commands'],
    goal: ['Geef je computer een scherm met letters: laat hem HOI schrijven.', 'Give your computer a screen with letters: make it write HOI.'],
    intro: {
      what: ['Een lettervenster van 16 × 2 (LCD) op bord 6, een 74HC00 en tien draadjes. Verder blijft je computer zoals hij was.', 'A 16 × 2 letter window (LCD) on board 6, a 74HC00 and ten leads. Apart from that your computer stays as it was.'],
      happens: ['Toon zet het werkgetal voortaan ook op het scherm, als letter. Een nieuwe opdracht, Commando, stuurt het werkgetal niet als letter maar als commando naar het scherm. Commando is opdracht 13, dus 16 × 13 = 208. Staat er 12 in het werkgetal, dan zet Commando het scherm aan; 1 maakt het leeg. Met acht opdrachten en een Stop schrijft je computer HOI.', 'From now on Show also puts the working number on the screen, as a letter. A new instruction, Command, sends the working number to the screen not as a letter but as a command. Command is instruction 13, so 16 × 13 = 208. If the working number holds 12, Command switches the screen on; 1 clears it. With eight instructions and a Stop your computer writes HOI.'],
      plan: [['Geef bit 7 een nieuwe taak.', 'Give bit 7 a new job.'], ['Maak met een 74HC00 de seintjes E en RS.', 'Make the signals E and RS with a 74HC00.'], ['Steek het scherm in en sluit het werkgetal aan.', 'Put in the screen and connect the working number.'], ['Typ het programma voor HOI in.', 'Type in the program for HOI.']],
      learn: ['Je ziet dat letters voor een computer ook gewoon getallen zijn: H is 72. Een scherm is een apparaat met een eigen chipje, dat je met getallen en commando’s aanstuurt. Zo praat ook je laptop met zijn scherm.', 'You see that letters are just numbers to a computer too: H is 72. A screen is a device with a chip of its own, which you control with numbers and commands. That is how your laptop talks to its screen too.'],
    },
    tryText: ['Typ het programma in: plek 0: 1 en 12, plek 1: 13 en 0, plek 2: 1 en 13, plek 3: 5 en 0, plek 4: 1 en 14, plek 5: 5 en 0, plek 6: 1 en 15, plek 7: 5 en 0, plek 8: 0 en 0. Daarna plek 12: 0 en 12, plek 13: 4 en 8, plek 14: 4 en 15, plek 15: 4 en 9. Zet Teller op 1, druk op Terug en tik.', 'Type in the program: place 0: 1 and 12, place 1: 13 and 0, place 2: 1 and 13, place 3: 5 and 0, place 4: 1 and 14, place 5: 5 and 0, place 6: 1 and 15, place 7: 5 and 0, place 8: 0 and 0. Then place 12: 0 and 12, place 13: 4 and 8, place 14: 4 and 15, place 15: 4 and 9. Set Counter to 1, press Back and tick.'],
    predict: {
      q: ['Op plek 13 zet je 65 in plaats van 72. Wat staat er op het scherm?', 'At place 13 you put 65 instead of 72. What is on the screen?'],
      opts: [['AOI', 'AOI'], ['HOI', 'HOI'], ['65OI', '65OI'], ["A72","A72"]], a: 0,
      why: ['65 is de letter A. Het scherm tekent bij elk getal de letter met dat nummer.', '65 is the letter A. The screen draws the letter with that number for every number.'],
      set: [{ W: true }, {}, ...program(HOI.map(([p, v]): [number, number] => [p, p === 13 ? 65 : v])), { H: true, W: true }, { H: true }, ...step(18)],
    },
    help: [
      [['Zie je alleen blokjes op de bovenste regel?', 'Do you only see blocks on the top line?'], ['Het scherm heeft stroom, maar krijgt geen commando’s. Kijk naar E (pootje 6) en RS (pootje 4), en of plek 12 echt 12 is.', 'The screen has power, but gets no commands. Check E (pin 6) and RS (pin 4), and whether place 12 really is 12.']],
      [['Zie je helemaal niets?', 'Do you see nothing at all?'], ['Kijk naar de stroomrem van 1k op pootje 3. Met een iets grotere of kleinere stroomrem worden de letters donkerder of lichter.', 'Check the 1k brake on pin 3. With a slightly larger or smaller brake the letters get darker or lighter.']],
      [['Komen er verkeerde letters?', 'Do wrong letters appear?'], ['Volg de rode draadjes van het werkgetal naar pootje 7 tot en met 14. Een omgewisseld draadje geeft een andere letter.', 'Follow the red leads from the working number to pins 7 to 14. A swapped lead gives a different letter.']],
      base.help[3],
    ],
    snap: ['Voor de computer is een letter een getal: H is 72, O is 79, I is 73. Het scherm heeft een eigen chipje dat bij elk getal de letter tekent. Toon stuurt het werkgetal als letter. Commando stuurt het als opdracht voor het scherm: aan, leeg, of naar de tweede regel. Zo werkt elk scherm: getallen en commando’s.', 'To the computer a letter is a number: H is 72, O is 79, I is 73. The screen has its own little chip that draws the letter for each number. Show sends the working number as a letter. Command sends it as an instruction for the screen: on, clear, or to the second line. That is how every screen works: numbers and commands.'],
    names: ['register', 'bit', 'programma'],
    deeper: [
      { level: 1, h: ['Letters zijn getallen', 'Letters are numbers'], p: ['De lijst met lettercodes heet ASCII. A is 65, a is 97, 0 is 48, een spatie is 32. Je laptop gebruikt een grotere lijst (Unicode), met ook é, emoji en Chinese tekens. Maar het idee is hetzelfde.', 'The list of letter codes is called ASCII. A is 65, a is 97, 0 is 48, a space is 32. Your laptop uses a bigger list (Unicode), with é, emoji and Chinese characters too. But the idea is the same.'] },
      { level: 1, h: ['Commando’s voor het scherm', 'Commands for the screen'], p: ['1 maakt het scherm leeg. 12 zet het aan zonder streepje, 15 met een knipperend blokje. 128 springt naar het begin van de eerste regel, 192 naar de tweede regel. Een nieuw scherm begint met één regel: stuur eerst 56, dan laat het ook de tweede regel zien.', '1 clears the screen. 12 switches it on without a cursor, 15 with a blinking block. 128 jumps to the start of the first line, 192 to the second line. A new screen starts with one line: send 56 first, then it shows the second line too.'] },
      { level: 2, h: ['De HD44780', 'The HD44780'], p: ['Het chipje op het scherm onthoudt 80 letters en tekent ze uit een eigen lettertype van 5 × 8 puntjes. Het leest op de dalende flank van E. Bij 5 volt is het snel genoeg voor elke tik van jouw computer, behalve wissen: dat duurt 1,5 ms.', 'The chip on the screen remembers 80 letters and draws them from its own font of 5 × 8 dots. It reads on the falling edge of E. At 5 volts it is fast enough for every tick of your computer, except clearing: that takes 1.5 ms.'] },
      { level: 2, h: ['Memory-mapped I/O', 'Memory-mapped I/O'], p: ['Jouw computer praat met het scherm via een eigen opdracht. Grotere computers geven een scherm vaak een plek in het geheugen: schrijven naar die plek is schrijven naar het scherm.', 'Your computer talks to the screen through an instruction of its own. Bigger computers often give a screen a place in the memory: writing to that place is writing to the screen.'] },
    ],
    challenge: ['Laat je computer je naam schrijven. Past hij in 16 plekken? Tip: zet je letters achteraan en gebruik een lus met Spring, of schrijf eerst een korte naam.', 'Make your computer write your name. Does it fit in 16 places? Tip: put your letters at the end and use a loop with Jump, or write a short name first.'],
    coach: ['Vraag welk getal bij de letter A hoort, en laat het opzoeken in de lijst bij Verder. Laat daarna één letter in het programma veranderen en vooraf zeggen wat er op het scherm komt.', 'Ask which number belongs to the letter A, and have it looked up in the list under Next. Then have one letter in the program changed and ask beforehand what will appear on the screen.'],
    sequence: [
      { W: true }, {}, ...program(HOI), { H: true, W: true }, { H: true }, ...step(18), { H: true, OFF: true }, { H: true },
    ],
    numbers: base.numbers,
  };
}

/**
 * 6 × 7 met Spring als nul: tel plek 12 af en spring eruit zodra het werkgetal 0 is. Plek 8 blijft leeg.
 * Laad 12, Spring als nul 9, Min 15, Bewaar 12, Laad 13, Plus 14, Bewaar 13, Spring 0 · Laad 13, Toon, Stop.
 */
export const NUL_KEER = (times: number, n: number): [number, number][] => [[0, 28], [1, 249], [2, 63], [3, 76], [4, 29], [5, 46], [6, 77], [7, 96], [9, 29], [10, 80], [11, 0], [12, times], [13, 0], [14, n], [15, 1]];

function springAlsNul(): Meta {
  const base = hetLettervenster();
  const place = (p: number, extra: State = {}): State => ({ ...numState('P', p, 4), ...extra });
  const type = (p: number, v: number): State[] => [...press(place(p), 'K' + (v >> 4)), ...press(place(p), 'K' + (v & 15)), ...press(place(p), 'S')];
  const program = (list: [number, number][]): State[] => list.flatMap(([p, v]) => type(p, v));
  const step = (n: number): State[] => Array.from({ length: n }, () => press({ H: true }, 'T')).flat();
  return {
    ...base,
    slug: 'spring-als-nul', id: 64, level: 11,
    title: ['Spring als nul', 'Jump if zero'], tech: ['Een nul-vlag uit OF-poorten', 'A zero flag from OR gates'],
    goal: ['Leer je computer een negende opdracht: Spring als nul. Dan kan hij zien of een getal 0 is, en precies op tijd uit een lus springen.', 'Teach your computer a ninth instruction: Jump if zero. Then it can see whether a number is 0, and jump out of a loop at exactly the right time.'],
    intro: {
      what: ['Twee 74HC32 (OF) op bord 7, de twee vrije NEN-poorten (NAND) van de 74HC00 op bord 6 en zestien draadjes. Verder blijft je computer zoals hij was.', 'Two 74HC32 (OR) on board 7, the two free NAND gates of the 74HC00 on board 6 and sixteen leads. Apart from that your computer stays as it was.'],
      happens: ['Spring als nul is Spring als over met bit 7 aan. Spring als over is 16 × 7 = 112, en bit 7 (128) erbij maakt 240. Spring als nul naar plek 9 is dus 240 + 9 = 249. De computer springt alleen als het werkgetal 0 is. Een nieuw programma voor 6 × 7 telt plek 12 af en springt eruit zodra die 0 is. Op de uitgang komt 42.', 'Jump if zero is Jump if over with bit 7 on. Jump if over is 16 × 7 = 112, and bit 7 (128) on top makes 240. So Jump if zero to place 9 is 240 + 9 = 249. The computer only jumps when the working number is 0. A new program for 6 × 7 counts place 12 down and jumps out as soon as it is 0. The output shows 42.'],
      plan: [['Maak plek bij het vlaggetje.', 'Make room at the flag.'], ['Laat zeven OF-poorten (OR) zien of het werkgetal 0 is.', 'Let seven OR gates show whether the working number is 0.'], ['Laat bit 7 kiezen tussen het vlaggetje en de nul-vlag.', 'Let bit 7 choose between the flag and the zero flag.'], ['Typ het programma voor 6 × 7 in en laat het lopen.', 'Type in the program for 6 × 7 and let it run.']],
      learn: ['Je ziet hoe een computer een vraag stelt over een getal: is het 0? Met dat ene antwoord kan hij een lus precies vaak genoeg doen. Elke processor heeft zo’n nul-vlag.', 'You see how a computer asks a question about a number: is it 0? With that one answer it can run a loop exactly often enough. Every processor has a zero flag like this.'],
    },
    tryText: ['Typ het programma in: plek 0: 1 en 12, plek 1: 15 en 9, plek 2: 3 en 15, plek 3: 4 en 12, plek 4: 1 en 13, plek 5: 2 en 14, plek 6: 4 en 13, plek 7: 6 en 0. Plek 9: 1 en 13, plek 10: 5 en 0, plek 11: 0 en 0. Getallen: plek 12: 0 en 6, plek 13: 0 en 0, plek 14: 0 en 7, plek 15: 0 en 1. Zet Teller op 1, druk op Terug en laat hem lopen.', 'Type in the program: place 0: 1 and 12, place 1: 15 and 9, place 2: 3 and 15, place 3: 4 and 12, place 4: 1 and 13, place 5: 2 and 14, place 6: 4 and 13, place 7: 6 and 0. Place 9: 1 and 13, place 10: 5 and 0, place 11: 0 and 0. Numbers: place 12: 0 and 6, place 13: 0 and 0, place 14: 0 and 7, place 15: 0 and 1. Set Counter to 1, press Back and let it run.'],
    predict: {
      q: ['Op plek 12 zet je 0 in plaats van 6. Wat komt er op de uitgang?', 'At place 12 you put 0 instead of 6. What comes out on the output?'],
      opts: [['0', '0'], ['7', '7'], ['42', '42'], ["6","6"]], a: 0,
      why: ['Laad 12 maakt het werkgetal meteen 0. Spring als nul springt dan direct naar plek 9, en daar staat nog 0. Nul keer 7 is 0: de lus gaat geen enkele keer rond.', 'Load 12 makes the working number 0 straight away. Jump if zero then jumps right to place 9, which still holds 0. Zero times 7 is 0: the loop does not go round even once.'],
      set: [{ W: true }, {}, ...program(NUL_KEER(0, 7)), { H: true, W: true }, { H: true }, ...step(10)],
    },
    help: [
      [['Gaat de lus eindeloos door?', 'Does the loop go on forever?'], ['De computer ziet niet dat het werkgetal 0 is. Volg de acht rode draadjes naar de bovenste 74HC32, en kijk of pootje 8 van de onderste 0 wordt als alle rode lampjes van het werkgetal uit zijn.', 'The computer does not see that the working number is 0. Follow the eight red leads to the upper 74HC32, and check whether pin 8 of the lower one becomes 0 when all red lights of the working number are off.']],
      [['Springt hij meteen naar plek 9, ook met 6 op plek 12?', 'Does it jump straight to place 9, even with 6 at place 12?'], ['Kijk of pootje 13 van de onderste 74HC32 aan pootje 8 zit, en pootje 12 aan pootje 6 van de 74HC00. Kijk ook of plek 1 echt 249 is.', 'Check that pin 13 of the lower 74HC32 is connected to pin 8, and pin 12 to pin 6 of the 74HC00. Also check that place 1 really is 249.']],
      [['Werkt Spring als over niet meer?', 'Does Jump if over no longer work?'], ['Het vlaggetje gaat nu via pootje 10 van de 74HC00 op bord 6. Kijk of het gele draadje van pootje 14 van de 74HC161 daar zit, en pootje 11 aan de NEN op bord 4.', 'The flag now goes through pin 10 of the 74HC00 on board 6. Check that the yellow lead from pin 14 of the 74HC161 is there, and pin 11 at the NAND on board 4.']],
      base.help[3],
    ],
    snap: ['Zeven OF-poorten (OR) kijken samen naar alle acht bits van het werkgetal. Staat er nergens een 1, dan is het werkgetal 0: de nul-vlag. Spring als nul is Spring als over met bit 7 aan. Bit 7 kiest welke vraag telt: ging het over de rand, of is het 0? Met Spring als nul telt een lus af tot 0 en springt er dan precies op tijd uit, ook als hij nul keer rond moet.', 'Seven OR gates look together at all eight bits of the working number. If there is no 1 anywhere, the working number is 0: the zero flag. Jump if zero is Jump if over with bit 7 on. Bit 7 chooses which question counts: did it go over the edge, or is it 0? With Jump if zero a loop counts down to 0 and then jumps out at exactly the right time, even when it has to go round zero times.'],
    names: ['register', 'bit', 'programma'],
    deeper: [
      { level: 1, h: ['Waarom niet Spring als over?', 'Why not Jump if over?'], p: ['Het programma voor 6 × 7 uit Jouw programma telt af met Spring als over. Die lus gaat altijd één keer meer rond dan het getal op plek 12: daarom staat daar 6 voor zeven keer. Nul keer kan dus niet: met 0 op plek 12 gaat hij toch één keer rond. Met Spring als nul zet je op plek 12 gewoon hoe vaak het moet, en klopt het ook bij 0.', 'The program for 6 × 7 from Your program counts down with Jump if over. That loop always goes round once more than the number at place 12: that is why it holds 6 for seven times. So zero times is impossible: with 0 at place 12 it still goes round once. With Jump if zero you simply put at place 12 how many times it should go, and it is right for 0 too.'] },
      { level: 1, h: ['Is het gelijk?', 'Is it equal?'], p: ['Wil je weten of het werkgetal 5 is? Doe Min met een plek waar 5 staat. Is het antwoord 0, dan was het 5. Zo vergelijkt elke computer twee getallen.', 'Want to know whether the working number is 5? Do Minus with a place that holds 5. If the answer is 0, it was 5. That is how every computer compares two numbers.'] },
      { level: 2, h: ['De nul-vlag', 'The zero flag'], p: ['Echte processors bewaren de nul-vlag in een vakje, naast de carry-vlag, op het moment dat ze rekenen. Jouw computer kijkt steeds naar het werkgetal zelf. Dat scheelt een vakje en geeft hetzelfde antwoord, omdat alleen Laad, Plus en Min het werkgetal veranderen.', 'Real processors store the zero flag in a box, next to the carry flag, at the moment they calculate. Your computer keeps looking at the working number itself. That saves a box and gives the same answer, because only Load, Plus and Minus change the working number.'] },
      { level: 2, h: ['Een kiezer uit NEN-poorten', 'A chooser from NAND gates'], p: ['Springen mag = NEN(NEN(niet bit 7, vlag), OF(niet bit 7, niet nul)). Met bit 7 op 0 is dat de vlag, met bit 7 op 1 is het nul. Zo maak je een kiezer (multiplexer) zonder 74HC157, met poorten die toch al op je bord zaten.', 'Jump allowed = NAND(NAND(not bit 7, flag), OR(not bit 7, not zero)). With bit 7 at 0 that is the flag, with bit 7 at 1 it is zero. That way you make a chooser (multiplexer) without a 74HC157, from gates that were on your board anyway.'] },
    ],
    challenge: ['Schrijf een programma dat Spring als nul gebruikt om te kijken of plek 14 gelijk is aan plek 15. Laat het 1 tonen als ze gelijk zijn, en 0 als ze verschillen.', 'Write a program that uses Jump if zero to check whether place 14 equals place 15. Make it show 1 when they are equal, and 0 when they differ.'],
    coach: ['Vraag eerst wat er gebeurt als plek 12 met 0 begint, met Spring als over en met Spring als nul. Laat het daarna echt proberen. Vraag ook hoe je met Min en Spring als nul kunt kijken of twee getallen gelijk zijn.', 'Ask first what happens when place 12 starts at 0, with Jump if over and with Jump if zero. Then have it tried for real. Also ask how you could use Minus and Jump if zero to check whether two numbers are equal.'],
    sequence: [
      { W: true }, {}, ...program(NUL_KEER(2, 3)), { H: true, W: true }, { H: true }, ...step(42), { H: true, OFF: true }, { H: true },
    ],
    numbers: base.numbers,
  };
}
