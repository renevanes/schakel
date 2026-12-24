import { jumpToLessonItem, readLessonAddress, stepIndex, stepKey, useLessonLinks } from './lesson-links';
import { lesBronnen } from './bronnen-link';
import { alsoInNote } from './komt-ook-voor';
import { klaarScreen } from './klaar';
import { verderKijken } from './verder-kijken';
import { markLooked, markViewed, plekEinde, questionCounts, viewSummary } from './lesson-progress';
import { artTeaser, mountArtTeaser } from './lesson-teaser';
/**
 * Programmeren op het scherm: een blokkeneditor die je met tikken bedient, een nagebootst bordje en de Python-code ernaast.
 * Werkt zonder slepen, dus ook op een telefoon. De rekenkant staat in code-core.ts; de lessen in content/code-lessen.ts.
 */
import { CAR, IMAGES, AARDVELD, defaultInputs, magneetVeld, type Omgeving, INPUT_PARTS, averageMa, pair, fillWifi, isEsp32, isMpy, isPico, PIN_SENSORS, PLOT_POINTS, ROBOT_SENSORS, type Kit, type PartKind, type Pin, type PinSensor, Runner, CodeError, SLOTS, type World, decodeProgram, emptyProgram, encodeProgram, toPython, type Expr, type ImageName, type Inputs, type Program, type Sensor, type Slot, type Stmt } from './code-core';
import { type CodeInput, type CodeLessonDef } from './content/code-lessen';
import { previewArt } from './code-preview';
import { codeSet, findCodeLesson } from './paths';
import { herkomstVoor, lesPlek, plekKop } from './les-plek';
import { challengeOf, challengeSlug } from './content/uitdagingen';
import { ROBOT_NOTE, ROBOT_WORLDS, robotWorld } from './content/robot-lessen';
import { SENSOR_NOTE } from './content/sensor-lessen';
import { PICO_NOTE } from './content/pico-lessen';
import { ESP32_NOTE } from './content/esp32-lessen';
import { linkTo, sharePanel, wireShare } from './share';
import { galleryOffer, wireGalleryOffer } from './galerij';
import { ZONDER_DIENSTEN } from './pakket';
import { samPanel, wireSam } from './sam-schrijft';
import { flashButton, flashNote, runFlash } from './board-flash';
import { icon } from './icons';
import { lang, t } from './i18n';
import { easierButton, levelPill, levelOf, levelSwitch, snapExtra, type Level } from './levels';
import { levelClick } from './level-switch';
import { earn } from './rewards';
import { extraQuestions, mountReview, reviewSlot } from './question-view';
import { lessonCover, lessonTop, phaseBar, type PhaseGroup, paceChoice } from './lesson-kind';
import { pace, setPace } from './pace';
import { coverEstimate, readAloud } from './visuals';
import { tipAttrs } from './tips';
import { $, C, levelFor, lesBeeld, linkTerms, save, store, view } from './shared';
import './code.css';

const w = (x: [string, string]): string => x[lang === 'en' ? 1 : 0];
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const SLOT_NAME: Record<Slot, () => string> = { start: () => t('Bij start'), steeds: () => t('Steeds'), knopA: () => t('Bij knop A'), knopB: () => t('Bij knop B'), schud: () => t('Bij schudden') };
const SLOT_ICON: Record<Slot, string> = { start: 'play', steeds: 'again', knopA: 'press', knopB: 'press', schud: 'rotate' };
const IMAGE_NAME: Record<ImageName, () => string> = {
  hart: () => t('Hart'), kleinhart: () => t('Klein hart'), blij: () => t('Blij'), verdrietig: () => t('Verdrietig'), boos: () => t('Boos'), ja: () => t('Ja'), nee: () => t('Nee'),
  vierkant: () => t('Vierkant'), ruit: () => t('Ruit'), pijl: () => t('Pijl'), alles: () => t('Alles aan'),
};
const SENSOR_NAME: Record<Sensor, () => string> = { temperatuur: () => t('temperatuur'), licht: () => t('licht'), kompas: () => t('kompas'), kantel: () => t('kantelen'), geluid: () => t('geluid'), magneet: () => t('magneetveld'), afstand: () => t('afstand (cm)'), lijnL: () => t('lijn links'), lijnR: () => t('lijn rechts'), pin0: () => pinName(0), pin1: () => pinName(1), pin2: () => pinName(2) };
const PART_NAME: Record<PartKind, () => string> = { vocht: () => t('vochtsensor'), schakelaar: () => t('deurcontact'), draaiknop: () => t('draaiknop'), lamp: () => t('lamp'), ventilator: () => t('ventilator'), pomp: () => t('pomp'), zoemer: () => t('zoemer'), servo: () => t('servo'), lampje: () => t('lampje'), knop: () => t('knop'), ldr: () => t('lichtsensor') };
const COLOR_NAME = { rood: () => t('rood'), geel: () => t('geel'), groen: () => t('groen') };
/** Naam van een onderdeel, met de kleur van een lampje en de knopletter erbij. */
const partName = (x: Kit['parts'][number]): string => (x.color && lang === 'en' ? COLOR_NAME[x.color]() + ' ' + PART_NAME[x.kind]() : PART_NAME[x.kind]() + (x.color ? ' ' + COLOR_NAME[x.color]() : '')) + (x.kind === 'knop' ? ' ' + (x.key ?? 'A') : '') + (x.gp === 25 ? ' ' + t('op de Pico') : '');
/** Waar een onderdeel vastzit: een aansluiting van de micro:bit, of een pootje van de Pico. */
const whereName = (x: Kit['parts'][number]): string => (espMode ? 'GPIO' + (x.gp ?? 0) : picoMode ? (x.gp === 25 ? 'LED' : 'GP' + (x.gp ?? 0)) : t('aansluiting ') + x.pin);
/** Wat er op een aansluiting zit, in de les waar je nu bent. */
let kitParts: Kit['parts'] = [];
const pinName = (p: Pin): string => { const part = kitParts.find((x) => x.pin === p && x.kind !== 'knop'); return part ? (picoMode ? partName(part) + ' (' + whereName(part) + ')' : t('aansluiting ') + p + ' (' + partName(part) + ')') : t('aansluiting ') + p; };
/** Een Raspberry Pi Pico op het prikbord: geen scherm, geen schudden; wat je laat zien komt in de shell. */
/** picoMode: een bordje met MicroPython op het prikbord (Pico of ESP32), zonder scherm. espMode: de ESP32. */
let picoMode = false, espMode = false;
/** radioMode: er staat een tweede bordje naast, dat berichten opvangt. */
let radioMode = false;
/** De eerste sensor die bij dit bordje past, voor een nieuw Als-blok. */
const firstSensor = (): Sensor => (picoMode ? ((kitParts.find((x) => x.kind === 'ldr' || x.kind === 'draaiknop' || x.kind === 'vocht') ? 'pin' + kitParts.find((x) => x.kind === 'ldr' || x.kind === 'draaiknop' || x.kind === 'vocht')!.pin : 'temperatuur') as Sensor) : 'licht');

/** De blokken in de kist, per kleur. */
type Kind = Stmt['k'];
const PALETTE: { kind: Kind; group: 'scherm' | 'tijd' | 'keuze' | 'geheugen' | 'robot' | 'pinnen' | 'radio'; name: () => string; make: () => Stmt }[] = [
  { kind: 'plaatje', group: 'scherm', name: () => t('Toon plaatje'), make: () => ({ k: 'plaatje', p: 'hart' }) },
  { kind: 'toongetal', group: 'scherm', name: () => t('Toon getal'), make: () => ({ k: 'toongetal', e: { k: 'getal', v: 1 } }) },
  { kind: 'tekst', group: 'scherm', name: () => t('Laat tekst lopen'), make: () => ({ k: 'tekst', t: t('HOI') }) },
  { kind: 'lichtje', group: 'scherm', name: () => t('Zet een lichtje'), make: () => ({ k: 'lichtje', x: 2, y: 2, aan: true }) },
  { kind: 'wis', group: 'scherm', name: () => t('Wis scherm'), make: () => ({ k: 'wis' }) },
  { kind: 'grafiek', group: 'scherm', name: () => t('Zet in grafiek'), make: () => ({ k: 'grafiek', e: { k: 'sensor', s: firstSensor() } }) },
  { kind: 'wacht', group: 'tijd', name: () => t('Wacht'), make: () => ({ k: 'wacht', ms: 500 }) },
  { kind: 'herhaal', group: 'tijd', name: () => t('Herhaal'), make: () => ({ k: 'herhaal', n: 3, body: [] }) },
  { kind: 'slaap', group: 'tijd', name: () => t('Slaap zuinig'), make: () => ({ k: 'slaap', ms: 10000 }) },
  { kind: 'als', group: 'keuze', name: () => t('Als … anders'), make: () => ({ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: firstSensor() }, b: { k: 'getal', v: 50 } }, dan: [], anders: [] }) },
  { kind: 'zet', group: 'geheugen', name: () => t('Zet variabele'), make: () => ({ k: 'zet', n: t('tellen'), e: { k: 'getal', v: 0 } }) },
  { kind: 'verhoog', group: 'geheugen', name: () => t('Verhoog variabele'), make: () => ({ k: 'verhoog', n: t('tellen'), e: { k: 'getal', v: 1 } }) },
  { kind: 'motoren', group: 'robot', name: () => t('Motoren'), make: () => ({ k: 'motoren', l: 50, r: 50 }) },
  { kind: 'stop', group: 'robot', name: () => t('Stop de motoren'), make: () => ({ k: 'stop' }) },
  { kind: 'pin', group: 'pinnen', name: () => (picoMode ? t('Zet lampje aan of uit') : t('Zet aansluiting aan of uit')), make: () => ({ k: 'pin', p: (kitParts.find((x) => !INPUT_PARTS.includes(x.kind) && x.kind !== 'servo')?.pin ?? 1), aan: true }) },
  { kind: 'servo', group: 'pinnen', name: () => t('Draai servo'), make: () => ({ k: 'servo', p: (kitParts.find((x) => x.kind === 'servo')?.pin ?? 2), hoek: 90 }) },
  { kind: 'stuur', group: 'radio', name: () => t('Stuur naar het andere bordje'), make: () => ({ k: 'stuur', e: { k: 'getal', v: 1 } }) },
];
/** Wat de Pico niet kan: hij heeft geen scherm van lichtjes. */
const NOT_ON_PICO: Kind[] = ['plaatje', 'lichtje', 'wis', 'motoren', 'stop', 'servo'];
/** Blokken die alleen bij een bepaald bordje passen: diep slapen op de ESP32, en zenden als er een tweede bordje is. */
const fitsBoard = (k: Kind): boolean => (k !== 'slaap' || espMode) && (k !== 'stuur' || radioMode);
const blockName = (x: (typeof PALETTE)[number]): string => (picoMode && x.kind === 'toongetal' ? t('Schrijf getal in de shell') : picoMode && x.kind === 'tekst' ? t('Schrijf tekst in de shell') : x.name());
const GROUP_NAME = { scherm: () => (picoMode ? t('Shell') : t('Scherm')), tijd: () => t('Tijd en herhalen'), keuze: () => t('Keuzes'), geheugen: () => t('Geheugen'), robot: () => t('Robotauto'), pinnen: () => t('Aansluitingen'), radio: () => t('Draadloos') };

/** Staat er een robotauto op de werkbank? Dan komen de robotblokken en -sensoren erbij. */
let robotMode = false;

/* ---------- Een pad in het programma: "knopA.0.body.1" ---------- */
type Node = Record<string, unknown>;
function at(p: Program, path: string): unknown { return path.split('.').reduce<unknown>((o, k) => (o as Node)?.[k], p); }
function setAt(p: Program, path: string, v: unknown): void { const keys = path.split('.'), last = keys.pop()!; (at(p, keys.join('.')) as Node)[last] = v; }

/* ---------- Tekenen van de blokken ---------- */
function exprHtml(e: Expr, path: string, vars: string[]): string {
  const kinds: [Expr['k'], string][] = [['getal', t('getal')], ['var', t('variabele')], ['willekeurig', t('willekeurig')], ['sensor', t('sensor')], ['knop', t('knop ingedrukt')], ['vergelijk', t('vergelijk')], ['reken', t('reken')]];
  const sel = '<select class="ex-kind" data-ekind="' + path + '" aria-label="' + t('Soort waarde') + '">' + kinds.map(([k, n]) => '<option value="' + k + '"' + (e.k === k ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>';
  const num = (key: string, v: number) => '<input type="number" inputmode="numeric" class="num" data-num="' + path + '.' + key + '" value="' + v + '" aria-label="' + t('Getal') + '">';
  let inner = '';
  switch (e.k) {
    case 'getal': inner = num('v', e.v); break;
    case 'var': inner = varInput(path + '.n', e.n, vars); break;
    case 'willekeurig': inner = t('van ') + num('min', e.min) + t(' tot ') + num('max', e.max); break;
    case 'sensor': inner = '<select data-str="' + path + '.s" aria-label="' + t('Sensor') + '">' + (Object.keys(SENSOR_NAME) as Sensor[]).filter((s) => (robotMode || !ROBOT_SENSORS.includes(s as never)) && (!PIN_SENSORS.includes(s as never) || kitParts.some((x) => 'pin' + x.pin === s && INPUT_PARTS.includes(x.kind) && x.kind !== 'knop')) && (!picoMode || (s === 'temperatuur' && !espMode) || PIN_SENSORS.includes(s as never))).map((s) => '<option value="' + s + '"' + (e.s === s ? ' selected' : '') + '>' + SENSOR_NAME[s]() + '</option>').join('') + '</select>'; break;
    case 'knop': inner = '<select data-str="' + path + '.b" aria-label="' + t('Knop') + '"><option' + (e.b === 'A' ? ' selected' : '') + '>A</option><option' + (e.b === 'B' ? ' selected' : '') + '>B</option></select>'; break;
    case 'vergelijk': case 'reken':
      inner = exprHtml(e.a, path + '.a', vars) + '<select data-str="' + path + '.op" aria-label="' + t('Teken') + '">' + (e.k === 'vergelijk' ? ['<', '>', '='] : ['+', '-', '/']).map((o) => '<option value="' + o + '"' + (e.op === o ? ' selected' : '') + '>' + (o === '/' ? '÷' : o) + '</option>').join('') + '</select>' + exprHtml(e.b, path + '.b', vars);
      break;
  }
  return '<span class="ex ex-' + e.k + '">' + sel + inner + '</span>';
}
const varInput = (path: string, v: string, vars: string[]): string => '<input class="var" data-str="' + path + '" value="' + esc(v) + '" list="code-vars" size="7" aria-label="' + t('Naam van de variabele') + '">' + (vars.length ? '' : '');

function stmtHtml(s: Stmt, path: string, vars: string[]): string {
  const num = (key: string, v: number, label: string) => '<input type="number" inputmode="numeric" class="num" data-num="' + path + '.' + key + '" value="' + v + '" aria-label="' + label + '">';
  const group = PALETTE.find((p) => p.kind === s.k)!.group;
  let head = '', inner = '';
  switch (s.k) {
    case 'plaatje': head = t('Toon plaatje') + ' <select data-str="' + path + '.p" aria-label="' + t('Plaatje') + '">' + (Object.keys(IMAGES) as ImageName[]).map((p) => '<option value="' + p + '"' + (s.p === p ? ' selected' : '') + '>' + IMAGE_NAME[p]() + '</option>').join('') + '</select>' + mini(IMAGES[s.p]); break;
    case 'toongetal': head = (picoMode ? t('Schrijf getal in de shell') : t('Toon getal')) + ' ' + exprHtml(s.e, path + '.e', vars); break;
    case 'tekst': head = (picoMode ? t('Schrijf tekst in de shell') : t('Laat tekst lopen')) + ' <input class="txt" data-str="' + path + '.t" value="' + esc(s.t) + '" maxlength="40" aria-label="' + t('Tekst') + '">'; break;
    case 'wis': head = t('Wis scherm'); break;
    case 'grafiek': head = t('Zet in grafiek') + ' ' + exprHtml(s.e, path + '.e', vars); break;
    case 'lichtje': head = t('Zet lichtje') + ' x ' + num('x', s.x, 'x') + ' y ' + num('y', s.y, 'y') + ' <select data-bool="' + path + '.aan" aria-label="' + t('Aan of uit') + '"><option value="1"' + (s.aan ? ' selected' : '') + '>' + t('aan') + '</option><option value="0"' + (s.aan ? '' : ' selected') + '>' + t('uit') + '</option></select>'; break;
    case 'wacht': head = t('Wacht') + ' ' + num('ms', s.ms, t('Milliseconden')) + ' ms'; break;
    case 'herhaal': head = t('Herhaal') + ' ' + num('n', s.n, t('Aantal keer')) + ' ' + t('keer'); inner = listHtml(s.body, path + '.body', vars); break;
    case 'als': head = t('Als') + ' ' + exprHtml(s.c, path + '.c', vars); inner = '<span class="sub-label">' + t('dan') + '</span>' + listHtml(s.dan, path + '.dan', vars) + '<span class="sub-label">' + t('anders') + '</span>' + listHtml(s.anders, path + '.anders', vars); break;
    case 'zet': head = t('Zet') + ' ' + varInput(path + '.n', s.n, vars) + t(' op ') + exprHtml(s.e, path + '.e', vars); break;
    case 'verhoog': head = t('Verhoog') + ' ' + varInput(path + '.n', s.n, vars) + ' ' + t('met') + ' ' + exprHtml(s.e, path + '.e', vars); break;
    case 'motoren': head = t('Motoren') + ' ' + t('links') + ' ' + num('l', s.l, t('Snelheid links, van -100 tot 100')) + ' ' + t('rechts') + ' ' + num('r', s.r, t('Snelheid rechts, van -100 tot 100')); break;
    case 'stop': head = t('Stop de motoren'); break;
    case 'pin': head = t('Zet') + ' ' + pinSelect(path, s.p) + ' <select data-bool="' + path + '.aan" aria-label="' + t('Aan of uit') + '"><option value="1"' + (s.aan ? ' selected' : '') + '>' + t('aan') + '</option><option value="0"' + (s.aan ? '' : ' selected') + '>' + t('uit') + '</option></select>'; break;
    case 'servo': head = t('Draai servo op') + ' ' + pinSelect(path, s.p) + ' ' + t('naar') + ' ' + num('hoek', s.hoek, t('Hoek in graden, van 0 tot 180')) + ' ' + t('graden'); break;
    case 'slaap': head = t('Slaap zuinig') + ' ' + num('ms', s.ms, t('Milliseconden')) + ' ms'; break;
    case 'stuur': head = t('Stuur naar het andere bordje') + ' ' + exprHtml(s.e, path + '.e', vars); break;
  }
  return '<li class="blk g-' + group + '" data-path="' + path + '"><div class="blk-head"><span class="blk-text">' + head + '</span><span class="blk-tools">' +
    '<button type="button" class="ib" data-move="-1" aria-label="' + t('Omhoog') + '">' + icon('up') + '</button><button type="button" class="ib" data-move="1" aria-label="' + t('Omlaag') + '">' + icon('down') + '</button><button type="button" class="ib" data-del aria-label="' + t('Weg') + '">' + icon('trash') + '</button></span></div>' + inner + '</li>';
}
const pinSelect = (path: string, p: Pin): string => '<select data-pin="' + path + '.p" aria-label="' + t('Aansluiting') + '">' + ([0, 1, 2] as Pin[]).filter((x) => !picoMode || x === p || kitParts.some((k) => k.pin === x && !INPUT_PARTS.includes(k.kind))).map((x) => '<option value="' + x + '"' + (x === p ? ' selected' : '') + '>' + pinName(x) + '</option>').join('') + '</select>';
function listHtml(list: Stmt[], path: string, vars: string[]): string {
  return '<ol class="blk-list" data-list="' + path + '">' + list.map((s, i) => stmtHtml(s, path + '.' + i, vars)).join('') + '<li class="blk-add"><button type="button" class="add" data-add="' + path + '">' + icon('plus') + t('Blok') + '</button></li></ol>';
}
function mini(pattern: string): string {
  const cells = pattern.split(':').join('').split('');
  return '<svg class="mini-img" viewBox="0 0 5 5" aria-hidden="true">' + cells.map((c, i) => c !== '0' ? '<rect x="' + (i % 5) + '" y="' + Math.floor(i / 5) + '" width=".86" height=".86" rx=".2"/>' : '').join('') + '</svg>';
}
function usedVars(p: Program): string[] {
  const out = new Set<string>(); const walk = (x: unknown): void => { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { const o = x as Node; if ((o.k === 'zet' || o.k === 'verhoog' || o.k === 'var') && typeof o.n === 'string') out.add(o.n); Object.values(o).forEach(walk); } };
  walk(p); return [...out];
}

/* ---------- Het bordje ---------- */
function boardSvg(): string {
  const leds = Array.from({ length: 25 }, (_, i) => '<circle class="led" data-led="' + i + '" cx="' + (70 + (i % 5) * 20) + '" cy="' + (40 + Math.floor(i / 5) * 20) + '" r="6"/>').join('');
  const pins = Array.from({ length: 5 }, (_, i) => '<rect class="pin" x="' + (34 + i * 38) + '" y="150" width="' + (i % 2 ? 14 : 22) + '" height="22" rx="3"/>').join('');
  return '<svg class="mb" viewBox="0 0 240 176" role="img" aria-label="' + t('Het bordje op je scherm, met 25 lichtjes en de knoppen A en B') + '"><rect class="mb-body" x="4" y="4" width="232" height="168" rx="18"/>' + leds +
    '<g class="mb-btn" data-btn="A"><circle cx="34" cy="80" r="15"/><text x="34" y="116">A</text></g><g class="mb-btn" data-btn="B"><circle cx="206" cy="80" r="15"/><text x="206" y="116">B</text></g>' + pins + '</svg>';
}

/** De Raspberry Pi Pico van boven: een groen plankje met twintig pootjes aan elke kant, de USB-aansluiting en het lampje. */
function picoSvg(): string {
  const pins = Array.from({ length: 20 }, (_, i) => '<circle class="pc-pin" cx="' + (22 + i * 10.4) + '" cy="10" r="2.6"/><circle class="pc-pin" cx="' + (22 + i * 10.4) + '" cy="78" r="2.6"/>').join('');
  return '<svg class="pico" viewBox="0 0 240 88" role="img" aria-label="' + t('De Raspberry Pi Pico op je scherm, met het lampje op de Pico') + '"><rect class="pc-body" x="10" y="2" width="224" height="84" rx="6"/><rect class="pc-usb" x="0" y="30" width="22" height="28" rx="3"/>' +
    '<rect class="pc-chip" x="112" y="30" width="30" height="30" rx="2"/><text class="pc-name" x="190" y="50">Pico</text><rect class="pc-boot" x="44" y="26" width="12" height="10" rx="2"/><circle class="led pc-led" data-onboard cx="34" cy="62" r="4.5"/>' + pins + '</svg>';
}

/** De ESP32-C3 van boven: smal genoeg om aan beide kanten van het prikbord nog gaatjes over te houden. */
function esp32Svg(): string {
  const pins = Array.from({ length: 15 }, (_, i) => '<circle class="pc-pin" cx="' + (40 + i * 12) + '" cy="10" r="2.6"/><circle class="pc-pin" cx="' + (40 + i * 12) + '" cy="78" r="2.6"/>').join('');
  return '<svg class="pico esp32" viewBox="0 0 240 88" role="img" aria-label="' + t('De ESP32 op je scherm, met wifi') + '"><rect class="pc-body" x="26" y="2" width="200" height="84" rx="6"/><rect class="pc-usb" x="14" y="30" width="22" height="28" rx="3"/>' +
    '<rect class="pc-chip" x="150" y="22" width="64" height="44" rx="3"/><text class="pc-name" x="182" y="49">ESP32</text><path class="esp-ant" d="M218 14v60" /><rect class="pc-boot" x="50" y="26" width="12" height="10" rx="2"/><rect class="pc-boot" x="50" y="52" width="12" height="10" rx="2"/>' + pins + '</svg>';
}
/** De webpagina van de ESP32 op een telefoon: knop A en B en de waarden van je variabelen. */
function phoneHtml(kit: Kit): string {
  const label = (x: [string, string] | undefined, k: string) => (x ? x[lang === 'en' ? 1 : 0] : k);
  return '<div class="phone"><p class="note">' + t('Op je telefoon: de webpagina van je ESP32') + '</p><div class="phone-screen"><div class="phone-vals" aria-live="polite"></div>' +
    '<div class="row">' + (['a', 'b'] as const).filter((k) => kit.web?.[k]).map((k) => '<button type="button" class="btn small" data-noicon data-web="' + k.toUpperCase() + '">' + esc(label(kit.web![k], k)) + '</button>').join('') + '</div></div></div>';
}

const INPUT_RANGE: Record<keyof Inputs, [number, number, string]> = { temperatuur: [-10, 40, '°C'], licht: [0, 255, ''], kompas: [0, 359, '°'], kantel: [-1024, 1024, ''], geluid: [0, 255, ''], magneet: [1, 30, ' cm'], pin0: [0, 1023, ''], pin1: [0, 1023, ''], pin2: [0, 1023, ''] };

/** De afstand in centimeters waarop een magneet dit veld geeft, voor het schuifje. */
const magnetCm = (nT: number): number => (nT <= AARDVELD ? 30 : Math.max(1, Math.min(30, Math.round(Math.cbrt(2e7 / (nT - AARDVELD))))));

/** focus: in een les alleen deze plekken laten zien (plus de plekken waar al blokken staan); de rest komt achter de knop Meer plekken. */
/** omgeving: beginwaarden van de sensoren, een temperatuur die verloopt en hoe snel de tijd loopt. */
interface Bench { program: Program; inputs: CodeInput[]; onChange: () => void; world?: World; kit?: Kit; focus?: Slot[]; omgeving?: Omgeving }

/** Het speelveld van boven: muren, de zwarte lijn, de vlag en de auto. */
function arenaSvg(w: World): string {
  const line = w.line ? '<polyline class="ar-line" points="' + w.line.map((p) => p.join(',')).join(' ') + '" stroke-width="' + CAR.lineHalf * 2 + '"/>' : '';
  const flag = w.flag ? '<g class="ar-flag"><circle cx="' + w.flag.x + '" cy="' + w.flag.y + '" r="' + w.flag.r + '"/><path d="M' + (w.flag.x - 2) + ' ' + (w.flag.y + 5) + 'V' + (w.flag.y - 6) + 'l7 3-7 3"/></g>' : '';
  return '<svg class="arena" viewBox="0 0 ' + w.w + ' ' + w.h + '" role="img" aria-label="' + t('Het speelveld van boven, met de robotauto') + '"><rect class="ar-floor" width="' + w.w + '" height="' + w.h + '"/>' + line + flag +
    w.walls.map((s) => '<line class="ar-wall" x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '"/>').join('') +
    '<polyline class="ar-trail" points=""/><line class="ar-sonar" x1="0" y1="0" x2="0" y2="0"/>' +
    '<g class="ar-car"><rect x="-6" y="-5" width="11" height="10" rx="2.5" class="ar-body"/><rect x="-4" y="-6.6" width="6" height="2" rx="1" class="ar-wheel"/><rect x="-4" y="4.6" width="6" height="2" rx="1" class="ar-wheel"/><circle cx="4" cy="-1.2" r=".9" class="ar-eye"/><circle cx="4" cy="1.2" r=".9" class="ar-eye"/><path d="M1-2.5l3.5 2.5-3.5 2.5z" class="ar-nose"/></g></svg>';
}
/**
 * Zet een werkbank neer: het bordje met knoppen en schuifjes, de blokken en de Python-code.
 * Geeft een functie terug die het bordje stopt (bij het verlaten van de pagina).
 */
export function mountBench(host: HTMLElement, bench: Bench): { stop: () => void; restart: () => void } {
  const p = bench.program, world = bench.world, kit = bench.kit;
  robotMode = !!world; kitParts = kit?.parts ?? []; picoMode = isMpy(kit); espMode = isEsp32(kit); radioMode = !!kit?.radio;
  const fits = SLOTS.filter((s) => !picoMode || s === 'start' || s === 'steeds' || (!!kit?.web?.[s === 'knopA' ? 'a' : 'b'] && (s === 'knopA' || s === 'knopB')) || (s !== 'schud' && kitParts.some((x) => x.kind === 'knop' && (x.key ?? 'A') === (s === 'knopA' ? 'A' : 'B')) ) || p[s].length);
  let wide = !bench.focus;
  const shown = (): Slot[] => fits.filter((s) => wide || bench.focus!.includes(s) || p[s].length > 0);
  const env = bench.omgeving, course = env?.temperatuur;
  const sensors = (['temperatuur', 'licht', 'kompas', 'kantel', 'geluid', 'magneet'] as const).filter((s) => bench.inputs.includes(s) || usedSensor(p, s));
  let speed = env?.sneller ?? 1;
  const level = levelOf(store.level);
  /* Met een temperatuurverloop geen schuifje: de temperatuur loopt vanzelf, en je kiest hoe snel de tijd gaat. */
  const courseHtml = (): string => '<div class="sensor sensor-course"><span>' + SENSOR_NAME.temperatuur() + ' <output data-course></output></span><p class="note">' + t('De temperatuur verandert vanzelf, zoals thee die afkoelt.') + '</p>' +
    '<div class="row speed-pick" role="radiogroup" aria-label="' + t('Hoe snel de tijd loopt') + '">' + [1, 10, 60].map((n) => '<button type="button" class="chip" role="radio" data-speed="' + n + '" aria-checked="' + (n === speed) + '"' + tipAttrs(n + '× ' + t('sneller'), n === 1 ? t('De tijd loopt even snel als echt.') : t('Een seconde op je scherm is ') + n + t(' seconden op het bordje.'), true) + '>' + n + '×</button>').join('') + '</div></div>';
  const magnetHtml = (): string => '<label class="sensor sensor-magnet">' + SENSOR_NAME.magneet() + ' <output data-out="magneet"></output>' +
    '<svg class="mag-track" viewBox="0 0 240 36" aria-hidden="true"><rect class="mag-board" x="4" y="6" width="26" height="24" rx="4"/><path class="mag-line" d="M30 18H236"/><g class="mag-bar"><rect class="mag-n" x="0" y="11" width="13" height="14" rx="2"/><rect class="mag-s" x="13" y="11" width="13" height="14" rx="2"/><text x="6.5" y="22">N</text><text x="19.5" y="22">Z</text></g></svg>' +
    '<input type="range" min="1" max="30" data-magnet aria-label="' + t('Afstand van de magneet tot het bordje') + '"></label>';
  host.innerHTML = '<div class="bench-grid' + (world ? ' with-arena' : '') + '"><div class="bench-board card stack">' + (world ? arenaSvg(world) + '<p class="say ar-say" aria-live="polite"></p>' : '') + (espMode ? esp32Svg() : picoMode ? picoSvg() : boardSvg()) + (kit?.web ? phoneHtml(kit) : '') +
    '<div class="row run-row"><button type="button" class="btn primary" data-run>' + icon('play') + t('Starten') + '</button><button type="button" class="btn" data-stop>' + icon('stop') + t('Stop') + '</button></div>' +
    (world || kit ? '' : '<div class="row"><button type="button" class="btn" data-shake>' + icon('rotate') + t('Schud') + '</button></div>') +
    (kit ? kitPanel(kit) + (kit.radio ? kitPanel(kit, true) : '') : '') +
    (kit?.power ? '<p class="say power-say" aria-live="polite"></p>' : '') +
    sensors.map((s) => (s === 'temperatuur' && course ? courseHtml() : s === 'magneet' ? magnetHtml() : '<label class="sensor">' + SENSOR_NAME[s]() + ' <output data-out="' + s + '"></output><input type="range" min="' + INPUT_RANGE[s][0] + '" max="' + INPUT_RANGE[s][1] + '" data-sensor="' + s + '"></label>')).join('') +
    (picoMode ? '<div class="shell-box"><p class="note">' + (espMode ? t('Shell: wat de ESP32 naar je computer schrijft') : t('Shell: wat de Pico naar je computer schrijft')) + '</p><pre class="shell" aria-live="polite"></pre></div>' : '') +
    '<figure class="plot-box" hidden><figcaption class="note">' + t('Grafiek: de getallen van Zet in grafiek') + '</figcaption><svg class="plot" viewBox="0 0 240 100" role="img" aria-label="' + t('Grafiek van je metingen') + '"></svg></figure>' +
    '<p class="say code-say" aria-live="polite"></p></div>' +
    '<div class="bench-code stack"><div class="slots"></div><datalist id="code-vars"></datalist>' +
    '<details class="card fold py"' + (level === 'ontdekker' ? '' : ' open') + '><summary>' + t('Zo ziet het eruit in Python') + '</summary><pre class="pycode"></pre><div class="row">' + flashButton(espMode ? 'esp32' : picoMode ? 'pico' : 'microbit').replace('btn primary', 'btn') + '<button type="button" class="btn" data-copy>' + icon('copy') + t('Kopieer de code') + '</button></div></details></div></div>' +
    '<div class="sheet-blocks" hidden><div class="card stack"><h3>' + t('Kies een blok') + '</h3>' +
    (Object.keys(GROUP_NAME) as (keyof typeof GROUP_NAME)[]).filter((g) => (g !== 'robot' || world) && (g !== 'pinnen' || kit) && (g !== 'radio' || radioMode) && (!picoMode || g !== 'robot')).map((g) => '<p class="note">' + GROUP_NAME[g]() + '</p><div class="pal">' + PALETTE.filter((x) => x.group === g && fitsBoard(x.kind) && (!picoMode || !NOT_ON_PICO.includes(x.kind))).map((x) => '<button type="button" class="pal-b g-' + g + '" data-make="' + x.kind + '">' + blockName(x) + '</button>').join('') + '</div>').join('') +
    '<button type="button" class="btn" data-close>' + icon('x') + t('Sluiten') + '</button></div></div>';
  const slots = $('.slots', host), py = $('.pycode', host), say = $('.code-say', host), sheet = $<HTMLElement>('.sheet-blocks', host);
  let runner: Runner | null = null, peer: Runner | null = null, frame = 0, last = 0, target = '';
  const values: Inputs = { ...defaultInputs(), ...env?.begin };
  function magnet(cm: number): void {
    const x = 40 + ((cm - 1) / 29) * 170;
    host.querySelector('.mag-bar')?.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 0)');
    const out = host.querySelector('[data-out="magneet"]');
    if (out) out.textContent = cm + ' cm · ' + values.magneet.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL') + ' nT';
  }
  /* Een deurcontact staat bij het begin dicht: 0. Een vochtsensor begint in droge grond. */
  for (const part of kit?.parts ?? []) if (part.kind === 'vocht') values[('pin' + part.pin) as PinSensor] = 200; else if (part.kind === 'ldr') values[('pin' + part.pin) as PinSensor] = 600;

  function draw(): void {
    const vars = usedVars(p);
    const list = shown(), rest = fits.filter((s) => !list.includes(s));
    slots.innerHTML = list.map((s) => '<section class="slot slot-' + s + '"><h3>' + icon(SLOT_ICON[s]) + SLOT_NAME[s]() + '</h3>' + listHtml(p[s], s, vars) + '</section>').join('') +
      (rest.length ? '<button type="button" class="btn more-slots" data-more-slots>' + icon('plus') + t('Meer plekken: ') + rest.map((s) => SLOT_NAME[s]()).join(', ') + '</button>' : '');
    $('#code-vars', host).innerHTML = vars.map((v) => '<option value="' + esc(v) + '">').join('');
    code();
  }
  function code(): void { py.textContent = toPython(p, kit); }
  function changed(redraw: boolean): void { if (redraw) draw(); else code(); bench.onChange(); }
  function car(): void {
    if (!world) return;
    const r = runner?.robot, x = r?.x ?? world.start.x, y = r?.y ?? world.start.y, h = r ? (r.h * 180) / Math.PI : world.start.h;
    host.querySelector('.ar-car')!.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') rotate(' + h.toFixed(1) + ')');
    host.querySelector('.ar-trail')!.setAttribute('points', r ? r.trail.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ') : '');
    const sonar = host.querySelector('.ar-sonar')!, d = r ? r.sense('afstand') : 0, rad = (h * Math.PI) / 180;
    sonar.setAttribute('x1', String(x)); sonar.setAttribute('y1', String(y)); sonar.setAttribute('x2', String(x + Math.cos(rad) * (d + CAR.radius))); sonar.setAttribute('y2', String(y + Math.sin(rad) * (d + CAR.radius)));
    if (r) $('.ar-say', host).textContent = t('Afstand: ') + d + ' cm · ' + t('gereden: ') + Math.round(r.odo) + ' cm' + (r.bumps ? ' · ' + t('gebotst: ') + r.bumps + '×' : '');
  }
  function parts(): void {
    if (!kit) return;
    const b = runner?.board;
    const other = host.querySelector('.kit-peer');
    if (other) for (const part of kit.parts) {
      const el = other.querySelector<HTMLElement>('[data-part="' + part.pin + '"]');
      if (!el || INPUT_PARTS.includes(part.kind)) continue;
      const on = !!peer?.board.out[part.pin]; el.classList.toggle('on', on); el.querySelector('output')!.textContent = on ? t('aan') : t('uit');
    }
    const power = host.querySelector('.power-say');
    if (power) {
      const ma = b ? averageMa(b) : 0, n = ma < 10 ? 2 : 0, num = lang === 'en' ? ma.toFixed(n) : ma.toFixed(n).replace('.', ',');
      const text = b ? (b.asleep ? t('De ESP32 slaapt diep.') : t('De ESP32 is wakker.')) + ' ' + t('Gemiddelde stroom: ') + num + ' mA' : t('Druk op Starten en kijk hoeveel stroom de ESP32 gemiddeld gebruikt.');
      if (power.textContent !== text) power.textContent = text;
    }
    for (const part of kit.parts) {
      const el = host.querySelector<HTMLElement>('.kit:not(.kit-peer) [data-part="' + part.pin + '"]');
      if (!el) continue;
      if (part.kind === 'servo') { const h = b?.servo[part.pin] ?? 0; el.querySelector('.kp-arm')!.setAttribute('transform', 'rotate(' + (-h) + ' 20 26)'); el.querySelector('output')!.textContent = h + '°'; }
      else if (part.kind === 'vocht' && b) { const k = ('pin' + part.pin) as PinSensor, v = Math.round(b[k]); if (v !== values[k]) { values[k] = v; el.querySelector<HTMLInputElement>('input')!.value = String(v); el.querySelector('output')!.textContent = String(v); } }
      else if (!INPUT_PARTS.includes(part.kind)) { const on = !!b?.out[part.pin]; el.classList.toggle('on', on); el.querySelector('output')!.textContent = on ? t('aan') : t('uit'); if (part.gp === 25) host.querySelector('[data-onboard]')?.classList.toggle('on', on); }
    }
    const vals = host.querySelector('.phone-vals');
    if (vals) { const v = Object.entries(b?.vars ?? {}), text = v.length ? v.map(([k, n]) => k + ': ' + n).join(' · ') : (runner ? t('Nog geen waarden.') : t('Druk eerst op Starten.')); if (vals.textContent !== text) vals.textContent = text; }
    plot(b?.plot ?? []);
    const sh = host.querySelector('.shell');
    if (sh) { const text = (b?.shell ?? []).join('\n'); if (sh.textContent !== text) { sh.textContent = text; sh.scrollTop = sh.scrollHeight; } }
  }
  let plotted = '';
  /** De grafiek onder het bordje: elk getal van Zet in grafiek is een punt, van links naar rechts. */
  function plot(v: number[]): void {
    const box = host.querySelector<HTMLElement>('.plot-box'), key = v.join(',');
    if (!box || key === plotted) return;
    plotted = key; box.hidden = !v.length;
    if (!v.length) return;
    const lo = Math.min(...v), hi = Math.max(...v), span = hi - lo || 1, x = (i: number) => 30 + (i * 204) / Math.max(1, PLOT_POINTS - 1), y = (n: number) => 88 - ((n - lo) / span) * 76;
    box.querySelector('svg')!.innerHTML = '<path class="plot-axis" d="M28 8V90H236"/>' + (hi > lo ? '<text class="plot-label" x="24" y="16">' + hi + '</text>' : '') + '<text class="plot-label" x="24" y="90">' + lo + '</text>' +
      '<polyline class="plot-line" points="' + v.map((n, i) => x(i).toFixed(1) + ',' + y(n).toFixed(1)).join(' ') + '"/><circle class="plot-dot" r="3" cx="' + x(v.length - 1).toFixed(1) + '" cy="' + y(v[v.length - 1]).toFixed(1) + '"/>';
  }
  /** De temperatuur die vanzelf verloopt, en hoeveel tijd er op het bordje voorbij is. */
  function clock(): void {
    const out = host.querySelector('[data-course]');
    if (!out || !course) return;
    const ms = runner?.board.t ?? 0, sec = Math.floor(ms / 1000), temp = Math.round(runner?.board.temperatuur ?? course.van);
    const text = temp + ' °C · ' + t('na ') + Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0') + t(' minuten');
    if (out.textContent !== text) out.textContent = text;
  }
  function leds(): void {
    car(); parts(); clock();
    const l = runner?.board.leds ?? Array(25).fill(0);
    host.querySelectorAll<SVGElement>('.led').forEach((el, i) => { el.style.opacity = String(0.12 + (l[i] / 9) * 0.88); el.classList.toggle('on', l[i] > 0); });
  }
  function loop(now: number): void {
    if (!runner) return;
    const dt = Math.min(200, now - (last || now)); last = now;
    try { runner.advance(dt * speed); peer?.advance(dt * speed); } catch (e) { if (e instanceof CodeError) { say.textContent = t('Het bordje loopt vast: een lus zonder Wacht doet te veel tegelijk. Zet een Wacht in je herhaling.'); stop(); return; } throw e; }
    leds(); frame = requestAnimationFrame(loop);
  }
  function start(): void {
    stop(); runner = new Runner(JSON.parse(JSON.stringify(p)) as Program, Date.now(), world, kit, env);
    if (kit?.radio) { peer = new Runner(JSON.parse(JSON.stringify(p)) as Program, Date.now() + 1, undefined, kit, env); pair(runner, peer); }
    for (const k of Object.keys(values) as (keyof Inputs)[]) { runner.set(k, values[k]); peer?.set(k, values[k]); }
    last = 0; say.textContent = t('Het programma draait.'); frame = requestAnimationFrame(loop);
    host.classList.add('running');
  }
  function stop(): void { cancelAnimationFrame(frame); if (runner) say.textContent = t('Gestopt.'); runner = null; peer = null; host.classList.remove('running'); leds(); }

  host.onclick = (e) => {
    const el = e.target as HTMLElement, b = el.closest<HTMLElement>('button');
    if (!b) return;
    const blk = b.closest<HTMLElement>('.blk');
    if (b.dataset.run !== undefined) start();
    else if (b.dataset.moreSlots !== undefined) { wide = true; draw(); slots.querySelector<HTMLElement>('.slot:not(.slot-start) h3')?.scrollIntoView({ block: 'nearest' }); }
    else if (b.dataset.stop !== undefined) stop();
    else if (b.dataset.door) {
      const k = ('pin' + b.dataset.door) as PinSensor, open = values[k] < 512;
      values[k] = open ? 1023 : 0; runner?.set(k, values[k]);
      b.setAttribute('aria-pressed', String(open)); b.querySelector('output')!.textContent = open ? t('open') : t('dicht');
    }
    else if (b.dataset.speed) { speed = +b.dataset.speed; host.querySelectorAll('[data-speed]').forEach((x) => x.setAttribute('aria-checked', String(x === b))); }
    else if (b.dataset.shake !== undefined) { runner?.shake(); if (!runner) say.textContent = t('Druk eerst op Starten.'); }
    else if (b.dataset.copy !== undefined) { void navigator.clipboard?.writeText(withWifi(toPython(p, kit))).then(() => { say.textContent = t('De Python-code staat op je klembord.'); }); }
    else if (b.dataset.flash) void runFlash(b as HTMLButtonElement, withWifi(toPython(p, kit)));
    else if (b.dataset.add) { target = b.dataset.add; sheet.hidden = false; sheet.querySelector<HTMLElement>('button')?.focus(); }
    else if (b.dataset.close !== undefined) { sheet.hidden = true; }
    else if (b.dataset.make) { (at(p, target) as Stmt[]).push(PALETTE.find((x) => x.kind === b.dataset.make)!.make()); sheet.hidden = true; changed(true); }
    else if (blk && (b.dataset.move || b.dataset.del !== undefined)) {
      const path = blk.dataset.path!, keys = path.split('.'), i = +keys.pop()!, list = at(p, keys.join('.')) as Stmt[];
      if (b.dataset.del !== undefined) list.splice(i, 1);
      else { const j = i + +b.dataset.move!; if (j >= 0 && j < list.length) [list[i], list[j]] = [list[j], list[i]]; }
      changed(true);
    }
  };
  host.onchange = (e) => {
    const el = e.target as HTMLInputElement | HTMLSelectElement;
    if (el.dataset.ekind) {
      const kind = el.value as Expr['k'], fresh: Record<Expr['k'], Expr> = {
        getal: { k: 'getal', v: 0 }, var: { k: 'var', n: usedVars(p)[0] ?? t('tellen') }, willekeurig: { k: 'willekeurig', min: 1, max: 6 }, sensor: { k: 'sensor', s: firstSensor() },
        knop: { k: 'knop', b: 'A' }, vergelijk: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: firstSensor() }, b: { k: 'getal', v: 50 } }, reken: { k: 'reken', op: '+', a: { k: 'getal', v: 1 }, b: { k: 'getal', v: 1 } },
      };
      setAt(p, el.dataset.ekind, fresh[kind]); changed(true);
    } else if (el.dataset.pin) { setAt(p, el.dataset.pin, +el.value); changed(true); }
    else if (el.dataset.str !== undefined) { setAt(p, el.dataset.str, el.value); changed(el.tagName === 'SELECT'); }
  };
  host.oninput = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.num) { const v = Math.round(+el.value); if (Number.isFinite(v)) { setAt(p, el.dataset.num, Math.max(-100000, Math.min(100000, v))); changed(false); } }
    else if (el.dataset.bool) { setAt(p, el.dataset.bool, el.value === '1'); changed(false); }
    else if (el.dataset.str !== undefined && el.tagName === 'INPUT') { setAt(p, el.dataset.str, el.dataset.str.endsWith('.t') ? el.value.toUpperCase() : el.value); changed(false); }
    else if (el.dataset.magnet !== undefined) { values.magneet = magneetVeld(+el.value); runner?.set('magneet', values.magneet); magnet(+el.value); }
    else if (el.dataset.sensor) { const k = el.dataset.sensor as keyof Inputs; values[k] = +el.value; runner?.set(k, values[k]); host.querySelector<HTMLOutputElement>('[data-out="' + k + '"]')!.textContent = el.value + INPUT_RANGE[k][2]; }
    else if (el.dataset.kpin !== undefined) { const k = ('pin' + el.dataset.kpin) as PinSensor; values[k] = +el.value; runner?.set(k, values[k]); el.closest('.kp')!.querySelector('output')!.textContent = el.value; }
  };
  /* Knop A en B op de webpagina: één keer indrukken, zoals een verzoek van je telefoon. */
  host.querySelectorAll<HTMLButtonElement>('[data-web]').forEach((x) => x.addEventListener('click', () => { if (runner) runner.press(x.dataset.web as 'A' | 'B'); else say.textContent = t('Druk eerst op Starten.'); }));
  /* De knoppen A en B: indrukken en loslaten, met muis, vinger of toetsenbord. */
  host.querySelectorAll<HTMLElement>('.mb-btn, [data-key]').forEach((g) => {
    const k = (g.dataset.btn ?? g.dataset.key) as 'A' | 'B', onPeer = !!g.closest('.kit-peer');
    if (!g.dataset.key) { g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', t('Knop ') + k); }
    const board = () => (onPeer ? peer : runner);
    const down = (ev: Event) => { ev.preventDefault(); g.classList.add('down'); if (board()) board()!.hold(k, true); else say.textContent = t('Druk eerst op Starten.'); };
    const up = () => { g.classList.remove('down'); board()?.hold(k, false); };
    g.addEventListener('pointerdown', down); g.addEventListener('pointerup', up); g.addEventListener('pointerleave', up);
    g.addEventListener('keydown', (ev) => { if (ev.key === ' ' || ev.key === 'Enter') down(ev); });
    g.addEventListener('keyup', up);
  });
  for (const part of kit?.parts ?? []) if (part.kind === 'vocht' || part.kind === 'draaiknop' || part.kind === 'ldr') { const v = values[('pin' + part.pin) as PinSensor]; const el = host.querySelector<HTMLElement>('[data-part="' + part.pin + '"]')!; el.querySelector<HTMLInputElement>('input')!.value = String(v); el.querySelector('output')!.textContent = String(v); }
  /* Het schuifje van de magneet staat op de afstand die bij het beginveld hoort. */
  if (sensors.includes('magneet')) { const cm = magnetCm(values.magneet); host.querySelector<HTMLInputElement>('[data-magnet]')!.value = String(cm); magnet(cm); }
  for (const s of sensors) { if (s === 'magneet' || (s === 'temperatuur' && course)) continue; const input = host.querySelector<HTMLInputElement>('[data-sensor="' + s + '"]')!; input.value = String(values[s]); host.querySelector<HTMLOutputElement>('[data-out="' + s + '"]')!.textContent = values[s] + INPUT_RANGE[s][2]; }
  draw(); leds();
  return { stop, restart: () => { draw(); start(); } };
}
/** Plaatjes van de onderdelen die aan het bordje vastzitten. */
const PART_ART: Record<PartKind, string> = {
  vocht: '<path d="M14 6v22l3 6 3-6V6zM24 6v22l3 6 3-6V6z" class="kp-metal"/><rect x="10" y="2" width="24" height="8" rx="2" class="kp-pcb"/>',
  schakelaar: '<rect x="6" y="12" width="12" height="18" rx="2" class="kp-pcb"/><rect x="24" y="12" width="10" height="18" rx="2" class="kp-metal"/>',
  draaiknop: '<circle cx="20" cy="20" r="13" class="kp-pcb"/><path d="M20 20L20 9" class="kp-line"/>',
  lamp: '<circle cx="20" cy="17" r="10" class="kp-glow"/><path d="M15 28h10v5H15z" class="kp-metal"/>',
  ventilator: '<g class="kp-spin"><path d="M20 20C20 8 28 8 26 16zM20 20c12 0 12 8 4 6zM20 20c0 12-8 12-6 4zM20 20C8 20 8 12 16 14z" class="kp-pcb"/></g><circle cx="20" cy="20" r="3" class="kp-metal"/>',
  pomp: '<rect x="8" y="14" width="18" height="16" rx="3" class="kp-pcb"/><path d="M26 18h8v4" class="kp-line"/><path d="M34 26c-2 3 2 3 0 6" class="kp-drop"/>',
  zoemer: '<circle cx="16" cy="20" r="9" class="kp-pcb"/><path d="M28 13c3 4 3 10 0 14M32 10c5 6 5 14 0 20" class="kp-wave"/>',
  servo: '<rect x="6" y="20" width="28" height="14" rx="2" class="kp-pcb"/><g class="kp-arm"><path d="M20 26h14" class="kp-line"/></g><circle cx="20" cy="26" r="3" class="kp-metal"/>',
  lampje: '<path d="M13 22a7 7 0 0 1 14 0v6H13z" class="kp-glow"/><path d="M15 28v9M25 28v6" class="kp-line"/>',
  knop: '<rect x="8" y="8" width="24" height="24" rx="3" class="kp-pcb"/><circle cx="20" cy="20" r="7" class="kp-metal"/>',
  ldr: '<circle cx="20" cy="16" r="10" class="kp-pcb"/><path d="M14 13h4v6h4v-6h4" class="kp-line"/><path d="M16 26v10M24 26v10" class="kp-line"/>',
};
/** peer: de onderdelen van het andere bordje, dat hetzelfde programma draait. */
function kitPanel(kit: Kit, peer = false): string {
  return '<div class="kit stack' + (peer ? ' kit-peer' : '') + '"><p class="note">' + (peer ? t('Het andere bordje, met hetzelfde programma') : kit.radio ? t('Jouw bordje') : isEsp32(kit) ? t('Op het prikbord, aan de ESP32') : isPico(kit) ? t('Op het prikbord, aan de Pico') : t('Aangesloten op het bordje')) + '</p><div class="kit-parts">' + kit.parts.map((part) => {
    const art = '<svg viewBox="0 0 40 40" class="kp-art" aria-hidden="true">' + PART_ART[part.kind] + '</svg>', label = '<b>' + partName(part) + '</b><small>' + whereName(part) + '</small>';
    if (part.kind === 'knop') return '<button type="button" class="kp kp-in kp-knop" data-part="' + part.pin + '" data-key="' + (part.key ?? 'A') + '" aria-label="' + (peer ? t('Knop op het andere bordje') : t('Knop ') + (part.key ?? 'A')) + '">' + art + '<span>' + label + '<output>' + t('houd ingedrukt') + '</output></span></button>';
    if (part.kind === 'schakelaar') return '<button type="button" class="kp kp-in" data-part="' + part.pin + '" data-door="' + part.pin + '" aria-pressed="false">' + art + '<span>' + label + '<output>' + t('dicht') + '</output></span></button>';
    if (part.kind === 'vocht' || part.kind === 'draaiknop' || part.kind === 'ldr') return '<label class="kp kp-in kp-slide" data-part="' + part.pin + '">' + art + '<span>' + label + '<output></output></span><input type="range" min="0" max="1023" data-kpin="' + part.pin + '" aria-label="' + PART_NAME[part.kind]() + '"></label>';
    return '<div class="kp kp-out kp-' + part.kind + (part.color ? ' kp-' + part.color : '') + '" data-part="' + part.pin + '">' + art + '<span>' + label + '<output>' + (part.kind === 'servo' ? '0°' : t('uit')) + '</output></span></div>';
  }).join('') + '</div></div>';
}
function usedSensor(p: Program, s: Sensor): boolean { return JSON.stringify(p).includes('"s":"' + s + '"'); }

/* ---------- Een les ---------- */
let current: { stop: () => void } | null = null;
export function leaveCode(): void { current?.stop(); current = null; }

const saved = (slug: string): Program => {
  const p = (store.code ??= {})[slug];
  return p && SLOTS.every((k) => Array.isArray(p[k])) ? p : emptyProgram();
};

/** Welke stappen van de opdracht je in deze les al hebt afgevinkt. Alleen zolang de pagina open is. */
const ticked = new Map<string, Set<number>>();

type CodePhase = 'doel' | 'uitleg' | 'probeer' | 'test' | 'extra';
const CODE_PHASES: CodePhase[] = ['doel', 'uitleg', 'probeer', 'test', 'extra'];

/**
 * Een programmeerles heeft dezelfde opbouw als een bouwles (keuze Rene, 9 dec 2026): losse schermen met de stappenstrook bovenaan.
 * Doel (met Rustig of Snel), Uitleg (wat je maakt en de opdracht met waarom), Programmeren (blokken en bordje, de opdracht ingeklapt erboven),
 * Nakijken en Verder (zo zit het, probeer ook, op je echte bordje). Snel slaat de uitleg over.
 * Alle schermen staan tegelijk in de pagina en alleen het huidige is zichtbaar, zodat het bordje blijft lopen en je blokken blijven staan.
 */
export function renderCodeLesson(slug: string): void {
  const found = findCodeLesson(slug);
  if (!found) { location.replace('#pad-maken'); return; }
  const L = found.lesson, path = found.path, list = codeSet(path.key).lessons;
  const plek = lesPlek(C, L.slug, readLessonAddress(location.hash).via, '#pad-' + path.key, herkomstVoor(location.hash)), home = plek.sluit;
  const i = list.indexOf(L);
  /* De volgende les volgt de ingang, anders het pad (wens Rene, 14 dec 2026: aan het eind meteen door). */
  const after = plek.volgende;
  const questionBank = 'code-' + L.slug, quiz = extraQuestions(questionBank);
  /* Hoe de uitleg klinkt kies je per les, bovenaan met het knopje Uitleg. */
  let level: Level = levelFor(L.slug);
  lesBeeld(L.slug);
  const lvOf = () => level === 'ontdekker' ? null : L.levels[level];
  let lv = lvOf();
  const doelLearn = () => w(lv?.learn ?? L.learn);
  const uitlegLearn = () => linkTerms('<p><b>' + t('Dit leer je: ') + '</b>' + doelLearn() + '</p>');
  const program = saved(L.slug); store.code![L.slug] = program;
  const done = ticked.get(L.slug) ?? new Set<number>(); ticked.set(L.slug, done);
  const names: Record<CodePhase, string> = { doel: t('Lesdoel'), uitleg: t('Uitleg en opdracht'), probeer: t('Programmeren'), test: t('Nakijken'), extra: t('Verder') };
  /* De fasenbalk: het voorblad (doel) staat er niet in, elke andere fase is één stapje. */
  const groups: PhaseGroup[] = CODE_PHASES.slice(1).map((k, n) => ({ kind: k === 'extra' ? 'klaar' : k, label: k === 'uitleg' ? t('Uitleg') : k === 'extra' ? t('Klaar') : k === 'probeer' ? t('Programmeren') : k === 'test' ? t('Testen') : names[k], target: n + 1, units: 1, start: n }));
  let ph = 0, activeItem = -1, solved = !!store.done[L.slug];
  const keyOf = (n: number) => n === 0 ? undefined : CODE_PHASES[n];
  const links = useLessonLinks('code-' + L.slug, address => open(address.step), plek.via?.waarde);
  const hrefFor = (n: number) => links.href(keyOf(n));
  const itemKey = (ticks: boolean, n: number) => stepKey(ticks ? 'opdracht' : 'uitleg-opdracht', n);
  /* Tijdens het programmeren staat het waarom alleen bij de stap die nu aan de beurt is: de eerste die nog niet is afgevinkt. */
  const nowStep = () => L.steps.findIndex((_, n) => !done.has(n));
  const stepClass = (n: number) => done.has(n) ? 'is-done' : n === nowStep() ? 'is-now' : '';
  const stepList = (ticks: boolean) => '<ol class="code-steps' + (ticks ? ' is-doing' : '') + '">' + L.steps.map((st, n) => '<li data-lesson-item="' + itemKey(ticks, n) + '"' + (ticks ? ' class="' + stepClass(n) + '"' : '') + '>' +
    (ticks ? '<button type="button" class="step-tick" data-tick="' + n + '" aria-pressed="' + done.has(n) + '" aria-label="' + t('Stap ') + (n + 1) + t(' gedaan') + '">' + icon('check') + '</button>' : '') +
    '<span>' + w(st.text) + '<small>' + w(st.why) + '</small>' + '</span>' + '</li>').join('') + '</ol>';
  const paceCard = () => paceChoice(pace(), t('Meteen naar de blokken'));
  const preview = previewArt(L);
  document.body.classList.add('lesmodus');
  view.classList.add('les');
  view.innerHTML =
    lessonTop(home, w(L.title), '', levelSwitch(level)) +
    '<section id="card" class="stack code-lesson">' +
    '<div class="stack code-phase" data-phase="doel">' + lessonCover({
      title: w(L.title), goal: w(L.goal), learn: '<span data-lv-doel>' + doelLearn() + '</span>',
      /* Duur en moeilijkheid, net als bij bouw- en kijklessen: langer bij meer stappen, pittiger verderop in het pad. */
      facts: coverEstimate(L.steps.length > 4 ? 15 : 10, L.steps.length > 4 ? 30 : 20, (Math.min(3, 1 + Math.floor(3 * i / list.length)) as 1 | 2 | 3)),
      plek: plekKop(plek), pills: (solved ? '<span class="pill ok">' + t('Klaar') + '</span>' : '') + levelPill(level),
      media: preview ? artTeaser(preview) : '<div class="code-hero">' + (L.world ? arenaSvg(L.world) : isEsp32(L.kit) ? esp32Svg() : isPico(L.kit) ? picoSvg() : boardSvg()) + '</div>',
      options: (L.world ? '<p class="note">' + w(ROBOT_NOTE) + '</p>' : L.kit ? '<p class="note">' + w(isEsp32(L.kit) ? ESP32_NOTE : isPico(L.kit) ? PICO_NOTE : SENSOR_NOTE) + '</p>' : '') + alsoInNote(L.slug),
      pace: paceCard(), start: '<button class="btn primary" type="button" data-go="1">' + icon('play') + (solved ? t('Doe de les opnieuw') : t('Start de les')) + '</button>',
      groups, href: hrefFor, detail: { uitleg: t('Wat je maakt en hoe het eruitziet'), probeer: L.steps.length + t(' stappen met blokken'), test: t('Schakel kijkt je programma na') },
      extra: (solved && !quiz.length ? '' : viewSummary(L.slug, [
        { label: t('Uitleg'), keys: ['uitleg'] }, { label: t('Programmeren'), keys: ['probeer'] },
        { label: t('Klaar'), keys: ['extra'] },
      ], quiz.length ? questionCounts(questionBank, quiz) : undefined, hrefFor(CODE_PHASES.indexOf('extra')))) + lesBronnen(L.slug),
    }) + '</div>' +
    '<div class="stack code-phase" data-phase="uitleg" hidden><h2>' + t('Wat je maakt') + '</h2>' + linkTerms('<p>' + w(L.what) + '</p>') + '<div data-lv-uitleg>' + uitlegLearn() + '</div>' +
      preview + '<div class="card stack"><h2>' + icon('wrench') + t('De opdracht') + '</h2>' + stepList(false) + '</div></div>' +
    '<div class="stack code-phase" data-phase="probeer" hidden>' +
      '<details class="card fold opdracht" open><summary>' + t('Opdracht') + ' <span class="step-count"></span></summary>' + stepList(true) + '</details><div id="bench"></div></div>' +
    '<div class="stack code-phase" data-phase="test" hidden><h2>' + t('Doet je programma wat de opdracht vraagt?') + '</h2><div id="code-result" aria-live="polite"></div></div>' +
    '<div class="stack code-phase" data-phase="extra" hidden><div id="code-more"></div></div>' +
    '<div class="row code-nav"></div></section>';
  const bench = mountBench($('#bench'), { program, inputs: L.inputs, onChange: () => save(), world: L.world, kit: L.kit, omgeving: L.omgeving, focus: SLOTS.filter((s) => s === 'start' || L.solution[s].length > 0) });
  current = bench;
  const result = $('#code-result'), more = $('#code-more'), navRow = $('.code-nav');
  const count = () => { $('.step-count').textContent = '(' + done.size + t(' van ') + L.steps.length + ')'; };
  let undo: Program | null = null;
  function check(): void {
    const why = checkWhy(L, program);
    if (why) {
      result.innerHTML = '<div class="code-msg warn"><b>' + t('Nog niet') + '</b><p>' + w(why) + '</p></div><p class="note">' + t('Ga terug naar je blokken en probeer het nog eens. Kom je er niet uit? Zet dan het voorbeeld klaar en kijk hoe het werkt.') + '</p>' +
        '<div class="row"><button type="button" class="btn" data-example>' + icon('eye') + t('Zet het voorbeeld klaar') + '</button></div>';
      return;
    }
    const award = solved ? '' : earn('lesson', L.slug);
    solved = true;
    result.innerHTML = award + '<div class="code-msg ok"><b>' + t('Het werkt!') + '</b><p>' + t('Je programma doet wat de opdracht vraagt. Ga verder en lees hoe het zit.') + '</p></div>';
  }
  function show(to: number, item = -1, replace = false): void {
    ph = Math.max(0, Math.min(CODE_PHASES.length - 1, to));
    const k = CODE_PHASES[ph]; activeItem = item;
    const key = item >= 0 ? itemKey(k === 'probeer', item) : keyOf(ph);
    links.update(key, undefined, replace);
    /* Pas als je echt begint (na het voorblad) staat de les op Bezig. */
    if (ph > 0 && !store.started?.[L.slug]) { (store.started ??= {})[L.slug] = Date.now(); save(); }
    if (ph > 0) markViewed(L.slug, k);
    /* Tot het eind gekeken zonder dat het programma is nagekeken: de les staat op Bekeken, het nakijken kan later. */
    if (k === 'extra' && !solved) markLooked(L.slug, -1);
    view.querySelectorAll<HTMLElement>('.code-phase').forEach((x) => { x.hidden = x.dataset.phase !== k; });
    if (k === 'test') check();
    if (k === 'extra') {
      more.innerHTML = linkTerms(klaarScreen(L.slug, w(L.title), w(lv?.learn ?? L.learn), solved ? 0 : -1, true, plekKop(plek, false))) + plekEinde(plek) + verderKijken(L.slug) + (quiz.length ? reviewSlot() : '') + linkTerms(verderHtml(L, lv, solved, level));
      if (quiz.length) mountReview(more.querySelector<HTMLElement>('[data-lesson-review]')!, questionBank, quiz, { offerFirst: true, autoRetry: true });
    }
    if (k !== 'probeer') bench.stop();
    $('#phase-slot').innerHTML = ph ? phaseBar(groups, ph - 1, t('In deze les'), hrefFor) : '';
    view.querySelectorAll<HTMLElement>('[data-lesson-item]').forEach(el => { el.classList.toggle('is-addressed', item >= 0 && el.dataset.lessonItem === key); });
    navRow.hidden = ph === 0;
    if (ph === 0) mountArtTeaser(view);
    const back = ph > 0 ? '<button class="btn" type="button" data-go="-1">' + t('Terug') + '</button>' : '';
    const primary =
      k === 'doel' ? (store.started?.[L.slug] && !solved ? t('Ga verder') : t('Start de les')) :
      k === 'uitleg' ? t('Naar de blokken') :
      k === 'probeer' ? t('Klaar? Kijk na') :
      k === 'test' ? (solved ? t('Verder') : t('Kijk opnieuw')) :
      after ? icon('next') + t('Volgende les') : icon('back') + plek.eindKnop;
    navRow.innerHTML = (k === 'test' && !solved ? '<button class="btn" type="button" data-go="-1">' + t('Terug naar je blokken') + '</button>' : back) +
      '<button class="btn primary" type="button" data-go="' + (k === 'extra' ? 'next' : k === 'test' && !solved ? '0' : '1') + '">' + primary + '</button>';
    /* Lukt het nakijken nog niet? Dan mag je toch verder; de les staat dan op Bekeken en je kijkt later na. */
    const skip = result.querySelector('[data-skip-check]');
    if (k === 'test' && !solved && !skip) result.insertAdjacentHTML('beforeend', '<p class="note"><button class="link" type="button" data-skip-check>' + icon('next') + t('Ga toch verder') + '</button></p>');
    count();
  }
  function open(key?: string) {
    const instruction = stepIndex(key, 'opdracht', L.steps.length), explanation = stepIndex(key, 'uitleg-opdracht', L.steps.length);
    const i = instruction >= 0 ? CODE_PHASES.indexOf('probeer') : explanation >= 0 ? CODE_PHASES.indexOf('uitleg') : CODE_PHASES.findIndex((_, n) => keyOf(n) === key);
    show(i, Math.max(instruction, explanation), true);
    window.scrollTo(0, 0);
    if (activeItem >= 0) {
      const el = view.querySelector<HTMLElement>('[data-lesson-item="' + key + '"]');
      const fold = el?.closest('details'); if (fold) fold.open = true;
      jumpToLessonItem(el);
    }
  }
  open(readLessonAddress(location.hash).step);
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('#bench')) return;
    if (levelClick(b, L.slug, (to) => {
      level = to; lv = lvOf();
      $('[data-lv-doel]').innerHTML = doelLearn(); $('[data-lv-uitleg]').innerHTML = uitlegLearn();
      const pill = view.querySelector('.code-phase .level-pill'); if (pill) pill.outerHTML = levelPill(level);
      if (CODE_PHASES[ph] === 'extra') show(ph, activeItem);
    })) return;
    if (b.dataset.strip !== undefined) { show(+b.dataset.strip); window.scrollTo(0, 0); }
    else if (b.dataset.go !== undefined) {
      const go = b.dataset.go;
      if (go === 'next') { location.hash = after ? after.href.slice(1) : home.slice(1); return; }
      if (go === '0') { show(ph, activeItem); return; }
      let to = ph + +go;
      if (pace() === 'snel' && CODE_PHASES[to] === 'uitleg') to += +go;
      show(to); window.scrollTo(0, 0);
    } else if (b.dataset.speak !== undefined) b.setAttribute('aria-pressed', String(readAloud(view.querySelector<HTMLElement>('.code-phase:not([hidden])')!, lang, b)));
    else if (b.dataset.pace) { setPace(b.dataset.pace === 'snel' ? 'snel' : 'rustig'); $('.pace-slot').innerHTML = paceCard(); }
    else if (b.dataset.skipCheck !== undefined) { show(CODE_PHASES.indexOf('extra')); window.scrollTo(0, 0); }
    else if (b.dataset.tick !== undefined) {
      const n = +b.dataset.tick;
      if (done.has(n)) done.delete(n); else done.add(n);
      b.setAttribute('aria-pressed', String(done.has(n))); view.querySelectorAll('.is-doing > li').forEach((li, k) => { li.className = stepClass(k); }); show(ph, n);
    } else if (b.dataset.example !== undefined) {
      undo = JSON.parse(JSON.stringify(program)) as Program;
      Object.assign(program, JSON.parse(JSON.stringify(L.solution)) as Program); save(); bench.restart();
      show(CODE_PHASES.indexOf('probeer')); window.scrollTo(0, 0);
      $('#bench').insertAdjacentHTML('beforebegin', '<div class="code-msg undo-msg"><p>' + t('Het voorbeeld staat klaar en draait. Kijk wat elk blok doet, en verander er iets aan.') + '</p><button type="button" class="btn" data-undo>' + icon('undo') + t('Mijn blokken') + '</button></div>');
    } else if (b.dataset.undo !== undefined && undo) { Object.assign(program, undo); undo = null; save(); bench.restart(); view.querySelector('.undo-msg')?.remove(); }
    else if (b.dataset.copyCode !== undefined) { void navigator.clipboard?.writeText(withWifi(toPython(program, L.kit))).then(() => { b.lastChild!.textContent = t('Gekopieerd'); }); }
    else if (b.dataset.flash) void runFlash(b as HTMLButtonElement, withWifi(toPython(program, L.kit)));
    else if (b.dataset.real !== undefined) { const award = earn('build', L.slug); b.closest('.real')!.insertAdjacentHTML('beforeend', award + '<p class="say">' + t('Top! Deze les staat nu op Echt gebouwd.') + '</p>'); b.remove(); }
  };
}

/** Of het programma doet wat de les vraagt: null als het klopt, anders wat er nog mist. */
function checkWhy(L: CodeLessonDef, program: Program): [string, string] | null {
  try { return L.check(() => new Runner(JSON.parse(JSON.stringify(program)) as Program, 1, L.world, L.kit, L.omgeving)); } catch (e) { if (!(e instanceof CodeError)) throw e; return ['Het bordje loopt vast: een lus zonder Wacht doet te veel tegelijk. Zet een Wacht in je herhaling.', 'The board gets stuck: a loop without Wait does too much at once. Put a Wait in your repeat.']; }
}

/** Het scherm Verder: zo zit het, probeer ook, en hoe je het op je echte bordje zet. */
function verderHtml(L: CodeLessonDef, lv: { snap: [string, string] } | null, solved: boolean, level: Level): string {
  return     '<div class="card stack"><h2>' + icon('bulb') + t('Zo zit het') + '</h2><p>' + w(L.snap) + '</p>' + (lv ? snapExtra(w(lv.snap), level) : '') + easierButton(level) + '</div>' +
    '<div class="card stack"><h2>' + icon('star') + t('Probeer ook') + '</h2><p>' + w(L.challenge) + '</p></div>' +
    (isEsp32(L.kit) ? esp32Real(L) : isPico(L.kit) ? picoReal(L) :
    '<div class="card stack real"><h3>' + icon('wrench') + t('Op je echte bordje') + '</h3><ol class="plain"><li>' + t('Kopieer de Python-code met de knop hieronder.') + '</li><li>' + t('Open op een computer de Python-editor van micro:bit en plak de code erin.') + '</li><li>' + t('Sluit je bordje aan met een USB-kabel en kies Send to micro:bit.') + '</li></ol>' +
    (L.kit ? '<p class="note">' + t('Sluit eerst de onderdelen aan zoals naast het bordje op je scherm staat: elk onderdeel op zijn eigen aansluiting, en de min (GND) van alles aan elkaar.') + '</p>' : '') + (L.world ? '<p class="note">' + t('Zet daarna je bordje in de robotauto, zet de auto aan en zet hem op de grond met genoeg ruimte.') + '</p>' : '') + '<p class="note">' + t('Wat je dan ziet: ') + w(L.real) + '</p>' + flashNote() + '<div class="row">' + flashButton('microbit') + '<button type="button" class="btn" data-copy-code>' + icon('copy') + '<span>' + t('Kopieer de code') + '</span></button>' + (ZONDER_DIENSTEN ? '' : '<a class="btn" href="https://python.microbit.org/" target="_blank" rel="noopener">' + icon('next') + t('Open de Python-editor') + '</a>') + '<button type="button" class="btn primary" data-real>' + icon('check') + t('Het werkt echt') + '</button></div></div>');
}
/** Zo zet je de code op een echte Pico: met Thonny, een gratis programma voor de computer. */
function picoReal(L: CodeLessonDef): string {
  return '<div class="card stack real"><h3>' + icon('wrench') + t('Op je echte Pico') + '</h3><ol class="plain"><li>' + t('Bouw eerst de onderdelen op het prikbord zoals in de opdracht staat.') + '</li><li>' + t('Installeer op een computer het gratis programma Thonny. Kies rechtsonder MicroPython (Raspberry Pi Pico).') + '</li><li>' + t('Houd de witte knop BOOTSEL ingedrukt terwijl je de USB-kabel insteekt. De eerste keer zet Thonny dan MicroPython op je Pico.') + '</li><li>' + t('Kopieer de Python-code met de knop hieronder, plak hem in Thonny en druk op de groene Run-knop.') + '</li></ol>' +
    '<p class="note">' + t('Wat je dan ziet: ') + w(L.real) + '</p>' + flashNote() + '<div class="row">' + flashButton('pico') + '<button type="button" class="btn" data-copy-code>' + icon('copy') + '<span>' + t('Kopieer de code') + '</span></button>' + (ZONDER_DIENSTEN ? '' : '<a class="btn" href="https://thonny.org/" target="_blank" rel="noopener">' + icon('next') + t('Site van Thonny') + '</a>') + '<button type="button" class="btn primary" data-real>' + icon('check') + t('Het werkt echt') + '</button></div></div>';
}

/** De wifi-velden van de ESP32. Ze worden alleen gebruikt bij kopiëren en overzetten, en nooit bewaard. */
function wifiFields(): string {
  return '<div class="wifi-fields"><label>' + t('Naam van je wifi') + '<input type="text" data-wifi-name autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
    '<label>' + t('Wachtwoord van je wifi') + '<input type="password" data-wifi-pass autocomplete="off"></label></div>' +
    '<p class="note">' + t('Schakel bewaart je wifi niet: de velden zijn leeg als je de pagina opnieuw opent, en ze staan nooit in een deellink.') + '</p>';
}
function withWifi(py: string): string {
  const name = document.querySelector<HTMLInputElement>('[data-wifi-name]')?.value.trim();
  const pass = document.querySelector<HTMLInputElement>('[data-wifi-pass]')?.value;
  return fillWifi(py, name, pass);
}
/** Zo zet je de code op een echte ESP32-C3: met Thonny of met Zet op mijn bordje. */
function esp32Real(L: CodeLessonDef): string {
  return '<div class="card stack real"><h3>' + icon('wrench') + t('Op je echte ESP32') + '</h3><ol class="plain"><li>' + t('Bouw eerst de onderdelen op het prikbord zoals in de opdracht staat.') + '</li><li>' + t('Installeer op een computer het gratis programma Thonny. Kies rechtsonder MicroPython (ESP32) en dan Install or update MicroPython, met de variant ESP32-C3. Dat hoeft maar één keer.') + '</li><li>' + t('Kopieer de Python-code met de knop hieronder, plak hem in Thonny en druk op de groene Run-knop.') + '</li>' +
    (L.kit?.web ? '<li>' + t('Kijk in de shell van Thonny welk adres de ESP32 noemt, en open dat op je telefoon. Je telefoon moet in hetzelfde wifi zitten.') + '</li>' : '') + '</ol>' +
    (L.kit?.web ? wifiFields() : '') +
    '<p class="note">' + t('Wat je dan ziet: ') + w(L.real) + '</p>' + flashNote() + '<div class="row">' + flashButton('esp32') + '<button type="button" class="btn" data-copy-code>' + icon('copy') + '<span>' + t('Kopieer de code') + '</span></button>' + (ZONDER_DIENSTEN ? '' : '<a class="btn" href="https://thonny.org/" target="_blank" rel="noopener">' + icon('next') + t('Site van Thonny') + '</a>') + '<button type="button" class="btn primary" data-real>' + icon('check') + t('Het werkt echt') + '</button></div></div>';
}

/* ---------- De labs: vrij programmeren, met of zonder robotauto, en de uitdaging van de maand ---------- */
export interface LabOptions { shared?: string; robot?: boolean; worldKey?: string; challenge?: string }

export function renderCodeLab(o: LabOptions = {}): void {
  const ch = o.challenge ? challengeOf(o.challenge) : undefined;
  if (o.challenge && !ch) { location.replace('#samen'); return; }
  const robot = !!o.robot || !!ch?.world;
  const fromLink = o.shared ? decodeProgram(o.shared) : null;
  const slot = ch ? challengeSlug(ch) : robot ? 'robotlab' : 'lab';
  const program = fromLink ?? saved(slot);
  let worldKey = ch?.world ?? (o.worldKey && ROBOT_WORLDS.some((w) => w.key === o.worldKey) ? o.worldKey : store.robotWorld ?? 'kamer');
  store.code ??= {};
  const back = ch ? '<a class="back" href="#samen">' + t('← Samen maken') + '</a>' : '<a class="back" href="#pad-maken">' + t('← Zelf apparaten maken') + '</a>';
  const title = ch ? w(ch.title) : robot ? t('Robotlab') : t('Programmeerlab');
  const lead = ch ? w(ch.goal) : robot ? t('Programmeer de robotauto zoals jij wilt. Kies een speelveld en kijk wat hij doet. Je programma blijft bewaard op dit toestel.') : t('Maak wat je wilt met het bordje. Alle sensoren staan aan. Je programma blijft bewaard op dit toestel.');
  view.innerHTML = back + '<section class="stack">' + (ch ? '<div class="row pills"><span class="pill">' + t('Uitdaging') + '</span>' + (store.done[slot] ? '<span class="pill ok">' + t('Gehaald') + '</span>' : '') + '</div>' : '') +
    '<h1>' + title + '</h1><p class="lead">' + lead + '</p>' +
    (ch ? '<details class="card fold"><summary>' + t('Een tip') + '</summary><p>' + w(ch.tip) + '</p></details>' : '') +
    (fromLink ? '<div class="code-msg ok"><b>' + t('Iemand heeft een programma met je gedeeld.') + '</b><p>' + t('Probeer het uit. Wil je het houden? Kies Bewaar als mijn programma.') + '</p><button type="button" class="btn" data-keep>' + icon('save') + t('Bewaar programma') + '</button></div>' : '') +
    (robot && !ch ? '<div class="row world-pick" role="radiogroup" aria-label="' + t('Speelveld') + '">' + ROBOT_WORLDS.map((x) => '<button type="button" class="chip" role="radio" data-world="' + x.key + '" aria-checked="' + (x.key === worldKey) + '">' + w(x.name) + '</button>').join('') + '</div>' : '') +
    '</section>' + (ch ? '' : samPanel(robot)) + '<div id="bench"></div>' +
    (ch ? '<section class="card stack"><div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><div id="code-result" aria-live="polite"></div></section>' : '') +
    '<section class="card stack"><h2>' + t('Delen') + '</h2><p class="note">' + t('Maak een link naar je programma. Wie hem opent, ziet je blokken en kan ze proberen. Er gaat niets naar een server: alles zit in de link.') + '</p>' +
    '<div class="row"><button type="button" class="btn" data-share>' + icon('share') + t('Deel je programma') + '</button><button type="button" class="btn" data-clear>' + icon('trash') + t('Begin opnieuw') + '</button></div><div id="lab-share"></div></section>';
  const keep = () => { if (!fromLink) { store.code![slot] = program; save(); } };
  keep();
  let bench: { stop: () => void; restart: () => void };
  const mount = () => {
    current?.stop();
    bench = mountBench($('#bench'), { program, inputs: ch ? ch.inputs : robot ? ['A', 'B'] : ['A', 'B', 'schud', 'temperatuur', 'licht', 'kompas', 'kantel', 'geluid', 'magneet'], onChange: keep, world: robot ? robotWorld(worldKey).world : undefined });
    current = bench;
  };
  mount();
  wireShare(view);
  wireSam(view, { program, robot, name: (s) => SLOT_NAME[s](), apply: () => { keep(); bench.restart(); } });
  let undo: Program | null = null;
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('#bench') || b.closest('.share-panel')) return;
    if (b.dataset.world) {
      worldKey = b.dataset.world; store.robotWorld = worldKey; save();
      view.querySelectorAll('[data-world]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      mount();
    } else if (b.dataset.share !== undefined) {
      const code = encodeProgram(program);
      const url = linkTo(ch ? 'code-deel-' + code : robot ? 'robot-deel-' + worldKey + '-' + code : 'code-deel-' + code);
      $('#lab-share').innerHTML = sharePanel(url, title) + galleryOffer(robot ? 'robot' : 'programma', code, robot ? worldKey : undefined);
      wireGalleryOffer($('#lab-share'));
    } else if (b.dataset.keep !== undefined) { store.code![slot] = program; save(); location.hash = robot ? 'robotlab' : 'code'; }
    else if (b.dataset.clear !== undefined) { Object.assign(program, emptyProgram()); keep(); bench.restart(); bench.stop(); }
    else if (b.dataset.check !== undefined && ch) {
      const result = $('#code-result');
      let why: [string, string] | null;
      try { why = ch.check(() => new Runner(JSON.parse(JSON.stringify(program)) as Program, 1, ch.world ? robotWorld(ch.world).world : undefined)); } catch (err) { if (!(err instanceof CodeError)) throw err; why = ['Het bordje loopt vast: een lus zonder Wacht doet te veel tegelijk. Zet een Wacht in je herhaling.', 'The board gets stuck: a loop without Wait does too much at once. Put a Wait in your repeat.']; }
      if (why) { result.innerHTML = '<div class="code-msg warn"><b>' + t('Nog niet') + '</b><p>' + w(why) + '</p></div><button type="button" class="btn" data-solution>' + icon('eye') + t('Laat een oplossing zien') + '</button>'; return; }
      const award = store.done[slot] ? '' : earn('lesson', slot);
      result.innerHTML = award + '<div class="code-msg ok"><b>' + t('Uitdaging gehaald!') + '</b><p>' + t('Deel je oplossing met iemand, of probeer een andere uitdaging.') + '</p></div><a class="btn" href="#samen">' + icon('next') + t('Meer uitdagingen') + '</a>';
    } else if (b.dataset.solution !== undefined && ch) {
      undo = JSON.parse(JSON.stringify(program)) as Program;
      Object.assign(program, JSON.parse(JSON.stringify(ch.solution)) as Program); keep(); bench.restart();
      $('#code-result').innerHTML = '<p class="note">' + t('Dit is één manier. Er zijn er meer: kijk wat elk blok doet en maak het jouw eigen versie.') + '</p><button type="button" class="btn" data-undo>' + icon('undo') + t('Mijn blokken') + '</button>';
    } else if (b.dataset.undo !== undefined && undo) { Object.assign(program, undo); undo = null; keep(); bench.restart(); $('#code-result').innerHTML = ''; }
  };
}
