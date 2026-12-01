import { scoped } from './profiles';
/**
 * Het proefbord: zelf onderdelen op een prikbord op je scherm zetten. De schakeling wordt meteen nagerekend
 * met dezelfde simulatie als de lessen. Fouten worden in gewone woorden uitgelegd.
 */
import { BTN, CHIP, LED, NPN, R, W, buildNets, flowPaths, parseHole, settle, terminals, type ChipType, type Circuit, type Leds, type Part, type State } from './core';
import { t } from './i18n';
import { BASE, proefbordCircuit } from './proefbord-core';
import { $, view } from './shared';

type Tool = 'wire' | 'r220' | 'r1k' | 'r10k' | 'led' | 'btn' | 'npn' | 'c00' | 'c08' | 'c86' | 'erase' | 'try';
const KEY = 'schakel.proefbord';
const COLS = ['L+', 'L-', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'R+', 'R-'];
const X: Record<string, number> = { 'L+': 10, 'L-': 24, a: 44, b: 58, c: 72, d: 86, e: 100, f: 128, g: 142, h: 156, i: 170, j: 184, 'R+': 204, 'R-': 218 };
const ROWS = 30, Y = (r: number) => 14 + (r - 1) * 14;
const CHIP_OF: Partial<Record<Tool, ChipType>> = { c00: '74HC00', c08: '74HC08', c86: '74HC86' };
const WIRE_COLORS = ['#e8730c', '#3b7de2', '#2fb457', '#8a4fd3', '#f2c200'];

interface Goal { title: string; hint: string; check: (sim: Sim) => boolean }
interface Sim { parts: Part[]; buttons: string[]; leds: string[]; run: (st: State) => Leds | null }

/** Zet de naam van een gaatje om in de schrijfwijze van de kern: rails krijgen hun rij erbij. */
const hole = (col: string, row: number): string => (col.length === 2 ? col + ':' + row : col + row);

/** Varianten op de lessen, voor wie het nog eens wil doen maar net anders. Les-slug → nummers van de opdrachten hieronder. */
export const VARIANTS: Record<string, number[]> = {
  'de-seinlamp': [8], 'de-omkeerder': [8], 'het-alarm': [6], 'het-geheime-slot': [4, 5, 9], 'de-deurbel': [5], 'alleen-de-voordeur': [9], 'de-traplamp': [7], 'het-slot-zonder-chip': [4], 'het-rustlampje': [5, 9], 'het-of-lampje': [5],
};

export function renderProefbord(start = 0): void {
  let parts: Part[] = [];
  try { const saved = JSON.parse(localStorage.getItem(scoped(KEY)) ?? 'null') as Part[] | null; if (Array.isArray(saved)) parts = saved; } catch { /* een leeg bord */ }
  let tool: Tool = 'wire', first: string | null = null, state: State = {}, goal = start, message = '';
  const keep = () => { try { localStorage.setItem(scoped(KEY), JSON.stringify(parts)); } catch { /* alleen voor dit bezoek */ } };
  const ids = (kind: 'btn' | 'led' | 'chip'): string[] => parts.filter((p) => p.t === kind).map((p) => (p as { id: string }).id);
  const nextId = (prefix: string, kind: 'btn' | 'led' | 'chip') => { let n = 1; while (ids(kind).includes(prefix + n)) n++; return prefix + n; };
  const circuit = (list: Part[] = parts): Circuit => proefbordCircuit(list);

  const sim = (): Sim => {
    const buttons = ids('btn'), leds = ids('led');
    return { parts, buttons, leds, run: (st) => { try { return settle(circuit(), st).leds; } catch { return null; } } };
  };
  /** Alle standen van de knoppen, voor de opdrachten. */
  const all = (buttons: string[]): State[] => Array.from({ length: 1 << buttons.length }, (_, m) => Object.fromEntries(buttons.map((b, i) => [b, !!(m & (1 << i))])));
  const withBrake = (st: State, leds: Leds): boolean => flowPaths(circuit(), st, leds).every((p) => p.steps.some((s) => s.part?.t === 'res' || s.part?.t === 'chip'));
  /** Een opdracht als tabel: voor elke stand van de eerste knoppen moeten de eerste lampjes precies dit doen. */
  const spec = (nb: number, nl: number, want: (b: boolean[]) => boolean[]) => (s: Sim): boolean =>
    s.buttons.length >= nb && s.leds.length >= nl && all(s.buttons.slice(0, nb)).every((st) => {
      const o = s.run(st);
      if (!o) return false;
      const w = want(s.buttons.slice(0, nb).map((k) => !!st[k]));
      return w.every((v, i) => !!o[s.leds[i]] === v) && withBrake(st, o);
    });
  const GOALS: Goal[] = [
    { title: t('Laat een lampje branden'), hint: t('Plus, een stroomrem, een lampje met de lange poot naar plus, en terug naar min.'), check: (s) => { const o = s.run({}); return !!o && s.leds.some((l) => o[l]) && withBrake({}, o); } },
    { title: t('Een lampje met een knop'), hint: t('Het lampje brandt alleen zolang je de knop indrukt.'), check: (s) => s.buttons.length > 0 && s.leds.length > 0 && all(s.buttons.slice(0, 1)).every((st) => { const o = s.run(st); return !!o && !!o[s.leds[0]] === !!st[s.buttons[0]]; }) },
    { title: t('De omkeerder'), hint: t('Het lampje brandt, en gaat uit als je drukt. Gebruik een stroomdeurtje.'), check: (s) => s.buttons.length > 0 && s.leds.length > 0 && all(s.buttons.slice(0, 1)).every((st) => { const o = s.run(st); return !!o && !!o[s.leds[0]] === !st[s.buttons[0]]; }) },
    { title: t('Het geheime slot'), hint: t('Twee knoppen. Het lampje brandt alleen als je ze allebei indrukt.'), check: (s) => s.buttons.length > 1 && s.leds.length > 0 && all(s.buttons.slice(0, 2)).every((st) => { const o = s.run(st); return !!o && !!o[s.leds[0]] === (!!st[s.buttons[0]] && !!st[s.buttons[1]]); }) },
    { title: t('Slot met drie knoppen'), hint: t('Het lampje brandt alleen als alle drie de knoppen zijn ingedrukt. Tip: drie knoppen achter elkaar, of twee EN-poorten.'), check: spec(3, 1, (b) => [b[0] && b[1] && b[2]]) },
    { title: t('Deurbel met twee knoppen'), hint: t('Welke knop je ook indrukt, het lampje brandt. Tip: twee knoppen naast elkaar.'), check: spec(2, 1, (b) => [b[0] || b[1]]) },
    { title: t('Alarm met drie ramen'), hint: t('Het lampje brandt, behalve als alle drie de knoppen zijn ingedrukt. Tip: een 74HC00, of drie stroomdeurtjes.'), check: spec(3, 1, (b) => [!(b[0] && b[1] && b[2])]) },
    { title: t('Traplamp met drie knoppen'), hint: t('Elke knop zet het lampje om. Tip: twee XOR-poorten van de 74HC86 achter elkaar.'), check: spec(3, 1, (b) => [b[0] !== b[1] !== b[2]]) },
    { title: t('Twee lampjes, één knop'), hint: t('Lampje 1 brandt als de knop los is, lampje 2 als je drukt. Tip: een omkeerder voor lampje 1.'), check: spec(1, 2, (b) => [!b[0], b[0]]) },
    { title: t('Alleen A, niet B'), hint: t('Het lampje brandt als je A indrukt, maar niet als B ook is ingedrukt.'), check: spec(2, 1, (b) => [b[0] && !b[1]]) }
  ];

  /** Wat er mis is, in gewone woorden. Leeg als alles klopt. */
  const problems = (): { leds: Leds; notes: string[] } => {
    const notes: string[] = [], c = circuit(), N = buildNets(c, state);
    if (N.net('L+') === N.net('L-')) return { leds: {}, notes: [t('Kortsluiting! Plus zit rechtstreeks aan min. In het echt wordt de voeding heet. Haal het draadje weg dat plus en min verbindt.')] };
    let leds: Leds = {};
    try { leds = settle(c, state).leds; } catch (e) {
      const m = (e as Error).message, chip = /^(U\d+)/.exec(m)?.[1] ?? '';
      if (m.includes('heeft geen voeding')) notes.push(t('Blokje ') + chip + t(' heeft geen stroom. Plus hoort op het pootje rechtsboven, min op het pootje linksonder.'));
      else if (m.includes('zweeft')) notes.push(t('Een ingang van blokje ') + chip + t(' hangt los. Verbind hem met plus, min of een knop.'));
      else if (m.includes('Twee uitgangen')) notes.push(t('Twee uitgangen van een blokje zitten aan elkaar. Haal een van de draadjes weg.'));
      else notes.push(t('Deze schakeling komt niet tot rust. Kijk of er een draadje in een rondje terugloopt.'));
      return { leds: {}, notes };
    }
    for (const p of flowPaths(c, state, leds)) if (!p.steps.some((s) => s.part?.t === 'res' || s.part?.t === 'chip')) notes.push(t('Lampje ') + p.led + t(' heeft geen stroomrem. In het echt brandt het heel fel en gaat het stuk.'));
    for (const p of parts) {
      if (p.t !== 'led' || leds[p.id]) continue;
      try { if (settle(circuit(parts.map((x) => (x === p ? { ...p, a: p.k, k: p.a } : x))), state).leds[p.id]) notes.push(t('Lampje ') + p.id + t(' zit andersom. Draai het om: de lange poot moet naar de kant van plus.')); } catch { /* andersom geprobeerd, niet nodig */ }
    }
    return { leds, notes };
  };

  const used = (): Set<string> => new Set([...BASE, ...parts].flatMap((p) => terminals(p).map((h) => h.key)));
  const place = (col: string, row: number): void => {
    message = '';
    const at = hole(col, row), taken = used();
    if (tool === 'erase') {
      const i = parts.findIndex((p) => terminals(p).some((h) => h.key === parseHole(at).key || (h.col === col && h.row === row)));
      if (i >= 0) { parts.splice(i, 1); keep(); } else message = t('Hier zit niets om weg te halen.');
      return;
    }
    if (tool === 'try') {
      const b = parts.find((p): p is Extract<Part, { t: 'btn' }> => p.t === 'btn' && row >= p.row && row <= p.row + 2 && 'cdefgh'.includes(col));
      if (b) state = { ...state, [b.id]: !state[b.id] }; else message = t('Tik op een knop om hem in te drukken.');
      return;
    }
    let part: Part | null = null;
    if (tool === 'wire' || tool === 'r220' || tool === 'r1k' || tool === 'r10k' || tool === 'led') {
      if (!first) { if (taken.has(parseHole(at).key)) { message = t('Daar zit al iets.'); return; } first = at; message = tool === 'led' ? t('Nu het gaatje voor de korte poot.') : t('Nu het tweede gaatje.'); return; }
      if (first === at) { first = null; return; }
      const a = first; first = null;
      part = tool === 'wire' ? { ...W(a, at), color: WIRE_COLORS[parts.filter((p) => p.t === 'wire').length % WIRE_COLORS.length] }
        : tool === 'led' ? LED(a, at, (['red', 'green', 'yellow'] as const)[ids('led').length % 3], nextId('D', 'led'))
          : R(a, at, tool === 'r220' ? 220 : tool === 'r1k' ? 1000 : 10000);
    } else if (tool === 'btn') {
      if (col !== 'e' && col !== 'f') { message = t('Een knop staat over de gleuf. Tik op een gaatje in kolom e of f.'); return; }
      part = BTN(Math.min(row, ROWS - 2), nextId('K', 'btn'));
    } else if (tool === 'npn') {
      if (col.length === 2) { message = t('Zet het stroomdeurtje in het middenveld.'); return; }
      part = NPN(col, Math.min(row, ROWS - 2));
    } else {
      const type = CHIP_OF[tool]!;
      if (col !== 'e' && col !== 'f') { message = t('Een blokje staat over de gleuf. Tik op het gaatje voor pootje 1, in kolom e.'); return; }
      part = CHIP(type, Math.min(row, ROWS - 6), nextId('U', 'chip'));
    }
    const holes = terminals(part);
    if (holes.some((h) => h.row < 1 || h.row > ROWS)) { message = t('Dat past niet op het bord.'); return; }
    if (holes.some((h) => taken.has(h.key))) { message = t('Daar zit al iets.'); return; }
    parts.push(part); keep();
  };

  const svgPart = (p: Part, leds: Leds): string => {
    const pos = (h: { col: string; row: number }) => [X[h.col], Y(h.row)] as const;
    const hs = terminals(p, state).map(pos);
    switch (p.t) {
      case 'wire': return '<line x1="' + hs[0][0] + '" y1="' + hs[0][1] + '" x2="' + hs[1][0] + '" y2="' + hs[1][1] + '" stroke="' + (p.color ?? '#3b7de2') + '" stroke-width="4" stroke-linecap="round"/>';
      case 'res': { const [a, b] = hs, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#8a929b" stroke-width="2"/><rect x="' + (mx - 7) + '" y="' + (my - 4) + '" width="14" height="8" rx="3" fill="#d9c08c"/><text x="' + mx + '" y="' + (my + 2.6) + '" font-size="6" text-anchor="middle" fill="#3a2a10">' + (p.ohm >= 1000 ? p.ohm / 1000 + 'k' : p.ohm) + '</text>'; }
      case 'led': { const [a, k] = hs, mx = (a[0] + k[0]) / 2, my = (a[1] + k[1]) / 2, c = { red: '#e23b3b', green: '#2fb457', yellow: '#e0b000' }[p.color], on = !!leds[p.id]; return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + k[0] + '" y2="' + k[1] + '" stroke="#8a929b" stroke-width="2"/>' + (on ? '<circle cx="' + mx + '" cy="' + my + '" r="13" fill="' + c + '" opacity="0.35"/>' : '') + '<circle cx="' + mx + '" cy="' + my + '" r="6.5" fill="' + c + '" opacity="' + (on ? 1 : 0.45) + '" stroke="#00000033"/><text x="' + (a[0] + 5) + '" y="' + (a[1] - 3) + '" font-size="7" fill="currentColor">+</text>'; }
      case 'btn': return '<rect x="' + (X.e - 6) + '" y="' + (Y(p.row) - 6) + '" width="' + (X.f - X.e + 12) + '" height="40" rx="4" fill="#2a3138"/><circle cx="' + (X.e + X.f) / 2 + '" cy="' + Y(p.row + 1) + '" r="9" fill="' + (state[p.id] ? '#1b4fa0' : '#3b7de2') + '"/><text x="' + (X.e + X.f) / 2 + '" y="' + (Y(p.row + 1) + 3) + '" font-size="8" text-anchor="middle" fill="#fff">' + p.id + '</text>';
      case 'npn': { const x = X[p.col]; return '<path d="M' + (x - 2) + ' ' + (Y(p.row) - 6) + ' a8 18 0 0 0 0 ' + (Y(p.row + 2) - Y(p.row) + 12) + 'z" fill="#23272c"/><rect x="' + (x - 3) + '" y="' + (Y(p.row) - 6) + '" width="5" height="' + (Y(p.row + 2) - Y(p.row) + 12) + '" fill="#3a4047"/>'; }
      case 'chip': { const half = p.type === '74HC283' ? 8 : 7, top = Y(p.row) - 6, h = Y(p.row + half - 1) - Y(p.row) + 12; return '<rect x="' + (X.e - 4) + '" y="' + top + '" width="' + (X.f - X.e + 8) + '" height="' + h + '" rx="2" fill="#17191c"/><path d="M' + ((X.e + X.f) / 2 - 5) + ' ' + top + ' a5 5 0 0 0 10 0z" fill="#59616b"/><text x="' + (X.e + X.f) / 2 + '" y="' + (top + h / 2) + '" font-size="7" text-anchor="middle" fill="#e9eff4" transform="rotate(90 ' + (X.e + X.f) / 2 + ' ' + (top + h / 2) + ')">' + p.type + '</text>'; }
      default: return '';
    }
  };

  const draw = (): void => {
    const { leds, notes } = problems(), s = sim(), done = GOALS[goal].check(s);
    const holes = COLS.map((c) => Array.from({ length: ROWS }, (_, r) => '<circle class="ph' + (first === hole(c, r + 1) ? ' sel' : '') + '" cx="' + X[c] + '" cy="' + Y(r + 1) + '" r="2.6"/>').join('')).join('');
    const labels = COLS.map((c) => '<text x="' + X[c] + '" y="6" font-size="7" text-anchor="middle" fill="currentColor">' + (c.length === 2 ? (c[1] === '+' ? '+' : '−') : c) + '</text>').join('') +
      [1, 5, 10, 15, 20, 25, 30].map((r) => '<text x="114" y="' + (Y(r) + 2.5) + '" font-size="6.5" text-anchor="middle" fill="currentColor">' + r + '</text>').join('');
    const tools: [Tool, string][] = [['wire', t('Draadje')], ['r220', t('Stroomrem 220')], ['r1k', t('Stroomrem 1k')], ['r10k', t('Stroomrem 10k')], ['led', t('Lampje')], ['btn', t('Knop')], ['npn', t('Stroomdeurtje')], ['c08', '74HC08'], ['c00', '74HC00'], ['c86', '74HC86'], ['erase', t('Gum')], ['try', t('Proberen')]];
    view.innerHTML =
      '<section class="stack"><h1>' + t('Proefbord') + '</h1><p class="lead">' + t('Bouw zelf een schakeling op je scherm. Schakel rekent meteen na wat er gebeurt en zegt het als er iets mis is.') + '</p>' +
      '<p class="note">' + t('De voeding zit er al op. De plus-rijen en de min-rijen links en rechts zijn onderaan verbonden.') + '</p></section>' +
      '<section class="card stack"><h2>' + t('Opdracht') + '</h2><div class="row">' + GOALS.map((g, i) => '<button class="chip" type="button" aria-pressed="' + (i === goal) + '" data-goal="' + i + '">' + g.title + '</button>').join('') + '</div>' +
      '<p>' + GOALS[goal].hint + '</p><p class="say' + (done ? ' good' : '') + '" aria-live="polite">' + (done ? t('Gelukt! De schakeling doet precies wat de opdracht vraagt.') : t('Nog niet. Bouw verder of probeer de knoppen uit.')) + '</p></section>' +
      '<section class="card stack"><div class="tools" role="toolbar" aria-label="' + t('Onderdelen') + '">' + tools.map(([k, label]) => '<button class="chip" type="button" aria-pressed="' + (k === tool) + '" data-tool="' + k + '">' + label + '</button>').join('') + '</div>' +
      '<p class="say" aria-live="polite">' + (message || (tool === 'try' ? t('Tik op een knop op het bord om hem in te drukken of los te laten.') : tool === 'erase' ? t('Tik op een onderdeel om het weg te halen.') : first ? t('Gekozen: ') + first + '.' : t('Tik op een gaatje om te beginnen.'))) + '</p>' +
      '<svg class="pb" viewBox="0 0 230 440" role="application" aria-label="' + t('Prikbord') + '"><rect x="2" y="0" width="226" height="438" rx="6" fill="#eeeae0"/><rect x="108" y="8" width="12" height="426" fill="#d5cebf"/>' +
      '<path d="M10 8v426M204 8v426" stroke="#c93434" stroke-width="0.8" opacity="0.5"/><path d="M24 8v426M218 8v426" stroke="#2459b8" stroke-width="0.8" opacity="0.5"/>' +
      labels + holes + [...parts.filter((p) => p.t === 'chip' || p.t === 'btn' || p.t === 'npn'), ...parts.filter((p) => p.t === 'res' || p.t === 'wire'), ...parts.filter((p) => p.t === 'led')].map((p) => svgPart(p, leds)).join('') + '</svg>' +
      (notes.length ? '<ul class="pb-notes">' + notes.map((n) => '<li>' + n + '</li>').join('') + '</ul>' : '') +
      '<div class="row"><button class="btn" type="button" data-undo>' + t('Laatste weghalen') + '</button><button class="btn" type="button" data-clear>' + t('Alles weghalen') + '</button></div></section>' +
      '<section class="card stack"><h2>' + t('Zo werkt het') + '</h2><ul class="plain"><li>' + t('Kies een onderdeel en tik op de gaatjes waar het in moet.') + '</li><li>' + t('Een lampje zet je met de lange poot eerst: tik eerst op het gaatje voor de lange poot.') + '</li><li>' + t('Een knop en een blokje zet je over de gleuf: tik op een gaatje in kolom e.') + '</li><li>' + t('Kies Proberen en tik op een knop om hem in te drukken.') + '</li></ul></section>';
    const svg = $<HTMLElement>('svg.pb');
    svg.onclick = (e) => {
      const r = (svg as unknown as SVGSVGElement).getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 230, y = ((e.clientY - r.top) / r.height) * 440;
      const col = COLS.reduce((best, c) => (Math.abs(X[c] - x) < Math.abs(X[best] - x) ? c : best), COLS[0]);
      const row = Math.max(1, Math.min(ROWS, Math.round((y - 14) / 14) + 1));
      if (Math.abs(X[col] - x) > 9) return;
      place(col, row); draw();
    };
  };

  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const d = b.dataset;
    if (d.tool) { tool = d.tool as Tool; first = null; message = ''; }
    else if (d.goal) goal = +d.goal;
    else if ('undo' in d) { parts.pop(); keep(); state = {}; }
    else if ('clear' in d) { parts = []; keep(); state = {}; first = null; }
    else return;
    draw();
  };
  draw();
}
