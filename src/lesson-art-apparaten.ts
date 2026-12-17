/**
 * Tekeningen bij het pad Hoe apparaten werken (content/apparaten/ en pad-verhaal-apparaten.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120). Golven, lucht, oren en luidsprekers.
 */
import { lamp, tx, wire } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, r = 3, cls = 'air'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const f1 = (n: number): string => n.toFixed(1);

/** Een sinus van x tot x+w rond hoogte y, met uitslag a en p trillingen. */
function sine(x: number, y: number, w: number, a: number, p: number, cls = 'sig'): string {
  let d = '';
  for (let i = 0; i <= 80; i++) d += (i ? 'L' : 'M') + f1(x + (i / 80) * w) + ' ' + f1(y - a * Math.sin((i / 80) * p * 2 * Math.PI));
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een blokgolf van x tot x+w, met p trillingen. */
function square(x: number, y: number, w: number, a: number, p: number, cls = 'sig'): string {
  const s = w / p / 2;
  let d = 'M' + x + ' ' + (y + a);
  for (let i = 0; i < p; i++) d += 'V' + (y - a) + 'H' + f1(x + (2 * i + 1) * s) + 'V' + (y + a) + 'H' + f1(x + (2 * i + 2) * s);
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een golf die de som is van een grondtoon en boventonen. */
function sum(x: number, y: number, w: number, a: number, parts: number[], p = 2, cls = 'sig'): string {
  const max = parts.reduce((s, v) => s + Math.abs(v), 0) || 1;
  let d = '';
  for (let i = 0; i <= 120; i++) { const t = (i / 120) * p, v = parts.reduce((s, k, n) => s + k * Math.sin(2 * Math.PI * (n + 1) * t), 0) / max; d += (i ? 'L' : 'M') + f1(x + (i / 120) * w) + ' ' + f1(y - a * v); }
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een luidspreker van opzij: magneet, spoeltje en trechter; dx schuift de trechter. */
const speaker = (x: number, y: number, dx = 0): string => box(x - 26, y - 14, 18, 28, 'mags') + '<rect x="' + (x - 6 + dx) + '" y="' + (y - 9) + '" width="10" height="18" rx="2" class="coil"/>' +
  '<path d="M' + (x + 4 + dx) + ' ' + y + 'L' + (x + 30 + dx) + ' ' + (y - 30) + 'V' + (y + 30) + 'Z" class="cone"/>';
/** Een microfoon: kopje op een steel. */
const mic = (x: number, y: number): string => '<rect x="' + (x - 9) + '" y="' + (y - 22) + '" width="18" height="28" rx="9" class="chip"/><path d="M' + (x - 14) + ' ' + (y - 2) + 'a14 14 0 0 0 28 0M' + x + ' ' + (y + 12) + 'v12M' + (x - 8) + ' ' + (y + 24) + 'h16" class="w"/>';
/** Geluidsbogen rechts van x. */
const bows = (x: number, y: number, n = 3, cls = 'sig'): string => Array.from({ length: n }, (_, i) => '<path d="M' + (x + i * 12) + ' ' + (y - 10 - i * 6) + 'q' + (8 + i * 3) + ' ' + (10 + i * 6) + ' 0 ' + (20 + i * 12) + '" class="' + cls + '"/>').join('');
/** Rijen luchtdeeltjes: dichte plekken waar de druk hoog is. */
function air(x: number, y: number, w: number, rows: number, phase = 0): string {
  let s = '';
  for (let r = 0; r < rows; r++) for (let i = 0; i < 22; i++) { const u = i / 22, px = x + u * w + 6 * Math.sin(2 * Math.PI * (u * 2 + phase)); s += dot(f1(px) as unknown as number, y + r * 12, 2.2); }
  return s;
}
/** Een oor van opzij, met gehoorgang. */
const ear = (x: number, y: number): string => '<path d="M' + x + ' ' + (y - 34) + 'c22 0 30 18 24 34-4 10-14 12-14 24 0 8-10 12-16 6" class="skin"/><path d="M' + (x + 6) + ' ' + (y - 14) + 'c8 0 12 8 8 16" class="w fine"/>';
/** Een oscilloscoop: scherm met raster en een golf. */
const scope = (x: number, y: number, w: number, h: number, inner: string): string => box(x, y, w, h, 'screen') + '<path d="M' + x + ' ' + (y + h / 2) + 'H' + (x + w) + '" class="w fine"/>' + inner;
/** Staafjes van een spectrum. */
const bars = (x: number, y: number, hs: number[], step = 18, cls = 'bar'): string => hs.map((h, i) => '<rect x="' + (x + i * step) + '" y="' + (y - h) + '" width="' + (step - 5) + '" height="' + h + '" rx="2" class="' + cls + '"/>').join('') + '<path d="M' + (x - 4) + ' ' + y + 'H' + (x + hs.length * step) + '" class="w fine"/>';
/** Een wolk met een bliksem. */
const storm = (x: number, y: number): string => '<path d="M' + x + ' ' + y + 'a14 14 0 0 1 26-8 12 12 0 0 1 22 6h2a10 10 0 0 1 0 20H' + (x + 4) + 'a10 10 0 0 1-4-18z" class="paper"/><path d="M' + (x + 32) + ' ' + (y + 16) + 'l-8 14h8l-4 12 14-18h-8l6-8z" class="hot"/>';
/** Een stroomdeurtje (transistor). */
const npn = (x: number, y: number): string => '<path d="M' + (x - 10) + ' ' + (y + 6) + 'V' + (y - 6) + 'a10 10 0 0 1 20 0V' + (y + 6) + 'Z" class="chip"/><path d="M' + (x - 6) + ' ' + (y + 6) + 'v16M' + x + ' ' + (y + 6) + 'v16M' + (x + 6) + ' ' + (y + 6) + 'v16" class="w"/>';
/** Een magneet met noord en zuid. */
const magnet = (x: number, y: number, w = 40): string => box(x, y, w / 2, 16, 'magn') + box(x + w / 2, y, w / 2, 16, 'mags') + tx(x + w / 4, y + 12, 'N', 'mid tiny') + tx(x + (3 * w) / 4, y + 12, 'Z', 'mid tiny');
/** Een spoel: lussen om een staaf. */
const coil = (x: number, y: number, n = 6): string => box(x - 4, y - 8, n * 7 + 8, 16, 'iron') + Array.from({ length: n }, (_, i) => '<ellipse cx="' + (x + 3 + i * 7) + '" cy="' + y + '" rx="3" ry="11" class="coil"/>').join('');
/** Een telefoon. */
const phone = (x: number, y: number, inner = ''): string => '<rect x="' + (x - 18) + '" y="' + (y - 32) + '" width="36" height="64" rx="6" class="part"/><rect x="' + (x - 14) + '" y="' + (y - 25) + '" width="28" height="46" rx="2" class="screen"/>' + inner;

/** Meetpunten op een sinus: n stippen over w breed, met stokjes naar het midden. */
function samples(x: number, y: number, w: number, a: number, p: number, n: number): string {
  let s = '';
  for (let k = 0; k <= n; k++) { const u = k / n, px = x + u * w, py = y - a * Math.sin(u * p * 2 * Math.PI); s += '<path d="M' + f1(px) + ' ' + y + 'V' + f1(py) + '" class="w fine"/>' + dot(f1(px) as unknown as number, f1(py) as unknown as number, 3, 'hot'); }
  return s;
}
/** Een trapje: de sinus afgerond op 2^bits stapjes. */
function stairs(x: number, y: number, w: number, a: number, p: number, bits: number, n = 24, cls = 'sig'): string {
  const m = 2 ** bits - 1;
  let d = '';
  for (let k = 0; k < n; k++) { const v = Math.round(((Math.sin((k / n) * p * 2 * Math.PI) + 1) / 2) * m) / m * 2 - 1; d += (k ? 'L' : 'M') + f1(x + (k / n) * w) + ' ' + f1(y - a * v) + 'H' + f1(x + ((k + 1) / n) * w); }
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een rijtje bits als vakjes met 0 en 1. */
const bitRow = (x: number, y: number, bits: string, size = 16): string => [...bits].map((b, i) => box(x + i * (size + 2), y, size, size, b === '1' ? 'code' : 'paper') + tx(x + i * (size + 2) + size / 2, y + size - 4, b, b === '1' ? 'mid tiny codetx' : 'mid tiny')).join('');
/** Een wiel met spaken. */
const wheel = (x: number, y: number, r: number, spokes: number, turn = 0): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="part"/>' + Array.from({ length: spokes }, (_, i) => { const a = turn + (i / spokes) * 2 * Math.PI; return '<path d="M' + x + ' ' + y + 'L' + f1(x + r * Math.cos(a)) + ' ' + f1(y + r * Math.sin(a)) + '" class="w"/>'; }).join('');
/** Een telefoon met een scherm. */
const phoneBox = (x: number, y: number): string => box(x, y, 34, 60, 'chip') + box(x + 4, y + 6, 26, 44, 'screen');
/** Een schakelaar die aan of uit staat, met zijn waarde eronder. */
const sw = (x: number, y: number, on: boolean, v: string): string => box(x, y, 22, 34, 'paper') + box(x + 4, on ? y + 4 : y + 18, 14, 12, on ? 'code' : 'part') + tx(x + 11, y + 48, v, 'mid tiny');

/** Een zendmast: driehoek met golven. */
const mast = (x: number, y: number, h = 70): string => '<path d="M' + x + ' ' + (y - h) + 'L' + (x - 14) + ' ' + y + 'M' + x + ' ' + (y - h) + 'L' + (x + 14) + ' ' + y + 'M' + (x - 9) + ' ' + (y - h / 3) + 'H' + (x + 9) + '" class="w thick"/>' + dot(x, y - h, 4, 'hot');
/** Een radio-ontvanger: kastje met luidspreker en antenne. */
const radio = (x: number, y: number): string => box(x, y, 60, 38, 'paper') + '<circle cx="' + (x + 18) + '" cy="' + (y + 19) + '" r="11" class="part"/>' + box(x + 36, y + 10, 18, 8, 'screen') + '<path d="M' + (x + 50) + ' ' + y + 'L' + (x + 62) + ' ' + (y - 26) + '" class="w"/>';
/** Een AM- of FM-golf als pad. */
function mod(x: number, y: number, w: number, a: number, soort: 'AM' | 'FM', draag = 18, cls = 'sig'): string {
  let d = '', fase = 0;
  for (let i = 0; i <= 300; i++) { const u = i / 300, g = Math.sin(2 * Math.PI * 1.5 * u), f = soort === 'FM' ? draag * (1 + 0.45 * g) : draag; fase += (2 * Math.PI * f) / 300; const amp = soort === 'AM' ? 0.55 + 0.4 * g : 0.9; d += (i ? 'L' : 'M') + f1(x + u * w) + ' ' + f1(y - a * amp * Math.sin(fase)); }
  return '<path d="' + d + '" class="' + cls + '"/>';
}
/** Een resonantiepiek. */
const piek = (x: number, y: number, w: number, h: number, mid: number, br = 0.06): string => '<path d="' + Array.from({ length: 101 }, (_, i) => { const u = i / 100; return (i ? 'L' : 'M') + f1(x + u * w) + ' ' + f1(y - h / (1 + ((u - mid) / br) ** 2)); }).join('') + '" class="sig"/>';
/** Een blokje met een kort woord. */
const blok = (x: number, y: number, w: number, label: string, cls = 'chip'): string => box(x, y, w, 26, cls) + tx(x + w / 2, y + 17, label, 'mid tiny' + (cls === 'chip' ? ' chiptx' : cls === 'code' ? ' codetx' : ''));

/** Een oog van opzij: bol met lens en pupil. */
const eyeSide = (x: number, y: number, r = 34): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="paper"/><ellipse cx="' + (x - r + 6) + '" cy="' + y + '" rx="5" ry="12" class="code"/><path d="M' + (x + r - 4) + ' ' + (y - 20) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + r - 4) + ' ' + (y + 20) + '" class="sig hot"/>';
/** Een rooster van pixels: vul is een functie die zegt of vakje (i, j) gekleurd is. */
const pixGrid = (x: number, y: number, n: number, size: number, vul: (i: number, j: number) => boolean): string => { let s = ''; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) s += box(x + i * size, y + j * size, size - 1, size - 1, vul(i, j) ? 'code' : 'paper'); return s; };
/** Drie gekleurde rondjes die overlappen. */
const rgbCircles = (x: number, y: number): string => ['#e5484d', '#30a46c', '#3e63dd'].map((c, i) => '<circle cx="' + (x + [0, 24, 12][i]) + '" cy="' + (y + [0, 0, 20][i]) + '" r="22" style="fill:' + c + ';mix-blend-mode:screen;opacity:.85"/>').join('');

/** Een beeldbuis van opzij: hals met spoelen en een glazen voorkant. */
const buis = (x: number, y: number): string => '<path d="M' + x + ' ' + (y - 8) + 'H' + (x + 40) + 'L' + (x + 90) + ' ' + (y - 44) + 'V' + (y + 44) + 'L' + (x + 40) + ' ' + (y + 8) + 'H' + x + 'Z" class="paper"/><ellipse cx="' + (x + 46) + '" cy="' + y + '" rx="5" ry="14" class="coil"/>';
/** Lijnen die van links naar rechts over een scherm lopen. */
const lijnen = (x: number, y: number, w: number, n: number, gap = 8, cls = 'sig'): string => Array.from({ length: n }, (_, i) => '<path d="M' + x + ' ' + (y + i * gap) + 'H' + (x + w) + '" class="' + cls + '"/>').join('');
/** Een filter met spijlen: staand of liggend. */
const filt = (x: number, y: number, staand: boolean): string => box(x, y, 30, 60, 'paper') + Array.from({ length: 4 }, (_, i) => staand ? '<path d="M' + (x + 6 + i * 6) + ' ' + (y + 6) + 'V' + (y + 54) + '" class="w fine"/>' : '<path d="M' + (x + 4) + ' ' + (y + 12 + i * 12) + 'H' + (x + 26) + '" class="w fine"/>').join('');
/** Een satelliet: kastje met twee panelen. */
const sat = (x: number, y: number): string => box(x - 8, y - 8, 16, 16, 'chip') + box(x - 34, y - 5, 24, 10, 'code') + box(x + 10, y - 5, 24, 10, 'code');
/** Een rooster van draadjes onder het glas. */
const rooster = (x: number, y: number, n: number, gap: number): string => Array.from({ length: n }, (_, i) => '<path d="M' + (x + i * gap) + ' ' + y + 'V' + (y + (n - 1) * gap) + 'M' + x + ' ' + (y + i * gap) + 'H' + (x + (n - 1) * gap) + '" class="w fine"/>').join('');

/** Een batterijcel met plus en min. */
const cel = (x: number, y: number, label = ''): string => box(x, y, 26, 44, 'hot') + box(x + 8, y - 5, 10, 5, 'part') + tx(x + 13, y + 14, '+', 'mid tiny') + (label ? tx(x + 13, y + 34, label, 'mid tiny') : '');
/** Een huisje. */
const huis = (x: number, y: number): string => '<path d="M' + x + ' ' + y + 'V' + (y - 24) + 'L' + (x + 18) + ' ' + (y - 40) + 'L' + (x + 36) + ' ' + (y - 24) + 'V' + y + 'Z" class="paper"/>' + box(x + 13, y - 14, 10, 14, 'part');
/** Een windmolen met drie wieken. */
const molen = (x: number, y: number, h = 70, r = 28): string => '<path d="M' + x + ' ' + y + 'L' + x + ' ' + (y - h) + '" class="w thick"/>' + [0, 120, 240].map((a) => { const q = ((a - 90) * Math.PI) / 180; return '<path d="M' + x + ' ' + (y - h) + 'L' + f1(x + r * Math.cos(q)) + ' ' + f1(y - h + r * Math.sin(q)) + '" class="w thick"/>'; }).join('') + dot(x, y - h, 4, 'part');
/** Een zon met stralen. */
const zon = (x: number, y: number, r = 12): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="hot"/>' + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return '<path d="M' + f1(x + (r + 4) * Math.cos(a)) + ' ' + f1(y + (r + 4) * Math.sin(a)) + 'L' + f1(x + (r + 10) * Math.cos(a)) + ' ' + f1(y + (r + 10) * Math.sin(a)) + '" class="w"/>'; }).join('');
/** Een zonnepaneel, schuin. */
const paneel = (x: number, y: number): string => '<path d="M' + x + ' ' + y + 'L' + (x + 60) + ' ' + (y - 30) + 'L' + (x + 76) + ' ' + (y - 14) + 'L' + (x + 16) + ' ' + (y + 16) + 'Z" class="code"/><path d="M' + (x + 20) + ' ' + (y - 10) + 'L' + (x + 36) + ' ' + (y + 6) + 'M' + (x + 40) + ' ' + (y - 20) + 'L' + (x + 56) + ' ' + (y - 4) + '" class="w fine"/>';
/** Een stopcontact. */
const contact = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="24" class="paper"/>' + dot(x - 9, y, 4, 'part') + dot(x + 9, y, 4, 'part') + box(x - 3, y - 24, 6, 6, 'part') + box(x - 3, y + 18, 6, 6, 'part');

/** Een bankpas met de spoel langs de rand en het chipje. */
const pas = (x: number, y: number): string => box(x, y, 70, 44, 'paper') + '<rect x="' + (x + 5) + '" y="' + (y + 5) + '" width="60" height="34" rx="3" class="w fine" fill="none"/>' + box(x + 12, y + 14, 14, 12, 'code');
/** Een pinautomaatje bij de kassa met een schermpje. */
const lezer = (x: number, y: number): string => box(x, y, 50, 80, 'chip') + box(x + 6, y + 8, 38, 22, 'screen');
/** Het teken voor aarde: een draad naar drie streepjes. */
const aarde = (x: number, y: number): string => '<path d="M' + x + ' ' + y + 'V' + (y + 24) + 'M' + (x - 12) + ' ' + (y + 24) + 'H' + (x + 12) + 'M' + (x - 8) + ' ' + (y + 30) + 'H' + (x + 8) + 'M' + (x - 4) + ' ' + (y + 36) + 'H' + (x + 4) + '" class="w thick"/>';

/* Deel Apparaten in huis */
/** Een magnetron van voren: kast, deur met gaas en bediening. */
const oven = (x: number, y: number): string => box(x, y, 110, 70, 'paper') + box(x + 6, y + 8, 72, 54, 'screen') + rooster(x + 10, y + 12, 6, 12) + box(x + 86, y + 10, 18, 10, 'code') + '<circle cx="' + (x + 95) + '" cy="' + (y + 44) + '" r="8" class="part"/>';
/** Een watermolecuul: zuurstof met twee waterstofjes, min- en pluskant. */
const water = (x: number, y: number, turn = 0): string => '<g transform="rotate(' + turn + ' ' + x + ' ' + y + ')">' + dot(x, y, 10, 'hot') + dot(x - 10, y + 10, 6, 'part') + dot(x + 10, y + 10, 6, 'part') + tx(x, y + 4, '−', 'mid tiny') + '</g>';
/** Een pan van opzij met handvat. */
const pan = (x: number, y: number, cls = 'part'): string => box(x, y, 70, 24, cls) + '<path d="M' + (x + 70) + ' ' + (y + 6) + 'H' + (x + 100) + '" class="w thick"/>';
/** Een platte spoel van bovenaf. */
const spiraal = (x: number, y: number): string => [8, 16, 24, 32].map((r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r / 4) + '" class="coil" fill="none"/>').join('');
/** Een koelkast met deur en buizen achterop. */
const koelkast = (x: number, y: number): string => box(x, y, 50, 96, 'paper') + '<path d="M' + x + ' ' + (y + 34) + 'H' + (x + 50) + '" class="w"/>' + '<path d="M' + (x + 56) + ' ' + (y + 8) + Array.from({ length: 5 }, (_, i) => 'H' + (x + (i % 2 ? 56 : 70)) + 'V' + (y + 8 + (i + 1) * 16)).join('') + '" class="w thick hot"/>';
/** Een wasmachine van voren. */
const wasser = (x: number, y: number): string => box(x, y, 80, 90, 'paper') + box(x + 6, y + 6, 40, 12, 'code') + '<circle cx="' + (x + 40) + '" cy="' + (y + 54) + '" r="26" class="screen"/><circle cx="' + (x + 40) + '" cy="' + (y + 54) + '" r="18" class="w" fill="none"/>';
/** Een afstandsbediening met knopjes en lampje voorop. */
const remote = (x: number, y: number): string => box(x, y, 30, 80, 'chip') + dot(x + 15, y + 6, 4, 'hot') + [0, 1, 2, 3].map((i) => box(x + 7, y + 18 + i * 14, 16, 9, 'part')).join('');
/** Een rij flitsjes met korte en lange pauzes voor een code. */
const flitsen = (x: number, y: number, code: string): string => { let px = x, r = box(px, y, 6, 20, 'hot'); for (const b of code) { px += (b === '1' ? 22 : 10) + 6; r += box(px, y, 6, 20, 'hot'); } return r; };

/* Delen Waar ben je? en Je telefoon van binnen */
/** Een cirkel als omtrek. */
const ring = (x: number, y: number, r: number, cls = 'sig'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '" fill="none"/>';
/** Een schip van opzij op de waterlijn y. */
const schip = (x: number, y: number): string => '<path d="M' + x + ' ' + (y - 10) + 'H' + (x + 60) + 'L' + (x + 50) + ' ' + y + 'H' + (x + 8) + 'Z" class="paper"/>' + box(x + 20, y - 22, 18, 12, 'part');
/** Een gewichtje tussen twee veertjes in een kader. */
const veer = (x: number, y: number, dx = 0): string => box(x, y, 100, 40, 'paper') + '<path d="M' + (x + 4) + ' ' + (y + 20) + 'l6 -8 6 16 6 -16 6 16 6 -8" class="w"/>' + box(x + 40 + dx, y + 10, 20, 20, 'chip') + '<path d="M' + (x + 60 + dx) + ' ' + (y + 20) + 'l6 -8 6 16 6 -16 6 16 6 -8" class="w"/>';

export const APPARATEN_ART: Record<string, Art[]> = {
  /* ---------- Het verhaal ---------- */
  'verhaal-apparaten-wat-een-signaal-is': [
    [['Een signaal tekenen: van links naar rechts de tijd, omhoog en omlaag de waarde. Alleen waar het verandert, zit een boodschap.', 'Drawing a signal: from left to right the time, up and down the value. Only where it changes is there a message.'],
      '<path d="M20 100H224M20 100V14" class="arrow"/>' + '<path d="M24 70H70" class="sig dash"/>' + sine(70, 60, 150, 26, 3) + tx(46, 62, L('niets', 'nothing'), 'mid tiny') + tx(150, 114, L('tijd', 'time'), 'mid tiny')],
    [['Een microfoon zet trillende lucht om in spanning, een luidspreker zet die spanning weer om in trillende lucht.', 'A microphone turns vibrating air into voltage, a loudspeaker turns that voltage back into vibrating air.'],
      bows(8, 60, 2) + mic(50, 62) + wire('M50 86V100H150V70') + sine(70, 100, 70, 6, 3) + speaker(170, 60) + bows(206, 60, 2)],
    [['Je stem gaat door een keten: lucht, microfoon, getallen, radio, kabel, en aan de andere kant weer terug.', 'Your voice goes through a chain: air, microphone, numbers, radio, cable, and back again at the other end.'],
      ['~', '01', ')))', '01', '~'].map((s, i) => box(6 + i * 47, 44, 40, 30, i % 2 ? 'code' : 'paper') + tx(26 + i * 47, 64, s, i % 2 ? 'mid small codetx' : 'mid small')).join('') + [0, 1, 2, 3].map((i) => arrow(47 + i * 47, 59, 52 + i * 47, 59)).join('') +
      tx(26, 92, L('stem', 'voice'), 'mid tiny') + tx(120, 92, L('radio', 'radio'), 'mid tiny') + tx(214, 92, L('oor', 'ear'), 'mid tiny')],
  ],
  'verhaal-apparaten-golven-om-je-heen': [
    [['De golf reist naar rechts, maar elk stukje lucht schuift alleen een beetje heen en weer.', 'The wave travels to the right, but each bit of air only shifts back and forth a little.'],
      air(20, 40, 200, 4) + arrow(80, 100, 170, 100) + tx(125, 116, L('de golf reist', 'the wave travels'), 'mid tiny')],
    [['Licht van de zon komt door de lege ruimte naar de aarde. Geluid kan dat niet: daar is geen lucht.', 'Light from the sun reaches the earth through empty space. Sound cannot do that: there is no air.'],
      '<circle cx="34" cy="60" r="22" class="lamp on"/><circle cx="210" cy="60" r="20" class="screen"/>' + sine(60, 60, 126, 10, 5, 'sig hot') + tx(120, 100, L('300 000 km per seconde', '300,000 km per second'), 'mid tiny')],
    [['Een hoge frequentie heeft toppen dicht bij elkaar, een lage frequentie toppen ver uit elkaar.', 'A high frequency has peaks close together, a low frequency has peaks far apart.'],
      sine(20, 34, 200, 16, 6) + sine(20, 86, 200, 16, 2) + tx(230, 38, L('hoog', 'high'), 'end tiny') + tx(230, 90, L('laag', 'low'), 'end tiny') + '<path d="M53 14H87" class="arrow"/>' + tx(70, 12, L('golflengte', 'wavelength'), 'mid tiny')],
  ],
  'verhaal-apparaten-van-golf-naar-getallen': [
    [['Een vloeiende golf, gemeten op vaste momenten. Elke meting wordt een getal.', 'A smooth wave, measured at fixed moments. Every measurement becomes a number.'],
      sine(20, 56, 200, 30, 1, 'sig dash') + Array.from({ length: 11 }, (_, i) => { const x = 20 + i * 20, v = Math.round(30 * Math.sin((i / 10) * 2 * Math.PI)); return '<path d="M' + x + ' 56V' + (56 - v) + '" class="w fine"/>' + dot(x, 56 - v, 3.5, 'hot'); }).join('') + tx(120, 112, '0 · 18 · 29 · 29 · 18 · 0 · −18 …', 'mid tiny')],
    [['Na veel analoge kopieën zit er ruis op de golf. Een digitale kopie is precies hetzelfde.', 'After many analogue copies there is noise on the wave. A digital copy is exactly the same.'],
      sine(14, 34, 100, 14, 2) + '<path d="M14 92' + Array.from({ length: 50 }, (_, i) => 'L' + (14 + i * 2) + ' ' + f1(92 - 14 * Math.sin((i / 50) * 4 * Math.PI) + ((i * 7) % 5) - 2)).join('') + '" class="sig"/>' + tx(64, 116, L('analoog', 'analogue'), 'mid tiny') +
      tx(176, 40, '0110 1001', 'mid small') + tx(176, 96, '0110 1001', 'mid small') + tx(176, 116, L('digitaal', 'digital'), 'mid tiny')],
    [['De omzetter terug maakt eerst trapjes, een filter strijkt ze glad tot een golf.', 'The converter back first makes steps, a filter smooths them into a wave.'],
      '<path d="M14 60' + Array.from({ length: 10 }, (_, i) => { const v = Math.round(28 * Math.sin(((i + 1) / 10) * 2 * Math.PI)); return 'H' + (14 + i * 10) + 'V' + (60 - v); }).join('') + 'H114" class="sig"/>' + arrow(122, 60, 142, 60) + sine(146, 60, 84, 28, 1) + tx(64, 112, L('trapjes', 'steps'), 'mid tiny') + tx(188, 112, L('golf', 'wave'), 'mid tiny')],
  ],

  /* ---------- Geluid ---------- */
  'app-wat-geluid-is': [
    [['Een snaar trilt heen en weer en duwt de lucht ernaast aan.', 'A string vibrates back and forth and pushes the air next to it.'],
      '<path d="M30 20Q60 60 30 100M30 20Q0 60 30 100" class="w fine"/><path d="M30 20V100" class="w"/>' + bows(54, 60, 4)],
    [['Lucht wordt om de beurt samengeduwd en uit elkaar getrokken. Zo reist het duwtje.', 'Air is pushed together and pulled apart in turns. That is how the push travels.'],
      air(20, 34, 200, 4, 0.25) + tx(52, 104, L('hoge druk', 'high pressure'), 'mid tiny') + tx(152, 104, L('lage druk', 'low pressure'), 'mid tiny')],
    [['Bij onweer zie je eerst de bliksem. Elke drie seconden tot de donder is ongeveer een kilometer.', 'In a storm you see the lightning first. Every three seconds until the thunder is about one kilometre.'],
      storm(18, 30) + '<path d="M90 84H210" class="w fine"/>' + [0, 1, 2].map((i) => '<path d="M' + (90 + i * 40) + ' 80v8" class="w"/>' + tx(110 + i * 40, 100, '3 s', 'mid tiny')).join('') + tx(150, 114, '≈ 3 km', 'mid small hot')],
    [['Een echo: het geluid gaat naar de wand en terug. De helft van de tijd is de weg heen.', 'An echo: the sound goes to the wall and back. Half the time is the way there.'],
      ear(30, 60) + bows(60, 50, 3) + '<path d="M196 10V110" class="w thick"/>' + arrow(90, 40, 186, 40) + arrow(186, 80, 90, 80) + tx(140, 30, L('heen', 'there'), 'mid tiny') + tx(140, 98, L('terug', 'back'), 'mid tiny')],
    [['Een harde muur kaatst geluid terug, een zacht gordijn slikt het op.', 'A hard wall bounces sound back, a soft curtain swallows it.'],
      box(100, 10, 14, 50, 'wood') + arrow(30, 30, 96, 30) + arrow(96, 44, 30, 44) + '<path d="M100 70q6 8 0 16t0 16t0 16M108 70q6 8 0 16t0 16t0 16" class="w"/>' + arrow(30, 90, 96, 90) + tx(170, 40, L('terug', 'back'), 'mid tiny') + tx(170, 96, L('weg', 'gone'), 'mid tiny')],
  ],
  'app-hoog-en-laag': [
    [['Een hoge toon trilt vaak per seconde, een lage toon weinig.', 'A high tone vibrates many times per second, a low tone few.'],
      sine(20, 34, 165, 14, 8) + sine(20, 88, 165, 14, 2) + tx(228, 38, '880 Hz', 'end tiny') + tx(228, 92, '220 Hz', 'end tiny')],
    [['Mensen horen van ongeveer 20 tot 20 000 hertz. Daaronder en daarboven horen dieren meer.', 'People hear from about 20 to 20,000 hertz. Below and above that animals hear more.'],
      box(20, 50, 200, 20, 'paper') + box(60, 50, 120, 20, 'lamp on') + tx(120, 64, L('jij hoort dit', 'you hear this'), 'mid tiny') + tx(40, 64, 'infra', 'mid tiny') + tx(200, 64, 'ultra', 'mid tiny') + tx(60, 90, '20', 'mid tiny') + tx(180, 90, '20 000', 'mid tiny')],
    [['Bij dezelfde toon, zacht en hard, is alleen de uitslag (amplitude) anders.', 'The same tone, soft and loud: only the amplitude is different.'],
      sine(20, 60, 96, 8, 3) + sine(126, 60, 96, 34, 3) + tx(68, 112, L('zacht', 'soft'), 'mid tiny') + tx(174, 112, L('hard', 'loud'), 'mid tiny')],
    [['Fluisteren 30, praten 60, verkeer 80, concert 105 decibel. Elke 10 erbij is tien keer de energie.', 'Whispering 30, talking 60, traffic 80, concert 105 decibels. Every 10 more is ten times the energy.'],
      bars(40, 100, [24, 48, 64, 84], 46) + ['30', '60', '80', '105'].map((s, i) => tx(60 + i * 46, 14 + (3 - i) * 5, s, 'mid tiny')).join('')],
    [['Op een oscilloscoop lees je de tijd tussen twee toppen en de uitslag van een golf af.', 'On an oscilloscope you read the time between two peaks and the amplitude of a wave.'],
      scope(20, 14, 200, 92, sine(24, 60, 192, 30, 3)) + '<path d="M56 22H120" class="arrow"/>' + tx(88, 20, L('één trilling', 'one vibration'), 'mid tiny')],
  ],
  'app-je-oor': [
    [['Het geluid gaat door de gehoorgang naar het trommelvlies, dat meetrilt.', 'The sound goes through the ear canal to the eardrum, which vibrates along.'],
      bows(10, 60, 3) + ear(60, 60) + '<path d="M84 56H150" class="w thick"/><path d="M150 40V72" class="w thick hot"/>' + tx(150, 92, L('trommelvlies', 'eardrum'), 'mid tiny')],
    [['Hamer, aambeeld en stijgbeugel duwen het grote trommelvlies op een klein venstertje.', 'Hammer, anvil and stirrup push the large eardrum onto a small window.'],
      '<path d="M40 30V90" class="w thick hot"/>' + '<path d="M44 60h30l10-14h30l8 14h30" class="w thick"/><circle cx="160" cy="60" r="6" class="paper"/>' + tx(40, 106, L('groot', 'large'), 'mid tiny') + tx(162, 86, L('klein', 'small'), 'mid tiny')],
    [['Het slakkenhuis uitgerold: aan het begin trillen de haartjes bij hoge tonen, achterin bij lage.', 'The cochlea unrolled: at the start the hairs vibrate for high tones, at the back for low ones.'],
      '<path d="M20 70L220 70" class="w thick"/>' + Array.from({ length: 20 }, (_, i) => '<path d="M' + (26 + i * 10) + ' 70v-' + (8 + (i === 4 || i === 15 ? 12 : 0)) + '" class="w ' + (i === 4 || i === 15 ? 'hot' : 'fine') + '"/>').join('') + tx(40, 94, L('hoog', 'high'), 'mid tiny') + tx(200, 94, L('laag', 'low'), 'mid tiny')],
    [['Een geluid van links komt eerder en harder in je linkeroor dan in je rechteroor.', 'A sound from the left arrives earlier and louder in your left ear than in your right ear.'],
      '<circle cx="140" cy="60" r="30" class="skin"/>' + dot(110, 60, 5, 'hot') + dot(170, 60, 5) + bows(40, 60, 3) + tx(100, 104, L('eerder', 'earlier'), 'mid tiny') + tx(180, 104, L('later', 'later'), 'mid tiny')],
    [['Bij 85 decibel mag je acht uur luisteren, bij 100 decibel nog maar een kwartier.', 'At 85 decibels you can listen for eight hours, at 100 decibels only a quarter of an hour.'],
      bars(40, 100, [80, 40, 20, 10, 5], 36, 'bar') + ['85', '88', '91', '94', '97'].map((s, i) => tx(56 + i * 36, 114, s, 'mid tiny')).join('') + tx(60, 14, L('8 uur', '8 hours'), 'mid tiny')],
  ],
  'app-luidspreker-en-microfoon': [
    [['Stroom door een spoel om een spijker maakt een magneet.', 'Current through a coil around a nail makes a magnet.'],
      coil(70, 60, 10) + wire('M70 60V100H20V60') + wire('M144 60V100H200V60') + '<rect x="14" y="50" width="12" height="20" rx="2" class="part"/>' + '<path d="M60 36C100 6 140 6 160 36M60 84C100 114 140 114 160 84" class="field"/>'],
    [['Stroom de ene kant op duwt de trechter naar voren, de andere kant op trekt hem terug.', 'Current one way pushes the cone forward, the other way pulls it back.'],
      speaker(60, 60, 10) + tx(70, 108, L('vooruit', 'forward'), 'mid tiny') + speaker(170, 60, -6) + tx(176, 108, L('achteruit', 'backward'), 'mid tiny')],
    [['Een microfoon: geluid beweegt een vliesje met een spoeltje bij een magneet, en dat maakt stroom.', 'A microphone: sound moves a membrane with a coil near a magnet, and that makes current.'],
      bows(10, 60, 3) + '<path d="M70 30V90" class="w thick hot"/>' + '<rect x="74" y="50" width="12" height="20" rx="2" class="coil"/>' + box(90, 46, 20, 28, 'mags') + wire('M86 76V96H160') + sine(160, 96, 60, 8, 3)],
    [['De chipmicrofoon in een telefoon: twee plaatjes vlak bij elkaar. Hoe dichterbij, hoe meer lading.', 'The chip microphone in a phone: two plates very close together. The closer, the more charge.'],
      phone(60, 60, dot(60, 14, 2, 'hot')) + '<path d="M140 30V90" class="w thick hot"/><path d="M160 30V90" class="w thick"/>' + bows(100, 60, 2) + tx(150, 108, L('plaatjes', 'plates'), 'mid tiny')],
    [['Rondzingen: het geluid gaat van de luidspreker de microfoon in, wordt versterkt en komt harder terug.', 'Feedback howl: the sound goes from the loudspeaker into the microphone, is amplified and comes back louder.'],
      mic(40, 60) + speaker(170, 60) + '<path d="M150 20C120 0 70 0 52 30" class="arrow"/>' + box(90, 90, 50, 22, 'chip') + tx(115, 105, '×100', 'mid tiny chiptx') + wire('M40 84V100H90M140 101H150V70')],
  ],
  'app-een-toon-maken': [
    [['Langzaam aan en uit zie je knipperen. Snel aan en uit hoor je als een toon.', 'Slowly on and off you see flashing. Quickly on and off you hear as a tone.'],
      lamp(36, 40, 'blink', 12) + square(70, 40, 150, 14, 2) + speaker(36, 92, 0) + square(80, 92, 140, 10, 10)],
    [['Een emmertje loopt vol via een stroomrem, en schakelt om als het vol is.', 'A bucket fills through a brake, and switches over when it is full.'],
      '<path d="M20 90L60 40L60 90L100 40L100 90L140 40L140 90" class="sig"/>' + tx(80, 108, L('vullen, legen', 'fill, empty'), 'mid tiny') + box(170, 40, 50, 40, 'chip') + tx(195, 64, 'NE555', 'mid tiny chiptx')],
    [['Een blokgolf en een sinus op dezelfde toonhoogte. De blokgolf klinkt scherper.', 'A square wave and a sine at the same pitch. The square wave sounds sharper.'],
      square(20, 34, 200, 16, 3) + sine(20, 88, 200, 16, 3)],
    [['Met een draaiknop als stroomrem schuift de toon van laag naar hoog.', 'With a dial as the brake the tone slides from low to high.'],
      '<circle cx="50" cy="60" r="22" class="part"/><path d="M50 60L64 44" class="w thick"/>' + arrow(82, 60, 100, 60) + sine(108, 60, 120, 16, 2) + '<path d="M108 90L228 30" class="arrow"/>'],
    [['Een kwartskristal in een horloge trilt 32 768 keer per seconde.', 'A quartz crystal in a watch vibrates 32,768 times per second.'],
      '<circle cx="70" cy="60" r="40" class="paper"/><path d="M70 60V30M70 60L90 70" class="w thick"/>' + box(150, 46, 50, 28, 'iron') + tx(175, 64, '32 768', 'mid tiny') + tx(175, 96, L('per seconde', 'per second'), 'mid tiny')],
  ],
  'app-klankkleur': [
    [['Dezelfde toon op een fluit en op een viool: dezelfde toonhoogte, een andere vorm.', 'The same note on a flute and on a violin: the same pitch, a different shape.'],
      sum(20, 34, 200, 16, [1], 3) + sum(20, 88, 200, 18, [1, 0.5, 0.33, 0.25], 3) + tx(228, 38, L('fluit', 'flute'), 'end tiny') + tx(228, 116, L('viool', 'violin'), 'end tiny')],
    [['Een snaar trilt als geheel, in twee helften en in drie stukken tegelijk.', 'A string vibrates as a whole, in two halves and in three parts at once.'],
      [1, 2, 3].map((n, k) => sine(30, 24 + k * 34, 180, 10, n / 2, 'sig') + '<path d="M30 ' + (24 + k * 34) + 'H210" class="w fine"/>').join('') + tx(220, 28, '1×', 'tiny') + tx(220, 62, '2×', 'tiny') + tx(220, 96, '3×', 'tiny')],
    [['Een spectrum: een staafje per toon. Hier de grondtoon en drie boventonen.', 'A spectrum: a bar per tone. Here the fundamental and three overtones.'],
      bars(40, 100, [80, 40, 26, 20], 40) + ['1×', '2×', '3×', '4×'].map((s, i) => tx(58 + i * 40, 114, s, 'mid tiny')).join('')],
    [['Bij aaa en ooo zijn andere boventonen sterk, ook al is de grondtoon gelijk.', 'For aaa and ooo other overtones are strong, even though the fundamental is the same.'],
      bars(24, 96, [40, 30, 70, 60, 20, 10], 14, 'bar') + tx(60, 114, 'a', 'mid small') + bars(136, 96, [40, 70, 50, 14, 10, 8], 14, 'bar') + tx(172, 114, 'o', 'mid small')],
    [['Optellen: een grondtoon plus een boventoon geeft een nieuwe vorm.', 'Adding: a fundamental plus an overtone gives a new shape.'],
      sum(10, 30, 60, 12, [1], 2) + tx(80, 34, '+', 'mid') + sum(90, 30, 60, 10, [0, 1], 2) + tx(160, 34, '=', 'mid') + sum(170, 30, 60, 14, [1, 0.6], 2) + bars(80, 106, [30, 18], 30)],
  ],
  'app-versterker': [
    [['Een klein signaal gaat erin, een groot signaal met dezelfde vorm komt eruit.', 'A small signal goes in, a big signal with the same shape comes out.'],
      sine(10, 60, 60, 6, 2) + '<path d="M84 30V90L150 60Z" class="chip"/>' + sine(160, 60, 70, 30, 2)],
    [['Een klein stroompje op het stuurpootje bepaalt hoeveel grote stroom erdoor mag.', 'A small current on the control leg decides how much large current may pass.'],
      npn(120, 54) + wire('M40 60H110') + wire('M126 76V100H200') + wire('M114 76V110') + sine(30, 40, 60, 4, 2) + sine(150, 92, 70, 12, 2) + tx(60, 24, L('klein', 'small'), 'mid tiny') + tx(186, 72, L('groot', 'large'), 'mid tiny')],
    [['Wil de golf hoger dan de voeding, dan worden de toppen afgeplat.', 'If the wave wants to go higher than the supply, the peaks are flattened.'],
      '<path d="M20 30H220M20 90H220" class="sig dash"/>' + '<path d="M20 60' + Array.from({ length: 81 }, (_, i) => 'L' + f1(20 + i * 2.5) + ' ' + f1(60 - Math.max(-30, Math.min(30, 46 * Math.sin((i / 80) * 4 * Math.PI))))).join('') + '" class="sig"/>' + tx(226, 26, '+5 V', 'end tiny')],
    [['Tegenkoppeling: een stukje van de uitgang gaat terug naar de ingang.', 'Negative feedback: part of the output goes back to the input.'],
      '<path d="M70 30V90L140 60Z" class="chip"/>' + wire('M20 46H70M140 60H220') + '<path d="M180 60V104H50V74H70" class="arrow"/>' + tx(115, 116, L('terug', 'back'), 'mid tiny')],
    [['Een schakelende versterker: hoe lang de puls aan is, volgt de golf.', 'A switching amplifier: how long the pulse is on follows the wave.'],
      sine(20, 34, 200, 16, 1, 'sig dash') + '<path d="M20 100' + Array.from({ length: 16 }, (_, i) => { const d = 0.5 + 0.45 * Math.sin(((i + 0.5) / 16) * 2 * Math.PI), x = 20 + i * 12.5; return 'H' + f1(x) + 'V76H' + f1(x + d * 12.5) + 'V100'; }).join('') + 'H220" class="sig"/>'],
  ],
  'app-meten-op-vaste-tijden': [
    [['Op vaste tijden meten: elke stip is één getal.', 'Measuring at fixed times: each dot is one number.'],
      sine(20, 60, 200, 36, 1, 'sig dash') + samples(20, 60, 200, 36, 1, 12)],
    [['Een stem: 16 000 metingen per seconde. Een cd: 44 100.', 'A voice: 16,000 measurements per second. A CD: 44,100.'],
      samples(20, 36, 200, 18, 2, 10) + samples(20, 92, 200, 18, 2, 28) + tx(228, 20, '16 000', 'end tiny') + tx(228, 76, '44 100', 'end tiny')],
    [['Twee keer per trilling meten is net te weinig; iets vaker vangt de toon.', 'Measuring twice per vibration is just too little; a bit more often catches the tone.'],
      sine(20, 34, 200, 18, 4, 'sig dash') + samples(20, 34, 200, 18, 4, 4) + sine(20, 92, 200, 18, 4, 'sig dash') + samples(20, 92, 200, 18, 4, 12)],
    [['Een wiel tussen twee beelden: elke spaak staat net iets eerder.', 'A wheel between two pictures: each spoke is just a little earlier.'],
      box(14, 20, 92, 82, 'screen') + wheel(60, 61, 32, 6) + box(134, 20, 92, 82, 'screen') + wheel(180, 61, 32, 6, -0.12) + arrow(108, 61, 132, 61)],
    [['Een thermometer meet langzaam, een hartslagmeter snel.', 'A thermometer measures slowly, a heart rate monitor fast.'],
      '<path d="M30 40Q70 30 110 46" class="sig"/>' + [0, 1, 2, 3].map((i) => dot(30 + i * 26.6, 40 - 4 * Math.sin(i), 3, 'hot')).join('') +
      '<path d="M130 60H150L156 40L164 84L170 60H190L196 40L204 84L210 60H226" class="sig"/>'],
  ],
  'app-bits-per-meting': [
    [['Met 2 bits zijn er maar vier stapjes: de golf wordt een trapje.', 'With 2 bits there are only four steps: the wave becomes a staircase.'],
      sine(20, 60, 200, 40, 1, 'sig dash') + stairs(20, 60, 200, 40, 1, 2) + ['00', '01', '10', '11'].map((b, i) => tx(232, f1(102 - i * 26.7) as unknown as number, b, 'end tiny')).join('')],
    [['Het verschil tussen golf en trapje is een rommelig signaal: ruis.', 'The difference between wave and staircase is a messy signal: noise.'],
      sine(20, 36, 200, 24, 1, 'sig dash') + stairs(20, 36, 200, 24, 1, 2) + '<path d="M20 96' + Array.from({ length: 40 }, (_, i) => 'L' + f1(20 + i * 5) + ' ' + f1(96 + 8 * Math.sin(i * 7.3) * Math.cos(i * 2.1))).join('') + '" class="sig hot"/>'],
    [['Hoe meer bits, hoe fijner het trapje: 2, 4 en 8 bits.', 'The more bits, the finer the staircase: 2, 4 and 8 bits.'],
      stairs(10, 60, 66, 30, 1, 2, 16) + stairs(87, 60, 66, 30, 1, 4, 24) + stairs(164, 60, 66, 30, 1, 8, 48) + tx(43, 112, '2', 'mid tiny') + tx(120, 112, '4', 'mid tiny') + tx(197, 112, '8', 'mid tiny')],
    [['Elke seconde: 44 100 metingen van 16 bits, voor links en rechts.', 'Every second: 44,100 measurements of 16 bits, for left and right.'],
      bitRow(20, 30, '0110100111010010', 11) + bitRow(20, 62, '1001011000101101', 11) + tx(20, 104, L('links en rechts', 'left and right'), 'tiny')],
    [['Een kopie van een kopie: het bandje ruist, de getallen blijven gelijk.', 'A copy of a copy: the tape hisses, the numbers stay the same.'],
      sine(20, 30, 90, 14, 2) + sine(130, 30, 90, 14, 2, 'sig dash') + bitRow(20, 74, '10110', 14) + bitRow(130, 74, '10110', 14) + arrow(112, 30, 128, 30) + arrow(112, 82, 128, 82)],
  ],
  'app-getallen-terug-naar-geluid': [
    [['Getallen gaan erin, een spanning komt eruit.', 'Numbers go in, a voltage comes out.'],
      bitRow(10, 52, '1101', 14) + arrow(78, 60, 96, 60) + box(98, 40, 50, 40, 'chip') + tx(123, 64, 'DAC', 'mid tiny chiptx') + arrow(150, 60, 166, 60) + stairs(168, 60, 62, 30, 1, 3, 10)],
    [['Vier schakelaars van 8, 4, 2 en 1: hier staan 8 en 2 aan, samen 10.', 'Four switches of 8, 4, 2 and 1: here 8 and 2 are on, together 10.'],
      sw(30, 30, true, '8') + sw(70, 30, false, '4') + sw(110, 30, true, '2') + sw(150, 30, false, '1') + tx(204, 54, '= 10', 'mid small')],
    [['Uit de DAC komt een trapje met scherpe hoekjes.', 'What comes out of the DAC is a staircase with sharp corners.'],
      stairs(20, 60, 200, 40, 1, 4, 14)],
    [['Een filter strijkt het trapje glad tot een golf.', 'A filter smooths the staircase into a wave.'],
      stairs(10, 60, 80, 30, 1, 3, 8) + arrow(94, 60, 110, 60) + box(112, 44, 36, 32, 'chip') + '<path d="M118 66H128Q134 50 142 50" class="w"/>' + arrow(150, 60, 160, 60) + sine(162, 60, 68, 30, 1)],
    [['Pulsen die korter en langer aan zijn, geven gemiddeld een golf.', 'Pulses that are on shorter and longer give a wave on average.'],
      sine(20, 34, 200, 16, 1, 'sig dash') + '<path d="M20 100' + Array.from({ length: 16 }, (_, i) => { const d = 0.5 + 0.45 * Math.sin(((i + 0.5) / 16) * 2 * Math.PI), x = 20 + i * 12.5; return 'H' + f1(x) + 'V76H' + f1(x + d * 12.5) + 'V100'; }).join('') + 'H220" class="sig"/>'],
  ],
  'app-weglaten-wat-je-niet-hoort': [
    [['Een minuut cd-geluid tegen dezelfde minuut als MP3.', 'A minute of CD sound against the same minute as MP3.'],
      box(30, 20, 70, 80, 'code') + tx(65, 66, '10 MB', 'mid tiny codetx') + arrow(108, 60, 132, 60) + box(140, 76, 24, 24, 'code') + tx(152, 114, '1 MB', 'mid tiny')],
    [['Staafjes onder de gehoorgrens gaan weg.', 'Bars below the hearing threshold are removed.'],
      bars(30, 100, [20, 60, 8, 74, 40, 6, 30, 10], 22) + '<path d="M26 86Q90 100 140 92T206 78" class="sig dash"/>'],
    [['Een harde toon verbergt de zachte tonen vlak ernaast.', 'A loud tone hides the soft tones right next to it.'],
      bars(40, 100, [12, 16, 84, 20, 14, 10], 26) + '<path d="M40 100Q80 96 98 22Q120 60 200 94" class="sig dash"/>'],
    [['Veel bits voor de harde toon, weinig voor wat bijna verborgen is.', 'Many bits for the loud tone, few for what is almost hidden.'],
      bars(40, 80, [20, 70, 30, 10], 44) + tx(58, 100, '4', 'mid tiny') + tx(102, 100, '12', 'mid tiny') + tx(146, 100, '6', 'mid tiny') + tx(190, 100, '0', 'mid tiny') + tx(120, 116, L('bits per toon', 'bits per tone'), 'mid tiny')],
    [['Bij videobellen worden beeld en stem in stukjes ingepakt.', 'In a video call, picture and voice are packed in pieces.'],
      phoneBox(30, 30) + '<circle cx="47" cy="54" r="7" class="skin"/>' + [0, 1, 2, 3].map((i) => box(88 + i * 22, 52, 16, 16, 'code')).join('') + arrow(176, 60, 192, 60) + phoneBox(196, 30)],
  ],
  'app-muziek-streamen': [
    [['Het liedje komt in kleine pakketjes van de muziekdienst naar je telefoon.', 'The song comes in small packets from the music service to your phone.'],
      box(14, 30, 50, 60, 'chip') + [0, 1, 2].map((i) => box(20, 38 + i * 16, 38, 10, 'paper')).join('') + [0, 1, 2, 3].map((i) => box(80 + i * 26, 54, 18, 14, 'code') + tx(89 + i * 26, 65, String(i + 1), 'mid tiny codetx')).join('') + phoneBox(190, 30)],
    [['De voorraad loopt vol als het internet snel is, en leeg in de tunnel.', 'The stock fills up when the internet is fast, and empties in the tunnel.'],
      bars(30, 100, [20, 40, 60, 50, 40, 30, 20, 30, 50], 20) + '<path d="M100 20H170V100H100Z" class="sig dash"/>' + tx(135, 16, L('tunnel', 'tunnel'), 'mid tiny')],
    [['Snel internet: de grote versie. Traag: de kleine.', 'Fast internet: the big version. Slow: the small one.'],
      box(30, 24, 70, 30, 'code') + tx(65, 44, '320', 'mid tiny codetx') + box(30, 70, 30, 30, 'code') + tx(45, 90, '96', 'mid tiny codetx') + arrow(110, 40, 160, 56) + arrow(70, 86, 160, 66) + phoneBox(170, 30)],
    [['Een uur muziek tegen een uur video.', 'An hour of music against an hour of video.'],
      box(40, 88, 40, 12, 'code') + tx(60, 114, L('muziek', 'music'), 'mid tiny') + box(140, 16, 70, 84, 'code') + tx(175, 114, 'video', 'mid tiny')],
    [['Van zanger tot oor: microfoon, getallen, internet, DAC, oortje.', 'From singer to ear: microphone, numbers, internet, DAC, earbud.'],
      mic(24, 60) + arrow(40, 60, 54, 60) + bitRow(56, 52, '10', 12) + arrow(86, 60, 100, 60) + box(102, 48, 30, 24, 'paper') + arrow(134, 60, 148, 60) + box(150, 48, 30, 24, 'chip') + tx(165, 64, 'DAC', 'mid tiny chiptx') + arrow(182, 60, 196, 60) + ear(204, 60)],
  ],
  'app-golven-zonder-lucht': [
    [['In de ruimte is geen lucht: geluid komt niet over, een radiogolf wel.', 'In space there is no air: sound does not get across, a radio wave does.'],
      box(10, 10, 220, 100, 'screen') + [30, 70, 120, 170, 200].map((x, i) => dot(x, 20 + (i * 37) % 80, 1.5, 'hot')).join('') + '<circle cx="50" cy="70" r="16" class="paper"/>' + sine(72, 70, 100, 10, 4) + '<circle cx="190" cy="70" r="16" class="paper"/>'],
    [['Stroom die snel heen en weer gaat, laat de antenne golven uitzenden.', 'Current going back and forth fast makes the antenna send out waves.'],
      '<path d="M40 20V100" class="w thick"/>' + bows(50, 60, 4) + '<path d="M200 30V100" class="w thick"/>' + '<path d="M30 60h20M30 50l-8 10 8 10" class="arrow"/>' + tx(40, 114, L('zender', 'transmitter'), 'mid tiny') + tx(200, 114, L('ontvanger', 'receiver'), 'mid tiny')],
    [['In één seconde gaat een radiogolf zeven keer rond de aarde.', 'In one second a radio wave goes round the Earth seven times.'],
      '<circle cx="120" cy="60" r="34" class="paper"/>' + [0, 1, 2].map((i) => '<circle cx="120" cy="60" r="' + (42 + i * 8) + '" class="sig dash"/>').join('') + tx(120, 64, '1 s', 'mid small')],
    [['Hoe verder naar rechts, hoe sneller de golf trilt, van radio tot röntgen.', 'The further to the right, the faster the wave vibrates, from radio to X-ray.'],
      [1, 2, 4, 7, 11, 16].map((p, i) => sine(10 + i * 38, 60, 34, 14, p, i === 3 ? 'sig hot' : 'sig')).join('') + tx(27, 100, 'radio', 'mid tiny') + tx(141, 100, L('licht', 'light'), 'mid tiny') + tx(217, 100, L('röntgen', 'X-ray'), 'mid tiny')],
    [['Van top tot top: FM-radio 3 meter, wifi 12 centimeter.', 'From peak to peak: FM radio 3 metres, wifi 12 centimetres.'],
      sine(20, 40, 200, 16, 2) + '<path d="M45 64H145" class="arrow"/>' + tx(95, 78, '3 m', 'mid tiny') + sine(20, 100, 200, 8, 12) + tx(228, 104, '12 cm', 'end tiny')],
  ],
  'app-zender-en-draaggolf': [
    [['Voor een toon van 1000 hertz zou de antenne 150 kilometer moeten zijn.', 'For a tone of 1000 hertz the antenna would have to be 150 kilometres.'],
      '<path d="M10 90H230" class="w thick"/>' + '<path d="M20 86V20M220 86V20" class="w fine"/>' + '<path d="M20 30H220" class="arrow"/>' + tx(120, 24, '150 km', 'mid tiny') + mast(120, 86, 30)],
    [['Het geluid lift mee op de snelle draaggolf.', 'The sound rides along on the fast carrier wave.'],
      sine(10, 30, 70, 14, 1) + tx(92, 34, '+', 'mid') + sine(104, 30, 126, 12, 12) + mod(20, 90, 200, 24, 'AM', 30)],
    [['Elke zender een eigen frequentie, zoals huisnummers in een straat.', 'Each station its own frequency, like house numbers in a street.'],
      '<path d="M10 90H230" class="w"/>' + [40, 100, 160, 210].map((x, i) => piek(x - 25, 90, 50, 50 + (i % 2) * 14, 0.5, 0.1)).join('') + tx(40, 110, '88', 'mid tiny') + tx(100, 110, '94', 'mid tiny') + tx(160, 110, '100', 'mid tiny') + tx(210, 110, '106', 'mid tiny')],
    [['De zender: trillertje, geluid erbij, grote versterker, antenne.', 'The transmitter: oscillator, add the sound, big amplifier, antenna.'],
      blok(6, 50, 46, '~') + arrow(54, 63, 64, 63) + blok(66, 50, 46, '+') + arrow(114, 63, 124, 63) + '<path d="M128 44V82L170 63Z" class="chip"/>' + arrow(172, 63, 186, 63) + mast(204, 90, 56)],
    [['Een telefoon zendt zwak, maar de mast hoort hem toch.', 'A phone transmits weakly, but the mast still hears it.'],
      phoneBox(20, 40) + bows(60, 70, 3, 'sig dash') + mast(196, 100, 80)],
  ],
  'app-am-en-fm': [
    [['AM: de grootte van de draaggolf volgt het geluid.', 'AM: the size of the carrier follows the sound.'],
      mod(20, 60, 200, 46, 'AM', 30) + sine(20, 60, 200, 46, 1.5, 'sig dash')],
    [['FM: de toppen schuiven dichter op elkaar en weer uit elkaar.', 'FM: the peaks squeeze together and spread out again.'],
      mod(20, 60, 200, 40, 'FM', 22)],
    [['Een stroomstootje maakt de golf even groter: bij AM kraakt dat.', 'A current surge makes the wave bigger for a moment: with AM that crackles.'],
      mod(20, 60, 200, 30, 'AM', 30) + '<path d="M120 60L124 8L128 110L132 60" class="sig hot"/>' + storm(170, 8)],
    [['AM-golven kaatsen ’s nachts terug van de lucht hoog boven de aarde.', 'At night AM waves bounce back off the air high above the Earth.'],
      '<path d="M10 100Q120 80 230 100" class="part"/>' + '<path d="M10 24Q120 4 230 24" class="sig dash"/>' + mast(40, 96, 30) + '<path d="M40 66L120 16L200 90" class="arrow"/>' + radio(170, 70)],
    [['Twee piloten tegelijk: bij AM hoor je ze allebei.', 'Two pilots at once: with AM you hear both.'],
      '<path d="M30 40h30l10-8 4 8h12l-8 6h-48z" class="part"/>' + '<path d="M30 90h30l10-8 4 8h12l-8 6h-48z" class="part"/>' + bows(92, 46, 2) + bows(92, 92, 2) + box(170, 50, 50, 50, 'paper') + tx(195, 80, 'AM', 'mid small')],
  ],
  'app-afstemmen': [
    [['De antenne vangt alles tegelijk: radio, wifi, telefoons.', 'The antenna picks up everything at once: radio, wifi, phones.'],
      sum(20, 60, 200, 40, [1, 0.6, 0.3, 0.7, 0.4, 0.5], 3)],
    [['Een spoel en een condensator: de stroom klotst heen en weer.', 'A coil and a capacitor: the current sloshes back and forth.'],
      '<path d="M60 30C70 30 70 44 80 44C90 44 90 30 100 30C110 30 110 44 120 44C130 44 130 30 140 30" class="w"/>' + '<path d="M40 37H60M140 37H180V54M40 37V86H180V66" class="w"/>' + '<path d="M168 54H192M168 66H192" class="w thick"/>' + '<path d="M70 80Q110 100 150 80" class="arrow"/>'],
    [['Alleen de goede frequentie bouwt een hoge piek op.', 'Only the right frequency builds a high peak.'],
      '<path d="M20 100H220" class="w"/>' + piek(20, 100, 200, 80, 0.5, 0.05) + bars(30, 100, [8, 6, 0, 0, 0, 7, 9], 28, 'bar')],
    [['Platen die in elkaar draaien: meer overlap, lagere zender.', 'Plates turning into each other: more overlap, lower station.'],
      [0, 1, 2].map((i) => box(40, 30 + i * 22, 60, 8, 'iron')).join('') + [0, 1].map((i) => '<path d="M70 ' + (45 + i * 22) + 'h70" class="w thick"/>').join('') + '<circle cx="180" cy="60" r="22" class="part"/><path d="M180 60L192 44" class="w thick"/>'],
    [['Wifi kiest het rustigste kanaal.', 'Wifi picks the quietest channel.'],
      bars(30, 100, [60, 70, 66, 10, 12, 58, 64], 26) + '<path d="M108 24V70" class="arrow"/>'],
  ],
  'app-de-ontvanger': [
    [['Uit de antenne komt minder dan een miljoenste volt.', 'Less than a millionth of a volt comes from the antenna.'],
      '<path d="M40 20V90" class="w thick"/>' + sine(50, 60, 60, 3, 6) + arrow(114, 60, 130, 60) + '<path d="M134 40V80L170 60Z" class="chip"/>' + sine(176, 60, 50, 22, 5)],
    [['Een diode laat de toppen door, een emmertje strijkt de rest glad.', 'A diode lets the peaks through, a bucket smooths the rest.'],
      mod(10, 40, 100, 22, 'AM', 14) + arrow(114, 40, 130, 40) + '<path d="M134 32L150 40L134 48ZM150 32V48" class="w"/>' + arrow(156, 40, 170, 40) + sine(172, 40, 58, 14, 1.5) + mod(10, 96, 220, 18, 'AM', 30, 'sig dash')],
    [['De keten: antenne, afstemmen, versterken, eraf halen, versterken, luidspreker.', 'The chain: antenna, tuning, amplifying, taking off, amplifying, loudspeaker.'],
      ['1', '2', '3', '4', '5', '6'].map((n, i) => blok(4 + i * 39, 46, 32, n, i === 0 || i === 5 ? 'paper' : 'chip')).join('') + [0, 1, 2, 3, 4].map((i) => arrow(37 + i * 39, 59, 42 + i * 39, 59)).join('')],
    [['Tussen twee zenders hoor je ruis.', 'Between two stations you hear noise.'],
      '<path d="M20 60' + Array.from({ length: 60 }, (_, i) => 'L' + f1(20 + i * 3.4) + ' ' + f1(60 + 22 * Math.sin(i * 12.9) * Math.cos(i * 5.3))).join('') + '" class="sig"/>' + radio(170, 84)],
    [['Een hele radio op een chipje, met alleen een antenne en een kristal ernaast.', 'A whole radio on a chip, with only an antenna and a crystal beside it.'],
      box(80, 40, 60, 40, 'chip') + tx(110, 64, 'radio', 'mid tiny chiptx') + '<path d="M140 60H180V20" class="w"/>' + box(40, 52, 24, 16, 'iron')],
  ],
  'app-digitale-radio': [
    [['Digitale radio zendt het ingepakte geluid als bits.', 'Digital radio broadcasts the packed sound as bits.'],
      mic(24, 60) + arrow(40, 60, 54, 60) + bitRow(58, 52, '1011', 12) + arrow(116, 60, 130, 60) + mast(150, 96, 60) + bows(164, 40, 2) + radio(170, 76)],
    [['FM wordt langzaam slechter, digitaal valt ineens weg.', 'FM gets worse slowly, digital drops out suddenly.'],
      '<path d="M20 100H220" class="w"/><path d="M20 30L220 100" class="sig dash"/><path d="M20 30H160V100H220" class="sig"/>' + tx(170, 24, L('klif', 'cliff'), 'mid tiny')],
    [['Eén band met vijftien zenders in plaats van één.', 'One band with fifteen stations instead of one.'],
      box(20, 40, 200, 40, 'paper') + Array.from({ length: 15 }, (_, i) => box(24 + i * 13, 46, 10, 28, i % 3 ? 'code' : 'chip')).join('')],
    [['Op het schermpje: de naam van het liedje en de hoes.', 'On the screen: the name of the song and the cover.'],
      box(40, 26, 160, 70, 'chip') + box(50, 36, 140, 50, 'screen') + box(56, 42, 36, 36, 'code') + '<path d="M100 50H180M100 62H160M100 74H170" class="w fine"/>'],
    [['FM, digitaal en internet: dezelfde zender, drie wegen.', 'FM, digital and internet: the same station, three ways.'],
      mast(40, 100, 70) + [30, 60, 90].map((y) => arrow(60, 60, 150, y)).join('') + tx(196, 34, 'FM', 'end tiny') + tx(196, 64, 'DAB+', 'end tiny') + tx(196, 94, L('internet', 'internet'), 'end tiny')],
  ],
  'app-wifi-bluetooth-en-5g': [
    [['In je telefoon zitten vijf radio’s.', 'Your phone has five radios inside.'],
      box(80, 10, 80, 100, 'chip') + [0, 1, 2, 3, 4].map((i) => box(90, 18 + i * 18, 60, 12, 'code')).join('')],
    [['Lange golven gaan door de muur, korte niet.', 'Long waves go through the wall, short ones do not.'],
      box(116, 10, 14, 100, 'iron') + sine(10, 36, 200, 14, 2) + sine(10, 86, 104, 8, 10)],
    [['Een brede band draagt meer bits dan een smalle.', 'A wide band carries more bits than a narrow one.'],
      '<path d="M20 100H220" class="w"/>' + box(30, 80, 14, 20, 'code') + box(80, 30, 130, 70, 'code') + tx(37, 114, 'FM', 'mid tiny') + tx(145, 114, 'wifi', 'mid tiny')],
    [['Een rooster van punten: elk punt is een ander getal.', 'A grid of points: each point is a different number.'],
      Array.from({ length: 36 }, (_, i) => dot(70 + (i % 6) * 20, 15 + Math.floor(i / 6) * 18, 3, 'hot')).join('') + '<path d="M60 60H190M125 8V112" class="w fine"/>'],
    [['Een smalle bundel van de mast naar jouw telefoon.', 'A narrow beam from the mast to your phone.'],
      mast(40, 100, 70) + '<path d="M44 34L190 60L44 46Z" class="sig dash"/>' + phoneBox(190, 40)],
  ],
  'app-hoe-je-oog-ziet': [
    [['Het licht gaat door de pupil en de lens, en valt op het netvlies achterin.', 'The light passes through the pupil and the lens, and falls on the retina at the back.'],
      eyeSide(150, 60) + '<path d="M20 40L116 58M20 80L116 62" class="arrow"/>' + '<path d="M40 30v20l-6-6M40 50l6-6" class="w"/>'],
    [['Staafjes zien in het donker, kegeltjes zien kleur.', 'Rods see in the dark, cones see colour.'],
      [0, 1, 2, 3, 4, 5, 6].map((i) => box(30 + i * 26, 30, 10, 60, i % 3 === 1 ? 'code' : 'paper')).join('') + tx(60, 108, L('staafje', 'rod'), 'mid tiny') + tx(56, 22, L('kegeltje', 'cone'), 'mid tiny')],
    [['Drie soorten kegeltjes: gevoelig voor rood, groen en blauw.', 'Three kinds of cones: sensitive to red, green and blue.'],
      ['#3e63dd', '#30a46c', '#e5484d'].map((c, i) => '<path d="' + Array.from({ length: 41 }, (_, k) => { const u = k / 40; return (k ? 'L' : 'M') + f1(20 + u * 200) + ' ' + f1(100 - 70 * Math.exp(-(((u - [0.2, 0.55, 0.68][i]) / 0.14) ** 2))); }).join('') + '" style="fill:none;stroke:' + c + ';stroke-width:3"/>').join('') + '<path d="M20 100H220" class="w"/>'],
    [['Twee puntjes die te dicht bij elkaar liggen, zie je als één.', 'Two dots too close together you see as one.'],
      dot(50, 40, 4, 'hot') + dot(64, 40, 4, 'hot') + arrow(80, 40, 120, 40) + dot(150, 40, 6, 'hot') + eyeSide(150, 90, 18)],
    [['Je hersenen vullen de blinde vlek in.', 'Your brain fills in the blind spot.'],
      pixGrid(40, 20, 8, 10, (i, j) => (i + j) % 2 === 0) + '<circle cx="80" cy="60" r="14" class="sig dash"/>' + arrow(130, 60, 150, 60) + pixGrid(160, 20, 8, 10, (i, j) => (i + j) % 2 === 0)],
  ],
  'app-pixels-en-scherpte': [
    [['Een beeld is een rooster van vakjes met elk één kleur.', 'A picture is a grid of squares each with one colour.'],
      pixGrid(70, 10, 10, 10, (i, j) => (i - 4.5) ** 2 + (j - 4.5) ** 2 < 16)],
    [['Full HD tegen 4K: vier keer zoveel pixels.', 'Full HD against 4K: four times as many pixels.'],
      box(20, 30, 80, 45, 'screen') + tx(60, 92, '1920 × 1080', 'mid tiny') + box(120, 10, 110, 62, 'screen') + '<path d="M175 10V72M120 41H230" class="w fine"/>' + tx(175, 92, '3840 × 2160', 'mid tiny')],
    [['Dichtbij heb je kleinere puntjes nodig dan ver weg.', 'Close up you need smaller dots than far away.'],
      eyeSide(30, 60, 14) + phoneBox(70, 30) + '<path d="M44 60H70" class="arrow"/>' + box(170, 30, 60, 40, 'screen') + '<path d="M44 66L170 60" class="w fine"/>'],
    [['Vergroten geeft blokjes; gladstrijken maakt het zacht, niet scherp.', 'Enlarging gives blocks; smoothing makes it soft, not sharp.'],
      pixGrid(20, 30, 4, 16, (i, j) => (i - 1.5) ** 2 + (j - 1.5) ** 2 < 3) + arrow(90, 62, 110, 62) + '<circle cx="160" cy="62" r="28" class="code" style="filter:blur(3px)"/>'],
    [['Een printer maakt grijs met meer of minder zwarte puntjes.', 'A printer makes grey with more or fewer black dots.'],
      [0.1, 0.3, 0.5, 0.8].map((d, k) => Array.from({ length: 36 }, (_, i) => ((i * 7) % 10) / 10 < d ? dot(30 + k * 50 + (i % 6) * 6, 40 + Math.floor(i / 6) * 6, 2, 'w') : '').join('')).join('')],
  ],
  'app-kleur-uit-rgb': [
    [['Onder een vergrootglas: rode, groene en blauwe streepjes.', 'Under a magnifying glass: red, green and blue stripes.'],
      Array.from({ length: 12 }, (_, i) => '<rect x="' + (30 + i * 15) + '" y="30" width="12" height="60" rx="2" style="fill:' + ['#e5484d', '#30a46c', '#3e63dd'][i % 3] + '"/>').join('')],
    [['Licht optellen: rood en groen geeft geel, alle drie geeft wit.', 'Adding light: red and green give yellow, all three give white.'],
      '<rect x="60" y="10" width="120" height="100" rx="8" style="fill:#111"/>' + rgbCircles(108, 50)],
    [['Drie getallen van 0 tot 255 per pixel.', 'Three numbers from 0 to 255 per pixel.'],
      box(30, 40, 40, 40, 'paper') + '<rect x="32" y="42" width="36" height="36" rx="3" style="fill:rgb(255,204,0)"/>' + tx(150, 50, '255', 'mid small') + tx(150, 70, '204', 'mid small') + tx(150, 90, '0', 'mid small') + tx(190, 50, 'R', 'mid tiny') + tx(190, 70, 'G', 'mid tiny') + tx(190, 90, 'B', 'mid tiny')],
    [['Snel aan en uit: hoe langer aan, hoe feller.', 'Quickly on and off: the longer on, the brighter.'],
      '<path d="M20 90' + Array.from({ length: 8 }, (_, i) => 'H' + (20 + i * 25) + 'V50H' + (20 + i * 25 + 8) + 'V90').join('') + 'H220" class="sig"/>' + '<path d="M20 40' + Array.from({ length: 8 }, (_, i) => 'H' + (20 + i * 25) + 'V10H' + (20 + i * 25 + 20) + 'V40').join('') + 'H220" class="sig hot"/>'],
    [['Inkt haalt kleur weg: lichtblauw, paarsrood en geel.', 'Ink takes colour away: light blue, purple-red and yellow.'],
      '<rect x="60" y="10" width="120" height="100" rx="8" style="fill:#fff;stroke:#888"/>' + ['#00b7eb', '#d6338a', '#ffd400'].map((c, i) => '<circle cx="' + (108 + [0, 24, 12][i]) + '" cy="' + (50 + [0, 0, 20][i]) + '" r="22" style="fill:' + c + ';mix-blend-mode:multiply;opacity:.85"/>').join('')],
  ],
  'app-beweging-uit-beeldjes': [
    [['Een flipboekje: elk plaatje staat stil, samen bewegen ze.', 'A flip book: each picture stands still, together they move.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 52, 30, 44, 60, 'paper') + '<circle cx="' + (34 + i * 52 + i * 4) + '" cy="' + (70 - i * 8) + '" r="6" class="hot"/>').join('')],
    [['4, 12 en 24 beeldjes per seconde van dezelfde beweging.', '4, 12 and 24 frames per second of the same movement.'],
      [4, 12, 24].map((n, k) => Array.from({ length: n + 1 }, (_, i) => dot(Math.round(20 + (i / n) * 200), 26 + k * 34, 3, 'hot')).join('') + tx(232, 30 + k * 34, String(n), 'end tiny')).join('')],
    [['Elk beeldje twee keer, met donker ertussen.', 'Each frame twice, with dark in between.'],
      [0, 1, 2, 3, 4, 5].map((i) => box(20 + i * 34, 40, 26, 40, i % 2 ? 'code' : 'code') + (i < 5 ? box(46 + i * 34, 40, 8, 40, 'iron') : '')).join('') + tx(53, 96, '1', 'mid tiny') + tx(121, 96, '2', 'mid tiny') + tx(189, 96, '3', 'mid tiny')],
    [['De maker tekent de belangrijke houdingen, de computer de stappen ertussen.', 'The maker draws the key poses, the computer the steps in between.'],
      '<circle cx="40" cy="60" r="12" class="code"/>' + [1, 2, 3].map((i) => '<circle cx="' + (40 + i * 40) + '" cy="' + (60 - i * 6) + '" r="12" class="sig dash"/>').join('') + '<circle cx="200" cy="36" r="12" class="code"/>'],
    [['Bij 60 beeldjes per seconde: 16 duizendste seconde per beeldje.', 'At 60 frames per second: 16 thousandths of a second per frame.'],
      box(30, 30, 80, 60, 'screen') + '<circle cx="70" cy="60" r="10" class="hot"/>' + tx(170, 64, '16 ms', 'mid small')],
  ],
  'app-een-camera-van-binnen': [
    [['Lens voorin, sensor achterin: net als je oog.', 'Lens at the front, sensor at the back: just like your eye.'],
      box(60, 30, 130, 60, 'chip') + '<ellipse cx="78" cy="60" rx="8" ry="22" class="paper"/>' + box(170, 38, 10, 44, 'code') + '<path d="M10 40L78 56M10 80L78 64M78 56L170 70M78 64L170 50" class="arrow"/>'],
    [['Het filterpatroon: half groen, een kwart rood, een kwart blauw.', 'The filter pattern: half green, a quarter red, a quarter blue.'],
      Array.from({ length: 36 }, (_, i) => { const x = i % 6, y = Math.floor(i / 6), c = (x + y) % 2 === 0 ? '#30a46c' : y % 2 === 0 ? '#e5484d' : '#3e63dd'; return '<rect x="' + (80 + x * 14) + '" y="' + (16 + y * 14) + '" width="13" height="13" style="fill:' + c + '"/>'; }).join('')],
    [['Korte tijd bevriest de bal, lange tijd geeft een veeg.', 'A short time freezes the ball, a long time gives a smear.'],
      '<circle cx="60" cy="60" r="12" class="hot"/>' + '<rect x="130" y="48" width="80" height="24" rx="12" class="hot" style="opacity:.5"/>' + tx(60, 100, '1/1000 s', 'mid tiny') + tx(170, 100, '1/10 s', 'mid tiny')],
    [['Een reeks foto’s, samengevoegd tot één.', 'A series of photos, merged into one.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 8, 30 + i * 6, 60, 44, 'screen')).join('') + arrow(110, 62, 140, 62) + box(150, 40, 70, 46, 'code')],
    [['Van meting tot bestand: kleuren, witbalans, scherper, inpakken.', 'From measurement to file: colours, white balance, sharper, packing.'],
      [0, 1, 2, 3].map((i) => blok(8 + i * 58, 46, 46, String(i + 1)) + (i < 3 ? arrow(56 + i * 58, 59, 64 + i * 58, 59) : '')).join('')],
  ],
  'app-beeld-kleiner-maken': [
    [['Een foto: 36 miljoen bytes. Ingepakt: zo’n tien keer minder.', 'A photo: 36 million bytes. Packed: about ten times less.'],
      box(30, 20, 80, 80, 'code') + arrow(120, 60, 150, 60) + box(160, 72, 26, 26, 'code')],
    [['Helderheid voor elk pixel, kleur voor elk blokje van vier.', 'Brightness for every pixel, colour for every block of four.'],
      pixGrid(20, 30, 4, 16, (i, j) => (i + j) % 2 === 0) + pixGrid(150, 30, 2, 32, (i, j) => i === j)],
    [['Een blokje van acht bij acht als som van vaste patronen.', 'A block of eight by eight as a sum of fixed patterns.'],
      pixGrid(20, 20, 8, 10, (i, j) => i < 4) + tx(115, 64, '+', 'mid') + pixGrid(130, 20, 8, 10, (i, j) => (i + j) % 2 === 0)],
    [['Van het ene beeldje naar het volgende verandert maar een stukje.', 'From one frame to the next only a small piece changes.'],
      box(20, 30, 90, 60, 'screen') + '<circle cx="50" cy="60" r="9" class="hot"/>' + box(130, 30, 90, 60, 'screen') + '<circle cx="174" cy="60" r="9" class="hot"/><circle cx="160" cy="60" r="9" class="sig dash"/>'],
    [['Confetti: bijna elk pixel verandert, dus de video moet veel sturen.', 'Confetti: almost every pixel changes, so the video has to send a lot.'],
      box(30, 20, 180, 80, 'screen') + Array.from({ length: 40 }, (_, i) => dot(40 + ((i * 37) % 160), 28 + ((i * 53) % 64), 3, i % 3 ? 'hot' : 'code')).join('')],
  ],
  'app-lijn-voor-lijn': [
    [['Eén straaltje tekent het hele beeld, puntje voor puntje.', 'One beam draws the whole picture, dot by dot.'],
      buis(20, 60) + '<path d="M66 60L110 34" class="sig hot"/>' + dot(110, 34, 4, 'hot')],
    [['625 lijnen onder elkaar, 25 keer per seconde.', '625 lines one below the other, 25 times per second.'],
      box(40, 14, 160, 92, 'screen') + lijnen(50, 24, 140, 10, 8)],
    [['Eerst de oneven lijnen, dan de even lijnen ertussen.', 'First the odd lines, then the even lines in between.'],
      box(40, 14, 160, 92, 'screen') + lijnen(50, 24, 140, 5, 16) + lijnen(50, 32, 140, 5, 16, 'sig dash')],
    [['Drie straaltjes vallen door hetzelfde gaatje op hun eigen kleur.', 'Three beams fall through the same hole onto their own colour.'],
      '<path d="M30 40L150 60M30 60L150 60M30 80L150 60" class="sig"/>' + box(150, 30, 6, 60, 'part') + '<circle cx="190" cy="48" r="7" style="fill:#e5484d"/><circle cx="190" cy="62" r="7" style="fill:#30a46c"/><circle cx="190" cy="76" r="7" style="fill:#3e63dd"/>'],
    [['Een plat scherm zet steeds één rij aan en stuurt alle kolommen tegelijk.', 'A flat screen switches on one row at a time and drives all columns at once.'],
      pixGrid(60, 16, 6, 15, (i, j) => j === 2) + arrow(30, 55, 54, 55) + tx(30, 48, L('rij', 'row'), 'mid tiny')],
  ],
  'app-het-beeldsignaal': [
    [['Hoog waar het licht is, laag waar het donker is.', 'High where it is light, low where it is dark.'],
      box(20, 20, 90, 20, 'screen') + box(50, 20, 30, 20, 'paper') + '<path d="M130 90H160V50H190V90H220" class="sig"/>'],
    [['Vóór elke lijn een tik onder zwart.', 'Before each line a tick below black.'],
      '<path d="M20 70H40V96H54V70H70L80 40L100 60L120 30L140 70H160V96H174V70H190L200 50L220 70" class="sig"/><path d="M20 70H230" class="w fine dash"/>'],
    [['De kleur trilt snel bovenop het zwart-witsignaal.', 'The colour vibrates quickly on top of the black-and-white signal.'],
      sine(20, 70, 200, 30, 1) + sine(20, 70, 200, 6, 22, 'sig hot')],
    [['Elk puntje is nu een getal.', 'Each dot is now a number.'],
      bitRow(20, 50, '10110010')],
    [['De gele tulp droeg het hele beeld door één draad.', 'The yellow phono connector carried the whole picture through one wire.'],
      '<circle cx="80" cy="60" r="22" style="fill:#e0a800"/><circle cx="80" cy="60" r="6" class="part"/>' + wire('M102 60L210 60')],
  ],
  'app-lcd': [
    [['Een lamp achterin en een luikje per pixel.', 'A lamp at the back and a shutter per pixel.'],
      box(20, 30, 40, 60, 'hot') + arrow(64, 60, 100, 60) + box(110, 30, 20, 60, 'part') + arrow(134, 60, 170, 60) + box(176, 40, 40, 40, 'paper')],
    [['Twee filters dwars op elkaar houden alles tegen.', 'Two crossed filters block everything.'],
      arrow(20, 60, 50, 60) + filt(56, 30, true) + arrow(90, 60, 120, 60) + filt(126, 30, false) + tx(196, 64, '0', 'mid')],
    [['De kristallen draaien het licht een kwartslag mee.', 'The crystals twist the light a quarter turn along.'],
      filt(20, 30, true) + Array.from({ length: 5 }, (_, i) => { const a = (i / 4) * Math.PI / 2, cx = 80 + i * 20, dx = 14 * Math.sin(a), dy = 14 * Math.cos(a); return '<path d="M' + f1(cx - dx) + ' ' + f1(60 - dy) + 'L' + f1(cx + dx) + ' ' + f1(60 + dy) + '" class="sig thick"/>'; }).join('') + filt(180, 30, false)],
    [['Zeven streepjes per cijfer, en een spiegel achterin.', 'Seven bars per digit, and a mirror at the back.'],
      box(60, 20, 120, 80, 'screen') + '<path d="M95 35H125M95 35V60M125 35V60M95 60H125M95 60V85M125 60V85M95 85H125" class="sig thick"/>'],
    [['Van opzij gaat het licht schuin door de kristallen.', 'From the side the light passes through the crystals at an angle.'],
      box(100, 20, 40, 80, 'screen') + eyeSide(200, 60, 16) + '<path d="M140 50L184 64" class="sig dash"/>'],
  ],
  'app-oled-en-led': [
    [['Elk subpixel is een lampje dat zelf licht geeft.', 'Each subpixel is a little light that gives off light itself.'],
      lamp(70, 60, true) + lamp(120, 60, true) + lamp(170, 60, false)],
    [['Een zwart pixel is gewoon uit.', 'A black pixel is simply off.'],
      box(40, 20, 160, 80, 'screen') + '<circle cx="120" cy="60" r="20" class="hot"/>'],
    [['Een donker beeld kost minder stroom.', 'A dark picture uses less power.'],
      box(30, 30, 70, 60, 'paper') + box(140, 30, 70, 60, 'screen') + dot(175, 50, 5, 'hot')],
    [['Geen lamp en geen glas nodig, dus het scherm kan buigen.', 'No lamp and no glass needed, so the screen can bend.'],
      '<path d="M40 90Q120 10 200 90" class="sig thick"/>'],
    [['Een groot scherm uit losse ledjes in tegels.', 'A big screen made of separate LEDs in tiles.'],
      pixGrid(40, 16, 6, 15, (i, j) => (i * j) % 3 === 0) + pixGrid(140, 16, 6, 15, (i, j) => (i + j) % 2 === 1)],
  ],
  'app-beeld-over-een-draad': [
    [['Tussen computer en scherm gaat elk pixel van elk beeld.', 'Between computer and screen every pixel of every picture goes.'],
      box(20, 40, 50, 40, 'chip') + wire('M70 60L170 60') + box(170, 30, 50, 60, 'screen')],
    [['Een paar draadparen, elk miljarden bits per seconde.', 'A few pairs of wires, each billions of bits per second.'],
      wire('M20 40L220 40') + wire('M20 56L220 56') + wire('M20 72L220 72') + wire('M20 88L220 88')],
    [['Twee keer zo breed en twee keer zo hoog: vier keer zoveel pixels.', 'Twice as wide and twice as high: four times as many pixels.'],
      box(30, 40, 40, 24, 'code') + box(110, 20, 80, 48, 'code') + '<path d="M150 20V68M110 44H190" class="w fine"/>'],
    [['Geluid reist mee in de pauzes tussen de lijnen.', 'Sound travels along in the pauses between the lines.'],
      bitRow(20, 50, '1101') + box(100, 50, 30, 16, 'hot') + bitRow(140, 50, '0110')],
    [['Hoe langer de kabel, hoe zwakker de snelle bits.', 'The longer the cable, the weaker the fast bits.'],
      square(20, 60, 90, 20, 4) + arrow(116, 60, 136, 60) + sine(140, 60, 90, 8, 4)],
  ],
  'app-van-uitzending-tot-stream': [
    [['In de studio kiest de regie het beeld.', 'In the studio the control room chooses the picture.'],
      box(20, 40, 40, 30, 'chip') + box(70, 40, 40, 30, 'chip') + arrow(110, 55, 140, 55) + box(146, 30, 70, 50, 'screen')],
    [['Een mast zendt het beeld door de lucht.', 'A mast sends the picture through the air.'],
      mast(60, 100) + bows(76, 40, 3) + box(170, 60, 50, 36, 'screen')],
    [['Een satelliet hoog boven de evenaar stuurt het naar heel Europa.', 'A satellite high above the equator sends it to all of Europe.'],
      sat(120, 26) + '<path d="M40 100L120 30L200 100" class="sig dash"/>'],
    [['Uitzenden: één signaal voor iedereen. Streamen: ieder een eigen stroom.', 'Broadcasting: one signal for everyone. Streaming: everyone their own stream.'],
      mast(40, 100) + arrow(60, 60, 100, 40) + arrow(60, 60, 100, 80) + box(140, 20, 30, 80, 'chip') + arrow(170, 40, 210, 40) + arrow(170, 60, 210, 60) + arrow(170, 80, 210, 80)],
    [['Inpakken, versturen en bufferen kosten seconden.', 'Packing, sending and buffering take seconds.'],
      '<circle cx="120" cy="60" r="34" class="paper"/><path d="M120 60V36M120 60L138 70" class="w thick"/>'],
  ],
  'app-het-aanraakscherm': [
    [['Onder het glas ligt een rooster van doorzichtige draadjes.', 'Under the glass lies a grid of transparent wires.'],
      rooster(70, 16, 6, 18)],
    [['Je vinger trekt een beetje lading weg.', 'Your finger draws away a little charge.'],
      rooster(70, 16, 6, 18) + '<ellipse cx="124" cy="52" rx="14" ry="18" class="skin"/>'],
    [['Uit twee kruispunten rekent het scherm de plek tussen de draadjes.', 'From two crossings the screen works out the spot between the wires.'],
      rooster(70, 16, 6, 18) + dot(106, 52, 5, 'hot') + dot(124, 52, 4, 'code') + dot(115, 52, 3, 'sig')],
    [['Elk kruispunt wordt honderden keren per seconde gemeten.', 'Every crossing is measured hundreds of times per second.'],
      phone(120, 60, rooster(108, 40, 4, 8))],
    [['Een drukscherm buigt twee laagjes tegen elkaar.', 'A pressure screen bends two layers against each other.'],
      '<path d="M30 50H210" class="w thick"/><path d="M30 70H110L120 54L130 70H210" class="w thick"/>' + arrow(120, 20, 120, 46)],
  ],
  'app-wat-er-in-een-batterij-gebeurt': [
    [['De ene stof geeft elektronen weg, de andere neemt ze aan.', 'One material gives electrons away, the other takes them.'],
      box(60, 30, 50, 60, 'part') + box(130, 30, 50, 60, 'code') + '<path d="M120 30V90" class="w thick dash"/>' + tx(85, 64, '−', 'mid') + tx(155, 64, '+', 'mid codetx')],
    [['Pas met een draad ertussen loopt er stroom.', 'Only with a wire in between does current flow.'],
      cel(40, 40) + wire('M53 35V16H170V44') + lamp(170, 60, true) + wire('M170 72V100H53V84')],
    [['Dezelfde stoffen geven dezelfde spanning, groot of klein.', 'The same materials give the same voltage, big or small.'],
      cel(50, 50, '1,5') + box(110, 30, 34, 64, 'hot') + tx(127, 66, '1,5', 'mid tiny') + box(170, 60, 20, 34, 'hot') + tx(180, 82, '1,5', 'mid tiny')],
    [['Achter elkaar tellen de spanningen op.', 'In a row the voltages add up.'],
      cel(30, 40) + cel(70, 40) + cel(110, 40) + arrow(150, 62, 180, 62) + tx(206, 66, '4,5 V', 'mid')],
    [['Koper en zink in een citroen geven een beetje spanning.', 'Copper and zinc in a lemon give a little voltage.'],
      '<ellipse cx="110" cy="70" rx="50" ry="34" class="hot"/><path d="M90 20V60M130 20V60" class="w thick"/>' + wire('M90 20H60V100') + lamp(60, 100, 'dim')],
  ],
  'app-de-accu': [
    [['Opladen duwt de deeltjes terug.', 'Charging pushes the particles back.'],
      box(40, 30, 160, 60, 'paper') + '<path d="M120 30V90" class="w dash"/>' + arrow(150, 50, 90, 50) + '<path d="M90 74L150 74" class="arrow"/>'],
    [['4000 mAh: een uur lang 4000 mA, of tien uur lang 400.', '4000 mAh: 4000 mA for one hour, or 400 for ten hours.'],
      bars(40, 100, [80, 8], 40) + bars(140, 100, [8, 8, 8, 8, 8, 8, 8, 8, 8, 8], 9)],
    [['Een chipje bewaakt de accu en knijpt zo nodig de stroom af.', 'A little chip watches the battery and cuts the current if needed.'],
      box(40, 30, 120, 60, 'hot') + box(170, 46, 30, 28, 'chip')],
    [['Tussen 20 en 80 procent heeft de accu het het makkelijkst.', 'Between 20 and 80 percent the battery has the easiest time.'],
      box(40, 40, 160, 40, 'paper') + box(72, 40, 96, 40, 'code') + tx(72, 100, '20%', 'mid tiny') + tx(168, 100, '80%', 'mid tiny')],
    [['Eén cel in een telefoon, duizenden in een auto.', 'One cell in a phone, thousands in a car.'],
      phoneBox(30, 30) + pixGrid(100, 30, 6, 10, () => true)],
  ],
  'app-soorten-batterijen': [
    [['Een alkalinebatterij gaat langer mee dan een goedkope.', 'An alkaline battery lasts longer than a cheap one.'],
      cel(30, 38) + bars(100, 100, [24, 72], 50) + tx(122, 114, L('goedkoop', 'cheap'), 'mid tiny') + tx(172, 114, 'alkaline', 'mid tiny')],
    [['Een knoopcel: klein, plat en 3 volt.', 'A button cell: small, flat and 3 volts.'],
      '<circle cx="80" cy="60" r="32" class="paper"/><circle cx="80" cy="60" r="24" class="part"/>' + tx(80, 64, '3 V', 'mid tiny') + tx(170, 64, 'CR2032', 'mid tiny')],
    [['Een oplaadbare penlite kan steeds weer aan de lader.', 'A rechargeable AA can go on the charger again and again.'],
      cel(50, 38, '1,2') + arrow(84, 50, 128, 50) + arrow(128, 72, 84, 72) + box(136, 34, 60, 52, 'paper') + '<path d="M170 42l-10 18h10l-6 18 18-24h-10l8-12z" class="hot"/>'],
    [['Een wegwerpbatterij lekt of barst als je hem oplaadt.', 'A single-use battery leaks or bursts if you charge it.'],
      cel(60, 34) + '<path d="M60 84q6 10 12 4q6 10 14 0" class="paper"/>' + box(140, 34, 60, 52, 'paper') + '<path d="M174 42l-10 18h10l-6 18 18-24h-10l8-12z" class="hot"/><path d="M136 30L204 90M204 30L136 90" class="w thick"/>'],
    [['Elke batterij hoort in de inleverbak.', 'Every battery belongs in the collection bin.'],
      cel(30, 30) + arrow(64, 52, 106, 60) + box(110, 46, 90, 60, 'paper') + '<path d="M130 58H180" class="w thick"/>'],
  ],
  'app-waarom-een-accu-slijt': [
    [['Bij elke laadbeurt blijft er wat lithium hangen.', 'With every charge some lithium stays behind.'],
      box(40, 30, 160, 60, 'paper') + '<path d="M120 30V90" class="w dash"/>' + box(44, 34, 16, 52, 'part') + dot(52, 48, 4, 'hot') + dot(52, 72, 4, 'hot') + dot(150, 50, 4, 'hot') + dot(172, 70, 4, 'hot') + arrow(140, 60, 80, 60)],
    [['Kou maakt de accu trager, snelladen maakt hem warm.', 'Cold makes the battery slower, fast charging makes it warm.'],
      '<path d="M50 38V82M31 49L69 71M31 71L69 49" class="w thick"/>' + cel(107, 38) + '<path d="M190 90q-16-22 0-44q16 22 0 44z" class="hot"/>'],
    [['Eén hete cel kan de cellen ernaast aansteken.', 'One hot cell can set the cells next to it alight.'],
      box(40, 50, 40, 50, 'part') + box(100, 50, 40, 50, 'hot') + box(160, 50, 40, 50, 'part') + '<path d="M90 50V100M150 50V100" class="w thick dash"/><path d="M120 46q-12-14 0-32q12 18 0 32z" class="hot"/>'],
    [['Een powerbank mag in de handbagage, niet in het ruim.', 'A power bank may go in hand luggage, not in the hold.'],
      box(30, 56, 60, 44, 'paper') + '<path d="M48 56V46H72V56M44 78l10 10 22-22" class="w thick"/>' + box(130, 36, 90, 64, 'paper') + '<path d="M160 36V26H190V36M140 44L210 92M210 44L140 92" class="w thick"/>'],
    [['Eerst opslag bij het huis, daarna grondstof voor nieuwe accu’s.', 'First storage at the house, then raw material for new batteries.'],
      cel(20, 38) + arrow(52, 60, 86, 60) + huis(92, 96) + arrow(136, 60, 170, 60) + [0, 1, 2].map((i) => dot(184 + i * 12, 54, 4, 'part') + dot(190 + i * 12, 66, 4, 'part')).join('')],
  ],
  'app-watt-en-kilowattuur': [
    [['Watt: hoe snel een apparaat energie gebruikt.', 'Watts: how fast a device uses energy.'],
      lamp(50, 60, true) + tx(50, 104, '8 W', 'mid tiny') + box(110, 40, 40, 44, 'part') + tx(130, 104, '2000 W', 'mid tiny')],
    [['Kilowattuur: watt maal uren.', 'Kilowatt-hours: watts times hours.'],
      box(30, 40, 80, 40, 'hot') + tx(70, 64, '1000 W', 'mid tiny') + tx(125, 64, '×', 'mid') + tx(170, 64, '1 h', 'mid')],
    [['Warmte maken gebruikt het meest.', 'Making heat uses the most.'],
      bars(40, 100, [76, 60, 10, 4], 40)],
    [['Ook als iets uit lijkt, kan het stroom gebruiken.', 'Even when something seems off, it can use power.'],
      box(40, 30, 120, 70, 'screen') + dot(150, 92, 3, 'hot')],
    [['Een meter telt alle kilowatturen van het huis.', 'A meter counts all the kilowatt-hours of the house.'],
      box(60, 30, 120, 60, 'paper') + box(76, 44, 88, 20, 'screen') + tx(120, 59, '01234', 'mid tiny')],
  ],
  'app-stroom-uit-het-stopcontact': [
    [['Wisselstroom gaat heen en weer.', 'Alternating current goes back and forth.'],
      sine(20, 60, 200, 34, 2)],
    [['230 volt gemiddeld, met toppen tot 325 volt.', '230 volts on average, with peaks up to 325 volts.'],
      sine(20, 60, 200, 40, 1) + '<path d="M20 20H220M20 31H220" class="w fine dash"/>'],
    [['Een draaiende magneet langs een spoel maakt vanzelf wisselstroom.', 'A rotating magnet past a coil makes alternating current naturally.'],
      magnet(80, 52) + coil(150, 60, 5)],
    [['Fase, nul en aarde.', 'Live, neutral and earth.'],
      contact(120, 60)],
    [['Diodes en een condensator maken van de golf een vlakke spanning.', 'Diodes and a capacitor turn the wave into a flat voltage.'],
      sine(20, 60, 90, 24, 2) + arrow(116, 60, 136, 60) + '<path d="M140 40H220" class="sig"/>'],
  ],
  'app-veilig-met-stroom-thuis': [
    [['Je lichaam remt: 9 volt duwt er weinig doorheen, 230 volt veel.', 'Your body brakes: 9 volts pushes little through it, 230 volts a lot.'],
      cel(24, 38) + tx(37, 100, '9 V', 'mid tiny') + box(96, 52, 48, 16, 'skin') + contact(196, 60) + tx(196, 104, '230 V', 'mid tiny') + '<path d="M50 60H96" class="w fine"/>' + '<path d="M144 60H172" class="w thick hot"/>'],
    [['Elke groep in de meterkast heeft een zekering.', 'Every group in the fuse box has a fuse.'],
      box(20, 14, 200, 92, 'paper') + sw(40, 30, true, '16 A') + sw(80, 30, true, '16 A') + sw(120, 30, false, '16 A') + sw(160, 30, true, '16 A')],
    [['Heen en terug door één ring: verschil is lek.', 'Out and back through one ring: a difference is a leak.'],
      wire('M20 50H220') + wire('M20 70H220') + '<ellipse cx="120" cy="60" rx="14" ry="34" class="iron" fill="none"/>' + arrow(40, 40, 70, 40) + arrow(200, 82, 170, 82) + tx(120, 112, '30 mA', 'mid tiny')],
    [['De metalen kast hangt aan de aarde.', 'The metal case is connected to the earth.'],
      wasser(40, 14) + wire('M120 60H170') + aarde(170, 60)],
    [['Een stekkerdoos kan niet alles tegelijk.', 'A power strip cannot do everything at once.'],
      box(20, 50, 170, 26, 'paper') + [0, 1, 2, 3].map((i) => dot(46 + i * 38, 63, 6, 'part')).join('') + wire('M190 63H224') + tx(105, 100, '3680 W', 'mid tiny')],
  ],
  'app-transformator-en-oplader': [
    [['Twee spoelen om één ijzeren kern.', 'Two coils around one iron core.'],
      box(70, 20, 100, 80, 'iron') + box(90, 40, 60, 40, 'paper') + coil(56, 60, 4) + coil(160, 60, 2)],
    [['Half zoveel wikkelingen, half zoveel spanning.', 'Half as many turns, half as much voltage.'],
      coil(40, 60, 8) + tx(70, 100, '230 V', 'mid tiny') + coil(150, 60, 4) + tx(165, 100, '115 V', 'mid tiny')],
    [['Een oude lader: zwaar ijzer en een zoem.', 'An old charger: heavy iron and a hum.'],
      box(60, 30, 80, 60, 'iron') + bows(150, 60, 2)],
    [['Een lader van nu hakt de stroom heel snel.', 'A charger today chops the current very fast.'],
      box(40, 40, 50, 40, 'paper') + square(100, 60, 120, 16, 12)],
    [['Telefoon en lader spreken af hoeveel volt het mag zijn.', 'Phone and charger agree how many volts it may be.'],
      box(30, 40, 40, 40, 'paper') + wire('M70 60H150') + phoneBox(160, 30) + tx(110, 50, '9 V?', 'mid tiny')],
  ],
  'app-het-stroomnet': [
    [['Eén net verbindt centrales, molens en huizen.', 'One grid connects power stations, turbines and houses.'],
      molen(40, 100, 60, 20) + mast(120, 100) + huis(180, 100) + wire('M40 60H120M120 30H198')],
    [['Hoge spanning, weinig stroom, weinig verlies.', 'High voltage, little current, little loss.'],
      mast(60, 100, 80) + mast(180, 100, 80) + '<path d="M60 20Q120 40 180 20" class="w"/>'],
    [['Stap voor stap omlaag naar 230 volt.', 'Step by step down to 230 volts.'],
      box(30, 50, 40, 40, 'iron') + arrow(74, 70, 100, 70) + box(104, 60, 30, 30, 'code') + arrow(138, 74, 164, 74) + huis(170, 100)],
    [['Steeds meer stroom komt uit wind en zon.', 'More and more electricity comes from wind and sun.'],
      molen(70, 100, 60, 22) + zon(170, 40)],
    [['Een vol net: de draden kunnen niet meer aan.', 'A full grid: the wires cannot handle more.'],
      wire('M20 60H220', 'thick') + box(100, 46, 40, 28, 'hot')],
  ],
  'app-het-zonnepaneel': [
    [['Licht slaat een elektron los.', 'Light knocks an electron loose.'],
      zon(40, 40) + arrow(60, 56, 110, 76) + box(100, 70, 110, 30, 'code') + dot(150, 64, 4, 'hot')],
    [['Een grens tussen twee lagen duwt de elektronen één kant op.', 'A boundary between two layers pushes the electrons one way.'],
      box(40, 30, 160, 30, 'code') + box(40, 60, 160, 30, 'part') + '<path d="M40 60H200" class="w thick"/>' + arrow(120, 70, 120, 40)],
    [['Recht op de zon vangt het paneel het meest.', 'Straight at the sun the panel catches the most.'],
      zon(40, 30) + '<path d="M56 44L110 80" class="sig dash"/>' + paneel(90, 90)],
    [['De omvormer maakt van gelijkstroom wisselstroom.', 'The inverter turns direct current into alternating current.'],
      paneel(10, 70) + box(100, 40, 40, 40, 'chip') + sine(150, 60, 70, 14, 2)],
    [['Een beetje schaduw remt de hele rij cellen.', 'A little shade brakes the whole row of cells.'],
      pixGrid(40, 30, 6, 14, () => true) + box(68, 44, 28, 28, 'screen')],
  ],
  'app-zonnestroom-over-dag-en-jaar': [
    [['Over een zonnige dag is de opbrengst een bult.', 'Over a sunny day the output is a hump.'],
      '<path d="M20 100H220" class="w fine"/><path d="M30 100C70 100 85 28 120 28S170 100 210 100" class="sig"/>' + zon(206, 26, 8) + tx(120, 116, '13:30', 'mid tiny')],
    [['In juni zo’n zeven keer zoveel als in december.', 'In June about seven times as much as in December.'],
      bars(30, 100, [10, 20, 40, 55, 65, 70, 68, 58, 44, 26, 12, 9], 16)],
    [['Wat het huis niet gebruikt, gaat het net op.', 'What the house does not use goes onto the grid.'],
      paneel(6, 74) + arrow(88, 62, 116, 62) + huis(122, 96) + arrow(162, 70, 190, 70) + mast(212, 104, 64)],
    [['Overdag laden, ’s avonds terug.', 'Charging by day, back in the evening.'],
      zon(30, 32) + arrow(48, 50, 80, 60) + box(84, 40, 34, 56, 'hot') + arrow(122, 70, 152, 70) + huis(158, 100) + '<path d="M210 20a14 14 0 1 0 10 24a11 11 0 1 1-10-24z" class="paper"/>'],
    [['Oost en west samen: een lagere, bredere bult.', 'East and west together: a lower, wider hump.'],
      '<path d="M20 100H220" class="w fine"/><path d="M20 100C50 100 60 44 90 44S140 100 160 100" class="sig"/><path d="M80 100C100 100 130 44 160 44S200 100 220 100" class="sig dash"/>'],
  ],
  'app-de-windmolen': [
    [['De wind trekt de wieken opzij.', 'The wind pulls the blades sideways.'],
      molen(120, 110, 70, 34) + arrow(20, 40, 70, 40) + arrow(20, 60, 70, 60)],
    [['Bovenin draaien magneten langs spoelen.', 'At the top magnets turn past coils.'],
      box(60, 40, 120, 40, 'part') + magnet(90, 52) + coil(150, 60, 3)],
    [['Twee keer zo hard waaien: acht keer zoveel vermogen.', 'Wind twice as hard: eight times as much power.'],
      bars(60, 100, [10, 80], 60)],
    [['Langere wieken vangen meer wind.', 'Longer blades catch more wind.'],
      molen(60, 110, 50, 20) + molen(160, 110, 70, 40)],
    [['Geen wind en geen zon: het net heeft iets achter de hand nodig.', 'No wind and no sun: the grid needs something in reserve.'],
      molen(60, 100, 60, 22) + '<circle cx="170" cy="40" r="14" class="screen"/>'],
  ],
  'app-energie-opslaan': [
    [['Stroom zet je om in iets anders om het te bewaren.', 'You convert electricity into something else to keep it.'],
      sine(20, 60, 60, 16, 2) + arrow(86, 60, 110, 60) + cel(120, 38) + arrow(152, 60, 176, 60) + sine(180, 60, 50, 16, 2)],
    [['Een accu vangt de middag op voor de avond.', 'A battery catches the afternoon for the evening.'],
      zon(40, 40) + arrow(60, 60, 100, 60) + box(104, 40, 40, 50, 'hot') + arrow(148, 60, 180, 60) + huis(184, 100)],
    [['Water omhoog pompen en later terug laten stromen.', 'Pumping water up and letting it flow back later.'],
      box(150, 20, 70, 26, 'code') + box(20, 84, 70, 26, 'code') + '<path d="M90 96L150 40" class="sig"/>'],
    [['Water splitsen in waterstof en zuurstof.', 'Splitting water into hydrogen and oxygen.'],
      box(40, 40, 70, 50, 'code') + arrow(114, 64, 140, 64) + '<circle cx="164" cy="50" r="12" class="paper"/><circle cx="196" cy="74" r="12" class="paper"/>' + tx(164, 54, 'H', 'mid tiny') + tx(196, 78, 'O', 'mid tiny')],
    [['Warmte bewaren in water of in de grond.', 'Storing heat in water or in the ground.'],
      box(60, 20, 50, 80, 'hot') + '<path d="M140 90H220" class="w thick"/>' + arrow(180, 60, 180, 100)],
  ],
  'app-vraag-en-aanbod': [
    [['Wat er gemaakt wordt, moet gelijk zijn aan wat er gebruikt wordt.', 'What is made must equal what is used.'],
      '<path d="M120 30V90M60 40H180" class="w thick"/>' + box(40, 40, 40, 30, 'hot') + box(160, 40, 40, 30, 'code')],
    [['De frequentie laat zien of het klopt.', 'The frequency shows whether it is right.'],
      '<path d="M60 90A60 60 0 0 1 180 90" class="w"/><path d="M120 90L120 36" class="sig thick"/>' + tx(120, 108, '50 Hz', 'mid tiny')],
    [['Rond etenstijd is de vraag het grootst.', 'Around dinner time demand is highest.'],
      '<path d="M20 90C60 90 70 50 100 60S150 80 170 40S210 70 220 80" class="sig"/>' + zon(110, 26, 8)],
    [['Laden als er veel stroom is.', 'Charging when there is lots of electricity.'],
      zon(40, 40) + arrow(62, 60, 110, 60) + box(116, 44, 60, 32, 'part')],
    [['Valt er iets uit, dan springen reserves bij.', 'If something fails, reserves jump in.'],
      mast(60, 100) + '<path d="M90 40L110 60L130 40" class="w thick hot"/>' + mast(180, 100)],
  ],
  'app-stroom-maakt-een-magneet': [
    [['Een kompas naast een draad met stroom draait opzij.', 'A compass next to a wire with current turns aside.'],
      '<path d="M120 10V110" class="w thick"/>' + '<circle cx="170" cy="60" r="22" class="paper"/><path d="M160 72L180 48" class="sig thick hot"/>' + arrow(120, 90, 120, 30)],
    [['Opgerolde draad: een spoel met een noord- en zuidkant.', 'Wound wire: a coil with a north and south end.'],
      coil(80, 60, 10) + tx(60, 64, 'N', 'mid') + tx(170, 64, 'Z', 'mid')],
    [['Met ijzer erin wordt het veld veel sterker.', 'With iron inside the field gets much stronger.'],
      coil(80, 60, 10) + box(60, 54, 120, 12, 'iron')],
    [['Een relais: een klein stroompje schakelt een grote stroom.', 'A relay: a small current switches a large current.'],
      coil(40, 70, 5) + '<path d="M120 50L170 40" class="w thick"/>' + dot(170, 56, 4, 'part') + wire('M170 56V100H220')],
    [['Een magneet die blijft, zonder stroom.', 'A magnet that stays, without current.'],
      magnet(80, 52, 80)],
  ],
  'app-de-elektromotor': [
    [['Een spoel tussen twee magneten wordt rondgeduwd.', 'A coil between two magnets is pushed round.'],
      box(30, 40, 30, 40, 'magn') + box(180, 40, 30, 40, 'mags') + '<path d="M90 80L150 40" class="w thick"/>' + arrow(100, 40, 120, 30)],
    [['De commutator keert de stroom bij elke halve slag om.', 'The commutator reverses the current at every half turn.'],
      '<path d="M100 60A20 20 0 0 1 140 60" class="w thick"/><path d="M140 64A20 20 0 0 1 100 64" class="w thick hot"/>' + box(60, 54, 20, 12, 'part') + box(160, 54, 20, 12, 'part')],
    [['Borstelloos: de magneten draaien, de spoelen staan stil.', 'Brushless: the magnets turn, the coils stand still.'],
      '<circle cx="120" cy="60" r="44" class="paper"/>' + magnet(100, 52, 40) + [0, 60, 120, 180, 240, 300].map((a) => dot(Math.round(120 + 44 * Math.cos((a * Math.PI) / 180)), Math.round(60 + 44 * Math.sin((a * Math.PI) / 180)), 6, 'coil')).join('')],
    [['Meer spanning, sneller draaien.', 'More voltage, turning faster.'],
      wheel(80, 60, 30, 4) + arrow(130, 60, 160, 60) + wheel(200, 60, 30, 4, 0.5)],
    [['Een elektromotor zet ruim 90 procent om in beweging.', 'An electric motor turns over 90 percent into movement.'],
      bars(80, 100, [72, 24], 50)],
  ],
  'app-de-dynamo': [
    [['Een motor andersom: draaien geeft stroom.', 'A motor in reverse: turning gives current.'],
      wheel(70, 60, 26, 4) + arrow(104, 60, 134, 60) + lamp(170, 60, true)],
    [['De fietsdynamo draait mee met de band.', 'The bicycle dynamo turns with the tyre.'],
      '<circle cx="80" cy="60" r="44" class="w thick" fill="none"/>' + box(126, 40, 20, 34, 'part') + lamp(190, 50, true)],
    [['Noord en zuid om de beurt: wisselstroom.', 'North and south in turn: alternating current.'],
      magnet(30, 52, 50) + coil(100, 60, 3) + sine(140, 60, 90, 24, 2)],
    [['Meer stroom afnemen, zwaarder trappen.', 'Drawing more current, pedalling harder.'],
      wheel(70, 60, 30, 6) + lamp(170, 60, true) + arrow(150, 90, 100, 90)],
    [['Bijna alle stroom komt uit een draaiende generator.', 'Almost all electricity comes from a turning generator.'],
      molen(60, 110, 60, 22) + wheel(170, 60, 28, 6)],
  ],
  'app-stappenmotor-en-servo': [
    [['Spoelen om de beurt aan: de magneet springt een stapje.', 'Coils on in turn: the magnet jumps a step.'],
      [0, 90, 180, 270].map((a, i) => box(Math.round(108 + 44 * Math.cos((a * Math.PI) / 180)), Math.round(48 + 44 * Math.sin((a * Math.PI) / 180)), 24, 24, i === 0 ? 'hot' : 'coil')).join('') + magnet(100, 52, 40)],
    [['Een 3D-printer telt elke stap.', 'A 3D printer counts every step.'],
      '<path d="M40 100V20H200V100" class="w thick"/>' + box(100, 30, 40, 20, 'chip') + '<path d="M120 50V70" class="w"/>' + box(80, 80, 80, 16, 'code')],
    [['Een servo meet zijn eigen stand.', 'A servo measures its own position.'],
      box(60, 40, 90, 50, 'chip') + '<circle cx="105" cy="40" r="10" class="paper"/><path d="M105 40L140 20" class="w thick"/>'],
    [['Ver weg hard draaien, dichtbij rustig.', 'Far away turn hard, close by gently.'],
      '<path d="M20 100C80 100 100 30 200 30" class="sig"/><path d="M20 30H220" class="w dash"/>'],
    [['Een robotarm met een meter in elk gewricht.', 'A robot arm with a meter in every joint.'],
      '<path d="M40 100L90 60L150 70L190 30" class="w thick"/>' + dot(90, 60, 6, 'hot') + dot(150, 70, 6, 'hot') + box(20, 100, 40, 10, 'part')],
  ],
  'app-de-elektrische-fiets-en-auto': [
    [['Accu, regelaar en motor.', 'Battery, controller and motor.'],
      blok(8, 46, 56, L('Accu', 'Battery')) + arrow(64, 59, 82, 59) + blok(82, 46, 70, L('Regelaar', 'Controller')) + arrow(152, 59, 170, 59) + wheel(198, 59, 24, 6)],
    [['De motor duwt mee als jij trapt.', 'The motor pushes along when you pedal.'],
      wheel(56, 76, 32, 6) + wheel(184, 76, 32, 6) + '<path d="M56 76L110 40H170L184 76M110 40L120 76L170 40" class="w thick"/>' + dot(120, 76, 6, 'hot') + tx(120, 22, L('tot 25 km/u', 'up to 25 km/h'), 'mid tiny')],
    [['Energie in de accu gedeeld door wat je per kilometer gebruikt.', 'Energy in the battery divided by what you use per kilometre.'],
      cel(24, 38) + arrow(64, 60, 210, 60) + tx(137, 48, '500 Wh ÷ 10 Wh = 50 km', 'mid tiny')],
    [['Bij remmen wordt de motor een dynamo.', 'When braking the motor becomes a dynamo.'],
      wheel(60, 60, 30, 6) + arrow(100, 60, 160, 60) + cel(176, 38) + tx(130, 48, L('remmen', 'braking'), 'mid tiny')],
    [['Wat er beweging wordt: benzine tegen elektrisch.', 'What becomes movement: petrol against electric.'],
      '<path d="M30 100H210" class="w"/>' + bars(70, 100, [22, 82], 70) + tx(102, 114, L('benzine', 'petrol'), 'mid tiny') + tx(172, 114, L('elektrisch', 'electric'), 'mid tiny')],
  ],
  'app-de-magnetron': [
    [['Golven van 2,45 gigahertz in een metalen kast.', 'Waves at 2.45 gigahertz in a metal box.'],
      oven(20, 24) + sine(150, 60, 80, 14, 4)],
    [['Het veld wisselt en het water draait mee.', 'The field alternates and the water turns along.'],
      water(60, 56, -30) + water(120, 56, 30) + water(180, 56, -30) + arrow(40, 100, 200, 100)],
    [['Warme en koude plekken zo’n 6 centimeter uit elkaar.', 'Hot and cold spots about 6 centimetres apart.'],
      box(20, 30, 200, 60, 'paper') + [50, 110, 170].map((x) => dot(x, 60, 14, 'hot')).join('') + tx(80, 112, '6 cm', 'mid tiny')],
    [['Een vork heeft punten waar vonken overspringen.', 'A fork has points where sparks jump across.'],
      '<path d="M60 100V50M50 50V20M60 50V20M70 50V20M50 50H70" class="w thick"/>' + '<path d="M80 22l12 -6 -4 10 12 -6" class="sig hot"/>' + oven(120, 24)],
    [['Energie gedeeld door vermogen is de tijd.', 'Energy divided by power is the time.'],
      blok(20, 46, 70, '84 000 J') + tx(104, 64, ':', 'mid') + blok(116, 46, 50, '800 W') + tx(180, 64, '=', 'mid') + blok(192, 46, 40, '105 s')],
  ],
  'app-inductiekoken': [
    [['Een platte spoel onder het glas.', 'A flat coil under the glass.'],
      '<path d="M20 80H220" class="w thick"/>' + spiraal(120, 96) + pan(70, 50)],
    [['Het veld duwt rondjes stroom door de bodem.', 'The field pushes loops of current through the bottom.'],
      pan(60, 40, 'hot') + '<ellipse cx="95" cy="70" rx="30" ry="6" class="sig" fill="none"/>' + spiraal(95, 100)],
    [['Plakt een magneet, dan werkt de pan.', 'If a magnet sticks, the pan works.'],
      pan(30, 60) + magnet(50, 40, 30) + pan(140, 60, 'paper') + magnet(160, 20, 30)],
    [['Pan eraf, spoel uit.', 'Pan off, coil off.'],
      pan(70, 20) + arrow(105, 60, 105, 46) + '<path d="M20 90H220" class="w thick"/>' + spiraal(120, 104)],
    [['Een eigen groep in de meterkast.', 'Its own circuit in the meter cupboard.'],
      box(20, 30, 60, 70, 'paper') + [0, 1, 2].map((i) => sw(26 + i * 18, 50, true, '')).join('') + wire('M80 64H140') + box(140, 44, 80, 40, 'screen')],
  ],
  'app-koelkast-en-warmtepomp': [
    [['Warmte gaat van binnen naar achterop.', 'Heat goes from inside to the back.'],
      koelkast(60, 12) + arrow(80, 70, 150, 70)],
    [['Samenpersen maakt het gas heet.', 'Compressing makes the gas hot.'],
      box(40, 40, 60, 40, 'chip') + arrow(110, 60, 150, 60) + dot(176, 60, 16, 'hot')],
    [['Verdampen haalt warmte uit de kast.', 'Evaporating takes heat from the cabinet.'],
      box(20, 30, 80, 60, 'paper') + '<path d="M30 80H90" class="w thick"/>' + arrow(60, 46, 60, 72) + tx(160, 64, '−20 °C', 'mid')],
    [['Warmte uit de buitenlucht naar binnen.', 'Heat from the outside air to inside.'],
      box(20, 50, 40, 40, 'chip') + arrow(66, 70, 130, 70) + huis(140, 100)],
    [['Een klep draait het rondje om.', 'A valve reverses the round.'],
      '<circle cx="120" cy="60" r="36" class="sig" fill="none"/>' + arrow(156, 60, 156, 50) + arrow(84, 60, 84, 70)],
  ],
  'app-de-wasmachine': [
    [['Steeds één stand tegelijk.', 'Always one state at a time.'],
      wasser(20, 16) + blok(120, 30, 90, L('Vullen', 'Filling')) + blok(120, 70, 90, L('Wassen', 'Washing'), 'paper')],
    [['Een drukmeter voelt hoe hoog het water staat.', 'A pressure meter feels how high the water is.'],
      wasser(20, 16) + wire('M100 90H140V40') + box(130, 20, 40, 20, 'code')],
    [['Tijd om is ook een gebeurtenis.', 'Time up is also an event.'],
      '<circle cx="80" cy="60" r="34" class="paper"/><path d="M80 60V34M80 60L98 70" class="w thick"/>' + arrow(124, 60, 170, 60) + blok(174, 47, 56, L('Pompen', 'Pumping'))],
    [['Bij iets onverwachts naar een veilige stand.', 'On something unexpected to a safe state.'],
      blok(20, 47, 80, L('Wassen', 'Washing'), 'paper') + arrow(106, 60, 140, 60) + blok(146, 47, 80, L('Stop', 'Stop'), 'hot')],
    [['Snel draaien slingert het water naar buiten.', 'Fast spinning flings the water outwards.'],
      wheel(90, 60, 40, 8, 15) + [0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3; return dot(Math.round(90 + 52 * Math.cos(a)), Math.round(60 + 52 * Math.sin(a)), 3, 'sig'); }).join('') + arrow(150, 60, 200, 60)],
  ],
  'app-de-afstandsbediening': [
    [['Een lampje dat licht geeft dat je niet ziet.', 'A light that gives light you cannot see.'],
      remote(30, 20) + bows(70, 26, 3) + box(150, 30, 70, 50, 'screen')],
    [['Korte en lange pauzes zijn nullen en enen.', 'Short and long pauses are zeros and ones.'],
      flitsen(20, 40, '0110') + bitRow(40, 80, '0110')],
    [['Het lampje knippert 38 000 keer per seconde.', 'The light blinks 38,000 times per second.'],
      square(20, 60, 200, 16, 14)],
    [['Licht gaat rechtdoor, of kaatst tegen een muur.', 'Light goes straight, or bounces off a wall.'],
      remote(20, 30) + '<path d="M50 40L120 12L190 50" class="sig dash"/>' + '<path d="M10 8H230" class="w thick"/>' + box(170, 50, 60, 44, 'screen')],
    [['Slapen tot je een knop indrukt.', 'Sleeping until you press a button.'],
      remote(40, 20) + cel(120, 50) + cel(156, 50)],
  ],
  'app-gps-en-satellieten': [
    [['Satellieten met een precieze klok.', 'Satellites with a precise clock.'],
      sat(60, 30) + sat(180, 40) + '<path d="M0 110Q120 70 240 110" class="w thick"/>'],
    [['Reistijd maal de snelheid van licht.', 'Travel time times the speed of light.'],
      sat(50, 30) + '<path d="M70 40L170 90" class="sig dash"/>' + phoneBox(170, 56)],
    [['Drie cirkels snijden in één punt.', 'Three circles cross at one point.'],
      ring(90, 56, 40) + ring(150, 56, 40) + ring(120, 96, 40) + dot(120, 62, 5, 'hot')],
    [['De vierde rekent de klokfout uit.', 'The fourth works out the clock error.'],
      [40, 100, 160, 210].map((x, i) => sat(x, 24 + (i % 2) * 14)).join('') + phoneBox(104, 60)],
    [['Signalen kaatsen tussen gebouwen.', 'Signals bounce between buildings.'],
      box(40, 30, 40, 90, 'paper') + box(160, 20, 40, 100, 'paper') + '<path d="M120 0L160 50L110 100" class="sig dash"/>' + dot(110, 104, 5, 'hot')],
  ],
  'app-echo-sonar-en-radar': [
    [['Heen en terug: deel door twee.', 'There and back: divide by two.'],
      box(196, 20, 16, 90, 'paper') + arrow(40, 50, 190, 50) + arrow(190, 80, 40, 80)],
    [['Een tik naar de bodem, en de echo terug.', 'A click to the bottom, and the echo back.'],
      '<path d="M0 40H240" class="sig"/>' + schip(90, 40) + bows(112, 56, 3) + '<path d="M0 110Q120 96 240 110" class="w thick"/>'],
    [['Een draaiende antenne en een stip.', 'A rotating antenna and a dot.'],
      ring(120, 60, 50, 'w') + ring(120, 60, 28, 'w fine') + '<path d="M120 60L160 30" class="sig thick"/>' + dot(150, 40, 4, 'hot')],
    [['Piepen te hoog om te horen.', 'Beeping too high to hear.'],
      box(20, 60, 70, 30, 'part') + dot(86, 70, 4, 'chip') + bows(96, 64, 3) + box(200, 30, 12, 70, 'paper')],
    [['Een flitsje licht, heen en terug.', 'A flash of light, there and back.'],
      box(20, 50, 30, 20, 'chip') + '<path d="M50 60H200" class="sig hot"/>' + box(200, 20, 16, 80, 'paper')],
  ],
  'app-kompas-en-bewegingsmeter': [
    [['Een chipje meet het magneetveld.', 'A little chip measures the magnetic field.'],
      ring(80, 60, 40, 'w') + '<path d="M80 60L80 26" class="sig thick hot"/><path d="M80 60L80 94" class="w thick"/>' + tx(80, 18, L('N', 'N'), 'mid tiny') + box(160, 40, 40, 40, 'chip')],
    [['Een gewichtje aan veertjes blijft achter.', 'A weight on springs lags behind.'],
      veer(30, 40, -12) + arrow(160, 60, 210, 60)],
    [['De zwaartekracht trekt het gewichtje naar onder.', 'Gravity pulls the weight down.'],
      phoneBox(60, 30) + arrow(77, 96, 77, 116) + phoneBox(150, 30) + '<path d="M140 100L210 100" class="w"/>'],
    [['Draaien geeft een duw opzij.', 'Turning gives a push sideways.'],
      ring(120, 60, 44, 'w') + '<path d="M164 60a44 44 0 0 1 -10 28" class="arrow"/>' + arrow(100, 60, 140, 60) + arrow(140, 60, 140, 40)],
    [['Drie meters samen.', 'Three meters together.'],
      blok(14, 46, 64, L('Kompas', 'Compass')) + blok(88, 46, 64, L('Veertje', 'Spring')) + blok(162, 46, 64, L('Draaien', 'Turning'))],
  ],
  'app-alles-in-je-zak': [
    [['Veel apparaten in één.', 'Many devices in one.'],
      phoneBox(103, 30) + [[40, 30], [40, 80], [190, 30], [190, 80]].map(([x, y]) => box(x - 14, y - 10, 28, 20, 'paper')).join('')],
    [['Eén chip met alles erin.', 'One chip with everything in it.'],
      box(70, 20, 100, 80, 'chip') + box(80, 30, 36, 28, 'code') + box(124, 30, 36, 28, 'code') + box(80, 64, 80, 26, 'part')],
    [['De rand is in stukjes gezaagd: antennes.', 'The edge is cut into pieces: antennas.'],
      box(90, 10, 60, 100, 'paper') + '<path d="M90 40H96M144 40H150M90 80H96M144 80H150" class="w thick hot"/>' + bows(156, 30, 2)],
    [['Microfoons, trilmotor en meters.', 'Microphones, vibration motor and meters.'],
      phoneBox(103, 30) + mic(50, 70) + box(176, 60, 30, 16, 'part')],
    [['Geen ventilator: warmte via de behuizing.', 'No fan: heat through the casing.'],
      box(80, 30, 80, 60, 'paper') + box(105, 45, 30, 30, 'hot') + arrow(120, 40, 120, 12) + arrow(160, 60, 200, 60)],
  ],
  'app-van-foto-tot-galerij': [
    [['De camera filmt al voor je drukt.', 'The camera is filming before you press.'],
      phoneBox(103, 30) + '<circle cx="120" cy="60" r="8" class="screen"/>' + arrow(60, 60, 96, 60)],
    [['Een filtertje per puntje.', 'One filter per dot.'],
      [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => '<rect x="' + (72 + i * 24) + '" y="' + (12 + j * 24) + '" width="22" height="22" fill="' + ((i + j) % 2 ? '#30a46c' : i % 2 ? '#3e63dd' : '#e5484d') + '"/>').join('')).join('')],
    [['Een rijtje foto’s wordt er één.', 'A row of photos becomes one.'],
      [0, 1, 2].map((i) => box(20 + i * 10, 30 + i * 10, 60, 44, 'paper')).join('') + arrow(110, 60, 150, 60) + box(160, 38, 60, 44, 'screen')],
    [['Zo’n tien keer kleiner.', 'About ten times smaller.'],
      box(20, 20, 80, 80, 'paper') + arrow(110, 60, 150, 60) + box(170, 47, 26, 26, 'paper')],
    [['Een kopie naar de cloud.', 'A copy to the cloud.'],
      phoneBox(30, 40) + '<path d="M80 70Q120 40 150 50" class="sig dash"/>' + storm(150, 40)],
  ],
  'app-betalen-met-pas-en-telefoon': [
    [['Het veld van de lezer geeft de pas stroom.', 'The reader’s field gives the card current.'],
      pas(30, 38) + bows(110, 60, 3) + lezer(160, 20)],
    [['Alleen op een paar centimeter.', 'Only within a few centimetres.'],
      lezer(20, 20) + '<path d="M80 60Q110 40 140 60" class="sig"/><path d="M80 60Q130 30 180 60" class="sig dash"/>' + pas(150, 70) + tx(110, 30, '4 cm', 'mid tiny')],
    [['Bedrag, toevalsgetal en sleutel geven een code.', 'Amount, random number and key give a code.'],
      blok(10, 30, 92, L('Bedrag + getal', 'Amount + number'), 'paper') + blok(10, 66, 92, L('Sleutel', 'Key'), 'code') + arrow(108, 60, 132, 60) + bitRow(140, 52, '1011', 18)],
    [['Een opgevangen code werkt geen tweede keer.', 'A caught code does not work a second time.'],
      bitRow(30, 52, '1011', 18) + arrow(112, 60, 140, 60) + lezer(150, 20) + '<path d="M150 30L200 90M200 30L150 90" class="w thick hot"/>'],
    [['De telefoon doet alsof hij een pas is.', 'The phone pretends to be a card.'],
      phoneBox(50, 30) + bows(96, 60, 3) + lezer(160, 20)],
  ],
  'app-vak-decibel-en-gehoor': [
    [['Elke 10 decibel is tien keer zoveel.', 'Every 10 decibels is ten times as much.'],
      [1, 2, 3, 4].map((i) => box(20 + i * 40, 100 - i * 20, 28, i * 20, 'hot') + tx(34 + i * 40, 114, String(i * 10), 'mid tiny')).join('')],
    [['Je oor hoort verhoudingen.', 'Your ear hears ratios.'],
      ear(60, 60) + bows(100, 44, 2) + bows(150, 40, 4)],
    [['Van fluisteren tot een concert.', 'From whispering to a concert.'],
      '<path d="M20 90H220" class="w thick"/>' + [[30, '0'], [80, '30'], [130, '60'], [180, '85'], [215, '110']].map(([x, l]) => '<path d="M' + x + ' 84V96" class="w"/>' + tx(+x, 112, String(l), 'mid tiny')).join('') + '<path d="M180 70V84" class="sig hot"/>'],
    [['Optellen in plaats van vermenigvuldigen.', 'Adding instead of multiplying.'],
      blok(20, 46, 50, '+20') + tx(84, 64, '+', 'mid') + blok(96, 46, 50, '−6') + tx(160, 64, '=', 'mid') + blok(172, 46, 50, '14')],
  ],
  'app-vak-golven-uit-elkaar-halen': [
    [['Een blokgolf uit oneven tonen.', 'A square wave from odd tones.'],
      sine(10, 30, 100, 14, 2) + sine(10, 60, 100, 5, 6) + sine(10, 90, 100, 3, 10) + arrow(118, 60, 140, 60) + sum(150, 60, 80, 22, [1, 0, 1 / 3, 0, 1 / 5], 2)],
    [['Golf maal sinus, alles opgeteld.', 'Wave times sine, all added up.'],
      sum(10, 40, 100, 20, [1, 0.5, 0.3], 2) + sine(10, 90, 100, 18, 2) + arrow(118, 60, 140, 60) + bars(160, 100, [60, 30, 18], 22)],
    [['Een spectrum: hoe sterk elke toon is.', 'A spectrum: how strong each tone is.'],
      '<path d="M20 100H220" class="w"/>' + bars(30, 100, [70, 4, 24, 4, 14, 4, 10], 26)],
    [['Lang luisteren voor fijne verschillen.', 'Listening long for fine differences.'],
      sine(10, 40, 220, 14, 8) + sine(10, 84, 220, 14, 9)],
  ],
  'app-vak-filters-uitgerekend': [
    [['Stroomrem en emmertje: een filter.', 'Brake and bucket: a filter.'],
      wire('M20 40H90') + box(90, 32, 40, 16, 'part') + wire('M130 40H180V60') + '<path d="M166 60H194M166 68H194" class="w thick"/>' + wire('M180 68V96H20')],
    [['Boven de kantelfrequentie zakt het.', 'Above the cut-off frequency it drops.'],
      '<path d="M20 40H120Q150 40 170 70L220 110" class="sig thick"/><path d="M140 20V110" class="w fine dash"/>'],
    [['Lage tonen naar de grote luidspreker.', 'Low tones to the big loudspeaker.'],
      speaker(80, 40) + speaker(80, 92) + wire('M20 66H40')],
    [['Een gemiddelde maakt het rustiger.', 'An average makes it calmer.'],
      '<path d="M10 60' + Array.from({ length: 20 }, (_, i) => 'L' + (10 + i * 11) + ' ' + (60 + ((i * 37) % 21) - 10)).join('') + '" class="w fine"/>' + '<path d="M10 60H220" class="sig thick"/>'],
  ],
  'app-vak-modulatie-uitgerekend': [
    [['Een zijband aan elke kant.', 'A sideband on each side.'],
      '<path d="M20 100H220" class="w"/>' + piek(90, 100, 60, 70, 0.5) + piek(70, 100, 40, 30, 0.5) + piek(130, 100, 40, 30, 0.5)],
    [['FM zwaait breder heen en weer.', 'FM swings wider back and forth.'],
      mod(10, 40, 220, 14, 'AM') + mod(10, 90, 220, 14, 'FM')],
    [['Storing raakt de sterkte, niet de frequentie.', 'Interference hits the strength, not the frequency.'],
      mod(10, 60, 220, 22, 'FM') + '<path d="M60 20l6 10 6 -10M160 100l6 -10 6 10" class="sig hot"/>'],
    [['Punten in een vlak: elke stip een paar bits.', 'Points in a plane: each dot a few bits.'],
      '<path d="M120 10V110M60 60H180" class="w fine"/>' + [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => dot(84 + i * 24, 24 + j * 24, 4, 'hot')).join('')).join('')],
  ],
  'app-vak-hoeveel-bits-erdoor-passen': [
    [['Twee metingen per trilling.', 'Two measurements per vibration.'],
      sine(20, 60, 200, 30, 2) + [0, 1, 2, 3, 4].map((i) => dot(20 + i * 50, 60 + (i % 2 ? 0 : 0), 4, 'hot')).join('') + [0, 1, 2, 3].map((i) => dot(45 + i * 50, i % 2 ? 90 : 30, 4, 'hot')).join('')],
    [['Ruis verbergt kleine verschillen.', 'Noise hides small differences.'],
      [0, 1, 2, 3].map((i) => '<path d="M20 ' + (24 + i * 24) + 'H220" class="w fine dash"/>').join('') + '<path d="M20 60' + Array.from({ length: 30 }, (_, i) => 'L' + (20 + i * 7) + ' ' + (60 + ((i * 53) % 13) - 6)).join('') + '" class="sig"/>'],
    [['Breedte maal log2 van 1 plus de verhouding.', 'Width times log2 of 1 plus the ratio.'],
      tx(120, 64, '1 × log₂(1 + 3) = 2', 'mid')],
    [['Extra bits om fouten te herstellen.', 'Extra bits to repair errors.'],
      bitRow(20, 50, '1011', 18) + bitRow(110, 50, '010', 18)],
  ],
  'app-vak-beeld-in-blokjes': [
    [['De foto in blokjes van 8 bij 8.', 'The photo in blocks of 8 by 8.'],
      pixGrid(60, 10, 8, 12, (i, j) => (i + j) % 3 === 0)],
    [['64 patroontjes, van egaal tot fijn.', '64 patterns, from flat to fine.'],
      [0, 1, 2, 3].map((k) => '<g>' + Array.from({ length: 8 }, (_, i) => '<rect x="' + (20 + k * 54 + i * 6) + '" y="30" width="6" height="48" fill="' + ((Math.cos(((i + 0.5) * k * Math.PI) / 8) > 0) ? '#cfd6de' : '#2b3440') + '"/>').join('') + '</g>').join('')],
    [['Bijna nul wordt nul.', 'Almost zero becomes zero.'],
      bars(30, 100, [70, 30, 8, 4, 2, 1], 30) + arrow(120, 30, 150, 30) + tx(190, 34, '70 30 0 0 0 0', 'mid tiny')],
    [['Een zigzag van grof naar fijn.', 'A zigzag from coarse to fine.'],
      pixGrid(70, 10, 6, 16, () => false) + '<path d="M78 18H94L78 34V50L110 18H126L78 66" class="sig hot"/>'],
  ],
};
