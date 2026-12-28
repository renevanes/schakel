/**
 * Vier spelletjes bij de theorie. Elk spel oefent één idee, met niveaus en een beste score op dit toestel.
 * - Poortpuzzel: zet de schakelaars zo dat het lampje doet wat er gevraagd wordt.
 * - Bits op tijd: maak zo veel mogelijk getallen met lampjes in een minuut.
 * - Optelrace: tel binair op, tegen de klok.
 * - Poortdetective: ontdek welke poort er verstopt zit, met zo min mogelijk proberen.
 */
import { gateLabel, gateShape, gateShort } from './gate-art.ts';
import { t } from './i18n.ts';
import { icon } from './icons.ts';
import { save, store, view } from './shared.ts';
import {
  addColumns, bitsTarget, DETECTIVE_SETS, evaluate, fromBits, gate, inputsOf, makeMystery, makePuzzle, stillPossible, sumTask, toBits, weights, type GateName, type Node, type Puzzle,
} from './theory-core.ts';

export type GameKey = 'poortpuzzel' | 'bits-op-tijd' | 'optelrace' | 'poortdetective';
export const GAMES = (): { key: GameKey; title: string; sub: string }[] => [
  { key: 'poortpuzzel', title: t('Poortpuzzel'), sub: t('Zet de schakelaars goed') },
  { key: 'bits-op-tijd', title: t('Bits op tijd'), sub: t('Maak getallen met lampjes') },
  { key: 'optelrace', title: t('Optelrace'), sub: t('Binair optellen tegen de klok') },
  { key: 'poortdetective', title: t('Poortdetective'), sub: t('Welke poort zit erin?') },
];
const ICON: Record<GameKey, string> = {
  poortpuzzel: '<path d="M6 8h9a7 7 0 0 1 0 14H6z"/><path d="M22 15h6"/><circle cx="33" cy="15" r="5" class="f"/><path d="M8 30h24"/>',
  'bits-op-tijd': '<circle cx="20" cy="22" r="13"/><path d="M20 14v8l5 4M16 5h8"/>',
  optelrace: '<path d="M8 12h10M13 7v10M8 30h10M24 10l10 10-10 10"/>',
  poortdetective: '<circle cx="16" cy="16" r="9"/><path d="M23 23l10 10M13 13h6v6"/>',
};
export const gameIcon = (k: string): string => '<svg class="icon game-ico" viewBox="0 0 40 40" aria-hidden="true">' + (ICON[k as GameKey] ?? '') + '</svg>';

const best = (k: string, score: number): boolean => {
  const g = (store.games ??= {});
  if (score > (g[k] ?? 0)) { g[k] = score; save(); return true; }
  return false;
};
const head = (k: GameKey, how: string) => {
  const g = GAMES().find((x) => x.key === k)!;
  return '<a class="back" href="#leren">' + t('← Lessen') + '</a><section class="stack"><div class="game-head">' + gameIcon(k) + '<div><h1>' + g.title + '</h1><p class="note">' + how + '</p></div></div>';
};
const lampEl = (on: boolean, label = '') => '<span class="lamp' + (on ? ' on' : '') + '" style="--c:#e0b000"><i></i>' + label + '</span>';
const seed = () => Math.floor(Math.random() * 1e6);

export function renderGame(key: string): void {
  if (key === 'poortpuzzel') return puzzleGame();
  if (key === 'bits-op-tijd') return bitsGame();
  if (key === 'optelrace') return sumGame();
  if (key === 'poortdetective') return detectiveGame();
  location.hash = '#leren';
}

/* ---------- Poortpuzzel ---------- */
/** Tekent de schakeling als boom: schakelaars links, poorten in kolommen, het lampje rechts. */
function circuitSvg(p: Puzzle, sw: boolean[]): string {
  const depth = (n: Node): number => (typeof n === 'number' ? 0 : 1 + Math.max(...n.in.map(depth)));
  const D = depth(p.root), COL = 92, ROW = 56, W = 50 + (D - 1) * COL + 60 + 46;
  let leaf = 0;
  const parts: string[] = [];
  /** Geeft het punt terug waar het antwoord van dit stuk uitkomt. */
  const place = (n: Node, d: number): { x: number; y: number; v: boolean } => {
    if (typeof n === 'number') { const y = 30 + leaf++ * ROW; parts.push('<text x="4" y="' + (y + 4) + '" class="pin">' + String.fromCharCode(65 + n) + '</text>'); return { x: 16, y, v: sw[n] }; }
    const kids = n.in.map((c) => place(c, d + 1));
    const x = 50 + (D - d) * COL, y = kids.reduce((s, k) => s + k.y, 0) / kids.length, v = evaluate(n, sw);
    kids.forEach((k, i) => {
      const iy = kids.length === 1 ? y : y + (i === 0 ? -10 : 10), mid = (k.x + x) / 2;
      parts.push('<path d="M' + k.x + ' ' + k.y + 'H' + mid + 'V' + iy + 'H' + (x + 2) + '" class="wire' + (k.v ? ' on' : '') + '"/>');
    });
    parts.push(gateShape(n.g, x, y, v));
    return { x: x + 60, y, v };
  };
  const out = place(p.root, 1);
  const H = 30 + (leaf - 1) * ROW + 30;
  return '<svg class="circuit" style="max-width:' + Math.round(W * 1.7) + 'px" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t('Schakeling') + '">' + parts.join('') +
    '<path d="M' + out.x + ' ' + out.y + 'H' + (W - 24) + '" class="wire' + (out.v ? ' on' : '') + '"/><circle cx="' + (W - 14) + '" cy="' + out.y + '" r="11" class="bulb' + (out.v ? ' on' : '') + '"/></svg>';
}

function puzzleGame(): void {
  let level = 1, solved = 0, streak = 0, moves = 0, p = makePuzzle(level, seed()), sw: boolean[] = Array(p.inputs).fill(false), won = false;
  const draw = () => {
    const out = evaluate(p.root, sw);
    view.innerHTML = head('poortpuzzel', t('Zet de schakelaars zo dat het lampje doet wat er staat.')) +
      '<div class="row pills"><span class="pill">' + t('Niveau ') + level + '</span><span class="pill">' + t('Opgelost: ') + solved + '</span>' + (store.games?.poortpuzzel ? '<span class="pill">' + t('Beste: ') + store.games.poortpuzzel + '</span>' : '') + '</div>' +
      '<p class="q goal-line">' + (p.target ? t('Laat het lampje branden') : t('Laat het lampje uitgaan')) + '</p>' +
      '<div class="card stack">' + circuitSvg(p, sw) + '<div class="row ins">' + sw.map((v, i) => '<button class="tog" type="button" data-sw="' + i + '" aria-pressed="' + v + '"' + (won ? ' disabled' : '') + '>' + String.fromCharCode(65 + i) + '<small>' + (v ? 1 : 0) + '</small></button>').join('') + lampEl(out, out ? '1' : '0') + '</div></div>' +
      (won ? '<div class="card stack win"><h3>' + t('Opgelost!') + '</h3><p>' + (moves <= p.inputs ? t('In weinig stappen. Sterk!') : t('Gelukt. Probeer de volgende in minder stappen.')) + '</p><button class="btn primary" type="button" data-next>' + t('Volgende puzzel') + '</button></div>'
        : '<p class="note">' + t('Stappen: ') + moves + '</p><div class="row"><button class="btn" type="button" data-skip>' + icon('again') + t('Andere puzzel') + '</button></div>') + '</section>';
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.sw !== undefined && !won) {
      sw[+b.dataset.sw] = !sw[+b.dataset.sw]; moves++;
      if (evaluate(p.root, sw) === p.target) { won = true; solved++; streak++; best('poortpuzzel', solved); }
    } else if ('next' in b.dataset || 'skip' in b.dataset) {
      if ('skip' in b.dataset) streak = 0;
      if (streak >= 3 && level < 5) { level++; streak = 0; }
      p = makePuzzle(level, seed()); sw = Array(p.inputs).fill(false); won = false; moves = 0;
    }
    draw();
  };
  draw();
}

/* ---------- Bits op tijd ---------- */
function bitsGame(): void {
  let level = 1, running = false, left = 60, score = 0, n = 0, target = bitsTarget(level, seed()), timer = 0;
  const key = () => 'bits-op-tijd';
  const draw = () => {
    const width = target.width, bits = toBits(n, width);
    view.innerHTML = head('bits-op-tijd', t('Tik lampjes aan tot je het getal hebt. Hoeveel lukt er in een minuut?')) +
      '<div class="row chips">' + [1, 2, 3].map((l) => '<button type="button" class="chip" data-level="' + l + '" aria-pressed="' + (l === level) + '"' + (running ? ' disabled' : '') + '>' + [4, 6, 8][l - 1] + t(' lampjes') + '</button>').join('') + '</div>' +
      '<div class="card stack"><div class="row between"><span class="timer' + (left <= 10 && running ? ' low' : '') + '">' + icon('clock') + '<b>' + left + 's</b></span><span class="pill">' + t('Score: ') + score + '</span>' + (store.games?.[key()] ? '<span class="pill">' + t('Beste: ') + store.games[key()] + '</span>' : '') + '</div>' +
      (running ? '<p class="target">' + t('Maak ') + '<b>' + target.n + '</b></p><div class="bits' + (width > 6 ? ' tight' : '') + '">' + weights(width).map((v, i) => '<button type="button" data-bit="' + i + '" aria-pressed="' + bits[i] + '"><i></i>' + v + '</button>').join('') + '</div><p class="note">' + t('Nu: ') + n + '</p>'
        : '<p>' + (left === 0 ? t('Tijd om! Je maakte ') + score + t(' getallen.') : t('Klaar? De klok loopt zodra je start.')) + '</p><button class="btn primary" type="button" data-start>' + (left === 0 ? t('Nog een keer') : t('Starten')) + '</button>') + '</div></section>';
  };
  const stop = () => { running = false; clearInterval(timer); best(key(), score); draw(); };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const d = b.dataset;
    if (d.level) { level = +d.level; target = bitsTarget(level, seed()); }
    else if ('start' in d) {
      running = true; left = 60; score = 0; n = 0; target = bitsTarget(level, seed());
      timer = window.setInterval(() => { if (!view.querySelector('.timer')) { clearInterval(timer); return; } left--; if (left <= 0) { left = 0; stop(); } else { const el = view.querySelector('.timer'); if (el) { el.lastElementChild!.textContent = left + 's'; el.classList.toggle('low', left <= 10); } } }, 1000);
    } else if (d.bit && running) {
      n ^= 1 << (target.width - 1 - +d.bit);
      if (n === target.n) { score++; n = 0; target = bitsTarget(level, seed()); }
    }
    draw();
  };
  draw();
}

/* ---------- Optelrace ---------- */
function sumGame(): void {
  let level = 1, running = false, left = 90, score = 0, task = sumTask(level, seed()), ans: boolean[] = [], timer = 0, feedback = '', showCarry = false;
  const reset = () => { task = sumTask(level, seed()); ans = Array(task.width + 1).fill(false); showCarry = false; };
  reset();
  const draw = () => {
    const w = task.width, r = addColumns(task.a, task.b, w);
    const cells = (bits: boolean[], cls = '', data = '') => '<span class="bitrow ' + cls + '">' + bits.map((b, i) => data ? '<button type="button" data-' + data + '="' + i + '" class="' + (b ? 'on' : '') + '">' + (b ? 1 : 0) + '</button>' : '<i class="' + (b ? 'on' : '') + '">' + (b ? 1 : 0) + '</i>').join('') + '</span>';
    view.innerHTML = head('optelrace', t('Tel de twee getallen op. Tik op de vakjes onderaan om het antwoord te maken.')) +
      '<div class="row chips">' + [1, 2].map((l) => '<button type="button" class="chip" data-level="' + l + '" aria-pressed="' + (l === level) + '"' + (running ? ' disabled' : '') + '>' + [3, 4][l - 1] + ' bits</button>').join('') + '</div>' +
      '<div class="card stack"><div class="row between"><span class="timer">' + icon('clock') + '<b>' + left + 's</b></span><span class="pill">' + t('Score: ') + score + '</span>' + (store.games?.optelrace ? '<span class="pill">' + t('Beste: ') + store.games.optelrace + '</span>' : '') + '</div>' +
      (running ? '<div class="paper race">' + (showCarry ? '<div class="pr carry"><span>' + t('onthoud') + '</span>' + cells([r.overflow, ...r.carries], 'c') + '</div>' : '') +
        '<div class="pr"><span></span>' + cells([false, ...toBits(task.a, w)], 'ghost-first') + '</div><div class="pr"><span>+</span>' + cells([false, ...toBits(task.b, w)], 'ghost-first') + '</div>' +
        '<div class="pr sum"><span>=</span>' + cells(ans, 'tap', 'a') + '</div></div>' + (feedback ? '<p class="say">' + feedback + '</p>' : '') +
        '<div class="row"><button class="btn" type="button" data-hint>' + t('Toon onthouden') + '</button><button class="btn primary" type="button" data-check>' + t('Controleer') + '</button></div>'
        : '<p>' + (left === 0 ? t('Tijd om! Je loste er ') + score + t(' op.') : t('Je hebt anderhalve minuut. Elke goede som is een punt.')) + '</p><button class="btn primary" type="button" data-start>' + (left === 0 ? t('Nog een keer') : t('Starten')) + '</button>') + '</div></section>';
  };
  const stop = () => { running = false; clearInterval(timer); best('optelrace', score); draw(); };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const d = b.dataset;
    if (d.level) { level = +d.level; reset(); }
    else if ('start' in d) {
      running = true; left = 90; score = 0; feedback = ''; reset();
      timer = window.setInterval(() => { if (!view.querySelector('.timer')) { clearInterval(timer); return; } left--; if (left <= 0) { left = 0; stop(); } else { const el = view.querySelector('.timer b'); if (el) el.textContent = left + 's'; } }, 1000);
    } else if (d.a !== undefined) ans[+d.a] = !ans[+d.a];
    else if ('hint' in d) showCarry = true;
    else if ('check' in d) {
      const right = task.a + task.b;
      if (fromBits(ans) === right) { score++; feedback = t('Goed! ') + task.a + ' + ' + task.b + ' = ' + right + '.'; }
      else feedback = t('Niet goed: ') + task.a + ' + ' + task.b + ' = ' + right + ', ' + t('in bits ') + toBits(right, task.width + 1).map(Number).join('') + '.';
      reset();
    }
    draw();
  };
  draw();
}

/* ---------- Poortdetective ---------- */
function detectiveGame(): void {
  let level = 1, round = 0, score = 0, g: GateName = makeMystery(level, seed()), a = false, b = false, guessed: GateName | null = null;
  let seen = new Map<string, boolean>();
  const ROUNDS = 8;
  const look = () => { seen.set(+a + '' + +b, gate(g, a, b)); };
  look();
  const draw = () => {
    const out = gate(g, a, b), probes = [...seen].map(([k, v]) => ({ a: k[0] === '1', b: k[1] === '1', out: v }));
    const possible = stillPossible(level, probes);
    view.innerHTML = head('poortdetective', t('Er zit een poort verstopt. Zet A en B om, kijk wat het lampje doet en raad welke poort het is.')) +
      '<div class="row chips">' + [1, 2, 3].map((l) => '<button type="button" class="chip" data-level="' + l + '" aria-pressed="' + (l === level) + '">' + t('Niveau ') + l + '</button>').join('') + '</div>' +
      '<div class="row pills"><span class="pill">' + t('Ronde ') + Math.min(round + 1, ROUNDS) + '/' + ROUNDS + '</span><span class="pill">' + t('Score: ') + score + '</span>' + (store.games?.poortdetective ? '<span class="pill">' + t('Beste: ') + store.games.poortdetective + '</span>' : '') + '</div>' +
      (round >= ROUNDS ? '<div class="card stack win"><h3>' + t('Klaar! Score: ') + score + '</h3><button class="btn primary" type="button" data-again>' + t('Nog een keer') + '</button></div>' :
        '<div class="card stack"><svg class="gate-svg" viewBox="0 0 200 80" aria-hidden="true"><path d="M8 30H70" class="wire' + (a ? ' on' : '') + '"/><path d="M8 50H70" class="wire' + (b ? ' on' : '') + '"/><text x="0" y="34" class="pin">A</text><text x="0" y="54" class="pin">B</text>' +
        (guessed ? gateShape(g, 70, 40, out) : '<rect x="70" y="16" width="60" height="48" rx="8" class="mystery"/><text x="100" y="47" class="qm">?</text>') +
        '<path d="M130 40H168" class="wire' + (out ? ' on' : '') + '"/><circle cx="180" cy="40" r="12" class="bulb' + (out ? ' on' : '') + '"/></svg>' +
        '<div class="row ins">' + '<button class="tog" type="button" data-in="a" aria-pressed="' + a + '">A<small>' + +a + '</small></button><button class="tog" type="button" data-in="b" aria-pressed="' + b + '">B<small>' + +b + '</small></button>' + lampEl(out, out ? '1' : '0') + '</div>' +
        '<table class="tt"><tr><th>A</th><th>B</th><th>' + t('uit') + '</th></tr>' + ['00', '01', '10', '11'].map((k) => '<tr class="' + (k === +a + '' + +b ? 'now' : '') + '"><td>' + k[0] + '</td><td>' + k[1] + '</td><td>' + (seen.has(k) ? '<b>' + +seen.get(k)! + '</b>' : '?') + '</td></tr>').join('') + '</table>' +
        '<p class="note">' + t('Nog mogelijk: ') + possible.length + '</p>' +
        (guessed ? '<p class="say">' + (guessed === g ? t('Goed! Het was ') : t('Helaas, het was ')) + gateLabel(g) + '.' + (inputsOf(g) === 1 ? ' ' + t('B deed niets: NIET heeft maar één ingang.') : '') + '</p><button class="btn primary" type="button" data-next>' + t('Volgende ronde') + '</button>'
          : '<p><b>' + t('Welke poort is het?') + '</b></p><div class="row chips">' + DETECTIVE_SETS[level - 1].map((x) => '<button type="button" class="chip" data-guess="' + x + '">' + gateShort(x) + '</button>').join('') + '</div>') + '</div>') + '</section>';
  };
  const fresh = () => { g = makeMystery(level, seed()); a = false; b = false; guessed = null; seen = new Map(); look(); };
  view.onclick = (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!el) return;
    const d = el.dataset;
    if (d.in && !guessed) { if (d.in === 'a') a = !a; else b = !b; look(); }
    else if (d.guess && !guessed) {
      guessed = d.guess as GateName;
      if (guessed === g) score += 1 + Math.max(0, 4 - seen.size);
      best('poortdetective', score);
      seen = new Map([['00', gate(g, false, false)], ['01', gate(g, false, true)], ['10', gate(g, true, false)], ['11', gate(g, true, true)]]);
    } else if ('next' in d) { round++; fresh(); }
    else if (d.level) { level = +d.level; round = 0; score = 0; fresh(); }
    else if ('again' in d) { round = 0; score = 0; fresh(); }
    draw();
  };
  draw();
}
