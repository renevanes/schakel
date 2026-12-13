/**
 * Oefen meer: steeds een nieuwe opgave bij een theoriemodule. Het niveau past zich aan:
 * twee keer goed op rij maakt het moeilijker, fout maakt het makkelijker. Zo oefen je wat je nog lastig vindt.
 */
import { kindTag } from './lesson-kind';
import { theory } from './content/theorie';
import { theoryParts } from './theory';
import { chainQuestion, gateQuestion } from './gate-art';
import { t } from './i18n';
import { answerButton } from './icons';
import { save, store, view } from './shared';
import { makeExercise, type Exercise, type Fig } from './exercises-core';
import { toBits, truthTable, weights } from './theory-core';

const lampRow = (bits: boolean[]): string => '<div class="lamps big">' + bits.map((b, i) => '<span class="lamp' + (b ? ' on' : '') + '" style="--c:#e0b000"><i></i>' + weights(bits.length)[i] + '</span>').join('') + '</div>';
const levelBars = (n: number): string => '<span class="lvl" aria-hidden="true">' + [1, 2, 3].map((k) => '<i class="' + (k <= n ? 'on' : '') + '" style="height:' + (5 + k * 3) + 'px"></i>').join('') + '</span>';

export function renderExercises(slug: string): void {
  const mod = theoryParts().flatMap((p) => p.modules).find((m) => m.slug === slug);
  if (!mod || !theory.flatMap((p) => p.modules).some((m) => m.slug === slug)) { location.hash = '#leren'; return; }
  const key = 'oefen-' + slug, games = (store.games ??= {});
  let level = 1, inRow = 0, streak = 0, seed = Math.floor(Math.random() * 1e6), ex: Exercise = makeExercise(slug, level, seed);
  let answered: null | boolean = null, pickedOpt = -1, table: (boolean | null)[] = [], bits: boolean[] = [];
  const fresh = () => { seed++; ex = makeExercise(slug, level, seed); answered = null; pickedOpt = -1; table = ex.kind === 'table' ? truthTable(ex.gate).map(() => null) : []; bits = ex.kind === 'tobits' ? Array(ex.width).fill(false) : []; };
  fresh();
  const finish = (ok: boolean) => {
    answered = ok;
    if (ok) { streak++; inRow++; if (inRow >= 2 && level < 3) { level++; inRow = 0; } if (streak > (games[key] ?? 0)) { games[key] = streak; save(); } }
    else { streak = 0; inRow = 0; level = Math.max(1, level - 1); }
  };

  const figure = (fig?: Fig): string => !fig ? '' : 'tableOf' in fig ? '<table class="tt"><tr><th>A</th><th>B</th><th>' + t('uit') + '</th></tr>' +
    truthTable(fig.tableOf).map((r) => '<tr><td>' + +r.a + '</td><td>' + +r.b + '</td><td><b>' + +r.out + '</b></td></tr>').join('') + '</table>' :
    'bits' in fig ? lampRow(fig.bits) : 'gates' in fig ? chainQuestion(fig.gates[0], fig.gates[1], fig.a, fig.b, fig.c) : gateQuestion(fig.gate, fig.a, fig.b);

  const body = (): string => {
    const e = ex, done = answered !== null;
    switch (e.kind) {
      case 'mc': {
        const fig = e.cases ? '<ol class="plain">' + e.cases.map(item => '<li>' + item.q + figure(item.fig) + '</li>').join('') + '</ol>' : figure(e.fig);
        return fig + '<p class="q">' + e.q + '</p><div class="opts">' + e.opts.map((o, i) => answerButton(i, o, 'data-o="' + i + '"', done && i === e.a ? 'right' : done && i === pickedOpt ? 'wrong' : '', done)).join('') + '</div>';
      }
      case 'number':
        return lampRow(e.bits) + '<p class="q">' + e.q + '</p><div class="opts grid">' + e.opts.map((o, i) => answerButton(i, String(o), 'data-o="' + i + '"', done && o === e.answer ? 'right' : done && i === pickedOpt ? 'wrong' : '', done)).join('') + '</div>';
      case 'tobits': {
        const n = bits.reduce((s, b, i) => s + (b ? 2 ** (bits.length - 1 - i) : 0), 0);
        return '<p class="target">' + e.q + '</p><div class="bits' + (e.width > 4 ? ' tight' : '') + '">' + weights(e.width).map((v, i) => '<button type="button" data-bit="' + i + '" aria-pressed="' + bits[i] + '"' + (done ? ' disabled' : '') + '><i></i>' + v + '</button>').join('') + '</div><p class="note">' + t('Nu: ') + n + '</p>' +
          (done ? '' : '<div class="row"><button class="btn primary" type="button" data-check>' + t('Controleer') + '</button></div>');
      }
      case 'table': {
        const rows = truthTable(e.gate), two = e.gate !== 'NOT';
        return '<p class="q">' + e.q + '</p><table class="tt fill"><tr><th>A</th>' + (two ? '<th>B</th>' : '') + '<th>' + t('uit') + '</th></tr>' + rows.map((r, i) => {
          const v = table[i], wrong = done && v !== r.out;
          return '<tr><td>' + +r.a + '</td>' + (two ? '<td>' + +r.b + '</td>' : '') + '<td><button type="button" data-cell="' + i + '"' + (done ? ' disabled' : '') + ' class="cell' + (wrong ? ' wrong' : done ? ' right' : '') + '">' + (v === null ? '?' : +v) + (wrong ? ' → ' + +r.out : '') + '</button></td></tr>';
        }).join('') + '</table>' + (done ? '' : '<div class="row"><button class="btn primary" type="button" data-check' + (table.includes(null) ? ' disabled' : '') + '>' + t('Controleer') + '</button></div>');
      }
      case 'plan':
        return '<p class="q">' + e.q + '</p><ol class="opts plan">' + e.steps.map((s, i) => '<li><button type="button" data-o="' + i + '"' + (done ? ' disabled' : '') + ' class="' + (done && i === e.wrong ? 'right' : done && i === pickedOpt ? 'wrong' : '') + '"><span class="io-n">' + (i + 1) + '</span> ' + s + '</button></li>').join('') + '</ol>';
    }
  };
  const draw = () => {
    view.innerHTML = '<a class="back" href="#theorie-' + slug + '">' + t('← ') + mod.title + '</a><section class="stack"><h1>' + t('Oefen meer') + '</h1><p class="note">' + mod.title + ' · ' + t('steeds een nieuwe opgave. Twee goed op rij maakt het moeilijker, fout maakt het makkelijker.') + '</p>' +
      '<div class="row pills"><span class="pill">' + levelBars(level) + ' ' + t('Niveau ') + level + '</span><span class="pill">' + t('Goed op rij: ') + streak + '</span>' + (games[key] ? '<span class="pill">' + t('Beste reeks: ') + games[key] + '</span>' : '') + '</div>' +
      '<div class="card stack">' + kindTag('vraag') + body() + '</div>' +
      (answered !== null ? '<div class="card stack ' + (answered ? 'win' : 'safe') + '"><p class="say">' + (answered ? t('Goed!') : t('Net niet.')) + ' ' + ex.why + '</p><button class="btn primary" type="button" data-next>' + t('Volgende opgave') + '</button></div>' : '') + '</section>';
  };
  view.onclick = (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const d = b.dataset;
    if ('next' in d) { fresh(); draw(); window.scrollTo(0, 0); return; }
    if (answered !== null) return;
    const e = ex;
    if (d.o !== undefined) {
      pickedOpt = +d.o;
      finish(e.kind === 'mc' ? pickedOpt === e.a : e.kind === 'number' ? e.opts[pickedOpt] === e.answer : e.kind === 'plan' ? pickedOpt === e.wrong : false);
    } else if (d.bit !== undefined) bits[+d.bit] = !bits[+d.bit];
    else if (d.cell !== undefined) { const i = +d.cell; table[i] = table[i] === null ? true : !table[i]; }
    else if ('check' in d) {
      if (e.kind === 'tobits') finish(bits.map(Number).join('') === toBits(e.n, e.width).map(Number).join(''));
      if (e.kind === 'table') finish(truthTable(e.gate).every((r, i) => table[i] === r.out));
    }
    draw();
  };
  draw();
}
