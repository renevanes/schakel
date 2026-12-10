import { scoped } from './profiles';
/**
 * Het proefbord: zelf onderdelen op een prikbord op je scherm zetten, in 3D of plat van boven.
 * Je sleept onderdelen erop, verschuift en draait ze, en Schakel rekent meteen na wat er gebeurt.
 * Gaat er iets mis, dan zegt het proefbord wat er gebeurt, waarom, en hoe je het oplost.
 * Een les kun je hier stap voor stap nabouwen, of in zijn geheel openen en veranderen.
 */
import { BTN, CHIP, CHIPS, isWide, LED, NPN, R, SEGMENTS, W, allParts, flowPaths, onBoard, parseHole, settle, terminals, type ChipType, type Circuit, type Leds, type Mem, type Part, type State } from './core';
import type { Lesson } from './content/types';
import { lang, t } from './i18n';
import { BASE, COLS, addPreviousSteps, layered, powered, powerStep, stock, toolKey, buildProgress, inheritedParts, partsStillToRemove, compareLesson, diagnose, explain, flipPart, holeName, moveEnd, movePart, offBy, partName, pinned, placeProblem, proefbordCircuit, rotatePart, twoLegged, type Problem } from './proefbord-core';
import { $, C, rich, view } from './shared';
import { partArt } from './art';
import { kindTag, workModes } from './lesson-kind';
import { icon } from './icons';
import type { Stage } from './stage';
import { decodeBoard, encodeBoard } from './board-share';
import { galleryOffer, wireGalleryOffer } from './galerij';
import { linkTo, sharePanel, wireShare } from './share';

const KEY = 'schakel.proefbord';
const X: Record<string, number> = { 'L+': 10, 'L-': 24, a: 44, b: 58, c: 72, d: 86, e: 100, f: 128, g: 142, h: 156, i: 170, j: 184, 'R+': 204, 'R-': 218 };
const Y = (r: number) => 14 + (r - 1) * 14;
const WIRE_COLORS = ['orange', 'blue', 'green', 'purple', 'yellow'];
const HEX: Record<string, string> = { orange: '#e8730c', blue: '#3b7de2', green: '#2fb457', purple: '#8a4fd3', yellow: '#e0b000', red: '#e23b3b', black: '#1b222b' };

interface Goal { title: string; hint: string; check: (sim: Sim) => boolean }
interface Sim { parts: Part[]; buttons: string[]; leds: string[]; run: (st: State) => Leds | null }
/** vrij: het losse proefbord. bouw: een les stap voor stap. bewerk: de hele les veranderen. speel: een eigen speelbord naast de les, waar alles mag. */
type Mode = 'vrij' | 'bouw' | 'bewerk' | 'speel';

/** Varianten op de lessen, voor wie het nog eens wil doen maar net anders. Les-slug → nummers van de opdrachten hieronder. */
export const VARIANTS: Record<string, number[]> = {
  'de-seinlamp': [8], 'de-omkeerder': [8], 'het-alarm': [6], 'het-geheime-slot': [4, 5, 9], 'de-traplamp': [7], 'het-slot-zonder-chip': [4], 'het-rustlampje': [5, 9],
};

export { onProefbord } from './proefbord-core';

/** Het proefbord dat nu open staat, zodat de navigatie het netjes kan opruimen. */
const checkedBoards = new WeakMap<Set<string>, string>();
let leave: (() => void) | null = null;
export function leaveProefbord(): void { leave?.(); leave = null; }

/** start: het nummer van een opdracht, of een les met de manier waarop je hem opent. */
/** Wat een les met het ingebedde proefbord doet: test is de testfase, ready meldt of alles klaar is, go gaat door naar de test. */
export interface BoardHooks { test?: boolean; ready?: (done: boolean) => void; go?: () => void; step?: number; onStep?: (step: number) => void; onMode?: (mode: 'bouw' | 'speel') => void; after?: (board: BoardSession) => void; seen?: Set<string> }
export interface BoardSession { setStep: (step: number) => void; redraw: () => void }

export function renderProefbord(start: number | { lesson: Lesson; mode: 'bouw' | 'bewerk' | 'speel' } = 0, host?: HTMLElement, hooks: BoardHooks = {}): void {
  leaveProefbord();
  /** Met host staat de editor klein in een andere pagina, zoals een les. Zonder host is het de hele proefbordpagina. */
  const root = host ?? view, embedded = !!host;
  const lesson = typeof start === 'object' ? start.lesson : null;
  let mode: Mode = typeof start === 'object' ? start.mode : 'vrij';
  const rows = lesson?.rows ?? 30, boards = lesson?.boards ?? 1;
  const store = () => scoped(KEY + (lesson ? '.' + mode + '.' + lesson.slug : ''));
  /** Wat er vast op het bord zit en niet weg kan: de voeding, en op het vrije bord de verbindingen onderaan. */
  const fixed = (p: Part) => p.t === 'power' || BASE.includes(p);
  const powerOf = (): Part[] => lesson ? allParts(lesson).filter((p) => p.t === 'power') : [];
  const fresh = (): Part[] => mode === 'bewerk' && lesson ? allParts(lesson).map(pinned) : [...powerOf(), ...(mode === 'bouw' && lesson ? inheritedParts(lesson.steps) : [])];
  const load = (): Part[] => {
    try { const saved = JSON.parse(localStorage.getItem(store()) ?? 'null') as Part[] | null; if (Array.isArray(saved)) return lesson ? [...powerOf(), ...saved.filter((p) => p.t !== 'power')] : saved; } catch { /* een leeg bord */ }
    return fresh();
  };
  let parts = load();
  const keep = () => { try { localStorage.setItem(store(), JSON.stringify(parts.filter((p) => !fixed(p)))); } catch { /* alleen voor dit bezoek */ } };

  let tool = 'kies', first: string | null = null, sel: Part | null = null, state: State = {}, mem: Mem = {}, goal = typeof start === 'number' ? start : 0, message = '';
  const taps = new Map<string, number>();
  const input = (id: string) => {
    if (taps.has(id)) return;
    state = { ...state, [id]: !state[id] };
    try { mem = settle(circuit(), state, mem).mem; } catch { /* de controle meldt het */ }
    if (state[id] && lesson?.inputs.find(i => i.id === id)?.tap) taps.set(id, window.setTimeout(() => {
      taps.delete(id); state = {...state, [id]:false};
      try { mem = settle(circuit(), state, mem).mem; } catch { /* de controle meldt het */ }
      draw();
    }, 300));
  };
  let step = 0, help = true, flat = false, stage: Stage | null = null, ticker = 0, fastTicker = 0, built = '', looked = '';
  /** extra: de andere gekozen onderdelen als je er meer tegelijk kiest. sel is het laatst gekozen onderdeel. */
  let physicalGoal = false;
  let extra: Part[] = [], zoomFlat = 1, open = false, tab: 'taak' | 'controle' | 'eig' = 'taak', drawer: '' | 'links' | 'rechts' = '';
  const picked = (): Part[] => (sel && parts.includes(sel) ? [sel, ...extra.filter((p) => p !== sel && parts.includes(p))] : []);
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
  const leftToRemove = (i: number): Part[] => lesson && mode === 'bouw' ? partsStillToRemove(lesson.steps[i], parts) : [];
  const stepDone = (i: number) => !!lesson && progress().missing.slice(0, i + 1).every((m,n) => !m.length && !leftToRemove(n).length);

  /* ---------- Onderdelen neerzetten, verschuiven, draaien ---------- */
  const say = (problem: 'buiten' | 'bezet' | null) => (problem === 'buiten' ? t('Dat past niet op het bord.') : problem === 'bezet' ? t('Daar zit al iets.') : '');
  /** Zet een onderdeel neer als het past. replaced is het onderdeel dat het vervangt, bij verschuiven. */
  const put = (part: Part, replaced?: Part): boolean => {
    const others = all().filter((p) => p !== replaced), why = placeProblem(others, part, rows, boards);
    if (why) { message = say(why); return false; }
    if (replaced) parts[parts.indexOf(replaced)] = part; else parts.push(part);
    if (replaced) extra = extra.map((p) => (p === replaced ? part : p));
    if (sel === replaced || !replaced) { sel = part; if (!replaced) extra = []; }
    keep(); return true;
  };
  /** Een onderdeel uit de les op een plek: het schuift mee, zodat pootje 1 in dit gaatje komt. */
  const fromLesson = (want: Part, at: string): Part | null => {
    const [h] = terminals(pinned(want)), to = parseHole(at);
    return movePart(want, COLS.indexOf(to.col) - COLS.indexOf(h.col), to.row - h.row, rows, to.board - h.board);
  };
  /**
   * Maakt het onderdeel dat er komt als je kind in gaatje at zet, zonder het neer te zetten.
   * from is het eerste gaatje als je de twee pootjes los aanwijst. why zegt waarom het niet kan.
   */
  const make = (kind: string, at: string, from?: string | null): { part: Part | null; why: string } => {
    const no = blocked(kind);
    if (no) return { part: null, why: t('Dit onderdeel kun je nu niet pakken: ') + no + '.' };
    const {col, row, board} = parseHole(at);
    const span = kind === 'led' ? 1 : kind === 'wire' ? 3 : 4, down = row + span <= rows ? span : -span;
    const a = from ?? at, b = from ? at : onBoard(board, holeName(col, row + down));
    if (from && from === at) return { part: null, why: t('Twee pootjes kunnen niet in hetzelfde gaatje.') };
    let part: Part | null = null;
    if (kind === 'wire') part = { ...W(a, b), color: WIRE_COLORS[parts.filter((p) => p.t === 'wire').length % WIRE_COLORS.length] };
    else if (kind === 'led') part = LED(a, b, (['red', 'green', 'yellow'] as const)[ids('led').length % 3], nextId('D', 'led'));
    else if (kind.startsWith('res:')) part = R(a, b, +kind.slice(4));
    else if (kind === 'btn') { if (col !== 'e' && col !== 'f') return { part: null, why: t('Een knop staat over de gleuf. Zet hem in kolom e of f.') }; part = { ...BTN(Math.min(row, rows - 2), nextId('K', 'btn')), board }; }
    else if (kind === 'npn') { if (col.length === 2) return { part: null, why: t('Zet het stroomdeurtje in het middenveld.') }; part = { ...NPN(col, Math.min(row, rows - 2)), board }; }
    else if (kind.startsWith('chip:')) {
      const type = kind.slice(5) as ChipType;
      if (isWide(type) ? !'cdefg'.includes(col) : col !== 'e' && col !== 'f') return { part: null, why: isWide(type) ? t('Een breed blokje staat over de gleuf. Zet pootje 1 in kolom c.') : t('Een blokje staat over de gleuf. Zet pootje 1 in kolom e.') };
      part = CHIP(type, Math.min(row, rows - CHIPS[type].pins / 2 + 1), nextId('U', 'chip'), board);
    } else if (kind.startsWith('les:')) { const want = todo()[+kind.slice(4)]; part = want ? fromLesson(want, at) : null; }
    if (!part) return { part: null, why: t('Dat past niet op het bord.') };
    const why = placeProblem(all(), part, rows, boards);
    return { part, why: say(why) };
  };
  const placing = (k: string) => !['kies', 'meer', 'gum', 'druk'].includes(k);
  const twoTap = (k: string) => k === 'wire' || k.startsWith('res:') || k === 'led';
  /** Wat er gebeurt als je met het gekozen gereedschap op het bord tikt. */
  const tap = (hole: string | null, part: Part | null, add = false): void => {
    const before = picked().length;
    tapOn(hole, part, add);
    if (picked().length && !before && !narrow()) tab = 'eig';
  };
  const tapOn = (hole: string | null, part: Part | null, add: boolean): void => {
    message = '';
    if (tool === 'kies' || tool === 'meer') {
      if (part && fixed(part)) { message = t('De voeding zit vast. Die hoef je niet te verplaatsen.'); return; }
      if ((add || tool === 'meer') && part) {
        const now = picked();
        if (now.includes(part)) { const rest = now.filter((p) => p !== part); sel = rest[0] ?? null; extra = rest.slice(1); }
        else { if (sel) extra = [...extra, sel]; sel = part; }
        return;
      }
      if (!part && tool === 'meer') return;
      sel = part; extra = []; return;
    }
    if (tool === 'gum') {
      if (part && !fixed(part)) { parts.splice(parts.indexOf(part), 1); if (sel === part) sel = null; keep(); } else message = part ? t('De voeding zit vast. Die hoef je niet te verplaatsen.') : t('Hier zit niets om weg te halen.');
      return;
    }
    if (tool === 'druk') { if (part?.t === 'btn') { input(part.id); } else message = t('Tik op een knop om hem in te drukken.'); return; }
    if (!hole) { message = t('Tik precies op een gaatje.'); return; }
    if (twoTap(tool) && !first) {
      if (all().some((p) => terminals(p, state).some((h) => h.key === hole))) { message = t('Daar zit al iets.'); return; }
      first = hole; message = tool === 'led' ? t('Nu het gaatje voor de korte poot.') : t('Nu het tweede gaatje.'); return;
    }
    const { part: made, why } = make(tool, hole, twoTap(tool) ? first : null);
    first = null;
    if (!made || why) { message = why; return; }
    put(made);
    if (tool.startsWith('les:')) tool = todo().length ? 'les:0' : 'kies';
  };
  const drop = (kind: string, hole: string | null): void => {
    message = ''; first = null;
    if (!hole) { message = t('Laat het onderdeel los boven een gaatje.'); return; }
    const { part, why } = make(kind, hole);
    if (!part || why) { message = why; return; }
    put(part);
  };
  /** Het voorbeeld onder je vinger of muis: wat er komt, en of het past. */
  const candidate = (kind: string, hole: string | null): { part: Part | null; ok: boolean; text: string } => {
    if (!hole || !placing(kind)) return { part: null, ok: false, text: '' };
    const { part, why } = make(kind, hole, twoTap(kind) && kind === tool ? first : null);
    if (!part) return { part: null, ok: false, text: why };
    return { part, ok: !why, text: why || cap(partName(part)) + ': ' + terminals(part).map((h) => h.key).filter((x, i, l) => l.indexOf(x) === i).slice(0, 4).join(', ') + (terminals(part).length > 4 ? ' …' : '') };
  };
  /** Verschuift alle gekozen onderdelen samen. Lukt het voor één niet, dan blijft alles staan. */
  const moveGroup = (list: Part[], dc: number, dr: number, db = 0): boolean => {
    const moved = list.map((p) => movePart(p, dc, dr, rows, db));
    if (moved.some((p) => !p)) { message = t('Verder kan niet: dan valt het van het bord.'); return false; }
    const others = all().filter((p) => !list.includes(p));
    const clash = moved.some((p, i) => placeProblem([...others, ...moved.filter((_, j) => j !== i) as Part[]], p!, rows, boards));
    if (clash) { message = t('Daar zit al iets.'); return false; }
    list.forEach((p, i) => { parts[parts.indexOf(p)] = moved[i]!; });
    sel = moved[list.indexOf(sel!)] ?? moved[0]; extra = moved.filter((p) => p !== sel) as Part[];
    keep(); return true;
  };
  /** Het klembord: onthouden op het toestel, zodat je ook naar een ander bord kunt plakken. */
  const CLIP = KEY + '.klembord';
  const copy = (list: Part[]) => { try { localStorage.setItem(CLIP, JSON.stringify(list.map(pinned))); } catch { /* alleen voor nu */ } clip = list.map(pinned); message = list.length === 1 ? t('Gekopieerd: ') + partName(list[0]) + '.' : t('Gekopieerd: ') + list.length + t(' onderdelen.'); };
  let clip: Part[] = [];
  try { clip = JSON.parse(localStorage.getItem(CLIP) ?? '[]') as Part[]; } catch { clip = []; }
  /** Plakt het klembord een stukje lager, op de eerste plek waar alles past. Lampjes, knoppen en blokjes krijgen een eigen naam. */
  const paste = () => {
    if (!clip.length) { message = t('Het klembord is leeg. Kies eerst iets en kopieer het.'); return; }
    for (const [dc, dr] of [[0, 3], [0, 6], [0, -3], [1, 0], [0, 9], [0, -6], [2, 0], [0, 12], [0, 15]]) {
      const moved = clip.map((p) => movePart(p, dc, dr, rows));
      if (moved.some((p) => !p)) continue;
      const fresh: Part[] = [];
      const start = parts.length;
      for (const p of moved as Part[]) {
        const named = p.t === 'led' ? { ...p, id: nextId('D', 'led'), label: undefined } : p.t === 'btn' ? { ...p, id: nextId('K', 'btn') } : p.t === 'chip' ? { ...p, id: nextId('U', 'chip') } : p;
        if (placeProblem([...all(), ...fresh], named, rows, boards)) { fresh.length = 0; break; }
        fresh.push(named); parts.push(named);
      }
      if (fresh.length === clip.length) { sel = fresh[0]; extra = fresh.slice(1); keep(); message = t('Geplakt. Sleep het naar de goede plek.'); return; }
      parts.length = start;
    }
    message = t('Er is geen vrije plek om te plakken. Maak eerst wat ruimte.');
  };
  const act = (what: string): void => {
    message = '';
    if (what === 'paste') { paste(); return; }
    if (what === 'all') { const list = parts.filter((p) => !fixed(p)); sel = list[0] ?? null; extra = list.slice(1); return; }
    const list = picked();
    if (!list.length) { if (what !== 'done') message = t('Kies eerst een onderdeel.'); return; }
    const cur = list[0];
    const moved = (p: Part | null, why: string) => { if (p) put(p, cur); else message = why; };
    if (what === 'up' || what === 'down' || what === 'left' || what === 'right') moveGroup(list, what === 'left' ? -1 : what === 'right' ? 1 : 0, what === 'up' ? -1 : what === 'down' ? 1 : 0);
    else if (what === 'copy') copy(list);
    else if (what === 'cut') { copy(list); parts = parts.filter((p) => !list.includes(p)); sel = null; extra = []; keep(); }
    else if (what === 'dup') { const keepClip = clip; copy(list); paste(); clip = keepClip; try { localStorage.setItem(CLIP, JSON.stringify(clip)); } catch { /* alleen nu */ } }
    else if (what === 'del') { parts = parts.filter((p) => !list.includes(p)); sel = null; extra = []; keep(); }
    else if (what === 'done') { sel = null; extra = []; }
    else if (list.length > 1) message = t('Draaien en veranderen gaat met één onderdeel tegelijk.');
    else if (what === 'rotate') moved(rotatePart(cur, rows), twoLegged(cur) ? t('Draaien kan hier niet: dan valt het van het bord.') : cur.t === 'npn' ? t('Een stroomdeurtje staat altijd met zijn drie pootjes onder elkaar. Schuif het naar een andere plek als je het anders wilt.') : t('Een knop, blokje of schermpje staat altijd over de gleuf in het midden. Draaien kan dus niet. Schuif het omhoog of omlaag.'));
    else if (what === 'flip') moved(flipPart(cur), t('Omdraaien kan alleen bij onderdelen met twee pootjes.'));
    else if (what.startsWith('color:') && cur.t === 'wire') put({ ...cur, color: what.slice(6) }, cur);
    else if (what.startsWith('ohm:') && cur.t === 'res') put({ ...cur, ohm: +what.slice(4) }, cur);
    else if (what.startsWith('led:') && cur.t === 'led') put({ ...cur, color: what.slice(4) as 'red' | 'green' | 'yellow' }, cur);
  };

  /* ---------- Tekenen ---------- */
  const xOf = (col: string, board: number) => X[col] + (board - 1) * 230;
  const svgPart = (p: Part, leds: Leds, cls: string): string => {
    const hs = terminals(p, state).map((h) => [xOf(h.col, h.board), Y(h.row)] as const);
    const X = Object.fromEntries(COLS.map(col => [col, xOf(col, hs.length ? terminals(p, state)[0].board : 1)]));
    const g = (inner: string) => '<g class="' + cls + '">'  + inner + '</g>';
    switch (p.t) {
      case 'wire': return g('<line x1="' + hs[0][0] + '" y1="' + hs[0][1] + '" x2="' + hs[1][0] + '" y2="' + hs[1][1] + '" stroke="' + (HEX[p.color ?? ''] ?? p.color ?? (p.toggle ? HEX.orange : HEX.blue)) + '" stroke-width="4" stroke-linecap="round"/>');
      case 'res': case 'ldr': case 'cap': { const [a, b] = hs, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, label = p.t === 'res' ? (p.ohm >= 1000 ? p.ohm / 1000 + 'k' : String(p.ohm)) : p.t === 'cap' ? (p.uf >= 1 ? p.uf + 'µ' : 'C') : 'L'; return g('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#8a929b" stroke-width="2"/><rect x="' + (mx - 7) + '" y="' + (my - 4) + '" width="14" height="8" rx="3" fill="' + (p.t === 'res' ? '#d9c08c' : p.t === 'cap' ? '#6f8fc2' : '#c98a55') + '"/><text x="' + mx + '" y="' + (my + 2.6) + '" font-size="6" text-anchor="middle" fill="#1d1a12">' + label + '</text>'); }
      case 'led': { const [a, k] = hs, mx = (a[0] + k[0]) / 2, my = (a[1] + k[1]) / 2, c = { red: '#e23b3b', green: '#2fb457', yellow: '#e0b000' }[p.color], on = !!leds[p.id]; return g('<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + k[0] + '" y2="' + k[1] + '" stroke="#8a929b" stroke-width="2"/>' + (on ? '<circle cx="' + mx + '" cy="' + my + '" r="13" fill="' + c + '" opacity="0.35"/>' : '') + '<circle cx="' + mx + '" cy="' + my + '" r="6.5" fill="' + c + '" opacity="' + (on ? 1 : 0.45) + '" stroke="#00000033"/><text x="' + (a[0] + 5) + '" y="' + (a[1] - 3) + '" font-size="7" fill="currentColor">+</text><text x="' + (mx + 8) + '" y="' + (my + 3) + '" font-size="7" fill="currentColor">' + (p.label ?? p.id) + '</text>'); }
      case 'btn': return g('<rect x="' + (X.e - 6) + '" y="' + (Y(p.row) - 6) + '" width="' + (X.f - X.e + 12) + '" height="40" rx="4" fill="#2a3138"/><circle cx="' + (X.e + X.f) / 2 + '" cy="' + Y(p.row + 1) + '" r="9" fill="' + (state[p.id] ? '#1b4fa0' : '#3b7de2') + '"/><text x="' + (X.e + X.f) / 2 + '" y="' + (Y(p.row + 1) + 3) + '" font-size="8" text-anchor="middle" fill="#fff">' + p.id + '</text>');
      case 'npn': { const x = X[p.col]; return g('<path d="M' + (x - 2) + ' ' + (Y(p.row) - 6) + ' a8 18 0 0 0 0 ' + (Y(p.row + 2) - Y(p.row) + 12) + 'z" fill="#23272c"/><rect x="' + (x - 3) + '" y="' + (Y(p.row) - 6) + '" width="5" height="' + (Y(p.row + 2) - Y(p.row) + 12) + '" fill="#3a4047"/>'); }
      case 'chip': { const half = CHIPS[p.type].pins / 2, top = Y(p.row) - 6, h = Y(p.row + half - 1) - Y(p.row) + 12, [xl, xr] = isWide(p.type) ? [X.c, X.g] : [X.e, X.f], m = (xl + xr) / 2; return g('<rect x="' + (xl - 4) + '" y="' + top + '" width="' + (xr - xl + 8) + '" height="' + h + '" rx="2" fill="#17191c"/><path d="M' + (m - 5) + ' ' + top + ' a5 5 0 0 0 10 0z" fill="#59616b"/><text x="' + m + '" y="' + (top + h / 2) + '" font-size="7" text-anchor="middle" fill="#e9eff4" transform="rotate(90 ' + m + ' ' + (top + h / 2) + ')">' + p.type + '</text>'); }
      case 'seg': {
        const mx = (X.e + X.f) / 2, my = Y(p.row + 2);
        const shapes = ['M-7 -13h14','M7 -13v13','M7 0v13','M-7 13h14','M-7 0v13','M-7 -13v13','M-7 0h14'];
        return g('<rect x="' + (mx - 14) + '" y="' + (my - 20) + '" width="28" height="40" rx="3" fill="#171b20"/>' +
          '<g transform="translate(' + mx + ' ' + my + ')">' + shapes.map((d,i)=>'<path d="' + d +
          '" stroke="' + (leds[p.id + '.' + SEGMENTS[i]] ? '#ff5757' : '#654449') + '" stroke-width="2.6" stroke-linecap="round"/>').join('') + '</g>');
      }
      default: return '';
    }
  };
  const order = (p: Part) => (p.t === 'chip' || p.t === 'btn' || p.t === 'npn' || p.t === 'seg' ? 0 : p.t === 'led' ? 2 : 1);
  const svg = (leds: Leds, bad: Part[], ghosts: Part[]): string => {
    const H = Y(rows) + 12;
    const beds = Array.from({length: boards}, (_, n) => {
      const holes = COLS.map(c => Array.from({length: rows}, (_, r) => '<circle class="ph' +
        (first === onBoard(n + 1, holeName(c, r + 1)) ? ' sel' : '') + '" cx="' + X[c] + '" cy="' + Y(r + 1) + '" r="2.6"/>').join('')).join('');
      const labels = COLS.map(c => '<text x="' + X[c] + '" y="6" font-size="7" text-anchor="middle" fill="#404950">' +
        (c.length === 2 ? c[1] === '+' ? '+' : '−' : c) + '</text>').join('') +
        Array.from({length: rows}, (_, i) => i + 1).filter(r => r === 1 || r % 5 === 0)
          .map(r => '<text x="114" y="' + (Y(r) + 2.5) + '" font-size="6.5" text-anchor="middle" fill="#404950">' + r + '</text>').join('');
      return '<g transform="translate(' + n * 230 + ' 0)"><rect x="2" width="226" height="' + H + '" rx="6" fill="#eeeae0"/>' +
        '<rect x="108" y="8" width="12" height="' + (H - 12) + '" fill="#d5cebf"/>' +
        '<path d="M10 8V' + H + 'M204 8V' + H + '" stroke="#c93434" opacity=".5"/><path d="M24 8V' + H + 'M218 8V' + H + '" stroke="#2459b8" opacity=".5"/>' +
        labels + holes + (boards > 1 ? '<text x="114" y="' + (H - 1) + '" font-size="9" text-anchor="middle" fill="#243941">' + (n + 1) + '</text>' : '') + '</g>';
    }).join('');
    const shown = [...parts].filter(p => p.t !== 'power').sort((a,b) => order(a) - order(b));
    return '<svg class="pb" viewBox="0 0 ' + 230 * boards + ' ' + (H + 2) + '" role="application" aria-label="' + t('Prikbord van boven') + '">' +
      beds + ghosts.map((p) => svgPart(p, {}, 'ghost')).join('') + shown.map((p) => svgPart(p, leds, picked().includes(p) ? 'picked' : bad.includes(p) ? 'bad' : '')).join('') +
      (sel && !extra.length ? terminals(sel, state).map((h) => '<circle class="end" cx="' + xOf(h.col, h.board) + '" cy="' + Y(h.row) + '" r="5"/>').join('') : '') + '<g id="pb-prev"></g></svg>';
  };

  /** De onderdelen in de lijst: sleutel, naam en een voorbeeld om te tekenen. */
  /** De onderdelen in de lijst. Bij een les staan de onderdelen van deze stap vooraan, als nodig gemarkeerd. */
  const toolList = (): [string, string, Part | null, boolean?][] => {
    const need = lesson && mode === 'bouw' ? todo().map((p, i): [string, string, Part, boolean] => ['les:' + i, cap(partName(p)), p, true]) : [];
    const keys = new Set(need.map(([, , p]) => toolKey(p)));
    const rest = loose().filter(([k]) => !(lesson && mode === 'bouw' && keys.has(k)));
    /* In een les: eerst wat in een latere stap nodig is, dan de rest. */
    const when = (k: string) => { const i = lesson && mode === 'bouw' ? laterStep(k) : 0; return i < 0 ? 99 : i; };
    return [...need, ...rest.map((x, i) => [x, i] as const).sort((a, b) => when(a[0][0]) - when(b[0][0]) || a[1] - b[1]).map(([x]) => x)];
  };
  const loose = (): [string, string, Part | null][] => {
    const chips = ['74HC08', '74HC00', '74HC86', ...(lesson ? allParts(lesson).filter((p): p is Extract<Part, { t: 'chip' }> => p.t === 'chip').map((p) => p.type) : [])];
    return [['wire', t('Draadje'), W('a1', 'a4', 'orange')], ['res:220', t('Stroomrem 220'), R('a1', 'a5', 220)], ['res:1000', t('Stroomrem 1k'), R('a1', 'a5', 1000)], ['res:10000', t('Stroomrem 10k'), R('a1', 'a5', 10000)],
      ['led', t('Lampje'), LED('a1', 'a2', 'red', 'D')], ['btn', t('Knop'), BTN(1, 'K')], ['npn', t('Stroomdeurtje'), NPN('a', 1)],
      ...[...new Set(chips)].map((c): [string, string, Part] => ['chip:' + c, c, CHIP(c as ChipType, 1, 'U')])];
  };
  /** Wat een onderdeel doet en hoe je het neerzet, voor het voorbeeld naast de lijst. */
  const about = (p: Part): string => {
    switch (p.t) {
      case 'wire': return t('Verbindt twee rijen. De stroom gaat er zonder remmen doorheen. Neerzetten: tik op het eerste en dan op het tweede gaatje, of sleep hem naar het bord en verzet daarna een pootje.');
      case 'res': return t('Remt de stroom, zodat een lampje niet stukgaat. Hoe hoger het getal, hoe harder hij remt. Welke kant op maakt niet uit.');
      case 'led': return t('Geeft licht als de stroom van het lange pootje (plus) naar het korte pootje (min) loopt. Tik eerst op het gaatje voor het lange pootje.');
      case 'btn': return t('Verbindt zijn bovenste en onderste pootjes zolang je hem indrukt. Hij staat over de gleuf in het midden, in kolom e en f.');
      case 'npn': return t('Een schakelaar zonder knop. Een klein stroompje op de middelste poot laat stroom door van de bovenste naar de onderste poot. Drie pootjes onder elkaar.');
      case 'chip': return (p.type === '74HC08' ? t('Vier EN-poorten in één blokje. ') : p.type === '74HC00' ? t('Vier NIET-EN-poorten in één blokje. ') : p.type === '74HC86' ? t('Vier XOR-poorten in één blokje: de uitgang is 1 als precies één ingang 1 is. ') : '') +
        t('Een blokje staat over de gleuf, met pootje 1 bij het kuiltje in kolom e. Het hoogste pootje gaat naar plus, het pootje linksonder naar min.');
      case 'cap': return t('Een emmertje voor stroom: het loopt vol en weer leeg. Bij een groot emmertje gaat het lange pootje naar plus.');
      case 'ldr': return t('Een stroomrem die verandert met het licht. Veel licht: weinig remmen.');
      case 'seg': return t('Zeven lampjes in de vorm van een 8. Het schermpje staat over de gleuf.');
      default: return '';
    }
  };
  const hint = (): string => message || (tool === 'meer' ? t('Tik op onderdelen om ze erbij te kiezen of weer los te laten.') : tool === 'kies' ? (sel ? t('Sleep het onderdeel, of een geel rondje om één pootje te verzetten. Of gebruik de pijltjes.') : t('Sleep een onderdeel uit de lijst naar het bord. Tik op een onderdeel op het bord om het te kiezen.')) : tool === 'gum' ? t('Tik op een onderdeel om het weg te halen.') : tool === 'druk' ? t('Tik op een knop op het bord om hem in te drukken of los te laten.') : first ? t('Gekozen: ') + first + t('. Tik nu op het tweede gaatje.') : t('Tik op een gaatje, of sleep het onderdeel naar het bord. Je ziet eerst een voorbeeld: groen past, rood niet.'));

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
    if (mode === 'speel') return '<h2>' + t('Je speelbord') + '</h2><p>' + t('Hier mag alles: pak elk onderdeel en probeer wat er gebeurt. Je lesbord blijft zoals het was.') + '</p><div class="row"><button class="btn primary" type="button" data-mode="bouw">' + icon('back') + t('Terug naar de les') + '</button></div>';
    const modes = hooks.onStep ? '' : '<div class="row" role="group" aria-label="' + t('Hoe wil je werken?') + '"><button class="chip" type="button" data-mode="bouw" aria-pressed="' + (mode === 'bouw') + '">' + t('Zelf bouwen, stap voor stap') + '</button><button class="chip" type="button" data-mode="bewerk" aria-pressed="' + (mode === 'bewerk') + '">' + t('Bewerken en uitproberen') + '</button></div>';
    if (mode === 'bewerk') {
      const diff = compareLesson(lesson, parts);
      return modes + '<p>' + t('De hele schakeling van de les staat op het bord. Verander iets en kijk wat er gebeurt: verschuif een draadje, draai een lampje om of haal een stroomrem weg.') + '</p>' +
        (diff.length ? '<div class="pb-diff"><p class="say">' + t('Je versie doet iets anders dan de les:') + '</p><ul>' + diff.slice(0, 4).map((d) => '<li>' + d + '</li>').join('') + '</ul></div>' : '<p class="say good">' + t('Je versie doet nog precies wat de les vraagt.') + '</p>') +
        '<div class="row"><button class="btn" type="button" data-reset>' + icon('again') + t('Zet terug zoals in de les') + '</button></div>';
    }
    const L = lesson, missing = progress().missing, s = L.steps[step], ok = missing[step].length === 0 && !leftToRemove(step).length, last = step === L.steps.length - 1;
    const wrong = wrongNotes();
    if (hooks.onStep && hooks.test) return '<p>' + t('Test je bouwsel') + '</p>';
    return modes + '<div class="card step"><div class="count"><span>' + t('Stap ') + (step + 1) + t(' van ') + L.steps.length + '</span><span class="dots">' + L.steps.map((_, i) => '<i class="' + (missing[i].length === 0 ? 'on' : '') + '"></i>').join('') + '</span></div>' +
      '<p>' + rich(s.text) + '</p><p class="why"><b>' + t('Waarom?') + '</b> ' + s.why + '</p>' +
      '<p class="say' + (ok ? ' good' : '') + '" aria-live="polite">' + (ok ? (last && stepDone(step) ? t('Alles staat erop! Probeer de knoppen hieronder.') : t('Deze stap klopt.')) : leftToRemove(step).length ? t('Gebruik de gum om de rood gemarkeerde onderdelen weg te halen.') : (missing[step].length === 1 ? t('Nog 1 onderdeel neer te zetten.') : t('Nog ') + missing[step].length + t(' onderdelen neer te zetten.'))) + '</p>' +
      (wrong.length ? '<ul class="pb-notes">' + wrong.map((w) => '<li>' + w + '</li>').join('') + '</ul>' : '') +
      '<label class="note"><input type="checkbox" data-help' + (help ? ' checked' : '') + '> ' + t('Laat doorzichtig zien waar het moet') + '</label>' +
      '<div class="row" style="margin-top:10px"><button class="btn" type="button" data-step="-1"' + (step ? '' : ' disabled') + '>' + t('Vorige stap') + '</button>' + (last ? (embedded ? '' : '<a class="btn primary" href="#les-' + L.id + '">' + t('Terug naar de les') + '</a>') : '<button class="btn primary" type="button" data-step="1">' + (ok || hooks.onStep ? t('Volgende stap') : t('Sla deze stap over')) + '</button>') + '</div></div>';
  };

  /** Onderdelen die bijna goed staan: wat er mis is, zoals een rij te laag. */
  const wrongNotes = (): string[] => progress().extra.filter((p) => !fixed(p)).map((p) => { const near = todo().map((w) => offBy(p, w)).find(Boolean); return near ? cap(partName(p)) + ' ' + near + '.' : ''; }).filter(Boolean);
  const allDone = () => !!lesson && stepDone(lesson.steps.length - 1);
  /* ---------- Voorraad: zoveel als de les klaarlegt ---------- */
  const lessonStock = lesson ? stock(allParts(lesson)) : new Map<string, number>();
  const counted = () => !!lesson && mode === 'bouw';
  /** Hoeveel er nog over zijn van dit soort onderdeel, of null als er niet geteld wordt. */
  const left = (key: string): number | null => (counted() ? (lessonStock.get(key) ?? 0) - parts.filter((p) => !fixed(p) && toolKey(p) === key).length : null);
  /** De stap waarin dit soort onderdeel nodig is, vanaf nu. */
  const laterStep = (key: string): number => (lesson ? progress().missing.findIndex((m, i) => i > step && m.some((p) => toolKey(p) === key)) : -1);
  /** Waarom je dit onderdeel nu niet kunt pakken, of leeg als het wel mag. */
  const blocked = (k: string): string => {
    if (!counted() || ['kies', 'meer', 'gum', 'druk'].includes(k)) return '';
    const key = k.startsWith('les:') ? (todo()[+k.slice(4)] ? toolKey(todo()[+k.slice(4)]) : '') : k;
    if (!k.startsWith('les:')) { const later = laterStep(key); return later >= 0 ? t('komt in stap ') + (later + 1) : t('niet nodig in deze les'); }
    return (left(key) ?? 1) <= 0 ? t('op') : '';
  };
  /** Wat Schakel na elke verandering over deze stap zegt: klopt hij, en zo niet, wat er gebeurt en waarom. */
  const stepNote = (problems: Problem[]): { ok: boolean | null; text: string } => {
    const fout = problems.find((p) => p.level === 'fout');
    if (fout) return { ok: false, text: fout.what + ' ' + fout.why };
    if (leftToRemove(step).length) return {ok:null, text:t('Gebruik de gum om de rood gemarkeerde onderdelen weg te halen.')};
    const wrong = wrongNotes();
    if (wrong.length) return { ok: false, text: wrong[0] };
    if (allDone()) return { ok: true, text: t('Alles staat erop en klopt. Klaar voor de test!') };
    const left = todo();
    if (!left.length) return { ok: true, text: t('Deze stap klopt.') };
    return { ok: null, text: t('Nog nodig voor deze stap: ') + left.map((p) => partName(p)).join(', ') + '.' };
  };
  /* ---------- De test op het scherm: alle standen van de knoppen ---------- */
  const testInputs = () => (lesson ? lesson.inputs.filter((i) => i.kind === 'press' || i.kind === 'bit') : []);
  const testable = () => !!lesson && !lesson.sequence && !lesson.inputs.some((i) => i.kind === 'clock' || i.kind === 'fast') && testInputs().length <= 3;
  const stand = (st: State) => testInputs().map((i) => (st[i.id] ? '1' : '0')).join('');
  const seen = hooks.seen ?? new Set<string>();
  /** Doet het bord bij deze stand wat de les zegt? why zegt anders welk lampje niet klopt. */
  const verdict = (st: State, leds: Leds): { ok: boolean; why: string } => {
    const want = lesson!.logic(st), wrong = allParts(lesson!).filter((p): p is Extract<Part, { t: 'led' }> => p.t === 'led').find((p) => !!want[p.id] !== !!leds[p.id]);
    return wrong ? { ok: false, why: (want[wrong.id] ? t('Hier hoort lampje ') + wrong.id + t(' te branden, maar het blijft uit.') : t('Hier hoort lampje ') + wrong.id + t(' uit te zijn, maar het brandt.')) } : { ok: true, why: '' };
  };
  const label = (st: State) => testInputs().map((i) => i.label + ' ' + (st[i.id] ? (i.kind === 'press' ? i.on ?? t('ingedrukt') : '1') : i.kind === 'press' ? i.off ?? t('los') : '0')).join(', ') || t('zonder knoppen');
  let lastTest = '', tested: string[] = [];

  const testPanel = (leds: Leds, problems: Problem[]): { html: string; done: boolean } => {
    const boardSignature = JSON.stringify(parts);
    if (checkedBoards.get(seen) !== boardSignature) { checkedBoards.set(seen, boardSignature); seen.clear(); }
    if (!testable()) {
      const snapshot = JSON.stringify(parts);
      if (snapshot !== lastTest) { lastTest = snapshot; tested = allDone() ? compareLesson(lesson!, parts) : []; }
      const done = allDone() && !tested.length && !problems.some(p => p.level === 'fout');
      return {done, html: '<p class="say">' + (done ? t('De schakeling slaagt voor de ingebouwde testreeks. Bedien de knoppen om zelf te zien wat er gebeurt.') :
        t('De schakeling slaagt nog niet voor de testreeks. Controleer de bouwstappen en de bedrading.')) + '</p>' +
        (tested.length ? '<ul>' + tested.slice(0,4).map(x => '<li>' + x + '</li>').join('') + '</ul>' : '')};
    }
    const now = verdict(state, leds);
    if (allDone() && now.ok && !problems.some(p => p.level === 'fout')) seen.add(stand(state));
    const list = testable() ? combos(testInputs().map((i) => i.id)) : [state];
    const done = allDone() && now.ok && !problems.some(p => p.level === 'fout') && list.every((st) => seen.has(stand(st)));
    const what = !now.ok ? now.why + ' ' + (problems.find((p) => p.level === 'fout')?.why ?? (explain(circuit(all()), state, leds, problems)[0]?.text ?? '')) : '';
    return { done, html: '<p><b>' + t('Test') + ' ' + list.filter((st) => seen.has(stand(st))).length + '/' + list.length + '</b> ' + (done ? t('Alles werkt zoals de les zegt!') : t('Druk de knoppen in. Schakel vinkt elke stand af die goed werkt.')) + '</p>' +
      '<ul class="pb-tests">' + list.map((st) => '<li class="' + (seen.has(stand(st)) ? 'ok' : '') + (stand(st) === stand(state) ? ' now' : '') + '">' + (seen.has(stand(st)) ? '✓ ' : '○ ') + label(st) + '</li>').join('') + '</ul>' + (what ? '<p class="pb-why">' + what + '</p>' : '') };
  };
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const problemList = (list: Problem[]): string => list.map((p) => '<li class="pb-' + p.level + '"><b>' + (p.level === 'fout' ? t('Fout: ') : p.level === 'let' ? t('Let op: ') : t('Tip: ')) + p.what + '</b><details><summary>' + t('Wat gebeurt er en waarom?') + '</summary><p>' + p.why + '</p><p><b>' + t('Zo los je het op:') + '</b> ' + p.fix + '</p></details></li>').join('');

  /* ---------- Terug en vooruit, en opslaan ---------- */
  let past: string[] = [], future: string[] = [], now = JSON.stringify(parts), peek: string | null = null;
  /** Begin de geschiedenis opnieuw, bijvoorbeeld na het wisselen van les-modus. */
  const fresh0 = () => { past = []; future = []; now = JSON.stringify(parts); };
  /** Onthoudt elke verandering van het bord, zodat Terug en Vooruit werken. */
  const remember = (): boolean => { const n = JSON.stringify(parts); if (n === now) return false; past.push(now); if (past.length > 200) past.shift(); future = []; now = n; return true; };
  const travel = (back: boolean) => {
    const from = back ? past : future, to = back ? future : past;
    if (!from.length) { message = back ? t('Er is niets om terug te zetten.') : t('Er is niets om opnieuw te doen.'); return; }
    to.push(now); now = from.pop()!; parts = JSON.parse(now) as Part[]; sel = null; first = null; keep();
  };
  interface Saved { name: string; at: string; parts: Part[] }
  const savesKey = () => store() + '.mijn';
  const readSaves = (): Saved[] => { try { const v = JSON.parse(localStorage.getItem(savesKey()) ?? '[]') as Saved[]; return Array.isArray(v) ? v : []; } catch { return []; } };
  const writeSaves = (list: Saved[]) => { try { localStorage.setItem(savesKey(), JSON.stringify(list)); } catch { message = t('Opslaan lukt niet op dit toestel.'); } };
  const saves = () => {
    const list = readSaves();
    $('#pb-saves').innerHTML = list.length ? list.map((v, i) => '<li><span><b>' + v.name.replace(/[<&]/g, '') + '</b> <small>' + v.at + '</small></span><span class="row"><button class="btn" type="button" data-open="' + i + '">' + icon('folder') + t('Openen') + '</button><button class="btn" type="button" data-forget="' + i + '">' + icon('trash') + t('Weghalen') + '</button></span></li>').join('') : '<li class="note">' + t('Nog niets opgeslagen.') + '</li>';
  };
  /** Het voorbeeld naast de lijst: een groot plaatje en wat het onderdeel doet. */
  const info = (key: string) => {
    const hit = toolList().find(([k]) => k === key), el = $('#pb-info');
    if (!hit || !hit[2]) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = partArt(hit[2]) + '<div><b>' + hit[1] + '</b><p>' + about(hit[2]) + '</p></div>';
  };
  /** Het label bij de vinger of de muis: wat er komt en of het past. */
  const showTip = (text: string, ok: boolean, x: number, y: number, art = '') => {
    const tip = document.getElementById('pb-tip');
    if (!tip) return;
    if (!text && !art) { tip.hidden = true; return; }
    tip.hidden = false; tip.className = 'pb-tip ' + (ok ? 'ok' : 'bad');
    tip.innerHTML = art + '<span>' + (text ? (ok ? '✓ ' : '✗ ') + text : '') + '</span>';
    tip.style.transform = 'translate(' + Math.max(4, Math.min(window.innerWidth - 220, x + 14)) + 'px,' + Math.max(4, y - 78) + 'px)';
  };
  /** Het voorbeeld op het platte bord. */
  const flatPreview = (part: Part | null, ok: boolean) => {
    const g = document.getElementById('pb-prev');
    if (!g) return;
    if (!part) { g.innerHTML = ''; return; }
    const seen = new Set<string>(), bars = terminals(part, state).filter((h) => h.row >= 1 && h.row <= rows && !seen.has(h.net) && !!seen.add(h.net)).map((h) =>
      h.rail ? '<rect x="' + (xOf(h.col, h.board) - 5) + '" y="8" width="10" height="' + (Y(rows) - 2) + '" rx="4"/>' : '<rect x="' + (xOf('abcde'.includes(h.col) ? 'a' : 'f', h.board) - 6) + '" y="' + (Y(h.row) - 5) + '" width="' + (X.e - X.a + 12) + '" height="10" rx="4"/>').join('');
    g.setAttribute('class', 'prev ' + (ok ? 'ok' : 'bad'));
    g.innerHTML = '<g class="strips">' + bars + '</g>' + svgPart(part, {}, 'prevpart');
  };
  const flatHole = (svgEl: Element, x0: number, y0: number): string | null => {
    const r = svgEl.getBoundingClientRect(), H = Y(rows) + 14, xAll = ((x0 - r.left) / r.width) * 230 * boards, board = Math.floor(xAll / 230) + 1, x = xAll % 230, y = ((y0 - r.top) / r.height) * H;
    const col = COLS.reduce((best, k) => (Math.abs(X[k] - x) < Math.abs(X[best] - x) ? k : best), COLS[0]);
    if (board < 1 || board > boards || Math.abs(X[col] - x) > 9 || y < 4 || y > H) return null;
    return onBoard(board, holeName(col, Math.max(1, Math.min(rows, Math.round((y - 14) / 14) + 1))));
  };
  /** Laat zien wat er komt als je kind in dit gaatje zet, in de weergave die nu open is. */
  const hoverAt = (kind: string, hole: string | null, x: number, y: number, art = '') => {
    const c = candidate(kind, hole);
    if (stage && !flat) stage.preview(c.part, c.ok); else flatPreview(c.part, c.ok);
    showTip(hole ? c.text : art ? t('Sleep naar een gaatje op het bord') : '', c.ok, x, y, art);
  };
  const clearHover = () => { stage?.preview(null, false); flatPreview(null, false); showTip('', true, 0, 0); };

  const SW: Record<string, string> = { red: t('rood'), black: t('zwart'), blue: t('blauw'), green: t('groen'), yellow: t('geel'), orange: t('oranje'), purple: t('paars') };
  /** De knoppen bij een gekozen onderdeel, onder het bord. */
  const quick = (): string => {
    const list = picked();
    if (!list.length) return '';
    return '<b>' + (list.length === 1 ? t('Gekozen: ') + partName(list[0]) : list.length + t(' onderdelen gekozen')) + '</b><div class="row">' +
      [['up', 'up', t('Omhoog')], ['down', 'down', t('Omlaag')], ['left', 'back', t('Naar links')], ['right', 'next', t('Naar rechts')]].map(([k, ic, l]) => '<button class="btn pb-arrow" type="button" data-act="' + k + '" aria-label="' + l + '" title="' + l + '">' + icon(ic) + '</button>').join('') +
      (list.length === 1 ? '<button class="btn" type="button" data-act="rotate">' + icon('rotate') + t('Draaien') + '</button>' + (list[0].t === 'led' || list[0].t === 'cap' ? '<button class="btn" type="button" data-act="flip">' + icon('flip') + t('Omdraaien') + '</button>' : '') : '') +
      '<button class="btn" type="button" data-act="dup" title="Ctrl+D">' + icon('copy') + t('Dupliceren') + '</button><button class="btn" type="button" data-act="del">' + icon('trash') + t('Weghalen') + '</button><button class="btn" type="button" data-act="done">' + icon('check') + t('Klaar') + '</button></div>';
  };
  /** Het paneel Eigenschappen: wat het gekozen onderdeel is en wat je eraan kunt veranderen. */
  const props = (): string => {
    const list = picked();
    if (!list.length) return '<p class="note">' + t('Kies een onderdeel op het bord. Hier zie je dan waar het zit en kun je bijvoorbeeld de kleur van een draadje of de waarde van een stroomrem veranderen.') + '</p><p class="note">' + t('Meer tegelijk kiezen: houd Shift ingedrukt, of kies Meer kiezen in de werkbalk.') + '</p>';
    if (list.length > 1) return '<h3>' + list.length + t(' onderdelen gekozen') + '</h3><ul class="plain">' + list.map((p) => '<li>' + cap(partName(p)) + '</li>').join('') + '</ul><p class="note">' + t('Verschuif ze samen met de pijltjes of door er één te slepen. Kopieer, dupliceer of haal ze samen weg.') + '</p>';
    const p = list[0], where = [...new Set(terminals(p, state).map((h) => h.key))];
    const choice = (label: string, items: [string, string, string?][]) => '<p class="pb-prop-h">' + label + '</p><div class="pb-swatches">' + items.map(([act, name, color]) => '<button class="pb-swatch" type="button" data-act="' + act + '" aria-pressed="' + (act === current(p)) + '">' + (color ? '<i style="background:' + color + '"></i>' : '') + name + '</button>').join('') + '</div>';
    return '<div class="pb-prop-top">' + partArt(p) + '<div><h3>' + cap(partName(p)) + '</h3><p class="note">' + t('Pootjes in ') + where.slice(0, 8).join(', ') + (where.length > 8 ? ' …' : '') + '</p></div></div><p>' + about(p) + '</p>' +
      (p.t === 'wire' && !p.toggle ? choice(t('Kleur'), Object.keys(SW).map((c): [string, string, string] => ['color:' + c, SW[c], HEX[c]])) : '') +
      (p.t === 'res' ? choice(t('Waarde'), [[ 'ohm:220', '220' ], [ 'ohm:1000', '1k' ], [ 'ohm:10000', '10k' ], [ 'ohm:100000', '100k' ]]) : '') +
      (p.t === 'led' ? choice(t('Kleur'), [['led:red', SW.red, HEX.red], ['led:green', SW.green, HEX.green], ['led:yellow', SW.yellow, HEX.yellow]]) : '') +
      (p.t === 'wire' ? '<p class="note">' + t('De kleur maakt voor de stroom niets uit. Handig: rood voor plus, zwart voor min.') + '</p>' : '');
  };
  const current = (p: Part): string => (p.t === 'wire' ? 'color:' + (p.color ?? '') : p.t === 'res' ? 'ohm:' + p.ohm : p.t === 'led' ? 'led:' + p.color : '');
  /** Zet de editor open of dicht, en de panelen aan de zijkant. */
  const layout = () => {
    const ed = $('#pb-ed');
    ed.classList.toggle('pb-full', open);
    document.documentElement.classList.toggle('pb-open', open);
    ed.dataset.drawer = drawer;
    ed.classList.toggle('no-left', closedLeft); ed.classList.toggle('no-right', drawer === '' && closedRight);
    const full = $('[data-full]', ed);
    full.innerHTML = icon(open ? 'shrink' : 'expand') + '<span>' + (open ? t('Kleiner') : t('Groot scherm')) + '</span>'; full.setAttribute('aria-pressed', String(open));
    ed.querySelectorAll<HTMLElement>('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    ed.querySelectorAll<HTMLElement>('[data-pane]').forEach((el) => { el.hidden = el.dataset.pane !== tab; });
    document.querySelectorAll<HTMLElement>('[data-panel]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.panel === 'links' ? !closedLeft : (narrow() ? drawer === 'rechts' : !closedRight))));
    document.querySelectorAll<HTMLElement>('[data-mode-tool]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modeTool === tool)));
  };
  let closedLeft = false, closedRight = false;
  /** Smal: de editor zelf is smaller dan 820 pixels, op een telefoon of klein in een les. */
  const narrow = () => (document.getElementById('pb-ed')?.clientWidth || window.innerWidth) <= 820;

  let electricalShape = '';
  const draw = (): void => {
    const shapeNow = JSON.stringify(parts);
    if (shapeNow !== electricalShape) {
      electricalShape = shapeNow;
      try { mem = settle(circuit(), state, {}).mem; } catch { mem = {}; }
    }
    /* Klopt de stap na een verandering, dan gaat de les vanzelf door naar de volgende stap. */
    if (remember() && !hooks.onStep && lesson && mode === 'bouw' && !hooks.test && step < lesson.steps.length - 1 && !todo().length && !leftToRemove(step).length && !wrongNotes().length) {
      const n = firstOpen();
      if (n > step) { message = allDone() ? '' : t('Stap ') + (step + 1) + t(' klopt. Door naar stap ') + (n + 1) + '.'; step = n; if (todo().length && (tool === 'kies' || tool.startsWith('les:'))) { tool = 'les:0'; sel = null; extra = []; } }
    }
    const c = circuit(all()), found = diagnose(c, state, mem), layer = !!lesson && mode === 'bouw';
    /* In een les kijkt Schakel per stap alleen wat al aan de beurt is: eerst de plek, dan de verbindingen, en stroom pas als de voeding erbij komt. */
    const live = !layer || powered(lesson!.steps, step, allDone()), problems = layer ? layered(found.problems, lesson!.steps, step, allDone()) : found.problems, leds = live ? found.leds : {};
    const bad = [...leftToRemove(step), ...problems.filter(p => p.level !== 'tip').flatMap(p => p.parts)];
    const ghosts = lesson && mode === 'bouw' && help ? todo() : [];
    const list = toolList();
    const needs = list.some((x) => x[3]);
    $('#pb-tools').innerHTML = list.map(([k, label, sample, need]) => {
      const why = blocked(k), n = sample && counted() ? left(toolKey(sample)) : null;
      return '<button class="pb-tile' + (need ? ' need' : needs ? ' rest' : '') + (why ? ' off' : '') + '" type="button" aria-pressed="' + (k === tool) + '"' + (why ? ' aria-disabled="true" title="' + why + '"' : '') + ' data-tool="' + k + '">' + (need ? '<b class="pb-need">' + t('Nodig') + '</b>' : '') + (n !== null && n > 0 ? '<b class="pb-left-n">' + n + t(' over') + '</b>' : '') + (sample ? partArt(sample) : '') + '<span>' + label + '</span>' + (why ? '<small>' + why + '</small>' : '') + '</button>';
    }).join('') + (lesson && mode === 'bouw' && !hooks.test ? '<button class="pb-tile pb-free" type="button" data-free>' + icon('star') + '<span>' + t('Vrij bouwen') + '</span><small>' + t('alles mag') + '</small></button>' : '') +
      (lesson && mode === 'speel' ? '<button class="pb-tile pb-free" type="button" data-mode="bouw">' + icon('back') + '<span>' + t('Terug naar de les') + '</span></button>' : '');
    info(peek ?? tool);
    document.querySelectorAll<HTMLButtonElement>('[data-undo]').forEach((b) => { b.disabled = !past.length; }); document.querySelectorAll<HTMLButtonElement>('[data-redo]').forEach((b) => { b.disabled = !future.length; });
    saves();
    const note = lesson && mode === 'bouw' && !hooks.test ? stepNote(problems) : null, sayEl = $('#pb-say');
    sayEl.textContent = hooks.test && !message && !testInputs().length ? '' : message || !note ? hint() : note.text;
    sayEl.className = 'say' + (note && !message ? (note.ok ? ' good' : note.ok === false ? ' bad' : '') : '');
    const fine = allDone() && !problems.some((p) => p.level === 'fout');
    $('#pb-next').innerHTML = hooks.go && !hooks.test && mode === 'bouw' && fine ? '<button class="btn primary" type="button" data-gotest>' + icon('check') + t('Klaar voor de test') + '</button>' : '';
    /* Smal scherm: de stap van de les staat onder het bord, zodat je niet steeds Info hoeft te openen. In de test staat hier wat al werkt. */
    const showStep = !!lesson && mode === 'bouw' && ((!hooks.onStep && narrow()) || !!hooks.test);
    $('#pb-step').hidden = !showStep;
    if (hooks.test && lesson) { const tp = testPanel(leds, problems); $('#pb-step').innerHTML = '<div class="pb-testbox">' + tp.html + '</div>'; hooks.ready?.(tp.done); }
    else if (lesson && mode === 'bouw') hooks.ready?.(fine);
    if (showStep && lesson && !hooks.test) {
      const ok = progress().missing[step].length === 0, n = lesson.steps.length;
      $('#pb-step').innerHTML = '<button type="button" class="pb-stepbtn" data-step="-1" aria-label="' + t('Vorige stap') + '"' + (step ? '' : ' disabled') + '>' + icon('back') + '</button><p><b>' + t('Stap ') + (step + 1) + t(' van ') + n + (ok ? ' ✓' : '') + '</b> ' + rich(lesson.steps[step].text) + '</p><button type="button" class="pb-stepbtn' + (ok && step < n - 1 ? ' go' : '') + '" data-step="1" aria-label="' + t('Volgende stap') + '"' + (step < n - 1 ? '' : ' disabled') + '>' + icon('next') + '</button>';
    }
    $('#pb-props').innerHTML = props();
    $('#pb-sel').innerHTML = quick();
    $('#pb-sel').hidden = !sel;
    const errs = problems.filter((p) => p.level !== 'tip').length;
    $('#pb-count').textContent = errs ? String(errs) : ''; $('#pb-count').hidden = !errs;
    /* Het kijkvenster: één rustige zin over hoe het bord ervoor staat. */
    if (still()) {
      const n = parts.filter((p) => !fixed(p)).length, head = lesson ? (mode === 'bouw' ? t('Stap ') + (step + 1) + t(' van ') + lesson.steps.length : t('Bewerken en uitproberen')) : t('Opdracht: ') + GOALS[goal].title;
      $('#pb-say').textContent = head + ' · ' + (errs === 1 ? t('1 fout') : errs ? errs + t(' fouten') : n ? t('geen fouten') : t('het bord is nog leeg'));
    }
    $('#pb-task2').innerHTML = task();
    if (!lesson && !embedded) {
      $('#pb-goal-hint').textContent = GOALS[goal].hint;
      $<HTMLSelectElement>('#pb-assignment-select').value = String(goal);
      $('#pb-real-goal').hidden = !physicalGoal;
      $('#pb-ed').hidden = physicalGoal;
      root.querySelectorAll('[data-work]').forEach(b => b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.work === 'real' ? physicalGoal : !physicalGoal)));
    }
    const previous = $('#pb-previous');
    const offer = !!hooks.onStep && !hooks.test && mode === 'bouw' && step > 0 && !stepDone(step - 1);
    previous.hidden = !offer;
    layout();
    const press = pressers();
    $('#pb-inputs').innerHTML = press ? '<span class="note">' + t('Probeer het uit:') + '</span>' + press : '';
    const what = live ? explain(c, state, leds, problems) : [{ id: '', on: false, text: t('De voeding komt pas in stap ') + (powerStep(lesson!.steps) + 1) + t('. Tot die tijd kijkt Schakel alleen of alles op de goede plek staat.') }];
    $('#pb-check').innerHTML = (problems.length ? '<h3>' + t('Wat er mis is') + '</h3><ul class="pb-problems">' + problemList(problems) + '</ul>' : parts.some((p) => !fixed(p)) ? '<p class="say good">' + t('Schakel ziet geen fouten.') + '</p>' : '') +
      (what.length ? '<h3>' + t('Wat er nu gebeurt') + '</h3><ul class="pb-what">' + what.map((w) => '<li class="' + (w.on ? 'on' : '') + '">' + w.text + '</li>').join('') + '</ul>' : '');
    $('#pb-flat').hidden = !flat && !!stage;
    $('#pb-stage').hidden = flat || !stage;
    document.querySelectorAll<HTMLElement>('[data-view3]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.view3 === 'plat') === (flat || !stage))));
    if (flat || !stage) { $('#pb-flat').innerHTML = svg(leds, bad, ghosts); const el = $('#pb-flat').querySelector<SVGElement>('svg'); if (el) { el.style.width = zoomFlat * 100 + '%'; if (boards > 1) el.style.minWidth = boards * 205 * zoomFlat + 'px'; } }
    else {
      /* Alleen opnieuw opbouwen als er iets op het bord veranderd is; knoppen en lampjes werkt apply bij. */
      const shape = JSON.stringify([all(), ghosts]);
      if (shape !== built) { built = shape; stage.setParts(c, ghosts); }
      stage.mark(picked(), bad); stage.apply(state, leds);
      const look = mode + step;
      if (ghosts.length && look !== looked) { looked = look; stage.show(ghosts); }
    }
  };

  const L = lesson;
  /** Een knop in de werkbalk: een icoon met een kort woord eronder. */
  const btn = (attrs: string, ic: string, label: string, title = '') => '<button class="pb-btn" type="button" ' + attrs + (title ? ' title="' + title + '"' : '') + '>' + icon(ic) + '<span>' + label + '</span></button>';
  const gap = '<span class="pb-gap"></span>';
  const editor =
    '<div class="pb-previous" id="pb-previous" hidden><button class="btn" type="button" data-previousparts>' + icon('parts') +
    t('Zet ontbrekende onderdelen uit vorige stappen klaar') + '</button></div><div class="pb-ed ' + (embedded ? 'pb-mini' : 'pb-peek') + (hooks.test ? ' pb-testing' : '') + '" id="pb-ed" role="region" aria-label="' + t('Proefbord-editor') + '">' +
    '<div class="pb-bar" role="toolbar" aria-label="' + t('Bewerken') + '">' +
    btn('data-full', 'expand', t('Groot scherm'), t('Over het hele scherm (Esc om terug te gaan)')) + gap +
    btn('data-panel="links"', 'parts', t('Onderdelen')) +
    btn('id="pb-undo" data-undo', 'undo', t('Terug'), t('Terug (Ctrl+Z)')) +
    btn('id="pb-redo" data-redo', 'redo', t('Vooruit'), t('Vooruit (Ctrl+Y)')) + gap +
    btn('data-mode-tool="kies" data-tool="kies"', 'pick', t('Kiezen')) +
    btn('data-mode-tool="meer" data-tool="meer"', 'multi', t('Meer kiezen'), t('Of houd Shift ingedrukt')) +
    btn('data-mode-tool="gum" data-tool="gum"', 'eraser', t('Gum')) +
    btn('data-mode-tool="druk" data-tool="druk"', 'press', t('Indrukken')) + gap +
    btn('data-act="copy"', 'copy', t('Kopiëren'), 'Ctrl+C') +
    btn('data-act="paste"', 'paste', t('Plakken'), 'Ctrl+V') + gap +
    btn('data-view3="3d"', 'cube', t('3D')) +
    btn('data-view3="plat"', 'grid', t('Plat')) +
    btn('data-zoom="1.25"', 'zoomout', t('Uitzoomen')) +
    btn('data-zoom="0.8"', 'zoomin', t('Inzoomen')) + gap +
    btn('data-savepanel', 'save', t('Opslaan')) +
    btn('data-clear', 'trash', t('Leeg bord')) +
    btn('data-panel="rechts"', 'info', t('Info')) +
    '</div>' +
    '<div class="pb-save stack" id="pb-save" hidden><p class="note">' + t('Je bord wordt vanzelf bewaard op dit toestel. Geef het een naam om het later terug te halen, of bewaar het als bestand.') + '</p>' +
    '<form class="row" id="pb-saveform"><input class="search" id="pb-name" maxlength="40" placeholder="' + t('Naam, bijvoorbeeld Mijn deurbel') + '" aria-label="' + t('Naam van je bord') + '"><button class="btn primary" type="submit">' + icon('save') + t('Bewaar') + '</button></form>' +
    '<div class="row"><button class="btn" type="button" data-export>' + icon('save') + t('Bewaar als bestand') + '</button><label class="btn">' + icon('folder') + t('Open een bestand') + '<input type="file" id="pb-file" accept=".json,application/json" hidden></label>' + (lesson ? '' : '<button class="btn" type="button" data-share-board>' + icon('share') + t('Deel met een link') + '</button>') + '</div><div id="pb-share"></div><ul class="pb-saves" id="pb-saves"></ul></div>' +
    '<div class="pb-body">' +
    '<aside class="pb-left" aria-label="' + t('Onderdelen') + '"><h2 class="pb-h">' + t('Onderdelen') + '</h2><div class="pb-tiles" id="pb-tools" role="toolbar" aria-label="' + t('Onderdelen') + '"></div><div class="pb-info" id="pb-info" aria-live="polite" hidden></div></aside>' +
    '<div class="pb-center">' +
    '<div class="stage pb-stage" id="pb-stage" hidden><div class="views"><button type="button" data-cam="top">' + icon('grid') + t('Van boven') + '</button><button type="button" data-cam="all">' + icon('cube') + t('Hele bord') + '</button></div></div>' +
    '<div id="pb-flat" class="pb-flat"></div>' +
    (embedded ? '<div class="pb-mini-tools">' + btn('data-undo', 'undo', t('Terug')) + btn('data-redo', 'redo', t('Vooruit')) + '</div>' : '') +
    '<button class="pb-cta" type="button" data-grow>' + icon('expand') + '<span>' + (embedded ? t('Groot scherm') : t('Bouwen op groot scherm')) + '</span></button>' +
    '<div class="pb-status"><div class="pb-step" id="pb-step" hidden></div><p class="say" id="pb-say" aria-live="polite"></p><div id="pb-next"></div><div class="pb-sel" id="pb-sel" hidden></div><div class="row pb-inputs" id="pb-inputs"></div></div></div>' +
    '<aside class="pb-right"><div class="pb-tabs" role="tablist"><button type="button" role="tab" data-tab="taak">' + icon('target') + t('Opdracht') + '</button><button type="button" role="tab" data-tab="controle">' + icon('check') + t('Controle') + ' <b class="pb-badge" id="pb-count" hidden></b></button><button type="button" role="tab" data-tab="eig">' + icon('pencil') + t('Eigenschappen') + '</button></div>' +
    '<div class="stack" data-pane="taak" id="pb-task2"></div><div class="stack" data-pane="controle" id="pb-check" aria-live="polite"></div><div class="stack" data-pane="eig" id="pb-props"></div></aside>' +
    '</div></div>';
  const keys = '<ul class="pb-keys"><li><kbd>Ctrl</kbd>+<kbd>Z</kbd> ' + t('terug') + '</li><li><kbd>Ctrl</kbd>+<kbd>Y</kbd> ' + t('vooruit') + '</li><li><kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>X</kbd> / <kbd>V</kbd> ' + t('kopiëren, knippen, plakken') + '</li><li><kbd>Ctrl</kbd>+<kbd>D</kbd> ' + t('dupliceren') + '</li><li><kbd>Ctrl</kbd>+<kbd>A</kbd> ' + t('alles kiezen') + '</li><li><kbd>Shift</kbd> + ' + t('klik: meer kiezen') + '</li><li>' + t('pijltjes: verschuiven') + '</li><li><kbd>R</kbd> ' + t('draaien') + '</li><li><kbd>Delete</kbd> ' + t('weghalen') + '</li><li><kbd>Shift</kbd> + ' + t('slepen of twee vingers: bord verschuiven') + '</li><li><kbd>Esc</kbd> ' + t('loslaten of terug naar de pagina') + '</li></ul>';
  root.innerHTML = embedded ? editor + '<div class="pb-tip" id="pb-tip" hidden></div>' :
    '<section class="stack pb-head">' + (L ? '<a class="back" href="#les-' + L.id + '">' + t('← Terug naar de les') + '</a>' : '') + '<h1>' + (L ? t('Proefbord: ') + L.title : t('Proefbord')) + '</h1><p class="lead">' +
    (L ? t('Bouw deze les op je scherm, of verander hem en kijk wat er gebeurt. Wil je hem ook echt bouwen? Leg je eigen bord ernaast en doe elke stap twee keer: hier en in het echt.') : t('Bouw zelf een schakeling op je scherm. Schakel rekent meteen na wat er gebeurt en zegt het als er iets mis is.')) + '</p></section>' +
    (!L ? '<section class="card stack pb-assignment" aria-label="' + t('Bouwopdracht') + '">' + kindTag('bouw') +
      '<label>' + t('Kies je bouwopdracht') + ' <select id="pb-assignment-select">' + GOALS.map((g, i) =>
      '<option value="' + i + '"' + (i === goal ? ' selected' : '') + '>' + g.title + '</option>').join('') + '</select></label>' +
      '<p id="pb-goal-hint"></p>' + workModes(true) + '<div id="pb-real-goal" class="stack" hidden>' + kindTag('test') +
      '<ol class="plain"><li>' + t('Leg een prikbord, een geschikte laagspanningsvoeding, stroomremmen voor de lampjes en de onderdelen uit de opdracht klaar.') +
      '</li><li>' + t('Bouw eerst zonder voeding. Vergelijk je eigen schema of probeer het eerst op het scherm. Sluit pas aan als de voeding niet rechtstreeks van plus naar min loopt.') +
      '</li><li>' + t('Test elke combinatie van de knoppen. Noteer welke lampjes branden en vergelijk met de regel in de opdracht. Haal de voeding los voor je iets verandert.') +
      '</li></ol></div></section>' : '') +
    editor +
    '<details class="card fold pb-how"><summary>' + icon('bulb') + t('Zo werkt het') + '</summary><div class="stack"><ul class="plain"><li>' + t('Links liggen de onderdelen, in het midden het bord, rechts de opdracht, de controle en de eigenschappen. Met Groot scherm vult de editor het hele scherm.') + '</li><li>' + t('Sleep een onderdeel uit de lijst naar het bord. Onderweg zie je een voorbeeld: groen past, rood niet. De rijen die oplichten zitten straks aan het onderdeel vast.') + '</li><li>' + t('Tik op een onderdeel om het te kiezen. Dan kun je het verslepen, draaien, omdraaien of weghalen. Sleep een geel rondje om één pootje te verzetten.') + '</li><li>' + t('Rood gekleurd betekent: hier zit een fout. Onder Controle staat wat er gebeurt en waarom.') + '</li></ul>' +
    '<h3>' + t('Sneltoetsen') + '</h3>' + keys + '</div></details>' +
    '<div class="pb-tip" id="pb-tip" hidden></div>';

  /* Het platte bord: tikken op een gaatje. */
  $('#pb-flat').onclick = (e) => {
    const el = (e.target as Element).closest('svg');
    if (!el) return;
    const hole = flatHole(el, e.clientX, e.clientY), at = hole ? parseHole(hole) : null, col = at?.col ?? '', row = at?.row ?? 0;
    const part = hole ? [...all()].reverse().find((p) => !fixed(p) && (terminals(p, state).some((h) => h.key === hole) || ((p.t === 'btn' || p.t === 'chip') && (p.board ?? 1) === at?.board && (p.t === 'chip' && isWide(p.type) ? 'cdefg' : 'def').includes(col) && row >= p.row && row < p.row + (p.t === 'btn' ? 3 : CHIPS[p.type].pins / 2)))) ?? null : null;
    if (still()) { setOpen(true); return; }
    tap(hole, part, e.shiftKey || e.ctrlKey || e.metaKey); draw();
  };
  /* Met de muis boven het platte bord: een voorbeeld van wat er komt. */
  $('#pb-flat').onpointermove = (e) => {
    if (e.pointerType !== 'mouse' || carry) return;
    const el = (e.target as Element).closest('svg');
    if (!el || !placing(tool)) return;
    hoverAt(tool, flatHole(el, e.clientX, e.clientY), e.clientX, e.clientY);
  };
  $('#pb-flat').onpointerleave = () => { if (!carry) clearHover(); };
  $('#pb-tools').addEventListener('pointerover', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tool]'); if (b && peek !== b.dataset.tool) { peek = b.dataset.tool!; info(peek); } });
  $('#pb-tools').addEventListener('pointerleave', () => { peek = null; info(tool); });
  $('#pb-tools').addEventListener('focusin', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tool]'); if (b) info(b.dataset.tool!); });
  $<HTMLFormElement>('#pb-saveform').onsubmit = (e) => {
    e.preventDefault();
    const input = $<HTMLInputElement>('#pb-name'), name = input.value.trim() || t('Mijn bord') + ' ' + (readSaves().length + 1);
    const list = readSaves().filter((v) => v.name !== name);
    list.unshift({ name, at: new Date().toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), parts: parts.filter((p) => !fixed(p)) });
    writeSaves(list.slice(0, 30)); input.value = ''; message = message || t('Bewaard als ') + name + '.'; draw();
  };

  /* Slepen uit de lijst naar het 3D-bord of het platte bord, met een voorbeeld onder de vinger. */
  let carry: { kind: string; on: boolean; sx: number; sy: number; id: number; art: string } | null = null;
  const tools = $('#pb-tools');
  tools.addEventListener('pointerdown', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-tool]');
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const hit = toolList().find(([k]) => k === b.dataset.tool);
    carry = { kind: b.dataset.tool!, on: false, sx: e.clientX, sy: e.clientY, id: e.pointerId, art: hit?.[2] ? partArt(hit[2]) : '' };
  });
  /** Het gaatje onder de vinger, op het 3D-bord of het platte bord. */
  const holeUnder = (x: number, y: number): string | null => {
    const over = document.elementFromPoint(x, y);
    if (stage && !flat && over?.closest('#pb-stage')) return stage.holeAt(x, y);
    const svgEl = over?.closest('#pb-flat svg');
    return svgEl ? flatHole(svgEl, x, y) : null;
  };
  const onMove = (e: PointerEvent) => {
    if (!carry || e.pointerId !== carry.id) return;
    if (!carry.on && Math.hypot(e.clientX - carry.sx, e.clientY - carry.sy) > 10) { carry.on = true; first = null; }
    if (!carry.on) return;
    e.preventDefault();
    hoverAt(carry.kind, holeUnder(e.clientX, e.clientY), e.clientX, e.clientY, carry.art);
  };
  const onUp = (e: PointerEvent) => {
    if (!carry || e.pointerId !== carry.id) return;
    const c = carry; carry = null;
    clearHover();
    if (!c.on || e.type === 'pointercancel') return;
    const over = document.elementFromPoint(e.clientX, e.clientY);
    if (over?.closest('#pb-stage, #pb-flat')) { drop(c.kind, holeUnder(e.clientX, e.clientY)); draw(); }
  };
  /* Een sleep die eindigt boven een knop is geen klik op die knop. */
  const noClick = (e: MouseEvent) => { if (dragging) { e.stopPropagation(); e.preventDefault(); dragging = false; } };
  let dragging = false;
  const markDrag = () => { if (carry?.on) { dragging = true; window.setTimeout(() => { dragging = false; }, 60); } };
  document.addEventListener('pointermove', onMove, { passive: false });
  document.addEventListener('pointerup', markDrag, true);
  document.addEventListener('pointerup', onUp);
  document.addEventListener('pointercancel', onUp);
  tools.addEventListener('click', noClick, true);

  const onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement).closest('input, textarea, select')) return;
    if (!open && (!hot || still())) return;
    const ctrl = e.ctrlKey || e.metaKey, key = e.key.toLowerCase();
    if (ctrl && (key === 'z' || key === 'y')) { e.preventDefault(); travel(key === 'z' && !e.shiftKey); draw(); return; }
    const short = ctrl ? ({ c: 'copy', x: 'cut', v: 'paste', d: 'dup', a: 'all' } as Record<string, string>)[key] : undefined;
    if (short) { e.preventDefault(); act(short); draw(); return; }
    if (e.key === 'Escape' && !sel) { if (open) { e.preventDefault(); setOpen(false); } return; }
    if (!sel || ctrl) return;
    const k = ({ ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Delete: 'del', Backspace: 'del', r: 'rotate', Escape: 'done' } as Record<string, string>)[e.key];
    if (!k) return;
    e.preventDefault(); act(k); draw();
  };
  document.addEventListener('keydown', onKey);
  /* Sneltoetsen werken in de kleine editor zodra je erin tikt of klikt, en niet meer als je ergens anders op de pagina bent. */
  let hot = false;
  const onPoint = (e: Event) => { hot = !!(e.target as Element | null)?.closest?.('#pb-ed'); };
  document.addEventListener('pointerdown', onPoint, true);
  document.addEventListener('focusin', onPoint);

  /** Open de editor over het hele scherm, of sluit hem. */
  /** Op de proefbordpagina is het kleine bord alleen om naar te kijken; bouwen doe je op groot scherm. */
  const still = () => !embedded && !open;
  const setOpen = (on: boolean) => {
    open = on; drawer = ''; hot = true;
    clearHover();
    layout(); draw();
    $<HTMLButtonElement>('[data-full]').focus();
    if (!on) $('#pb-ed').scrollIntoView({ block: 'nearest' });
  };
  /** Een bord als bestand, zodat je het kunt bewaren of aan iemand anders kunt geven. */
  const exportFile = () => {
    const data = JSON.stringify({ schakel: 'proefbord', versie: 1, les: lesson?.slug ?? null, rijen: rows, onderdelen: parts.filter((p) => !fixed(p)) }, null, 1);
    const url = URL.createObjectURL(new Blob([data], { type: 'application/json' })), a = document.createElement('a');
    a.href = url; a.download = (lesson ? lesson.slug : 'proefbord') + '.json'; document.body.append(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    message = t('Het bestand staat bij je downloads.');
  };
  const importFile = (file: File) => {
    file.text().then((text) => {
      const data = JSON.parse(text) as { schakel?: string; onderdelen?: Part[] };
      if (data.schakel !== 'proefbord' || !Array.isArray(data.onderdelen)) throw new Error('geen proefbord');
      const list: Part[] = data.onderdelen.filter((p) => p && typeof p === 'object' && p.t !== 'power');
      list.forEach((p) => terminals(p));
      if (list.some((p) => placeProblem(list.filter((q) => q !== p).concat(lesson ? powerOf() : BASE), p, rows, boards))) throw new Error('past niet');
      parts = [...parts.filter(fixed), ...list]; sel = null; extra = []; state = {}; mem = {}; keep();
      message = t('Geopend: ') + file.name + t('. Met Terug ga je terug naar je vorige bord.');
    }).catch(() => { message = t('Dit bestand kan het proefbord niet lezen. Kies een bestand dat je hier zelf hebt bewaard.'); }).finally(draw);
  };
  root.onchange = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.id === 'pb-assignment-select') { goal = Number(el.value); draw(); }
    if ('help' in el.dataset) { help = el.checked; draw(); }
    if (el.id === 'pb-file' && el.files?.[0]) { importFile(el.files[0]); el.value = ''; }
  };
  root.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('#pb-flat')) return;
    const d = b.dataset;
    if (d.work && !lesson) { physicalGoal = d.work === 'real'; draw(); return; }
    if ('full' in d) { setOpen(!open); return; }
    if ('grow' in d) { setOpen(true); return; }
    if ('previousparts' in d && lesson && mode === 'bouw') {
      const filled = addPreviousSteps(lesson, parts, step);
      if (filled) { parts = filled; keep(); message = t('Ontbrekende onderdelen uit vorige stappen zijn toegevoegd.'); }
      else message = t('Een voorbeeldonderdeel past niet naast jouw werk. Er is niets veranderd. Controleer de vorige stappen.');
      tool = todo().length ? 'les:0' : 'kies'; draw(); return;
    }
    if ('gotest' in d) { if (open) setOpen(false); hooks.go?.(); return; }
    if (d.panel) {
      const side = d.panel as 'links' | 'rechts';
      if (narrow() && side === 'rechts') drawer = drawer === side ? '' : side; else if (side === 'links') closedLeft = !closedLeft; else closedRight = !closedRight;
      layout(); return;
    }
    if (d.tab) { tab = d.tab as typeof tab; if (narrow()) drawer = 'rechts'; layout(); return; }
    if (d.zoom) { if (stage && !flat) stage.zoom(+d.zoom); else { zoomFlat = Math.max(1, Math.min(4, zoomFlat / +d.zoom)); draw(); } return; }
    if ('export' in d) { exportFile(); draw(); return; }
    if ('shareBoard' in d) {
      void encodeBoard(parts.filter((p) => !fixed(p))).then((code) => {
        const box = $('#pb-share');
        box.innerHTML = '<p class="note">' + t('Wie de link opent, krijgt deze schakeling op het eigen proefbord en kan hem nabouwen of aanpassen. Er gaat niets naar een server.') + '</p>' + sharePanel(linkTo('proefbord-deel-' + code), t('Mijn schakeling in Schakel')) + galleryOffer('schakeling', code);
        wireShare(box);
        wireGalleryOffer(box);
      });
      return;
    }
    if ('undo' in d) { travel(true); draw(); return; }
    if ('redo' in d) { travel(false); draw(); return; }
    if ('savepanel' in d) { const panel = $('#pb-save'); panel.hidden = !panel.hidden; b.setAttribute('aria-pressed', String(!panel.hidden)); if (!panel.hidden) $('#pb-name').focus(); return; }
    if (d.open) { const v = readSaves()[+d.open]; if (v) { parts = [...parts.filter(fixed), ...v.parts]; sel = null; extra = []; state = {}; mem = {}; keep(); message = t('Geopend: ') + v.name + t('. Met Terug ga je terug naar je vorige bord.'); } draw(); return; }
    if (d.forget) { const list = readSaves(); list.splice(+d.forget, 1); writeSaves(list); draw(); return; }
    if (d.tool && blocked(d.tool)) { message = t('Dit onderdeel kun je nu niet pakken: ') + blocked(d.tool) + t('. Wil je iets anders proberen? Kies Vrij bouwen.'); }
    else if ('free' in d && lesson) { const copy = parts.map((p) => p); mode = 'speel'; hooks.onMode?.('speel'); parts = copy; keep(); fresh0(); sel = null; extra = []; first = null; tool = 'kies'; message = t('Dit is je eigen speelbord. Hier mag alles, en het telt niet mee voor de les.'); }
    else if (d.tool) { tool = d.tool; first = null; message = ''; if (tool !== 'kies' && tool !== 'meer') { sel = null; extra = []; } if (narrow() && drawer === 'links' && placing(tool)) drawer = ''; }
    else if (d.goal) goal = +d.goal;
    else if (d.act) { act(d.act); if (narrow() && d.act.includes(':')) drawer = 'rechts'; }
    else if (d.in) { input(d.in); }
    else if (d.view3) { flat = d.view3 === 'plat'; try { localStorage.setItem(KEY + '.plat', flat ? '1' : '0'); } catch { /* alleen nu */ } }
    else if (d.cam && stage) { if (d.cam === 'top') stage.viewTop(); else stage.viewAll(); return; }
    else if (d.mode && lesson) { mode = d.mode as Mode; if (mode === 'bouw') hooks.onMode?.('bouw'); message = ''; parts = load(); fresh0(); sel = null; first = null; state = {}; mem = {}; tool = 'kies'; step = hooks.onStep ? step : firstOpen(); if (mode === 'bouw' && todo().length) tool = 'les:0'; }
    else if (d.step && lesson) { setStep(step + +d.step); hooks.onStep?.(step); return; }
    else if ('reset' in d) { parts = fresh(); keep(); sel = null; state = {}; mem = {}; }
    else if ('clear' in d) { parts = parts.filter(fixed); keep(); state = {}; mem = {}; first = null; sel = null; extra = []; if (lesson && !hooks.onStep) step = 0; message = t('Het bord is leeg. Met Terug komt alles terug.'); }
    else return;
    draw();
  };
  /** De eerste stap die nog niet af is. */
  const firstOpen = (): number => { if (!lesson || mode !== 'bouw') return 0; const i = progress().missing.findIndex((m,n) => m.length > 0 || leftToRemove(n).length > 0); return i < 0 ? lesson.steps.length - 1 : i; };
  const setStep = (n: number) => {
    if (!lesson || hooks.test) return;
    step = Math.max(0, Math.min(lesson.steps.length - 1, n));
    if (mode === 'bouw') tool = leftToRemove(step).length ? 'gum' : todo().length ? 'les:0' : 'kies';
    first = null; message = ''; draw();
  };
  step = hooks.test && lesson ? lesson.steps.length - 1 : hooks.step ?? firstOpen();
  if (lesson && mode === 'bouw') tool = leftToRemove(step).length ? 'gum' : todo().length ? 'les:0' : 'kies';
  if (hooks.test) tool = 'druk';

  /* Een tikker loopt vanzelf, net als in de les. */
  if (lesson?.inputs.some((i) => i.kind === 'clock')) ticker = window.setInterval(() => {
    state = { ...state, tick: !state.tick };
    try { mem = settle(circuit(), state, mem).mem; } catch { /* de fout staat al in de lijst */ }
    draw();
  }, 730);

  if (lesson?.inputs.some(i => i.kind === 'fast')) fastTicker = window.setInterval(() => {
    if (mode === 'bouw' && !powered(lesson.steps, step, allDone())) return;
    /* Een groot bouwwerk kost per stand meer rekenwerk: stop op tijd, zodat het scherm blijft reageren. */
    const t0 = performance.now();
    for (let i = 0; i < 56 && (i % 2 || performance.now() - t0 < 14); i++) {
      state = {...state, fast: !state.fast};
      try { mem = settle(circuit(), state, mem).mem; } catch { break; }
    }
    draw();
  }, 40);

  leave = () => {
    clearInterval(ticker); clearInterval(fastTicker); taps.forEach(timer => window.clearTimeout(timer));
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', markDrag, true);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onUp);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('pointerdown', onPoint, true);
    document.removeEventListener('focusin', onPoint);
    if (embedded) { root.onclick = null; root.onchange = null; }
    stage?.dispose(); stage = null;
    document.documentElement.classList.remove('pb-open');
    window.removeEventListener('resize', layout);
  };
  window.addEventListener('resize', layout);
  const mine = leave;
  draw();
  /* Een gedeelde schakeling: je eigen bord gaat eerst naar Opslaan, daarna komt de gedeelde op het bord. */
  const sharedCode = !lesson && !embedded ? /^#proefbord-deel-(.+)$/.exec(location.hash)?.[1] : undefined;
  if (sharedCode) void decodeBoard(sharedCode).then((list) => {
    if (leave !== mine) return;
    history.replaceState(null, '', '#proefbord');
    if (!list || !list.length) { message = t('Deze link klopt niet. Vraag of iemand hem opnieuw stuurt.'); draw(); return; }
    let fits = true;
    try { list.forEach((p) => terminals(p)); fits = !list.some((p) => placeProblem(list.filter((q) => q !== p).concat(BASE), p, rows, boards)); } catch { fits = false; }
    if (!fits) { message = t('Deze schakeling past niet op het proefbord.'); draw(); return; }
    const own = parts.filter((p) => !fixed(p));
    if (own.length) {
      const saves = readSaves(), name = t('Mijn bord van voor de gedeelde schakeling');
      saves.unshift({ name, at: new Date().toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), parts: own });
      writeSaves(saves.slice(0, 30));
    }
    parts = [...parts.filter(fixed), ...list]; sel = null; extra = []; state = {}; mem = {}; keep();
    message = t('Iemand deelde deze schakeling met je. Bouw hem na of pas hem aan.') + (own.length ? ' ' + t('Je eigen bord staat bewaard onder Opslaan.') : '');
    draw();
  });
  hooks.after?.({setStep, redraw: draw});
  import('./stage').then(({ Stage }) => {
    if (leave !== mine) return;
    const el = $('#pb-stage');
    el.hidden = false;
    try { stage = new Stage(el, rows, boards); } catch { el.hidden = true; return; }
    stage.enableEdit({
      tap: (hole, part, add) => { if (still()) { setOpen(true); return; } tap(hole, part, add); draw(); },
      group: (p) => (picked().includes(p) ? picked() : [p]),
      movable: (p) => !still() && !fixed(p) && tool !== 'gum' && tool !== 'druk' && tool !== 'meer',
      move: (p, dc, dr, db) => { message = ''; if (picked().includes(p) && picked().length > 1) moveGroup(picked(), dc, dr, db); else { const n = movePart(p, dc, dr, rows, db); if (n) put(n, p); else message = t('Verder kan niet: dan valt het van het bord.'); } draw(); },
      moveEnd: (p, end, to) => { message = ''; const n = moveEnd(p, end, to); if (n) put(n, p); else message = t('Twee pootjes kunnen niet in hetzelfde gaatje.'); draw(); },
      propose: (p, how) => {
        const group = 'end' in how || !picked().includes(p) ? [p] : picked();
        const next = group.map((q) => ('end' in how ? moveEnd(q, how.end, how.to) : movePart(q, how.dc, how.dr, rows, how.db)));
        if (next.some((n) => !n)) return { parts: [], ok: false, text: 'end' in how ? t('Twee pootjes kunnen niet in hetzelfde gaatje.') : t('Verder kan niet: dan valt het van het bord.') };
        const others = all().filter((x) => !group.includes(x)), list = next as Part[];
        const why = list.map((n, i) => say(placeProblem([...others, ...list.filter((_, j) => j !== i)], n, rows, boards))).find(Boolean) ?? '';
        const text = why || (list.length > 1 ? list.length + t(' onderdelen verschuiven') : cap(partName(list[0])) + ': ' + terminals(list[0]).map((h) => h.key).slice(0, 4).join(', '));
        return { parts: list, ok: !why, text };
      },
      hover: (hole, x, y) => { if (carry) return; if (still()) { clearHover(); return; } if (!hole || !placing(tool)) { clearHover(); return; } hoverAt(tool, hole, x, y); },
      say: (text, ok, x, y) => showTip(text, ok, x, y),
    });
    stage.viewAll();
    draw();
  }).catch(() => { /* zonder 3D blijft het platte bord staan */ });
}
