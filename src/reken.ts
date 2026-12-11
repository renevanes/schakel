/**
 * Rekenen met lampjes: de proefjes op het scherm en de Rekenspeelplaats (#reken-speelplaats).
 * Het lesscherm zelf is renderKijkLesson uit pc.ts. Teksten staan in content/reken-lessen.ts, de rekenregels in reken-core.ts.
 */
import { DELEN_TASK, KEER_TASK, MIN_TASK, NUMBER_TARGETS, PLUS_TASK, REKEN_CHAPTER, REKEN_CHAPTER_ID, REKEN_LESSONS } from './content/reken-lessen';
import { addColumns, calc, divideSteps, fromLamps, lampOn, lampValues, shiftLeft, shiftRight, subColumns, toLamps, type Op } from './reken-core';
import { twoSwitches } from './lesson-art';
import { artThumb } from './term-art';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { view } from './shared';
import './reken.css';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

/**
 * Een rij lampjes. Met key zijn het knoppen die je aan en uit tikt (data-<key>="i"), anders alleen lampjes.
 * pad zet lege plekken links, zodat rijen van verschillende lengte rechts gelijk staan.
 */
function lamps(bits: number[], opts: { key?: string; color?: string; pad?: number; label?: string; values?: boolean; small?: boolean } = {}): string {
  const vals = lampValues(bits.length), pad = opts.pad ?? 0;
  const cell = (b: number, i: number) => opts.key
    ? '<button type="button" class="rk-lamp' + (b ? ' on' : '') + '" data-' + opts.key + '="' + i + '" aria-pressed="' + !!b + '" aria-label="' + t('Lampje van ') + vals[i] + '"><i></i>' + (opts.values === false ? '' : '<small>' + vals[i] + '</small>') + '</button>'
    : '<span class="rk-lamp' + (b ? ' on' : '') + (opts.small ? ' small' : '') + '"><i></i>' + (opts.values === false ? '' : '<small>' + vals[i] + '</small>') + '</span>';
  return '<div class="rk-row" style="--c:' + (opts.color ?? '#e0b000') + '">' + (opts.label !== undefined ? '<span class="rk-label">' + opts.label + '</span>' : '') +
    '<span class="rk-cells">' + '<span class="rk-lamp blank"></span>'.repeat(pad) + bits.map(cell).join('') + '</span>' +
    '<b class="rk-num">' + (opts.small ? '' : '= ' + fromLamps(bits)) + '</b></div>';
}
const RED = '#e23b3b', BLUE = '#2f7fd8', GREEN = '#2fa65a', YELLOW = '#e0b000';
const toggleBit = (n: number, i: number, width: number) => n ^ (1 << (width - 1 - i));
const say = (root: HTMLElement, html: string) => { root.querySelector('[data-say]')!.innerHTML = html; };

/** Proefje 1: twee schakelaars en een lampje, na elkaar of naast elkaar. */
const kring: Widget = {
  html: () => '<div class="rk-kring" data-art></div><div class="row chips" role="group" aria-label="' + t('Hoe staan de schakelaars?') + '">' +
    '<button type="button" class="chip" data-mode="0" aria-pressed="true">' + t('Na elkaar (EN)') + '</button><button type="button" class="chip" data-mode="1" aria-pressed="false">' + t('Naast elkaar (OF)') + '</button></div>' +
    '<div class="row"><button type="button" class="btn rk-switch" data-sw="a" aria-pressed="false">' + t('Schakelaar A') + '</button><button type="button" class="btn rk-switch" data-sw="b" aria-pressed="false">' + t('Schakelaar B') + '</button></div><p class="say" role="status" data-say></p>',
  mount: (root, done) => {
    let parallel = false, a = false, b = false, serie = false, one = false;
    const draw = () => {
      const on = lampOn(parallel, a, b);
      root.querySelector('[data-art]')!.innerHTML = artThumb(twoSwitches(parallel, a, b));
      root.querySelectorAll<HTMLElement>('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.mode === (parallel ? '1' : '0'))));
      root.querySelectorAll<HTMLElement>('[data-sw]').forEach((x) => { const v = x.dataset.sw === 'a' ? a : b; x.setAttribute('aria-pressed', String(v)); x.textContent = (x.dataset.sw === 'a' ? t('Schakelaar A') : t('Schakelaar B')) + ': ' + (v ? t('dicht') : t('open')); });
      if (on && !parallel) serie = true;
      if (on && parallel && a !== b) one = true;
      say(root, (on ? t('Het lampje brandt: 1.') : t('Het lampje is uit: 0.')) + ' ' + (parallel ? t('Naast elkaar is één dichte schakelaar genoeg.') : t('Na elkaar moeten ze allebei dicht zijn.')));
      if (serie && one) done();
    };
    root.onclick = (e) => {
      const x = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!x) return;
      if (x.dataset.mode) parallel = x.dataset.mode === '1';
      if (x.dataset.sw === 'a') a = !a;
      if (x.dataset.sw === 'b') b = !b;
      draw();
      x.focus();
    };
    draw();
  },
};

/** Proefje 2: maak getallen met vier lampjes. */
const getal: Widget = {
  html: () => '<p class="pc-big" data-target></p><div data-row></div><p class="say" role="status" data-say></p>',
  mount: (root, done) => {
    let n = 0, at = 0;
    const draw = (focus?: number) => {
      const goal = NUMBER_TARGETS[Math.min(at, NUMBER_TARGETS.length - 1)], bits = toLamps(n, 4), vals = lampValues(4);
      root.querySelector('[data-target]')!.innerHTML = at < NUMBER_TARGETS.length ? t('Maak ') + '<b>' + goal + '</b>' : t('Alle getallen gemaakt!');
      root.querySelector('[data-row]')!.innerHTML = lamps(bits, { key: 'bit' });
      const parts = vals.filter((_, i) => bits[i]);
      say(root, parts.length > 1 ? parts.join(' + ') + ' = ' + n : parts.length ? t('Alleen het lampje van ') + n : t('Alle lampjes uit: 0'));
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-bit="' + focus + '"]')?.focus();
    };
    root.onclick = (e) => {
      const x = (e.target as HTMLElement).closest<HTMLElement>('[data-bit]');
      if (!x || at >= NUMBER_TARGETS.length) return;
      n = toggleBit(n, +x.dataset.bit!, 4);
      if (n === NUMBER_TARGETS[at]) { at++; draw(+x.dataset.bit!); say(root, t('Goed! ') + root.querySelector('[data-say]')!.innerHTML); if (at === NUMBER_TARGETS.length) done(); else window.setTimeout(() => { n = 0; draw(); }, 900); return; }
      draw(+x.dataset.bit!);
    };
    draw();
  },
};

/** Twee getallen om in te stellen: A bovenaan, B eronder. Geeft hun waarde en tekent opnieuw bij elke tik. */
function twoNumbers(root: HTMLElement, start: [number, number], draw: (a: number, b: number, focus?: string) => void): void {
  let a = start[0], b = start[1];
  root.onclick = (e) => {
    const x = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!x) return;
    if (x.dataset.a) { a = toggleBit(a, +x.dataset.a, 4); draw(a, b, '[data-a="' + x.dataset.a + '"]'); }
    else if (x.dataset.b) { b = toggleBit(b, +x.dataset.b, 4); draw(a, b, '[data-b="' + x.dataset.b + '"]'); }
  };
  draw(a, b);
}
const focusOn = (root: HTMLElement, sel?: string) => { if (sel) root.querySelector<HTMLElement>(sel)?.focus(); };

/** Proefje 3: optellen kolom voor kolom, met de 1 die doorschuift. */
const plus: Widget = {
  html: () => '<div class="rk-sum" data-sum></div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => twoNumbers(root, [0, 0], (a, b, focus) => {
    const r = addColumns(a, b, 4);
    root.querySelector('[data-sum]')!.innerHTML =
      lamps(r.carry, { color: GREEN, label: t('door'), small: true, values: false }) +
      lamps(toLamps(a, 4), { key: 'a', color: RED, label: 'A', pad: 1 }) +
      lamps(toLamps(b, 4), { key: 'b', color: BLUE, label: '+ B', pad: 1 }) + '<hr>' +
      lamps(r.sum, { color: YELLOW, label: '=' });
    say(root, a + ' + ' + b + ' = <b>' + r.total + '</b>');
    focusOn(root, focus);
    if (a === PLUS_TASK.a && b === PLUS_TASK.b) done();
  }),
};

/** Proefje 4: aftrekken kolom voor kolom, met lenen. */
const min: Widget = {
  html: () => '<div class="rk-sum" data-sum></div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => twoNumbers(root, [0, 0], (a, b, focus) => {
    const r = subColumns(a, b, 4);
    root.querySelector('[data-sum]')!.innerHTML =
      lamps(r.ok ? r.borrow : [0, 0, 0, 0], { color: GREEN, label: t('leen'), small: true, values: false }) +
      lamps(toLamps(a, 4), { key: 'a', color: RED, label: 'A' }) +
      lamps(toLamps(b, 4), { key: 'b', color: BLUE, label: '− B' }) + '<hr>' +
      (r.ok ? lamps(r.diff, { color: YELLOW, label: '=' }) : '<p class="note">' + t('B is groter dan A. Onder 0 gaan kan niet met deze lampjes.') + '</p>');
    say(root, r.ok ? a + ' − ' + b + ' = <b>' + r.total + '</b>' : a + ' − ' + b + ' = ?');
    focusOn(root, focus);
    if (a === MIN_TASK.a && b === MIN_TASK.b) done();
  }),
};

/** Proefje 5: keer als vaak optellen, met een teller die aftelt. Plus schuiven naar links (keer 2). */
const keer: Widget = {
  html: () => '<div class="rk-sum" data-sum></div><div class="row" data-btns></div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    let a = 0, b = 0, count = 0, result = 0, adds: string[] = [], shifted = false;
    const reset = () => { count = a; result = 0; adds = []; shifted = false; };
    const draw = (focus?: string) => {
      root.querySelector('[data-sum]')!.innerHTML =
        lamps(toLamps(a, 4), { key: 'a', color: RED, label: t('hoe vaak'), pad: 4 }) +
        lamps(toLamps(b, 4), { key: 'b', color: BLUE, label: t('getal'), pad: 4 }) +
        lamps(toLamps(count, 4), { color: GREEN, label: t('teller'), pad: 4 }) + '<hr>' +
        lamps(toLamps(result, 8), { color: YELLOW, label: '=' });
      root.querySelector('[data-btns]')!.innerHTML = '<button type="button" class="btn primary" data-add' + (count ? '' : ' disabled') + '>' + icon('plus') + t('Tel op') + '</button>' +
        '<button type="button" class="btn" data-shift' + (result && result < 128 ? '' : ' disabled') + '>' + icon('back') + t('Schuif naar links (× 2)') + '</button>' +
        '<button type="button" class="btn" data-reset>' + icon('again') + t('Opnieuw') + '</button>';
      say(root, shifted ? adds[0] + ' = <b>' + result + '</b>' : (adds.length ? adds.join(' + ') + ' = ' : '0 = ') + '<b>' + result + '</b>' + (!count && adds.length ? ' · ' + a + ' × ' + b + ' = ' + result : count ? ' · ' + count + t(' keer nog optellen') : ''));
      focusOn(root, focus);
    };
    root.onclick = (e) => {
      const x = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!x || x.hasAttribute('disabled')) return;
      if (x.dataset.a) { a = toggleBit(a, +x.dataset.a, 4); reset(); return draw('[data-a="' + x.dataset.a + '"]'); }
      if (x.dataset.b) { b = toggleBit(b, +x.dataset.b, 4); reset(); return draw('[data-b="' + x.dataset.b + '"]'); }
      if ('add' in x.dataset) {
        result += b; count--; adds.push(String(b));
        draw(count ? '[data-add]' : '[data-reset]');
        if (!count && a === KEER_TASK.a && b === KEER_TASK.b) done();
        return;
      }
      if ('shift' in x.dataset) { result = fromLamps(shiftLeft(toLamps(result, 8))); count = 0; adds = [result / 2 + ' × 2']; shifted = true; return draw('[data-shift]'); }
      if ('reset' in x.dataset) { reset(); draw('[data-add]'); }
    };
    reset(); draw();
  },
};

/** Proefje 6: delen als vaak aftrekken, met een teller die optelt en een rest. Plus schuiven naar rechts (delen door 2). */
const delen: Widget = {
  html: () => '<div class="rk-sum" data-sum></div><div class="row" data-btns></div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    let a = 0, b = 0, left = 0, count = 0, steps: number[] = [], fell: number | null = null;
    const reset = () => { left = a; count = 0; steps = [a]; fell = null; };
    const fits = () => b > 0 && left >= b;
    const draw = (focus?: string) => {
      root.querySelector('[data-sum]')!.innerHTML =
        lamps(toLamps(a, 4), { key: 'a', color: RED, label: t('getal') }) +
        lamps(toLamps(b, 4), { key: 'b', color: BLUE, label: t('delen door') }) + '<hr>' +
        lamps(toLamps(left, 4), { color: YELLOW, label: t('over') }) +
        lamps(toLamps(count, 4), { color: GREEN, label: t('teller') });
      root.querySelector('[data-btns]')!.innerHTML = '<button type="button" class="btn primary" data-sub' + (fits() ? '' : ' disabled') + '>' + icon('minus') + t('Haal eraf') + '</button>' +
        '<button type="button" class="btn" data-shift' + (left ? '' : ' disabled') + '>' + icon('next') + t('Schuif naar rechts (÷ 2)') + '</button>' +
        '<button type="button" class="btn" data-reset>' + icon('again') + t('Opnieuw') + '</button>';
      const line = steps.length > 1 ? steps[0] + steps.slice(1).map(() => ' − ' + b).join('') + ' = ' + left : String(left);
      say(root, fell !== null ? t('Geschoven: ') + '<b>' + left + '</b> ' + t('rest') + ' <b>' + fell + '</b>' :
        b === 0 ? t('Kies een getal om door te delen. Door 0 delen kan niet.') :
        fits() ? line + ' · ' + t('past er nog in') : line + ' · ' + a + ' ÷ ' + b + ' = <b>' + count + '</b> ' + t('rest') + ' <b>' + left + '</b>');
      focusOn(root, focus);
    };
    root.onclick = (e) => {
      const x = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!x || x.hasAttribute('disabled')) return;
      if (x.dataset.a) { a = toggleBit(a, +x.dataset.a, 4); reset(); return draw('[data-a="' + x.dataset.a + '"]'); }
      if (x.dataset.b) { b = toggleBit(b, +x.dataset.b, 4); reset(); return draw('[data-b="' + x.dataset.b + '"]'); }
      if ('sub' in x.dataset) {
        left -= b; count++; steps.push(left);
        draw(fits() ? '[data-sub]' : '[data-reset]');
        if (!fits() && a === DELEN_TASK.a && b === DELEN_TASK.b) done();
        return;
      }
      if ('shift' in x.dataset) { const s = shiftRight(toLamps(left, 4)); left = fromLamps(s.bits); fell = s.rest; count = 0; steps = [left]; return draw('[data-shift]'); }
      if ('reset' in x.dataset) { reset(); draw(); }
    };
    reset(); draw();
  },
};

const WIDGETS: Record<string, Widget> = { kring, getal, plus, min, keer, delen };

const REKEN_SET: KijkSet = {
  lessons: REKEN_LESSONS, chapter: REKEN_CHAPTER, home: '#hoofdstuk-' + REKEN_CHAPTER_ID, widgets: WIDGETS,
  cover: () => '<a class="btn" href="#reken-speelplaats">' + icon('play') + t('Open de rekenspeelplaats') + '</a>',
  end: t('Je kunt nu met lampjes plus, min, keer en delen. Speel verder op de rekenspeelplaats, of bouw het echt in de hoofdroute van Computer bouwen.'),
};
export const renderRekenLesson = (slug: string): void => (slug === 'reken-speelplaats' ? renderSpeelplaats() : renderKijkLesson(REKEN_SET, slug));

/* ---------- De Rekenspeelplaats ---------- */
const OPS: { op: Op; sign: string; name: string }[] = [
  { op: 'plus', sign: '+', name: t('plus') }, { op: 'min', sign: '−', name: t('min') }, { op: 'keer', sign: '×', name: t('keer') }, { op: 'delen', sign: '÷', name: t('delen') },
];
/** Hoe het antwoord tot stand komt, in één regel. */
export function explain(op: Op, a: number, b: number): string {
  const r = calc(op, a, b);
  if (op === 'plus') return a + ' + ' + b + ' = ' + r.value;
  if (op === 'min') return r.ok ? a + ' − ' + b + ' = ' + r.value : t('B is groter dan A. Onder 0 gaan kan niet met deze lampjes.');
  if (op === 'keer') return b === 0 || a === 0 ? a + ' × ' + b + ' = 0' : a + ' × ' + b + ' = ' + Array(a).fill(b).join(' + ') + ' = ' + r.value;
  if (!r.ok) return t('Door 0 delen kan niet.');
  const d = divideSteps(a, b);
  return (d.times ? a + ' − ' + Array(d.times).fill(b).join(' − ') + ' = ' + d.rest + ' · ' : '') + a + ' ÷ ' + b + ' = ' + r.value + ' ' + t('rest') + ' ' + r.rest;
}

export function renderSpeelplaats(): void {
  let a = 6, b = 3, op: Op = 'plus';
  document.body.classList.remove('lesmodus');
  view.classList.remove('les');
  const draw = (focus?: string) => {
    const r = calc(op, a, b), sign = OPS.find((o) => o.op === op)!.sign;
    view.innerHTML = '<a class="back" href="#hoofdstuk-' + REKEN_CHAPTER_ID + '">' + t('← Rekenen met lampjes') + '</a><section class="stack rk-play pad-computer"><h1>' + t('Rekenspeelplaats') + '</h1>' +
      '<p class="lead">' + t('Zet twee getallen met de lampjes en kies wat je ermee doet. Elk lampje is twee keer zoveel waard als zijn buurman rechts.') + '</p>' +
      '<div class="card stack"><div class="row chips rk-ops" role="group" aria-label="' + t('Kies een som') + '">' + OPS.map((o) => '<button type="button" class="chip" data-op="' + o.op + '" aria-pressed="' + (o.op === op) + '"><b>' + o.sign + '</b> ' + o.name + '</button>').join('') + '</div>' +
      '<div class="rk-sum">' + lamps(toLamps(a, 4), { key: 'a', color: RED, label: 'A', pad: 4 }) + lamps(toLamps(b, 4), { key: 'b', color: BLUE, label: sign + ' B', pad: 4 }) + '<hr>' +
      (r.ok ? lamps(toLamps(r.value, 8), { color: YELLOW, label: '=' }) + (op === 'delen' ? lamps(toLamps(r.rest ?? 0, 4), { color: GREEN, label: t('rest'), pad: 4 }) : '') : '') + '</div>' +
      '<p class="pc-big" role="status">' + explain(op, a, b) + '</p></div>' +
      '<div class="card stack"><h2>' + t('Zo werkt het') + '</h2><ul class="rk-how">' +
      '<li><b>+</b> ' + t('Optellen gaat kolom voor kolom. 1 + 1 past niet in één lampje: dat lampje gaat uit en de buurman links krijgt 1.') + '</li>' +
      '<li><b>−</b> ' + t('Aftrekken gaat ook kolom voor kolom. Bij 0 − 1 leen je 1 van de buurman links.') + '</li>' +
      '<li><b>×</b> ' + t('Keer is vaak optellen. Een teller telt af hoe vaak nog.') + '</li>' +
      '<li><b>÷</b> ' + t('Delen is vaak aftrekken, zolang het past. De teller telt hoe vaak; wat overblijft is de rest.') + '</li></ul>' +
      '<h3>' + t('Leer het stap voor stap') + '</h3><div class="row">' + REKEN_LESSONS.map((l) => '<a class="btn" href="#' + l.slug + '">' + w(l.title) + '</a>').join('') + '</div></div></section>';
    focusOn(view, focus);
  };
  view.onclick = (e) => {
    const x = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!x) return;
    if (x.dataset.op) { op = x.dataset.op as Op; draw('[data-op="' + op + '"]'); }
    else if (x.dataset.a) { a = toggleBit(a, +x.dataset.a, 4); draw('[data-a="' + x.dataset.a + '"]'); }
    else if (x.dataset.b) { b = toggleBit(b, +x.dataset.b, 4); draw('[data-b="' + x.dataset.b + '"]'); }
  };
  draw();
}
