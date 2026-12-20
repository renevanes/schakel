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
  'geschiedenis-magnetische-trommel': [
    [['Een metalen trommel met een laag die magneten kan vormen.', 'A metal drum with a coating that can form small magnets.'],box(38,28,150,64,'iron')+'<ellipse cx="187" cy="60" rx="22" ry="32" class="part"/>'+wire('M41 43H185 M41 60H185 M41 77H185','fine')],
    [['Een rij vakken gaat onder een vaste kop door.', 'A row of slots passes under a fixed head.'],tape(40,54,'352071',2)],
    [['Vak 4 is voorbij; de kop moet wachten tot de volgende ronde.', 'Slot 4 has passed; the head must wait for the next turn.'],tape(40,54,'123456',4)+arrow(180,95,52,95)],
    [['De volgende opdracht moet onder de kop komen als de vorige klaar is.', 'The next instruction must arrive at the head when the previous one finishes.'],tape(40,54,'A··B··',3)],
    [['Een geheugenchip heeft geen bewegende delen.', 'A memory chip has no moving parts.'],box(75,34,90,54,'chip')+tx(120,65,'RAM','mid chiptx')],
  ],
  'geschiedenis-computer-speelt-muziek': [
    [['Een losse luidspreker krijgt tikken uit de Australische computer.', 'A separate speaker gets pulses from the Australian computer.'],box(18,30,78,59,'chip')+tx(57,62,'CSIRAC','mid small chiptx')+arrow(98,59,157,59)+'<path d="M163 48h13l27-19v58l-27-19h-13z" class="part"/>'],
    [['Een korte stoot stroom veroorzaakt één tik.', 'A short pulse of current produces one click.'],wire('M20 86h90V33h8v53h100','thick')],
    [['Meer tikken in hetzelfde stuk tijd betekent een hogere toon.', 'More pulses in the same time span mean a higher pitch.'],wire('M20 48h24V24h8v24h64V24h8v24h64V24h8v24h20 M20 99h24V75h8v24h26V75h8v24h26V75h8v24h26V75h8v24h26V75h8v24h25','thick')],
    [['Het programma wacht steeds even lang tussen de tikken.', 'The program waits the same time between pulses.'],wire('M20 70h25V31h8v39h70V31h8v39h70V31h8v39h12','thick')+arrow(57,92,116,92)+arrow(135,92,194,92)],
    [['Dezelfde afstand tussen de tikken, maar langer herhaald.', 'Same spacing between the pulses, repeated for longer.'],wire('M20 50h20V30h6v20h26V30h6v20h26V30h6v20h110 M20 96h20V76h6v20h26V76h6v20h26V76h6v20h26V76h6v20h26V76h6v20h26V76h6v20h20','thick')],
  ],
  'geschiedenis-rekenen-met-golven': [
    [['Een spoel en een emmertje vormen de elektrische kern.', 'A coil and a capacitor form the electrical core.'],wire('M45 85V26H195v59H132m-24 0H45m63-14v28m24-28v28','thick')+Array.from({length:5},(_,i)=>'<ellipse cx="'+(100+i*9)+'" cy="26" rx="5" ry="11" class="coil"/>').join('')],
    [['De toppen van de ene golf vallen tegen de dalen van de andere.', 'The peaks of one wave line up with the troughs of the other.'],wire('M20 37q24-35 48 0t48 0t48 0t48 0 M20 85q24 35 48 0t48 0t48 0t48 0','thick')],
    [['Twee stemmen winnen van één.', 'Two votes beat one.'],table(37,34,[['1','1','0','→','1']],33,37)],
    [['Met een vaste nul winnen de andere twee alleen samen.', 'With a fixed zero, only two ones can win.'],table(47,20,[['A','B','0','EN'],['1','0','0','0'],['0','1','0','0'],['1','1','0','1']],37,21)],
    [['Een klok levert energie; de stemmen kiezen de volgorde van de golf.', 'A clock provides energy; the votes choose the phase.'],box(21,27,64,33,'chip')+tx(53,47,L('Klok','Clock'),'mid small chiptx')+arrow(86,45,144,63)+tx(58,96,'1 + 1 + 0','mid small')+arrow(87,92,144,69)+box(146,48,70,42,'part')+tx(181,74,'1','mid small')],
  ],
  'geschiedenis-flash-opslag': [
    [['Een flashchip bewaart gegevens zonder te draaien.', 'A flash chip stores data without rotating.'],box(73,24,94,69,'chip')+tx(120,62,'NAND','mid chiptx')+wire('M86 10v14m17-14v14m17-14v14m17-14v14m17-14v14M86 94v14m17-14v14m17-14v14m17-14v14m17-14v14','thick')],
    [['De cel houdt elektrische lading vast.', 'The cell holds electric charge.'],box(62,23,116,73,'part')+box(81,42,78,36,'chip')+[93,111,129,147].map(x=>dot(x,59,4,'hot')).join('')],
    [['Een blok heeft meerdere pagina’s die samen worden gewist.', 'A block has several pages that are erased together.'],box(49,20,142,81,'part')+table(65,35,[['A','B'],['C','D']],56,27)],
    [['Kopieer B en schrijf A2 voordat je het oude blok wist.', 'Copy B and write A2 before erasing the old block.'],table(21,49,[['A','B']],39,24)+arrow(99,60,134,60)+table(139,49,[['A2','B']],39,24)],
    [['Meerdere blokken delen het werk in plaats van één blok steeds te wissen.', 'Several blocks share the work instead of repeatedly erasing one block.'],[25,90,155].map((x,i)=>box(x,41,57,38,i===1?'hot':'part')+tx(x+28,65,String(i+1),'mid small')).join('')],
  ],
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
    [['Een relais, een buis en een stroomdeurtje doen hetzelfde: stroom stuurt stroom. Elke stap ging veel sneller.', 'A relay, a tube and a valve all do the same thing: current controls current. Every step was much faster.'],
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
  'geschiedenis-een-computer-voor-iedereen': [
    [['In 1977 kwamen er computers die je thuis meteen kon aanzetten: toetsenbord, kastje en een scherm.', 'In 1977 computers came out that you could switch on at home straight away: keyboard, case and a screen.'],
      box(60, 10, 120, 70, 'part') + box(70, 18, 100, 54, 'screen') + tx(78, 36, 'READY', 'small hot') + tx(78, 56, '> _', 'small hot') + box(40, 86, 160, 26, 'part') + Array.from({ length: 10 }, (_, i) => box(48 + i * 15, 92, 11, 7, 'paper')).join('') + Array.from({ length: 9 }, (_, i) => box(55 + i * 15, 102, 11, 6, 'paper')).join('')],
    [['De ARRA uit Amsterdam (1952) rekende met relais; de Electrologica X1 (1958) met transistors.', 'The ARRA from Amsterdam (1952) calculated with relays; the Electrologica X1 (1958) with transistors.'],
      relay(50, 34, true) + relay(50, 74, false) + tx(50, 114, 'ARRA', 'mid tiny') + box(126, 22, 100, 76, 'part') + [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => '<rect x="' + (138 + c * 22) + '" y="' + (30 + r * 22) + '" width="12" height="10" rx="5" class="chip"/><path d="M' + (141 + c * 22) + ' ' + (40 + r * 22) + 'v6M' + (144 + c * 22) + ' ' + (40 + r * 22) + 'v6M' + (147 + c * 22) + ' ' + (40 + r * 22) + 'v6" class="w fine"/>').join('')).join('') + tx(176, 112, 'X1', 'mid tiny')],
    [['Het vaste geheugen (ROM) houdt het startprogramma vast; het gewone geheugen (RAM) is leeg na het uitzetten.', 'The fixed memory (ROM) keeps the start program; the ordinary memory (RAM) is empty after switching off.'],
      box(24, 30, 80, 50, 'chip') + tx(64, 60, 'ROM', 'mid small chiptx') + tx(64, 98, L('blijft staan', 'stays'), 'mid tiny') + box(136, 30, 80, 50, 'chip') + tx(176, 60, 'RAM', 'mid small chiptx') + tx(176, 98, L('leeg na uit', 'empty when off'), 'mid tiny')],
    [['De letter A als puntjes: elke rij is een getal, zoals 14 voor de bovenste rij.', 'The letter A as dots: every row is a number, like 14 for the top row.'],
      [14, 17, 17, 31, 17, 17, 17].map((v, r) => [0, 1, 2, 3, 4].map((k) => '<circle cx="' + (70 + k * 14) + '" cy="' + (16 + r * 14) + '" r="5.5" class="pixel ' + ((v >> (4 - k)) & 1 ? 'on' : 'off') + '"/>').join('') + tx(150, 20 + r * 14, String(v), 'tiny')).join('')],
    [['Eén afspraak, veel merken: hetzelfde spel werkte op elke MSX.', 'One agreement, many brands: the same game worked on every MSX.'],
      box(96, 8, 48, 30, 'chip') + tx(120, 27, L('spel', 'game'), 'mid tiny chiptx') + [40, 120, 200].map((x) => box(x - 32, 70, 64, 36, 'part') + box(x - 14, 64, 28, 8, 'paper') + tx(x, 94, 'MSX', 'mid tiny')).join('') + arrow(110, 40, 50, 62) + arrow(120, 40, 120, 60) + arrow(130, 40, 190, 62)],
    [['In de sleuven van een pc steek je kaarten voor beeld, geluid of netwerk.', 'In the slots of a PC you plug cards for picture, sound or network.'],
      box(14, 20, 212, 86, 'wood') + box(26, 32, 50, 40, 'chip') + tx(51, 56, 'CPU', 'mid tiny chiptx') + [0, 1, 2].map((i) => box(100 + i * 38, 30, 10, 66, 'part') + '<path d="M' + (105 + i * 38) + ' 30V14" class="w"/>').join('') + box(132, 6, 40, 30, 'paper') + tx(152, 25, L('beeld', 'video'), 'mid tiny') + '<path d="M76 52H100M76 52H214" class="w fine"/>'],
  ],
  'geschiedenis-computers-gaan-praten': [
    [['Een netwerk zonder midden: als één verbinding stukgaat, kiezen de berichten een andere weg.', 'A network without a middle: if one connection breaks, the messages choose another way.'],
      '<path d="M40 30L120 20L200 40M40 30L80 90L160 96L200 40M120 20L80 90M120 20L160 96" class="w"/><path d="M128 52l16 12M144 52l-16 12" class="w hot"/>' + [[40, 30], [120, 20], [200, 40], [80, 90], [160, 96]].map(([x, y]) => box(x - 12, y - 9, 24, 18, 'part')).join('')],
    [['Een bericht in vier pakketjes, elk met adres en nummer, die door elkaar aankomen.', 'A message in four packets, each with address and number, arriving mixed up.'],
      [2, 0, 3, 1].map((n, i) => box(16 + i * 56, 34, 48, 44, 'paper') + tx(40 + i * 56, 52, L('nr. ', 'no. ') + n, 'mid tiny') + '<path d="M' + (22 + i * 56) + ' 60H' + (58 + i * 56) + 'M' + (22 + i * 56) + ' 68H' + (50 + i * 56) + '" class="w fine"/>').join('') + tx(120, 100, L('op nummer leggen: 0 1 2 3', 'put in order: 0 1 2 3'), 'mid tiny hot')],
    [['Het apenstaartje scheidt wie het bericht krijgt van de computer waar de post binnenkomt.', 'The at sign separates who gets the message from the computer where the post comes in.'],
      box(20, 30, 200, 44, 'paper') + tx(120, 58, L('naam @ computer', 'name @ computer'), 'mid small') + '<path d="M40 30L120 64L200 30" class="w fine"/>' + tx(120, 100, '1971', 'mid tiny')],
    [['In 1988 kreeg Amsterdam een vaste lijn naar het internet in Amerika.', 'In 1988 Amsterdam got a permanent line to the internet in America.'],
      '<path d="M10 70C60 60 180 60 230 70" class="w dash"/>' + box(10, 40, 50, 40, 'part') + tx(35, 64, L('VS', 'US'), 'mid tiny') + box(180, 40, 50, 40, 'part') + tx(205, 64, 'A’dam', 'mid tiny') + tx(120, 56, '1988', 'mid small hot') + tx(120, 100, L('over de oceaan', 'across the ocean'), 'mid tiny')],
    [['Het web: pagina’s met een adres die met links naar elkaar wijzen.', 'The web: pages with an address that point to each other with links.'],
      [[20, 14], [140, 14], [80, 66]].map(([x, y]) => box(x, y, 80, 46, 'paper') + '<path d="M' + (x + 8) + ' ' + (y + 14) + 'H' + (x + 60) + 'M' + (x + 8) + ' ' + (y + 24) + 'H' + (x + 70) + '" class="w fine"/>' + tx(x + 10, y + 38, 'link', 'tiny hot')).join('') + arrow(60, 54, 90, 66) + arrow(100, 30, 140, 30) + arrow(160, 60, 150, 66)],
    [['In een glasvezel reizen bits als lichtflitsjes, ook over de bodem van de zee.', 'In a glass fibre bits travel as flashes of light, also across the bottom of the sea.'],
      box(0, 60, 240, 60, 'bg') + '<path d="M10 84H230" class="w thick"/>' + [30, 70, 110, 150, 190].map((x) => '<circle cx="' + x + '" cy="84" r="4" class="lamp on"/>').join('') + '<path d="M0 60C30 52 60 68 90 60S150 52 180 60S220 68 240 60" class="w fine"/>' + tx(120, 30, L('lichtflitsjes = bits', 'flashes of light = bits'), 'mid tiny')],
  ],
  'geschiedenis-de-computer-in-je-zak': [
    [['Onder het aanraakscherm ligt een rooster van doorzichtige draadjes dat je vinger voelt.', 'Under the touch screen lies a grid of transparent wires that feels your finger.'],
      box(80, 6, 80, 108, 'part') + box(86, 16, 68, 86, 'screen') + Array.from({ length: 5 }, (_, i) => '<path d="M86 ' + (28 + i * 16) + 'H154M' + (96 + i * 13) + ' 16V102" class="w fine"/>').join('') + '<circle cx="122" cy="60" r="9" class="hot"/>'],
    [['De ARM-processor: weinig, eenvoudige opdrachten en dus weinig transistors en weinig stroom.', 'The ARM processor: few, simple instructions and so few transistors and little current.'],
      box(30, 30, 70, 60, 'chip') + tx(65, 64, 'ARM', 'mid small chiptx') + box(146, 34, 48, 58, 'part') + box(160, 28, 20, 8, 'part') + box(152, 52, 36, 34, 'hot') + tx(65, 108, L('eenvoudig', 'simple'), 'mid tiny') + tx(170, 108, L('lang mee', 'lasts long'), 'mid tiny')],
    [['Een systeem op een chip: processor, beeld, radio en een AI-deel naast elkaar op één plaatje.', 'A system on a chip: processor, picture, radio and an AI part side by side on one slice.'],
      box(30, 10, 180, 100, 'chip') + box(40, 20, 76, 38, 'paper') + tx(78, 43, 'CPU', 'mid tiny') + box(124, 20, 76, 38, 'paper') + tx(162, 43, L('beeld', 'video'), 'mid tiny') + box(40, 64, 76, 38, 'paper') + tx(78, 87, 'radio', 'mid tiny') + box(124, 64, 76, 38, 'paper') + tx(162, 87, 'AI', 'mid tiny')],
    [['Een telefoon voelt kantelen, hoort, ziet licht en weet waar hij is via satellieten.', 'A phone feels tilting, hears, sees light and knows where it is via satellites.'],
      box(100, 30, 40, 80, 'part') + box(104, 38, 32, 60, 'screen') + [[40, 20], [200, 20], [30, 80]].map(([x, y]) => box(x - 12, y - 6, 24, 12, 'part') + '<path d="M' + (x - 20) + ' ' + y + 'H' + (x - 12) + 'M' + (x + 12) + ' ' + y + 'H' + (x + 20) + '" class="w"/>').join('') + '<path d="M52 26L104 44M188 26L136 44M42 80L100 70" class="w dash"/>'],
    [['Hoe sneller de klok tikt, hoe meer werk, maar hoe sneller de accu leeg is.', 'The faster the clock ticks, the more work, but the faster the battery is empty.'],
      '<path d="M20 60h10v-20h10v20h10v-20h10v20h10v-20h10v20h10" class="w hot"/>' + tx(60, 86, L('snel', 'fast'), 'mid tiny') + '<path d="M140 60h20v-20h20v20h20v-20h20v20" class="w"/>' + tx(180, 86, L('langzaam', 'slow'), 'mid tiny') + box(40, 96, 40, 16, 'paper') + box(42, 98, 8, 12, 'hot') + box(160, 96, 40, 16, 'paper') + box(162, 98, 30, 12, 'hot')],
    [['Van een zaal vol buizen in 1946 tot een telefoon van tweehonderd gram.', 'From a hall full of tubes in 1946 to a phone of two hundred grams.'],
      box(10, 20, 140, 90, 'part') + Array.from({ length: 12 }, (_, i) => tube(26 + (i % 6) * 22, 46 + Math.floor(i / 6) * 40, 0.8)).join('') + arrow(156, 64, 180, 64) + box(190, 40, 30, 54, 'part') + box(194, 46, 22, 40, 'screen')],
  ],
  'toekomst-de-grens-van-kleiner': [
    [['Licht schijnt door een masker; lenzen maken het patroon kleiner op de plak silicium.', 'Light shines through a mask; lenses make the pattern smaller on the slice of silicon.'],
      '<path d="M120 4V20" class="w hot"/>' + box(70, 20, 100, 12, 'paper') + [0, 1, 2, 3].map((i) => box(80 + i * 22, 22, 10, 8, 'chip')).join('') + '<path d="M80 38H160L140 52H100Z" class="paper"/><path d="M100 52L112 88M140 52L128 88" class="w fine"/>' + '<ellipse cx="120" cy="96" rx="70" ry="12" class="iron"/>' + [0, 1, 2, 3].map((i) => box(111 + i * 5, 92, 3, 6, 'hot')).join('') + tx(200, 28, L('masker', 'mask'), 'tiny') + tx(200, 100, L('plak', 'slice'), 'tiny')],
    [['Lange golven tekenen dikke vage lijnen, korte golven dunne scherpe.', 'Long waves draw thick blurry lines, short waves thin sharp ones.'],
      '<path d="M10 30q15-20 30 0t30 0t30 0" class="w"/>' + tx(55, 60, '500 nm', 'mid tiny') + '<path d="M130 30' + 'q4-12 8 0t8 0'.repeat(1) + Array.from({ length: 9 }, () => 't8 0').join('') + '" class="w hot"/>' + tx(170, 60, '13,5 nm', 'mid tiny') + box(25, 74, 60, 30, 'paper') + '<rect x="40" y="76" width="30" height="26" rx="10" class="hot" opacity=".5"/>' + box(140, 74, 60, 30, 'paper') + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (146 + i * 11) + '" y="76" width="4" height="26" class="hot"/>').join('')],
    [['Een laser raakt vallende tindruppels; die geven extreem ultraviolet licht, dat spiegels opvangen.', 'A laser hits falling tin droplets; they give off extreme ultraviolet light, which mirrors catch.'],
      [0, 1, 2, 3].map((i) => dot(70, 14 + i * 18, 3)).join('') + '<circle cx="70" cy="68" r="7" class="lamp on"/>' + '<path d="M10 68H60" class="w hot thick"/>' + tx(28, 62, 'laser', 'mid tiny') + '<path d="M150 30A60 60 0 0 1 150 106" class="w thick"/>' + arrow(78, 64, 144, 44) + arrow(78, 72, 144, 92) + tx(200, 70, L('spiegel', 'mirror'), 'mid tiny')],
    [['De machine van ASML is zo groot als een bus en reist in tientallen containers.', 'The ASML machine is as big as a bus and travels in dozens of containers.'],
      box(10, 30, 130, 60, 'part') + box(20, 40, 40, 40, 'paper') + box(66, 40, 64, 40, 'paper') + tx(75, 104, 'ASML', 'mid tiny') + [0, 1, 2].map((r) => [0, 1].map((c) => box(156 + c * 38, 24 + r * 24, 34, 20, 'wood')).join('')).join('')],
    [['Plat gaat het niet veel kleiner, dus bouwen chips de hoogte in: laagjes op elkaar.', 'Flat does not get much smaller, so chips build upwards: layers on top of each other.'],
      Array.from({ length: 8 }, (_, i) => '<path d="M40 ' + (100 - i * 10) + 'L120 ' + (84 - i * 10) + 'L200 ' + (100 - i * 10) + 'L120 ' + (116 - i * 10) + 'Z" class="' + (i % 2 ? 'paper' : 'iron') + '"/>').join('')],
    [['Een transistor van nu is maar een paar tientallen atomen breed.', 'A transistor today is only a few dozen atoms wide.'],
      Array.from({ length: 5 }, (_, r) => Array.from({ length: 14 }, (_, c) => '<circle cx="' + (30 + c * 14) + '" cy="' + (30 + r * 14) + '" r="5.5" class="' + (r === 2 && c > 2 && c < 11 ? 'lamp on' : 'paper') + '"/>').join('')).join('') + tx(120, 112, L('elk bolletje is een atoom', 'every ball is an atom'), 'mid tiny')],
  ],
  'toekomst-chips-voor-ai': [
    [['Een neuron: elke invoer keer een gewicht, en alles opgeteld.', 'A neuron: every input times a weight, and everything added up.'],
      [0, 1, 2].map((i) => box(14, 18 + i * 32, 30, 22, 'paper') + tx(29, 33 + i * 32, ['2', '5', '1'][i], 'mid tiny') + '<path d="M44 ' + (29 + i * 32) + 'L150 60" class="w fine"/>' + tx(90, 26 + i * 24, '× ' + ['3', '1', '4'][i], 'mid tiny hot')).join('') + '<circle cx="168" cy="60" r="18" class="part"/>' + tx(168, 64, 'Σ', 'mid small') + arrow(186, 60, 210, 60) + tx(224, 64, '15', 'mid tiny')],
    [['Een processor heeft een paar snelle kernen, een grafische chip duizenden eenvoudige.', 'A processor has a few fast cores, a graphics chip thousands of simple ones.'],
      box(10, 20, 90, 80, 'chip') + [0, 1, 2, 3].map((i) => box(20 + (i % 2) * 40, 30 + Math.floor(i / 2) * 34, 30, 26, 'paper')).join('') + box(130, 20, 100, 80, 'chip') + Array.from({ length: 80 }, (_, i) => box(136 + (i % 10) * 9.4, 26 + Math.floor(i / 10) * 8.6, 7, 6, 'hot')).join('')],
    [['Een grafische chip rekent voor elk beeldpuntje dezelfde som: eerst voor spelletjes, nu voor AI.', 'A graphics chip calculates the same sum for every dot of the picture: first for games, now for AI.'],
      box(14, 16, 100, 70, 'screen') + Array.from({ length: 24 }, (_, i) => box(20 + (i % 6) * 15, 22 + Math.floor(i / 6) * 15, 12, 12, i % 5 ? 'pixel on' : 'pixel off')).join('') + arrow(120, 50, 140, 50) + box(146, 26, 80, 50, 'paper') + tx(186, 56, L('neuraal net', 'neural net'), 'mid tiny')],
    [['In een AI-chip stromen getallen door een rooster van vermenigvuldigers.', 'In an AI chip numbers flow through a grid of multipliers.'],
      [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => box(60 + c * 36, 14 + r * 24, 26, 18, 'part') + tx(73 + c * 36, 27 + r * 24, '×', 'mid tiny')).join('')).join('') + [0, 1, 2, 3].map((r) => arrow(30, 23 + r * 24, 56, 23 + r * 24)).join('') + [0, 1, 2, 3].map((c) => arrow(73 + c * 36, 4, 73 + c * 36, 12)).join('')],
    [['Torentjes van gestapeld geheugen staan vlak naast de AI-chip.', 'Little towers of stacked memory stand right next to the AI chip.'],
      box(10, 70, 220, 20, 'wood') + box(80, 30, 80, 40, 'chip') + tx(120, 54, 'AI', 'mid small chiptx') + [20, 176].map((x) => Array.from({ length: 5 }, (_, i) => box(x, 62 - i * 9, 44, 7, 'paper')).join('')).join('')],
    [['Een AI-chip wordt heet: een koelplaat met stromend water haalt de warmte weg.', 'An AI chip gets hot: a cooling plate with flowing water takes the heat away.'],
      box(70, 70, 100, 24, 'chip') + box(60, 44, 120, 24, 'iron') + '<path d="M20 56H60M180 56H220" class="w thick"/>' + arrow(24, 48, 50, 48) + arrow(190, 48, 216, 48) + '<path d="M100 40q5-10 0-20M120 40q5-10 0-20M140 40q5-10 0-20" class="w hot"/>'],
  ],
  'toekomst-de-quantumcomputer': [
    [['Een bit is 0 of 1; een qubit kan voor het meten een mengsel van allebei zijn.', 'A bit is 0 or 1; before measuring a qubit can be a mixture of both.'],
      lamp(50, 50, false, 16) + tx(50, 92, '0', 'mid small') + lamp(100, 50, true, 16) + tx(100, 92, '1', 'mid small') + '<circle cx="180" cy="50" r="30" class="paper"/>' + arrow(180, 50, 202, 28) + tx(180, 98, L('mengsel', 'mixture'), 'mid tiny')],
    [['Twee golven samen: top en top versterken, top en dal doven uit.', 'Two waves together: crest and crest strengthen, crest and trough cancel.'],
      '<path d="M10 40q15-20 30 0t30 0t30 0" class="w"/><path d="M10 44q15-20 30 0t30 0t30 0" class="w hot"/>' + tx(55, 80, L('versterken', 'strengthen'), 'mid tiny') + '<path d="M130 40q15-20 30 0t30 0t30 0" class="w"/><path d="M130 40q15 20 30 0t30 0t30 0" class="w hot"/>' + tx(175, 80, L('uitdoven', 'cancel'), 'mid tiny')],
    [['Meten kiest 0 of 1, en daarna blijft het mengsel weg.', 'Measuring chooses 0 or 1, and after that the mixture is gone.'],
      '<circle cx="50" cy="56" r="26" class="paper"/>' + arrow(50, 56, 68, 38) + arrow(84, 56, 120, 56) + box(126, 36, 40, 40, 'part') + tx(146, 62, '?', 'mid small') + arrow(170, 46, 196, 30) + arrow(170, 66, 196, 82) + tx(210, 34, '0', 'mid small') + tx(210, 90, '1', 'mid small')],
    [['Een quantumcomputer kan helpen uitrekenen hoe een molecuul zich gedraagt.', 'A quantum computer can help work out how a molecule behaves.'],
      '<path d="M80 60L120 36L160 60L160 90L120 110L80 90Z" class="w"/>' + [[80, 60], [120, 36], [160, 60], [160, 90], [120, 110], [80, 90]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="9" class="hot"/>').join('') + '<path d="M120 36V14M80 60L60 46" class="w"/>' + dot(120, 12, 6) + dot(58, 44, 6)],
    [['Qubits hangen onderin een koelkast van koperen schijven, bijna op het absolute nulpunt.', 'Qubits hang at the bottom of a refrigerator of copper discs, almost at absolute zero.'],
      [0, 1, 2, 3, 4].map((i) => box(70 + i * 6, 10 + i * 20, 100 - i * 12, 8, 'hot')).join('') + '<path d="M110 18V100M130 18V100" class="w fine"/>' + box(108, 104, 24, 12, 'chip')],
    [['In Delft maken onderzoekers qubits van stroomkringetjes en van elektronen in silicium.', 'In Delft researchers make qubits from current circuits and from electrons in silicon.'],
      box(20, 30, 90, 60, 'chip') + '<path d="M40 50h20v20h-20zM70 50h20v20h-20z" class="w hot"/>' + tx(65, 106, L('stroomkringetjes', 'circuits'), 'mid tiny') + box(130, 30, 90, 60, 'iron') + [0, 1, 2].map((i) => dot(150 + i * 25, 60, 6)).join('') + tx(175, 106, L('elektronen', 'electrons'), 'mid tiny')],
  ],
  'toekomst-open-en-zuinig': [
    [['Elke processor verstaat een vaste lijst opdrachten, elk met een eigen getal.', 'Every processor understands a fixed list of instructions, each with its own number.'],
      table(40, 14, [['nr.', L('opdracht', 'instruction')], ['0', L('laad', 'load')], ['1', L('tel op', 'add')], ['2', L('spring', 'jump')], ['3', 'stop']], 80, 18)],
    [['Een open taal: iedereen mag er een eigen processor voor maken.', 'An open language: anyone may make their own processor for it.'],
      box(90, 10, 60, 30, 'paper') + tx(120, 30, 'RISC-V', 'mid tiny') + [40, 120, 200].map((x) => box(x - 24, 74, 48, 36, 'chip')).join('') + arrow(110, 42, 50, 70) + arrow(120, 42, 120, 70) + arrow(130, 42, 190, 70)],
    [['Blokken stapelen: I als basis, met M, F en V erbij als je ze nodig hebt.', 'Stacking blocks: I as the base, with M, F and V added when you need them.'],
      box(30, 84, 180, 26, 'part') + tx(120, 102, 'I', 'mid small') + box(30, 56, 56, 26, 'paper') + tx(58, 74, 'M', 'mid small') + box(92, 56, 56, 26, 'paper') + tx(120, 74, 'F', 'mid small') + box(154, 56, 56, 26, 'paper') + tx(182, 74, 'V', 'mid small')],
    [['Datacenters gebruiken steeds meer stroom, vooral door AI.', 'Data centres use more and more electricity, mostly because of AI.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 30, 30, 24, 76, 'chip') + [0, 1, 2, 3, 4].map((k) => dot(32 + i * 30, 42 + k * 13, 2, 'lamp on')).join('')).join('') + '<path d="M160 100L180 80L200 70L220 30" class="w hot thick"/>' + tx(190, 112, '2024 → 2030', 'mid tiny')],
    [['Restwarmte van een datacenter kan huizen verwarmen.', 'Leftover heat from a data centre can warm homes.'],
      box(14, 40, 70, 60, 'chip') + '<path d="M84 70H150" class="w hot thick"/>' + arrow(130, 70, 152, 70) + '<path d="M160 100V60L190 36L220 60V100Z" class="paper"/>' + '<path d="M180 80q4-8 0-16M195 80q4-8 0-16" class="w hot"/>'],
    [['Een telefoon langer gebruiken en daarna laten recyclen spaart grondstoffen.', 'Using a phone for longer and then having it recycled saves raw materials.'],
      box(106, 38, 28, 46, 'part') + box(109, 42, 22, 36, 'screen') + '<path d="M74 58A46 46 0 0 1 166 58" class="w"/><path d="M160 50l6 8l6-8" class="w"/>' + '<path d="M166 66A46 46 0 0 1 74 66" class="w"/><path d="M68 74l6-8l6 8" class="w"/>'],
  ],
};
