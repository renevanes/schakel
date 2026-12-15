/**
 * De rekenregels achter de proefjes van Hoe AI werkt. Geen DOM; draait ook in de tests.
 * De compiler en de AI-controle maken echte programma's voor de computer van Schakel (cpu8.ts).
 */
import type { Words } from './content/pc-lessen';
import { run } from './cpu8';
import { makeNet, predict, rng, train, type Net, type Sample } from './ai-nn';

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
  { what: ['Een computer voert een programma uit dat iemand schreef', 'A computer runs a program that someone wrote'], yes: true },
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

/* ---------- De dichtstbijzijnde buur ---------- */
/** Fruit op een kaart: x is hoe zwaar, y hoe langwerpig (0 tot 9 en 0 tot 7). 0 = appel, 1 = peer. */
export const FRUIT: { x: number; y: number; c: 0 | 1 }[] = [
  { x: 1, y: 1, c: 0 }, { x: 2, y: 2, c: 0 }, { x: 1, y: 3, c: 0 }, { x: 3, y: 1, c: 0 }, { x: 2, y: 0, c: 0 }, { x: 3, y: 3, c: 0 },
  { x: 6, y: 5, c: 1 }, { x: 7, y: 6, c: 1 }, { x: 8, y: 4, c: 1 }, { x: 6, y: 7, c: 1 }, { x: 7, y: 4, c: 1 }, { x: 8, y: 6, c: 1 },
  { x: 6, y: 4, c: 0 },
];
export const FRUIT_NAMES: Words[] = [['appel', 'apple'], ['peer', 'pear']];
export const FRUIT_MAX: [number, number] = [9, 7];
export const FRUIT_START: [number, number] = [4, 6];
/** De k dichtstbijzijnde voorbeelden (bij gelijke afstand het eerste) en wat de meerderheid zegt. */
export function knn(x: number, y: number, k: number): { near: number[]; vote: 0 | 1 } {
  const near = FRUIT.map((_, i) => i).sort((a, b) => Math.hypot(FRUIT[a].x - x, FRUIT[a].y - y) - Math.hypot(FRUIT[b].x - x, FRUIT[b].y - y) || a - b).slice(0, k);
  const pears = near.filter((i) => FRUIT[i].c === 1).length;
  return { near, vote: pears * 2 > k ? 1 : 0 };
}
export const knnDiffers = (x: number, y: number): boolean => knn(x, y, 1).vote !== knn(x, y, 5).vote;

/* ---------- Een beslisboom ---------- */
export type Kind = 0 | 1 | 2;
export const KINDS: Words[] = [['vogel', 'bird'], ['vis', 'fish'], ['zoogdier', 'mammal']];
export const QUESTIONS: Words[] = [['Kan het vliegen?', 'Can it fly?'], ['Kan het zwemmen?', 'Can it swim?'], ['Heeft het veren?', 'Does it have feathers?'], ['Heeft het vacht?', 'Does it have fur?']];
/** Acht dieren met antwoorden op de vier vragen (vliegen, zwemmen, veren, vacht) en hun soort. */
export const ANIMALS: { w: Words; a: [number, number, number, number]; kind: Kind }[] = [
  { w: ['mus', 'sparrow'], a: [1, 0, 1, 0], kind: 0 }, { w: ['eend', 'duck'], a: [1, 1, 1, 0], kind: 0 }, { w: ['pinguïn', 'penguin'], a: [0, 1, 1, 0], kind: 0 },
  { w: ['zalm', 'salmon'], a: [0, 1, 0, 0], kind: 1 }, { w: ['goudvis', 'goldfish'], a: [0, 1, 0, 0], kind: 1 },
  { w: ['hond', 'dog'], a: [0, 0, 0, 1], kind: 2 }, { w: ['kat', 'cat'], a: [0, 0, 0, 1], kind: 2 }, { w: ['vleermuis', 'bat'], a: [1, 0, 0, 1], kind: 2 },
];
/** Een boom: een vraag bovenaan, en per tak nog een vraag of −1 (geen vraag). Elk blad zegt de soort die er het meest in zit. */
export type Tree = [number, number, number];
export const TREE_START: Tree = [0, -1, -1];
const majorityKind = (ids: number[]): Kind => ([0, 1, 2] as Kind[]).reduce((best, k) => (ids.filter((i) => ANIMALS[i].kind === k).length > ids.filter((i) => ANIMALS[i].kind === best).length ? k : best), 0 as Kind);
export function treeLeaves(tree: Tree): { path: string; ids: number[]; says: Kind }[] {
  const all = ANIMALS.map((_, i) => i), out: { path: string; ids: number[]; says: Kind }[] = [];
  ([1, 0] as const).forEach((yes, side) => {
    const ids = all.filter((i) => ANIMALS[i].a[tree[0]] === yes), q = tree[1 + side];
    if (q < 0 || !ids.length) out.push({ path: yes ? 'j' : 'n', ids, says: majorityKind(ids) });
    else ([1, 0] as const).forEach((y2) => { const sub = ids.filter((i) => ANIMALS[i].a[q] === y2); out.push({ path: (yes ? 'j' : 'n') + (y2 ? 'j' : 'n'), ids: sub, says: majorityKind(sub) }); });
  });
  return out;
}
export const treeScore = (tree: Tree): number => treeLeaves(tree).reduce((s, l) => s + l.ids.filter((i) => ANIMALS[i].kind === l.says).length, 0);

/* ---------- Een filter dat schuift ---------- */
/** Een plaatje van 8 bij 8: een huisje. 1 is licht. */
export const HOUSE = ['00011000', '00111100', '01111110', '11111111', '01000010', '01011010', '01011010', '01111110'].map((r) => [...r].map(Number));
export const FILTERS: { w: Words; k: number[][] }[] = [
  { w: ['Staande rand', 'Upright edge'], k: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]] },
  { w: ['Liggende rand', 'Lying edge'], k: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]] },
];
/** De filter met zijn linkerbovenhoek op rij r, kolom c: negen keer pixel × gewicht, opgeteld. */
export const convAt = (img: number[][], k: number[][], r: number, c: number): number => k.reduce((s, row, i) => s + row.reduce((t, v, j) => t + v * img[r + i][c + j], 0), 0);
export const CONV_SIZE = 6;
export const convMap = (img: number[][], k: number[][]): number[][] => Array.from({ length: CONV_SIZE }, (_, r) => Array.from({ length: CONV_SIZE }, (_, c) => convAt(img, k, r, c)));

/* ---------- Een cijferherkenner ---------- */
const DIGIT_ROWS = [
  ['.###.', '#...#', '#...#', '#...#', '.###.'], ['..#..', '.##..', '..#..', '..#..', '.###.'], ['.###.', '#...#', '..##.', '.#...', '#####'],
  ['####.', '....#', '.###.', '....#', '####.'], ['#..#.', '#..#.', '#####', '...#.', '...#.'], ['#####', '#....', '####.', '....#', '####.'],
  ['.###.', '#....', '####.', '#...#', '.###.'], ['#####', '...#.', '..#..', '.#...', '.#...'], ['.###.', '#...#', '.###.', '#...#', '.###.'],
  ['.###.', '#...#', '.####', '....#', '.###.'],
];
/** De tien cijfers als 25 puntjes, rij voor rij. */
export const DIGITS: number[][] = DIGIT_ROWS.map((rows) => rows.join('').split('').map((c) => (c === '#' ? 1 : 0)));
/** Oefenvoorbeelden: elk cijfer zoals het is, plus vier keer met één puntje omgedraaid. */
export function digitSamples(seed = 5): Sample[] {
  const r = rng(seed), out: Sample[] = [];
  DIGITS.forEach((d, k) => {
    const t = Array.from({ length: 10 }, (_, i) => (i === k ? 1 : 0));
    out.push({ x: d, t });
    for (let n = 0; n < 4; n++) { const x = [...d], i = Math.floor(r() * 25); x[i] = 1 - x[i]; out.push({ x, t }); }
  });
  return out;
}
export const DIGIT_NET_SIZES = [25, 12, 10];
/** Het getrainde netwerk: 25 ingangen, 12 verborgen neuronen, 10 uitgangen. */
export function digitNet(rounds = 400): Net { return train(makeNet(DIGIT_NET_SIZES, ['sigmoid', 'sigmoid'], 11), digitSamples(), 1.5, rounds); }
export const digitGuess = (n: Net, x: number[]): { best: number; p: number[] } => { const y = predict(n, x), s = y.reduce((a, b) => a + b, 0) || 1; const p = y.map((v) => v / s); return { best: p.indexOf(Math.max(...p)), p }; };
/** Leer bij van één nieuwe tekening, samen met de oude voorbeelden. */
export const digitTeach = (n: Net, x: number[], k: number, rounds = 60): Net => train(n, [...digitSamples(), ...Array.from({ length: 5 }, () => ({ x, t: Array.from({ length: 10 }, (_, i) => (i === k ? 1 : 0)) }))], 1.5, rounds);

/* ---------- Leren met beloning ---------- */
/** Een doolhof van 5 bij 5: # is een muur, S de start, B de batterij. */
export const MAZE = ['S..#.', '.#...', '.#.#.', '...#.', '##..B'];
export const MAZE_ACTIONS: [number, number][] = [[-1, 0], [0, 1], [1, 0], [0, -1]];
const mazeAt = (r: number, c: number): string => (r < 0 || c < 0 || r > 4 || c > 4 ? '#' : MAZE[r][c]);
export const mazeFind = (ch: string): number => { const i = MAZE.join('').indexOf(ch); return i; };
export function mazeMove(s: number, a: number): { s: number; reward: number; end: boolean } {
  const r = Math.floor(s / 5) + MAZE_ACTIONS[a][0], c = (s % 5) + MAZE_ACTIONS[a][1];
  if (mazeAt(r, c) === '#') return { s, reward: -1, end: false };
  const n = r * 5 + c;
  return mazeAt(r, c) === 'B' ? { s: n, reward: 10, end: true } : { s: n, reward: -0.1, end: false };
}
export interface QState { q: number[][]; episodes: number; lastSteps: number; seed: number }
export const Q_START = (): QState => ({ q: Array.from({ length: 25 }, () => [0, 0, 0, 0]), episodes: 0, lastSteps: 0, seed: 1 });
/** Eén keer proberen: van de start tot de batterij (of 100 stappen), met af en toe een gok (ε = 0,2). */
export function qEpisode(st: QState, alpha = 0.5, gamma = 0.9, eps = 0.2): QState {
  const r = rng(st.seed * 7919), q = st.q.map((x) => [...x]);
  let s = mazeFind('S'), steps = 0;
  while (steps < 100) {
    const best = q[s].indexOf(Math.max(...q[s])), a = r() < eps ? Math.floor(r() * 4) : best;
    const m = mazeMove(s, a);
    q[s][a] += alpha * (m.reward + (m.end ? 0 : gamma * Math.max(...q[m.s])) - q[s][a]);
    s = m.s; steps++;
    if (m.end) break;
  }
  return { q, episodes: st.episodes + 1, lastSteps: steps, seed: st.seed + 1 };
}
/** De weg als het robotje steeds de beste keuze uit zijn tabel neemt. */
export function qPath(q: number[][]): number[] {
  let s = mazeFind('S');
  const path = [s];
  for (let i = 0; i < 30 && MAZE.join('')[s] !== 'B'; i++) { const m = mazeMove(s, q[s].indexOf(Math.max(...q[s]))); if (m.s === s) break; s = m.s; path.push(s); }
  return path;
}
/** De kortste weg, met zoeken in de breedte. */
export function mazeShortest(): number {
  const start = mazeFind('S'), dist = new Map([[start, 0]]), todo = [start];
  while (todo.length) { const s = todo.shift()!; for (let a = 0; a < 4; a++) { const m = mazeMove(s, a); if (!dist.has(m.s)) { dist.set(m.s, dist.get(s)! + 1); todo.push(m.s); } } }
  return dist.get(mazeFind('B'))!;
}

/* ---------- Plaatjes maken uit ruis ---------- */
export const SHAPES_8: { w: Words; img: number[][] }[] = [
  { w: ['hartje', 'heart'], img: ['00000000', '01100110', '11111111', '11111111', '01111110', '00111100', '00011000', '00000000'].map((r) => [...r].map(Number)) },
  { w: ['huisje', 'house'], img: HOUSE },
  { w: ['smiley', 'smiley'], img: ['00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100'].map((r) => [...r].map(Number)) },
];
export const NOISE_STEPS = 10;
/** Stap k van 0 (pure ruis) tot NOISE_STEPS (het plaatje): elke stap haalt een deel van de ruis weg. */
export function denoise(shape: number, k: number, seed: number): number[][] {
  const r = rng(seed * 104729 + 3), img = SHAPES_8[shape].img, a = k / NOISE_STEPS;
  return img.map((row) => row.map((v) => { const n = r(); return Math.max(0, Math.min(1, a * v + (1 - a) * n)); }));
}

/* ---------- Hoe groot is een model? ---------- */
export const MODEL_SIZES: { w: Words; params: number; year: number | null }[] = [
  { w: ['Jouw neuron op het prikbord', 'Your neuron on the board'], params: 3, year: null },
  { w: ['De cijferherkenner uit dit pad', 'The digit recogniser from this path'], params: 25 * 12 + 12 + 12 * 10 + 10, year: null },
  { w: ['GPT-2, een taalmodel uit 2019', 'GPT-2, a language model from 2019'], params: 1.5e9, year: 2019 },
  { w: ['Llama 3.1, een groot open taalmodel uit 2024', 'Llama 3.1, a big open language model from 2024'], params: 405e9, year: 2024 },
];
/** Opslag bij 2 bytes per gewicht, en sommen per woord (2 per gewicht). */
export const modelBytes = (p: number): number => p * 2;
export const modelSums = (p: number): number => p * 2;

/* ---------- Eindproject: train je eigen netwerk ---------- */
/** Eén tekening van 5 bij 5 als getal van 25 bits, met de soort en of hij bij de toets hoort. */
export interface ProjExample { px: number; c: number; test: boolean }
export interface Project { names: string[]; ex: ProjExample[] }
export const PROJ_KINDS = 3, PROJ_MIN_TRAIN = 3, PROJ_MIN_TEST = 1;
export const PROJ_HIDDEN = [0, 4, 8, 16], PROJ_RATES = [0.1, 0.5, 1.5, 5], PROJ_ROUNDS = [50, 200, 800];
export const PROJ_NAMES: Words[] = [['kruis', 'cross'], ['rondje', 'circle'], ['streep', 'line']];
export const pxToGrid = (px: number): number[] => Array.from({ length: 25 }, (_, i) => (px >> i) & 1);
export const gridToPx = (g: number[]): number => g.reduce((s, v, i) => s | ((v ? 1 : 0) << i), 0);
/** Hoeveel oefen- en toetsvoorbeelden elke soort heeft. */
export const projCounts = (p: Project): { train: number; test: number }[] => Array.from({ length: PROJ_KINDS }, (_, c) => ({ train: p.ex.filter((e) => e.c === c && !e.test).length, test: p.ex.filter((e) => e.c === c && e.test).length }));
export const projReady = (p: Project): boolean => projCounts(p).every((n) => n.train >= PROJ_MIN_TRAIN && n.test >= PROJ_MIN_TEST);
const projSamples = (p: Project, test: boolean): Sample[] => p.ex.filter((e) => e.test === test).map((e) => ({ x: pxToGrid(e.px), t: Array.from({ length: PROJ_KINDS }, (_, i) => (i === e.c ? 1 : 0)) }));
/** Train een netwerk op de oefenvoorbeelden: zonder verborgen laag (hidden 0) of met één. */
export function projTrain(p: Project, hidden: number, rate: number, rounds: number): Net {
  const sizes = hidden ? [25, hidden, PROJ_KINDS] : [25, PROJ_KINDS];
  return train(makeNet(sizes, sizes.slice(1).map(() => 'sigmoid' as const), 7), projSamples(p, false), rate, rounds);
}
export const projGuess = (n: Net, x: number[]): number => { const y = predict(n, x); return y.indexOf(Math.max(...y)); };
/** Hoeveel voorbeelden het netwerk goed heeft, apart voor oefenen en toetsen. */
export function projScore(n: Net, p: Project): { train: [number, number]; test: [number, number] } {
  const score = (test: boolean): [number, number] => { const xs = p.ex.filter((e) => e.test === test); return [xs.filter((e) => projGuess(n, pxToGrid(e.px)) === e.c).length, xs.length]; };
  return { train: score(false), test: score(true) };
}
/** Een project als korte tekst voor in een link, en weer terug. Een kapotte tekst geeft undefined. */
export const projEncode = (p: Project): string => p.names.map((x) => encodeURIComponent(x.slice(0, 16))).join(',') + '/' + p.ex.map((e) => e.c + (e.test ? 't' : 'o') + e.px.toString(36)).join('.');
export function projDecode(s: string): Project | undefined {
  const [n, list = ''] = s.split('/');
  try {
    const names = n.split(',').map((x) => decodeURIComponent(x).slice(0, 16));
    if (names.length !== PROJ_KINDS) return undefined;
    const ex = list ? list.split('.').map((x) => ({ c: +x[0], test: x[1] === 't', px: parseInt(x.slice(2), 36) })) : [];
    if (ex.some((e) => !(e.c >= 0 && e.c < PROJ_KINDS) || !(e.px >= 0 && e.px < 2 ** 25))) return undefined;
    return { names, ex: ex.slice(0, 120) };
  } catch { return undefined; }
}
