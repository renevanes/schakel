/**
 * Tekeningen bij Ruimtevaart, Verdieping Ruimtevaart uitgerekend (content/ruimtevaart-reken.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'sig'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const ring = (x: number, y: number, r: number, cls = 'sig dash'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '" fill="none"/>';
const ellips = (x: number, y: number, rx: number, ry: number, cls = 'sig'): string => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + cls + '" fill="none"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
const raket = (x: number, y: number, h: number, vol: number): string => box(x, y, 24, h, 'paper') + box(x, y + h * (1 - vol), 24, h * vol, 'hot') + '<path d="M' + x + ' ' + y + 'L' + (x + 12) + ' ' + (y - 14) + 'L' + (x + 24) + ' ' + y + 'Z" class="part"/>';
const zon = (x: number, y: number, r = 10): string => circ(x, y, r, 'hot');
const schotel = (x: number, y: number, s = 1): string => '<path d="M' + (x - 18 * s) + ' ' + (y - 10 * s) + 'Q' + x + ' ' + (y + 14 * s) + ' ' + (x + 18 * s) + ' ' + (y - 10 * s) + '" class="part"/>' + line('M' + x + ' ' + (y + 2 * s) + 'V' + (y + 18 * s));

export const RUIMTE_REKEN_ART: Record<string, Art[]> = {
  'ruimte-reken-het-snelheidsbudget': [
    [['Een reis is een optelsom van snelheidsstappen.', 'A journey is a sum of speed steps.'],
      [[L('opstijgen', 'climb'), 9.4], [L('naar de maan', 'to the Moon'), 3.2], [L('naar Mars', 'to Mars'), 3.6]].map(([s, v], i) => box(20 + i * 74, 100 - (v as number) * 9, 60, (v as number) * 9, i === 0 ? 'hot' : 'paper') + label(50 + i * 74, 112, s as string) + label(50 + i * 74, 94 - (v as number) * 9, L(String(v).replace('.', ','), String(v)))).join('')],
    [['Hoe sneller het gas, hoe meer snelheid per kilo brandstof.', 'The faster the gas, the more speed per kilo of fuel.'],
      raket(100, 30, 50, 0.6) + line('M104 82l-8 24M112 82v26M120 82l8 24', 'sig hot') + arrow(112, 20, 112, 6) + label(170, 100, L('gas naar achteren', 'gas backwards'))],
    [['Elke stap snelheid erbij vraagt 2,7 keer zoveel brandstof.', 'Every extra step of speed asks for 2.7 times as much fuel.'],
      raket(30, 70, 30, 0.6) + raket(100, 50, 50, 0.85) + raket(170, 20, 80, 0.95) + label(42, 112, '×2,7') + label(112, 112, '×7,4') + label(182, 112, '×20')],
    [['Een lege trap valt af.', 'An empty stage drops off.'],
      raket(110, 20, 40, 0.8) + box(110, 70, 24, 36, 'paper') + arrow(122, 108, 122, 118) + label(180, 90, L('leeg: weg', 'empty: gone'))],
    [['Langs een planeet scheren geeft gratis snelheid.', 'Skimming past a planet gives free speed.'],
      circ(120, 70, 20, 'paper') + line('M20 30Q120 140 220 30', 'sig hot') + arrow(200, 46, 220, 30) + label(120, 112, L('planeet', 'planet'))],
  ],
  'ruimte-reken-banen-uitrekenen': [
    [['Hoe hoger, hoe langzamer.', 'The higher, the slower.'],
      circ(120, 60, 16, 'screen') + ring(120, 60, 28) + ring(120, 60, 52) + circ(148, 60, 4, 'hot') + circ(172, 60, 4, 'dot') + label(148, 76, L('snel', 'fast')) + label(196, 76, L('langzaam', 'slow'))],
    [['4 keer zo ver: 8 keer zo lang per rondje.', '4 times as far: 8 times as long per lap.'],
      circ(60, 60, 8, 'screen') + ring(60, 60, 14) + label(60, 100, '1 ×') + circ(170, 60, 8, 'screen') + ring(170, 60, 50) + label(170, 30, L('4 × zo ver', '4 × as far')) + label(170, 100, L('8 × zo lang', '8 × as long'))],
    [['Een ellips: dichtbij snel, ver weg langzaam.', 'An ellipse: fast close by, slow far away.'],
      circ(70, 60, 10, 'screen') + ellips(120, 60, 70, 34) + circ(52, 60, 4, 'hot') + circ(188, 60, 4, 'dot') + label(52, 84, L('snel', 'fast')) + label(188, 84, L('langzaam', 'slow'))],
    [['Een beetje lucht remt een lage baan af.', 'A little air slows down a low orbit.'],
      circ(120, 70, 36, 'screen') + ring(120, 70, 46) + '<path d="M120 24A46 46 0 0 1 162 52" class="sig hot" fill="none"/>' + label(200, 30, L('zakt', 'sinks'))],
    [['De baan is jaren vooruit te voorspellen.', 'The orbit can be predicted years ahead.'],
      circ(120, 60, 14, 'screen') + ring(120, 60, 40) + [0, 1, 2, 3].map((i) => circ(120 + 40 * Math.cos(i * 1.4), 60 + 40 * Math.sin(i * 1.4), 3, i === 0 ? 'hot' : 'dot')).join('') + label(120, 114, L('morgen, volgend jaar', 'tomorrow, next year'))],
  ],
  'ruimte-reken-de-overstap-naar-mars': [
    [['Een halve ellips om de zon, van aarde naar Mars.', 'Half an ellipse around the Sun, from Earth to Mars.'],
      zon(110, 60) + ring(110, 60, 30) + ring(110, 60, 50) + '<path d="M140 60A40 34 0 0 1 60 60" class="sig hot" fill="none"/>' + circ(140, 60, 4, 'screen') + circ(60, 60, 4, 'hot') + label(158, 50, L('aarde', 'Earth')) + label(46, 50, 'Mars')],
    [['De reis is de helft van een rondje over de ellips.', 'The journey is half of a lap on the ellipse.'],
      zon(110, 60) + ellips(100, 60, 40, 34, 'sig dash') + '<path d="M140 60A40 34 0 0 1 60 60" class="sig hot" fill="none"/>' + label(190, 40, L('ruim 8 maanden', 'over 8 months'))],
    [['Bij vertrek moet Mars al een stuk voor lopen.', 'At departure Mars already has to be some way ahead.'],
      zon(110, 60) + ring(110, 60, 30) + ring(110, 60, 50) + circ(140, 60, 4, 'screen') + circ(110 + 50 * Math.cos(-0.77), 60 + 50 * Math.sin(-0.77), 4, 'hot') + label(186, 20, L('44 graden voor', '44 degrees ahead'))],
    [['Remmen door de lucht van Mars, steeds een stukje.', 'Braking through the air of Mars, a little each time.'],
      circ(70, 60, 22, 'hot') + ellips(130, 60, 80, 30) + ellips(110, 60, 56, 26, 'sig dash') + ellips(96, 60, 38, 24, 'sig dash')],
    [['Heen, wachten op Mars, en terug.', 'There, waiting on Mars, and back.'],
      box(10, 46, 64, 22, 'paper') + label(42, 60, L('8 maanden', '8 months')) + box(84, 46, 72, 22, 'hot') + label(120, 60, L('1,5 jaar', '1.5 years')) + box(166, 46, 64, 22, 'paper') + label(198, 60, L('8 maanden', '8 months'))],
  ],
  'ruimte-reken-een-zwak-signaal': [
    [['Twee keer zo ver: vier keer zo groot vlak, vier keer zo zwak.', 'Twice as far: four times the area, four times as weak.'],
      line('M20 60L220 10M20 60L220 110', 'sig fine') + box(100, 40, 20, 40, 'hot') + box(200, 20, 20, 80, 'paper') + label(110, 96, '1') + label(210, 114, '4')],
    [['Een schotel bundelt het signaal en vangt meer op.', 'A dish focuses the signal and catches more.'],
      schotel(60, 60, 1.6) + line('M60 40L200 30M60 40L200 50', 'sig hot') + label(130, 80, L('smalle bundel', 'narrow beam'))],
    [['Zwak signaal: langer luisteren per bit.', 'Weak signal: listen longer per bit.'],
      line('M20 40h20v-14h20v14h20', 'sig hot') + label(60, 60, L('snel', 'fast')) + line('M120 40h30v-14h40v14h40', 'sig hot') + label(180, 60, L('langzaam', 'slow'))],
    [['Afstand meten met de looptijd van een echo.', 'Measuring distance with the travel time of an echo.'],
      schotel(40, 60) + arrow(60, 50, 180, 50) + arrow(180, 70, 60, 70) + circ(196, 60, 8, 'paper') + label(120, 96, L('heen en terug', 'there and back'))],
    [['Mars is minuten weg: een wagen krijgt een dagplan.', 'Mars is minutes away: a rover gets a daily plan.'],
      circ(40, 60, 14, 'screen') + circ(200, 60, 10, 'hot') + line('M58 60H186', 'sig dash') + label(120, 50, L('3 tot 22 minuten', '3 to 22 minutes'))],
  ],
  'ruimte-reken-stroom-ver-van-de-zon': [
    [['Zonlicht valt met het kwadraat van de afstand.', 'Sunlight falls with the square of the distance.'],
      zon(20, 60, 12) + [[60, 100], [100, 43], [180, 4]].map(([x, p]) => box(x - 12, 100 - p * 0.8, 24, p * 0.8 + 1, 'hot') + label(x, 112, p + '%')).join('') + label(60, 12, L('aarde', 'Earth')) + label(100, 52, 'Mars') + label(180, 88, 'Jupiter')],
    [['Warmte van plutonium wordt stroom.', 'Heat from plutonium becomes power.'],
      box(40, 30, 50, 60, 'hot') + label(65, 104, 'plutonium') + arrow(94, 60, 130, 60) + box(134, 40, 30, 40, 'chip') + arrow(168, 60, 200, 60) + label(210, 50, L('stroom', 'power'))],
    [['Stof op de panelen: elk jaar minder stroom.', 'Dust on the panels: less power every year.'],
      box(30, 40, 180, 30, 'screen') + [40, 70, 100, 130, 160, 190].map((x) => circ(x, 50 + (x % 3) * 6, 3, 'dot')).join('') + label(120, 90, L('stof', 'dust'))],
    [['Een glanzende deken houdt de warmte binnen.', 'A shiny blanket keeps the heat in.'],
      box(70, 30, 100, 60, 'hot') + box(80, 40, 80, 40, 'paper') + label(120, 64, L('sonde', 'probe')) + label(120, 108, L('tientallen laagjes', 'dozens of layers'))],
    [['Panelen dichtbij, plutonium ver weg.', 'Panels close by, plutonium far away.'],
      zon(16, 60, 10) + box(40, 50, 60, 20, 'screen') + label(70, 86, L('panelen', 'panels')) + line('M110 60H140', 'sig dash') + box(150, 48, 60, 24, 'hot') + label(180, 86, 'plutonium')],
  ],
};
