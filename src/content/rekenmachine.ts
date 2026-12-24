/**
 * De grote rekenmachine, vanaf De telmachine. Elke les bouwt verder op het bouwwerk van de vorige les.
 * De gaatjes worden hier uitgedeeld: elk pootje krijgt een vrij gaatje op zijn strip, en elk lampje een lege
 * strip vlakbij. Nederlands en Engels gebruiken dezelfde onderdelen, dus ook dezelfde gaatjes.
 */
import { lessonEstimate } from './lesson-guide';
import {
  CAP, CHIP, CHIPS, DIGITS, LED, PWR, R, SEG, SEG_PINS, SEGMENTS, W, num, numState, onBoard, parseHole, pinHole, segHole, terminals,
  type Btn, type Chip, type ChipType, type LedColor, type Leds, type Part, type State, type Wire,
} from '../core';
import type { Input, Lesson, Step } from './types';

export type Words = [nl: string, en: string];
export type Language = 0 | 1;
export const ROWS = 63;
const LEFT = 'abcde';
/** Een lang draadje reikt tot drie borden verder. */
const REACH = 3;

/* ---------- Gaatjes uitdelen ---------- */

export class Plan {
  readonly used = new Set<string>();
  readonly chips: Record<string, Chip> = {};
  private alias: Record<string, string[]> = {};
  take(parts: Part[]): void { for (const p of parts) this.mark(p, true); }
  drop(parts: Part[]): void { for (const p of parts) this.mark(p, false); }
  private mark(p: Part, on: boolean): void {
    const holes = p.t === 'wire' && p.toggle ? [...terminals(p), ...terminals(p, { [p.toggle]: true })] : terminals(p);
    for (const h of holes) if (on) this.used.add(h.key); else this.used.delete(h.key);
    if (p.t === 'chip') { if (on) this.chips[p.id] = p; else delete this.chips[p.id]; }
  }
  /** Een net met een naam, en de strips waar je het kunt aftappen. */
  name(n: string, ...refs: string[]): void { this.alias[n] = refs; }
  /** Het gaatje van een pootje ('U5.3'), of het gaatje zelf. */
  at(ref: string): string {
    const a = this.alias[ref];
    if (a) return this.at(a[0]);
    const m = /^(U\d+)\.(\d+)$/.exec(ref);
    if (m && !this.chips[m[1]]) throw new Error('Onbekend blokje: ' + m[1]);
    return m ? pinHole(this.chips[m[1]], +m[2]) : ref;
  }
  private strip(ref: string): string[] {
    const h = parseHole(this.at(ref));
    return [...(LEFT.includes(h.col) ? 'abcde' : 'jihgf')].map((c) => onBoard(h.board, c + h.row));
  }
  /** Een vrij gaatje op de strip van ref, zo ver mogelijk van de middengleuf. */
  hole(ref: string): string {
    for (const r of this.alias[ref] ?? [ref]) for (const k of this.strip(r)) {
      const key = parseHole(k).key;
      if (!this.used.has(key)) { this.used.add(key); return k; }
    }
    throw new Error('Geen vrij gaatje bij ' + ref);
  }
  rail(board: number, side: 'L' | 'R', sign: '+' | '-', row: number): string {
    for (let d = 0; d < ROWS; d++) for (const r of d ? [row + d, row - d] : [row]) {
      if (r < 1 || r > ROWS) continue;
      const k = onBoard(board, side + sign + ':' + r), key = parseHole(k).key;
      if (!this.used.has(key)) { this.used.add(key); return k; }
    }
    throw new Error('Rail vol op bord ' + board);
  }
  /** Een gaatje in de plus- of min-rij naast de strip van ref. */
  railBy(ref: string, sign: '+' | '-'): string {
    const h = parseHole(this.at(ref));
    return this.rail(h.board, LEFT.includes(h.col) ? 'L' : 'R', sign, h.row);
  }
  /** Een lege halve rij vlakbij, voor een lampje of een omweg. Geeft het buitenste gaatje terug. */
  spare(ref: string, side?: 'L' | 'R'): string {
    const h = parseHole(this.at(ref)), own = side ?? (LEFT.includes(h.col) ? 'L' : 'R');
    for (let d = 0; d <= 12; d++) for (const r of d ? [h.row + d, h.row - d] : [h.row]) for (const s of [own, own === 'L' ? 'R' : 'L']) {
      if (r < 1 || r > ROWS) continue;
      const cols = s === 'L' ? 'abcde' : 'fghij';
      if ([...cols].every((c) => !this.used.has(parseHole(onBoard(h.board, c + r)).key))) return onBoard(h.board, (s === 'L' ? 'a' : 'j') + r);
    }
    throw new Error('Geen lege strip bij ' + ref);
  }
}

/* ---------- Bouwstenen ---------- */

const boardOf = (h: string) => parseHole(h).board;

export function kit(P: Plan) {
  const wire = (a: string, b: string, color?: string) => {
    const x = P.hole(a), y = P.hole(b);
    if (Math.abs(boardOf(x) - boardOf(y)) > REACH) throw new Error('Draad te lang: ' + a + ' → ' + b);
    return W(x, y, color);
  };
  const tie = (ref: string, sign: '+' | '-') => W(P.hole(ref), P.railBy(ref, sign));
  const ties = (refs: string[], sign: '+' | '-') => refs.map((r) => tie(r, sign));
  const chip = (type: ChipType, row: number, id: string, board: number) => { const c = CHIP(type, row, id, board); P.take([c]); return c; };
  /** Stroom voor een blokje, met een keramisch condensatortje dat de voeding rustig houdt. */
  const supply = (id: string): Part[] => {
    const c = P.chips[id], d = CHIPS[c.type], v = id + '.' + d.vcc, g = id + '.' + d.gnd;
    return [W(P.hole(v), P.railBy(v, '+')), W(P.hole(g), P.railBy(g, '-')), CAP(P.hole(v), P.railBy(v, '-'), 0.1)];
  };
  const lamp = (src: string, id: string, label: string, color: LedColor): Part[] => {
    const s = P.spare(src), a = P.hole(s), k = P.railBy(s, '-');
    return [R(P.hole(src), P.hole(s), 1000), LED(a, k, color, id, label)];
  };
  /** Een nieuw bord krijgt stroom van zijn linkerbuur. De rijen worden net zo verbonden als op bord 1. */
  const board = (b: number): Part[] => [
    W(P.rail(b - 1, 'R', '+', 62), P.rail(b, 'L', '+', 62)), W(P.rail(b - 1, 'R', '-', 63), P.rail(b, 'L', '-', 63)),
    W(P.rail(b, 'L', '+', 30), P.rail(b, 'R', '+', 30)), W(P.rail(b, 'L', '-', 29), P.rail(b, 'R', '-', 29)),
    W(P.rail(b, 'L', '+', 60), P.rail(b, 'R', '+', 60)), W(P.rail(b, 'L', '-', 59), P.rail(b, 'R', '-', 59)),
    W(P.rail(b, 'L', '+', 26), P.rail(b, 'L', '+', 36)), W(P.rail(b, 'L', '-', 26), P.rail(b, 'L', '-', 36)),
  ];
  const button = (row: number, id: string, b: number): Btn => { const p: Btn = { t: 'btn', row, id, board: b }; P.take([p]); return p; };
  /** De tikker zoals in De tikker, met de condensator als keuze: 100 µF knippert, 100 nF tikt honderden keren per seconde. */
  const ticker = (id: string, row: number, b: number, uf: number): { chip: Chip; parts: Part[] } => {
    const c = chip('NE555', row, id, b), dis = id + '.7', thr = id + '.6', trg = id + '.2', around = P.spare(dis, 'R');
    return {
      chip: c,
      parts: [...supply(id), tie(id + '.4', '+'), R(P.railBy(dis, '+'), P.hole(dis), 1000), R(P.hole(dis), P.hole(around), 10000), W(P.hole(around), P.hole(thr)), W(P.hole(thr), P.hole(trg)), CAP(P.hole(trg), P.railBy(trg, '-'), uf)],
    };
  };
  return { wire, tie, ties, chip, supply, lamp, board, button, ticker };
}

/* ---------- Wat de schakeling doet, op het niveau van de blokjes ---------- */

const bitsOf = (prefix: string, n: number, count = 8): Leds => Object.fromEntries(Array.from({ length: count }, (_, i) => [prefix + (i + 1), (n >> i) & 1]));

/**
 * Het gedrag van de hele rekenmachine per les. Elk blokje kijkt naar zijn eigen klok, net als in de simulatie van de
 * bedrading: eerst rekenen alle poorten uit, dan kijken alle blokjes met geheugen tegelijk, en dat herhaalt zich tot
 * niets meer verandert. Wat de rekenmachine onthoudt staat in de lampjes met een liggend streepje ervoor.
 */
function machine(level: number): Lesson['logic'] {
  return (s, prev = {}) => {
    const v = (k: string, d = 0) => prev['_' + k] ?? d;
    let r = { R: v('R'), Kl: v('Kl'), Kh: v('Kh'), S: v('S'), U: v('U'), Cl: v('Cl'), Ch: v('Ch'), Du: v('Du'), Dt: v('Dt'), Dh: v('Dh'), Z: v('Z'), Y: v('Y'), OM: v('OM'), OH: v('OH'), n: v('n'), L0: v('L0', -1), L1: v('L1', -1), L2: v('L2', -1) };
    const lv: Record<string, number> = {};
    for (const k of Object.keys(prev)) if (k.startsWith('_c')) lv[k.slice(2)] = prev[k];
    const rose = (k: string, now: number) => !(lv[k] ?? now) && now;
    const B = num(s, 'B'), E = +!!s.E, W = +!!s.W, T = +!!s.tick, F = +!!s.fast;
    const comb = () => {
      const M = level >= 6 ? r.OM : +!!s.M, H = level >= 6 ? r.OH : level >= 3 ? +!!s.H : 0;
      const go = level >= 3 ? +(r.U && !r.S) : 0, loadN = +!go && level >= 3 ? 1 : 0;
      const keer = +(H && !M), deel = level >= 4 ? +(H && M) : 0;
      const cpd = level >= 3 ? +!(!T && go && keer) : 1, cpu = level >= 4 ? +!(!T && go && deel) : 1;
      const rClr = W || (keer && r.S && !E) ? 1 : 0, R = rClr ? 0 : r.R;
      const kmr = +(r.S && deel), kpl = level >= 4 ? +(r.U || deel) : r.U;
      const Kl = kmr ? 0 : !kpl ? R & 15 : r.Kl, Kh = kmr ? 0 : !kpl ? R >> 4 : r.Kh;
      const tcdKl = +!(Kl === 0 && !cpd), tcuKl = +!(Kl === 15 && !cpu), tcdKh = +!(Kh === 0 && !tcdKl);
      const sum = M ? R + 256 - B : R + B, S = sum & 255, CY = sum >> 8;
      const x2 = +(!M && tcdKh), x = level >= 4 ? +((M && CY) || x2) : x2, stopN = +(x || !H);
      const Cl = !r.Z ? Kl : r.Cl, Ch = !r.Z ? Kh : r.Ch;
      let n = r.n, tcdCl = 1, tcdCh = 1;
      for (let i = 0; i < 4; i++) {
        tcdCl = +!(Cl === 0 && !n); tcdCh = +!(Ch === 0 && !tcdCl);
        const m = +(F && tcdCh && r.Z && !r.Y);
        if (m === n) break;
        n = m;
      }
      const Du = r.Y ? 0 : r.Du, Dt = r.Y ? 0 : r.Dt, Dh = r.Y ? 0 : r.Dh;
      const tcuDu = +!(Du === 9 && !n), tcuDt = +!(Dt === 9 && !tcuDu);
      const om = +!!(s.Mi || s.D), oh = +!!(s.X || s.D), any = +!!(om || s.X || s.P);
      return { M, H, loadN, cpd, cpu, rClr, R, kmr, kpl, Kl, Kh, tcdKl, tcuKl, tcdKh, S, CY, stopN, Cl, Ch, n, tcdCl, tcdCh, Du, Dt, Dh, tcuDu, tcuDt, om, oh, any };
    };
    for (let round = 0; ; round++) {
      if (round > 500) throw new Error('De rekenmachine komt niet tot rust');
      const g = comb(), next = { ...r, R: g.R, Kl: g.Kl, Kh: g.Kh, Cl: g.Cl, Ch: g.Ch, Du: g.Du, Dt: g.Dt, Dh: g.Dh, n: g.n };
      if (level >= 5 && !g.tcdCh) { next.L0 = g.Du; next.L1 = g.Dt; next.L2 = g.Dh; }
      const clocks: Record<string, number> = { r: level >= 3 ? T : E };
      if (!g.rClr && rose('r', clocks.r) && !g.loadN) next.R = g.S;
      if (level >= 3) {
        /* BEZIG krijgt alleen bij + en − een tik, en neemt dan START over. Bij H blijft hij aan tot STOP. */
        Object.assign(clocks, { s: +!T, u: +(T || g.H), ku: g.cpu, kd: g.cpd, hu: g.tcuKl, hd: g.tcdKl });
        next.S = E ? 1 : rose('s', clocks.s) ? 0 : r.S;
        next.U = E ? 1 : !g.stopN ? 0 : rose('u', clocks.u) ? r.S : r.U;
        if (!g.kmr && g.kpl) {
          if (rose('ku', g.cpu) && g.cpd) next.Kl = (g.Kl + 1) & 15; else if (rose('kd', g.cpd) && g.cpu) next.Kl = (g.Kl + 15) & 15;
          if (rose('hu', g.tcuKl) && g.tcdKl) next.Kh = (g.Kh + 1) & 15; else if (rose('hd', g.tcdKl) && g.tcuKl) next.Kh = (g.Kh + 15) & 15;
        }
      }
      if (level >= 5) {
        Object.assign(clocks, { f: F, cl: g.n, ch: g.tcdCl, du: g.n, dt: g.tcuDu, dh: g.tcuDt });
        if (rose('f', F)) { next.Z = g.tcdCh; next.Y = +!r.Z; }
        if (r.Z) {
          if (rose('cl', g.n)) next.Cl = (g.Cl + 15) & 15;
          if (rose('ch', g.tcdCl)) next.Ch = (g.Ch + 15) & 15;
        }
        if (!r.Y) {
          if (rose('du', g.n)) next.Du = g.Du >= 9 ? 0 : g.Du + 1;
          if (rose('dt', g.tcuDu)) next.Dt = g.Dt >= 9 ? 0 : g.Dt + 1;
          if (rose('dh', g.tcuDt)) next.Dh = g.Dh >= 9 ? 0 : g.Dh + 1;
        }
      }
      if (level >= 6) { clocks.o = g.any; if (rose('o', g.any)) { next.OM = g.om; next.OH = g.oh; } }
      let changed = (Object.keys(next) as (keyof typeof r)[]).some((k) => next[k] !== r[k]);
      for (const [k, x] of Object.entries(clocks)) { if (lv[k] !== x) changed = true; lv[k] = x; }
      r = next;
      if (!changed) break;
    }
    const g = comb();
    const out: Leds = { ...bitsOf('S', g.S), C8: g.CY, ...bitsOf('R', g.R) };
    if (level >= 3) Object.assign(out, bitsOf('K', g.Kh * 16 + g.Kl), { tik: T, bezig: r.U });
    if (level >= 5) for (const [id, d] of [['N100', r.L2], ['N10', r.L1], ['N1', r.L0]] as const) for (const seg of SEGMENTS) out[id + '.' + seg] = +(DIGITS[d] ?? '').includes(seg);
    if (level >= 6) Object.assign(out, { om: r.OM, oh: r.OH });
    for (const [k, x] of Object.entries(r)) out['_' + k] = x;
    for (const [k, x] of Object.entries(lv)) out['_c' + k] = x;
    return out;
  };
}

/* ---------- Teksten bij de stappen ---------- */

export interface Spec { title: Words; why: Words; without: Words; add: Part[]; gone?: Part[]; kept?: boolean }

const ohm = (n: number) => (n >= 1000 ? n / 1000 + ' kΩ' : n + ' Ω');
const COLOR: Record<LedColor, Words> = { red: ['rood', 'red'], green: ['groen', 'green'], yellow: ['geel', 'yellow'] };

function spot(h: string, lang: Language, many: boolean): string {
  const p = parseHole(h);
  const name = p.rail ? (p.col[0] === 'L' ? ['links ', 'left '][lang] : ['rechts ', 'right '][lang]) + (p.col[1] === '+' ? '+' : '−') + ' (' + p.row + ')' : p.col + p.row;
  return '<b>' + name + '</b>' + (many ? ' (' + ['bord ', 'board '][lang] + p.board + ')' : '');
}

function holesOf(p: Part): string[] {
  return terminals(p).map((t) => t.key);
}

/** Ligt de stap op meer borden, dan krijgt een onderdeel op één bord het bordnummer één keer, achteraan. Een draadje tussen twee borden krijgt het bij elk gaatje. */
function line(p: Part, lang: Language, many: boolean, names: Map<Part, Words>): string {
  const own = p.t === 'power' ? [1] : [...new Set(holesOf(p).map(boardOf))];
  const text = describe(p, lang, many && own.length > 1, names);
  return many && own.length === 1 ? text + ' (' + ['bord ', 'board '][lang] + own[0] + ')' : text;
}

function describe(p: Part, lang: Language, each: boolean, names: Map<Part, Words>): string {
  const at = (h: string) => spot(h, lang, each), named = names.get(p), pre = named ? named[lang] + ': ' : '';
  switch (p.t) {
    case 'chip': return p.id + ' · ' + p.type + ' · ' + ['pootje 1 in ', 'pin 1 in '][lang] + at(pinHole(p, 1));
    case 'wire': return p.toggle ? (named ? named[lang] : p.toggle) + ' · ' + at(p.from) + [' → min (0) of plus (1)', ' → minus (0) or plus (1)'][lang] : pre + at(p.from) + ' → ' + at(p.to!);
    case 'res': return pre + ohm(p.ohm) + ' · ' + at(p.from) + ' → ' + at(p.to);
    case 'led': return ['Lampje ', 'Light '][lang] + (p.label ?? '') + ' (' + COLOR[p.color][lang] + ') · ' + ['lange poot ', 'long leg '][lang] + at(p.a) + ' → ' + at(p.k);
    case 'btn': return (named ? named[lang] : ['Knop', 'Button'][lang]) + ' · ' + [0, 1, 2, 3].map((i) => at(onBoard(p.board, (i % 2 ? 'f' : 'e') + (p.row + (i > 1 ? 2 : 0))))).join(' · ');
    case 'cap': return p.uf < 1 ? pre + '100 nF · ' + at(p.plus) + ' ↔ ' + at(p.min) : pre + p.uf + ' µF · ' + ['lange poot ', 'long leg '][lang] + at(p.plus) + ' → ' + at(p.min);
    case 'seg': return pre + ['Schermpje', 'Display'][lang] + ' · ' + ['pootjes in ', 'pins in '][lang] + at(onBoard(p.board, 'c' + p.row)) + [' tot ', ' to '][lang] + at(onBoard(p.board, 'c' + (p.row + 4))) + [' en ', ' and '][lang] + at(onBoard(p.board, 'g' + p.row)) + [' tot ', ' to '][lang] + at(onBoard(p.board, 'g' + (p.row + 4))) + [', puntje bij ', ', dot near '][lang] + at(onBoard(p.board, 'c' + (p.row + 4)));
    case 'power': return ['5 V: rood op links + (1), zwart op links − (1).', '5 V: red on left + (1), black on left − (1).'][lang];
    default: throw new Error('Onbekend onderdeel in de rekenmachine');
  }
}

function stepOf(spec: Spec, lang: Language, names: Map<Part, Words>): Step {
  const list = spec.kept ? spec.gone ?? [] : spec.add;
  const boards = new Set(list.flatMap((p) => (p.t === 'power' ? [1] : holesOf(p).map(boardOf))));
  const many = boards.size > 1, only = [...boards][0];
  const where = !many && list.some((p) => p.t !== 'power') && !spec.kept ? [' Op bord ', ' On board '][lang] + only + '.' : '';
  const items = list.map((p) => '<li>' + line(p, lang, many || !!spec.kept, names) + '</li>').join('');
  return {
    text: spec.title[lang] + where + (items ? '<ul class="plain">' + items + '</ul>' : ''),
    why: spec.why[lang], without: spec.without[lang], add: spec.add, ...(spec.kept ? { kept: true, remove: spec.gone ?? [] } : {}),
  };
}

/* ---------- De lessen ---------- */

export interface Meta {
  slug: string; id: number; level: number; title: Words; tech: Words; goal: Words;
  intro: { what: Words; happens: Words; plan: Words[]; learn: Words };
  tryText: Words; predict: { q: Words; opts: Words[]; a: number; why: Words; set?: State | State[] };
  inputs: (Omit<Input, 'label' | 'on' | 'off'> & { label: Words })[];
  say: (lang: Language) => Lesson['say'];
  help: [Words, Words][]; snap: Words; names: string[]; deeper: { level: 1 | 2; h: Words; p: Words }[];
  challenge: Words; coach: Words; sequence: State[]; numbers: Record<string, Words>;
}

export const bits = (b: number, extra: State = {}): State => ({ ...numState('B', b), ...extra });
/** Een tik van de tikker: eerst hoog, dan weer laag. */
export const tick = (st: State, n = 1): State[] => Array.from({ length: n }, () => [{ ...st, tick: true }, { ...st, tick: false }]).flat();
/** Drukken op = en loslaten, terwijl de tikker laag staat. */
export const press = (st: State, key = 'E'): State[] => [{ ...st, [key]: true }, { ...st }];
const fast = (st: State, n: number): State[] => Array.from({ length: n }, () => [{ ...st, fast: true }, { ...st, fast: false }]).flat();

interface Built { nl: Lesson[]; en: Lesson[] }
let built: Built | null = null;

/** De lessen van de grote rekenmachine, in het Nederlands en het Engels, met dezelfde onderdelen. */
export function calculator(base: Lesson): Built {
  if (built) return built;
  const P = new Plan(), names = new Map<Part, Words>();
  const k = kit(P);
  const name = <T extends Part>(p: T, w: Words): T => { names.set(p, w); return p; };
  const nameAll = <T extends Part>(ps: T[], w: Words): T[] => { ps.forEach((p) => names.set(p, w)); return ps; };
  const baseParts = base.steps.flatMap((s) => s.add).filter((p) => p.t !== 'power');
  P.take([...baseParts, PWR('L')]);
  /* Het draadje Aftrekken loopt over bord 1. Op deze strips is nog plaats om het af te tappen. */
  P.name('M', 'a3', 'a6', 'g4', 'i7', 'a33', 'b36', 'g34', 'i37');
  P.name('CY', 'U4.9');

  const lessons: { meta: Meta; specs: Spec[]; boards: number }[] = [];
  let all = [...baseParts];
  const finish = (meta: Meta, specs: Spec[], boards: number) => {
    lessons.push({ meta, specs, boards });
    all = specs.flatMap((s) => s.add).filter((p) => p.t !== 'power');
  };
  const carry = (gone: Part[], title: Words, why: Words, without: Words): Spec => {
    P.drop(gone);
    return { title, why, without, add: all.filter((p) => !gone.includes(p)), gone, kept: true };
  };
  /** Wat de telmachine neerzet en Keer met de tikker weer weghaalt. */
  const replaced: Part[] = [];
  /** Wat Keer met de tikker neerzet en Delen met rest weer weghaalt. */
  const freed: Part[] = [];
  const keep = <T extends Part>(ps: T[]): T[] => { freed.push(...ps); return ps; };
  /** De uitgangen van het geheugen, van 1 tot en met 128. */
  const memory = ['U5.14', 'U5.13', 'U5.12', 'U5.11', 'U6.14', 'U6.13', 'U6.12', 'U6.11'];

  /* ----- Les: De telmachine ----- */
  {
    const gone = baseParts.filter((p) => p.t === 'wire' && p.toggle?.startsWith('A'));
    const specs: Spec[] = [];
    specs.push(carry(gone,
      ['Je bord van Rekenen tot 255 wordt bord 1. Trek de acht draadjes van getal A eruit.', 'Your board from Calculating up to 255 becomes board 1. Pull out the eight wires of number A.'],
      ['Getal A komt straks uit het geheugen. De draadjes heb je daarom niet meer nodig. Voortaan kies je alleen nog B. Het antwoord van de vorige som wordt vanzelf het begin van de volgende.', 'Number A will come from the memory. That is why you no longer need these wires. From now on you only choose B. The answer to the last sum becomes the start of the next one by itself.'],
      ['Blijven de draadjes zitten, dan duwen ze tegen het geheugen in. Dan weet je niet welk getal het rekenhart krijgt.', 'If the wires stay in, they push against the memory. Then you cannot tell which number the calculating heart gets.']));
    specs.push({ title: ['Leg bord 2 rechts naast bord 1 en geef het stroom.', 'Place board 2 to the right of board 1 and give it power.'], add: k.board(2),
      why: ['Twee draadjes brengen plus en min van bord 1 naar bord 2. De andere draadjes verbinden de rijen van bord 2, net als op bord 1. Zo hebben de borden dezelfde plus en min. Dat moet, want alleen dan betekent een seintje op beide borden hetzelfde.', 'Two wires bring plus and minus from board 1 to board 2. The other wires join the rails of board 2, just like on board 1. That way the boards share the same plus and minus. That is needed, because only then does a signal mean the same on both.'],
      without: ['Zonder deze draadjes heeft bord 2 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 2 has no power, or only on part of its rails.'] });
    const U5 = k.chip('74HC161', 2, 'U5', 2), U6 = k.chip('74HC161', 12, 'U6', 2), U7 = k.chip('74HC14', 23, 'U7', 2);
    specs.push({ title: ['Druk de drie [[blokjes|chip]] in, inkepingen naar rij 1. De twee 74HC161 worden samen het geheugen. De 74HC14 maakt van een druk op de knop één nette tik.', 'Press in the three [[blocks|chip]], notches towards row 1. The two 74HC161 together become the memory. The 74HC14 turns a press of the button into one clean tick.'], add: [U5, U6, U7],
      why: ['Elke 74HC161 onthoudt vier lampjes. Samen zijn dat er acht: een getal tot 255. Ze staan nog los op het bord. In de volgende stappen krijgen ze stroom, een tik en een getal om te onthouden.', 'Each 74HC161 remembers four lights. Together that makes eight: a number up to 255. They still stand alone on the board. In the next steps they get power, a tick and a number to remember.'],
      without: ['Zonder geheugen vergeet de rekenmachine elk antwoord zodra je B verandert.', 'Without memory the calculator forgets every answer as soon as you change B.'] });
    specs.push({ title: ['Geef de drie blokjes stroom. Het schijfje van 100 nF bij elk blokje houdt de stroom rustig.', 'Power the three blocks. The 100 nF disc next to each block keeps the power steady.'], add: [...k.supply('U5'), ...k.supply('U6'), ...k.supply('U7')],
      why: ['Een geheugen schrikt van kleine stroomschokjes. Het schijfje vangt ze op, vlak bij het blokje. Schakelen er veel uitgangen tegelijk, dan levert het schijfje heel even de extra stroom. Daarna loopt het vanzelf weer vol.', 'A memory is startled by tiny power hiccups. The disc catches them, right next to the block. When many outputs switch at once, the disc briefly supplies the extra current. After that it fills up again by itself.'],
      without: ['Zonder stroom doet een blokje niets. Zonder schijfje kan het geheugen af en toe zomaar een getal verliezen.', 'Without power a block does nothing. Without the disc the memory can lose a number now and then.'] });
    const E = k.button(32, 'E', 2), node = onBoard(2, 'e32');
    P.name('Enode', node, onBoard(2, 'f32'));
    specs.push({ title: ['De knop =. Hij zit over de gleuf. Een stroomrem van 100k houdt hem hoog, het schijfje dempt het natrillen.', 'The = button. It sits across the gap. A 100k brake keeps it high, the disc damps the bouncing.'],
      add: [name(E, ['Knop =', 'Button =']), R(P.hole('Enode'), P.railBy(node, '+'), 100000), CAP(P.hole(onBoard(2, 'f32')), P.railBy(onBoard(2, 'f32'), '-'), 0.1), W(P.hole(onBoard(2, 'e34')), P.railBy(onBoard(2, 'e34'), '-')), k.wire('Enode', 'U7.1')],
      why: ['Het metaal in een knop trilt even na. Het schijfje en de 74HC14 maken daar één nette tik van, anders telt het geheugen soms twee keer. Hoe je ook drukt, kort of lang, er komt precies één tik uit. Eén druk op = is dus één som.', 'The metal in a button bounces for a moment. The disc and the 74HC14 turn that into one clean tick, otherwise the memory sometimes counts twice. However you press, short or long, exactly one tick comes out. So one press on = is one sum.'],
      without: ['Zonder stroomrem zweeft de ingang. Zonder schijfje telt één druk soms dubbel.', 'Without the brake the input floats. Without the disc one press sometimes counts twice.'] });
    const Wb = k.button(37, 'W', 2), wnode = onBoard(2, 'e37');
    P.name('Wnode', wnode, onBoard(2, 'f37'));
    const pull = R(P.hole('Wnode'), P.railBy(wnode, '+'), 10000);
    specs.push({ title: ['De knop Wis. Een stroomrem van 10k houdt hem hoog. Drukken maakt het geheugen 0.', 'The Clear button. A 10k brake keeps it high. Pressing it makes the memory 0.'],
      add: [name(Wb, ['Knop Wis', 'Clear button']), pull, W(P.hole(onBoard(2, 'e39')), P.railBy(onBoard(2, 'e39'), '-')), k.wire('Wnode', 'U5.1'), k.wire('Wnode', 'U6.1')],
      why: ['Pootje 1 van de 74HC161 wist het geheugen zolang het laag is. De knop trekt het naar min. Alle acht lampjes gaan dan tegelijk uit en je begint weer bij 0. Net als de C op een gewone rekenmachine.', 'Pin 1 of the 74HC161 clears the memory while it is low. The button pulls it to minus. All eight lights then go off at once and you start again at 0. Just like the C on an ordinary calculator.'],
      without: ['Zonder deze knop kun je niet opnieuw beginnen. Na het aanzetten staat er dan een willekeurig getal.', 'Without this button you cannot start over. After switching on there is a random number.'] });
    const loads = k.ties(['U5.9', 'U6.9'], '-');
    specs.push({ title: ['Zet het geheugen op laden: pootje 9 naar min. Pootjes 7 en 10 ook naar min, dan telt het niet zelf.', 'Set the memory to load: pin 9 to minus. Pins 7 and 10 to minus as well, so it does not count by itself.'], add: [...loads, ...k.ties(['U5.7', 'U5.10', 'U6.7', 'U6.10'], '-')],
      why: ['Bij elke tik neemt het geheugen nu het getal over dat op pootje 3 tot en met 6 staat. Dat wordt de uitkomst van het rekenhart. Eigenlijk is dit blokje een teller. Door 9 op min te zetten, gebruik je het als geheugen: laden in plaats van tellen.', 'At every tick the memory now copies the number on pins 3 to 6. That will be the result of the calculating heart. This block is really a counter. By putting 9 on minus you use it as memory: loading instead of counting.'],
      without: ['Zweeft pootje 9, dan weet het geheugen niet of het moet laden of tellen.', 'If pin 9 floats, the memory does not know whether to load or to count.'] });
    const spare14 = k.ties(['U7.3', 'U7.5', 'U7.9', 'U7.11', 'U7.13'], '-');
    specs.push({ title: ['Vijf ingangen van de 74HC14 gebruik je nog niet. Zet ze op min.', 'You do not use five inputs of the 74HC14 yet. Put them on minus.'], add: spare14,
      why: ['Een ingang die nergens aan zit, reageert op je hand in de buurt. Op min houdt hij zich rustig. Je kunt dit zelf niet zien, maar het spaart je straks veel zoeken naar een fout die er dan weer wel en dan weer niet is.', 'An input that is not connected reacts to your hand nearby. On minus it stays calm. You cannot see this, but it saves you a lot of searching later for a fault that comes and goes.'],
      without: ['Dan kan het blokje warm worden of rare dingen doen.', 'Then the block can get warm or behave strangely.'] });
    const ticks = [k.wire('U7.2', 'U5.2', 'purple'), k.wire('U7.2', 'U6.2', 'purple')];
    specs.push({ title: ['= geeft het geheugen de tik: van pootje 2 van de 74HC14 naar pootje 2 van elke 74HC161.', '= gives the memory its tick: from pin 2 of the 74HC14 to pin 2 of each 74HC161.'], add: ticks,
      why: ['Druk je op =, dan gaat de klok van het geheugen van 0 naar 1. Precies dan neemt het de uitkomst over. Daarna verandert er niets tot de volgende druk, ook al rekent het rekenhart meteen verder met het nieuwe getal.', 'When you press =, the clock of the memory goes from 0 to 1. Exactly then it copies the result. After that nothing changes until the next press, even though the calculating heart goes straight on with the new number.'],
      without: ['Zonder tik neemt het geheugen nooit iets over.', 'Without a tick the memory never copies anything.'] });
    const S = ['U2.4', 'U2.1', 'U2.13', 'U2.10', 'U4.4', 'U4.1', 'U4.13', 'U4.10'], D = ['U5.3', 'U5.4', 'U5.5', 'U5.6', 'U6.3', 'U6.4', 'U6.5', 'U6.6'];
    const A = ['U2.5', 'U2.3', 'U2.14', 'U2.12', 'U4.5', 'U4.3', 'U4.14', 'U4.12'], Q = memory;
    const toD = S.map((s, i) => name(k.wire(s, D[i], 'green'), ['Uitkomst ' + (1 << i), 'Result ' + (1 << i)]));
    const toA = Q.map((q, i) => name(k.wire(q, A[i], 'orange'), ['Geheugen ' + (1 << i), 'Memory ' + (1 << i)]));
    for (const [h, part, why] of [
      [['Lange draadjes van de uitkomst naar het geheugen, voor 1 tot en met 8.', 'Long wires from the result to the memory, for 1 to 8.'], toD.slice(0, 4), ['De uitkomst van het rekenhart moet bij het geheugen komen, anders kan het niets bewaren. Het antwoord staat nu klaar voor de deur. Het gaat pas naar binnen als je op = drukt. Dit is de kleine helft van het getal.', 'The result of the calculating heart must reach the memory, otherwise it has nothing to keep. The answer is now waiting at the door. It only goes in when you press =. This is the small half of the number.']],
      [['En voor 16 tot en met 128.', 'And for 16 to 128.'], toD.slice(4), ['Dit is de tweede helft van het getal. Het tweede blokje bewaart die. Bij dezelfde tik nemen beide blokjes hun helft over. Daardoor zie je nooit een getal dat half oud en half nieuw is.', 'This is the second half of the number. The second block keeps it. At the same tick both blocks take over their half. That way you never see a number that is half old and half new.']],
      [['Van het geheugen terug naar de plek van getal A, voor 1 tot en met 8.', 'From the memory back to where number A was, for 1 to 8.'], toA.slice(0, 4), ['Zo rekent het rekenhart steeds verder met wat in het geheugen staat. Het geheugen is nu getal A. Staat er 5 in het geheugen en is B 3, dan ligt 8 al klaar. Na een druk op = ligt 11 klaar.', 'This way the heart keeps calculating with what is in the memory. The memory is now number A. If the memory holds 5 and B is 3, then 8 is already waiting. After pressing =, the next one waiting is 11.']],
      [['En voor 16 tot en met 128.', 'And for 16 to 128.'], toA.slice(4), ['De tweede helft van het geheugen gaat naar de tweede opteller. Nu is de kring rond: van rekenhart naar geheugen en weer terug. Elke druk op = gaat er één keer rond.', 'The second half of the memory goes to the second adder. Now the circle is complete: from calculating heart to memory and back again. Each press on = goes round once.']],
    ] as [Words, Part[], Words][]) specs.push({ title: h, add: part, why, without: ['Mist er één, dan klopt dat lampje niet. Het antwoord is dan precies zoveel te groot of te klein.', 'If one is missing, that light is wrong. The answer is then too big or too small by exactly that amount.'] });
    const lamps = Q.map((q, i) => k.lamp(q, 'R' + (i + 1), String(1 << i), 'red'));
    specs.push({ title: ['Rode lampjes laten zien wat in het geheugen staat: 1 tot en met 8.', 'Red lights show what is in the memory: 1 to 8.'], add: lamps.slice(0, 4).flat(),
      why: ['Elk lampje krijgt zijn eigen stroomrem van 1k, net als bij Rekenen tot 255. Zo zie je twee dingen naast elkaar: groen is wat eruit zou komen, rood is wat de machine onthoudt.', 'Each light gets its own 1k brake, just like in Calculating up to 255. That way you see two things side by side: green is what would come out, red is what the machine remembers.'],
      without: ['Dan zie je niet wat de rekenmachine onthoudt.', 'Then you cannot see what the calculator remembers.'] });
    specs.push({ title: ['En 16 tot en met 128.', 'And 16 to 128.'], add: lamps.slice(4).flat(),
      why: ['Tel de waarden op van de lampjes die branden. Dat is het getal in het geheugen. Druk op = en kijk: de rode lampjes nemen over wat de groene lieten zien. Meteen daarna springen de groene weer verder.', 'Add up the values of the lights that are on. That is the number in the memory. Press = and watch: the red lights take over what the green ones showed. Right after that the green ones move on again.'],
      without: ['Dan zie je alleen de kleine helft van het getal.', 'Then you only see the small half of the number.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1: rood op plus, zwart op min. Druk één keer op Wis.', 'Connect the power to board 1: red to plus, black to minus. Press Clear once.'], add: [PWR('L')],
      why: ['Na het aanzetten staat er een willekeurig getal in het geheugen. Wis maakt er 0 van. Kies daarna B en druk een paar keer op =. Bij B = 5 zie je 5, 10, 15 en zo verder: je telt in sprongen.', 'After switching on there is a random number in the memory. Clear makes it 0. Then choose B and press = a few times. With B = 5 you see 5, 10, 15 and so on: you count in jumps.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    replaced.push(...ticks, ...loads, ...spare14, pull);
    finish(telmachine(), specs, 2);
  }

  /* ----- Les: Keer met de tikker ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(replaced,
      ['Je telmachine van de vorige les. Haal deze negen draadjes en de stroomrem van 10k van bord 2.', 'Your adding machine from the previous lesson. Remove these nine wires and the 10k brake from board 2.'],
      ['Het geheugen krijgt zijn tik straks van de tikker, niet meer van =. Laden en Wis komen voortaan van nieuwe poortwachters. De vrije ingangen van de 74HC14 krijgen een taak. Het bouwen gaat zo in twee keer: eerst ruimte maken, dan het nieuwe deel erin.', 'From now on the memory gets its tick from the ticker, not from =. Loading and clearing will come from new gatekeepers. The free inputs of the 74HC14 get a job. So you build in two rounds: first make room, then put in the new part.'],
      ['Blijft er een zitten, dan duwen een draadje en een poortwachter tegen elkaar in. Dan wordt een blokje warm en klopt het antwoord niet.', 'If one stays in, a wire and a gatekeeper push against each other. Then a block gets warm and the answer is wrong.']));
    const tk = k.ticker('U8', 43, 2, 100), b3 = k.board(3);
    const U15 = k.chip('74HC193', 1, 'U15', 3), U16 = k.chip('74HC193', 12, 'U16', 3), U10 = k.chip('74HC74', 23, 'U10', 3);
    const gates = [k.chip('74HC00', 31, 'U11', 3), k.chip('74HC08', 39, 'U12', 3), k.chip('74HC08', 47, 'U13', 3), k.chip('74HC32', 55, 'U14', 3)];
    /* Het draadje Keer heeft plus en min op zijn eigen rij nodig. Daarom krijgt het zijn gaatjes vóór de rest. */
    const keer: Wire = name({ t: 'wire', from: P.hole('U14.12'), toggle: 'H', hi: onBoard(3, 'R+'), lo: onBoard(3, 'R-') }, ['Draadje Keer', 'Multiply wire']);
    P.take([keer]);
    P.name('T', 'U8.3', 'U5.2');
    P.name('H', 'U14.12');
    specs.push({ title: ['Zet de tikker neer: een NE555 met een [[emmertje|condensator]] van 100 µF, net als in de les De tikker.', 'Put down the ticker: an NE555 with a 100 µF [[bucket|condensator]], just like in the lesson The ticker.'], add: [tk.chip, ...tk.parts],
      why: ['De tikker geeft het geheugen straks zijn tikken, steeds opnieuw, ongeveer elke anderhalve seconde. Zo hoef jij niet steeds op = te drukken. Eén druk op = is straks genoeg voor een hele keersom. De machine zet daarna zelf de stappen, zo vaak als nodig is.', 'The ticker will give the memory its ticks, again and again, about every one and a half seconds. That way you do not have to keep pressing =. One press on = will be enough for a whole multiplication. After that the machine takes the steps itself, as often as needed.'],
      without: ['Zonder tikker krijgt het geheugen geen tik meer en verandert er na = niets.', 'Without the ticker the memory gets no more ticks, and nothing changes after =.'] });
    specs.push({ title: ['Een geel lampje T knippert mee met de tikker.', 'A yellow light T blinks along with the ticker.'], add: k.lamp('T', 'tik', 'T', 'yellow'),
      why: ['Zo zie je wanneer de tikker tikt. Precies als het lampje aangaat, zet de machine een stap. Bij 4 keer 6 zie je het steeds opnieuw oplichten terwijl het geheugen groeit: 6, 12, 18, 24. Elke keer is één stap.', 'This way you see when the ticker ticks. Exactly when the light comes on, the machine takes a step. With 4 times 6 you see it light up again and again while the memory grows: 6, 12, 18, 24. Each flash is one step.'],
      without: ['Zonder lampje werkt de machine ook, maar dan zie je niet wanneer hij een stap zet.', 'Without the light the machine still works, but you cannot see when it takes a step.'] });
    specs.push({ title: ['De tikker geeft het geheugen zijn tik: van pootje 3 van de NE555 naar pootje 2 van elke 74HC161.', 'The ticker gives the memory its tick: from pin 3 of the NE555 to pin 2 of each 74HC161.'], add: [k.wire('T', 'U5.2', 'purple'), k.wire('T', 'U6.2', 'purple')],
      why: ['Bij elke tik kan het geheugen nu de uitkomst overnemen. Of het dat ook doet, beslissen straks de poortwachters. Zolang er niets te doen is, laten ze de tikken gewoon voorbijgaan. Het getal in het geheugen blijft dan staan.', 'At every tick the memory can now copy the result. Whether it actually does, the gatekeepers will decide. As long as there is nothing to do, they simply let the ticks go by. The number in the memory then stays.'],
      without: ['Dan krijgt het geheugen nooit een tik, en blijft het getal staan.', 'Then the memory never gets a tick, and the number stays the same.'] });
    specs.push({ title: ['Leg bord 3 rechts naast bord 2 en geef het stroom.', 'Place board 3 to the right of board 2 and give it power.'], add: b3,
      why: ['Net als bij bord 2: twee draadjes brengen plus en min, de andere verbinden de rijen. Dit bord krijgt de besturing: de blokjes die zelf niet rekenen, maar bepalen wanneer de andere iets doen.', 'Just like board 2: two wires bring plus and minus, the others join the rails. This board gets the control: the blocks that do not calculate themselves, but decide when the others do something.'],
      without: ['Zonder deze draadjes heeft bord 3 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 3 has no power, or only on part of its rails.'] });
    specs.push({ title: ['Druk drie blokjes in op bord 3, inkepingen naar rij 1. De twee 74HC193 worden samen de teller K. De 74HC74 heeft twee geheugenvakjes: START en BEZIG.', 'Press three blocks into board 3, notches towards row 1. The two 74HC193 together become counter K. The 74HC74 has two memory boxes: START and BUSY.'], add: [U15, U16, U10],
      why: ['De teller houdt bij hoe vaak B er nog bij moet. De twee vakjes onthouden of je net op = hebt gedrukt en of de machine bezig is. Bij 4 keer 6 begint de teller op 4 en gaat hij terug naar 0. Daarna weet de machine dat hij klaar is.', 'The counter keeps track of how many more times B must be added. The two boxes remember whether you just pressed = and whether the machine is busy. With 4 times 6 the counter starts at 4 and goes back to 0. Then the machine knows it is done.'],
      without: ['Zonder teller weet de machine niet wanneer hij moet stoppen.', 'Without a counter the machine does not know when to stop.'] });
    specs.push({ title: ['Nog vier blokjes met [[poortwachters|poort]]: een 74HC00 (NEN), twee 74HC08 (EN) en een 74HC32 (OF).', 'Four more blocks with [[gatekeepers|poort]]: a 74HC00 (NAND), two 74HC08 (AND) and a 74HC32 (OR).'], add: gates,
      why: ['Samen zijn ze de besturing. Ze kijken naar de knoppen, de tikker en de teller, en zeggen tegen het geheugen wanneer het moet laden of 0 moet worden. Zo’n besturing zit in elke computer. Hij rekent niet, maar zegt steeds wie er aan de beurt is.', 'Together they are the control. They look at the buttons, the ticker and the counter, and tell the memory when to load or become 0. Every computer has a control like this. It does not calculate, it keeps saying whose turn it is.'],
      without: ['Zonder besturing doet het geheugen bij elke tik iets, ook als je niets wilt uitrekenen.', 'Without control the memory does something at every tick, even when you do not want to calculate anything.'] });
    specs.push({ title: ['Geef de teller en de geheugenvakjes stroom, elk blokje met een schijfje van 100 nF.', 'Power the counter and the memory boxes, each block with a 100 nF disc.'], add: [...k.supply('U15'), ...k.supply('U16'), ...k.supply('U10')],
      why: ['Een teller schrikt van stroomschokjes, net als het geheugen. Het schijfje vangt ze op. Je kunt nu nog niet zien of ze werken. Wordt straks een blokje warm, haal de voeding er dan af en kijk je draadjes na.', 'A counter is startled by power hiccups, just like the memory. The disc catches them. You cannot see yet whether they work. Later, if a block gets warm, disconnect the power and check your wires.'],
      without: ['Zonder stroom doen de blokjes niets. Zonder schijfje telt de teller soms een stap te veel.', 'Without power the blocks do nothing. Without the disc the counter sometimes counts one step too many.'] });
    specs.push({ title: ['Geef ook de vier blokjes met poortwachters stroom, elk met een schijfje.', 'Power the four blocks with gatekeepers too, each with a disc.'], add: gates.flatMap((c) => k.supply(c.id)),
      why: ['Elk blokje heeft zijn eigen plus en min nodig. Het schijfje hoort er vlak naast. Bij snelle seintjes telt elke centimeter draad mee. Daarom zit het schijfje bij elk blokje apart, en niet één keer op het bord.', 'Every block needs its own plus and minus. The disc belongs right next to it. With fast signals every centimetre of wire counts. That is why each block has its own disc, and not just one for the board.'],
      without: ['Een blokje zonder stroom geeft op elke uitgang onzin.', 'A block without power gives nonsense on every output.'] });
    specs.push({ title: ['Zet de teller klaar. Pootje 5 van de eerste 74HC193 naar plus, pootje 14 van allebei naar min. Twee draadjes verbinden de eerste teller met zijn buurman.', 'Get the counter ready. Pin 5 of the first 74HC193 to plus, pin 14 of both to minus. Two wires connect the first counter to its neighbour.'],
      add: [...keep([k.tie('U15.5', '+'), ...k.ties(['U15.14', 'U16.14'], '-')]), k.wire('U15.13', 'U16.4'), k.wire('U15.12', 'U16.5')],
      why: ['Pootje 5 telt omhoog; dat gebruik je in deze les nog niet. Pootje 14 zou de teller wissen. Gaat de eerste teller van 0 naar 15, dan telt de tweede er 1 af: samen tellen ze tot 255.', 'Pin 5 counts up; this lesson does not use that yet. Pin 14 would clear the counter. When the first counter goes from 0 to 15, the second takes 1 off: together they count to 255.'],
      without: ['Zweeft pootje 14, dan wist de teller zichzelf af en toe. Zonder de twee draadjes telt alleen de kleine helft.', 'If pin 14 floats, the counter clears itself now and then. Without the two wires only the small half counts.'] });
    const into = ['U15.15', 'U15.1', 'U15.10', 'U15.9', 'U16.15', 'U16.1', 'U16.10', 'U16.9'], outs = ['U15.3', 'U15.2', 'U15.6', 'U15.7', 'U16.3', 'U16.2', 'U16.6', 'U16.7'];
    const toK = memory.map((q, i) => name(k.wire(q, into[i], 'yellow'), ['Teller ' + (1 << i), 'Counter ' + (1 << i)]));
    const wrongCount: Words = ['Mist er één, dan telt de teller vanaf een verkeerd getal. Dan komt B er te vaak of te weinig bij.', 'If one is missing, the counter starts from the wrong number. Then B is added too often or too rarely.'];
    specs.push({ title: ['Lange draadjes van het geheugen naar de teller, voor 1 tot en met 8.', 'Long wires from the memory to the counter, for 1 to 8.'], add: toK.slice(0, 4),
      why: ['Zo kan de teller het getal uit het geheugen overnemen: zo vaak moet B erbij. Dit gebeurt vanzelf zolang de machine stilstaat. Druk je op =, dan ligt het startgetal van de teller al klaar.', 'This way the counter can take over the number from the memory: that is how many times B must be added. This happens by itself while the machine stands still. When you press =, the starting number of the counter is already there.'], without: wrongCount });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: toK.slice(4),
      why: ['De tweede teller krijgt de grote helft van het getal. Samen lopen ze tot 255. Zo kan de machine ook iets als 100 keer 2 aan, al duurt dat wel een paar minuten.', 'The second counter gets the big half of the number. Together they go up to 255. So the machine can also handle something like 100 times 2, though that takes a few minutes.'], without: wrongCount });
    const counted = outs.map((q, i) => k.lamp(q, 'K' + (i + 1), String(1 << i), 'yellow'));
    specs.push({ title: ['Gele lampjes laten de teller K zien: 1 tot en met 8.', 'Yellow lights show counter K: 1 to 8.'], add: counted.slice(0, 4).flat(),
      why: ['Zo zie je hoe vaak B er nog bij moet. Bij elke tik wordt het getal 1 kleiner. Staat er niets meer aan, dan is de machine zo goed als klaar. Zo kun je de machine volgen terwijl hij rekent.', 'This way you see how many more times B must be added. At every tick the number gets 1 smaller. When nothing is on any more, the machine is nearly done. That way you can follow the machine while it calculates.'],
      without: ['Dan rekent de machine wel, maar zie je niet hoe ver hij is.', 'Then the machine still calculates, but you cannot see how far along it is.'] });
    specs.push({ title: ['En 16 tot en met 128.', 'And 16 to 128.'], add: counted.slice(4).flat(),
      why: ['Tel de waarden op van de gele lampjes die branden. Dat is de stand van de teller. Bij kleine sommen blijven deze lampjes uit. Ze gaan pas aan als de teller op 16 of hoger staat.', 'Add up the values of the yellow lights that are on. That is the count. With small sums these lights stay off. They only come on when the counter is at 16 or higher.'],
      without: ['Dan zie je alleen de kleine helft van de teller.', 'Then you only see the small half of the counter.'] });
    specs.push({ title: ['Het draadje Keer. Steek het andere eind in min voor plus en min, of in plus voor keer.', 'The Multiply wire. Put the other end in minus for plus and minus, or in plus for times.'], add: [keer],
      why: ['Met Keer op 0 doet = één keer + B of − B, net als in de telmachine. Met Keer op 1 telt = getal B zo vaak op als het getal in het geheugen. Staat er 4 in het geheugen en is B 6, dan geeft Keer dus 24. Zonder Keer krijg je 10. Het draadje kiest welke som het wordt.', 'With Multiply on 0, = does + B or − B once, just like the adding machine. With Multiply on 1, = adds number B as many times as the number in the memory. If the memory holds 4 and B is 6, Multiply gives 24. Without Multiply you get 10. The wire chooses which sum it is.'],
      without: ['Zweeft het draadje, dan weet de machine niet of hij moet optellen of keer moet doen.', 'If the wire floats, the machine does not know whether to add or to multiply.'] });
    specs.push({ title: ['Vier ingangen van de 74HC14 krijgen een taak: =, de tikker, Keer en Aftrekken.', 'Four inputs of the 74HC14 get a job: =, the ticker, Multiply and Subtract.'], add: [k.wire('U7.2', 'U7.3'), k.wire('T', 'U7.5', 'purple'), k.wire('H', 'U7.9'), k.wire('M', 'U7.11')],
      why: ['Elke ingang van de 74HC14 geeft het omgekeerde terug (NIET). De besturing heeft vaak juist het omgekeerde nodig, zoals: Aftrekken staat uit. Zo heeft de besturing van elk van deze seintjes beide versies: gewoon en omgekeerd. Dat scheelt extra blokjes.', 'Each input of the 74HC14 gives back the opposite (NOT). The control often needs exactly the opposite, like: Subtract is off. That way the control has both versions of each of these signals: plain and turned around. That saves extra blocks.'],
      without: ['Dan zweven die ingangen, en krijgen de poortwachters onzin binnen.', 'Then those inputs float, and the gatekeepers get nonsense.'] });
    specs.push({ title: ['De geheugenvakjes START en BEZIG. Pootje 1 naar plus en pootje 2 naar min. Daarna de draadjes van de tikker, van = en van START naar BEZIG.', 'The memory boxes START and BUSY. Pin 1 to plus and pin 2 to minus. Then the wires from the ticker, from = and from START to BUSY.'],
      add: [k.tie('U10.1', '+'), k.tie('U10.2', '-'), k.wire('U7.6', 'U10.3'), k.wire('U7.4', 'U10.4'), k.wire('U7.4', 'U10.10'), k.wire('U10.5', 'U10.12')],
      why: ['Druk je op =, dan worden beide vakjes 1. START gaat weer uit als de tikker laag wordt. BEZIG blijft aan zolang er nog gerekend moet worden. Zo onthoudt de machine zelf dat hij aan het werk is.', 'When you press =, both boxes become 1. START goes off again when the ticker goes low. BUSY stays on as long as there is calculating left to do. That way the machine remembers by itself that it is working.'],
      without: ['Zonder deze draadjes weet de machine niet dat je op = hebt gedrukt.', 'Without these wires the machine does not know that you pressed =.'] });
    specs.push({ title: ['De 74HC00 (NEN) krijgt drie poortwachters: LADEN, AFTELLEN en WIS. De vierde gebruik je nog niet: zet zijn ingangen op min.', 'The 74HC00 (NAND) gets three gatekeepers: LOAD, COUNT DOWN and CLEAR. You do not use the fourth yet: put its inputs on minus.'],
      add: [k.wire('U10.9', 'U11.1'), k.wire('U10.6', 'U11.2'), k.wire('U7.6', 'U11.4'), k.wire('U12.8', 'U11.5'), k.wire('U13.3', 'U11.12'), k.wire('U12.3', 'U11.13'), ...keep(k.ties(['U11.9', 'U11.10'], '-'))],
      why: ['LADEN zegt: de machine is bezig en START is voorbij. Alleen dan neemt het geheugen bij een tik de uitkomst over. AFTELLEN laat de teller bij elke tik 1 aftellen, maar alleen bij Keer. WIS maakt het geheugen 0 als je bij Keer de knop = loslaat.', 'LOAD says: the machine is busy and START is over. Only then does the memory copy the result at a tick. COUNT DOWN makes the counter go down by 1 at every tick, but only with Multiply. CLEAR makes the memory 0 when you release = with Multiply.'],
      without: ['Mist er een draadje, dan laadt het geheugen op het verkeerde moment, of telt de teller niet af.', 'If a wire is missing, the memory loads at the wrong moment, or the counter does not count down.'] });
    specs.push({ title: ['Waar de 74HC00 naartoe gaat: LADEN naar pootje 9 van het geheugen en naar de 74HC14, AFTELLEN naar de teller. Het vakje BEZIG gaat naar pootje 11 van de teller.', 'Where the 74HC00 goes: LOAD to pin 9 of the memory and to the 74HC14, COUNT DOWN to the counter. The BUSY box goes to pin 11 of the counter.'],
      add: [k.wire('U11.3', 'U5.9'), k.wire('U11.3', 'U6.9'), k.wire('U11.3', 'U7.13'), k.wire('U11.6', 'U15.4'), ...keep([k.wire('U10.9', 'U15.11'), k.wire('U10.9', 'U16.11')])],
      why: ['Zolang de machine niet bezig is, neemt de teller steeds het getal uit het geheugen over. Begint hij, dan houdt de teller dat getal vast en telt het af. De 74HC14 maakt van LADEN het omgekeerde: GA.', 'As long as the machine is not busy, the counter keeps copying the number from the memory. When it starts, the counter holds on to that number and counts it down. The 74HC14 turns LOAD into its opposite: GO.'],
      without: ['Zonder deze draadjes neemt het geheugen nooit iets over, of telt de teller vanaf een verkeerd getal.', 'Without these wires the memory never copies anything, or the counter starts from the wrong number.'] });
    const via = P.spare('Wnode');
    specs.push({ title: ['WIS naar de knop Wis: een stroomrem van 1k naast de knop, en een lang draadje naar pootje 11 van de 74HC00.', 'CLEAR to the Clear button: a 1k brake next to the button, and a long wire to pin 11 of the 74HC00.'],
      add: [name(R(P.hole('Wnode'), P.hole(via), 1000), ['Wis', 'Clear']), k.wire(via, 'U11.11')],
      why: ['Nu kan het geheugen op twee manieren 0 worden: als je op Wis drukt, en als WIS laag wordt. De stroomrem zorgt dat de knop wint als je drukt. Zo begint elke keersom netjes bij nul.', 'Now the memory can become 0 in two ways: when you press Clear, and when CLEAR goes low. The brake makes sure the button wins when you press it. That way every multiplication starts neatly at zero.'],
      without: ['Zonder stroomrem duwen de knop en de poortwachter tegen elkaar in. Zonder draadje begint keer niet bij 0.', 'Without the brake the button and the gatekeeper push against each other. Without the wire, multiplying does not start at 0.'] });
    specs.push({ title: ['De eerste 74HC08 (EN): KEER en GA KEER. Twee poortwachters gebruik je nog niet: hun ingangen naar min.', 'The first 74HC08 (AND): MULTIPLY and GO MULTIPLY. You do not use two gatekeepers yet: their inputs to minus.'],
      add: [k.wire('H', 'U12.1'), k.wire('U7.10', 'U12.2'), k.wire('U7.12', 'U12.9'), k.wire('U12.3', 'U12.10'), ...keep(k.ties(['U12.4', 'U12.5', 'U12.12', 'U12.13'], '-'))],
      why: ['KEER zegt: Keer staat aan en Aftrekken staat uit. GA KEER zegt: de machine is bezig én het is keer. Alleen dan telt de teller af. Bij gewoon plus of min blijft de teller met rust.', 'MULTIPLY says: Multiply is on and Subtract is off. GO MULTIPLY says: the machine is busy and it is multiplying. Only then does the counter count down. With plain plus or minus the counter is left alone.'],
      without: ['Dan telt de teller ook af bij plus, of nooit.', 'Then the counter also counts down with plus, or never.'] });
    specs.push({ title: ['De tweede 74HC08 (EN): BEGIN en DOOR. Ook hier twee poortwachters met hun ingangen naar min.', 'The second 74HC08 (AND): BEGIN and GO ON. Here too, two gatekeepers with their inputs to minus.'],
      add: [k.wire('U10.5', 'U13.1'), k.wire('U7.4', 'U13.2'), k.wire('U7.10', 'U13.12'), k.wire('U16.13', 'U13.13'), ...keep(k.ties(['U13.4', 'U13.5', 'U13.9', 'U13.10'], '-'))],
      why: ['BEGIN zegt: START staat aan en je hebt = losgelaten. Dan wordt het geheugen 0. DOOR zegt: de teller is nog niet voorbij 0 en Aftrekken staat uit. Samen regelen ze het begin en het einde van een som.', 'BEGIN says: START is on and you have released =. Then the memory becomes 0. GO ON says: the counter has not gone past 0 and Subtract is off. Together they take care of the start and the end of a sum.'],
      without: ['Zonder BEGIN telt keer verder bij wat er al stond. Zonder DOOR stopt de machine nooit, of meteen.', 'Without BEGIN, multiplying carries on from what was already there. Without GO ON the machine never stops, or stops at once.'] });
    specs.push({ title: ['De 74HC32 (OF): BLIJF en KLOK BEZIG, met twee draadjes naar het vakje BEZIG. De andere twee poortwachters gebruik je nog niet: ingangen naar min.', 'The 74HC32 (OR): STAY and BUSY CLOCK, with two wires to the BUSY box. You do not use the other two gatekeepers yet: inputs to minus.'],
      add: [...keep([k.wire('U13.11', 'U14.9')]), k.wire('U7.8', 'U14.10'), k.wire('T', 'U14.13', 'purple'), k.wire('U14.11', 'U10.11'), k.wire('U14.8', 'U10.13'), ...keep(k.ties(['U14.1', 'U14.2', 'U14.4', 'U14.5'], '-'))],
      why: ['BLIJF is 1 zolang er nog iets te doen is. Wordt hij 0, dan gaat BEZIG meteen uit. KLOK BEZIG geeft BEZIG alleen bij plus en min een tik. Dan neemt BEZIG het vakje START over: na één keer optellen gaat hij uit. Bij Keer blijft BEZIG aan tot de teller op 0 staat.', 'STAY is 1 as long as there is something left to do. When it becomes 0, BUSY switches off at once. BUSY CLOCK only gives BUSY a tick with plus and minus. Then BUSY copies the START box: after adding once, it switches off. With Multiply, BUSY stays on until the counter reaches 0.'],
      without: ['Zonder BLIJF stopt de machine nooit. Zonder KLOK BEZIG stopt plus nooit, of telt hij niets op.', 'Without STAY the machine never stops. Without BUSY CLOCK plus never stops, or adds nothing.'] });
    specs.push({ title: ['Een groen lampje ↻ laat zien dat de machine bezig is.', 'A green light ↻ shows that the machine is busy.'], add: k.lamp('U10.9', 'bezig', '↻', 'green'),
      why: ['Het lampje hangt aan het vakje BEZIG. Gaat het uit, dan is het antwoord klaar. Bij plus en min gaat het maar heel even aan. Bij keer blijft het branden zolang de teller loopt.', 'The light hangs on the BUSY box. When it goes off, the answer is ready. With plus and minus it only comes on briefly. With multiply it stays on for as long as the counter runs.'],
      without: ['Dan weet je niet wanneer de machine klaar is.', 'Then you do not know when the machine is done.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk één keer op Wis.', 'Connect the power to board 1 and press Clear once.'], add: [PWR('L')],
      why: ['Na het aanzetten staan het geheugen en de vakjes op een willekeurige stand. Wis maakt het geheugen 0. Brandt het groene lampje, wacht dan tot het uitgaat. Zet daarna een getal in het geheugen, zet Keer aan, kies B en druk op =. De machine doet de rest zelf.', 'After switching on, the memory and the boxes are in a random state. Clear makes the memory 0. If the green light is on, wait until it goes off. Then put a number in the memory, switch on Multiply, choose B and press =. The machine does the rest by itself.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(keermachine(), specs, 3);
  }

  /* ----- Les: Delen met rest ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry(freed,
      ['Je keermachine van de vorige les. Haal deze twintig draadjes van bord 3.', 'Your multiplying machine from the previous lesson. Remove these twenty wires from board 3.'],
      ['Bijna allemaal zijn het draadjes naar min, op poortwachters die je nog niet gebruikte. Nu krijgen ze een taak. De teller mag voortaan ook optellen en 0 worden. Je bouwt weinig nieuws: bijna alles voor delen zit er al. Dat zie je vaak in computers: oude delen krijgen er een taak bij.', 'Almost all of them are wires to minus, on gatekeepers you did not use yet. Now they get a job. From now on the counter may also count up and become 0. You build little that is new: almost everything for dividing is there already. You often see that in computers: old parts get an extra job.'],
      ['Blijft er een zitten, dan duwt een draadje naar min tegen een poortwachter in. Dan wordt een blokje warm en telt de teller niet.', 'If one stays in, a wire to minus pushes against a gatekeeper. Then a block gets warm and the counter does not count.']));
    const D = 'U12.6';
    specs.push({ title: ['DELEN: een poortwachter in de eerste 74HC08 kijkt of Keer én Aftrekken allebei aan staan.', 'DIVIDE: a gatekeeper in the first 74HC08 checks whether Multiply and Subtract are both on.'], add: [k.wire('H', 'U12.4'), k.wire('M', 'U12.5')],
      why: ['Keer en Aftrekken samen deden in de vorige les niets. Nu betekenen ze samen: delen. Delen is vaak aftrekken, zoals keer vaak optellen is. Zo krijgen twee schakelaars samen vier standen.', 'In the previous lesson Multiply and Subtract together did nothing. Now together they mean: divide. Dividing is subtracting many times, just as multiplying is adding many times. That way two switches together have four settings.'],
      without: ['Zonder DELEN weet de machine niet dat hij moet delen.', 'Without DIVIDE the machine does not know that it should divide.'] });
    specs.push({ title: ['GA DELEN en OPTELLEN: de machine is bezig én deelt. Dan krijgt de teller bij elke tik een tik omhoog.', 'GO DIVIDE and COUNT UP: the machine is busy and dividing. Then the counter gets a tick upwards at every tick.'],
      add: [k.wire('U7.12', 'U13.4'), k.wire(D, 'U13.5'), k.wire('U7.6', 'U11.9'), k.wire('U13.6', 'U11.10'), k.wire('U11.8', 'U15.5')],
      why: ['Bij keer telt de teller af: hoe vaak moet B er nog bij. Bij delen telt hij juist op: hoe vaak paste B er al in. Dat wordt het antwoord. Dezelfde teller doet dus twee verschillende taken.', 'With multiplying the counter counts down: how many more times must B be added. With dividing it counts up: how many times did B already fit. That becomes the answer. So the same counter does two different jobs.'],
      without: ['Zonder deze draadjes blijft de teller bij delen op 0 staan.', 'Without these wires the counter stays at 0 when dividing.'] });
    specs.push({ title: ['TELLER OP 0: bij START en DELEN wordt de teller 0. Een draadje naar pootje 14 van beide 74HC193.', 'COUNTER TO 0: with START and DIVIDE the counter becomes 0. A wire to pin 14 of both 74HC193.'],
      add: [k.wire('U10.5', 'U13.9'), k.wire(D, 'U13.10'), k.wire('U13.8', 'U15.14'), k.wire('U13.8', 'U16.14')],
      why: ['Zo begint het tellen bij 0. Het geheugen blijft juist staan: daar wordt steeds B van afgehaald. Zo weet de machine aan het eind precies hoeveel keer B erin paste, en hoeveel er overbleef.', 'That way counting starts at 0. The memory, on the other hand, stays: B is taken off it again and again. That way the machine knows at the end exactly how many times B fitted, and how much was left over.'],
      without: ['Dan telt de teller verder vanaf het getal dat er al stond.', 'Then the counter carries on from the number that was already there.'] });
    specs.push({ title: ['VASTHOUDEN: de teller neemt het geheugen niet over zolang de machine bezig is, of zolang je deelt.', 'HOLD: the counter does not copy the memory while the machine is busy, or while you divide.'],
      add: [k.wire('U10.9', 'U14.1'), k.wire(D, 'U14.2'), k.wire('U14.3', 'U15.11'), k.wire('U14.3', 'U16.11')],
      why: ['Na het delen staat het antwoord in de teller. VASTHOUDEN zorgt dat het daar blijft staan, ook als de machine klaar is. In het geheugen staat dan wat er overblijft.', 'After dividing, the answer is in the counter. HOLD makes sure it stays there, even when the machine is done. The memory then holds what is left over.'],
      without: ['Dan wordt de teller meteen weer gelijk aan het geheugen en zie je het antwoord niet.', 'Then the counter becomes equal to the memory again at once, and you do not see the answer.'] });
    specs.push({ title: ['PAST NOG: Aftrekken staat aan en het rekenhart hoeft niet te lenen. Samen met DOOR wordt dat het nieuwe BLIJF.', 'STILL FITS: Subtract is on and the calculating heart does not need to borrow. Together with GO ON that becomes the new STAY.'],
      add: [k.wire('M', 'U12.12'), name(k.wire('CY', 'U12.13'), ['Lenen', 'Borrow']), k.wire('U13.11', 'U14.4'), k.wire('U12.11', 'U14.5'), k.wire('U14.6', 'U14.9')],
      why: ['Bij aftrekken is pootje 9 van de tweede 74HC283 1 zolang B nog in het geheugen past. Past B er niet meer in, dan wordt hij 0 en stopt de machine. In het geheugen staat dan wat overblijft: de rest.', 'When subtracting, pin 9 of the second 74HC283 is 1 as long as B still fits in the memory. When B no longer fits, it becomes 0 and the machine stops. The memory then holds what is left over: the remainder.'],
      without: ['Zonder PAST NOG stopt delen meteen. Zonder DOOR stopt keer nooit.', 'Without STILL FITS dividing stops at once. Without GO ON multiplying never stops.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk één keer op Wis.', 'Connect the power to board 1 and press Clear once.'], add: [PWR('L')],
      why: ['Zet daarna eerst een getal in het geheugen met +. Dat getal ga je delen. Bij 17 gedeeld door 5 stopt de teller op 3 en blijft er 2 in het geheugen staan: 3 rest 2. Probeer ook andere getallen.', 'Then first put a number in the memory with +. That is the number you are going to divide. With 17 divided by 5 the counter stops at 3 and 2 stays in the memory: 3 remainder 2. Try other numbers too.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(delen(), specs, 3);
  }

  /* ----- Les: Drie cijfers op een rij ----- */
  {
    const specs: Spec[] = [];
    specs.push(carry([],
      ['Je deelmachine van de vorige les blijft helemaal staan. Je bouwt er drie borden aan vast.', 'Your dividing machine from the previous lesson stays exactly as it is. You add three boards to it.'],
      ['Tot nu toe moest je de waarden van de lampjes optellen om het getal te lezen. Na deze les staat het er gewoon, in cijfers. Vanbinnen rekent de machine nog steeds met enen en nullen. Alleen wat jij ziet wordt anders.', 'Until now you had to add up the values of the lights to read the number. After this lesson it is simply there, in digits. Inside, the machine still calculates with ones and zeros. Only what you see changes.'],
      ['Haal je toch iets weg, dan werkt het rekenen niet meer zoals in de vorige les.', 'If you remove something anyway, calculating no longer works as in the previous lesson.']));
    specs.push({ title: ['Leg bord 4 rechts naast bord 3 en geef het stroom.', 'Place board 4 to the right of board 3 and give it power.'], add: k.board(4),
      why: ['Op bord 4 komt de vertaler van lampjestaal naar gewone cijfers. Op bord 5 en 6 komen de cijfers zelf. De drie borden rekenen niets uit. Ze lezen alleen mee met de machine die je al hebt.', 'Board 4 gets the translator from light language to ordinary digits. Boards 5 and 6 get the digits themselves. These three boards calculate nothing. They only read along with the machine you already have.'],
      without: ['Zonder deze draadjes heeft bord 4 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 4 has no power, or only on part of its rails.'] });
    const fastT = k.ticker('U21', 2, 4, 0.1);
    const U19 = k.chip('74HC74', 12, 'U19', 4), U20 = k.chip('74HC08', 22, 'U20', 4), U17 = k.chip('74HC193', 32, 'U17', 4), U18 = k.chip('74HC193', 43, 'U18', 4);
    P.name('F', 'U21.3');
    specs.push({ title: ['Een snelle tikker: een NE555 met een schijfje van 100 nF in plaats van een emmertje.', 'A fast ticker: an NE555 with a 100 nF disc instead of a bucket.'], add: [fastT.chip, ...fastT.parts],
      why: ['Met een klein schijfje tikt de NE555 honderden keren per seconde. Zo snel dat je het cijfer niet ziet tellen, alleen het antwoord. Bij 255 moet hij 255 keer tikken voordat het antwoord er staat. Dat duurt nog geen halve seconde.', 'With a small disc the NE555 ticks hundreds of times per second. So fast that you do not see the digit counting, only the answer. For 255 it has to tick 255 times before the answer is there. That takes less than half a second.'],
      without: ['Zonder snelle tikker verandert het cijfer nooit.', 'Without the fast ticker the digit never changes.'] });
    specs.push({ title: ['Druk vier blokjes in op bord 4, inkepingen naar rij 1: een 74HC74, een 74HC08 en twee 74HC193. Geef ze stroom, elk met een schijfje.', 'Press four blocks into board 4, notches towards row 1: a 74HC74, a 74HC08 and two 74HC193. Power them, each with a disc.'],
      add: [U19, U20, U17, U18, ...['U19', 'U20', 'U17', 'U18'].flatMap((id) => k.supply(id))],
      why: ['De twee 74HC193 worden de kopie: ze nemen het getal van de teller over en tellen het af. De 74HC74 en de 74HC08 regelen wanneer. Waarom een kopie? Dan mag die naar 0 lopen terwijl het echte getal in de teller gewoon blijft staan.', 'The two 74HC193 become the copy: they take over the number from the counter and count it down. The 74HC74 and the 74HC08 decide when. Why a copy? Then it can run down to 0 while the real number in the counter simply stays where it is.'],
      without: ['Zonder stroom doen de blokjes niets. Zonder schijfje telt de kopie soms een stap te veel.', 'Without power the blocks do nothing. Without the disc the copy sometimes counts one step too many.'] });
    const fromK = ['U15.3', 'U15.2', 'U15.6', 'U15.7', 'U16.3', 'U16.2', 'U16.6', 'U16.7'], copyIn = ['U17.15', 'U17.1', 'U17.10', 'U17.9', 'U18.15', 'U18.1', 'U18.10', 'U18.9'];
    const toCopy = fromK.map((q, i) => name(k.wire(q, copyIn[i], 'yellow'), ['Kopie ' + (1 << i), 'Copy ' + (1 << i)]));
    const copyWhy: Words = ['Mist er één, dan telt de kopie vanaf een verkeerd getal en klopt het cijfer niet.', 'If one is missing, the copy starts from the wrong number and the digit is wrong.'];
    specs.push({ title: ['Lange draadjes van de teller K op bord 3 naar de kopie, voor 1 tot en met 8.', 'Long wires from counter K on board 3 to the copy, for 1 to 8.'], add: toCopy.slice(0, 4),
      why: ['Het schermpje laat de teller zien. Die is gelijk aan het geheugen, en na delen is hij het antwoord. De draadjes lezen alleen. Aan de teller zelf verandert er niets, dus het rekenen gaat gewoon door.', 'The display shows the counter. It is equal to the memory, and after dividing it is the answer. These wires only read. Nothing changes about the counter itself, so the calculating simply goes on.'], without: copyWhy });
    specs.push({ title: ['En voor 16 tot en met 128.', 'And for 16 to 128.'], add: toCopy.slice(4),
      why: ['De tweede 74HC193 krijgt de grote helft van het getal. Samen kunnen ze dus elk getal tot 255 overnemen. Dat gebeurt steeds opnieuw, ook als er niets veranderd is.', 'The second 74HC193 gets the big half of the number. So together they can take over any number up to 255. That happens again and again, even when nothing has changed.'], without: copyWhy });
    P.name('Z', 'U19.5'); P.name('Y', 'U19.9'); P.name('LE', 'U18.13'); P.name('n', 'U20.8');
    specs.push({ title: ['Zet de kopie klaar: pootje 5 naar plus, pootje 14 naar min. De twee blokjes geven elkaar door wanneer ze lenen.', 'Get the copy ready: pin 5 to plus, pin 14 to minus. The two blocks tell each other when they borrow.'],
      add: [...k.ties(['U17.5', 'U18.5'], '+'), ...k.ties(['U17.14', 'U18.14'], '-'), k.wire('U17.13', 'U18.4'), k.wire('Z', 'U17.11'), k.wire('Z', 'U18.11')],
      why: ['De kopie telt alleen af. Zolang het vakje KLAAR (pootje 5 van de 74HC74) 0 is, neemt hij het getal van de teller over. Zodra het tellen begint, laat hij de teller los en loopt hij in zijn eentje naar 0.', 'The copy only counts down. As long as the READY box (pin 5 of the 74HC74) is 0, it takes over the number from the counter. As soon as the counting begins, it lets go of the counter and runs down to 0 on its own.'],
      without: ['Zweeft pootje 14, dan wist de kopie zichzelf af en toe. Zonder het draadje tussen de blokjes telt alleen de kleine helft.', 'If pin 14 floats, the copy clears itself now and then. Without the wire between the blocks only the small half counts.'] });
    specs.push({ title: ['De twee vakjes van de 74HC74: KLAAR en WIS CIJFERS. Pootjes 1, 4, 10 en 13 naar plus. De snelle tikker geeft ze allebei een tik.', 'The two boxes of the 74HC74: READY and CLEAR DIGITS. Pins 1, 4, 10 and 13 to plus. The fast ticker gives both of them a tick.'],
      add: [...k.ties(['U19.1', 'U19.4', 'U19.10', 'U19.13'], '+'), k.wire('F', 'U19.3', 'purple'), k.wire('F', 'U19.11', 'purple'), k.wire('LE', 'U19.2'), k.wire('U19.6', 'U19.12')],
      why: ['KLAAR wordt 0 als de kopie op 0 staat: dan neemt hij een nieuw getal over. Eén tik later wist WIS CIJFERS de cijfers, en daarna begint het tellen opnieuw. Dit rondje herhaalt zich de hele dag door. Verandert de teller, dan staat het nieuwe cijfer er vrijwel meteen.', 'READY becomes 0 when the copy is at 0: then it takes over a new number. One tick later CLEAR DIGITS clears the digits, and after that counting starts again. This round repeats all day long. When the counter changes, the new digit is there almost at once.'],
      without: ['Zonder deze draadjes neemt de kopie nooit een nieuw getal over, en blijft het cijfer staan.', 'Without these wires the copy never takes over a new number, and the digit stays the same.'] });
    specs.push({ title: ['De 74HC08 maakt de teltik: snelle tik én kopie nog niet op 0 én KLAAR én niet WIS CIJFERS. De vierde poortwachter gebruik je niet: ingangen naar min.', 'The 74HC08 makes the counting tick: fast tick and copy not yet at 0 and READY and not CLEAR DIGITS. You do not use the fourth gatekeeper: inputs to minus.'],
      add: [k.wire('F', 'U20.1', 'purple'), k.wire('LE', 'U20.2'), k.wire('Z', 'U20.4'), k.wire('U19.8', 'U20.5'), k.wire('U20.3', 'U20.9'), k.wire('U20.6', 'U20.10'), ...k.ties(['U20.12', 'U20.13'], '-'), k.wire('n', 'U17.4')],
      why: ['Bij elke teltik telt de kopie 1 af. Straks telt dezelfde tik de cijfers 1 op. Als de kopie op 0 staat, staat in de cijfers precies het getal van de teller. De een telt af, de ander telt op, en ze zijn tegelijk klaar.', 'At every counting tick the copy counts down by 1. Soon the same tick will count the digits up by 1. When the copy reaches 0, the digits hold exactly the number of the counter. One counts down, the other counts up, and they finish together.'],
      without: ['Zonder teltik telt niets, en blijven de cijfers leeg.', 'Without the counting tick nothing counts, and the digits stay empty.'] });
    specs.push({ title: ['Leg bord 5 rechts naast bord 4 en geef het stroom. Druk drie 74HC192 in: honderdtallen bij rij 2, tientallen bij rij 22, eenheden bij rij 42.', 'Place board 5 to the right of board 4 and give it power. Press in three 74HC192: hundreds at row 2, tens at row 22, units at row 42.'],
      add: [...k.board(5), k.chip('74HC192', 2, 'U24', 5), k.chip('74HC192', 22, 'U23', 5), k.chip('74HC192', 42, 'U22', 5), ...['U24', 'U23', 'U22'].flatMap((id) => k.supply(id))],
      why: ['Een 74HC192 telt net als een 74HC193, maar na 9 komt weer 0. Dan geeft hij zijn buurman een tik: zo tel je in tientallen, zoals op papier. Drie van die blokjes naast elkaar zijn samen een teller van 000 tot 999. Jij hebt er maar 255 van nodig.', 'A 74HC192 counts just like a 74HC193, but after 9 comes 0 again. Then it gives its neighbour a tick: that is how you count in tens, just like on paper. Three of those blocks side by side make a counter from 000 to 999. You only need it up to 255.'],
      without: ['Zonder deze blokjes zie je het getal alleen in lampjestaal.', 'Without these blocks you only see the number in light language.'] });
    const digit = (id: string): Part[] => [...k.ties([id + '.4', id + '.11'], '+'), ...k.ties([id + '.15', id + '.1', id + '.10', id + '.9'], '-'), k.wire('Y', id + '.14')];
    specs.push({ title: ['Zet de drie tellers klaar: pootjes 4 en 11 naar plus, de pootjes 15, 1, 10 en 9 naar min. WIS CIJFERS (pootje 9 van de 74HC74) naar pootje 14.', 'Get the three counters ready: pins 4 and 11 to plus, pins 15, 1, 10 and 9 to minus. CLEAR DIGITS (pin 9 of the 74HC74) to pin 14.'],
      add: [...digit('U24'), ...digit('U23'), ...digit('U22')],
      why: ['Deze tellers tellen alleen op en laden nooit een getal. Ze beginnen bij 0 zodra WIS CIJFERS 1 is. Na elk rondje staan ze dus eerst weer op 000. Zo tellen ze nooit door op een oud getal.', 'These counters only count up and never load a number. They start at 0 as soon as CLEAR DIGITS is 1. So after every round they first go back to 000. That way they never carry on from an old number.'],
      without: ['Zwevende pootjes laten de tellers zomaar springen.', 'Floating pins make the counters jump around.'] });
    specs.push({ title: ['De teltik naar de eenheden. Elke teller geeft zijn buurman links een tik als hij van 9 naar 0 gaat.', 'The counting tick to the units. Every counter gives its neighbour on the left a tick when it goes from 9 to 0.'],
      add: [k.wire('n', 'U22.5', 'purple'), k.wire('U22.12', 'U23.5'), k.wire('U23.12', 'U24.5')],
      why: ['Na 9 eenheden komt er 1 tiental bij, en na 9 tientallen 1 honderdtal. Precies zoals je telt: 8, 9, 10, 11. Zo hoeft niemand de lampjestaal om te rekenen. Door gewoon mee te tellen ontstaat het getal vanzelf in tientallen.', 'After 9 units one ten is added, and after 9 tens one hundred. Exactly how you count: 8, 9, 10, 11. That way nobody has to convert the light language. By simply counting along, the number appears in tens by itself.'],
      without: ['Zonder deze draadjes tellen de tientallen en honderdtallen niet mee.', 'Without these wires the tens and hundreds do not count along.'] });
    specs.push({ title: ['Leg bord 6 rechts naast bord 5 en geef het stroom. Druk drie 74HC4511 in, op dezelfde rijen als de tellers.', 'Place board 6 to the right of board 5 and give it power. Press in three 74HC4511, on the same rows as the counters.'],
      add: [...k.board(6), k.chip('74HC4511', 2, 'U25', 6), k.chip('74HC4511', 22, 'U26', 6), k.chip('74HC4511', 42, 'U27', 6), ...['U25', 'U26', 'U27'].flatMap((id) => k.supply(id))],
      why: ['Net als in de les Cijfers op een schermpje vertaalt elke 74HC4511 een getal van 0 tot 9 naar de streepjes van een cijfer. Drie vertalers, omdat elk cijfer zijn eigen streepjes heeft. Ze werken los van elkaar en alle drie op hetzelfde moment.', 'Just like in the lesson Digits on a display, each 74HC4511 translates a number from 0 to 9 into the bars of a digit. Three translators, because each digit has its own segments. They work separately, all three at the same time.'],
      without: ['Zonder vertaler weet het schermpje niet welke streepjes aan moeten.', 'Without a translator the display does not know which bars to switch on.'] });
    const dec = (from: string, id: string, le: string): Part[] => [...[3, 2, 6, 7].map((q, i) => k.wire(from + '.' + q, id + '.' + [7, 1, 2, 6][i], 'green')), ...k.ties([id + '.3', id + '.4'], '+'), k.wire(le, id + '.5')];
    specs.push({ title: ['Verbind elke teller met zijn vertaler: vier draadjes van pootje 3, 2, 6 en 7 naar pootje 7, 1, 2 en 6. Pootjes 3 en 4 naar plus. Pootje 5 krijgt VASTHOUDEN: van pootje 13 van de tweede kopie naar de eerste vertaler, en van daar door naar de volgende.', 'Connect every counter to its translator: four wires from pins 3, 2, 6 and 7 to pins 7, 1, 2 and 6. Pins 3 and 4 to plus. Pin 5 gets HOLD: from pin 13 of the second copy to the first translator, and from there on to the next.'],
      add: [...dec('U24', 'U25', 'LE'), ...dec('U23', 'U26', 'U25.5'), ...dec('U22', 'U27', 'U26.5')],
      why: ['Zolang pootje 5 hoog is, houdt de vertaler het oude cijfer vast. Pas als het tellen klaar is, wordt hij laag en neemt hij het nieuwe cijfer over. Zo zie je het tellen niet flikkeren.', 'As long as pin 5 is high, the translator holds on to the old digit. Only when counting is done does it go low and take over the new digit. That way you do not see the counting flicker.'],
      without: ['Zonder pootje 5 zie je de cijfers razendsnel meetellen. Zonder de vier draadjes blijft het cijfer leeg of fout.', 'Without pin 5 you see the digits counting along at lightning speed. Without the four wires the digit stays empty or wrong.'] });
    const SEG_OUT: Record<string, number> = { a: 13, b: 12, c: 11, d: 10, e: 9, f: 15, g: 14 };
    const show = (id: string, row: number, n: string): Part[] => {
      const d = SEG(row, n, 6);
      P.take([d]);
      return [name(d, [['Honderdtallen', 'Tientallen', 'Eenheden'][['N100', 'N10', 'N1'].indexOf(n)], ['Hundreds', 'Tens', 'Units'][['N100', 'N10', 'N1'].indexOf(n)]]),
        R(P.hole(segHole(d, 3)), P.railBy(segHole(d, 3), '-'), 220), ...SEGMENTS.map((sg) => k.wire(id + '.' + SEG_OUT[sg], segHole(d, SEG_PINS[sg]), 'blue'))];
    };
    const shows = [show('U25', 12, 'N100'), show('U26', 32, 'N10'), show('U27', 52, 'N1')];
    for (const [i, part] of shows.entries()) specs.push({
      title: [['Het schermpje van de honderdtallen, over de gleuf. Eén stroomrem van 220 naar min, en zeven draadjes van de vertaler naar de streepjes.', 'Nu het schermpje van de tientallen, op dezelfde manier.', 'En het schermpje van de eenheden.'][i], ['The display for the hundreds, across the gap. One 220 brake to minus, and seven wires from the translator to the bars.', 'Now the display for the tens, in the same way.', 'And the display for the units.'][i]],
      add: part,
      why: [['Lees bord 6 van links naar rechts als je het met de rij j naar boven legt: honderdtallen, tientallen, eenheden. Drie cijfers op een rij. Bij 42 staat hier een 0. Een gewone rekenmachine laat zo’n nul weg, maar daar zijn extra poortwachters voor nodig.', 'Elk streepje krijgt zijn eigen draadje, net als in de les Cijfers op een schermpje. Zeven draadjes, zeven streepjes. Blijft er straks een streepje donker, dan weet je dus meteen welk draadje je moet nakijken.', 'Nu zie je het hele getal tot 255 als gewone cijfers. De lampjes op de andere borden blijven gewoon werken. Vergelijk ze eens: 128 + 64 + 8 naast 200 op het schermpje.'][i], ['Read board 6 from left to right when you lay it with row j at the top: hundreds, tens, units. Three digits in a row. With 42 this one shows a 0. An ordinary calculator hides a zero like that, but that takes extra gatekeepers.', 'Every bar gets its own wire, just like in the lesson Digits on a display. Seven wires, seven segments. If a segment stays dark later, you know at once which wire to check.', 'Now you see the whole number up to 255 as ordinary digits. The lights on the other boards simply keep working. Compare them: 128 + 64 + 8 next to 200 on the display.'][i]],
      without: ['Zonder stroomrem krijgen de streepjes te veel stroom. Mist er een draadje, dan blijft dat streepje uit.', 'Without the brake the bars get too much current. If a wire is missing, that bar stays off.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1 en druk één keer op Wis.', 'Connect the power to board 1 and press Clear once.'], add: [PWR('L')],
      why: ['Na een paar honderdste seconde staat 000 op de schermpjes. Reken iets uit en kijk mee. Verandert het geheugen, dan verandert het cijfer bijna meteen mee. Bij delen lees je hier het antwoord, niet de rest.', 'After a few hundredths of a second the displays show 000. Calculate something and watch. When the memory changes, the digits change almost at once. When dividing you read the answer here, not the remainder.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(cijfers(), specs, 6);
  }

  /* ----- Les: De rekenmachine van 255 ----- */
  {
    const specs: Spec[] = [];
    const wires = all.filter((p) => p.t === 'wire' && (p.toggle === 'M' || p.toggle === 'H'));
    specs.push(carry(wires,
      ['Je machine met drie cijfers van de vorige les. Trek de draadjes Aftrekken (bord 1) en Keer (bord 3) eruit.', 'Your machine with three digits from the previous lesson. Pull out the Subtract wire (board 1) and the Multiply wire (board 3).'],
      ['Voortaan kies je de som met vier knoppen: +, −, × en ÷. Een geheugenvakje onthoudt welke knop je het laatst indrukte, en neemt de plaats van de twee draadjes in. Je hoeft dan niets meer te verzetten.', 'From now on you choose the sum with four buttons: +, −, × and ÷. A memory box remembers which button you pressed last, and takes the place of the two wires. Then you no longer have to move anything.'],
      ['Blijft een draadje zitten, dan duwt het tegen het geheugenvakje in. Dan doet de machine niet wat de knop zegt.', 'If a wire stays in, it pushes against the memory box. Then the machine does not do what the button says.']));
    specs.push({ title: ['Leg bord 7 rechts naast bord 6 en geef het stroom.', 'Place board 7 to the right of board 6 and give it power.'], add: k.board(7),
      why: ['Op bord 7 komen de vier knoppen voor de som. Straks bedien je alles zoals op een gewone rekenmachine: getal kiezen, som kiezen, en dan op =. De getallen kies je nog wel met draadjes.', 'Board 7 gets the four buttons for the sum. Soon you will work it like an ordinary calculator: choose a number, choose the sum, and then press =. You still choose the numbers with wires.'],
      without: ['Zonder deze draadjes heeft bord 7 geen stroom, of maar op een deel van de rijen.', 'Without these wires board 7 has no power, or only on part of its rails.'] });
    const keys: [string, number, Words][] = [['P', 3, ['Knop +', 'Button +']], ['Mi', 10, ['Knop −', 'Button −']], ['X', 17, ['Knop ×', 'Button ×']], ['D', 24, ['Knop ÷', 'Button ÷']]];
    const keyParts = keys.map(([id, row, w]) => {
      const node = onBoard(7, 'e' + row), far = onBoard(7, 'e' + (row + 2));
      const btn = name(k.button(row, id, 7), w);
      P.name(id + 'node', node, onBoard(7, 'f' + row));
      return [btn, R(P.hole(id + 'node'), P.railBy(node, '-'), 10000), W(P.hole(far), P.railBy(far, '+'))];
    });
    specs.push({ title: ['De knoppen + en −, over de gleuf. Elke knop krijgt een stroomrem van 10k naar min, en een draadje naar plus aan de andere kant.', 'The + and − buttons, across the gap. Every button gets a 10k brake to minus, and a wire to plus on the other side.'], add: keyParts.slice(0, 2).flat(),
      why: ['Deze knoppen zijn andersom dan = en Wis: de stroomrem houdt ze laag, en drukken maakt ze hoog. Zo betekent 1: ingedrukt. Voor + en − is dat handig: de poortwachters erachter hoeven dan alleen te kijken wie er een 1 geeft.', 'These buttons work the other way round from = and Clear: the brake keeps them low, and pressing makes them high. That way 1 means: pressed. For + and − that is handy: the gatekeepers behind them then only need to see which one gives a 1.'],
      without: ['Zonder stroomrem zweeft de knop als je hem loslaat.', 'Without the brake the button floats when you let go.'] });
    specs.push({ title: ['En de knoppen × en ÷, op dezelfde manier.', 'And the × and ÷ buttons, in the same way.'], add: keyParts.slice(2).flat(),
      why: ['Vier knoppen, vier sommen. ÷ is eigenlijk − en × samen, net als de twee draadjes in de les Delen met rest. De machine kent dus geen aparte deelknop. Hij ziet twee dingen tegelijk aan staan en gaat daardoor delen.', 'Four buttons, four sums. ÷ is really − and × together, just like the two wires in the lesson Divide with a remainder. So the machine has no separate way of dividing. It sees two things on at the same time, and that makes it divide.'],
      without: ['Dan kun je alleen optellen en aftrekken.', 'Then you can only add and subtract.'] });
    const U29 = k.chip('74HC32', 32, 'U29', 7), U28 = k.chip('74HC74', 54, 'U28', 4);
    specs.push({ title: ['Twee blokjes: een 74HC32 (OF) op bord 7 en een 74HC74 onderaan bord 4. Geef ze stroom, elk met een schijfje.', 'Two blocks: a 74HC32 (OR) on board 7 and a 74HC74 at the bottom of board 4. Power them, each with a disc.'], add: [U29, U28, ...k.supply('U29'), ...k.supply('U28')],
      why: ['De poortwachters in de 74HC32 vertalen de knoppen naar Aftrekken en Keer. De 74HC74 onthoudt wat je koos. Vertalen en onthouden zijn twee verschillende taken, en daarom zijn het ook twee verschillende blokjes.', 'The gatekeepers in the 74HC32 translate the buttons into Subtract and Multiply. The 74HC74 remembers what you chose. Translating and remembering are two different jobs, and that is why they are two different blocks.'],
      without: ['Zonder stroom doen de blokjes niets.', 'Without power the blocks do nothing.'] });
    specs.push({ title: ['De 74HC32 krijgt vier poortwachters: AF (− of ÷), KEER (× of ÷), × OF + en KNOP (een van de vier).', 'The 74HC32 gets four gatekeepers: SUB (− or ÷), TIMES (× or ÷), × OR + and KEY (any of the four).'],
      add: [k.wire('Minode', 'U29.1'), k.wire('Dnode', 'U29.2'), k.wire('Xnode', 'U29.4'), k.wire('Dnode', 'U29.5'), k.wire('Xnode', 'U29.9'), k.wire('Pnode', 'U29.10'), k.wire('U29.3', 'U29.12'), k.wire('U29.8', 'U29.13')],
      why: ['Delen is aftrekken en keer samen. Daarom gaat ÷ naar AF én naar KEER. KNOP is 1 zodra je een van de vier knoppen indrukt. Druk je op +, dan is KNOP 1 maar blijven AF en KEER 0. Ook dat is een keuze: gewoon optellen.', 'Dividing is subtracting and multiplying together. That is why ÷ goes to SUB and to TIMES. KEY is 1 as soon as you press any of the four buttons. If you press +, KEY is 1 but SUB and TIMES stay 0. That is a choice too: just add.'],
      without: ['Mist er een draadje, dan doet een knop de verkeerde som, of niets.', 'If a wire is missing, a button does the wrong sum, or nothing.'] });
    specs.push({ title: ['De 74HC74 onthoudt de som. Pootjes 1, 4, 10 en 13 naar plus. KNOP geeft beide vakjes een tik, AF en KEER gaan naar hun ingang.', 'The 74HC74 remembers the sum. Pins 1, 4, 10 and 13 to plus. KEY gives both boxes a tick, SUB and TIMES go to their inputs.'],
      add: [...k.ties(['U28.1', 'U28.4', 'U28.10', 'U28.13'], '+'), k.wire('U29.3', 'U28.2'), k.wire('U29.11', 'U28.3'), k.wire('U29.6', 'U28.12'), k.wire('U29.11', 'U28.11')],
      why: ['Je laat een knop meteen weer los. Het vakje onthoudt hem toch, tot je een andere knop indrukt. Zo hoef je hem niet vast te houden tot het antwoord klaar is. Zo werkt ook de rekenmachine op je telefoon.', 'You let go of a button straight away. The box still remembers it, until you press another button. That way you do not have to hold it until the answer is ready. The calculator on your phone works this way too.'],
      without: ['Zonder vakjes vergeet de machine de som zodra je loslaat.', 'Without the boxes the machine forgets the sum as soon as you let go.'] });
    specs.push({ title: ['Vakje AF naar de plek van het draadje Aftrekken op bord 1, en vakje KEER naar de plek van het draadje Keer op bord 3.', 'The SUB box to where the Subtract wire was on board 1, and the TIMES box to where the Multiply wire was on board 3.'],
      add: [name(k.wire('U28.5', 'M', 'orange'), ['Aftrekken', 'Subtract']), name(k.wire('U28.9', 'H', 'orange'), ['Keer', 'Multiply'])],
      why: ['Nu doet het vakje wat jij eerst met de draadjes deed. De rest van de machine merkt geen verschil. Dit is een goede manier van bouwen: je vervangt één deel en laat alles eromheen met rust.', 'Now the box does what you used to do with the wires. The rest of the machine does not notice any difference. This is a good way of building: you replace one part and leave everything around it alone.'],
      without: ['Dan zweven Aftrekken en Keer, en rekent de machine onzin.', 'Then Subtract and Multiply float, and the machine calculates nonsense.'] });
    specs.push({ title: ['Twee rode lampjes laten zien welke som je koos: − en ×. Brandt geen van beide, dan is het +. Branden ze allebei, dan is het ÷.', 'Two red lights show which sum you chose: − and ×. If neither is on, it is +. If both are on, it is ÷.'], add: [...k.lamp('U28.5', 'om', '−', 'red'), ...k.lamp('U28.9', 'oh', '×', 'red')],
      why: ['Zo zie je altijd wat = straks gaat doen. Kijk er even naar voor je op = drukt. Staat er nog keer van de vorige som, dan zie je dat op tijd. Zo voorkom je een verkeerd antwoord.', 'That way you always see what = is going to do. Look at them before you press =. If multiply is still on from the last sum, you will notice in time. That saves you a wrong answer.'],
      without: ['Dan moet je onthouden welke knop je het laatst indrukte.', 'Then you have to remember which button you pressed last.'] });
    specs.push({ title: ['Sluit de voeding aan op bord 1, druk op Wis en op +.', 'Connect the power to board 1, press Clear and +.'], add: [PWR('L')],
      why: ['Na het aanzetten staat het vakje op een willekeurige som. Met + weet je zeker waar je begint. Je rekenmachine is nu af. Hij kan plus, min, keer en delen, en laat het antwoord zien in gewone cijfers.', 'After switching on the box holds a random sum. With + you know for sure where you start. Your calculator is finished. It can add, subtract, multiply and divide, and shows the answer in ordinary digits.'],
      without: ['Zonder voeding gebeurt er niets.', 'Without power nothing happens.'] });
    finish(rekenmachine(), specs, 7);
  }

  const nl = lessons.map((l) => lessonOf(l.meta, l.specs, l.boards, 0, names));
  const en = lessons.map((l, i) => {
    const e = lessonOf(l.meta, l.specs, l.boards, 1, names);
    return { ...e, logic: nl[i].logic, steps: e.steps.map((s, j) => ({ ...s, add: nl[i].steps[j].add })) };
  });
  built = { nl, en };
  return built;
}

export function lessonOf(meta: Meta, specs: Spec[], boards: number, lang: Language, names: Map<Part, Words>, extra: Partial<Lesson> = {}): Lesson {
  const w = (x: Words) => x[lang];
  const steps = specs.map((s) => stepOf(s, lang, names));
  return {
    id: meta.id, slug: meta.slug, chapter: 7, estimate: lessonEstimate(meta.slug),
    title: w(meta.title), tech: w(meta.tech), goal: w(meta.goal),
    intro: { what: w(meta.intro.what), happens: w(meta.intro.happens), plan: meta.intro.plan.map(w), learn: w(meta.intro.learn) },
    tryText: w(meta.tryText),
    predict: { q: w(meta.predict.q), opts: meta.predict.opts.map(w), a: meta.predict.a, why: w(meta.predict.why), ...(meta.predict.set ? { set: meta.predict.set } : {}) },
    steps,
    inputs: meta.inputs.map((i) => ({ ...i, label: w(i.label) })),
    logic: machine(meta.level),
    say: meta.say(lang),
    help: meta.help.map(([q, fix]) => ({ q: w(q), fix: w(fix) })),
    snap: w(meta.snap), names: meta.names,
    deeper: meta.deeper.map((d) => ({ level: d.level, h: w(d.h), p: w(d.p) })),
    challenge: w(meta.challenge), coach: w(meta.coach),
    parts: shopping(specs.flatMap((s) => s.add), boards),
    rows: ROWS, boards, checks: [], simulate: true, sequence: meta.sequence,
    numbers: Object.fromEntries(Object.entries(meta.numbers).map(([key, x]) => [key, w(x)])),
    ...extra,
  };
}

/** Wat je voor de hele les nodig hebt, ook wat er van eerdere lessen al op je borden zit. */
function shopping(parts: Part[], boards: number): [string, number][] {
  const n: Record<string, number> = { bb: boards };
  const add = (id: string, x = 1) => { n[id] = (n[id] ?? 0) + x; };
  const CHIP_ID: Partial<Record<ChipType, string>> = { '74HC86': 'c86', '74HC283': 'c283', '74HC161': 'c161', '74HC14': 'c14', '74HC74': 'c74', '74HC00': 'c00', '74HC08': 'c08', '74HC32': 'c32', '74HC193': 'c193', '74HC192': 'c192', '74HC4511': 'c4511', NE555: 'c555', '74HC245': 'c245', '74HC157': 'c157', '74HC138': 'c138', AS6C1008: 'sram', AT28C256: 'eeprom', '74HC148': 'c148', LCD1602: 'lcd' };
  let wires = 0;
  for (const p of parts) {
    if (p.t === 'chip') add(CHIP_ID[p.type]!);
    if (p.t === 'btn') add('btn');
    if (p.t === 'cap') add(p.uf < 1 ? 'cer' : 'cap', p.uf < 1 ? 1 : 0);
    if (p.t === 'wire') { if (!p.toggle && boardOf(p.from) !== boardOf(p.to!)) add('dupont'); else wires++; }
  }
  if (n.cap === 0) n.cap = 1;
  const order = ['bb', 'sram', 'eeprom', 'c245', 'c157', 'c138', 'c148', 'c86', 'c283', 'c161', 'c14', 'c555', 'c193', 'c74', 'c00', 'c08', 'c32', 'c192', 'c4511', 'seg', 'lcd', 'btn', 'cer', 'cap', 'led', 'res', 'wire', 'dupont', 'pwr'];
  Object.assign(n, { led: 1, res: 1, wire: Math.ceil(wires / 65), pwr: 1 });
  if (parts.some((p) => p.t === 'seg')) n.seg = 1;
  return order.filter((id) => n[id]).map((id) => [id, n[id]]);
}

/* ---------- Wat de leerling leest ---------- */

const PRESS: Words = ['ingedrukt', 'pressed'], LOOSE: Words = ['los', 'released'];

function telmachine(): Meta {
  const B = (b: number, x: State = {}) => bits(b, x);
  return {
    slug: 'de-telmachine', id: 28, level: 2,
    title: ['De telmachine', 'The adding machine'], tech: ['Het accumulatorregister', 'The accumulator register'],
    goal: ['Geef je rekenhart een geheugen. Bij elke druk op = telt het getal B erbij op, of trekt het eraf.', 'Give your calculating heart a memory. Every press on = adds number B to it, or takes it away.'],
    intro: {
      what: ['Een tweede bord met een geheugen van acht rode lampjes en twee knoppen: = en Wis. Het rekenhart van de vorige les rekent nu steeds verder met wat in het geheugen staat.', 'A second board with a memory of eight red lights and two buttons: = and Clear. The calculating heart from the previous lesson now keeps calculating with what is in the memory.'],
      happens: ['Druk op Wis: het geheugen wordt 0. Zet B op 5 en druk op =: het geheugen wordt 5. Nog een keer =: 10. Met het draadje Aftrekken gaat er bij elke druk 5 af.', 'Press Clear: the memory becomes 0. Set B to 5 and press =: the memory becomes 5. Press = again: 10. With the Subtract wire, every press takes 5 away.'],
      plan: [['Haal de draadjes van getal A uit bord 1.', 'Remove the wires of number A from board 1.'], ['Zet het geheugen en de knoppen op bord 2.', 'Put the memory and the buttons on board 2.'], ['Verbind de uitkomst met het geheugen, en het geheugen terug met het rekenhart.', 'Connect the result to the memory, and the memory back to the calculating heart.'], ['Zet rode lampjes op het geheugen en test.', 'Put red lights on the memory and test.']],
      learn: ['Je ziet hoe een rekenmachine een tussenantwoord onthoudt. Dat geheugen heet de accumulator: hij verzamelt de uitkomst.', 'You see how a calculator remembers an intermediate answer. This memory is called the accumulator: it collects the result.'],
    },
    tryText: ['Druk eerst op Wis. Zet B op 5 en druk een paar keer op =. Kijk hoe het geheugen groeit. Zet daarna het draadje Aftrekken op 1 en druk weer op =.', 'First press Clear. Set B to 5 and press = a few times. Watch the memory grow. Then set the Subtract wire to 1 and press = again.'],
    predict: {
      q: ['Het geheugen staat op 0 en B is 5. Je drukt drie keer op =. Wat staat er dan in het geheugen?', 'The memory is 0 and B is 5. You press = three times. What is in the memory then?'],
      opts: [['15', '15'], ['5', '5'], ['555', '555'], ["8","8"]], a: 0,
      why: ['Elke druk telt B er één keer bij op: 5, 10, 15. Drie keer 5 erbij is hetzelfde als 3 × 5. Zo is keer niets anders dan vaak optellen.', 'Every press adds B once: 5, 10, 15. Adding 5 three times is the same as 3 × 5. So multiplying is nothing more than adding many times.'],
      set: [{ W: true }, {}, ...[0, 1, 2].flatMap(() => press(B(5))), B(5)],
    },
    inputs: [...[8, 7, 6, 5, 4, 3, 2, 1].map((i) => ({ id: 'B' + i, label: ['B' + i, 'B' + i] as Words, kind: 'bit' as const })), { id: 'M', label: ['Aftrekken', 'Subtract'], kind: 'bit' }, { id: 'E', label: ['=', '='], kind: 'press', tap: true }, { id: 'W', label: ['Wis', 'Clear'], kind: 'press', tap: true }],
    say: (lang) => (s, leds = {}) => {
      const r = leds._R ?? 0, b = num(s, 'B'), next = s.M ? (r + 256 - b) & 255 : (r + b) & 255, op = s.M ? ' − ' : ' + ';
      if (s.W) return ['Je drukt op Wis: het geheugen wordt 0.', 'You press Clear: the memory becomes 0.'][lang];
      if (s.E) return ['Je drukt op =. Het geheugen neemt de uitkomst over: ', 'You press =. The memory copies the result: '][lang] + r + '.';
      const now = ['In het geheugen staat ', 'The memory holds '][lang] + r + ['. Druk op = voor ', '. Press = for '][lang] + r + op + b;
      if (s.M ? r < b : r + b > 255) return now + ['. Dat past niet in acht lampjes: ze laten ', '. That does not fit in eight lights: they show '][lang] + next + [' zien.', '.'][lang];
      return now + ' = ' + next + '.';
    },
    help: [
      [['Brandt geen enkel rood lampje, ook niet na een paar keer =?', 'Does no red light come on, even after pressing = a few times?'], ['Kijk of bord 2 stroom heeft: de twee draadjes onderaan van bord 1 naar bord 2, en de draadjes tussen de rijen. Kijk ook of elk blokje een draadje naar plus en naar min heeft.', 'Check that board 2 has power: the two wires at the bottom from board 1 to board 2, and the wires between the rails. Also check that every block has a wire to plus and to minus.']],
      [['Verandert het geheugen als je op = drukt?', 'Does the memory change when you press =?'], ['Volg het draadje van de knop = naar pootje 1 van de 74HC14, en van pootje 2 naar pootje 2 van beide 74HC161. Zit de knop over de gleuf?', 'Follow the wire from the = button to pin 1 of the 74HC14, and from pin 2 to pin 2 of both 74HC161. Does the button sit across the gap?']],
      [['Klopt het getal: wordt 0 + 5 echt 5?', 'Is the number right: does 0 + 5 really become 5?'], ['Kijk welk lampje fout is en volg zijn twee lange draadjes: van de uitkomst naar het geheugen, en van het geheugen terug naar het rekenhart.', 'Find which light is wrong and follow its two long wires: from the result to the memory, and from the memory back to the calculating heart.']],
      [['Telt één druk soms dubbel?', 'Does one press sometimes count twice?'], ['Kijk of het schijfje van 100 nF bij de knop = zit, en de stroomrem van 100k naar plus.', 'Check that the 100 nF disc sits next to the = button, and the 100k brake to plus.']],
    ],
    snap: ['Het rekenhart rekent geheugen plus B. Bij een druk op = neemt het geheugen die uitkomst over. Daarna rekent het hart meteen verder met het nieuwe getal. Zo groeit het antwoord stap voor stap, zoals een rekenmachine die steeds + B doet.', 'The calculating heart computes memory plus B. When you press =, the memory copies that result. Then the heart immediately calculates on with the new number. So the answer grows step by step, like a calculator that keeps doing + B.'],
    names: ['register', 'klok', 'alu'],
    deeper: [
      { level: 1, h: ['Waarom geen getal A meer?', 'Why no number A anymore?'], p: ['Een gewone rekenmachine onthoudt ook het vorige antwoord. Typ je + 5, dan rekent hij met wat er al stond. Het geheugen is jouw nieuwe getal A.', 'A normal calculator also remembers the previous answer. When you type + 5, it calculates with what was already there. The memory is your new number A.'] },
      { level: 1, h: ['Zo maak je keer', 'This is how you multiply'], p: ['Druk drie keer op = met B op 5, en je hebt 3 × 5. In de volgende les drukt de tikker voor je, precies zo vaak als nodig.', 'Press = three times with B set to 5, and you have 3 × 5. In the next lesson the ticker presses for you, exactly as often as needed.'] },
      { level: 2, h: ['De 74HC161 als register', 'The 74HC161 as a register'], p: ['Met pootje 9 (LOAD) op min neemt de teller bij elke tik de data van pootje 3 tot en met 6 over, in plaats van te tellen. Pootje 1 (CLR) wist hem meteen, zonder tik. Twee tellers met dezelfde tik vormen samen een register van acht bits.', 'With pin 9 (LOAD) on minus the counter copies the data on pins 3 to 6 at every tick, instead of counting. Pin 1 (CLR) clears it at once, without a tick. Two counters with the same tick together form an eight-bit register.'] },
      { level: 2, h: ['Ontdenderen', 'Debouncing'], p: ['Een knop maakt bij het indrukken een paar keer kort contact. De stroomrem van 100k en het schijfje van 100 nF maken daar een rustige helling van. De 74HC14 heeft een Schmitt-trigger: hij springt pas om als de helling ver genoeg is, en maakt er zo één nette tik van.', 'A button makes contact a few times when you press it. The 100k brake and the 100 nF disc turn that into a calm slope. The 74HC14 has a Schmitt trigger: it only flips when the slope has gone far enough, which makes one clean tick.'] },
    ],
    challenge: ['Zet B op 255 en druk op =. Wat gebeurt er met het geheugen als het boven 255 komt? En hoe kun je met Aftrekken en = het getal 1 maken?', 'Set B to 255 and press =. What happens to the memory when it goes above 255? And how can you make the number 1 with Subtract and =?'],
    coach: ['Zeg vóór elke druk op = welk getal er gaat komen. Schrijf de getallen onder elkaar: zo zie je dat herhaald optellen hetzelfde is als keer.', 'Before every press on =, say which number will appear. Write the numbers below each other: this shows that adding repeatedly is the same as multiplying.'],
    sequence: [{ W: true }, {}, B(5), ...press(B(5)), ...press(B(5)), B(200), ...press(B(200)), B(10, { M: true }), ...press(B(10, { M: true })), B(250), ...press(B(250)), { W: true }, B(3, { W: true }), B(3), ...press(B(3, { M: true }))],
    numbers: { R: ['Geheugen', 'Memory'], S: ['Uitkomst', 'Result'] },
  };
}

function keermachine(): Meta {
  const B = (b: number, x: State = {}) => bits(b, x), X = { H: true };
  return {
    slug: 'keer-met-de-tikker', id: 29, level: 3,
    title: ['Keer met de tikker', 'Multiply with the ticker'], tech: ['Herhaald optellen met een teller', 'Repeated addition with a counter'],
    goal: ['Laat de tikker voor je op = drukken. Een teller telt hoe vaak, en zo rekent je machine keer.', 'Let the ticker press = for you. A counter keeps track of how often, and so your machine multiplies.'],
    intro: {
      what: ['Bord 3 met een teller K van acht gele lampjes, twee geheugenvakjes en vier blokjes met poortwachters. Op bord 2 komt de tikker.', 'Board 3 with a counter K of eight yellow lights, two memory boxes and four blocks with gatekeepers. The ticker goes on board 2.'],
      happens: ['Zet 3 in het geheugen. Zet B op 5, het draadje Keer op 1 en druk op =. De teller neemt de 3 over en het geheugen wordt 0. Bij elke tik komt er 5 bij het geheugen en gaat er 1 af van de teller. Bij 0 stopt de machine: 3 × 5 = 15.', 'Put 3 in the memory. Set B to 5, the Multiply wire to 1 and press =. The counter takes over the 3 and the memory becomes 0. At every tick 5 is added to the memory and 1 is taken off the counter. At 0 the machine stops: 3 × 5 = 15.'],
      plan: [['Haal een paar draadjes van bord 2 en zet de tikker erop.', 'Remove a few wires from board 2 and put the ticker on it.'], ['Zet de teller, de geheugenvakjes en de poortwachters op bord 3.', 'Put the counter, the memory boxes and the gatekeepers on board 3.'], ['Verbind het geheugen met de teller, en de poortwachters met elkaar.', 'Connect the memory to the counter, and the gatekeepers to each other.'], ['Zet lampjes op de teller en test 3 × 5.', 'Put lights on the counter and test 3 × 5.']],
      learn: ['Je ziet dat keer niets anders is dan vaak optellen. Een teller houdt bij hoe vaak nog, en een geheugenvakje zegt wanneer de machine klaar is. Zo werkt het binnenin een computer ook: kleine stapjes in de maat van de klok.', 'You see that multiplying is nothing more than adding many times. A counter keeps track of how many times are left, and a memory box says when the machine is done. That is how it works inside a computer too: small steps to the beat of the clock.'],
    },
    tryText: ['Druk op Wis. Zet B op 3, Keer op 0 en druk op =: na een paar tikken staat 3 in het geheugen. Zet nu B op 5 en Keer op 1, en druk op =. Kijk hoe de teller aftelt en het geheugen groeit tot 15.', 'Press Clear. Set B to 3, Multiply to 0 and press =: after a few ticks the memory holds 3. Now set B to 5 and Multiply to 1, and press =. Watch the counter count down and the memory grow to 15.'],
    predict: {
      q: ['In het geheugen staat 4. Je zet B op 3, Keer op 1 en drukt op =. Wat staat er in het geheugen als het groene lampje uitgaat?', 'The memory holds 4. You set B to 3, Multiply to 1 and press =. What is in the memory when the green light goes off?'],
      opts: [['12', '12'], ['7', '7'], ['3', '3'], ["16","16"]], a: 0,
      why: ['De teller neemt de 4 over en het geheugen begint bij 0. Vier tikken lang komt er 3 bij: 3, 6, 9, 12. Dan staat de teller op 0 en stopt de machine. 4 × 3 = 12.', 'The counter takes over the 4 and the memory starts at 0. For four ticks 3 is added: 3, 6, 9, 12. Then the counter is at 0 and the machine stops. 4 × 3 = 12.'],
      set: [{ W: true }, {}, ...press(B(4)), ...tick(B(4), 2), B(3, X)],
    },
    inputs: [...[8, 7, 6, 5, 4, 3, 2, 1].map((i) => ({ id: 'B' + i, label: ['B' + i, 'B' + i] as Words, kind: 'bit' as const })), { id: 'M', label: ['Aftrekken', 'Subtract'], kind: 'bit' }, { id: 'H', label: ['Keer', 'Multiply'], kind: 'bit' }, { id: 'E', label: ['=', '='], kind: 'press', tap: true }, { id: 'W', label: ['Wis', 'Clear'], kind: 'press', tap: true }, { id: 'tick', label: ['Tik', 'Tick'], kind: 'clock' }],
    say: (lang) => (s, leds = {}) => {
      const r = leds._R ?? 0, left = (leds._Kh ?? 0) * 16 + (leds._Kl ?? 0), b = num(s, 'B'), times = s.H && !s.M;
      if (s.W) return ['Je drukt op Wis: het geheugen wordt 0.', 'You press Clear: the memory becomes 0.'][lang];
      if (s.E) return times ? ['Je drukt op =. De teller neemt ', 'You press =. The counter takes over '][lang] + left + ['. Laat je los, dan wordt het geheugen 0.', '. When you let go, the memory becomes 0.'][lang] : ['Je drukt op =. Bij de volgende tikken komt de uitkomst in het geheugen.', 'You press =. Over the next ticks the result goes into the memory.'][lang];
      if (leds._U && times) return ['Bezig: de teller staat op ', 'Busy: the counter is at '][lang] + left + ['. Bij elke tik komt er ', '. At every tick '][lang] + b + [' bij. In het geheugen staat ', ' is added. The memory holds '][lang] + r + '.';
      if (leds._U) return ['Bezig: bij een van de volgende tikken komt de uitkomst in het geheugen.', 'Busy: at one of the next ticks the result goes into the memory.'][lang];
      if (s.H && s.M) return ['Keer en Aftrekken samen doen nog niets. Dat wordt delen, in de volgende les.', 'Multiply and Subtract together do nothing yet. That becomes dividing, in the next lesson.'][lang];
      const now = ['In het geheugen staat ', 'The memory holds '][lang] + r + ['. Druk op = voor ', '. Press = for '][lang] + r;
      const want = times ? r * b : s.M ? r - b : r + b, shown = want & 255;
      const sum = now + (times ? ' × ' : s.M ? ' − ' : ' + ') + b;
      if (want !== shown) return sum + ['. Dat past niet in acht lampjes: ze laten ', '. That does not fit in eight lights: they show '][lang] + shown + [' zien.', '.'][lang];
      return sum + ' = ' + shown + '.';
    },
    help: [
      [['Knippert het gele lampje T niet?', 'Does the yellow light T not blink?'], ['Kijk naar de tikker op bord 2: het emmertje van 100 µF met de lange poot naar het blokje, de twee stroomremmen en het draadje van pootje 4 naar plus.', 'Check the ticker on board 2: the 100 µF bucket with its long leg towards the block, the two brakes and the wire from pin 4 to plus.']],
      [['Telt de teller niet af bij Keer?', 'Does the counter not count down with Multiply?'], ['Brandt het groene lampje na =? Zo niet, volg dan de draadjes van pootje 4 van de 74HC14 naar de 74HC74. Zo wel, volg dan het draadje van pootje 6 van de 74HC00 naar pootje 4 van de eerste 74HC193.', 'Does the green light come on after =? If not, follow the wires from pin 4 of the 74HC14 to the 74HC74. If it does, follow the wire from pin 6 of the 74HC00 to pin 4 of the first 74HC193.']],
      [['Stopt de machine niet als de teller op 0 staat?', 'Does the machine not stop when the counter is at 0?'], ['Volg het draadje van pootje 13 van de tweede 74HC193 naar de tweede 74HC08, en van pootje 8 van de 74HC32 naar pootje 13 van de 74HC74.', 'Follow the wire from pin 13 of the second 74HC193 to the second 74HC08, and from pin 8 of the 74HC32 to pin 13 of the 74HC74.']],
      [['Komt B er één keer te veel of te weinig bij?', 'Is B added once too often or too rarely?'], ['Kijk of het geheugen bij 0 begint: pootje 11 van de 74HC00 gaat via de stroomrem van 1k naar de knop Wis. Kijk ook of de teller het goede getal overneemt: de lange gele draadjes van het geheugen naar de 74HC193.', 'Check that the memory starts at 0: pin 11 of the 74HC00 goes through the 1k brake to the Clear button. Also check that the counter takes over the right number: the long yellow wires from the memory to the 74HC193.']],
    ],
    snap: ['Keer is vaak optellen. Druk je op =, dan neemt de teller het getal uit het geheugen over en wordt het geheugen 0. Bij elke tik telt het rekenhart B erbij en telt de teller 1 af. Staat de teller op 0, dan zet het vakje BEZIG de machine stil.', 'Multiplying is adding many times. When you press =, the counter takes over the number from the memory and the memory becomes 0. At every tick the calculating heart adds B and the counter counts down by 1. When the counter reaches 0, the BUSY box stops the machine.'],
    names: ['teller', 'klok', 'flipflop'],
    deeper: [
      { level: 1, h: ['Waarom duurt het zo lang?', 'Why does it take so long?'], p: ['Bij 3 × 5 doet de machine vier tikken. Bij 200 × 5 zijn het er tweehonderd: met deze tikker bijna vijf minuten. Een echte computer rekent keer slimmer. Hij schuift en telt op, zoals jij bij een vermenigvuldiging onder elkaar. Dan zijn acht stappen genoeg.', 'For 3 × 5 the machine takes four ticks. For 200 × 5 it takes two hundred: with this ticker almost five minutes. A real computer multiplies more cleverly. It shifts and adds, like you do in long multiplication. Then eight steps are enough.'] },
      { level: 1, h: ['Waarom wacht de machine eerst een tik?', 'Why does the machine wait a tick first?'], p: ['Het vakje START blijft aan tot de tikker laag wordt. In die tijd neemt de teller het getal over en wordt het geheugen 0. Pas daarna mag het rekenhart beginnen. Zo gaat niets tegelijk door elkaar heen.', 'The START box stays on until the ticker goes low. In that time the counter takes over the number and the memory becomes 0. Only then may the calculating heart begin. That way nothing happens at the same time and gets mixed up.'] },
      { level: 2, h: ['De 74HC193 telt terug', 'The 74HC193 counts down'], p: ['De 74HC193 telt op bij een tik op pootje 5 en terug bij een tik op pootje 4. Zolang pootje 11 (LOAD) laag is, neemt hij het getal op pootje 15, 1, 10 en 9 meteen over. Staat hij op 0 en gaat pootje 4 laag, dan wordt pootje 13 (BORROW) laag. Zo hoort de tweede teller dat hij 1 moet aftellen, en hoort de besturing dat de machine klaar is.', 'The 74HC193 counts up at a tick on pin 5 and down at a tick on pin 4. As long as pin 11 (LOAD) is low, it copies the number on pins 15, 1, 10 and 9 at once. When it is at 0 and pin 4 goes low, pin 13 (BORROW) goes low. That is how the second counter hears that it must count down by 1, and how the control hears that the machine is done.'] },
      { level: 2, h: ['De besturing', 'The control unit'], p: ['De poortwachters en de twee geheugenvakjes samen heten de besturing (control unit). Ze kijken naar de knoppen, de klok en de teller, en zeggen tegen het geheugen wanneer het moet laden en wanneer het 0 moet worden. Elke computer heeft zo’n besturing, alleen veel groter.', 'The gatekeepers and the two memory boxes together are called the control unit. They look at the buttons, the clock and the counter, and tell the memory when to load and when to become 0. Every computer has a control unit like this, only much bigger.'] },
    ],
    challenge: ['Reken 0 × 7 en 7 × 0 uit. Wat doet de machine als de teller al op 0 staat? Hoeveel tikken duurt 10 × 10? En wat laten de lampjes zien bij 16 × 16?', 'Calculate 0 × 7 and 7 × 0. What does the machine do when the counter is already at 0? How many ticks does 10 × 10 take? And what do the lights show for 16 × 16?'],
    coach: ['Tel bij elke tik hardop mee: nog twee keer, nog één keer, klaar. Zo wordt zichtbaar dat de teller en het geheugen samen een som uitrekenen die je anders met de hand zou doen.', 'Count along out loud at every tick: two more times, one more time, done. This shows that the counter and the memory together work out a sum you would otherwise do by hand.'],
    sequence: [
      { W: true }, {}, ...press(B(3)), ...tick(B(3), 2), ...press(B(5, X)), ...tick(B(5, X), 5),
      ...press(B(4, { M: true })), ...tick(B(4, { M: true }), 2), ...press(B(4, { M: true, H: true })), ...tick(B(4, { M: true, H: true }), 2),
      { ...B(2), tick: true }, { ...B(2), tick: true, E: true }, { ...B(2), tick: true }, ...tick(B(2), 2),
      { W: true }, {}, ...press(B(7, X)), ...tick(B(7, X), 2), ...press(B(20)), ...tick(B(20), 2), ...press(B(20, X)), ...tick(B(20, X), 22),
    ],
    numbers: { R: ['Geheugen', 'Memory'], K: ['Teller', 'Counter'], S: ['Uitkomst', 'Result'] },
  };
}

function delen(): Meta {
  const B = (b: number, x: State = {}) => bits(b, x), X = { H: true }, Dv = { H: true, M: true };
  const base = keermachine();
  return {
    ...base,
    slug: 'delen-met-rest', id: 30, level: 4,
    title: ['Delen met rest', 'Divide with a remainder'], tech: ['Herhaald aftrekken', 'Repeated subtraction'],
    goal: ['Leer je machine delen. Hij trekt B steeds van het geheugen af en telt hoe vaak dat lukt. Wat overblijft is de rest.', 'Teach your machine to divide. It keeps taking B off the memory and counts how often that works. What is left over is the remainder.'],
    intro: {
      what: ['Geen nieuwe blokjes: de poortwachters die nog op min stonden krijgen een taak. Keer en Aftrekken samen worden delen.', 'No new blocks: the gatekeepers that were still on minus get a job. Multiply and Subtract together become divide.'],
      happens: ['Zet 17 in het geheugen. Zet B op 5, Keer en Aftrekken op 1 en druk op =. Bij elke tik gaat er 5 af van het geheugen en telt de teller 1 op: 12, 7, 2. Dan past 5 er niet meer in en stopt de machine. De teller zegt 3, het geheugen zegt 2: 17 gedeeld door 5 is 3, rest 2.', 'Put 17 in the memory. Set B to 5, Multiply and Subtract to 1 and press =. At every tick 5 is taken off the memory and the counter counts up by 1: 12, 7, 2. Then 5 no longer fits and the machine stops. The counter says 3, the memory says 2: 17 divided by 5 is 3, remainder 2.'],
      plan: [['Haal de draadjes naar min van de vrije poortwachters op bord 3.', 'Remove the wires to minus from the free gatekeepers on board 3.'], ['Maak DELEN en laat de teller optellen en 0 worden.', 'Make DIVIDE and let the counter count up and become 0.'], ['Laat het rekenhart zeggen of B er nog in past.', 'Let the calculating heart say whether B still fits.'], ['Test 17 gedeeld door 5.', 'Test 17 divided by 5.']],
      learn: ['Je ziet dat delen vaak aftrekken is. De machine stopt zelf als het niet meer past, en dan staat het antwoord in de teller en de rest in het geheugen. Zo deelt een computer zonder deelblokje ook.', 'You see that dividing is subtracting many times. The machine stops by itself when it no longer fits, and then the answer is in the counter and the remainder in the memory. That is how a computer without a dividing block divides too.'],
    },
    tryText: ['Druk op Wis. Zet B op 17 en druk op =: 17 staat in het geheugen. Zet nu B op 5, Keer en Aftrekken op 1, en druk op =. Kijk hoe het geheugen kleiner wordt en de teller groeit, tot de machine stopt.', 'Press Clear. Set B to 17 and press =: the memory holds 17. Now set B to 5, Multiply and Subtract to 1, and press =. Watch the memory shrink and the counter grow, until the machine stops.'],
    predict: {
      q: ['In het geheugen staat 14. Je zet B op 4, Keer en Aftrekken op 1 en drukt op =. Wat zeggen de teller en het geheugen als het groene lampje uitgaat?', 'The memory holds 14. You set B to 4, Multiply and Subtract to 1 and press =. What do the counter and the memory say when the green light goes off?'],
      opts: [['Teller 3, geheugen 2', 'Counter 3, memory 2'], ['Teller 4, geheugen 0', 'Counter 4, memory 0'], ['Teller 2, geheugen 6', 'Counter 2, memory 6'], ["Teller 3, geheugen 0","Counter 3, memory 0"]], a: 0,
      why: ['Er gaat steeds 4 af: 10, 6, 2. Dat lukt drie keer, dus de teller zegt 3. Van 2 kan geen 4 meer af: de rest is 2. 14 gedeeld door 4 is 3, rest 2.', 'Each time 4 is taken off: 10, 6, 2. That works three times, so the counter says 3. You cannot take 4 off 2: the remainder is 2. 14 divided by 4 is 3, remainder 2.'],
      set: [{ W: true }, {}, ...press(B(14)), ...tick(B(14), 2), B(4, Dv)],
    },
    say: (lang) => (s, leds = {}) => {
      const r = leds._R ?? 0, kk = (leds._Kh ?? 0) * 16 + (leds._Kl ?? 0), b = num(s, 'B');
      if (!(s.H && s.M)) return base.say(lang)(s, leds);
      if (s.W) return ['Je drukt op Wis: het geheugen wordt 0.', 'You press Clear: the memory becomes 0.'][lang];
      if (s.E) return ['Je drukt op =. De teller wordt 0. Bij de volgende tikken gaat er steeds ', 'You press =. The counter becomes 0. Over the next ticks '][lang] + b + [' af van het geheugen.', ' is taken off the memory again and again.'][lang];
      if (leds._U) return ['Bezig met delen: ', 'Busy dividing: '][lang] + b + [' paste er al ', ' already fitted '][lang] + kk + [' keer in. In het geheugen staat nog ', ' times. The memory still holds '][lang] + r + '.';
      if (!b) return ['Delen door 0 kan niet: er gaat nooit iets af. Druk je toch op =, dan stopt de machine niet. Zet Keer op 0 om hem stil te zetten.', 'You cannot divide by 0: nothing is ever taken off. If you press = anyway, the machine does not stop. Set Multiply to 0 to stop it.'][lang];
      return ['De teller zegt ', 'The counter says '][lang] + kk + [', het geheugen ', ', the memory '][lang] + r + ['. Druk op = om ', '. Press = to divide '][lang] + r + [' te delen door ', ' by '][lang] + b + ': ' + Math.floor(r / b) + [', rest ', ', remainder '][lang] + (r % b) + '.';
    },
    help: [
      [['Telt de teller niet op bij delen?', 'Does the counter not count up when dividing?'], ['Volg de draadjes van DELEN (pootje 6 van de eerste 74HC08) naar de tweede 74HC08, en van pootje 8 van de 74HC00 naar pootje 5 van de eerste 74HC193.', 'Follow the wires from DIVIDE (pin 6 of the first 74HC08) to the second 74HC08, and from pin 8 of the 74HC00 to pin 5 of the first 74HC193.']],
      [['Stopt de machine meteen?', 'Does the machine stop at once?'], ['Kijk naar het draadje Lenen van pootje 9 van de tweede 74HC283 op bord 1 naar de eerste 74HC08, en naar het draadje van pootje 6 van de 74HC32 naar pootje 9.', 'Check the Borrow wire from pin 9 of the second 74HC283 on board 1 to the first 74HC08, and the wire from pin 6 of the 74HC32 to pin 9.']],
      [['Begint de teller niet bij 0?', 'Does the counter not start at 0?'], ['Volg het draadje van pootje 8 van de tweede 74HC08 naar pootje 14 van beide 74HC193.', 'Follow the wire from pin 8 of the second 74HC08 to pin 14 of both 74HC193.']],
      [['Werkt keer niet meer?', 'Does multiplying not work any more?'], ['Kijk of de 74HC32 zijn pootje 9 nu van pootje 6 krijgt, en of DOOR (pootje 11 van de tweede 74HC08) naar pootje 4 van de 74HC32 gaat.', 'Check that the 74HC32 now gets its pin 9 from pin 6, and that GO ON (pin 11 of the second 74HC08) goes to pin 4 of the 74HC32.']],
    ],
    snap: ['Delen is vaak aftrekken. Bij elke tik haalt het rekenhart B van het geheugen af en telt de teller 1 op. Zodra B er niet meer in past, moet het rekenhart lenen en zet het vakje BEZIG de machine stil. De teller is het antwoord, het geheugen de rest.', 'Dividing is subtracting many times. At every tick the calculating heart takes B off the memory and the counter counts up by 1. As soon as B no longer fits, the heart has to borrow and the BUSY box stops the machine. The counter is the answer, the memory the remainder.'],
    names: ['teller', 'klok', 'flipflop'],
    deeper: [
      { level: 1, h: ['Waarom kun je niet door 0 delen?', 'Why can you not divide by 0?'], p: ['Probeer maar: met B op 0 gaat er nooit iets af. De machine blijft aftrekken en tellen, voor altijd. Daarom zeggen rekenmachines bij delen door 0 dat het niet kan.', 'Try it: with B at 0 nothing is ever taken off. The machine keeps subtracting and counting, forever. That is why calculators say it cannot be done when you divide by 0.'] },
      { level: 1, h: ['Wat is een rest?', 'What is a remainder?'], p: ['Verdeel 17 snoepjes over 5 vrienden. Ieder krijgt er 3, en er blijven er 2 over. Die 2 is de rest. Je machine doet precies dat: steeds 5 weggeven tot het niet meer lukt.', 'Share 17 sweets between 5 friends. Each gets 3, and 2 are left over. That 2 is the remainder. Your machine does exactly that: give away 5 each time until it no longer works.'] },
      { level: 2, h: ['Lenen als stopteken', 'Borrowing as a stop sign'], p: ['Bij aftrekken rekent de 74HC283 geheugen plus het omgekeerde van B plus 1. Is B kleiner of gelijk, dan komt er een overdracht uit pootje 9. Is B groter, dan niet: het rekenhart zou moeten lenen. Die ene draad is dus een vergelijker (comparator): hij zegt of B nog in het geheugen past.', 'When subtracting, the 74HC283 calculates memory plus the opposite of B plus 1. If B is smaller or equal, a carry comes out of pin 9. If B is bigger, it does not: the heart would have to borrow. So that one wire is a comparator: it says whether B still fits in the memory.'] },
      { level: 2, h: ['Eén besturing, drie sommen', 'One control, three sums'], p: ['Plus, keer en delen gebruiken hetzelfde rekenhart, dezelfde teller en dezelfde vakjes. Alleen de besturing kiest wat er bij een tik gebeurt. Zo werkt een processor ook: een handvol onderdelen en een besturing die zegt wat ze moeten doen.', 'Plus, times and divide use the same calculating heart, the same counter and the same boxes. Only the control decides what happens at a tick. A processor works like that too: a handful of parts and a control unit that tells them what to do.'] },
    ],
    challenge: ['Reken 100 gedeeld door 7 uit. Hoeveel tikken duurt het? Wat gebeurt er bij 5 gedeeld door 9? En wat doet de machine als je door 0 deelt?', 'Calculate 100 divided by 7. How many ticks does it take? What happens with 5 divided by 9? And what does the machine do when you divide by 0?'],
    coach: ['Pak er echte dingen bij, zoals 17 knikkers in groepjes van 5. Leg bij elke tik een groepje weg. De teller is het aantal groepjes, het geheugen wat er nog ligt.', 'Use real things, like 17 marbles in groups of 5. Put one group aside at every tick. The counter is the number of groups, the memory what is still there.'],
    sequence: [
      { W: true }, {}, ...press(B(17)), ...tick(B(17), 2), ...press(B(5, Dv)), ...tick(B(5, Dv), 5),
      ...press(B(9, Dv)), ...tick(B(9, Dv), 2), ...press(B(6)), ...tick(B(6), 2), ...press(B(3, X)), ...tick(B(3, X), 10),
      ...press(B(7, Dv)), ...tick(B(7, Dv), 6), ...press(B(2, { M: true })), ...tick(B(2, { M: true }), 2),
    ],
    numbers: { R: ['Geheugen', 'Memory'], K: ['Teller', 'Counter'], S: ['Uitkomst', 'Result'] },
  };
}

function cijfers(): Meta {
  const B = (b: number, x: State = {}) => bits(b, x), X = { H: true }, Dv = { H: true, M: true };
  const base = delen();
  const seen = (leds: Leds) => [leds._L2, leds._L1, leds._L0].map((d) => (d === undefined || d < 0 ? ' ' : String(d))).join('');
  return {
    ...base,
    slug: 'drie-cijfers-op-een-rij', id: 31, level: 5,
    title: ['Drie cijfers op een rij', 'Three digits in a row'], tech: ['Van binair naar decimaal', 'From binary to decimal'],
    goal: ['Laat je rekenmachine het antwoord in gewone cijfers zien, van 000 tot 255, zonder dat je lampjes hoeft op te tellen.', 'Make your calculator show the answer in ordinary digits, from 000 to 255, without having to add up lights.'],
    intro: {
      what: ['Drie nieuwe borden: een snelle tikker met een kopie van de teller, drie tientellers en drie cijferschermpjes met hun vertalers.', 'Three new boards: a fast ticker with a copy of the counter, three decimal counters and three digit displays with their translators.'],
      happens: ['De kopie neemt het getal van de teller over en telt het razendsnel af. Bij elke stap tellen de cijfers 1 op: eenheden, tientallen, honderdtallen. Staat de kopie op 0, dan staat in de cijfers hetzelfde getal, nu in gewone cijfers. De snelle tikker zet honderden van zulke stappen per seconde.', 'The copy takes over the number of the counter and counts it down at lightning speed. At every step the digits count up by 1: units, tens, hundreds. When the copy reaches 0, the digits hold the same number, now in ordinary digits. The fast ticker takes hundreds of these steps per second.'],
      plan: [['Zet een snelle tikker en een kopie van de teller op bord 4.', 'Put a fast ticker and a copy of the counter on board 4.'], ['Zet drie tientellers op bord 5.', 'Put three decimal counters on board 5.'], ['Zet drie vertalers en drie schermpjes op bord 6.', 'Put three translators and three displays on board 6.'], ['Reken 17 gedeeld door 5 en lees het antwoord af.', 'Calculate 17 divided by 5 and read the answer.']],
      learn: ['Je ziet hoe een computer van lampjestaal (binair) gewone cijfers maakt: door te tellen. Je leert ook waarom een schermpje een vasthouder nodig heeft, zodat je het tellen niet ziet flikkeren.', 'You see how a computer turns light language (binary) into ordinary digits: by counting. You also learn why a display needs a latch, so that you do not see the counting flicker.'],
    },
    tryText: ['Druk op Wis: de schermpjes laten 000 zien. Zet B op 200 en druk op =. Kijk hoe de lampjes 128 en 64 en 8 branden, en de schermpjes gewoon 200 zeggen. Deel daarna door 7.', 'Press Clear: the displays show 000. Set B to 200 and press =. See how the lights 128, 64 and 8 are on, while the displays simply say 200. Then divide by 7.'],
    predict: {
      q: ['De lampjes van het geheugen 64, 32 en 4 branden. Wat zeggen de drie schermpjes?', 'The memory lights 64, 32 and 4 are on. What do the three displays say?'],
      opts: [['100', '100'], ['643', '643'], ['064', '064'], ["001","001"]], a: 0,
      why: ['64 + 32 + 4 = 100. De kopie telt 100 stappen af, en de cijfers tellen 100 stappen op, tot 1 honderdtal, 0 tientallen en 0 eenheden.', '64 + 32 + 4 = 100. The copy counts down 100 steps, and the digits count up 100 steps: until 1 hundred, 0 tens and 0 units.'],
      set: [{ W: true }, {}, ...press(B(100)), ...tick(B(100), 2), ...fast(B(100), 110), B(0)],
    },
    inputs: [...base.inputs, { id: 'fast', label: ['Snelle tikker', 'Fast ticker'], kind: 'fast' }],
    say: (lang) => (s, leds = {}) => {
      const r = leds._R ?? 0, kk = (leds._Kh ?? 0) * 16 + (leds._Kl ?? 0), d = seen(leds);
      if (s.W || s.E || leds._U) return base.say(lang)(s, leds);
      if (d.trim() === '') return ['De schermpjes zijn nog leeg. Zodra de snelle tikker loopt, verschijnt het getal.', 'The displays are still empty. As soon as the fast ticker runs, the number appears.'][lang];
      if (s.H && s.M && kk !== r) return ['De schermpjes zeggen ', 'The displays say '][lang] + d + ['. Dat is het antwoord van de deling. De rest staat in de rode lampjes: ', '. That is the answer of the division. The remainder is in the red lights: '][lang] + r + '.';
      return ['In het geheugen staat ', 'The memory holds '][lang] + r + ['. De schermpjes zeggen ', '. The displays say '][lang] + d + ['. Zelfde getal, andere taal.', '. Same number, different language.'][lang];
    },
    help: [
      [['Blijven de schermpjes leeg?', 'Do the displays stay empty?'], ['Kijk naar de snelle tikker op bord 4: het schijfje van 100 nF, de twee stroomremmen en het draadje van pootje 4 naar plus. Kijk ook naar de stroomrem van 220 bij elk schermpje en naar pootje 3 en 4 van de 74HC4511.', 'Check the fast ticker on board 4: the 100 nF disc, the two brakes and the wire from pin 4 to plus. Also check the 220 brake at every display and pins 3 and 4 of the 74HC4511.']],
      [['Flikkeren de cijfers of tellen ze zichtbaar mee?', 'Do the digits flicker or visibly count along?'], ['Pootje 5 van elke 74HC4511 moet naar pootje 13 van de tweede 74HC193 op bord 4. Dat draadje houdt het cijfer vast tijdens het tellen.', 'Pin 5 of every 74HC4511 must go to pin 13 of the second 74HC193 on board 4. That wire holds the digit while counting.']],
      [['Klopt alleen de eenheid, of springen de tientallen niet door?', 'Are only the units right, or do the tens not move on?'], ['Volg de draadjes van pootje 12 van de eenheden naar pootje 5 van de tientallen, en van daar naar de honderdtallen.', 'Follow the wires from pin 12 of the units to pin 5 of the tens, and from there to the hundreds.']],
      [['Is een streepje steeds uit of steeds aan?', 'Is one bar always off or always on?'], ['Volg de zeven blauwe draadjes van de 74HC4511 naar het schermpje. Kijk of het puntje van het schermpje aan de goede kant zit.', 'Follow the seven blue wires from the 74HC4511 to the display. Check that the dot of the display is on the right side.']],
    ],
    snap: ['Lampjestaal omzetten in gewone cijfers is tellen. De kopie telt het getal af, en bij elke stap tellen de tientellers op. Na 9 geeft een tienteller zijn buurman een tik. Is de kopie op 0, dan houden de vertalers het cijfer vast tot de volgende ronde klaar is.', 'Turning light language into ordinary digits is counting. The copy counts the number down, and at every step the decimal counters count up. After 9 a decimal counter gives its neighbour a tick. When the copy reaches 0, the translators hold the digit until the next round is done.'],
    names: ['decoder', 'teller', 'binair'],
    deeper: [
      { level: 1, h: ['Waarom staat er 017 en niet 17?', 'Why does it say 017 and not 17?'], p: ['Je machine laat altijd drie cijfers zien, ook de nullen vooraan. Een zakrekenmachine dooft die nullen. Dat kan met pootje 4 van de 74HC4511: laag maakt het schermpje leeg. Kun jij bedenken wanneer het honderdtal leeg moet zijn?', 'Your machine always shows three digits, including the zeros at the front. A pocket calculator blanks those zeros. You can do that with pin 4 of the 74HC4511: low makes the display empty. Can you work out when the hundreds should be blank?'] },
      { level: 1, h: ['Hoe snel gaat dit?', 'How fast is this?'], p: ['Voor 255 telt de kopie 255 stappen. De snelle tikker doet dat in minder dan een halve seconde, en begint dan opnieuw. Daarom zie je het nieuwe getal bijna meteen.', 'For 255 the copy counts 255 steps. The fast ticker does that in less than half a second, and then starts again. That is why you see the new number almost at once.'] },
      { level: 2, h: ['BCD', 'BCD'], p: ['Een 74HC192 bewaart één cijfer van 0 tot 9 in vier lampjes. Dat heet BCD (binary coded decimal). Drie BCD-cijfers samen zijn 12 bits voor een getal tot 999. Rekenmachines en klokken gebruiken BCD vaak, omdat het makkelijk naar een schermpje gaat.', 'A 74HC192 keeps one digit from 0 to 9 in four lights. That is called BCD (binary coded decimal). Three BCD digits together are 12 bits for a number up to 999. Calculators and clocks often use BCD, because it is easy to show on a display.'] },
      { level: 2, h: ['Vasthouden (latch)', 'Latch'], p: ['Pootje 5 van de 74HC4511 heet LE (latch enable). Is het hoog, dan houdt de vertaler het laatste cijfer vast, wat er ook binnenkomt. Zo zie je alleen het eindgetal van elke ronde. Dezelfde truc zit in elk schermpje dat snel ververst wordt.', 'Pin 5 of the 74HC4511 is called LE (latch enable). When it is high, the translator holds the last digit, whatever comes in. That way you only see the final number of every round. The same trick is in every display that refreshes quickly.'] },
    ],
    challenge: ['Reken 9 × 9 uit en kijk wanneer de schermpjes het antwoord laten zien: na elke stap of pas aan het eind? Wat zeggen de schermpjes na 100 gedeeld door 7?', 'Calculate 9 × 9 and watch when the displays show the answer: after every step or only at the end? What do the displays say after 100 divided by 7?'],
    coach: ['Lees een getal in lampjes en vergelijk het met de schermpjes. Vraag hoe je zelf van 64 + 32 + 4 naar 100 komt: ook door op te tellen. Dat doet de machine ook, alleen veel sneller.', 'Read a number in lights and compare it with the displays. Ask how you get from 64 + 32 + 4 to 100 yourself: also by adding. The machine does the same, only much faster.'],
    sequence: [
      { W: true }, {}, ...fast({}, 3), ...press(B(12)), ...tick(B(12), 2), ...fast(B(12), 17),
      ...press(B(5, Dv)), ...tick(B(5, Dv), 3), ...fast(B(5, Dv), 6), ...press(B(1, X)), ...tick(B(1, X), 2), { ...B(1, X), fast: true }, ...tick(B(1, X), 1), ...fast(B(1, X), 4),
    ],
  };
}

function rekenmachine(): Meta {
  const B = (b: number, x: State = {}) => bits(b, x);
  const base = cijfers();
  /** De knoppen nemen de plaats in van de draadjes Aftrekken en Keer: wat het vakje onthoudt, telt als stand van de draadjes. */
  const asLeads = (s: State, leds: Leds): State => ({ ...s, M: !!leds._OM, H: !!leds._OH });
  const op = (key: string, b = 0): State[] => press(B(b), key);
  const KEYS: Record<string, Words> = { P: ['+', '+'], Mi: ['−', '−'], X: ['×', '×'], D: ['÷', '÷'] };
  const bitsIn = base.inputs.filter((i) => /^B\d$/.test(i.id)), rest = base.inputs.filter((i) => !/^(B\d|M|H)$/.test(i.id));
  return {
    ...base,
    slug: 'de-rekenmachine-van-255', id: 32, level: 6,
    title: ['De rekenmachine van 255', 'The calculator up to 255'], tech: ['Bediening met een opdrachtregister', 'Control with an instruction register'],
    goal: ['Maak je rekenmachine af: vier knoppen voor +, −, × en ÷, en het antwoord op drie schermpjes.', 'Finish your calculator: four buttons for +, −, × and ÷, and the answer on three displays.'],
    intro: {
      what: ['Bord 7 met vier knoppen en een 74HC32, en een 74HC74 onderaan bord 4. De draadjes Aftrekken en Keer gaan eruit: voortaan kies je de som met een knop.', 'Board 7 with four buttons and a 74HC32, and a 74HC74 at the bottom of board 4. The Subtract and Multiply wires come out: from now on you choose the sum with a button.'],
      happens: ['Druk op Wis. Zet B op 12, druk op + en op =: 012. Zet B op 5, druk op × en op =: 060. Druk op ÷, zet B op 7 en druk op =: 008, en in de rode lampjes de rest 4.', 'Press Clear. Set B to 12, press + and =: 012. Set B to 5, press × and =: 060. Press ÷, set B to 7 and press =: 008, and the remainder 4 in the red lights.'],
      plan: [['Haal de draadjes Aftrekken en Keer eruit.', 'Take out the Subtract and Multiply wires.'], ['Zet vier knoppen en een 74HC32 op bord 7.', 'Put four buttons and a 74HC32 on board 7.'], ['Laat een 74HC74 onthouden welke knop je indrukte.', 'Let a 74HC74 remember which button you pressed.'], ['Reken 12 × 5 : 7 uit.', 'Calculate 12 × 5 ÷ 7.']],
      learn: ['Je ziet hoe een computer een opdracht onthoudt: een knop zet een paar bits in een geheugenvakje, en de besturing doet de rest. Je hebt nu een rekenmachine gebouwd uit blokjes, van het rekenhart tot de cijfers.', 'You see how a computer remembers an instruction: a button puts a few bits in a memory box, and the control does the rest. You have now built a calculator out of blocks, from the calculating heart to the digits.'],
    },
    tryText: ['Druk op Wis. Zet B op 12, druk op + en op =. Zet B op 5, druk op × en op =. Kijk hoe de schermpjes 060 laten zien als het groene lampje uitgaat. Probeer daarna ÷.', 'Press Clear. Set B to 12, press + and =. Set B to 5, press × and =. See the displays show 060 when the green light goes off. Then try ÷.'],
    predict: {
      q: ['Het lampje − brandt en het lampje × ook. Je zet B op 4 en drukt op =. Wat doet de machine?', 'The − light is on and the × light too. You set B to 4 and press =. What does the machine do?'],
      opts: [['Hij deelt door 4', 'It divides by 4'], ['Hij trekt 4 af', 'It subtracts 4'], ['Hij doet keer 4', 'It multiplies by 4'], ["Hij telt 4 erbij","It adds 4"]], a: 0,
      why: ['− en × samen is ÷. Het vakje onthoudt dat je op ÷ drukte, ook al heb je de knop allang losgelaten.', '− and × together is ÷. The box remembers that you pressed ÷, even though you let go of the button long ago.'],
      set: [{ W: true }, {}, ...op('D'), B(4)],
    },
    inputs: [...bitsIn, ...['P', 'Mi', 'X', 'D'].map((id) => ({ id, label: KEYS[id], kind: 'press' as const, tap: true })), ...rest],
    say: (lang) => (s, leds = {}) => {
      for (const key of ['P', 'Mi', 'X', 'D']) if (s[key]) return ['Je drukt op ', 'You press '][lang] + KEYS[key][lang] + ['. Het vakje onthoudt het tot je een andere knop indrukt.', '. The box remembers it until you press another button.'][lang];
      return base.say(lang)(asLeads(s, leds), leds);
    },
    help: [
      [['Gaan de lampjes − en × niet aan?', 'Do the − and × lights not come on?'], ['Kijk naar de knoppen op bord 7: de stroomrem van 10k naar min en het draadje naar plus aan de andere kant. Volg dan KNOP (pootje 11 van de 74HC32) naar pootje 3 en 11 van de 74HC74 op bord 4.', 'Check the buttons on board 7: the 10k brake to minus and the wire to plus on the other side. Then follow KEY (pin 11 of the 74HC32) to pins 3 and 11 of the 74HC74 on board 4.']],
      [['Doet ÷ hetzelfde als −?', 'Does ÷ do the same as −?'], ['Knop ÷ moet naar twee poortwachters: pootje 2 en pootje 5 van de 74HC32.', 'The ÷ button must go to two gatekeepers: pin 2 and pin 5 of the 74HC32.']],
      [['Rekent de machine anders dan de lampjes zeggen?', 'Does the machine calculate differently from what the lights say?'], ['Volg de oranje draadjes: van pootje 5 van de 74HC74 naar de plek van Aftrekken op bord 1, en van pootje 9 naar de plek van Keer op bord 3.', 'Follow the orange wires: from pin 5 of the 74HC74 to where Subtract was on board 1, and from pin 9 to where Multiply was on board 3.']],
      base.help[0],
    ],
    snap: ['Een knop zet twee bits in een geheugenvakje: Aftrekken en Keer. Dat is de opdracht. De besturing leest die bits en laat het rekenhart, de teller en het geheugen de som uitrekenen. De cijfers laten het antwoord zien. Zo is je rekenmachine af.', 'A button puts two bits in a memory box: Subtract and Multiply. That is the instruction. The control reads those bits and has the calculating heart, the counter and the memory work out the sum. The digits show the answer. That is how your calculator is finished.'],
    names: ['register', 'flipflop', 'decoder'],
    deeper: [
      { level: 1, h: ['Wat heb je gebouwd?', 'What have you built?'], p: ['Een rekenhart dat optelt en aftrekt, een geheugen, een tikker, een teller, een besturing en schermpjes. Dat zijn precies de delen die in elke computer zitten. Alleen zijn ze daar heel klein en tikt de klok miljarden keren per seconde.', 'A calculating heart that adds and subtracts, a memory, a ticker, a counter, a control and displays. Those are exactly the parts inside every computer. Only there they are tiny and the clock ticks billions of times per second.'] },
      { level: 1, h: ['Waarom stopt het bij 255?', 'Why does it stop at 255?'], p: ['Je geheugen heeft acht lampjes. Het grootste getal met acht lampjes is 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255. Wil je verder, dan heb je meer lampjes nodig: met zestien gaat het tot 65535.', 'Your memory has eight lights. The biggest number with eight lights is 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255. To go further you need more lights: with sixteen it goes up to 65535.'] },
      { level: 2, h: ['Een opdrachtregister', 'An instruction register'], p: ['De 74HC74 met de twee bits heet in een computer het opdrachtregister (instruction register). Twee bits zijn genoeg voor vier opdrachten: 00 is +, 10 is −, 01 is ×, 11 is ÷. Een processor heeft er meer, maar het idee is hetzelfde: bits zeggen wat de besturing moet doen.', 'The 74HC74 with its two bits is called the instruction register in a computer. Two bits are enough for four instructions: 00 is +, 10 is −, 01 is ×, 11 is ÷. A processor has more, but the idea is the same: bits say what the control has to do.'] },
      { level: 2, h: ['Waarom geen natrillen?', 'Why no bouncing?'], p: ['De knop = heeft een schijfje en een 74HC14 tegen het natrillen. Deze vier knoppen niet. Trilt de knop × na, dan krijgt het vakje een paar tikken extra, maar elke keer met dezelfde bits. Het vakje onthoudt dus gewoon ×.', 'The = button has a disc and a 74HC14 against bouncing. These four buttons do not. If the × button bounces, the box gets a few extra ticks, but each time with the same bits. So the box simply remembers ×.'] },
    ],
    challenge: ['Reken (100 − 37) : 9 uit, met de rest. Hoeveel tikken duurt 15 × 17? En wat gebeurt er als je 200 + 100 doet?', 'Calculate (100 − 37) ÷ 9, with the remainder. How many ticks does 15 × 17 take? And what happens when you do 200 + 100?'],
    coach: ['Bedenk een som en reken hem eerst op papier uit, dan op de machine. Vraag bij elke knop wat er binnenin gebeurt: welk vakje gaat aan, wat doet de teller? Wie dat kan beantwoorden, kan uitleggen hoe een rekenmachine werkt.', 'Come up with a sum, work it out on paper first and then on the machine. At every button ask what happens inside: which box comes on, what does the counter do? Whoever can answer that can explain how a calculator works.'],
    sequence: [
      { W: true }, {}, ...op('P'), ...fast({}, 2), ...press(B(12)), ...tick(B(12), 2), ...op('X', 3), ...press(B(3)), ...tick(B(3), 14), ...fast(B(3), 4),
      ...op('D', 5), ...press(B(5)), ...tick(B(5), 9), ...op('Mi', 1), ...press(B(1)), ...tick(B(1), 2), ...fast(B(1), 9),
    ],
  };
}

void PRESS; void LOOSE;
