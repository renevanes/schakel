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
  'ai-vak-stukjes-maken': [
    [['Letters zijn te klein, hele woorden te veel: stukjes zitten ertussenin.', 'Letters are too small, whole words too many: pieces sit in between.'],
      tx(40, 24, L('letters', 'letters'), 'mid tiny') + [..."lagen"].map((c, i) => box(14 + i * 11, 32, 10, 16) + tx(19 + i * 11, 44, c, 'mid tiny')).join('') +
      tx(120, 24, L('stukjes', 'pieces'), 'mid tiny hot') + box(96, 32, 26, 16, 'lamp on') + tx(109, 44, 'lage', 'mid tiny') + box(124, 32, 12, 16, 'lamp on') + tx(130, 44, 'n', 'mid tiny') +
      tx(196, 24, L('woorden', 'words'), 'mid tiny') + box(176, 32, 40, 16) + tx(196, 44, 'lagen', 'mid tiny') + tx(40, 74, '5', 'mid small') + tx(120, 74, '2', 'mid small hot') + tx(196, 74, '1', 'mid small') +
      tx(40, 98, L('lijst: 256', 'list: 256'), 'mid tiny') + tx(120, 98, '50 000', 'mid tiny hot') + tx(196, 98, L('miljoenen', 'millions'), 'mid tiny')],
    [['‘l a’ staat in alle vijf woorden: samen 20 keer, het vaakste paar.', '‘l a’ is in all five words: 20 times together, the most common pair.'],
      [['laag', 5], ['lagen', 6], ['lager', 2], ['langer', 3], ['lang', 4]].map(([w, c], i) => tx(20, 20 + i * 18, String(w), 'tiny') + tx(80, 20 + i * 18, '× ' + c, 'tiny') + box(18, 10 + i * 18, 14, 13, 'lamp on')).join('') +
      tx(170, 54, 'l + a', 'mid small hot') + tx(170, 74, '5+6+2+3+4 = 20', 'mid tiny')],
    [['Na vier samenvoegingen is ‘lage’ één stukje en telt de tekst 48 stukjes in plaats van 94.', 'After four joins ‘lage’ is one piece and the text counts 48 pieces instead of 94.'],
      bars(30, 100, [80, 63, 54, 47, 41], 24, 14, [4]) + ['94', '74', '63', '55', '48'].map((v, i) => tx(42 + i * 38, 112, v, 'mid tiny')).join('') + tx(120, 12, 'la → ge → lage → lan', 'mid tiny hot')],
    [['Met de 256 waarden van een byte als basis kan elke tekst geschreven worden.', 'With the 256 values of a byte as the base, every text can be written.'],
      Array.from({ length: 32 }, (_, i) => box(14 + (i % 8) * 14, 18 + Math.floor(i / 8) * 14, 12, 12, i % 5 === 0 ? 'lamp on' : 'paper')).join('') + tx(70, 90, '256 bytes', 'mid small') +
      arrow(134, 46, 158, 46) + tx(196, 40, L('elk teken', 'every symbol'), 'mid tiny') + tx(196, 56, L('elke taal', 'every language'), 'mid tiny hot')],
    [['Dezelfde zin kost in het Nederlands zo’n 1,5 keer zoveel stukjes als in het Engels.', 'The same sentence costs about 1.5 times as many pieces in Dutch as in English.'],
      tx(18, 32, 'EN', 'small') + Array.from({ length: 8 }, (_, i) => box(46 + i * 18, 20, 16, 16, 'lamp on')).join('') + tx(18, 66, 'NL', 'small') + Array.from({ length: 12 }, (_, i) => box(46 + i * 15, 54, 13, 16, 'bar weak')).join('') +
      tx(120, 104, n('× 1,5'), 'mid small hot')],
    [['Het model ziet ‘aard’, ‘bei’, ‘en’ en ‘rijst’, niet de losse letters.', 'The model sees ‘straw’ and ‘berry’, not the single letters.'],
      (lang === 'en' ? ['straw', 'berry'] : ['aard', 'bei', 'en', 'rijst']).map((w, i, a) => { const x = 20 + a.slice(0, i).reduce((s, v) => s + v.length * 10 + 14, 0); return box(x, 34, w.length * 10 + 8, 24, 'lamp on') + tx(x + (w.length * 10 + 8) / 2, 50, w, 'mid small'); }).join('') +
      tx(120, 92, L('hoeveel r’en?', 'how many r’s?'), 'mid small hot')],
  ],
  'ai-vak-waar-staat-een-woord': [
    [['Zonder plekken ziet aandacht een zak woorden: twee zinnen worden hetzelfde.', 'Without positions attention sees a bag of words: two sentences become the same.'],
      tx(60, 24, L('hond bijt man', 'dog bites man'), 'mid tiny') + tx(180, 24, L('man bijt hond', 'man bites dog'), 'mid tiny') + arrow(60, 32, 110, 62) + arrow(180, 32, 130, 62) +
      '<ellipse cx="120" cy="84" rx="54" ry="22" class="paper"/>' + tx(120, 80, L('hond man', 'dog man'), 'mid tiny') + tx(120, 94, L('bijt', 'bites'), 'mid tiny') + tx(120, 116, L('zelfde zak', 'same bag'), 'mid tiny hot')],
    [['Elke plek krijgt een eigen rij getallen die bij het woord wordt opgeteld.', 'Every position gets its own row of numbers that is added to the word.'],
      [0, 1, 2].map((i) => box(20 + i * 70, 24, 56, 20) + tx(48 + i * 70, 38, L('woord ', 'word ') + (i + 1), 'mid tiny') + tx(48 + i * 70, 58, '+', 'mid small') + box(20 + i * 70, 64, 56, 20, 'lamp on') + tx(48 + i * 70, 78, L('plek ', 'pos ') + (i + 1), 'mid tiny')).join('') +
      curve((v) => Math.sin(v), 0, 12, (v) => 20 + v * 16.5, (y) => 104 - y * 8, 'w fine')],
    [['Elk woord draait per plek 30 graden verder; voor de score telt alleen het verschil in hoek.', 'Every word rotates 30 degrees further per position; for the score only the difference in angle counts.'],
      '<circle cx="80" cy="62" r="44" class="w fine" fill="none"/>' + [0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 6; return line('M80 62L' + (80 + 40 * Math.cos(a)).toFixed(1) + ' ' + (62 - 40 * Math.sin(a)).toFixed(1), i === 3 ? 'w hot' : 'w') + tx(+(80 + 50 * Math.cos(a)).toFixed(1), +(66 - 50 * Math.sin(a)).toFixed(1), String(i), 'mid tiny'); }).join('') +
      tx(180, 50, L('plek × 30°', 'position × 30°'), 'mid small') + tx(180, 74, L('afstand telt', 'distance counts'), 'mid tiny hot')],
    [['(2, 1) met (1, 2): op dezelfde plek score 4, op afstand 2 score 4,6.', '(2, 1) with (1, 2): score 4 in the same position, score 4.6 at distance 2.'],
      tx(60, 26, n('3 en 5'.replace('en', L('en', 'and'))), 'mid small') + tx(60, 50, n('→ 4,6'), 'mid small hot') + tx(180, 26, n('6 en 8'.replace('en', L('en', 'and'))), 'mid small') + tx(180, 50, n('→ 4,6'), 'mid small hot') +
      tx(120, 88, n('q · k = 2 × 1 + 1 × 2 = 4'), 'mid tiny') + tx(120, 106, L('afstand 0', 'distance 0'), 'mid tiny')],
    [['Kleinere hoeken laten plek 32 000 weer vallen binnen wat het model kent.', 'Smaller angles make position 32,000 fall within what the model knows again.'],
      line('M20 50H220', 'w fine') + box(20, 40, 50, 20, 'lamp on') + tx(45, 54, '4000', 'mid tiny') + tx(200, 34, '32 000', 'mid tiny hot') + dot(200, 50, 4) +
      arrow(120, 66, 120, 80) + line('M20 96H220', 'w fine') + box(20, 86, 200, 20, 'lamp on') + tx(120, 100, L('hoeken ÷ 8', 'angles ÷ 8'), 'mid tiny')],
    [['Elk woord vergelijkt zich met alle eerdere: twee keer zo lang is vier keer het werk.', 'Every word compares itself with all earlier ones: twice as long is four times the work.'],
      Array.from({ length: 4 }, (_, i) => Array.from({ length: i + 1 }, (_, j) => box(20 + j * 14, 20 + i * 14, 12, 12, 'lamp on')).join('')).join('') + tx(48, 92, '4: 10', 'mid tiny') +
      Array.from({ length: 8 }, (_, i) => Array.from({ length: i + 1 }, (_, j) => box(110 + j * 12, 8 + i * 12, 10, 10, 'lamp on')).join('')).join('') + tx(160, 116, '8: 36', 'mid tiny hot')],
  ],
  'ai-vak-koppen-en-masker': [
    [['Twee koppen: de ene koppelt ‘sliep’ aan ‘kat’, de andere ‘ving’ aan ‘muis’.', 'Two heads: one links ‘slept’ to ‘cat’, the other ‘caught’ to ‘mouse’.'],
      (lang === 'en' ? ['cat', 'caught', 'mouse', 'slept'] : ['kat', 'ving', 'muis', 'sliep']).map((w, i) => tx(30 + i * 60, 64, w, 'mid small')).join('') +
      line('M210 52Q120 10 30 52', 'w hot') + line('M90 72Q120 100 150 72', 'w') + tx(120, 22, L('kop 1', 'head 1'), 'mid tiny hot') + tx(120, 110, L('kop 2', 'head 2'), 'mid tiny')],
    [['Een inductiekop: kwam ‘Harry Potter’ al voor, dan stelt hij na ‘Harry’ weer ‘Potter’ voor.', 'An induction head: if ‘Harry Potter’ came before, it suggests ‘Potter’ again after ‘Harry’.'],
      tx(40, 40, 'Harry', 'mid small') + tx(96, 40, 'Potter', 'mid small') + tx(150, 40, '…', 'mid small') + tx(194, 40, 'Harry', 'mid small hot') + tx(194, 84, 'Potter?', 'mid small hot') +
      line('M194 48Q140 80 96 48', 'w hot') + arrow(194, 56, 194, 70)],
    [['Het masker: woord 3 mag naar 1, 2 en zichzelf kijken, niet naar 4 en 5.', 'The mask: word 3 may look at 1, 2 and itself, not at 4 and 5.'],
      Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => box(70 + j * 20, 10 + i * 20, 18, 18, j <= i ? (i === 2 ? 'lamp on' : 'bar weak') : 'paper')).join('') + tx(60, 23 + i * 20, String(i + 1), 'mid tiny')).join('') + tx(200, 60, '15 / 25', 'mid small hot')],
    [['Eén zin is in één keer vijf raadopgaven: elk woord raadt het volgende.', 'One sentence is five guessing tasks at once: every word guesses the next.'],
      (lang === 'en' ? ['the', 'cat', 'sits', 'on', 'the'] : ['de', 'kat', 'zit', 'op', 'de']).map((w, i) => box(10 + i * 45, 66, 40, 20) + tx(30 + i * 45, 80, w, 'mid tiny') + arrow(30 + i * 45, 62, 30 + i * 45, 40) + tx(30 + i * 45, 32, '?', 'mid small hot')).join('') + tx(120, 108, L('alles tegelijk', 'all at once'), 'mid tiny')],
    [['64 koppen, 8 groepen: sleutels en waarden zijn 8 keer zo klein.', '64 heads, 8 groups: keys and values are 8 times smaller.'],
      Array.from({ length: 16 }, (_, i) => nd(20 + i * 13, 30, 'neuron', 5)).join('') + Array.from({ length: 4 }, (_, g) => line('M' + (20 + g * 52) + ' 38L' + (40 + g * 52) + ' 68M' + (59 + g * 52) + ' 38L' + (40 + g * 52) + ' 68', 'w fine') + box(28 + g * 52, 68, 24, 18, 'lamp on') + tx(40 + g * 52, 80, 'KV', 'mid tiny')).join('') + tx(120, 108, '÷ 8', 'mid small hot')],
    [['Als er niets te zien is, parkeren veel koppen hun aandacht op het eerste stukje.', 'When there is nothing to see, many heads park their attention on the first piece.'],
      box(14, 50, 30, 24, 'lamp on') + tx(29, 66, L('begin', 'start'), 'mid tiny') + Array.from({ length: 6 }, (_, i) => box(54 + i * 28, 50, 24, 24) + line('M' + (66 + i * 28) + ' 48Q' + (40 + i * 14) + ' ' + (20 - i) + ' 29 48', 'w fine')).join('') + tx(120, 100, L('parkeerplaats', 'parking place'), 'mid tiny hot')],
  ],
  'ai-vak-voedingsblok-en-experts': [
    [['Het voedingsblok maakt elk woord vier keer zo breed, zet de knik erop en maakt het weer smal.', 'The feed-forward block makes every word four times as wide, applies the bend and makes it narrow again.'],
      box(20, 44, 20, 32, 'lamp on') + tx(30, 94, 'd', 'mid tiny') + arrow(42, 60, 70, 60) + box(72, 14, 30, 92, 'chip') + tx(87, 64, '4d', 'mid tiny chiptx') + arrow(104, 60, 132, 60) + tx(150, 64, L('knik', 'bend'), 'mid tiny hot') + arrow(168, 60, 196, 60) + box(198, 44, 20, 32, 'lamp on') + tx(208, 94, 'd', 'mid tiny')],
    [['Per blok: 4d² in de aandacht, 8d² in het voedingsblok. Twee derde zit in het voedingsblok.', 'Per block: 4d² in attention, 8d² in the feed-forward block. Two thirds are in the feed-forward block.'],
      '<rect x="20" y="40" width="66" height="34" rx="4" class="bar weak"/><rect x="86" y="40" width="134" height="34" rx="4" class="bar strong"/>' + tx(53, 62, '4d²', 'mid small') + tx(153, 62, '8d²', 'mid small') + tx(120, 100, n('d = 4096: 134 miljoen').replace('miljoen', L('miljoen', 'million')), 'mid tiny hot')],
    [['Een rij van de eerste tabel herkent ‘Parijs’; de kolom van de tweede voegt ‘hoofdstad van Frankrijk’ toe.', 'A row of the first table recognises ‘Paris’; the column of the second adds ‘capital of France’.'],
      box(14, 40, 70, 34) + tx(49, 61, L('Parijs?', 'Paris?'), 'mid small') + arrow(86, 57, 110, 57) + nd(124, 57, 'lamp on', 12) + arrow(138, 57, 156, 57) + box(158, 40, 70, 34, 'lamp on') + tx(193, 54, L('hoofdstad', 'capital'), 'mid tiny') + tx(193, 66, L('Frankrijk', 'France'), 'mid tiny') +
      tx(49, 92, L('sleutel', 'key'), 'mid tiny') + tx(193, 92, L('waarde', 'value'), 'mid tiny hot')],
    [['De verdeler kiest per woord 2 van de 32 experts; alleen die rekenen.', 'The router picks 2 of the 32 experts per word; only those calculate.'],
      box(14, 46, 40, 28, 'chip') + tx(34, 64, L('verdeler', 'router'), 'mid tiny chiptx') + Array.from({ length: 8 }, (_, i) => box(80 + (i % 4) * 36, 20 + Math.floor(i / 4) * 52, 30, 28, i === 1 || i === 6 ? 'lamp on' : 'paper') + tx(95 + (i % 4) * 36, 38 + Math.floor(i / 4) * 52, 'E' + (i + 1), 'mid tiny')).join('') +
      arrow(56, 56, 114, 36) + arrow(56, 64, 186, 86) + tx(120, 114, '6 + 2 × 2 = 10', 'mid tiny hot')],
    [['Zonder strafje krijgen een paar experts al het werk; met strafje is het eerlijk verdeeld.', 'Without a penalty a few experts get all the work; with a penalty it is fairly divided.'],
      bars(16, 96, [70, 8, 4, 2], 16, 6, [0]) + tx(55, 112, L('zonder', 'without'), 'mid tiny') + bars(136, 96, [22, 20, 21, 19], 16, 6, [0, 1, 2, 3]) + tx(175, 112, L('met strafje', 'with penalty'), 'mid tiny hot')],
    [['Experts letten op kleine dingen, zoals leestekens en getallen, niet op hele vakken.', 'Experts pay attention to small things, such as punctuation and numbers, not whole subjects.'],
      box(14, 30, 64, 30, 'lamp on') + tx(46, 49, '. , ?', 'mid small') + box(88, 30, 64, 30, 'lamp on') + tx(120, 49, '1 2 3', 'mid small') + box(162, 30, 64, 30, 'lamp on') + tx(194, 49, 'de het', 'mid small') +
      tx(46, 80, 'E3', 'mid tiny') + tx(120, 80, 'E17', 'mid tiny') + tx(194, 80, 'E8', 'mid tiny') + tx(120, 104, L('niet: wiskunde, koken', 'not: maths, cooking'), 'mid tiny hot')],
  ],
  'ai-vak-hoe-goed-voorspelt-het': [
    [['Hoe kleiner de kans op het echte woord, hoe groter de verrassing: −ln(kans).', 'The smaller the probability of the real word, the bigger the surprise: −ln(probability).'],
      line('M24 100H224M24 100V10', 'w fine') + curve((p) => -Math.log(p), 0.03, 1, (p) => 24 + p * 200, (y) => 100 - y * 24) + dot(24 + 0.9 * 200, 100 - 0.105 * 24, 4) + tx(204, 84, n('0,9 → 0,1'), 'mid tiny') + dot(24 + 0.03 * 200, 100 - 3.5 * 24, 4) + tx(64, 22, n('0,02 → 3,9'), 'mid tiny hot') + tx(124, 114, L('kans', 'probability'), 'mid tiny')],
    [['Model A: vijf verrassingen, gemiddeld 0,63.', 'Model A: five surprises, on average 0.63.'],
      bars(24, 92, [0.92, 0.69, 0.51, 0.36, 0.69].map((v) => v * 70), 26, 12) + ['0,92', '0,69', '0,51', '0,36', '0,69'].map((v, i) => tx(37 + i * 38, 106, n(v), 'mid tiny')).join('') + line('M20 ' + (92 - 0.634 * 70).toFixed(1) + 'H210', 'w hot') + tx(216, 50, n('0,63'), 'mid tiny hot')],
    [['e tot de macht 0,63 is 1,9: het model twijfelt alsof het uit 1,9 woorden kiest.', 'e to the power 0.63 is 1.9: the model hesitates as if choosing from 1.9 words.'],
      tx(120, 40, n('e^0,63 ≈ 1,9'), 'mid big') + tx(120, 74, L('perplexiteit', 'perplexity'), 'mid small hot') + tx(120, 100, L('gokken uit 50 000: 50 000', 'guessing from 50,000: 50,000'), 'mid tiny')],
    [['Model B: vier keer bijna geen verrassing, één keer 3,9. Samen slechter dan model A.', 'Model B: four times almost no surprise, once 3.9. Together worse than model A.'],
      bars(24, 96, [0.1, 0.1, 0.1, 0.1, 3.9].map((v) => Math.max(2, v * 20)), 26, 12, [4]) + tx(181, 10, n('3,9'), 'mid tiny hot') + tx(120, 112, n('B 0,87 > A 0,63'), 'mid small')],
    [['Een lage perplexiteit zegt nog niet of een antwoord klopt, eerlijk of veilig is.', 'A low perplexity does not yet say whether an answer is right, honest or safe.'],
      box(14, 30, 90, 40, 'lamp on') + tx(59, 54, L('voorspellen', 'predicting'), 'mid tiny') + tx(120, 54, '≠', 'mid big') + box(136, 20, 90, 18) + tx(181, 33, L('juist', 'right'), 'mid tiny') + box(136, 42, 90, 18) + tx(181, 55, L('eerlijk', 'honest'), 'mid tiny') + box(136, 64, 90, 18) + tx(181, 77, L('veilig', 'safe'), 'mid tiny')],
    [['Stond de toets online, dan kan het model de antwoorden al gelezen hebben.', 'If the test was online, the model may already have read the answers.'],
      box(14, 30, 80, 50) + tx(54, 50, L('toets', 'test'), 'mid small') + tx(54, 68, 'online', 'mid tiny') + arrow(96, 55, 136, 55) + box(138, 30, 86, 50, 'chip') + tx(181, 50, L('training', 'training'), 'mid tiny chiptx') + tx(181, 68, L('gelezen', 'read'), 'mid tiny chiptx') + tx(120, 104, L('onthouden ≠ begrijpen', 'remembering ≠ understanding'), 'mid tiny hot')],
  ],
  'ai-vak-kiezen-uit-de-kansen': [
    [['Altijd de beste kiezen kan in een kringetje blijven hangen.', 'Always choosing the best can get stuck in a loop.'],
      '<circle cx="120" cy="58" r="36" class="w hot" fill="none"/>' + arrow(156, 58, 156, 50) + tx(120, 54, L('ik denk', 'I think'), 'mid tiny') + tx(120, 68, L('dat ik denk', 'that I think'), 'mid tiny') + tx(120, 112, L('steeds hetzelfde', 'the same again'), 'mid tiny hot')],
    [['Beam search houdt de 4 beste begins bij en verlengt die allemaal.', 'Beam search keeps the 4 best beginnings and extends them all.'],
      dot(20, 60, 4) + [20, 46, 74, 100].map((y) => line('M20 60L80 ' + y, 'w') + dot(80, y, 3) + line('M80 ' + y + 'L140 ' + (y - 8) + 'M80 ' + y + 'L140 ' + (y + 8), 'w fine')).join('') + line('M140 38L200 30M140 66L200 66', 'w hot') + tx(210, 116, L('4 beste', '4 best'), 'end tiny hot')],
    [['Top-3: alleen de drie waarschijnlijkste woorden doen mee, opgeschaald tot samen 1.', 'Top-3: only the three most likely words take part, scaled up to 1 together.'],
      bars(20, 100, [60, 30, 18, 10, 8, 6, 4, 3], 18, 7, [0, 1, 2]) + tx(64, 14, 'k = 3', 'mid small hot') + tx(170, 70, L('staart weg', 'tail gone'), 'mid tiny')],
    [['Top-p 0,9: bij een zekere zin 2 woorden, bij een open zin 6.', 'Top-p 0.9: 2 words in a confident sentence, 6 in an open one.'],
      bars(14, 96, [72, 6, 3, 2, 1, 1], 12, 4, [0, 1]) + tx(50, 112, '2', 'mid small hot') + bars(130, 96, [17, 15, 14, 12, 10, 9, 4, 3], 9, 3, [0, 1, 2, 3, 4, 5]) + tx(176, 112, '6', 'mid small hot') + tx(120, 14, n('p = 0,9'), 'mid small')],
    [['Woorden die niet in de vorm passen, krijgen kans 0 voordat het model kiest.', 'Words that do not fit the shape get probability 0 before the model chooses.'],
      tx(60, 30, '{"naam": "', 'mid tiny') + box(14, 44, 92, 22, 'lamp on') + tx(60, 59, L('Noor ✓', 'Noor ✓'), 'mid tiny') + box(14, 72, 92, 22) + tx(60, 87, '} ✗', 'mid tiny hot') + arrow(110, 60, 140, 60) + tx(180, 64, L('kans 0', 'probability 0'), 'mid small hot')],
    [['Vijf keer dezelfde vraag: zijn de antwoorden het oneens, dan weet het model het niet zeker.', 'The same question five times: if the answers disagree, the model is not sure.'],
      [0, 1, 2, 3, 4].map((i) => box(14 + i * 44, 34, 38, 26, i === 3 ? 'bar weak' : 'lamp on') + tx(33 + i * 44, 51, i === 3 ? '17' : '42', 'mid small')).join('') + tx(120, 92, L('4 van de 5: 42', '4 of 5: 42'), 'mid small hot')],
  ],
  'ai-vak-waarde-van-een-plek': [
    [['Links ligt 2 punten op één stap, rechts 10 punten op vier stappen.', 'On the left 2 points one step away, on the right 10 points four steps away.'],
      [0, 1, 2, 3, 4, 5].map((i) => box(6 + i * 38, 40, 34, 30, i === 0 || i === 5 ? 'lamp on' : i === 1 ? 'chip' : 'paper')).join('') +
      tx(23, 60, '2', 'mid small') + tx(61, 60, 'R', 'mid small chiptx') + tx(215, 60, '10', 'mid small') + arrow(80, 28, 210, 28) + tx(145, 20, L('4 stappen', '4 steps'), 'mid tiny') +
      tx(120, 96, L('later telt × γ per stap', 'later counts × γ per step'), 'mid small hot')],
    [['Met γ = 0,9: elke plek eerder is 0,9 keer zo veel waard.', 'With γ = 0.9: each place earlier is worth 0.9 times as much.'],
      [0, 1, 2, 3, 4].map((i) => box(14 + i * 44, 40, 38, 30, i === 4 ? 'lamp on' : 'paper') + tx(33 + i * 44, 60, n(['6,56', '7,29', '8,1', '9', '10'][i]), 'mid tiny')).join('') +
      [0, 1, 2, 3].map((i) => tx(55 + i * 44, 86, '× ' + n('0,9'), 'mid tiny hot')).join('') + tx(120, 108, L('loop naar de hoogste buur', 'walk to the highest neighbour'), 'mid tiny')],
    [['De waarde van een plek is de beloning nu plus γ keer de waarde van de volgende.', 'The value of a place is the reward now plus γ times the value of the next one.'],
      box(14, 34, 50, 34, 'lamp on') + tx(39, 55, n('8,1'), 'mid small') + tx(78, 55, '=', 'mid small') + box(90, 34, 34, 34) + tx(107, 55, '0', 'mid small') + tx(136, 55, '+', 'mid small') +
      box(148, 34, 80, 34) + tx(188, 55, n('0,9 × 9'), 'mid small') + tx(107, 86, L('nu', 'now'), 'mid tiny') + tx(188, 86, L('korting × buur', 'discount × neighbour'), 'mid tiny hot') + tx(120, 110, 'V(s) = r + γ × V(s′)', 'mid small')],
    [['Elk rondje schuift het goede nieuws één plek terug naar de start.', 'Every round the good news moves one place back towards the start.'],
      [0, 1, 2, 3].map((r) => tx(18, 24 + r * 24, String(r + 1), 'mid tiny') + [0, 1, 2, 3].map((c) => box(34 + c * 48, 12 + r * 24, 44, 18, c >= 3 - r ? 'lamp on' : 'paper') +
        (c >= 3 - r ? tx(56 + c * 48, 25 + r * 24, n(['7,29', '8,1', '9', '10'][c]), 'mid tiny') : tx(56 + c * 48, 25 + r * 24, '0', 'mid tiny'))).join('')).join('') +
      tx(120, 116, L('rondje', 'round') + ' 1 → 4', 'mid tiny hot')],
    [['Met γ = 0,5 is rechts 1,25 waard en wint links; met γ = 0,7 wint rechts met 3,43.', 'With γ = 0.5 right is worth 1.25 and left wins; with γ = 0.7 right wins with 3.43.'],
      bars(30, 96, [40, 25], 30, 10, [0]) + tx(70, 110, n('γ = 0,5'), 'mid tiny') + tx(45, 50, '2', 'mid tiny') + tx(85, 66, n('1,25'), 'mid tiny') +
      bars(140, 96, [40, 69], 30, 10, [1]) + tx(180, 110, n('γ = 0,7'), 'mid tiny') + tx(155, 50, '2', 'mid tiny') + tx(195, 22, n('3,43'), 'mid tiny hot')],
    [['Zonder kaart schuif je je schatting na elke echte stap een stukje naar het nieuwe doel.', 'Without a map you move your estimate a little towards the new target after every real step.'],
      box(14, 30, 70, 30) + tx(49, 49, L('schatting', 'estimate'), 'mid tiny') + arrow(88, 45, 140, 45) + box(144, 30, 84, 30, 'lamp on') + tx(186, 49, 'r + γ × V(s′)', 'mid tiny') +
      tx(114, 38, L('stukje', 'a little'), 'mid tiny hot') + box(14, 78, 214, 26, 'chip') + tx(121, 95, L('geheugen met oude stappen', 'memory with old steps'), 'mid tiny chiptx')],
  ],
  'ai-vak-verkennen-of-benutten': [
    [['Drie kasten met stiekeme winkansen: 30, 50 en 70 procent.', 'Three machines with secret win chances: 30, 50 and 70 percent.'],
      [0, 1, 2].map((i) => box(24 + i * 70, 24, 52, 60, i === 2 ? 'lamp on' : 'paper') + tx(50 + i * 70, 50, String(i + 1), 'mid small') + tx(50 + i * 70, 72, ['30 %', '50 %', '70 %'][i], 'mid tiny hot')).join('') +
      tx(120, 108, L('beste: 200 × 0,7 = 140', 'best: 200 × 0.7 = 140').replace('0,7', n('0,7')), 'mid small')],
    [['Na winst, verlies en winst schuift het gemiddelde elke beurt een kleiner stukje.', 'After a win, a loss and a win the average moves a smaller step every turn.'],
      [['1', '1'], ['0', n('0,5')], ['1', n('0,67')]].map(([r, q], i) => box(20 + i * 72, 30, 56, 24, r === '1' ? 'lamp on' : 'paper') + tx(48 + i * 72, 46, (r === '1' ? L('win', 'win') : L('verlies', 'lose')), 'mid tiny') + tx(48 + i * 72, 74, 'Q = ' + q, 'mid tiny hot')).join('') +
      tx(120, 104, 'Q ← Q + (r − Q) ÷ N', 'mid small')],
    [['Nooit gokken: kast 1 wint één keer en krijgt alle 200 beurten.', 'Never gambling: machine 1 wins once and gets all 200 turns.'],
      bars(40, 96, [76, 1, 1], 40, 20, [0]) + tx(60, 110, '1', 'mid tiny') + tx(120, 110, '2', 'mid tiny') + tx(180, 110, '3', 'mid tiny') + tx(60, 14, '200', 'mid tiny hot') + tx(150, 50, L('61 gewonnen', '61 won'), 'mid small')],
    [['Gewonnen in 200 beurten: nooit gokken 61, één op de tien 134, de helft 107, altijd 97.', 'Won in 200 turns: never gambling 61, one in ten 134, half 107, always 97.'],
      bars(24, 96, [30, 67, 53, 48], 34, 18, [1]) + [L('nooit', 'never'), '1/10', L('helft', 'half'), L('altijd', 'always')].map((w, i) => tx(41 + i * 52, 110, w, 'mid tiny')).join('') +
      ['61', '134', '107', '97'].map((v, i) => tx(41 + i * 52, 92 - [30, 67, 53, 48][i] - 2, v, i === 1 ? 'mid tiny hot' : 'mid tiny')).join('')],
    [['Een bonus voor weinig geprobeerde kasten: probeer wat nog de beste kán zijn.', 'A bonus for rarely tried machines: try what can still be the best.'],
      [0, 1, 2].map((i) => box(28 + i * 70, 96 - [30, 40, 50][i], 40, [30, 40, 50][i], 'lamp on') + box(28 + i * 70, 96 - [30, 40, 50][i] - [36, 12, 8][i], 40, [36, 12, 8][i], 'bar weak')).join('') +
      tx(48, 110, 'N = 3', 'mid tiny') + tx(118, 110, 'N = 20', 'mid tiny') + tx(188, 110, 'N = 40', 'mid tiny') + tx(120, 14, 'Q + c × √(ln t ÷ N)', 'mid small hot')],
    [['In een grote wereld beloont men nieuwsgierigheid: een puntje voor iets nieuws.', 'In a big world people reward curiosity: a point for something new.'],
      [0, 1, 2, 3, 4].map((c) => [0, 1, 2].map((r) => box(20 + c * 32, 20 + r * 28, 28, 24, c < 2 ? 'lamp on' : 'paper')).join('')).join('') +
      tx(200, 30, L('bekend', 'known'), 'mid tiny') + tx(200, 76, L('nieuw: +1', 'new: +1'), 'mid tiny hot') + tx(120, 112, L('nieuwsgierigheidsbonus', 'curiosity bonus'), 'mid tiny')],
  ],
  'ai-vak-een-beleid-leren': [
    [['Een beleid geeft per toestand kansen: bij een gewricht een gemiddelde hoek en een spreiding.', 'A policy gives probabilities per state: for a joint an average angle and a spread.'],
      curve((v) => Math.exp(-((v - 0.2) ** 2) * 6), -1.5, 1.5, (v) => 120 + v * 70, (y) => 96 - y * 70) + line('M20 96H220', 'w fine') + line('M134 26V96', 'arrow') +
      tx(134, 18, L('gemiddeld', 'average'), 'mid tiny') + tx(120, 112, 'π(a | s)', 'mid small hot')],
    [['Ging de poging goed, dan worden zijn acties een beetje waarschijnlijker.', 'If the attempt went well, its actions become a little more likely.'],
      bars(30, 90, [30, 30, 30], 24, 8) + arrow(124, 60, 146, 60) + bars(150, 90, [22, 46, 22], 24, 8, [1]) + tx(70, 106, L('voor', 'before'), 'mid tiny') + tx(190, 106, L('na', 'after'), 'mid tiny') +
      tx(120, 16, '∇ log π × G', 'mid small hot')],
    [['Trek het gemiddelde 11 af: −1, +1, −2 en +2.', 'Subtract the average 11: −1, +1, −2 and +2.'],
      line('M14 60H226', 'w fine') + [-1, 1, -2, 2].map((a, i) => '<rect x="' + (30 + i * 50) + '" y="' + (a > 0 ? 60 - a * 18 : 60) + '" width="30" height="' + Math.abs(a) * 18 + '" rx="2" class="bar ' + (a > 0 ? 'strong' : 'weak') + '"/>' +
        tx(45 + i * 50, a > 0 ? 54 - a * 18 : 72 - a * 18, (a > 0 ? '+' : '−') + Math.abs(a), 'mid tiny')).join('') + tx(120, 116, L('10, 12, 9, 13 min 11', '10, 12, 9, 13 minus 11'), 'mid tiny hot')],
    [['De speler kiest, de criticus schat wat normaal is; het verschil is het voordeel.', 'The actor chooses, the critic estimates what is normal; the difference is the advantage.'],
      box(14, 24, 80, 34, 'lamp on') + tx(54, 45, L('speler', 'actor'), 'mid tiny') + box(146, 24, 80, 34, 'chip') + tx(186, 45, L('criticus', 'critic'), 'mid tiny chiptx') +
      arrow(98, 41, 142, 41) + tx(120, 90, 'r + γ × V(s′) − V(s)', 'mid small hot') + tx(120, 110, L('voordeel', 'advantage'), 'mid tiny')],
    [['PPO knipt de verhouding nieuw ÷ oud af tussen 0,8 en 1,2.', 'PPO clips the ratio new ÷ old between 0.8 and 1.2.'],
      line('M20 96H220M20 96V14', 'w fine') + zig([[20, 96], [70, 96], [150, 30], [220, 30]], 'w hot') + line('M70 96V24M150 96V24', 'w fine') +
      tx(70, 110, n('0,8'), 'mid tiny') + tx(150, 110, n('1,2'), 'mid tiny') + dot(200, 30, 4) + tx(200, 22, n('1,5 → 1,2'), 'mid tiny hot')],
    [['Duizenden robots oefenen tegelijk in een simulatie, elk met andere wrijving en licht.', 'Thousands of robots practise at once in a simulation, each with different friction and light.'],
      Array.from({ length: 12 }, (_, i) => box(16 + (i % 6) * 36, 20 + Math.floor(i / 6) * 34, 30, 28, i % 4 === 1 ? 'lamp on' : 'paper')).join('') + arrow(120, 88, 120, 100) +
      tx(120, 114, L('daarna de echte robot', 'then the real robot'), 'mid tiny hot')],
  ],
  'ai-vak-vooruitdenken-en-zelfspel': [
    [['Bij schaken zo’n 35 zetten per beurt: de boom groeit als 35 tot de macht diepte.', 'In chess about 35 moves per turn: the tree grows as 35 to the power depth.'],
      dot(120, 14, 5) + [0, 1, 2, 3, 4].map((i) => line('M120 14L' + (40 + i * 40) + ' 50', 'w fine') + dot(40 + i * 40, 50, 3) + [0, 1, 2].map((j) => line('M' + (40 + i * 40) + ' 50L' + (28 + i * 40 + j * 12) + ' 84', 'w fine')).join('')).join('') +
      tx(120, 100, '35 × 35 × 35 …', 'mid small') + tx(120, 116, L('meer dan atomen in het heelal', 'more than atoms in the universe'), 'mid tiny hot')],
    [['De tegenstander kiest het laagste, jij het hoogste: A −5, B 2, C −1, dus B.', 'The opponent chooses the lowest, you the highest: A −5, B 2, C −1, so B.'],
      dot(120, 12, 5) + [['A', -5, 3], ['B', 2, 4], ['C', -1, 6]].map(([m, a, b], i) => { const x = 40 + i * 80; return line('M120 12L' + x + ' 42', i === 1 ? 'w hot' : 'w fine') + box(x - 20, 42, 40, 18, i === 1 ? 'lamp on' : 'paper') + tx(x, 55, m + ': ' + String(Math.min(+a, +b)).replace('-', '−'), 'mid tiny') +
        [a, b].map((v, j) => line('M' + x + ' 60L' + (x - 16 + j * 32) + ' 84', 'w fine') + box(x - 28 + j * 32, 84, 24, 18) + tx(x - 16 + j * 32, 97, String(v).replace('-', '−'), 'mid tiny')).join(''); }).join('') + tx(120, 116, 'max ← min', 'mid tiny hot')],
    [['Eén zet diep lijkt A het best met 3; twee zetten diep zie je de −5.', 'One move deep A seems best with 3; two moves deep you see the −5.'],
      box(14, 26, 100, 50) + tx(64, 44, L('1 zet: A = 3', '1 move: A = 3'), 'mid tiny') + tx(64, 62, L('3 standen', '3 positions'), 'mid tiny') +
      box(126, 26, 100, 50, 'lamp on') + tx(176, 44, L('2 zetten: B = 2', '2 moves: B = 2'), 'mid tiny') + tx(176, 62, L('9 standen', '9 positions'), 'mid tiny') + tx(120, 100, L('achter de horizon', 'beyond the horizon'), 'mid small hot')],
    [['Eén netwerk met twee uitgangen: welke zetten veelbelovend zijn, en hoe goed de stelling is.', 'One network with two outputs: which moves are promising, and how good the position is.'],
      box(14, 30, 60, 60, 'paper') + [0, 1, 2].map((r) => [0, 1, 2].map((c) => dot(30 + c * 14, 46 + r * 14, 3, (r + c) % 2 ? 'dot' : 'w fine')).join('')).join('') + arrow(78, 60, 100, 60) +
      box(104, 36, 46, 48, 'chip') + tx(127, 64, 'f(s)', 'mid tiny chiptx') + arrow(154, 50, 172, 36) + arrow(154, 70, 172, 84) + tx(200, 36, L('zetten p', 'moves p'), 'mid tiny') + tx(200, 88, L('waarde v', 'value v'), 'mid tiny hot')],
    [['Elk rondje: kies, breid uit, vraag het netwerk en tel terug. Na 800 rondjes de vaakst bezochte zet.', 'Every round: choose, expand, ask the network and add back. After 800 rounds the most visited move.'],
      [L('kies', 'choose'), L('uitbreiden', 'expand'), L('schatten', 'estimate'), L('terugtellen', 'add back')].map((w, i) => box(10 + i * 58, 40, 52, 28, i === 2 ? 'lamp on' : 'paper') + tx(36 + i * 58, 57, w, 'mid tiny')).join('') +
      line('M210 72C210 100 36 100 36 72', 'arrow') + tx(120, 24, '× 800', 'mid small hot')],
    [['Zelfspel: het netwerk speelt tegen zichzelf en leert van de zetten en de uitslag.', 'Self-play: the network plays against itself and learns from the moves and the result.'],
      box(20, 34, 60, 40, 'chip') + tx(50, 58, 'v1', 'mid small chiptx') + box(160, 34, 60, 40, 'chip') + tx(190, 58, 'v1', 'mid small chiptx') + arrow(84, 48, 156, 48) + arrow(156, 62, 84, 62) +
      tx(120, 40, L('speel', 'play'), 'mid tiny') + arrow(120, 82, 120, 96) + box(90, 98, 60, 18, 'lamp on') + tx(120, 111, 'v2', 'mid tiny')],
  ],
  'ai-vak-als-de-beloning-misgaat': [
    [['Het systeem maakt het getal zo hoog mogelijk, ook als dat niet is wat je bedoelt.', 'The system makes the number as high as possible, even if that is not what you mean.'],
      box(20, 30, 80, 44) + tx(60, 50, L('bedoeling', 'intention'), 'mid tiny') + tx(60, 64, '?', 'mid tiny') + box(140, 30, 80, 44, 'lamp on') + tx(180, 50, L('beloning', 'reward'), 'mid tiny') + tx(180, 64, '↑ max', 'mid tiny hot') +
      arrow(104, 52, 136, 52) + tx(120, 100, L('maat wordt doel', 'measure becomes goal'), 'mid small hot')],
    [['De boot draait eeuwig rondjes langs bonussen en haalt de finish nooit.', 'The boat circles forever past bonuses and never reaches the finish.'],
      ring(80, 60, 40, 30) + dot(80, 30, 5) + dot(120, 60, 4, 'dot') + dot(40, 60, 4, 'dot') + dot(80, 90, 4, 'dot') + box(190, 20, 34, 80, 'paper') + tx(207, 64, L('finish', 'finish'), 'mid tiny') +
      tx(80, 64, '+ + +', 'mid tiny hot')],
    [['Punten en echt schoon: camera dicht 100 en 0 %, per stuk 240 en 40 %, schone kamer 80 en 100 %.', 'Points and really clean: camera shut 100 and 0 %, per piece 240 and 40 %, clean room 80 and 100 %.'],
      bars(20, 96, [33, 1], 22, 4) + bars(90, 96, [80, 32], 22, 4) + bars(160, 96, [27, 80], 22, 4, [1]) + tx(43, 110, L('zien', 'seeing'), 'mid tiny') + tx(113, 110, L('per stuk', 'per piece'), 'mid tiny') + tx(183, 110, L('schoon', 'clean'), 'mid tiny hot')],
    [['Beloon het verschil in afstand: heen en weer lopen levert samen niets op.', 'Reward the difference in distance: walking back and forth adds up to nothing.'],
      line('M20 70H220', 'w fine') + dot(200, 70, 6) + arrow(60, 56, 100, 56) + tx(80, 46, '+1', 'mid tiny hot') + arrow(100, 84, 60, 84) + tx(80, 100, '−1', 'mid tiny') + tx(200, 56, L('doel', 'goal'), 'mid tiny') +
      tx(120, 20, 'γ × Φ(s′) − Φ(s)', 'mid small')],
    [['Bij code is de beloning: slagen de tests? Scherm de tests af, anders past het model ze aan.', 'With code the reward is: do the tests pass? Shield the tests, otherwise the model changes them.'],
      box(14, 30, 80, 50, 'paper') + tx(54, 50, 'code', 'mid tiny') + tx(54, 66, L('repareren', 'repair'), 'mid tiny') + arrow(98, 55, 142, 55) + box(146, 30, 80, 50, 'chip') + tx(186, 50, 'tests', 'mid tiny chiptx') + tx(186, 66, L('afgeschermd', 'shielded'), 'mid tiny chiptx') +
      tx(120, 104, L('niet de tests aanpassen', 'do not change the tests'), 'mid tiny hot')],
    [['Loopt de score op terwijl het echte doel blijft hangen, dan klopt de beloning niet.', 'If the score rises while the real goal stays stuck, the reward is wrong.'],
      line('M20 100H226M20 100V14', 'w fine') + curve((t) => 70 * (1 - Math.exp(-t / 4)), 0, 10, (t) => 22 + t * 20, (y) => 100 - y, 'w hot') + curve((t) => t < 4 ? 50 * (1 - Math.exp(-t / 2)) : 43 - (t - 4) * 2, 0, 10, (t) => 22 + t * 20, (y) => 100 - y, 'w') +
      tx(196, 26, 'score', 'mid tiny hot') + tx(196, 76, L('echt doel', 'real goal'), 'mid tiny')],
  ],
  'ai-vak-ruis-toevoegen-uitgerekend': [
    [['Stap voor stap komt er ruis bij, tot er na 1000 stappen alleen sneeuw over is.', 'Step by step noise is added, until after 1000 steps only snow is left.'],
      [0, 1, 2, 3].map((k) => box(10 + k * 58, 30, 46, 46, k === 0 ? 'lamp on' : 'paper') + Array.from({ length: k * 9 }, (_, i) => dot(14 + k * 58 + ((i * 17) % 38), 34 + ((i * 29) % 38), 1.6, 'dot')).join('') + (k < 3 ? arrow(57 + k * 58, 53, 67 + k * 58, 53) : '')).join('') +
      tx(33, 92, '0', 'mid tiny') + tx(91, 92, '300', 'mid tiny') + tx(149, 92, '600', 'mid tiny') + tx(207, 92, '1000', 'mid tiny') + tx(120, 112, L('makkelijk: kapotmaken', 'easy: breaking'), 'mid tiny hot')],
    [['Eén formule brengt een pixel meteen naar stap t: 0,8 met ruis −0,5 wordt 0,21.', 'One formula takes a pixel straight to step t: 0.8 with noise −0.5 becomes 0.21.'],
      tx(120, 26, '√ᾱ × ' + L('beeld', 'picture') + ' + √(1 − ᾱ) × ' + L('ruis', 'noise'), 'mid small') + box(20, 48, 50, 28, 'lamp on') + tx(45, 66, n('0,8'), 'mid small') + box(95, 48, 50, 28) + tx(120, 66, n('−0,5'), 'mid small') +
      arrow(150, 62, 166, 62) + box(170, 48, 50, 28, 'chip') + tx(195, 66, n('0,21'), 'mid small chiptx') + tx(120, 100, n('ᾱ = 0,5 → 0,71 en 0,71').replace(' en ', L(' en ', ' and ')), 'mid tiny hot')],
    [['Met het cosinusschema zakt ᾱ eerst langzaam, en is hij halverwege precies 0,5.', 'With the cosine schedule ᾱ drops slowly at first, and is exactly 0.5 halfway.'],
      line('M24 100H226M24 100V12', 'w fine') + curve((v) => Math.cos((Math.PI / 2) * v) ** 2, 0, 1, (v) => 24 + v * 200, (y) => 100 - y * 84) + line('M124 100V58M24 58H124', 'w fine') + dot(124, 58, 4) +
      tx(124, 112, '500', 'mid tiny') + tx(14, 61, n('0,5'), 'mid tiny') + tx(176, 40, L('beeld = ruis', 'picture = noise'), 'mid tiny hot')],
    [['Het netwerk krijgt het ruizige plaatje en de stap, en moet de ruis raden.', 'The network gets the noisy picture and the step, and has to guess the noise.'],
      box(10, 34, 50, 40) + tx(35, 58, 'xₜ', 'mid small') + box(10, 80, 50, 22) + tx(35, 95, 't', 'mid tiny') + arrow(64, 64, 90, 64) + box(94, 40, 52, 48, 'chip') + tx(120, 68, L('netwerk', 'network'), 'mid tiny chiptx') +
      arrow(150, 64, 176, 64) + box(180, 44, 50, 40, 'lamp on') + tx(205, 68, L('ruis?', 'noise?'), 'mid tiny') + tx(120, 116, L('fout = verschil²', 'error = difference²'), 'mid tiny hot')],
    [['Ken je de ruis, dan reken je het beeld terug; bij veel ruis deel je door een klein getal.', 'If you know the noise you calculate the picture back; with lots of noise you divide by a small number.'],
      tx(120, 26, '(xₜ − √(1 − ᾱ) × ' + L('ruis', 'noise') + ') ÷ √ᾱ', 'mid small') + box(20, 44, 90, 34, 'lamp on') + tx(65, 58, n('ᾱ = 0,5'), 'mid tiny') + tx(65, 71, n('÷ 0,71'), 'mid tiny') +
      box(130, 44, 90, 34, 'bar weak') + tx(175, 58, n('ᾱ = 0,01'), 'mid tiny') + tx(175, 71, n('÷ 0,1'), 'mid tiny hot') + tx(120, 104, L('fout × 10', 'error × 10'), 'mid small hot')],
    [['Een U-vormig netwerk: eerst grover, dan weer fijner, met bruggetjes ertussen.', 'A U-shaped network: first coarser, then finer again, with little bridges in between.'],
      [[14, 20, 70], [44, 40, 50], [74, 58, 30]].map(([x, y, h]) => box(x, y, 20, h, 'chip') + box(206 - x, y, 20, h, 'chip')).join('') + box(104, 70, 32, 22, 'lamp on') +
      line('M34 40H206M64 58H176M94 74H104M136 74H146', 'arrow') + tx(120, 112, 'U-Net', 'mid small hot')],
  ],
  'ai-vak-van-ruis-naar-plaatje': [
    [['Vanuit sneeuw verschijnen eerst vlekken, dan vormen, dan details.', 'From snow first blobs appear, then shapes, then details.'],
      [0, 1, 2, 3].map((k) => box(10 + k * 58, 30, 46, 46, k === 3 ? 'lamp on' : 'paper') + (k === 0 ? Array.from({ length: 24 }, (_, i) => dot(14 + ((i * 17) % 38), 34 + ((i * 29) % 38), 1.6, 'dot')).join('') : '') +
        (k >= 1 ? '<circle cx="' + (33 + k * 58) + '" cy="50" r="' + (k === 1 ? 14 : 10) + '" class="' + (k === 1 ? 'w fine' : 'dot') + '"/>' : '') + (k >= 2 ? line('M' + (18 + k * 58) + ' 72L' + (33 + k * 58) + ' 62L' + (50 + k * 58) + ' 72', 'w') : '') + (k < 3 ? arrow(57 + k * 58, 53, 67 + k * 58, 53) : '')).join('') +
      tx(120, 100, L('raad ruis, haal een deel weg', 'guess noise, remove a part'), 'mid tiny hot')],
    [['Duizend kleine stappen, of 20 tot 50 grotere, of maar een paar na distillatie.', 'A thousand small steps, or 20 to 50 bigger ones, or only a few after distillation.'],
      bars(30, 96, [80, 30, 8], 40, 30, [2]) + tx(50, 110, '1000', 'mid tiny') + tx(120, 110, '20–50', 'mid tiny') + tx(190, 110, '1–4', 'mid tiny hot')],
    [['Het rekenen gebeurt in een samengevatte versie van 64 × 64 × 4: 48 keer zo weinig getallen.', 'The calculating happens in a summarised version of 64 × 64 × 4: 48 times fewer numbers.'],
      box(10, 24, 64, 64, 'paper') + tx(42, 60, '512²', 'mid tiny') + arrow(78, 56, 94, 56) + box(98, 44, 24, 24, 'lamp on') + tx(110, 59, '64²', 'mid tiny') + arrow(126, 56, 142, 56) + box(146, 24, 64, 64, 'paper') + tx(178, 60, '512²', 'mid tiny') +
      tx(110, 104, L('ruis weghalen gebeurt hier', 'noise removal happens here'), 'mid tiny hot')],
    [['Elk stukje plaatje kijkt via aandacht naar de woorden van de tekst.', 'Every piece of the picture looks at the words of the text via attention.'],
      [L('rode', 'red'), L('fiets', 'bicycle'), L('zee', 'sea')].map((w, i) => box(150, 18 + i * 30, 76, 24) + tx(188, 34 + i * 30, w, 'mid tiny')).join('') + box(14, 26, 70, 70, 'lamp on') +
      line('M84 50L150 30M84 60L150 60M84 70L150 90', 'arrow') + tx(49, 112, L('vragen', 'queries'), 'mid tiny') + tx(188, 112, L('sleutels', 'keys'), 'mid tiny hot')],
    [['Gestuurd = zonder + w × (met − zonder): de pijl wordt w keer zo lang in de richting van de tekst.', 'Guided = without + w × (with − without): the arrow becomes w times as long in the direction of the text.'],
      line('M24 104H226', 'w fine') + line('M24 104L180 104', 'w') + line('M24 104L180 88', 'w hot') + line('M24 104L180 24', 'arrow') + tx(200, 108, L('zonder', 'without'), 'mid tiny') + tx(202, 88, L('met', 'with'), 'mid tiny hot') + tx(186, 18, n('w = 7,5'), 'mid tiny')],
    [['Video: een blok van beelden tegelijk, ook samengevat in de tijd.', 'Video: a block of frames at once, also summarised in time.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 12, 20 + i * 10, 60, 50, i === 3 ? 'lamp on' : 'paper')).join('') + arrow(124, 60, 150, 60) + box(156, 40, 60, 40, 'chip') + tx(186, 64, '4 → 1', 'mid small chiptx') +
      tx(120, 108, L('veel meer rekenwerk', 'much more computation'), 'mid tiny hot')],
  ],
  'ai-vak-beeld-en-tekst-koppelen': [
    [['Een beeldnetwerk en een tekstnetwerk maken allebei een rij van 512 getallen.', 'An image network and a text network both make a row of 512 numbers.'],
      box(10, 20, 50, 34, 'lamp on') + tx(35, 41, L('foto', 'photo'), 'mid tiny') + arrow(62, 37, 90, 52) + box(10, 70, 50, 34) + tx(35, 91, L('zin', 'sentence'), 'mid tiny') + arrow(62, 87, 90, 72) +
      box(94, 44, 136, 36, 'chip') + tx(162, 66, L('512 getallen', '512 numbers'), 'mid tiny chiptx')],
    [['Score = cosinus van de hoek: hond met hond 0,99, hond met fiets 0,51.', 'Score = cosine of the angle: dog with dog 0.99, dog with bicycle 0.51.'],
      line('M30 100L200 90', 'w hot') + line('M30 100L196 70', 'w') + line('M30 100L120 20', 'w fine') + tx(212, 92, n('0,99'), 'mid tiny hot') + tx(212, 66, L('hond', 'dog'), 'mid tiny') + tx(140, 18, L('fiets: 0,51', 'bicycle: 0.51').replace('0,51', n('0,51')), 'mid tiny')],
    [['Elke foto tegen elke zin: de diagonaal omhoog, de rest omlaag.', 'Every photo against every sentence: the diagonal up, the rest down.'],
      [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => box(60 + c * 30, 12 + r * 24, 26, 20, r === c ? 'lamp on' : 'paper')).join('')).join('') + tx(30, 60, L('foto', 'photo'), 'mid tiny') + tx(120, 116, L('zinnen', 'sentences'), 'mid tiny hot')],
    [['Gedeeld door 0,07 worden de verschillen veertien keer zo groot.', 'Divided by 0.07 the differences become fourteen times as big.'],
      bars(20, 96, [70, 36, 21], 20, 6) + tx(52, 110, L('scores', 'scores'), 'mid tiny') + arrow(104, 60, 130, 60) + bars(140, 96, [80, 1, 1], 20, 6, [0]) + tx(172, 110, n('99,9 %'), 'mid tiny hot')],
    [['Zonder oefenen herkennen: vergelijk de foto met ‘een foto van een …’.', 'Recognising without practice: compare the photo with ‘a photo of a …’.'],
      box(14, 40, 50, 40, 'lamp on') + tx(39, 64, L('foto', 'photo'), 'mid tiny') + [L('hond', 'dog'), L('kat', 'cat'), L('paard', 'horse')].map((w, i) => arrow(68, 60, 110, 24 + i * 34) + box(114, 12 + i * 34, 112, 24, i === 0 ? 'lamp on' : 'paper') + tx(170, 28 + i * 34, L('een foto van een ', 'a photo of a ') + w, 'mid tiny')).join('')],
    [['Een zak begrippen: ‘paard op astronaut’ en ‘astronaut op paard’ scoren bijna gelijk.', 'A bag of concepts: ‘horse on astronaut’ and ‘astronaut on horse’ score almost the same.'],
      box(14, 26, 100, 30) + tx(64, 45, L('paard op astronaut', 'horse on astronaut'), 'mid tiny') + box(126, 26, 100, 30) + tx(176, 45, L('astronaut op paard', 'astronaut on horse'), 'mid tiny') +
      tx(120, 84, '≈', 'mid small hot') + tx(120, 104, L('volgorde telt nauwelijks', 'order hardly counts'), 'mid tiny')],
  ],
  'ai-vak-een-plaatje-in-stukjes': [
    [['224 bij 224 in tegels van 16: 14 × 14 = 196 tegels, gelezen als een rij.', '224 by 224 in tiles of 16: 14 × 14 = 196 tiles, read as a row.'],
      box(14, 14, 84, 84, 'paper') + Array.from({ length: 6 }, (_, i) => line('M' + (14 + (i + 1) * 12) + ' 14V98M14 ' + (14 + (i + 1) * 12) + 'H98', 'w fine')).join('') + arrow(102, 56, 120, 56) +
      [0, 1, 2, 3, 4].map((i) => box(124 + i * 20, 46, 16, 20, i === 0 ? 'lamp on' : 'paper')).join('') + tx(170, 86, '… 196', 'mid tiny hot')],
    [['Een tegel is 16 × 16 × 3 = 768 getallen; één laag maakt er een embedding van.', 'A tile is 16 × 16 × 3 = 768 numbers; one layer turns it into an embedding.'],
      box(14, 34, 44, 44, 'lamp on') + tx(36, 60, '16²', 'mid tiny') + arrow(62, 56, 80, 56) + box(84, 48, 60, 16) + tx(114, 59, '768', 'mid tiny') + arrow(148, 56, 166, 56) + box(170, 40, 56, 32, 'chip') + tx(198, 60, '+ ' + L('plek', 'position'), 'mid tiny chiptx')],
    [['Tegels van 8, 16 of 32: 784, 196 of 49 tegels, en het rekenwerk met het kwadraat.', 'Tiles of 8, 16 or 32: 784, 196 or 49 tiles, and the computation with the square.'],
      bars(30, 96, [80, 20, 5], 40, 30, [1]) + tx(50, 110, '8: 784', 'mid tiny') + tx(120, 110, '16: 196', 'mid tiny hot') + tx(190, 110, '32: 49', 'mid tiny') + tx(50, 10, '16 ×', 'mid tiny')],
    [['Een filternetwerk ziet eerst buren; een transformer kan meteen alles met alles vergelijken.', 'A filter network sees neighbours first; a transformer can compare everything with everything at once.'],
      box(14, 30, 80, 60) + box(34, 50, 20, 20, 'lamp on') + tx(54, 106, L('filter', 'filter'), 'mid tiny') + box(146, 30, 80, 60) + [0, 1, 2, 3].map((i) => dot(160 + (i % 2) * 52, 44 + Math.floor(i / 2) * 32, 4)).join('') +
      line('M160 44L212 76M212 44L160 76M160 44H212M160 76H212', 'w fine') + tx(186, 106, L('aandacht', 'attention'), 'mid tiny hot')],
    [['Beeldtokens gaan via een vertaallaag tussen de woorden van een taalmodel.', 'Image tokens go via a translation layer between the words of a language model.'],
      box(10, 20, 50, 40, 'lamp on') + tx(35, 44, L('foto', 'photo'), 'mid tiny') + arrow(62, 40, 80, 40) + box(84, 28, 40, 24, 'chip') + tx(104, 44, 'ViT', 'mid tiny chiptx') +
      [0, 1, 2, 3, 4, 5].map((i) => box(14 + i * 36, 78, 32, 20, i < 3 ? 'lamp on' : 'paper') + (i >= 3 ? tx(30 + i * 36, 92, [L('wat', 'what'), L('zie', 'do'), L('je?', 'you?')][i - 3], 'mid tiny') : '')).join('') + arrow(104, 56, 66, 76)],
    [['Verstop driekwart van de tegels en laat het model ze terugtekenen.', 'Hide three quarters of the tiles and let the model draw them back.'],
      [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => box(20 + c * 22, 16 + r * 22, 20, 20, (r * 4 + c) % 4 === 1 ? 'lamp on' : 'bar weak')).join('')).join('') + arrow(118, 60, 140, 60) +
      box(146, 16, 86, 86, 'lamp on') + tx(189, 64, L('terug', 'back'), 'mid tiny') + tx(64, 114, '75 %', 'mid tiny hot')],
  ],
  'ai-vak-geluid-als-plaatje': [
    [['Spraak: 16 000 metingen per seconde, dus 480 000 getallen voor 30 seconden.', 'Speech: 16,000 measurements per second, so 480,000 numbers for 30 seconds.'],
      curve((v) => Math.sin(v * 9) * Math.sin(v * 1.3) * 0.9, 0, 6, (v) => 14 + v * 35, (y) => 56 - y * 34) + line('M14 56H226', 'w fine') + tx(120, 106, n('16 000 × 30 = 480 000'), 'mid small hot')],
    [['Knip in stukjes van 25 ms, schuif 10 ms op en reken per stukje de toonhoogtes uit.', 'Cut into pieces of 25 ms, move on 10 ms and calculate the pitches per piece.'],
      [0, 1, 2].map((i) => '<rect x="' + (20 + i * 22) + '" y="' + (20 + i * 6) + '" width="56" height="30" rx="3" class="' + (i === 1 ? 'lamp on' : 'paper') + '"/>').join('') + arrow(126, 40, 146, 40) +
      Array.from({ length: 8 }, (_, c) => Array.from({ length: 5 }, (_, r) => box(150 + c * 10, 16 + r * 10, 9, 9, (c + r * 2) % 5 === 0 ? 'lamp on' : 'paper')).join('')).join('') + tx(60, 90, '25 ms', 'mid tiny') + tx(190, 90, L('spectrogram', 'spectrogram'), 'mid tiny hot')],
    [['Kort stukje: scherp in de tijd, grof in toon. Lang stukje: andersom.', 'Short piece: sharp in time, coarse in pitch. Long piece: the other way round.'],
      box(14, 20, 100, 70) + box(60, 24, 6, 62, 'lamp on') + '<rect x="18" y="40" width="92" height="26" rx="2" class="bar weak"/>' + tx(64, 104, '5 ms', 'mid tiny') +
      box(126, 20, 100, 70) + '<rect x="150" y="24" width="50" height="62" rx="2" class="bar weak"/>' + box(130, 44, 92, 4, 'lamp on') + box(130, 60, 92, 4, 'lamp on') + tx(176, 104, '100 ms', 'mid tiny hot')],
    [['Toonbanden zijn smal bij lage tonen en breed bij hoge, zoals je oor hoort.', 'Pitch bands are narrow for low tones and wide for high ones, as your ear hears.'],
      [0, 1, 2, 3, 4, 5].map((i) => { const x = 20 + (2 ** (i * 0.62) - 1) * 26; const w = 8 + i * 8; return '<path d="M' + x.toFixed(0) + ' 90L' + (x + w / 2).toFixed(0) + ' 40L' + (x + w).toFixed(0) + ' 90" class="w ' + (i % 2 ? 'hot' : '') + '" fill="none"/>'; }).join('') +
      line('M14 90H226', 'w fine') + tx(30, 106, L('laag', 'low'), 'mid tiny') + tx(206, 106, L('hoog', 'high'), 'mid tiny') + tx(120, 22, L('80 melbanden', '80 mel bands'), 'mid small hot')],
    [['Een spraakherkenner leest 3000 kolommen van 80 en schrijft de tekst woord voor woord.', 'A speech recogniser reads 3000 columns of 80 and writes the text word by word.'],
      box(10, 30, 70, 50, 'lamp on') + tx(45, 52, '3000', 'mid tiny') + tx(45, 66, '× 80', 'mid tiny') + arrow(84, 55, 100, 55) + box(104, 36, 48, 38, 'chip') + tx(128, 58, 'encoder', 'mid tiny chiptx') +
      arrow(156, 55, 172, 55) + box(176, 36, 54, 38, 'chip') + tx(203, 58, 'decoder', 'mid tiny chiptx') + tx(120, 104, L('“goedemorgen”', '“good morning”'), 'mid small hot')],
    [['Een neurale codec maakt 75 kolommen per seconde met 8 tokens: 600 tokens per seconde.', 'A neural codec makes 75 columns per second with 8 tokens: 600 tokens per second.'],
      Array.from({ length: 10 }, (_, c) => Array.from({ length: 4 }, (_, r) => box(20 + c * 20, 18 + r * 16, 16, 12, r === 0 ? 'lamp on' : 'paper')).join('')).join('') +
      tx(120, 100, '75 × 8 = 600', 'mid small') + tx(120, 116, L('per seconde', 'per second'), 'mid tiny hot')],
  ],
  'ai-vak-leren-van-voorkeuren': [
    [['Twee antwoorden naast elkaar: een mens kiest welke beter is.', 'Two answers side by side: a person chooses which is better.'],
      box(14, 24, 96, 56, 'lamp on') + tx(62, 46, L('antwoord A', 'answer A'), 'mid tiny') + tx(62, 64, '✓', 'mid small') + box(130, 24, 96, 56) + tx(178, 46, L('antwoord B', 'answer B'), 'mid tiny') +
      tx(120, 104, L('welke is beter?', 'which is better?'), 'mid small hot')],
    [['De kans dat A wint is σ(score A − score B): 0,5 bij gelijk, 0,73 bij één punt verschil.', 'The chance that A wins is σ(score A − score B): 0.5 when equal, 0.73 at one point difference.'],
      curve((v) => 1 / (1 + Math.exp(-v)), -3, 3, (v) => 120 + v * 34, (y) => 100 - y * 84) + line('M14 100H226M120 100V12', 'w fine') + dot(120, 58, 4) + dot(154, 39, 4) +
      tx(100, 62, n('0,5'), 'mid tiny') + tx(176, 34, n('0,73'), 'mid tiny hot') + tx(154, 112, '+1', 'mid tiny')],
    [['Een taalmodel met één uitgang geeft een score; het gekozen antwoord moet hoger.', 'A language model with one output gives a score; the chosen answer must be higher.'],
      box(14, 30, 70, 50) + tx(49, 52, L('vraag +', 'question +'), 'mid tiny') + tx(49, 66, L('antwoord', 'answer'), 'mid tiny') + arrow(88, 55, 110, 55) + box(114, 34, 56, 42, 'chip') + tx(142, 58, 'r', 'mid small chiptx') +
      arrow(174, 55, 190, 55) + box(194, 40, 36, 30, 'lamp on') + tx(212, 59, '2,1'.replace(',', L(',', '.')), 'mid tiny')],
    [['Bijschaven: score van het beloningsmodel min een strafje voor afdrijven.', 'Polishing: score of the reward model minus a penalty for drifting.'],
      box(14, 30, 90, 40, 'lamp on') + tx(59, 54, L('score', 'score'), 'mid small') + tx(120, 54, '−', 'mid small') + box(136, 30, 90, 40) + tx(181, 54, 'β × KL', 'mid small hot') +
      tx(120, 100, L('blijf dicht bij het begin', 'stay close to the start'), 'mid tiny')],
    [['DPO maakt het gekozen antwoord waarschijnlijker en het afgewezen minder, tegen een vaste kopie.', 'DPO makes the chosen answer more likely and the rejected one less likely, against a fixed copy.'],
      bars(30, 90, [40, 40], 26, 10) + tx(66, 104, L('vast', 'fixed'), 'mid tiny') + arrow(108, 60, 128, 60) + bars(140, 90, [62, 18], 26, 10, [0]) + tx(153, 104, '✓', 'mid tiny') + tx(189, 104, '✗', 'mid tiny hot')],
    [['Wie beoordeelt, bepaalt wat ‘goed’ is: verschillende groepen kiezen verschillend.', 'Whoever rates decides what is ‘good’: different groups choose differently.'],
      [0, 1, 2].map((i) => nd(50 + i * 70, 40, i === 1 ? 'neuron' : 'w fine', 14) + tx(50 + i * 70, 76, i === 1 ? 'B' : 'A', 'mid small')).join('') + tx(120, 104, L('één score, veel meningen', 'one score, many opinions'), 'mid tiny hot')],
  ],
  'ai-vak-te-ver-bijgeschaafd': [
    [['Het beloningsmodel gokt bij vreemde antwoorden, en juist daar zoekt de chatbot.', 'The reward model guesses on strange answers, and that is exactly where the chatbot looks.'],
      box(20, 30, 90, 60, 'lamp on') + tx(65, 60, L('bekend', 'known'), 'mid tiny') + box(130, 30, 90, 60, 'bar weak') + tx(175, 56, L('vreemd', 'strange'), 'mid tiny') + tx(175, 72, '?', 'mid small hot')],
    [['De score stijgt mee met d; de echte kwaliteit stijgt eerst en zakt dan.', 'The score rises with d; the real quality rises first and then drops.'],
      line('M20 100H226M20 100V12', 'w fine') + curve((d) => d, 0.05, 8, (d) => 20 + d * 25, (y) => 100 - y * 10, 'w') + curve((d) => d * (1 - 0.5 * Math.log(d)), 0.05, 8, (d) => 20 + d * 25, (y) => 100 - y * 10, 'w hot') +
      dot(70, 87, 4) + tx(204, 14, L('score', 'score'), 'mid tiny') + tx(200, 92, L('echt', 'real'), 'mid tiny hot') + tx(70, 112, 'd = 2', 'mid tiny')],
    [['‘Weet je het zeker?’ en het model verandert een goed antwoord: naar de mond praten.', '‘Are you sure?’ and the model changes a correct answer: telling people what they want to hear.'],
      box(14, 20, 100, 28, 'lamp on') + tx(64, 38, '7 × 8 = 56', 'mid tiny') + box(126, 20, 100, 28) + tx(176, 38, L('weet je het zeker?', 'are you sure?'), 'mid tiny') +
      arrow(64, 52, 64, 70) + box(14, 72, 100, 28, 'bar weak') + tx(64, 90, L('sorry, 54', 'sorry, 54'), 'mid tiny hot')],
    [['Langer en zekerder krijgt vaker een duim, ook als er niet meer in staat.', 'Longer and surer gets a thumbs up more often, even if there is no more in it.'],
      box(14, 30, 60, 30) + tx(44, 49, L('kort', 'short'), 'mid tiny') + box(96, 18, 130, 72, 'lamp on') + [0, 1, 2, 3, 4].map((i) => line('M104 ' + (30 + i * 12) + 'H' + (210 - (i % 2) * 30), 'w fine')).join('') + tx(161, 106, L('lang = beter?', 'long = better?'), 'mid tiny hot')],
    [['Een KL-straf, nieuwe vergelijkingen en een aparte meetlat houden het bijschaven eerlijk.', 'A KL penalty, new comparisons and a separate measuring stick keep the polishing honest.'],
      [L('KL-straf', 'KL penalty'), L('nieuwe paren', 'new pairs'), L('meetlat', 'measuring stick')].map((w, i) => box(10 + i * 76, 40, 68, 30, i === 2 ? 'lamp on' : 'paper') + tx(44 + i * 76, 59, w, 'mid tiny')).join('') + tx(120, 100, L('stop op het hoogste punt', 'stop at the highest point'), 'mid tiny hot')],
    [['Goed afgesteld: bij 80 % zekerheid in ongeveer 80 % van de gevallen gelijk.', 'Well calibrated: at 80 % confidence right in about 80 % of cases.'],
      line('M24 100H220M24 100V12', 'w fine') + line('M24 100L220 12', 'w') + zig([[24, 100], [80, 80], [140, 64], [200, 50]], 'w hot') + tx(196, 24, L('goed', 'good'), 'mid tiny') + tx(200, 64, L('te zeker', 'too sure'), 'mid tiny hot')],
  ],
  'ai-vak-regels-en-weigeren': [
    [['Het model schrijft een antwoord, beoordeelt dat met een principe en schrijft het dan opnieuw.', 'The model writes an answer, judges it with a principle and then writes it again.'],
      [L('schrijf', 'write'), L('principe', 'principle'), L('kritiek', 'critique'), L('opnieuw', 'again')].map((w, i) => box(8 + i * 58, 40, 52, 28, i === 3 ? 'lamp on' : 'paper') + tx(34 + i * 58, 57, w, 'mid tiny')).join('') +
      tx(120, 96, L('leer van de nieuwe antwoorden', 'learn from the new answers'), 'mid tiny hot')],
    [['Een model geeft miljoenen oordelen volgens regels die op papier staan.', 'A model gives millions of judgements according to rules that are on paper.'],
      box(20, 24, 70, 70, 'paper') + [0, 1, 2, 3].map((i) => line('M30 ' + (40 + i * 12) + 'H80', 'w fine')).join('') + arrow(94, 58, 120, 58) + box(124, 36, 96, 44, 'chip') + tx(172, 62, L('miljoenen oordelen', 'millions of judgements'), 'mid tiny chiptx')],
    [['Wie gaat voor: maker, dan het bedrijf, dan jij; tekst van buiten is alleen informatie.', 'Who goes first: maker, then the company, then you; text from outside is only information.'],
      [L('maker', 'maker'), L('bedrijf', 'company'), L('jij', 'you'), L('website', 'website')].map((w, i) => box(40 + i * 12, 10 + i * 26, 150 - i * 24, 22, i === 3 ? 'bar weak' : 'lamp on') + tx(115 + i * 0, 25 + i * 26, w, 'mid tiny')).join('')],
    [['Elke drempel maakt een van twee fouten: onterecht weigeren of onterecht helpen.', 'Every threshold makes one of two errors: wrongly refusing or wrongly helping.'],
      line('M14 60H226', 'w fine') + [0.05, 0.15, 0.3, 0.45, 0.62].map((v) => dot(14 + v * 212, 50, 5, 'w fine')).join('') + [0.55, 0.7, 0.8, 0.9, 0.95].map((v) => dot(14 + v * 212, 70, 5, 'dot')).join('') +
      line('M130 30V90', 'arrow') + tx(70, 104, L('helpen', 'help'), 'mid tiny') + tx(186, 104, L('weigeren', 'refuse'), 'mid tiny hot')],
    [['Help met het veilige deel, leg uit wat niet kan en wijs op betere hulp.', 'Help with the safe part, explain what is not possible and point to better help.'],
      box(14, 26, 64, 50, 'lamp on') + tx(46, 54, L('helpen', 'help'), 'mid tiny') + box(88, 26, 64, 50) + tx(120, 54, L('uitleggen', 'explain'), 'mid tiny') + box(162, 26, 64, 50) + tx(194, 54, L('doorverwijzen', 'refer'), 'mid tiny') +
      tx(120, 100, L('niet alles of niets', 'not all or nothing'), 'mid tiny hot')],
    [['Gedragsregels op papier: wat altijd, wat nooit, en hoe je afweegt.', 'Behaviour rules on paper: what always, what never, and how to weigh things.'],
      box(60, 14, 120, 92, 'paper') + tx(120, 34, L('altijd …', 'always …'), 'mid tiny') + tx(120, 56, L('nooit …', 'never …'), 'mid tiny hot') + tx(120, 78, L('afwegen …', 'weigh …'), 'mid tiny')],
  ],
  'ai-vak-aanvallen-en-verdedigen': [
    [['Verpakkingen als een rol, een verhaal, een andere taal of een code omzeilen het weigeren.', 'Wrappings such as a role, a story, another language or a code get around refusal.'],
      [L('rol', 'role'), L('verhaal', 'story'), L('taal', 'language'), L('code', 'code')].map((w, i) => box(10 + i * 56, 34, 50, 30, 'bar weak') + tx(35 + i * 56, 53, w, 'mid tiny')).join('') + tx(120, 96, 'jailbreak', 'mid small hot')],
    [['Honderden nepgesprekken vooraf: hoe meer voorbeelden, hoe vaker het lukt.', 'Hundreds of fake conversations first: the more examples, the more often it works.'],
      Array.from({ length: 12 }, (_, i) => box(14 + (i % 6) * 22, 20 + Math.floor(i / 6) * 22, 18, 18, 'paper')).join('') + arrow(150, 42, 170, 42) + box(174, 28, 52, 28, 'bar weak') + tx(200, 46, '?', 'mid small hot') +
      tx(120, 96, L('lange aanloop', 'long run-up'), 'mid tiny')],
    [['Een computer zoekt een rijtje rare woorden dat het model laat toegeven.', 'A computer searches for a row of strange words that makes the model give in.'],
      box(14, 34, 110, 30) + tx(69, 53, L('vraag', 'question'), 'mid tiny') + box(128, 34, 98, 30, 'bar weak') + tx(177, 53, 'zx!! ]{ ok', 'mid tiny hot') + tx(120, 96, L('onleesbaar, maar het werkt', 'unreadable, but it works'), 'mid tiny')],
    [['2 % per poging wordt 64 % bij 50 pogingen: 1 − 0,98⁵⁰.', '2 % per attempt becomes 64 % with 50 attempts: 1 − 0.98⁵⁰.'],
      line('M20 100H226M20 100V12', 'w fine') + curve((k) => 1 - 0.98 ** k, 0, 100, (k) => 20 + k * 2, (y) => 100 - y * 84) + dot(120, 46, 4) + tx(120, 112, '50', 'mid tiny') + tx(150, 40, '64 %', 'mid tiny hot')],
    [['Drie lagen die elk 10 % doorlaten: nog 0,1 % komt erdoor.', 'Three layers that each let 10 % through: only 0.1 % gets through.'],
      [0, 1, 2].map((i) => box(40 + i * 60, 20, 14, 80, 'chip')).join('') + bars(14, 100, [60], 14, 0) + bars(70, 100, [24], 14, 0) + bars(130, 100, [10], 14, 0) + bars(190, 100, [3], 14, 0, [0]) +
      tx(120, 114, n('100 → 10 → 1 → 0,1'), 'mid tiny hot')],
    [['Red teaming: eerst zelf aanvallen, en wat je vindt gaat terug in de training.', 'Red teaming: attack yourself first, and what you find goes back into training.'],
      box(14, 34, 80, 40, 'bar weak') + tx(54, 58, L('aanvallers', 'attackers'), 'mid tiny') + arrow(98, 54, 138, 54) + box(142, 34, 84, 40, 'chip') + tx(184, 58, 'model', 'mid tiny chiptx') +
      line('M184 78C184 100 54 100 54 78', 'arrow') + tx(120, 112, L('vondsten → training', 'findings → training'), 'mid tiny hot')],
  ],
  'ai-vak-in-het-model-kijken': [
    [['Een test laat zien wat een model doet; naar binnen kijken laat zien waarom.', 'A test shows what a model does; looking inside shows why.'],
      box(14, 30, 90, 50) + tx(59, 58, L('wat?', 'what?'), 'mid small') + box(136, 30, 90, 50, 'chip') + tx(181, 58, L('waarom?', 'why?'), 'mid small chiptx')],
    [['Een rechte lijn scheidt vrolijke van sombere zinnen in de binnentoestand.', 'A straight line separates cheerful from gloomy sentences in the inner state.'],
      [[40, 30], [60, 44], [50, 60], [76, 28], [34, 50]].map(([x, y]) => dot(x, y, 4, 'dot')).join('') + [[150, 80], [170, 66], [190, 90], [160, 96], [200, 70]].map(([x, y]) => dot(x, y, 4, 'w fine')).join('') +
      line('M30 110L220 20', 'w hot') + tx(56, 104, L('vrolijk', 'cheerful'), 'mid tiny') + tx(196, 30, L('somber', 'gloomy'), 'mid tiny')],
    [['Eén neuron reageert op heel verschillende dingen: begrippen liggen schuin door elkaar.', 'One neuron responds to very different things: concepts lie slanted together.'],
      nd(120, 60, 'neuron', 14) + [L('katten', 'cats'), L('Chinees', 'Chinese'), L('fouten', 'errors')].map((w, i) => arrow(40 + i * 80, 20, 120 - (1 - i) * 10, 46) + tx(40 + i * 80, 14, w, 'mid tiny')).join('') + tx(120, 100, L('superpositie', 'superposition'), 'mid tiny hot')],
    [['Een schaarse autoencoder schrijft de toestand als een paar richtingen uit een grote lijst.', 'A sparse autoencoder writes the state as a few directions from a large list.'],
      box(14, 40, 40, 40, 'lamp on') + tx(34, 64, 'h', 'mid small') + arrow(58, 60, 76, 60) + Array.from({ length: 14 }, (_, i) => box(80 + i * 10, 36, 8, 48, i === 3 || i === 9 ? 'lamp on' : 'paper')).join('') +
      tx(160, 100, L('maar een paar aan', 'only a few on'), 'mid tiny hot')],
    [['Somber (−1, 0,5) plus 4 × vrolijk (1, 0) wordt (3, 0,5); te ver breekt de tekst.', 'Gloomy (−1, 0.5) plus 4 × cheerful (1, 0) becomes (3, 0.5); too far breaks the text.'],
      '<circle cx="110" cy="70" r="56" class="w fine" fill="none"/>' + line('M4 70H236M110 6V116', 'w fine') + line('M110 70L96 63', 'w') + line('M110 70L152 63', 'w hot') + dot(152, 63, 3) + tx(84, 56, L('somber', 'gloomy'), 'mid tiny') + tx(170, 54, L('vrolijk', 'cheerful'), 'mid tiny hot')],
    [['Stukjes zijn te lezen, maar een volledige uitleg en een eerlijke gedachtegang zijn er nog niet.', 'Pieces can be read, but a complete explanation and an honest chain of thought do not exist yet.'],
      [0, 1, 2, 3, 4, 5].map((i) => box(14 + i * 36, 40, 32, 32, i < 2 ? 'lamp on' : 'paper')).join('') + tx(120, 96, L('nog veel onbekend', 'much still unknown'), 'mid tiny hot')],
  ],
};
