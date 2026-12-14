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
      tx(30, 30, '☀ ' + L('dag', 'day'), 'mid small') + arrow(60, 26, 84, 26) + cells(90, 12, ['18', '3', '0']) +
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
};
