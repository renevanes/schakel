/**
 * Tekeningen bij de route Hoe de computer ontstond (content/geschiedenis-lessen.ts): één per uitlegkaart.
 * We tekenen de machine of het idee, geen personen. viewBox 240 × 120, in de stijl van de andere lestekeningen.
 */
import { LOOP, battery, lamp, toggle, tx, wire } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, r = 5, cls = 'dot'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';

/** Een tandwiel met tien tanden en een cijfer erin. */
const gear = (x: number, y: number, r: number, digit = '', hot = false): string =>
  Array.from({ length: 10 }, (_, i) => '<rect x="' + (x - 3) + '" y="' + (y - r - 6) + '" width="6" height="8" rx="1" class="part" transform="rotate(' + i * 36 + ' ' + x + ' ' + y + ')"/>').join('') +
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + (hot ? 'lamp on' : 'part') + '"/>' + (digit ? tx(x, y + 5, digit, 'mid small') : '');
/** Een staafje van een telraam met kralen; n kralen zijn naar links geschoven. */
const rod = (y: number, n: number, x0 = 30, x1 = 210): string => wire('M' + x0 + ' ' + y + 'H' + x1, 'fine') +
  Array.from({ length: 9 }, (_, i) => '<ellipse cx="' + (i < n ? x0 + 10 + i * 13 : x1 - 10 - (8 - i) * 13) + '" cy="' + y + '" rx="6" ry="8" class="' + (i < n ? 'hot' : 'paper') + '"/>').join('');
/** Een kaart met gaatjes: rows als strings van 0 en 1. */
const card = (x: number, y: number, rows: string[], s = 10): string => box(x, y, rows[0].length * s + 8, rows.length * s + 8, 'wood') +
  rows.map((r, i) => [...r].map((c, k) => c === '1' ? '<circle cx="' + (x + 4 + k * s + s / 2) + '" cy="' + (y + 4 + i * s + s / 2) + '" r="' + (s / 2 - 1.5) + '" class="chip"/>' : '').join('')).join('');
/** Een stukje geweven stof: 1 is een draad omhoog. */
const cloth = (x: number, y: number, rows: string[], s = 10): string => rows.map((r, i) => [...r].map((c, k) => '<rect x="' + (x + k * s) + '" y="' + (y + i * s) + '" width="' + (s - 1) + '" height="' + (s - 1) + '" class="pixel ' + (c === '1' ? 'on' : 'off') + '"/>').join('')).join('');
/** Een relais: spoel met een contactveer erboven, open of dicht. */
const relay = (x: number, y: number, closed: boolean): string => '<rect x="' + (x - 18) + '" y="' + y + '" width="36" height="22" rx="3" class="iron"/>' +
  Array.from({ length: 5 }, (_, i) => '<ellipse cx="' + (x - 12 + i * 6) + '" cy="' + (y + 11) + '" rx="2.5" ry="11" class="coil"/>').join('') +
  '<path d="M' + (x - 22) + ' ' + (y - 6) + 'L' + (x + 20) + ' ' + (y - (closed ? 6 : 18)) + '" class="w thick"/>' + dot(x + 24, y - 6, 3);
/** Een stroomdeurtje (transistor): zwart lijfje met drie pootjes. */
const npn = (x: number, y: number): string => '<path d="M' + (x - 10) + ' ' + (y + 6) + 'V' + (y - 6) + 'a10 10 0 0 1 20 0V' + (y + 6) + 'Z" class="chip"/><path d="M' + (x - 6) + ' ' + (y + 6) + 'v18M' + x + ' ' + (y + 6) + 'v18M' + (x + 6) + ' ' + (y + 6) + 'v18" class="w"/>';
/** Een radiobuis: glas met een gloeidraadje. */
const tube = (x: number, y: number, s = 1): string => '<rect x="' + (x - 7 * s) + '" y="' + (y - 16 * s) + '" width="' + 14 * s + '" height="' + 28 * s + '" rx="' + 7 * s + '" class="paper"/>' +
  '<path d="M' + (x - 3 * s) + ' ' + (y + 6 * s) + 'v' + -12 * s + 'h' + 6 * s + 'v' + 12 * s + '" class="w hot"/><rect x="' + (x - 8 * s) + '" y="' + (y + 12 * s) + '" width="' + 16 * s + '" height="' + 5 * s + '" class="chip"/>';
/** Een strook met vakjes en een kop boven vakje head. */
const tape = (x: number, y: number, cells: string, head: number, s = 26): string => [...cells].map((c, i) => box(x + i * s, y, s - 2, s, i === head ? 'lamp on' : 'paper') + tx(x + i * s + s / 2 - 1, y + s / 2 + 5, c, 'mid small')).join('') +
  '<path d="M' + (x + head * s + s / 2 - 1) + ' ' + (y - 4) + 'l-7 -10h14z" class="hot"/>';
/** Een tabel van twee kolommen met een rij koppen. */
const table = (x: number, y: number, rows: string[][], wCol = 30, h = 16): string => rows.map((r, i) => r.map((c, k) => box(x + k * wCol, y + i * h, wCol - 2, h - 2, i === 0 ? 'part' : 'paper') + tx(x + k * wCol + wCol / 2 - 1, y + i * h + h / 2 + 3, c, 'mid tiny')).join('')).join('');

export const GESCHIEDENIS_ART: Record<string, Art[]> = {
  'geschiedenis-kralen-en-tandwielen': [
    [['Op een telraam is elk staafje een plek: honderdtallen, tientallen en enen. Hier staat 352.', 'On an abacus every rod is a place: hundreds, tens and ones. Here it shows 352.'],
      box(14, 10, 212, 100, 'wood') + rod(32, 3) + rod(60, 5) + rod(88, 2) + tx(226, 36, '3', 'end small') + tx(226, 64, '5', 'end small') + tx(226, 92, '2', 'end small') + tx(120, 118, L('honderdtallen · tientallen · enen', 'hundreds · tens · ones'), 'mid tiny')],
    [['Met de staafjes van Napier lees je 7 keer 46 af als twee kleine sommen: 280 plus 42.', 'With Napier’s rods you read 7 times 46 as two small sums: 280 plus 42.'],
      box(40, 10, 40, 92, 'paper') + box(84, 10, 40, 92, 'paper') + tx(60, 26, '4', 'mid small') + tx(104, 26, '6', 'mid small') + '<path d="M40 36H124M40 102L124 36" class="w fine"/>' + tx(60, 74, '28', 'mid small hot') + tx(104, 74, '42', 'mid small hot') + tx(26, 74, '×7', 'mid small') +
      tx(180, 52, '280', 'mid small') + tx(180, 70, '+ 42', 'mid small') + '<path d="M156 76H204" class="w fine"/>' + tx(180, 92, '= 322', 'mid small hot')],
    [['In de machine van Pascal heeft elk wiel tien tanden: een wiel voor de enen, de tientallen en de honderdtallen.', 'In Pascal’s machine every wheel has ten teeth: a wheel for the ones, the tens and the hundreds.'],
      box(12, 14, 216, 86, 'wood') + gear(60, 56, 22, '0') + gear(120, 56, 22, '9') + gear(180, 56, 22, '7') + tx(120, 114, L('Het getal is 097.', 'The number is 097.'), 'mid tiny')],
    [['Bij 099 plus 1 schuiven twee wielen tegelijk door, en het getal wordt 100.', 'With 099 plus 1 two wheels carry at once, and the number becomes 100.'],
      gear(60, 54, 22, '1', true) + gear(120, 54, 22, '0', true) + gear(180, 54, 22, '0', true) + '<path d="M164 20C150 8 138 8 128 20" class="arrow"/><path d="M104 20C90 8 78 8 68 20" class="arrow"/>' + tx(120, 106, L('Twee keer doorschuiven geeft 100.', 'Carrying twice gives 100.'), 'mid tiny')],
    [['Leibniz telde met alleen 0 en 1. De plekken zijn 8, 4, 2 en 1 waard, dus 1011 is elf.', 'Leibniz counted with only 0 and 1. The places are worth 8, 4, 2 and 1, so 1011 is eleven.'],
      [8, 4, 2, 1].map((v, i) => box(30 + i * 46, 30, 40, 40, ['1', '0', '1', '1'][i] === '1' ? 'lamp on' : 'paper') + tx(50 + i * 46, 56, ['1', '0', '1', '1'][i], 'mid') + tx(50 + i * 46, 22, String(v), 'mid tiny')).join('') + tx(120, 96, '8 + 2 + 1 = 11', 'mid small hot')],
    [['Een wiel kan half tussen twee tanden hangen, maar een lampje is altijd duidelijk aan of uit.', 'A wheel can hang halfway between two teeth, but a light is always clearly on or off.'],
      gear(64, 54, 24, '4½') + tx(64, 106, L('tien standen', 'ten positions'), 'mid tiny') + lamp(158, 54, false, 14) + lamp(208, 54, true, 14) + tx(183, 106, L('twee standen', 'two positions'), 'mid tiny')],
  ],
  'geschiedenis-gaatjes-die-sturen': [
    [['Per rij leest het weefgetouw een kaart: waar een gaatje zit, gaat de draad omhoog.', 'For every row the loom reads a card: where there is a hole, the thread goes up.'],
      card(20, 30, ['0101010'], 14) + arrow(132, 40, 150, 40) + Array.from({ length: 7 }, (_, i) => '<path d="M' + (164 + i * 9) + ' 20V' + (i % 2 ? 30 : 60) + '" class="w ' + (i % 2 ? 'hot' : 'fine') + '"/>').join('') + tx(194, 82, L('draden', 'threads'), 'mid tiny') + tx(68, 82, L('één kaart, één rij', 'one card, one row'), 'mid tiny')],
    [['Een andere stapel kaarten geeft een ander patroon. Het getouw zelf blijft hetzelfde.', 'Another stack of cards gives another pattern. The loom itself stays the same.'],
      card(14, 14, ['10101', '01010', '10101'], 10) + arrow(80, 30, 100, 30) + cloth(106, 14, ['10101', '01010', '10101'], 10) +
      card(14, 66, ['00100', '01110', '11111'], 10) + arrow(80, 82, 100, 82) + cloth(106, 66, ['00100', '01110', '11111'], 10) + box(170, 30, 56, 56, 'part') + tx(198, 62, L('getouw', 'loom'), 'mid tiny')],
    [['De verschilmachine rekent een tabel van kwadraten uit met alleen optellen: de verschillen zijn 3, 5, 7 en worden steeds 2 groter.', 'The Difference Engine works out a table of squares with only adding: the differences are 3, 5, 7 and grow by 2 each time.'],
      table(20, 14, [[L('getal', 'n'), 'n²', L('verschil', 'diff')], ['1', '1', ''], ['2', '4', '3'], ['3', '9', '5'], ['4', '16', '7']], 44, 18) + [0, 1, 2].map((i) => gear(178 + (i % 2) * 22, 30 + i * 28, 9)).join('') + tx(196, 112, L('kolommen wielen', 'columns of wheels'), 'mid tiny')],
    [['De Analytical Engine had een molen om te rekenen, een magazijn voor de getallen en kaarten met het programma.', 'The Analytical Engine had a mill to calculate, a store for the numbers and cards with the program.'],
      box(12, 34, 60, 46, 'wood') + tx(42, 61, L('kaarten', 'cards'), 'mid tiny') + arrow(74, 57, 92, 57) + box(94, 30, 56, 54, 'chip') + tx(122, 61, L('molen', 'mill'), 'mid tiny chiptx') + '<path d="M152 50H168M168 64H152" class="arrow"/>' + box(170, 22, 58, 70, 'paper') +
      [0, 1, 2, 3].map((i) => box(178, 30 + i * 15, 42, 11, 'code')).join('') + tx(199, 106, L('magazijn', 'store'), 'mid tiny')],
    [['Ada Lovelace zag dat getallen ook voor muzieknoten of letters kunnen staan.', 'Ada Lovelace saw that numbers can also stand for musical notes or letters.'],
      box(14, 26, 80, 64, 'paper') + tx(54, 50, '1 → A', 'mid small') + tx(54, 72, '2 → B', 'mid small') + arrow(98, 58, 128, 58) + '<path d="M134 40H226M134 52H226M134 64H226M134 76H226" class="w fine"/>' +
      [[150, 64], [174, 52], [198, 46], [218, 58]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="6" ry="4.5" class="chip"/><path d="M' + (x + 6) + ' ' + y + 'V' + (y - 22) + '" class="w"/>').join('')],
    [['Bij Hollerith valt een pinnetje door het gaatje in een bakje met metaal. De kring sluit en de teller gaat één verder.', 'With Hollerith a little pin falls through the hole into a cup of metal. The circuit closes and the counter moves on by one.'],
      box(40, 50, 100, 10, 'wood') + '<rect x="84" y="50" width="12" height="10" class="bg"/>' + '<path d="M60 20V48M90 20V74M120 20V48" class="w thick"/>' + box(80, 74, 20, 14, 'iron') + wire('M90 88V104H200V40H186') + box(150, 22, 36, 30, 'screen') + tx(168, 42, '1 + 1', 'mid tiny') + battery(200, 80) + tx(120, 118, L('pin door gaatje: stroom', 'pin through hole: current'), 'mid tiny')],
  ],
  'geschiedenis-waar-en-niet-waar': [
    [['Boole rekende met waar en niet waar, en schreef ze als 1 en 0. EN werkt dan als keer.', 'Boole calculated with true and false, and wrote them as 1 and 0. AND then works like times.'],
      table(40, 14, [['A', 'B', L('A EN B', 'A AND B')], ['0', '0', '0'], ['0', '1', '0'], ['1', '0', '0'], ['1', '1', '1']], 54, 18) + tx(120, 112, '1 · 1 = 1', 'mid small hot')],
    [['Je mag naar buiten als het droog is EN je huiswerk af is. Allebei moet kloppen.', 'You may go outside if it is dry AND your homework is done. Both must hold.'],
      box(14, 30, 76, 40, 'paper') + tx(52, 54, L('droog', 'dry'), 'mid small') + box(150, 30, 76, 40, 'paper') + tx(188, 54, L('huiswerk af', 'homework done'), 'mid tiny') + tx(120, 54, L('EN', 'AND'), 'mid hot') + arrow(120, 74, 120, 92) + tx(120, 110, L('naar buiten', 'go outside'), 'mid small')],
    [['In een telefooncentrale schakelden rijen relais gesprekken door, nog zonder de rekenregels van Boole.', 'In a telephone exchange rows of relays connected calls, still without Boole’s rules.'],
      [0, 1, 2].map((i) => relay(50 + i * 70, 40, i === 1)).join('') + [0, 1, 2].map((i) => relay(50 + i * 70, 88, i !== 1)).join('')],
    [['Twee schakelaars achter elkaar zijn EN: het lampje brandt alleen als beide dicht zijn.', 'Two switches in a row are AND: the light only shines when both are closed.'],
      wire(LOOP) + battery(30, 60) + toggle(70, 28, 'dicht') + toggle(140, 28, 'dicht') + lamp(210, 60, true) + tx(85, 18, 'A', 'mid small') + tx(155, 18, 'B', 'mid small') + tx(120, 112, L('A EN B', 'A AND B'), 'mid small hot')],
    [['Stibitz telde op zijn keukentafel twee binaire cijfers op met relais. Twee lampjes toonden de uitkomst.', 'On his kitchen table Stibitz added two binary digits with relays. Two lights showed the result.'],
      box(10, 92, 220, 8, 'wood') + relay(56, 54, true) + relay(116, 54, true) + lamp(176, 50, true, 10) + lamp(210, 50, false, 10) + tx(176, 76, '1', 'mid small') + tx(210, 76, '0', 'mid small') + tx(86, 30, '1 + 1', 'mid small') + tx(193, 26, '= 10', 'mid small hot')],
    [['In de 74HC08 staan stroomdeurtjes achter elkaar, zoals Shannon het zag.', 'Inside the 74HC08, valves sit in a row, the way Shannon saw it.'],
      box(14, 30, 90, 56, 'chip') + tx(59, 62, '74HC08', 'mid tiny chiptx') + Array.from({ length: 7 }, (_, i) => '<path d="M' + (22 + i * 12) + ' 30v-8M' + (22 + i * 12) + ' 86v8" class="w"/>').join('') + arrow(110, 58, 130, 58) +
      npn(170, 34) + npn(170, 76) + wire('M170 58V70M170 100V110') + wire('M150 30H160M150 72H160') + tx(206, 64, L('in serie', 'in series'), 'mid tiny')],
  ],
  'geschiedenis-klikkende-relais': [
    [['Een Turingmachine heeft een strook met vakjes en een kop die één vakje leest en schrijft.', 'A Turing machine has a strip of squares and a head that reads and writes one square.'],
      tape(14, 50, '0110100', 3, 30) + tx(120, 108, L('lees · schrijf · schuif', 'read · write · move'), 'mid tiny')],
    [['De universele machine leest eerst de regels van een andere machine van de strook en doet die dan na.', 'The universal machine first reads the rules of another machine from the strip and then imitates it.'],
      box(10, 40, 108, 30, 'part') + tx(64, 60, L('regels', 'rules'), 'mid tiny') + box(122, 40, 108, 30, 'paper') + tx(176, 60, L('gegevens', 'data'), 'mid tiny') + '<path d="M64 36l-7-10h14z" class="hot"/>' + tx(120, 100, L('Het programma is ook gegevens.', 'The program is data too.'), 'mid tiny')],
    [['De Z3 van Zuse had ongeveer 2600 relais en las zijn programma van een filmstrook met gaatjes.', 'Zuse’s Z3 had about 2,600 relays and read its program from a film strip with holes.'],
      [0, 1, 2, 3, 4, 5].map((i) => relay(30 + (i % 3) * 56, 30 + Math.floor(i / 3) * 42, i % 2 === 0)).join('') + box(186, 12, 40, 96, 'screen') + [0, 1, 2, 3, 4, 5, 6].map((i) => '<circle cx="' + (196 + (i % 2) * 18) + '" cy="' + (24 + i * 12) + '" r="3" class="paper"/>').join('')],
    [['De Colossus had ruim 1500 radiobuizen. Die schakelden zonder bewegende delen, veel sneller dan relais.', 'The Colossus had over 1,500 radio tubes. They switched without moving parts, much faster than relays.'],
      Array.from({ length: 24 }, (_, i) => tube(22 + (i % 8) * 28, 30 + Math.floor(i / 8) * 34, 0.8)).join('')],
    [['Plus 1 op de strook: van 0111 maakt de kop 1000, met drie keer doorschuiven.', 'Plus 1 on the strip: the head turns 0111 into 1000, carrying three times.'],
      tape(40, 16, '0111', 3, 34) + arrow(108, 60, 108, 72) + tape(40, 82, '1000', 0, 34) + tx(196, 40, '7', 'mid') + tx(196, 106, '8', 'mid hot')],
    [['In een relais, een buis en een stroomdeurtje bedient stroom telkens stroom. Elke stap ging veel sneller.', 'In a relay, a tube and a valve current always controls current. Every step was much faster.'],
      relay(40, 50, true) + tube(120, 56, 1.2) + npn(196, 50) + tx(40, 100, L('klik', 'click'), 'mid tiny') + tx(120, 100, L('gloeit', 'glows'), 'mid tiny') + tx(196, 100, L('stil', 'silent'), 'mid tiny') + arrow(70, 112, 170, 112)],
  ],
};
