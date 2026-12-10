/**
 * De computer van Schakel: een echte 8-bit computer met een geheugenchip, op eigen borden. Elke les bouwt verder op
 * het bouwwerk van de vorige les. De gaatjes worden uitgedeeld zoals in De grote rekenmachine (rekenmachine.ts).
 */
import { CAP, PWR, R, W, num, numState, onBoard, type Leds, type Part, type State, type Wire } from '../core';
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

/** Halen en doen: elke tik wisselt de fase. Bij Halen neemt het opdrachtregister het getal van de bus over en telt de teller één verder. */
function fetchLogic(s: State, prev: Leds = {}, was: State = {}): Leds {
  let pc = prev._pc ?? 0, f = prev._f ?? 0, ir = prev._ir ?? 0;
  if (s.W) { pc = 0; f = 0; ir = 0; } else if (s.T && !was.T) {
    if (!f) { ir = memoryLogic({ ...was, ...numState('P', was.H ? pc : num(was, 'P'), 4), S: false }, prev)._read; pc = (pc + 1) & 15; }
    f = f ? 0 : 1;
  }
  const out = memoryLogic({ ...s, ...numState('P', s.H ? pc : num(s, 'P'), 4) }, prev);
  delete out._read;
  for (let i = 0; i < 4; i++) out['A' + (i + 1)] = (pc >> i) & 1;
  for (let i = 0; i < 8; i++) out['I' + (i + 1)] = (ir >> i) & 1;
  Object.assign(out, { halen: +!f, doen: f, _pc: pc, _f: f, _ir: ir });
  return out;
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
    specs.push({ title: ['Geef de geheugenchip stroom, met een schijfje van 100 nF ernaast.', 'Power the memory chip, with a 100 nF disc next to it.'], add: k.supply('U1'),
      why: ['Pootje 32 gaat naar plus en pootje 16 naar min. Het schijfje vangt kleine stroomschokjes op.', 'Pin 32 goes to plus and pin 16 to minus. The disc catches tiny power hiccups.'],
      without: ['Zonder stroom vergeet de chip alles. Zonder schijfje kan hij soms een getal verkeerd onthouden.', 'Without power the chip forgets everything. Without the disc it can sometimes remember a number wrongly.'] });
    const free = ['U1.5', 'U1.6', 'U1.7', 'U1.8', 'U1.4', 'U1.3', 'U1.2', 'U1.27', 'U1.26', 'U1.23', 'U1.25', 'U1.28', 'U1.31'];
    specs.push({ title: ['Je gebruikt maar 16 plekken. Zet de dertien andere adrespootjes op min.', 'You only use 16 places. Put the thirteen other address pins on minus.'], add: k.ties(free, '-'),
      why: ['Elk adrespootje is een bit van het plaatsnummer. Op min is dat bit altijd 0. Zo blijven alleen de plekken 0 tot en met 15 over.', 'Each address pin is one bit of the place number. On minus that bit is always 0. That leaves only places 0 to 15.'],
      without: ['Een pootje dat zweeft kiest soms 0 en soms 1. Dan leest de chip steeds een andere plek.', 'A pin that floats picks 0 at one moment and 1 at the next. Then the chip keeps reading a different place.'] });
    specs.push({ title: ['Zet de chip aan: pootje 22 en pootje 24 naar min, pootje 30 naar plus.', 'Switch the chip on: pin 22 and pin 24 to minus, pin 30 to plus.'], add: [...k.ties(['U1.22', 'U1.24'], '-'), k.tie('U1.30', '+')],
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
    const data = ['U2.2', 'U2.3', 'U2.4', 'U2.5', 'U2.6', 'U2.7', 'U2.8', 'U2.9'].map((ref, i) => name(toggle(P, ref, 'D' + (i + 1)), ['Getal ' + (1 << i), 'Number ' + (1 << i)]));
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
    specs.push({ title: ['Schrijf gaat naar pootje 29 van de chip en pootje 19 van het poortje.', 'Write goes to pin 29 of the chip and pin 19 of the gate.'], add: [k.wire('Snode', 'U1.29', 'purple'), k.wire('Snode', 'U2.19', 'purple')],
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
    specs.push({ title: ['Zet de teller op tellen: pootjes 7, 9 en 10 naar plus. Pootjes 3 tot en met 6 naar min.', 'Set the counter to count: pins 7, 9 and 10 to plus. Pins 3 to 6 to minus.'], add: [...enable, k.tie('U3.9', '+'), ...k.ties(['U3.3', 'U3.4', 'U3.5', 'U3.6'], '-')],
      why: ['Met 7 en 10 op plus telt de teller bij elke tik één verder. Met 9 op plus laadt hij niets. De pootjes 3 tot en met 6 gebruik je pas later, bij Spring.', 'With 7 and 10 on plus the counter moves one on at every tick. With 9 on plus it loads nothing. You only use pins 3 to 6 later, for Jump.'],
      without: ['Zweeft een van deze pootjes, dan telt de teller soms niet of springt hij naar een rare plek.', 'If one of these pins floats, the counter sometimes does not count or jumps to a strange place.'] });
    const T = k.button(32, 'T', 2), tnode = onBoard(2, 'e32');
    P.name('Tnode', tnode, onBoard(2, 'f32'));
    specs.push({ title: ['De knop Stap, over de gleuf. Een stroomrem van 100k houdt hem hoog, het schijfje dempt het natrillen. De 74HC14 geeft de tik aan de teller.', 'The Step button, across the gap. A 100k brake keeps it high, the disc damps the bouncing. The 74HC14 gives the tick to the counter.'],
      add: [name(T, ['Knop Stap', 'Step button']), R(P.hole('Tnode'), P.railBy(tnode, '+'), 100000), CAP(P.hole(onBoard(2, 'f32')), P.railBy(onBoard(2, 'f32'), '-'), 0.1), W(P.hole(onBoard(2, 'e34')), P.railBy(onBoard(2, 'e34'), '-')), k.wire('Tnode', 'U5.1'), k.wire('U5.2', 'U3.2', 'purple')],
      why: ['Druk je op Stap, dan wordt pootje 2 van de 74HC14 hoog. Op dat moment telt de teller één verder.', 'When you press Step, pin 2 of the 74HC14 goes high. At that moment the counter moves one on.'],
      without: ['Zonder 74HC14 en schijfje telt één druk soms twee of drie keer.', 'Without the 74HC14 and the disc one press sometimes counts two or three times.'] });
    const Wb = k.button(37, 'W', 2), wnode = onBoard(2, 'e37');
    P.name('Wnode', wnode, onBoard(2, 'f37'));
    specs.push({ title: ['De knop Terug, ook over de gleuf. Een stroomrem van 10k houdt hem hoog. Drukken zet de teller op 0.', 'The Back button, also across the gap. A 10k brake keeps it high. Pressing it sets the counter to 0.'],
      add: [name(Wb, ['Knop Terug', 'Back button']), R(P.hole('Wnode'), P.railBy(wnode, '+'), 10000), W(P.hole(onBoard(2, 'e39')), P.railBy(onBoard(2, 'e39'), '-')), k.wire('Wnode', 'U3.1')],
      why: ['Pootje 1 van de 74HC161 wist de teller zolang het laag is. Zo begint je programma altijd op plek 0.', 'Pin 1 of the 74HC161 clears the counter while it is low. That way your program always starts at place 0.'],
      without: ['Na het aanzetten staat de teller op een willekeurige plek.', 'After switching on the counter points at a random place.'] });
    specs.push({ title: ['Vijf ingangen van de 74HC14 gebruik je nog niet. Zet ze op min.', 'You do not use five inputs of the 74HC14 yet. Put them on minus.'], add: k.ties(['U5.3', 'U5.5', 'U5.9', 'U5.11', 'U5.13'], '-'),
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
    specs.push({ title: ['De teller gaat naar de andere ingangen van de kiezer.', 'The counter goes to the other inputs of the chooser.'], add: [k.wire('U3.14', 'U4.3', 'yellow'), k.wire('U3.13', 'U4.6', 'yellow'), k.wire('U3.12', 'U4.10', 'yellow'), k.wire('U3.11', 'U4.13', 'yellow')],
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
      add: [k.wire('U3.2', 'U6.3', 'purple'), k.wire('U6.3', 'U7.2', 'purple'), k.wire('U7.2', 'U8.2', 'purple'), k.wire('Wnode', 'U6.1'), k.wire('U6.1', 'U7.1'), k.wire('U7.1', 'U8.1')],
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
    finish(halenEnDoen(), specs, 3, fetchLogic);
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
      opts: [['5', '5'], ['77', '77'], ['82', '82']], a: 0,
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
      opts: [['4', '4'], ['3', '3'], ['0', '0']], a: 0,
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
      happens: ['Bij Halen neemt het opdrachtregister het getal over dat op de plek van de teller staat, en telt de teller één verder. Bij Doen gebeurt er nu nog niets: dat bouw je in de volgende lessen. Halen, Doen, Halen, Doen: zo loopt je computer zijn programma af.', 'At Fetch the instruction register takes over the number at the place of the counter, and the counter moves one on. At Do nothing happens yet: you build that in the next lessons. Fetch, Do, Fetch, Do: that is how your computer walks through its program.'],
      plan: [['Laat de teller alleen bij Halen tellen.', 'Let the counter count only at Fetch.'], ['Zet het vakje Fase en het opdrachtregister op bord 3.', 'Put the Phase box and the instruction register on board 3.'], ['Verbind de bus met het opdrachtregister.', 'Connect the bus to the instruction register.'], ['Schrijf een paar opdrachten en tik ze langs.', 'Write a few instructions and tick past them.']],
      learn: ['Je ziet hoe elke computer werkt: opdracht halen, opdracht doen, steeds opnieuw. Dat heet de opdrachtcyclus. Je leert ook waarom de opdracht in een eigen register komt.', 'You see how every computer works: fetch an instruction, do it, again and again. That is called the instruction cycle. You also learn why the instruction goes into a register of its own.'],
    },
    tryText: ['Zet Teller op 0 en schrijf 17 op plek 0 en 34 op plek 1. Zet Teller op 1 en druk op Terug. Druk vier keer op Stap en kijk naar de groene lampjes en naar Halen en Doen.', 'Set Counter to 0 and write 17 to place 0 and 34 to place 1. Set Counter to 1 and press Back. Press Step four times and watch the green lights and Fetch and Do.'],
    predict: {
      q: ['Het lampje Halen brandt en de teller staat op 2. Je drukt één keer op Stap. Waar staat de teller daarna?', 'The Fetch light is on and the counter is at 2. You press Step once. Where is the counter after that?'],
      opts: [['Op 3, en Doen brandt', 'At 3, and Do is on'], ['Op 2, en Doen brandt', 'At 2, and Do is on'], ['Op 4, en Halen brandt', 'At 4, and Fetch is on']], a: 0,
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
