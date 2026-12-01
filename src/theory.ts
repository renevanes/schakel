/**
 * De tab Theorie: van één schakelaar tot een processor. Elke module is een rijtje korte kaarten
 * met een proefje, daarna opdrachten. De rekenkern staat in theory-core.ts, de tekst in content/theorie.ts.
 */
import { theory, type TheoryCard, type TheoryModule, type Widget } from './content/theorie';
import { partTitles, theoryEn } from './content/en-theorie';
import { gateFigure, gateLabel, gateShort } from './gate-art';
import { lang, t } from './i18n';
import { computerSim } from './pages';
import { $, C, save, store, view } from './shared';
import { addColumns, alu, fromBits, gate, latch, rng, subtract, toBits, truthTable, weights, type AluOp, type GateName } from './theory-core';
import { GAMES, gameIcon } from './games';

/* ---------- Tekst in de gekozen taal ---------- */
export function theoryParts(): { title: string; modules: TheoryModule[] }[] {
  if (lang !== 'en') return theory;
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
const stepper = (k: string, label: string, n: number): string => '<div class="stepper"><span>' + label + '</span><button type="button" data-step="' + k + ':-1" aria-label="−">−</button><b>' + n + '</b><button type="button" data-step="' + k + ':1" aria-label="+">+</button></div>';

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
        '<span class="lamp on blink" style="--c:#e0b000"><i></i>' + t('lampje') + '</span></div><p class="note">' + t('Vollopen: lampje aan. Leeglopen: lampje uit.') + '</p>';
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
      const OPS: [AluOp, string][] = [['add', '+'], ['sub', '−'], ['and', gateShort('AND')], ['or', gateShort('OR')], ['xor', 'XOR']];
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
  'aan-en-uit:0': (s) => !!s.out,
  'niet:0': (s) => !s.out,
  'en:0': (s) => !!s.out,
  'of:0': (s) => !!s.out && s.count === 1,
  'binair-tellen:0': (s) => s.n === 6,
  'het-emmertje:0': (s) => s.r === 2,
  'binair-optellen:1': (s) => !!s.allCarry,
  'aftrekken:0': (s) => s.a === 7 && s.b === 5,
  'flipflop:0': (s) => !!s.q && !s.S && !s.R && !!s.wasSet,
  'register-en-teller:0': (s) => !!s.q && !s.D && !!s.saved,
  'rekenblok:0': (s) => s.out === 0 && s.a !== 0 && s.b !== 0,
};

/* ---------- Overzicht ---------- */
export function renderTheory(): void {
  const log = theoryLog(), mods = allModules(), done = mods.filter((m) => log[m.slug] !== undefined).length;
  const next = mods.find((m) => log[m.slug] === undefined) ?? mods[0];
  view.innerHTML = '<section class="stack"><h1>' + t('Theorie') + '</h1><p class="lead">' + t('Hoe een computer denkt: van één schakelaar tot een processor. Korte kaarten, proefjes en opdrachten.') + '</p>' +
    '<div class="card stack"><p class="total"><span>' + done + t(' van ') + mods.length + t(' modules klaar') + '</span></p><div class="bar"><i style="width:' + (done / mods.length) * 100 + '%"></i></div>' +
    '<div class="row"><a class="btn primary" href="#theorie-' + next.slug + '">' + (done ? t('Ga verder: ') : t('Begin: ')) + next.title + '</a></div></div></section>' +
    '<section class="stack"><h2>' + t('Spelletjes') + '</h2><ul class="game-tiles">' + GAMES().map((g) => '<li><a href="#spel-' + g.key + '">' + gameIcon(g.key) + '<b>' + g.title + '</b><small>' + g.sub + '</small>' + (store.games?.[g.key] ? '<span class="pill ok">' + t('beste: ') + store.games[g.key] + '</span>' : '') + '</a></li>').join('') + '</ul></section>' +
    theoryParts().map((p, pi) => '<section class="stack"><h2>' + (pi + 1) + '. ' + p.title + '</h2><ol class="path theory">' + p.modules.map((m) => {
      const score = log[m.slug];
      return '<li><a href="#theorie-' + m.slug + '" class="' + (score !== undefined ? 'done' : '') + '"><span class="lthumb tico">' + modIcon(m.icon) + '</span><span><b>' + m.title + '</b><small>' + m.sub + '</small>' +
        '<ul class="badges"><li class="badge" title="' + m.cards.length + t(' kaarten') + '"><span>' + m.cards.length + t(' kaarten') + '</span></li><li class="badge"><span>' + m.quiz.length + t(' vragen') + '</span></li>' + (score !== undefined ? '<li class="badge ok"><span>✓ ' + score + '/' + m.quiz.length + '</span></li>' : '') + '</ul></span></a></li>';
    }).join('') + '</ol></section>').join('');
}

/* ---------- Eén module: kaarten, dan opdrachten ---------- */
export function renderModule(slug: string): void {
  const mods = allModules(), m = mods.find((x) => x.slug === slug);
  if (!m) return renderTheory();
  const idx = mods.indexOf(m), next = mods[idx + 1], steps = m.cards.length + 1;
  let at = 0;
  const answers: (number | null)[] = m.quiz.map(() => null);
  const order = m.quiz.map((q, qi) => { const r = rng(qi * 97 + idx * 13 + 5); return q.opts.map((_, i) => i).sort(() => r() - 0.5); });
  const lesson = m.lesson ? C.lessons.find((l) => l.slug === m.lesson) : undefined;
  const game = m.game ? GAMES().find((g) => g.key === m.game) : undefined;

  const cardHtml = (c: TheoryCard, k: number) => '<div class="card stack tcard"><h2>' + c.h + '</h2><p class="key">' + c.p + '</p>' + (c.w ? '<div class="widget" id="w' + k + '"></div>' : '') +
    (c.goal ? '<p class="goal" id="goal"><span aria-hidden="true">🎯</span> ' + c.goal + '</p>' : '') + '</div>';
  const quizHtml = () => {
    const got = answers.filter((a, i) => a === m.quiz[i].a).length, all = answers.every((a) => a !== null);
    return '<h2>' + t('Opdrachten') + '</h2>' + m.quiz.map((q, qi) => {
      const ans = answers[qi];
      return '<div class="card stack quiz"><p class="q"><span class="io-n">' + (qi + 1) + '</span> ' + q.q + '</p><div class="opts">' + order[qi].map((oi) => '<button type="button" data-q="' + qi + '" data-o="' + oi + '"' + (ans !== null ? ' disabled' : '') + ' class="' + (ans !== null && oi === q.a ? 'right' : ans === oi ? 'wrong' : '') + '">' + q.opts[oi] + '</button>').join('') + '</div>' +
        (ans !== null ? '<p class="say">' + (ans === q.a ? t('Goed!') : t('Net niet.')) + ' ' + q.why + '</p>' : '') + '</div>';
    }).join('') +
      (all ? '<div class="card stack win"><h3>' + got + t(' van ') + m.quiz.length + t(' goed') + '</h3>' + (got < m.quiz.length ? '<button class="btn" type="button" data-retry>' + t('Probeer opnieuw') + '</button>' : '<p>' + t('Helemaal goed. Knap!') + '</p>') + '</div>' +
        '<a class="btn" href="#meer-oefenen-' + m.slug + '">' + t('Oefen meer, met steeds andere opgaven') + '</a>' +
        (game ? '<a class="btn" href="#spel-' + game.key + '">' + gameIcon(game.key) + ' ' + t('Speel: ') + game.title + '</a>' : '') +
        (lesson ? '<a class="btn" href="#les-' + lesson.id + '">' + t('Bouw het echt: ') + lesson.title + '</a>' : '') +
        '<div class="row">' + (next ? '<a class="btn primary" href="#theorie-' + next.slug + '">' + t('Volgende: ') + next.title + '</a>' : '<a class="btn primary" href="#theorie">' + t('Terug naar Theorie') + '</a>') + '</div>' : '');
  };
  const draw = () => {
    view.innerHTML = '<div class="lesbar"><a class="back" href="#theorie">' + t('← Theorie') + '</a><span>' + (at + 1) + t(' van ') + steps + '</span></div><div class="bar" aria-hidden="true"><i style="width:' + ((at + 1) / steps) * 100 + '%"></i></div>' +
      (at === 0 ? '<div class="row pills"><span class="pill">' + t('Module ') + (idx + 1) + '</span></div><h1>' + m.title + '</h1>' : '') +
      '<section class="stack" id="tbody">' + (at < m.cards.length ? cardHtml(m.cards[at], at) + '<div class="row">' + (at > 0 ? '<button class="btn" type="button" data-nav="-1">' + t('Terug') + '</button>' : '') + '<button class="btn primary" type="button" data-nav="1">' + (at === m.cards.length - 1 ? t('Naar de opdrachten') : t('Volgende')) + '</button></div>' : quizHtml()) + '</section>';
    const c = m.cards[at];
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
    else if (d.q !== undefined && d.o !== undefined) {
      answers[+d.q] = +d.o;
      if (answers.every((a) => a !== null)) { const got = answers.filter((a, i) => a === m.quiz[i].a).length; const log = theoryLog(); log[m.slug] = Math.max(log[m.slug] ?? 0, got); save(); }
      const y = window.scrollY; draw(); window.scrollTo(0, y);
    } else if ('retry' in d) { answers.fill(null); draw(); }
  };
  draw();
}
