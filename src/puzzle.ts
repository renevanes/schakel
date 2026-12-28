/* Puzzel van de dag op het scherm. De puzzels zelf komen uit puzzle-core.ts. */
import { fewest, lamp, puzzleOf, solvesSwitches, type Puzzle } from './puzzle-core.ts';
import { GATES, type GateName } from './theory-core.ts';
import { gateLabel, gateShape } from './gate-art.ts';
import { answerButton, icon as btnIcon } from './icons.ts';
import { localDay } from './practice-core.ts';
import { save, store, view } from './shared.ts';
import { t } from './i18n.ts';

const KEY = (day: number): string => 'puzzel-' + day;
export const solvedToday = (): boolean => !!store.games?.[KEY(localDay())];
/** Hoeveel puzzels je hebt opgelost, en hoeveel dagen op rij tot en met vandaag of gisteren. */
export function puzzleStats(today = localDay()): { total: number; run: number } {
  const days = Object.keys(store.games ?? {}).filter((k) => k.startsWith('puzzel-')).map((k) => +k.slice(7));
  const set = new Set(days);
  let d = set.has(today) ? today : today - 1, run = 0;
  while (set.has(d)) { run++; d--; }
  return { total: days.length, run };
}

const onOff = (x: boolean): string => (x ? t('aan') : t('uit'));

/** Twee poorten achter elkaar, met draadjes die oplichten. Zonder g2 staat er een vraagteken; met ask een vraagteken op de lamp. */
function figure(g1: GateName, g2: GateName | null, [a, b, c]: readonly boolean[], ask: boolean): string {
  const w = (d: string, on: boolean): string => '<path d="' + d + '" class="wire' + (on ? ' on' : '') + '"/>';
  const mid = GATES[g1](a, b), out = g2 ? GATES[g2](mid, c) : false, live = !ask && !!g2;
  return '<svg class="gate-svg puzzle-svg" viewBox="0 0 280 100" role="img" aria-label="' + gateLabel(g1) + ', ' + (g2 ? gateLabel(g2) : '?') + '">' +
    w('M14 25H52', a) + w('M14 45H52', b) + w('M14 80H130V65H142', c) +
    '<text x="0" y="29" class="pin">A</text><text x="0" y="49" class="pin">B</text><text x="0" y="84" class="pin">C</text>' +
    gateShape(g1, 50, 35, !ask && mid) + w('M110 35H125V45H142', !ask && mid) +
    (g2 ? gateShape(g2, 140, 55, live && out) : '<rect x="140" y="33" width="60" height="44" rx="8" class="gate-hole"/><text x="170" y="61" class="qmark-t">?</text><path d="M200 55H200" class="wire"/>') +
    w('M200 55H246', live && out) + '<circle cx="258" cy="55" r="12" class="bulb' + (ask ? ' ask' : live && out ? ' on' : '') + '"/>' + (ask ? '<text x="258" y="60" class="qmark-t">?</text>' : '') + '</svg>';
}

export function renderPuzzle(): void {
  const day = localDay(), p: Puzzle = puzzleOf(day);
  let sw: boolean[] = [false, false, false], answered = -1, result = '';
  const done = (): void => { (store.games ??= {})[KEY(day)] = 1; save(); };
  const why = (x: readonly boolean[]): string => {
    const mid = GATES[p.g1](x[0], x[1]), out = lamp(p.g1, p.g2, x);
    return t('A is ') + onOff(x[0]) + t(' en B is ') + onOff(x[1]) + ', ' + t('dus ') + gateLabel(p.g1) + t(' geeft ') + onOff(mid) + '. ' + gateLabel(p.g2) + t(' met C ') + onOff(x[2]) + t(' geeft ') + onOff(out) + '.';
  };
  const draw = (): void => {
    const stats = puzzleStats(), solved = solvedToday();
    let body = '';
    if (p.kind === 'schakel') {
      body = '<p class="q">' + t('Zet de schakelaars zo dat de lamp brandt. Gebruik zo weinig mogelijk schakelaars.') + '</p>' + figure(p.g1, p.g2, sw, false) +
        '<div class="row" role="group" aria-label="' + t('Schakelaars') + '">' + ['A', 'B', 'C'].map((n, i) => '<button type="button" class="tog" data-sw="' + i + '" aria-pressed="' + sw[i] + '">' + n + '<small>' + onOff(sw[i]) + '</small></button>').join('') + '</div>' +
        '<div class="row"><button type="button" class="btn primary" data-check>' + btnIcon('check') + t('Kijk na') + '</button></div>';
    } else if (p.kind === 'poort') {
      body = '<p class="q">' + t('Welke poortwachter staat op de plek van het vraagteken? De tabel laat zien wanneer de lamp brandt.') + '</p>' + figure(p.g1, null, [false, false, false], true) +
        '<table class="truth"><thead><tr><th>A</th><th>B</th><th>C</th><th>' + t('Lamp') + '</th></tr></thead><tbody>' +
        p.rows.map((x) => '<tr>' + x.map((v) => '<td>' + (+v) + '</td>').join('') + '<td><b>' + onOff(lamp(p.g1, p.g2, x)) + '</b></td></tr>').join('') + '</tbody></table>' +
        '<div class="opts">' + p.options.map((g, i) => answerButton(i, gateLabel(g), 'data-o="' + i + '"', answered >= 0 && g === p.g2 ? 'right' : answered === i ? 'wrong' : '', answered >= 0)).join('') + '</div>';
    } else {
      body = '<p class="q">' + t('De schakelaars staan zo: A ') + onOff(p.inputs[0]) + ', B ' + onOff(p.inputs[1]) + ', C ' + onOff(p.inputs[2]) + '. ' + t('Brandt de lamp?') + '</p>' + figure(p.g1, p.g2, p.inputs, answered < 0) +
        '<div class="opts grid">' + [true, false].map((v, i) => answerButton(i, v ? t('Ja, de lamp brandt') : t('Nee, de lamp is uit'), 'data-o="' + i + '"', answered >= 0 && v === lamp(p.g1, p.g2, p.inputs) ? 'right' : answered === i ? 'wrong' : '', answered >= 0)).join('') + '</div>';
    }
    view.innerHTML = '<a class="back" href="#leren">' + t('← Lessen') + '</a><section class="stack"><h1>' + t('Puzzel van de dag') + '</h1><p class="lead">' + t('Elke dag een nieuwe denkpuzzel met poortwachters. Een paar minuten, zonder onderdelen.') + '</p>' +
      '<p class="note">' + (solved ? t('Vandaag opgelost. Morgen staat er een nieuwe klaar.') + ' ' : '') + stats.total + ' ' + (stats.total === 1 ? t('puzzel opgelost') : t('puzzels opgelost')) + (stats.run > 1 ? ' · ' + stats.run + ' ' + t('dagen op rij') : '') + '</p></section>' +
      '<section class="card stack puzzle">' + body + '<div class="say" aria-live="polite">' + result + '</div></section>';
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.sw) { sw[+b.dataset.sw] = !sw[+b.dataset.sw]; result = ''; }
    else if ('check' in b.dataset) {
      const n = fewest(p.g1, p.g2);
      if (solvesSwitches(p, sw)) { done(); result = '<p><b>' + t('Goed!') + '</b> ' + why(sw) + ' ' + t('Minder schakelaars kan niet.') + '</p>'; }
      else if (lamp(p.g1, p.g2, sw)) result = '<p>' + t('De lamp brandt, maar het kan met ') + n + ' ' + (n === 1 ? t('schakelaar') : t('schakelaars')) + '.</p>';
      else result = '<p>' + t('De lamp brandt nog niet. ') + why(sw) + '</p>';
    } else if (b.dataset.o && answered < 0) {
      answered = +b.dataset.o;
      if (p.kind === 'poort') {
        const ok = p.options[answered] === p.g2;
        if (ok) done();
        const tip = p.rows.find((x) => lamp(p.g1, p.options[answered], x) !== lamp(p.g1, p.g2, x));
        result = '<p><b>' + (ok ? t('Goed!') : t('Net niet.')) + '</b> ' + t('Het is ') + gateLabel(p.g2) + '. ' + (!ok && tip ? t('Kijk naar de rij A ') + (+tip[0]) + ', B ' + (+tip[1]) + ', C ' + (+tip[2]) + ': ' + why(tip) : why(p.rows[0])) + '</p>';
      } else {
        const ok = (answered === 0) === lamp(p.g1, p.g2, p.inputs);
        if (ok) done();
        result = '<p><b>' + (ok ? t('Goed!') : t('Net niet.')) + '</b> ' + why(p.inputs) + '</p>';
      }
    }
    draw();
  };
  draw();
}
