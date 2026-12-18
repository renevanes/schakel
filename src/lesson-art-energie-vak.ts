/**
 * Tekeningen bij Energie uitgerekend, Hoe apparaten werken deel 29-12 (content/apparaten/vakroute-energie.ts).
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const path = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
/** Een accucel staand, met plus bovenop. */
const cel = (x: number, y: number, w = 16, h = 30, cls = 'part'): string => box(x, y, w, h, cls) + box(x + w / 2 - 3, y - 4, 6, 4, 'chip');
/** Een schakelaar: twee puntjes met een schuin streepje (open) of recht (dicht). */
const schakel = (x: number, y: number, dicht: boolean): string => '<circle cx="' + x + '" cy="' + y + '" r="2" class="sig"/>' + '<circle cx="' + x + '" cy="' + (y + 16) + '" r="2" class="sig"/>' + line(x, y + 16, dicht ? x : x + 9, y + 2, dicht ? 'thick' : 'w');
/** Assen voor een grafiek, links onder op (x0, y0). */
const assen = (x0: number, y0: number, w: number, h: number, xl: string, yl: string): string => line(x0, y0, x0 + w, y0, 'fine') + line(x0, y0, x0, y0 - h, 'fine') + tx(x0 + w - 6, y0 + 12, xl, 'mid tiny') + tx(x0 - 2, y0 - h - 4, yl, 'tiny');
/** De lijn van een zonnepaneel: stroom bijna vlak, dan snel naar nul. x van 0 tot 45 volt, y van 0 tot 10 ampère. */
const ivx = (u: number): number => 40 + u * 3.8;
const ivy = (i: number): number => 100 - i * 7.5;
const IV: [number, number][] = [[0, 10], [10, 10], [20, 9.8], [30, 9.4], [34, 9], [38, 7.6], [40, 6], [42, 4], [44, 2], [45, 0]];
const ivLijn = (cls = 'w thick'): string => path('M' + IV.map(([u, i]) => ivx(u) + ' ' + ivy(i)).join('L'), cls);

export const ENERGIE_VAK_ART: Record<string, Art[]> = {
  'app-vak-accu-doorgerekend': [
    [
      ['Een accu van 3,75 volt en 4 ampère-uur bevat 3,75 × 4 = 15 wattuur.', 'A battery of 3.75 volts and 4 amp-hours holds 3.75 × 4 = 15 watt-hours.'],
      cel(30, 40, 40, 56) + tx(50, 64, '3,75 V', 'mid tiny') + tx(50, 80, '4000 mAh', 'mid tiny') + arrow(84, 68, 130, 68) + box(136, 48, 84, 40, 'chip') + tx(178, 72, '15 Wh', 'mid chiptx'),
    ],
    [
      ['Eerst laadt de lader met een vaste stroom, daarna met een vaste spanning terwijl de stroom zakt.', 'First the charger charges with a fixed current, then with a fixed voltage while the current drops.'],
      assen(30, 100, 190, 80, L('tijd', 'time'), L('stroom', 'current')) + path('M30 40L120 40C150 40 170 80 216 94', 'w thick') + line(120, 24, 120, 100, 'fine') +
      tx(76, 34, L('vaste stroom', 'fixed current'), 'mid tiny') + tx(170, 34, L('vaste spanning', 'fixed voltage'), 'mid tiny'),
    ],
    [
      ['Binnenin de accu zit een kleine weerstand; bij meer stroom gaat daar meer spanning verloren als warmte.', 'Inside the battery sits a small resistance; with more current more voltage is lost there as heat.'],
      box(24, 26, 110, 70, 'paper') + cel(40, 46, 18, 34) + path('M80 63l6 -8l8 16l8 -16l8 16l6 -8', 'w') + line(58, 63, 80, 63) + line(116, 63, 134, 63) + tx(97, 44, 'R', 'mid tiny') +
      tx(79, 108, L('in de accu', 'inside the battery'), 'mid tiny') + arrow(140, 63, 172, 63) + tx(200, 56, 'U − I × R', 'mid tiny') + tx(200, 76, L('warmte', 'heat'), 'mid tiny hot'),
    ],
    [
      ['Tien cellen achter elkaar geven 36 volt, vier rijen naast elkaar geven 14 ampère-uur.', 'Ten cells in a row give 36 volts, four rows side by side give 14 amp-hours.'],
      Array.from({ length: 40 }, (_, k) => cel(20 + (k % 10) * 17, 22 + Math.floor(k / 10) * 22, 13, 16, k < 10 ? 'chip' : 'part')).join('') + tx(120, 116, '10S4P · 36 V × 14 Ah = 504 Wh', 'mid tiny'),
    ],
    [
      ['Van wat je in de accu stopt komt zo’n 90 tot 95 procent terug; de rest wordt warmte.', 'Of what you put into the battery about 90 to 95 percent comes back; the rest becomes heat.'],
      box(20, 40, 50, 40, 'paper') + tx(45, 64, '100', 'mid tiny') + arrow(74, 60, 108, 60) + cel(114, 38, 30, 44) + arrow(150, 60, 184, 60) + box(190, 40, 40, 40, 'chip') + tx(210, 64, '92', 'mid tiny chiptx') +
      path('M128 30q-6 -8 0 -16M136 30q-6 -8 0 -16', 'w hot') + tx(132, 106, L('warmte', 'heat'), 'mid tiny hot'),
    ],
  ],
  'app-vak-verlies-in-de-draad': [
    [
      ['Hetzelfde vermogen kan met hoge spanning en weinig stroom, of met lage spanning en veel stroom.', 'The same power can go with high voltage and little current, or with low voltage and a lot of current.'],
      box(20, 30, 90, 60, 'paper') + tx(65, 52, '230 V × 10 A', 'mid tiny') + tx(65, 72, '= 2300 W', 'mid tiny') + box(130, 30, 90, 60, 'paper') + tx(175, 52, '23 V × 100 A', 'mid tiny') + tx(175, 72, '= 2300 W', 'mid tiny'),
    ],
    [
      ['Twee keer zoveel stroom maakt de draad vier keer zo warm.', 'Twice the current makes the wire four times as warm.'],
      line(20, 44, 200, 44, 'w') + tx(210, 48, '1×', 'tiny') + line(20, 84, 200, 84, 'thick') + tx(210, 88, '4×', 'tiny hot') +
      tx(60, 36, '10 A', 'mid tiny') + tx(60, 76, '20 A', 'mid tiny') + path('M120 72q-4 -8 0 -14M134 72q-4 -8 0 -14M148 72q-4 -8 0 -14', 'w hot'),
    ],
    [
      ['Een transformator maakt de spanning hoog voor de reis en dicht bij huis weer laag.', 'A transformer makes the voltage high for the journey and low again close to home.'],
      box(6, 50, 48, 30, 'chip') + tx(30, 69, L('centrale', 'plant'), 'mid tiny chiptx') + line(54, 65, 60, 65) + box(60, 54, 22, 22, 'part') + tx(71, 92, '380 kV', 'mid tiny') +
      path('M82 65L170 65', 'w thick') + path('M110 65l10 -30l10 30M140 65l10 -30l10 30', 'w fine') + box(170, 54, 22, 22, 'part') + tx(181, 92, '230 V', 'mid tiny') + line(192, 65, 206, 65) + path('M206 76v-14l12 -10l12 10v14z', 'paper'),
    ],
    [
      ['Een dikke korte kabel heeft weinig weerstand; een dunne lange kabel veel.', 'A thick short cable has little resistance; a thin long cable a lot.'],
      box(20, 34, 80, 14, 'chip') + tx(60, 64, L('dik en kort', 'thick and short'), 'mid tiny ok') + line(120, 41, 226, 41, 'fine') + tx(173, 64, L('dun en lang', 'thin and long'), 'mid tiny bad') + tx(120, 100, 'R = ρ × L ÷ A', 'mid tiny'),
    ],
    [
      ['Lange kabels onder de zee gebruiken gelijkstroom met hoge spanning, met aan elke kant een omzetstation.', 'Long cables under the sea use high-voltage direct current, with a converter station at each end.'],
      path('M10 56q20 -6 40 0t40 0t40 0t40 0t40 0t30 0', 'w fine') + box(12, 30, 30, 22, 'chip') + tx(27, 45, 'NL', 'mid tiny chiptx') + box(198, 30, 30, 22, 'chip') + tx(213, 45, 'NO', 'mid tiny chiptx') +
      line(42, 80, 198, 80, 'thick') + tx(120, 100, '580 km · 450 kV', 'mid tiny'),
    ],
  ],
  'app-vak-een-motor-regelen': [
    [
      ['Een kwart van de tijd aan geeft gemiddeld een kwart van de spanning.', 'On a quarter of the time gives a quarter of the voltage on average.'],
      assen(20, 96, 200, 70, L('tijd', 'time'), '12 V') + path('M20 96' + [0, 1, 2, 3].map((k) => 'L' + (20 + k * 50) + ' 30L' + (32 + k * 50) + ' 30L' + (32 + k * 50) + ' 96L' + (70 + k * 50) + ' 96').join(''), 'w') +
      line(20, 79, 220, 79, 'thick hot') + tx(190, 74, '3 V', 'mid tiny hot'),
    ],
    [
      ['Bij het starten is er geen tegenspanning, dus loopt er veel stroom; draaiend loopt er veel minder.', 'At the start there is no counter voltage, so a lot of current flows; while running much less flows.'],
      box(26, 40, 70, 40, 'part') + tx(61, 64, '24 A', 'mid bad') + tx(61, 98, L('start', 'start'), 'mid tiny') + box(144, 40, 70, 40, 'part') + tx(179, 64, '4 A', 'mid ok') + tx(179, 98, L('draait', 'running'), 'mid tiny') +
      path('M160 32a14 14 0 1 1 24 0', 'arrow'),
    ],
    [
      ['Vier schakelaars in de vorm van een H: twee schuin tegenover elkaar dicht en de motor draait.', 'Four switches in the shape of an H: two diagonally opposite closed and the motor turns.'],
      line(60, 20, 180, 20) + line(60, 104, 180, 104) + tx(40, 24, '+', 'mid') + tx(40, 108, '−', 'mid') + line(80, 20, 80, 36) + schakel(80, 36, true) + line(80, 52, 80, 60) + schakel(80, 66, false) + line(80, 82, 80, 104) +
      line(160, 20, 160, 36) + schakel(160, 36, false) + line(160, 52, 160, 60) + schakel(160, 66, true) + line(160, 82, 160, 104) +
      line(80, 60, 104, 60) + '<circle cx="120" cy="60" r="16" class="part"/>' + tx(120, 64, 'M', 'mid') + line(136, 60, 160, 60),
    ],
    [
      ['Bij het afremmen werkt de motor als dynamo en gaat de stroom terug naar de accu.', 'When slowing down the motor works as a dynamo and the current goes back to the battery.'],
      '<circle cx="50" cy="60" r="22" class="part"/>' + tx(50, 64, 'M', 'mid') + arrow(80, 60, 150, 60) + tx(115, 52, L('stroom terug', 'current back'), 'mid tiny ok') + cel(170, 40, 34, 44) + tx(187, 104, L('accu', 'battery'), 'mid tiny'),
    ],
    [
      ['Een sensor meet het toerental en de regelaar stelt het deel dat hij aan staat steeds bij.', 'A sensor measures the speed and the controller keeps adjusting the share it is on.'],
      box(20, 44, 54, 32, 'chip') + tx(47, 64, L('regelaar', 'controller'), 'mid tiny chiptx') + arrow(74, 60, 110, 60) + '<circle cx="130" cy="60" r="18" class="part"/>' + tx(130, 64, 'M', 'mid') +
      box(170, 44, 50, 32, 'paper') + tx(195, 64, 'sensor', 'mid tiny') + line(148, 60, 170, 60) + path('M195 76v24H47V76', 'arrow'),
    ],
  ],
  'app-vak-zonnepaneel-op-zijn-best': [
    [
      ['Open geeft het paneel spanning zonder stroom, kortgesloten stroom zonder spanning.', 'Open the panel gives voltage without current, shorted current without voltage.'],
      assen(40, 100, 190, 84, 'V', 'A') + ivLijn() + '<circle cx="' + ivx(0) + '" cy="' + ivy(10) + '" r="4" class="hot"/>' + '<circle cx="' + ivx(45) + '" cy="' + ivy(0) + '" r="4" class="hot"/>' +
      tx(ivx(0) + 14, ivy(10) - 6, '10 A', 'tiny') + tx(ivx(45) - 6, 114, '45 V', 'mid tiny'),
    ],
    [
      ['Op het beste punt is spanning maal stroom het grootst: 34 volt maal 9 ampère is 306 watt.', 'At the best point voltage times current is greatest: 34 volts times 9 amps is 306 watts.'],
      assen(40, 100, 190, 84, 'V', 'A') + ivLijn() + box(40, ivy(9), ivx(34) - 40, 100 - ivy(9), 'chip') + tx((40 + ivx(34)) / 2, 80, '306 W', 'mid chiptx'),
    ],
    [
      ['De omvormer zet steeds een stapje en kijkt of het vermogen groter wordt.', 'The inverter keeps taking a small step and checks whether the power gets bigger.'],
      assen(30, 100, 196, 84, 'V', 'W') + path('M30 100C80 70 120 30 150 28C170 28 190 60 210 100', 'w thick') + [100, 116, 132, 148].map((x, k) => '<circle cx="' + x + '" cy="' + [50, 40, 32, 28][k] + '" r="3" class="sig"/>').join('') + tx(150, 18, L('top', 'peak'), 'mid tiny ok'),
    ],
    [
      ['Eén cel in de schaduw remt de hele rij; een omloopdiode laat de stroom om dat stuk heen.', 'One cell in the shade holds back the whole row; a bypass diode lets the current flow around that part.'],
      Array.from({ length: 9 }, (_, k) => box(18 + k * 23, 40, 20, 30, k === 4 ? 'chip' : 'part')).join('') + path('M110 18q12 -10 24 0', 'w fine') + tx(122, 34, L('schaduw', 'shade'), 'mid tiny') +
      path('M86 76v16h70v-16', 'arrow') + tx(121, 108, L('omloopdiode', 'bypass diode'), 'mid tiny'),
    ],
    [
      ['De omvormer maakt van gelijkstroom een wisselstroom die precies met het net meeloopt.', 'The inverter turns direct current into alternating current that runs exactly in step with the grid.'],
      line(20, 40, 70, 40, 'thick') + tx(45, 30, '=', 'mid') + arrow(76, 60, 100, 60) + box(104, 40, 40, 40, 'chip') + tx(124, 64, '≈', 'mid chiptx') + arrow(148, 60, 168, 60) +
      path('M172 60q8 -26 16 0t16 0t16 0', 'w thick') + tx(196, 100, '230 V · 50 Hz', 'mid tiny'),
    ],
  ],
};
