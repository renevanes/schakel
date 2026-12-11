/**
 * Tekeningen bij de kijklessen (Nog dieper, Netwerk, AI, pc): één per uitlegkaart, en kleine tekeningen
 * bij de stappen van Maak het zelf. Zelfgetekende SVG in de stijl van de begrippen (term-art.ts),
 * met korte animaties die stil staan als het toestel minder beweging vraagt.
 * Onderschriften staan als [Nederlands, Engels], net als de lesteksten.
 */
import { LOOP, artFigure, artThumb, battery, flow, lamp, termSvg, toggle, turns, tx, wire } from './term-art';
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

/* ---------- Netwerk en veiligheid ---------- */
const globe = (x: number, y: number, r = 16): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="globe"/><path d="M' + (x - r) + ' ' + y + 'H' + (x + r) + 'M' + x + ' ' + (y - r) + 'q' + (-r * 0.9) + ' ' + r + ' 0 ' + 2 * r + 'q' + r * 0.9 + ' ' + -r + ' 0 ' + -2 * r + '" class="w fine"/>';
const device = (x: number, y: number, label: string): string => '<rect x="' + (x - 22) + '" y="' + (y - 14) + '" width="44" height="28" rx="3" class="screen"/><path d="M' + (x - 28) + ' ' + (y + 17) + 'h56" class="w"/>' + tx(x, y + 32, label, 'mid tiny');
const bubble = (x: number, y: number, w: number, h: number, cls = ''): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" class="bubble ' + cls + '"/><path d="M' + (x + 14) + ' ' + (y + h) + 'l-4 10 14-10" class="bubble ' + cls + '"/>';
const lock = (x: number, y: number, open = false): string => '<path d="M' + (x - 8) + ' ' + y + 'v-8a8 8 0 0 1 16 0' + (open ? 'v-4' : 'v8') + '" class="w"/><rect x="' + (x - 12) + '" y="' + y + '" width="24" height="18" rx="3" class="lockbody"/>';
const packet = (x: number, y: number, n: string, cls = ''): string => '<rect x="' + (x - 11) + '" y="' + (y - 9) + '" width="22" height="18" rx="3" class="packet ' + cls + '"/>' + tx(x, y + 4, n, 'mid tiny');
const NET: Record<string, Art[]> = {
  'net-bits-over-een-draad': [
    [['In de computer gaan bits over acht draadjes tegelijk. Naar ver weg is er maar één draad.', 'Inside the computer bits travel over eight wires at once. Far away there is only one wire.'],
      '<rect x="14" y="18" width="40" height="84" rx="4" class="chip"/>' + Array.from({ length: 8 }, (_, i) => wire('M54 ' + (24 + i * 10) + 'H96', i % 3 ? '' : 'hot')).join('') +
      '<path d="M110 60h18m-6-6 6 6-6 6" class="arrow"/>' + wire('M140 60H196') + flow('M140 60H196', 'thin') + globe(214, 60)],
    [['Bits na elkaar over één draad. Bij elke tik leest de ontvanger één bit.', 'Bits one after another over one wire. On every tick the receiver reads one bit.'],
      tx(6, 30, L('tik', 'tick'), 'small') + '<clipPath id="ta-clip-tik"><rect x="40" y="10" width="196" height="30"/></clipPath><g clip-path="url(#ta-clip-tik)"><g class="scroll">' + wire('M40 34' + 'H50V18H64V34H78'.repeat(1) + 'V18H92V34H106V18H120V34H134V18H148V34H162V18H176V34H190V18H204V34H218V18H232V34H246V18H260V34H274') + '</g></g>' +
      tx(6, 86, 'data', 'small') + wire('M40 92V62H68V92H96V62H152V92H180V62H208V92H236') + ['1', '0', '1', '1', '0', '1', '0'].map((b, i) => tx(54 + i * 28, 112, b, 'mid small' + (b === '1' ? ' one' : ''))).join('')],
    [['Wifi en glasvezel sturen honderden miljoenen bits per seconde, maar nog steeds na elkaar.', 'Wi-Fi and fibre send hundreds of millions of bits per second, but still one after another.'],
      '<path d="M10 70C70 20 150 110 230 50" class="fiber"/>' + '<path d="M10 70C70 20 150 110 230 50" class="flow fast"/>' + tx(120, 112, '100.000.000+ bits/s', 'mid small')],
  ],
  'net-pakketjes': [
    [['Een foto wordt in pakketjes geknipt, elk met een adres en een volgnummer.', 'A photo is cut into packets, each with an address and a sequence number.'],
      '<rect x="14" y="24" width="80" height="64" rx="4" class="photo"/><path d="M14 88l26-34 18 22 12-14 24 26z" class="mountain"/><path d="M54 24V88M14 56H94" class="cutline"/>' +
      '<path d="M104 56h18m-6-6 6 6-6 6" class="arrow"/>' + ['1', '2', '3', '4'].map((n, i) => packet(150 + (i % 2) * 44, 40 + Math.floor(i / 2) * 34, n)).join('') + tx(172, 108, L('adres + nummer', 'address + number'), 'mid tiny')],
    [['Pakketjes nemen elk hun eigen weg en komen soms door elkaar aan. De ontvanger zet ze op volgorde.', 'Packets each take their own route and sometimes arrive mixed up. The receiver puts them in order.'],
      [[20, 60], [80, 24], [80, 96], [140, 40], [140, 84], [210, 60]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="7" class="node"/>').join('') +
      wire('M20 60L80 24L140 40L210 60M20 60L80 96L140 84L210 60M80 24L80 96M140 40L140 84', 'fine') +
      '<g class="hop a">' + packet(50, 42, '1') + '</g><g class="hop b">' + packet(110, 90, '2') + '</g><g class="hop c">' + packet(176, 50, '3') + '</g>' + tx(210, 92, '3 1 2', 'mid small')],
    [['Mist er een nummer, dan vraagt de ontvanger dat pakketje opnieuw. Zo komt de foto altijd heel aan.', 'If a number is missing, the receiver asks for that packet again. That is how the photo always arrives whole.'],
      turns([packet(40, 40, '1') + packet(80, 40, '2') + '<rect x="109" y="31" width="22" height="18" rx="3" class="packet missing"/>' + packet(160, 40, '4') + bubble(80, 70, 80, 26) + tx(120, 88, L('nr. 3?', 'no. 3?'), 'mid small'),
        packet(40, 40, '1') + packet(80, 40, '2') + packet(120, 40, '3', 'new') + packet(160, 40, '4') + tx(120, 92, '✓', 'mid ok')])],
  ],
  'net-adressen': [
    [['Elk apparaat in een netwerk heeft een eigen adres: het IP-adres.', 'Every device in a network has its own address: the IP address.'],
      device(50, 46, '192.168.1.23') + device(130, 46, '192.168.1.24') + '<rect x="190" y="26" width="26" height="42" rx="5" class="screen"/>' + tx(203, 90, '192.168.1.25', 'mid tiny')],
    [['De router kent de adressen in huis. Al het andere stuurt hij naar internet.', 'The router knows the addresses at home. Everything else it sends to the internet.'],
      '<path d="M10 60L70 20L130 60V110H10Z" class="house"/>' + '<rect x="50" y="70" width="40" height="18" rx="3" class="router"/><path d="M58 70V58M82 70V58" class="w"/>' +
      wire('M50 79H24M90 79H116') + '<circle cx="22" cy="79" r="4" class="dot"/><circle cx="118" cy="79" r="4" class="dot"/>' + wire('M90 74L170 50') + flow('M90 74L170 50', 'thin') + globe(196, 46, 20) + tx(196, 84, 'internet', 'mid small')],
    [['Je typt een naam. Het telefoonboek van internet (DNS) zoekt het nummer erbij.', 'You type a name. The phone book of the internet (DNS) looks up the number.'],
      '<rect x="12" y="44" width="78" height="28" rx="14" class="bubble"/>' + tx(51, 62, 'schakel.nl', 'mid tiny') + '<path d="M96 58h16m-6-6 6 6-6 6" class="arrow"/>' +
      '<rect x="116" y="30" width="40" height="56" rx="3" class="book"/>' + tx(136, 62, 'DNS', 'mid tiny chiptx') + '<path d="M162 58h16m-6-6 6 6-6 6" class="arrow"/>' + tx(208, 62, '203.0.113.7', 'mid tiny')],
  ],
  'net-wachtwoorden': [
    [['Een computer probeert gewoon alle wachtwoorden: tien miljard per seconde.', 'A computer simply tries every password: ten billion per second.'],
      lock(60, 56) + turns(['aaaa', 'aaab', 'aaac', 'kat1'].map((w, i) => tx(150, 56, w, 'mid big' + (i === 3 ? ' bad' : ''))), 4) + tx(120, 108, '10.000.000.000 / s', 'mid small')],
    [['Elke letter extra maakt het aantal mogelijkheden veel groter. Lang wint.', 'Every extra letter makes the number of possibilities much bigger. Length wins.'],
      tx(10, 30, 'Kat!2', 'small') + '<rect x="90" y="20" width="24" height="14" rx="3" class="bar weak"/>' + tx(124, 31, L('seconden', 'seconds'), 'tiny') +
      tx(10, 76, 'paard-boom-fiets-wolk', 'tiny') + '<rect x="10" y="84" width="220" height="14" rx="3" class="bar strong"/>' + tx(120, 116, L('miljoenen jaren', 'millions of years'), 'mid tiny')],
    [['Overal een ander wachtwoord, en waar het kan een tweede stap met een code.', 'A different password everywhere, and where possible a second step with a code.'],
      [0, 1, 2].map((i) => '<rect x="' + (14 + i * 52) + '" y="30" width="42" height="34" rx="4" class="screen"/>' + '<circle cx="' + (35 + i * 52) + '" cy="80" r="6" class="key k' + i + '"/><path d="M' + (41 + i * 52) + ' 80h12v6" class="w key-line k' + i + '"/>').join('') +
      '<rect x="176" y="24" width="40" height="70" rx="6" class="screen"/>' + tx(196, 64, '482 913', 'mid tiny one')],
  ],
  'net-versleutelen': [
    [['Schuif elke letter drie plekken op: A wordt D. De sleutel is het getal 3.', 'Shift every letter three places: A becomes D. The key is the number 3.'],
      'ABCDEFGH'.split('').map((c, i) => tx(24 + i * 26, 34, c, 'mid')).join('') + 'DEFGHIJK'.split('').map((c, i) => tx(24 + i * 26, 94, c, 'mid one')).join('') +
      [0, 1, 2].map((i) => '<path d="M' + (24 + i * 26) + ' 42V76m-5-6 5 6 5-6" class="arrow"/>').join('') + tx(200, 64, '+3', 'mid big')],
    [['25 sleutels probeert een computer zo. Een sleutel van 256 bits heeft meer mogelijkheden dan er atomen zijn.', 'A computer tries 25 keys in no time. A 256-bit key has more possibilities than there are atoms.'],
      Array.from({ length: 25 }, (_, i) => '<rect x="' + (12 + (i % 13) * 9) + '" y="' + (30 + Math.floor(i / 13) * 14) + '" width="6" height="10" rx="1" class="die"/>').join('') + tx(66, 82, '25', 'mid') +
      tx(186, 56, '2²⁵⁶', 'mid big one') + tx(186, 82, '10⁷⁷', 'mid small')],
    [['Het slotje (https): onderweg kan niemand meelezen. Of de website te vertrouwen is, zegt het niet.', 'The padlock (https): nobody can read along on the way. It says nothing about whether the website can be trusted.'],
      '<rect x="20" y="10" width="200" height="22" rx="11" class="bubble"/>' + lock(38, 16) + tx(56, 26, 'https://…', 'small') +
      device(40, 78, '') + '<rect x="170" y="56" width="50" height="50" rx="4" class="screen"/>' + '<path d="M68 76H164" class="tunnel"/>' + tx(116, 70, 'x7#q@', 'mid tiny')],
  ],
  'net-echt-of-nep': [
    [['Een nepbericht (phishing) probeert jóu je wachtwoord of geld te laten geven.', 'A fake message (phishing) tries to get you to hand over your password or money.'],
      '<rect x="40" y="8" width="70" height="106" rx="10" class="screen"/>' + bubble(48, 26, 54, 34) + tx(75, 46, L('Klik!', 'Click!'), 'mid tiny') +
      '<path d="M170 10V70a16 16 0 0 1-32 0v-6" class="hook"/><path d="M138 64l-6 8M138 64l6 6" class="hook"/>'],
    [['Kenmerken: haast, geld, een inloglink, een nieuw nummer. Een bank vraagt nooit je pincode.', 'Signs: urgency, money, a login link, a new number. A bank never asks for your PIN.'],
      bubble(14, 12, 212, 80) + tx(28, 36, L('Binnen 1 uur betalen!', 'Pay within 1 hour!'), 'small') + tx(28, 58, L('€ 49,95 via deze link:', '€ 49.95 via this link:'), 'small') + tx(28, 80, 'bank-1ogin.xyz', 'small') +
      '<path d="M28 40H122M28 84H128" class="redflag"/><circle cx="214" cy="20" r="10" class="warn"/>' + tx(214, 25, '!', 'mid small chiptx')],
    [['Twijfel je? Klik niet. Ga zelf naar de app, of bel het nummer dat je al had.', 'In doubt? Don’t click. Go to the app yourself, or call the number you already had.'],
      '<circle cx="60" cy="56" r="32" class="stop"/>' + tx(60, 62, 'STOP', 'mid small chiptx') + '<path d="M104 56h30m-8-7 8 7-8 7" class="arrow"/>' +
      '<rect x="150" y="18" width="56" height="88" rx="10" class="screen"/><rect x="164" y="40" width="28" height="28" rx="6" class="appicon"/>'],
  ],
};

/* ---------- Van opdracht tot AI ---------- */
const codeLines = (x: number, y: number, lines: string[], cls = ''): string => '<rect x="' + x + '" y="' + y + '" width="' + (Math.max(...lines.map((l) => l.length)) * 7 + 16) + '" height="' + (lines.length * 15 + 10) + '" rx="5" class="code ' + cls + '"/>' + lines.map((l, i) => tx(x + 8, y + 18 + i * 15, l, 'tiny codetx')).join('');
const layers = (cols: number[], x0 = 30, w = 180): string => {
  const pos = cols.map((n, c) => Array.from({ length: n }, (_, i) => [x0 + (c * w) / (cols.length - 1), 60 + (i - (n - 1) / 2) * 20] as const));
  let s = '';
  for (let c = 0; c < pos.length - 1; c++) for (const a of pos[c]) for (const b of pos[c + 1]) s += '<path d="M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1] + '" class="synapse"/>';
  return s + pos.flat().map(([x, y], i) => '<circle cx="' + x + '" cy="' + y + '" r="7" class="neuron' + (i % 3 === 1 ? ' fire' : '') + '" style="animation-delay:' + (i % 4) * 0.4 + 's"/>').join('');
};
const AI: Record<string, Art[]> = {
  'ai-van-woorden-naar-getallen': [
    [['Je computer kent alleen getallen. Duizenden regels zo typen kan niemand foutloos.', 'Your computer only knows numbers. Nobody can type thousands of lines like that without mistakes.'],
      codeLines(20, 14, ['24  8', '17  3', '40  0', '24  9', '11  2']) + tx(170, 70, '?', 'mid big bad')],
    [['Een compiler vertaalt woorden naar opdrachtgetallen en kiest de plekken in het geheugen.', 'A compiler translates words into instruction numbers and picks the places in memory.'],
      codeLines(4, 40, [L('toon 30 + 12', 'show 30 + 12')]) + '<path d="M108 56h12" class="arrow"/>' + '<rect x="122" y="38" width="44" height="36" rx="5" class="chip"/>' + tx(144, 60, 'comp.', 'mid tiny chiptx') +
      '<path d="M168 56h8" class="arrow"/>' + codeLines(178, 26, ['24 30', '11 12', '40 0'])],
    [['Python, JavaScript of blokken: uiteindelijk wordt alles opdrachtgetallen voor de processor.', 'Python, JavaScript or blocks: in the end everything becomes instruction numbers for the processor.'],
      ['Python', 'JS', L('blokken', 'blocks')].map((n, i) => '<rect x="14" y="' + (14 + i * 34) + '" width="70" height="26" rx="5" class="code"/>' + tx(49, 31 + i * 34, n, 'mid tiny codetx') + '<path d="M84 ' + (27 + i * 34) + 'L150 60" class="arrow"/>').join('') +
      '<rect x="150" y="34" width="70" height="52" rx="4" class="chip"/>' + tx(185, 64, 'CPU', 'mid small chiptx')],
  ],
  'ai-het-besturingssysteem': [
    [['Je laptop lijkt honderd dingen tegelijk te doen, maar elke kern doet er maar één tegelijk.', 'Your laptop seems to do a hundred things at once, but each core only does one at a time.'],
      '<rect x="96" y="40" width="48" height="40" rx="4" class="chip"/>' + tx(120, 64, '1', 'mid chiptx') +
      [[30, 22], [30, 98], [200, 22], [200, 98], [120, 108], [120, 12]].map(([x, y], i) => '<rect x="' + (x - 18) + '" y="' + (y - 10) + '" width="36" height="20" rx="3" class="app a' + i + '"/>').join('')],
    [['Het besturingssysteem verdeelt de beurten: elk programma een paar duizendste seconde.', 'The operating system hands out turns: each program gets a few thousandths of a second.'],
      Array.from({ length: 12 }, (_, i) => '<rect x="' + (12 + i * 18) + '" y="44" width="18" height="30" class="app a' + (i % 4) + '"/>').join('') + '<path d="M12 36V82" class="cursor"/>' + tx(120, 104, L('tijd →', 'time →'), 'mid small')],
    [['Bij elke wissel bewaart de processor waar hij was, net als jouw programmateller.', 'At every switch the processor saves where it was, just like your program counter.'],
      '<rect x="20" y="30" width="60" height="60" rx="5" class="app a0"/>' + tx(50, 64, L('plek 5', 'place 5'), 'mid tiny') + '<path d="M86 50h60" class="arrow"/><path d="M146 74h-60" class="arrow"/>' +
      '<rect x="156" y="30" width="60" height="60" rx="5" class="app a1"/>' + tx(186, 64, L('plek 2', 'place 2'), 'mid tiny') + tx(116, 106, L('bewaren · terugzetten', 'save · restore'), 'mid tiny')],
  ],
  'ai-een-neuron': [
    [['Een neuron telt hoeveel ingangen aan staan en zegt ja als het genoeg is: de drempel.', 'A neuron counts how many inputs are on and says yes when it is enough: the threshold.'], termSvg('neuron')],
    [['Elke ingang heeft een gewicht: 2 telt dubbel, 0 telt niet, −1 trekt eraf.', 'Every input has a weight: 2 counts double, 0 does not count, −1 subtracts.'],
      [['1', '×2'], ['1', '×0'], ['1', '×−1']].map(([v, w], i) => wire('M24 ' + (24 + i * 36) + 'L108 60', 'hot') + tx(10, 28 + i * 36, v, 'small one') + tx(60, 26 + i * 30, w, 'small')).join('') +
      '<circle cx="130" cy="60" r="22" class="part"/>' + tx(130, 66, 'Σ', 'mid big') + tx(130, 104, '2 + 0 − 1 = 1', 'mid small')],
    [['Een AI is miljarden van deze rekensommetjes, in lagen achter elkaar.', 'An AI is billions of these little sums, in layers one after another.'], layers([3, 5, 5, 2])],
  ],
  'ai-leren-van-voorbeelden': [
    [['Miljarden gewichten stel je niet met de hand in. Het neuron leert ze van voorbeelden.', 'You cannot set billions of weights by hand. The neuron learns them from examples.'],
      Array.from({ length: 24 }, (_, i) => { const x = 24 + (i % 8) * 27, y = 26 + Math.floor(i / 8) * 34; return '<circle cx="' + x + '" cy="' + y + '" r="10" class="dial"/><path d="M' + x + ' ' + y + 'l' + Math.round(7 * Math.cos(i)) + ' ' + Math.round(-7 * Math.abs(Math.sin(i))) + '" class="w"/>'; }).join('')],
    [['Fout? Dan schuift het neuron de gewichten een stapje. Zo wordt het steeds beter.', 'Wrong? Then the neuron shifts the weights a step. That is how it keeps getting better.'],
      [30, 46, 62, 74, 82, 86].map((h, i) => '<rect x="' + (24 + i * 34) + '" y="' + (100 - h) + '" width="22" height="' + h + '" rx="3" class="bar strong grow" style="animation-delay:' + i * 0.3 + 's"/>').join('') + tx(120, 116, L('stapje voor stapje', 'step by step'), 'mid tiny')],
    [['Een AI is zo goed als zijn voorbeelden. Eenzijdige voorbeelden geven een eenzijdige AI.', 'An AI is as good as its examples. One-sided examples make a one-sided AI.'],
      Array.from({ length: 10 }, (_, i) => '<rect x="' + (16 + (i % 5) * 30) + '" y="' + (26 + Math.floor(i / 5) * 40) + '" width="24" height="30" rx="3" class="card-ex' + (i < 9 ? ' same' : '') + '"/>').join('') + tx(200, 64, '9 : 1', 'mid small bad')],
  ],
  'ai-een-taalmodel': [
    [['Een chatbot rekent bij elk woord uit welk woord waarschijnlijk volgt, en kiest er een.', 'At every word a chatbot works out which word probably comes next, and picks one.'],
      tx(10, 22, L('De kat zit op de …', 'The cat sits on the …'), 'small') +
      [[L('mat', 'mat'), 120], [L('bank', 'sofa'), 60], [L('maan', 'moon'), 10]].map(([w, n], i) => tx(14, 54 + i * 24, String(w), 'small') + '<rect x="70" y="' + (43 + i * 24) + '" width="' + n + '" height="14" rx="3" class="bar strong"/>').join('')],
    [['Hij heeft heel veel tekst gelezen en geteld wat vaak na elkaar komt.', 'It has read a huge amount of text and counted what often comes after what.'],
      [0, 1, 2, 3, 4].map((i) => '<rect x="' + (30 + i * 6) + '" y="' + (96 - i * 16) + '" width="90" height="14" rx="2" class="book b' + (i % 3) + '"/>').join('') + '<path d="M140 56h24m-6-6 6 6-6 6" class="arrow"/>' + tx(196, 50, 'kat → zit', 'mid tiny') + tx(196, 70, 'zit → op', 'mid tiny')],
    [['Klinkt zeker is nog niet waar. Controleren blijft jouw werk.', 'Sounding sure is not the same as true. Checking stays your job.'],
      bubble(14, 18, 130, 44) + tx(79, 44, L('Zeker weten!', 'Definitely!'), 'mid small') + '<circle cx="186" cy="56" r="20" class="lens-ring"/><path d="M200 70l18 18" class="w thick"/>' + tx(79, 100, '✗', 'mid bad')],
  ],
  'ai-ai-laat-programmeren': [
    [['Je vraagt in gewone woorden wat je wilt. De AI schrijft de code.', 'You ask in plain words what you want. The AI writes the code.'],
      bubble(8, 20, 100, 36) + tx(58, 42, L('Laat het knipperen', 'Make it blink'), 'mid tiny') + '<path d="M112 56h16m-6-6 6 6-6 6" class="arrow"/>' + codeLines(134, 26, ['aan  1', 'wacht', 'uit  1', 'terug'])],
    [['Code van een AI ziet er goed uit, maar test hem altijd eerst.', 'Code from an AI looks good, but always test it first.'],
      codeLines(10, 24, ['tel  +1', 'tel  −1']) + '<path d="M28 48H86" class="redflag"/>' + '<path d="M112 46l20 12-20 12z" class="playbtn"/>' + turns([lamp(190, 56, false, 14) + tx(190, 100, '✗', 'mid bad'), lamp(190, 56, true, 14) + tx(190, 100, '✓', 'mid ok')])],
    [['Je hoeft code niet zelf te schrijven, wel te snappen: opdracht, plek, getal.', 'You don’t have to write code yourself, but you do need to understand it: instruction, place, number.'],
      codeLines(40, 30, ['LAAD  8  12']) + tx(62, 88, L('opdracht', 'instruction'), 'mid tiny') + tx(112, 88, L('plek', 'place'), 'mid tiny') + tx(140, 88, L('getal', 'number'), 'mid tiny') + '<path d="M62 76V60M112 76V60M140 76V60" class="arrow"/>'],
  ],
  'ai-slim-en-veilig': [
    [['AI is goed in samenvatten, ideeën bedenken, code schrijven en foto’s beschrijven.', 'AI is good at summarising, coming up with ideas, writing code and describing photos.'],
      ['≡', '✦', '&lt;/&gt;', '▣'].map((c, i) => '<rect x="' + (14 + i * 56) + '" y="30" width="44" height="44" rx="8" class="appicon"/>' + tx(36 + i * 56, 58, c, 'mid chiptx') + tx(36 + i * 56, 96, '✓', 'mid ok')).join('')],
    [['Bij feiten, rekenwerk, nieuws of advies: controleer het bij een tweede bron.', 'With facts, sums, news or advice: check it with a second source.'],
      ['12 × 13', L('nieuws', 'news'), L('advies', 'advice')].map((c, i) => '<rect x="' + (12 + i * 62) + '" y="30" width="54" height="40" rx="6" class="bubble"/>' + tx(39 + i * 62, 55, c, 'mid tiny') + '<circle cx="' + (60 + i * 62) + '" cy="30" r="8" class="warn"/>' + tx(60 + i * 62, 34, '!', 'mid tiny chiptx')).join('') + tx(210, 56, L('2e bron', '2nd source'), 'mid tiny')],
    [['Deel geen wachtwoorden, adressen of dingen die alleen van jou of anderen zijn.', 'Don’t share passwords, addresses or things that belong only to you or others.'],
      bubble(120, 20, 104, 60) + ['••••••', L('Dorpsstraat 1', 'High Street 1')].map((c, i) => tx(16, 40 + i * 30, c, 'small') + '<path d="M12 ' + (36 + i * 30) + 'H108" class="redflag"/>').join('') + tx(172, 54, L('chat', 'chat'), 'mid small')],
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
const CARDS: Record<string, Art[]> = { ...DIEP, ...NET, ...AI };
export function lessonArt(slug: string, n: number): string {
  const a = CARDS[slug]?.[n];
  return a ? artFigure(lang === 'en' ? a[0][1] : a[0][0], a[1]) : '';
}
/** De kleine tekening bij stap n van Maak het zelf. */
export const makeArt = (slug: string, n: number): string => (MAKE[slug]?.[n] ? artThumb(MAKE[slug][n]) : '');
/** Voor de tests: welke lessen en kaarten een tekening hebben. */
export const lessonArtKeys = (): { slug: string; cards: number; make: number }[] =>
  [...new Set([...Object.keys(CARDS), ...Object.keys(MAKE)])].map((slug) => ({ slug, cards: CARDS[slug]?.length ?? 0, make: MAKE[slug]?.length ?? 0 }));
