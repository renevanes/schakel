/**
 * Tekeningen bij de deep dive van Hoe AI werkt (content/ai-diep/): één per uitlegkaart, met de getallen van het voorbeeld.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const n = (s: string): string => (lang === 'en' ? s.replace(/(\d),(\d)/g, '$1.$2') : s);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const dot = (x: number, y: number, r = 4, cls = 'dot'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const ring = (cx: number, cy: number, rx: number, ry: number): string => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" class="w fine" fill="none"/>';
const curve = (f: (v: number) => number, x0: number, x1: number, X: (v: number) => number, Y: (v: number) => number, cls = 'w hot'): string => {
  let d = '';
  for (let v = x0; v <= x1 + 1e-9; v += (x1 - x0) / 40) d += (d ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(v).toFixed(1);
  return line(d, cls);
};
const zig = (pts: [number, number][], cls = 'w hot'): string => line('M' + pts.map(([x, y]) => x + ' ' + y).join('L'), cls);
const bars = (x: number, base: number, hs: number[], w = 14, gap = 4, hl: number[] = []): string =>
  hs.map((h, i) => '<rect x="' + (x + i * (w + gap)) + '" y="' + (base - h) + '" width="' + w + '" height="' + h + '" rx="2" class="bar ' + (hl.includes(i) ? 'strong' : 'weak') + '"/>').join('');
const nd = (x: number, y: number, cls = 'neuron', r = 9): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Het smalle dal van boven: ringen rond (120, 60). */
const ravine = (): string => ring(120, 60, 100, 14) + ring(120, 60, 66, 9) + ring(120, 60, 32, 5) + dot(120, 60, 3);

export const AI_DIEP_ART: Record<string, Art[]> = {
  'ai-vak-slimmer-bergaf': [
    [['Het dal van boven: in de richting van a lang en vlak, in de richting van b kort en steil.', 'The valley from above: long and flat in the direction of a, short and steep in the direction of b.'],
      ravine() + arrow(30, 104, 210, 104) + tx(120, 116, L('a: vlak', 'a: flat'), 'mid tiny') + arrow(228, 100, 228, 20) + tx(212, 14, L('b: steil', 'b: steep'), 'mid tiny hot') + dot(220, 46, 5, 'dot') + tx(196, 40, n('(5, 1)'), 'mid tiny')],
    [['Gewoon bergaf: b zigzagt, a komt nauwelijks vooruit.', 'Plain downhill: b zigzags, a hardly makes progress.'],
      ravine() + zig([[220, 46], [214, 74], [208, 48], [203, 72], [198, 50], [194, 70], [190, 52]]) + tx(120, 104, n('a × 0,99 per stap'), 'mid small') + tx(120, 118, L('na 60 stappen: a = 2,7', 'after 60 steps: a = 2.7').replace('2,7', n('2,7')), 'mid tiny hot')],
    [['Met vaart telt de beweging op: de stappen in de vlakke richting worden groter.', 'With speed the movement adds up: the steps in the flat direction get bigger.'],
      ravine() + zig([[220, 46], [210, 70], [190, 52], [165, 66], [140, 56], [124, 61]]) + tx(120, 104, n('v ← 0,9 × v + helling').replace('helling', L('helling', 'slope')), 'mid small') + tx(120, 118, L('vlak: tot 10 × zo groot', 'flat: up to 10 × as big'), 'mid tiny hot')],
    [['Adam deelt elke stap door hoe steil het daar meestal is: a en b zetten even grote stappen.', 'Adam divides each step by how steep it usually is there: a and b take equally big steps.'],
      box(20, 20, 90, 34) + tx(65, 34, L('a: helling 1', 'a: slope 1'), 'mid tiny') + tx(65, 48, '1 ÷ 1 = 1', 'mid tiny hot') + box(130, 20, 90, 34) + tx(175, 34, L('b: helling 100', 'b: slope 100'), 'mid tiny') + tx(175, 48, '100 ÷ 100 = 1', 'mid tiny hot') +
      tx(120, 84, n('stap ≈ η × m ÷ √v'), 'mid small') + tx(120, 104, L('elk gewicht een eigen maat', 'each weight its own measure'), 'mid tiny')],
    [['Per gewicht bewaart Adam twee extra getallen: drie keer zo veel als het model zelf.', 'Per weight Adam stores two extra numbers: three times as much as the model itself.'],
      box(20, 30, 60, 50, 'lamp on') + tx(50, 59, L('gewicht', 'weight'), 'mid tiny') + box(90, 30, 60, 50) + tx(120, 59, L('vaart m', 'speed m'), 'mid tiny') + box(160, 30, 60, 50) + tx(190, 59, L('kwadraat v', 'square v'), 'mid tiny') +
      tx(120, 104, n('1 miljard → nog 2 miljard').replace('miljard', L('miljard', 'billion')).replace('miljard', L('miljard', 'billion')), 'mid small')],
    [['Na 60 stappen: gewoon bergaf is nog ver weg, vaart en Adam zijn bijna beneden.', 'After 60 steps: plain downhill is still far away, speed and Adam are almost at the bottom.'],
      bars(48, 96, [70, 8, 6], 34, 22, [1, 2]) + tx(65, 110, L('gewoon', 'plain'), 'mid tiny') + tx(121, 110, L('vaart', 'speed'), 'mid tiny') + tx(177, 110, 'Adam', 'mid tiny') +
      tx(65, 20, n('0,75'), 'mid tiny') + tx(121, 82, n('0,009'), 'mid tiny hot') + tx(177, 84, n('0,006'), 'mid tiny hot')],
  ],
  'ai-vak-leren-in-porties': [
    [['De helling van een portie van 32 voorbeelden is een schatting van de echte helling.', 'The slope of a portion of 32 examples is an estimate of the real slope.'],
      Array.from({ length: 40 }, (_, i) => dot(14 + (i % 10) * 12, 20 + Math.floor(i / 10) * 14, 3, i % 7 === 2 || i % 9 === 4 ? 'dot' : 'w fine')).join('') + arrow(140, 40, 170, 40) + box(172, 24, 56, 34, 'lamp on') + tx(200, 45, '32', 'mid small') + tx(120, 100, L('portie = schatting', 'portion = estimate'), 'mid small')],
    [['1200 voorbeelden in porties van 32: 38 stappen voor één ronde.', '1200 examples in portions of 32: 38 steps for one round.'],
      Array.from({ length: 12 }, (_, i) => box(12 + i * 18, 34, 15, 30, i === 11 ? 'paper' : 'lamp on')).join('') + tx(120, 24, '1200 ÷ 32 = 37,5 → 38'.replace('37,5', n('37,5')), 'mid small') + tx(120, 84, L('de laatste portie is kleiner', 'the last portion is smaller'), 'mid tiny') + tx(120, 104, L('dan schudden en opnieuw', 'then shuffle and again'), 'mid tiny hot')],
    [['Hoe groter de portie, hoe minder ruis: met de wortel van de grootte.', 'The bigger the portion, the less noise: with the square root of the size.'],
      curve((b) => 1 / Math.sqrt(b), 1, 64, (b) => 20 + b * 3.1, (r) => 100 - r * 80) + line('M20 100H222', 'w fine') + tx(20, 112, '1', 'mid tiny') + tx(119, 112, '32', 'mid tiny') + tx(218, 112, '64', 'mid tiny') + dot(119, 86, 4) + tx(150, 78, n('0,18'), 'mid tiny hot') + tx(60, 16, L('ruis', 'noise'), 'mid tiny')],
    [['Een smalle kuil past alleen bij de oefenvoorbeelden; een breed dal werkt ook bij nieuwe.', 'A narrow pit only fits the practice examples; a wide valley also works on new ones.'],
      curve((v) => (v < 0 ? 60 - 50 * Math.exp(-((v + 1) ** 2) * 20) : 60 - 40 * Math.exp(-((v - 1.1) ** 2) * 1.5)), -2, 2.6, (v) => 120 + v * 42, (y) => y + 20) + tx(78, 104, L('smal', 'narrow'), 'mid tiny hot') + tx(166, 104, L('breed', 'wide'), 'mid tiny') + dot(166, 41, 5)],
    [['Met 32 voorbeelden tegelijk wordt het rekenen tabel keer tabel: één keer de gewichten ophalen.', 'With 32 examples at once the calculation becomes table times table: fetching the weights once.'],
      box(14, 30, 50, 60, 'chip') + tx(39, 64, 'W', 'mid small chiptx') + Array.from({ length: 4 }, (_, i) => arrow(66, 60, 120, 24 + i * 24) + box(122, 14 + i * 24, 96, 18) + tx(170, 27 + i * 24, L('voorbeeld ', 'example ') + (i + 1), 'mid tiny')).join('') + tx(170, 116, '… 32', 'mid tiny hot')],
    [['Een groot taalmodel leert met ongeveer 4 miljoen stukjes tekst per stap.', 'A large language model learns with about 4 million pieces of text per step.'],
      box(20, 26, 200, 30) + tx(120, 45, n('1000 × 4096 ≈ 4 miljoen').replace('miljoen', L('miljoen', 'million')), 'mid small') + tx(120, 80, n('15 biljoen ÷ 4 miljoen').replace('biljoen', L('biljoen', 'trillion')).replace('miljoen', L('miljoen', 'million')), 'mid tiny') + tx(120, 100, n('≈ 3,75 miljoen stappen').replace('miljoen stappen', L('miljoen stappen', 'million steps')), 'mid tiny hot')],
  ],
  'ai-vak-overleren-tegengaan': [
    [['Een kromme met acht gewichten gaat door alle acht punten, maar maakt wilde bochten ertussen.', 'A curve with eight weights goes through all eight points, but makes wild bends in between.'],
      line('M10 60H230', 'w fine') + zig([[18, 64], [40, 20], [60, 100], [82, 50], [106, 98], [128, 22], [150, 110], [172, 16], [196, 74], [222, 30]]) + [[30, 64], [56, 100], [82, 90], [108, 67], [134, 56], [160, 24], [186, 35], [212, 37]].map(([x, y]) => dot(x, y, 3.5)).join('')],
    [['Met een strafje op grote gewichten wordt de kromme rustig en volgt hij de golf.', 'With a penalty on large weights the curve becomes calm and follows the wave.'],
      line('M10 60H230', 'w fine') + curve((x) => Math.sin(Math.PI * x) * 0.8, -1, 1, (x) => 120 + x * 105, (y) => 60 - y * 45) + [[-0.9, -0.1], [-0.65, -0.91], [-0.4, -0.66], [-0.15, -0.16], [0.1, 0.1], [0.35, 0.81], [0.6, 0.56], [0.85, 0.51]].map(([x, y]) => dot(120 + x * 105, 60 - y * 45, 3.5)).join('') + tx(200, 112, n('λ = 0,01'), 'mid tiny hot')],
    [['Dropout zet bij elke stap een willekeurig deel van de neuronen even uit.', 'Dropout switches off a random part of the neurons at every step.'],
      [0, 1, 2, 3, 4].map((i) => nd(60, 16 + i * 22, i === 1 || i === 4 ? 'w fine' : 'neuron')).join('') + [0, 1, 2, 3, 4].map((i) => nd(180, 16 + i * 22, i === 2 ? 'w fine' : 'neuron')).join('') +
      line('M69 16L171 60M69 60L171 16M69 82L171 104M69 38L171 82', 'w fine') + tx(60, 118, L('stap 1', 'step 1'), 'mid tiny') + tx(180, 118, L('stap 2', 'step 2'), 'mid tiny') + tx(120, 10, '× 1,25'.replace('1,25', n('1,25')), 'mid tiny hot')],
    [['Uit één foto maak je er meer: gedraaid, gespiegeld, lichter of uitgeknipt.', 'From one photo you make more: rotated, mirrored, lighter or cropped.'],
      box(14, 36, 40, 40, 'lamp on') + tx(34, 60, L('kat', 'cat'), 'mid tiny') + arrow(58, 56, 76, 56) +
      '<g transform="rotate(-12 100 56)">' + box(80, 36, 40, 40) + tx(100, 60, L('kat', 'cat'), 'mid tiny') + '</g>' + box(130, 36, 40, 40) + tx(150, 60, L('tak', 'tac'), 'mid tiny') + box(180, 40, 32, 32, 'bar weak') + tx(196, 60, L('ka', 'ca'), 'mid tiny') +
      tx(120, 100, L('een kat blijft een kat', 'a cat stays a cat'), 'mid small')],
    [['De oefenfout blijft dalen; de fout op de aparte stapel stijgt weer. Daar stop je.', 'The practice error keeps falling; the error on the separate pile rises again. That is where you stop.'],
      line('M20 104H226M20 104V10', 'w fine') + curve((t) => 80 * Math.exp(-t / 3), 0, 10, (t) => 22 + t * 20, (y) => 100 - (80 - y), 'w') + curve((t) => 10 + 70 * Math.exp(-t / 2.5) + 2.2 * t, 0, 10, (t) => 22 + t * 20, (y) => 104 - y) +
      line('M106 14V104', 'arrow') + tx(106, 116, 'stop', 'mid tiny hot') + tx(200, 98, L('oefenen', 'practice'), 'mid tiny') + tx(196, 60, L('apart', 'separate'), 'mid tiny hot')],
    [['Te hard remmen maakt de kromme bijna recht: dan mist hij de golf helemaal.', 'Braking too hard makes the curve almost straight: then it misses the wave completely.'],
      line('M10 60H230', 'w fine') + curve((x) => x * 0.35, -1, 1, (x) => 120 + x * 105, (y) => 60 - y * 45) + curve((x) => Math.sin(Math.PI * x) * 0.8, -1, 1, (x) => 120 + x * 105, (y) => 60 - y * 45, 'w fine') + tx(60, 112, n('λ = 1'), 'mid tiny hot') + tx(180, 112, L('golf gemist', 'wave missed'), 'mid tiny')],
  ],
  'ai-vak-beginwaarden-en-normaliseren': [
    [['Per laag 2 keer groter is na 20 lagen een miljoen keer; per laag de helft is bijna niets.', 'Twice bigger per layer is a million times after 20 layers; half per layer is almost nothing.'],
      bars(20, 100, Array.from({ length: 11 }, (_, i) => Math.min(80, 2 ** i)), 8, 2) + tx(66, 114, '2 ×', 'mid tiny hot') + bars(130, 100, Array.from({ length: 11 }, (_, i) => Math.max(1, 80 / 2 ** i)), 8, 2) + tx(176, 114, '½ ×', 'mid tiny')],
    [['100 ingangen: de som groeit met √100 = 10. Beginwaarden van 0,1 houden het op 1.', '100 inputs: the sum grows with √100 = 10. Starting values of 0.1 keep it at 1.'],
      [0, 1, 2, 3, 4, 5].map((i) => nd(30, 12 + i * 18, 'neuron', 6) + line('M36 ' + (12 + i * 18) + 'L110 60', 'w fine')).join('') + nd(120, 60, 'neuron', 12) + tx(30, 116, '× 100', 'mid tiny') +
      tx(186, 40, '√100 = 10', 'mid small') + tx(186, 66, n('10 × 0,1 = 1'), 'mid small hot')],
    [['Gelijke beginwaarden geven gelijke hellingen: de neuronen blijven tweelingen.', 'Equal starting values give equal slopes: the neurons stay twins.'],
      nd(60, 34, 'neuron', 14) + tx(60, 38, n('0,1'), 'mid tiny') + nd(60, 84, 'neuron', 14) + tx(60, 88, n('0,1'), 'mid tiny') + tx(60, 114, L('altijd gelijk', 'always equal'), 'mid tiny hot') +
      nd(180, 34, 'neuron', 14) + tx(180, 38, n('0,13'), 'mid tiny') + nd(180, 84, 'neuron', 14) + tx(180, 88, n('−0,07'), 'mid tiny') + tx(180, 114, L('elk een eigen kant', 'each its own way'), 'mid tiny')],
    [['Rechtzetten: gemiddelde eraf, delen door de spreiding.', 'Straightening: subtract the mean, divide by the spread.'],
      bars(20, 90, [60, 75, 40, 70], 14, 4) + arrow(96, 60, 130, 60) + bars(140, 90, [34, 46, 14, 42], 14, 4, [0, 1, 2, 3]) + tx(120, 110, n('(x − μ) ÷ σ'), 'mid small') + tx(58, 16, L('scheef', 'skewed'), 'mid tiny') + tx(178, 16, L('rond 0, spreiding 1', 'around 0, spread 1'), 'mid tiny hot')],
    [['Een omweg telt de ingang bij de uitkomst op: uit = x + laag(x).', 'A shortcut adds the input to the output: out = x + layer(x).'],
      tx(20, 64, 'x', 'mid small') + arrow(30, 60, 90, 60) + box(92, 44, 60, 32, 'chip') + tx(122, 64, L('laag', 'layer'), 'mid tiny chiptx') + arrow(154, 60, 196, 60) + '<circle cx="204" cy="60" r="8" class="paper"/>' + tx(204, 64, '+', 'mid small') +
      line('M30 60V20H204V52', 'w hot') + tx(118, 14, L('omweg', 'shortcut'), 'mid tiny hot') + tx(204, 90, L('uit', 'out'), 'mid tiny')],
    [['Een helling van lengte 5 wordt gedeeld door 5: zelfde richting, lengte 1.', 'A slope of length 5 is divided by 5: same direction, length 1.'],
      arrow(30, 96, 150, 16) + tx(100, 40, '5', 'mid small hot') + '<circle cx="30" cy="96" r="24" class="w fine" fill="none"/>' + arrow(30, 96, 50, 83) + tx(72, 104, '1', 'mid small') + tx(180, 84, L('plafond 1', 'ceiling 1'), 'mid tiny')],
  ],
  'ai-vak-leertempo-en-instellingen': [
    [['Het leertempo loopt eerst langzaam op van 0 naar de hoogste waarde.', 'The learning rate first rises slowly from 0 to the highest value.'],
      line('M20 100H226M20 100V12', 'w fine') + line('M20 100L60 24', 'w hot') + curve((t) => Math.cos((Math.PI * t) / 2), 0, 1, (t) => 60 + t * 160, (y) => 100 - y * 76, 'w') + tx(40, 112, L('opwarmen', 'warm-up'), 'mid tiny hot') + tx(150, 112, L('afbouwen', 'wind down'), 'mid tiny')],
    [['Na het opwarmen daalt het tempo als een halve cosinus, tot bijna 0.', 'After the warm-up the rate falls like half a cosine, to almost 0.'],
      line('M20 100H226M20 100V12', 'w fine') + line('M20 100L40 24', 'w') + curve((t) => Math.cos((Math.PI * t) / 2) ** 2, 0, 1, (t) => 40 + t * 180, (y) => 100 - y * 76) + tx(130, 20, L('cosinus', 'cosine'), 'mid tiny hot') + tx(210, 92, '≈ 0', 'mid tiny')],
    [['Laat het tempo steeds groter worden: waar de fout ontploft, ligt de grens.', 'Keep making the rate bigger: where the error explodes is the limit.'],
      line('M20 100H226M20 100V12', 'w fine') + curve((v) => (v < 3.2 ? 80 - 60 * (1 / (1 + Math.exp(-(v - 1.6) * 3))) : 20 + (v - 3.2) ** 2 * 60), 0, 4.2, (v) => 22 + v * 46, (y) => 100 - y) +
      tx(40, 112, n('0,0001'), 'mid tiny') + tx(206, 112, n('1'), 'mid tiny') + line('M160 14V100', 'arrow') + tx(160, 10, L('kies hier', 'pick here'), 'mid tiny hot')],
    [['Een rooster probeert 3 leertempo’s, negen willekeurige pogingen proberen er 9.', 'A grid tries 3 learning rates, nine random attempts try 9.'],
      [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => dot(22 + i * 34, 24 + j * 34, 4))).join('') + tx(56, 114, L('rooster: 3', 'grid: 3'), 'mid tiny') +
      [[136, 30], [152, 90], [166, 54], [180, 20], [192, 76], [204, 44], [214, 96], [226, 64], [144, 64]].map(([x, y]) => dot(x, y, 4, 'dot')).join('') + tx(182, 114, L('willekeurig: 9', 'random: 9'), 'mid tiny hot')],
    [['Dezelfde instelling met drie keer ander toeval: de scores verschillen een procent.', 'The same setting with three different random seeds: the scores differ by a percent.'],
      bars(40, 96, [62, 70, 66], 30, 12) + tx(55, 110, 'seed 1', 'mid tiny') + tx(97, 110, 'seed 2', 'mid tiny') + tx(139, 110, 'seed 3', 'mid tiny') + tx(196, 50, '± 1%', 'mid small hot')],
    [['Tijdens het leren volg je de fouten: een groeiende kloof wijst op overleren.', 'During learning you follow the errors: a growing gap points to overfitting.'],
      line('M20 100H226M20 100V12', 'w fine') + curve((t) => 80 * Math.exp(-t / 3), 0, 10, (t) => 22 + t * 20, (y) => 100 - (80 - y), 'w') + curve((t) => 70 * Math.exp(-t / 3) + 4 + t * 1.2, 0, 10, (t) => 22 + t * 20, (y) => 96 - (70 - y), 'w hot') +
      tx(200, 98, L('oefenen', 'practice'), 'mid tiny') + tx(200, 58, L('apart', 'separate'), 'mid tiny hot')],
  ],
};
