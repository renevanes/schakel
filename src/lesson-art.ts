/**
 * Tekeningen bij de kijklessen (Nog dieper, Netwerk, AI, pc): één per uitlegkaart, en kleine tekeningen
 * bij de stappen van Maak het zelf. Zelfgetekende SVG in de stijl van de begrippen (term-art.ts),
 * met korte animaties die stil staan als het toestel minder beweging vraagt.
 * Onderschriften staan als [Nederlands, Engels], net als de lesteksten.
 */
import { LOOP, artFigure, artThumb, battery, flow, lamp, termSvg, toggle, transistor, turns, tx, wire } from './term-art.ts';
import { lang } from './i18n.ts';
import { AI, AI_VERHAAL, AI_OMJEHEEN } from './lesson-art-ai-basis.ts';
import { NET, SEC, INT, ALT, SEC_VAK, NET_VAK } from './lesson-art-netwerk.ts';
import { codeLines, device, layers, packet } from './lesson-art-hulp.ts';
import { AI_STAP_ART } from './lesson-art-stap.ts';
import { AI_VERDIEPING_ART } from './lesson-art-verdieping.ts';
import { VAK_ART } from './lesson-art-vak.ts';
import { AI_VAK_ART } from './lesson-art-ai-vak.ts';
import { AI_DIEP_ART } from './lesson-art-ai-diep.ts';
import { PAD_VERHAAL_ART } from './lesson-art-pad-verhaal.ts';
import { GESCHIEDENIS_ART } from './lesson-art-geschiedenis.ts';
import { APPARATEN_ART } from './lesson-art-apparaten.ts';
import { BEVEILIGING_ART } from './lesson-art-beveiliging.ts';
import { WEB_ART } from './lesson-art-web.ts';
import { KIEZEN_ART } from './lesson-art-kiezen.ts';
import { STORING_ART } from './lesson-art-storing.ts';
import { LICHAAM_ART } from './lesson-art-lichaam.ts';
import { HEELAL_ART } from './lesson-art-heelal.ts';
import { RUIMTE_REKEN_ART } from './lesson-art-ruimte-reken.ts';
import { MAAK_UITLEG_ART } from './lesson-art-maken-uitleg.ts';
import { RUIMTEVAART_ART } from './lesson-art-ruimtevaart.ts';
import { AARDE_ART } from './lesson-art-aarde.ts';
import { AUTO_ART } from './lesson-art-auto.ts';
import { DATABASE_ART } from './lesson-art-database.ts';
import { FABRIEK_ART } from './lesson-art-fabriek.ts';
import { AI_DOORBRAAK_ART } from './lesson-art-ai-doorbraak.ts';
import { AI_ONTSTAAN_ART } from './lesson-art-ai-ontstaan.ts';
import { WACHTTIJD_ART } from './lesson-art-wachttijd.ts';
import { HOEKEN_ART } from './lesson-art-hoeken.ts';
import { LICHT_ART } from './lesson-art-licht.ts';
import { KRACHT_ART } from './lesson-art-kracht.ts';
import { WIS_AI_ART } from './lesson-art-wis-ai.ts';
import { AI_GEWICHT_ART } from './lesson-art-ai-gewicht.ts';
import { AI_SCORE_ART } from './lesson-art-ai-score.ts';
import { AI_MAAT_ART } from './lesson-art-ai-maat.ts';
import { AI_VORM_ART } from './lesson-art-ai-vorm.ts';
import { AI_GROEI_ART } from './lesson-art-ai-groei.ts';
import { AI_ZELF_MAKEN_ART } from './lesson-art-ai-zelf-maken.ts';
import { TREIN_ART } from './lesson-art-trein.ts';
import { MAAN_ART } from './lesson-art-maan.ts';
import { PRINTEN_ART } from './lesson-art-printen.ts';
import { ECHT_APPARAAT_ART } from './lesson-art-echt-apparaat.ts';
import { TEGELIJK_ART } from './lesson-art-tegelijk.ts';
import { KANS_ART } from './lesson-art-kans.ts';
import { SLIM_HUIS_ART } from './lesson-art-slim-huis.ts';
import { OPLICHTING_ART } from './lesson-art-oplichting.ts';
import { KERNENERGIE_ART } from './lesson-art-kernenergie.ts';
import { VLIEGEN_ART } from './lesson-art-vliegen.ts';
import { MALWARE_ART } from './lesson-art-malware.ts';
import { AI_DATA_ART } from './lesson-art-ai-data.ts';
import { IDEEEN_ART } from './lesson-art-ideeen.ts';
import { SOFTWARE_ART } from './lesson-art-software.ts';
import { PRIVACY_ART } from './lesson-art-privacy.ts';
import { MENS_TOEZICHT_ART } from './lesson-art-mens-toezicht.ts';
import { CHATBOT_GEGEVENS_ART } from './lesson-art-chatbot-gegevens.ts';
import { DATA_VERTROUWEN_ART } from './lesson-art-data-vertrouwen.ts';
import { KETEN_ART } from './lesson-art-keten.ts';
import { DRAADLOOS_ART } from './lesson-art-draadloos.ts';
import { ENERGIE_VAK_ART } from './lesson-art-energie-vak.ts';
import { ENERGIE_ART } from './lesson-art-energie.ts';
import { ENERGIE_STORING_ART } from './lesson-art-energie-storing.ts';
import { ENERGIE_THUIS_ART } from './lesson-art-energie-thuis.ts';
import { WISKUNDE_ART } from './lesson-art-wiskunde.ts';
import { AI_SCHAAL_ART } from './lesson-art-ai-schaal.ts';
import { NEPSTEM_ART } from './lesson-art-nepstem.ts';
import { NIVEAU_ART } from './lesson-art-niveaus.ts';
import { MEER_ART } from './lesson-art-meer.ts';
import { UITBREIDING_ART } from './lesson-art-uitbreiding.ts';
import { AI_PADEN_ART } from './lesson-art-ai-paden.ts';
import { AI_GEBRUIKEN_ART } from './lesson-art-ai-gebruiken.ts';
import { AI_WERELD_ART } from './lesson-art-ai-wereld.ts';
import { AI_WERK_ART } from './lesson-art-ai-werk.ts';
import { AI_BOUW_ART } from './lesson-art-ai-bouw.ts';
import { AI_GEBRUIKEN_MEER_ART } from './lesson-art-ai-gebruiken-meer.ts';
import { AI_WERK_MEER_ART } from './lesson-art-ai-werk-meer.ts';
import { PROGRAMMEREN_ART } from './lesson-art-programmeren.ts';
import { AI_WERELD_MEER_ART } from './lesson-art-ai-wereld-meer.ts';
import { AI_KERN_MEER_ART } from './lesson-art-ai-kern-meer.ts';
import { AI_BINNEN_MEER_ART } from './lesson-art-ai-binnen-meer.ts';
import { ANALOOG_ART } from './lesson-art-analoog.ts';
import { QUANTUM_ART } from './lesson-art-quantum.ts';
import { FPGA_ART } from './lesson-art-fpga.ts';
import { OS_ART } from './lesson-art-os.ts';
import { BITBREEDTE_ART } from './lesson-art-bitbreedte.ts';
import { AI_PRAKTIJK_ART } from './lesson-art-ai-praktijk.ts';
import { AI_DENKEN_ART } from './lesson-art-ai-denken.ts';
import { AI_ZIEN_ART } from './lesson-art-ai-zien.ts';
import { MAAK_BINNEN_ART } from './lesson-art-maken-binnen.ts';
import { cpu, fan, mobo, ram, ssd } from './lesson-art-pc-delen.ts';
import './lesson-art.css';
import { L, type Art } from './teken-hulp.ts';

const pin = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="5" class="pinhead"/>';
const graphite = (x1: number, x2: number, y: number, h: number): string => '<rect x="' + x1 + '" y="' + (y - h / 2) + '" width="' + (x2 - x1) + '" height="' + h + '" rx="' + Math.min(3, h / 2) + '" class="graphite"/>';
const paper = (x: number, y: number, w: number, h: number): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="paper"/>';

/** Twee schakelaars in een kring, achter elkaar (EN) of naast elkaar (OF), in één stand. */
export function twoSwitches(parallel: boolean, a: boolean, b: boolean): string {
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
    [['Een lange, dunne streep remt de stroom veel af, dus het lampje brandt zwak. Een korte, dikke streep remt weinig, dus het lampje brandt fel.', 'A long, thin line brakes the current a lot, so the light is faint. A short, thick line brakes little, so the light is bright.'],
      wire('M10 32H30M170 32H198') + graphite(30, 170, 32, 4) + lamp(210, 32, 'dim', 10) + tx(100, 18, L('lang en dun', 'long and thin'), 'mid small') +
      wire('M10 88H40M90 88H198') + graphite(40, 90, 88, 16) + lamp(210, 88, true, 10) + tx(65, 114, L('kort en dik', 'short and thick'), 'mid small')],
    [['Binnen in een stroomrem zit een laagje koolstof met een spiraal erin gesneden.', 'Inside a brake is a layer of carbon with a spiral cut into it.'],
      wire('M6 60H40M200 60H234') + '<rect x="40" y="34" width="160" height="52" rx="14" class="part"/><rect x="56" y="42" width="128" height="36" rx="4" class="graphite"/>' +
      [0, 1, 2, 3, 4, 5, 6].map((i) => '<path d="M' + (66 + i * 17) + ' 42l10 36" class="cut"/>').join('') + tx(120, 110, L('langere spiraal = meer ohm', 'longer spiral = more ohms'), 'mid small')],
  ],
  'diep-een-schakelaar-van-een-paperclip': [
    [['Raakt de paperclip de andere punaise, dan is het rondje dicht en brandt het lampje.', 'When the paperclip touches the other pin, the loop is closed and the light is on.'],
      wire(LOOP) + '<g class="sync-flow">' + flow(LOOP) + '</g>' + battery(30, 60) + lamp(210, 60, 'blink') + toggle(105, 28, 'tik') + pin(105, 28) + pin(135, 28)],
    [['Staan de schakelaars achter elkaar, dan brandt het lampje alleen als A én B dicht zijn. Dat is EN (AND).', 'When the switches are in a row, the light only turns on when A and B are both closed. That is AND.'], fourStates(false)],
    [['Staan de schakelaars naast elkaar, dan is één dichte schakelaar genoeg. Dat is OF (OR).', 'When the switches are side by side, one closed switch is enough. That is OR.'], fourStates(true)],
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
    [['Het rustcontact is dicht zolang er geen stroom op de spoel staat. Zet je er stroom op, dan gaat het lampje uit. Dat is NIET (NOT).', 'The resting contact is closed as long as there is no current on the coil. Put current on it and the light goes off. That is NOT.'],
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
    [['Een transistor is een laagje P tussen twee laagjes N. Een klein stroompje op de P-laag (basis) opent de weg.', 'A transistor is a P layer between two N layers. A small current into the P layer (base) opens the way.'],
      '<rect x="30" y="40" width="60" height="44" class="layer n"/><rect x="90" y="40" width="40" height="44" class="layer p"/><rect x="130" y="40" width="60" height="44" class="layer n"/>' +
      tx(60, 67, 'N', 'mid big') + tx(110, 67, 'P', 'mid big') + tx(160, 67, 'N', 'mid big') + wire('M10 62H30M190 62H230M110 40V14') + flow('M10 62H230') + flow('M110 14V40', 'thin') +
      tx(14, 54, 'C', 'small') + tx(118, 16, 'B', 'small') + tx(222, 54, 'E', 'small')],
    [['De eerste transistor (1947) was een stukje germanium met twee gouden puntjes. Chips worden nu gemaakt in fabrieken met superschone lucht.', 'The first transistor (1947) was a piece of germanium with two gold points. Chips are now made in factories with super-clean air.'],
      '<rect x="60" y="74" width="120" height="30" rx="3" class="ingot"/>' + tx(120, 94, 'Ge', 'mid small') + '<path d="M104 74L92 30H112ZM136 74L128 30H148Z" class="gold"/>' +
      tx(120, 16, '1947', 'mid')],
  ],
  'diep-zo-maak-je-een-chip': [
    [['Op één plak silicium (wafer) liggen honderden chips naast elkaar.', 'One slice of silicon (wafer) holds hundreds of chips side by side.'],
      '<circle cx="120" cy="60" r="52" class="wafer"/>' + Array.from({ length: 81 }, (_, i) => { const x = 80 + (i % 9) * 10 - 0, y = 20 + Math.floor(i / 9) * 10; return Math.hypot(x + 4 - 120, y + 4 - 60) < 46 ? '<rect x="' + (x - 5) + '" y="' + y + '" width="8" height="8" class="die' + (i === 40 ? ' hot' : '') + '"/>' : ''; }).join('')],
    [['Licht schijnt door een masker als een stempel: zo komt de tekening van één laag op de plak.', 'Light shines through a mask like a stamp: that puts the drawing of one layer onto the slice.'],
      '<rect x="100" y="4" width="40" height="12" rx="3" class="part"/>' + '<rect x="60" y="34" width="120" height="8" class="mask"/>' + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (68 + i * 24) + '" y="34" width="10" height="8" class="maskhole"/>').join('') +
      [0, 1, 2, 3, 4].map((i) => '<path d="M120 16L' + (73 + i * 24) + ' 34M' + (73 + i * 24) + ' 42V92" class="ray"/>').join('') +
      '<rect x="40" y="92" width="160" height="10" rx="3" class="wafer"/>' + [0, 1, 2, 3, 4].map((i) => '<rect x="' + (68 + i * 24) + '" y="92" width="10" height="4" class="die hot"/>').join('') + tx(184, 41, L('masker', 'mask'), 'small')],
    [['De chip wordt laag op laag gemaakt: eerst de stroomdeurtjes, daarna de koperen draadjes ertussen.', 'The chip is made layer on layer: first the valves, then the copper wires between them.'],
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
    [['Elk vakje is een stroomdeurtje met een extra plaatje erin. Dat plaatje heet de zwevende poort en is helemaal ingepakt.', 'Every box is a valve with an extra plate inside. That plate is called the floating gate and is fully wrapped up.'],
      floating(0, tx(176, 32, L('knop', 'gate'), 'small') + tx(176, 60, L('zwevend', 'floating'), 'small'))],
    [['Bij het schrijven duwt een hoge spanning elektronen door het dunne laagje naar de zwevende poort.', 'When writing, a high voltage pushes electrons through the thin layer onto the floating gate.'],
      floating(0, '<path d="M120 74V56" class="flow tunnel"/>' + tx(200, 30, '12 V', 'small plus'))],
    [['Bij het lezen houden elektronen op de poort het deurtje dicht (0). Een lege poort laat het open (1).', 'When reading, electrons on the gate keep the valve closed (0). An empty gate lets it open (1).'],
      turns([floating(5, tx(222, 96, '0', 'mid big')), floating(0, flow('M30 90H210', 'thin') + tx(222, 96, '1', 'mid big one'))])],
    [['Je usb-stick en de opslag in je telefoon (flash) werken precies zo.', 'Your USB stick and the storage in your phone (flash) work exactly like this.'],
      '<rect x="40" y="40" width="120" height="44" rx="10" class="part"/><rect x="160" y="48" width="40" height="28" rx="2" class="usb"/>' + '<rect x="70" y="50" width="50" height="24" rx="2" class="chip"/>' + tx(95, 66, 'flash', 'mid tiny chiptx')],
  ],
};

/* ---------- Van jouw computer naar je laptop, en Pc samenstellen ---------- */
const PC: Record<string, Art[]> = {
  'pc-processor': [
    [['Een laptopprocessor doet hetzelfde als jouw computer: een opdracht halen, uitvoeren en dan de volgende.', 'A laptop processor does the same as your computer: fetch an instruction, carry it out and then the next.'],
      ['①', '②', '③'].map((c, i) => '<rect x="' + (14 + i * 30) + '" y="44" width="26" height="26" rx="4" class="cell' + (i === 1 ? ' set' : '') + '"/>' + tx(27 + i * 30, 62, c, 'mid small')).join('') +
      '<path d="M110 57h20m-6-6 6 6-6 6" class="arrow"/>' + cpu(170, 57, 50) + '<path d="M170 20a37 37 0 1 1-1 0" class="cycle-arrow"/>'],
    [['Jouw tikker tikt één keer per seconde. Een laptop tikt drie tot vijf miljard keer per seconde (GHz).', 'Your ticker ticks once a second. A laptop ticks three to five billion times a second (GHz).'],
      tx(10, 30, '1 Hz', 'small') + wire('M60 34H90V18H150V34H210') + tx(10, 86, '4 GHz', 'small one') + '<clipPath id="ta-clip-ghz"><rect x="60" y="66" width="176" height="30"/></clipPath><g clip-path="url(#ta-clip-ghz)"><g class="scroll">' +
      wire('M60 90' + Array.from({ length: 30 }, () => 'h3V72h3V90').join('')) + '</g></g>'],
    [['Jouw computer rekent met 8 bits tegelijk, een laptop met 64.', 'Your computer calculates with 8 bits at a time, a laptop with 64.'],
      Array.from({ length: 8 }, (_, i) => '<rect x="' + (14 + i * 12) + '" y="26" width="9" height="14" rx="2" class="cell set"/>').join('') + tx(130, 38, '8 bit: 255', 'small') +
      Array.from({ length: 64 }, (_, i) => '<rect x="' + (14 + (i % 32) * 6.8) + '" y="' + (62 + Math.floor(i / 32) * 12) + '" width="5" height="9" rx="1" class="cell set"/>').join('') + tx(120, 112, '64 bit: 18.446.744.073.709.551.615', 'mid tiny')],
    [['In één processorchip zitten vaak 8 of meer kernen, en elke kern is een complete processor.', 'One processor chip often holds 8 or more cores, and each core is a complete processor.'],
      '<rect x="50" y="10" width="140" height="100" rx="6" class="chip"/>' + Array.from({ length: 8 }, (_, i) => '<rect x="' + (60 + (i % 4) * 32) + '" y="' + (22 + Math.floor(i / 4) * 44) + '" width="26" height="34" rx="3" class="core' + (i % 3 === 0 ? ' busy' : '') + '" style="animation-delay:' + i * 0.35 + 's"/>').join('')],
    [['Een laptopprocessor heeft tientallen miljarden stroomdeurtjes, duizenden keren dunner dan een haar.', 'A laptop processor has tens of billions of valves, thousands of times thinner than a hair.'],
      termSvg('transistor').replace(/<text[^>]*class="tx note"[^>]*>[^<]*<\/text>/, '') + tx(196, 64, '× 10.000.000.000', 'mid tiny one')],
  ],
  'pc-microcode': [
    [['De vertaler maakt van een opdracht losse stuurdraadjes.', 'The translator turns an instruction into separate control lines.'], termSvg('decoder')],
    [['Het adres is de opdracht, het getal zegt welke stuurdraadjes aan gaan.', 'The address is the instruction, the number says which control lines switch on.'],
      '<rect x="20" y="20" width="200" height="84" rx="6" class="paper"/>' + [L('Laad', 'Load'), L('Plus', 'Plus'), L('Toon', 'Show')].map((n, r) => tx(30, 44 + r * 24, n, 'small') + [[1, 1, 0, 0, 1, 0], [1, 1, 0, 0, 1, 1], [0, 0, 0, 0, 0, 0]][r].map((b, c) => '<rect x="' + (96 + c * 20) + '" y="' + (32 + r * 24) + '" width="14" height="14" rx="3" class="cell' + (b || (r === 2 && c === 5) ? ' set' : '') + '"/>').join('')).join('')],
    [['Met microcode kan één opdracht uit veel kleine stapjes bestaan.', 'With microcode one instruction can consist of many small steps.'],
      ['1', '2', '3', '4'].map((c, i) => '<rect x="' + (20 + i * 52) + '" y="44" width="40" height="32" rx="5" class="cell' + (i === 1 ? ' set' : '') + '"/>' + tx(40 + i * 52, 65, c, 'mid small') + (i < 3 ? '<path d="M' + (62 + i * 52) + ' 60h8" class="arrow"/>' : '')).join('') + tx(120, 100, L('stap voor stap', 'step by step'), 'mid tiny')],
    [['Een laptop hakt ingewikkelde opdrachten in micro-ops, en kan zijn microcode laten bijwerken.', 'A laptop chops complicated instructions into micro-ops, and can have its microcode updated.'],
      cpu(70, 60, 56) + '<path d="M104 60h26m-6-6 6 6-6 6" class="arrow"/>' + [0, 1, 2].map((i) => '<rect x="' + (140 + i * 26) + '" y="48" width="20" height="24" rx="3" class="core"/>').join('') + tx(170, 96, 'µops', 'mid tiny')],
  ],
  'pc-werkgeheugen': [
    [['In jouw geheugenvakje houden poortwachters elkaar vast zolang er stroom is (SRAM).', 'In your memory box, gatekeepers hold each other as long as there is power (SRAM).'], termSvg('latch')],
    [['In een pc is elk bit een piepklein emmertje met één stroomdeurtje ervoor. Vol is 1, leeg is 0.', 'In a PC every bit is a tiny bucket with one valve in front of it. Full is 1, empty is 0.'],
      [0, 1, 2, 3].map((i) => '<rect x="' + (24 + i * 52) + '" y="30" width="30" height="56" rx="4" class="part"/>' + (i % 2 ? '' : '<rect x="' + (26 + i * 52) + '" y="32" width="26" height="52" class="fill-level"/>') + tx(39 + i * 52, 106, i % 2 ? '0' : '1', 'mid small' + (i % 2 ? '' : ' one'))).join('')],
    [['De emmertjes lekken. Daarom leest het geheugen ze steeds opnieuw uit en vult ze bij (verversen).', 'The buckets leak. That is why the memory keeps reading them and topping them up (refresh).'], (termSvg('lek') || '')],
    [['Een reepje werkgeheugen (RAM, DDR5) met acht chips houdt 8, 16 of 32 gigabyte vast.', 'A stick of working memory (RAM, DDR5) with eight chips holds 8, 16 or 32 gigabytes.'],
      ram(20, 40, 200, 8) + tx(120, 96, '16 GB = 128.000.000.000 bits', 'mid tiny')],
  ],
  'pc-opslag': [
    [['Haal je de stroom weg, dan vergeet jouw computer alles. Opslag onthoudt het wel.', 'Take the power away and your computer forgets everything. Storage remembers.'],
      turns([termSvg('register'), '<g opacity=".35">' + termSvg('register').replace(/class="cell set"/g, 'class="cell"').replace(/>1</g, '>0<') + '</g>' + tx(120, 30, L('stroom eraf', 'power off'), 'mid small bad')])],
    [['In flash (SSD) zitten elektronen opgesloten in een ingepakt laagje, en daar blijven ze jaren.', 'In flash (SSD), electrons are locked in a wrapped layer, and they stay there for years.'], floating(5, tx(222, 96, '0', 'mid big'))],
    [['Een harde schijf bewaart bits als piepkleine magneetjes op een draaiende schijf.', 'A hard disk stores bits as tiny magnets on a spinning disk.'],
      '<g class="spin slow" style="transform-origin:100px 60px"><circle cx="100" cy="60" r="50" class="platter"/>' + Array.from({ length: 12 }, (_, i) => '<rect x="96" y="14" width="8" height="5" class="' + (i % 3 ? 'magnet n' : 'magnet s') + '" transform="rotate(' + i * 30 + ' 100 60)"/>').join('') + '</g><circle cx="100" cy="60" r="8" class="chip"/>' +
      '<path d="M220 100L130 22" class="arm"/><circle cx="220" cy="100" r="8" class="iron"/>'],
    [['Opslag is honderden keren trager dan werkgeheugen. Daarom kopieert de laptop een programma eerst.', 'Storage is hundreds of times slower than working memory. So the laptop copies a program first.'],
      ssd(10, 50) + '<path d="M116 61h24" class="arrow"/>' + ram(146, 48, 84, 4) + tx(60, 96, L('traag', 'slow'), 'mid small') + tx(188, 96, L('snel', 'fast'), 'mid small one') + '<g class="slide">' + packet(30, 30, 'app') + '</g>'],
  ],
  'pc-moederbord': [
    [['Het moederbord is één groot prikbord. De koperen lijntjes in de plaat zijn de draadjes.', 'The motherboard is one big board. The copper lines in the plate are the wires.'],
      mobo(20, 10, 200, 100) + cpu(80, 48, 36) + '<rect x="130" y="26" width="8" height="60" rx="1" class="slot"/><rect x="144" y="26" width="8" height="60" rx="1" class="slot"/>' + '<path d="M98 48H130M98 56H144" class="trace hot"/>'],
    [['De processor zit in een voetje (socket), het geheugen in sleuven en de SSD in een plat sleufje.', 'The processor sits in a socket, the memory in slots and the SSD in a flat slot.'],
      mobo(20, 10, 200, 100) + '<rect x="56" y="24" width="48" height="48" rx="3" class="socket"/>' + tx(80, 86, 'socket', 'mid tiny') +
      '<rect x="130" y="20" width="8" height="64" rx="1" class="slot"/><rect x="144" y="20" width="8" height="64" rx="1" class="slot"/>' + tx(150, 96, 'RAM', 'mid tiny') + '<rect x="170" y="40" width="40" height="10" rx="2" class="slot"/>' + tx(190, 64, 'M.2', 'mid tiny')],
    [['Ook hier gaan getallen over een bus, met veel lijntjes tegelijk en miljarden keren per seconde.', 'Here too numbers travel over a bus, over many lines at once and billions of times a second.'],
      cpu(40, 60, 44) + Array.from({ length: 8 }, (_, i) => wire('M62 ' + (42 + i * 5) + 'H170', 'fine') + flow('M62 ' + (42 + i * 5) + 'H170', 'thin')).join('') + ram(170, 30, 60, 3)],
    [['Een processor past alleen in zijn eigen voetje. Daarom staat bij elk onderdeel de socket.', 'A processor only fits its own socket. That is why every part lists its socket.'],
      cpu(60, 60, 50, 'AM5') + '<rect x="140" y="35" width="56" height="56" rx="3" class="socket"/>' + tx(168, 106, 'LGA1700', 'mid tiny') + tx(120, 66, '✗', 'mid big bad')],
  ],
  'pc-voeding-en-warmte': [
    [['De voeding maakt van 230 volt wisselstroom 12, 5 en 3,3 volt gelijkstroom.', 'The power supply turns 230 volts AC into 12, 5 and 3.3 volts DC.'],
      tx(10, 40, '230 V ~', 'small') + '<path d="M10 60q10-20 20 0t20 0t20 0" class="w"/>' + '<rect x="84" y="30" width="64" height="60" rx="5" class="chip"/>' + tx(116, 64, 'PSU', 'mid small chiptx') +
      ['12 V', '5 V', '3,3 V'].map((v, i) => wire('M148 ' + (44 + i * 16) + 'H180') + tx(186, 48 + i * 16, v, 'small')).join('')],
    [['Spanning × stroom = vermogen (watt). Jouw computer gebruikt 1 watt, een pc voor spelletjes zo\'n 500 watt.', 'Voltage × current = power (watts). Your computer uses 1 watt, a gaming PC about 500 watts.'],
      tx(120, 24, 'W = V × A', 'mid') + '<rect x="30" y="94" width="4" height="4" class="bar strong"/>' + tx(32, 112, '1 W', 'mid tiny') + '<rect x="150" y="38" width="40" height="60" rx="3" class="bar weak"/>' + tx(170, 112, '500 W', 'mid tiny')],
    [['Bijna alle stroom die een chip gebruikt, wordt warmte.', 'Almost all the power a chip uses turns into heat.'],
      cpu(120, 80, 50) + [0, 1, 2].map((i) => '<path d="M' + (100 + i * 20) + ' 50q-8-10 0-20t0-20" class="heat" style="animation-delay:' + i * 0.4 + 's"/>').join('')],
    [['Een koeler met vinnen en een ventilator, met een dun laagje koelpasta ertussen.', 'A cooler with fins and a fan, with a thin layer of thermal paste in between.'],
      cpu(60, 96, 40) + '<rect x="40" y="74" width="40" height="3" class="paste"/>' + Array.from({ length: 8 }, (_, i) => '<rect x="' + (32 + i * 7) + '" y="20" width="4" height="54" class="fin"/>').join('') + fan(170, 50, 34)],
  ],
  'pc-scherm-en-videokaart': [
    [['Een laptopscherm heeft miljoenen puntjes (pixels), elk met een rood, groen en blauw lampje.', 'A laptop screen has millions of dots (pixels), each with a red, green and blue light.'],
      ['M22 26h30', 'M56 30v26', 'M56 64v26', 'M22 94h30', 'M18 64v26', 'M18 30v26', 'M22 60h30'].map((d) => '<path d="' + d + '" class="seg lit"/>').join('') +
      '<path d="M86 60h20m-6-6 6 6-6 6" class="arrow"/>' + Array.from({ length: 24 }, (_, i) => '<rect x="' + (120 + (i % 6) * 18) + '" y="' + (24 + Math.floor(i / 6) * 18) + '" width="5" height="14" class="sub r"/><rect x="' + (126 + (i % 6) * 18) + '" y="' + (24 + Math.floor(i / 6) * 18) + '" width="5" height="14" class="sub g"/><rect x="' + (132 + (i % 6) * 18) + '" y="' + (24 + Math.floor(i / 6) * 18) + '" width="5" height="14" class="sub b"/>').join('')],
    [['Elk pixel is een paar getallen in het schermgeheugen. Het scherm leest dat steeds uit.', 'Every pixel is a few numbers in screen memory. The screen keeps reading it out.'],
      codeLines(12, 22, ['255   0   0', '  0 255   0', '  0   0 255']) + '<path d="M120 50h20m-6-6 6 6-6 6" class="arrow"/>' + '<rect x="150" y="26" width="20" height="20" class="sub r"/><rect x="172" y="26" width="20" height="20" class="sub g"/><rect x="194" y="26" width="20" height="20" class="sub b"/>' + tx(182, 76, '1920 × 1080 × 3', 'mid tiny')],
    [['Een processor heeft een paar sterke kernen, een videokaart (GPU) duizenden kleine.', 'A processor has a few strong cores, a graphics card (GPU) thousands of small ones.'],
      '<rect x="10" y="20" width="80" height="80" rx="5" class="chip"/>' + Array.from({ length: 4 }, (_, i) => '<rect x="' + (18 + (i % 2) * 36) + '" y="' + (28 + Math.floor(i / 2) * 36) + '" width="30" height="30" rx="3" class="core"/>').join('') +
      '<rect x="120" y="20" width="110" height="80" rx="5" class="chip"/>' + Array.from({ length: 160 }, (_, i) => '<rect x="' + (124 + (i % 16) * 6.6) + '" y="' + (24 + Math.floor(i / 16) * 7.4) + '" width="4.6" height="5.4" class="core busy" style="animation-delay:' + (i % 9) * 0.2 + 's"/>').join('') + tx(50, 114, 'CPU', 'mid tiny') + tx(175, 114, 'GPU', 'mid tiny')],
    [['AI is een enorme berg keer- en plussommen, en dat is precies wat een videokaart goed kan.', 'AI is a huge pile of multiply and add sums, and that is exactly what a graphics card is good at.'],
      layers([3, 4, 4, 2], 20, 110) + '<path d="M150 60h14m-6-6 6 6-6 6" class="arrow"/>' + '<rect x="172" y="34" width="58" height="52" rx="5" class="chip"/>' + tx(201, 64, 'GPU', 'mid small chiptx')],
  ],
  'pc-opstarten': [
    [['Bij het aanzetten begint de processor altijd op dezelfde vaste plek, net als jouw programmateller op 0.', 'When switched on, the processor always starts at the same fixed place, just like your program counter at 0.'],
      Array.from({ length: 6 }, (_, i) => '<rect x="' + (20 + i * 34) + '" y="44" width="30" height="30" rx="4" class="cell' + (i === 0 ? ' set' : '') + '"/>' + tx(35 + i * 34, 64, String(i), 'mid small')).join('') + '<path d="M35 20v18m-6-6 6 6 6-6" class="arrow"/>'],
    [['Op die plek zit de opstartchip (BIOS of UEFI). Hij test eerst of alles werkt.', 'At that place sits the startup chip (BIOS or UEFI). It first tests whether everything works.'],
      mobo(20, 10, 200, 100) + '<rect x="60" y="40" width="40" height="30" rx="3" class="chip"/>' + tx(80, 59, 'BIOS', 'mid tiny chiptx') + ['CPU', 'RAM', 'SSD'].map((c, i) => tx(150, 40 + i * 20, c + ' ✓', 'small')).join('')],
    [['De opstartchip laadt het besturingssysteem van de SSD in het werkgeheugen.', 'The startup chip loads the operating system from the SSD into working memory.'],
      ssd(10, 70) + '<path d="M116 81h20" class="arrow"/>' + ram(140, 68, 90, 4) + '<rect x="70" y="16" width="100" height="34" rx="5" class="screen"/>' + tx(120, 38, 'Windows · macOS · Linux', 'mid tiny')],
    [['Opstarten is een ketting: een klein programma start een groter, en dat start weer een groter.', 'Starting up is a chain: a small program starts a bigger one, and that one starts a bigger one again.'],
      [[30, 10], [80, 16], [140, 24], [200, 32]].map(([x, h], i) => '<rect x="' + (x - h) + '" y="' + (60 - h) + '" width="' + h * 2 + '" height="' + h * 2 + '" rx="4" class="app a' + i + '"/>').join('')],
  ],
  'pc-samenstellen': [
    [['Een pc bestaat uit een processor met koeler, een moederbord, geheugen, opslag, een voeding en een kast. Een videokaart heb je alleen soms nodig.', 'A PC is made of a processor with a cooler, a motherboard, memory, storage, a power supply and a case. You only sometimes need a graphics card.'],
      cpu(30, 34, 34) + fan(84, 34, 18) + mobo(120, 14, 50, 40) + ram(184, 22, 50, 3) + ssd(14, 80) + '<rect x="128" y="74" width="40" height="34" rx="3" class="chip"/>' + tx(148, 95, 'PSU', 'mid tiny chiptx') + '<rect x="186" y="66" width="44" height="50" rx="3" class="case"/>'],
    [['Drie dingen moeten bij elkaar passen: de socket, de soort geheugen (DDR4 of DDR5) en de koeler.', 'Three things must fit together: the socket, the type of memory (DDR4 or DDR5) and the cooler.'],
      ['socket', 'DDR5', L('koeler', 'cooler')].map((c, i) => '<rect x="' + (12 + i * 76) + '" y="34" width="66" height="40" rx="6" class="bubble"/>' + tx(45 + i * 76, 58, c, 'mid tiny') + tx(45 + i * 76, 98, '✓', 'mid ok')).join('')],
    [['Tel de watt op, plus 75 voor de rest, en kies een voeding die zo’n derde meer kan.', 'Add up the watts, plus 75 for the rest, and choose a power supply that can do about a third more.'],
      '<rect x="30" y="70" width="40" height="30" class="app a0"/><rect x="30" y="40" width="40" height="30" class="app a1"/><rect x="30" y="28" width="40" height="12" class="app a5"/>' + tx(50, 114, L('nodig', 'needed'), 'mid tiny') +
      '<rect x="150" y="10" width="40" height="90" class="bar strong"/>' + tx(170, 114, L('voeding', 'supply'), 'mid tiny') + '<path d="M80 28H140" class="w dash"/>' + tx(110, 22, '+⅓', 'mid small')],
  ],
  'pcb-veilig-beginnen': [
    [['Je hebt een kruiskopschroevendraaier, een grote tafel, een bakje voor schroefjes en de handleiding nodig.', 'You need a Phillips screwdriver, a big table, a tray for screws and the manual.'],
      '<path d="M20 90L110 30" class="tool"/><path d="M20 90L46 72" class="handle"/>' + '<rect x="130" y="70" width="44" height="24" rx="6" class="tray"/>' + [0, 1, 2].map((i) => '<circle cx="' + (140 + i * 12) + '" cy="82" r="3" class="iron"/>').join('') + '<rect x="186" y="24" width="40" height="54" rx="3" class="paper"/>' + tx(206, 54, L('boekje', 'manual'), 'mid tiny')],
    [['Een vonkje dat je niet voelt, kan een chip kapotmaken. Raak eerst kaal metaal van de kast aan.', 'A spark you can’t even feel can break a chip. First touch bare metal on the case.'],
      '<rect x="120" y="14" width="100" height="96" rx="4" class="case"/>' + '<path d="M40 70q30-30 74-16" class="arm-skin"/>' + '<path d="M70 40l8 10-6 2 8 12" class="spark"/>'],
    [['Pak latjes en kaarten aan de randen. De gouden contacten en de pootjes raak je niet aan.', 'Hold sticks and cards by the edges. Don’t touch the gold contacts or the pins.'],
      ram(40, 50, 160, 6) + '<circle cx="40" cy="62" r="9" class="finger"/><circle cx="200" cy="62" r="9" class="finger"/>' + '<path d="M70 92H170" class="redflag"/>' + tx(120, 110, '✗', 'mid bad')],
  ],
  'pcb-processor-en-koeler': [
    [['Zet de processor erin terwijl het moederbord nog op de doos ligt.', 'Put the processor in while the motherboard is still lying on its box.'],
      '<rect x="30" y="74" width="180" height="34" rx="3" class="cardboard"/>' + mobo(40, 30, 160, 44) + '<rect x="90" y="36" width="32" height="32" rx="2" class="socket"/>'],
    [['Leg het gouden driehoekje van de processor op dat van de voet en laat hem zakken, zonder duwen.', 'Line up the gold triangle on the processor with the one on the socket and lower it, without pushing.'],
      '<rect x="70" y="64" width="100" height="44" rx="3" class="socket"/><path d="M74 104l9 0-9-9z" class="gold"/>' + '<g class="drop-in">' + cpu(120, 30, 44) + '</g>'],
    [['Leg een klodder koelpasta zo groot als een erwt in het midden. De koeler drukt hem plat.', 'Put a blob of thermal paste the size of a pea in the middle. The cooler presses it flat.'],
      cpu(120, 80, 60) + '<circle cx="120" cy="80" r="6" class="paste"/>' + '<rect x="80" y="14" width="80" height="22" rx="3" class="fin"/><path d="M120 40v14m-6-6 6 6 6-6" class="arrow"/>'],
  ],
  'pcb-geheugen-en-ssd': [
    [['Zet twee latjes in verschillende kanalen (A en B). Dan haalt de processor twee getallen tegelijk.', 'Put two sticks in different channels (A and B). Then the processor fetches two numbers at once.'],
      [0, 1, 2, 3].map((i) => '<rect x="' + (60 + i * 30) + '" y="14" width="12" height="90" rx="2" class="slot' + (i % 2 ? ' filled' : '') + '"/>' + tx(66 + i * 30, 116, ['A1', 'A2', 'B1', 'B2'][i], 'mid tiny')).join('')],
    [['Het latje past maar één kant op: let op het inkepinkje en druk tot het klikt.', 'The stick fits only one way: mind the notch and press until it clicks.'],
      '<g class="drop-in">' + ram(40, 20, 160, 6) + '</g>' + '<rect x="36" y="84" width="168" height="14" rx="2" class="slot"/><rect x="104" y="84" width="4" height="8" class="iron"/>' + tx(120, 116, L('klik!', 'click!'), 'mid small one')],
    [['Een M.2-SSD schuif je schuin in zijn sleuf, druk je plat en zet je vast met een schroefje.', 'Slide an M.2 SSD into its slot at an angle, press it flat and fix it with a screw.'],
      '<rect x="20" y="70" width="14" height="30" rx="2" class="slot"/>' + '<g transform="rotate(-18 34 84)">' + ssd(34, 74) + '</g>' + '<circle cx="146" cy="84" r="5" class="iron"/>'],
  ],
  'pcb-schijf-stick-en-schijfje': [
    [['Lading, magneetjes of putjes.', 'Charge, little magnets or pits.'],
      ssd(10, 50) + '<circle cx="160" cy="60" r="34" class="part"/><circle cx="160" cy="60" r="8" class="bg"/>' + '<path d="M196 60H230" class="w"/>'],
    [['Een kopje zweeft boven de draaiende schijf.', 'A head floats above the spinning platter.'],
      '<circle cx="100" cy="60" r="48" class="part"/><circle cx="100" cy="60" r="6" class="bg"/><path d="M220 100L130 40" class="w thick"/><circle cx="130" cy="40" r="4" class="iron"/>'],
    [['Dezelfde flash, maar kleiner.', 'The same flash, but smaller.'],
      '<rect x="40" y="44" width="80" height="32" rx="6" class="chip"/><rect x="120" y="50" width="22" height="20" class="iron"/>' + '<path d="M170 40H200L210 50V86H170Z" class="pcb"/>'],
    [['Een laser leest een spiraal van putjes.', 'A laser reads a spiral of pits.'],
      '<circle cx="100" cy="60" r="48" class="paper"/><circle cx="100" cy="60" r="8" class="bg"/><path d="M100 30a30 30 0 1 1 -1 0M100 22a38 38 0 1 1 -1 0" class="w fine dash" fill="none"/>' + '<path d="M200 110L130 40" class="sig hot"/>'],
    [['Drie kopieën, één ergens anders.', 'Three copies, one somewhere else.'],
      ssd(10, 50) + '<rect x="130" y="44" width="40" height="32" rx="4" class="chip"/>' + '<path d="M190 60q10 -20 30 -10q10 0 10 10q0 10 -10 10h-30z" class="paper"/>'],
  ],
  'pcb-alles-in-de-kast': [
    [['Afstandhouders houden het moederbord een paar millimeter boven het metaal van de kast.', 'Standoffs keep the motherboard a few millimetres above the metal of the case.'],
      '<rect x="10" y="90" width="220" height="14" class="case"/>' + [40, 120, 200].map((x) => '<rect x="' + (x - 5) + '" y="74" width="10" height="16" class="standoff"/>').join('') + mobo(20, 54, 200, 20)],
    [['De 24-pins stekker gaat naar het moederbord, de 8-pins naar de processor. Ze passen maar op één plek.', 'The 24-pin plug goes to the motherboard, the 8-pin to the processor. They only fit one way.'],
      '<rect x="20" y="30" width="120" height="24" rx="3" class="plug"/>' + Array.from({ length: 12 }, (_, i) => '<rect x="' + (26 + i * 9.5) + '" y="34" width="6" height="6" class="pinhole"/><rect x="' + (26 + i * 9.5) + '" y="44" width="6" height="6" class="pinhole"/>').join('') + tx(80, 72, '24-pin', 'mid tiny') +
      '<rect x="160" y="30" width="50" height="24" rx="3" class="plug"/>' + Array.from({ length: 4 }, (_, i) => '<rect x="' + (166 + i * 10.5) + '" y="34" width="6" height="6" class="pinhole"/><rect x="' + (166 + i * 10.5) + '" y="44" width="6" height="6" class="pinhole"/>').join('') + tx(185, 72, '8-pin', 'mid tiny')],
    [['De kleine draadjes van de aan-knop en de lampjes gaan op een rijtje pinnetjes, volgens de handleiding.', 'The little wires from the power button and lights go on a row of pins, as the manual says.'],
      Array.from({ length: 10 }, (_, i) => '<rect x="' + (60 + (i % 5) * 16) + '" y="' + (60 + Math.floor(i / 5) * 14) + '" width="6" height="6" class="goldpins"/>').join('') +
      ['PWR', 'RST', 'LED'].map((c, i) => wire('M' + (63 + i * 32) + ' 60V' + (20 + i * 6)) + tx(63 + i * 32 + 14, 24 + i * 6, c, 'tiny')).join('')],
  ],
  'pcb-de-eerste-keer-aan': [
    [['Test eerst kaal, met alleen een scherm, een toetsenbord en stroom. Dan zie je het logo of het BIOS.', 'First test bare, with only a screen, a keyboard and power. Then you see the logo or the BIOS.'],
      '<rect x="120" y="14" width="100" height="66" rx="4" class="screen"/>' + tx(170, 52, 'BIOS', 'mid small') + mobo(14, 60, 80, 50) + '<rect x="110" y="92" width="110" height="20" rx="3" class="part"/>'],
    [['Er zitten vier lampjes op: CPU, DRAM, VGA en BOOT. Blijft er één branden, dan zit daar het probleem.', 'There are four lights: CPU, DRAM, VGA and BOOT. If one stays on, that is where the problem is.'],
      ['CPU', 'DRAM', 'VGA', 'BOOT'].map((c, i) => lamp(40 + i * 54, 50, i === 1 ? 'blink' : false, 10) + tx(40 + i * 54, 86, c, 'mid tiny')).join('')],
    [['Kijk in het BIOS of alles gevonden is en zet het geheugenprofiel (XMP of EXPO) aan.', 'Check in the BIOS that everything was found and turn on the memory profile (XMP or EXPO).'],
      '<rect x="20" y="10" width="200" height="100" rx="4" class="code"/>' + ['CPU     ✓', 'RAM 32GB ✓', 'SSD 1TB ✓', 'XMP  [AAN]'].map((c, i) => tx(36, 34 + i * 20, i === 3 ? L(c, 'XMP  [ON]') : c, 'small codetx')).join('')],
  ],
  'pcb-besturingssysteem-erop': [
    [['Je nieuwe SSD is nog leeg, dus de opstartchip vindt niets om te starten.', 'Your new SSD is still empty, so the startup chip finds nothing to start.'],
      ssd(30, 50) + tx(80, 40, L('leeg', 'empty'), 'mid small') + lamp(190, 60, true, 12) + tx(190, 92, 'BOOT', 'mid tiny')],
    [['Op een andere computer maak je een opstart-stick. Daarmee start je de nieuwe pc.', 'On another computer you make a boot stick. You start the new PC with it.'],
      device(50, 50, '') + '<path d="M80 60h30" class="arrow"/>' + '<rect x="116" y="48" width="50" height="22" rx="5" class="part"/><rect x="166" y="52" width="16" height="14" class="usb"/>' + '<path d="M190 60h14" class="arrow"/>' + '<rect x="206" y="36" width="26" height="50" rx="3" class="case"/>'],
    [['Daarna komen updates en stuurprogramma’s. Dat zijn kleine programma’s die vertellen hoe je wifi, geluid en videokaart werken.', 'Then come updates and device drivers. Those are small programs that explain how your Wi-Fi, sound and graphics card work.'],
      ['wifi', L('geluid', 'sound'), 'GPU'].map((c, i) => '<rect x="' + (14 + i * 76) + '" y="40" width="64" height="34" rx="6" class="appicon"/>' + tx(46 + i * 76, 61, c, 'mid tiny chiptx') + tx(46 + i * 76, 98, '✓', 'mid ok')).join('')],
  ],
  'pcb-een-oude-laptop-sneller': [
    [['De processor staat stil terwijl hij op de schijf of het volle werkgeheugen wacht.', 'The processor stands still while it waits for the disk or the full working memory.'],
      cpu(40, 56, 40) + '<path d="M66 56H104" class="arrow dash"/>' + '<circle cx="150" cy="56" r="34" class="part"/><circle cx="150" cy="56" r="6" class="bg"/><path d="M200 96L160 50" class="w thick"/>' + tx(40, 106, L('wacht…', 'waits…'), 'mid tiny')],
    [['Een SSD in plaats van de harde schijf: dezelfde maat, dezelfde stekker.', 'An SSD instead of the hard disk: the same size, the same plug.'],
      '<rect x="14" y="30" width="80" height="56" rx="4" class="part"/><circle cx="54" cy="58" r="20" class="bg"/>' + tx(54, 104, 'HDD', 'mid tiny') + '<path d="M104 58H132" class="arrow"/>' + '<rect x="142" y="30" width="80" height="56" rx="4" class="chip"/>' + tx(182, 62, 'SSD', 'mid small chiptx') + tx(182, 104, L('2 min → 30 s', '2 min → 30 s'), 'mid tiny')],
    [['Een extra latje in een lege sleuf, als het geheugen niet vastgesoldeerd is.', 'An extra stick in an empty slot, if the memory is not soldered on.'],
      '<rect x="20" y="70" width="200" height="14" rx="2" class="slot filled"/>' + '<g class="drop-in">' + ram(60, 26, 120, 4) + '</g>' + '<rect x="20" y="92" width="200" height="14" rx="2" class="slot"/>' + tx(120, 18, 'DDR4', 'mid tiny')],
    [['Zoek het typenummer op en kijk in de handleiding wat er past.', 'Look up the type number and check in the manual what fits.'],
      '<path d="M20 84H130L140 96H10Z" class="case"/><rect x="28" y="30" width="96" height="54" rx="3" class="screen"/>' + paper(160, 18, 64, 84) + tx(192, 42, 'SSD ✓', 'mid tiny') + tx(192, 62, 'DDR4 ✓', 'mid tiny') + tx(192, 82, L('sleuf: 1', 'slot: 1'), 'mid tiny')],
  ],
  'pcb-stof-en-koelpasta': [
    [['De warmte gaat door een warmtebuisje naar de vinnen, en de ventilator blaast hem naar buiten.', 'The heat goes through a heat pipe to the fins, and the fan blows it outside.'],
      cpu(36, 70, 36) + '<path d="M36 52V30H150" class="w thick"/>' + '<rect x="150" y="14" width="40" height="34" rx="2" class="fin"/>' + fan(120, 84, 22) + '<path d="M196 30H230" class="arrow"/>' + tx(212, 60, L('warm', 'warm'), 'mid tiny')],
    [['Te heet, dan remt de processor zichzelf af: hij gaat langzamer tikken.', 'Too hot, and the processor slows itself down: it ticks more slowly.'],
      '<rect x="30" y="14" width="18" height="84" rx="9" class="part"/><rect x="34" y="24" width="10" height="70" rx="5" class="hot"/>' + tx(39, 112, '100 °C', 'mid tiny') + cpu(150, 56, 44) + '<path d="M184 40L214 56L184 72" class="w"/>' + tx(150, 104, L('½ snelheid', '½ speed'), 'mid tiny')],
    [['Blaas het stof weg en houd de ventilator stil.', 'Blow the dust out and hold the fan still.'],
      fan(80, 60, 30) + [0, 1, 2, 3, 4].map((i) => '<circle cx="' + (130 + i * 18) + '" cy="' + (40 + (i % 2) * 30) + '" r="3" class="iron"/>').join('') + '<path d="M20 30L50 46" class="arrow"/><circle cx="80" cy="60" r="7" class="finger"/>'],
    [['Oude pasta weg, een nieuw erwtje in het midden.', 'Old paste off, a new pea in the middle.'],
      cpu(60, 60, 60) + '<rect x="40" y="40" width="40" height="40" rx="6" class="paste"/>' + tx(60, 108, L('oud', 'old'), 'mid tiny') + '<path d="M102 60H138" class="arrow"/>' + cpu(180, 60, 60) + '<circle cx="180" cy="60" r="6" class="paste"/>' + tx(180, 108, L('nieuw', 'new'), 'mid tiny')],
  ],
  'pcb-een-nieuwe-accu': [
    [['Na honderden keren laden houdt een accu minder vast.', 'After hundreds of charges a battery holds less.'],
      '<rect x="20" y="30" width="80" height="44" rx="5" class="part"/><rect x="100" y="44" width="6" height="16" class="iron"/><rect x="24" y="34" width="72" height="36" rx="3" class="app a0"/>' + tx(60, 94, L('nieuw', 'new'), 'mid tiny') +
      '<rect x="132" y="30" width="80" height="44" rx="5" class="part"/><rect x="212" y="44" width="6" height="16" class="iron"/><rect x="136" y="34" width="56" height="36" rx="3" class="app a1"/>' + tx(172, 94, '80 %', 'mid tiny')],
    [['Onder de bodemplaat: schroefjes los, stekkertje los, nieuwe accu erin.', 'Under the base plate: screws out, small plug off, new battery in.'],
      '<rect x="14" y="20" width="212" height="84" rx="6" class="case"/>' + '<rect x="40" y="58" width="120" height="34" rx="4" class="part"/>' + '<path d="M160 74H190V50" class="w"/>' + [[26, 32], [214, 32], [26, 92], [214, 92]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="4" class="iron"/>').join('')],
    [['Een opgezwollen accu bolt op. Niet meer gebruiken en nooit doorprikken.', 'A swollen battery bulges. Stop using it and never pierce it.'],
      '<path d="M30 80Q120 10 210 80Z" class="part"/><path d="M30 80H210" class="w"/>' + '<path d="M120 100V60" class="redflag"/>' + tx(120, 112, '✗', 'mid bad')],
    [['Plak de contacten af en breng hem naar de inleverbak.', 'Tape over the contacts and take it to the collection bin.'],
      '<rect x="20" y="40" width="70" height="36" rx="5" class="part"/><rect x="84" y="50" width="16" height="16" class="paper"/>' + '<path d="M114 58H144" class="arrow"/>' + '<path d="M156 40H220L212 104H164Z" class="case"/>' + tx(188, 32, L('inleveren', 'hand in'), 'mid tiny')],
  ],
  'pcb-een-tweede-leven': [
    [['In een laptop zitten koper, goud, aluminium, lithium en kobalt uit mijnen.', 'A laptop contains copper, gold, aluminium, lithium and cobalt from mines.'],
      '<path d="M10 104L60 52L100 82L140 46L200 104Z" class="part"/>' + [['Cu', 40], ['Au', 82], ['Al', 124], ['Li', 166], ['Co', 208]].map(([c, x]) => '<circle cx="' + x + '" cy="22" r="13" class="bubble"/>' + tx(+x, 26, String(c), 'mid tiny')).join('')],
    [['Het meeste kost het maken, niet het opladen.', 'Making it costs most, not charging.'],
      '<rect x="50" y="20" width="44" height="80" class="bar strong"/>' + tx(72, 114, L('maken', 'making'), 'mid tiny') + '<rect x="146" y="80" width="44" height="20" class="bar weak"/>' + tx(168, 114, L('opladen', 'charging'), 'mid tiny')],
    [['Repareren of doorgeven, maar eerst je gegevens wissen.', 'Repair or pass on, but first wipe your data.'],
      device(50, 50, L('jij', 'you')) + '<path d="M84 50H156" class="arrow"/>' + device(190, 50, L('ander', 'other')) + tx(120, 40, L('wissen', 'wipe'), 'mid tiny')],
    [['Malen, scheiden met magneten, en smelten.', 'Grinding, separating with magnets, and smelting.'],
      [0, 1, 2, 3, 4, 5].map((i) => '<rect x="' + (16 + (i % 3) * 14) + '" y="' + (40 + Math.floor(i / 3) * 14) + '" width="10" height="10" class="' + (i % 2 ? 'iron' : 'paper') + '"/>').join('') + '<path d="M70 54H100" class="arrow"/>' +
      '<path d="M110 34h20v30a10 10 0 0 0 20 0V34h20v30a30 30 0 0 1 -60 0Z" class="part"/>' + '<path d="M180 54H204" class="arrow"/>' + '<rect x="208" y="40" width="24" height="28" rx="2" class="gold"/>'],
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

/* ---------- Rekenen met lampjes ---------- */
const R_COL: Record<string, string> = { a: '#e23b3b', b: '#2f7fd8', s: '#f5c400', c: '#2fa65a' };
/** Een rij lampjes in een som: x is het midden van het rechter lampje, de rest staat links ervan. */
function bitRow(xr: number, y: number, bits: number[], c: keyof typeof R_COL, label = '', values = false): string {
  const n = bits.length;
  return bits.map((b, i) => { const x = xr - (n - 1 - i) * 30; return '<circle cx="' + x + '" cy="' + y + '" r="9" class="rk-l" style="fill:' + (b ? R_COL[c] : 'var(--surface)') + ';stroke:' + R_COL[c] + '"/>' + (values ? tx(x, y - 15, String(2 ** (n - 1 - i)), 'mid tiny') : ''); }).join('') +
    (label ? tx(xr - n * 30 - 4, y + 5, label, 'small') : '');
}
const bar = (x1: number, x2: number, y: number): string => wire('M' + x1 + ' ' + y + 'H' + x2);
const gateBox = (x: number, y: number, name: string): string => '<rect x="' + x + '" y="' + y + '" width="64" height="30" rx="6" class="part"/>' + tx(x + 32, y + 20, name, 'mid small');
const REKEN: Record<string, Art[]> = {
  'reken-schakelaar-en-lampje': [
    [['De stroom gaat van plus, door het lampje, terug naar min.', 'The current goes from plus, through the light, back to minus.'], wire(LOOP) + flow(LOOP) + battery(30, 60) + lamp(210, 60, true)],
    [['Is de schakelaar open, dan is het lampje uit: 0. Is hij dicht, dan is het lampje aan: 1.', 'When the switch is open, the light is off: 0. When it is closed, the light is on: 1.'],
      turns([false, true].map((on) => wire('M30 60V28H105M135 28H210V92H30Z') + (on ? flow(LOOP) : '') + battery(30, 60) + lamp(210, 60, on) + toggle(105, 28, on ? 'dicht' : 'open') + tx(120, 112, on ? '1' : '0', 'mid big')))],
    [['Na elkaar moeten ze allebei dicht (EN). Naast elkaar is één genoeg (OF).', 'One after the other both must be closed (AND). Side by side one is enough (OR).'],
      turns([twoSwitches(false, true, true) + tx(120, 112, L('na elkaar: EN', 'one after the other: AND'), 'mid small'), twoSwitches(true, true, false) + tx(120, 112, L('naast elkaar: OF', 'side by side: OR'), 'mid small')])],
  ],
  'reken-lampjes-zijn-getallen': [
    [['Eén lampje kan alleen 0 of 1 zeggen.', 'One light can only say 0 or 1.'], turns([0, 1].map((b) => bitRow(120, 60, [b], 's') + tx(120, 100, String(b), 'mid big')))],
    [['Van rechts naar links zijn de lampjes 1, 2, 4 en 8 waard. Elk lampje is dubbel zoveel waard als zijn buurman.', 'From right to left the lights are worth 1, 2, 4 and 8. Each light is worth twice as much as its neighbour.'], bitRow(180, 66, [1, 1, 1, 1], 's', '', true) + tx(120, 104, '8  4  2  1', 'mid small')],
    [['De lampjes 4 en 1 branden, dus het getal is 4 + 1 = 5.', 'The lights 4 and 1 are on, so the number is 4 + 1 = 5.'], bitRow(165, 60, [0, 1, 0, 1], 's', '', true) + tx(120, 100, '4 + 1 = 5', 'mid')],
  ],
  'reken-optellen': [
    [['Je rekent per kolom, bijvoorbeeld 0 + 1 = 1.', 'You work per column, for example 0 + 1 = 1.'], bitRow(150, 30, [0], 'a', '') + bitRow(150, 60, [1], 'b', '+') + bar(120, 170, 78) + bitRow(150, 96, [1], 's', '=')],
    [['1 + 1 past niet in één lampje. Dit lampje gaat uit en je geeft 1 door aan de buurman.', '1 + 1 does not fit in one light. This light goes off and you pass 1 on to the neighbour.'],
      bitRow(150, 14, [1, 0], 'c') + bitRow(150, 40, [0, 1], 'a') + bitRow(150, 64, [0, 1], 'b', '+') + bar(100, 170, 80) + bitRow(150, 98, [1, 0], 's', '=') + '<path d="M150 22Q136 4 122 14" class="w fine"/>' + tx(200, 102, '= 2', 'small')],
    [['ANDERS (XOR) geeft het cijfer, EN (AND) wat je doorgeeft.', 'XOR gives the digit, AND what you carry.'],
      tx(18, 42, 'A', 'small') + tx(18, 88, 'B', 'small') + wire('M30 38H60V30H90M60 38V80H90M30 84H50V44H90M50 84V94H90') + gateBox(90, 18, 'XOR') + gateBox(90, 72, 'AND') +
      wire('M154 33H180M154 87H180') + lamp(194, 33, true, 9) + lamp(194, 87, false, 9) + tx(212, 37, L('cijfer', 'digit'), 'tiny') + tx(212, 91, L('door', 'carry'), 'tiny')],
  ],
  'reken-aftrekken': [
    [['Je rekent per kolom: 1 − 1 = 0 en 1 − 0 = 1.', 'You work per column: 1 − 1 = 0 and 1 − 0 = 1.'], bitRow(150, 30, [1, 1], 'a') + bitRow(150, 60, [1, 0], 'b', '−') + bar(100, 170, 78) + bitRow(150, 96, [0, 1], 's', '=')],
    [['Bij 0 − 1 leen je 1 van de buurman. Die 1 is hier 2 waard.', 'For 0 − 1 you borrow 1 from the neighbour. That 1 is worth 2 here.'],
      bitRow(150, 14, [1, 0], 'c') + bitRow(150, 40, [1, 0], 'a') + bitRow(150, 64, [0, 1], 'b', '−') + bar(100, 170, 80) + bitRow(150, 98, [0, 1], 's', '=') + '<path d="M120 22Q136 4 150 14" class="w fine"/>' + tx(200, 102, '2 − 1', 'small')],
    [['De chip draait B om en telt er 1 bij.', 'The chip flips B and adds 1.'], turns([bitRow(170, 50, [0, 1, 0, 1], 'b', 'B') + tx(120, 96, 'B = 5', 'mid small'), bitRow(170, 50, [1, 0, 1, 0], 'b', L('om', 'flip')) + tx(120, 96, L('omgedraaid, + 1', 'flipped, + 1'), 'mid small')])],
  ],
  'reken-keer': [
    [['3 × 5 = 5 + 5 + 5 = 15.', '3 × 5 = 5 + 5 + 5 = 15.'], bitRow(170, 16, [0, 1, 0, 1], 'b') + bitRow(170, 40, [0, 1, 0, 1], 'b', '+') + bitRow(170, 64, [0, 1, 0, 1], 'b', '+') + bar(70, 190, 80) + bitRow(170, 98, [1, 1, 1, 1], 's', '=') + tx(210, 102, '15', 'small')],
    [['De teller telt af: 3, 2, 1, 0. Dan stopt de machine.', 'The counter counts down: 3, 2, 1, 0. Then the machine stops.'], turns([3, 2, 1, 0].map((n) => bitRow(150, 50, [n >> 1 & 1, n & 1], 'c', L('teller', 'counter')) + tx(120, 100, String(n), 'mid big')), 4)],
    [['Schuif je alles één plek naar links, dan wordt 5 het getal 10.', 'Shift everything one place to the left, and 5 becomes 10.'], turns([bitRow(170, 54, [0, 1, 0, 1], 's') + tx(120, 100, '5', 'mid big'), bitRow(170, 54, [1, 0, 1, 0], 's') + tx(120, 100, '10', 'mid big')])],
  ],
  'reken-delen': [
    [['Van 13 haal je steeds 4 af: 9, 5, 1. Er paste dus drie keer 4 in.', 'Take 4 away from 13 again and again: 9, 5, 1. So 4 fitted three times.'], turns([13, 9, 5, 1].map((n) => bitRow(170, 50, [n >> 3 & 1, n >> 2 & 1, n >> 1 & 1, n & 1], 's') + tx(120, 100, String(n), 'mid big')), 4)],
    [['De teller staat op 3 en er blijft 1 over. 13 gedeeld door 4 is dus 3 rest 1.', 'The counter is at 3 and 1 is left over. So 13 divided by 4 is 3 remainder 1.'], bitRow(170, 36, [0, 0, 1, 1], 'c', L('teller', 'counter')) + bitRow(170, 76, [0, 0, 0, 1], 's', L('rest', 'remainder')) + tx(120, 112, '13 ÷ 4 = 3 r 1', 'mid small')],
    [['Schuif je naar rechts, dan wordt 7 het getal 3. Het lampje van 1 valt eraf.', 'Shift to the right, and 7 becomes 3. The light for 1 falls off.'], turns([bitRow(170, 54, [0, 1, 1, 1], 's') + tx(120, 100, '7', 'mid big'), bitRow(170, 54, [0, 0, 1, 1], 's') + bitRow(210, 54, [1], 'c') + tx(120, 100, '3  r 1', 'mid big')])],
  ],
};

/* Het verhaal: wat een computer doet, schakelaartjes en de reis. */
const step = (x: number, y: number, label: string): string => '<rect x="' + (x - 34) + '" y="' + (y - 16) + '" width="68" height="32" rx="8" class="part"/>' + tx(x, y + 5, label, 'mid small');
const VERHAAL: Record<string, Art[]> = {
  'verhaal-wat-doet-een-computer': [
    [['De letter A is voor een computer het getal 65.', 'To a computer the letter A is the number 65.'], tx(40, 52, 'A', 'big') + tx(84, 52, '= 65', 'mid') + bitRow(225, 92, [0, 1, 0, 0, 0, 0, 0, 1], 's')],
    [['Acht draadjes, elk aan of uit, maken samen een getal van 0 tot 255.', 'Eight wires, each on or off, together make a number from 0 to 255.'],
      turns([bitRow(225, 52, [0, 0, 0, 0, 0, 0, 0, 0], 's') + tx(120, 100, '0', 'mid big'), bitRow(225, 52, [0, 1, 0, 0, 0, 0, 0, 1], 's') + tx(120, 100, '65', 'mid big'), bitRow(225, 52, [1, 1, 1, 1, 1, 1, 1, 1], 's') + tx(120, 100, '255', 'mid big')])],
    [['Een computer onthoudt, rekent en laat zien, steeds opnieuw.', 'A computer remembers, calculates and shows, over and over.'],
      step(44, 50, L('onthoud', 'remember')) + step(120, 50, L('reken', 'calculate')) + step(196, 50, L('laat zien', 'show')) + wire('M78 50H86M154 50H162') + '<path d="M196 66V92H44V66" class="w fine"/>' + tx(120, 108, L('miljarden keren per seconde', 'billions of times a second'), 'mid tiny')],
  ],
  'verhaal-schakelaartjes': [
    [['De stroom gaat van plus, door het lampje, terug naar min.', 'The current goes from plus, through the light, back to minus.'], wire(LOOP) + flow(LOOP) + battery(30, 60) + lamp(210, 60, true)],
    [['Bij een stroomdeurtje zet een klein beetje stroom op B de grote stroom aan.', 'In a valve, a little current on B switches the big current on.'], transistor('basis')],
    [['Het lampje van de eerste schakeling bedient de tweede.', 'The light of the first circuit controls the second.'],
      turns([false, true].map((on) => wire('M20 40H70') + toggle(45, 40, on ? 'dicht' : 'open') + lamp(90, 40, on, 10) + wire('M100 40H150V60') + '<circle cx="150" cy="72" r="12" class="part"/>' + tx(150, 76, 'T', 'mid tiny') + wire('M150 84V96H190') + lamp(205, 96, on, 10) + tx(120, 116, on ? L('allebei aan', 'both on') : L('allebei uit', 'both off'), 'mid tiny')))],
  ],
};

const CARDS: Record<string, Art[]> = { ...DIEP, ...NET, ...SEC, ...INT, ...ALT, ...SEC_VAK, ...NET_VAK, ...AI, ...PC, ...REKEN, ...VERHAAL, ...AI_VERHAAL, ...AI_OMJEHEEN, ...AI_STAP_ART, ...VAK_ART, ...AI_VAK_ART, ...PAD_VERHAAL_ART, ...GESCHIEDENIS_ART, ...APPARATEN_ART, ...BEVEILIGING_ART, ...RUIMTEVAART_ART, ...IDEEEN_ART, ...SOFTWARE_ART, ...PRIVACY_ART, ...MENS_TOEZICHT_ART, ...CHATBOT_GEGEVENS_ART, ...DATA_VERTROUWEN_ART, ...KETEN_ART, ...DRAADLOOS_ART, ...ENERGIE_VAK_ART, ...AI_SCHAAL_ART, ...WEB_ART };
/* Deep dive Hoe AI werkt (18 dec 2026): op een eigen regel, zodat nieuwe hoofdstukken elkaar niet in de weg zitten. */
Object.assign(CARDS, AI_DIEP_ART);
Object.assign(CARDS, KIEZEN_ART);
Object.assign(CARDS, STORING_ART);
Object.assign(CARDS, LICHAAM_ART);
Object.assign(CARDS, HEELAL_ART);
Object.assign(CARDS, RUIMTE_REKEN_ART);
Object.assign(CARDS, ENERGIE_ART);
Object.assign(CARDS, ENERGIE_THUIS_ART, ENERGIE_STORING_ART);
Object.assign(CARDS, WISKUNDE_ART);
Object.assign(CARDS, MAAK_UITLEG_ART);
Object.assign(CARDS, ANALOOG_ART);
Object.assign(CARDS, QUANTUM_ART);
Object.assign(CARDS, FPGA_ART);
Object.assign(CARDS, OS_ART);
Object.assign(CARDS, BITBREEDTE_ART);
Object.assign(CARDS, AI_PRAKTIJK_ART);
Object.assign(CARDS, AI_DENKEN_ART);
Object.assign(CARDS, AI_ZIEN_ART);
Object.assign(CARDS, MAAK_BINNEN_ART);
Object.assign(CARDS, AI_PADEN_ART);
Object.assign(CARDS, AI_GEBRUIKEN_ART);
Object.assign(CARDS, AI_WERELD_ART);
Object.assign(CARDS, AI_WERK_ART);
Object.assign(CARDS, AI_BOUW_ART);
Object.assign(CARDS, AI_GEBRUIKEN_MEER_ART);
Object.assign(CARDS, AI_WERK_MEER_ART);
Object.assign(CARDS, AI_WERELD_MEER_ART);
Object.assign(CARDS, PROGRAMMEREN_ART);
Object.assign(CARDS, AI_KERN_MEER_ART);
Object.assign(CARDS, AI_BINNEN_MEER_ART);
Object.assign(CARDS, NEPSTEM_ART);
Object.assign(CARDS, AARDE_ART);
Object.assign(CARDS, AUTO_ART);
Object.assign(CARDS, DATABASE_ART);
Object.assign(CARDS, FABRIEK_ART);
Object.assign(CARDS, AI_DOORBRAAK_ART);
Object.assign(CARDS, AI_ONTSTAAN_ART);
Object.assign(CARDS, WACHTTIJD_ART);
Object.assign(CARDS, HOEKEN_ART);
Object.assign(CARDS, LICHT_ART);
Object.assign(CARDS, KRACHT_ART);
Object.assign(CARDS, WIS_AI_ART);
Object.assign(CARDS, AI_MAAT_ART);
Object.assign(CARDS, AI_GEWICHT_ART);
Object.assign(CARDS, AI_SCORE_ART);
Object.assign(CARDS, AI_VORM_ART);
Object.assign(CARDS, AI_GROEI_ART);
Object.assign(CARDS, AI_ZELF_MAKEN_ART);
Object.assign(CARDS, TREIN_ART);
Object.assign(CARDS, MAAN_ART);
Object.assign(CARDS, PRINTEN_ART);
Object.assign(CARDS, ECHT_APPARAAT_ART);
Object.assign(CARDS, TEGELIJK_ART);
Object.assign(CARDS, KANS_ART);
Object.assign(CARDS, SLIM_HUIS_ART);
Object.assign(CARDS, OPLICHTING_ART);
Object.assign(CARDS, KERNENERGIE_ART);
Object.assign(CARDS, VLIEGEN_ART);
Object.assign(CARDS, MALWARE_ART);
Object.assign(CARDS, AI_DATA_ART);
/* Tekeningen bij de extra uitlegkaarten komen achter de tekeningen die de les al had. */
for (const [slug, extra] of [...Object.entries(AI_VERDIEPING_ART), ...Object.entries(NIVEAU_ART), ...Object.entries(MEER_ART), ...Object.entries(UITBREIDING_ART)]) CARDS[slug] = [...(CARDS[slug] ?? []), ...extra];
/** De tekening bij uitlegkaart n van een kijkles, met onderschrift. Leeg als er geen is. */
export function lessonArt(slug: string, n: number): string {
  const a = CARDS[slug]?.[n];
  return a ? artFigure(lang === 'en' ? a[0][1] : a[0][0], a[1]) : '';
}
/** De kleine tekening bij stap n van Maak het zelf. */
export const makeArt = (slug: string, n: number): string => (MAKE[slug]?.[n] ? artThumb(MAKE[slug][n]) : '');
/** Voor de tests: welke lessen en kaarten een tekening hebben. */
export const lessonArtKeys = (): { slug: string; cards: number; make: number }[] =>
  [...new Set([...Object.keys(CARDS), ...Object.keys(MAKE)])].map((slug) => ({ slug, cards: CARDS[slug]?.length ?? 0, make: MAKE[slug]?.length ?? 0 }));
/** De tekening van de eerste uitlegkaart, zonder onderschrift: het plaatje van de les in de overzichten. */
export const coverArt = (slug: string): string => (CARDS[slug]?.[0] ? artThumb(CARDS[slug][0][1]) : '');
