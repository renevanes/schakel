/**
 * Tekeningen bij de extra uitlegkaarten van de theorie (content/theorie-verdieping.ts), één per kaart.
 * Ze komen achter de kaarten die een module al had; THEORY_BASE zegt waar de extra kaarten beginnen.
 */
import { artFigure, battery, lamp, resistor, tx, wire } from './term-art';
import { gateShape } from './gate-art';
import { THEORY_BASE } from './content/theorie';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Een rij lampjes voor bits, links de hoogste. */
const bits = (x: number, y: number, s: string, gap = 22, r = 8): string => [...s].map((c, i) => c === ' ' ? '' : lamp(x + i * gap, y, c === '1', r)).join('');
const mono = (x: number, y: number, s: string, cls = 'small'): string => tx(x, y, s, 'mid ' + cls);
/** Een cijferschermpje met zeven streepjes; on = de streepjes die branden (a tot en met g). */
const seven = (x: number, y: number, on: string): string => {
  const S: Record<string, string> = { a: 'M6 0H30', b: 'M36 6V32', c: 'M36 38V64', d: 'M6 70H30', e: 'M0 38V64', f: 'M0 6V32', g: 'M6 35H30' };
  return '<g transform="translate(' + x + ' ' + y + ')">' + Object.entries(S).map(([k, d]) => '<path d="' + d + '" class="seg' + (on.includes(k) ? ' lit' : '') + '"/>').join('') + '</g>';
};

export const THEORIE_VERDIEPING_ART: Record<string, Art[]> = {
  'stroom-en-spanning': [
    [['Van de 5 volt neemt het lampje er 2. De stroomrem krijgt 3 volt en remt tot 15 milliampère.', 'Of the 5 volts the light takes 2. The brake gets 3 volts and brakes to 15 milliamperes.'],
      wire('M30 60V28H210V92H30Z') + battery(30, 60) + resistor(100, 28) + lamp(210, 60, true) + tx(100, 18, '3 V', 'mid small') + tx(184, 64, '2 V', 'mid small') + tx(16, 104, '5 V', 'small') + tx(120, 110, '15 mA', 'mid small')],
    [['Zonder stroomrem loopt er veel te veel stroom en gaat het lampje kapot.', 'Without a brake far too much current flows and the light breaks.'],
      wire('M30 60V28H210V92H30Z', 'hot') + battery(30, 60) + lamp(210, 60, 'dim') + tx(120, 20, L('geen stroomrem', 'no brake'), 'mid small') + tx(120, 108, L('te veel stroom', 'too much current'), 'mid small')],
  ],
  geleiders: [
    [['Binnenin het snoer zit koper, daaromheen plastic.', 'Inside the cable is copper, around it plastic.'],
      '<rect x="20" y="40" width="200" height="40" rx="20" class="part"/><rect x="30" y="52" width="190" height="16" rx="8" class="hot"/>' + tx(80, 30, 'plastic', 'mid small') + tx(150, 100, L('koper', 'copper'), 'mid small')],
    [['Koper geleidt het best, plastic het slechtst, en silicium zit ertussenin.', 'Copper conducts best, plastic worst, and silicon sits in between.'],
      '<path d="M20 70H220" class="w"/>' + [[30, L('plastic', 'plastic')], [120, L('silicium', 'silicon')], [210, L('koper', 'copper')]].map(([x, s]) => dot(x as number, 70, 'neuron', 8) + tx(x as number, 100, s as string, 'mid small')).join('') + tx(30, 44, L('slecht', 'poor'), 'mid tiny') + tx(210, 44, L('goed', 'good'), 'mid tiny')],
  ],
  'n-en-p': [
    [['Eén deeltje van een andere stof tussen heel veel silicium.', 'One particle of another material among lots of silicon.'],
      Array.from({ length: 5 }, (_, r) => Array.from({ length: 12 }, (_, c) => dot(22 + c * 18, 22 + r * 18, r === 2 && c === 6 ? 'hot' : 'neuron', 5)).join('')).join('')],
    [['Fosfor brengt een extra elektron mee, boor laat een gat achter.', 'Phosphorus brings an extra electron, boron leaves a hole.'],
      box(14, 24, 100, 70, 'chip') + tx(64, 48, 'N', 'mid chiptx') + dot(48, 72, 'electron', 5) + dot(80, 72, 'electron', 5) + tx(64, 110, L('fosfor', 'phosphorus'), 'mid small') +
      box(126, 24, 100, 70, 'code') + tx(176, 48, 'P', 'mid codetx') + '<circle cx="160" cy="72" r="5" class="hole"/><circle cx="192" cy="72" r="5" class="hole"/>' + tx(176, 110, L('boor', 'boron'), 'mid small')],
  ],
  'diode-en-led': [
    [['Een rood lampje gaat aan bij ongeveer 2 volt, een blauw lampje pas bij ongeveer 3 volt.', 'A red light switches on at about 2 volts, a blue light only at about 3 volts.'],
      '<rect x="40" y="58" width="40" height="42" rx="3" fill="#d6453d"/><rect x="150" y="38" width="40" height="62" rx="3" fill="#3d6fd6"/>' + tx(60, 50, '2 V', 'mid small') + tx(170, 30, '3 V', 'mid small') + tx(60, 114, L('rood', 'red'), 'mid small') + tx(170, 114, L('blauw', 'blue'), 'mid small')],
    [['Plus, stroomrem, lange poot, korte poot, en terug naar min.', 'Plus, brake, long leg, short leg, and back to minus.'],
      wire('M30 60V28H210V92H30Z') + battery(30, 60) + resistor(100, 28) + lamp(210, 60, true) + tx(224, 40, L('lang', 'long'), 'tiny') + tx(224, 86, L('kort', 'short'), 'tiny') + '<path d="M60 28H80M120 28H180" class="flow"/>'],
  ],
  'de-transistor': [
    [['Over de stroomrem van 10 000 ohm staat 4,3 volt: 0,43 milliampère naar de basis.', 'The 10,000 ohm brake gets 4.3 volts: 0.43 milliamperes into the base.'],
      wire('M20 60H90') + resistor(56, 60) + tx(56, 44, '10 000 Ω', 'mid tiny') + '<path d="M96 40V80M96 50L130 30M96 70L130 90" class="w thick"/>' + tx(56, 90, '4,3 V', 'mid small') + tx(160, 60, '0,43 mA', 'mid small') + tx(200, 98, '0,7 V', 'mid tiny')],
    [['Bij Schakel is het deurtje dicht of open, in een versterker half open.', 'In Schakel the valve is closed or open, in an amplifier half open.'],
      tx(40, 24, L('dicht', 'closed'), 'mid small') + lamp(40, 60, false, 14) + tx(120, 24, L('open', 'open'), 'mid small') + lamp(120, 60, true, 14) + tx(200, 24, L('half', 'half'), 'mid small') + lamp(200, 60, 'dim', 14) + tx(200, 100, L('versterker', 'amplifier'), 'mid tiny')],
  ],
  'de-lichtsensor': [
    [['In het licht 1000 ohm, in het donker een miljoen ohm.', 'In the light 1000 ohms, in the dark a million ohms.'],
      tx(60, 28, '{sun}', 'mid big') + resistor(60, 64) + tx(60, 100, '1000 Ω', 'mid small') + tx(180, 28, '{moon}', 'mid big') + resistor(180, 64, [], 60) + tx(180, 100, '1 000 000 Ω', 'mid small')],
    [['Een tuinlampje gaat vanzelf aan als het donker wordt.', 'A garden light switches on by itself when it gets dark.'],
      '<path d="M120 100V50" class="w thick"/>' + lamp(120, 40, true, 14) + tx(200, 40, '{moon}', 'mid big') + '<path d="M20 100H220" class="w fine"/>'],
  ],
  'aan-en-uit': [
    [['Drie lampjes geven acht standen: van 000 tot en met 111.', 'Three lights give eight states: from 000 to 111.'],
      ['000', '001', '010', '011', '100', '101', '110', '111'].map((b, i) => bits(18 + (i % 4) * 58, 36 + Math.floor(i / 4) * 44, b, 14, 6)).join('')],
    [['Boven 3,5 volt is het een 1, onder 1,5 volt een 0. Daartussen ligt de marge.', 'Above 3.5 volts it is a 1, below 1.5 volts a 0. In between lies the margin.'],
      '<rect x="40" y="14" width="120" height="30" rx="3" class="bar strong"/><rect x="40" y="76" width="120" height="30" rx="3" class="bar weak"/>' + tx(100, 34, '1', 'mid small') + tx(100, 96, '0', 'mid small') + tx(100, 64, L('marge', 'margin'), 'mid tiny') +
      tx(196, 48, '3,5 V', 'mid tiny') + tx(196, 80, '1,5 V', 'mid tiny')],
  ],
  niet: [
    [['Licht is 1, dan is het lampje 0. Donker is 0, dan is het lampje 1.', 'Light is 1, then the light is 0. Dark is 0, then the light is 1.'],
      tx(30, 40, '{sun} 1', 'mid small') + gateShape('NOT', 70, 36, false, false) + lamp(180, 36, false, 9) + tx(30, 92, '{moon} 0', 'mid small') + gateShape('NOT', 70, 88, true, false) + lamp(180, 88, true, 9)],
    [['Twee omkeerders achter elkaar geven terug wat je erin stopte.', 'Two inverters in a row give back what you put in.'],
      tx(16, 64, '1', 'mid small') + gateShape('NOT', 30, 60, false, false) + tx(100, 52, '0', 'mid small') + gateShape('NOT', 116, 60, true, false) + tx(222, 64, '1', 'mid small')],
  ],
  en: [
    [['De waarheidstabel van EN: alleen 1 en 1 geeft 1.', 'The truth table of AND: only 1 and 1 gives 1.'],
      ['A B Q', '0 0 0', '1 0 0', '0 1 0', '1 1 1'].map((r, i) => mono(120, 22 + i * 22, r, i === 4 ? 'small one' : 'small')).join('')],
    [['Twee EN-poorten achter elkaar kijken naar drie ingangen.', 'Two AND gates in a row look at three inputs.'],
      tx(12, 44, 'A', 'small') + tx(12, 64, 'B', 'small') + gateShape('AND', 30, 54, true, false) + tx(110, 96, 'C', 'small') + wire('M120 92H128') + gateShape('AND', 130, 76, true, false) + lamp(222, 76, true, 9)],
  ],
  of: [
    [['De waarheidstabel van OF: alleen 0 en 0 geeft 0.', 'The truth table of OR: only 0 and 0 gives 0.'],
      ['A B Q', '0 0 0', '1 0 1', '0 1 1', '1 1 1'].map((r, i) => mono(120, 22 + i * 22, r, i > 1 ? 'small one' : 'small')).join('')],
    [['OF laat allebei toe, ANDERS alleen precies één van de twee.', 'OR allows both, XOR only exactly one of the two.'],
      tx(60, 30, L('OF', 'OR'), 'mid small') + tx(60, 62, L('thee', 'tea'), 'mid small') + tx(60, 82, L('limonade', 'lemonade'), 'mid small') + tx(60, 104, L('of allebei', 'or both'), 'mid tiny') +
      tx(180, 30, L('ANDERS', 'XOR'), 'mid small') + tx(180, 62, L('thee', 'tea'), 'mid small') + tx(180, 82, L('limonade', 'lemonade'), 'mid small') + tx(180, 104, L('niet allebei', 'not both'), 'mid tiny')],
  ],
  nen: [
    [['Deur en raam dicht: NEN zegt 0. Eén open: NEN zegt 1 en het alarm gaat af.', 'Door and window closed: NAND says 0. One open: NAND says 1 and the alarm goes off.'],
      tx(30, 30, L('dicht dicht', 'closed closed'), 'mid tiny') + gateShape('NAND', 70, 40, false, false) + tx(190, 44, '0', 'mid small') +
      tx(30, 84, L('open dicht', 'open closed'), 'mid tiny') + gateShape('NAND', 70, 92, true, false) + tx(190, 96, '1 ♪', 'mid small')],
    [['Een NEN-poort kost maar vier stroomdeurtjes.', 'A NAND gate costs only four valves.'],
      Array.from({ length: 4 }, (_, i) => box(70 + (i % 2) * 54, 20 + Math.floor(i / 2) * 44, 44, 36, 'chip')).join('') + tx(120, 114, L('vier stroomdeurtjes', 'four valves'), 'mid small')],
  ],
  anders: [
    [['Elke keer dat je één schakelaar omzet, verandert de lamp.', 'Every time you flip one switch, the lamp changes.'],
      [['0 0', false], ['1 0', true], ['1 1', false], ['0 1', true]].map(([s, on], i) => tx(30 + i * 60, 30, s as string, 'mid small') + lamp(30 + i * 60, 66, on as boolean, 12)).join('')],
    [['Bericht ANDERS sleutel geeft de geheime tekst. Nog een keer ANDERS geeft het bericht terug.', 'Message XOR key gives the secret text. XOR again gives the message back.'],
      mono(60, 30, '1010') + mono(60, 54, '0110') + '<path d="M30 62H90" class="w"/>' + mono(60, 80, '1100', 'small one') +
      mono(180, 30, '1100') + mono(180, 54, '0110') + '<path d="M150 62H210" class="w"/>' + mono(180, 80, '1010', 'small one') + tx(120, 108, L('sleutel 0110', 'key 0110'), 'mid tiny')],
  ],
  'meer-poorten': [
    [['NOF is OF met een omkeerder erachter: alleen 0 en 0 geeft 1.', 'NOR is OR with an inverter behind it: only 0 and 0 gives 1.'],
      gateShape('NOR', 40, 60, true, false) + ['A B Q', '0 0 1', '1 0 0', '0 1 0', '1 1 0'].map((r, i) => mono(180, 22 + i * 22, r, i === 1 ? 'small one' : 'small')).join('')],
    [['Minstens één: OF. Allebei: EN. Verschillend: ANDERS.', 'At least one: OR. Both: AND. Different: XOR.'],
      ['OR', 'AND', 'XOR'].map((g, i) => gateShape(g as 'OR', 14 + i * 78, 50, true, true)).join('')],
  ],
  'poorten-uit-poorten': [
    [['Beide ingangen aan hetzelfde draadje: de NEN-poort wordt een omkeerder.', 'Both inputs on the same wire: the NAND gate becomes an inverter.'],
      wire('M20 60H50M50 50V70M50 50H70M50 70H70') + tx(20, 50, 'A', 'small') + gateShape('NAND', 70, 60, true, false) + tx(200, 64, L('NIET A', 'NOT A'), 'mid small')],
    [['A 1 en B 0: de vier NEN-poorten geven samen 1.', 'A 1 and B 0: the four NAND gates together give 1.'],
      tx(10, 36, 'A 1', 'small') + tx(10, 92, 'B 0', 'small') + gateShape('NAND', 50, 64, true, false) + tx(80, 58, '1', 'mid tiny') +
      gateShape('NAND', 120, 36, false, false) + gateShape('NAND', 120, 92, true, false) + tx(144, 26, '0', 'mid tiny') + tx(144, 112, '1', 'mid tiny') + tx(218, 68, '→ 1', 'mid small one')],
  ],
  'binair-tellen': [
    [['8 + 4 + 1 = 13, dus 1101.', '8 + 4 + 1 = 13, so 1101.'],
      bits(54, 54, '1101', 44, 14) + ['8', '4', '2', '1'].map((w, i) => tx(54 + i * 44, 92, w, 'mid small')).join('') + tx(120, 116, '8 + 4 + 1 = 13', 'mid small')],
    [['Alles één plek naar links: 0011 is 3 en 0110 is 6.', 'Everything one place to the left: 0011 is 3 and 0110 is 6.'],
      bits(60, 36, '0011', 34, 10) + tx(220, 40, '3', 'mid small') + arrow(120, 52, 100, 70) + bits(60, 86, '0110', 34, 10) + tx(220, 90, '6', 'mid small')],
  ],
  'het-emmertje': [
    [['Meer remmen of een groter emmertje: de tikken komen verder uit elkaar.', 'More braking or a bigger bucket: the ticks come further apart.'],
      '<path d="M10 50h20v-20h20v20h20v-20h20v20h20v-20h20v20h20v-20h20v20h20v-20h20" class="w"/>' + '<path d="M10 104h40v-20h40v20h40v-20h40v20h40" class="w"/>' + tx(232, 44, L('snel', 'fast'), 'tiny') + tx(208, 98, L('traag', 'slow'), 'tiny')],
    [['Tijdens één tik van een laptop komt licht maar tien centimeter ver.', 'During one tick of a laptop light only travels ten centimetres.'],
      '<path d="M30 70H210" class="w"/><path d="M30 60V80M210 60V80" class="w"/>' + tx(120, 56, '10 cm', 'mid small') + tx(120, 100, L('één tik', 'one tick'), 'mid small') + dot(30, 70, 'hot', 6)],
  ],
  'binair-optellen': [
    [['0011 + 0001 = 0100: twee keer schuift er een 1 door.', '0011 + 0001 = 0100: twice a 1 moves on.'],
      mono(140, 48, '0011') + mono(140, 70, '0001') + tx(96, 70, '+', 'mid small') + '<path d="M100 78H180" class="w"/>' + mono(140, 98, '0100', 'small one') + tx(210, 98, '= 4', 'mid small')],
    [['5 + 6 = 11, en 1011 is ook 11.', '5 + 6 = 11, and 1011 is also 11.'],
      mono(70, 36, '0101 = 5') + mono(70, 60, '0110 = 6') + '<path d="M20 68H120" class="w"/>' + mono(70, 88, '1011 = 11', 'small one') + tx(180, 64, '8+2+1', 'mid small')],
  ],
  aftrekken: [
    [['7 − 3: tel 1101 op bij 0111. De vijfde 1 valt weg en 0100 blijft over.', '7 − 3: add 1101 to 0111. The fifth 1 falls off and 0100 remains.'],
      mono(130, 28, '0111') + mono(130, 52, '1101') + tx(90, 52, '+', 'mid small') + '<path d="M96 60H170" class="w"/>' + mono(124, 84, '1̶0100', 'small') + tx(200, 84, '= 4', 'mid small') + tx(48, 28, '7', 'mid small') + tx(48, 52, '−3', 'mid small')],
    [['3 uur terug is 9 uur vooruit.', '3 hours back is 9 hours forward.'],
      '<circle cx="120" cy="60" r="44" class="part"/>' + '<path d="M120 60V24" class="w thick"/><path d="M120 60L92 74" class="w"/>' + tx(120, 30, '12', 'mid tiny') + tx(158, 64, '3', 'mid tiny') + tx(82, 64, '9', 'mid tiny') + tx(200, 40, '−3', 'mid small') + tx(40, 40, '+9', 'mid small')],
  ],
  'halve-opteller': [
    [['EN geeft de linker bit, ANDERS de rechter: 1 + 1 = 10.', 'AND gives the left bit, XOR the right: 1 + 1 = 10.'],
      tx(10, 44, '1', 'small') + tx(10, 84, '1', 'small') + gateShape('AND', 30, 36, true, false) + gateShape('XOR', 30, 84, false, false) + lamp(150, 36, true, 10) + lamp(150, 84, false, 10) + tx(200, 64, '10', 'mid big')],
    [['Twee blokjes met elk vier poortwachters: je gebruikt er één van elk.', 'Two blocks with four gatekeepers each: you use one of each.'],
      [0, 1].map((b) => box(30 + b * 110, 34, 80, 52, 'chip') + Array.from({ length: 4 }, (_, i) => dot(46 + b * 110 + i * 16, 60, i === 0 ? 'hot' : 'neuron', 5)).join('')).join('') + tx(70, 104, L('ANDERS', 'XOR'), 'mid small') + tx(180, 104, L('EN', 'AND'), 'mid small')],
  ],
  'hele-opteller': [
    [['1 + 1 + 1 = 11: schrijf 1 en geef 1 door.', '1 + 1 + 1 = 11: write 1 and pass 1 on.'],
      mono(120, 26, '1', 'small one') + mono(120, 50, '1') + mono(120, 74, '1') + tx(90, 74, '+', 'mid small') + '<path d="M96 82H150" class="w"/>' + mono(120, 104, '1', 'small one') + arrow(110, 26, 60, 26) + tx(40, 30, '1', 'mid small')],
    [['Twee halve optellers en een OF-poort maken samen een hele opteller.', 'Two half adders and an OR gate together make a full adder.'],
      box(14, 30, 64, 40, 'chip') + tx(46, 55, L('half', 'half'), 'mid tiny chiptx') + box(96, 50, 64, 40, 'chip') + tx(128, 75, L('half', 'half'), 'mid tiny chiptx') + arrow(78, 50, 96, 64) + gateShape('OR', 176, 30, true, false)],
  ],
  cijferschermpje: [
    [['Voor een 7 branden a, b en c. Voor een 8 alle zeven.', 'For a 7, a, b and c are lit. For an 8 all seven.'],
      seven(60, 22, 'abc') + seven(144, 22, 'abcdefg') + tx(78, 112, '7', 'mid small') + tx(162, 112, '8', 'mid small')],
    [['Elk streepje krijgt een eigen stroomrem.', 'Every segment gets its own brake.'],
      seven(20, 24, 'abcdefg') + Array.from({ length: 7 }, (_, i) => resistor(150, 18 + i * 14, [], 30) + wire('M64 ' + (18 + i * 14) + 'H135')).join('')],
  ],
  'tot-255': [
    [['100 + 50: de rechter opteller geeft 0110, de linker 1001. Samen 150.', '100 + 50: the right adder gives 0110, the left 1001. Together 150.'],
      mono(120, 26, '0110 0100') + mono(120, 50, '0011 0010') + tx(56, 50, '+', 'mid small') + '<path d="M60 58H180" class="w"/>' + mono(120, 82, '1001 0110', 'small one') + tx(120, 108, '= 150', 'mid small')],
    [['Acht lampjes tellen tot 255, tien lampjes tot 1023.', 'Eight lights count to 255, ten lights to 1023.'],
      bits(20, 40, '11111111', 18, 6) + tx(200, 44, '255', 'mid small') + bits(20, 84, '1111111111', 18, 6) + tx(214, 88, '1023', 'mid small')],
  ],
  /* ---------- Onthouden ---------- */
  flipflop: [
    [['Na een druk op S houdt de lus het lampje aan, ook als je loslaat.', 'After a press on S the loop keeps the light on, even when you let go.'],
      tx(14, 34, 'S', 'small') + tx(14, 94, 'R', 'small') + gateShape('NOR', 30, 40, false, false) + gateShape('NOR', 30, 88, true, false) + wire('M100 40C130 40 20 70 30 80M100 88C130 88 20 58 30 48', 'fine') + lamp(180, 88, true, 11) + tx(180, 40, '0', 'mid small')],
    [['S en R tegelijk loslaten: niemand weet hoe het eindigt.', 'Letting go of S and R together: nobody knows how it ends.'],
      tx(60, 40, 'S + R', 'mid small') + arrow(90, 36, 130, 36) + tx(170, 40, '? ?', 'mid big') + lamp(150, 84, 'dim', 11) + lamp(190, 84, 'dim', 11)],
  ],
  'lekkend-geheugen': [
    [['Miljarden emmertjes krijgen elk ruim vijftien keer per seconde een beurt.', 'Billions of buckets each get a turn more than fifteen times per second.'],
      Array.from({ length: 4 }, (_, r) => Array.from({ length: 10 }, (_, c) => '<rect x="' + (20 + c * 20) + '" y="' + (16 + r * 20) + '" width="14" height="16" rx="2" class="' + (r === 1 ? 'bar strong' : 'part') + '"/>').join('')).join('') + arrow(14, 34, 226, 34) + tx(120, 110, L('64 duizendste seconde', '64 thousandths of a second'), 'mid tiny')],
    [['Een flipflop kost zes stroomdeurtjes, een emmertje maar één deurtje.', 'A flip-flop costs six valves, a bucket only one valve.'],
      Array.from({ length: 6 }, (_, i) => box(14 + (i % 3) * 32, 30 + Math.floor(i / 3) * 32, 26, 26, 'chip')).join('') + tx(60, 108, 'flipflop', 'mid small') +
      box(150, 46, 26, 26, 'chip') + '<rect x="186" y="40" width="30" height="38" rx="4" class="part"/>' + tx(184, 108, L('emmertje', 'bucket'), 'mid small')],
  ],
  schuifregister: [
    [['Na vier tikken staan de bits 1, 0, 1 en 1 naast elkaar.', 'After four ticks the bits 1, 0, 1 and 1 stand side by side.'],
      tx(20, 34, L('draad', 'wire'), 'mid tiny') + '<path d="M10 46H60" class="w"/>' + ['1', '1', '0', '1'].map((b, i) => tx(20 + i * 12, 60, b, 'mid tiny')).join('') + arrow(66, 50, 80, 50) +
      Array.from({ length: 4 }, (_, i) => box(86 + i * 36, 32, 30, 34, 'code') + tx(101 + i * 36, 54, ['1', '0', '1', '1'][i], 'mid small codetx')).join('') + tx(158, 96, L('na 4 tikken', 'after 4 ticks'), 'mid tiny')],
    [['Bits na elkaar over één paar draadjes, honderden miljoenen per seconde.', 'Bits one after another over one pair of wires, hundreds of millions per second.'],
      '<rect x="14" y="44" width="50" height="32" rx="6" class="chip"/>' + '<path d="M64 54H176M64 66H176" class="w"/>' + '<path d="M70 54' + Array.from({ length: 10 }, (_, i) => 'h5v' + (i % 2 ? 6 : -6) + 'h5').join('') + '" class="w hot"/>' + '<rect x="176" y="44" width="50" height="32" rx="6" class="screen"/>' + tx(120, 100, L('480 miljoen per seconde', '480 million per second'), 'mid tiny')],
  ],
  'een-neuron': [
    [['1 × 2 + 0 × 1 + 1 × 1 = 3: dat haalt de drempel 3.', '1 × 2 + 0 × 1 + 1 × 1 = 3: that reaches the threshold 3.'],
      [['1', '×2'], ['0', '×1'], ['1', '×1']].map(([v, w], i) => tx(16, 30 + i * 30, v, 'small') + '<path d="M28 ' + (26 + i * 30) + 'L136 60" class="w ' + (v === '1' ? 'hot' : 'fine') + '"/>' + tx(84, 30 + i * 22, w, 'mid tiny')).join('') + '<circle cx="160" cy="60" r="24" class="part"/>' + tx(160, 65, '3 ≥ 3', 'mid tiny') + tx(214, 65, L('ja', 'yes'), 'mid small ok')],
    [['Drempel 2 maakt een EN, drempel 1 maakt een OF.', 'Threshold 2 makes an AND, threshold 1 makes an OR.'],
      '<circle cx="60" cy="56" r="26" class="part"/>' + tx(60, 61, '≥ 2', 'mid small') + tx(60, 104, L('EN', 'AND'), 'mid small') + '<circle cx="180" cy="56" r="26" class="part"/>' + tx(180, 61, '≥ 1', 'mid small') + tx(180, 104, L('OF', 'OR'), 'mid small')],
  ],
  'register-en-teller': [
    [['Van 0111 naar 1000: alle lampjes wisselen op dezelfde tik.', 'From 0111 to 1000: all lights change on the same tick.'],
      bits(60, 36, '0111', 34, 11) + tx(212, 40, '7', 'mid small') + bits(60, 86, '1000', 34, 11) + tx(212, 90, '8', 'mid small') + tx(20, 64, L('tik', 'tick'), 'mid tiny')],
    [['Na 59 begint de secondenteller weer bij 0 en telt de minutenteller één verder.', 'After 59 the seconds counter starts at 0 again and the minutes counter goes one up.'],
      box(30, 36, 70, 46, 'code') + tx(65, 66, '01', 'mid big codetx') + tx(120, 66, ':', 'mid big') + box(140, 36, 70, 46, 'code') + tx(175, 66, '59', 'mid big codetx') + tx(65, 104, L('minuten', 'minutes'), 'mid tiny') + tx(175, 104, L('seconden', 'seconds'), 'mid tiny')],
  ],
  'kijken-op-de-tik': [
    [['Q verandert alleen op de tik, wat D daartussen ook doet.', 'Q only changes on the tick, whatever D does in between.'],
      tx(14, 34, 'D', 'small') + '<path d="M30 36h30v-14h30v14h20v-14h20v14h70" class="w"/>' + tx(14, 64, L('tik', 'tick'), 'small') + '<path d="M30 66h20v-12h8v12h134v-12h8v12h10" class="w"/>' + tx(14, 98, 'Q', 'small') + '<path d="M30 100h24v-14h138v14h18" class="w hot"/>'],
    [['Iedereen kijkt tegelijk, als het gewiebel voorbij is.', 'Everyone looks at the same time, when the wobbling is over.'],
      '<path d="M20 70h40l4-20l4 30l4-24l4 18l4-10h120" class="w"/>' + '<path d="M150 20V104" class="w dash"/>' + tx(150, 114, L('tik', 'tick'), 'mid tiny') + tx(64, 104, L('gewiebel', 'wobble'), 'mid tiny')],
  ],
  'de-accumulator': [
    [['0, dan 5, dan 8, dan 10: het geheugen loopt op.', '0, then 5, then 8, then 10: the memory adds up.'],
      [['0', ''], ['5', '+5'], ['8', '+3'], ['10', '+2']].map(([v, d], i) => box(14 + i * 58, 40, 44, 34, 'code') + tx(36 + i * 58, 62, v, 'mid small codetx') + tx(36 + i * 58, 96, d, 'mid tiny')).join('')],
    [['Na elke plus toont de rekenmachine het tussenantwoord.', 'After every plus the calculator shows the running total.'],
      '<rect x="80" y="10" width="80" height="104" rx="8" class="chip"/><rect x="88" y="18" width="64" height="24" rx="3" class="screen"/>' + tx(138, 36, '8', 'mid small') + Array.from({ length: 9 }, (_, i) => '<rect x="' + (92 + (i % 3) * 20) + '" y="' + (50 + Math.floor(i / 3) * 20) + '" width="16" height="16" rx="3" class="part"/>').join('')],
  ],
  'keer-is-vaak-optellen': [
    [['De teller telt af van 4 naar 0, het geheugen loopt op van 0 naar 12.', 'The counter counts down from 4 to 0, the memory goes up from 0 to 12.'],
      [[4, 0], [3, 3], [2, 6], [1, 9], [0, 12]].map(([t, m], i) => tx(30 + i * 45, 40, String(t), 'mid small') + tx(30 + i * 45, 80, String(m), 'mid small one')).join('') + tx(120, 18, L('teller', 'counter'), 'mid tiny') + tx(120, 108, L('geheugen', 'memory'), 'mid tiny')],
    [['13 × 5 = 5 × 8 + 5 × 4 + 5 × 1 = 40 + 20 + 5 = 65.', '13 × 5 = 5 × 8 + 5 × 4 + 5 × 1 = 40 + 20 + 5 = 65.'],
      bits(60, 34, '1101', 34, 10) + ['8', '4', '2', '1'].map((w, i) => tx(60 + i * 34, 62, w, 'mid tiny')).join('') + tx(120, 96, '40 + 20 + 5 = 65', 'mid small')],
  ],
  'delen-is-vaak-aftrekken': [
    [['20, 14, 8, 2: drie keer 6 eraf, en 2 blijft over.', '20, 14, 8, 2: three times 6 off, and 2 is left.'],
      ['20', '14', '8', '2'].map((v, i) => '<rect x="' + (20 + i * 54) + '" y="' + (98 - (+v) * 3.6) + '" width="34" height="' + (+v) * 3.6 + '" rx="3" class="bar ' + (i === 3 ? 'weak' : 'strong') + '"/>' + tx(37 + i * 54, 112, v, 'mid tiny')).join('')],
    [['Bij delen door 0 wordt het geheugen nooit kleiner.', 'When dividing by 0 the memory never gets smaller.'],
      ['5', '5', '5', '5'].map((v, i) => box(16 + i * 46, 40, 36, 32, 'code') + tx(34 + i * 46, 61, v, 'mid small codetx')).join('') + tx(212, 62, '…', 'mid big') + tx(120, 100, '− 0 − 0 − 0', 'mid small')],
  ],
  'van-bits-naar-cijfers': [
    [['Na 23 stappen staan er 2 tientallen en 3 eenheden.', 'After 23 steps there are 2 tens and 3 ones.'],
      seven(70, 22, 'abged') + seven(130, 22, 'abgcd') + tx(88, 112, L('tientallen', 'tens'), 'mid tiny') + tx(150, 112, L('eenheden', 'ones'), 'mid tiny')],
    [['237 delen door 10 geeft steeds een rest: 7, dan 3, dan 2.', 'Dividing 237 by 10 gives a remainder each time: 7, then 3, then 2.'],
      mono(90, 34, '237 : 10 = 23') + mono(206, 34, L('rest 7', 'rem. 7'), 'small one') + mono(90, 64, '23 : 10 = 2') + mono(206, 64, L('rest 3', 'rem. 3'), 'small one') + mono(90, 94, '2 : 10 = 0') + mono(206, 94, L('rest 2', 'rem. 2'), 'small one')],
  ],
  rekenblok: [
    [['1100 OF 1010 is 1110. 1100 ANDERS 1010 is 0110.', '1100 OR 1010 is 1110. 1100 XOR 1010 is 0110.'],
      mono(60, 30, '1100') + mono(60, 54, '1010') + '<path d="M30 62H90" class="w"/>' + mono(60, 84, '1110', 'small one') + tx(60, 108, L('OF', 'OR'), 'mid tiny') +
      mono(180, 30, '1100') + mono(180, 54, '1010') + '<path d="M150 62H210" class="w"/>' + mono(180, 84, '0110', 'small one') + tx(180, 108, L('ANDERS', 'XOR'), 'mid tiny')],
    [['EN met 0011 laat alleen de rechter twee bits over.', 'AND with 0011 leaves only the right two bits.'],
      bits(70, 30, '1011', 30, 10) + bits(70, 62, '0011', 30, 10) + '<path d="M54 78H176" class="w"/>' + bits(70, 96, '0011', 30, 10) + tx(30, 66, L('EN', 'AND'), 'mid tiny')],
  ],
  /* ---------- De computer ---------- */
  'de-processor': [
    [['De teller wijst plek 0, 1 en 2 aan. Daarna staat 8 in beeld.', 'The counter points at place 0, 1 and 2. Then 8 is on the screen.'],
      [L('zet 5 klaar', 'get 5 ready'), L('tel 3 erbij', 'add 3'), L('laat zien', 'show it')].map((w, i) => tx(24, 34 + i * 28, String(i), 'mid small') + box(40, 20 + i * 28, 110, 22, 'code') + tx(95, 35 + i * 28, w, 'mid tiny codetx')).join('') + '<rect x="176" y="36" width="50" height="44" rx="5" class="screen"/>' + tx(201, 66, '8', 'mid big')],
    [['Een chip met vier kernen: vier processors die elk halen, begrijpen en doen.', 'A chip with four cores: four processors that each fetch, understand and do.'],
      '<rect x="60" y="10" width="120" height="100" rx="8" class="chip"/>' + Array.from({ length: 4 }, (_, i) => box(72 + (i % 2) * 52, 22 + Math.floor(i / 2) * 44, 44, 36, 'code') + tx(94 + (i % 2) * 52, 44 + Math.floor(i / 2) * 44, L('kern', 'core'), 'mid tiny codetx')).join('')],
  ],
  'een-opdracht-onthouden': [
    [['Het opdrachtregister onthoudt 11: Aftrekken en Keer, dus delen.', 'The instruction register remembers 11: Subtract and Multiply, so divide.'],
      box(20, 34, 60, 46, 'part') + tx(50, 64, '÷', 'mid big') + arrow(84, 57, 114, 57) + bits(134, 57, '11', 40, 12) + tx(134, 96, L('aftrekken', 'subtract'), 'mid tiny') + tx(174, 96, L('keer', 'multiply'), 'mid tiny')],
    [['Eén druk op de knop, en het register onthoudt het.', 'One press of the button, and the register remembers it.'],
      box(30, 40, 50, 40, 'part') + tx(55, 66, '÷', 'mid big') + tx(55, 100, L('loslaten', 'let go'), 'mid tiny') + box(150, 40, 60, 40, 'code') + tx(180, 66, '11', 'mid small codetx') + tx(180, 100, L('onthouden', 'remembered'), 'mid tiny')],
  ],
  'laatjes-met-nummers': [
    [['4 adresdraadjes kiezen uit 16 laatjes.', '4 address wires choose from 16 drawers.'],
      ['0', '1', '1', '0'].map((b, i) => tx(16, 30 + i * 20, b, 'small')).join('') + '<path d="M28 26H60M28 46H60M28 66H60M28 86H60" class="w"/>' + Array.from({ length: 16 }, (_, i) => '<rect x="' + (70 + (i % 4) * 40) + '" y="' + (14 + Math.floor(i / 4) * 24) + '" width="34" height="20" rx="3" class="' + (i === 6 ? 'chip' : 'part') + '"/>').join('')],
    [['Twee praters op één draadje: de één duwt 1, de ander 0.', 'Two talkers on one wire: one pushes 1, the other 0.'],
      box(14, 40, 60, 40, 'chip') + tx(44, 64, '1', 'mid small chiptx') + box(166, 40, 60, 40, 'chip') + tx(196, 64, '0', 'mid small chiptx') + '<path d="M74 60H166" class="w hot"/>' + tx(120, 46, L('bus', 'bus'), 'mid tiny') + tx(120, 92, '?', 'mid big')],
  ],
  'de-vinger-die-aanwijst': [
    [['De teller wijst plek 3 aan, na de tik plek 4.', 'The counter points at place 3, after the tick at place 4.'],
      Array.from({ length: 6 }, (_, i) => box(70, 8 + i * 18, 100, 16, i === 3 ? 'chip' : 'code') + tx(56, 20 + i * 18, String(i), 'mid tiny')).join('') + arrow(200, 69, 174, 69) + arrow(200, 87, 174, 87) + tx(214, 72, '3', 'mid tiny') + tx(214, 90, '4', 'mid tiny')],
    [['Open je een app, dan springt de teller naar zijn eerste opdracht.', 'When you open an app, the counter jumps to its first instruction.'],
      '<rect x="20" y="20" width="56" height="86" rx="8" class="screen"/>' + box(32, 40, 32, 32, 'chip') + arrow(80, 56, 130, 56) + Array.from({ length: 5 }, (_, i) => box(136, 18 + i * 18, 90, 14, i === 2 ? 'chip' : 'code')).join('')],
  ],
  'opdracht-voor-opdracht': [
    [['Tik 1 haalt de opdracht, tik 2 voert hem uit.', 'Tick 1 fetches the instruction, tick 2 carries it out.'],
      box(20, 34, 90, 46, 'code') + tx(65, 54, L('tik 1', 'tick 1'), 'mid tiny codetx') + tx(65, 70, L('halen', 'fetch'), 'mid small codetx') + arrow(112, 57, 128, 57) + box(130, 34, 90, 46, 'chip') + tx(175, 54, L('tik 2', 'tick 2'), 'mid tiny chiptx') + tx(175, 70, L('doen', 'do'), 'mid small chiptx')],
    [['Eerst gaat de opdracht over de bus, daarna het getal.', 'First the instruction goes over the bus, then the number.'],
      '<path d="M20 60H220" class="w thick"/>' + box(40, 30, 60, 22, 'chip') + tx(70, 45, L('opdracht', 'instruction'), 'mid tiny chiptx') + box(140, 68, 60, 22, 'code') + tx(170, 83, L('getal', 'number'), 'mid tiny codetx') + tx(70, 104, '1', 'mid small') + tx(170, 104, '2', 'mid small')],
  ],
  'een-getal-als-opdracht': [
    [['80 is 16 × 5: opdracht 5, Toon.', '80 is 16 × 5: instruction 5, Show.'],
      bits(30, 40, '0101', 22, 8) + bits(130, 40, '0000', 22, 8) + tx(63, 78, L('5: Toon', '5: Show'), 'mid small') + tx(163, 78, L('plek 0', 'place 0'), 'mid small') + tx(120, 108, '80 = 16 × 5 + 0', 'mid small')],
    [['23 is 0001 0111: Laad, met plek 7.', '23 is 0001 0111: Load, with place 7.'],
      bits(30, 40, '0001', 22, 8) + bits(130, 40, '0111', 22, 8) + tx(63, 78, L('1: Laad', '1: Load'), 'mid small') + tx(163, 78, L('plek 7', 'place 7'), 'mid small') + tx(120, 108, '23 = 16 × 1 + 7', 'mid small')],
  ],
  'het-rekenhart-van-de-computer': [
    [['9 plus de omgekeerde 4 plus 1 geeft 5, als de negende 1 wegvalt.', '9 plus the flipped 4 plus 1 gives 5, once the ninth 1 falls off.'],
      mono(140, 30, '0000 1001') + mono(140, 54, '1111 1100') + tx(86, 54, '+', 'mid small') + '<path d="M90 62H190" class="w"/>' + mono(136, 86, '1̶ 0000 0101', 'small one') + tx(214, 86, '= 5', 'mid small')],
    [['Het lampje van 32 brandt bij Plus en Min, niet bij Laad.', 'The light worth 32 is on for Add and Subtract, not for Load.'],
      [[L('Laad', 'Load'), '0001'], ['Plus', '0010'], ['Min', '0011']].map(([n, b], i) => tx(40, 34 + i * 32, n, 'mid small') + bits(100, 30 + i * 32, b, 26, 8)).join('') + '<rect x="140" y="16" width="24" height="94" rx="6" class="w dash" style="fill:none"/>' + tx(152, 118, '32', 'mid tiny')],
  ],
  'herhalen-en-beslissen': [
    [['De lus springt terug zolang het paste, en gaat verder als het niet meer past.', 'The loop jumps back as long as it fitted, and goes on when it no longer fits.'],
      box(40, 20, 120, 24, 'code') + tx(100, 37, L('0: Min 1', '0: Subtract 1'), 'mid tiny codetx') + box(40, 52, 120, 24, 'code') + tx(100, 69, L('1: Spring als over', '1: Jump if over'), 'mid tiny codetx') + box(40, 84, 120, 24, 'chip') + tx(100, 101, L('2: verder', '2: go on'), 'mid tiny chiptx') + '<path d="M160 64C200 64 200 32 164 32" class="arrow"/>'],
    [['Bewaar zet het werkgetal op een plek, Laad haalt het terug.', 'Save puts the working number in a place, Load gets it back.'],
      box(20, 40, 70, 40, 'chip') + tx(55, 64, '8', 'mid small chiptx') + '<path d="M94 50H146" class="arrow"/><path d="M146 72H94" class="arrow"/>' + tx(120, 40, L('Bewaar', 'Save'), 'mid tiny') + tx(120, 92, L('Laad', 'Load'), 'mid tiny') + box(150, 40, 70, 40, 'code') + tx(185, 64, L('plek 9', 'place 9'), 'mid tiny codetx')],
  ],
  'keer-zonder-keer': [
    [['De som loopt op met 6, de teller loopt af tot 0.', 'The sum goes up by 6, the counter goes down to 0.'],
      [[0, 3], [6, 2], [12, 1], [18, 0]].map(([s2, t2], i) => tx(40 + i * 54, 44, String(s2), 'mid small one') + tx(40 + i * 54, 84, String(t2), 'mid small')).join('') + tx(120, 18, L('som', 'sum'), 'mid tiny') + tx(120, 110, L('teller', 'counter'), 'mid tiny')],
    [['Een vertaalprogramma maakt van leesbare tekst simpele opdrachten.', 'A translating program turns readable text into simple instructions.'],
      '<rect x="14" y="26" width="80" height="66" rx="5" class="paper"/>' + tx(54, 52, 'som = 6 × 3', 'mid tiny') + arrow(98, 59, 130, 59) + ['Laad', 'Plus', L('Spring', 'Jump'), L('Bewaar', 'Save')].map((w, i) => box(136, 18 + i * 22, 90, 18, 'code') + tx(181, 31 + i * 22, w, 'mid tiny codetx')).join('')],
  ],
  'toetsen-worden-getallen': [
    [['Eerst 4, dan 2: samen 0100 0010, dat is 66.', 'First 4, then 2: together 0100 0010, that is 66.'],
      box(20, 22, 30, 30, 'part') + tx(35, 43, '4', 'mid small') + box(20, 62, 30, 30, 'part') + tx(35, 83, '2', 'mid small') + bits(76, 40, '0100', 16, 7) + bits(76, 78, '01000010', 16, 7) + tx(222, 82, '66', 'mid small')],
    [['Zestien toetsen, van 0 tot en met 15. Voor 10 tot en met 15 schrijft men A tot en met F.', 'Sixteen keys, from 0 to 15. For 10 to 15 people write A to F.'],
      ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'].map((k, i) => box(64 + (i % 4) * 28, 6 + Math.floor(i / 4) * 28, 24, 24, i > 9 ? 'chip' : 'part') + tx(76 + (i % 4) * 28, 23 + Math.floor(i / 4) * 28, k, 'mid tiny' + (i > 9 ? ' chiptx' : ''))).join('')],
  ],
  'letters-zijn-getallen': [
    [lang === 'en' ? ['', 'H is 72, I is 73 and ! is 33.'] : ['H is 72, O is 79 en I is 73.', ''],
      (lang === 'en' ? [['H', '72'], ['I', '73'], ['!', '33']] : [['H', '72'], ['O', '79'], ['I', '73']]).map(([c, n], i) => box(30 + i * 64, 24, 50, 44, 'screen') + tx(55 + i * 64, 54, c, 'mid big') + tx(55 + i * 64, 94, n, 'mid small')).join('')],
    [['Unicode heeft plek voor meer dan honderdvijftigduizend tekens, ook emoji en Chinees.', 'Unicode has room for more than a hundred and fifty thousand characters, including emoji and Chinese.'],
      ['A', 'é', '中', '€', 'ß', 'λ'].map((c, i) => box(16 + i * 36, 40, 30, 36, 'screen') + tx(31 + i * 36, 64, c, 'mid small')).join('') + tx(120, 104, '150 000+', 'mid small')],
  ],
  'beslissen-op-nul': [
    [['Drie rondes OF-poorten: er zit een 1 in, dus het getal is niet 0.', 'Three rounds of OR gates: there is a 1 in it, so the number is not 0.'],
      tx(120, 22, '0 0  0 0  0 1  0 0', 'mid small') + tx(120, 50, '0     0     1     0', 'mid small') + tx(120, 78, '0           1', 'mid small') + tx(120, 106, '1', 'mid small one')],
    [['Bij 3, 2 en 1 gaat de lus rond. Bij 0 springt hij eruit.', 'At 3, 2 and 1 the loop goes round. At 0 it jumps out.'],
      ['3', '2', '1', '0'].map((v, i) => '<circle cx="' + (36 + i * 50) + '" cy="56" r="16" class="' + (i === 3 ? 'chip' : 'part') + '"/>' + tx(36 + i * 50, 61, v, 'mid small' + (i === 3 ? ' chiptx' : ''))).join('') + arrow(196, 76, 226, 100) + tx(120, 104, L('nul: eruit', 'zero: out'), 'mid tiny')],
  ],
  'geheugen-zonder-stroom': [
    [['256 getallen schrijven: ruim twee seconden in een EEPROM, minder dan een duizendste seconde in werkgeheugen.', 'Writing 256 numbers: more than two seconds in an EEPROM, less than a thousandth of a second in working memory.'],
      '<rect x="20" y="30" width="190" height="24" rx="3" class="bar weak"/><rect x="20" y="72" width="4" height="24" rx="1" class="bar strong"/>' + tx(120, 22, 'EEPROM: 2,6 s', 'mid tiny') + tx(120, 110, L('werkgeheugen: < 0,001 s', 'working memory: < 0.001 s'), 'mid tiny')],
    [['Elke plek kan ongeveer honderdduizend keer beschreven worden.', 'Each place can be written about a hundred thousand times.'],
      Array.from({ length: 8 }, (_, i) => box(20 + i * 26, 40, 20, 34, i === 5 ? 'chip' : 'code')).join('') + tx(120, 100, '≈ 100 000 ×', 'mid small')],
  ],
};

/** De tekening bij extra kaart k van een theoriemodule, of leeg. */
export function extraTheoryArt(slug: string, k: number): string {
  const a = THEORIE_VERDIEPING_ART[slug]?.[k - (THEORY_BASE[slug] ?? Infinity)];
  return a ? artFigure(lang === 'en' ? a[0][1] : a[0][0], a[1], true) : '';
}
