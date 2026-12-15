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
  'geschiedenis-een-programma-in-het-geheugen': [
    [['Het programma van de ENIAC zat in kabels tussen de rekenkasten. Een ander programma betekende dagen omsteken.', 'The ENIAC’s program lived in cables between the calculating cabinets. Another program meant days of replugging.'],
      [0, 1, 2, 3].map((i) => box(16 + i * 56, 20, 44, 70, 'part') + [0, 1, 2].map((k) => dot(30 + i * 56 + k * 8, 34, 2.5, 'chip')).join('') + tube(38 + i * 56, 66, 0.6)).join('') + '<path d="M40 90C40 112 96 112 96 90M96 20C96 4 152 4 152 20M152 90C152 112 208 112 208 90" class="w hot"/>'],
    [['De eerste programmeurs werkten op papier uit welke kast wat deed, en staken dan de kabels.', 'The first programmers worked out on paper which cabinet did what, and then plugged in the cables.'],
      box(14, 20, 90, 80, 'paper') + '<path d="M24 36H94M24 50H80M24 64H90M24 78H70" class="w fine"/>' + arrow(110, 60, 132, 60) + box(138, 20, 88, 80, 'part') + [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => dot(152 + c * 20, 34 + r * 18, 3, (r + c) % 3 ? 'paper' : 'hot')).join('')).join('')],
    [['Programma en getallen staan in hetzelfde geheugen. De machine haalt de opdrachten zelf op.', 'Program and numbers sit in the same memory. The machine fetches the instructions itself.'],
      box(14, 14, 100, 92, 'paper') + [0, 1, 2, 3, 4, 5].map((i) => box(22, 20 + i * 14, 84, 11, i < 3 ? 'lamp on' : 'part') + tx(64, 29 + i * 14, i < 3 ? L('opdracht', 'instruction') : L('getal', 'number'), 'mid tiny')).join('') + '<path d="M118 40H150M150 70H118" class="arrow"/>' + box(156, 34, 70, 50, 'chip') + tx(191, 63, L('processor', 'processor'), 'mid tiny chiptx')],
    [['Het geheugen van de Baby was een beeldbuis: een puntje of een streepje was een 0 of een 1.', 'The Baby’s memory was a picture tube: a dot or a dash was a 0 or a 1.'],
      '<rect x="50" y="10" width="140" height="96" rx="18" class="screen"/>' + [0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3, 4, 5, 6, 7].map((c) => ((r * 3 + c * 5) % 4 === 0 ? '<rect x="' + (66 + c * 14) + '" y="' + (25 + r * 13) + '" width="9" height="3" class="hot"/>' : dot(70 + c * 14, 27 + r * 13, 1.8, 'hot'))).join('')).join('')],
    [['Halen en doen: de teller wijst een plek aan, de opdracht wordt uitgevoerd en de teller gaat één verder.', 'Fetch and do: the counter points to a place, the instruction is carried out and the counter moves on by one.'],
      [0, 1, 2, 3].map((i) => box(24, 14 + i * 24, 80, 20, i === 1 ? 'lamp on' : 'paper') + tx(64, 28 + i * 24, L('plek ', 'place ') + i, 'mid tiny')).join('') + '<path d="M18 48l-10-6v12z" class="hot"/>' + tx(4, 74, L('teller', 'counter'), 'tiny') +
      arrow(108, 48, 140, 48) + box(146, 30, 80, 36, 'part') + tx(186, 52, L('doen', 'do'), 'mid tiny') + '<path d="M186 70C186 104 60 112 60 100" class="arrow"/>'],
    [['Dezelfde computer, ander werk: alleen de getallen in het geheugen verschillen.', 'The same computer, different work: only the numbers in memory differ.'],
      box(90, 30, 60, 56, 'chip') + tx(120, 62, 'CPU', 'mid tiny chiptx') + box(10, 14, 60, 36, 'paper') + tx(40, 36, L('rekenen', 'sums'), 'mid tiny') + box(10, 66, 60, 36, 'paper') + tx(40, 88, L('spel', 'game'), 'mid tiny') + box(170, 40, 60, 36, 'paper') + tx(200, 62, L('brief', 'letter'), 'mid tiny') +
      arrow(72, 34, 88, 44) + arrow(72, 84, 88, 72) + arrow(168, 58, 152, 58)],
  ],
  'geschiedenis-hoe-computers-onthouden': [
    [['In een buis met kwik reisden de bits als tikjes geluid rond, en werden aan het eind weer aan het begin gezet.', 'In a tube of mercury the bits travelled round as little sound pulses, and were put back at the start at the end.'],
      '<rect x="30" y="44" width="180" height="26" rx="13" class="iron"/>' + [0, 1, 2, 3, 4, 5, 6].map((i) => (i % 3 ? '<path d="M' + (50 + i * 24) + ' 50v14" class="w hot"/>' : '')).join('') + box(10, 46, 18, 22, 'chip') + box(212, 46, 18, 22, 'chip') + '<path d="M221 72V100H19V72" class="arrow"/>' + tx(120, 114, L('lees en zet terug', 'read and put back'), 'mid tiny')],
    [['Ringetjes op een net van draadjes. Rechtsom of linksom gemagnetiseerd is een 1 of een 0.', 'Little rings on a grid of wires. Magnetised clockwise or anticlockwise is a 1 or a 0.'],
      [0, 1, 2, 3].map((r) => '<path d="M20 ' + (22 + r * 24) + 'H220" class="w fine"/>').join('') + [0, 1, 2, 3, 4, 5, 6].map((c) => '<path d="M' + (40 + c * 27) + ' 10V106" class="w fine"/>').join('') +
      [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5, 6].map((c) => '<ellipse cx="' + (40 + c * 27) + '" cy="' + (22 + r * 24) + '" rx="7" ry="5" class="' + ((r + c * 2) % 3 ? 'iron' : 'hot') + '" transform="rotate(45 ' + (40 + c * 27) + ' ' + (22 + r * 24) + ')"/>').join('')).join('')],
    [['Lezen zet het ringetje op 0. Klapt het om, dan was het een 1, en dan moet de 1 meteen terug.', 'Reading sets the ring to 0. If it flips, it was a 1, and then the 1 must go straight back.'],
      '<ellipse cx="44" cy="50" rx="22" ry="22" class="lamp on"/>' + tx(44, 55, '1', 'mid') + arrow(74, 50, 100, 50) + '<ellipse cx="128" cy="50" rx="22" ry="22" class="paper"/>' + tx(128, 55, '0', 'mid') + arrow(158, 50, 184, 50) + '<ellipse cx="208" cy="50" rx="22" ry="22" class="lamp on"/>' + tx(208, 55, '1', 'mid') +
      tx(86, 96, L('lees', 'read'), 'mid tiny') + tx(170, 96, L('schrijf terug', 'write back'), 'mid tiny')],
    [['De eerste harde schijf had vijftig draaiende schijven en een armpje met een magneetkop.', 'The first hard disk had fifty spinning disks and a little arm with a magnetic head.'],
      [0, 1, 2, 3, 4, 5].map((i) => '<ellipse cx="90" cy="' + (24 + i * 14) + '" rx="70" ry="10" class="paper"/>').join('') + '<path d="M90 18V100" class="w thick"/>' + '<path d="M226 30L150 52" class="w thick"/>' + box(140, 48, 14, 8, 'chip')],
    [['Een DRAM-bit is een emmertje lading met een stroomdeurtje. Het lekt leeg en wordt steeds bijgevuld.', 'A DRAM bit is a bucket of charge with a valve. It leaks empty and is topped up over and over.'],
      npn(60, 46) + wire('M66 70V84H110') + '<path d="M110 50V96H150V50" class="w thick"/><rect x="113" y="70" width="34" height="24" class="hot"/>' + '<path d="M130 100v12" class="w dash"/>' + '<path d="M164 84C182 64 182 40 164 26" class="arrow"/>' + tx(212, 58, L('bijvullen', 'top up'), 'mid tiny')],
    [['In flash zit lading opgesloten achter een dun laagje. Zo blijft een bit jaren staan zonder stroom.', 'In flash, charge is locked behind a thin layer. That way a bit stays for years without current.'],
      '<rect x="30" y="74" width="180" height="30" rx="4" class="paper"/><rect x="70" y="34" width="100" height="40" rx="4" class="part"/><rect x="82" y="50" width="76" height="12" rx="3" class="hot"/><rect x="82" y="20" width="76" height="12" rx="3" class="chip"/>' +
      [0, 1, 2, 3].map((i) => dot(96 + i * 16, 56, 3.5, 'chip')).join('') + tx(120, 116, L('opgesloten lading', 'trapped charge'), 'mid tiny')],
  ],
  'geschiedenis-van-transistor-tot-chip': [
    [['De eerste transistor was een stukje germanium met twee goudpuntjes erop, vastgehouden door een plastic driehoekje.', 'The first transistor was a piece of germanium with two gold points on it, held by a small plastic triangle.'],
      box(60, 80, 120, 20, 'iron') + tx(120, 94, 'germanium', 'mid tiny') + '<path d="M120 20L96 78H144Z" class="paper"/>' + '<path d="M112 78l8 2 8-2" class="w hot"/>' + wire('M100 60H40M140 60H200M120 100V114')],
    [['Een computer met losse transistors had tienduizenden soldeerpunten, en elk kon de fout zijn.', 'A computer with separate transistors had tens of thousands of solder joints, and each one could be the fault.'],
      box(10, 10, 220, 100, 'wood') + Array.from({ length: 18 }, (_, i) => npn(26 + (i % 9) * 24, 34 + Math.floor(i / 9) * 44)).join('') + '<path d="M20 60C60 50 100 70 140 56S200 66 224 58" class="w fine"/>'],
    [['Alles op één plaatje: transistors, stroomremmen en draadjes als laagjes in het silicium.', 'Everything on one slice: transistors, brakes and wires as layers in the silicon.'],
      box(40, 16, 160, 88, 'part') + [0, 1, 2].map((i) => box(56 + i * 50, 30, 30, 22, 'chip')).join('') + [0, 1].map((i) => box(66 + i * 60, 72, 40, 12, 'wood')).join('') + '<path d="M86 41H106M136 41H156M71 52V72M121 52V72M171 52V78H166" class="w hot"/>'],
    [['De wet van Moore: elke twee jaar ongeveer twee keer zoveel transistors op een chip.', 'Moore’s law: about twice as many transistors on a chip every two years.'],
      '<path d="M24 100H226M24 100V10" class="w fine"/>' + '<path d="M24 98' + Array.from({ length: 26 }, (_, i) => 'L' + (24 + i * 8) + ' ' + (98 - Math.pow(2, i / 3.2)).toFixed(1)).join('') + '" class="w hot"/>' + tx(30, 112, '1971', 'tiny') + tx(220, 112, L('nu', 'now'), 'end tiny') + tx(30, 20, L('aantal', 'count'), 'tiny')],
    [['Uit één bedrijf kwamen er steeds meer voort: zo groeide Silicon Valley.', 'More and more companies grew out of one company: that is how Silicon Valley grew.'],
      box(96, 8, 48, 24, 'part') + tx(120, 24, 'Shockley', 'mid tiny') + arrow(120, 34, 120, 46) + box(90, 48, 60, 24, 'chip') + tx(120, 64, 'Fairchild', 'mid tiny chiptx') + [0, 1, 2, 3, 4].map((i) => arrow(120, 74, 30 + i * 45, 90) + box(14 + i * 45, 92, 32, 18, 'paper')).join('') + tx(120, 105, 'Intel', 'mid tiny')],
    [['In het zwarte huisje van een 74HC00 zit een plaatje silicium, met gouddraadjes naar de pootjes.', 'Inside the black case of a 74HC00 sits a slice of silicon, with gold wires to the legs.'],
      box(40, 24, 160, 72, 'chip') + Array.from({ length: 7 }, (_, i) => '<path d="M' + (56 + i * 21) + ' 24v-12M' + (56 + i * 21) + ' 96v12" class="w"/>').join('') + box(100, 46, 40, 28, 'part') + Array.from({ length: 4 }, (_, i) => '<path d="M' + (104 + i * 10) + ' 46L' + (56 + i * 21) + ' 28M' + (104 + i * 10) + ' 74L' + (56 + i * 21) + ' 92" class="w fine hot"/>').join('')],
  ],
  'geschiedenis-een-processor-op-een-chip': [
    [['Een printplaat vol 74-blokjes: zo werden computers gebouwd voordat de processor op één chip kwam.', 'A circuit board full of 74 blocks: that is how computers were built before the processor came on one chip.'],
      box(10, 10, 220, 100, 'wood') + Array.from({ length: 12 }, (_, i) => box(22 + (i % 6) * 34, 22 + Math.floor(i / 6) * 46, 26, 34, 'chip') + tx(35 + (i % 6) * 34, 42 + Math.floor(i / 6) * 46, '74', 'mid tiny chiptx')).join('')],
    [['De Intel 4004 was een hele processor op één chip, met 2300 transistors, gemaakt voor een rekenmachine.', 'The Intel 4004 was a whole processor on one chip, with 2,300 transistors, made for a calculator.'],
      box(20, 30, 70, 50, 'chip') + tx(55, 59, '4004', 'mid tiny chiptx') + Array.from({ length: 8 }, (_, i) => '<path d="M' + (26 + i * 8) + ' 30v-8M' + (26 + i * 8) + ' 80v8" class="w"/>').join('') + arrow(96, 55, 120, 55) + box(128, 14, 90, 92, 'part') + box(138, 22, 70, 22, 'screen') + tx(196, 38, '12', 'end small') +
      [0, 1, 2].map((r) => [0, 1, 2].map((c) => box(140 + c * 24, 52 + r * 17, 18, 13, 'paper')).join('')).join('')],
    [['Met acht bits past een letter in één keer, en met zestien adresbits wijs je 65 536 plekken aan.', 'With eight bits a letter fits in one go, and with sixteen address bits you point to 65,536 places.'],
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(20 + i * 26, 24, 22, 26, [0, 1, 0, 0, 0, 0, 0, 1][i] ? 'lamp on' : 'paper') + tx(31 + i * 26, 42, String([0, 1, 0, 0, 0, 0, 0, 1][i]), 'mid tiny')).join('') + tx(120, 66, '65 = A', 'mid small hot') + tx(120, 98, L('8 bits gegevens · 16 bits adres', '8 bits data · 16 bits address'), 'mid tiny')],
    [['De Altair 8800 had geen toetsenbord en geen scherm: alleen schakelaars en lampjes op de voorkant.', 'The Altair 8800 had no keyboard and no screen: only switches and lights on the front.'],
      box(10, 20, 220, 80, 'part') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => lamp(30 + i * 26, 40, i % 3 === 0, 6)).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<rect x="' + (26 + i * 26) + '" y="62" width="8" height="18" rx="3" class="' + (i % 2 ? 'hot' : 'chip') + '"/>').join('') + tx(120, 94, 'Deposit', 'mid tiny')],
    [['In een processor zitten dezelfde delen die jij bouwde: teller, vertaler, rekenblok en geheugenvakjes.', 'A processor holds the same parts you built: counter, translator, calculating block and memory boxes.'],
      box(14, 10, 212, 100, 'chip') + box(24, 20, 60, 34, 'paper') + tx(54, 41, L('teller', 'counter'), 'mid tiny') + box(92, 20, 60, 34, 'paper') + tx(122, 41, L('vertaler', 'translator'), 'mid tiny') + box(160, 20, 56, 80, 'paper') + tx(188, 64, 'ALU', 'mid tiny') + box(24, 64, 128, 36, 'paper') + [0, 1, 2, 3].map((i) => box(30 + i * 30, 72, 24, 20, 'lamp on')).join('')],
    [['Door de processor op een chip werd een computer klein en goedkoop genoeg voor thuis.', 'Because of the processor on a chip a computer became small and cheap enough for home.'],
      '<path d="M40 104V60L120 16L200 60V104Z" class="paper"/>' + box(86, 62, 68, 30, 'screen') + box(80, 94, 80, 8, 'part') + tx(120, 81, '> _', 'mid small hot')],
  ],
};
