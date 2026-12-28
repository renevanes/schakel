/**
 * AI onder de motorkap: de proefjes van Rekenen met fouten. Ze horen bij de kijklessen van het AI-pad (ai.ts);
 * de rekenregels staan in ai-core.ts en ai-nn.ts.
 */
import { CHAIN, CHAIN_DONE, LEARN_RATES, LINE_A, LINE_B, LINE_POINTS, LINE_START, LINE_STEP, MAT_GOAL, MAT_MAX, MAT_W, VALLEY_MIN, VALLEY_START, atBottom, bestLineLoss, chainCalc, chainLearn, descend, downhill, fastestRate, lineLoss, rateResult, valley, valleySlope, valleyStep, type ChainState } from './ai-core.ts';
import { relu, sigmoid } from './ai-nn.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';
import type { Widget } from './pc.ts';

/** Een getal met hoogstens d cijfers achter de komma, met een komma in het Nederlands. */
export const fmt = (n: number, d = 2): string => { const s = String(Math.round(n * 10 ** d) / 10 ** d); return lang === 'en' ? s.replace('-', '−') : s.replace('.', ',').replace('-', '−'); };
export const stepper = (key: string, v: string, label: string): string => '<span class="stepper" role="group" aria-label="' + label + '"><button type="button" data-dn="' + key + '" aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b>' + v + '</b><button type="button" data-up="' + key + '" aria-label="' + t('Meer') + '">' + icon('plus') + '</button></span>';
const svg = (inner: string, h = 160): string => '<svg class="ai-plot" viewBox="0 0 240 ' + h + '" aria-hidden="true" focusable="false">' + inner + '</svg>';

/* Het dal van fouten, getekend van w = −3 tot 9. */
const VX = (w: number): number => 20 + ((w + 3) / 12) * 200;
const VY = (f: number): number => 150 - Math.min(f, 40) * 3.4;
const valleyPath = (): string => { let d = ''; for (let w = -3; w <= 9.001; w += 0.25) d += (d ? 'L' : 'M') + VX(w).toFixed(1) + ' ' + VY(valley(w)).toFixed(1); return '<path d="' + d + '" class="curve"/>'; };

export const MOTOR_WIDGETS: Record<string, Widget> = {
  fout: {
    html: () => '<div class="ai-knobs" data-knobs></div><div data-plot></div><p class="pc-big" data-loss role="status"></p>',
    mount: (root, done) => {
      let { a, b } = LINE_START;
      const best = bestLineLoss();
      const X = (x: number): number => 20 + x * 36, Y = (y: number): number => 150 - y * 13;
      const draw = (focus?: string) => {
        root.querySelector('[data-knobs]')!.innerHTML = '<label><span>' + t('Helling') + '</span>' + stepper('a', fmt(a, 1), t('Helling')) + '</label><label><span>' + t('Begin') + '</span>' + stepper('b', fmt(b, 1), t('Begin')) + '</label>';
        const diffs = LINE_POINTS.map(([x, y]) => '<path d="M' + X(x) + ' ' + Y(y) + 'V' + Y(Math.max(-0.5, Math.min(11, a * x + b))) + '" class="diff"/>').join('');
        root.querySelector('[data-plot]')!.innerHTML = svg('<path d="M20 150H230M20 150V8" class="axis"/>' + diffs + '<path d="M' + X(0) + ' ' + Y(b) + 'L' + X(6) + ' ' + Y(a * 6 + b) + '" class="fitline"/>' + LINE_POINTS.map(([x, y]) => '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="5" class="pt"/>').join(''));
        const L = lineLoss(a, b);
        root.querySelector('[data-loss]')!.innerHTML = t('Fout: ') + '<b>' + fmt(L) + '</b>' + (L <= best + 1e-9 ? ' · ' + t('Kleiner kan niet met deze stapjes.') : '');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (L <= best + 1e-9) done();
      };
      root.onclick = (e) => {
        const btn = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!btn || !(btn.dataset.up || btn.dataset.dn)) return;
        const k = (btn.dataset.up ?? btn.dataset.dn)!, d = btn.dataset.up ? LINE_STEP : -LINE_STEP;
        if (k === 'a') a = Math.max(LINE_A[0], Math.min(LINE_A[1], a + d)); else b = Math.max(LINE_B[0], Math.min(LINE_B[1], b + d));
        draw((btn.dataset.up ? 'up' : 'dn') + '="' + k + '"');
      };
      draw();
    },
  },
  bergaf: {
    html: () => '<div data-plot></div><p class="pc-big" data-ans></p><p class="pc-big" data-slope></p><div class="row"><button type="button" class="btn" data-go="-1">' + icon('back') + t('Gewicht kleiner') + '</button><button type="button" class="btn" data-go="1">' + icon('next') + t('Gewicht groter') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let w = VALLEY_START, trail: number[] = [w], wrong = 0;
      const draw = () => {
        root.querySelector('[data-plot]')!.innerHTML = svg('<path d="M20 150H222" class="axis"/>' + [1, 3, 5, 7].map((v) => '<text x="' + VX(v) + '" y="162" class="lbl">' + v + '</text>').join('') + '<text x="212" y="162" class="lbl">' + t('gewicht') + '</text><text x="120" y="24" class="lbl">' + t('hoogte = fout') + '</text>' + valleyPath() + trail.map((v, i) => '<circle cx="' + VX(v).toFixed(1) + '" cy="' + VY(valley(v)).toFixed(1) + '" r="' + (i === trail.length - 1 ? 8 : 3) + '" class="' + (i === trail.length - 1 ? 'ball' : 'trail') + '"/>').join(''), 168);
        const s = valleySlope(w);
        root.querySelector('[data-ans]')!.innerHTML = t('Gewicht: ') + '<b>' + fmt(w) + '</b> · ' + t('model zegt: ') + '<b>' + fmt(w) + ' min</b> · ' + t('echt: ') + '<b>' + VALLEY_MIN + ' min</b>';
        root.querySelector('[data-slope]')!.innerHTML = t('Helling: ') + '<b>' + fmt(s) + '</b> · ' + t('fout: ') + '<b>' + fmt(valley(w)) + '</b>';
        root.querySelector('[data-say]')!.textContent = atBottom(w) ? t('Op de bodem. Het model zit er bijna niet meer naast, en de helling is bijna nul.') : wrong ? t('Dat ging bergop: de fout werd groter. Kijk naar het teken van de helling.') : t('Is de helling positief, dan stijgt de fout als het gewicht groter wordt. Is hij negatief, dan daalt de fout juist.');
        if (atBottom(w)) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.go && !atBottom(w)) { const dir = +b.dataset.go as -1 | 1; wrong = dir === downhill(w) ? 0 : 1; w = Math.max(-3, Math.min(9, valleyStep(w, dir))); trail.push(w); }
        else if ('restart' in b.dataset) { w = VALLEY_START; trail = [w]; wrong = 0; }
        draw();
      };
      draw();
    },
  },
  stapjes: {
    html: () => '<label class="field pc-range"><span>' + t('Leersnelheid') + ': <b data-lr></b></span><input type="range" min="0" max="' + (LEARN_RATES.length - 1) + '" step="1" value="0" data-rate></label><div data-plot></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-rate]')!, best = fastestRate();
      const say = { traag: () => t('Te traag: na acht stapjes is het balletje nog lang niet beneden.'), goed: () => t('Gelukt: het balletje is beneden.'), schommelt: () => t('Het schommelt van links naar rechts over de bodem heen.'), ontploft: () => t('Het schiet steeds verder weg: de stappen zijn veel te groot.') };
      const show = () => {
        const lr = LEARN_RATES[+input.value], path = descend(lr).map((v) => Math.max(-3, Math.min(9, v))), r = rateResult(lr);
        root.querySelector('[data-lr]')!.textContent = fmt(lr);
        root.querySelector('[data-plot]')!.innerHTML = svg(valleyPath() + '<path d="' + path.map((v, i) => (i ? 'L' : 'M') + VX(v).toFixed(1) + ' ' + VY(valley(v)).toFixed(1)).join('') + '" class="hop"/>' + path.map((v, i) => '<circle cx="' + VX(v).toFixed(1) + '" cy="' + VY(valley(v)).toFixed(1) + '" r="' + (i === path.length - 1 ? 7 : 3.5) + '" class="' + (i === path.length - 1 ? 'ball' : 'trail') + '"/>').join(''));
        const steps = descend(lr).findIndex(atBottom);
        root.querySelector('[data-say]')!.textContent = say[r]() + (r === 'goed' ? ' ' + t('Na ') + steps + t(' stapjes.') + (lr === best ? ' ' + t('Sneller kan niet.') : '') : '');
        if (lr === best) done();
      };
      input.oninput = show;
      show();
    },
  },
  bochten: {
    html: () => '<label class="field pc-range"><span>' + t('Som van het neuron') + ': <b data-s></b></span><input type="range" min="-4" max="4" step="1" value="-2" data-sum></label><div class="ai-bends" data-bends></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-sum]')!, seen = new Set<string>();
      const X = (s: number): number => 10 + ((s + 4) / 8) * 120;
      const fns: [string, () => string, (s: number) => number, number][] = [['drempel', () => t('Drempel'), (s) => (s >= 0 ? 1 : 0), 1], ['sigmoid', () => 'Sigmoid', sigmoid, 1], ['relu', () => 'ReLU', relu, 4]];
      const show = () => {
        const s = +input.value;
        seen.add(s < 0 ? 'min' : s > 0 ? 'plus' : 'nul');
        root.querySelector('[data-s]')!.textContent = fmt(s);
        root.querySelector('[data-bends]')!.innerHTML = fns.map(([, name, f, top]) => {
          const Y = (v: number): number => 70 - (v / top) * 60;
          let d = ''; for (let x = -4; x <= 4.001; x += 0.1) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1);
          return '<figure><svg viewBox="0 0 140 80" aria-hidden="true" focusable="false"><path d="M10 70H130M70 8V74" class="axis"/><path d="' + d + '" class="curve"/><circle cx="' + X(s).toFixed(1) + '" cy="' + Y(f(s)).toFixed(1) + '" r="5" class="ball"/></svg><figcaption><b>' + name() + '</b>: ' + fmt(f(s)) + '</figcaption></figure>';
        }).join('');
        root.querySelector('[data-say]')!.textContent = seen.size === 3 ? t('De drempel springt, de sigmoid buigt zacht, de ReLU knikt bij nul. Alleen een helling laat een netwerk bergaf lopen.') : seen.size + t(' van 3 bekeken: een negatieve som, nul en een positieve som.');
        if (seen.size === 3) done();
      };
      input.oninput = show;
      show();
    },
  },
  terug: {
    html: () => '<div class="ai-chain" data-chain></div><ol class="ai-calc" data-calc></ol><div class="row"><button type="button" class="btn primary" data-next>' + icon('step') + t('Volgende rekenstap') + '</button><button type="button" class="btn" data-learn>' + icon('next') + t('Nog een leerstap') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p class="pc-big" data-say role="status"></p>',
    mount: (root, done) => {
      let c: ChainState = { w1: CHAIN.w1, w2: CHAIN.w2, steps: 0 }, shown = 0;
      const draw = () => {
        const g = chainCalc(c), f = (n: number) => '<b>' + fmt(n) + '</b>';
        root.querySelector('[data-chain]')!.innerHTML = '<span>x = ' + f(CHAIN.x) + '</span><i>× w1 = ' + fmt(c.w1) + '</i><span>h = ' + f(g.h) + '</span><i>× w2 = ' + fmt(c.w2) + '</i><span>y = ' + f(g.y) + '</span><span class="goal">' + t('doel') + ' ' + CHAIN.t + '</span>';
        const lines = [
          t('Vooruit: h = w1 × x = ') + fmt(g.h) + t(', y = w2 × h = ') + fmt(g.y) + '.',
          t('Fout: (y − doel)² = (') + fmt(g.y) + ' − ' + CHAIN.t + ')² = ' + fmt(g.loss) + t('. Helling aan de uitgang: 2 × (y − doel) = ') + fmt(g.dy) + '.',
          t('Terug naar w2: helling × h = ') + fmt(g.dy) + ' × ' + fmt(g.h) + ' = ' + fmt(g.dw2) + '.',
          t('Terug naar h: helling × w2 = ') + fmt(g.dy) + ' × ' + fmt(c.w2) + ' = ' + fmt(g.dh) + t(', en dan naar w1: × x = ') + fmt(g.dw1) + '.',
          t('Stapje bergaf, leersnelheid ') + fmt(CHAIN.lr) + ': w1 = ' + fmt(c.w1) + ' − ' + fmt(CHAIN.lr) + ' × ' + fmt(g.dw1) + ' = ' + fmt(c.w1 - CHAIN.lr * g.dw1) + ', w2 = ' + fmt(c.w2) + ' − ' + fmt(CHAIN.lr) + ' × ' + fmt(g.dw2) + ' = ' + fmt(c.w2 - CHAIN.lr * g.dw2) + '.',
        ];
        root.querySelector('[data-calc]')!.innerHTML = lines.slice(0, shown).map((l) => '<li>' + l + '</li>').join('');
        root.querySelector<HTMLButtonElement>('[data-next]')!.disabled = shown >= lines.length;
        root.querySelector<HTMLButtonElement>('[data-learn]')!.disabled = shown < lines.length || g.loss < CHAIN_DONE;
        root.querySelector('[data-say]')!.innerHTML = t('Fout: ') + '<b>' + fmt(g.loss, 3) + '</b>' + (c.steps ? t(' na ') + c.steps + t(' leerstappen') : '') + (g.loss < CHAIN_DONE ? '. ' + t('Bijna nul: het netwerk zegt nu bijna precies 3.') : '');
        if (g.loss < CHAIN_DONE) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('next' in b.dataset) shown++;
        else if ('learn' in b.dataset) c = chainLearn(c);
        else if ('restart' in b.dataset) { c = { w1: CHAIN.w1, w2: CHAIN.w2, steps: 0 }; shown = 0; }
        draw();
        if ('next' in b.dataset && shown >= 5) root.querySelector<HTMLElement>('[data-learn]')?.focus();
      };
      draw();
    },
  },
  matrix: {
    html: () => '<div class="ai-knobs" data-knobs></div><table class="ai-table ai-mat" data-mat></table><p class="pc-big" data-say role="status"></p>',
    mount: (root, done) => {
      const x = [0, 0, 0];
      const draw = (focus?: string) => {
        root.querySelector('[data-knobs]')!.innerHTML = x.map((v, i) => '<label><span>' + t('Ingang ') + (i + 1) + '</span>' + stepper('x' + i, String(v), t('Ingang ') + (i + 1)) + '</label>').join('');
        const out = MAT_W.map((row) => row.reduce((s, w, i) => s + w * x[i], 0));
        root.querySelector('[data-mat]')!.innerHTML = '<thead><tr><th>' + t('Neuron') + '</th><th>' + t('Rij gewichten keer ingangen') + '</th><th>' + t('Uitgang') + '</th></tr></thead><tbody>' +
          MAT_W.map((row, j) => '<tr class="' + (out[j] === MAT_GOAL[j] ? 'ok' : 'bad') + '"><td>' + (j + 1) + '</td><td>' + row.map((w, i) => w + ' × ' + x[i]).join(' + ') + '</td><td>' + out[j] + ' ' + (out[j] === MAT_GOAL[j] ? '✓' : '→ ' + MAT_GOAL[j]) + '</td></tr>').join('') + '</tbody>';
        const ok = out.every((v, j) => v === MAT_GOAL[j]);
        root.querySelector('[data-say]')!.textContent = ok ? t('Klopt: 6 keersommen en 4 plussommen. Een groot taalmodel doet er honderden miljarden per woord.') : t('Elke uitgang is zijn eigen rij keer de ingangen. Welke ingang zit in allebei?');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (ok) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b || !(b.dataset.up || b.dataset.dn)) return;
        const i = +(b.dataset.up ?? b.dataset.dn)!.slice(1);
        x[i] = Math.max(0, Math.min(MAT_MAX, x[i] + (b.dataset.up ? 1 : -1)));
        draw((b.dataset.up ? 'up' : 'dn') + '="x' + i + '"');
      };
      draw();
    },
  },
};
