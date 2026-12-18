/**
 * Tekeningen bij Computer bouwen, deel Programmeerbare chips (content/fpga-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const code = (x: number, y: number, s: string): string => tx(x, y, s, 'tiny');
/** Een raster van blokjes (cols × rows) met draden ertussen; aan = indexen die oplichten. */
const raster = (x: number, y: number, cols: number, rows: number, aan: number[] = [], s = 22): string =>
  Array.from({ length: cols + 1 }, (_, i) => line('M' + (x + i * s - 4) + ' ' + (y - 4) + 'v' + (rows * s), 'w fine')).join('') +
  Array.from({ length: rows + 1 }, (_, j) => line('M' + (x - 4) + ' ' + (y + j * s - 4) + 'h' + (cols * s), 'w fine')).join('') +
  Array.from({ length: cols * rows }, (_, k) => box(x + (k % cols) * s, y + Math.floor(k / cols) * s, s - 8, s - 8, aan.includes(k) ? 'hot' : 'chip')).join('');
/** Een kleine waarheidstabel met twee ingangen en uitkomsten uit. */
const tabel = (x: number, y: number, uit: string): string => box(x, y, 60, 72, 'paper') +
  ['00', '01', '10', '11'].map((r, i) => code(x + 8, y + 16 + i * 16, r) + tx(x + 46, y + 16 + i * 16, uit[i], 'mid tiny')).join('') + line('M' + (x + 34) + ' ' + y + 'v72', 'w fine');
const ff = (x: number, y: number): string => box(x, y, 30, 36, 'chip') + tx(x + 15, y + 22, 'FF', 'mid tiny chiptx') + line('M' + x + ' ' + (y + 28) + 'l6 -4l-6 -4', 'w fine');

export const FPGA_ART: Record<string, Art[]> = {
  'vak-een-chip-die-je-zelf-bedraadt': [
    [['Een FPGA zit vol lege blokjes met draden ertussen.', 'An FPGA is full of empty blocks with wires in between.'],
      box(60, 6, 120, 108, 'part') + raster(76, 20, 5, 4, [0, 1, 6, 12, 13])],
    [['In een FPGA werken alle blokjes tegelijk, een processor doet één ding tegelijk.', 'In an FPGA all blocks work at once, a processor does one thing at a time.'],
      raster(20, 26, 4, 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 18) + label(52, 100, L('alles tegelijk', 'all at once')) + box(150, 30, 60, 50, 'chip') + tx(180, 60, 'CPU', 'mid tiny chiptx') + line('M150 92h60', 'w') + circ(156, 92, 4, 'hot') + label(180, 110, L('één voor één', 'one by one'))],
    [['Bij het aanzetten laadt de FPGA zijn bitstroom uit een geheugenchipje.', 'At switch-on the FPGA loads its bitstream from a memory chip.'],
      box(20, 40, 50, 40, 'chip') + tx(45, 64, L('geheugen', 'memory'), 'mid tiny chiptx') + tx(120, 56, '0110 1001 1100', 'mid tiny') + arrow(76, 66, 150, 66) + box(156, 24, 70, 72, 'part') + raster(166, 34, 3, 3, [0, 4, 8], 18)],
    [['Chipontwerpers proberen een nieuwe chip eerst uit op een rek vol FPGA’s.', 'Chip designers first try out a new chip on a rack full of FPGAs.'],
      box(40, 10, 70, 100, 'paper') + [0, 1, 2, 3].map((i) => box(48, 16 + i * 24, 54, 18, 'chip')).join('') + arrow(120, 60, 160, 60) + box(166, 40, 40, 40, 'chip') + tx(186, 64, L('nieuw', 'new'), 'mid tiny chiptx')],
    [['Soms zitten een processor en een FPGA samen op één chip.', 'Sometimes a processor and an FPGA sit together on one chip.'],
      box(30, 20, 180, 80, 'part') + box(44, 36, 56, 48, 'chip') + tx(72, 64, 'CPU', 'mid tiny chiptx') + raster(120, 36, 3, 2, [1, 3], 24) + line('M100 60h14', 'w thick')],
  ],
  'vak-een-poort-als-tabel': [
    [['De ingangen kiezen een rij in de tabel, en die uitkomst komt eruit.', 'The inputs choose a row in the table, and that answer comes out.'],
      code(16, 58, 'a=1') + code(16, 74, 'b=1') + arrow(48, 66, 76, 66) + tabel(80, 24, '0001') + '<rect x="82" y="74" width="56" height="16" rx="3" class="sig hot"/>' + arrow(144, 82, 190, 82) + tx(200, 86, '1', 'mid small')],
    [['Dezelfde tabel wordt een EN-, OF- of ANDERS-poort door de inhoud.', 'The same table becomes an AND, OR or XOR gate through its contents.'],
      tabel(10, 20, '0001') + tabel(90, 20, '0111') + tabel(170, 20, '0110') + label(40, 108, L('EN', 'AND')) + label(120, 108, L('OF', 'OR')) + label(200, 108, L('ANDERS', 'XOR'))],
    [['Naast de tabel zit een flipflop die één bit onthoudt tot de volgende tik.', 'Next to the table sits a flip-flop that remembers one bit until the next tick.'],
      tabel(20, 24, '0110') + arrow(84, 60, 120, 60) + ff(124, 42) + arrow(156, 60, 200, 60) + line('M110 60v40h96v-40', 'dash') + label(160, 112, L('of er langs', 'or past it'))],
    [['Op elke kruising zit een schakelaartje dat kan verbinden of niet.', 'At every crossing sits a small switch that can connect or not.'],
      line('M20 40h200M20 80h200M60 10v100M120 10v100M180 10v100', 'w') + [[60, 40, 1], [120, 40, 0], [180, 40, 0], [60, 80, 0], [120, 80, 1], [180, 80, 1]].map(([x, y, on]) => circ(x, y, 6, on ? 'hot' : 'paper')).join('')],
    [['Een kleine FPGA heeft duizenden tabellen, de grootste miljoenen.', 'A small FPGA has thousands of tables, the largest millions.'],
      box(30, 50, 40, 40, 'chip') + label(50, 104, L('duizenden', 'thousands')) + box(110, 10, 110, 90, 'chip') + raster(122, 20, 6, 5, [], 16) + label(165, 114, L('miljoenen', 'millions'))],
  ],
  'vak-een-schakeling-in-tekst': [
    [['Tienduizend poorten schrijf je op in plaats van te tekenen.', 'You write ten thousand gates down instead of drawing them.'],
      box(20, 14, 110, 92, 'paper') + code(28, 34, 'assign y = a & b;') + code(28, 52, 'assign z = ~y;') + code(28, 70, 'always @(posedge') + code(28, 84, '  clk) n <= n+1;') + arrow(136, 60, 170, 60) + raster(176, 34, 2, 2, [0, 3], 24)],
    [['Alle regels gelden tegelijk, net als alle poorten op je proefbord.', 'All lines hold at once, just like all gates on your breadboard.'],
      box(20, 20, 90, 80, 'paper') + code(28, 44, 'y = a & b') + code(28, 64, 'z = c ^ d') + code(28, 84, 'w = ~e') + [44, 64, 84].map((y) => arrow(112, y - 4, 150, y - 4) + box(154, y - 14, 30, 18, 'chip')).join('') + label(200, 112, L('tegelijk', 'at once'))],
    [['Bij elke tik van de klok wordt de teller één hoger.', 'At every tick of the clock the counter goes up by one.'],
      line('M20 90h20v-30h20v30h20v-30h20v30h20v-30h20v30', 'w') + [0, 1, 2, 3].map((i) => tx(50 + i * 40, 40, String(i + 4), 'mid small')).join('') + label(90, 112, L('klok', 'clock')) + ff(190, 50)],
    [['Een testbank geeft de ingangen waarden en kijkt of de uitgang klopt.', 'A testbench gives the inputs values and checks whether the output is right.'],
      box(20, 30, 50, 60, 'paper') + code(26, 50, 'a=1') + code(26, 70, 'b=0') + arrow(74, 60, 100, 60) + box(104, 40, 40, 40, 'chip') + arrow(148, 60, 176, 60) + tx(196, 64, '0', 'mid small') + circ(220, 60, 8, 'hot')],
    [['Synthese maakt van de tekst een netlijst van poorten en flipflops.', 'Synthesis turns the text into a netlist of gates and flip-flops.'],
      box(20, 30, 70, 60, 'paper') + code(26, 54, 'a & b') + code(26, 74, 'n + 1') + arrow(96, 60, 130, 60) + box(136, 20, 34, 24, 'chip') + tx(153, 36, L('EN', 'AND'), 'mid tiny chiptx') + ff(186, 16) + box(136, 70, 34, 24, 'chip') + tx(153, 86, '+1', 'mid tiny chiptx') + line('M170 32h16M170 82h30v-30', 'w')],
  ],
  'vak-van-tekst-naar-chip': [
    [['Van tekst via synthese, plaatsen en routeren naar een bitstroom.', 'From text via synthesis, placing and routing to a bitstream.'],
      ['T', 'S', 'P', 'R', 'B'].map((c, i) => box(10 + i * 46, 44, 34, 32, i === 4 ? 'hot' : 'chip') + tx(27 + i * 46, 64, c, 'mid small chiptx') + (i < 4 ? arrow(46 + i * 46, 60, 54 + i * 46, 60) : '')).join('') + label(120, 100, L('tekst, synthese, plaatsen, routeren, bitstroom', 'text, synthesis, placing, routing, bitstream'))],
    [['Blokjes die veel met elkaar praten, komen dicht bij elkaar.', 'Blocks that talk a lot to each other end up close together.'],
      raster(30, 24, 8, 4, [9, 10, 17, 18], 22) + line('M74 42h18M74 64h18', 'sig hot')],
    [['Elk signaal krijgt een eigen weg door de schakelaars.', 'Every signal gets its own path through the switches.'],
      raster(30, 20, 8, 4, [0, 31, 7, 24], 22) + line('M44 30h22v22h22v22h22v22h34v-22h44', 'sig hot') + line('M184 30v22h-44v44h-110', 'sig')],
    [['De langste weg moet er zijn vóór de volgende tik.', 'The longest path has to arrive before the next tick.'],
      ff(20, 40) + ff(190, 40) + line('M50 58h20l20 -24h40l20 24h40', 'sig hot') + line('M50 58h140', 'dash') + label(120, 100, L('10 ns bij 100 MHz', '10 ns at 100 MHz'))],
    [['Via een kabel is de FPGA binnen een seconde een andere chip.', 'Over a cable the FPGA is a different chip within a second.'],
      box(14, 30, 70, 50, 'screen') + line('M84 70q30 30 60 0', 'w thick') + box(146, 30, 80, 60, 'part') + raster(158, 40, 3, 2, [0, 2, 4], 22)],
  ],
  'vak-wanneer-een-eigen-chip': [
    [['Processor, FPGA en een chip voor één taak, van flexibel naar zuinig.', 'Processor, FPGA and a chip for one task, from flexible to economical.'],
      box(14, 40, 56, 44, 'chip') + tx(42, 66, 'CPU', 'mid tiny chiptx') + box(92, 40, 56, 44, 'part') + raster(100, 46, 2, 2, [0], 20) + box(170, 40, 56, 44, 'chip') + tx(198, 66, 'ASIC', 'mid tiny chiptx') + arrow(20, 104, 220, 104)],
    [['Een eigen chip kost veel vooraf en weinig per stuk.', 'Your own chip costs a lot in advance and little per unit.'],
      box(40, 20, 50, 80, 'hot') + label(65, 112, L('maskers', 'masks')) + box(150, 84, 12, 16, 'chip') + box(166, 84, 12, 16, 'chip') + box(182, 84, 12, 16, 'chip') + label(172, 112, L('per stuk', 'per unit'))],
    [['Waar de lijnen elkaar kruisen, zijn beide even duur.', 'Where the lines cross, both cost the same.'],
      line('M30 10v100h190', 'w') + line('M30 100L210 20', 'sig') + line('M30 60L210 46', 'sig hot') + circ(120, 53, 5, 'dot') + label(140, 70, '20.000') + label(200, 112, L('stuks', 'units'))],
    [['Eerst een FPGA, en als het goed verkoopt een eigen chip.', 'First an FPGA, and if it sells well your own chip.'],
      box(30, 36, 60, 50, 'part') + raster(40, 44, 2, 2, [1, 2], 22) + arrow(100, 60, 140, 60) + box(150, 36, 60, 50, 'chip') + tx(180, 66, 'ASIC', 'mid tiny chiptx')],
    [['In een gedeelde ronde staan veel kleine ontwerpen op één chip.', 'In a shared round many small designs sit on one chip.'],
      circ(120, 60, 52, 'paper') + Array.from({ length: 9 }, (_, k) => box(90 + (k % 3) * 22, 30 + Math.floor(k / 3) * 22, 16, 16, k === 4 ? 'hot' : 'chip')).join('')],
  ],
};
