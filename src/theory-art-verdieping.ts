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
      tx(60, 28, '☀', 'mid big') + resistor(60, 64) + tx(60, 100, '1000 Ω', 'mid small') + tx(180, 28, '☾', 'mid big') + resistor(180, 64, [], 60) + tx(180, 100, '1 000 000 Ω', 'mid small')],
    [['Een tuinlampje gaat vanzelf aan als het donker wordt.', 'A garden light switches on by itself when it gets dark.'],
      '<path d="M120 100V50" class="w thick"/>' + lamp(120, 40, true, 14) + tx(200, 40, '☾', 'mid big') + '<path d="M20 100H220" class="w fine"/>'],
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
      tx(30, 40, '☀ 1', 'mid small') + gateShape('NOT', 70, 36, false, false) + lamp(180, 36, false, 9) + tx(30, 92, '☾ 0', 'mid small') + gateShape('NOT', 70, 88, true, false) + lamp(180, 88, true, 9)],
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
};

/** De tekening bij extra kaart k van een theoriemodule, of leeg. */
export function extraTheoryArt(slug: string, k: number): string {
  const a = THEORIE_VERDIEPING_ART[slug]?.[k - (THEORY_BASE[slug] ?? Infinity)];
  return a ? artFigure(lang === 'en' ? a[0][1] : a[0][0], a[1], true) : '';
}
