/**
 * Tekeningen bij de stap-voor-staplessen van Hoe AI werkt (content/ai-stap/): één per uitlegkaart.
 * Elke tekening laat het voorbeeld van de kaart zien, met de getallen die in de tekst staan.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const n = (s: string): string => (lang === 'en' ? s.replace(/(\d),(\d)/g, '$1.$2').replace(/ miljard/, ' billion') : s);
const box = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'synapse'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const node = (x: number, y: number, label: string, fire = false, r = 14): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="neuron' + (fire ? ' fire' : '') + '"/>' + tx(x, y + 4, label, 'mid tiny');
const code = (x: number, y: number, s: string, cls = 'small'): string => tx(x, y, s, 'mid codetx ' + cls);
/** Een raster van puntjes; rows als '00100'. */
const grid = (x: number, y: number, rows: string[], s = 12): string => rows.map((r, i) => [...r].map((c, j) => '<rect x="' + (x + j * s) + '" y="' + (y + i * s) + '" width="' + (s - 1) + '" height="' + (s - 1) + '" rx="1.5" class="pixel ' + (c === '1' ? 'on' : 'off') + '"/>').join('')).join('');
const ARROW_UP = ['00100', '01110', '10101', '00100', '00100'];
/** Drie ingangen met gewichten naar één neuron, met de som eronder. */
const neuron3 = (ins: string[], ws: string[], mid: string, out: string, hot: boolean[] = [true, true, false]): string =>
  ins.map((n, i) => tx(8, 28 + i * 32, n, 'tiny') + line(58, 24 + i * 32, 150, 60, hot[i] ? 'w hot' : 'w fine') + tx(94, 30 + i * 26, ws[i], 'small')).join('') +
  '<circle cx="168" cy="60" r="20" class="part"/>' + tx(168, 65, mid, 'mid small') + arrow(190, 60, 206, 60) + tx(222, 65, out, 'mid small');
const bar = (x: number, h: number, label: string, hl = false): string => '<rect x="' + x + '" y="' + (98 - h) + '" width="26" height="' + h + '" rx="3" class="bar ' + (hl ? 'strong' : 'weak') + '"/>' + tx(x + 13, 112, label, 'mid tiny');

export const AI_STAP_ART: Record<string, Art[]> = {
  'ai-wat-is-een-model': [
    [['Een model is een rekenregel met getallen: er gaat iets in en er komt een antwoord uit.', 'A model is a rule with numbers: something goes in and an answer comes out.'],
      box(10, 40, 50, 40) + tx(35, 64, L('invoer', 'input'), 'mid tiny codetx') + arrow(62, 60, 84, 60) + box(88, 26, 70, 68, 'chip') + tx(123, 52, '2  1  −3', 'mid small chiptx') + tx(123, 76, L('regel', 'rule'), 'mid tiny chiptx') + arrow(160, 60, 182, 60) + box(186, 40, 46, 40) + tx(209, 64, L('ja', 'yes'), 'mid small codetx')],
    [['Zon telt 2 punten, warm 1 punt en regen min 3. Vanaf 2 punten zegt het model ja.', 'Sun counts 2 points, warm 1 point and rain minus 3. From 2 points the model says yes.'],
      neuron3(['{sun}', L('warm', 'warm'), '{rain}'], ['×2', '×1', '×−3'], '≥2', '?', [true, true, true])],
    [['Vandaag: 2 + 1 + 0 = 3, dus ja. Morgen: 0 + 1 − 3 = −2, dus nee.', 'Today: 2 + 1 + 0 = 3, so yes. Tomorrow: 0 + 1 − 3 = −2, so no.'],
      box(10, 18, 220, 36) + code(120, 41, L('vandaag: 2 + 1 + 0 = 3 → ja', 'today: 2 + 1 + 0 = 3 → yes')) + box(10, 66, 220, 36) + code(120, 89, L('morgen: 0 + 1 − 3 = −2 → nee', 'tomorrow: 0 + 1 − 3 = −2 → no'))],
    [['Bij het trainen schuiven de getallen tot de antwoorden bij de voorbeelden passen.', 'During training the numbers shift until the answers fit the examples.'],
      [0, 1, 2].map((i) => box(14 + i * 26, 30, 22, 28, 'card-ex' + (i === 1 ? ' same' : '')) + tx(25 + i * 26, 76, i === 1 ? '✗' : '✓', 'mid tiny')).join('') + arrow(96, 44, 120, 44) +
      ['0 → 2', '0 → 1', '0 → −3'].map((s, i) => box(126, 14 + i * 30, 100, 24) + code(176, 31 + i * 30, s)).join('')],
    [['Een groot model is een bestand met miljarden getallen.', 'A big model is a file with billions of numbers.'],
      '<path d="M70 12h70l26 26v72H70Z" class="paper"/><path d="M140 12v26h26" class="w fine"/>' + ['0,12 −1,4 2,07', '3,3 0,08 −0,6', '1,9 −2,2 0,41', '… ' + L('miljarden', 'billions')].map((s, i) => tx(118, 54 + i * 15, s, 'mid tiny')).join('')],
  ],
  'ai-reken-een-neuron-na': [
    [['Een neuron doet altijd drie stappen: keer het gewicht, optellen en vergelijken.', 'A neuron always does three steps: times the weight, add up and compare.'],
      ['×', '+', '≥'].map((s, i) => box(14 + i * 78, 36, 56, 48, 'chip') + tx(42 + i * 78, 68, s, 'mid big chiptx') + tx(42 + i * 78, 100, String(i + 1), 'mid small')).join('') + arrow(72, 60, 90, 60) + arrow(150, 60, 168, 60)],
    [['Grappig 1 × 3 = 3, lang 1 × −1 = −1, eng 0 × −2 = 0.', 'Funny 1 × 3 = 3, long 1 × −1 = −1, scary 0 × −2 = 0.'],
      [[L('grappig', 'funny'), '1 × 3 = 3'], [L('lang', 'long'), '1 × −1 = −1'], [L('eng', 'scary'), '0 × −2 = 0']].map(([n, s], i) => tx(14, 34 + i * 32, n, 'small') + box(100, 16 + i * 32, 128, 26) + code(164, 34 + i * 32, s)).join('')],
    [['Optellen: 3 + (−1) + 0 = 2. Het negatieve gewicht remt af.', 'Add up: 3 + (−1) + 0 = 2. The negative weight holds back.'],
      bar(40, 60, '3', true) + bar(80, 20, '−1') + bar(120, 2, '0') + arrow(156, 60, 176, 60) + tx(204, 66, '= 2', 'mid big')],
    [['De som 2 is minstens de drempel 2, dus ja. Met eng erbij wordt het 0, dus nee.', 'The sum 2 is at least the threshold 2, so yes. With scary added it becomes 0, so no.'],
      '<path d="M20 70H220" class="w"/><path d="M120 40V96" class="redflag"/>' + tx(120, 34, L('drempel 2', 'threshold 2'), 'mid tiny') +
      '<circle cx="120" cy="70" r="7" class="neuron fire"/>' + tx(130, 92, '2 ✓', 'tiny ok') + '<circle cx="60" cy="70" r="7" class="neuron"/>' + tx(52, 92, '0 ✗', 'tiny bad')],
    [['In een groot netwerk heeft een neuron duizenden ingangen, maar dezelfde drie stappen.', 'In a big network a neuron has thousands of inputs, but the same three steps.'],
      Array.from({ length: 14 }, (_, i) => line(20, 10 + i * 7.5, 150, 60) + '<circle cx="20" cy="' + (10 + i * 7.5) + '" r="3" class="neuron"/>').join('') + '<circle cx="166" cy="60" r="18" class="part"/>' + tx(166, 65, '× + ≥', 'mid tiny') + arrow(186, 60, 206, 60) + tx(222, 65, '0,9', 'mid small')],
  ],
  'ai-een-leerstap-van-dichtbij': [
    [['Het neuron begint met gewichten 0 en drempel 1. Het zegt altijd nee.', 'The neuron starts with weights 0 and threshold 1. It always says no.'],
      neuron3(['{sun}', L('warm', 'warm'), '{rain}'], ['0', '0', '0'], '≥1', L('nee', 'no'), [false, false, false])],
    [['Zon en warm staan aan. De som is 0, onder de drempel: het neuron gokt nee.', 'Sun and warm are on. The sum is 0, below the threshold: the neuron guesses no.'],
      neuron3(['{sun} 1', L('warm 1', 'warm 1'), '{rain} 0'], ['×0', '×0', '×0'], '0', L('nee', 'no'))],
    [['De fout is het goede antwoord min de gok: 1 − 0 = +1. De som moet omhoog.', 'The mistake is the right answer minus the guess: 1 − 0 = +1. The sum has to go up.'],
      box(14, 40, 60, 40) + tx(44, 65, L('goed 1', 'right 1'), 'mid tiny codetx') + tx(90, 66, '−', 'mid big') + box(106, 40, 60, 40) + tx(136, 65, L('gok 0', 'guess 0'), 'mid tiny codetx') + tx(184, 66, '=', 'mid big') + tx(214, 68, '+1', 'mid big ok')],
    [['Zon en warm gaan van 0 naar 1. Regen stond uit en blijft 0. De drempel zakt naar 0.', 'Sun and warm go from 0 to 1. Rain was off and stays 0. The threshold drops to 0.'],
      [['{sun}', '0 → 1'], [L('warm', 'warm'), '0 → 1'], ['{rain}', '0 → 0'], [L('drempel', 'threshold'), '1 → 0']].map(([n, s], i) => tx(14, 26 + i * 26, n, 'small') + box(110, 10 + i * 26, 110, 22) + code(165, 26 + i * 26, s, 'tiny')).join('')],
    [['Opnieuw: 1 + 1 + 0 = 2, boven de drempel 0. Nu zegt het neuron ja.', 'Again: 1 + 1 + 0 = 2, above the threshold 0. Now the neuron says yes.'],
      neuron3(['{sun} 1', L('warm 1', 'warm 1'), '{rain} 0'], ['×1', '×1', '×0'], '2', L('ja', 'yes'))],
  ],
  'ai-een-netwerk-narekenen': [
    [['Precies één helper: ja bij A of B alleen, nee bij allebei of geen.', 'Exactly one helper: yes with A or B alone, no with both or none.'],
      [['0 0', '0'], ['1 0', '1'], ['0 1', '1'], ['1 1', '0']].map(([a, b], i) => box(30 + i * 48, 30, 40, 56) + code(50 + i * 48, 52, a, 'tiny') + tx(50 + i * 48, 78, b, 'mid small ' + (b === '1' ? 'ok' : 'bad'))).join('')],
    [['Eén rechte lijn kan de twee ja-punten niet van de nee-punten scheiden.', 'One straight line cannot separate the two yes points from the no points.'],
      '<path d="M40 100H200M40 100V14" class="w fine"/>' + [[60, 86, 0], [180, 86, 1], [60, 26, 1], [180, 26, 0]].map(([x, y, v]) => '<circle cx="' + x + '" cy="' + y + '" r="9" class="' + (v ? 'neuron fire' : 'neuron') + '"/>').join('') + '<path d="M30 60L210 40" class="redflag"/>' + tx(120, 116, '?', 'mid small bad')],
    [['Laag 1: neuron 1 vraagt minstens één, neuron 2 vraagt niet allebei.', 'Layer 1: neuron 1 asks at least one, neuron 2 asks not both.'],
      node(30, 36, 'A') + node(30, 84, 'B') + [36, 84].map((y) => line(44, y, 106, 36) + line(44, y, 106, 84)).join('') + node(120, 36, L('OF', 'OR'), true, 16) + node(120, 84, L('NEN', 'NAND'), true, 16) +
      tx(146, 40, L('≥ 1', '≥ 1'), 'tiny') + tx(146, 88, '≥ −1', 'tiny')],
    [['Laag 2: de uitgang zegt ja als neuron 1 en 2 allebei ja zeggen.', 'Layer 2: the output says yes when neurons 1 and 2 both say yes.'],
      node(24, 36, 'A') + node(24, 84, 'B') + [36, 84].map((y) => line(38, y, 90, 36) + line(38, y, 90, 84)).join('') + node(104, 36, L('OF', 'OR')) + node(104, 84, L('NEN', 'NAND')) +
      line(118, 36, 170, 60) + line(118, 84, 170, 60) + node(186, 60, L('EN', 'AND'), true, 16) + arrow(204, 60, 222, 60)],
    [['Elke laag maakt van de vorige handigere vragen: van streepje naar oog naar gezicht.', 'Each layer turns the previous one into more useful questions: from line to eye to face.'],
      '<path d="M14 70l20-20" class="w thick"/>' + arrow(46, 60, 70, 60) + '<ellipse cx="100" cy="60" rx="18" ry="11" class="w"/><circle cx="100" cy="60" r="5" class="hot"/>' + arrow(126, 60, 150, 60) +
      '<circle cx="190" cy="60" r="34" class="w"/><circle cx="178" cy="50" r="4" class="hot"/><circle cx="202" cy="50" r="4" class="hot"/><path d="M176 74q14 10 28 0" class="w"/>'],
  ],
  'ai-een-plaatje-is-getallen': [
    [['Van dichtbij is een plaatje een raster van gekleurde vierkantjes: pixels.', 'Up close a picture is a grid of coloured squares: pixels.'],
      '<circle cx="60" cy="60" r="44" class="photo"/>' + '<circle cx="60" cy="60" r="48" class="w"/><path d="M94 94l22 22" class="w thick"/>' +
      grid(140, 20, ['11000', '11100', '01110', '00111', '00011'], 16)],
    [['Leeg is 0 en gekleurd is 1. Een pijl van 5 bij 5 is 25 getallen.', 'Empty is 0 and coloured is 1. An arrow of 5 by 5 is 25 numbers.'],
      grid(20, 30, ARROW_UP, 12) + arrow(92, 60, 116, 60) + ARROW_UP.map((r, i) => tx(176, 34 + i * 15, [...r].join(' '), 'mid tiny')).join('')],
    [['Grijs is een getal tussen 0 (zwart) en 255 (wit).', 'Grey is a number between 0 (black) and 255 (white).'],
      [0, 64, 128, 192, 255].map((v, i) => '<rect x="' + (14 + i * 44) + '" y="30" width="40" height="40" rx="4" style="fill:rgb(' + v + ',' + v + ',' + v + ')" class="w fine"/>' + tx(34 + i * 44, 92, String(v), 'mid tiny')).join('')],
    [['Een kleurenpixel is drie getallen: rood, groen en blauw. Geel is 255, 255, 0.', 'A colour pixel is three numbers: red, green and blue. Yellow is 255, 255, 0.'],
      [['#e03b3b', '255'], ['#3bb34a', '255'], ['#3b6fe0', '0']].map(([c, v], i) => '<rect x="' + (20 + i * 34) + '" y="24" width="28" height="56" rx="4" style="fill:' + c + ';opacity:' + (v === '0' ? 0.2 : 1) + '"/>' + tx(34 + i * 34, 98, v, 'mid tiny')).join('') +
      tx(140, 64, '=', 'mid big') + '<rect x="160" y="24" width="56" height="56" rx="6" class="pixel on"/>'],
    [['Schuift de kat één pixel op, dan veranderen bijna alle getallen.', 'If the cat shifts one pixel, almost all numbers change.'],
      grid(14, 30, ['01010', '01110', '01110', '00100', '00000'], 11) + tx(42, 100, '0 1 0 1 0 …', 'mid tiny') + arrow(80, 56, 110, 56) +
      grid(124, 30, ['00101', '00111', '00111', '00010', '00000'], 11) + tx(152, 100, '0 0 1 0 1 …', 'mid tiny')],
  ],
  'ai-tekst-in-stukjes': [
    [['Met letters kun je niet rekenen. Tekst moet eerst getallen worden.', 'You cannot calculate with letters. Text first has to become numbers.'],
      box(10, 40, 80, 40) + tx(50, 65, L('De kat', 'The cat'), 'mid small codetx') + arrow(94, 60, 122, 60) + box(126, 40, 104, 40) + code(178, 65, '812 · 4120')],
    [['Per letter wordt het lang, per woord wordt de lijst te groot. Stukjes zitten ertussenin.', 'Per letter it gets long, per word the list gets too big. Pieces sit in between.'],
      tx(10, 26, L('letters', 'letters'), 'tiny') + [...L('ongelooflijk', 'unbelievable')].map((c, i) => box(70 + i * 13, 14, 12, 16) + tx(76 + i * 13, 26, c, 'mid tiny codetx')).join('') +
      tx(10, 64, L('stukjes', 'pieces'), 'tiny') + L('onge|loof|lijk', 'un|belie|vable').split('|').map((p, i) => box(70 + i * 52, 50, 48, 20) + tx(94 + i * 52, 64, p, 'mid tiny codetx')).join('') +
      tx(10, 102, L('woorden', 'words'), 'tiny') + box(70, 88, 150, 20) + tx(145, 102, L('miljoenen woorden?', 'millions of words?'), 'mid tiny codetx')],
    [['Het vaakste paar naast elkaar wordt één nieuw stukje, steeds opnieuw.', 'The most common neighbouring pair becomes one new piece, again and again.'],
      [L('d e', 't h'), L('de', 'th'), L('de kat', 'the cat')].map((s, i) => box(20 + i * 72, 44, 60, 32) + code(50 + i * 72, 65, s)).join('') + arrow(82, 60, 90, 60) + arrow(154, 60, 162, 60)],
    [['Elk stukje krijgt een vast nummer uit de lijst van het model.', 'Every piece gets a fixed number from the model’s list.'],
      (lang === 'en' ? [['The', '464'], [' cat', '3797'], [' sleeps', '46542'], ['.', '13']] : [['De', '812'], [' kat', '4120'], [' slaapt', '9031'], ['.', '13']]).map(([p, n], i) => box(8 + i * 58, 30, 54, 26) + tx(35 + i * 58, 48, p.replace(' ', '·'), 'mid tiny codetx') + tx(35 + i * 58, 80, n, 'mid tiny')).join('')],
    [['Het model ziet stukjes, geen letters. Daarom gaat letters tellen soms mis.', 'The model sees pieces, not letters. That is why counting letters sometimes goes wrong.'],
      L('aard|beien', 'straw|berry').split('|').map((p, i) => box(30 + i * 90, 36, 84, 32) + tx(72 + i * 90, 57, p, 'mid small codetx')).join('') + tx(120, 98, L('hoeveel e’s?', 'how many r’s?'), 'mid small bad')],
  ],
  'ai-woorden-als-plekken': [
    [['Een nummer is alleen een huisnummer. Het zegt niet dat kat en hond allebei dieren zijn.', 'A number is only a house number. It does not say that cat and dog are both animals.'],
      box(20, 30, 80, 30) + code(60, 50, L('kat 4120', 'cat 3797')) + box(140, 30, 80, 30) + code(180, 50, L('hond 9810', 'dog 9703')) + tx(120, 96, '?', 'mid big bad')],
    [['Twee getallen per woord: hoe levend en hoe groot. Dieren links boven, voertuigen rechts.', 'Two numbers per word: how alive and how big. Animals on one side, vehicles on the other.'],
      '<path d="M20 108H228M20 108V8" class="w fine"/>' + tx(124, 117, L('groot →', 'big →'), 'mid tiny') +
      [[L('muis', 'mouse'), 9, 1], [L('kat', 'cat'), 9, 3], [L('olifant', 'elephant'), 9, 9], [L('fiets', 'bike'), 1, 4], [L('bus', 'bus'), 1, 8]].map(([n, a, g]) => { const x = 30 + (g as number) * 21, y = 100 - (a as number) * 9; return '<circle cx="' + x + '" cy="' + y + '" r="4" class="hot"/>' + tx(x, y - 7, n as string, 'mid tiny'); }).join('')],
    [['Kat en hond schelen 0 + 1 = 1. Kat en bus schelen 8 + 5 = 13.', 'Cat and dog differ by 0 + 1 = 1. Cat and bus differ by 8 + 5 = 13.'],
      box(10, 22, 220, 34) + code(120, 44, L('kat ↔ hond: 0 + 1 = 1', 'cat ↔ dog: 0 + 1 = 1')) + box(10, 66, 220, 34) + code(120, 88, L('kat ↔ bus: 8 + 5 = 13', 'cat ↔ bus: 8 + 5 = 13'))],
    [['Woorden in dezelfde soort zinnen schuiven bij het trainen naar elkaar toe.', 'Words in the same kind of sentences move towards each other during training.'],
      tx(60, 30, L('ik aai de kat', 'I stroke the cat'), 'mid tiny') + tx(180, 30, L('ik aai de hond', 'I stroke the dog'), 'mid tiny') +
      '<circle cx="60" cy="80" r="6" class="hot"/><circle cx="180" cy="80" r="6" class="hot"/>' + arrow(72, 80, 106, 80) + arrow(168, 80, 134, 80) + tx(60, 104, L('kat', 'cat'), 'mid tiny') + tx(180, 104, L('hond', 'dog'), 'mid tiny')],
    [['Een echt model geeft elk woord honderden tot duizenden getallen.', 'A real model gives every word hundreds to thousands of numbers.'],
      tx(30, 64, L('kat', 'cat'), 'mid small') + arrow(48, 60, 66, 60) + box(70, 34, 160, 52) + code(150, 56, '0,21 −1,3 0,07 2,4', 'tiny') + code(150, 74, '… ' + L('4096 getallen', '4096 numbers'), 'tiny')],
  ],
  'ai-van-scores-naar-kansen': [
    [['Het model geeft elk stukje een score: zon 5, maan 2, lamp 1.', 'The model gives each piece a score: sun 5, moon 2, lamp 1.'],
      bar(50, 60, L('zon 5', 'sun 5'), true) + bar(106, 24, L('maan 2', 'moon 2')) + bar(162, 12, L('lamp 1', 'lamp 1'))],
    [['5 + 2 + 1 = 8. Zon is 5 / 8 = 62,5 procent.', '5 + 2 + 1 = 8. Sun is 5 / 8 = 62.5 percent.'],
      '<circle cx="62" cy="60" r="40" class="dial"/><path d="M62 60V20A40 40 0 1 1 33.7 88.3Z" class="hot"/>' + tx(170, 44, L('zon 62,5%', 'sun 62.5%'), 'mid small') + tx(170, 66, L('maan 25%', 'moon 25%'), 'mid small') + tx(170, 88, L('lamp 12,5%', 'lamp 12.5%'), 'mid small')],
    [['Een score die 1 hoger is, telt ongeveer 2,7 keer zo zwaar. 3 punten verschil is ongeveer 20 keer.', 'A score 1 higher counts about 2.7 times as much. A gap of 3 points is about 20 times.'],
      bar(40, 76, '95%', true) + bar(96, 4, '5%') + tx(176, 50, 'e³ ≈ 20', 'mid small') + tx(176, 74, L('zon : maan', 'sun : moon'), 'mid tiny')],
    [['Loten met de kansen: meestal zon, soms maan.', 'Drawing lots by the chances: mostly sun, sometimes moon.'],
      '<rect x="40" y="30" width="56" height="56" rx="10" class="paper"/>' + [[54, 44], [82, 44], [54, 72], [82, 72], [68, 58]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="5" class="hot"/>').join('') +
      arrow(108, 58, 136, 58) + tx(186, 50, L('zon zon maan', 'sun sun moon'), 'mid tiny') + tx(186, 70, L('zon zon …', 'sun sun …'), 'mid tiny')],
    [['Een hoge kans betekent: past goed in de zin. Niet: klopt.', 'A high chance means: fits the sentence well. Not: is true.'],
      box(14, 34, 100, 52) + tx(64, 58, '62,5%', 'mid small codetx') + tx(64, 76, L('past goed', 'fits well'), 'mid tiny codetx') + tx(130, 66, '≠', 'mid big bad') + box(146, 34, 84, 52, 'paper') + tx(188, 64, L('waar?', 'true?'), 'mid small')],
  ],
  'ai-een-antwoord-woord-voor-woord': [
    [['De systeemtekst, jouw vraag en het woord Antwoord worden samen één lange tekst.', 'The system text, your question and the word Answer become one long text together.'],
      box(10, 20, 220, 22) + tx(120, 35, L('Je bent een behulpzame assistent.', 'You are a helpful assistant.'), 'mid tiny codetx') + box(10, 48, 220, 22) + tx(120, 63, L('Waarom is de lucht blauw?', 'Why is the sky blue?'), 'mid tiny codetx') +
      box(10, 76, 100, 22) + tx(60, 91, L('Antwoord: …', 'Answer: …'), 'mid tiny codetx')],
    [['Elk stukje krijgt een kans. Zonlicht wint met 46 procent.', 'Every piece gets a chance. Sunlight wins with 46 percent.'],
      bar(40, 64, L('Zonlicht', 'Sunlight'), true) + bar(106, 44, L('Omdat', 'Because')) + bar(172, 18, L('De', 'The'))],
    [['Het gekozen stukje komt erachter, en het model leest alles opnieuw.', 'The chosen piece goes on the end, and the model reads everything again.'],
      [L('Zonlicht', 'Sunlight'), L('bevat', 'contains'), L('alle', 'all'), L('kleuren', 'colours')].map((p, i) => '<circle cx="' + (36 + i * 52) + '" cy="60" r="20" class="' + (i === 3 ? 'neuron fire' : 'neuron') + '"/>' + tx(36 + i * 52, 64, p, 'mid tiny')).join('') + '<path d="M56 60h12M108 60h12M160 60h12" class="w"/>'],
    [['Een gekozen stukje ligt vast. Een vroege fout stuurt de rest.', 'A chosen piece is fixed. An early mistake steers the rest.'],
      '<path d="M20 60H90" class="w thick"/><path d="M90 60L210 30" class="w fine"/><path d="M90 60L210 90" class="w hot"/>' + '<circle cx="90" cy="60" r="7" class="neuron fire"/>' + tx(214, 34, '✓', 'tiny ok') + tx(214, 94, '✗', 'tiny bad')],
    [['Bij het stopstukje of bij de grens houdt het schrijven op.', 'At the stop piece or at the limit, the writing ends.'],
      box(14, 40, 140, 40) + tx(84, 64, L('… het meest.', '… the most.'), 'mid small codetx') + box(166, 40, 60, 40, 'chip') + tx(196, 64, 'STOP', 'mid small chiptx')],
  ],
  'ai-een-antwoord-controleren': [
    [['Een verzonnen zin klinkt net zo zeker als een ware.', 'A made-up sentence sounds just as sure as a true one.'],
      '<path d="M14 20h100v54H40l-14 14V74H14Z" class="bubble"/>' + tx(64, 52, '1932 ✓', 'mid small') + '<path d="M126 20h100v54h-74l-14 14V74h-12Z" class="bubble"/>' + tx(176, 52, '5000 ?', 'mid small bad')],
    [['Knip het antwoord in losse beweringen en controleer elk apart.', 'Cut the answer into separate claims and check each one.'],
      [L('32 km', '32 km'), '1932', L('langste?', 'longest?')].map((s, i) => box(14 + i * 74, 40, 66, 40) + tx(47 + i * 74, 65, s, 'mid small codetx')).join('')],
    [['Zoek elke bewering op bij een bron die het kan weten.', 'Look up each claim at a source that can know.'],
      '<path d="M70 16h80l20 20v70H70Z" class="paper"/>' + tx(120, 50, L('bron', 'source'), 'mid small') + '<path d="M84 66h70M84 78h70M84 90h50" class="w fine"/>' + '<circle cx="190" cy="80" r="16" class="w"/><path d="M202 92l16 16" class="w thick"/>'],
    [['Leg de bewering naast de bron. Wat je niet terugvindt, gebruik je niet als feit.', 'Put the claim next to the source. What you cannot find back, you do not use as a fact.'],
      box(10, 30, 100, 60) + tx(60, 54, '32 km', 'mid tiny codetx') + tx(60, 74, L('langste', 'longest'), 'mid tiny codetx') + '<path d="M130 30h96v60h-96Z" class="paper"/>' + tx(178, 54, '32 km ✓', 'mid tiny ok') + tx(178, 76, '— ?', 'mid tiny bad')],
    [['Hoe meer ervan afhangt, hoe beter je controleert.', 'The more depends on it, the more carefully you check.'],
      [[L('gedicht', 'poem'), 14], [L('werkstuk', 'project'), 40], [L('gezondheid', 'health'), 72]].map(([n, h], i) => bar(34 + i * 66, h as number, n as string, i === 2)).join('')],
  ],
  'ai-waarom-neuronen': [
    [['Een foto heeft heel veel puntjes. Geen enkel puntje zegt alleen of er een kat op staat.', 'A photo has very many dots. No single dot says on its own whether there is a cat in it.'],
      grid(20, 14, ['01000010', '01100110', '01111110', '01011010', '01111110', '00111100', '00011000'], 11) + '<rect x="42" y="47" width="11" height="11" fill="none" stroke="#e0a100" stroke-width="3"/>' +
      arrow(116, 52, 140, 52) + tx(188, 48, L('één puntje:', 'one dot:'), 'mid tiny') + tx(188, 64, L('kat? hond?', 'cat? dog?'), 'mid tiny')],
    [['Puntoren en snorharen maken de som hoger, blaffen maakt hem lager. Samen beslissen ze.', 'Pointy ears and whiskers make the sum higher, barking makes it lower. Together they decide.'],
      neuron3([L('oren', 'ears'), L('snor', 'whisk.'), L('blaft', 'barks')], ['+1', '+1', '−2'], '2', L('kat', 'cat'), [true, true, false])],
    [['Een zenuwcel krijgt signalen via sterke en zwakke verbindingen en geeft er zelf een door als het genoeg is.', 'A nerve cell receives signals through strong and weak connections and passes one on itself when it is enough.'],
      '<path d="M20 30L90 58M20 60H90M20 92L90 64" class="w"/><path d="M20 30L90 58" class="w hot" stroke-width="4"/>' + '<circle cx="108" cy="60" r="20" class="neuron fire"/>' + '<path d="M128 60H220" class="w hot"/>' +
      tx(40, 24, L('sterk', 'strong'), 'tiny') + tx(40, 108, L('remt', 'inhibits'), 'tiny') + tx(176, 50, L('signaal', 'signal'), 'mid tiny') + tx(108, 100, n('86 miljard'), 'mid tiny')],
    [['Van 1943 tot nu: van een rekenversie van een zenuwcel tot netwerken op videokaarten.', 'From 1943 to now: from a calculating version of a nerve cell to networks on graphics cards.'],
      '<path d="M14 64H226" class="w"/>' + [[20, '1943'], [70, '1958'], [120, '1969'], [165, '1986'], [212, '2012']].map(([x, y], i) => '<circle cx="' + x + '" cy="64" r="5" class="' + (i === 2 ? 'neuron' : 'neuron fire') + '"/>' + tx(+x, i % 2 ? 90 : 50, String(y), 'mid tiny')).join('') +
      tx(70, 108, 'perceptron', 'mid tiny') + tx(212, 108, 'AlexNet', 'mid tiny')],
    [['Ingangen keer gewicht, optellen en vergelijken met de drempel: de kat krijgt 2 en dat is genoeg.', 'Inputs times weight, add up and compare with the threshold: the cat gets 2 and that is enough.'],
      tx(120, 30, '1 × 1 + 1 × 1 + 0 × −2 = 2', 'mid small') + tx(120, 62, L('2 ≥ 1 → kat', '2 ≥ 1 → cat'), 'mid small hot') + tx(120, 96, L('keer · optellen · vergelijken', 'times · add · compare'), 'mid tiny')],
    [['Randjes worden oren en snorharen, en die worden samen een kat.', 'Edges become ears and whiskers, and together those become a cat.'],
      [0, 1, 2, 3].map((i) => node(30, 20 + i * 26, '')).join('') + [0, 1, 2].map((i) => node(120, 33 + i * 26, '')).join('') + node(206, 60, '', true) +
      [0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => line(44, 20 + i * 26, 106, 33 + j * 26)).join('')).join('') + [0, 1, 2].map((j) => line(134, 33 + j * 26, 192, 60)).join('') +
      tx(30, 118, L('randjes', 'edges'), 'mid tiny') + tx(120, 118, L('oren, snor', 'ears, whiskers'), 'mid tiny') + tx(206, 92, L('kat', 'cat'), 'mid tiny')],
    [['Steeds dezelfde som: een videokaart rekent duizenden neuronen tegelijk, en de gewichten stellen zichzelf bij.', 'Always the same sum: a graphics card calculates thousands of neurons at once, and the weights adjust themselves.'],
      Array.from({ length: 24 }, (_, i) => box(14 + (i % 8) * 26, 16 + Math.floor(i / 8) * 26, 20, 20, 'chip')).join('') + tx(120, 108, L('duizenden tegelijk', 'thousands at once'), 'mid tiny hot')],
  ],
  'ai-wat-is-een-gewicht': [
    [['Een proefwerk telt drie keer: (6 + 3 × 8) ÷ 4 = 7,5.', 'A test counts three times: (6 + 3 × 8) ÷ 4 = 7.5.'],
      '<path d="M120 20V40M50 40H190" class="w thick"/><path d="M120 40L120 100M100 100H140" class="w"/>' + box(30, 48, 40, 26, 'paper') + tx(50, 66, '6', 'mid small') + box(150, 48, 60, 26, 'chip') + tx(180, 66, '8 × 3', 'mid small chiptx') +
      tx(120, 116, n('(6 + 24) ÷ 4 = 7,5'), 'mid tiny')],
    [['Gewicht 3 telt zwaar, 0,5 telt half en 0 telt niet.', 'Weight 3 counts heavily, 0.5 counts half and 0 does not count.'],
      bar(40, 72, '3', true) + bar(106, 12, n('0,5')) + bar(172, 1, '0') + tx(53, 18, L('zwaar', 'heavy'), 'mid tiny') + tx(119, 78, L('half', 'half'), 'mid tiny') + tx(185, 88, L('niet', 'none'), 'mid tiny')],
    [['Zon 2 en warm 1, maar regen −3: samen 0, dus nee.', 'Sun 2 and warm 1, but rain −3: together 0, so no.'],
      neuron3(['{sun}', L('warm', 'warm'), '{rain}'], ['×2', '×1', '×−3'], '0', L('nee', 'no'), [true, true, true])],
    [['Met drempel 1 is één ingang genoeg, met drempel 3 moeten ze alle drie aan.', 'With threshold 1 one input is enough, with threshold 3 all three must be on.'],
      node(40, 40, '1', true) + node(40, 80, '0') + tx(120, 44, L('drempel 1 → ja', 'threshold 1 → yes'), 'mid tiny') + tx(120, 84, L('drempel 3 → nee', 'threshold 3 → no'), 'mid tiny hot') +
      tx(206, 44, L('makkelijk', 'easy'), 'mid tiny') + tx(206, 84, L('streng', 'strict'), 'mid tiny')],
    [['In de gewichten van het fietsmodel kun je lezen wat het weet: regen geeft de doorslag.', 'In the weights of the cycling model you can read what it knows: rain is decisive.'],
      box(30, 24, 180, 64, 'chip') + tx(120, 50, L('zon 2 · warm 1', 'sun 2 · warm 1'), 'mid small chiptx') + tx(120, 74, L('regen −3', 'rain −3'), 'mid small chiptx') + tx(120, 108, L('dit is de kennis', 'this is the knowledge'), 'mid tiny hot')],
    [['Zei het neuron nee op een fietsdag met zon, dan schuift het gewicht van zon van 0 naar 1.', 'If the neuron said no on a cycling day with sun, the weight of sun moves from 0 to 1.'],
      box(30, 40, 60, 36, 'paper') + tx(60, 63, L('zon 0', 'sun 0'), 'mid small') + arrow(96, 58, 140, 58) + box(146, 40, 60, 36, 'chip') + tx(176, 63, L('zon 1', 'sun 1'), 'mid small chiptx') + tx(118, 30, L('fout', 'mistake'), 'mid tiny hot') + tx(118, 100, L('één klein stapje', 'one small step'), 'mid tiny')],
    [['3 gewichten, 250 gewichten, miljarden gewichten.', '3 weights, 250 weights, billions of weights.'],
      bar(30, 6, '3') + bar(100, 30, '250') + bar(170, 86, L('miljarden', 'billions'), true) + tx(43, 84, L('fiets', 'bike'), 'mid tiny') + tx(113, 60, L('cijfers', 'digits'), 'mid tiny') + tx(183, 8, 'chatbot', 'mid tiny')],
  ],
};
