/**
 * Tekeningen bij de kaarten waarmee lessen zijn uitgebreid (wens Rene, 20 dec 2026: meer stappen en uitgebreidere tekst).
 * Ze komen achter de tekeningen die de les al had, net als de kaarten zelf. Zelfgetekende SVG, viewBox 240 × 120.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part', r = 5): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = 'arrow'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const tag = (x: number, y: number, w: number, s: string, cls = 'part'): string => box(x, y, w, 22, cls, 4) + tx(x + w / 2, y + 15, s, 'mid tiny' + (cls === 'code' ? ' codetx' : cls === 'chip' ? ' chiptx' : ''));
const bars = (rows: [label: string, w: number, value: string, cls?: string][], y0 = 14, gap = 32): string =>
  rows.map(([label, w, value, cls], i) => tx(8, y0 + i * gap + 11, label, 'tiny') + box(84, y0 + i * gap, w, 14, 'bar ' + (cls ?? 'strong'), 3) + tx(90 + w, y0 + i * gap + 11, value, 'tiny')).join('');
const rek = (x: number, y: number, n = 4): string => box(x, y, 36, n * 12 + 6, 'part', 3) + Array.from({ length: n }, (_, i) => line('M' + (x + 6) + ' ' + (y + 9 + i * 12) + 'H' + (x + 30), 'w fine')).join('');
const bit = (x: number, y: number, s: string, cls = 'part'): string => box(x, y, 18, 20, cls, 3) + tx(x + 9, y + 14, s, 'mid small' + (cls === 'code' ? ' codetx' : ''));

export const UITBREIDING_ART: Record<string, Art[]> = {
  'app-stappenmotor-en-servo': [
    [['Eén rondje schuift de kop 40 mm: 200 stappen van 0,2 mm.', 'One turn moves the head 40 mm: 200 steps of 0.2 mm.'],
      line('M30 80H210', 'w thick') + dot(30, 80, 'paper', 14) + dot(30, 80, 'hot', 3) + dot(210, 80, 'paper', 14) + box(100, 50, 40, 22, 'chip', 4) + tx(120, 65, L('kop', 'head'), 'mid tiny chiptx') +
      Array.from({ length: 9 }, (_, i) => line('M' + (60 + i * 15) + ' 96V104', 'w fine')).join('') + tx(120, 116, '0,2 mm', 'mid tiny') + tx(30, 40, '200', 'mid small') + tx(30, 52, L('stappen', 'steps'), 'mid tiny')],
    [['Stil, maar de stroom loopt door: de motor wordt warm.', 'Still, but the current keeps flowing: the motor gets warm.'],
      line('M20 104H228M20 104V12', 'w fine') + line('M20 60H228', 'sig') + tx(124, 52, L('stroom', 'current'), 'mid tiny') + line('M20 96H228', 'w dash') + tx(124, 90, L('beweging: 0', 'movement: 0'), 'mid tiny') +
      line('M180 30c-6-8 6-12 0-20M196 30c-6-8 6-12 0-20M212 30c-6-8 6-12 0-20', 'sig hot')],
    [['Elke soort motor heeft zijn eigen werk.', 'Every kind of motor has its own job.'],
      tag(8, 14, 70, L('stappen', 'stepper')) + tag(85, 14, 70, 'servo') + tag(162, 14, 70, L('+ meter', '+ meter'), 'chip') +
      tx(43, 60, L('printer', 'printer'), 'mid tiny') + tx(120, 60, L('model', 'model'), 'mid tiny') + tx(197, 60, L('robotarm', 'robot arm'), 'mid tiny') +
      box(30, 76, 26, 8, 'bar strong', 2) + box(107, 76, 14, 8, 'bar strong', 2) + box(184, 76, 40, 8, 'bar strong', 2) + tx(120, 106, L('prijs en kracht', 'price and force'), 'mid tiny')],
  ],
  'app-watt-en-kilowattuur': [
    [['Waterkoker 100 wattuur per dag, koelkast bijna 1000.', 'Kettle 100 watt-hours a day, fridge almost 1000.'],
      bars([[L('waterkoker', 'kettle'), 12, '0,1 kWh'], [L('koelkast', 'fridge'), 100, '0,96 kWh']], 30, 40)],
    [['Bij 30 cent per kilowattuur kost de koelkast ruim 100 euro per jaar.', 'At 30 cents per kilowatt-hour the fridge costs over 100 euros a year.'],
      tag(10, 48, 60, '365 kWh') + tx(82, 63, '×', 'mid') + tag(94, 48, 50, '€ 0,30') + tx(156, 63, '=', 'mid') + tag(168, 48, 64, '€ 110', 'code')],
    [['Samen meer dan 3680 watt: de stop slaat af.', 'Together more than 3680 watts: the breaker trips.'],
      bars([[L('waterkoker', 'kettle'), 40, '2000 W'], ['oven', 50, '2500 W'], [L('samen', 'together'), 90, '4500 W', 'weak']], 10, 28) + line('M158 6V100', 'sig hot') + tx(158, 114, L('16 A: 3680 W', '16 A: 3680 W'), 'mid tiny')],
  ],
  'net-als-een-server-uitvalt': [
    [['Dezelfde dienst in drie gebouwen: één mag uitvallen.', 'The same service in three buildings: one may fail.'],
      [20, 92, 164].map((x, i) => box(x, 24, 56, 70, i === 1 ? 'paper' : 'part', 4) + rek(x + 10, 34, 4) + (i === 1 ? line('M' + (x + 6) + ' 30L' + (x + 50) + ' 88M' + (x + 50) + ' 30L' + (x + 6) + ' 88', 'sig hot') : '')).join('') + tx(120, 112, L('zone A · B · C', 'zone A · B · C'), 'mid tiny')],
    [['Eerst een paar servers, dan een paar procent, dan alles.', 'First a few servers, then a few per cent, then everything.'],
      bars([['1', 4, L('test', 'test')], ['2', 24, '5%'], ['3', 120, '100%']], 14, 32)],
    [['Geen tips, wel een winkel: de rest van de pagina werkt nog.', 'No tips, but still a shop: the rest of the page still works.'],
      box(30, 10, 180, 100, 'screen', 6) + tag(42, 20, 70, L('zoeken', 'search')) + tag(128, 20, 70, L('mandje', 'basket')) + tag(42, 52, 70, L('betalen', 'pay')) +
      box(128, 52, 70, 22, 'paper', 4) + line('M134 56L192 70M192 56L134 70', 'sig hot') + tx(163, 94, L('tips weg', 'no tips'), 'mid tiny')],
  ],
  'vak-een-schakeling-in-tekst': [
    [['s = a ANDERS b, c = a EN b: een halve opteller.', 's = a XOR b, c = a AND b: a half adder.'],
      tx(10, 26, 'assign s = a ^ b;', 'small') + tx(10, 46, 'assign c = a & b;', 'small') +
      tag(40, 70, 64, L('ANDERS', 'XOR'), 'chip') + tag(140, 70, 64, L('EN', 'AND'), 'chip') + arrow(72, 52, 72, 68) + arrow(172, 52, 172, 68) + tx(72, 110, 's', 'mid small') + tx(172, 110, 'c', 'mid small')],
    [['Een ontbrekende waarde in een tabel: elke chip moest terug.', 'A missing value in a table: every chip had to go back.'],
      box(50, 14, 140, 74, 'part', 4) + Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => box(58 + c * 22, 22 + r * 16, 18, 12, r === 2 && c === 4 ? 'paper' : 'code', 2)).join('')).join('') +
      line('M146 52L162 64M162 52L146 64', 'sig hot') + tx(120, 108, '1994', 'mid small')],
    [['Een grote chip is een stapel blokken, elk in eigen bestanden.', 'A big chip is a stack of blocks, each in its own files.'],
      box(20, 10, 200, 100, 'part', 6) + tag(32, 22, 80, L('rekenen', 'compute'), 'chip') + tag(128, 22, 80, L('geheugen', 'memory'), 'chip') +
      tag(32, 56, 80, 'USB', 'chip') + tag(128, 56, 80, L('scherm', 'screen'), 'chip') + tx(120, 100, L('miljarden schakelaars', 'billions of switches'), 'mid tiny')],
  ],
  'reken-delen': [
    [['1101 ÷ 100 = 11 rest 1: per stap één bit van het antwoord.', '1101 ÷ 100 = 11 remainder 1: one bit of the answer per step.'],
      ['1', '1', '0', '1'].map((b, i) => bit(30 + i * 22, 20, b)).join('') + tx(130, 35, '÷', 'mid') + ['1', '0', '0'].map((b, i) => bit(146 + i * 22, 20, b)).join('') +
      tx(20, 78, '=', 'mid') + ['0', '0', '1', '1'].map((b, i) => bit(30 + i * 22, 64, b, 'code')).join('') + tx(130, 79, L('rest', 'rem.'), 'mid tiny') + bit(166, 64, '1')],
    [['Een nul achter de rest: 13 ÷ 4 = 3,25.', 'A zero after the remainder: 13 ÷ 4 = 3.25.'],
      tx(120, 30, L('13 ÷ 4 = 3 rest 1', '13 ÷ 4 = 3 rem. 1'), 'mid small') + tx(120, 56, L('10 ÷ 4 = 2 rest 2', '10 ÷ 4 = 2 rem. 2'), 'mid small') + tx(120, 82, '20 ÷ 4 = 5', 'mid small') + tx(120, 108, L('3,25', '3.25'), 'mid')],
    [['Optellen 1 tik, vermenigvuldigen 3, delen tot 40.', 'Adding 1 tick, multiplying 3, dividing up to 40.'],
      bars([['+', 3, '1'], ['×', 9, '3'], ['÷', 120, '10–40', 'weak']], 14, 32)],
  ],
  'ai-vak-praktijk-meten-of-het-werkt': [
    [['7 vragen beter, 2 slechter: van 36 naar 41 goed.', '7 questions better, 2 worse: from 36 to 41 right.'],
      bars([[L('eerst', 'before'), 72, '36 (72%)'], [L('nu', 'now'), 82, '41 (82%)'], [L('omgevallen', 'flipped'), 4, '2', 'weak']], 14, 32)],
    [['Sorteer de fouten: het grootste groepje eerst.', 'Sort the mistakes: the biggest group first.'],
      bars([[L('niet gevonden', 'not found'), 80, '6'], [L('feit fout', 'wrong fact'), 40, '3'], [L('geweigerd', 'refused'), 13, '1']], 14, 32)],
    [['Mensen halen 80, de toepassing 82: al een hulp.', 'People get 80, the application 82: already a help.'],
      bars([[L('kaal model', 'bare model'), 70, '58%', 'weak'], [L('mensen', 'people'), 96, '80%'], [L('toepassing', 'application'), 98, '82%']], 14, 32)],
  ],
};
