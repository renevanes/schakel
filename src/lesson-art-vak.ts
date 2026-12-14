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
};
