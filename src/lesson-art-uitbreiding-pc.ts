/**
 * Tekeningen bij uitgebreide lessen van Pc samenstellen. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const schroef = (x: number, y: number, r: number, cls = 'part'): string => dot(x, y, cls, r) + line('M' + (x - r / 2) + ' ' + y + 'h' + r + 'M' + x + ' ' + (y - r / 2) + 'v' + r, 'w fine');
const fan = (x: number, y: number, r = 22): string => box(x - r - 4, y - r - 4, 2 * r + 8, 2 * r + 8, 'part', 4) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="w"/>' + dot(x, y, 'chip', 6);

export const UITBREIDING_PC: Record<string, Art[]> = {
  'pcb-veilig-beginnen': [
    [['Elk schroefje heeft zijn eigen plek.', 'Every screw has its own place.'],
      schroef(50, 50, 18) + schroef(120, 50, 14) + schroef(184, 50, 8) + tx(50, 96, '6-32', 'mid tiny') + tx(120, 96, 'M3', 'mid tiny') + tx(184, 96, 'M2', 'mid tiny')],
    [['De tekening in de handleiding wijst elke aansluiting aan.', 'The drawing in the manual points out every connector.'],
      box(30, 14, 180, 92, 'paper', 4) + box(46, 26, 70, 56, 'part', 3) + box(56, 36, 24, 24, 'chip', 2) + [40, 54, 68].map((y) => line('M128 ' + y + 'H196', 'w fine')).join('') + line('M92 70L128 68', 'sig hot')],
  ],
  'pcb-processor-en-koeler': [
    [['Kruislings: steeds een paar slagen per schroef.', 'Crosswise: a few turns per screw at a time.'],
      box(70, 20, 100, 80, 'part', 6) + [[84, 34, '1'], [156, 86, '2'], [156, 34, '3'], [84, 86, '4']].map(([x, y, n]) => dot(x as number, y as number, 'chip', 9) + tx(x as number, (y as number) + 4, n as string, 'mid tiny chiptx')).join('')],
    [['Luchtkoeler of waterkoeler met de pomp niet bovenaan.', 'Air cooler or water cooler with the pump not on top.'],
      box(14, 30, 60, 70, 'part', 3) + [0, 1, 2, 3, 4, 5].map((i) => line('M' + (20 + i * 9) + ' 34V96', 'w fine')).join('') + box(150, 14, 80, 24, 'chip', 3) + box(124, 74, 26, 26, 'hot', 3) + line('M137 74Q137 40 160 38M145 74Q150 46 190 38', 'w')],
  ],
  'pcb-geheugen-en-ssd': [
    [['Eerst afstemmen: het scherm blijft even zwart.', 'Tuning first: the screen stays black for a while.'],
      box(14, 30, 90, 60, 'chip', 4) + [0, 1, 2, 3].map((i) => box(130 + i * 24, 24, 14, 72, 'part', 2)).join('') + wave(20, 60, 78, 6, 4, 'sig')],
    [['Een metalen plaatje met warmtekussen boven de SSD.', 'A metal plate with thermal pad above the SSD.'],
      box(20, 40, 200, 30, 'chip', 6) + box(20, 72, 200, 6, 'hot', 1) + box(20, 80, 200, 16, 'part', 2)],
  ],
  'pcb-schijf-stick-en-schijfje': [
    [['De lading in een cel lekt heel langzaam weg.', 'The charge in a cell leaks away very slowly.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 54, 40, 40, 50, 'part', 3) + box(24 + i * 54, 90 - (40 - i * 10), 32, 40 - i * 10, 'on', 2)).join('') + tx(120, 110, L('jaren', 'years'), 'mid tiny')],
    [['Bijna vol: weinig lege plek, veel schuiven.', 'Almost full: little empty space, lots of moving.'],
      Array.from({ length: 10 }, (_, i) => box(20 + i * 20, 44, 16, 30, i < 9 ? 'chip' : 'part', 2)).join('') + arrow(196, 90, 30, 90, 'arrow hot')],
  ],
  'pcb-alles-in-de-kast': [
    [['Koel erin aan de voorkant, warm eruit achter en boven.', 'Cool in at the front, warm out at back and top.'],
      box(40, 14, 160, 96, 'paper', 4) + arrow(10, 62, 46, 62, 'sig') + arrow(194, 40, 232, 40, 'sig hot') + arrow(140, 18, 140, 4, 'sig hot')],
    [['Kabels achter de plaat, alleen naar voren waar nodig.', 'Cables behind the plate, forward only where needed.'],
      box(30, 14, 180, 92, 'part', 4) + [40, 70].map((y) => dot(200, y, 'chip', 5)).join('') + line('M200 40C230 40 230 70 200 70', 'sig') + box(60, 30, 100, 60, 'paper', 3)],
  ],
  'pcb-de-eerste-keer-aan': [
    [['Eén lange en twee korte: een code.', 'One long and two short: a code.'],
      box(20, 50, 80, 16, 'hot', 3) + box(120, 50, 26, 16, 'hot', 3) + box(160, 50, 26, 16, 'hot', 3) + box(190, 86, 36, 22, 'code', 3) + tx(208, 101, '55', 'mid small codetx')],
    [['Een uur flink werken; kijk naar de temperatuur.', 'An hour of hard work; watch the temperature.'],
      line('M20 100H220M20 100V14', 'w fine') + line('M20 96C60 40 90 44 220 42', 'sig hot') + line('M20 30H220', 'w fine') + tx(200, 26, '95°', 'mid tiny')],
  ],
  'pcb-besturingssysteem-erop': [
    [['Eerst proberen vanaf de stick, de SSD blijft onaangeroerd.', 'Try from the stick first, the SSD stays untouched.'],
      box(14, 46, 50, 24, 'chip', 4) + box(64, 52, 14, 12, 'part', 2) + arrow(84, 58, 120, 58) + box(124, 24, 100, 70, 'paper', 4) + box(132, 32, 84, 10, 'part', 2)],
    [['Ondertekend opstarten met een kluis in de processor.', 'Signed start-up with a vault in the processor.'],
      box(80, 24, 80, 70, 'chip', 6) + box(104, 50, 32, 26, 'hot', 3) + line('M110 50v-8a10 10 0 0 1 20 0v8', 'w') + tag(10, 90, 60, L('ondertekend', 'signed'), 'part')],
  ],
};
