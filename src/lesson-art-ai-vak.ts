/**
 * Tekeningen bij de vakroute van Hoe AI werkt (content/ai-vak-lessen.ts): één per uitlegkaart, met de getallen van het voorbeeld.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const n = (s: string): string => (lang === 'en' ? s.replace(/(\d),(\d)/g, '$1.$2').replace(/; /g, ', ') : s);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
/** Een rij of kolom getallen in vakjes. */
const cells = (x: number, y: number, vals: string[], vertical = false, s = 26, hl: number[] = []): string =>
  vals.map((v, i) => box(x + (vertical ? 0 : i * s), y + (vertical ? i * s : 0), s - 2, s - 2, hl.includes(i) ? 'lamp on' : 'paper') + tx(x + (vertical ? 0 : i * s) + (s - 2) / 2, y + (vertical ? i * s : 0) + s / 2 + 3, v, 'mid small')).join('');
const curve = (f: (v: number) => number, x0: number, x1: number, X: (v: number) => number, Y: (v: number) => number, cls = 'w hot'): string => {
  let d = '';
  for (let v = x0; v <= x1 + 1e-9; v += (x1 - x0) / 40) d += (d ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(v).toFixed(1);
  return '<path d="' + d + '" class="' + cls + '" fill="none"/>';
};
const valley = (extra: string): string => {
  const X = (v: number) => 30 + v * 26, Y = (v: number) => 104 - (v - 3) ** 2 * 9;
  return '<path d="M20 104H226" class="w fine"/>' + curve((v) => v, -0.2, 6.2, X, (v) => Y(v)) + tx(X(3), 117, '3', 'mid tiny') + extra.replace(/\{X(-?[\d.]+)\}/g, (_, v) => X(+v).toFixed(1)).replace(/\{Y(-?[\d.]+)\}/g, (_, v) => Y(+v).toFixed(1));
};
const bar = (x: number, p: number, label: string, right = false): string => '<rect x="' + x + '" y="' + (96 - p * 80) + '" width="34" height="' + p * 80 + '" rx="3" class="bar ' + (right ? 'strong' : 'weak') + '"/>' + tx(x + 17, 110, label, 'mid tiny') + tx(x + 17, 90 - p * 80, n(p.toFixed(2).replace('.', ',')), 'mid tiny');

const nd = (x: number, y: number, label: string, cls = 'neuron', r = 16): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>' + tx(x, y + 4, label, 'mid tiny');
const edge = (x1: number, x2: number, y: number, label: string, hot = false): string => '<path d="M' + x1 + ' ' + y + 'H' + x2 + '" class="w' + (hot ? ' hot' : '') + '"/>' + tx((x1 + x2) / 2, y - 8, label, 'mid tiny' + (hot ? ' hot' : ''));
const net = (w1: string, w2: string, h: string, y: string, hot1 = false, hot2 = false): string =>
  nd(24, 50, 'x=1') + edge(40, 92, 50, w1, hot1) + nd(108, 50, h) + edge(124, 176, 50, w2, hot2) + nd(192, 50, y) + tx(108, 82, 'ReLU', 'mid tiny');
const back = (x1: number, x2: number, label: string): string => '<path d="M' + x1 + ' 96H' + x2 + '" class="arrow"/>' + tx((x1 + x2) / 2, 112, label, 'mid tiny hot');
const g = (x: number, y: number, rows: number[][], s = 16, hl?: (v: number) => string): string => rows.map((r, i) => r.map((v, j) => box(x + j * s, y + i * s, s - 2, s - 2, hl ? hl(v) : v ? 'lamp on' : 'paper') + tx(x + j * s + (s - 2) / 2, y + i * s + s / 2 + 2, n(String(v).replace('-', '−').replace('.', ',')), 'mid tiny')).join('')).join('');

export const AI_VAK_ART: Record<string, Art[]> = {
  'ai-vak-rekenen-met-rijen-en-tabellen': [
    [['Een dag wordt de rij (18, 3, 0) en een plaatje van 28 bij 28 puntjes een rij van 784 getallen.', 'A day becomes the row (18, 3, 0) and a picture of 28 by 28 dots a row of 784 numbers.'],
      tx(30, 30, '{sun} ' + L('dag', 'day'), 'mid small') + arrow(60, 26, 84, 26) + cells(90, 12, ['18', '3', '0']) +
      [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => '<rect x="' + (14 + j * 9) + '" y="' + (62 + i * 9) + '" width="8" height="8" class="pixel ' + ((i + j) % 3 ? 'off' : 'on') + '"/>').join('')).join('') +
      arrow(60, 80, 84, 80) + cells(90, 66, ['0', '0,2', '0,9', '…'], false, 34) + tx(160, 112, L('784 getallen', '784 numbers'), 'mid tiny')],
    [['2 × 1 + 0 × 3 + 1 × 2 = 4: elk paar keer elkaar, en dan alles bij elkaar.', '2 × 1 + 0 × 3 + 1 × 2 = 4: each pair multiplied, then everything added.'],
      cells(40, 14, ['2', '0', '1']) + tx(20, 32, 'x', 'mid small') + cells(40, 56, ['1', '3', '2']) + tx(20, 74, 'w', 'mid small') +
      tx(160, 40, '2 + 0 + 2', 'mid small') + tx(160, 74, '= 4', 'mid big hot') + tx(120, 110, 'x · w = 4', 'mid small')],
    [['De tabel heeft twee rijen. Met ingang (3, 1, 2) geeft rij één 7 en rij twee −1.', 'The table has two rows. With input (3, 1, 2) row one gives 7 and row two −1.'],
      '<path d="M18 26V82M100 26V82" class="w"/>' + cells(22, 28, ['1', '0', '2']) + cells(22, 56, ['0', '1', '−1']) + tx(112, 58, '·', 'mid big') +
      cells(124, 18, ['3', '1', '2'], true, 24) + tx(164, 58, '=', 'mid big') + cells(180, 30, ['7', '−1'], true, 28, [0]) + tx(60, 110, L('2 neuronen', '2 neurons'), 'mid tiny') + tx(194, 110, '(7; −1)', 'mid tiny')],
    [['De knik maakt van −1 een 0: (7, −1) wordt (7, 0).', 'The bend turns −1 into 0: (7, −1) becomes (7, 0).'],
      '<path d="M30 90H120M75 100V20" class="w fine"/><path d="M30 80H75L115 30" class="w hot" fill="none"/>' + tx(75, 112, 'ReLU', 'mid tiny') +
      cells(140, 30, ['7', '−1'], true, 28) + arrow(170, 58, 186, 58) + cells(192, 30, ['7', '0'], true, 28, [0])],
    [['784 × 100 gewichten plus 100 drempels zijn 78 500 getallen in één laag.', '784 × 100 weights plus 100 biases are 78,500 numbers in one layer.'],
      box(20, 20, 120, 70, 'chip') + tx(80, 50, '100 × 784', 'mid small chiptx') + tx(80, 72, L('gewichten', 'weights'), 'mid tiny chiptx') + box(150, 20, 22, 70, 'part') + tx(161, 14, '+100', 'mid tiny') + tx(206, 50, L('drempels', 'biases'), 'mid tiny') + tx(120, 114, n('78 400 + 100 = 78 500'), 'mid small hot')],
    [['Elke rij kan tegelijk: duizenden kleine kernen doen er elk één.', 'Every row can go at once: thousands of small cores each do one.'],
      box(10, 18, 90, 84, 'chip') + [0, 1, 2, 3, 4, 5].map((i) => '<path d="M18 ' + (28 + i * 13) + 'H92" class="w fine"/>').join('') + tx(55, 114, L('rijen', 'rows'), 'mid tiny') +
      [0, 1, 2, 3, 4, 5].map((i) => arrow(102, 28 + i * 13, 130, 28 + i * 13)).join('') +
      [0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2, 3].map((j) => '<rect x="' + (136 + j * 22) + '" y="' + (22 + i * 13) + '" width="18" height="10" rx="2" class="lamp on"/>').join('')).join('') + tx(180, 114, L('kernen', 'cores'), 'mid tiny')],
  ],
  'ai-vak-helling-en-leren': [
    [['De fout (w − 3)² is een dal. Bij w = 5 is de fout 4, bij w = 3 is hij 0.', 'The error (w − 3)² is a valley. At w = 5 the error is 4, at w = 3 it is 0.'],
      valley('<circle cx="{X5}" cy="{Y5}" r="6" class="hot"/>' + '<text x="{X5}" y="{Y5}" dx="10" class="tx small">4</text><circle cx="{X3}" cy="{Y3}" r="4" class="dot"/>')],
    [['Bij w = 5 is de helling 2 × 2 = 4: naar rechts stijgt de fout, dus je moet naar links.', 'At w = 5 the slope is 2 × 2 = 4: to the right the error rises, so you must go left.'],
      valley('<path d="M{X4} 104L{X6} 32" class="w thick"/><circle cx="{X5}" cy="{Y5}" r="6" class="hot"/>') + tx(100, 60, L('helling 4', 'slope 4'), 'mid small') + arrow(118, 74, 84, 74)],
    [['5 − 0,1 × 4 = 4,6: de fout zakt van 4 naar 2,56.', '5 − 0.1 × 4 = 4.6: the error drops from 4 to 2.56.'],
      valley('<circle cx="{X5}" cy="{Y5}" r="6" class="dot"/><circle cx="{X4.6}" cy="{Y4.6}" r="6" class="hot"/>') + tx(120, 16, n('5 − 0,1 × 4 = 4,6'), 'mid small')],
    [['Met leersnelheid 1,1 spring je van 5 naar 0,6: verder weg dan eerst.', 'With learning rate 1.1 you jump from 5 to 0.6: further away than before.'],
      valley('<circle cx="{X5}" cy="{Y5}" r="6" class="dot"/><circle cx="{X0.6}" cy="{Y0.6}" r="6" class="hot"/><path d="M{X5} {Y5}Q{X3} 30 {X0.6} {Y0.6}" class="w dash" fill="none"/>') + tx(120, 14, n('5 − 1,1 × 4 = 0,6'), 'mid small bad')],
    [['De helling gaat terug door de ketting: 6 keer 3 is 18.', 'The slope goes back through the chain: 6 times 3 is 18.'],
      box(10, 40, 40, 32, 'part') + tx(30, 60, 'w = 3', 'mid tiny') + arrow(52, 56, 82, 56) + tx(67, 48, '× 3', 'mid tiny') + box(86, 40, 40, 32, 'part') + tx(106, 60, 'y = 9', 'mid tiny') +
      arrow(128, 56, 158, 56) + box(162, 40, 68, 32, 'part') + tx(196, 60, '(y − 6)²', 'mid tiny') +
      '<path d="M196 82Q150 104 106 82M106 82Q70 104 30 82" class="w hot" fill="none"/>' + tx(120, 114, '6 × 3 = 18', 'mid small hot')],
    [['Elk gewicht krijgt een eigen helling. Samen vormen ze één lange rij.', 'Every weight gets its own slope. Together they form one long row.'],
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<circle cx="' + (26 + i * 26) + '" cy="40" r="9" class="neuron"/>' + arrow(26 + i * 26, 52, 26 + i * 26, 70)).join('') +
      cells(14, 74, ['0,4', '−1', '0,1', '2', '0', '0,7', '−2', '…'], false, 26) + tx(120, 18, L('miljarden gewichten', 'billions of weights'), 'mid tiny')],
  ],
  'ai-vak-kansen-en-verlies': [
    [['Eerst drie losse scores: kat 2, hond 1 en vogel 0.', 'First three separate scores: cat 2, dog 1 and bird 0.'],
      cells(40, 40, ['2', '1', '0'], false, 54, [0]) + tx(66, 30, L('kat', 'cat'), 'mid tiny') + tx(120, 30, L('hond', 'dog'), 'mid tiny') + tx(174, 30, L('vogel', 'bird'), 'mid tiny') + tx(120, 112, L('nog geen kansen', 'not probabilities yet'), 'mid tiny')],
    [['Softmax maakt er 0,67, 0,24 en 0,09 van: samen precies 1.', 'Softmax turns them into 0.67, 0.24 and 0.09: exactly 1 together.'],
      bar(40, 0.67, L('kat', 'cat'), true) + bar(100, 0.24, L('hond', 'dog')) + bar(160, 0.09, L('vogel', 'bird')) + '<path d="M20 96H220" class="w fine"/>'],
    [['Hoe kleiner de kans op het goede antwoord, hoe groter het verlies: bij 0,67 is het ongeveer 0,4.', 'The smaller the probability of the right answer, the bigger the loss: at 0.67 it is about 0.4.'],
      '<path d="M30 100H226M30 100V10" class="w fine"/>' + curve((v) => v, 0.03, 1, (p) => 30 + p * 190, (p) => 100 - Math.min(90, -Math.log(p) * 25)) +
      '<circle cx="' + (30 + 0.67 * 190).toFixed(1) + '" cy="' + (100 + Math.log(0.67) * 25).toFixed(1) + '" r="5" class="hot"/>' + tx(160, 80, n('−ln 0,67 ≈ 0,4'), 'mid tiny') + tx(30, 114, '0', 'mid tiny') + tx(220, 114, '1', 'mid tiny') + tx(80, 24, L('verlies', 'loss'), 'tiny')],
    [['De helling is de kans min het goede antwoord: de kat-score moet omhoog, de rest omlaag.', 'The slope is the probability minus the right answer: the cat score must go up, the rest down.'],
      cells(14, 30, ['0,67', '0,24', '0,09'], true, 26).replace(/width="24"/g, 'width="40"').replace(/x="26"/g, 'x="34"') + tx(74, 66, '−', 'mid big') + cells(90, 30, ['1', '0', '0'], true, 26) + tx(130, 66, '=', 'mid big') +
      cells(146, 30, ['−0,33', '0,24', '0,09'], true, 26, [0]).replace(/width="24"/g, 'width="46"').replace(/x="158"/g, 'x="169"') + tx(212, 46, '↑', 'mid small ok') + tx(212, 72, '↓', 'mid small') + tx(212, 98, '↓', 'mid small')],
    [['18 graden voorspeld en 20 gekregen: de fout is (20 − 18)² = 4.', '18 degrees predicted and 20 measured: the error is (20 − 18)² = 4.'],
      '<path d="M30 96H220" class="w fine"/>' + '<rect x="60" y="' + (96 - 72) + '" width="40" height="72" rx="3" class="bar weak"/><rect x="140" y="' + (96 - 80) + '" width="40" height="80" rx="3" class="bar strong"/>' +
      tx(80, 110, L('voorspeld 18', 'predicted 18'), 'mid tiny') + tx(160, 110, L('echt 20', 'real 20'), 'mid tiny') + tx(120, 12, '(20 − 18)² = 4', 'mid small hot')],
    [['Een goed afgesteld model zit op de schuine lijn: 80 procent zeker is 80 procent goed. Een te zeker model zit eronder.', 'A well-calibrated model sits on the diagonal: 80 percent sure is 80 percent right. An overconfident model sits below it.'],
      '<path d="M40 104H210M40 104V14" class="w fine"/><path d="M40 104L210 14" class="w dash"/>' + curve((v) => v, 0, 1, (p) => 40 + p * 170, (p) => 104 - (p * 0.8 + p * p * 0.05) * 90) +
      tx(124, 116, L('zekerheid', 'confidence'), 'mid tiny') + tx(16, 60, L('goed', 'right'), 'mid tiny') + tx(170, 70, L('te zeker', 'too sure'), 'mid tiny hot')],
  ],
  'ai-vak-terugrekenen-door-lagen': [
    [['Vooruit: 1 keer 2 is 2, de knik laat 2 staan, en 3 keer 2 is 6. Het doel was 4.', 'Forward: 1 times 2 is 2, the bend leaves 2, and 3 times 2 is 6. The target was 4.'],
      net('×2', '×3', 'h=2', 'y=6') + tx(226, 54, '≠ 4', 'mid tiny bad')],
    [['Het foutsignaal aan de uitgang is 2 keer (6 − 4) = 4.', 'The error signal at the output is 2 times (6 − 4) = 4.'],
      net('×2', '×3', 'h=2', 'y=6') + back(214, 176, '2 × (6 − 4) = 4')],
    [['De helling voor het laatste gewicht is het foutsignaal keer h: 4 × 2 = 8.', 'The slope for the last weight is the error signal times h: 4 × 2 = 8.'],
      net('×2', '×3', 'h=2', 'y=6', false, true) + back(196, 124, '4 × 2 = 8')],
    [['Terug naar het verborgen neuron: 4 × 3 = 12. De knik laat het door, dus het eerste gewicht krijgt 12.', 'Back to the hidden neuron: 4 × 3 = 12. The bend lets it through, so the first weight gets 12.'],
      net('×2', '×3', 'h=2', 'y=6', true, false) + back(196, 40, '4 × 3 = 12 → 12 × 1 = 12')],
    [['Na één stap is w₁ 1,4 en w₂ 2,6, en zakt de fout van 4 naar 0,13.', 'After one step w₁ is 1.4 and w₂ is 2.6, and the error drops from 4 to 0.13.'],
      tx(60, 40, n('w₁: 2 → 1,4'), 'mid small') + tx(60, 70, n('w₂: 3 → 2,6'), 'mid small') + bar(140, 0.8, L('fout 4', 'error 4')) + bar(190, 0.03, n(L('fout 0,13', 'error 0,13')), true)],
    [['In een diep netwerk wordt het signaal laag voor laag zwakker. Een verbinding die een laag overslaat, brengt het direct terug.', 'In a deep network the signal gets weaker layer by layer. A connection that skips a layer brings it straight back.'],
      [0, 1, 2, 3, 4, 5].map((i) => '<circle cx="' + (24 + i * 38) + '" cy="70" r="' + (14 - i * 2) + '" class="neuron"/>' + (i < 5 ? '<path d="M' + (38 + i * 38 - i * 2) + ' 70H' + (48 + i * 38) + '" class="w fine"/>' : '')).join('') +
      '<path d="M24 54Q119 -10 214 60" class="w hot" fill="none"/>' + tx(119, 112, L('signaal wordt zwakker', 'signal gets weaker'), 'mid tiny') + tx(119, 20, L('overslaan', 'skip'), 'mid tiny hot')],
  ],
  'ai-vak-filters-uitgerekend': [
    [['Het filter −1, 1 schuift over 0, 0, 1, 1, 1 en geeft alleen een 1 bij de rand.', 'The filter −1, 1 slides over 0, 0, 1, 1, 1 and only gives a 1 at the edge.'],
      cells(40, 14, ['0', '0', '1', '1', '1'], false, 28, [2, 3, 4]) + cells(68, 50, ['−1', '1'], false, 28) + tx(30, 68, L('filter', 'filter'), 'mid tiny') +
      cells(54, 86, ['0', '1', '0', '0'], false, 28, [1]) + tx(30, 104, '=', 'mid small')],
    [['Een filter met in elke rij −1, 0, 1 geeft een groot getal waar links donker en rechts licht is.', 'A filter with −1, 0, 1 in every row gives a big number where the left is dark and the right is light.'],
      g(20, 20, [[0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1], [0, 0, 1, 1]], 20) + tx(118, 64, '×', 'mid big') + g(140, 34, [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], 22, (v) => (v > 0 ? 'lamp on' : v < 0 ? 'bar weak' : 'paper')) + tx(60, 112, L('plaatje', 'picture'), 'mid tiny') + tx(172, 112, L('filter', 'filter'), 'mid tiny')],
    [['Een filter van 3 past op 5 puntjes op 3 plekken. Een plaatje van 28 met een filter van 5 geeft 24.', 'A filter of 3 fits on 5 dots in 3 places. A picture of 28 with a filter of 5 gives 24.'],
      g(14, 14, [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], 16) + '<rect x="14" y="14" width="46" height="46" rx="3" class="w hot" fill="none"/>' + tx(104, 58, '→', 'mid big') +
      g(130, 30, [[0, 0, 0], [0, 0, 0], [0, 0, 0]], 16) + tx(54, 108, '5 − 3 + 1 = 3', 'mid tiny') + tx(170, 108, '28 − 5 + 1 = 24', 'mid tiny')],
    [['Een gewone laag van 784 naar 784 heeft ongeveer 615 000 gewichten, een filterlaag met 32 filters maar 320.', 'An ordinary layer from 784 to 784 has about 615,000 weights, a filter layer with 32 filters only 320.'],
      '<rect x="20" y="12" width="96" height="88" rx="3" class="bar weak"/><rect x="160" y="90" width="12" height="10" rx="2" class="bar strong"/>' + tx(68, 60, n('615 000'), 'mid small') + tx(166, 82, '320', 'mid small') +
      tx(68, 114, L('gewone laag', 'ordinary layer'), 'mid tiny') + tx(166, 114, L('filters', 'filters'), 'mid tiny')],
    [['De eerste laag vindt randen, de volgende hoeken en rondjes, en verderop ontstaan ogen en gezichten.', 'The first layer finds edges, the next corners and circles, and further on eyes and faces appear.'],
      '<path d="M20 40H50M20 60L50 30M35 75V105" class="w"/>' + arrow(60, 64, 80, 64) + '<path d="M92 40H112V60M92 90a12 12 0 1 0 24 0a12 12 0 1 0-24 0" class="w"/>' + arrow(126, 64, 146, 64) +
      '<circle cx="192" cy="64" r="30" class="w" fill="none"/><circle cx="182" cy="56" r="4" class="hot"/><circle cx="202" cy="56" r="4" class="hot"/><path d="M180 76Q192 86 204 76" class="w" fill="none"/>' +
      tx(35, 116, L('randen', 'edges'), 'mid tiny') + tx(104, 116, L('vormen', 'shapes'), 'mid tiny') + tx(192, 116, L('dingen', 'things'), 'mid tiny')],
    [['Een herkenner die koeien alleen in het gras zag, mist een koe op het strand.', 'A recogniser that only saw cows on grass misses a cow on the beach.'],
      '<rect x="10" y="66" width="100" height="40" rx="3" class="bar strong"/><rect x="130" y="66" width="100" height="40" fill="#ffe1a6"/>' +
      '<ellipse cx="60" cy="58" rx="26" ry="14" class="part"/><ellipse cx="180" cy="58" rx="26" ry="14" class="part"/>' + tx(60, 26, '✓ ' + L('koe', 'cow'), 'mid small ok') + tx(180, 26, '✗ ' + L('geen koe?', 'no cow?'), 'mid small bad')],
  ],
  'ai-vak-aandacht-uitgerekend': [
    [['Elk woord krijgt een vraag, een sleutel en een waarde.', 'Every word gets a query, a key and a value.'],
      [L('de', 'the'), L('kat', 'cat'), L('sliep', 'slept')].map((w, i) => tx(40 + i * 80, 22, w, 'mid small') + ['q', 'k', 'v'].map((r, j) => box(22 + i * 80, 32 + j * 26, 36, 22, j === 0 ? 'lamp on' : 'paper') + tx(40 + i * 80, 47 + j * 26, r, 'mid tiny')).join('')).join('')],
    [['De vraag van sliep is (1, 0). Met de sleutels geeft dat de scores 0, 2 en 1.', 'The query of slept is (1, 0). With the keys that gives the scores 0, 2 and 1.'],
      box(10, 46, 46, 26, 'lamp on') + tx(33, 63, '(1; 0)', 'mid tiny') + [[L('de', 'the'), '(0; 1)', '0'], [L('kat', 'cat'), '(2; 0)', '2'], [L('sliep', 'slept'), '(1; 1)', '1']].map(([w, k, sc], i) =>
        arrow(58, 59, 96, 22 + i * 36) + tx(124, 26 + i * 36, w, 'mid tiny') + box(150, 12 + i * 36, 44, 24) + tx(172, 28 + i * 36, n(k), 'mid tiny') + tx(216, 28 + i * 36, sc, 'mid small' + (i === 1 ? ' hot' : ''))).join('')],
    [['Na delen door 1,41 en softmax: de 0,14, kat 0,58 en sliep 0,28.', 'After dividing by 1.41 and softmax: the 0.14, cat 0.58 and slept 0.28.'],
      bar(40, 0.14, L('de', 'the')) + bar(100, 0.58, L('kat', 'cat'), true) + bar(160, 0.28, L('sliep', 'slept')) + '<path d="M20 96H220" class="w fine"/>'],
    [['De gemengde waarde is 0,14 × (0, 1) + 0,58 × (4, 0) + 0,28 × (2, 2) ≈ (2,87, 0,71).', 'The mixed value is 0.14 × (0, 1) + 0.58 × (4, 0) + 0.28 × (2, 2) ≈ (2.87, 0.71).'],
      [['0,14', '(0; 1)'], ['0,58', '(4; 0)'], ['0,28', '(2; 2)']].map(([wt, v], i) => tx(40, 30 + i * 26, n(wt) + ' ×', 'mid tiny') + box(64, 16 + i * 26, 50, 22) + tx(89, 31 + i * 26, n(v), 'mid tiny')).join('') +
      '<path d="M122 20V90" class="w fine"/>' + arrow(130, 56, 152, 56) + box(156, 42, 74, 28, 'lamp on') + tx(193, 60, n('(2,87; 0,71)'), 'mid tiny')],
    [['Bij 3 woorden zijn er 9 scores, bij 6 woorden al 36: twee keer zo lang is vier keer zoveel werk.', 'With 3 words there are 9 scores, with 6 words already 36: twice as long is four times the work.'],
      g(20, 30, [[1, 1, 1], [1, 1, 1], [1, 1, 1]], 16, () => 'lamp on').replace(/>1</g, '><') + tx(44, 100, '3 × 3 = 9', 'mid tiny') +
      g(120, 12, [0, 1, 2, 3, 4, 5].map(() => [1, 1, 1, 1, 1, 1]), 14, () => 'lamp on').replace(/>1</g, '><') + tx(162, 112, '6 × 6 = 36', 'mid tiny hot')],
    [['De kat beet de hond en de hond beet de kat hebben dezelfde woorden. Alleen de plek maakt het verschil.', 'The cat bit the dog and the dog bit the cat have the same words. Only the position makes the difference.'],
      [[L('kat', 'cat'), L('beet', 'bit'), L('hond', 'dog')], [L('hond', 'dog'), L('beet', 'bit'), L('kat', 'cat')]].map((ws, r) => ws.map((w, i) => box(30 + i * 64, 22 + r * 46, 54, 26) + tx(57 + i * 64, 39 + r * 46, w, 'mid tiny') + tx(57 + i * 64, 60 + r * 46, String(i + 1), 'mid tiny hot')).join('')).join('')],
  ],
  'ai-vak-evalueren': [
    [['Van 10 000 mails gaan er 8000 naar leren, 1000 naar kiezen en 1000 naar de eindtoets.', 'Of 10,000 emails, 8000 go to learning, 1000 to choosing and 1000 to the final test.'],
      '<rect x="20" y="40" width="160" height="34" rx="3" fill="#cfe3ff"/><rect x="180" y="40" width="20" height="34" fill="#ffe1a6"/><rect x="200" y="40" width="20" height="34" rx="3" fill="#d8f0d2"/>' +
      tx(100, 61, L('leren 8000', 'learn 8000'), 'mid small') + tx(190, 30, L('kiezen', 'choose'), 'mid tiny') + tx(212, 92, L('toets', 'test'), 'mid tiny') + tx(190, 61, '1k', 'mid tiny') + tx(210, 61, '1k', 'mid tiny') + tx(100, 108, L('de toets pas aan het eind', 'the test only at the end'), 'mid tiny')],
    [['Bij drempel 0,5: 8 gevangen, 3 vals alarm, 1 gemist en 8 terecht doorgelaten.', 'At threshold 0.5: 8 caught, 3 false alarms, 1 missed and 8 rightly let through.'],
      box(70, 14, 70, 44, 'lamp on') + box(144, 14, 70, 44) + box(70, 62, 70, 44) + box(144, 62, 70, 44, 'lamp on') +
      tx(105, 34, '8', 'mid small') + tx(105, 50, L('gevangen', 'caught'), 'mid tiny') + tx(179, 34, '3', 'mid small') + tx(179, 50, L('vals alarm', 'false alarm'), 'mid tiny') +
      tx(105, 82, '1', 'mid small') + tx(105, 98, L('gemist', 'missed'), 'mid tiny') + tx(179, 82, '8', 'mid small') + tx(179, 98, L('terecht door', 'rightly through'), 'mid tiny') +
      tx(36, 40, L('gemeld', 'flagged'), 'mid tiny') + tx(36, 88, L('door', 'through'), 'mid tiny')],
    [['Precisie is 8 van de 11 meldingen, vangst is 8 van de 9 spammails.', 'Precision is 8 of the 11 reports, recall is 8 of the 9 spam emails.'],
      bar(50, 0.73, L('precisie', 'precision'), true) + bar(150, 0.89, L('vangst', 'recall'), true)],
    [['Een model dat altijd geen spam zegt, heeft 95 procent goed en vangt toch niets.', 'A model that always says not spam gets 95 percent right and still catches nothing.'],
      Array.from({ length: 20 }, (_, i) => '<circle cx="' + (22 + (i % 10) * 20) + '" cy="' + (30 + Math.floor(i / 10) * 22) + '" r="7" fill="' + (i === 7 ? '#e57373' : '#cfd6de') + '" stroke="#6b7580"/>').join('') +
      tx(120, 94, L('95% goed', '95% right'), 'mid small') + tx(120, 112, L('vangst 0', 'recall 0'), 'mid small hot')],
    [['Een hogere drempel geeft minder vals alarm maar meer gemiste spam.', 'A higher threshold gives fewer false alarms but more missed spam.'],
      '<path d="M20 70H226" class="w fine"/>' + [[0.97, 1], [0.88, 1], [0.84, 0], [0.76, 1], [0.71, 0], [0.6, 1], [0.55, 0], [0.5, 1], [0.4, 0], [0.35, 1], [0.24, 0], [0.12, 0]].map(([v, sp], i) =>
        '<circle cx="' + (20 + v * 206).toFixed(1) + '" cy="' + (i % 2 ? 60 : 72) + '" r="6" fill="' + (sp ? '#e57373' : '#cfd6de') + '" stroke="#6b7580"/>').join('') +
      '<path d="M123 30V96" class="w thick"/>' + tx(123, 22, n('0,5'), 'mid tiny') + arrow(130, 106, 170, 106) + tx(196, 110, L('spam', 'spam'), 'mid tiny') + tx(60, 110, L('gewoon', 'ordinary'), 'mid tiny')],
    [['Bij 90 procent op 100 voorbeelden ligt de echte waarde ongeveer tussen 84 en 96 procent.', 'At 90 percent on 100 examples the real value lies roughly between 84 and 96 percent.'],
      '<path d="M20 70H226" class="w fine"/>' + [80, 85, 90, 95, 100].map((v) => '<path d="M' + (20 + (v - 80) * 10.3) + ' 66V74" class="w fine"/>' + tx(20 + (v - 80) * 10.3, 88, v + '%', 'mid tiny')).join('') +
      '<path d="M' + (20 + 4 * 10.3) + ' 50H' + (20 + 16 * 10.3) + '" class="w thick hot"/><circle cx="' + (20 + 10 * 10.3) + '" cy="50" r="5" class="dot"/>' + tx(123, 34, n('90 ± 6'), 'mid small') + tx(123, 108, n('√(0,9 × 0,1 ÷ 100) = 0,03'), 'mid tiny')],
    [['Als de toetsvragen al op internet stonden, meet je geheugen en geen begrip.', 'If the test questions were already on the internet, you measure memory and not understanding.'],
      box(14, 30, 80, 50) + tx(54, 52, L('internet', 'internet'), 'mid tiny') + tx(54, 68, '? ? ?', 'mid tiny') + arrow(96, 55, 130, 55) + box(132, 30, 94, 50, 'chip') + tx(179, 59, L('model', 'model'), 'mid tiny chiptx') +
      tx(120, 104, L('nieuwe, geheime vragen', 'new, secret questions'), 'mid tiny hot')],
  ],
  'ai-vak-finetunen': [
    [['Eerst maanden leren van biljoenen woorden, dan uren bijschaven met duizenden voorbeelden.', 'First months of learning from trillions of words, then hours of fine-tuning with thousands of examples.'],
      box(14, 40, 150, 34, 'bar weak') + tx(89, 61, L('voortrainen: maanden', 'pretraining: months'), 'mid tiny') + box(170, 40, 56, 34, 'lamp on') + tx(198, 55, L('bijschaven', 'fine-tune'), 'mid tiny') + tx(198, 68, L('uren', 'hours'), 'mid tiny') +
      tx(89, 92, L('biljoenen woorden', 'trillions of words'), 'mid tiny') + tx(198, 92, '2000', 'mid tiny')],
    [['Grote stappen duwen het model weg van wat het wist; kleine stappen houden het dichtbij.', 'Big steps push the model away from what it knew; small steps keep it close.'],
      valley('<circle cx="{X2.6}" cy="{Y2.6}" r="6" class="dot"/>' + '<path d="M{X2.6} {Y2.6}L{X5.6} {Y5.6}" class="arrow"/>' + '<path d="M{X2.6} {Y2.6}L{X2.9} {Y2.9}" class="arrow"/>') + tx(196, 30, L('te groot', 'too big'), 'mid tiny hot') + tx(60, 30, L('klein', 'small'), 'mid tiny')],
    [['Naast de tabel van 4096 bij 4096 leer je twee smalle tabellen van 4096 bij 8.', 'Next to the table of 4096 by 4096 you learn two narrow tables of 4096 by 8.'],
      box(14, 14, 84, 84, 'bar weak') + tx(56, 60, '4096²', 'mid small') + tx(110, 60, '+', 'mid small') + box(124, 14, 10, 84, 'lamp on') + tx(146, 60, '×', 'mid small') + box(158, 50, 70, 10, 'lamp on') +
      tx(56, 112, n('16,8 mln'), 'mid tiny') + tx(180, 112, n('65 536 = 0,4%'), 'mid tiny hot')],
    [['Na bijschaven volgt op een vraag een antwoord, in plaats van nog een vraag.', 'After fine-tuning a question is followed by an answer, instead of another question.'],
      box(14, 14, 212, 26) + tx(120, 31, L('Wat is de hoofdstad van Frankrijk?', 'What is the capital of France?'), 'mid tiny') +
      box(14, 52, 100, 40) + tx(64, 70, L('En van Spanje?', 'And of Spain?'), 'mid tiny') + tx(64, 104, L('aanvuller', 'completer'), 'mid tiny') +
      box(126, 52, 100, 40, 'lamp on') + tx(176, 70, 'Parijs.', 'mid tiny') + tx(176, 104, L('helper', 'helper'), 'mid tiny')],
    [['Een mens kiest het betere van twee antwoorden, en het model leert van duizenden keuzes.', 'A person picks the better of two answers, and the model learns from thousands of choices.'],
      box(20, 24, 90, 50, 'lamp on') + tx(65, 44, 'A', 'mid small') + tx(65, 62, '✓', 'mid small') + box(130, 24, 90, 50) + tx(175, 44, 'B', 'mid small') + tx(120, 100, L('A beter dan B', 'A better than B'), 'mid tiny hot')],
    [['De oefenfout blijft dalen, maar de fout op apart gehouden voorbeelden gaat weer stijgen: daar stop je.', 'The practice error keeps falling, but the error on held-apart examples starts rising: that is where you stop.'],
      '<path d="M24 14V100H226" class="w fine"/>' + curve((v) => v, 0, 10, (v) => 24 + v * 20, (v) => 96 - 70 * (1 - Math.exp(-v / 2.5))) + curve((v) => v, 0, 10, (v) => 24 + v * 20, (v) => 96 - 62 * (1 - Math.exp(-v / 2.5)) + 2.2 * Math.max(0, v - 4) ** 1.5, 'w') +
      '<path d="M104 14V100" class="arrow" stroke-dasharray="4 3"/>' + tx(104, 114, L('stop', 'stop'), 'mid tiny hot') + tx(196, 104 - 70, L('apart', 'held out'), 'mid tiny') + tx(196, 92, L('oefen', 'practice'), 'mid tiny')],
  ],
  'ai-vak-zuinig-rekenen': [
    [['7 miljard getallen van 2 bytes zijn 14 gigabyte: te veel voor een kaart van 8 gigabyte.', '7 billion numbers of 2 bytes are 14 gigabytes: too much for an 8-gigabyte card.'],
      box(20, 30, 196, 30, 'bar weak') + tx(118, 50, '7 × 2 = 14 GB', 'mid small') + box(20, 72, 112, 24, 'lamp on') + tx(76, 88, L('kaart 8 GB', 'card 8 GB'), 'mid tiny') + tx(176, 88, L('past niet', 'does not fit'), 'mid tiny hot')],
    [['Met 4 bits heb je 16 stappen tussen −1 en 1, en wordt 0,37 afgerond op 0,33.', 'With 4 bits you have 16 steps between −1 and 1, and 0.37 is rounded to 0.33.'],
      '<path d="M20 60H220" class="w fine"/>' + Array.from({ length: 16 }, (_, i) => '<path d="M' + (20 + i * (200 / 15)).toFixed(1) + ' 54V66" class="w fine"/>').join('') +
      '<circle cx="' + (20 + 1.37 * 100).toFixed(1) + '" cy="44" r="4" class="dot"/>' + tx(20 + 137, 34, n('0,37'), 'mid tiny') + '<circle cx="' + (20 + (1 + 1 / 3) * 100).toFixed(1) + '" cy="60" r="5" fill="#e0a100"/>' + tx(153, 84, n('0,33'), 'mid tiny hot') +
      tx(20, 84, '−1', 'mid tiny') + tx(220, 84, '1', 'mid tiny') + tx(120, 108, n('16 → 8 → 4 bits: 14 → 7 → 3,5 GB'), 'mid tiny')],
    [['De leerling leert de hele kansverdeling van de leraar: kat 70, hond 20 en muis 10 procent.', 'The student learns the teacher’s whole probability distribution: cat 70, dog 20 and mouse 10 percent.'],
      bar(30, 0.7, L('kat', 'cat'), true) + bar(76, 0.2, L('hond', 'dog')) + bar(122, 0.1, L('muis', 'mouse')) + box(176, 40, 50, 30, 'lamp on') + tx(201, 59, L('leerling', 'student'), 'mid tiny') + arrow(160, 55, 174, 55)],
    [['Gewichten die bijna 0 zijn, worden 0 en overgeslagen.', 'Weights that are almost 0 become 0 and are skipped.'],
      cells(20, 8, [n('0,8'), '0', n('−0,6'), '0'], false, 48, [0, 2]) + cells(20, 56, ['0', n('0,9'), '0', n('0,4')], false, 48, [1, 3]) + tx(120, 116, L('helft weg', 'half gone'), 'mid tiny hot')],
    [['Eén keer de gewichten ophalen en gebruiken voor 32 vragen tegelijk.', 'Fetch the weights once and use them for 32 questions at once.'],
      box(14, 40, 70, 40, 'chip') + tx(49, 64, L('gewichten', 'weights'), 'mid tiny chiptx') + Array.from({ length: 6 }, (_, i) => arrow(86, 60, 150, 16 + i * 18) + box(152, 8 + i * 18, 60, 14) + tx(182, 19 + i * 18, '?', 'mid tiny')).join('') + tx(196, 118, '× 32', 'mid tiny hot')],
    [['Het kleine model raadt vier woorden, het grote controleert ze in één keer: drie kloppen.', 'The small model guesses four words, the big one checks them in one go: three are right.'],
      [[L('de', 'the'), true], [L('kat', 'cat'), true], [L('sliep', 'slept'), true], [L('blij', 'happy'), false]].map(([w, ok], i) => box(14 + i * 54, 40, 48, 28, ok ? 'lamp on' : 'paper') + tx(38 + i * 54, 58, String(w), 'mid tiny') + tx(38 + i * 54, 86, ok ? '✓' : '✗', 'mid small')).join('') +
      tx(120, 24, L('klein raadt', 'small guesses'), 'mid tiny') + tx(120, 110, L('groot controleert', 'big checks'), 'mid tiny hot')],
  ],
};
