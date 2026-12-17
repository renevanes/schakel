/**
 * Tekeningen bij de vakroute Computer bouwen (content/vak-lessen.ts): één per uitlegkaart, met de getallen van het voorbeeld.
 */
import { battery, lamp, resistor, tx, wire } from './term-art';
import { gateShape } from './gate-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const n = (nl: string): string => (lang === 'en' ? nl.replace(/(\d),(\d)/g, '$1.$2') : nl);
const LOOP = 'M30 60V28H210V92H30Z';
const dot = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="3.5" class="dot"/>';
const vres = (x: number, y: number, h = 30): string => '<rect x="' + (x - 7) + '" y="' + y + '" width="14" height="' + h + '" rx="3" class="part"/>';
const seg = (x: number, w: number, fill: string, label: string, y = 40, h = 24): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + fill + '" stroke="#6b7580" stroke-width="1"/>' + tx(x + w / 2, y + h / 2 + 4, label, 'mid tiny');
const BLUE = '#cfe3ff', YELLOW = '#ffe1a6', GREEN = '#d8f0d2';
const cell = (x: number, y: number, s: string, on = false): string => '<rect x="' + x + '" y="' + y + '" width="30" height="30" rx="3" class="' + (on ? 'lamp on' : 'paper') + '"/>' + tx(x + 15, y + 20, s, 'mid small');

const fet = (x: number, y: number, open: boolean, label: string, p = false): string => '<rect x="' + (x - 16) + '" y="' + (y - 11) + '" width="32" height="22" rx="4" class="' + (open ? 'lamp on' : 'paper') + '"' + (p ? ' stroke-dasharray="4 3"' : '') + '/>' + tx(x, y + 4, label, 'mid tiny');
const chipBox = (x: number, y: number, w: number, h: number, label: string): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="chip"/>' + tx(x + w / 2, y + h / 2 + 4, label, 'mid tiny chiptx');
const paperBox = (x: number, y: number, w: number, h: number, label: string, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>' + tx(x + w / 2, y + h / 2 + 4, label, 'mid tiny');
const arr = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';

/** Condensator: twee platen met aansluitdraden, verticaal of horizontaal. */
const capV = (x: number, y: number): string => '<path d="M' + (x - 12) + ' ' + y + 'H' + (x + 12) + 'M' + (x - 12) + ' ' + (y + 7) + 'H' + (x + 12) + '" class="w thick"/>';
const capH = (x: number, y: number): string => '<path d="M' + x + ' ' + (y - 12) + 'V' + (y + 12) + 'M' + (x + 7) + ' ' + (y - 12) + 'V' + (y + 12) + '" class="w thick"/>';
/** Oplaadkromme van x0 tot x1, van y0 (leeg) naar y1 (vol), met tijdconstante k (deel van de breedte). */
const rcCurve = (x0: number, x1: number, y0: number, y1: number, k = 0.25): string =>
  '<path d="M' + Array.from({ length: 41 }, (_, i) => { const f = i / 40; return (x0 + f * (x1 - x0)).toFixed(1) + ' ' + (y0 + (y1 - y0) * (1 - Math.exp(-f / k))).toFixed(1); }).join('L') + '" class="w hot"/>';
const state = (x: number, y: number, label: string, on = false, end = false): string => '<circle cx="' + x + '" cy="' + y + '" r="15" class="' + (on ? 'lamp on' : 'paper') + '"' + (end ? ' stroke-width="4"' : '') + '/>' + tx(x, y + 4, label, 'mid tiny');

/* Bij de lessen over voeding. */
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const blok = (x: number, y: number, w: number, label: string, cls = 'chip'): string => box(x, y, w, 26, cls) + tx(x + w / 2, y + 17, label, 'mid tiny' + (cls === 'chip' ? ' chiptx' : cls === 'code' ? ' codetx' : ''));
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const bitRow = (x: number, y: number, bits: string, size = 16): string => [...bits].map((b, i) => box(x + i * (size + 2), y, size, size, b === '1' ? 'code' : 'paper') + tx(x + i * (size + 2) + size / 2, y + size - 4, b, b === '1' ? 'mid tiny codetx' : 'mid tiny')).join('');
const lijnen = (x: number, y: number, w: number, k: number, gap = 8, cls = 'sig'): string => Array.from({ length: k }, (_, i) => '<path d="M' + x + ' ' + (y + i * gap) + 'H' + (x + w) + '" class="' + cls + '"/>').join('');

export const VAK_ART: Record<string, Art[]> = {
  'vak-de-wetten-van-stroom': [
    [['Met 5 volt over 1000 ohm loopt er 5 milliampère.', 'With 5 volts across 1000 ohms, 5 milliamps flows.'],
      wire(LOOP) + battery(30, 60) + resistor(120, 28) + tx(44, 64, '5 V', 'small') + tx(120, 18, '1 kΩ', 'mid small') + '<path d="M150 92H90" class="arrow"/>' + tx(120, 110, 'I = 5 ÷ 1000 = 5 mA', 'mid small') + tx(150, 64, 'U = I × R', 'mid small')],
    [['De stroomrem krijgt 3 volt en het lampje 2 volt. Dan loopt er ongeveer 14 milliampère.', 'The brake gets 3 volts and the light 2 volts. Then about 14 milliamps flows.'],
      wire(LOOP) + battery(30, 60) + resistor(110, 28) + lamp(210, 60, true) + tx(110, 18, '220 Ω', 'mid small') + tx(110, 50, '3 V', 'mid small hot') + tx(180, 64, '2 V', 'mid small') + tx(44, 64, '5 V', 'small') + tx(120, 110, n('3 ÷ 220 ≈ 0,014 A = 14 mA'), 'mid small')],
    [['De stroomrem wordt een beetje warm: 0,04 watt, terwijl hij 0,25 watt aankan.', 'The brake gets a little warm: 0.04 watts, while it can handle 0.25 watts.'],
      wire('M30 50H210') + resistor(120, 50, ['#8b4513', '#000', '#8b4513'], 50) + '<path d="M106 34q4-6 0-12t0-12M120 34q4-6 0-12t0-12M134 34q4-6 0-12t0-12" class="heat"/>' +
      tx(120, 84, n('P = U × I = 3 × 0,014 ≈ 0,04 W'), 'mid small') + tx(120, 106, n('aankunnen: 0,25 W'), 'mid tiny ok')],
    [['Bij de splitsing komt 10 milliampère aan: 6 gaat naar boven en 4 naar beneden.', 'At the split 10 milliamps arrives: 6 goes up and 4 goes down.'],
      wire('M14 60H100M100 60V30H190M100 60V90H190') + dot(100, 60) + lamp(204, 30, true, 9) + lamp(204, 90, 'dim', 9) + tx(50, 52, '10 mA', 'mid small hot') + tx(146, 22, '6 mA', 'mid small') + tx(146, 108, '4 mA', 'mid small') + tx(56, 92, '10 = 6 + 4', 'mid tiny')],
    [['Rondom de kring tellen 3 volt en 2 volt op tot de 5 volt van de batterij.', 'Around the loop 3 volts and 2 volts add up to the 5 volts of the battery.'],
      wire(LOOP) + battery(30, 60) + resistor(110, 28) + lamp(210, 60, true) + tx(110, 18, '3 V', 'mid small') + tx(184, 64, '2 V', 'mid small') + tx(54, 64, '5 V', 'small') +
      '<path d="M70 44H170V76H70" class="arrow"/>' + tx(120, 112, '3 V + 2 V = 5 V', 'mid small hot')],
    [['Achter elkaar tellen de stroomremmen op. Naast elkaar remmen twee keer 1000 ohm als 500 ohm.', 'In a row the brakes add up. Side by side, two times 1000 ohms brake like 500 ohms.'],
      wire('M10 30H220') + resistor(70, 30) + resistor(150, 30) + tx(70, 18, '1 kΩ', 'mid tiny') + tx(150, 18, '2 kΩ', 'mid tiny') + tx(110, 54, L('samen 3 kΩ', 'together 3 kΩ'), 'mid small hot') +
      wire('M10 86H70V74H170V86H220M70 86V100H170V86') + resistor(120, 74) + resistor(120, 100) + tx(40, 80, '1 kΩ', 'mid tiny') + tx(200, 80, '1 kΩ', 'mid tiny') + tx(120, 118, L('samen 500 Ω', 'together 500 Ω'), 'mid small hot')],
    [['Twee gelijke stroomremmen delen 5 volt precies doormidden: in het midden staat 2,5 volt.', 'Two equal brakes split 5 volts exactly in half: the middle has 2.5 volts.'],
      wire('M70 8V22M70 52V68M70 98V112M70 60H140') + vres(70, 22) + vres(70, 68) + dot(70, 60) + tx(84, 14, '5 V', 'small') + tx(84, 116, '0 V', 'small') + tx(86, 40, '10 kΩ', 'small') + tx(86, 88, '10 kΩ', 'small') +
      tx(146, 64, n('2,5 V'), 'small hot') + tx(146, 92, n('5 × 10 ÷ 20'), 'tiny')],
  ],
  'vak-spanning-aan-het-eind': [
    [['De kabel heeft een heen- en terugweg.', 'The cable provides an outbound and a return path.'],
      blok(16, 44, 49, L('Bron', 'Source')) + blok(170, 44, 55, L('Last', 'Load')) + arrow(65, 48, 167, 48) + arrow(167, 66, 65, 66)],
    [['Bij 2 A gaat 1 V verloren over de kabel.', 'At 2 A the cable drops 1 V.'],
      blok(22, 43, 52, '5 V') + arrow(76, 56, 160, 56) + tx(118, 45, '−1 V', 'mid tiny') + blok(165, 43, 52, '4 V')],
    [['Meet waar de kabel op het werkende apparaat uitkomt.', 'Measure where the cable meets the running device.'],
      blok(18, 60, 53, '5 V') + arrow(72, 73, 162, 73) + blok(165, 60, 61, L('Last', 'Load')) + box(163, 19, 62, 24, 'screen') + tx(194, 35, '4 V', 'mid tiny') + '<path d="M185 43V58M206 43V58" class="w"/>'],
    [['Halveer de kabelweerstand en de spanningsval halveert.', 'Halve cable resistance and the voltage drop halves.'],
      blok(19, 42, 55, '5 V') + arrow(78, 55, 160, 55) + tx(120, 45, '−0.5 V', 'mid tiny') + blok(166, 42, 55, '4.5 V')],
    [['Heen en terug samen mag de kabel hooguit 0,25 ohm hebben.', 'There and back together the cable may have at most 0.25 ohms.'],
      blok(14, 44, 50, '5 V') + arrow(66, 50, 172, 50) + arrow(172, 70, 66, 70) + blok(176, 44, 50, n('4,5 V')) + tx(120, 36, n('0,5 V ÷ 2 A'), 'mid tiny') + tx(120, 92, n('≤ 0,25 Ω'), 'mid small')],
  ],
  'vak-rekenen-met-poorten': [
    [['Een EN-poort schrijf je als A·B, een OF-poort als A + B en een NIET-poort als ¬A.', 'An AND gate is written as A·B, an OR gate as A + B and a NOT gate as ¬A.'],
      gateShape('AND', 14, 34, false) + tx(86, 38, 'A·B', 'small') + gateShape('OR', 130, 34, true) + tx(200, 38, 'A + B', 'small') + gateShape('NOT', 14, 88, true) + tx(86, 92, '¬A', 'small') + tx(176, 92, '1 + 1 = 1', 'mid small hot')],
    [['Vier rekenregels: A·1 = A, A·0 = 0, A + 1 = 1 en A + A = A.', 'Four rules: A·1 = A, A·0 = 0, A + 1 = 1 and A + A = A.'],
      [['A·1 = A', 22, 16], ['A·0 = 0', 126, 16], ['A + 1 = 1', 22, 66], ['A + A = A', 126, 66]].map(([s, x, y]) => '<rect x="' + x + '" y="' + y + '" width="92" height="38" rx="5" class="paper"/>' + tx(+x + 46, +y + 24, String(s), 'mid small')).join('')],
    [['Een NEN-poort doet hetzelfde als een OF-poort met omgekeerde ingangen.', 'A NAND gate does the same as an OR gate with inverted inputs.'],
      gateShape('NAND', 14, 50, true) + tx(46, 96, '¬(A·B)', 'mid small') + tx(110, 56, '=', 'mid big') + '<circle cx="146" cy="40" r="5" class="gbody"/><circle cx="146" cy="60" r="5" class="gbody"/>' + gateShape('OR', 152, 50, true) + tx(184, 96, '¬A + ¬B', 'mid small')],
    [['Elke rij met een 1 wordt een term met alle drie de ingangen; samen vormen ze de formule.', 'Every row with a 1 becomes a term with all three inputs; together they form the formula.'],
      [0, 1, 2, 3, 4, 5, 6, 7].map((r) => { const b = [(r >> 2) & 1, (r >> 1) & 1, r & 1], v = b[0] + b[1] + b[2] >= 2; return (v ? '<rect x="8" y="' + (6 + r * 14) + '" width="96" height="13" rx="2" class="lamp on"/>' : '') + tx(24, 16 + r * 14, b.join('  '), 'mid tiny') + tx(88, 16 + r * 14, v ? '1' : '0', 'mid tiny'); }).join('') +
      [['¬A·B·C', 3], ['A·¬B·C', 5], ['A·B·¬C', 6], ['A·B·C', 7]].map(([s, r]) => '<path d="M106 ' + (12 + +r * 14) + 'H124" class="arrow"/>' + tx(130, 16 + +r * 14, String(s), 'tiny')).join('') + tx(200, 30, L('meerderheid', 'majority'), 'mid tiny')],
    [['In de kaart staan buren naast elkaar. Drie paartjes enen geven A·B + A·C + B·C.', 'In the map neighbours sit side by side. Three pairs of ones give A·B + A·C + B·C.'],
      ['00', '01', '11', '10'].map((s, i) => tx(71 + i * 32, 22, s, 'mid tiny')).join('') + tx(40, 22, 'BC', 'mid tiny') + tx(44, 50, 'A=0', 'mid tiny') + tx(44, 82, 'A=1', 'mid tiny') +
      [0, 0, 1, 0].map((v, i) => cell(56 + i * 32, 28, String(v), v === 1)).join('') + [0, 1, 1, 1].map((v, i) => cell(56 + i * 32, 60, String(v), v === 1)).join('') +
      '<rect x="118" y="25" width="36" height="68" rx="10" class="w dash"/><rect x="86" y="57" width="68" height="36" rx="10" class="w dash"/><rect x="118" y="57" width="68" height="36" rx="10" class="w dash"/>' +
      tx(120, 112, 'A·B + A·C + B·C', 'mid small hot')],
    [['De lange formule kost acht poorten, de korte maar vier.', 'The long formula costs eight gates, the short one only four.'],
      '<rect x="40" y="18" width="50" height="80" rx="3" class="bar weak"/><rect x="140" y="58" width="50" height="40" rx="3" class="bar strong"/>' + tx(65, 112, L('lang: 8', 'long: 8'), 'mid tiny') + tx(165, 112, L('kort: 4', 'short: 4'), 'mid tiny') +
      tx(65, 62, '8', 'mid big') + tx(165, 84, '4', 'mid big')],
  ],
  'vak-hoe-snel-kan-een-schakeling': [
    [['De uitgang verandert pas 10 nanoseconden na de ingang.', 'The output only changes 10 nanoseconds after the input.'],
      tx(10, 40, L('in', 'in'), 'tiny') + wire('M34 48H90V24H226') + tx(10, 96, L('uit', 'out'), 'tiny') + wire('M34 104H140V80H226', 'hot') + '<path d="M90 64H140" class="arrow"/><path d="M90 30V100M140 30V100" class="w dash"/>' + tx(115, 58, '10 ns', 'mid small')],
    [['Het korte pad gaat door 2 poorten, het lange door 5. Het lange pad bepaalt hoe lang je wacht.', 'The short path goes through 2 gates, the long one through 5. The long path decides how long you wait.'],
      wire('M10 60H24M24 60V30H216V60M24 60V90H216M216 60H232') + [0, 1].map((i) => '<rect x="' + (80 + i * 60) + '" y="20" width="26" height="20" rx="3" class="part"/>').join('') +
      [0, 1, 2, 3, 4].map((i) => '<rect x="' + (40 + i * 36) + '" y="80" width="26" height="20" rx="3" class="lamp on"/>').join('') + tx(120, 14, '2 × 10 = 20 ns', 'mid tiny') + tx(120, 116, '5 × 10 = 50 ns', 'mid tiny hot')],
    [['Tussen de poorten zitten geheugenvakjes. Ze nemen pas bij de tik van de klok een nieuwe waarde over.', 'Between the gates are memory cells. They only take a new value at the tick of the clock.'],
      '<rect x="14" y="24" width="40" height="48" rx="4" class="chip"/>' + tx(34, 52, 'D  Q', 'mid tiny chiptx') + '<rect x="186" y="24" width="40" height="48" rx="4" class="chip"/>' + tx(206, 52, 'D  Q', 'mid tiny chiptx') +
      wire('M54 48H82M158 48H186') + '<ellipse cx="120" cy="48" rx="38" ry="22" class="part"/>' + tx(120, 52, L('poorten', 'gates'), 'mid tiny') +
      wire('M10 106H40V90H70V106H100V90H130V106H160V90H190V106H230') + wire('M34 90V72M206 90V72', 'dash') + tx(120, 84, L('klok', 'clock'), 'mid tiny')],
    [['20 plus 50 plus 20 is 90 nanoseconden. Dan mag de klok ongeveer 11 miljoen keer per seconde tikken.', '20 plus 50 plus 20 is 90 nanoseconds. Then the clock may tick about 11 million times per second.'],
      seg(12, 44, BLUE, '20') + seg(56, 110, YELLOW, '50') + seg(166, 44, GREEN, '20') + tx(34, 30, L('vakje', 'cell'), 'mid tiny') + tx(111, 30, L('poorten', 'gates'), 'mid tiny') + tx(188, 30, L('klaar', 'setup'), 'mid tiny') +
      tx(120, 90, '20 + 50 + 20 = 90 ns', 'mid small') + tx(120, 110, '1 ÷ 90 ns ≈ 11 MHz', 'mid small hot')],
    [['In twee stukken gehakt is elk stuk 65 nanoseconden, dus de klok mag sneller.', 'Chopped into two pieces each piece is 65 nanoseconds, so the clock may go faster.'],
      seg(10, 22, BLUE, '20', 16, 20) + seg(32, 55, YELLOW, '50', 16, 20) + seg(87, 22, GREEN, '20', 16, 20) + tx(170, 30, '90 ns', 'mid small') +
      seg(10, 22, BLUE, '20', 64, 20) + seg(32, 28, YELLOW, '25', 64, 20) + seg(60, 22, GREEN, '20', 64, 20) + seg(84, 22, BLUE, '20', 64, 20) + seg(106, 28, YELLOW, '25', 64, 20) + seg(134, 22, GREEN, '20', 64, 20) +
      tx(196, 78, '65 ns', 'mid small hot') + tx(120, 108, L('elke tik een antwoord', 'an answer every tick'), 'mid tiny')],
    [['Tot 2005 ging de klok steeds sneller. Daarna bleef hij steken en kwamen er meer kernen bij.', 'Until 2005 the clock kept getting faster. After that it got stuck and more cores were added.'],
      wire('M24 100H226M24 100V12') + '<polyline points="30,96 60,90 90,70 120,30 150,28 180,26 210,24" class="w hot" fill="none"/>' +
      [1, 2, 4, 8, 16].map((c, i) => '<rect x="' + (128 + i * 18) + '" y="' + (98 - c * 3) + '" width="10" height="' + c * 3 + '" rx="2" class="bar strong"/>').join('') +
      tx(30, 114, '1990', 'tiny') + tx(110, 114, '2005', 'tiny') + tx(196, 114, '2025', 'tiny') + tx(46, 24, L('klok', 'clock'), 'tiny hot') + tx(150, 60, L('kernen', 'cores'), 'tiny')],
  ],
  'vak-poorten-van-binnen': [
    [['Het deurtje aan de min-kant gaat open bij een 1, het deurtje aan de plus-kant bij een 0.', 'The valve on the minus side opens with a 1, the valve on the plus side with a 0.'],
      tx(60, 20, L('min-kant', 'minus side'), 'mid tiny') + fet(60, 50, true, '1') + tx(60, 84, L('open bij 1', 'open at 1'), 'mid tiny ok') + tx(60, 104, 'n', 'mid small') +
      tx(180, 20, L('plus-kant', 'plus side'), 'mid tiny') + fet(180, 50, true, '0', true) + tx(180, 84, L('open bij 0', 'open at 0'), 'mid tiny ok') + tx(180, 104, 'p', 'mid small')],
    [['Ingang 1: het onderste deurtje is open en het bovenste dicht, dus de uitgang is 0.', 'Input 1: the bottom valve is open and the top one closed, so the output is 0.'],
      wire('M120 8V26M120 48V72M120 94V112M120 60H200M40 60H80M80 37V83M80 37H104M80 83H104') + fet(120, 37, false, 'p', true) + fet(120, 83, true, 'n') + tx(112, 12, '+', 'small') + tx(110, 118, '−', 'small') +
      tx(30, 64, '1', 'mid small hot') + tx(210, 64, '0', 'mid small hot') + dot(120, 60)],
    [['Alleen als A en B allebei 1 zijn, is de weg naar de min open en wordt de uitgang 0.', 'Only when A and B are both 1 is the path to minus open, and the output becomes 0.'],
      wire('M60 8H180M80 8V18M160 8V18M80 40V52H160V40M120 52V62M120 84V88M120 110V118M120 56H210') + fet(80, 29, false, 'A', true) + fet(160, 29, false, 'B', true) + fet(120, 73, true, 'A') + fet(120, 99, true, 'B') +
      tx(50, 12, '+', 'small') + tx(108, 118, '−', 'small') + tx(220, 60, '0', 'mid small hot') + tx(30, 80, 'A = 1', 'tiny') + tx(30, 100, 'B = 1', 'tiny') + dot(120, 56)],
    [['Een EN-poort is een NEN-poort met een NIET-poort erachter: 4 plus 2 is 6 deurtjes.', 'An AND gate is a NAND gate with a NOT gate behind it: 4 plus 2 is 6 valves.'],
      gateShape('NAND', 20, 50, true) + gateShape('NOT', 90, 50, false) + tx(48, 96, '4', 'mid small') + tx(110, 96, '2', 'mid small') + tx(190, 54, '= EN', 'mid small') + tx(120, 116, L('4 + 2 = 6 deurtjes', '4 + 2 = 6 valves'), 'mid small hot')],
    [['Vanaf 3,5 volt is het een 1, tot 1,5 volt een 0. Een uitgang van 3,3 volt valt in het onzekere stuk.', 'From 3.5 volts it is a 1, up to 1.5 volts a 0. An output of 3.3 volts falls in the uncertain zone.'],
      '<rect x="80" y="10" width="50" height="30" fill="' + GREEN + '"/><rect x="80" y="40" width="50" height="40" fill="' + YELLOW + '"/><rect x="80" y="80" width="50" height="30" fill="' + BLUE + '"/>' +
      tx(105, 30, '1', 'mid small') + tx(105, 64, '?', 'mid small') + tx(105, 100, '0', 'mid small') + tx(74, 14, '5 V', 'tiny') + tx(66, 44, n('3,5 V'), 'tiny') + tx(66, 84, n('1,5 V'), 'tiny') + tx(74, 112, '0 V', 'tiny') +
      '<path d="M136 47H160" class="arrow"/>' + tx(166, 51, n('3,3 V'), 'small hot')],
    [['Een losse ingang zweeft. Met een stroomrem naar de min staat hij vast op 0.', 'A loose input floats. With a brake to minus it is held firmly at 0.'],
      wire('M20 34H70') + gateShape('NOT', 70, 34, false, false) + tx(16, 30, '?', 'mid small bad') + tx(200, 38, L('zweeft', 'floats'), 'mid tiny bad') +
      wire('M20 84H70M40 84V92M40 116V118') + vres(40, 92, 22) + gateShape('NOT', 70, 84, true, false) + tx(56, 104, '10 kΩ', 'tiny') + tx(200, 88, L('vast op 0', 'held at 0'), 'mid tiny ok')],
  ],
  'vak-van-woorden-naar-opdrachtgetallen': [
    [['Laad plek 14 is 0001 1110: opdracht 1 in de bovenste vier bits en plek 14 in de onderste vier. Samen is dat 30.', 'Load place 14 is 0001 1110: instruction 1 in the top four bits and place 14 in the bottom four. Together that is 30.'],
      '0,0,0,1,1,1,1,0'.split(',').map((b, i) => paperBox(16 + i * 26 + (i > 3 ? 8 : 0), 30, 24, 28, b, i < 4 ? 'lamp on' : 'paper')).join('') +
      tx(66, 22, L('Laad (1)', 'Load (1)'), 'mid tiny') + tx(176, 22, L('plek 14', 'place 14'), 'mid tiny') + tx(120, 92, '16 × 1 + 14 = 30', 'mid small hot')],
    [['De bovenste vier draadjes gaan naar de vertaler, de onderste vier naar de adresdraden van het geheugen.', 'The top four wires go to the decoder, the bottom four to the address wires of the memory.'],
      paperBox(14, 44, 60, 30, '30') + wire('M74 52H120V30H140M74 66H120V90H140') + chipBox(140, 14, 86, 32, L('vertaler', 'decoder')) + chipBox(140, 74, 86, 32, L('geheugen', 'memory')) +
      tx(100, 24, '0001', 'mid tiny') + tx(100, 104, '1110', 'mid tiny')],
    [['Je schrijft Laad teller, de assembler zoekt op dat teller op plek 14 staat en schrijft 30.', 'You write Load counter, the assembler looks up that counter is at place 14 and writes 30.'],
      paperBox(8, 40, 74, 30, L('Laad teller', 'Load counter')) + arr(84, 55, 100, 55) + chipBox(102, 38, 72, 34, 'assembler') + arr(176, 55, 192, 55) + paperBox(194, 40, 38, 30, '30', 'lamp on') +
      tx(138, 100, L('teller = plek 14', 'counter = place 14'), 'mid tiny')],
    [['Het aftelprogramma in getallen: 30, 80, 63, 113 en 0. De sprong gaat terug naar plek 1.', 'The countdown program in numbers: 30, 80, 63, 113 and 0. The jump goes back to place 1.'],
      [[L('Laad 14', 'Load 14'), '30'], [L('Toon', 'Show'), '80'], [L('Min 15', 'Minus 15'), '63'], [L('Spring als over 1', 'Jump if over 1'), '113'], ['Stop', '0']].map(([w, c], i) =>
        tx(20, 20 + i * 21, String(i), 'tiny') + tx(36, 20 + i * 21, w, 'tiny') + tx(190, 20 + i * 21, c, 'mid small' + (i === 3 ? ' hot' : ''))).join('') +
      '<path d="M150 79H164V37H150" class="arrow" fill="none"/>'],
    [['Een opdracht van 32 bits heeft vijf vakjes: een getal, twee kastjes, een functie en het soort opdracht.', 'A 32-bit instruction has five fields: a number, two boxes, a function and the kind of instruction.'],
      [[12, L('getal', 'number'), '5'], [5, L('bron', 'src'), 'x0'], [3, L('functie', 'func'), '000'], [5, L('doel', 'dest'), 'x1'], [7, 'opcode', '0010011']].reduce((acc: { x: number; out: string; k: number }, [w, name, v]) => {
        const width = +w * 6.6;
        return { k: acc.k + 1, x: acc.x + width, out: acc.out + paperBox(acc.x, 40, width - 2, 30, String(v)) + tx(acc.x + width / 2, acc.k % 2 ? 20 : 32, String(name), 'mid tiny') + tx(acc.x + width / 2, 86, String(w), 'mid tiny') };
      }, { x: 14, out: '', k: 0 }).out + tx(120, 110, 'addi x1, x0, 5', 'mid small')],
    [['Van programmeertaal tot getallen: de compiler maakt er woorden van, de assembler getallen.', 'From programming language to numbers: the compiler turns it into words, the assembler into numbers.'],
      paperBox(4, 44, 50, 30, L('taal', 'code')) + arr(56, 59, 66, 59) + chipBox(68, 44, 50, 30, 'compiler') + arr(120, 59, 130, 59) + paperBox(132, 44, 40, 30, L('Laad', 'Load')) + arr(174, 59, 184, 59) + paperBox(186, 44, 50, 30, '30 80', 'lamp on') +
      tx(28, 30, 'AI', 'mid tiny') + arr(28, 34, 28, 42)],
  ],
  'vak-geheugen-en-bussen': [
    [['Alle onderdelen hangen aan dezelfde draden: de databus en de adresbus.', 'All parts hang on the same wires: the data bus and the address bus.'],
      '<path d="M10 70H230" class="w thick"/><path d="M10 92H230" class="w"/>' + tx(16, 64, 'data', 'tiny') + tx(16, 106, L('adres', 'address'), 'tiny') +
      [[20, L('rekenaar', 'calculator')], [92, L('geheugen', 'memory')], [164, L('scherm', 'screen')]].map(([x, l]) => chipBox(+x, 14, 60, 30, String(l)) + wire('M' + (+x + 22) + ' 44V70M' + (+x + 38) + ' 44V92')).join('')],
    [['Elke adresdraad verdubbelt het aantal plekken: 1, 2, 4, 8 en 16 plekken bij 0 tot 4 draden.', 'Every address wire doubles the number of places: 1, 2, 4, 8 and 16 places with 0 to 4 wires.'],
      [1, 2, 4, 8, 16].map((v, i) => '<rect x="' + (24 + i * 40) + '" y="' + (98 - v * 5) + '" width="28" height="' + v * 5 + '" rx="3" class="bar strong"/>' + tx(38 + i * 40, 110, String(i), 'mid tiny') + tx(38 + i * 40, 92 - v * 5, String(v), 'mid tiny')).join('') + tx(80, 20, '2ⁿ', 'mid small hot')],
    [['Twee uitgangen op één draad: alleen de uitgang die aan de beurt is staat aan, de andere staat los.', 'Two outputs on one wire: only the output whose turn it is is on, the other is loose.'],
      '<path d="M20 100H220" class="w thick"/>' + tx(120, 116, 'bus', 'mid tiny') + chipBox(30, 14, 64, 30, L('aan', 'on')) + chipBox(146, 14, 64, 30, L('los', 'loose')) +
      wire('M62 44V100', 'hot') + wire('M178 44V62M178 84V100') + '<path d="M178 62L190 80" class="w"/>' + tx(120, 70, L('maar één praat', 'only one talks'), 'mid tiny')],
    [['De bovenste adresdraad kiest: 0 is het werkgeheugen, 1 is het vaste geheugen.', 'The top address wire chooses: 0 is working memory, 1 is fixed memory.'],
      '<rect x="70" y="10" width="70" height="50" rx="3" fill="' + BLUE + '"/><rect x="70" y="60" width="70" height="50" rx="3" fill="' + GREEN + '"/>' + tx(105, 40, 'RAM', 'mid small') + tx(105, 90, 'ROM', 'mid small') +
      tx(146, 18, '0', 'tiny') + tx(146, 64, n('32 768'), 'tiny') + tx(146, 108, n('65 535'), 'tiny') + tx(36, 40, L('bit 15 = 0', 'bit 15 = 0'), 'mid tiny') + tx(36, 90, L('bit 15 = 1', 'bit 15 = 1'), 'mid tiny')],
    [['8 draden die 10 miljoen keer per seconde iets doorgeven, verplaatsen 10 miljoen bytes per seconde.', '8 wires that pass something on 10 million times per second move 10 million bytes per second.'],
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<path d="M20 ' + (20 + i * 9) + 'H150" class="w"/>').join('') + arr(150, 52, 176, 52) + tx(206, 56, '10 MB/s', 'mid small hot') + tx(84, 104, '8 bit × 10 MHz', 'mid small')],
    [['Hoe verder van de kern, hoe groter en hoe trager: het tussengeheugen kost een paar tikken, het werkgeheugen honderden.', 'The further from the core, the bigger and the slower: the in-between memory costs a few ticks, working memory hundreds.'],
      [[L('kern', 'core'), '', 30], ['L1', '4', 46], ['L2', '15', 62], ['L3', '50', 78], ['RAM', '300', 94]].map(([l, ticks, w], i) =>
        '<rect x="' + (120 - +w) + '" y="' + (6 + i * 22) + '" width="' + +w * 2 + '" height="18" rx="3" class="' + (i ? 'bar weak' : 'chip') + '"/>' + tx(120, 19 + i * 22, String(l), 'mid tiny' + (i ? '' : ' chiptx')) + (ticks ? tx(120 + +w + 6, 19 + i * 22, String(ticks), 'tiny') : '')).join('')],
  ],
  'vak-condensatoren-en-tijd': [
    [['Een condensator van 100 microfarad bevat bij 5 volt 0,0005 coulomb lading.', 'A capacitor of 100 microfarads holds 0.0005 coulombs of charge at 5 volts.'],
      '<path d="M70 30V90H150V30" class="w thick"/><rect x="72" y="52" width="76" height="36" fill="' + BLUE + '"/>' + tx(110, 74, '+ + + +', 'mid small') + tx(110, 18, '100 µF', 'mid small') +
      tx(196, 50, 'Q = C × U', 'mid small') + tx(196, 72, n('5 × 0,0001'), 'mid tiny') + tx(196, 90, n('= 0,0005 C'), 'mid tiny hot') + tx(40, 74, '5 V', 'mid small')],
    [['Na één tijdconstante, 10 000 ohm keer 100 microfarad is 1 seconde, is de condensator voor 63 procent vol.', 'After one time constant, 10,000 ohms times 100 microfarads is 1 second, the capacitor is 63 percent full.'],
      '<path d="M30 14V100H226" class="w"/>' + rcCurve(30, 226, 100, 24, 0.25) + '<path d="M79 100V52H30" class="arrow" fill="none" stroke-dasharray="4 3"/>' +
      tx(79, 114, '1 s', 'mid tiny') + tx(2, 56, '63%', 'tiny') + tx(150, 50, n('τ = R × C'), 'mid small') + tx(150, 70, n('10 kΩ × 100 µF = 1 s'), 'mid tiny')],
    [['Met 10 000 ohm en 68 microfarad ziet de chip na 0,47 seconde een 1.', 'With 10,000 ohms and 68 microfarads the chip sees a 1 after 0.47 seconds.'],
      '<path d="M30 14V100H226" class="w"/>' + rcCurve(30, 226, 100, 24, 0.3) + '<path d="M30 62H226" class="w" stroke-dasharray="4 3"/>' + dot(71, 62) + '<path d="M71 62V100" class="arrow"/>' +
      tx(71, 114, n('0,47 s'), 'mid tiny hot') + tx(150, 56, L('chip ziet 1', 'chip sees 1'), 'mid tiny') + tx(150, 80, n('0,69 × 0,68 s'), 'mid tiny') + tx(4, 58, n('2,5'), 'tiny')],
    [['De klokchip laat de condensator heen en weer lopen tussen een derde en twee derde van de voeding.', 'The clock chip lets the capacitor go back and forth between a third and two thirds of the supply.'],
      '<path d="M20 40H226M20 80H226" class="w" stroke-dasharray="4 3"/>' + tx(4, 44, '⅔', 'tiny') + tx(4, 84, '⅓', 'tiny') +
      '<path d="M20 80Q40 44 56 40Q72 76 88 80Q104 44 120 40Q136 76 152 80Q168 44 184 40Q200 76 216 80" class="w hot"/>' +
      '<path d="M20 112V100H56V112H88V100H120V112H152V100H184V112H216" class="w thick"/>' + tx(120, 24, L('klokchip 555', 'clock chip 555'), 'mid tiny')],
    [['Een condensator van 100 nanofarad vlak naast de chip vangt het stootje stroom op.', 'A capacitor of 100 nanofarads right next to the chip catches the burst of current.'],
      wire('M10 24H230', 'hot') + wire('M10 100H230') + tx(14, 18, '+', 'small') + tx(14, 116, '−', 'small') + chipBox(120, 44, 80, 34, L('chip', 'chip')) +
      wire('M160 24V44M160 78V100') + wire('M90 24V56M90 63V100') + capV(90, 56) + tx(54, 64, '100 nF', 'mid tiny') + '<path d="M98 50Q120 40 120 56" class="arrow" fill="none"/>'],
    [['Een stroomrem en een condensator maken van een hobbelig signaal een gelijkmatig signaal.', 'A brake and a capacitor turn a bumpy signal into a smooth one.'],
      '<path d="M8 70V40H22V70H36V40H50V70H64V40H78V70" class="w"/>' + resistor(108, 56, [], 28) + wire('M78 56H94M122 56H150M150 56V68M150 76V100') + capV(150, 68) + wire('M150 56H170') +
      '<path d="M174 60Q190 52 206 58T236 56" class="w hot"/>' + tx(43, 92, L('hobbelig', 'bumpy'), 'mid tiny') + tx(205, 84, L('glad', 'smooth'), 'mid tiny') + tx(150, 114, n('f = 1 ÷ (2π × R × C)'), 'mid tiny')],
  ],
  'vak-lading-als-buffer': [
    [['Bij een korte onderbreking voedt het emmertje de chip.', 'During a brief interruption the capacitor powers the chip.'],
      blok(15, 44, 52, L('Bron', 'Source'), 'paper') + '<path d="M67 58H87M87 58l16 -10M110 58h12" class="w"/>' + blok(123, 44, 42, 'C') + arrow(166, 57, 178, 57) + blok(181, 44, 42, 'Chip')],
    [['Bij dezelfde piek zakt 400 µF minder ver dan 100 µF.', 'At the same peak, 400 µF drops less than 100 µF.'],
      '<path d="M20 88H220M20 88V22" class="w"/><path d="M21 30 H90 L215 47" class="sig"/><path d="M21 30 H90 L215 80" class="sig dash"/>' + tx(209, 42, '400 µF', 'right tiny') + tx(209, 75, '100 µF', 'right tiny')],
    [['De kleine condensator zit vlak bij de twee voedingspootjes van de chip.', 'The small capacitor is close to the two power pins of the chip.'],
      box(107, 24, 108, 72, 'chip') + tx(161, 67, 'Chip', 'mid chiptx') + '<path d="M66 40H107M66 80H107M66 40V55M66 65V80M50 55H82M50 65H82" class="w thick"/>' + tx(38, 64, 'C', 'mid tiny')],
    [['Bij 20 milliseconden is in dit model een spanningsdaling van 1 V te zien.', 'At 20 milliseconds the model shows a 1 V drop.'],
      '<path d="M25 92H220M25 92V21" class="w"/><path d="M26 30L210 74" class="sig"/>' + tx(44, 27, '5 V', 'mid tiny') + tx(205, 69, '4 V', 'right tiny') + tx(211, 108, '20 ms', 'right tiny')],
    [['Stroom maal tijd gedeeld door de toegestane val geeft 200 µF; met marge kies je 330 µF.', 'Current times time divided by the allowed drop gives 200 µF; with a margin you pick 330 µF.'],
      tx(120, 30, n('0,05 A × 0,002 s ÷ 0,5 V'), 'mid tiny') + tx(120, 52, '= 200 µF', 'mid small') + blok(40, 70, 70, '220 µF', 'paper') + blok(130, 70, 70, '330 µF')],
  ],
  'vak-het-lampje-dimmen': [
    [['Bij 25% staat het lampje één van de vier vakjes aan.', 'At 25% the light is on for one out of four slots.'],
      bitRow(46, 39, '1000', 34)],
    [['De hoge puls blijft 20 mA; het gemiddelde over vier vakjes is 5 mA.', 'The high pulse remains 20 mA; the average over four slots is 5 mA.'],
      '<path d="M25 86H225M28 86V24" class="w"/><path d="M30 86V35H76V86H214" class="sig"/><path d="M30 73H214" class="sig dash"/>' + tx(210, 31, '20 mA', 'right tiny') + tx(210, 68, '5 mA', 'right tiny')],
    [['Een camera kan verschillende beeldrijen op verschillende momenten zien.', 'A camera can see different image rows at different times.'],
      box(74, 18, 94, 83, 'screen') + lijnen(81, 33, 80, 5, 14)],
    [['Bij dezelfde piekstroom heeft het tweede rijtje dubbel zoveel aan-tijd.', 'At the same peak current the second row has twice the on-time.'],
      bitRow(35, 18, '1000', 22) + tx(174, 33, '25%', 'mid') + bitRow(35, 66, '1100', 22) + tx(174, 81, '50%', 'mid')],
    [['Drie van de tien vakjes aan: gemiddeld 6 mA.', 'Three of ten slots on: 6 mA on average.'],
      bitRow(20, 34, '1110000000', 18) + tx(120, 84, '20 mA × 30% = 6 mA', 'mid small')],
  ],
  'vak-toestandsmachines': [
    [['Een verkeerslicht gaat van toestand naar toestand: groen, oranje, rood en weer groen.', 'A traffic light goes from state to state: green, amber, red and green again.'],
      [['#9ed49a', L('groen', 'green')], ['#ffd27a', L('oranje', 'amber')], ['#f4a3a3', L('rood', 'red')]].map(([c, l], i) =>
        '<circle cx="' + (50 + i * 70) + '" cy="50" r="20" fill="' + c + '" stroke="#6b7580" stroke-width="2"/>' + tx(50 + i * 70, 88, l, 'mid tiny')).join('') +
      arr(72, 50, 96, 50) + arr(142, 50, 166, 50) + '<path d="M190 66Q120 120 50 72" class="arrow" fill="none"/>'],
    [['Vier rondjes voor het slot: 0 niets goed, 1 goed, 1 0 goed en open.', 'Four circles for the lock: 0 nothing right, 1 right, 1 0 right and open.'],
      state(30, 50, '0') + state(90, 50, '1') + state(150, 50, '10') + state(210, 50, L('open', 'open'), true, true) +
      arr(46, 50, 74, 50) + arr(106, 50, 134, 50) + arr(166, 50, 194, 50) + tx(60, 42, '1', 'mid tiny') + tx(120, 42, '0', 'mid tiny') + tx(180, 42, '1', 'mid tiny') +
      '<path d="M146 66Q90 110 34 68" class="arrow" fill="none"/>' + tx(90, 104, '0', 'mid tiny')],
    [['De tabel zegt per toestand en klopje waar je heen gaat: vanuit 2 gaat een 1 naar open.', 'The table says per state and knock where you go: from 2 a 1 goes to open.'],
      [['', L('klop 0', 'knock 0'), L('klop 1', 'knock 1')], ['0', '0', '1'], ['1', '2', '1'], ['2', '0', '3']].map((row, r) =>
        row.map((c, k) => '<rect x="' + (40 + k * 54) + '" y="' + (8 + r * 26) + '" width="52" height="24" rx="2" class="' + (r === 3 && k === 2 ? 'lamp on' : 'paper') + '"/>' + tx(66 + k * 54, 24 + r * 26, c, 'mid tiny')).join('')).join('')],
    [['Twee geheugenvakjes geven vier codes: 00, 01, 10 en 11, genoeg voor vier toestanden.', 'Two memory cells give four codes: 00, 01, 10 and 11, enough for four states.'],
      ['00', '01', '10', '11'].map((c, i) => cell(30 + i * 48, 20, c, i === 3)).join('') + tx(120, 78, '2 × 2 = 4', 'mid small hot') + tx(120, 102, n('⌈log₂ 4⌉ = 2'), 'mid tiny')],
    [['Links hangt het lampje alleen van de toestand af, rechts ook van het klopje dat binnenkomt.', 'On the left the light depends only on the state, on the right also on the knock coming in.'],
      state(50, 46, L('open', 'open'), true, true) + lamp(50, 92, true, 9) + wire('M50 61V83') + tx(50, 116, 'Moore', 'mid tiny') +
      state(170, 46, '10') + arr(120, 46, 154, 46) + tx(130, 38, '1', 'mid tiny') + lamp(190, 92, 'blink', 9) + wire('M176 60L188 83') + tx(170, 116, 'Mealy', 'mid tiny')],
    [['De stappenteller van je computer is een toestandsmachine: halen, uitvoeren en weer halen.', "Your computer's step counter is a state machine: fetch, execute and fetch again."],
      state(60, 50, L('halen', 'fetch'), true) + state(180, 50, L('doen', 'exec')) + '<path d="M76 42Q120 20 164 42" class="arrow" fill="none"/><path d="M164 58Q120 80 76 58" class="arrow" fill="none"/>' +
      tx(120, 108, L('lift · automaat · wasmachine', 'lift · vending · washer'), 'mid tiny')],
  ],
  'vak-printplaten': [
    [['Een printplaat is glasvezel met dunne banen koper, waarop de onderdelen gesoldeerd zitten.', 'A circuit board is fibreglass with thin copper tracks, with the parts soldered on.'],
      '<rect x="14" y="14" width="212" height="92" rx="6" fill="#2e6b3a"/>' + '<path d="M40 40H100V80H170M60 90H120V30H200" stroke="#d9a441" stroke-width="4" fill="none"/>' + chipBox(120, 50, 50, 24, 'chip') +
      [[40, 40], [170, 80], [60, 90], [200, 30]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#d9a441"/>').join('') + tx(200, 100, n('0,035 mm'), 'mid tiny')],
    [['Een spoor van 1 millimeter breed en 20 centimeter lang heeft ongeveer 0,1 ohm.', 'A track 1 millimetre wide and 20 centimetres long has about 0.1 ohms.'],
      '<rect x="20" y="34" width="200" height="12" rx="2" fill="#d9a441"/><rect x="20" y="78" width="200" height="3" fill="#d9a441"/>' + tx(120, 26, n('1 mm · 20 cm → 0,1 Ω'), 'mid tiny') + tx(120, 70, n('0,2 mm · 20 cm → 0,5 Ω'), 'mid tiny hot') + tx(120, 104, n('R = ρ × l ÷ (b × d)'), 'mid tiny')],
    [['Een spoor van 0,5 ohm met 1 ampère maakt een halve watt warmte.', 'A track of 0.5 ohms with 1 ampere makes half a watt of heat.'],
      '<rect x="20" y="58" width="200" height="4" fill="#d9a441"/>' + '<path d="M70 50q4-6 0-12t0-12M120 50q4-6 0-12t0-12M170 50q4-6 0-12t0-12" class="heat"/>' + tx(120, 84, n('P = I² × R = 1 × 1 × 0,5 = 0,5 W'), 'mid tiny') + tx(120, 106, L('voeding breed, signaal smal', 'power wide, signal narrow'), 'mid tiny')],
    [['Met een massavlak loopt de stroom vlak onder zijn spoor terug, in een kleine lus.', 'With a ground plane the current returns right under its track, in a small loop.'],
      '<rect x="14" y="70" width="212" height="30" rx="3" fill="' + BLUE + '"/>' + tx(120, 90, L('massavlak (min)', 'ground plane (minus)'), 'mid tiny') + chipBox(20, 30, 44, 24, 'A') + chipBox(176, 30, 44, 24, 'B') +
      '<path d="M64 42H176" stroke="#d9a441" stroke-width="4"/><path d="M176 62H64" class="arrow" stroke-dasharray="4 3"/>' + tx(120, 34, L('heen', 'there'), 'mid tiny') + tx(120, 58, L('terug', 'back'), 'mid tiny')],
    [['Vier lagen: signalen, massa, voeding en weer signalen, verbonden door gaatjes.', 'Four layers: signals, ground, power and signals again, connected by holes.'],
      [[L('signalen', 'signals'), '#d9a441'], [L('massa', 'ground'), BLUE], [L('voeding', 'power'), YELLOW], [L('signalen', 'signals'), '#d9a441']].map(([l, c], i) =>
        '<rect x="20" y="' + (14 + i * 24) + '" width="150" height="10" fill="' + c + '"/>' + tx(176, 23 + i * 24, l, 'tiny')).join('') + '<rect x="90" y="14" width="8" height="82" fill="#8a6d3b"/>' + tx(94, 112, 'via', 'mid tiny')],
    [['Van schema via voetafdrukken, plaatsen, sporen en controle naar de fabriek.', 'From schematic via footprints, placing, tracks and checking to the factory.'],
      [L('schema', 'schematic'), L('voet', 'footprint'), L('plaats', 'place'), L('sporen', 'tracks'), 'DRC', L('fabriek', 'factory')].map((l, i) =>
        paperBox(6 + i * 39, 44, 34, 30, l, i === 5 ? 'lamp on' : 'paper') + (i < 5 ? arr(40 + i * 39, 59, 45 + i * 39, 59) : '')).join('') + tx(120, 100, 'KiCad', 'mid small')],
  ],
  'vak-chips-die-met-elkaar-praten': [
    [['Parallel gaan acht bits tegelijk over acht draden, serieel na elkaar over één draad.', 'In parallel eight bits go at once over eight wires, in serial one after another over one wire.'],
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<path d="M20 ' + (14 + i * 6) + 'H100" class="w fine"/>').join('') + tx(60, 74, L('8 draden', '8 wires'), 'mid tiny') +
      '<path d="M130 34H226" class="w"/>' + [0, 1, 0, 1, 0, 0, 1, 1].map((b, i) => tx(140 + i * 11, 28, String(b), 'mid tiny')).join('') + tx(178, 74, L('1 draad', '1 wire'), 'mid tiny') + tx(120, 104, L('parallel en serieel', 'parallel and serial'), 'mid tiny')],
    [['De letter S gaat als startbit 0, dan 1 1 0 0 1 0 1 0 en een stopbit 1 over de draad.', 'The letter S goes over the wire as start bit 0, then 1 1 0 0 1 0 1 0 and a stop bit 1.'],
      '<path d="M8 30H20' + [0, 1, 1, 0, 0, 1, 0, 1, 0, 1].map((b, i) => 'V' + (b ? 30 : 70) + 'H' + (20 + (i + 1) * 20)).join('') + 'V30H232" class="w hot"/>' +
      [0, 1, 1, 0, 0, 1, 0, 1, 0, 1].map((b, i) => tx(30 + i * 20, 90, String(b), 'mid tiny')).join('') + tx(30, 108, 'start', 'mid tiny') + tx(210, 108, 'stop', 'mid tiny') + tx(120, 108, 'S = 83', 'mid tiny')],
    [['Twee draden naar veel chips: de baas noemt eerst het adres.', 'Two wires to many chips: the boss names the address first.'],
      '<path d="M10 70H230M10 90H230" class="w"/>' + tx(14, 64, 'SDA', 'tiny') + tx(14, 104, 'SCL', 'tiny') + chipBox(50, 20, 50, 26, L('baas', 'boss')) +
      [[120, '72'], [180, '80']].map(([x, a]) => paperBox(+x, 20, 44, 26, String(a)) + wire('M' + (+x + 16) + ' 46V70M' + (+x + 28) + ' 46V90')).join('') + wire('M66 46V70M84 46V90')],
    [['Vier draden: klok, heen, terug en een kiesdraad per chip.', 'Four wires: clock, there, back and a select wire per chip.'],
      chipBox(14, 30, 60, 60, L('baas', 'boss')) + chipBox(166, 30, 60, 60, L('kaart', 'card')) +
      [[L('klok', 'clock'), 38], [L('heen', 'there'), 52], [L('terug', 'back'), 66], ['CS', 80]].map(([l, y]) => '<path d="M74 ' + y + 'H166" class="w' + (y === 80 ? ' hot' : '') + '"/>' + tx(120, +y - 3, String(l), 'mid tiny')).join('')],
    [['S heeft vier enen, dus het pariteitsbit is 0. Komen er vijf enen binnen, dan is er iets mis.', 'S has four ones, so the parity bit is 0. If five ones arrive, something is wrong.'],
      ['0', '1', '0', '1', '0', '0', '1', '1'].map((b, i) => paperBox(8 + i * 25, 22, 22, 26, b, b === '1' ? 'lamp on' : 'paper')).join('') + paperBox(212, 22, 22, 26, '0') + tx(234, 64, L('pariteit', 'parity'), 'end tiny') +
      tx(110, 90, L('4 enen: even', '4 ones: even'), 'mid small') + tx(110, 110, L('5 enen: opnieuw sturen', '5 ones: send again'), 'mid tiny hot')],
    [['Bij een differentieel paar gaat de ene draad omhoog en de andere omlaag; storing raakt beide.', 'With a differential pair one wire goes up and the other down; interference hits both.'],
      '<path d="M10 40H60V20H120V40H180V20H230" class="w hot"/><path d="M10 60H60V80H120V60H180V80H230" class="w"/>' + tx(120, 106, 'USB · ' + L('netwerk', 'network'), 'mid tiny') + tx(30, 32, '+', 'mid small') + tx(30, 76, '−', 'mid small')],
  ],
};
