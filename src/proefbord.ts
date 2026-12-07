import { scoped } from './profiles';
/**
 * Het proefbord: zelf onderdelen op een prikbord op je scherm zetten, in 3D of plat van boven.
 * Je sleept onderdelen erop, verschuift en draait ze, en Schakel rekent meteen na wat er gebeurt.
 * Gaat er iets mis, dan zegt het proefbord wat er gebeurt, waarom, en hoe je het oplost.
 * Een les kun je hier stap voor stap nabouwen, of in zijn geheel openen en veranderen.
 */
import { BTN, CHIP, CHIPS, LED, NPN, R, W, allParts, flowPaths, settle, terminals, type ChipType, type Circuit, type Leds, type Mem, type Part, type State } from './core';
import type { Lesson } from './content/types';
import { t } from './i18n';
import { BASE, COLS, buildProgress, compareLesson, diagnose, explain, flipPart, holeName, moveEnd, movePart, offBy, partName, pinned, placeProblem, proefbordCircuit, rotatePart, twoLegged, type Problem } from './proefbord-core';
import { $, C, rich, view } from './shared';
import type { Stage } from './stage';

const KEY = 'schakel.proefbord';
const X: Record<string, number> = { 'L+': 10, 'L-': 24, a: 44, b: 58, c: 72, d: 86, e: 100, f: 128, g: 142, h: 156, i: 170, j: 184, 'R+': 204, 'R-': 218 };
const Y = (r: number) => 14 + (r - 1) * 14;
const WIRE_COLORS = ['orange', 'blue', 'green', 'purple', 'yellow'];
const HEX: Record<string, string> = { orange: '#e8730c', blue: '#3b7de2', green: '#2fb457', purple: '#8a4fd3', yellow: '#e0b000', red: '#e23b3b', black: '#1b222b' };

interface Goal { title: string; hint: string; check: (sim: Sim) => boolean }
interface Sim { parts: Part[]; buttons: string[]; leds: string[]; run: (st: State) => Leds | null }
type Mode = 'vrij' | 'bouw' | 'bewerk';

/** Varianten op de lessen, voor wie het nog eens wil doen maar net anders. Les-slug → nummers van de opdrachten hieronder. */
export const VARIANTS: Record<string, number[]> = {
  'de-seinlamp': [8], 'de-omkeerder': [8], 'het-alarm': [6], 'het-geheime-slot': [4, 5, 9], 'de-traplamp': [7], 'het-slot-zonder-chip': [4], 'het-rustlampje': [5, 9],
};

export { onProefbord } from './proefbord-core';

/** Het proefbord dat nu open staat, zodat de navigatie het netjes kan opruimen. */
let leave: (() => void) | null = null;
export function leaveProefbord(): void { leave?.(); leave = null; }

/** start: het nummer van een opdracht, of een les met de manier waarop je hem opent. */
export function renderProefbord(start: number | { lesson: Lesson; mode: 'bouw' | 'bewerk' } = 0): void {
  leaveProefbord();
  const lesson = typeof start === 'object' ? start.lesson : null;
  let mode: Mode = typeof start === 'object' ? start.mode : 'vrij';
  const rows = lesson?.rows ?? 30;
  const store = () => scoped(KEY + (lesson ? '.' + mode + '.' + lesson.slug : ''));
  /** Wat er vast op het bord zit en niet weg kan: de voeding, en op het vrije bord de verbindingen onderaan. */
  const fixed = (p: Part) => p.t === 'power' || BASE.includes(p);
  const powerOf = (): Part[] => lesson ? allParts(lesson).filter((p) => p.t === 'power') : [];
  const fresh = (): Part[] => mode === 'bewerk' && lesson ? allParts(lesson).map(pinned) : powerOf();
  const load = (): Part[] => {
    try { const saved = JSON.parse(localStorage.getItem(store()) ?? 'null') as Part[] | null; if (Array.isArray(saved)) return lesson ? [...powerOf(), ...saved.filter((p) => p.t !== 'power')] : saved; } catch { /* een leeg bord */ }
    return fresh();
  };
  let parts = load();
  const keep = () => { try { localStorage.setItem(store(), JSON.stringify(parts.filter((p) => !fixed(p)))); } catch { /* alleen voor dit bezoek */ } };

  let tool = 'kies', first: string | null = null, sel: Part | null = null, state: State = {}, mem: Mem = {}, goal = typeof start === 'number' ? start : 0, message = '';
  let step = 0, help = true, flat = false, stage: Stage | null = null, ticker = 0, built = '', looked = '';
  try { flat = localStorage.getItem(KEY + '.plat') === '1'; } catch { /* standaard 3D */ }
  const ids = (kind: 'btn' | 'led' | 'chip'): string[] => parts.filter((p) => p.t === kind).map((p) => (p as { id: string }).id);
  const nextId = (prefix: string, kind: 'btn' | 'led' | 'chip') => { let n = 1; while (ids(kind).includes(prefix + n)) n++; return prefix + n; };
  const circuit = (list: Part[] = parts): Circuit => (lesson ? { ...lesson, steps: [{ add: list }] } : proefbordCircuit(list));
  const all = (): Part[] => (lesson ? parts : [...BASE, ...parts]);

  /* ---------- De opdrachten van het vrije bord ---------- */
  const sim = (): Sim => ({ parts, buttons: ids('btn'), leds: ids('led'), run: (st) => { try { return settle(circuit(), st).leds; } catch { return null; } } });
  const combos = (buttons: string[]): State[] => Array.from({ length: 1 << buttons.length }, (_, m) => Object.fromEntries(buttons.map((b, i) => [b, !!(m & (1 << i))])));
  const withBrake = (st: State, leds: Leds): boolean => flowPaths(circuit(), st, leds).every((p) => p.steps.some((s) => s.part?.t === 'res' || s.part?.t === 'chip'));
  /** Een opdracht als tabel: voor elke stand van de eerste knoppen moeten de eerste lampjes precies dit doen. */
  const spec = (nb: number, nl: number, want: (b: boolean[]) => boolean[]) => (s: Sim): boolean =>
    s.buttons.length >= nb && s.leds.length >= nl && combos(s.buttons.slice(0, nb)).every((st) => {
      const o = s.run(st);
      if (!o) return false;
      const w = want(s.buttons.slice(0, nb).map((k) => !!st[k]));
      return w.every((v, i) => !!o[s.leds[i]] === v) && withBrake(st, o);
    });
  const GOALS: Goal[] = [
    { title: t('Laat een lampje branden'), hint: t('Plus, een stroomrem, een lampje met de lange poot naar plus, en terug naar min.'), check: (s) => { const o = s.run({}); return !!o && s.leds.some((l) => o[l]) && withBrake({}, o); } },
    { title: t('Een lampje met een knop'), hint: t('Het lampje brandt alleen zolang je de knop indrukt.'), check: (s) => s.buttons.length > 0 && s.leds.length > 0 && combos(s.buttons.slice(0, 1)).every((st) => { const o = s.run(st); return !!o && !!o[s.leds[0]] === !!st[s.buttons[0]]; }) },
    { title: t('De omkeerder'), hint: t('Het lampje brandt, en gaat uit als je drukt. Gebruik een stroomdeurtje.'), check: (s) => s.buttons.length > 0 && s.leds.length > 0 && combos(s.buttons.slice(0, 1)).every((st) => { const o = s.run(st); return !!o && !!o[s.leds[0]] === !st[s.buttons[0]]; }) },
    { title: t('Het geheime slot'), hint: t('Twee knoppen. Het lampje brandt alleen als je ze allebei indrukt.'), check: (s) => s.buttons.length > 1 && s.leds.length > 0 && combos(s.buttons.slice(0, 2)).every((st) => { const o = s.run(st); return !!o && !!o[s.leds[0]] === (!!st[s.buttons[0]] && !!st[s.buttons[1]]); }) },
    { title: t('Slot met drie knoppen'), hint: t('Het lampje brandt alleen als alle drie de knoppen zijn ingedrukt. Tip: drie knoppen achter elkaar, of twee EN-poorten.'), check: spec(3, 1, (b) => [b[0] && b[1] && b[2]]) },
    { title: t('Deurbel met twee knoppen'), hint: t('Welke knop je ook indrukt, het lampje brandt. Tip: twee knoppen naast elkaar.'), check: spec(2, 1, (b) => [b[0] || b[1]]) },
    { title: t('Alarm met drie ramen'), hint: t('Het lampje brandt, behalve als alle drie de knoppen zijn ingedrukt. Tip: een 74HC00, of drie stroomdeurtjes.'), check: spec(3, 1, (b) => [!(b[0] && b[1] && b[2])]) },
    { title: t('Traplamp met drie knoppen'), hint: t('Elke knop zet het lampje om. Tip: twee XOR-poorten van de 74HC86 achter elkaar.'), check: spec(3, 1, (b) => [b[0] !== b[1] !== b[2]]) },
    { title: t('Twee lampjes, één knop'), hint: t('Lampje 1 brandt als de knop los is, lampje 2 als je drukt. Tip: een omkeerder voor lampje 1.'), check: spec(1, 2, (b) => [!b[0], b[0]]) },
    { title: t('Alleen A, niet B'), hint: t('Het lampje brandt als je A indrukt, maar niet als B ook is ingedrukt.'), check: spec(2, 1, (b) => [b[0] && !b[1]]) }
  ];

  /* ---------- Een les nabouwen ---------- */
  const progress = () => buildProgress(lesson!.steps, parts);
  /** De onderdelen die je bij deze stap nog moet neerzetten. */
  const todo = (): Part[] => (lesson && mode === 'bouw' ? progress().missing[step] ?? [] : []);
  const stepDone = (i: number) => !!lesson && progress().missing.slice(0, i + 1).every((m) => m.length === 0);

  /* ---------- Onderdelen neerzetten, verschuiven, draaien ---------- */
  const say = (problem: 'buiten' | 'bezet' | null) => (problem === 'buiten' ? t('Dat past niet op het bord.') : problem === 'bezet' ? t('Daar zit al iets.') : '');
  /** Zet een onderdeel neer als het past. replaced is het onderdeel dat het vervangt, bij verschuiven. */
  const put = (part: Part, replaced?: Part): boolean => {
    const others = all().filter((p) => p !== replaced), why = placeProblem(others, part, rows);
    if (why) { message = say(why); return false; }
    if (replaced) parts[parts.indexOf(replaced)] = part; else parts.push(part);
    if (sel === replaced || !replaced) sel = part;
    keep(); return true;
  };
  /** Een onderdeel uit de les op een plek: het schuift mee, zodat pootje 1 in dit gaatje komt. */
  const fromLesson = (want: Part, at: string): Part | null => {
    const [h] = terminals(pinned(want)), to = /^([LR][+-]):(\d+)$/.exec(at) ?? /^([a-j])(\d+)$/.exec(at)!;
    return movePart(want, COLS.indexOf(to[1]) - COLS.indexOf(h.col), +to[2] - h.row, rows);
  };
  /** Een nieuw onderdeel met een vaste vorm, in dit gaatje. Twee pootjes komen onder elkaar. */
  const fresh2 = (kind: string, at: string): Part | null => {
    const m = /^([LR][+-]):(\d+)$/.exec(at) ?? /^([a-j])(\d+)$/.exec(at)!, col = m[1], row = +m[2];
    const span = kind === 'led' ? 1 : kind === 'wire' ? 3 : 4, down = row + span <= rows ? span : -span, other = holeName(col, row + down);
    if (kind === 'wire') return { ...W(at, other), color: WIRE_COLORS[parts.filter((p) => p.t === 'wire').length % WIRE_COLORS.length] };
    if (kind === 'led') return LED(at, other, (['red', 'green', 'yellow'] as const)[ids('led').length % 3], nextId('D', 'led'));
    if (kind.startsWith('res:')) return R(at, other, +kind.slice(4));
    if (kind === 'btn') { if (col !== 'e' && col !== 'f') { message = t('Een knop staat over de gleuf. Zet hem in kolom e of f.'); return null; } return BTN(Math.min(row, rows - 2), nextId('K', 'btn')); }
    if (kind === 'npn') { if (col.length === 2) { message = t('Zet het stroomdeurtje in het middenveld.'); return null; } return NPN(col, Math.min(row, rows - 2)); }
    if (kind.startsWith('chip:')) {
      const type = kind.slice(5) as ChipType;
      if (col !== 'e' && col !== 'f') { message = t('Een blokje staat over de gleuf. Zet pootje 1 in kolom e.'); return null; }
      return CHIP(type, Math.min(row, rows - CHIPS[type].pins / 2 + 1), nextId('U', 'chip'));
    }
    if (kind.startsWith('les:')) { const want = todo()[+kind.slice(4)]; return want ? fromLesson(want, at) : null; }
    return null;
  };
  /** Wat er gebeurt als je met het gekozen gereedschap op het bord tikt. */
  const tap = (hole: string | null, part: Part | null): void => {
    message = '';
    if (tool === 'kies') { sel = part && !fixed(part) ? part : null; if (part && fixed(part)) message = t('De voeding zit vast. Die hoef je niet te verplaatsen.'); return; }
    if (tool === 'gum') {
      if (part && !fixed(part)) { parts.splice(parts.indexOf(part), 1); if (sel === part) sel = null; keep(); } else message = part ? t('De voeding zit vast. Die hoef je niet te verplaatsen.') : t('Hier zit niets om weg te halen.');
      return;
    }
    if (tool === 'druk') { if (part?.t === 'btn') { state = { ...state, [part.id]: !state[part.id] }; } else message = t('Tik op een knop om hem in te drukken.'); return; }
    if (!hole) { message = t('Tik precies op een gaatje.'); return; }
    if ((tool === 'wire' || tool.startsWith('res:') || tool === 'led')) {
      if (!first) { first = hole; message = tool === 'led' ? t('Nu het gaatje voor de korte poot.') : t('Nu het tweede gaatje.'); return; }
      if (first === hole) { first = null; return; }
      const a = first; first = null;
      const part2 = tool === 'wire' ? { ...W(a, hole), color: WIRE_COLORS[parts.filter((p) => p.t === 'wire').length % WIRE_COLORS.length] } : tool === 'led' ? LED(a, hole, (['red', 'green', 'yellow'] as const)[ids('led').length % 3], nextId('D', 'led')) : R(a, hole, +tool.slice(4));
      put(part2);
      return;
    }
    const made = fresh2(tool, hole);
    if (made && put(made) && tool.startsWith('les:')) tool = todo().length ? 'les:0' : 'kies';
  };
  const drop = (kind: string, hole: string | null): void => {
    message = '';
    if (!hole) { message = t('Laat het onderdeel los boven een gaatje.'); return; }
    first = null;
    const made = fresh2(kind, hole);
    if (made) put(made);
  };
  const act = (what: string): void => {
    message = '';
    if (!sel) return;
    const cur = sel;
    const moved = (p: Part | null, why: string) => { if (p) put(p, cur); else message = why; };
    if (what === 'up' || what === 'down' || what === 'left' || what === 'right') moved(movePart(cur, what === 'left' ? -1 : what === 'right' ? 1 : 0, what === 'up' ? -1 : what === 'down' ? 1 : 0, rows), t('Verder kan niet: dan valt het van het bord.'));
    else if (what === 'rotate') moved(rotatePart(cur, rows), twoLegged(cur) ? t('Draaien kan hier niet: dan valt het van het bord.') : cur.t === 'npn' ? t('Een stroomdeurtje staat altijd met zijn drie pootjes onder elkaar. Schuif het naar een andere plek als je het anders wilt.') : t('Een knop, blokje of schermpje staat altijd over de gleuf in het midden. Draaien kan dus niet. Schuif het omhoog of omlaag.'));
    else if (what === 'flip') moved(flipPart(cur), t('Omdraaien kan alleen bij onderdelen met twee pootjes.'));
    else if (what === 'del') { parts.splice(parts.indexOf(cur), 1); sel = null; keep(); }
    else if (what === 'done') sel = null;
  };

  /* ---------- Tekenen ---------- */
  const svgPart = (p: Part, leds: Leds, cls: string): string => {
    const hs = terminals(p, state).map((h) => [X[h.col], Y(h.row)] as const);
    const g = (inner: string) => '<g class="' + cls + '">' + inner + '</g>';
    switch (p.t) {
      case 'wire': return g('<line x1="' + hs[0][0] + '" y1="' + hs[0][1] + '" x2="' + hs[1][0] + '" y2="' + hs[1][1] + '" stroke="' + (HEX[p.color ?? ''] ?? p.color ?? (p.toggle ? HEX.orange : HEX.blue)) + '" stroke-width="4" stroke-linecap="round"/>');
      case 'res': case 'ldr': case 'cap': { const [a, b] = hs, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, label = p.t === 'res' ? (p.ohm >= 1000 ? p.ohm / 1000 + 'k' : String(p.ohm)) : p.t === 'cap' ? (p.uf >= 1 ? p.uf + 'µ' : 'C') : 'L'; return g('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#8a929b" stroke-width="2"/><rect x="' + (mx - 7) + '" y="' + (my - 4) + '" width="14" height="8" rx="3" fill="' + (p.t === 'res' ? '#d9c08c' : p.t === 'cap' ? '#6f8fc2' : '#c98a55') + '"/><text x="' + mx + '" y="' + (my + 2.6) + '" font-size="6" text-anchor="middle" fill="#1d1a12">' + label + '</text>'); }
      case 'led': { const [a, k] = hs, mx = (a[0] + k[0]) / 2, my = (a[1] + k[1]) / 2, c = { red: '#e23b3b', green: '#2fb457', yellow: '#e0b000' }[p.color], on = !!leds[p.id]; return g('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + k[0] + '" y2="' + k[1] + '" stroke="#8a929b" stroke-width="2"/>' + (on ? '<circle cx="' + mx + '" cy="' + my + '" r="13" fill="' + c + '" opacity="0.35"/>' : '') + '<circle cx="' + mx + '" cy="' + my + '" r="6.5" fill="' + c + '" opacity="' + (on ? 1 : 0.45) + '" stroke="#00000033"/><text x="' + (a[0] + 5) + '" y="' + (a[1] - 3) + '" font-size="7" fill="currentColor">+</text><text x="' + (mx + 8) + '" y="' + (my + 3) + '" font-size="7" fill="currentColor">' + (p.label ?? p.id) + '</text>'); }
      case 'btn': return g('<rect x="' + (X.e - 6) + '" y="' + (Y(p.row) - 6) + '" width="' + (X.f - X.e + 12) + '" height="40" rx="4" fill="#2a3138"/><circle cx="' + (X.e + X.f) / 2 + '" cy="' + Y(p.row + 1) + '" r="9" fill="' + (state[p.id] ? '#1b4fa0' : '#3b7de2') + '"/><text x="' + (X.e + X.f) / 2 + '" y="' + (Y(p.row + 1) + 3) + '" font-size="8" text-anchor="middle" fill="#fff">' + p.id + '</text>');
      case 'npn': { const x = X[p.col]; return g('<path d="M' + (x - 2) + ' ' + (Y(p.row) - 6) + ' a8 18 0 0 0 0 ' + (Y(p.row + 2) - Y(p.row) + 12) + 'z" fill="#23272c"/><rect x="' + (x - 3) + '" y="' + (Y(p.row) - 6) + '" width="5" height="' + (Y(p.row + 2) - Y(p.row) + 12) + '" fill="#3a4047"/>'); }
      case 'chip': { const half = CHIPS[p.type].pins / 2, top = Y(p.row) - 6, h = Y(p.row + half - 1) - Y(p.row) + 12; return g('<rect x="' + (X.e - 4) + '" y="' + top + '" width="' + (X.f - X.e + 8) + '" height="' + h + '" rx="2" fill="#17191c"/><path d="M' + ((X.e + X.f) / 2 - 5) + ' ' + top + ' a5 5 0 0 0 10 0z" fill="#59616b"/><text x="' + (X.e + X.f) / 2 + '" y="' + (top + h / 2) + '" font-size="7" text-anchor="middle" fill="#e9eff4" transform="rotate(90 ' + (X.e + X.f) / 2 + ' ' + (top + h / 2) + ')">' + p.type + '</text>'); }
      case 'seg': return g('<rect x="' + (X.c - 5) + '" y="' + (Y(p.row) - 6) + '" width="' + (X.g - X.c + 10) + '" height="' + (Y(p.row + 4) - Y(p.row) + 12) + '" rx="3" fill="#1b1f24"/><text x="' + (X.e + X.f) / 2 + '" y="' + (Y(p.row + 2) + 4) + '" font-size="12" text-anchor="middle" fill="#ff5050">8</text>');
      default: return '';
    }
  };
  const order = (p: Part) => (p.t === 'chip' || p.t === 'btn' || p.t === 'npn' || p.t === 'seg' ? 0 : p.t === 'led' ? 2 : 1);
  const svg = (leds: Leds, bad: Part[], ghosts: Part[]): string => {
    const H = Y(rows) + 12;
    const holes = COLS.map((c) => Array.from({ length: rows }, (_, r) => '<circle class="ph' + (first === holeName(c, r + 1) ? ' sel' : '') + '" cx="' + X[c] + '" cy="' + Y(r + 1) + '" r="2.6"/>').join('')).join('');
    const labels = COLS.map((c) => '<text x="' + X[c] + '" y="6" font-size="7" text-anchor="middle" fill="currentColor">' + (c.length === 2 ? (c[1] === '+' ? '+' : '−') : c) + '</text>').join('') +
      Array.from({ length: rows }, (_, i) => i + 1).filter((r) => r === 1 || r % 5 === 0).map((r) => '<text x="114" y="' + (Y(r) + 2.5) + '" font-size="6.5" text-anchor="middle" fill="currentColor">' + r + '</text>').join('');
    const shown = [...parts].filter((p) => p.t !== 'power').sort((a, b) => order(a) - order(b));
    return '<svg class="pb" viewBox="0 0 230 ' + (H + 2) + '" role="application" aria-label="' + t('Prikbord van boven') + '"><rect x="2" y="0" width="226" height="' + H + '" rx="6" fill="#eeeae0"/><rect x="108" y="8" width="12" height="' + (H - 12) + '" fill="#d5cebf"/>' +
      '<path d="M10 8V' + H + 'M204 8V' + H + '" stroke="#c93434" stroke-width="0.8" opacity="0.5"/><path d="M24 8V' + H + 'M218 8V' + H + '" stroke="#2459b8" stroke-width="0.8" opacity="0.5"/>' +
      labels + holes + ghosts.map((p) => svgPart(p, {}, 'ghost')).join('') + shown.map((p) => svgPart(p, leds, p === sel ? 'picked' : bad.includes(p) ? 'bad' : '')).join('') +
      (sel ? terminals(sel, state).map((h) => '<circle class="end" cx="' + X[h.col] + '" cy="' + Y(h.row) + '" r="5"/>').join('') : '') + '</svg>';
  };

  const toolList = (): [string, string][] => {
    const base: [string, string][] = [['kies', t('Kiezen en schuiven')]];
    if (lesson && mode === 'bouw') return [...base, ...todo().map((p, i): [string, string] => ['les:' + i, partName(p)]), ['gum', t('Gum')]];
    const chips = ['74HC08', '74HC00', '74HC86', ...(lesson ? allParts(lesson).filter((p): p is Extract<Part, { t: 'chip' }> => p.t === 'chip').map((p) => p.type) : [])];
    return [...base, ['wire', t('Draadje')], ['res:220', t('Stroomrem 220')], ['res:1000', t('Stroomrem 1k')], ['res:10000', t('Stroomrem 10k')], ['led', t('Lampje')], ['btn', t('Knop')], ['npn', t('Stroomdeurtje')],
      ...[...new Set(chips)].map((c): [string, string] => ['chip:' + c, c]), ['gum', t('Gum')], ['druk', t('Knoppen indrukken')]];
  };
  const hint = (): string => message || (tool === 'kies' ? (sel ? t('Sleep het onderdeel, of een geel rondje om één pootje te verzetten. Of gebruik de pijltjes.') : t('Tik op een onderdeel om het te kiezen. Sleep een onderdeel uit de lijst naar het bord.')) : tool === 'gum' ? t('Tik op een onderdeel om het weg te halen.') : tool === 'druk' ? t('Tik op een knop op het bord om hem in te drukken of los te laten.') : first ? t('Gekozen: ') + first + '.' : tool.startsWith('les:') ? t('Tik op het gaatje voor het eerste pootje, of sleep het onderdeel naar het bord.') : t('Tik op een gaatje, of sleep het onderdeel naar het bord.'));

  const pressers = (): string => {
    if (lesson) return lesson.inputs.filter((i) => i.kind !== 'clock' && i.kind !== 'fast').map((i) => '<button class="tog press" type="button" aria-pressed="' + !!state[i.id] + '" data-in="' + i.id + '">' + i.label + '<small>' + (state[i.id] ? (i.kind === 'press' ? i.on ?? t('ingedrukt') : '1') : i.kind === 'press' ? i.off ?? t('los') : '0') + '</small></button>').join('');
    return ids('btn').map((b) => '<button class="tog press" type="button" aria-pressed="' + !!state[b] + '" data-in="' + b + '">' + t('Knop ') + b + '<small>' + (state[b] ? t('ingedrukt') : t('los')) + '</small></button>').join('');
  };

  const task = (): string => {
    if (!lesson) {
      const done = GOALS[goal].check(sim());
      return '<h2>' + t('Opdracht') + '</h2><div class="row">' + GOALS.map((g, i) => '<button class="chip" type="button" aria-pressed="' + (i === goal) + '" data-goal="' + i + '">' + g.title + '</button>').join('') + '</div>' +
        '<p>' + GOALS[goal].hint + '</p><p class="say' + (done ? ' good' : '') + '" aria-live="polite">' + (done ? t('Gelukt! De schakeling doet precies wat de opdracht vraagt.') : t('Nog niet. Bouw verder of probeer de knoppen uit.')) + '</p>';
    }
    const modes = '<div class="row" role="group" aria-label="' + t('Hoe wil je werken?') + '"><button class="chip" type="button" data-mode="bouw" aria-pressed="' + (mode === 'bouw') + '">' + t('Zelf bouwen, stap voor stap') + '</button><button class="chip" type="button" data-mode="bewerk" aria-pressed="' + (mode === 'bewerk') + '">' + t('Bewerken en uitproberen') + '</button></div>';
    if (mode === 'bewerk') {
      const diff = compareLesson(lesson, parts);
      return modes + '<p>' + t('De hele schakeling van de les staat op het bord. Verander iets en kijk wat er gebeurt: verschuif een draadje, draai een lampje om of haal een stroomrem weg.') + '</p>' +
        (diff.length ? '<div class="pb-diff"><p class="say">' + t('Je versie doet iets anders dan de les:') + '</p><ul>' + diff.slice(0, 4).map((d) => '<li>' + d + '</li>').join('') + '</ul></div>' : '<p class="say good">' + t('Je versie doet nog precies wat de les vraagt.') + '</p>') +
        '<div class="row"><button class="btn" type="button" data-reset>' + t('Zet terug zoals in de les') + '</button></div>';
    }
    const L = lesson, missing = progress().missing, s = L.steps[step], ok = missing[step].length === 0, last = step === L.steps.length - 1;
    const wrong = progress().extra.filter((p) => !fixed(p)).map((p) => { const near = todo().map((w) => offBy(p, w)).find(Boolean); return near ? cap(partName(p)) + ' ' + near + '.' : ''; }).filter(Boolean);
    return modes + '<div class="card step"><div class="count"><span>' + t('Stap ') + (step + 1) + t(' van ') + L.steps.length + '</span><span class="dots">' + L.steps.map((_, i) => '<i class="' + (missing[i].length === 0 ? 'on' : '') + '"></i>').join('') + '</span></div>' +
      '<p>' + rich(s.text) + '</p><p class="why"><b>' + t('Waarom?') + '</b> ' + s.why + '</p>' +
      '<p class="say' + (ok ? ' good' : '') + '" aria-live="polite">' + (ok ? (last && stepDone(step) ? t('Alles staat erop! Probeer de knoppen hieronder.') : t('Deze stap klopt.')) : (missing[step].length === 1 ? t('Nog 1 onderdeel neer te zetten.') : t('Nog ') + missing[step].length + t(' onderdelen neer te zetten.'))) + '</p>' +
      (wrong.length ? '<ul class="pb-notes">' + wrong.map((w) => '<li>' + w + '</li>').join('') + '</ul>' : '') +
      '<label class="note"><input type="checkbox" data-help' + (help ? ' checked' : '') + '> ' + t('Laat doorzichtig zien waar het moet') + '</label>' +
      '<div class="row" style="margin-top:10px"><button class="btn" type="button" data-step="-1"' + (step ? '' : ' disabled') + '>' + t('Vorige stap') + '</button>' + (last ? '<a class="btn primary" href="#les-' + L.id + '">' + t('Terug naar de les') + '</a>' : '<button class="btn primary" type="button" data-step="1">' + (ok ? t('Volgende stap') : t('Sla deze stap over')) + '</button>') + '</div></div>';
  };

  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const problemList = (list: Problem[]): string => list.map((p) => '<li class="pb-' + p.level + '"><b>' + (p.level === 'fout' ? t('Fout: ') : p.level === 'let' ? t('Let op: ') : t('Tip: ')) + p.what + '</b><details><summary>' + t('Wat gebeurt er en waarom?') + '</summary><p>' + p.why + '</p><p><b>' + t('Zo los je het op:') + '</b> ' + p.fix + '</p></details></li>').join('');

  const draw = (): void => {
    const c = circuit(all()), { leds, problems } = diagnose(c, state, mem), bad = problems.filter((p) => p.level !== 'tip').flatMap((p) => p.parts);
    const ghosts = lesson && mode === 'bouw' && help ? todo() : [];
    $('#pb-task').innerHTML = task();
    $('#pb-tools').innerHTML = toolList().map(([k, label]) => '<button class="chip" type="button" aria-pressed="' + (k === tool) + '" data-tool="' + k + '">' + label + '</button>').join('');
    $('#pb-say').textContent = hint();
    $('#pb-sel').innerHTML = sel ? '<b>' + t('Gekozen: ') + partName(sel) + '</b><div class="row">' +
      [['up', '↑', t('Omhoog')], ['down', '↓', t('Omlaag')], ['left', '←', t('Naar links')], ['right', '→', t('Naar rechts')]].map(([k, s, l]) => '<button class="btn" type="button" data-act="' + k + '" aria-label="' + l + '">' + s + '</button>').join('') +
      '<button class="btn" type="button" data-act="rotate">' + t('Draaien') + '</button>' + (sel.t === 'led' || sel.t === 'cap' ? '<button class="btn" type="button" data-act="flip">' + t('Omdraaien') + '</button>' : '') +
      '<button class="btn" type="button" data-act="del">' + t('Weghalen') + '</button><button class="btn" type="button" data-act="done">' + t('Klaar') + '</button></div>' : '';
    $('#pb-sel').hidden = !sel;
    const press = pressers();
    $('#pb-inputs').innerHTML = press ? '<p class="note">' + t('Probeer het uit:') + '</p><div class="row">' + press + '</div>' : '';
    const what = explain(c, state, leds, problems);
    $('#pb-check').innerHTML = (problems.length ? '<h3>' + t('Wat er mis is') + '</h3><ul class="pb-problems">' + problemList(problems) + '</ul>' : parts.some((p) => !fixed(p)) ? '<p class="say good">' + t('Schakel ziet geen fouten.') + '</p>' : '') +
      (what.length ? '<h3>' + t('Wat er nu gebeurt') + '</h3><ul class="pb-what">' + what.map((w) => '<li class="' + (w.on ? 'on' : '') + '">' + w.text + '</li>').join('') + '</ul>' : '');
    $('#pb-flat').hidden = !flat && !!stage;
    $('#pb-stage').hidden = flat || !stage;
    document.querySelectorAll<HTMLElement>('[data-view3]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.view3 === 'plat') === (flat || !stage))));
    if (flat || !stage) $('#pb-flat').innerHTML = svg(leds, bad, ghosts);
    else {
      /* Alleen opnieuw opbouwen als er iets op het bord veranderd is; knoppen en lampjes werkt apply bij. */
      const shape = JSON.stringify([all(), ghosts]);
      if (shape !== built) { built = shape; stage.setParts(c, ghosts); }
      stage.mark(sel, bad); stage.apply(state, leds);
      const look = mode + step;
      if (ghosts.length && look !== looked) { looked = look; stage.show(ghosts); }
    }
  };

  const L = lesson;
  view.innerHTML =
    '<section class="stack">' + (L ? '<a class="back" href="#les-' + L.id + '">' + t('← Terug naar de les') + '</a>' : '') + '<h1>' + (L ? t('Proefbord: ') + L.title : t('Proefbord')) + '</h1><p class="lead">' +
    (L ? t('Bouw deze les op je scherm, of verander hem en kijk wat er gebeurt. Wil je hem ook echt bouwen? Leg je eigen bord ernaast en doe elke stap twee keer: hier en in het echt.') : t('Bouw zelf een schakeling op je scherm. Schakel rekent meteen na wat er gebeurt en zegt het als er iets mis is.')) + '</p>' +
    (L ? '' : '<p class="note">' + t('De voeding zit er al op. De plus-rijen en de min-rijen links en rechts zijn onderaan verbonden.') + '</p>') + '</section>' +
    '<section class="card stack" id="pb-task"></section>' +
    '<section class="card stack"><div class="tools" id="pb-tools" role="toolbar" aria-label="' + t('Onderdelen') + '"></div>' +
    '<p class="say" id="pb-say" aria-live="polite"></p>' +
    '<div class="stage pb-stage" id="pb-stage" hidden><div class="views"><button type="button" data-cam="top">' + t('Van boven') + '</button><button type="button" data-cam="all">' + t('Hele bord') + '</button></div><span class="hint">' + t('Sleep het bord om te draaien, knijp om te zoomen') + '</span></div>' +
    '<div id="pb-flat"></div><div class="pb-sel" id="pb-sel" hidden></div>' + '<div class="row" role="group" aria-label="' + t('Weergave') + '"><button class="chip" type="button" data-view3="3d">' + t('3D') + '</button><button class="chip" type="button" data-view3="plat">' + t('Plat, van boven') + '</button></div>' +
    '<div class="stack" id="pb-inputs"></div><div class="stack" id="pb-check" aria-live="polite"></div>' +
    '<div class="row"><button class="btn" type="button" data-undo>' + t('Laatste weghalen') + '</button><button class="btn" type="button" data-clear>' + t('Alles weghalen') + '</button></div></section>' +
    '<section class="card stack"><h2>' + t('Zo werkt het') + '</h2><ul class="plain"><li>' + t('Sleep een onderdeel uit de lijst naar het bord. Of kies het en tik op de gaatjes waar het in moet.') + '</li><li>' + t('Een lampje zet je met de lange poot eerst: tik eerst op het gaatje voor de lange poot.') + '</li><li>' + t('Tik op een onderdeel om het te kiezen. Dan kun je het verslepen, draaien, omdraaien of weghalen. Sleep een geel rondje om één pootje te verzetten.') + '</li><li>' + t('Een knop en een blokje zet je over de gleuf: tik op een gaatje in kolom e.') + '</li><li>' + t('Rood gekleurd betekent: hier zit een fout. Klap de uitleg open om te zien wat er gebeurt en waarom.') + '</li></ul></section>';

  /* Het platte bord: tikken op een gaatje. */
  $('#pb-flat').onclick = (e) => {
    const el = (e.target as Element).closest('svg');
    if (!el) return;
    const r = el.getBoundingClientRect(), H = Y(rows) + 14, x = ((e.clientX - r.left) / r.width) * 230, y = ((e.clientY - r.top) / r.height) * H;
    const col = COLS.reduce((best, k) => (Math.abs(X[k] - x) < Math.abs(X[best] - x) ? k : best), COLS[0]);
    const row = Math.max(1, Math.min(rows, Math.round((y - 14) / 14) + 1));
    const hole = Math.abs(X[col] - x) > 9 ? null : holeName(col, row);
    const part = hole ? [...all()].reverse().find((p) => !fixed(p) && (terminals(p, state).some((h) => h.col === col && h.row === row) || ((p.t === 'btn' || p.t === 'chip') && 'def'.includes(col) && row >= p.row && row < p.row + (p.t === 'btn' ? 3 : CHIPS[p.type].pins / 2)))) ?? null : null;
    tap(hole, part); draw();
  };

  /* Slepen uit de lijst naar het 3D-bord of het platte bord. */
  let carry: { kind: string; ghost: HTMLElement | null; sx: number; sy: number; id: number } | null = null;
  const tools = $('#pb-tools');
  tools.addEventListener('pointerdown', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tool]'); if (!b || ['kies', 'gum', 'druk'].includes(b.dataset.tool!)) return; carry = { kind: b.dataset.tool!, ghost: null, sx: e.clientX, sy: e.clientY, id: e.pointerId }; });
  const onMove = (e: PointerEvent) => {
    if (!carry || e.pointerId !== carry.id) return;
    if (!carry.ghost && Math.hypot(e.clientX - carry.sx, e.clientY - carry.sy) > 10) {
      carry.ghost = document.createElement('div'); carry.ghost.className = 'pb-carry';
      carry.ghost.textContent = toolList().find(([k]) => k === carry!.kind)?.[1] ?? '';
      document.body.append(carry.ghost);
    }
    if (carry.ghost) { e.preventDefault(); carry.ghost.style.transform = 'translate(' + (e.clientX + 12) + 'px,' + (e.clientY - 30) + 'px)'; }
  };
  const onUp = (e: PointerEvent) => {
    if (!carry || e.pointerId !== carry.id) return;
    const c = carry; carry = null;
    if (!c.ghost) return;
    c.ghost.remove();
    const over = document.elementFromPoint(e.clientX, e.clientY);
    if (stage && !flat && over?.closest('#pb-stage')) { drop(c.kind, stage.holeAt(e.clientX, e.clientY)); draw(); return; }
    const svgEl = over?.closest('#pb-flat svg');
    if (svgEl) {
      const r = svgEl.getBoundingClientRect(), H = Y(rows) + 14, x = ((e.clientX - r.left) / r.width) * 230, y = ((e.clientY - r.top) / r.height) * H;
      const col = COLS.reduce((best, k) => (Math.abs(X[k] - x) < Math.abs(X[best] - x) ? k : best), COLS[0]);
      drop(c.kind, Math.abs(X[col] - x) > 9 ? null : holeName(col, Math.max(1, Math.min(rows, Math.round((y - 14) / 14) + 1)))); draw();
    }
  };
  /* Een sleep die eindigt boven een knop is geen klik op die knop. */
  const noClick = (e: MouseEvent) => { if (dragging) { e.stopPropagation(); e.preventDefault(); dragging = false; } };
  let dragging = false;
  const markDrag = () => { if (carry?.ghost) { dragging = true; window.setTimeout(() => { dragging = false; }, 60); } };
  document.addEventListener('pointermove', onMove, { passive: false });
  document.addEventListener('pointerup', markDrag, true);
  document.addEventListener('pointerup', onUp);
  document.addEventListener('pointercancel', onUp);
  tools.addEventListener('click', noClick, true);

  const onKey = (e: KeyboardEvent) => {
    if (!sel || (e.target as HTMLElement).closest('input, textarea, select')) return;
    const k = ({ ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Delete: 'del', Backspace: 'del', r: 'rotate', Escape: 'done' } as Record<string, string>)[e.key];
    if (!k) return;
    e.preventDefault(); act(k); draw();
  };
  document.addEventListener('keydown', onKey);

  view.onchange = (e) => { const el = e.target as HTMLInputElement; if ('help' in el.dataset) { help = el.checked; draw(); } };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('#pb-flat')) return;
    const d = b.dataset;
    if (d.tool) { tool = d.tool; first = null; message = ''; if (tool !== 'kies') sel = null; }
    else if (d.goal) goal = +d.goal;
    else if (d.act) act(d.act);
    else if (d.in) { state = { ...state, [d.in]: !state[d.in] }; }
    else if (d.view3) { flat = d.view3 === 'plat'; try { localStorage.setItem(KEY + '.plat', flat ? '1' : '0'); } catch { /* alleen nu */ } }
    else if (d.cam && stage) { if (d.cam === 'top') stage.viewTop(); else stage.viewAll(); return; }
    else if (d.mode && lesson) { mode = d.mode as Mode; parts = load(); sel = null; first = null; state = {}; mem = {}; tool = 'kies'; step = firstOpen(); }
    else if (d.step && lesson) { step = Math.max(0, Math.min(lesson.steps.length - 1, step + +d.step)); tool = todo().length ? 'les:0' : 'kies'; }
    else if ('reset' in d) { parts = fresh(); keep(); sel = null; state = {}; mem = {}; }
    else if ('undo' in d) { const i = parts.map((p) => !fixed(p)).lastIndexOf(true); if (i >= 0) { if (parts[i] === sel) sel = null; parts.splice(i, 1); keep(); } state = {}; }
    else if ('clear' in d) { parts = parts.filter(fixed); keep(); state = {}; mem = {}; first = null; sel = null; if (lesson) step = 0; }
    else return;
    draw();
  };
  /** De eerste stap die nog niet af is. */
  const firstOpen = (): number => { if (!lesson || mode !== 'bouw') return 0; const i = progress().missing.findIndex((m) => m.length > 0); return i < 0 ? lesson.steps.length - 1 : i; };
  step = firstOpen();
  if (lesson && mode === 'bouw' && todo().length) tool = 'les:0';

  /* Een tikker loopt vanzelf, net als in de les. */
  if (lesson?.inputs.some((i) => i.kind === 'clock')) ticker = window.setInterval(() => {
    state = { ...state, tick: !state.tick };
    try { mem = settle(circuit(), state, mem).mem; } catch { /* de fout staat al in de lijst */ }
    draw();
  }, 730);

  leave = () => {
    clearInterval(ticker);
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', markDrag, true);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onUp);
    document.removeEventListener('keydown', onKey);
    stage?.dispose(); stage = null;
  };
  const mine = leave;
  draw();
  import('./stage').then(({ Stage }) => {
    if (leave !== mine) return;
    const el = $('#pb-stage');
    el.hidden = false;
    try { stage = new Stage(el, rows, 1); } catch { el.hidden = true; return; }
    stage.enableEdit({
      tap: (hole, part) => { tap(hole, part); draw(); },
      movable: (p) => !fixed(p) && tool !== 'gum' && tool !== 'druk',
      move: (p, dc, dr) => { message = ''; const n = movePart(p, dc, dr, rows); if (n) put(n, p); else message = t('Verder kan niet: dan valt het van het bord.'); draw(); },
      moveEnd: (p, end, to) => { message = ''; const n = moveEnd(p, end, to); if (n) put(n, p); else message = t('Twee pootjes kunnen niet in hetzelfde gaatje.'); draw(); },
    });
    stage.viewAll();
    draw();
  }).catch(() => { /* zonder 3D blijft het platte bord staan */ });
}
