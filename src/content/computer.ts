/**
 * De computer van Schakel: een echte 8-bit computer met een geheugenchip, op eigen borden. Elke les bouwt verder op
 * het bouwwerk van de vorige les. De gaatjes worden uitgedeeld zoals in De grote rekenmachine (rekenmachine.ts).
 * Wat de leerling per les leest staat in computer-uitleg.ts.
 */
import { CAP, LCD_START, PWR, R, W, lcdApply, lcdLeds, num, numState, onBoard, type LcdState, type Leds, type Part, type State, type Wire } from '../core.ts';
import { Plan, kit, lessonOf, type Meta, type Spec, type Words } from './rekenmachine.ts';
import type { Lesson } from './types.ts';
import { geheugenDatBlijft, geheugenchip, halenEnDoen, hetLettervenster, hetToetsenbord, jouwProgramma, programmateller, rekenen, springAlsNul, springen, vertaler } from './computer-uitleg.ts';

export { COMPUTER_CHAPTER } from './bouw.ts';
import { COMPUTER_CHAPTER } from './bouw.ts';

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
      why: ['Je computer krijgt eigen borden. Je rekenmachine van 255 mag blijven staan. De geheugenchip krijgt stroom van beide kanten, dus beide kanten moeten plus en min hebben. Voor straks is dat handig: het geheugen komt in het midden te staan en de draadjes kunnen naar twee kanten weg.', 'Your computer gets its own boards. Your calculator up to 255 can stay as it is. The memory chip gets power from both sides, so both sides need plus and minus. That will be handy: the memory goes in the middle and the wires can leave on both sides.'],
      without: ['Zonder deze draadjes heeft maar één kant van het bord stroom.', 'Without these wires only one side of the board has power.'] });
    /* Het poortje krijgt zijn plek meteen, zodat de lampjes er niet onder komen. */
    const U1 = k.chip('AS6C1008', 1, 'U1', 1), U2 = k.chip('74HC245', 34, 'U2', 1);
    specs.push({ title: ['Druk de geheugenchip in: de brede AS6C1008, inkeping naar rij 1. Hij is zo breed dat hij in kolom c en kolom g staat.', 'Press in the memory chip: the wide AS6C1008, notch towards row 1. It is so wide that it sits in column c and column g.'], add: [U1],
      why: ['Dit is het werkgeheugen (RAM) van je computer. Er passen 131072 getallen in. Jouw computer gebruikt er 16: genoeg voor een klein programma. Van buiten zie je alleen pootjes, maar binnenin zit een heel raster van geheugenvakjes, elk met een eigen nummer.', 'This is the working memory (RAM) of your computer. It holds 131072 numbers. Your computer uses 16 of them: enough for a small program. From the outside you only see legs, but inside there is a whole grid of memory boxes, each with its own number.'],
      without: ['Zonder geheugen kan de computer geen programma onthouden.', 'Without memory the computer cannot remember a program.'] });
    later.sram = [U1, ...k.supply('U1')];
    specs.push({ title: ['Geef de geheugenchip stroom, met een schijfje van 100 nF ernaast.', 'Power the memory chip, with a 100 nF disc next to it.'], add: later.sram.slice(1),
      why: ['Pootje 32 gaat naar plus en pootje 16 naar min. Het schijfje vangt kleine stroomschokjes op. Zolang er stroom is, onthoudt de chip alles. Gaat de stroom eraf, dan is het weg. Daarom heet dit vluchtig geheugen.', 'Pin 32 goes to plus and pin 16 to minus. The disc catches tiny power hiccups. As long as there is power, the chip remembers everything. Without power it is gone. That is why this is called volatile memory.'],
      without: ['Zonder stroom vergeet de chip alles. Zonder schijfje kan hij soms een getal verkeerd onthouden.', 'Without power the chip forgets everything. Without the disc it can sometimes remember a number wrongly.'] });
    const free = ['U1.5', 'U1.6', 'U1.7', 'U1.8', 'U1.4', 'U1.3', 'U1.2', 'U1.27', 'U1.26', 'U1.23', 'U1.25', 'U1.28', 'U1.31'];
    specs.push({ title: ['Je gebruikt maar 16 plekken. Zet de dertien andere adrespootjes op min.', 'You only use 16 places. Put the thirteen other address pins on minus.'], add: (later.free = k.ties(free, '-')),
      why: ['Elk adrespootje is een bit van het plaatsnummer. Op min is dat bit altijd 0. Zo blijven alleen de plekken 0 tot en met 15 over. De andere plekken zijn er nog wel, maar je kunt er zo niet bij. Voor een programma van 16 stappen is dat genoeg.', 'Each address pin is one bit of the place number. On minus that bit is always 0. That leaves only places 0 to 15. The other places are still there, but this way you cannot reach them. For a program of 16 steps that is enough.'],
      without: ['Een pootje dat zweeft kiest soms 0 en soms 1. Dan leest de chip steeds een andere plek.', 'A pin that floats picks 0 at one moment and 1 at the next. Then the chip keeps reading a different place.'] });
    specs.push({ title: ['Zet de chip aan: pootje 22 en pootje 24 naar min, pootje 30 naar plus.', 'Switch the chip on: pin 22 and pin 24 to minus, pin 30 to plus.'], add: [k.tie('U1.22', '-'), ...(later.oe = [k.tie('U1.24', '-')]), ...(later.ce2 = [k.tie('U1.30', '+')])],
      why: ['Pootje 22 en pootje 30 zeggen samen: deze chip doet mee. Pootje 24 laag zegt: zet wat je onthoudt op je datapootjes. Zodra er stroom is, kun je dus meteen lezen wat er op de gekozen plek staat.', 'Pin 22 and pin 30 together say: this chip takes part. Pin 24 low says: put what you remember on your data pins. So as soon as there is power, you can read straight away what is in the chosen place.'],
      without: ['Dan slaapt de chip, en zie je niets uit het geheugen.', 'Then the chip sleeps, and you see nothing from the memory.'] });
    const pins = ['U1.12', 'U1.11', 'U1.10', 'U1.9'];
    const plek = ['U1.12', 'U1.11', 'U1.10', 'U1.9'].map((ref, i) => name(toggle(P, ref, 'P' + (i + 1)), ['Plek ' + (1 << i), 'Place ' + (1 << i)]));
    specs.push({ title: ['Vier draadjes kiezen de plek: 1, 2, 4 en 8. Steek het andere eind in min voor 0 en in plus voor 1.', 'Four wires choose the place: 1, 2, 4 and 8. Put the other end in minus for 0 and in plus for 1.'], add: plek,
      why: ['Elke plek in het geheugen heeft een nummer: het adres. Met vier draadjes kies je een adres van 0 tot en met 15. Voor plek 5 zet je 4 en 1 in plus. Het is net een huisnummer: het zegt waar je moet zijn, niet wat er binnen ligt.', 'Every place in the memory has a number: the address. With four wires you choose an address from 0 to 15. For place 5 you put 4 and 1 in plus. It is like a house number: it says where to go, not what is inside.'],
      without: ['Zonder deze draadjes weet de chip niet welke plek je bedoelt.', 'Without these wires the chip does not know which place you mean.'] });
    const lamps = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'].map((ref, i) => k.lamp(ref, 'Q' + (i + 1), String(1 << i), 'red'));
    specs.push({ title: ['Rode lampjes op de datapootjes van de chip: 1 tot en met 8.', 'Red lights on the data pins of the chip: 1 to 8.'], add: lamps.slice(0, 4).flat(),
      why: ['Op de datapootjes zet de chip het getal dat op de gekozen plek staat. Elk lampje krijgt een stroomrem van 1k. Kies je een andere plek, dan veranderen de lampjes meteen mee. Je bladert als het ware door het geheugen.', 'The chip puts the number from the chosen place on its data pins. Every light gets a 1k brake. Choose another place and the lights change at once. It is as if you are leafing through the memory.'],
      without: ['Dan werkt het geheugen wel, maar zie je niet wat erin staat.', 'Then the memory works, but you cannot see what is in it.'] });
    specs.push({ title: ['En 16 tot en met 128.', 'And 16 to 128.'], add: lamps.slice(4).flat(),
      why: ['Acht lampjes samen zijn een getal tot 255, net als in je rekenmachine. Straks staat er zo op elke plek een opdracht of een getal. Voor het geheugen zijn dat allebei gewoon acht bits.', 'Eight lights together are a number up to 255, just like in your calculator. Later each place will hold an instruction or a number. To the memory both are simply eight bits.'],
      without: ['Dan zie je alleen de kleine helft van het getal.', 'Then you only see the small half of the number.'] });
    specs.push({ title: ['Druk het poortje in: een 74HC245, inkeping naar rij 1. Geef het stroom, met een schijfje.', 'Press in the gate: a 74HC245, notch towards row 1. Power it, with a disc.'], add: [U2, ...k.supply('U2')],
      why: ['Het poortje zet jouw getal op de datapootjes, maar alleen als je op Schrijf drukt. De rest van de tijd staat het open en mag de chip zelf praten. Zo hebben jij en de chip nooit ruzie over dezelfde draadjes: er is er steeds maar één aan het woord.', 'The gate puts your number on the data pins, but only when you press Write. The rest of the time it stays out of the way and the chip may talk. That way you and the chip never fight over the same wires: only one of you speaks at a time.'],
      without: ['Zonder poortje duwen jouw draadjes en de chip tegelijk op dezelfde pootjes. Wie wint is dan toeval.', 'Without the gate your wires and the chip push on the same pins at the same time. Who wins is then pure chance.'] });
    const data = later.data = ['U2.2', 'U2.3', 'U2.4', 'U2.5', 'U2.6', 'U2.7', 'U2.8', 'U2.9'].map((ref, i) => name(toggle(P, ref, 'D' + (i + 1)), ['Getal ' + (1 << i), 'Number ' + (1 << i)]));
    specs.push({ title: ['Acht draadjes maken het getal dat je wilt bewaren: 1 tot en met 128. Pootje 1 van het poortje naar plus.', 'Eight wires make the number you want to store: 1 to 128. Pin 1 of the gate to plus.'], add: [...data, k.tie('U2.1', '+')],
      why: ['Pootje 1 op plus zegt: van links naar rechts. Wat links op het poortje staat, komt rechts eruit. Je getal staat nu klaar aan de linkerkant. Aan de rechterkant merkt nog niemand er iets van, want het poortje is dicht.', 'Pin 1 on plus says: from left to right. What is on the left of the gate comes out on the right. Your number is now ready on the left side. On the right nobody notices it yet, because the gate is closed.'],
      without: ['Zweeft pootje 1, dan weet het poortje niet welke kant op.', 'If pin 1 floats, the gate does not know which way to go.'] });
    const bus = ['U2.18', 'U2.17', 'U2.16', 'U2.15', 'U2.14', 'U2.13', 'U2.12', 'U2.11'].map((ref, i) => name(k.wire(ref, ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'][i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)]));
    specs.push({ title: ['Blauwe draadjes van de rechterkant van het poortje naar de datapootjes van de chip, voor 1 tot en met 8.', 'Blue wires from the right side of the gate to the data pins of the chip, for 1 to 8.'], add: bus.slice(0, 4),
      why: ['Dit zijn de eerste draadjes van de bus: de weg waarover getallen reizen. Straks praten er meer blokjes over dezelfde bus. Een bus is dus één stel draadjes dat iedereen deelt. Dat scheelt een hoop bedrading tussen alle blokjes.', 'These are the first wires of the bus: the road numbers travel along. Later more blocks will talk over the same bus. So a bus is one set of wires that everybody shares. That saves a lot of wiring between all the blocks.'],
      without: ['Mist er één, dan komt dat bit nooit in het geheugen. Het getal is dan precies zoveel te klein.', 'If one is missing, that bit never reaches the memory. The number is then too small by exactly that amount.'] });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: bus.slice(4),
      why: ['Acht draadjes naast elkaar: een bus van acht bits. Er gaat altijd een heel getal in één keer overheen. Een computer van 64 bits heeft er 64 naast elkaar.', 'Eight wires side by side: a bus of eight bits. A whole number always crosses in one go. A 64-bit computer has 64 of them side by side.'],
      without: ['Dan onthoudt het geheugen alleen de kleine helft van je getal.', 'Then the memory only keeps the small half of your number.'] });
    const S = k.button(50, 'S', 1), node = onBoard(1, 'e50');
    P.name('Snode', node, onBoard(1, 'f50'));
    specs.push({ title: ['De knop Schrijf, over de gleuf. Een stroomrem van 10k houdt hem hoog. De andere kant gaat naar min.', 'The Write button, across the gap. A 10k brake keeps it high. The other side goes to minus.'],
      add: [name(S, ['Knop Schrijf', 'Write button']), R(P.hole('Snode'), P.railBy(node, '+'), 10000), W(P.hole(onBoard(1, 'e52')), P.railBy(onBoard(1, 'e52'), '-'))],
      why: ['Loslaten is 1: lezen. Indrukken is 0: schrijven. Bij veel chips betekent 0 juist: doe het. Je computer leest dus vanzelf, en schrijft alleen als jij erom vraagt. Zo maak je niet per ongeluk een getal stuk.', 'Released is 1: read. Pressed is 0: write. For many chips 0 means: do it. So your computer reads by itself, and only writes when you ask for it. That way you do not ruin a number by accident.'],
      without: ['Zonder stroomrem zweeft de knop als je hem loslaat.', 'Without the brake the button floats when you let go.'] });
    specs.push({ title: ['Schrijf gaat naar pootje 29 van de chip en pootje 19 van het poortje.', 'Write goes to pin 29 of the chip and pin 19 of the gate.'], add: [...(later.we = [k.wire('Snode', 'U1.29', 'purple')]), k.wire('Snode', 'U2.19', 'purple')],
      why: ['Druk je op Schrijf, dan gaat het poortje open en zet het jouw getal op de bus. Tegelijk zegt pootje 29: onthoud wat op de bus staat. Laat je los, dan sluit het poortje en laat de chip weer zien wat hij weet.', 'When you press Write, the gate opens and puts your number on the bus. At the same time pin 29 says: remember what is on the bus. When you let go, the gate closes and the chip shows what it knows again.'],
      without: ['Zonder pootje 29 onthoudt de chip niets. Zonder pootje 19 komt jouw getal nooit op de bus.', 'Without pin 29 the chip remembers nothing. Without pin 19 your number never reaches the bus.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1: rood op plus, zwart op min.', 'Connect the power to board 1: red to plus, black to minus.'], add: [PWR('L')],
      why: ['Na het aanzetten staan er willekeurige getallen in het geheugen. Schrijf eerst je eigen getallen erin. Schrijf bijvoorbeeld 7 op plek 3, kies een andere plek en kom terug. Staat de 7 er nog, dan werkt je geheugen.', 'After switching on there are random numbers in the memory. Write your own numbers into it first. For example, write 7 to place 3, choose another place and come back. If the 7 is still there, your memory works.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    later.plek = plek;
    finish(geheugenchip(), specs, 1, (st, prev) => { const o = memoryLogic(st, prev); delete o._read; return o; });
    P.name('A0', pins[0]); P.name('A1', pins[1]); P.name('A2', pins[2]); P.name('A3', pins[3]);
  }

  /* ----- Les: De programmateller ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.plek,
      ['Je geheugen van de vorige les is bord 1. Trek de vier draadjes Plek uit de chip.', 'Your memory from the previous lesson is board 1. Pull the four Place wires out of the chip.'],
      ['De plek komt straks van een kiezer. Die kiest tussen jouw draadjes en de programmateller. Straks hoeft er dan niemand meer plekken aan te wijzen: de computer loopt zelf langs zijn programma.', 'The place will come from a chooser. It chooses between your wires and the program counter. Then nobody has to point at places any more: the computer walks along its program by itself.'],
      ['Blijven ze zitten, dan duwen de draadjes en de kiezer tegen elkaar in. Dan weet je niet welke plek de chip leest.', 'If they stay in, the wires and the chooser push against each other. Then you cannot tell which place the chip reads.']));
    specs.push({ title: ['Leg bord 2 rechts naast bord 1 en geef het stroom.', 'Place board 2 to the right of board 1 and give it power.'], add: k.board(2),
      why: ['Twee draadjes brengen plus en min van bord 1 naar bord 2. De andere draadjes verbinden de rijen van bord 2. Zo zijn plus en min op alle borden gelijk. Dit rijtje draadjes komt bij elk nieuw bord terug.', 'Two wires bring plus and minus from board 1 to board 2. The other wires join the rails of board 2. That way plus and minus are the same on all boards. This set of wires comes back with every new board.'],
      without: ['Zonder deze draadjes heeft bord 2 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 2 has no power, or only on part of its rails.'] });
    const U3 = k.chip('74HC161', 2, 'U3', 2), U4 = k.chip('74HC157', 12, 'U4', 2), U5 = k.chip('74HC14', 23, 'U5', 2);
    specs.push({ title: ['Druk drie blokjes in op bord 2, inkepingen naar rij 1: een 74HC161, een 74HC157 en een 74HC14. Geef ze stroom, elk met een schijfje.', 'Press three blocks into board 2, notches towards row 1: a 74HC161, a 74HC157 and a 74HC14. Power them, each with a disc.'], add: [U3, U4, U5, ...k.supply('U3'), ...k.supply('U4'), ...k.supply('U5')],
      why: ['De 74HC161 wordt de programmateller: hij wijst aan welke plek aan de beurt is. De 74HC157 is de kiezer. De 74HC14 maakt van een druk op de knop één nette tik. Samen maken ze van een druk op de knop een stap naar de volgende plek in het geheugen.', 'The 74HC161 becomes the program counter: it points at the place whose turn it is. The 74HC157 is the chooser. The 74HC14 turns a press of the button into one clean tick. Together they turn a press on the button into a step to the next place in the memory.'],
      without: ['Zonder stroom doen de blokjes niets. Zonder schijfje telt de teller soms een stap te veel.', 'Without power the blocks do nothing. Without the disc the counter sometimes counts one step too many.'] });
    const enable = k.ties(['U3.7', 'U3.10'], '+');
    later.enable = enable;
    specs.push({ title: ['Zet de teller op tellen: pootjes 7, 9 en 10 naar plus. Pootjes 3 tot en met 6 naar min.', 'Set the counter to count: pins 7, 9 and 10 to plus. Pins 3 to 6 to minus.'], add: [...enable, ...(later.pcload = [k.tie('U3.9', '+'), ...k.ties(['U3.3', 'U3.4', 'U3.5', 'U3.6'], '-')])],
      why: ['Met 7 en 10 op plus telt de teller bij elke tik één verder. Met 9 op plus laadt hij niets. De pootjes 3 tot en met 6 gebruik je pas later, bij Spring. Zo telt hij vanzelf van 0 tot en met 15, precies zoveel als er plekken zijn. Daarna begint hij weer vooraan.', 'With 7 and 10 on plus the counter moves one on at every tick. With 9 on plus it loads nothing. You only use pins 3 to 6 later, for Jump. That way it counts from 0 to 15 by itself, exactly as many as there are places. Then it starts at the beginning again.'],
      without: ['Zweeft een van deze pootjes, dan telt de teller soms niet of springt hij naar een rare plek.', 'If one of these pins floats, the counter sometimes does not count or jumps to a strange place.'] });
    const T = k.button(32, 'T', 2), tnode = onBoard(2, 'e32');
    P.name('Tnode', tnode, onBoard(2, 'f32'));
    specs.push({ title: ['De knop Stap, over de gleuf. Een stroomrem van 100k houdt hem hoog, het schijfje dempt het natrillen. De 74HC14 geeft de tik aan de teller.', 'The Step button, across the gap. A 100k brake keeps it high, the disc damps the bouncing. The 74HC14 gives the tick to the counter.'],
      add: [name(T, ['Knop Stap', 'Step button']), R(P.hole('Tnode'), P.railBy(tnode, '+'), 100000), CAP(P.hole(onBoard(2, 'f32')), P.railBy(onBoard(2, 'f32'), '-'), 0.1), W(P.hole(onBoard(2, 'e34')), P.railBy(onBoard(2, 'e34'), '-')), ...(later.tnode = [k.wire('Tnode', 'U5.1')]), k.wire('U5.2', 'U3.2', 'purple')],
      why: ['Druk je op Stap, dan wordt pootje 2 van de 74HC14 hoog. Op dat moment telt de teller één verder. Hoe lang je drukt, maakt niet uit. Zo bepaal jij het tempo en kun je bij elke stap rustig kijken wat er gebeurt.', 'When you press Step, pin 2 of the 74HC14 goes high. At that moment the counter moves one on. How long you press does not matter. That way you set the pace and can take your time to see what happens at every step.'],
      without: ['Zonder 74HC14 en schijfje telt één druk soms twee of drie keer.', 'Without the 74HC14 and the disc one press sometimes counts two or three times.'] });
    const Wb = k.button(37, 'W', 2), wnode = onBoard(2, 'e37');
    P.name('Wnode', wnode, onBoard(2, 'f37'));
    specs.push({ title: ['De knop Terug, ook over de gleuf. Een stroomrem van 10k houdt hem hoog. Drukken zet de teller op 0.', 'The Back button, also across the gap. A 10k brake keeps it high. Pressing it sets the counter to 0.'],
      add: [name(Wb, ['Knop Terug', 'Back button']), R(P.hole('Wnode'), P.railBy(wnode, '+'), 10000), W(P.hole(onBoard(2, 'e39')), P.railBy(onBoard(2, 'e39'), '-')), k.wire('Wnode', 'U3.1')],
      why: ['Pootje 1 van de 74HC161 wist de teller zolang het laag is. Zo begint je programma altijd op plek 0. Druk erop en de gele lampjes gaan allemaal uit. In het geheugen verandert er niets: je programma blijft staan.', 'Pin 1 of the 74HC161 clears the counter while it is low. That way your program always starts at place 0. Press it and the yellow lights all go off. Nothing changes in the memory: your program stays where it is.'],
      without: ['Na het aanzetten staat de teller op een willekeurige plek.', 'After switching on the counter points at a random place.'] });
    specs.push({ title: ['Vijf ingangen van de 74HC14 gebruik je nog niet. Zet ze op min.', 'You do not use five inputs of the 74HC14 yet. Put them on minus.'], add: (later.u5free = k.ties(['U5.3', 'U5.5', 'U5.9', 'U5.11', 'U5.13'], '-')),
      why: ['Een ingang die nergens aan zit, reageert op je hand in de buurt. Op min houdt hij zich rustig. Je kunt dit zelf niet zien, maar het spaart je straks veel zoeken naar een fout die er dan weer wel en dan weer niet is.', 'An input that is not connected reacts to your hand nearby. On minus it stays calm. You cannot see this, but it saves you a lot of searching later for a fault that comes and goes.'],
      without: ['Dan kan het blokje warm worden of rare dingen doen.', 'Then the block can get warm or behave strangely.'] });
    const counted = ['U3.14', 'U3.13', 'U3.12', 'U3.11'].map((q, i) => k.lamp(q, 'A' + (i + 1), String(1 << i), 'yellow'));
    specs.push({ title: ['Gele lampjes laten zien waar de teller staat: 1, 2, 4 en 8.', 'Yellow lights show where the counter points: 1, 2, 4 and 8.'], add: counted.flat(),
      why: ['Tel de waarden op van de gele lampjes die branden. Dat is de plek die aan de beurt is. Branden 4 en 1, dan staat de teller op plek 5. Na de volgende tik zie je 4 en 2: plek 6.', 'Add up the values of the yellow lights that are on. That is the place whose turn it is. If 4 and 1 are on, the counter is at place 5. After the next tick you see 4 and 2: place 6.'],
      without: ['Dan telt de teller wel, maar zie je niet waar hij is.', 'Then the counter still counts, but you cannot see where it is.'] });
    const hand = ['U4.2', 'U4.5', 'U4.11', 'U4.14'].map((ref, i) => name(toggle(P, ref, 'P' + (i + 1), 2), ['Plek ' + (1 << i), 'Place ' + (1 << i)]));
    const H = name(toggle(P, 'U4.1', 'H', 2), ['Draadje Teller', 'Counter wire']);
    specs.push({ title: ['De vier draadjes Plek komen nu in de kiezer, op bord 2. Pootje 15 naar min. Het draadje Teller in pootje 1: min is jij kiest, plus is de teller kiest.', 'The four Place wires now go into the chooser, on board 2. Pin 15 to minus. The Counter wire in pin 1: minus means you choose, plus means the counter chooses.'], add: [...hand, k.tie('U4.15', '-'), H],
      why: ['Zo kun je nog steeds zelf een programma in het geheugen zetten. Daarna laat je de teller de plekken langslopen. Eerst dus invullen met Teller op min, en dan afspelen met Teller op plus. Je hoeft er niets voor om te bouwen.', 'That way you can still put a program into the memory yourself. Then you let the counter walk past the places. So first fill it in with Counter on minus, and then play it with Counter on plus. Nothing has to be rewired.'],
      without: ['Zonder draadje Teller weet de kiezer niet naar wie hij moet luisteren.', 'Without the Counter wire the chooser does not know whom to listen to.'] });
    later.pcmux = [k.wire('U3.14', 'U4.3', 'yellow'), k.wire('U3.13', 'U4.6', 'yellow'), k.wire('U3.12', 'U4.10', 'yellow'), k.wire('U3.11', 'U4.13', 'yellow')];
    specs.push({ title: ['De teller gaat naar de andere ingangen van de kiezer.', 'The counter goes to the other inputs of the chooser.'], add: later.pcmux,
      why: ['Elke ingang van de kiezer heeft een tweelingbroer. Pootje 1 bepaalt wie van de twee doorgaat. Zet je het draadje Teller om, dan wisselen alle vier de bits tegelijk van eigenaar. Er komt nooit een mengsel uit.', 'Every input of the chooser has a twin. Pin 1 decides which of the two goes through. Flip the Counter wire and all four bits change owner at the same time. You never get a mixture.'],
      without: ['Mist er één, dan slaat de teller plekken over als hij kiest.', 'If one is missing, the counter skips places when it chooses.'] });
    const addr = ['U4.4', 'U4.7', 'U4.9', 'U4.12'].map((ref, i) => name(k.wire(ref, 'A' + i, 'orange'), ['Adres ' + (1 << i), 'Address ' + (1 << i)]));
    specs.push({ title: ['Lange oranje draadjes van de kiezer naar de adrespootjes van de geheugenchip op bord 1.', 'Long orange wires from the chooser to the address pins of the memory chip on board 1.'], add: addr,
      why: ['Dit is de adresbus. Wat de kiezer doorlaat, is de plek die de chip leest of schrijft. Telt de teller verder, dan zie je de rode lampjes veranderen: de chip laat meteen zien wat er op de nieuwe plek staat.', 'This is the address bus. What the chooser lets through is the place the chip reads or writes. When the counter moves on, you see the red lights change: the chip shows at once what is in the new place.'],
      without: ['Mist er één, dan zweeft dat adrespootje en leest de chip steeds een andere plek.', 'If one is missing, that address pin floats and the chip keeps reading a different place.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Na het aanzetten staat de teller ergens. Terug zet hem op plek 0. Zet Teller op plus en druk op Stap. Je ziet nu alles wat je hebt opgeschreven één voor één langskomen.', 'After switching on the counter points somewhere. Back puts it on place 0. Put Counter on plus and press Step. You now see everything you wrote down come by one at a time.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(programmateller(), specs, 2, counterLogic);
  }

  /* ----- Les: Halen en doen ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.enable,
      ['Je computer van de vorige les. Trek de draadjes van pootje 7 en pootje 10 van de teller op bord 2 naar plus eruit.', 'Your computer from the previous lesson. Pull out the wires from pin 7 and pin 10 of the counter on board 2 to plus.'],
      ['De teller mag niet meer bij elke tik verder. Straks zegt een geheugenvakje wanneer het mag: alleen bij Halen. Zo krijgt elke opdracht twee tikken: één om hem op te halen en één om hem uit te voeren.', 'The counter may no longer move on at every tick. Soon a memory box says when it may: only at Fetch. That way each instruction gets two ticks: one to fetch it and one to carry it out.'],
      ['Blijven ze zitten, dan duwen ze tegen het geheugenvakje in. Dan telt de teller twee keer per opdracht.', 'If they stay in, they push against the memory box. Then the counter counts twice per instruction.']));
    specs.push({ title: ['Leg bord 3 rechts naast bord 2 en geef het stroom.', 'Place board 3 to the right of board 2 and give it power.'], add: k.board(3),
      why: ['Op bord 3 komt de besturing: het deel dat zegt wat er bij elke tik gebeurt. Tot nu toe liep je computer alleen langs zijn geheugen. Vanaf dit bord gaat hij ook iets doen met wat hij vindt.', 'Board 3 gets the control: the part that says what happens at every tick. Until now your computer only walked along its memory. From this board on it will do something with what it finds.'],
      without: ['Zonder deze draadjes heeft bord 3 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 3 has no power, or only on part of its rails.'] });
    const U6 = k.chip('74HC74', 2, 'U6', 3), U7 = k.chip('74HC161', 11, 'U7', 3), U8 = k.chip('74HC161', 21, 'U8', 3);
    specs.push({ title: ['Druk drie blokjes in op bord 3, inkepingen naar rij 1: een 74HC74 en twee 74HC161. Geef ze stroom, elk met een schijfje.', 'Press three blocks into board 3, notches towards row 1: a 74HC74 and two 74HC161. Power them, each with a disc.'], add: [U6, U7, U8, ...k.supply('U6'), ...k.supply('U7'), ...k.supply('U8')],
      why: ['Het geheugenvakje in de 74HC74 onthoudt de fase: Halen of Doen. De twee 74HC161 worden samen het opdrachtregister: daar staat de opdracht die de computer nu uitvoert. Zonder dat register zou de opdracht weg zijn zodra de computer naar een andere plek in het geheugen kijkt.', 'The memory box in the 74HC74 remembers the phase: Fetch or Do. The two 74HC161 together become the instruction register: it holds the instruction the computer is carrying out now. Without that register the instruction would be gone as soon as the computer looks at another place in the memory.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    specs.push({ title: ['Het vakje Fase: pootje 4 naar plus, pootje 6 terug naar pootje 2. Het tweede vakje gebruik je niet: pootjes 10 en 13 naar plus, 11 en 12 naar min.', 'The Phase box: pin 4 to plus, pin 6 back to pin 2. You do not use the second box: pins 10 and 13 to plus, 11 and 12 to minus.'],
      add: [k.tie('U6.4', '+'), k.wire('U6.6', 'U6.2'), ...k.ties(['U6.10', 'U6.13'], '+'), ...k.ties(['U6.11', 'U6.12'], '-')],
      why: ['Pootje 6 is het omgekeerde van wat het vakje onthoudt. Gaat dat terug naar de ingang, dan wisselt het vakje bij elke tik: Halen, Doen, Halen, Doen. Elke computer heeft zo’n vast ritme. Bij die van jou zijn het twee stappen, bij een grote processor vaak veel meer.', 'Pin 6 is the opposite of what the box remembers. When that goes back to the input, the box flips at every tick: Fetch, Do, Fetch, Do. Every computer has a steady rhythm like this. Yours has two steps, a big processor often has many more.'],
      without: ['Zonder dat draadje blijft de fase hangen en doet de computer steeds hetzelfde.', 'Without that wire the phase gets stuck and the computer keeps doing the same thing.'] });
    specs.push({ title: ['Stap en Terug gaan ook naar bord 3: de tik naar pootje 3 van de 74HC74 en pootje 2 van beide 74HC161, Terug naar hun pootje 1.', 'Step and Back also go to board 3: the tick to pin 3 of the 74HC74 and pin 2 of both 74HC161, Back to their pin 1.'],
      add: [...(later.phaseclk = [k.wire('U3.2', 'U6.3', 'purple'), k.wire('U6.3', 'U7.2', 'purple')]), k.wire('U7.2', 'U8.2', 'purple'), k.wire('Wnode', 'U6.1'), k.wire('U6.1', 'U7.1'), k.wire('U7.1', 'U8.1')],
      why: ['Alle blokjes met geheugen krijgen dezelfde tik. Terug zet alles in één keer op de beginstand: plek 0, fase Halen, opdracht leeg. Alle borden lopen daardoor precies gelijk. Een computer waarvan de delen elk hun eigen tempo hebben, raakt meteen in de war.', 'All blocks with memory get the same tick. Back puts everything in its starting state at once: place 0, phase Fetch, instruction empty. That keeps all boards exactly in step. A computer whose parts each keep their own pace gets confused at once.'],
      without: ['Zonder tik gebeurt er op bord 3 niets. Zonder Terug kan de fase na het aanzetten verkeerd om staan.', 'Without a tick nothing happens on board 3. Without Back the phase can be the wrong way round after switching on.'] });
    specs.push({ title: ['De fase stuurt de teller: pootje 6 van de 74HC74 naar pootje 7 en 10 van de teller op bord 2.', 'The phase steers the counter: pin 6 of the 74HC74 to pins 7 and 10 of the counter on board 2.'], add: [k.wire('U6.6', 'U3.7', 'orange'), k.wire('U3.7', 'U3.10', 'orange')],
      why: ['Pootje 6 is hoog bij Halen. Alleen dan telt de teller één verder. Zo gaat hij één plek verder per opdracht, niet per tik. Bij Doen staat de teller dus stil. Zo weet de computer na het uitvoeren nog waar hij gebleven was.', 'Pin 6 is high at Fetch. Only then does the counter move one on. That way it moves one place per instruction, not per tick. So at Do the counter stands still. That way the computer still knows where it was after carrying out the instruction.'],
      without: ['Dan blijft de teller staan, of zweeft hij en telt hij als het hem uitkomt.', 'Then the counter stands still, or it floats and counts whenever it likes.'] });
    specs.push({ title: ['Het opdrachtregister: pootje 9 van beide 74HC161 naar pootje 5 van de 74HC74. Pootjes 7 en 10 naar min.', 'The instruction register: pin 9 of both 74HC161 to pin 5 of the 74HC74. Pins 7 and 10 to minus.'], add: [k.wire('U6.5', 'U7.9', 'orange'), k.wire('U7.9', 'U8.9', 'orange'), ...k.ties(['U7.7', 'U7.10', 'U8.7', 'U8.10'], '-')],
      why: ['Pootje 5 is laag bij Halen. Pootje 9 laag zegt: neem bij de tik over wat er binnenkomt. Bij Doen houdt het register de opdracht vast. Ophalen en dan vasthouden: daarna mag de bus voor iets anders gebruikt worden, bijvoorbeeld voor een getal.', 'Pin 5 is low at Fetch. Pin 9 low says: take over what comes in at the tick. At Do the register holds on to the instruction. Fetch and then hold: after that the bus may be used for something else, for example a number.'],
      without: ['Dan neemt het register bij elke tik iets nieuws over, of nooit.', 'Then the register takes over something new at every tick, or never.'] });
    const bus = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'], into = ['U7.3', 'U7.4', 'U7.5', 'U7.6', 'U8.3', 'U8.4', 'U8.5', 'U8.6'];
    const fetch = bus.map((b, i) => name(k.wire(b, into[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)]));
    specs.push({ title: ['Lange blauwe draadjes van de bus op bord 1 naar het opdrachtregister, voor 1 tot en met 8.', 'Long blue wires from the bus on board 1 to the instruction register, for 1 to 8.'], add: fetch.slice(0, 4),
      why: ['De kleine helft van de opdracht zegt straks met welke plek de computer iets doet. Staat er 24 in het geheugen, dan is de kleine helft 8: de opdracht gaat over plek 8.', 'The small half of the instruction will say which place the computer works with. If the memory holds 24, the small half is 8: the instruction is about place 8.'],
      without: ['Mist er één, dan komt de opdracht verkeerd aan.', 'If one is missing, the instruction arrives wrong.'] });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: fetch.slice(4),
      why: ['De grote helft van de opdracht zegt wat de computer moet doen: laden, optellen, springen. Bij 24 is die helft 1, en 1 betekent Laad. Samen lees je dus: laad het getal van plek 8.', 'The big half of the instruction says what the computer must do: load, add, jump. With 24 that half is 1, and 1 means Load. So together you read: load the number from place 8.'],
      without: ['Dan weet de computer straks niet welke opdracht het is.', 'Then the computer will not know which instruction it is.'] });
    const ir = ['U7.14', 'U7.13', 'U7.12', 'U7.11', 'U8.14', 'U8.13', 'U8.12', 'U8.11'].map((q, i) => k.lamp(q, 'I' + (i + 1), String(1 << i), 'green'));
    specs.push({ title: ['Groene lampjes op het opdrachtregister: 1 tot en met 8.', 'Green lights on the instruction register: 1 to 8.'], add: ir.slice(0, 4).flat(),
      why: ['Zo zie je welke plek de opdracht noemt. Bij Halen springen ze naar iets nieuws, bij Doen blijven ze staan. Zo zie je het register vasthouden. Bij Doen gebruikt de computer dat nummer.', 'This way you see which place the instruction names. At Fetch they jump to something new, at Do they stay the same. That is how you see the register holding on. At Do the computer uses that number.'],
      without: ['Dan werkt het wel, maar zie je de opdracht niet.', 'Then it works, but you cannot see the instruction.'] });
    specs.push({ title: ['En 16 tot en met 128.', 'And 16 to 128.'], add: ir.slice(4).flat(),
      why: ['Zo zie je welke opdracht het is. Lees ze als een los getal van 0 tot en met 15: tel het lampje van 16 als 1, dat van 32 als 2, enzovoort. Zo herken je straks elke opdracht.', 'This way you see which instruction it is. Read them as a separate number from 0 to 15: count the light of 16 as 1, that of 32 as 2, and so on. That way you will recognise every instruction.'],
      without: ['Dan zie je maar de helft van de opdracht.', 'Then you only see half of the instruction.'] });
    specs.push({ title: ['Twee lampjes voor de fase: geel voor Halen op pootje 6, rood voor Doen op pootje 5.', 'Two lights for the phase: yellow for Fetch on pin 6, red for Do on pin 5.'], add: [...k.lamp('U6.6', 'halen', 'Halen', 'yellow'), ...k.lamp('U6.5', 'doen', 'Doen', 'red')],
      why: ['Zo zie je wat de computer bij de volgende tik gaat doen. Er brandt altijd precies één van de twee. Druk een paar keer op Stap en ze wisselen elkaar om de beurt af.', 'This way you see what the computer will do at the next tick. Exactly one of the two is always on. Press Step a few times and they take turns.'],
      without: ['Dan moet je de tikken zelf bijhouden.', 'Then you have to keep track of the ticks yourself.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Terug zet de teller op 0 en de fase op Halen. Dan begint je computer netjes bij de eerste opdracht. Doe dit altijd voor je een programma laat lopen. Anders kan hij halverwege beginnen, met een halve opdracht.', 'Back puts the counter on 0 and the phase on Fetch. Then your computer starts neatly at the first instruction. Always do this before you run a program. Otherwise it may start halfway, with half an instruction.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(halenEnDoen(), specs, 3, cpuLogic(3));
  }

  /* ----- Les: De vertaler ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.pcmux,
      ['Je computer van de vorige les. Trek de vier gele draadjes van de teller naar de kiezer op bord 2 eruit.', 'Your computer from the previous lesson. Pull out the four yellow wires from the counter to the chooser on board 2.'],
      ['Bij Doen moet de chip straks de plek uit de opdracht lezen, niet de plek van de teller. Een tweede kiezer komt ertussen. De opdracht zelf haal je bij de teller, maar het getal dat erbij hoort staat ergens anders in het geheugen.', 'At Do the chip must soon read the place from the instruction, not the place of the counter. A second chooser goes in between. You fetch the instruction itself at the counter, but the number that goes with it is somewhere else in the memory.'],
      ['Blijven ze zitten, dan duwen de teller en de tweede kiezer tegen elkaar in.', 'If they stay in, the counter and the second chooser push against each other.']));
    const U14 = k.chip('74HC157', 44, 'U14', 2), U13 = k.chip('74HC138', 40, 'U13', 3);
    specs.push({ title: ['Druk een tweede 74HC157 in op bord 2, onder de knoppen. Geef hem stroom, met een schijfje. Pootje 15 naar min.', 'Press a second 74HC157 into board 2, below the buttons. Power it, with a disc. Pin 15 to minus.'], add: [U14, ...k.supply('U14'), k.tie('U14.15', '-')],
      why: ['Deze kiezer kiest tussen de teller en de kleine helft van de opdracht. Bij Halen de teller, bij Doen de opdracht. Bij Laad 8 kijkt de computer dus eerst op de plek van de teller, en bij de volgende tik op plek 8.', 'This chooser chooses between the counter and the small half of the instruction. At Fetch the counter, at Do the instruction. So with Load 8 the computer first looks at the place of the counter, and at the next tick at place 8.'],
      without: ['Dan leest de computer bij Doen de verkeerde plek.', 'Then the computer reads the wrong place at Do.'] });
    specs.push({ title: ['De teller naar de ingangen voor 0 van de nieuwe kiezer, en de kleine helft van de opdracht van bord 3 naar de ingangen voor 1.', 'The counter to the 0 inputs of the new chooser, and the small half of the instruction from board 3 to the 1 inputs.'],
      add: [...['U3.14', 'U3.13', 'U3.12', 'U3.11'].map((q, i) => k.wire(q, ['U14.2', 'U14.5', 'U14.11', 'U14.14'][i], 'yellow')), ...['U7.14', 'U7.13', 'U7.12', 'U7.11'].map((q, i) => k.wire(q, ['U14.3', 'U14.6', 'U14.10', 'U14.13'][i], 'green'))],
      why: ['Elke ingang heeft weer een tweelingbroer. De teller is de ene, de plek uit de opdracht de andere. Welke van de twee doorgaat, bepaalt weer één pootje. Dat sluit je in de volgende stap aan op de fase.', 'Every input has a twin again. The counter is one, the place from the instruction the other. Which of the two goes through is again decided by one pin. In the next step you connect that pin to the phase.'],
      without: ['Mist er één, dan slaat de computer plekken over.', 'If one is missing, the computer skips places.'] });
    specs.push({ title: ['De fase kiest: pootje 5 van de 74HC74 naar pootje 1 van de nieuwe kiezer. Zijn uitgangen naar de oude kiezer.', 'The phase chooses: pin 5 of the 74HC74 to pin 1 of the new chooser. Its outputs go to the old chooser.'],
      add: [k.wire('U6.5', 'U14.1', 'orange'), ...['U14.4', 'U14.7', 'U14.9', 'U14.12'].map((y, i) => k.wire(y, ['U4.3', 'U4.6', 'U4.10', 'U4.13'][i], 'orange'))],
      why: ['Pootje 5 is hoog bij Doen. Dan laat de nieuwe kiezer de plek uit de opdracht door. De oude kiezer laat die door naar de chip als het draadje Teller op 1 staat. De computer wisselt nu dus zelf van plek, twee keer per opdracht, zonder dat jij iets verzet.', 'Pin 5 is high at Do. Then the new chooser lets the place from the instruction through. The old chooser passes it on to the chip when the Counter wire is on 1. So the computer now changes place by itself, twice per instruction, without you moving anything.'],
      without: ['Dan blijft de chip steeds de plek van de teller lezen.', 'Then the chip keeps reading the place of the counter.'] });
    specs.push({ title: ['De vertaler: een 74HC138 op bord 3. Geef hem stroom, met een schijfje.', 'The translator: a 74HC138 on board 3. Power it, with a disc.'], add: [U13, ...k.supply('U13')],
      why: ['De vertaler kijkt naar de grote helft van de opdracht en maakt precies één uitgang laag: de uitgang van die opdracht. Bij 1 wordt de uitgang van Laad laag, bij 5 die van Toon. De andere zeven blijven hoog en doen niets.', 'The translator looks at the big half of the instruction and makes exactly one output low: the output of that instruction. With 1 the output of Load goes low, with 5 that of Show. The other seven stay high and do nothing.'],
      without: ['Zonder vertaler weet de computer niet wat een opdracht betekent.', 'Without the translator the computer does not know what an instruction means.'] });
    specs.push({ title: ['De grote helft van de opdracht naar de vertaler: 16, 32 en 64 naar pootje 1, 2 en 3, en 128 naar pootje 4. Pootje 5 naar min, en de fase Doen naar pootje 6.', 'The big half of the instruction to the translator: 16, 32 and 64 to pins 1, 2 and 3, and 128 to pin 4. Pin 5 to minus, and the phase Do to pin 6.'],
      add: [k.wire('U8.14', 'U13.1', 'green'), k.wire('U8.13', 'U13.2', 'green'), k.wire('U8.12', 'U13.3', 'green'), ...(later.ir7 = [k.wire('U8.11', 'U13.4', 'green')]), k.tie('U13.5', '-'), k.wire('U6.5', 'U13.6', 'orange')],
      why: ['Pootje 6 zet de vertaler alleen aan bij Doen. Pootje 4 zet hem uit bij opdrachten van 8 en hoger: die gebruikt je computer niet. Tijdens Halen staat de vertaler dus uit. Dat moet ook, want de nieuwe opdracht is dan nog onderweg.', 'Pin 6 only switches the translator on at Do. Pin 4 switches it off for instructions 8 and higher: your computer does not use those. So during Fetch the translator is off. It has to be, because the new instruction is still on its way.'],
      without: ['Dan voert de computer ook bij Halen opdrachten uit, en gaat alles door elkaar.', 'Then the computer also carries out instructions at Fetch, and everything gets mixed up.'] });
    specs.push({ title: ['Leg bord 4 rechts naast bord 3 en geef het stroom.', 'Place board 4 to the right of board 3 and give it power.'], add: k.board(4),
      why: ['Op bord 4 komen het werkgetal en de uitgang. Eerst had je computer alleen geheugen en besturing. Met dit bord krijgt hij een plek om een getal in de hand te houden.', 'Board 4 gets the working number and the output. At first your computer only had memory and control. This board gives it a place to hold a number in its hand.'],
      without: ['Zonder deze draadjes heeft bord 4 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 4 has no power, or only on part of its rails.'] });
    const U9 = k.chip('74HC161', 1, 'U9', 4), U10 = k.chip('74HC161', 14, 'U10', 4), U11 = k.chip('74HC161', 32, 'U11', 4), U12 = k.chip('74HC161', 45, 'U12', 4);
    specs.push({ title: ['Druk vier 74HC161 in op bord 4, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'Press four 74HC161 into board 4, notches towards row 1. Power them, each with a disc.'], add: [U9, U10, U11, U12, ...['U9', 'U10', 'U11', 'U12'].flatMap((id) => k.supply(id))],
      why: ['De bovenste twee onthouden samen het werkgetal: het getal waar de computer mee rekent. De onderste twee onthouden de uitgang: wat de computer laat zien. Zo kan het antwoord blijven staan terwijl het rekenen doorgaat.', 'The top two together remember the working number: the number the computer calculates with. The bottom two remember the output: what the computer shows. That way the answer can stay while the calculating goes on.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    specs.push({ title: ['Alle vier zijn registers: pootjes 7 en 10 naar min. De tik en Terug van bord 3 naar pootje 2 en pootje 1 van elk.', 'All four are registers: pins 7 and 10 to minus. The tick and Back from board 3 to pin 2 and pin 1 of each.'],
      add: [...k.ties(['U9.7', 'U9.10', 'U10.7', 'U10.10', 'U11.7', 'U11.10', 'U12.7', 'U12.10'], '-'), k.wire('U8.2', 'U9.2', 'purple'), k.wire('U9.2', 'U10.2', 'purple'), k.wire('U10.2', 'U11.2', 'purple'), k.wire('U11.2', 'U12.2', 'purple'), k.wire('U8.1', 'U9.1'), k.wire('U9.1', 'U10.1'), k.wire('U10.1', 'U11.1'), k.wire('U11.1', 'U12.1')],
      why: ['Met 7 en 10 op min tellen ze niet. Ze nemen alleen iets over als hun pootje 9 laag is bij een tik. Is een andere opdracht aan de beurt, dan onthouden ze gewoon wat ze hadden, wat er ook op de bus staat.', 'With 7 and 10 on minus they do not count. They only take something over when their pin 9 is low at a tick. When another instruction has its turn, they simply go on remembering what they had, whatever is on the bus.'],
      without: ['Dan tellen de registers vanzelf op, of krijgen ze nooit een tik.', 'Then the registers count up by themselves, or never get a tick.'] });
    const bus = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'], intoA = ['U9.3', 'U9.4', 'U9.5', 'U9.6', 'U10.3', 'U10.4', 'U10.5', 'U10.6'];
    const toA = bus.map((b, i) => name(k.wire(b, intoA[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)]));
    later.busA = toA;
    specs.push({ title: ['Lange blauwe draadjes van de bus op bord 1 naar het werkgetal, voor 1 tot en met 8.', 'Long blue wires from the bus on board 1 to the working number, for 1 to 8.'], add: toA.slice(0, 4),
      why: ['Bij de opdracht Laad neemt het werkgetal over wat op de bus staat. Bij andere opdrachten komt er ook van alles langs op de bus, maar dan kijkt het werkgetal er niet naar.', 'For the Load instruction the working number takes over what is on the bus. With other instructions all kinds of things pass on the bus too, but then the working number does not look at them.'],
      without: ['Mist er één, dan laadt de computer een verkeerd getal.', 'If one is missing, the computer loads a wrong number.'] });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: toA.slice(4),
      why: ['De tweede 74HC161 krijgt de grote helft. Na Laad staat het hele getal klaar om mee te rekenen. In het geheugen blijft het ook gewoon staan: laden is kopiëren.', 'The second 74HC161 gets the big half. After Load the whole number is ready to calculate with. It also stays in the memory: loading is copying.'],
      without: ['Dan laadt de computer alleen de kleine helft.', 'Then the computer only loads the small half.'] });
    const aOut = ['U9.14', 'U9.13', 'U9.12', 'U9.11', 'U10.14', 'U10.13', 'U10.12', 'U10.11'], intoO = ['U11.3', 'U11.4', 'U11.5', 'U11.6', 'U12.3', 'U12.4', 'U12.5', 'U12.6'];
    specs.push({ title: ['Het werkgetal naar de uitgang: van elke uitgang van de bovenste twee blokjes naar de ingang van de onderste twee.', 'The working number to the output: from every output of the top two blocks to the input of the bottom two.'], add: aOut.map((q, i) => k.wire(q, intoO[i], 'yellow')),
      why: ['Bij de opdracht Toon neemt de uitgang het werkgetal over. Daarna blijft het staan, ook als het werkgetal verandert. Zo kan het programma verder rekenen terwijl jij het antwoord leest.', 'For the Show instruction the output takes over the working number. Then it stays, even when the working number changes. That way the program can go on calculating while you read the answer.'],
      without: ['Dan kan de computer niets laten zien.', 'Then the computer cannot show anything.'] });
    specs.push({ title: ['De vertaler stuurt: uitgang Laad (pootje 14) naar pootje 9 van het werkgetal, uitgang Toon (pootje 10) naar pootje 9 van de uitgang.', 'The translator steers: output Load (pin 14) to pin 9 of the working number, output Show (pin 10) to pin 9 of the output.'],
      add: [later.loadA = [k.wire('U13.14', 'U9.9', 'orange')], k.wire('U9.9', 'U10.9', 'orange'), k.wire('U13.10', 'U11.9', 'orange'), k.wire('U11.9', 'U12.9', 'orange')].flat(),
      why: ['Opdracht 1 is Laad: de vertaler maakt pootje 14 laag. Opdracht 5 is Toon: pootje 10 wordt laag. Precies dat register neemt bij de tik iets over. Alle andere registers zien een 1 op pootje 9 en doen niets. Zo raakt één opdracht maar één deel van de computer.', 'Instruction 1 is Load: the translator makes pin 14 low. Instruction 5 is Show: pin 10 goes low. Exactly that register takes something over at the tick. All other registers see a 1 on pin 9 and do nothing. That way one instruction only touches one part of the computer.'],
      without: ['Dan laden de registers nooit, of bij elke opdracht.', 'Then the registers never load, or at every instruction.'] });
    const aLamps = aOut.map((q, i) => k.lamp(q, 'R' + (i + 1), String(1 << i), 'red'));
    specs.push({ title: ['Rode lampjes op het werkgetal.', 'Red lights on the working number.'], add: aLamps.flat(),
      why: ['Zo zie je met welk getal de computer werkt. Bij Laad zie je ze verspringen op het moment van Doen. Vergelijk ze met het getal dat je zelf in het geheugen schreef.', 'This way you see which number the computer works with. With Load you see them change at the moment of Do. Compare them with the number you wrote into the memory yourself.'],
      without: ['Dan werkt het wel, maar zie je het werkgetal niet.', 'Then it works, but you cannot see the working number.'] });
    const oLamps = ['U11.14', 'U11.13', 'U11.12', 'U11.11', 'U12.14', 'U12.13', 'U12.12', 'U12.11'].map((q, i) => k.lamp(q, 'O' + (i + 1), String(1 << i), 'green'));
    specs.push({ title: ['Groene lampjes op de uitgang.', 'Green lights on the output.'], add: oLamps.flat(),
      why: ['Dit is het scherm van je computer: hier zie je het antwoord van je programma. Ze veranderen alleen bij Toon. Een programma kan dus lang rekenen zonder dat jij er iets van ziet, tot het klaar is.', 'This is the screen of your computer: here you see the answer of your program. They only change at Show. So a program can calculate for a long time without you seeing any of it, until it is done.'],
      without: ['Dan rekent je computer wel, maar zie je het antwoord niet.', 'Then your computer calculates, but you cannot see the answer.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Terug zet ook het werkgetal en de uitgang op 0. Laat je programma nu stap voor stap lopen: na Laad veranderen de rode lampjes, na Toon ook de groene.', 'Back also sets the working number and the output to 0. Now run your program step by step: after Load the red lights change, after Show the green ones too.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(vertaler(), specs, 4, cpuLogic(4));
  }

  /* ----- Les: Rekenen uit het geheugen ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.busA, ...later.loadA],
      ['Je computer van de vorige les. Trek de acht blauwe draadjes van de bus naar het werkgetal eruit, en het oranje draadje van pootje 14 van de vertaler.', 'Your computer from the previous lesson. Pull out the eight blue wires from the bus to the working number, and the orange wire from pin 14 of the translator.'],
      ['Het werkgetal krijgt straks zijn getal van een kiezer: van de bus bij Laad, van het rekenhart bij Plus en Min. En het laadt nu bij drie opdrachten in plaats van één. Zo bouwen mensen computers echt uit: eerst iets eenvoudigs dat werkt, daarna een deel ertussen dat meer kan.', 'The working number will get its number from a chooser: from the bus at Load, from the calculating heart at Plus and Minus. And it now loads at three instructions instead of one. This is how people really extend computers: first something simple that works, then a part in between that can do more.'],
      ['Blijven ze zitten, dan duwen de bus en de kiezer tegen elkaar in.', 'If they stay in, the bus and the chooser push against each other.']));
    specs.push({ title: ['Leg bord 5 rechts naast bord 4 en geef het stroom.', 'Place board 5 to the right of board 4 and give it power.'], add: k.board(5),
      why: ['Op bord 5 komt het rekenhart van je computer, net als in Rekenen tot 255. Alleen kies je de getallen nu niet meer zelf met draadjes. Ze komen uit het geheugen en uit het werkgetal.', 'Board 5 gets the calculating heart of your computer, just like in Calculating up to 255. Only, you no longer choose the numbers yourself with wires. They come from the memory and from the working number.'],
      without: ['Zonder deze draadjes heeft bord 5 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 5 has no power, or only on part of its rails.'] });
    const U16 = k.chip('74HC86', 1, 'U16', 5), U17 = k.chip('74HC86', 11, 'U17', 5), U18 = k.chip('74HC283', 21, 'U18', 5), U19 = k.chip('74HC283', 31, 'U19', 5);
    const U20 = k.chip('74HC157', 42, 'U20', 5), U21 = k.chip('74HC157', 53, 'U21', 5), U15 = k.chip('74HC08', 51, 'U15', 3);
    specs.push({ title: ['Het rekenhart op bord 5: twee 74HC86 en twee 74HC283, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'The calculating heart on board 5: two 74HC86 and two 74HC283, notches towards row 1. Power them, each with a disc.'], add: [U16, U17, U18, U19, ...['U16', 'U17', 'U18', 'U19'].flatMap((id) => k.supply(id))],
      why: ['De 74HC283 tellen op, de 74HC86 draaien het getal om als de computer moet aftrekken. Precies zoals in je rekenmachine van 255. Het rekenhart rekent de hele tijd door, ook bij Laad of Toon. Of er iets met de uitkomst gebeurt, bepaalt de opdracht.', 'The 74HC283 add, the 74HC86 flip the number when the computer has to subtract. Exactly like in your calculator up to 255. The calculating heart keeps calculating all the time, even at Load or Show. The instruction decides whether the result is used.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    const bus = ['U7.3', 'U7.4', 'U7.5', 'U7.6', 'U8.3', 'U8.4', 'U8.5', 'U8.6'];
    const xin = ['U16.1', 'U16.4', 'U16.9', 'U16.12', 'U17.1', 'U17.4', 'U17.9', 'U17.12'], xm = ['U16.2', 'U16.5', 'U16.10', 'U16.13', 'U17.2', 'U17.5', 'U17.10', 'U17.13'], xout = ['U16.3', 'U16.6', 'U16.8', 'U16.11', 'U17.3', 'U17.6', 'U17.8', 'U17.11'];
    const ain = ['U18.5', 'U18.3', 'U18.14', 'U18.12', 'U19.5', 'U19.3', 'U19.14', 'U19.12'], bin = ['U18.6', 'U18.2', 'U18.15', 'U18.11', 'U19.6', 'U19.2', 'U19.15', 'U19.11'], sum = ['U18.4', 'U18.1', 'U18.13', 'U18.10', 'U19.4', 'U19.1', 'U19.13', 'U19.10'];
    const aOut = ['U9.14', 'U9.13', 'U9.12', 'U9.11', 'U10.14', 'U10.13', 'U10.12', 'U10.11'];
    specs.push({ title: ['Lange blauwe draadjes van de bus naar de poortwachters op bord 5. Je tapt de bus af bij het opdrachtregister op bord 3.', 'Long blue wires from the bus to the gatekeepers on board 5. You tap the bus at the instruction register on board 3.'], add: bus.map((b, i) => name(k.wire(b, xin[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)])),
      why: ['Bij Plus en Min komt het tweede getal uit het geheugen, over de bus. Bij Plus 9 kijkt de computer bij Doen op plek 9. Dat getal staat dan op de bus en gaat zo het rekenhart in.', 'For Plus and Minus the second number comes from the memory, over the bus. With Plus 9 the computer looks at place 9 during Do. That number is then on the bus and goes straight into the calculating heart.'],
      without: ['Mist er één, dan rekent de computer met een verkeerd getal.', 'If one is missing, the computer calculates with a wrong number.'] });
    specs.push({ title: ['Aftrekken: bit 16 van de opdracht (bord 3) naar de andere ingang van alle acht poortwachters, en naar pootje 7 van de eerste opteller.', 'Subtract: bit 16 of the instruction (board 3) to the other input of all eight gatekeepers, and to pin 7 of the first adder.'],
      add: [k.wire('U8.14', xm[0], 'yellow'), ...xm.slice(1).map((x, i) => k.wire(xm[i], x, 'yellow')), k.wire(xm[0], 'U18.7', 'yellow')],
      why: ['Plus is opdracht 2 (0010), Min is opdracht 3 (0011). Het enige verschil is bit 16. Is het 1, dan draaien de poortwachters het getal om en komt er 1 bij: zo wordt optellen aftrekken.', 'Plus is instruction 2 (0010), Minus is instruction 3 (0011). The only difference is bit 16. When it is 1, the gatekeepers flip the number and 1 is added: that turns adding into subtracting.'],
      without: ['Dan kan de computer alleen optellen, of rekent hij onzin.', 'Then the computer can only add, or it calculates nonsense.'] });
    specs.push({ title: ['De poortwachters naar de B-ingangen van de optellers. Pootje 9 van de eerste opteller naar pootje 7 van de tweede.', 'The gatekeepers to the B inputs of the adders. Pin 9 of the first adder to pin 7 of the second.'], add: [...xout.map((x, i) => k.wire(x, bin[i], 'blue')), k.wire('U18.9', 'U19.7', 'green')],
      why: ['Wat niet past in de eerste opteller, gaat over één draadje naar de tweede. Daar is het 16 waard. Wat er in de tweede niet meer past, komt eruit als Over. Daar maak je twee stappen verder een lampje van.', 'What does not fit in the first adder goes over one wire to the second. There it is worth 16. What no longer fits in the second one comes out as Over. Two steps further on you turn that into a light.'],
      without: ['Zonder dat draadje telt de computer alleen tot 15 goed.', 'Without that wire the computer only adds correctly up to 15.'] });
    specs.push({ title: ['Lange draadjes van het werkgetal op bord 4 naar de A-ingangen van de optellers.', 'Long wires from the working number on board 4 to the A inputs of the adders.'], add: aOut.map((q, i) => name(k.wire(q, ain[i], 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Het rekenhart rekent werkgetal plus (of min) het getal van de bus. Staat er 5 in het werkgetal en 3 op de bus, dan ligt 8 klaar. Het werkgetal zelf verandert pas bij de tik.', 'The calculating heart computes working number plus (or minus) the number from the bus. If the working number is 5 and the bus holds 3, then 8 is ready. The working number itself only changes at the tick.'],
      without: ['Mist er één, dan klopt de som niet.', 'If one is missing, the sum is wrong.'] });
    specs.push({ title: ['Een rood lampje Over op pootje 9 van de tweede opteller.', 'A red light Over on pin 9 of the second adder.'], add: k.lamp('U19.9', 'over', ['Over', 'Over'][0], 'red'),
      why: ['Bij Plus brandt het als de som niet in 255 past. Bij Min brandt het juist als het getal van de bus erin past. Straks kan de computer daarop springen. Kijk ernaar bij 200 plus 100: dan zie je het aangaan.', 'At Plus it lights up when the sum does not fit in 255. At Minus it lights up when the number from the bus fits. Soon the computer can jump on it. Watch it at 200 plus 100: then you see it come on.'],
      without: ['Dan rekent de computer wel, maar zie je niet wanneer hij overloopt.', 'Then the computer calculates, but you cannot see when it overflows.'] });
    specs.push({ title: ['Twee kiezers op bord 5, onderaan. Geef ze stroom, met een schijfje. Pootje 15 van beide naar min.', 'Two choosers at the bottom of board 5. Power them, with a disc. Pin 15 of both to minus.'], add: [U20, U21, ...k.supply('U20'), ...k.supply('U21'), ...k.ties(['U20.15', 'U21.15'], '-')],
      why: ['Deze kiezers bepalen wat het werkgetal overneemt: het getal van de bus of de som van het rekenhart. Zonder zo’n kiezer zouden twee blokjes tegelijk op dezelfde draadjes duwen. Nu komt er steeds maar één door.', 'These choosers decide what the working number takes over: the number from the bus or the sum of the calculating heart. Without a chooser two blocks would push on the same wires at the same time. Now only one ever gets through.'],
      without: ['Zonder kiezers krijgt het werkgetal niets binnen.', 'Without choosers the working number gets nothing in.'] });
    const ma = ['U20.2', 'U20.5', 'U20.11', 'U20.14', 'U21.2', 'U21.5', 'U21.11', 'U21.14'], mb = ['U20.3', 'U20.6', 'U20.10', 'U20.13', 'U21.3', 'U21.6', 'U21.10', 'U21.13'], my = ['U20.4', 'U20.7', 'U20.9', 'U20.12', 'U21.4', 'U21.7', 'U21.9', 'U21.12'];
    const intoA = ['U9.3', 'U9.4', 'U9.5', 'U9.6', 'U10.3', 'U10.4', 'U10.5', 'U10.6'];
    specs.push({ title: ['De bus naar de ingangen voor 0 van de kiezers, de som naar de ingangen voor 1.', 'The bus to the 0 inputs of the choosers, the sum to the 1 inputs.'], add: [...xin.map((x, i) => k.wire(x, ma[i], 'blue')), ...sum.map((x, i) => k.wire(x, mb[i], 'green'))],
      why: ['Elke ingang heeft weer een tweelingbroer: het getal van de bus en de som. Beide staan dus altijd klaar, ook al is er maar één nodig. Kiezen gaat sneller dan het pas daarna uitrekenen.', 'Every input has a twin again: the number from the bus and the sum. So both are always ready, even though only one is needed. Choosing is faster than starting to calculate then.'],
      without: ['Mist er één, dan laadt of rekent de computer dat bit verkeerd.', 'If one is missing, the computer loads or calculates that bit wrongly.'] });
    specs.push({ title: ['Bit 32 van de opdracht naar pootje 1 van beide kiezers. Lange draadjes van de kiezers naar de ingangen van het werkgetal op bord 4.', 'Bit 32 of the instruction to pin 1 of both choosers. Long wires from the choosers to the inputs of the working number on board 4.'],
      add: [k.wire('U8.13', 'U20.1', 'yellow'), k.wire('U20.1', 'U21.1', 'yellow'), ...my.map((y, i) => k.wire(y, intoA[i], 'orange'))],
      why: ['Laad is 0001, Plus is 0010, Min is 0011. Bit 32 is 0 bij Laad en 1 bij Plus en Min. Zo kiest de opdracht zelf: bus of som. Het nummer van een opdracht is dus niet zomaar gekozen: elk bit stuurt iets aan.', 'Load is 0001, Plus is 0010, Minus is 0011. Bit 32 is 0 for Load and 1 for Plus and Minus. That way the instruction chooses itself: bus or sum. So the number of an instruction is no accident: each bit controls something.'],
      without: ['Dan laadt het werkgetal altijd de bus, of altijd de som.', 'Then the working number always loads the bus, or always the sum.'] });
    specs.push({ title: ['Een 74HC08 (EN) op bord 3, onder de vertaler. Geef hem stroom, met een schijfje.', 'A 74HC08 (AND) on board 3, below the translator. Power it, with a disc.'], add: [U15, ...k.supply('U15'), ...(later.u15free = k.ties(['U15.9', 'U15.10', 'U15.12', 'U15.13'], '-'))],
      why: ['Het werkgetal moet nu bij drie opdrachten laden: Laad, Plus en Min. Twee EN-poortwachters (AND) maken van drie stuurdraadjes één. De twee andere gebruik je niet: hun ingangen op min. De vertaler geeft elke opdracht zijn eigen draadje. Hier komen er drie samen, omdat ze hetzelfde willen van het werkgetal.', 'The working number must now load at three instructions: Load, Plus and Minus. Two AND gatekeepers turn three control wires into one. You do not use the other two: their inputs on minus. The translator gives each instruction its own wire. Here three come together, because they want the same from the working number.'],
      without: ['Zonder stroom doet het blokje niets.', 'Without power the block does nothing.'] });
    specs.push({ title: ['Uitgangen 14, 13 en 12 van de vertaler door de twee poortwachters, en het antwoord naar pootje 9 van het werkgetal op bord 4.', 'Outputs 14, 13 and 12 of the translator through the two gatekeepers, and the answer to pin 9 of the working number on board 4.'],
      add: [k.wire('U13.14', 'U15.1', 'orange'), k.wire('U13.13', 'U15.2', 'orange'), k.wire('U15.3', 'U15.4', 'orange'), k.wire('U13.12', 'U15.5', 'orange'), k.wire('U15.6', 'U9.9', 'orange')],
      why: ['De uitgangen van de vertaler zijn laag als hun opdracht aan de beurt is. EN (AND) geeft pas 1 als alles 1 is. Is er één laag, dan wordt het antwoord laag, en laadt het werkgetal.', 'The outputs of the translator are low when their instruction is next. AND only gives 1 when everything is 1. If one is low, the answer goes low, and the working number loads.'],
      without: ['Dan laadt het werkgetal bij Plus en Min niet, en rekent de computer niets uit.', 'Then the working number does not load at Plus and Minus, and the computer calculates nothing.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Nu kan je computer laden, rekenen en laten zien. Probeer Laad, Plus, Toon. Met drie opdrachten telt je computer twee getallen uit zijn geheugen op en laat hij de som zien.', 'Now your computer can load, calculate and show. Try Load, Plus, Show. With three instructions your computer adds two numbers from its memory and shows the sum.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(rekenen(), specs, 5, cpuLogic(5));
  }

  /* ----- Les: Springen, bewaren en stoppen ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.pcload, ...later.we, ...later.phaseclk, ...later.u15free],
      ['Je computer van de vorige les. Haal deze draadjes eruit: vijf bij de teller op bord 2, Schrijf naar pootje 29 op bord 1, twee paarse tikdraadjes op bord 3 en vier draadjes naar min bij de 74HC08.', 'Your computer from the previous lesson. Take out these wires: five at the counter on board 2, Write to pin 29 on board 1, two purple tick wires on board 3 and four wires to minus at the 74HC08.'],
      ['De teller moet straks een nieuwe plek kunnen laden, de chip moet ook bij Bewaar schrijven, en Stop moet de tik kunnen tegenhouden. Met die drie dingen kan een programma zichzelf herhalen, iets bewaren en netjes ophouden. Dat maakt er een echte computer van.', 'The counter must soon be able to load a new place, the chip must also write at Store, and Stop must be able to hold back the tick. With those three things a program can repeat itself, store something and stop neatly. That is what makes it a real computer.'],
      ['Blijven ze zitten, dan duwen ze tegen de nieuwe poortwachters in.', 'If they stay in, they push against the new gatekeepers.']));
    specs.push({ title: ['De tik gaat voortaan direct van de teller naar het opdrachtregister: van pootje 2 van de teller op bord 2 naar pootje 2 van de eerste 74HC161 op bord 3.', 'From now on the tick goes straight from the counter to the instruction register: from pin 2 of the counter on board 2 to pin 2 of the first 74HC161 on board 3.'], add: [k.wire('U3.2', 'U7.2', 'purple')],
      why: ['Het vakje Fase krijgt zijn tik straks via een poortwachter. De rest van de computer krijgt de tik zoals altijd. Zo kan de computer straks stilstaan zonder dat zijn klok stopt: alleen het vakje Fase krijgt dan geen tik meer.', 'The Phase box will get its tick through a gatekeeper. The rest of the computer gets the tick as always. That way the computer can stand still later without its clock stopping: only the Phase box gets no more ticks.'],
      without: ['Dan krijgen de registers op bord 3, 4 en 5 geen tik meer.', 'Then the registers on boards 3, 4 and 5 no longer get a tick.'] });
    const U22 = k.chip('74HC245', 54, 'U22', 1);
    specs.push({ title: ['Een tweede poortje onderaan bord 1: een 74HC245. Geef het stroom, met een schijfje. Pootje 1 naar plus.', 'A second gate at the bottom of board 1: a 74HC245. Power it, with a disc. Pin 1 to plus.'], add: [U22, ...k.supply('U22'), k.tie('U22.1', '+')],
      why: ['Dit poortje zet bij Bewaar het werkgetal op de bus, zodat de chip het kan onthouden. Tot nu toe kon alleen jij in het geheugen schrijven. Straks kan je programma het zelf ook. Zo bewaart het een antwoord voor later.', 'This gate puts the working number on the bus at Store, so the chip can remember it. Until now only you could write into the memory. Soon your program can do it too. That way it can keep an answer for later.'],
      without: ['Dan kan de computer niets in zijn geheugen terugzetten.', 'Then the computer cannot put anything back into its memory.'] });
    const aOut = ['U9.14', 'U9.13', 'U9.12', 'U9.11', 'U10.14', 'U10.13', 'U10.12', 'U10.11'], gA = ['U22.2', 'U22.3', 'U22.4', 'U22.5', 'U22.6', 'U22.7', 'U22.8', 'U22.9'], gB = ['U22.18', 'U22.17', 'U22.16', 'U22.15', 'U22.14', 'U22.13', 'U22.12', 'U22.11'];
    const io = ['U1.13', 'U1.14', 'U1.15', 'U1.17', 'U1.18', 'U1.19', 'U1.20', 'U1.21'];
    specs.push({ title: ['Lange rode draadjes van het werkgetal op bord 4 naar de linkerkant van het nieuwe poortje.', 'Long red wires from the working number on board 4 to the left side of the new gate.'], add: aOut.map((q, i) => name(k.wire(q, gA[i], 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Zo kan het werkgetal over de bus terug naar het geheugen. Het werkgetal zelf verandert er niet door. Het poortje geeft alleen een kopie door, en alleen als het open staat.', 'That way the working number can travel back over the bus to the memory. The working number itself does not change. The gate only passes on a copy, and only when it is open.'],
      without: ['Mist er één, dan bewaart de computer dat bit verkeerd.', 'If one is missing, the computer stores that bit wrongly.'] });
    specs.push({ title: ['Blauwe draadjes van de rechterkant van het nieuwe poortje naar de datapootjes van de chip.', 'Blue wires from the right side of the new gate to the data pins of the chip.'], add: gB.map((b, i) => name(k.wire(b, io[i], 'blue'), ['Bus ' + (1 << i), 'Bus ' + (1 << i)])),
      why: ['Nu praten er drie blokjes op de bus: de chip, jouw poortje en dit poortje. Er mag er steeds maar één tegelijk aan staan. Zou er ooit een tweede meedoen, dan krijg je onzin op de bus. Daarom zorgt de vertaler dat er steeds maar één open gaat.', 'Now three blocks talk on the bus: the chip, your gate and this gate. Only one of them may be on at a time. If a second one ever joined in, the bus would carry nonsense. That is why the translator makes sure only one opens at a time.'],
      without: ['Dan komt het werkgetal nooit bij de chip.', 'Then the working number never reaches the chip.'] });
    specs.push({ title: ['Bewaar: uitgang 11 van de vertaler naar pootje 19 van het nieuwe poortje. De 74HC08 op bord 3 maakt van Schrijf en Bewaar samen het schrijfdraadje voor pootje 29 van de chip.', 'Store: output 11 of the translator to pin 19 of the new gate. The 74HC08 on board 3 combines Write and Store into the write wire for pin 29 of the chip.'],
      add: [k.wire('U13.11', 'U22.19', 'orange'), k.wire('Snode', 'U15.12', 'purple'), k.wire('U13.11', 'U15.13', 'orange'), ...(later.we6 = [k.wire('U15.11', 'U1.29', 'purple')])],
      why: ['Opdracht 4 is Bewaar. Bij Doen gaat het poortje open en wordt pootje 29 laag: de chip onthoudt het werkgetal op de plek uit de opdracht. Met de knop Schrijf kun je nog steeds zelf schrijven.', 'Instruction 4 is Store. At Do the gate opens and pin 29 goes low: the chip remembers the working number at the place from the instruction. With the Write button you can still write yourself.'],
      without: ['Dan kan de computer niets bewaren, of kun jij geen programma meer intypen.', 'Then the computer cannot store anything, or you can no longer type in a program.'] });
    specs.push({ title: ['Spring: de kleine helft van de opdracht op bord 3 naar pootjes 3 tot en met 6 van de teller op bord 2.', 'Jump: the small half of the instruction on board 3 to pins 3 to 6 of the counter on board 2.'], add: ['U7.14', 'U7.13', 'U7.12', 'U7.11'].map((q, i) => k.wire(q, ['U3.3', 'U3.4', 'U3.5', 'U3.6'][i], 'green')),
      why: ['Bij Spring laadt de teller deze plek in plaats van één verder te tellen. Dan gaat het programma daar verder. Spring je terug naar een eerdere plek, dan herhaalt het programma zich. Dat heet een lus.', 'At Jump the counter loads this place instead of counting one on. Then the program carries on there. If you jump back to an earlier place, the program repeats itself. That is called a loop.'],
      without: ['Dan springt de computer naar een verkeerde plek.', 'Then the computer jumps to a wrong place.'] });
    specs.push({ title: ['Leg bord 6 rechts naast bord 5 en geef het stroom. Druk er een 74HC161 in voor het vlaggetje, met stroom en een schijfje.', 'Place board 6 to the right of board 5 and give it power. Press a 74HC161 into it for the flag, with power and a disc.'], add: [...k.board(6), k.chip('74HC161', 2, 'U23', 6), ...k.supply('U23')],
      why: ['Het vlaggetje onthoudt of de laatste Plus of Min over de rand ging. Bij Min betekent dat: het paste nog. Zo kan je computer iets doen wat een rekenmachine niet kan: een andere weg kiezen, afhankelijk van het antwoord.', 'The flag remembers whether the last Plus or Minus went over the edge. At Minus that means: it still fitted. That lets your computer do something a calculator cannot: take a different path depending on the answer.'],
      without: ['Zonder vlaggetje kan de computer niet kiezen of hij springt.', 'Without the flag the computer cannot choose whether to jump.'] });
    specs.push({ title: ['Het vlaggetje: Over van bord 5 naar pootje 3. Pootjes 4, 5, 6, 7 en 10 naar min. Tik en Terug van bord 4. Poortwachter 3 van de 74HC08 op bord 3 (uitgang 13 en 12 van de vertaler) naar pootje 9.', 'The flag: Over from board 5 to pin 3. Pins 4, 5, 6, 7 and 10 to minus. Tick and Back from board 4. Gatekeeper 3 of the 74HC08 on board 3 (outputs 13 and 12 of the translator) to pin 9.'],
      add: [k.wire('U19.9', 'U23.3', 'red'), ...k.ties(['U23.4', 'U23.5', 'U23.6', 'U23.7', 'U23.10'], '-'), k.wire('U12.2', 'U23.2', 'purple'), k.wire('U12.1', 'U23.1'), k.wire('U13.13', 'U15.9', 'orange'), k.wire('U13.12', 'U15.10', 'orange'), k.wire('U15.8', 'U23.9', 'orange'), ...k.lamp('U23.14', 'vlag', 'Vlag', 'yellow')],
      why: ['Alleen bij Plus en Min neemt het vlaggetje Over over. Een geel lampje laat zien wat het onthoudt. Bij Laad of Toon verandert het vlaggetje niet. Je programma kan er dus een paar opdrachten later nog naar kijken.', 'Only at Plus and Minus does the flag take over Over. A yellow light shows what it remembers. At Load or Show the flag does not change. So your program can still look at it a few instructions later.'],
      without: ['Dan onthoudt het vlaggetje niets, of iets van de verkeerde opdracht.', 'Then the flag remembers nothing, or something from the wrong instruction.'] });
    const U25 = k.chip('74HC00', 55, 'U25', 4), U24 = k.chip('74HC08', 53, 'U24', 2);
    specs.push({ title: ['Twee blokjes met poortwachters: een 74HC00 (NEN) onderaan bord 4 en een 74HC08 (EN) onderaan bord 2. Geef ze stroom, elk met een schijfje. De ingangen die je niet gebruikt naar min.', 'Two blocks with gatekeepers: a 74HC00 (NAND) at the bottom of board 4 and a 74HC08 (AND) at the bottom of board 2. Power them, each with a disc. The inputs you do not use to minus.'],
      add: [U25, U24, ...k.supply('U25'), ...k.supply('U24'), ...(later.u25free = k.ties(['U25.9', 'U25.10'], '-')), ...k.ties(['U25.12', 'U25.13', 'U24.9', 'U24.10', 'U24.12', 'U24.13'], '-')],
      why: ['Ze beslissen of de teller springt, en of de tik door mag naar het vakje Fase. Springen betekent dat de teller een andere plek laadt. Stoppen betekent dat er geen tik meer doorkomt. Een paar poortwachters zijn daar genoeg voor.', 'They decide whether the counter jumps, and whether the tick may pass to the Phase box. Jumping means the counter loads another place. Stopping means no more ticks get through. A few gatekeepers are enough for that.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    specs.push({ title: ['Spring als over: uitgang 7 van de vertaler (pootje 7) naar beide ingangen van de eerste NEN (NAND). Zijn antwoord en het vlaggetje naar de tweede NEN.', 'Jump if over: output 7 of the translator (pin 7) to both inputs of the first NAND. Its answer and the flag to the second NAND.'],
      add: [k.wire('U13.7', 'U25.1', 'orange'), k.wire('U25.1', 'U25.2', 'orange'), k.wire('U25.3', 'U25.4', 'orange'), ...(later.flagj = [k.wire('U23.14', 'U25.5', 'yellow')])],
      why: ['De tweede NEN (NAND) wordt laag als het Spring als over is én het vlaggetje aan staat. Dan moet de teller springen. Staat het vlaggetje uit, dan telt de teller gewoon verder. Zo maakt een programma een keuze: als dit zo is, ga dan daarheen.', 'The second NAND goes low when it is Jump if over and the flag is on. Then the counter must jump. If the flag is off, the counter simply counts on. That is how a program makes a choice: if this is so, go there.'],
      without: ['Dan springt de computer nooit, of altijd.', 'Then the computer never jumps, or always.'] });
    specs.push({ title: ['Op bord 2: Spring (pootje 9 van de vertaler) en de tweede NEN (NAND) naar de eerste EN (AND), en zijn antwoord naar pootje 9 van de teller.', 'On board 2: Jump (pin 9 of the translator) and the second NAND to the first AND, and its answer to pin 9 of the counter.'],
      add: [k.wire('U13.9', 'U24.1', 'orange'), k.wire('U25.6', 'U24.2', 'orange'), k.wire('U24.3', 'U3.9', 'orange')],
      why: ['Pootje 9 laag zegt tegen de teller: laad bij de tik de plek uit de opdracht. Dat gebeurt bij Spring altijd, en bij Spring als over alleen met het vlaggetje aan. Bij de tik daarna gaat het programma op die plek verder.', 'Pin 9 low tells the counter: load the place from the instruction at the tick. That always happens at Jump, and at Jump if over only with the flag on. At the tick after that the program carries on at that place.'],
      without: ['Dan telt de teller gewoon door en springt het programma nooit.', 'Then the counter just counts on and the program never jumps.'] });
    specs.push({ title: ['Stop: de tik van pootje 2 van de 74HC14 en uitgang 0 van de vertaler (pootje 15) naar de tweede EN (AND). Zijn antwoord naar pootje 3 van de 74HC74 op bord 3.', 'Stop: the tick from pin 2 of the 74HC14 and output 0 of the translator (pin 15) to the second AND. Its answer to pin 3 of the 74HC74 on board 3.'],
      add: [k.wire('U5.2', 'U24.4', 'purple'), k.wire('U13.15', 'U24.5', 'orange'), k.wire('U24.6', 'U6.3', 'purple')],
      why: ['Opdracht 0 is Stop. Bij Doen maakt de vertaler pootje 15 laag, en dan komt er geen tik meer bij het vakje Fase. De computer blijft staan tot je op Terug drukt. Het antwoord blijft ondertussen gewoon staan.', 'Instruction 0 is Stop. At Do the translator makes pin 15 low, and then no more ticks reach the Phase box. The computer stays put until you press Back. Meanwhile the answer simply stays where it is.'],
      without: ['Dan loopt de computer na het einde van je programma gewoon door, door de getallen heen.', 'Then the computer just carries on after the end of your program, right through the numbers.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk op Terug.', 'Connect the power to board 1 and press Back.'], add: [PWR('L')],
      why: ['Je computer kent nu alle acht opdrachten. Schrijf eens een lus: Laad, Plus, Toon en dan Spring terug naar Plus. Je ziet het getal steeds groter worden.', 'Your computer now knows all eight instructions. Write a loop: Load, Plus, Show and then Jump back to Plus. You see the number grow bigger and bigger.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(springen(), specs, 6, cpuLogic(6));
  }

  /* ----- Les: Jouw programma ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.tnode,
      ['Je computer van de vorige les. Trek het draadje van de knop Stap naar pootje 1 van de 74HC14 op bord 2 eruit.', 'Your computer from the previous lesson. Pull out the wire from the Step button to pin 1 of the 74HC14 on board 2.'],
      ['Op die plek komt een draadje waarmee je kiest: zelf tikken met Stap, of de tikker laten tikken. Voor een nieuw programma is stap voor stap fijn, want dan zie je alles gebeuren. Werkt het, dan mag het vanzelf.', 'In its place comes a wire you use to choose: tick yourself with Step, or let the ticker tick. For a new program, step by step is nice, because then you see everything happen. Once it works, it may run by itself.'],
      ['Blijft het zitten, dan duwen de knop en de tikker tegen elkaar in.', 'If it stays in, the button and the ticker push against each other.']));
    const tk = k.ticker('U26', 59, 3, 100);
    specs.push({ title: ['De tikker onderaan bord 3: een NE555 met een [[emmertje|condensator]] van 100 µF, net als in de les De tikker.', 'The ticker at the bottom of board 3: an NE555 with a 100 µF [[bucket|condensator]], just like in the lesson The ticker.'], add: [tk.chip, ...tk.parts],
      why: ['De tikker tikt ongeveer elke anderhalve seconde. Zo loopt je computer vanzelf, ook als jij niet drukt. Voor één opdracht zijn twee tikken nodig, dus ongeveer drie seconden. Een laptop doet er in één seconde miljarden.', 'The ticker ticks about every one and a half seconds. That way your computer runs by itself, even when you do not press. One instruction takes two ticks, so about three seconds. A laptop does billions of them in one second.'],
      without: ['Zonder tikker moet je voor elke stap zelf op Stap drukken.', 'Without the ticker you have to press Step yourself for every step.'] });
    const out = P.spare('U26.3');
    const V: Wire = { t: 'wire', from: P.hole('U5.1'), toggle: 'V', hi: P.hole(out), lo: P.hole('Tnode') };
    P.take([V]);
    specs.push({ title: ['Een draadje van pootje 3 van de tikker naar een lege rij ernaast. Het draadje Vanzelf in pootje 1 van de 74HC14: het andere eind bij de knop Stap of bij de tikker.', 'A wire from pin 3 of the ticker to an empty row next to it. The Auto wire in pin 1 of the 74HC14: the other end at the Step button or at the ticker.'],
      add: [k.wire('U26.3', out, 'purple'), name(V, ['Draadje Vanzelf', 'Auto wire'])],
      why: ['Steek je het eind bij de knop, dan tik jij. Steek je het bij de tikker, dan tikt de computer zelf. De 74HC14 maakt van allebei een nette tik. Verder verandert er niets: de computer weet niet wie er tikt, en doet bij elke tik precies hetzelfde.', 'If you put the end at the button, you tick. If you put it at the ticker, the computer ticks by itself. The 74HC14 turns both into a clean tick. Nothing else changes: the computer does not know who is ticking, and does exactly the same at every tick.'],
      without: ['Zweeft het draadje, dan tikt de computer als het hem uitkomt.', 'If the wire floats, the computer ticks whenever it likes.'] });
    specs.push({ title: ['Een geel lampje T knippert mee met de tikker.', 'A yellow light T blinks along with the ticker.'], add: k.lamp('U26.3', 'tik', 'T', 'yellow'),
      why: ['Zo zie je wanneer de tikker tikt. Bij de ene keer oplichten haalt de computer een opdracht, bij de volgende voert hij hem uit. Zo kun je meekijken.', 'This way you see when the ticker ticks. One flash and the computer fetches an instruction, the next flash and it carries it out. That way you can follow along.'],
      without: ['Dan werkt het wel, maar zie je de maat niet.', 'Then it works, but you cannot see the beat.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1, typ je programma in en druk op Terug.', 'Connect the power to board 1, type in your program and press Back.'], add: [PWR('L')],
      why: ['Je computer is af: zes borden vol blokjes die samen een programma uitvoeren. Alles wat hij kan, heb je zelf zien ontstaan: van één lampje aan een stroomrem tot een programma dat vanzelf loopt.', 'Your computer is finished: six boards full of blocks that together run a program. You have seen everything it can do come into being: from one light on a brake to a program that runs by itself.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(jouwProgramma(), specs, 6, cpuLogic(7));
  }

  /* ----- Les: Geheugen dat blijft ----- */
  {
    const specs: Spec[] = [];
    /* Van de vrije adrespootjes horen pootje 2 (A16) en 31 (A15) bij de oude chip. De EEPROM heeft ze niet. */
    const old = [later.sram[0], later.sram[1], later.sram[3], later.free[6], later.free[12], ...later.oe, ...later.we6, later.u5free[0], later.u5free[1]];
    specs.push(carry(old,
      ['Je computer van de vorige les. Trek de geheugenchip voorzichtig uit bord 1, met zijn twee stroomdraadjes en het schijfje. Haal ook deze draadjes eruit: van pootje 2, 24 en 31 van de chip, het paarse draadje naar pootje 29, en de draadjes van pootje 3 en 5 van de 74HC14 op bord 2 naar min.', 'Your computer from the previous lesson. Carefully pull the memory chip out of board 1, with its two power wires and the disc. Also take out these wires: from pins 2, 24 and 31 of the chip, the purple wire to pin 29, and the wires from pins 3 and 5 of the 74HC14 on board 2 to minus.'],
      ['Op de plek van de geheugenchip komt geheugen dat blijft: een EEPROM. Die heeft 28 pootjes in plaats van 32, en hij wil op een andere manier horen dat hij moet schrijven. Aan je programma’s verandert er niets. Alleen hoef je ze straks niet opnieuw in te voeren als de stroom eraf is geweest.', 'In the place of the memory chip comes memory that lasts: an EEPROM. It has 28 legs instead of 32, and it wants to be told to write in a different way. Nothing changes about your programs. Only, you no longer have to enter them again after the power has been off.'],
      ['Blijven de oude draadjes zitten, dan komen ze straks op de verkeerde pootjes van de nieuwe chip.', 'If the old wires stay in, they end up on the wrong legs of the new chip.']));
    const U27 = k.chip('AT28C256', 3, 'U27', 1);
    specs.push({ title: ['Druk het geheugen dat blijft in: de AT28C256, inkeping naar rij 3. Hij is net zo breed als de oude chip, maar korter: hij staat in rij 3 tot en met 16. Zet een schijfje bij pootje 28.', 'Press in the memory that lasts: the AT28C256, notch towards row 3. It is just as wide as the old chip, but shorter: it sits in rows 3 to 16. Put a disc next to pin 28.'], add: [U27, CAP(P.hole('U27.28'), P.railBy('U27.28', '-'), 0.1)],
      why: ['De makers hebben de pootjes zo gekozen dat ze passen: op rij 3 tot en met 16 doet elk pootje hetzelfde als bij de oude chip. Je draadjes voor de plek, de bus en pootje 20 (bij de oude chip 22) zitten dus meteen goed. Ook de stroom: pootje 28 komt op het draadje naar plus van de oude pootje 30, pootje 14 op het draadje naar min.', 'The makers chose the legs so they fit: in rows 3 to 16 every leg does the same as on the old chip. Your wires for the place, the bus and pin 20 (pin 22 on the old chip) are right straight away. The power too: pin 28 lands on the wire to plus of the old pin 30, pin 14 on the wire to minus.'],
      without: ['Zonder stroom onthoudt hij wel alles, maar kan hij niets laten zien.', 'Without power it still remembers everything, but it cannot show anything.'] });
    specs.push({ title: ['Het schrijfdraadje van de 74HC08 op bord 3 (pootje 11) naar pootje 3 van de 74HC14 op bord 2. Pootje 4 naar pootje 5, en ook naar pootje 22 van de nieuwe chip. Pootje 6 naar pootje 27.', 'The write wire from the 74HC08 on board 3 (pin 11) to pin 3 of the 74HC14 on board 2. Pin 4 to pin 5, and also to pin 22 of the new chip. Pin 6 to pin 27.'],
      add: [k.wire('U15.11', 'U5.3', 'purple'), k.wire('U5.4', 'U5.5', 'purple'), k.wire('U5.4', 'U27.22', 'purple'), k.wire('U5.6', 'U27.27', 'purple')],
      why: ['Pootje 22 laag zegt: laat zien wat je weet. Pootje 27 laag zegt: schrijf. Een EEPROM schrijft alleen als pootje 22 hoog is. De eerste omdraaier maakt pootje 22 hoog zodra je schrijft, de tweede draait het terug voor pootje 27. Zo staat 22 al hoog vlak voordat 27 laag wordt.', 'Pin 22 low says: show what you know. Pin 27 low says: write. An EEPROM only writes when pin 22 is high. The first inverter makes pin 22 high as soon as you write, the second turns it back for pin 27. That way 22 is already high just before 27 goes low.'],
      without: ['Zonder deze draadjes leest de chip wel, maar schrijft hij nooit. Je programma komt er dan niet in.', 'Without these wires the chip reads, but never writes. Your program never gets in.'] });
    specs.push({ title: ['Sluit de voeding aan, typ je programma in en haal daarna de stroom eraf. Sluit hem weer aan en druk op Terug.', 'Connect the power, type in your program and then take the power off. Connect it again and press Back.'], add: [PWR('L')],
      why: ['Je programma staat er nog. Zo bewaart ook je laptop zijn programma’s en foto’s: in geheugen dat blijft. Vroeger was je programma weg zodra je de stekker eruit trok. Vanaf nu kun je morgen gewoon verdergaan.', 'Your program is still there. That is also how your laptop keeps its programs and photos: in memory that lasts. Before, your program was gone as soon as you pulled the plug. From now on you can simply carry on tomorrow.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(geheugenDatBlijft(), specs, 6, lasting());
  }

  /* ----- Les: Het toetsenbord ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.data, ...later.u25free, later.u5free[2], later.u5free[3]],
      ['Je computer van de vorige les. Trek de acht draadjes Getal uit het poortje op bord 1. Haal ook vier draadjes naar min weg: bij pootje 9 en 10 van de 74HC00 op bord 4, en bij pootje 9 en 11 van de 74HC14 op bord 2.', 'Your computer from the previous lesson. Pull the eight Number wires out of the gate on board 1. Also take out four wires to minus: at pins 9 and 10 of the 74HC00 on board 4, and at pins 9 and 11 of the 74HC14 on board 2.'],
      ['Het getal dat je wilt schrijven komt straks van het toetsenbord. De vrije poortwachters helpen daarbij. Acht draadjes verzetten voor elk getal is veel werk, en je maakt snel een fout. Met toetsen kost het twee drukken.', 'The number you want to write will come from the keyboard. The free gatekeepers help with that. Moving eight wires for every number is a lot of work, and mistakes are easy. With keys it takes two presses.'],
      ['Blijven de draadjes zitten, dan duwen ze tegen het toetsenbord in.', 'If the wires stay in, they push against the keyboard.']));
    specs.push({ title: ['Leg bord 7 rechts naast bord 6 en geef het stroom.', 'Place board 7 to the right of board 6 and give it power.'], add: k.board(7),
      why: ['Bord 7 wordt je toetsenbord: zestien knoppen onder elkaar. Straks leg je er een strookje papier naast met de nummers erop. Dan weet je welke toets bij welk getal hoort.', 'Board 7 becomes your keyboard: sixteen buttons in a row. Later you put a strip of paper beside it with the numbers on it. Then you know which key goes with which number.'],
      without: ['Zonder stroom geven de knoppen niets door.', 'Without power the buttons pass nothing on.'] });
    const keys = Array.from({ length: 16 }, (_, n) => {
      const row = 1 + 3 * n, b = k.button(row, 'K' + n, 7), node = onBoard(7, 'e' + row), low = onBoard(7, 'e' + (row + 2));
      P.name('K' + n + 'node', node, onBoard(7, 'f' + row));
      return [name(b, ['Toets ' + n, 'Key ' + n]), R(P.hole('K' + n + 'node'), P.railBy(node, '+'), 10000), W(P.hole(low), P.railBy(low, '-'))];
    });
    specs.push({ title: ['Zestien knoppen over de gleuf van bord 7, van boven naar beneden toets 0 tot en met 7. Elke knop krijgt een stroomrem van 10k naar plus. De andere kant gaat naar min.', 'Sixteen buttons across the gap of board 7, from top to bottom key 0 to 7. Every button gets a 10k brake to plus. The other side goes to minus.'], add: keys.slice(0, 8).flat(),
      why: ['Losgelaten houdt de stroomrem de knop hoog. Druk je, dan wordt hij laag: deze toets is aan de beurt. Aan het eind van de rij draadjes ziet een chip dus precies welke van de knoppen laag is geworden.', 'Released, the brake keeps the button high. When you press, it goes low: this key is the one. So at the end of the row of wires a chip sees exactly which of the buttons has gone low.'],
      without: ['Zonder stroomrem zweeft een knop die je loslaat, en denkt het toetsenbord soms dat je drukt.', 'Without the brake a released button floats, and the keyboard sometimes thinks you are pressing.'] });
    specs.push({ title: ['En toets 8 tot en met 15, op dezelfde manier.', 'And keys 8 to 15, the same way.'], add: keys.slice(8).flat(),
      why: ['Zestien toetsen: precies alle getallen die in vier bits passen, van 0 tot en met 15. Met twee toetsen achter elkaar maak je elk getal tot 255. Deze manier van schrijven heet zestientallig (hexadecimaal).', 'Sixteen keys: exactly all numbers that fit in four bits, from 0 to 15. With two keys in a row you make any number up to 255. This way of writing is called hexadecimal.'],
      without: ['Dan kun je alleen kleine getallen typen.', 'Then you can only type small numbers.'] });
    const U30 = k.chip('74HC148', 14, 'U30', 6), U31 = k.chip('74HC148', 24, 'U31', 6), U32 = k.chip('74HC00', 34, 'U32', 6);
    const ins = [10, 11, 12, 13, 1, 2, 3, 4];
    specs.push({ title: ['Twee toetsenchips op bord 6: 74HC148, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'Two key chips on board 6: 74HC148, notches towards row 1. Power them, each with a disc.'], add: [U30, U31, ...k.supply('U30'), ...k.supply('U31')],
      why: ['Elke toetsenchip luistert naar acht toetsen, en zegt met drie draadjes welke het is. De onderste doet toets 0 tot en met 7, de bovenste 8 tot en met 15. Zo zijn er veel minder draadjes naar de computer nodig.', 'Each key chip listens to eight keys, and says with three wires which one it is. The lower one does keys 0 to 7, the upper one 8 to 15. That way far fewer wires to the computer are needed.'],
      without: ['Zonder toetsenchip heb je zestien draadjes nodig voor zestien toetsen. Met de chip zijn het er vier.', 'Without a key chip you need sixteen wires for sixteen keys. With the chip it is four.'] });
    specs.push({ title: ['Lange draadjes van de knoppen naar de toetsenchips: toets 0 tot en met 7 naar de onderste, 8 tot en met 15 naar de bovenste. Pootje 5 van de bovenste naar min, pootje 15 van de bovenste naar pootje 5 van de onderste.', 'Long wires from the buttons to the key chips: keys 0 to 7 to the lower one, 8 to 15 to the upper one. Pin 5 of the upper one to minus, pin 15 of the upper one to pin 5 of the lower one.'],
      add: [...Array.from({ length: 16 }, (_, n) => name(k.wire('K' + n + 'node', (n < 8 ? 'U31.' : 'U30.') + ins[n % 8], 'white'), ['Toets ' + n, 'Key ' + n])), k.tie('U30.5', '-'), k.wire('U30.15', 'U31.5', 'orange')],
      why: ['Druk je op twee toetsen tegelijk, dan wint de hoogste. Pootje 15 zegt tegen de onderste chip: boven drukt niemand, jij mag. Zo werken ze samen als één chip met zestien toetsen.', 'If you press two keys at once, the highest wins. Pin 15 tells the lower chip: nobody is pressing up here, your turn. That way they work together as one chip with sixteen keys.'],
      without: ['Zonder pootje 15 praten beide chips tegelijk, en krijg je een mengsel van twee toetsen.', 'Without pin 15 both chips talk at once, and you get a mix of two keys.'] });
    specs.push({ title: ['Een 74HC00 (NEN) op bord 6, met stroom en een schijfje. Pootjes 9, 7 en 6 van beide toetsenchips gaan per paar naar een NEN. Pootje 14 van de bovenste naar beide ingangen van de vierde.', 'A 74HC00 (NAND) on board 6, with power and a disc. Pins 9, 7 and 6 of both key chips go in pairs to a NAND. Pin 14 of the upper one to both inputs of the fourth.'],
      add: [U32, ...k.supply('U32'), k.wire('U30.9', 'U32.1', 'orange'), k.wire('U31.9', 'U32.2', 'orange'), k.wire('U30.7', 'U32.4', 'orange'), k.wire('U31.7', 'U32.5', 'orange'), k.wire('U30.6', 'U32.9', 'orange'), k.wire('U31.6', 'U32.10', 'orange'), k.wire('U30.14', 'U32.12', 'orange'), k.wire('U32.12', 'U32.13', 'orange')],
      why: ['De toetsenchips zeggen hun nummer omgekeerd: 0 is aan (actief laag). Een NEN (NAND) draait het om en voegt de twee chips samen. Pootje 14 van de bovenste is laag als er een toets van 8 of hoger is: dat wordt het vierde bit, 8.', 'The key chips give their number inverted: 0 is on (active low). A NAND turns it round and combines the two chips. Pin 14 of the upper one is low when a key of 8 or higher is pressed: that becomes the fourth bit, 8.'],
      without: ['Dan krijg je het nummer van de toets omgekeerd, of alleen van de helft van de toetsen.', 'Then you get the key number inverted, or only for half of the keys.'] });
    specs.push({ title: ['Pootje 14 van beide toetsenchips naar de vrije NEN (NAND) onderaan bord 4 (pootje 9 en 10).', 'Pin 14 of both key chips to the free NAND at the bottom of board 4 (pins 9 and 10).'], add: [k.wire('U30.14', 'U25.9', 'orange'), k.wire('U31.14', 'U25.10', 'orange')],
      why: ['Pootje 14 is laag zodra er op een toets gedrukt wordt. De NEN (NAND) maakt daarvan één draadje dat hoog is bij elke toets: Toets. Dat seintje komt straks bij de vakjes terecht, zodat die weten dat er iets nieuws te onthouden is.', 'Pin 14 goes low as soon as a key is pressed. The NAND turns that into one wire that is high at every key: Key. That signal goes to the boxes later, so they know there is something new to remember.'],
      without: ['Zonder dit draadje weet de computer niet wanneer je een toets indrukt.', 'Without this wire the computer does not know when you press a key.'] });
    const U28 = k.chip('74HC161', 30, 'U28', 3), U29 = k.chip('74HC161', 23, 'U29', 4);
    specs.push({ title: ['Twee 74HC161 als geheugenvakjes: één op bord 3 (rij 30) en één op bord 4 (rij 23). Geef ze stroom, met een schijfje. Pootje 1 naar plus, pootjes 7, 9 en 10 naar min.', 'Two 74HC161 as memory boxes: one on board 3 (row 30) and one on board 4 (row 23). Power them, with a disc. Pin 1 to plus, pins 7, 9 and 10 to minus.'],
      add: [U28, U29, ...k.supply('U28'), ...k.supply('U29'), k.tie('U28.1', '+'), k.tie('U29.1', '+'), ...k.ties(['U28.7', 'U28.9', 'U28.10', 'U29.7', 'U29.9', 'U29.10'], '-')],
      why: ['Met pootje 9 op min laden ze bij elke tik het getal op hun ingangen. Ze onthouden samen het getal dat je typt: de onderste helft en de bovenste helft. Je hoeft een toets dus niet vast te houden. Het getal blijft staan tot je een nieuwe toets indrukt.', 'With pin 9 on minus they load the number on their inputs at every tick. Together they remember the number you type: the lower half and the upper half. So you do not have to hold a key down. The number stays until you press a new key.'],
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
    specs.push({ title: ['Lange blauwe draadjes van de vakjes naar de linkerkant van het poortje op bord 1, waar de draadjes Getal zaten. Groene lampjes laten zien wat je typt.', 'Long blue wires from the boxes to the left side of the gate on board 1, where the Number wires were. Green lights show what you type.'],
      add: [...gwires, ...glamps.flat()],
      why: ['Het getypte getal gaat naar het poortje, net als eerst je draadjes. Druk je op Schrijf, dan gaat het in het geheugen. Zo kun je eerst rustig kijken of het klopt. Typ je iets verkeerds, typ dan gewoon opnieuw twee toetsen.', 'The typed number goes to the gate, just like your wires did. When you press Write, it goes into the memory. That way you can first check whether it is right. If you type something wrong, simply type two keys again.'],
      without: ['Dan typ je wel, maar komt er niets in het geheugen.', 'Then you type, but nothing goes into the memory.'] });
    specs.push({ title: ['Sluit de voeding aan. Kies een plek, typ twee toetsen en druk op Schrijf.', 'Connect the power. Choose a place, type two keys and press Write.'], add: [PWR('L')],
      why: ['Eerste toets: de opdracht. Tweede toets: de plek. Typ 1 en 8, en je hebt Laad plek 8. Je ziet het op de groene lampjes: 16 en 8 branden, samen 24. Dat is precies het getal van Laad plek 8.', 'First key: the instruction. Second key: the place. Type 1 and 8, and you have Load place 8. You see it on the green lights: 16 and 8 are on, together 24. That is exactly the number of Load place 8.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(hetToetsenbord(), specs, 7, keyboardLogic());
  }

  /* ----- Les: Het lettervenster ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(later.ir7,
      ['Je computer van de vorige les. Haal het groene draadje van pootje 11 van het tweede opdrachtvakje op bord 3 naar pootje 4 van de vertaler eruit.', 'Your computer from the previous lesson. Take out the green wire from pin 11 of the second instruction box on board 3 to pin 4 of the translator.'],
      ['Bit 7 van de opdracht krijgt een nieuwe taak: het zegt straks tegen het scherm of het werkgetal een letter is of een commando. Zo kan één opdracht twee dingen betekenen, zonder dat je er een nieuwe uitgang voor nodig hebt.', 'Bit 7 of the instruction gets a new job: it will tell the screen whether the working number is a letter or a command. That way one instruction can mean two things, without needing a new output for it.'],
      ['Blijft het zitten, dan doet de vertaler niets bij een opdracht met bit 7, ook niet bij Commando.', 'If it stays in, the translator does nothing for an instruction with bit 7, not even for Command.']));
    specs.push({ title: ['Pootje 4 van de vertaler naar min.', 'Pin 4 of the translator to minus.'], add: [k.tie('U13.4', '-')],
      why: ['Nu kijkt de vertaler alleen naar bit 4, 5 en 6. Opdracht 13 (208) doet dan hetzelfde als Toon (80), maar met bit 7 aan. Voor de rest van de computer verandert er niets: de opdrachten die je al had, doen nog precies hetzelfde.', 'Now the translator only looks at bits 4, 5 and 6. Instruction 13 (208) then does the same as Show (80), but with bit 7 on. Nothing changes for the rest of the computer: the instructions you already had still do exactly the same.'],
      without: ['Zweeft pootje 4, dan doet de vertaler soms niets.', 'If pin 4 floats, the translator sometimes does nothing.'] });
    const U33 = k.chip('74HC00', 41, 'U33', 6);
    specs.push({ title: ['Een 74HC00 (NEN) op bord 6, rij 41, met stroom en een schijfje. Pootjes 9, 10, 12 en 13 naar min.', 'A 74HC00 (NAND) on board 6, row 41, with power and a disc. Pins 9, 10, 12 and 13 to minus.'], add: [U33, ...k.supply('U33'), ...(later.u33free = k.ties(['U33.9', 'U33.10', 'U33.12', 'U33.13'], '-'))],
      why: ['Twee poortwachters draaien straks een seintje om: één voor het moment van schrijven, één voor letter of commando. Je kent dit trucje al: een NEN met twee dezelfde ingangen (NAND) draait gewoon om wat erin gaat.', 'Two gatekeepers will turn a signal around: one for the moment of writing, one for letter or command. You already know this trick: a NAND with two equal inputs simply turns around whatever goes in.'],
      without: ['Zonder deze blokjes krijgt het scherm zijn seintjes verkeerd om.', 'Without these blocks the screen gets its signals the wrong way round.'] });
    specs.push({ title: ['Uitgang 5 van de vertaler (pootje 10 op bord 3) naar pootje 1 en 2 van de 74HC00. Bit 7 (pootje 11 van het tweede opdrachtvakje) naar pootje 4 en 5.', 'Output 5 of the translator (pin 10 on board 3) to pins 1 and 2 of the 74HC00. Bit 7 (pin 11 of the second instruction box) to pins 4 and 5.'],
      add: [k.wire('U13.10', 'U33.1', 'orange'), k.wire('U33.1', 'U33.2', 'orange'), k.wire('U8.11', 'U33.4', 'green'), k.wire('U33.4', 'U33.5', 'green')],
      why: ['Uitgang 5 is laag tijdens Doen van Toon en Commando. Omgedraaid wordt dat Schrijf voor het scherm (E). Bit 7 omgedraaid zegt: letter (1) of commando (0) (RS). Het scherm weet zo wanneer het moet lezen, en wat voor iets het leest.', 'Output 5 is low during Do of Show and Command. Turned around that becomes Write for the screen (E). Bit 7 turned around says: letter (1) or command (0) (RS). That tells the screen when to read, and what kind of thing it is reading.'],
      without: ['Dan weet het scherm niet wanneer het moet lezen, of leest het een letter als commando.', 'Then the screen does not know when to read, or reads a letter as a command.'] });
    const U34 = k.chip('LCD1602', 48, LCD_ID, 6);
    specs.push({ title: ['Steek het lettervenster met zijn zestien pootjes in kolom a van bord 6, rij 48 tot en met 63. Pootje 1 en 16 naar min, pootje 2 naar plus, pootje 5 naar min. Een stroomrem van 1k van pootje 3 naar min, en een van 220 van pootje 15 naar plus.', 'Put the letter window with its sixteen pins in column a of board 6, rows 48 to 63. Pins 1 and 16 to minus, pin 2 to plus, pin 5 to minus. A 1k brake from pin 3 to minus, and a 220 one from pin 15 to plus.'],
      add: [U34, ...k.supply(LCD_ID), k.tie(LCD_ID + '.5', '-'), k.tie(LCD_ID + '.16', '-'), R(P.hole(LCD_ID + '.3'), P.railBy(LCD_ID + '.3', '-'), 1000), R(P.hole(LCD_ID + '.15'), P.railBy(LCD_ID + '.15', '+'), 220)],
      why: ['In het scherm zit een eigen chipje (HD44780) dat de letters tekent. Pootje 3 regelt hoe donker de letters zijn, pootje 15 en 16 zijn het lampje erachter. Pootje 5 op min zegt: alleen schrijven.', 'The screen has its own little chip (HD44780) that draws the letters. Pin 3 sets how dark the letters are, pins 15 and 16 are the light behind it. Pin 5 on minus says: only write.'],
      without: ['Zonder de stroomrem op pootje 3 zie je soms alleen blokjes, of helemaal niets.', 'Without the brake on pin 3 you sometimes see only blocks, or nothing at all.'] });
    specs.push({ title: ['Pootje 3 van de 74HC00 naar pootje 6 van het scherm (E). Pootje 6 naar pootje 4 van het scherm (RS).', 'Pin 3 of the 74HC00 to pin 6 of the screen (E). Pin 6 to pin 4 of the screen (RS).'], add: [k.wire('U33.3', LCD_ID + '.6', 'purple'), k.wire('U33.6', LCD_ID + '.4', 'green')],
      why: ['E gaat omhoog aan het begin van Doen en weer omlaag aan het eind. Precies bij het omlaaggaan leest het scherm. Het verschil tussen letter en commando staat dan al lang klaar. Zo leest het scherm nooit te vroeg.', 'E goes up at the start of Do and down again at the end. Exactly when it goes down, the screen reads. By then it has long been clear whether it is a letter or a command. That way the screen never reads too early.'],
      without: ['Dan leest het scherm nooit iets.', 'Then the screen never reads anything.'] });
    /* Het werkgetal ligt ook op de ingangen van het uitgangsvakje; daar is nog plek om af te tappen. */
    const aOut = ['U11.3', 'U11.4', 'U11.5', 'U11.6', 'U12.3', 'U12.4', 'U12.5', 'U12.6'];
    specs.push({ title: ['Lange rode draadjes van het werkgetal naar pootje 7 tot en met 14 van het scherm. Tap het af bij pootje 3 tot en met 6 van de twee uitgangsvakjes op bord 4.', 'Long red wires from the working number to pins 7 to 14 of the screen. Tap it off at pins 3 to 6 of the two output boxes on board 4.'], add: aOut.map((q, i) => name(k.wire(q, LCD_ID + '.' + (7 + i), 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Het scherm krijgt het werkgetal. Elke letter heeft een eigen nummer: A is 65, B is 66, en zo verder (ASCII). Voor jouw computer is een letter dus gewoon een getal. Pas het scherm maakt er een vorm van.', 'The screen gets the working number. Every letter has its own number: A is 65, B is 66, and so on (ASCII). So to your computer a letter is just a number. Only the screen turns it into a shape you can read.'],
      without: ['Mist er één, dan krijg je een andere letter.', 'If one is missing, you get a different letter.'] });
    specs.push({ title: ['Sluit de voeding aan. Typ het programma voor HOI in en laat het lopen.', 'Connect the power. Type in the program for HOI and let it run.'], add: [PWR('L')],
      why: ['Eerst zet een commando het scherm aan, daarna schrijft Toon drie letters. Je ziet H, O en I één voor één verschijnen. Elke letter kost de computer een paar opdrachten: laden en tonen.', 'First a command switches the screen on, then Show writes three letters. You see H, O and I appear one by one. Each letter takes the computer a few instructions: load and show.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(hetLettervenster(), specs, 7, screenLogic());
  }

  /* ----- Les: Spring als nul ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([...later.flagj, ...later.u33free],
      ['Je computer van de vorige les. Haal het gele draadje van het vlaggetje (pootje 14 op bord 6) naar de NEN (NAND) op bord 4 eruit, en de vier draadjes naar min bij de 74HC00 op bord 6.', 'Your computer from the previous lesson. Take out the yellow wire from the flag (pin 14 on board 6) to the NAND on board 4, and the four wires to minus at the 74HC00 on board 6.'],
      ['Spring als over kijkt straks niet meer altijd naar het vlaggetje. Met bit 7 aan kijkt hij of het werkgetal 0 is. De twee vrije NEN-poorten (NAND) van de 74HC00 maken die keuze. Daarmee kan een lus precies op tijd ophouden: aftellen tot 0, en dan verdergaan met de rest van het programma.', 'Jump if over will no longer always look at the flag. With bit 7 on it checks whether the working number is 0. The two free NAND gates of the 74HC00 make that choice. That lets a loop stop at exactly the right time: count down to 0, and then carry on with the rest of the program.'],
      ['Blijven ze zitten, dan duwen ze tegen de nieuwe draadjes in.', 'If they stay in, they push against the new wires.']));
    const U35 = k.chip('74HC32', 49, 'U35', 7), U36 = k.chip('74HC32', 57, 'U36', 7);
    specs.push({ title: ['Twee 74HC32 (OF) onderaan bord 7, op rij 49 en rij 57, inkepingen naar rij 1. Geef ze stroom, elk met een schijfje.', 'Two 74HC32 (OR) at the bottom of board 7, at row 49 and row 57, notches towards row 1. Power them, each with a disc.'], add: [U35, U36, ...k.supply('U35'), ...k.supply('U36')],
      why: ['Samen hebben ze acht OF-poortwachters (OR). Zeven ervan kijken of er ergens in het werkgetal een 1 staat. Zo’n vraag over het werkgetal is alleen met acht bits tegelijk te beantwoorden. Daarom zijn er zoveel poorten nodig.', 'Together they have eight OR gatekeepers. Seven of them check whether there is a 1 anywhere in the working number. A question like this about the working number can only be answered with all eight bits. That is why so many gates are needed.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    const aOut = ['U11.3', 'U11.4', 'U11.5', 'U11.6', 'U12.3', 'U12.4', 'U12.5', 'U12.6'], ins = ['U35.1', 'U35.2', 'U35.4', 'U35.5', 'U35.9', 'U35.10', 'U35.12', 'U35.13'];
    specs.push({ title: ['Lange rode draadjes van het werkgetal naar de acht ingangen van de bovenste 74HC32. Tap het af bij pootje 3 tot en met 6 van de twee uitgangsvakjes op bord 4.', 'Long red wires from the working number to the eight inputs of the upper 74HC32. Tap it off at pins 3 to 6 of the two output boxes on board 4.'],
      add: aOut.map((q, i) => name(k.wire(q, ins[i], 'red'), ['Werkgetal ' + (1 << i), 'Working number ' + (1 << i)])),
      why: ['Elke poortwachter kijkt naar twee bits: 1 en 2, 4 en 8, 16 en 32, 64 en 128. Hij geeft 1 als er minstens één aan staat. Van acht bits blijven zo vier antwoorden over. In de volgende stap ga je verder tot er één antwoord overblijft.', 'Each gatekeeper looks at two bits: 1 and 2, 4 and 8, 16 and 32, 64 and 128. It gives 1 if at least one of them is on. That brings eight bits down to four answers. In the next step you carry on until one answer is left.'],
      without: ['Mist er één, dan denkt de computer dat het werkgetal 0 is terwijl dat bit nog aan staat.', 'If one is missing, the computer thinks the working number is 0 while that bit is still on.'] });
    specs.push({ title: ['De vier antwoorden gaan naar de onderste 74HC32: pootje 3 en 6 naar pootje 1 en 2, pootje 8 en 11 naar pootje 4 en 5. Pootje 3 en 6 van de onderste naar zijn pootje 9 en 10.', 'The four answers go to the lower 74HC32: pins 3 and 6 to pins 1 and 2, pins 8 and 11 to pins 4 and 5. Pins 3 and 6 of the lower one to its pins 9 and 10.'],
      add: [k.wire('U35.3', 'U36.1', 'orange'), k.wire('U35.6', 'U36.2', 'orange'), k.wire('U35.8', 'U36.4', 'orange'), k.wire('U35.11', 'U36.5', 'orange'), k.wire('U36.3', 'U36.9', 'orange'), k.wire('U36.6', 'U36.10', 'orange')],
      why: ['Zo worden acht bits vier antwoorden, dan twee, dan één. Pootje 8 van de onderste is 1 als er ergens een 1 in het werkgetal staat, en 0 als het werkgetal 0 is. Dat is de nul-vlag, omgekeerd.', 'That way eight bits become four answers, then two, then one. Pin 8 of the lower one is 1 if there is a 1 anywhere in the working number, and 0 if the working number is 0. That is the zero flag, the other way round.'],
      without: ['Dan kijkt de computer maar naar een deel van het werkgetal.', 'Then the computer only looks at part of the working number.'] });
    specs.push({ title: ['Het laatste OF-poortje (pootje 12 en 13 van de onderste 74HC32): pootje 6 van de 74HC00 op bord 6 naar pootje 12, pootje 8 naar pootje 13.', 'The last OR gate (pins 12 and 13 of the lower 74HC32): pin 6 of the 74HC00 on board 6 to pin 12, pin 8 to pin 13.'],
      add: [k.wire('U33.6', 'U36.12', 'green'), k.wire('U36.8', 'U36.13', 'orange')],
      why: ['Pootje 6 van de 74HC00 is bit 7 omgedraaid. Pootje 11 van de 74HC32 wordt alleen 0 als bit 7 aan staat én het werkgetal 0 is. In alle andere gevallen blijft hij 1. Dat ene seintje is precies wat Spring als nul nodig heeft.', 'Pin 6 of the 74HC00 is bit 7 turned around. Pin 11 of the 74HC32 only becomes 0 when bit 7 is on and the working number is 0. In all other cases it stays 1. That single signal is exactly what Jump if zero needs.'],
      without: ['Dan springt Spring als nul nooit.', 'Then Jump if zero never jumps.'] });
    specs.push({ title: ['De twee vrije NEN-poorten (NAND) van de 74HC00 op bord 6: pootje 6 en het vlaggetje (pootje 14 van de 74HC161) naar pootje 9 en 10. Het antwoord daarvan (pootje 8) naar pootje 12, en pootje 11 van de onderste 74HC32 naar pootje 13. Pootje 11 van de 74HC00 naar de NEN op bord 4, waar het vlaggetje zat.', 'The two free NAND gates of the 74HC00 on board 6: pin 6 and the flag (pin 14 of the 74HC161) to pins 9 and 10. Its answer (pin 8) to pin 12, and pin 11 of the lower 74HC32 to pin 13. Pin 11 of the 74HC00 to the NAND on board 4, where the flag was.'],
      add: [k.wire('U33.6', 'U33.9', 'green'), k.wire('U23.14', 'U33.10', 'yellow'), k.wire('U33.8', 'U33.12', 'orange'), k.wire('U36.11', 'U33.13', 'orange'), k.wire('U33.11', 'U25.5', 'yellow')],
      why: ['Pootje 11 is nu het seintje Springen mag. Zonder bit 7 is dat het vlaggetje, zoals altijd. Met bit 7 is het 1 als het werkgetal 0 is. Zo kiest bit 7 tussen Spring als over (112) en Spring als nul (240).', 'Pin 11 is now the signal Jumping allowed. Without bit 7 that is the flag, as always. With bit 7 it is 1 when the working number is 0. That way bit 7 chooses between Jump if over (112) and Jump if zero (240).'],
      without: ['Dan springt de computer nooit meer bij Spring als over en Spring als nul.', 'Then the computer never jumps at Jump if over and Jump if zero any more.'] });
    specs.push({ title: ['Sluit de voeding aan. Typ het programma voor 6 × 7 in en laat het lopen.', 'Connect the power. Type in the program for 6 × 7 and let it run.'], add: [PWR('L')],
      why: ['De lus telt plek 12 af en springt eruit zodra die 0 is. Keer zit niet in deze computer, maar met een lus maak je het zelf: zeven keer 6 erbij is 42.', 'The loop counts place 12 down and jumps out as soon as it is 0. This computer has no multiply, but with a loop you make it yourself: adding 6 seven times gives 42.'],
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
