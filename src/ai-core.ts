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

/* ---------- Wat is AI eigenlijk? ---------- */
/** Regels van een mens (true) of geleerd uit voorbeelden (false). */
export const RULE_OR_LEARNED: { what: Words; yes: boolean }[] = [
  { what: ['Een rekenmachine telt 30 en 12 op', 'A calculator adds 30 and 12'], yes: true },
  { what: ['Je telefoon herkent je gezicht', 'Your phone recognises your face'], yes: false },
  { what: ['Een wekker gaat om 7 uur af', 'An alarm clock goes off at 7 o’clock'], yes: true },
  { what: ['Een app zegt welke vogel je hoort zingen', 'An app tells you which bird you hear singing'], yes: false },
  { what: ['Jouw computer van Schakel voert je programma uit', 'Your computer of Schakel runs your program'], yes: true },
  { what: ['Een spamfilter leert van mails die jij als spam aanwijst', 'A spam filter learns from emails you mark as spam'], yes: false },
  { what: ['Een stoplicht springt elke 30 seconden op groen', 'A traffic light turns green every 30 seconds'], yes: true },
  { what: ['Een chatbot schrijft een gedichtje over je kat', 'A chatbot writes a little poem about your cat'], yes: false },
];

/* ---------- Lagen van neuronen ---------- */
export const INPUTS2: [number, number][] = [[0, 0], [0, 1], [1, 0], [1, 1]];
export const xor = (x: number[]): boolean => x[0] + x[1] === 1;
/** De gewichten liggen vast: neuron 1 telt de ingangen op, neuron 2 trekt ze eraf, de uitgang telt neuron 1 en 2 op. Jij kiest de drie drempels. */
export const LAYER_W = { a: [1, 1], b: [-1, -1], out: [1, 1] } as const;
export const LAYER_START: [number, number, number] = [2, 0, 2];
export const LAYER_MIN = -2, LAYER_MAX = 3;
export function layerNet(x: number[], th: readonly number[]): { a: boolean; b: boolean; out: boolean } {
  const a = fires(x, [...LAYER_W.a], th[0]), b = fires(x, [...LAYER_W.b], th[1]);
  return { a, b, out: fires([+a, +b], [...LAYER_W.out], th[2]) };
}
export const isXor = (th: readonly number[]): boolean => INPUTS2.every((x) => layerNet(x, th).out === xor(x));
/** Kan één neuron met gewichten en drempel tussen -r en r een ANDERS zijn? (Nee.) */
export function oneNeuronXor(r = 4): boolean {
  for (let w0 = -r; w0 <= r; w0++) for (let w1 = -r; w1 <= r; w1++) for (let th = -r; th <= r; th++)
    if (INPUTS2.every((x) => fires(x, [w0, w1], th) === xor(x))) return true;
  return false;
}

/* ---------- Plaatjes herkennen ---------- */
/** Een raster van 3 bij 3 puntjes, rij voor rij. Elk neuron zoekt een streep: plus op de streep, min ernaast. */
export type Shape = 'staand' | 'liggend' | 'schuin';
export const SHAPES: Shape[] = ['staand', 'liggend', 'schuin'];
const LINES: Record<Shape, number[]> = { staand: [1, 4, 7], liggend: [3, 4, 5], schuin: [0, 4, 8] };
export const PIXEL_THRESHOLD = 3;
export const pixelWeights = (s: Shape): number[] => Array.from({ length: 9 }, (_, i) => (LINES[s].includes(i) ? 1 : -1));
export const pixelSum = (grid: number[], s: Shape): number => neuronSum(grid, pixelWeights(s));
export const pixelFires = (grid: number[], s: Shape): boolean => pixelSum(grid, s) >= PIXEL_THRESHOLD;
export const shapeGrid = (s: Shape): number[] => Array.from({ length: 9 }, (_, i) => (LINES[s].includes(i) ? 1 : 0));

/* ---------- Oefenen en toetsen ---------- */
/** Na elke oefenronde: hoeveel procent goed op de oefenfoto's en op nieuwe toetsfoto's. */
export const FIT_TRAIN = [42, 58, 70, 79, 86, 91, 95, 98, 100, 100];
export const FIT_TEST = [40, 55, 66, 74, 79, 77, 73, 68, 64, 61];
export const bestRound = (): number => FIT_TEST.indexOf(Math.max(...FIT_TEST)) + 1;

/* ---------- Zo wordt een chatbot gemaakt ---------- */
export const CHATBOT_STEPS: Words[] = [
  ['Heel veel tekst verzamelen', 'Collect a huge amount of text'],
  ['Leren het volgende stukje te raden (voortrainen)', 'Learn to guess the next piece (pre-training)'],
  ['Bijleren met voorbeeldgesprekken', 'Learn more from example conversations'],
  ['Mensen kiezen het betere antwoord, het model krijgt een beloning', 'People choose the better answer, the model gets a reward'],
  ['Testen op fouten en gevaarlijke antwoorden', 'Test for mistakes and dangerous answers'],
  ['Uitbrengen, en later een nieuwe versie maken', 'Release it, and make a new version later'],
];
export const CHATBOT_START = [3, 0, 5, 2, 4, 1];

/* ---------- AI en de wereld ---------- */
export const WORLD_ISSUES: Words[] = [['Vooroordeel', 'Bias'], ['Nepbeeld', 'Fake'], ['Stroom en water', 'Power and water'], ['Privacy', 'Privacy'], ['Wie is de maker?', 'Who is the maker?']];
export const WORLD_CASES: { what: Words; right: number }[] = [
  { what: ['Een AI kiest sollicitanten en leerde van oude keuzes, waarin vooral mannen werden gekozen', 'An AI picks job applicants and learned from old choices, in which mostly men were picked'], right: 0 },
  { what: ['Een filmpje waarin een bekend iemand iets zegt wat die persoon nooit zei', 'A video in which a famous person says something they never said'], right: 1 },
  { what: ['Een gebouw vol AI-computers gebruikt zoveel stroom als een kleine stad', 'A building full of AI computers uses as much power as a small town'], right: 2 },
  { what: ['Een app bewaart alles wat je in de chat typt', 'An app stores everything you type in the chat'], right: 3 },
  { what: ['Een AI tekent in de stijl van een tekenaar, die er niets voor krijgt', 'An AI draws in the style of an illustrator, who gets nothing for it'], right: 4 },
  { what: ['Gezichtsherkenning werkt slechter bij mensen die weinig in de voorbeelden zaten', 'Face recognition works worse for people who were rare in the examples'], right: 0 },
];

/* ---------- Rekenen met fouten ---------- */
/** Hoe fout is fout? Vijf punten; jij legt een lijn y = helling × x + begin. */
export const LINE_POINTS: [number, number][] = [[1, 2], [2, 4], [3, 5], [4, 8], [5, 9]];
export const LINE_START = { a: 0, b: 0 };
export const LINE_STEP = 0.5, LINE_A: [number, number] = [0, 4], LINE_B: [number, number] = [-2, 4];
export const lineLoss = (a: number, b: number): number => LINE_POINTS.reduce((s, [x, y]) => s + (a * x + b - y) ** 2, 0);
/** De kleinste fout die je met stapjes van 0,5 kunt halen. */
export function bestLineLoss(): number {
  let best = Infinity;
  for (let a = LINE_A[0]; a <= LINE_A[1]; a += LINE_STEP) for (let b = LINE_B[0]; b <= LINE_B[1]; b += LINE_STEP) best = Math.min(best, lineLoss(a, b));
  return best;
}

/** Bergafwaarts lopen: het dal van fouten f(w) = (w − 3)² + 1, met de bodem bij w = 3. */
export const VALLEY_MIN = 3, VALLEY_START = -1, VALLEY_LR = 0.25;
export const valley = (w: number): number => (w - VALLEY_MIN) ** 2 + 1;
export const valleySlope = (w: number): number => 2 * (w - VALLEY_MIN);
/** Een stapje naar links (−1) of rechts (+1), even groot als leersnelheid × helling. */
export const valleyStep = (w: number, dir: -1 | 1): number => w + dir * VALLEY_LR * Math.abs(valleySlope(w));
/** De goede kant: tegen de helling in. */
export const downhill = (w: number): -1 | 1 => (valleySlope(w) > 0 ? -1 : 1);
export const atBottom = (w: number): boolean => Math.abs(w - VALLEY_MIN) < 0.1;

/** Hoe groot zijn je stapjes? Acht stapjes met één leersnelheid, vanaf hetzelfde begin. */
export const LEARN_RATES = [0.05, 0.2, 0.45, 0.9, 1.05];
export const descend = (lr: number, steps = 8, w0 = VALLEY_START): number[] => { const out = [w0]; for (let i = 0; i < steps; i++) out.push(out[i] - lr * valleySlope(out[i])); return out; };
export type RateResult = 'traag' | 'goed' | 'schommelt' | 'ontploft';
export function rateResult(lr: number): RateResult {
  const path = descend(lr), last = path[path.length - 1];
  if (Math.abs(1 - 2 * lr) >= 1) return 'ontploft';
  if (atBottom(last)) return 'goed';
  return 1 - 2 * lr < 0 ? 'schommelt' : 'traag';
}
/** Na hoeveel stapjes je bij de bodem bent, of −1. */
export const stepsToBottom = (lr: number): number => descend(lr).findIndex(atBottom);
export const fastestRate = (): number => LEARN_RATES.filter((r) => rateResult(r) === 'goed').sort((a, b) => stepsToBottom(a) - stepsToBottom(b))[0];

/** Terugrekenen stap voor stap: x → h = w1 · x → y = w2 · h, met doel t. */
export const CHAIN = { x: 1, t: 3, w1: 0.5, w2: 2, lr: 0.05 };
export interface ChainState { w1: number; w2: number; steps: number }
export function chainCalc(c: ChainState): { h: number; y: number; loss: number; dy: number; dw2: number; dh: number; dw1: number } {
  const h = c.w1 * CHAIN.x, y = c.w2 * h, dy = 2 * (y - CHAIN.t);
  return { h, y, loss: (y - CHAIN.t) ** 2, dy, dw2: dy * h, dh: dy * c.w2, dw1: dy * c.w2 * CHAIN.x };
}
export const chainLearn = (c: ChainState): ChainState => { const g = chainCalc(c); return { w1: c.w1 - CHAIN.lr * g.dw1, w2: c.w2 - CHAIN.lr * g.dw2, steps: c.steps + 1 }; };
export const CHAIN_DONE = 0.01;

/** Rijen getallen: een laag met twee neuronen en drie ingangen. Maak de uitgang [4, 7]. */
export const MAT_W = [[1, 2, 0], [0, 1, 3]];
export const MAT_GOAL = [4, 7];
export const MAT_MAX = 3;

/* ---------- Woorden als getallen ---------- */
/** Elk woord een rij van zes getallen: mens, koninklijk, vrouw, dier, jong, blaft. Op de kaart staat het op pos. */
export interface WordVec { w: Words; v: number[]; pos: [number, number] }
export const WORD_VECS: WordVec[] = [
  { w: ['man', 'man'], v: [1, 0, 0, 0, 0, 0], pos: [30, 96] },
  { w: ['vrouw', 'woman'], v: [1, 0, 1, 0, 0, 0], pos: [30, 40] },
  { w: ['jongen', 'boy'], v: [1, 0, 0, 0, 1, 0], pos: [70, 106] },
  { w: ['meisje', 'girl'], v: [1, 0, 1, 0, 1, 0], pos: [70, 50] },
  { w: ['koning', 'king'], v: [1, 1, 0, 0, 0, 0], pos: [110, 86] },
  { w: ['koningin', 'queen'], v: [1, 1, 1, 0, 0, 0], pos: [110, 30] },
  { w: ['prins', 'prince'], v: [1, 1, 0, 0, 1, 0], pos: [150, 96] },
  { w: ['prinses', 'princess'], v: [1, 1, 1, 0, 1, 0], pos: [150, 40] },
  { w: ['kat', 'cat'], v: [0, 0, 0, 1, 0, 0], pos: [196, 40] },
  { w: ['kitten', 'kitten'], v: [0, 0, 0, 1, 1, 0], pos: [222, 56] },
  { w: ['hond', 'dog'], v: [0, 0, 0, 1, 0, 1], pos: [196, 96] },
  { w: ['puppy', 'puppy'], v: [0, 0, 0, 1, 1, 1], pos: [222, 112] },
];
export const vecDist = (a: number[], b: number[]): number => Math.sqrt(a.reduce((s, v, i) => s + (v - b[i]) ** 2, 0));
/** De woorden die het dichtst bij v liggen, zonder de woorden in skip. */
export const nearestWords = (v: number[], skip: number[] = []): number[] => WORD_VECS.map((_, i) => i).filter((i) => !skip.includes(i)).sort((a, b) => vecDist(WORD_VECS[a].v, v) - vecDist(WORD_VECS[b].v, v) || a - b);
/** a − b + c, en het woord dat daar het dichtst bij ligt. */
export function wordSum(a: number, b: number, c: number): number {
  const v = WORD_VECS[a].v.map((x, i) => x - WORD_VECS[b].v[i] + WORD_VECS[c].v[i]);
  return nearestWords(v, [a, b, c])[0];
}
export const WORD_SUM_START: [number, number, number] = [4, 1, 0];
export const WORD_SUM_GOAL = 5;

/* ---------- Aandacht ---------- */
/** Tien woorden, in beide talen op dezelfde plek: kat/cat op 1, mat op 5, hij/it op 7, moe/tired op 9. */
export const ATTN_WORDS: Words[] = [['De', 'The'], ['kat', 'cat'], ['zat', 'sat'], ['op', 'on'], ['de', 'the'], ['mat', 'mat'], ['want', 'because'], ['hij', 'it'], ['was', 'was'], ['moe', 'tired']];
/** Hoe goed woord i past bij een eerder woord j (de score vóór softmax). */
const ATTN_SCORE: Record<number, Record<number, number>> = {
  1: { 0: 1.5 }, 2: { 1: 3 }, 3: { 2: 2 }, 4: { 3: 1 }, 5: { 3: 2.5, 4: 1 }, 6: { 2: 1.5 },
  7: { 1: 4, 5: 1.5 }, 8: { 7: 3 }, 9: { 7: 3, 1: 2.5 },
};
export const softmax = (xs: number[], temp = 1): number[] => { const m = Math.max(...xs), e = xs.map((x) => Math.exp((x - m) / temp)), s = e.reduce((a, b) => a + b, 0); return e.map((x) => x / s); };
/** Hoeveel aandacht woord i geeft aan elk woord tot en met zichzelf. Samen 1. */
export const attention = (i: number): number[] => softmax(Array.from({ length: i + 1 }, (_, j) => (j === i ? 1 : ATTN_SCORE[i]?.[j] ?? 0)));
export const ATTN_GOAL = 7;

/* ---------- Het transformerblok ---------- */
/** De zin tot nu toe, en na elk blok de kansen op het volgende woord (in procenten). */
export const BLOCK_CONTEXT: Words = ['De kat zat op de …', 'The cat sat on the …'];
export const BLOCK_WORDS: Words[] = [['mat', 'mat'], ['bank', 'sofa'], ['stoel', 'chair'], ['kat', 'cat'], ['maan', 'moon']];
export const BLOCK_STAGES: { name: Words; sees: Words; p: number[] }[] = [
  { name: ['Alleen het laatste woord', 'Only the last word'], sees: ['de', 'the'], p: [20, 20, 20, 20, 20] },
  { name: ['Na blok 1', 'After block 1'], sees: ['op de: een plek', 'on the: a place'], p: [30, 30, 25, 10, 5] },
  { name: ['Na blok 2', 'After block 2'], sees: ['zat op de: iets om op te zitten', 'sat on the: something to sit on'], p: [40, 28, 27, 3, 2] },
  { name: ['Na blok 3', 'After block 3'], sees: ['de kat zat op de: waar katten graag zitten', 'the cat sat on the: where cats like to sit'], p: [62, 20, 16, 1, 1] },
];

/* ---------- Kiezen met temperatuur ---------- */
export const TEMP_CONTEXT: Words = BLOCK_CONTEXT;
export const TEMP_WORDS: Words[] = [['mat', 'mat'], ['bank', 'sofa'], ['stoel', 'chair'], ['vensterbank', 'windowsill'], ['maan', 'moon']];
/** De ruwe scores van het model (logits). */
export const TEMP_LOGITS = [3, 2, 1.5, 1, -1];
export const TEMPS = [0.1, 0.5, 1, 1.5, 2.5];
/** Vijf keer kiezen met temperatuur t, met een vaste rij toevalsgetallen per ronde. */
export function sampleWords(t: number, round: number, n = 5): number[] {
  const p = softmax(TEMP_LOGITS, t);
  let a = (round * 2654435761 + Math.round(t * 1000)) >>> 0;
  const r = (): number => { a = (Math.imul(a ^ (a >>> 15), 2246822519) + 0x9e3779b9) >>> 0; return a / 4294967296; };
  return Array.from({ length: n }, () => { let x = r(), k = 0; while (k < p.length - 1 && x >= p[k]) { x -= p[k]; k++; } return k; });
}

/* ---------- Geheugen en verzinnen ---------- */
/** Een kort verhaal; daarna de vraag. Het model ziet alleen de laatste woorden die in zijn venster passen. */
export const STORY: Words = ['Mijn kat heet Bram. Hij is oranje en slaapt graag. Gisteren lag hij de hele dag in de zon op het dak van de schuur.', 'My cat is called Bram. He is orange and likes to sleep. Yesterday he lay in the sun on the roof of the shed all day.'];
export const STORY_QUESTION: Words = ['Hoe heet de kat?', 'What is the cat called?'];
export const STORY_NAME = 'Bram', STORY_GUESS = 'Pluis';
export const storyWords = (s: string): string[] => s.split(/\s+/).filter(Boolean);
/** Wat het model antwoordt met een venster van n woorden (verhaal plus vraag). */
export function windowAnswer(story: string, question: string, n: number): { seen: number; answer: string; right: boolean } {
  const all = [...storyWords(story), ...storyWords(question)], seen = Math.max(0, all.length - n);
  const right = all.slice(seen).some((x) => x.replace(/[.,]/g, '') === STORY_NAME);
  return { seen, answer: right ? STORY_NAME : STORY_GUESS, right };
}
export const WINDOWS = [8, 16, 24, 32];
