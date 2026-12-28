/* De computer van Schakel op je scherm: 8-bit, 16 plekken geheugen, dezelfde opdrachten als de bouwlessen. */
import { t } from './i18n.ts';
import { scoped } from './profiles.ts';
import { icon as btnIcon } from './icons.ts';
import { highlightMotion, motionMark, motionSnapshot } from './learning-motion.ts';

/** Opcodes zoals in de bouwlessen: de bovenste vier bits van een getal. */
export const CODES = ['Stop', 'Laad', 'Plus', 'Min', 'Bewaar', 'Toon', 'Spring', 'Spring als over'] as const;
/** Spring als nul (les Spring als nul) is Spring als over met bit 7 aan: opdracht 15. */
export const JUMP_ZERO = 15;
/** De opdrachten in de volgorde waarin je ze kiest. */
const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, JUMP_ZERO];
export const codeName = (code: number): string => (code === JUMP_ZERO ? 'Spring als nul' : CODES[code] ?? '?');
/** Opdrachten die een plek noemen. */
const WITH_PLACE = [1, 2, 3, 4, 6, 7, JUMP_ZERO];

export interface Cpu8 { pc: number; fetch: boolean; ir: number; a: number; out: number; over: number; halted: boolean; ticks: number }

export const fresh = (): Cpu8 => ({ pc: 0, fetch: true, ir: 0, a: 0, out: 0, over: 0, halted: false, ticks: 0 });

/** Eén tik, net als de echte computer: om en om Halen en Doen. */
export function tick(c: Cpu8, mem: number[]): Cpu8 {
  if (c.halted) return c;
  const n = { ...c, ticks: c.ticks + 1 };
  if (c.fetch) {
    n.ir = mem[c.pc] & 255; n.pc = (c.pc + 1) & 15; n.fetch = false;
    if (n.ir >> 4 === 0) n.halted = true;
    return n;
  }
  const code = c.ir >> 4, k = c.ir & 15;
  if (code === 1) n.a = mem[k];
  else if (code === 2 || code === 3) {
    const r = code === 2 ? c.a + mem[k] : c.a + 256 - mem[k];
    n.over = r >> 8; n.a = r & 255;
  } else if (code === 4) mem[k] = c.a;
  else if (code === 5) n.out = c.a;
  else if (code === 6 || (code === 7 && c.over) || (code === JUMP_ZERO && c.a === 0)) n.pc = k;
  n.fetch = true;
  return n;
}

/** Laat een programma lopen tot Stop, of tot het te lang duurt. */
export function run(mem: number[], max = 2000): Cpu8 {
  let c = fresh();
  while (!c.halted && c.ticks < max) c = tick(c, mem);
  return c;
}

const op = (code: number, place: number): number => code * 16 + place;
type Cell = { num: boolean; v: number };
const PROGRAM_KEY = 'schakel.programma8';

/** Voorbeelden; 6 × 7 is hetzelfde programma als in de les Jouw programma. */
export const EXAMPLES: [string, [number, number, boolean?][]][] = [
  ['6 × 7', [[0, op(1, 13)], [1, op(2, 14)], [2, op(4, 13)], [3, op(1, 12)], [4, op(3, 15)], [5, op(4, 12)], [6, op(7, 0)], [7, op(1, 13)], [8, op(5, 0)], [9, 0], [12, 6, true], [13, 0, true], [14, 6, true], [15, 1, true]]],
  ['Tel steeds 1 op', [[0, op(2, 15)], [1, op(5, 0)], [2, op(6, 0)], [15, 1, true]]],
  ['Aftellen vanaf 9', [[0, op(1, 14)], [1, op(5, 0)], [2, op(3, 15)], [3, op(7, 1)], [4, 0], [14, 9, true], [15, 1, true]]],
  /* Hetzelfde programma als in de les Spring als nul: klopt ook bij 0 keer. */
  ['6 × 7 met Spring als nul', [[0, op(1, 12)], [1, op(JUMP_ZERO, 9)], [2, op(3, 15)], [3, op(4, 12)], [4, op(1, 13)], [5, op(2, 14)], [6, op(4, 13)], [7, op(6, 0)], [9, op(1, 13)], [10, op(5, 0)], [11, 0], [12, 6, true], [13, 0, true], [14, 7, true], [15, 1, true]]],
];

export function cpu8Sim(el: HTMLElement): void {
  const blank = (): Cell[] => Array.from({ length: 16 }, () => ({ num: false, v: 0 }));
  const load = (i: number): Cell[] => {
    const cells = blank();
    EXAMPLES[i][1].forEach(([p, v, num]) => { cells[p] = { num: !!num, v }; });
    return cells;
  };
  let cells = load(0);
  try { const saved = JSON.parse(localStorage.getItem(scoped(PROGRAM_KEY)) ?? 'null') as Cell[] | null; if (Array.isArray(saved) && saved.length === 16) cells = saved; } catch { /* dan het voorbeeld */ }
  let mem = cells.map((c) => c.v), c = fresh(), timer = 0;
  const shown: number[] = [];
  const keep = (): void => { try { localStorage.setItem(scoped(PROGRAM_KEY), JSON.stringify(cells)); } catch { /* alleen voor dit bezoek */ } };
  const reset = (): void => { mem = cells.map((x) => x.v); c = fresh(); shown.length = 0; };
  const stopRun = (): void => { clearInterval(timer); timer = 0; };
  const step = (): void => {
    const wasShow = !c.fetch && c.ir >> 4 === 5;
    c = tick(c, mem);
    if (wasShow) shown.push(c.out);
    if (shown.length > 12) shown.shift();
    if (c.halted) stopRun();
  };
  const name = (code: number): string => t(codeName(code));
  const lamps = (v: number, color: string): string => '<span class="lamps">' + [128, 64, 32, 16, 8, 4, 2, 1].map((b) => '<span class="lamp' + (v & b ? ' on' : '') + '" style="--c:' + color + '"><i></i>' + b + '</span>').join('') + '</span>';
  const meaning = (v: number): string => name(v >> 4) + (WITH_PLACE.includes(v >> 4) ? ' ' + (v & 15) : '');

  const draw = (): void => {
    const before = motionSnapshot(el);
    const cur = c.halted ? -1 : c.fetch ? c.pc : -1;
    el.innerHTML = '<div class="cpu cpu8">' +
      '<div class="cpu-parts"><span class="' + (timer ? 'on' : '') + '">' + t('Tikker') + '</span><span>' + t('Teller') + ': ' + c.pc + '</span><span class="' + (c.fetch ? 'on' : '') + '">' + t('Halen') + '</span><span class="' + (c.fetch ? '' : 'on') + '">' + t('Doen') + '</span>' +
      '<span>' + t('Opdracht') + ': ' + c.ir + ' (' + meaning(c.ir) + ')</span><span class="' + (c.over ? 'on' : '') + '">' + t('Over') + ': ' + c.over + '</span></div>' +
      '<div class="cpu-row"><span class="cpu-label">' + t('Werkgetal') + '</span><b>' + c.a + '</b>' + lamps(c.a, '#2fb457') + '</div>' +
      '<div class="cpu-out"><span class="cpu-label">' + t('Uitgang') + '</span><span class="bignum lab-motion-value"' + motionMark('cpu8-out', c.out) + '>' + c.out + '</span>' + lamps(c.out, '#e8a10c') + '</div>' +
      '<p class="say" aria-live="polite">' + (c.halted ? t('De computer staat op Stop na ') + c.ticks + t(' tikken.') : c.ticks ? t('Tik ') + c.ticks + '. ' + (c.fetch ? t('Nu Halen: plek ') + c.pc + '.' : t('Nu Doen: ') + meaning(c.ir) + '.') : t('Kies een voorbeeld of zet zelf opdrachten in het geheugen, en druk op Starten.')) +
      (shown.length ? ' ' + t('Op de uitgang verscheen: ') + shown.join(', ') + '.' : '') + '</p>' +
      '<div class="row"><button class="btn primary" type="button" data-run>' + (timer ? btnIcon('pause') + t('Pauze') : btnIcon('play') + t('Starten')) + '</button><button class="btn" type="button" data-step>' + btnIcon('step') + t('Eén tik') + '</button><button class="btn" type="button" data-reset>' + btnIcon('again') + t('Opnieuw') + '</button></div>' +
      '<h3>' + t('Het geheugen: 16 plekken') + '</h3><ol class="prog">' + cells.map((x, i) =>
        '<li class="' + (i === cur ? 'cur' : '') + '"' + motionMark('cell8-' + i, i === cur) + '><span class="n">' + i + '</span>' +
        '<button class="chip" type="button" data-kind="' + i + '">' + (x.num ? t('Getal') : name(x.v >> 4)) + '</button>' +
        (x.num ? stepper(i, mem[i]) : WITH_PLACE.includes(x.v >> 4) ? '<span class="note">' + t('plek') + '</span>' + stepper(i, x.v & 15) : '') +
        '<span class="note">= ' + mem[i] + '</span></li>').join('') + '</ol>' +
      '<p class="note">' + t('Tik op een opdracht om een andere te kiezen, tot Getal. Met − en + kies je de plek of het getal. Elke opdracht is ook een getal: opdracht × 16 + plek. Dat getal typ je op de echte computer in met de schakelaars.') + '</p>' +
      '<h3>' + t('Voorbeelden') + '</h3><div class="row">' + EXAMPLES.map(([label], i) => '<button class="chip" type="button" data-ex="' + i + '">' + t(label) + '</button>').join('') +
      '<button class="chip" type="button" data-clear>' + btnIcon('trash') + t('Leeg geheugen') + '</button></div></div>';
    highlightMotion(el, before);
  };
  const stepper = (i: number, v: number): string => '<span class="stepper"><button type="button" data-dn="' + i + '" aria-label="' + t('Minder') + '">' + btnIcon('minus') + '</button><b>' + v + '</b><button type="button" data-up="' + i + '" aria-label="' + t('Meer') + '">' + btnIcon('plus') + '</button></span>';

  el.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || !el.contains(b)) return;
    const d = b.dataset, i = Number(d.kind ?? d.up ?? d.dn ?? -1);
    const edit = (): void => { stopRun(); keep(); reset(); };
    if ('run' in d) {
      if (timer) stopRun();
      else { if (c.halted) reset(); timer = window.setInterval(() => { if (!el.isConnected) return stopRun(); step(); draw(); }, 450); }
    } else if ('step' in d) { stopRun(); if (c.halted) reset(); step(); }
    else if ('reset' in d) { stopRun(); reset(); }
    else if (d.kind) {
      const x = cells[i];
      const next = ORDER[ORDER.indexOf(x.v >> 4) + 1];
      cells[i] = x.num ? { num: false, v: 0 } : next === undefined ? { num: true, v: 0 } : { num: false, v: next * 16 + (x.v & 15) };
      edit();
    } else if (d.up || d.dn) {
      const x = cells[i], dir = d.up ? 1 : -1;
      cells[i] = x.num ? { num: true, v: (mem[i] + dir + 256) % 256 } : { num: false, v: (x.v & 240) + (((x.v & 15) + dir + 16) % 16) };
      edit();
    } else if (d.ex) { cells = load(+d.ex); edit(); }
    else if ('clear' in d) { cells = blank(); edit(); }
    draw();
  };
  draw();
}
