/**
 * Kern van Schakel: het breadboard, de onderdelen en de controles.
 * Geen DOM en geen 3D. Dit bestand draait ook in de tests.
 *
 * Eén beschrijving van een schakeling voedt alles: het 3D-beeld, de simulatie,
 * het stroompad en de netlijst-test. Een fout kan zo niet op één plek goed staan
 * en op een andere plek fout.
 */

export type Side = 'L' | 'R';
export type ChipType = '74HC08' | '74HC86' | '74HC283';
export type LedColor = 'red' | 'green' | 'yellow';

export interface Wire { t: 'wire'; from: string; to?: string; color?: string; toggle?: string; hi?: string; lo?: string }
export interface Res { t: 'res'; from: string; to: string; ohm: number }
export interface Led { t: 'led'; a: string; k: string; color: LedColor; id: string; label?: string }
export interface Btn { t: 'btn'; row: number; id: string }
export interface Npn { t: 'npn'; col: string; row: number }
export interface Chip { t: 'chip'; type: ChipType; row: number; id: string }
export interface Power { t: 'power'; side: Side }
export type Part = Wire | Res | Led | Btn | Npn | Chip | Power;

/** Stand van knoppen en ingangsdraadjes: true is ingedrukt of op plus. */
export type State = Record<string, boolean>;
/** Per LED-id: 1 is aan, 0 is uit. */
export type Leds = Record<string, number>;

export interface Check { p?: string[]; same?: [string, string][]; diff?: [string, string][] }

export interface Circuit {
  steps: { add: Part[] }[];
  inputs: { id: string }[];
  logic: (s: State) => Leds;
  /** true: de LED's worden ook uit de bedrading zelf berekend en vergeleken met logic. */
  simulate?: boolean;
  checks: Check[];
}

/** Eén gaatje op het bord. net is de metalen strip waar het gaatje aan vastzit. */
export interface Hole { col: string; row: number; net: string; key: string; rail?: boolean }

interface QuadDef { pins: 14; vcc: 14; gnd: 7; outs: Record<number, [number, number]>; fn: (a: number, b: number) => number }
interface AdderDef { pins: 16; vcc: 16; gnd: 8; adder: { a: number[]; b: number[]; cin: number; s: number[]; cout: number } }
type ChipDef = QuadDef | AdderDef;

const quad = (fn: (a: number, b: number) => number): QuadDef => ({ pins: 14, vcc: 14, gnd: 7, outs: { 3: [1, 2], 6: [4, 5], 8: [9, 10], 11: [12, 13] }, fn });

export const CHIPS: Record<ChipType, ChipDef> = {
  '74HC08': quad((a, b) => (a && b ? 1 : 0)),
  '74HC86': quad((a, b) => (a !== b ? 1 : 0)),
  '74HC283': { pins: 16, vcc: 16, gnd: 8, adder: { a: [5, 3, 14, 12], b: [6, 2, 15, 11], cin: 7, s: [4, 1, 13, 10], cout: 9 } },
};

/* ---------- Onderdelen maken (korte schrijfwijze voor de lessen) ---------- */
export const W = (from: string, to: string, color?: string): Wire => ({ t: 'wire', from, to, color });
/** Een ingangsdraadje dat de leerling in plus of min steekt. */
export const TG = (from: string, id: string, side: Side): Wire => ({ t: 'wire', from, toggle: id, hi: side + '+', lo: side + '-' });
export const R = (from: string, to: string, ohm: number): Res => ({ t: 'res', from, to, ohm });
export const LED = (a: string, k: string, color: LedColor, id: string, label?: string): Led => ({ t: 'led', a, k, color, id, label });
export const BTN = (row: number, id: string): Btn => ({ t: 'btn', row, id });
export const NPN = (col: string, row: number): Npn => ({ t: 'npn', col, row });
export const CHIP = (type: ChipType, row: number, id: string): Chip => ({ t: 'chip', type, row, id });
export const PWR = (side: Side): Power => ({ t: 'power', side });

/* ---------- Gaatjes en pootjes ---------- */
const LEFT = 'abcde';
const COLS = 'abcdefghij';
export const ROWS = 30;

/** 'a5' is kolom a, rij 5. 'L+' is de linker plus-rij; 'L+:12' kiest het gaatje bij rij 12. */
export function parseHole(h: string, partnerRow?: number): Hole {
  let m = /^([a-j])(\d+)$/.exec(h);
  if (m) { const row = +m[2]; return { col: m[1], row, net: 'r' + row + (LEFT.includes(m[1]) ? 'L' : 'R'), key: h }; }
  m = /^([LR][+-])(?::(\d+))?$/.exec(h);
  if (m) { const row = m[2] ? +m[2] : partnerRow ?? 1; return { col: m[1], row, net: m[1], key: m[1] + ':' + row, rail: true }; }
  throw new Error('Onbekend gat: ' + h);
}

/** Pin 1 zit linksboven; daarna tegen de klok in. De hoogste pin zit dus tegenover pin 1. */
export function pinHole(chip: Chip, n: number): string {
  const N = CHIPS[chip.type].pins, half = N / 2;
  if (n < 1 || n > N) throw new Error('Pin bestaat niet: ' + n);
  return n <= half ? 'e' + (chip.row + n - 1) : 'f' + (chip.row + (N - n));
}

/** Alle aansluitpunten van een onderdeel, in vaste volgorde. */
export function terminals(p: Part, state: State = {}): Hole[] {
  switch (p.t) {
    case 'wire': {
      const to = p.toggle ? (state[p.toggle] ? p.hi! : p.lo!) : p.to!;
      const b = parseHole(to, parseHole(p.from).row);
      return [parseHole(p.from, b.row), b];
    }
    case 'res': { const b = parseHole(p.to); const a = parseHole(p.from, b.row); return [a, parseHole(p.to, a.row)]; }
    case 'led': { const a = parseHole(p.a); return [a, parseHole(p.k, a.row)]; }
    case 'btn': return ['e' + p.row, 'f' + p.row, 'e' + (p.row + 2), 'f' + (p.row + 2)].map((h) => parseHole(h));
    case 'npn': return [0, 1, 2].map((i) => parseHole(p.col + (p.row + i)));
    case 'chip': { const out: Hole[] = []; for (let n = 1; n <= CHIPS[p.type].pins; n++) out.push(parseHole(pinHole(p, n))); return out; }
    case 'power': return [parseHole(p.side + '+:1'), parseHole(p.side + '-:1')];
  }
}

export const allParts = (c: Circuit): Part[] => c.steps.flatMap((s) => s.add);

/* ---------- Netten: wat zit elektrisch aan elkaar vast ---------- */
export interface Nets { net: (hole: string) => string; find: (net: string) => string; chips: Record<string, Chip> }

export function buildNets(c: Circuit, state: State = {}): Nets {
  const parent: Record<string, string> = {};
  const find = (x: string): string => { if (!(x in parent)) parent[x] = x; while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const union = (a: string, b: string) => { parent[find(a)] = find(b); };
  const chips: Record<string, Chip> = {};
  for (const p of allParts(c)) {
    if (p.t === 'wire') { const [a, b] = terminals(p, state); union(a.net, b.net); }
    if (p.t === 'chip') chips[p.id] = p;
    if (p.t === 'btn') {
      /* De pootjes tegenover elkaar zitten altijd aan elkaar; drukken verbindt de twee rijen. */
      union('r' + p.row + 'L', 'r' + p.row + 'R'); union('r' + (p.row + 2) + 'L', 'r' + (p.row + 2) + 'R');
      if (state[p.id]) union('r' + p.row + 'L', 'r' + (p.row + 2) + 'L');
    }
  }
  const net = (h: string): string => {
    const m = /^@(\w+)\.(\d+)$/.exec(h);
    return find(parseHole(m ? pinHole(chips[m[1]], +m[2]) : h).net);
  };
  return { net, find, chips };
}

/* ---------- Simulatie uit de bedrading, voor lessen met chips ---------- */
export function simulate(c: Circuit, state: State = {}): Leds {
  const N = buildNets(c, state), parts = allParts(c);
  const supply = parts.find((p): p is Power => p.t === 'power');
  if (!supply) throw new Error('Geen voeding');
  const hiNet = N.net(supply.side + '+'), loNet = N.net(supply.side + '-');
  const driver: Record<string, { chip: Chip; pin: number }> = {};
  for (const chip of Object.values(N.chips)) {
    const def = CHIPS[chip.type];
    if (N.net(pinHole(chip, def.vcc)) !== hiNet || N.net(pinHole(chip, def.gnd)) !== loNet) throw new Error(chip.id + ' heeft geen voeding');
    const outPins = 'outs' in def ? Object.keys(def.outs).map(Number) : [...def.adder.s, def.adder.cout];
    for (const pin of outPins) { const n = N.net(pinHole(chip, pin)); if (driver[n]) throw new Error('Twee uitgangen op één net'); driver[n] = { chip, pin }; }
  }
  const resistors = parts.filter((p): p is Res => p.t === 'res').map((p) => terminals(p).map((t) => N.find(t.net)));
  const busy: Record<string, boolean> = {};
  const strong = (n: string): number | null => {
    if (n === hiNet) return 1;
    if (n === loNet) return 0;
    const d = driver[n];
    if (!d) return null;
    if (busy[n]) throw new Error('Lus in de logica');
    busy[n] = true;
    const def = CHIPS[d.chip.type];
    const pv = (pin: number): number => { const v = value(N.net(pinHole(d.chip, pin))); if (v === null) throw new Error(d.chip.id + ' pin ' + pin + ' zweeft'); return v; };
    let out: number;
    if ('outs' in def) { const ins = def.outs[d.pin]; out = def.fn(pv(ins[0]), pv(ins[1])); }
    else {
      const ad = def.adder; let a = 0, b = 0;
      ad.a.forEach((p, i) => { a += pv(p) << i; }); ad.b.forEach((p, i) => { b += pv(p) << i; });
      const sum = a + b + pv(ad.cin), i = ad.s.indexOf(d.pin);
      out = i >= 0 ? (sum >> i) & 1 : (sum >> 4) & 1;
    }
    busy[n] = false;
    return out;
  };
  /** Een sterk signaal, of anders het signaal aan de andere kant van één weerstand. */
  const value = (n: string): number | null => {
    const s = strong(n);
    if (s !== null) return s;
    for (const [x, y] of resistors) { const other = x === n ? y : y === n ? x : null; if (other !== null) { const v = strong(other); if (v !== null) return v; } }
    return null;
  };
  const out: Leds = {};
  for (const p of parts) if (p.t === 'led') { const [a, k] = terminals(p); out[p.id] = value(N.find(a.net)) === 1 && value(N.find(k.net)) === 0 ? 1 : 0; }
  return out;
}

/* ---------- Stroompad: de weg van plus, door een brandend lampje, naar min ---------- */
export interface FlowStep { from: Hole; to: Hole; part: Part | null }
export interface FlowPath { led: string; steps: FlowStep[] }

const order = (h: Hole): number => (h.rail ? h.row : COLS.indexOf(h.col));

export function flowPaths(c: Circuit, state: State, leds: Leds): FlowPath[] {
  const parts = allParts(c), supply = parts.find((p): p is Power => p.t === 'power');
  if (!supply) return [];
  const N = buildNets(c, state);
  const plusNet = N.net(supply.side + '+'), minNet = N.net(supply.side + '-');
  const holes = new Map<string, Hole>();
  const adj = new Map<string, { to: string; part: Part | null }[]>();
  const link = (a: Hole, b: Hole, part: Part | null) => {
    for (const h of [a, b]) { if (!holes.has(h.key)) { holes.set(h.key, h); adj.set(h.key, []); } }
    adj.get(a.key)!.push({ to: b.key, part }); adj.get(b.key)!.push({ to: a.key, part });
  };
  for (const p of parts) {
    const t = terminals(p, state);
    t.forEach((h) => { if (!holes.has(h.key)) { holes.set(h.key, h); adj.set(h.key, []); } });
    if (p.t === 'wire' || p.t === 'res') link(t[0], t[1], p);
    if (p.t === 'btn') { link(t[0], t[1], p); link(t[2], t[3], p); if (state[p.id]) { link(t[0], t[2], p); link(t[1], t[3], p); } }
    if (p.t === 'npn') link(t[0], t[2], p);
    if (p.t === 'chip') {
      const def = CHIPS[p.type], outs = 'outs' in def ? Object.keys(def.outs).map(Number) : [...def.adder.s, def.adder.cout];
      for (const pin of outs) link(t[def.vcc - 1], t[pin - 1], p);
    }
  }
  /* Gaatjes op dezelfde strip zitten onder het bord aan elkaar. */
  const strips = new Map<string, Hole[]>();
  for (const h of holes.values()) { const list = strips.get(h.net) ?? []; list.push(h); strips.set(h.net, list); }
  for (const list of strips.values()) { list.sort((a, b) => order(a) - order(b)); for (let i = 0; i < list.length - 1; i++) link(list[i], list[i + 1], null); }

  const walk = (start: string, goal: string, avoid: string): FlowStep[] | null => {
    const prev = new Map<string, { from: string; part: Part | null }>(), queue = [start], seen = new Set([start]);
    while (queue.length) {
      const cur = queue.shift()!;
      if (cur === goal) {
        const steps: FlowStep[] = [];
        for (let k = goal; k !== start;) { const p = prev.get(k)!; steps.unshift({ from: holes.get(p.from)!, to: holes.get(k)!, part: p.part }); k = p.from; }
        return steps;
      }
      for (const e of adj.get(cur) ?? []) {
        if (seen.has(e.to) || (e.to !== goal && N.find(holes.get(e.to)!.net) === avoid)) continue;
        seen.add(e.to); prev.set(e.to, { from: cur, part: e.part }); queue.push(e.to);
      }
    }
    return null;
  };
  const [plus, min] = terminals(supply);
  const out: FlowPath[] = [];
  for (const p of parts) {
    if (p.t !== 'led' || !leds[p.id]) continue;
    const [a, k] = terminals(p);
    const up = walk(plus.key, a.key, minNet), down = walk(k.key, min.key, plusNet);
    if (up && down) out.push({ led: p.id, steps: [...up, { from: a, to: k, part: p }, ...down] });
  }
  return out;
}

/* ---------- Controle van een hele schakeling. Een lege lijst betekent: goed. ---------- */
export function checkCircuit(c: Circuit): string[] {
  const errors: string[] = [], parts = allParts(c);
  if (!parts.length) return errors;
  const used = new Set<string>();
  for (const p of parts) for (const t of terminals(p)) {
    if (t.row < 1 || t.row > ROWS) errors.push('Gat buiten het bord: ' + t.key);
    if (used.has(t.key)) errors.push('Twee pootjes in gat ' + t.key);
    used.add(t.key);
  }
  const ids = c.inputs.map((i) => i.id);
  for (let m = 0; m < 1 << ids.length; m++) {
    const st: State = {};
    ids.forEach((id, i) => { st[id] = !!(m & (1 << i)); });
    const label = JSON.stringify(st), N = buildNets(c, st);
    for (const side of ['L', 'R']) if (N.net(side + '+') === N.net(side + '-')) errors.push('Kortsluiting tussen plus en min bij ' + label);
    if (N.net('L+') === N.net('R-') || N.net('R+') === N.net('L-')) errors.push('Kortsluiting tussen links en rechts bij ' + label);
    const want = c.logic(st);
    if (c.simulate) {
      try {
        const sim = simulate(c, st);
        for (const k of Object.keys(want)) if ((want[k] ? 1 : 0) !== sim[k]) errors.push('LED ' + k + ' wijkt af bij ' + label);
      } catch (e) { errors.push((e as Error).message + ' bij ' + label); }
    }
    const lit = Object.keys(want).filter((k) => want[k]), paths = flowPaths(c, st, want);
    for (const k of lit) if (!paths.some((p) => p.led === k)) errors.push('LED ' + k + ' brandt zonder gesloten kring bij ' + label);
  }
  for (const chk of c.checks) {
    const st: State = {};
    (chk.p ?? []).forEach((id) => { st[id] = true; });
    const N = buildNets(c, st);
    (chk.same ?? []).forEach(([a, b]) => { if (N.net(a) !== N.net(b)) errors.push(a + ' hoort verbonden te zijn met ' + b); });
    (chk.diff ?? []).forEach(([a, b]) => { if (N.net(a) === N.net(b)) errors.push(a + ' mag niet verbonden zijn met ' + b); });
  }
  return errors;
}

/** Het getal dat vier ingangen samen voorstellen, bijvoorbeeld A1 tot en met A4. */
export const num = (s: State, k: string): number => (s[k + '1'] ? 1 : 0) + (s[k + '2'] ? 2 : 0) + (s[k + '3'] ? 4 : 0) + (s[k + '4'] ? 8 : 0);
