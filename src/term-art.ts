/**
 * Eén tekening per begrip, met een korte rustige animatie waar beweging iets uitlegt
 * (stroom die rondloopt, een klok die tikt, een teller die telt). Alles is zelfgetekende SVG:
 * het werkt offline en haalt niets van buiten. Wie minder beweging wil, ziet een stilstaand plaatje.
 * De opmaak staat in term-art.css; de poorten komen uit gate-art.ts.
 */
import { gateShape, gateShort } from './gate-art';
import type { GateName } from './theory-core';
import { lang, t } from './i18n';
import { chipById } from './content/chips';
import { chipPinout } from './chip-view';
import { symbol } from './icons';
import './term-art.css';

const text = (x: number, y: number, s: string, cls = ''): string => '<text x="' + x + '" y="' + y + '" class="tx ' + cls + '">' + s + '</text>';
/**
 * Tekst in een tekening. Begint de tekst met {sun}, {moon}, {rain}, {bolt} of {scales}, dan wordt dat teken getekend
 * met een icoon uit icons.ts. Zo staat er nooit een emoji in een tekening (tests/emoji.test.ts).
 */
export const tx = (x: number, y: number, s: string, cls = ''): string => {
  const m = /^\{(\w+)\}/.exec(s), name = m?.[1];
  if (!m || !name) return text(x, y, s, cls);
  const cl = cls.split(/\s+/), fs = cl.includes('big') ? 20 : cl.includes('tiny') ? 8 : cl.includes('small') ? 11 : 13;
  const size = Math.max(12, Math.round(fs * 1.15)), rest = s.slice(m[0].length).trim(), gap = rest ? fs * 0.35 : 0, w = size + gap + rest.length * fs * 0.6;
  const x0 = cl.includes('mid') ? x - w / 2 : cl.includes('end') ? x - w : x;
  const keep = cl.filter((c) => c && c !== 'mid' && c !== 'end').join(' ');
  return symbol(name, +(x0 + size / 2).toFixed(1), +(y - fs * 0.36).toFixed(1), size, keep) + (rest ? text(+(x0 + size + gap).toFixed(1), y, rest, keep) : '');
};
export const wire = (d: string, cls = ''): string => '<path d="' + d + '" class="w ' + cls + '"/>';
export const flow = (d: string, cls = ''): string => '<path d="' + d + '" class="flow ' + cls + '"/>';

/** Batterij op een staand draadje: lange streep is plus, korte dikke streep is min. */
export const battery = (x: number, y: number): string =>
  '<rect x="' + (x - 14) + '" y="' + (y - 6) + '" width="28" height="12" class="bg"/>' +
  '<path d="M' + (x - 13) + ' ' + (y - 4) + 'H' + (x + 13) + '" class="w"/><path d="M' + (x - 7) + ' ' + (y + 4) + 'H' + (x + 7) + '" class="w thick"/>' +
  tx(x - 24, y - 1, '+', 'plus') + tx(x - 24, y + 11, '−', 'min');
/** Stroomrem met gekleurde ringen, liggend op een draadje. */
export const resistor = (x: number, y: number, bands: string[] = [], w = 34): string =>
  '<rect x="' + (x - w / 2) + '" y="' + (y - 7) + '" width="' + w + '" height="14" rx="4" class="part"/>' +
  bands.map((c, i) => '<rect x="' + (x - w / 2 + 5 + i * (w - 12) / Math.max(1, bands.length - 1) - 1.5) + '" y="' + (y - 7) + '" width="3.5" height="14" fill="' + c + '"/>').join('');
/** Lampje: een rondje dat geel gloeit als het aan is. Met blink knippert het mee met de schakelaar. */
export const lamp = (x: number, y: number, on: boolean | 'blink' | 'dim' = true, r = 11): string =>
  (on === 'dim' ? '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="lamp dim"/><path d="M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0-10l-10 10" class="w fine"/>' : '') + (on === 'dim' ? '' : (on ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 7) + '" class="halo' + (on === 'blink' ? ' sync' : '') + '"/>' : '') +
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="lamp' + (on === true ? ' on' : on === 'blink' ? ' sync-on' : '') + '"/>' +
  '<path d="M' + (x - 5) + ' ' + (y - 5) + 'l10 10m0-10l-10 10" class="w fine"/>');
/** Schakelaar op een liggend draadje van x tot x+30: open, dicht of heen en weer. */
export const toggle = (x: number, y: number, state: 'open' | 'dicht' | 'tik'): string =>
  '<rect x="' + (x + 1) + '" y="' + (y - 5) + '" width="28" height="10" class="bg"/>' +
  '<circle cx="' + x + '" cy="' + y + '" r="3" class="dot"/><circle cx="' + (x + 30) + '" cy="' + y + '" r="3" class="dot"/>' +
  '<path d="M' + x + ' ' + y + 'h30" class="w lever ' + state + '" style="transform-origin:' + x + 'px ' + y + 'px"/>';
/** Een kring als rechthoek, met batterij links en lampje rechts. */
export const LOOP = 'M30 60V28H210V92H30Z';
const loop = (on: boolean, top = ''): string => wire(LOOP) + (on ? flow(LOOP) : '') + battery(30, 60) + lamp(210, 60, on) + top;

/** Waarheidstabel naast een poort; de rijen lichten om de beurt op. */
const OUT: Record<string, (a: number, b: number) => number> = { AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), NOT: (a) => 1 - a };
const rows = (g: GateName): number[][] => (g === 'NOT' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]);
function table(g: GateName, x: number): string {
  const f = OUT;
  const head = g === 'NOT' ? ['A', 'Q'] : ['A', 'B', 'Q'];
  return '<g class="truth">' + head.map((h, i) => tx(x + i * 18, 20, h, 'head')).join('') +
    rows(g).map((r, j) => {
      const q = f[g](r[0], r[1] ?? 0), y = 36 + j * 18;
      return '<g class="row r' + rows(g).length + '" style="animation-delay:' + j * 1.5 + 's"><rect x="' + (x - 7) + '" y="' + (y - 12) + '" width="' + (head.length * 18 + 2) + '" height="16" rx="4" class="rowbg"/>' +
        r.map((v, i) => tx(x + i * 18, y, String(v))).join('') + tx(x + r.length * 18, y, String(q), q ? 'one' : '') + '</g>';
    }).join('') + '</g>';
}
const gate = (g: GateName): string =>
  wire(g === 'NOT' ? 'M12 60H48' : 'M12 50H48M12 70H48') + tx(4, g === 'NOT' ? 64 : 54, 'A', 'small') + (g === 'NOT' ? '' : tx(4, 74, 'B', 'small')) +
  turns(rows(g).map((r) => { const q = OUT[g](r[0], r[1] ?? 0) === 1; return gateShape(g, 48, 60, q) + lamp(122, 60, q, 9) + r.map((v, i) => tx(28, (g === 'NOT' ? 56 : 46 + i * 20), String(v), 'small' + (v ? ' one' : ''))).join(''); })) + table(g, 160);

/** Getekend chipje met inkeping en pootjes; pin 1 kan oplichten. */
export function chip(x: number, y: number, label: string, pins = 7, mark = 0): string {
  const w = pins * 16 + 8;
  let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="4" class="chip"/><path d="M' + x + ' ' + (y + 14) + 'a6 6 0 0 1 0 12" class="notch"/>' + tx(x + w / 2, y + 25, label, 'chiptx mid');
  for (let i = 0; i < pins; i++) {
    const px = x + 8 + i * 16;
    s += '<rect x="' + px + '" y="' + (y + 40) + '" width="6" height="9" class="pinleg' + (mark === i + 1 ? ' hot' : '') + '"/><rect x="' + px + '" y="' + (y - 9) + '" width="6" height="9" class="pinleg"/>';
  }
  return s;
}
/** Teksten die om de beurt in beeld komen (zonder animatie staat de eerste er). */
export const turns = (items: string[], n = items.length): string => items.map((s, i) => '<g class="turn t' + n + (i === 0 ? ' first' : '') + '" style="animation-delay:' + i * 1.5 + 's">' + s + '</g>').join('');

/** NPN-schakelaar (transistor) met de poot die bij het begrip hoort gemarkeerd. */
export function transistor(mark: 'basis' | 'collector' | 'emitter' | '' = ''): string {
  const hot = (k: string) => (mark === k ? ' hot' : '');
  return wire('M128 8V40M128 80V112') + flow('M128 8V40L110 52M110 68L128 80V112', 'big') + flow('M40 60H108', 'small-flow') +
    '<circle cx="120" cy="60" r="24" class="part"/>' +
    '<path d="M40 60H110" class="w' + hot('basis') + '"/><path d="M110 46V74" class="w thick' + hot('basis') + '"/>' +
    '<path d="M110 54L128 42V8" class="w' + hot('collector') + '"/><path d="M110 66L128 78V112" class="w' + hot('emitter') + '"/><path d="M121 70l7 8-10 1" class="w' + hot('emitter') + '"/>' +
    tx(40, 52, 'B', 'small' + hot('basis')) + tx(136, 24, 'C', 'small' + hot('collector')) + tx(136, 104, 'E', 'small' + hot('emitter')) +
    (mark === 'basis' ? tx(170, 64, t('stuurt'), 'note') : mark === 'collector' ? tx(170, 28, t('stroom in'), 'note') : mark === 'emitter' ? tx(170, 100, t('naar min'), 'note') : tx(10, 108, t('klein stuurt groot'), 'note'));
}
/** LED met lange poot (plus, anode) en korte poot (min, kathode). */
function ledLegs(mark: 'anode' | 'kathode' | ''): string {
  return '<g transform="translate(-40 0)"><path d="M100 20a20 20 0 0 1 40 0v38h-40z" class="lens"/><rect x="96" y="58" width="48" height="6" rx="2" class="lens"/>' +
    '<path d="M110 64V112" class="leg' + (mark === 'anode' ? ' hot' : '') + '"/><path d="M130 64V98" class="leg' + (mark === 'kathode' ? ' hot' : '') + '"/>' +
    tx(86, 104, '+', 'plus big') + tx(140, 96, '−', 'min big') + '<circle cx="120" cy="30" r="26" class="halo"/></g>' +
    (mark === 'anode' ? tx(122, 70, t('anode: lange poot'), 'note') : mark === 'kathode' ? tx(122, 70, t('kathode: korte poot'), 'note') : '');
}

/** Het teken voor spanning: U in het Nederlands, V in het Engels. */
const U = (): string => (lang === 'en' ? 'V' : 'U');
type Art = readonly [caption: string, svg: string];
const BANDS: Record<string, string[]> = {
  r220: ['#d02a2a', '#d02a2a', '#7a4a21', '#c9a227'], r1k: ['#7a4a21', '#222', '#d02a2a', '#c9a227'],
  r10k: ['#7a4a21', '#222', '#ef7d12', '#c9a227'], r100k: ['#7a4a21', '#222', '#e7cf1d', '#c9a227'],
};
const ohms = (id: string, label: string): Art => [
  t('De ringen lees je van links naar rechts. De gouden ring staat rechts.'),
  wire('M10 60H230') + resistor(120, 60, BANDS[id], 120) + tx(120, 100, label, 'mid big'),
];

function arts(): Record<string, Art> {
  return {
    stroom: [t('Stroom loopt rond: van plus, door het lampje, terug naar min.'), loop(true)],
    spanning: [t('Spanning is het duwen tussen twee punten. Een meter laat zien hoe hard.'),
      wire('M60 30V90') + battery(60, 60) + wire('M60 30H150M60 90H150') + '<circle cx="150" cy="60" r="20" class="part"/>' + tx(150, 67, 'V', 'mid big') +
      wire('M150 30V40M150 80V90') + tx(200, 64, lang === 'en' ? '4.5 V' : '4,5 V', 'mid')],
    kring: [t('Staat de schakelaar open, dan is er geen rondje en geen licht. Is hij dicht, dan loopt de stroom rond.'), wire(LOOP) + '<g class="sync-flow">' + flow(LOOP) + '</g>' + battery(30, 60) + lamp(210, 60, 'blink') + toggle(105, 28, 'tik')],
    weerstand: [t('Een stroomrem knijpt de stroom af: minder stroom erachter.'),
      wire('M10 60H230') + flow('M10 60H100', 'big') + flow('M140 60H230', 'thin') + resistor(120, 60, ['#d02a2a', '#d02a2a', '#7a4a21', '#c9a227'], 40) + tx(120, 96, 'Ω', 'mid big')],
    r220: ohms('r220', '220 Ω'), r1k: ohms('r1k', '1 kΩ = 1000 Ω'), r10k: ohms('r10k', '10 kΩ'), r100k: ohms('r100k', '100 kΩ'),
    ldr: [t('Licht maakt de rem kleiner. In het donker remt hij veel meer.'),
      turns([tx(60, 40, '{sun}', 'big sun') + resistor(120, 70, [], 60) + '<path d="M96 40l10 14m6-18l10 14" class="arrow"/>' + tx(200, 76, t('weinig'), 'mid'),
        tx(60, 40, '{moon}', 'big') + resistor(120, 70, [], 60) + tx(200, 76, t('veel'), 'mid')]) + wire('M10 70H90M150 70H170')],
    condensator: [t('Het emmertje (condensator) loopt vol met lading en geeft die daarna weer af.'),
      wire('M10 60H108M132 60H230') + '<path d="M110 36V84M130 36V84" class="w thick"/>' +
      '<rect x="170" y="28" width="40" height="64" rx="4" class="part"/><rect x="172" y="30" width="36" height="60" class="fill-level"/>' + tx(120, 108, 'µF', 'mid small')],
    latch: [t('Eén tik op zetten (S) en het lampje (Q) blijft aan, ook als je loslaat.'),
      tx(14, 38, 'S', 'small') + tx(14, 98, 'Q', 'small') + wire('M30 42H70V24H90V42H230') + wire('M30 102H80V84H230') + '<path d="M80 102V84" class="w dash"/>' +
      tx(150, 66, t('blijft 1'), 'mid note')],
    flipflop: [t('Alleen op de tik van de klok neemt hij de invoer over.'),
      tx(10, 30, 'CLK', 'small') + wire('M40 34H70V18H100V34H140V18H170V34H230') + tx(14, 64, 'D', 'small') + wire('M40 68H120V52H230') +
      tx(14, 100, 'Q', 'small') + wire('M40 104H140V88H230') + '<path d="M140 14V108" class="w dash hot"/>'],
    klok: [t('De klok tikt steeds: aan, uit, aan, uit. Elke tik zet een stap.'),
      '<clipPath id="ta-clip-klok"><rect x="0" y="30" width="240" height="60"/></clipPath><g clip-path="url(#ta-clip-klok)"><g class="scroll">' + wire('M0 80' + 'H20V40H50V80H80'.repeat(1) + 'V40H110V80H140V40H170V80H200V40H230V80H260V40H290V80H320') + '</g></g>' + tx(120, 108, '1 Hz', 'mid small') + lamp(220, 20, 'blink', 8)],
    led: [t('Een lampje (LED) geeft licht als de stroom de goede kant op gaat.'), ledLegs('')],
    breadboard: [t('Vijf gaatjes op een rij zijn onder het bord met elkaar verbonden.'),
      Array.from({ length: 5 }, (_, r) => Array.from({ length: 10 }, (_, c) => '<rect x="' + (30 + c * 18) + '" y="' + (18 + r * 18) + '" width="8" height="8" rx="1.5" class="hole' + (c === 4 ? ' hot' : '') + '"/>').join('')).join('') +
      '<rect x="99" y="14" width="18" height="88" rx="5" class="strip"/>' + tx(120, 116, 'a–e', 'mid small')],
    rail: [t('De lange rijen langs de rand zijn de plus- en minrail.'),
      '<rect x="20" y="22" width="200" height="12" rx="4" class="rail plusrail"/><rect x="20" y="40" width="200" height="12" rx="4" class="rail minrail"/>' +
      Array.from({ length: 10 }, (_, c) => '<rect x="' + (28 + c * 19) + '" y="25" width="6" height="6" class="hole"/><rect x="' + (28 + c * 19) + '" y="43" width="6" height="6" class="hole"/>').join('') +
      tx(10, 32, '+', 'plus') + tx(10, 50, '−', 'min') + Array.from({ length: 3 }, (_, r) => Array.from({ length: 10 }, (_, c) => '<rect x="' + (28 + c * 19) + '" y="' + (68 + r * 14) + '" width="6" height="6" class="hole"/>').join('')).join('')],
    schakelaar: [t('Druk je de knop in, dan sluit de kring en gaat het lampje aan.'),
      wire(LOOP) + '<g class="sync-flow">' + flow(LOOP) + '</g>' + battery(30, 60) + lamp(210, 60, 'blink') + toggle(105, 28, 'tik') + tx(120, 116, '0 → 1', 'mid small')],
    transistor: [t('Een klein stroompje op B laat een grote stroom van C naar E door.'), transistor()],
    basis: [t('De basis (B) is de stuurpoot: daar gaat het kleine stroompje in.'), transistor('basis')],
    collector: [t('Op de collector (C) komt de grote stroom binnen.'), transistor('collector')],
    emitter: [t('Via de emitter (E) gaat de stroom naar min. Het pijltje wijst die kant op.'), transistor('emitter')],
    halfgeleider: [t('Een halfgeleider zit tussen isolator en geleider in.'),
      '<rect x="20" y="50" width="200" height="16" rx="8" class="scale"/>' + tx(30, 40, t('isolator'), 'small') + tx(210, 40, t('geleider'), 'small end') +
      '<circle cx="120" cy="58" r="11" class="marker"/>' + tx(120, 92, 'Si', 'mid big')],
    silicium: [t('Siliciumatomen houden elkaar vast in een net. Een fosforatoom (P) ertussen geeft een los elektron: zo wordt het N.'),
      Array.from({ length: 3 }, (_, r) => Array.from({ length: 5 }, (_, c) => {
        const x = 40 + c * 40, y = 26 + r * 34;
        return (c < 4 ? '<path d="M' + (x + 11) + ' ' + y + 'H' + (x + 29) + '" class="bond"/>' : '') + (r < 2 ? '<path d="M' + x + ' ' + (y + 11) + 'V' + (y + 23) + '" class="bond"/>' : '') +
          '<circle cx="' + x + '" cy="' + y + '" r="10" class="atom' + (r === 1 && c === 2 ? ' dope' : '') + '"/>' + tx(x, y + 4, r === 1 && c === 2 ? 'P' : 'Si', 'mid tiny');
      }).join('')).join('') + '<circle cx="140" cy="60" r="3" class="electron free"/>'],
    elektron: [t('Elektronen zijn de kleine deeltjes die door de draad schuiven.'),
      '<rect x="10" y="44" width="220" height="32" rx="16" class="part"/>' + flow('M20 60H220', 'electrons') + tx(20, 104, '−', 'min big') + tx(220, 104, '+', 'plus big') + tx(120, 104, 'e⁻', 'mid')],
    diode: [t('Een diode laat stroom maar één kant op door, net als een klep.'),
      wire('M10 40H212') + flow('M10 40H212') + '<path d="M108 28V52L132 40Z" class="part"/><path d="M134 28V52" class="w thick"/>' + tx(218, 45, '✓', 'ok') +
      wire('M10 90H212') + '<path d="M132 78V102L108 90Z" class="part"/><path d="M106 78V102" class="w thick"/>' + tx(218, 95, '✗', 'bad')],
    anode: [t('De anode is de pluskant. Bij een lampje is dat de lange poot.'), ledLegs('anode')],
    kathode: [t('De kathode is de minkant: de korte poot en het streepje in het symbool.'), ledLegs('kathode')],
    poort: [t('Een poortwachter (logische poort) kijkt naar zijn ingangen en volgt één vaste regel.'), gate('AND')],
    and: [t('EN: het lampje gaat alleen aan als A én B aan zijn.'), gate('AND')],
    or: [t('OF: het lampje gaat aan als A of B aan is, of allebei.'), gate('OR')],
    xor: [t('ANDERS: het lampje gaat aan als A en B verschillend zijn.'), gate('XOR')],
    nand: [t('NEN doet precies het omgekeerde van EN. Alleen twee enen geven een nul.'), gate('NAND')],
    nor: [t('NOF doet precies het omgekeerde van OF. Alleen twee nullen geven een één.'), gate('NOR')],
    not: [t('NIET draait om: 1 wordt 0 en 0 wordt 1.'), gate('NOT')],
    chip: [t('Een chip heeft een inkeping. Pootje 1 zit ernaast, linksonder.'), chip(56, 38, '74HC08', 7, 1) + tx(64, 112, '1', 'small hot') + tx(64, 26, '14', 'small')],
    pin: [t('Elk pootje heeft een nummer. Je telt tegen de klok in, vanaf de inkeping.'), chip(56, 38, '', 7, 1) +
      turns(Array.from({ length: 7 }, (_, i) => '<rect x="' + (63 + i * 16) + '" y="77" width="8" height="12" class="pin-glow"/>' + tx(66 + i * 16, 104, String(i + 1), 'small mid')))],
    pulldown: [t('Een rem naar min houdt de ingang op 0 zolang de knop los is.'),
      wire('M8 20H25M55 20H90V100M90 60H150') + '<rect x="83" y="70" width="14" height="24" rx="3" class="part"/>' +
      '<path d="M78 100H102M82 105H98M86 110H94" class="w"/><rect x="150" y="45" width="64" height="30" rx="4" class="chip"/>' + tx(182, 64, t('ingang'), 'mid small chiptx') +
      turns([tx(120, 52, '0', 'big mid'), tx(120, 52, '1', 'big mid one')]) + toggle(25, 20, 'tik') + tx(8, 12, '5 V', 'plus small')],
    bit: [t('Eén bit is één lampje: uit is 0, aan is 1.'), lamp(120, 52, 'blink', 20) + turns([tx(120, 108, '0', 'big mid'), tx(120, 108, '1', 'big mid one')])],
    binair: [t('Binair: elk lampje telt mee met zijn eigen waarde. 8 + 2 + 1 = 11.'),
      [8, 4, 2, 1].map((v, i) => lamp(45 + i * 50, 50, v !== 4, 14) + tx(45 + i * 50, 92, String(v), 'mid')).join('') + tx(120, 114, '1011 = 11', 'mid big')],
    carry: [t('1 + 1 = 10: je schrijft 0 en de 1 schuift door naar links.'),
      tx(150, 40, '1', 'big mid') + tx(110, 66, '+', 'big mid') + tx(150, 66, '1', 'big mid') + wire('M90 78H180') + tx(150, 104, '0', 'big mid') + '<g class="carry">' + tx(110, 40, '1', 'mid one') + '</g>'],
    halfadder: [t('Een halve opteller: ANDERS geeft de som, EN geeft de overdracht.'),
      tx(4, 31, 'A', 'small') + tx(4, 101, 'B', 'small') + wire('M18 27H92M18 97H92') + wire('M50 27V77H92M70 97V47H92') +
      '<circle cx="50" cy="27" r="2.5" class="dot"/><circle cx="70" cy="97" r="2.5" class="dot"/>' +
      gateShape('XOR', 92, 37, true) + gateShape('AND', 92, 87, false) + tx(158, 41, t('som'), 'small') + tx(158, 91, t('overdracht'), 'small')],
    eeprom: [t('Een geheugenchip bewaart getallen, ook als de stroom eraf is. Het adres wijst het vakje aan.'),
      Array.from({ length: 4 }, (_, r) => tx(30, 30 + r * 22, String(r), 'small') + Array.from({ length: 8 }, (_, c) => '<rect x="' + (50 + c * 20) + '" y="' + (18 + r * 22) + '" width="16" height="16" rx="3" class="cell' + ((r * 3 + c * 5) % 3 === 0 ? ' set' : '') + '"/>').join('')).join('') +
      turns([0, 1, 2, 3].map((r) => '<rect x="46" y="' + (15 + r * 22) + '" width="164" height="22" rx="5" class="pick"/>'))],
    register: [t('Een register bewaart een paar bits tegelijk. Op de tik worden ze opgeslagen.'),
      [0, 1, 0, 1].map((v, i) => '<rect x="' + (50 + i * 36) + '" y="44" width="30" height="30" rx="5" class="cell' + (v ? ' set' : '') + '"/>' + tx(65 + i * 36, 64, String(v), 'mid')).join('') +
      tx(10, 106, 'CLK', 'small') + wire('M44 110H80V96H100V110H200') + '<path d="M80 96V80" class="arrow"/>'],
    alu: [t('Het rekenblok krijgt twee getallen en een opdracht, en geeft de uitkomst.'),
      '<path d="M70 16L120 16L130 34L140 16L190 16L160 104H100Z" class="chip"/>' + tx(95, 10, 'A', 'small') + tx(165, 10, 'B', 'small') + tx(130, 70, '+  −  ' + gateShort('AND'), 'mid chiptx small') +
      wire('M130 104V118') + tx(140, 118, 'A + B', 'small')],
    segment: [t('Zeven streepjes (segmenten) vormen samen elk cijfer.'),
      turns(['0', '1', '2', '3'].map((d) => seven(d)), 4)],
    decoder: [t('Een decoder maakt van een getal precies één lampje aan.'),
      tx(14, 52, 'A', 'small') + tx(14, 76, 'B', 'small') + wire('M28 48H70M28 72H70') + '<rect x="70" y="20" width="60" height="80" rx="6" class="chip"/>' +
      [0, 1, 2, 3].map((i) => wire('M130 ' + (30 + i * 20) + 'H180')).join('') +
      turns([0, 1, 2, 3].map((i) => lamp(192, 30 + i * 20, true, 7) + tx(50, 40, ['00', '01', '10', '11'][i], 'small mid')))],
    teller: [t('Een teller telt bij elke tik één verder, in binaire cijfers.'),
      turns([0, 1, 2, 3].map((n) => [8, 4, 2, 1].map((v, i) => lamp(55 + i * 44, 50, (n & v) > 0, 13)).join('') + tx(120, 100, String(n), 'big mid')), 4)],
    programma: [t('Een programma is een rijtje opdrachten. De computer doet ze één voor één.'),
      [t('Laad') + ' 2', t('Plus') + ' 1', t('Toon')].map((s, i) => '<rect x="70" y="' + (16 + i * 32) + '" width="130" height="26" rx="6" class="cell"/>' + tx(84, 34 + i * 32, (i + 1) + '. ' + s, 'small')).join('') +
      turns([0, 1, 2].map((i) => '<path d="M40 ' + (29 + i * 32) + 'h20m-8-6 8 6-8 6" class="arrow"/>'), 3)],
    datasheet: [t('Het gegevensblad (datasheet) vertelt welk pootje wat doet en hoeveel stroom mag.'),
      '<rect x="60" y="6" width="120" height="108" rx="4" class="part"/>' + chip(86, 24, '', 4, 1) +
      [0, 1, 2].map((i) => '<path d="M74 ' + (88 + i * 9) + 'H' + (166 - i * 20) + '" class="w fine"/>').join('')],
    multimeter: [t('De twee pennen van het meetapparaat (multimeter) meten de spanning tussen twee plekken, hier 5 volt.'),
      '<rect x="24" y="8" width="76" height="104" rx="10" class="part"/><rect x="34" y="18" width="56" height="26" rx="3" class="bg"/>' + tx(62, 37, lang === 'en' ? '5.00' : '5,00', 'mid') +
      '<circle cx="62" cy="72" r="15" class="part"/><path d="M62 72L52 60" class="w"/>' + tx(40, 62, 'V', 'small mid') +
      '<circle cx="44" cy="102" r="4" class="dot"/><circle cx="80" cy="102" r="4" class="dot"/>' +
      wire('M190 18V102') + battery(190, 60) +
      '<path d="M80 102C120 104 140 22 184 22" class="rail plusrail"/><path d="M44 102C80 122 150 110 184 98" class="rail minrail"/>' +
      '<circle cx="186" cy="22" r="3.5" class="dot"/><circle cx="186" cy="98" r="3.5" class="dot"/>'],
    /* Extra tekeningen voor theoriekaarten, geen eigen begrip. */
    ohm: [t('Spanning = stroom × weerstand. Dek in het driehoekje af wat je zoekt.'),
      tx(120, 26, U() + ' = I × R', 'mid big') + '<path d="M120 40L176 112H64Z" class="part"/><path d="M80 86H160M120 86V112" class="w"/>' +
      tx(120, 76, U(), 'mid big one') + tx(100, 106, 'I', 'mid') + tx(140, 106, 'R', 'mid')],
    lek: [t('Het emmertje lekt langzaam leeg. Verversen vult hem op tijd weer bij.'),
      '<rect x="100" y="16" width="40" height="84" rx="5" class="part"/><rect x="102" y="18" width="36" height="80" class="fill-level leak"/>' +
      '<path d="M92 58H148" class="w dash"/>' + tx(156, 62, '½', 'small') + '<circle cx="120" cy="108" r="3" class="drop"/>'],
    schuif: [t('Bits komen na elkaar binnen en schuiven door tot ze naast elkaar staan.'),
      wire('M10 30H230') + '<g class="slide">' + ['1', '0', '1', '1', '0', '0', '1', '0'].map((b, i) => tx(16 + i * 14, 24, b, 'small' + (b === '1' ? ' one' : ''))).join('') + '</g>' +
      [0, 1, 0, 0, 1, 1, 0, 1].map((b, i) => '<rect x="' + (34 + i * 22) + '" y="62" width="18" height="24" rx="4" class="cell' + (b ? ' set' : '') + '"/>' + tx(43 + i * 22, 79, String(b), 'mid small')).join('') +
      '<path d="M120 40V54m-6-6 6 6 6-6" class="arrow"/>'],
    neuron: [t('Een neuron telt zijn ingangen keer hun gewicht op. Is het genoeg, dan zegt hij ja.'),
      [['1', '×2'], ['1', '×1'], ['0', '×3']].map(([v, w], i) => wire('M24 ' + (24 + i * 36) + 'L108 60', v === '1' ? 'hot' : '') + tx(10, 28 + i * 36, v, 'small' + (v === '1' ? ' one' : '')) + tx(58, 26 + i * 30, w, 'small')).join('') +
      '<circle cx="130" cy="60" r="22" class="part"/>' + tx(130, 66, 'Σ', 'mid big') + tx(130, 104, '3 ≥ 2', 'mid small') + wire('M152 60H190') + lamp(204, 60, true, 10)],
    ascii: [t('Voor de computer is elke letter een getal: A is 65.'),
      [['A', '65', '01000001'], ['B', '66', '01000010'], ['H', '72', '01001000']].map(([c, n, b], i) => tx(40, 34 + i * 32, c, 'mid big') + tx(70, 34 + i * 32, '=', 'mid') + tx(100, 34 + i * 32, n, 'mid') + tx(170, 34 + i * 32, b, 'mid small')).join('')],
    toetsen: [t('Zestien toetsen, elk met een eigen nummer van vier bits.'),
      Array.from({ length: 16 }, (_, i) => '<rect x="' + (30 + (i % 4) * 24) + '" y="' + (12 + Math.floor(i / 4) * 24) + '" width="20" height="20" rx="4" class="cell' + (i === 11 ? ' set' : '') + '"/>' + tx(40 + (i % 4) * 24, 26 + Math.floor(i / 4) * 24, i.toString(16).toUpperCase(), 'mid tiny')).join('') +
      '<path d="M140 60h20m-6-6 6 6-6 6" class="arrow"/>' + tx(200, 64, '1011', 'mid')],
    stuiter: [t('Eén druk geeft eerst wat gestuiter. Even wachten, dan is het één nette druk.'),
      wire('M10 90H70V40H76V90H82V40H88V90H92V40H230') + '<rect x="68" y="30" width="60" height="70" rx="6" class="pick"/>' + tx(98, 116, t('wachten'), 'mid small')],
  };
}

/** Theoriekaarten die nog alleen tekst hadden krijgen een tekening: kaart → tekening. */
const THEORY: Record<string, string> = {
  'stroom-en-spanning:4': 'ohm', 'geleiders:1': 'halfgeleider', 'geleiders:2': 'halfgeleider', 'geleiders:4': 'silicium',
  'n-en-p:3': 'diode', 'diode-en-led:2': 'anode', 'diode-en-led:3': 'led', 'diode-en-led:4': 'diode',
  'de-transistor:1': 'basis', 'de-transistor:2': 'collector', 'de-transistor:3': 'transistor', 'de-transistor:4': 'chip',
  'aan-en-uit:2': 'bit', 'niet:2': 'not', 'en:2': 'and', 'of:2': 'or',
  'nen:0': 'poort', 'nen:1': 'nand', 'nen:2': 'transistor', 'nen:3': 'chip',
  'binair-tellen:3': 'binair', 'het-emmertje:2': 'klok', 'binair-optellen:0': 'carry', 'binair-optellen:3': 'halfadder',
  'aftrekken:1': 'teller', 'flipflop:2': 'latch', 'lekkend-geheugen:1': 'lek', 'lekkend-geheugen:2': 'condensator',
  'schuifregister:0': 'schuif', 'schuifregister:2': 'register', 'een-neuron:0': 'and', 'een-neuron:1': 'neuron',
  'rekenblok:2': 'alu', 'de-processor:3': 'programma', 'toetsen-worden-getallen:0': 'toetsen', 'toetsen-worden-getallen:1': 'schuif',
  'toetsen-worden-getallen:2': 'stuiter', 'letters-zijn-getallen:0': 'ascii', 'geheugen-zonder-stroom:0': 'lek', 'geheugen-zonder-stroom:1': 'eeprom',
  'beslissen-op-nul:1': 'or', 'beslissen-op-nul:2': 'programma',
};
/** De tekening bij een theoriekaart zonder eigen plaatje. */
export const theoryArt = (slug: string, index: number): string => (THEORY[slug + ':' + index] ? termArt(THEORY[slug + ':' + index], true) : '');
export const theoryArtKeys = (): [string, string][] => Object.entries(THEORY);

/** De cijfers op een display van zeven streepjes. */
function seven(d: string): string {
  const on: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abdeg', '3': 'abcdg' };
  const seg: Record<string, string> = { a: 'M102 16h36', b: 'M142 20v34', c: 'M142 66v34', d: 'M102 104h36', e: 'M98 66v34', f: 'M98 20v34', g: 'M102 60h36' };
  return Object.entries(seg).map(([k, p]) => '<path d="' + p + '" class="seg' + (on[d].includes(k) ? ' lit' : '') + '"/>').join('');
}

let cache: Record<string, Art> | undefined;
/** Heeft dit begrip een tekening? */
export const hasTermArt = (id: string): boolean => id in (cache ??= arts());
/** Klassen van de poorttekeningen (gate-art.ts) houden hun eigen naam; de rest krijgt t- ervoor, zodat geen regel van de site erin lekt. */
const KEEP = new Set(['gate', 'gbody', 'gbody-line', 'glabel', 'wire']);
const scope = (svg: string): string => svg.replace(/class="([^"]*)"/g, (_, c: string) => 'class="' + c.split(/\s+/).filter(Boolean).map((k) => (KEEP.has(k) ? k : 't-' + k)).join(' ') + '"');
/** Een tekening met onderschrift, in dezelfde stijl als de begrippen. */
export function artFigure(caption: string, svg: string, small = false): string {
  return '<figure class="term-art' + (small ? ' small' : '') + '"><svg class="ta" viewBox="0 0 240 120" role="img" aria-label="' + caption.replace(/"/g, '&quot;') + '">' + scope(svg) + '</svg><figcaption>' + caption + '</figcaption></figure>';
}
/** Een kleine tekening zonder onderschrift, naast een tekst die hem al uitlegt. */
export const artThumb = (svg: string): string => '<svg class="ta ta-thumb" viewBox="0 0 240 120" aria-hidden="true" focusable="false">' + scope(svg) + '</svg>';
/** De tekening bij een begrip, met onderschrift. Leeg als er (nog) geen is. */
export function termArt(id: string, small = false): string {
  /* Een blokje (chip) heeft als tekening zijn pootjes. */
  const chip = chipById(id);
  if (chip) return '<figure class="term-art chip-art' + (small ? ' small' : '') + '">' + chipPinout(chip, true) + '<figcaption>' + t('De pootjes van de ') + chip.type + t(', met pootje 1 bij de inkeping.') + '</figcaption></figure>';
  const a = (cache ??= arts())[id];
  return a ? artFigure(a[0], a[1], small) : '';
}
/** Alleen de tekening (zonder onderschrift) van een begrip, om in een les te hergebruiken. */
export const termSvg = (id: string): string => (cache ??= arts())[id]?.[1] ?? '';
/** Alle begrippen met een tekening, voor de tests. */
export const termArtIds = (): string[] => Object.keys((cache ??= arts()));
