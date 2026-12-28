/**
 * Tekeningen bij uitgebreide lessen van Ruimtevaart. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, bit, box, dot, line, wave, type Art } from './lesson-art-uitbreiding-hulp.ts';
import { tx } from './term-art.ts';

const aarde = (x: number, y: number, r = 26): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="part"/>';
const baan = (x: number, y: number, rx: number, ry: number): string => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="w fine"/>';
const raket = (x: number, y: number): string => box(x - 8, y, 16, 50, 'paper', 6) + line('M' + (x - 8) + ' ' + (y + 12) + 'L' + x + ' ' + (y - 10) + 'L' + (x + 8) + ' ' + (y + 12), 'w');

export const UITBREIDING_RUIMTE: Record<string, Art[]> = {
  'ruimte-hoe-een-raket-omhoog-komt': [
    [['Een tank brandstof, een tank zuurstof, samen in de motor.', 'A tank of fuel, a tank of oxygen, together in the engine.'],
      box(60, 10, 50, 44, 'part', 4) + box(60, 58, 50, 34, 'paper', 4) + tx(85, 36, L('brandstof', 'fuel'), 'mid tiny') + tx(85, 79, L('zuurstof', 'oxygen'), 'mid tiny') + line('M110 32H140V96M110 75H130V96', 'w') + line('M124 96L118 112H152L146 96Z', 'w') + dot(135, 114, 'hot', 5)],
    [['Hoe harder het gas eruit spuit, hoe meer duw per kilo.', 'The harder the gas sprays out, the more push per kilo.'],
      bars([[L('zacht', 'gentle'), 40, '1 km/s'], [L('kerosine', 'kerosene'), 90, '3 km/s'], [L('waterstof', 'hydrogen'), 110, L('4,4 km/s', '4.4 km/s'), 'hot']])],
  ],
  'ruimte-waarom-een-raket-in-stukken-gaat': [
    [['Bij elk extra stuk horen motoren, tanks en een manier om los te komen.', 'Every extra stage needs engines, tanks and a way to come loose.'],
      [0, 1, 2].map((i) => box(40 + i * 60, 20 + i * 12, 40, 80 - i * 24, i === 2 ? 'hot' : 'paper', 4) + line('M' + (48 + i * 60) + ' ' + (100 - i * 12) + 'h24', 'w')).join('')],
    [['De eerste trap draait om, remt en landt op een schip.', 'The first stage turns around, brakes and lands on a ship.'],
      line('M20 100Q60 10 120 30Q170 50 180 92', 'w fine') + raket(180, 40) + box(150, 100, 60, 10, 'part', 2) + dot(180, 96, 'hot', 4)],
  ],
  'ruimte-vallen-en-toch-missen': [
    [['Onderin het snelst, bovenin het langzaamst.', 'Fastest at the bottom, slowest at the top.'],
      aarde(70, 60, 22) + baan(110, 60, 92, 42) + dot(26, 60, 'hot', 6) + dot(202, 60, 'part', 6) + tx(26, 92, L('snel', 'fast'), 'mid tiny') + tx(202, 92, L('traag', 'slow'), 'mid tiny')],
    [['Een rondje van één dag: de satelliet hangt stil boven hetzelfde punt.', 'A lap of one day: the satellite hangs still above the same point.'],
      aarde(120, 60, 22) + '<circle cx="120" cy="60" r="50" class="w fine"/>' + dot(170, 60, 'hot', 6) + line('M142 60H164', 'w') + tx(120, 116, L('36 000 km', '36,000 km'), 'mid tiny')],
  ],
  'ruimte-wat-satellieten-doen': [
    [['Veel kleine satellieten dichtbij in plaats van één ver weg.', 'Many small satellites close by instead of one far away.'],
      line('M10 104H230', 'w') + Array.from({ length: 9 }, (_, i) => dot(20 + i * 25, 64, 'part', 4)).join('') + dot(120, 14, 'hot', 7) + box(110, 92, 20, 12, 'paper', 2)],
    [['Laag valt hij terug, hoog gaat hij naar een parkeerbaan.', 'Low it falls back, high it goes to a parking orbit.'],
      aarde(60, 60, 24) + '<circle cx="60" cy="60" r="34" class="w fine"/>' + arrow(86, 80, 74, 70, 'arrow hot') + '<circle cx="60" cy="60" r="52" class="w fine"/>' + '<circle cx="60" cy="60" r="58" class="w fine"/>' + arrow(112, 50, 118, 46)],
  ],
  'ruimte-hoe-je-telefoon-weet-waar-je-bent': [
    [['Vier systemen: veel meer satellieten om uit te kiezen.', 'Four systems: many more satellites to choose from.'],
      [['GPS', 30], ['Galileo', 90], ['Glonass', 150], ['Beidou', 210]].map(([s, x]) => dot(+x, 30, 'part', 6) + tx(+x, 56, String(s), 'mid tiny') + line('M' + x + ' 64L120 96', 'w fine')).join('') + box(110, 92, 20, 24, 'chip', 3)],
    [['De mast vertelt waar de satellieten staan: sneller een plek.', 'The mast tells where the satellites are: a fix faster.'],
      line('M40 100L50 30L60 100M44 70H56', 'w') + wave(64, 50, 60, 6, 4) + box(130, 40, 26, 44, 'chip', 4) + dot(200, 24, 'part', 6) + dot(210, 60, 'part', 6) + line('M200 30L160 50M210 60L160 62', 'w fine')],
  ],
  'ruimte-leven-in-het-ruimtestation': [
    [['Zonder zwaartekracht wordt een vlam een bolletje.', 'Without gravity a flame becomes a little ball.'],
      line('M60 100Q48 70 60 30Q72 70 60 100Z', 'hot') + tx(60, 116, L('aarde', 'Earth'), 'mid tiny') + dot(170, 66, 'hot', 18) + tx(170, 116, L('station', 'station'), 'mid tiny')],
    [['Water langs de wand houdt straling tegen.', 'Water along the wall stops radiation.'],
      box(80, 20, 90, 80, 'paper', 6) + [0, 1, 2].map((i) => box(84, 24 + i * 25, 12, 22, 'part', 3)).join('') + [24, 50, 76].map((y) => arrow(20, y, 76, y + 4, 'arrow hot')).join('')],
  ],
  'ruimte-praten-met-een-ruimtesonde': [
    [['Eén plan per dag; onderweg kiest de rover zelf.', 'One plan a day; on the way the rover decides itself.'],
      box(14, 40, 50, 40, 'paper', 4) + arrow(66, 60, 104, 60) + box(108, 50, 40, 22, 'chip', 4) + line('M150 60Q170 30 190 60T226 60', 'w') + dot(190, 46, 'hot', 7)],
    [['De rover zendt naar een satelliet boven Mars, die zendt naar de aarde.', 'The rover sends to a satellite above Mars, which sends to Earth.'],
      '<circle cx="50" cy="96" r="20" class="hot"/>' + box(44, 70, 12, 8, 'chip', 2) + dot(110, 30, 'part', 6) + arrow(54, 68, 104, 34) + arrow(116, 30, 196, 60, 'arrow hot') + aarde(214, 74, 16)],
  ],
  'ruimte-landen-op-mars': [
    [['De lander vergelijkt wat hij ziet met de kaart en schuift op.', 'The lander compares what it sees with the map and moves over.'],
      line('M10 104H230', 'w') + [40, 70, 100].map((x) => dot(x, 100, 'part', 6)).join('') + dot(170, 30, 'paper', 8) + arrow(170, 40, 190, 92, 'arrow hot') + box(176, 96, 30, 6, 'on', 2)],
    [['Op de Maan alles met raketten, op Mars eerst de lucht.', 'On the Moon all with rockets, on Mars the air first.'],
      bars([[L('Maan', 'Moon'), 110, L('motor', 'engine'), 'hot'], [L('Mars', 'Mars'), 30, L('motor', 'engine'), 'hot'], [L('Mars', 'Mars'), 80, L('lucht', 'air')]])],
  ],
  'ruimte-hoe-een-telescoop-werkt': [
    [['Zeshoekige stukken vormen samen één grote spiegel.', 'Hexagonal pieces together form one big mirror.'],
      [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [-0.5, 1], [2.5, 1], [0, 2], [1, 2], [2, 2]].map(([c, r], i) => '<path d="M' + (78 + c * 34) + ' ' + (22 + r * 30) + 'l14 -8l14 8v16l-14 8l-14 -8z" class="' + (i === 4 ? 'hot' : 'part') + '"/>').join('')],
    [['Een laser maakt een nepster; een buigzame spiegel trilt terug.', 'A laser makes a fake star; a bendable mirror shakes back.'],
      line('M120 104L120 20', 'hot') + dot(120, 16, 'hot', 5) + line('M70 104Q95 96 120 104T170 104', 'w') + Array.from({ length: 7 }, (_, i) => line('M' + (76 + i * 15) + ' 106v10', 'w fine')).join('')],
  ],
  'ruimte-terugkijken-in-de-tijd': [
    [['Een half jaar later lijkt de ster een stukje verschoven.', 'Half a year later the star seems to have moved a bit.'],
      dot(120, 70, 'hot', 9) + dot(60, 70, 'part', 6) + dot(180, 70, 'part', 6) + line('M60 70L120 14L180 70', 'w fine') + dot(120, 14, 'paper', 5)],
    [['Terugrekenen: hoe verder, hoe sneller weg, ooit op één plek.', 'Counting back: the further, the faster away, once in one place.'],
      dot(30, 60, 'hot', 5) + [[80, 40], [120, 80], [170, 30], [210, 90]].map(([x, y]) => arrow(30, 60, x, y) + dot(x, y, 'part', 5)).join('')],
  ],
  'ruimte-wat-sterlicht-vertelt': [
    [['Zware sterren leven kort, lichte sterren heel lang.', 'Heavy stars live briefly, light stars very long.'],
      bars([[L('zwaar', 'heavy'), 10, L('miljoenen j', 'millions yr'), 'hot'], [L('zon', 'sun'), 60, L('10 mld j', '10 bn yr')], [L('licht', 'light'), 100, L('langer', 'longer')]])],
    [['Van lange radiogolven tot korte röntgenstraling.', 'From long radio waves to short X-rays.'],
      wave(14, 60, 60, 12, 1) + wave(74, 60, 40, 10, 2) + wave(114, 60, 30, 8, 3, 'hot') + wave(144, 60, 40, 6, 6) + wave(184, 60, 42, 5, 10)],
  ],
  'ruimte-telescopen-boven-de-lucht': [
    [['Vijf lagen scherm houden de zon weg; de spiegel blijft koud.', 'Five layers of shield keep the sun away; the mirror stays cold.'],
      dot(24, 60, 'hot', 14) + [0, 1, 2, 3, 4].map((i) => line('M' + (90 + i * 6) + ' 20L' + (100 + i * 6) + ' 100', 'w')).join('') + line('M150 30Q170 60 150 90', 'w') + box(160, 50, 30, 20, 'chip', 3)],
    [['Schotels over de hele wereld werken als één reuzenschotel.', 'Dishes all over the world work as one giant dish.'],
      '<circle cx="120" cy="64" r="46" class="part"/>' + [[90, 30], [160, 50], [100, 100], [150, 96], [78, 64]].map(([x, y]) => dot(x, y, 'hot', 5)).join('') + line('M90 30L160 50L150 96L100 100L78 64Z', 'w fine')],
  ],
  'ruimte-planeten-bij-andere-sterren': [
    [['Een schijfje houdt de ster tegen; de planeet blijft over.', 'A disc blocks the star; the planet remains.'],
      '<circle cx="110" cy="60" r="40" class="paper"/>' + dot(110, 60, 'chip', 18) + dot(186, 40, 'hot', 5)],
    [['Vooral grote planeten dicht bij hun ster worden gevonden.', 'Mostly big planets close to their star are found.'],
      bars([[L('groot, dichtbij', 'big, close'), 110, L('veel', 'many'), 'hot'], [L('klein, ver', 'small, far'), 20, L('weinig', 'few')]], 34, 40)],
    [['De ster ervoor buigt het licht; de planeet geeft een extra piekje.', 'The star in front bends the light; the planet gives a small extra peak.'],
      dot(14, 34, 'hot', 6) + dot(62, 34, 'part', 9) + dot(78, 24, 'chip', 3) + line('M20 32Q62 4 104 34M20 36Q62 64 104 34', 'sig') + box(104, 28, 14, 12, 'chip', 2) +
      line('M130 100H232M130 100V20', 'w fine') + line('M132 92Q160 90 172 60Q182 30 192 60L198 72L202 52L206 80Q214 92 230 92', 'sig') + tx(180, 114, L('weken', 'weeks'), 'mid tiny')],
  ],
  'ruimte-het-weer-van-boven': [
    [['Hoe ver een wolk opschuift tussen twee beelden: de wind.', 'How far a cloud moves between two images: the wind.'],
      '<ellipse cx="70" cy="60" rx="34" ry="18" class="paper"/>' + '<ellipse cx="160" cy="60" rx="34" ry="18" class="part"/>' + arrow(80, 92, 160, 92, 'arrow hot')],
    [['De camera telt alleen wat plotseling oplicht.', 'The camera only counts what suddenly lights up.'],
      box(20, 30, 80, 60, 'paper', 4) + box(140, 30, 80, 60, 'paper', 4) + line('M176 40L166 60H178L168 82', 'hot') + tx(60, 104, L('vorige', 'before'), 'mid tiny') + tx(180, 104, L('nu', 'now'), 'mid tiny')],
  ],
  'ruimte-de-aarde-opmeten': [
    [['Twee radarbeelden: de golf schuift als de grond zakt.', 'Two radar images: the wave shifts when the ground sinks.'],
      wave(20, 40, 200, 10, 5) + wave(20, 84, 200, 10, 5, 'hot') + line('M20 104H220', 'w fine')],
    [['De voorste satelliet wordt naar een berg toe getrokken.', 'The front satellite gets pulled towards a mountain.'],
      line('M10 104L90 104L120 70L150 104H230', 'w') + dot(80, 40, 'part', 6) + dot(150, 40, 'hot', 6) + line('M86 40H144', 'w fine') + arrow(150, 48, 132, 62, 'arrow hot')],
  ],
  'ruimte-ruimtepuin': [
    [['Twee banen komen te dicht bij elkaar: uitwijken.', 'Two orbits come too close: move aside.'],
      line('M10 80Q120 20 230 80', 'w') + line('M10 40Q120 100 230 40', 'w fine') + dot(120, 52, 'hot', 9) + arrow(120, 40, 120, 18)],
    [['Een opruimer grijpt een oude satelliet en duwt hem omlaag.', 'A cleaner grabs an old satellite and pushes it down.'],
      box(40, 40, 40, 30, 'paper', 3) + line('M80 55H118', 'w') + box(118, 42, 34, 26, 'chip', 3) + arrow(100, 80, 100, 110, 'arrow hot')],
  ],
  'ruimte-terug-door-de-dampkring': [
    [['Voor de capsule gloeit de lucht; naar boven komt het signaal er wel door.', 'In front of the capsule the air glows; upwards the signal gets through.'],
      line('M90 90Q120 50 150 90', 'hot') + box(106, 60, 28, 22, 'paper', 4) + arrow(120, 56, 160, 16) + dot(166, 12, 'part', 5)],
    [['Een scheef zwaartepunt geeft lift; door te draaien kies je de kant.', 'An off-centre balance point gives lift; by rolling you pick the side.'],
      '<circle cx="110" cy="60" r="30" class="paper"/>' + dot(118, 66, 'hot', 5) + arrow(110, 60, 150, 30) + arrow(30, 80, 70, 70)],
  ],
  'ruimte-reken-banen-uitrekenen': [
    [['Aarde, Maan en zon trekken allemaal aan de satelliet.', 'Earth, Moon and sun all pull at the satellite.'],
      dot(40, 60, 'hot', 16) + '<circle cx="140" cy="60" r="16" class="part"/>' + dot(200, 40, 'part', 6) + dot(170, 90, 'paper', 5) + line('M170 90L44 64M170 90L140 60M170 90L200 40', 'w fine')],
  ],
  'ruimte-reken-de-overstap-naar-mars': [
    [['Sneller kost brandstof bij vertrek en bij aankomst.', 'Faster costs fuel at departure and at arrival.'],
      dot(120, 60, 'hot', 8) + '<circle cx="120" cy="60" r="30" class="w fine"/>' + '<circle cx="120" cy="60" r="50" class="w fine"/>' + line('M90 60Q100 0 166 46', 'w') + line('M90 60Q96 20 150 16', 'arrow hot')],
  ],
  'ruimte-reken-een-zwak-signaal': [
    [['Extra bits zetten een fout bit weer terug.', 'Extra bits set a wrong bit back.'],
      ['1', '0', '0', '1'].map((s, i) => bit(20 + i * 22, 40, s, i === 2 ? 'code' : 'part')).join('') + ['0', '1'].map((s, i) => bit(116 + i * 22, 40, s, 'paper')).join('') + arrow(110, 80, 150, 80) + bit(160, 70, '1', 'code')],
  ],
  'ruimte-reken-het-snelheidsbudget': [
    [['Zacht duwen, maar jaren lang: veel snelheid per kilo.', 'Gentle push, but for years: lots of speed per kilo.'],
      bars([[L('raket', 'rocket'), 30, '3 km/s'], [L('ionen', 'ion'), 110, '30 km/s', 'hot']], 30, 40)],
  ],
  'ruimte-reken-stroom-ver-van-de-zon': [
    [['Elke 88 jaar de helft van de warmte.', 'Half the heat every 88 years.'],
      bars([[L('start', 'start'), 110, '100 %'], [L('88 jaar', '88 years'), 55, '50 %'], [L('176 jaar', '176 years'), 28, '25 %', 'hot']])],
  ],
};
