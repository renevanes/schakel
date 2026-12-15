import { leesKop, leesTekst } from './leesbaar';
import { kindTag } from './lesson-kind';
import { klaarHead, klaarScreen } from './klaar';
import { theoryPicture } from './course-pictures';
import { theoryArt } from './term-art';
import { extraTheoryArt } from './theory-art-verdieping';
import { mountStairScene } from './lesson-scenes';
/**
 * De tab Theorie: van één schakelaar tot een processor. Elke module is een rijtje korte kaarten
 * met een proefje, daarna opdrachten. De rekenkern staat in theory-core.ts, de tekst in content/theorie.ts.
 */
import { theory, type TheoryCard, type TheoryModule, type Widget } from './content/theorie';
import { pack } from './lang-pack';
import { gateFigure, gateLabel, gateShort } from './gate-art';
import { lang, t } from './i18n';
import { computerSim } from './pages';
import { $, C, linkTerms, save, store, view } from './shared';
import { lessonThumb, nextUpNote } from './lesson-progress';
import { icon, nameLinks } from './icons';
import { indexedQuestion, questionStatus } from './question-core';
import { attemptFor, extraQuestions, mountQuestion, mountReview, questionSlot, questionsIntro, quizSummary, reviewSlot } from './question-view';
import { addColumns, alu, fromBits, gate, latch, subtract, toBits, truthTable, weights, type AluOp, type GateName } from './theory-core';
import { GAMES, gameIcon } from './games';

/* ---------- Tekst in de gekozen taal ---------- */
export function theoryParts(): { title: string; modules: TheoryModule[] }[] {
  const { partTitles, theoryEn } = pack;
  if (lang !== 'en' || !partTitles || !theoryEn) return theory;
  return theory.map((p, i) => ({
    title: partTitles[i] ?? p.title,
    modules: p.modules.map((m) => {
      const e = theoryEn[m.slug];
      if (!e) return m;
      return {
        ...m, title: e.title, sub: e.sub,
        cards: m.cards.map((c, k) => ({ ...c, h: e.cards[k][0], p: e.cards[k][1], goal: c.goal ? e.cards[k][2] : undefined })),
        quiz: m.quiz.map((q, k) => ({ ...q, q: e.quiz[k][0], opts: e.quiz[k][1], why: e.quiz[k][2] })),
      };
    }),
  }));
}
const allModules = (): TheoryModule[] => theoryParts().flatMap((p) => p.modules);
const theoryLog = (): Record<string, number> => (store.theory ??= {});

/* ---------- Kleine bouwstenen ---------- */
const MOD_ICON: Record<string, string> = {
  flow: '<path d="M4 20h32"/><circle cx="10" cy="20" r="2.5" class="f"/><circle cx="20" cy="20" r="2.5" class="f"/><circle cx="30" cy="20" r="2.5" class="f"/><path d="M28 14l6 6-6 6"/>',
  atom: '<circle cx="20" cy="20" r="4"/><ellipse cx="20" cy="20" rx="15" ry="6"/><ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(-60 20 20)"/>',
  np: '<rect x="5" y="10" width="15" height="20"/><rect x="20" y="10" width="15" height="20"/><text x="12.5" y="24" font-size="10" text-anchor="middle" stroke="none" fill="currentColor">N</text><text x="27.5" y="24" font-size="10" text-anchor="middle" stroke="none" fill="currentColor">P</text>',
  diode: '<path d="M4 20h10M26 20h10M14 11l12 9-12 9z"/><path d="M26 11v18"/>',

  switch: '<path d="M6 26h8l16-10M30 26h8"/><circle cx="14" cy="26" r="2"/><circle cx="30" cy="26" r="2"/>',
  not: '<path d="M10 10l18 10-18 10z"/><circle cx="31" cy="20" r="3"/>',
  and: '<path d="M10 9h10a11 11 0 0 1 0 22H10z"/>',
  or: '<path d="M9 9q14 0 22 11-8 11-22 11 5-11 0-22z"/>',
  gates: '<path d="M6 6h7a6 6 0 0 1 0 12H6zM22 22q9 0 13 6-4 6-13 6 3-6 0-12z"/><circle cx="22" cy="12" r="2"/>',
  bits: '<circle cx="8" cy="20" r="4"/><circle cx="17" cy="20" r="4" class="f"/><circle cx="26" cy="20" r="4"/><circle cx="35" cy="20" r="4" class="f"/>',
  bucket: '<path d="M11 10h18l-2 22H13z"/><path d="M13 22h14" class="f-line"/>',
  plus: '<path d="M20 9v22M9 20h22"/>',
  minus: '<path d="M9 20h22"/>',
  latch: '<path d="M8 10h10a6 6 0 0 1 0 12H8zM8 22h10a6 6 0 0 1 0 12H8z"/><path d="M26 16c6 0 6 12 0 12"/>',
  register: '<rect x="5" y="13" width="7" height="14"/><rect x="14" y="13" width="7" height="14"/><rect x="23" y="13" width="7" height="14"/><rect x="32" y="13" width="3" height="14"/>',
  alu: '<path d="M6 8l12 0 2 6 2-6h12l-6 24H12z"/>',
  cpu: '<rect x="10" y="10" width="20" height="20" rx="2"/><path d="M15 10V5M20 10V5M25 10V5M15 35v-5M20 35v-5M25 35v-5M10 15H5M10 20H5M10 25H5M35 15h-5M35 20h-5M35 25h-5"/>',
};
const modIcon = (k: string): string => '<svg class="icon" viewBox="0 0 40 40" aria-hidden="true">' + (MOD_ICON[k] ?? '') + '</svg>';
const tog = (k: string, label: string, on: boolean): string => '<button class="tog" type="button" data-k="' + k + '" aria-pressed="' + on + '">' + label + '<small>' + (on ? 1 : 0) + '</small></button>';
const lamp = (on: boolean, label = '', color = '#e0b000'): string => '<span class="lamp' + (on ? ' on' : '') + '" style="--c:' + color + '"><i></i>' + label + '</span>';
const bitRow = (bits: boolean[], cls = ''): string => '<span class="bitrow ' + cls + '">' + bits.map((b) => '<i class="' + (b ? 'on' : '') + '">' + (b ? 1 : 0) + '</i>').join('') + '</span>';
const stepper = (k: string, label: string, n: number): string => '<div class="stepper"><span>' + label + '</span><button type="button" data-step="' + k + ':-1" aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b>' + n + '</b><button type="button" data-step="' + k + ':1" aria-label="' + t('Meer') + '">' + icon('plus') + '</button></div>';

/* Een stroomkring met één of twee schakelaars, achter elkaar of naast elkaar. */
function loopSvg(kind: 'one' | 'series' | 'parallel', s: boolean[], on: boolean): string {
  const w = (d: string, lit: boolean) => '<path d="' + d + '" class="wire' + (lit ? ' on' : '') + '"/>';
  const sw = (x: number, y: number, closed: boolean, label: string) => '<circle cx="' + x + '" cy="' + y + '" r="3" class="node"/><circle cx="' + (x + 30) + '" cy="' + y + '" r="3" class="node"/>' +
    '<path d="M' + x + ' ' + y + (closed ? 'L' + (x + 30) + ' ' + y : 'L' + (x + 26) + ' ' + (y - 14)) + '" class="lever' + (closed ? ' on' : '') + '"/><text x="' + (x + 15) + '" y="' + (y - 18) + '" class="pin c">' + label + '</text>';
  let top = '';
  if (kind === 'one') top = w('M30 30H90', on) + sw(90, 30, s[0], t('knop')) + w('M120 30H190', on);
  if (kind === 'series') top = w('M30 30H60', on) + sw(60, 30, s[0], 'A') + w('M90 30H120', on) + sw(120, 30, s[1], 'B') + w('M150 30H190', on);
  if (kind === 'parallel') top = w('M30 30H70', on) + w('M70 30V12H85', on && s[0]) + sw(85, 12, s[0], 'A') + w('M115 12H140V30', on && s[0]) +
    w('M70 30V48H85', on && s[1]) + sw(85, 48, s[1], 'B') + w('M115 48H140V48V30', on && s[1]) + w('M140 30H190', on);
  return '<svg class="loop-svg" viewBox="0 0 220 120" aria-hidden="true">' + top + w('M190 30V60', on) + '<circle cx="190" cy="72" r="12" class="bulb' + (on ? ' on' : '') + '"/>' +
    w('M190 84V104H30V74', on) + '<path d="M18 74h24M24 66h12" class="batt"/>' + w('M30 66V30', on) + '<text x="44" y="72" class="pin">+</text></svg>';
}

/* ---------- De proefjes ---------- */
type State = Record<string, number | boolean | string>;
function mountWidget(el: HTMLElement, w: Widget, report: (s: State) => void): void {
  const s: State = {};
  let draw: () => string = () => '';
  const render = () => { el.innerHTML = draw(); report(s); };
  const flip = (k: string) => { s[k] = !s[k]; };
  let click: (d: DOMStringMap) => void = (d) => { if (d.k) flip(d.k); };
  switch (w.t) {
    case 'switch': case 'series': case 'parallel': {
      const kind = w.t === 'switch' ? 'one' : w.t;
      draw = () => {
        const a = !!s.A, b = !!s.B, on = kind === 'one' ? a : kind === 'series' ? a && b : a || b;
        s.out = on; s.count = +a + +b;
        return loopSvg(kind, [a, b], on) + '<div class="row ins">' + tog('A', kind === 'one' ? t('Schakelaar') : 'A', a) + (kind === 'one' ? '' : tog('B', 'B', b)) + lamp(on, on ? t('aan') : t('uit')) + '</div>';
      };
      break;
    }
    case 'gate': case 'gates': {
      s.g = w.t === 'gate' ? w.g : 'NAND';
      draw = () => {
        const g = s.g as GateName, a = !!s.A, b = !!s.B, out = gate(g, a, b); s.out = out;
        const two = g !== 'NOT';
        return (w.t === 'gates' ? '<div class="row chips">' + (['NAND', 'NOR', 'XOR', 'XNOR', 'AND', 'OR', 'NOT'] as GateName[]).map((x) => '<button type="button" class="chip" data-g="' + x + '" aria-pressed="' + (x === g) + '">' + gateShort(x) + '</button>').join('') + '</div>' : '') +
          gateFigure(g, a, b, out) + '<div class="row ins">' + tog('A', 'A', a) + (two ? tog('B', 'B', b) : '') + lamp(out, out ? '1' : '0') + '</div>' +
          '<table class="tt"><caption>' + gateLabel(g) + '</caption><tr><th>A</th>' + (two ? '<th>B</th>' : '') + '<th>' + t('uit') + '</th></tr>' +
          truthTable(g).map((r) => '<tr class="' + (r.a === a && (!two || r.b === b) ? 'now' : '') + '"><td>' + +r.a + '</td>' + (two ? '<td>' + +r.b + '</td>' : '') + '<td><b>' + +r.out + '</b></td></tr>').join('') + '</table>';
      };
      click = (d) => { if (d.g) s.g = d.g; else if (d.k) flip(d.k); };
      break;
    }
    case 'nand': {
      draw = () => {
        const a = !!s.A, b = !!s.B, n = (x: boolean, y: boolean) => gate('NAND', x, y);
        const rows: [string, string, boolean][] = [
          [t('NIET A'), 'NEN(A, A)', n(a, a)], [t('A EN B'), 'NEN(NEN(A, B), NEN(A, B))', n(n(a, b), n(a, b))], [t('A OF B'), 'NEN(NEN(A, A), NEN(B, B))', n(n(a, a), n(b, b))],
        ];
        return '<div class="row ins">' + tog('A', 'A', a) + tog('B', 'B', b) + '</div><ul class="nandlist">' + rows.map(([l, f, v]) => '<li><b>' + l + '</b><code>' + (lang === 'en' ? f.replace(/NEN/g, 'NAND') : f) + '</code>' + lamp(v, v ? '1' : '0') + '</li>').join('') + '</ul>';
      };
      break;
    }
    case 'bits': {
      const width = w.width; s.n = 0;
      draw = () => {
        const n = s.n as number, bits = toBits(n, width);
        return '<div class="bits">' + weights(width).map((v, i) => '<button type="button" data-bit="' + i + '" aria-pressed="' + bits[i] + '"><i></i>' + (width === 1 ? (bits[i] ? '1' : '0') : v) + '</button>').join('') + '</div>' +
          (width > 1 ? '<div class="bignum">' + n + '</div><p class="note">' + bits.map(Number).join('') + (n ? ' = ' + weights(width).filter((_, i) => bits[i]).join(' + ') : '') + '</p>' : '<p class="note">' + (bits[0] ? t('Dicht: 1') : t('Open: 0')) + '</p>');
      };
      click = (d) => { if (d.bit) s.n = (s.n as number) ^ (1 << (width - 1 - +d.bit)); };
      break;
    }
    case 'count': {
      s.n = 0;
      draw = () => '<div class="lamps big">' + toBits(s.n as number, 4).map((b, i) => lamp(b, String(weights(4)[i]))).join('') + '</div><div class="bignum">' + s.n + '</div><div class="row"><button class="btn" type="button" data-zero>0</button><button class="btn primary" type="button" data-plus>+1</button></div>';
      click = (d) => { if ('plus' in d) s.n = ((s.n as number) + 1) % 16; if ('zero' in d) s.n = 0; };
      break;
    }
    case 'bucket': {
      s.r = 1;
      draw = () => {
        const r = s.r as number, secs = (1.5 * r).toFixed(1).replace('.', lang === 'en' ? '.' : ',');
        return '<div class="row chips">' + [1, 2, 4].map((x) => '<button type="button" class="chip" data-r="' + x + '" aria-pressed="' + (x === r) + '">' + t('stroomrem ') + x * 10 + 'k</button>').join('') + '</div>' +
          '<svg class="bucket" viewBox="0 0 120 120" aria-hidden="true"><path d="M30 20h60l-8 90H38z" class="pail"/><clipPath id="bk"><path d="M30 20h60l-8 90H38z"/></clipPath><rect x="20" y="110" width="80" height="90" class="water" clip-path="url(#bk)" style="--t:' + 1.5 * r + 's"/></svg>' +
          '<p class="note">' + t('Vol na ongeveer ') + secs + ' s</p><div class="row"><button class="btn primary" type="button" data-fill>' + t('Laat vollopen') + '</button></div>';
      };
      click = (d) => {
        if (d.r) s.r = +d.r;
        if ('fill' in d) { const water = el.querySelector<SVGRectElement>('.water'); if (water) { water.classList.remove('go'); void water.getBoundingClientRect(); water.classList.add('go'); } return 'keep'; }
      };
      break;
    }
    case 'tick':
      draw = () => '<div class="ticker"><svg class="bucket small" viewBox="0 0 120 120" aria-hidden="true"><path d="M30 20h60l-8 90H38z" class="pail"/><clipPath id="bk2"><path d="M30 20h60l-8 90H38z"/></clipPath><rect x="20" y="20" width="80" height="90" class="water loopfill" clip-path="url(#bk2)"/></svg>' +
        '<span class="lamp on blink" style="--c:#e0b000"><i></i>' + t('lampje') + '</span></div><p class="note">' + t('Loopt het emmertje vol, dan gaat het lampje aan. Loopt het leeg, dan gaat het uit.') + '</p>';
      break;
    case 'electrons':
      draw = () => {
        const on = !!s.A; s.closed = on;
        return '<svg class="loop-svg" viewBox="0 0 220 120" aria-hidden="true"><rect x="30" y="20" width="160" height="80" rx="14" class="wire-base"/>' +
          (on ? '<rect x="30" y="20" width="160" height="80" rx="14" class="e-flow"/>' : '<rect x="30" y="20" width="160" height="80" rx="14" class="e-still"/><path d="M105 14v12" class="cut"/>') +
          '<path d="M18 52h24M24 60h12" class="batt"/><text x="45" y="58" class="pin">+</text><circle cx="190" cy="60" r="12" class="bulb' + (on ? ' on' : '') + '"/></svg>' +
          '<div class="row ins">' + tog('A', t('Kring dicht'), on) + '</div><p class="note">' + (on ? t('De elektronen schuiven allemaal tegelijk een stukje op. Zo komt de stroom meteen aan.') : t('Open kring: de elektronen staan stil.')) + '</p>';
      };
      break;
    case 'ohm': {
      s.v = 5; s.r = 220;
      draw = () => {
        const v = s.v as number, r = s.r as number, ma = (v / r) * 1000, too = ma > 25; s.ma = ma;
        const bright = Math.min(1, ma / 20), speed = Math.max(0.25, Math.min(6, 20 / Math.max(ma, 0.5)));
        const num = (x: number) => (x >= 10 ? Math.round(x) : Math.round(x * 10) / 10).toString().replace('.', lang === 'en' ? '.' : ',');
        return '<div class="row chips"><span class="chip-label">' + t('Spanning') + '</span>' + [3, 5, 9].map((x) => '<button type="button" class="chip" data-v="' + x + '" aria-pressed="' + (x === v) + '">' + x + ' V</button>').join('') + '</div>' +
          '<div class="row chips"><span class="chip-label">' + t('Stroomrem') + '</span>' + [220, 470, 1000, 10000].map((x) => '<button type="button" class="chip" data-r="' + x + '" aria-pressed="' + (x === r) + '">' + (x >= 1000 ? x / 1000 + 'k' : x) + '</button>').join('') + '</div>' +
          '<svg class="loop-svg" viewBox="0 0 220 120" aria-hidden="true"><rect x="30" y="20" width="160" height="80" rx="14" class="wire-base"/><rect x="30" y="20" width="160" height="80" rx="14" class="e-flow" style="animation-duration:' + speed.toFixed(2) + 's"/>' +
          '<rect x="90" y="12" width="40" height="16" rx="4" class="res-body"/><path d="M18 52h24M24 60h12" class="batt"/><text x="45" y="58" class="pin">+</text>' +
          '<circle cx="190" cy="60" r="12" class="bulb on" style="opacity:' + (0.15 + 0.85 * bright).toFixed(2) + '"/>' + (too ? '<text x="190" y="40" class="boom">!</text>' : '') + '</svg>' +
          '<p class="say">' + v + ' V / ' + (r >= 1000 ? r / 1000 + 'k' : r) + ' Ω = ' + num(ma) + ' mA</p><p class="note">' + (too ? t('Te veel stroom: zo gaat het lampje stuk. Kies een grotere stroomrem.') : ma < 2 ? t('Heel weinig stroom: het lampje gloeit nauwelijks.') : t('Prima: het lampje brandt en blijft heel.')) + '</p>';
      };
      click = (d) => { if (d.v) s.v = +d.v; if (d.r) s.r = +d.r; };
      break;
    }
    case 'material': {
      s.m = 'cu';
      const MATS: [string, string, number, string][] = [['cu', t('Koper'), 10, t('Veel losse elektronen: geleidt heel goed.')], ['plastic', t('Plastic'), 0, t('Alle elektronen zitten vast: geleidt niet.')], ['si', t('Silicium'), 2, t('Bijna alles zit vast: geleidt een heel klein beetje.')], ['sin', t('Silicium met een snufje'), 6, t('Door het snufje extra losse elektronen: geleidt goed.')]];
      draw = () => {
        const m = MATS.find((x) => x[0] === s.m)!, atoms: string[] = [], free: string[] = [];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) atoms.push('<circle cx="' + (25 + c * 34) + '" cy="' + (25 + r * 34) + '" r="9" class="atom"/><circle cx="' + (34 + c * 34) + '" cy="' + (19 + r * 34) + '" r="3" class="e-bound"/>');
        for (let i = 0; i < m[2]; i++) free.push('<circle cx="' + (10 + ((i * 37) % 200)) + '" cy="' + (42 + (i % 3) * 34 - 17) + '" r="3.5" class="e-free" style="animation-delay:-' + (i * 0.37).toFixed(2) + 's"/>');
        return '<div class="row chips">' + MATS.map((x) => '<button type="button" class="chip" data-m="' + x[0] + '" aria-pressed="' + (x[0] === s.m) + '">' + x[1] + '</button>').join('') + '</div>' +
          '<svg class="lattice" viewBox="0 0 220 110" aria-hidden="true">' + atoms.join('') + free.join('') + '</svg><p class="say">' + m[3] + '</p>';
      };
      click = (d) => { if (d.m) s.m = d.m; };
      break;
    }
    case 'doping': {
      s.k = 'n';
      draw = () => {
        const n = s.k === 'n', dots: string[] = [];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) dots.push('<circle cx="' + (25 + c * 34) + '" cy="' + (25 + r * 34) + '" r="9" class="atom"/>');
        const extra = [0, 1, 2, 3, 4].map((i) => n ? '<circle cx="' + (40 + i * 36) + '" cy="' + (42 + (i % 2) * 34) + '" r="4" class="e-free" style="animation-delay:-' + i * 0.5 + 's"/>' : '<circle cx="' + (40 + i * 36) + '" cy="' + (42 + (i % 2) * 34) + '" r="5" class="hole" style="animation-delay:-' + i * 0.5 + 's"/>').join('');
        return '<div class="row chips"><button type="button" class="chip" data-k="n" aria-pressed="' + n + '">' + t('N: elektronen erbij') + '</button><button type="button" class="chip" data-k="p" aria-pressed="' + !n + '">' + t('P: gaten erin') + '</button></div>' +
          '<svg class="lattice ' + (n ? 'n' : 'p') + '" viewBox="0 0 220 110" aria-hidden="true">' + dots.join('') + extra + '</svg><p class="note">' + (n ? t('Blauwe stipjes: losse elektronen die extra zijn. Ze kunnen vrij bewegen.') : t('Open rondjes: gaten. Springt er een elektron in, dan schuift het gat op.')) + '</p>';
      };
      click = (d) => { if (d.k) s.k = d.k; };
      break;
    }
    case 'diode': {
      s.fwd = false;
      draw = () => {
        const f = !!s.fwd; s.out = f;
        return '<svg class="diode-svg" viewBox="0 0 240 130" aria-hidden="true"><rect x="40" y="30" width="80" height="60" class="p-block"/><rect x="120" y="30" width="80" height="60" class="n-block"/>' +
          '<rect x="' + (f ? 117 : 106) + '" y="30" width="' + (f ? 6 : 28) + '" height="60" class="wall"/><text x="72" y="64" class="big-l">P</text><text x="168" y="64" class="big-l">N</text>' +
          '<text x="80" y="22" class="pin c">' + t('anode') + '</text><text x="160" y="22" class="pin c">' + t('kathode') + '</text>' +
          '<path d="M10 60H40M200 60H230" class="wire' + (f ? ' on' : '') + '"/><text x="8" y="52" class="pin">' + (f ? '+' : '−') + '</text><text x="226" y="52" class="pin">' + (f ? '−' : '+') + '</text>' +
          (f ? '<path d="M50 110H190" class="e-arrow"/>' : '') + '</svg>' +
          '<div class="row ins"><button class="tog press" type="button" data-fwd aria-pressed="' + f + '">' + (f ? t('Plus aan de P-kant') : t('Plus aan de N-kant')) + '<small>' + t('tik om om te draaien') + '</small></button>' + lamp(f, f ? t('stroom') : t('geen stroom')) + '</div>' +
          '<p class="note">' + (f ? t('Het muurtje wordt dun: de stroom loopt.') : t('Het muurtje wordt dik: alles staat stil.')) + '</p>';
      };
      click = (d) => { if ('fwd' in d) s.fwd = !s.fwd; };
      break;
    }
    case 'npn':
      draw = () => {
        const on = !!s.B; s.out = on;
        return '<svg class="diode-svg" viewBox="0 0 240 150" aria-hidden="true"><rect x="50" y="20" width="140" height="34" class="n-block"/><rect x="50" y="54" width="140" height="12" class="p-block"/><rect x="50" y="66" width="140" height="34" class="n-block"/>' +
          '<text x="120" y="42" class="big-l s">N</text><text x="120" y="64" class="big-l xs">P</text><text x="120" y="90" class="big-l s">N</text>' +
          '<path d="M120 20V6M120 100V114" class="wire' + (on ? ' on' : '') + '"/><path d="M50 60H20" class="wire' + (on ? ' on' : '') + '"/>' +
          '<text x="128" y="12" class="pin">' + t('collector') + '</text><text x="128" y="128" class="pin">' + t('emitter') + '</text><text x="4" y="52" class="pin">' + t('basis') + '</text>' +
          (on ? '<path d="M100 96V26" class="e-arrow"/><path d="M140 96V26" class="e-arrow"/>' : '') + '<circle cx="210" cy="10" r="9" class="bulb' + (on ? ' on' : '') + '"/></svg>' +
          '<div class="row ins">' + tog('B', t('Stroompje in de basis'), on) + lamp(on, on ? t('aan') : t('uit')) + '</div><p class="note">' + (on ? t('Het dunne P-laagje laat de elektronen door: het deurtje staat open.') : t('Twee muurtjes: er kan niets door.')) + '</p>';
      };
      break;
    case 'columns': {
      s.a = 7; s.b = 5;
      draw = () => {
        const a = s.a as number, b = s.b as number, r = addColumns(a, b, 4);
        s.allCarry = r.overflow && r.carries.slice(0, 3).every(Boolean);
        return '<div class="paper"><div class="pr carry"><span>' + t('onthoud') + '</span>' + bitRow([r.overflow, ...r.carries], 'c') + '</div>' +
          '<div class="pr"><span>A = ' + a + '</span>' + bitRow([false, ...toBits(a, 4)], 'ghost-first') + '</div><div class="pr"><span>+ B = ' + b + '</span>' + bitRow([false, ...toBits(b, 4)], 'ghost-first') + '</div>' +
          '<div class="pr sum"><span>= ' + (a + b) + '</span>' + bitRow([r.overflow, ...r.sum]) + '</div></div>' +
          '<div class="row">' + stepper('a', 'A', a) + stepper('b', 'B', b) + '</div>';
      };
      click = (d) => { if (d.step) { const [k, dv] = d.step.split(':'); s[k] = ((s[k] as number) + +dv + 16) % 16; } };
      break;
    }
    case 'halfadder':
      draw = () => {
        const a = !!s.A, b = !!s.B, sum = gate('XOR', a, b), carry = gate('AND', a, b);
        return '<div class="row ins">' + tog('A', 'A', a) + tog('B', 'B', b) + '</div><div class="ha"><div>' + gateFigure('XOR', a, b, sum) + '<small>' + t('cijfer van de kolom') + '</small></div><div>' + gateFigure('AND', a, b, carry) + '<small>' + t('onthoud') + '</small></div></div>' +
          '<p class="say">' + +a + ' + ' + +b + ' = ' + (carry ? '10' : String(+sum)) + (carry ? t(' (twee)') : '') + '</p>';
      };
      break;
    case 'sub': {
      s.a = 9; s.b = 3;
      draw = () => {
        const a = s.a as number, b = s.b as number, r = subtract(a, b, 4);
        return '<div class="row">' + stepper('a', 'A', a) + stepper('b', 'B', b) + '</div><div class="paper">' +
          '<div class="pr"><span>A</span>' + bitRow(toBits(a, 4)) + '</div><div class="pr"><span>' + t('B omgekeerd') + '</span>' + bitRow(toBits(r.flipped, 4)) + '</div>' +
          '<div class="pr"><span>+ 1</span>' + bitRow(toBits(1, 4)) + '</div><div class="pr sum"><span>=</span>' + bitRow(toBits(r.result, 4)) + '</div></div>' +
          '<p class="say">' + a + ' − ' + b + ' = ' + (a >= b ? r.result : r.result + t(' (onder nul: de klok loopt rond)')) + '</p>';
      };
      click = (d) => { if (d.step) { const [k, dv] = d.step.split(':'); s[k] = ((s[k] as number) + +dv + 16) % 16; } };
      break;
    }
    case 'latch': {
      s.q = false;
      draw = () => {
        const q = s.q as boolean, S = !!s.S, R = !!s.R;
        return '<svg class="latch-svg" viewBox="0 0 220 120" aria-hidden="true">' +
          '<path d="M10 25H60" class="wire' + (S ? ' on' : '') + '"/><text x="10" y="19" class="pin">S</text><path d="M10 95H60" class="wire' + (R ? ' on' : '') + '"/><text x="10" y="112" class="pin">R</text>' +
          '<path d="M120 35H160V58H40V75H60" class="wire' + (!q ? ' on' : '') + '"/><path d="M120 85H200M170 85V52H48V45H60" class="wire' + (q ? ' on' : '') + '"/>' +
          '<g transform="translate(60 35)"><path d="M-2 -20Q28 -20 45 0Q28 20 -2 20Q8 0 -2 -20Z" class="gbody"/><circle cx="50" cy="0" r="5" class="gbody"/><text x="14" y="4" class="glabel">' + gateShort('NOR') + '</text></g>' +
          '<g transform="translate(60 85)"><path d="M-2 -20Q28 -20 45 0Q28 20 -2 20Q8 0 -2 -20Z" class="gbody"/><circle cx="50" cy="0" r="5" class="gbody"/><text x="14" y="4" class="glabel">' + gateShort('NOR') + '</text></g>' +
          '<text x="204" y="80" class="pin">Q</text></svg>' +
          '<div class="row ins"><button class="tog press" type="button" data-k="S" aria-pressed="' + S + '">S<small>' + t('zetten') + '</small></button><button class="tog press" type="button" data-k="R" aria-pressed="' + R + '">R<small>' + t('wissen') + '</small></button>' + lamp(q, 'Q') + '</div>';
      };
      click = (d) => { if (d.k) { flip(d.k); s.q = latch(s.q as boolean, !!s.S, !!s.R); if (s.S) s.wasSet = true; } };
      break;
    }
    case 'dff': {
      s.q = false;
      draw = () => '<div class="dff"><div class="box"><span>D</span><span>▷ ' + t('tik') + '</span><b>Q</b></div></div><div class="row ins">' + tog('D', 'D', !!s.D) +
        '<button class="btn primary" type="button" data-clk>' + t('Tik') + '</button>' + lamp(s.q as boolean, 'Q') + '</div>';
      click = (d) => { if (d.k) flip(d.k); if ('clk' in d) { s.q = !!s.D; s.saved = true; } };
      break;
    }
    case 'counter': {
      s.n = 0;
      draw = () => '<div class="lamps big">' + toBits(s.n as number, 4).map((b, i) => lamp(b, String(weights(4)[i]), '#2fb457')).join('') + '</div><div class="bignum">' + s.n + '</div><div class="row"><button class="btn primary" type="button" data-clk>' + t('Tik') + '</button><button class="btn" type="button" data-run aria-pressed="' + !!s.run + '">' + (s.run ? t('Stop') : t('Laat lopen')) + '</button></div>';
      click = (d) => {
        if ('clk' in d) s.n = ((s.n as number) + 1) % 16;
        if ('run' in d) {
          s.run = !s.run;
          if (s.run) { const id = window.setInterval(() => { if (!el.isConnected || !s.run) { clearInterval(id); return; } s.n = ((s.n as number) + 1) % 16; render(); }, 700); }
        }
      };
      break;
    }
    case 'alu': {
      s.a = 12; s.b = 10; s.op = 'and';
      const OPS: [AluOp, string][] = [['add', '+'], ['sub', '−'], ['and', gateShort('AND')], ['or', gateShort('OR')], ['xor', gateShort('XOR')]];
      draw = () => {
        const a = s.a as number, b = s.b as number, op = s.op as AluOp, out = alu(op, a, b); s.out = out;
        return '<div class="row chips">' + OPS.map(([o, l]) => '<button type="button" class="chip" data-op="' + o + '" aria-pressed="' + (o === op) + '">' + l + '</button>').join('') + '</div>' +
          '<div class="row">' + stepper('a', 'A', a) + stepper('b', 'B', b) + '</div><div class="paper"><div class="pr"><span>A</span>' + bitRow(toBits(a, 4)) + '</div><div class="pr"><span>B</span>' + bitRow(toBits(b, 4)) + '</div><div class="pr sum"><span>= ' + out + '</span>' + bitRow(toBits(out, 4)) + '</div></div>';
      };
      click = (d) => { if (d.op) s.op = d.op; if (d.step) { const [k, dv] = d.step.split(':'); s[k] = ((s[k] as number) + +dv + 16) % 16; } };
      break;
    }
    case 'cycle':
      draw = () => '<svg class="cycle" viewBox="0 0 240 200" aria-hidden="true"><circle cx="120" cy="100" r="66" class="ring"/>' +
        [[120, 34, t('Ophalen')], [177, 133, t('Begrijpen')], [63, 133, t('Doen')]].map(([x, y, l], i) => '<g class="cstep s' + i + '"><circle cx="' + x + '" cy="' + y + '" r="32"/><text x="' + x + '" y="' + (+y + 4) + '">' + l + '</text></g>').join('') +
        '<text x="120" y="104" class="mid">' + t('elke tik') + '</text></svg>';
      break;
    case 'computer':
      el.innerHTML = '<div class="card stack" id="tcomp"></div>';
      computerSim($('#tcomp', el));
      return;
  }
  el.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if ((click(b.dataset) as unknown) === 'keep') return;
    render();
  };
  render();
}

/** Wanneer een kaart-opdracht gelukt is. */
const GOALS: Record<string, (s: State) => boolean> = {
  'stroom-en-spanning:0': (s) => !!s.closed,
  'stroom-en-spanning:3': (s) => s.v === 9 && (s.ma as number) <= 25 && (s.ma as number) >= 2,
  'diode-en-led:0': (s) => !!s.out,
  'de-transistor:0': (s) => !!s.out,
  'aan-en-uit:0': (s) => !!s.out,
  'niet:0': (s) => !s.out,
  'en:0': (s) => !!s.out,
  'of:0': (s) => !!s.out && s.count === 1,
  'binair-tellen:0': (s) => s.n === 6,
  'het-emmertje:0': (s) => s.r === 2,
  'binair-optellen:1': (s) => !!s.allCarry,
  'hele-opteller:1': (s) => !!s.allCarry,
  'aftrekken:0': (s) => s.a === 7 && s.b === 5,
  'flipflop:0': (s) => !!s.q && !s.S && !s.R && !!s.wasSet,
  'register-en-teller:0': (s) => !!s.q && !s.D && !!s.saved,
  'rekenblok:0': (s) => s.out === 0 && s.a !== 0 && s.b !== 0,
};

/* ---------- Overzicht ---------- */
/* ---------- Eén module: kaarten, dan opdrachten ---------- */
export function renderModule(slug: string): void {
  const mods = allModules(), m = mods.find((x) => x.slug === slug);
  if (!m) { location.replace('#leren'); return; }
  const bank = 'theory-' + m.slug;
  const questions = m.quiz.map((q, n) => indexedQuestion('quiz-' + n, q.q, q.opts, q.a, q.why)).concat(extraQuestions(bank));
  const idx = mods.indexOf(m), next = mods[idx + 1], steps = m.cards.length + questions.length + 1;
  let at = 0;
  /** Vragen die nog niet beantwoord of nog niet goed zijn. */
  const openCount = () => { const { correct, improved } = quizSummary(bank, questions); return Math.max(0, questions.length - correct - improved); };
  const remember = () => {
    const slot = view.querySelector('[data-klaar-slot]'); if (slot) slot.innerHTML = klaarHead(m.title, openCount(), false);
    const {correct, improved, unanswered} = quizSummary(bank, questions);
    if (unanswered) return;
    const log = theoryLog(), got = correct + improved;
    if ((log[m.slug] ?? -1) < got) { log[m.slug] = got; save(); }
  };
  const lesson = m.lesson ? C.lessons.find((l) => l.slug === m.lesson) : undefined;
  const game = m.game ? GAMES().find((g) => g.key === m.game) : undefined;
  const home = lesson ? '#les-' + lesson.id : '#leren';

  const stairs = C.lessons.find(l => l.slug === 'de-traplamp');
  const hasStairs = (k: number) => m.slug === 'anders' && k === 1 && !!stairs;
  const cardHtml = (c: TheoryCard, k: number) => '<div class="card stack tcard"><h2>' + leesKop(c.h) + '</h2>' +
    (hasStairs(k) ? '<div data-theory-stairs></div>' : c.w ? '' : (theoryPicture(m.slug,k) || theoryArt(m.slug,k) || extraTheoryArt(m.slug,k))) + leesTekst(c.p, 'key') + (c.goal ? '<p class="goal" id="goal">' + icon('flag') + ' ' + c.goal + '</p>' : '') +
    (c.w ? '<div class="widget" id="w' + k + '"></div>' : '') + '</div>';
  const quizHtml = () => {
    const qi = at - m.cards.length, q = questions[qi];
    if (q) return questionSlot() +
      '<div class="row"><button class="btn" type="button" data-nav="-1">' + t('Terug') + '</button>' +
      '<button class="btn primary" type="button" data-nav="1">' + (questionStatus(q, attemptFor(bank, q)) === 'unanswered' ? t('Sla over') :
      qi + 1 < questions.length ? t('Volgende vraag') : t('Verder')) + '</button></div>';
    return klaarScreen(m.slug, m.title, '', openCount(), false) +
      (next ? nextUpNote({ title: next.title, href: '#theorie-' + next.slug, art: next.lesson ? lessonThumb(next.lesson) : undefined }) : '') +
      reviewSlot() +
      '<div class="row"><button class="btn" type="button" data-nav="-1">' + t('Terug') + '</button></div>' +
      '<a class="btn" href="#meer-oefenen-' + m.slug + '">' + t('Oefen meer') + '</a>' +
      (game ? nameLinks([{ href: '#spel-' + game.key, ic: gameIcon(game.key), title: t('Speel: ') + game.title }]) : '') +
      (lesson ? '<div class="card stack">' + kindTag('bouw') + '<strong>' + lesson.title + '</strong><div class="row">' +
        '<a class="btn" href="#les-' + lesson.id + '?werk=real">' + t('Met echte onderdelen') + '</a>' +
        '<a class="btn" href="#les-' + lesson.id + '?werk=digital">' + t('Op het scherm') + '</a></div></div>' : '') +
      '<div class="row">' + (next ? '<a class="btn primary" href="#theorie-' + next.slug + '">' + t('Volgende') + icon('next') + '</a>' : '<a class="btn primary" href="' + home + '">' + t('Terug naar de les') + '</a>') + '</div>';
  };
  const draw = () => {
    view.innerHTML = '<div class="lesbar"><a class="back" href="' + home + '">' + (lesson ? '← ' + lesson.title : t('← Lessen')) + '</a><span>' + (at + 1) + t(' van ') + steps + '</span></div><div class="bar" aria-hidden="true"><i style="width:' + ((at + 1) / steps) * 100 + '%"></i></div>' +
      (at === 0 ? '<div class="row pills"><span class="pill">' + t('Module ') + (idx + 1) + '</span></div><h1>' + m.title + '</h1>' : '') +
      '<section class="stack" id="tbody">' + linkTerms(at < m.cards.length ? kindTag(m.cards[at].w || hasStairs(at) ? 'probeer' : 'uitleg') + cardHtml(m.cards[at], at) + '<div class="row">' + (at > 0 ? '<button class="btn" type="button" data-nav="-1">' + t('Terug') + '</button>' : '') + '<button class="btn primary" type="button" data-nav="1">' + (at === m.cards.length - 1 ? t('Naar de vragen') : t('Volgende')) + '</button></div>' : quizHtml()) + '</section>';
    const qi = at - m.cards.length, q = questions[qi];
    if (q) mountQuestion($('[data-lesson-question]'), bank, q, {
      title: t('Vraag ') + (qi + 1) + t(' van ') + questions.length, intro: qi === 0 ? questionsIntro(questions.length) : undefined,
      onAnswer: () => { $('[data-nav="1"]').textContent = qi + 1 < questions.length ? t('Volgende vraag') : t('Verder'); remember(); },
    });
    if (at >= m.cards.length + questions.length) mountReview($('[data-lesson-review]'), bank, questions, { offerFirst: true, autoRetry: true, onAnswer: remember });
    const c = m.cards[at];
    if (c && hasStairs(at) && stairs) mountStairScene($('[data-theory-stairs]'),stairs);
    if (c?.w) {
      const goalOk = GOALS[m.slug + ':' + at];
      mountWidget($('#w' + at), c.w, (s) => { if (goalOk && goalOk(s)) document.getElementById('goal')?.classList.add('ok'); });
    }
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('.widget')) return;
    const d = b.dataset;
    if (d.nav) { at = Math.max(0, Math.min(steps - 1, at + +d.nav)); draw(); window.scrollTo(0, 0); }

  };
  draw();
}

/** Eén theoriekaart van een module, los te tonen in een les. Geeft de html en zet daarna het proefje erin. */
export function theoryCard(slug: string, k: number): { title: string; html: string; live: boolean; mount: (root: HTMLElement) => void } | undefined {
  const m = allModules().find((x) => x.slug === slug), c = m?.cards[k];
  if (!m || !c) return;
  const stairs = C.lessons.find(l => l.slug === 'de-traplamp'), withStairs = slug === 'anders' && k === 1 && !!stairs;
  return {
    title: c.h, live: !!c.w || withStairs,
    html: '<div class="card stack tcard"><h2 tabindex="-1">' + leesKop(c.h) + '</h2>' + (withStairs ? '<div data-theory-stairs></div>' : c.w ? '' : (theoryPicture(slug, k) || theoryArt(slug, k) || extraTheoryArt(slug, k))) +
      leesTekst(c.p, 'key') + (c.goal ? '<p class="goal" data-goal>' + icon('flag') + ' ' + c.goal + '</p>' : '') +
      (c.w ? '<div class="widget" data-widget></div>' : '') + '</div>',
    mount: (root) => {
      const at = root.querySelector<HTMLElement>('[data-theory-stairs]');
      if (at && stairs) mountStairScene(at, stairs);
      const el = root.querySelector<HTMLElement>('[data-widget]'), goal = GOALS[slug + ':' + k];
      if (el && c.w) mountWidget(el, c.w, (s) => { if (goal && goal(s)) root.querySelector('[data-goal]')?.classList.add('ok'); });
    },
  };
}

/** De modules die bij een les horen, in de volgorde van de leerlijn. */
export const lessonModules = (slug: string): TheoryModule[] => allModules().filter((m) => m.lesson === slug);
