/**
 * Tekeningen bij de kijklessen (Nog dieper, Netwerk, AI, pc): één per uitlegkaart, en kleine tekeningen
 * bij de stappen van Maak het zelf. Zelfgetekende SVG in de stijl van de begrippen (term-art.ts),
 * met korte animaties die stil staan als het toestel minder beweging vraagt.
 * Onderschriften staan als [Nederlands, Engels], net als de lesteksten.
 */
import { LOOP, artFigure, artThumb, battery, flow, lamp, resistor, toggle, turns, tx, wire } from './term-art';
import { lang } from './i18n';
import './lesson-art.css';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const pin = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="5" class="pinhead"/>';
const graphite = (x1: number, x2: number, y: number, h: number): string => '<rect x="' + x1 + '" y="' + (y - h / 2) + '" width="' + (x2 - x1) + '" height="' + h + '" rx="' + Math.min(3, h / 2) + '" class="graphite"/>';
const paper = (x: number, y: number, w: number, h: number): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="paper"/>';

/** Twee schakelaars in een kring, achter elkaar (EN) of naast elkaar (OF), in één stand. */
function twoSwitches(parallel: boolean, a: boolean, b: boolean): string {
  const on = parallel ? a || b : a && b;
  const path = parallel ? 'M30 60V28H210V92H30Z M60 28V62H180V28' : LOOP;
  return wire(path) + (on ? flow(parallel ? (a ? LOOP : 'M30 60V28H60V62H180V28H210V92H30Z') : LOOP) : '') + battery(30, 60) + lamp(210, 60, on) +
    (parallel ? toggle(105, 28, a ? 'dicht' : 'open') + toggle(105, 62, b ? 'dicht' : 'open') + tx(115, 18, 'A', 'small') + tx(115, 80, 'B', 'small')
      : toggle(70, 28, a ? 'dicht' : 'open') + toggle(140, 28, b ? 'dicht' : 'open') + tx(80, 18, 'A', 'small') + tx(150, 18, 'B', 'small')) +
    '<g class="pins">' + (parallel ? pin(105, 28) + pin(135, 28) + pin(105, 62) + pin(135, 62) : pin(70, 28) + pin(100, 28) + pin(140, 28) + pin(170, 28)) + '</g>';
}
const fourStates = (parallel: boolean): string => turns([[false, false], [true, false], [false, true], [true, true]].map(([a, b]) => twoSwitches(parallel, a, b)));

/** Spijker met windingen; met field tekenen we de veldlijnen van de magneet erbij. */
function nail(x: number, y: number, len: number, turnsN: number, field = false, live = false): string {
  let coil = '';
  const step = (len - 30) / turnsN;
  for (let i = 0; i < turnsN; i++) coil += '<ellipse cx="' + (x + 20 + i * step) + '" cy="' + y + '" rx="3" ry="11" class="coil"/>';
  return (field ? '<ellipse cx="' + (x + len / 2) + '" cy="' + y + '" rx="' + (len / 2 + 18) + '" ry="34" class="field"/><ellipse cx="' + (x + len / 2) + '" cy="' + y + '" rx="' + (len / 2 + 6) + '" ry="22" class="field"/>' : '') +
    '<rect x="' + x + '" y="' + (y - 5) + '" width="' + len + '" height="10" rx="2" class="iron"/><rect x="' + (x - 4) + '" y="' + (y - 11) + '" width="5" height="22" rx="2" class="iron"/>' +
    '<path d="M' + (x + len) + ' ' + (y - 5) + 'l10 5-10 5z" class="iron"/>' + '<g class="' + (live ? 'coil-live' : '') + '">' + coil + '</g>';
}
/** Doorsnede van een stroomdeurtje met zwevende poort (EEPROM, flash). */
function floating(e: number, extra = ''): string {
  return '<rect x="30" y="74" width="180" height="34" rx="4" class="si"/>' + tx(120, 98, 'Si', 'mid small') +
    '<rect x="70" y="34" width="100" height="40" rx="4" class="oxide"/><rect x="82" y="50" width="76" height="12" rx="3" class="fgate"/><rect x="82" y="22" width="76" height="12" rx="3" class="cgate"/>' +
    Array.from({ length: e }, (_, i) => '<circle cx="' + (92 + i * 14) + '" cy="56" r="3.5" class="electron"/>').join('') + extra;
}
/** Een filter met latten: staand of liggend. */
const filter = (x: number, upright: boolean): string => '<rect x="' + x + '" y="20" width="26" height="80" rx="3" class="filter"/>' +
  (upright ? [0, 1, 2, 3].map((i) => '<path d="M' + (x + 5 + i * 5.5) + ' 24V96" class="slat"/>').join('') : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => '<path d="M' + (x + 3) + ' ' + (26 + i * 6) + 'H' + (x + 23) + '" class="slat"/>').join(''));

const DIEP: Record<string, Art[]> = {
  'diep-een-stroomrem-van-potlood': [
    [['Grafiet in de potloodpunt geleidt stroom, maar remt hem ook af.', 'The graphite in the pencil tip conducts current, but also slows it down.'],
      paper(20, 50, 170, 50) + graphite(40, 160, 75, 10) + flow('M40 75H160', 'thin') +
      '<g transform="rotate(-28 190 40)"><rect x="168" y="33" width="70" height="14" rx="2" class="pencil"/><path d="M168 33L150 40L168 47Z" class="wood"/><path d="M156 38L150 40L156 42Z" class="lead"/></g>'],
    [['Een lange dunne streep remt veel: zwak licht. Een korte dikke streep remt weinig: fel licht.', 'A long thin line brakes a lot: faint light. A short thick line brakes little: bright light.'],
      wire('M10 32H30M170 32H198') + graphite(30, 170, 32, 4) + lamp(210, 32, 'dim', 10) + tx(100, 18, L('lang en dun', 'long and thin'), 'mid small') +
      wire('M10 88H40M90 88H198') + graphite(40, 90, 88, 16) + lamp(210, 88, true, 10) + tx(65, 114, L('kort en dik', 'short and thick'), 'mid small')],
    [['Binnenin een stroomrem: een laagje koolstof met een spiraal erin gesneden.', 'Inside a brake: a layer of carbon with a spiral cut into it.'],
      wire('M6 60H40M200 60H234') + '<rect x="40" y="34" width="160" height="52" rx="14" class="part"/><rect x="56" y="42" width="128" height="36" rx="4" class="graphite"/>' +
      [0, 1, 2, 3, 4, 5, 6].map((i) => '<path d="M' + (66 + i * 17) + ' 42l10 36" class="cut"/>').join('') + tx(120, 110, L('langere spiraal = meer ohm', 'longer spiral = more ohms'), 'mid small')],
  ],
  'diep-een-schakelaar-van-een-paperclip': [
    [['Raakt de paperclip de andere punaise, dan is het rondje dicht en brandt het lampje.', 'When the paperclip touches the other pin, the loop is closed and the light is on.'],
      wire(LOOP) + '<g class="sync-flow">' + flow(LOOP) + '</g>' + battery(30, 60) + lamp(210, 60, 'blink') + toggle(105, 28, 'tik') + pin(105, 28) + pin(135, 28)],
    [['Achter elkaar: alleen als A én B dicht zijn, brandt het lampje. Dat is EN (AND).', 'In a row: the light only turns on when A and B are both closed. That is AND.'], fourStates(false)],
    [['Naast elkaar: één dichte schakelaar is genoeg. Dat is OF (OR).', 'Side by side: one closed switch is enough. That is OR.'], fourStates(true)],
  ],
  'diep-een-relais-van-een-spijker': [
    [['Stroom door de windingen maakt van de spijker een magneet.', 'Current through the windings turns the nail into a magnet.'],
      wire('M14 104H70V71M180 71V104H226') + flow('M14 104H70V71', 'thin') + nail(50, 60, 140, 10, true, true)],
    [['Kracht = windingen × stroom. Met veel windingen is weinig stroom genoeg.', 'Force = windings × current. With many windings, little current is enough.'],
      nail(20, 34, 90, 3) + tx(170, 38, '3 × ' + L('veel', 'a lot'), 'mid small') + nail(20, 88, 90, 12) + tx(170, 92, '12 × ' + L('weinig', 'little'), 'mid small')],
    [['De magneet trekt de paperclip naar beneden: zo zet stroom een ander rondje dicht. Dat is een relais.', 'The magnet pulls the paperclip down: that is how current closes another loop. That is a relay.'],
      wire('M20 40H90M120 40H195') + '<g class="sync-flow">' + flow('M20 40H195', 'thin') + '</g>' + lamp(210, 40, 'blink', 10) +
      '<path d="M90 40h30" class="w lever tik pull" style="transform-origin:90px 40px"/>' + pin(90, 40) + pin(120, 40) + nail(70, 92, 100, 8, false, true)],
  ],
  'diep-een-poort-van-relais': [
    [['De spoel is de ingang, het contact de uitgang. Stroom op de spoel zet het contact dicht.', 'The coil is the input, the contact the output. Current on the coil closes the contact.'],
      tx(40, 66, L('ingang', 'input'), 'small') + nail(30, 92, 90, 7, false, true) + '<path d="M150 40h30" class="w lever tik pull" style="transform-origin:150px 40px"/>' + pin(150, 40) + pin(180, 40) +
      wire('M120 40H150M180 40H200') + lamp(212, 40, 'blink', 9) + tx(180, 72, L('uitgang', 'output'), 'mid small')],
    [['Het rustcontact is dicht zonder stroom op de spoel. Stroom erop zet het lampje uit: NIET (NOT).', 'The resting contact is closed without current on the coil. Current on it turns the light off: NOT.'],
      turns([
        nail(30, 92, 90, 7) + '<path d="M150 40l30-12" class="w"/>' + pin(150, 40) + pin(180, 28) + wire('M180 28H200') + lamp(212, 28, true, 9) + tx(70, 66, '0', 'mid big') + tx(212, 60, '1', 'mid big one'),
        nail(30, 92, 90, 7, true) + '<path d="M150 40l30 12" class="w"/>' + pin(150, 40) + pin(180, 28) + wire('M180 28H200') + lamp(212, 28, false, 9) + tx(70, 66, '1', 'mid big one') + tx(212, 60, '0', 'mid big'),
      ])],
    [['De Z3 van Konrad Zuse (1941) rekende met ongeveer 2.600 relais.', 'Konrad Zuse’s Z3 (1941) calculated with about 2,600 relays.'],
      Array.from({ length: 36 }, (_, i) => '<rect x="' + (20 + (i % 12) * 17) + '" y="' + (14 + Math.floor(i / 12) * 26) + '" width="13" height="20" rx="2" class="relay' + (i % 5 === 2 ? ' click' : '') + '" style="animation-delay:' + (i % 7) * 0.3 + 's"/>').join('') +
      tx(120, 108, '1941 · 2.600 ' + L('relais', 'relays'), 'mid')],
  ],
  'diep-zo-maak-je-een-transistor': [
    [['Zand wordt in een oven van ruim 1.400 graden zuiver silicium.', 'In a furnace above 1,400 degrees, sand becomes pure silicon.'],
      [0, 1, 2, 3, 4, 5].map((r) => Array.from({ length: 7 - r }, (_, i) => '<circle cx="' + (22 + r * 5 + i * 10) + '" cy="' + (100 - r * 9) + '" r="4" class="sand"/>').join('')).join('') +
      '<path d="M98 66h36m-8-7 8 7-8 7" class="arrow"/>' + tx(116, 52, '1.400 °C', 'mid small') + '<rect x="150" y="22" width="44" height="80" rx="20" class="ingot"/>' + tx(172, 66, 'Si', 'mid')],
    [['Een snufje fosfor maakt silicium N (elektronen over), boor maakt het P (plekjes over).', 'A pinch of phosphorus makes silicon N (spare electrons), boron makes it P (spare holes).'],
      [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => { const x = 30 + c * 44, y = 22 + r * 38, k = r === 1 && c === 1 ? 'P' : r === 1 && c === 3 ? 'B' : 'Si';
        return (c < 4 ? '<path d="M' + (x + 10) + ' ' + y + 'H' + (x + 34) + '" class="bond"/>' : '') + (r < 2 ? '<path d="M' + x + ' ' + (y + 10) + 'V' + (y + 28) + '" class="bond"/>' : '') +
          '<circle cx="' + x + '" cy="' + y + '" r="10" class="atom' + (k !== 'Si' ? ' dope' : '') + '"/>' + tx(x, y + 4, k, 'mid tiny'); }).join('')).join('') +
      '<circle cx="90" cy="48" r="3.5" class="electron free"/><circle cx="162" cy="50" r="4" class="hole-dot"/>' + tx(74, 116, 'N', 'mid') + tx(162, 116, 'P', 'mid')],
    [['N, P en N tegen elkaar: een klein stroompje op de P-laag (basis) opent de weg.', 'N, P and N together: a small current into the P layer (base) opens the way.'],
      '<rect x="30" y="40" width="60" height="44" class="layer n"/><rect x="90" y="40" width="40" height="44" class="layer p"/><rect x="130" y="40" width="60" height="44" class="layer n"/>' +
      tx(60, 67, 'N', 'mid big') + tx(110, 67, 'P', 'mid big') + tx(160, 67, 'N', 'mid big') + wire('M10 62H30M190 62H230M110 40V14') + flow('M10 62H230') + flow('M110 14V40', 'thin') +
      tx(14, 54, 'C', 'small') + tx(118, 16, 'B', 'small') + tx(222, 54, 'E', 'small')],
    [['De eerste transistor (1947): germanium met twee gouden puntjes. Een fabriek werkt in superschone lucht.', 'The first transistor (1947): germanium with two gold points. A factory works in super-clean air.'],
      '<rect x="60" y="74" width="120" height="30" rx="3" class="ingot"/>' + tx(120, 94, 'Ge', 'mid small') + '<path d="M104 74L92 30H112ZM136 74L128 30H148Z" class="gold"/>' +
      tx(120, 16, '1947', 'mid')],
  ],
  'diep-zo-maak-je-een-chip': [
    [['Een plak silicium (wafer) met honderden chips naast elkaar.', 'A slice of silicon (wafer) with hundreds of chips side by side.'],
      '<circle cx="120" cy="60" r="52" class="wafer"/>' + Array.from({ length: 81 }, (_, i) => { const x = 80 + (i % 9) * 10 - 0, y = 20 + Math.floor(i / 9) * 10; return Math.hypot(x + 4 - 120, y + 4 - 60) < 46 ? '<rect x="' + (x - 5) + '" y="' + y + '" width="8" height="8" class="die' + (i === 40 ? ' hot' : '') + '"/>' : ''; }).join('')],
    [['Licht schijnt door een masker als een stempel: zo komt de tekening van één laag op de plak.', 'Light shines through a mask like a stamp: that puts the drawing of one layer onto the slice.'],
      '<rect x="100" y="4" width="40" height="12" rx="3" class="part"/>' + '<rect x="60" y="34" width="120" height="8" class="mask"/>' + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (68 + i * 24) + '" y="34" width="10" height="8" class="maskhole"/>').join('') +
      [0, 1, 2, 3, 4].map((i) => '<path d="M120 16L' + (73 + i * 24) + ' 34M' + (73 + i * 24) + ' 42V92" class="ray"/>').join('') +
      '<rect x="40" y="92" width="160" height="10" rx="3" class="wafer"/>' + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (68 + i * 24) + '" y="92" width="10" height="4" class="die hot"/>').join('') + tx(204, 40, L('masker', 'mask'), 'small')],
    [['Laag op laag: eerst de stroomdeurtjes, daarna koperen draadjes ertussen.', 'Layer on layer: first the valves, then copper wires between them.'],
      ['si', 'oxide', 'copper', 'oxide', 'copper', 'oxide', 'copper'].map((k, i) => '<rect x="' + (30 + i * 4) + '" y="' + (98 - i * 12) + '" width="' + (180 - i * 8) + '" height="10" rx="2" class="layer-' + k + '"/>').join('') +
      tx(120, 14, L('honderden stappen', 'hundreds of steps'), 'mid small')],
  ],
  'diep-zo-werkt-een-lettervenster': [
    [['Twee filters dwars op elkaar laten geen licht door: het puntje is zwart.', 'Two filters crossed at right angles let no light through: the dot is black.'],
      '<path d="M4 60q8-16 16 0t16 0t16 0" class="wave"/>' + filter(56, true) + '<path d="M84 44V76M92 44V76" class="wave"/><path d="M84 60H124" class="wave"/>' + filter(126, false) +
      '<rect x="182" y="40" width="40" height="40" rx="4" class="pixel off"/>'],
    [['Vloeibaar kristal draait het licht een kwartslag mee: het komt toch door. Het puntje is licht.', 'Liquid crystal turns the light a quarter turn: it gets through after all. The dot is light.'],
      filter(20, true) + [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (66 + i * 14) + ' 60l0 -14" class="rod" style="transform:rotate(' + i * 18 + 'deg);transform-box:fill-box;transform-origin:center bottom"/>').join('') +
      filter(150, false) + '<rect x="192" y="40" width="40" height="40" rx="4" class="pixel on"/>'],
    [['Spanning zet de staafjes rechtop: het licht draait niet meer en het puntje wordt donker.', 'Voltage stands the rods upright: the light no longer turns and the dot goes dark.'],
      filter(20, true) + [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (66 + i * 14) + ' 66V46" class="rod"/>').join('') + tx(105, 100, '5 V', 'mid small plus') +
      filter(150, false) + '<rect x="192" y="40" width="40" height="40" rx="4" class="pixel off"/>'],
    [['Achter het glas zet een chip (HD44780) voor elke letter de juiste puntjes onder spanning.', 'Behind the glass a block (HD44780) puts voltage on the right dots for each letter.'],
      '<rect x="20" y="16" width="200" height="56" rx="6" class="lcd"/>' + tx(36, 50, 'SCHAKEL', 'lcdtx') + '<rect x="80" y="86" width="80" height="26" rx="3" class="chip"/>' + tx(120, 104, 'HD44780', 'mid tiny chiptx') + wire('M120 72V86')],
  ],
  'diep-zo-onthoudt-een-eeprom': [
    [['Elk vakje is een stroomdeurtje met een extra plaatje: de zwevende poort, helemaal ingepakt.', 'Every box is a valve with an extra plate: the floating gate, fully wrapped up.'],
      floating(0, tx(200, 30, L('knop', 'gate'), 'small') + tx(200, 58, L('zwevend', 'floating'), 'small'))],
    [['Schrijven: een hoge spanning duwt elektronen door het dunne laagje op de zwevende poort.', 'Writing: a high voltage pushes electrons through the thin layer onto the floating gate.'],
      floating(0, '<path d="M120 74V56" class="flow tunnel"/>' + tx(200, 30, '12 V', 'small plus'))],
    [['Lezen: elektronen op de poort houden het deurtje dicht (0). Een lege poort laat het open (1).', 'Reading: electrons on the gate keep the valve closed (0). An empty gate lets it open (1).'],
      turns([floating(5, tx(222, 96, '0', 'mid big')), floating(0, flow('M30 90H210', 'thin') + tx(222, 96, '1', 'mid big one'))])],
    [['Je usb-stick en de opslag in je telefoon (flash) werken precies zo.', 'Your USB stick and the storage in your phone (flash) work exactly like this.'],
      '<rect x="40" y="40" width="120" height="44" rx="10" class="part"/><rect x="160" y="48" width="40" height="28" rx="2" class="usb"/>' + '<rect x="70" y="50" width="50" height="24" rx="2" class="chip"/>' + tx(95, 66, 'flash', 'mid tiny chiptx')],
  ],
};

/** Kleine tekeningen bij de stappen van Maak het zelf. */
const MAKE: Record<string, string[]> = {
  'diep-een-stroomrem-van-potlood': [
    paper(40, 20, 160, 80) + graphite(70, 170, 60, 20) + tx(120, 40, '1 × 5 cm', 'mid small') + tx(120, 96, '5×', 'mid small'),
    '<rect x="30" y="30" width="180" height="70" rx="6" class="board"/>' + '<path d="M40 40H200" class="rail-line plusrail"/><path d="M40 90H200" class="rail-line minrail"/>' + lamp(110, 64, false, 10) + wire('M110 75V90M110 53V40') + wire('M150 64H230') + tx(200, 58, L('naar papier', 'to paper'), 'mid tiny'),
    paper(20, 30, 200, 60) + graphite(50, 190, 60, 18) + wire('M50 60V14H10M190 60V14H230') + '<circle cx="50" cy="60" r="4" class="dot"/><circle cx="190" cy="60" r="4" class="dot"/>' + lamp(225, 30, 'dim', 8),
    paper(20, 30, 200, 60) + graphite(50, 190, 60, 18) + wire('M50 60V14H10M120 60V14H230') + '<circle cx="50" cy="60" r="4" class="dot"/><circle cx="120" cy="60" r="4" class="dot"/>' + '<path d="M180 76H130m8-6-8 6 8 6" class="arrow"/>' + lamp(225, 30, true, 8),
  ],
  'diep-een-schakelaar-van-een-paperclip': [
    '<rect x="20" y="20" width="200" height="80" rx="4" class="cardboard"/>' + toggle(50, 60, 'open') + pin(50, 60) + pin(80, 60) + toggle(140, 60, 'open') + pin(140, 60) + pin(170, 60) + tx(65, 90, 'A', 'mid small') + tx(155, 90, 'B', 'mid small'),
    pin(120, 60) + '<path d="M120 60m-12 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0" class="w wrap"/>' + wire('M132 60H220'),
    twoSwitches(false, true, true),
    twoSwitches(true, true, false),
  ],
  'diep-een-relais-van-een-spijker': [
    nail(40, 60, 150, 14) + wire('M60 60q-20 30-50 30M176 60q20 30 50 30') + tx(30, 112, '15 cm', 'small') + tx(204, 112, '15 cm', 'small'),
    wire('M20 60H150') + '<path d="M150 60H210" class="copper"/>' + tx(180, 46, L('lak eraf', 'remove coating'), 'mid small') + tx(180, 84, '1 cm', 'mid small'),
    wire('M30 60V28H180M30 60V92H210') + battery(30, 60) + toggle(80, 28, 'tik') + nail(150, 92, 60, 6, false, true) + '<rect x="150" y="62" width="40" height="8" rx="4" class="clip"/>',
    wire('M20 40H90M120 40H195') + lamp(210, 40, true, 10) + '<path d="M90 40l30 8" class="w"/>' + pin(90, 40) + pin(120, 48) + nail(70, 92, 100, 8, true, true),
  ],
};

/** De tekening bij uitlegkaart n van een kijkles, met onderschrift. Leeg als er geen is. */
export function lessonArt(slug: string, n: number): string {
  const a = DIEP[slug]?.[n];
  return a ? artFigure(lang === 'en' ? a[0][1] : a[0][0], a[1]) : '';
}
/** De kleine tekening bij stap n van Maak het zelf. */
export const makeArt = (slug: string, n: number): string => (MAKE[slug]?.[n] ? artThumb(MAKE[slug][n]) : '');
/** Voor de tests: welke lessen en kaarten een tekening hebben. */
export const lessonArtKeys = (): { slug: string; cards: number; make: number }[] =>
  [...new Set([...Object.keys(DIEP), ...Object.keys(MAKE)])].map((slug) => ({ slug, cards: DIEP[slug]?.length ?? 0, make: MAKE[slug]?.length ?? 0 }));
