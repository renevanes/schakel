/**
 * Hoe AI werkt, vakroute: de proefjes van de wiskunde onder AI (keuze Rene, 14 dec 2026).
 * De rekenregels staan in ai-vak-core.ts, de teksten in content/ai-vak-lessen.ts.
 */
import { LOSS_GOAL, LOSS_START, MATRIX_START, MATRIX_W, VALLEY_START, crossEntropy, descend, lossOk, matVec, matrixOk, relu, scoreSlopes, softmax, valleyLoss, valleyOk, valleySlope } from './ai-vak-core';
import { icon } from './icons';
import { lang, t } from './i18n';
import type { Widget } from './pc';
import './ai-vak.css';

const num = (n: number, digits = 2): string => {
  const s = (Math.round(n * 10 ** digits) / 10 ** digits).toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: digits });
  return s.replace(/^-/, '−');
};
const range = (key: string, label: string, min: number, max: number, value: number, step = 1): string =>
  '<label class="field pc-range"><span>' + label + ' <b data-show="' + key + '">' + num(value) + '</b></span><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '" data-' + key + '></label>';

/** Het dal (w − 3)² als tekening, met de plek van w. */
function valleySvg(w: number): string {
  const X = (v: number) => 20 + (v + 1) * 25, Y = (v: number) => 110 - Math.min(100, valleyLoss(v) * 6);
  let d = '';
  for (let v = -1; v <= 7.001; v += 0.25) d += (d ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(v).toFixed(1);
  const cw = Math.max(-1, Math.min(7, w));
  return '<svg class="aivak-valley" viewBox="0 0 240 120" aria-hidden="true"><path d="' + d + '" class="curve"/><path d="M' + X(3) + ' 112V116" class="tick"/><text x="' + X(3) + '" y="119" class="lbl">3</text>' +
    '<circle cx="' + X(cw).toFixed(1) + '" cy="' + Y(cw).toFixed(1) + '" r="6" class="ball"/></svg>';
}

export const AI_VAK_WIDGETS: Record<string, Widget> = {
  laagtabel: {
    html: () => range('x0', t('Ingang 1:'), -3, 3, MATRIX_START[0]) + range('x1', t('Ingang 2:'), -3, 3, MATRIX_START[1]) + range('x2', t('Ingang 3:'), -3, 3, MATRIX_START[2]) +
      '<ol class="ai-calc" data-calc></ol><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const ins = [0, 1, 2].map((i) => root.querySelector<HTMLInputElement>('[data-x' + i + ']')!);
      const show = () => {
        const x = ins.map((e) => +e.value), y = matVec(MATRIX_W, x), r = relu(y);
        ins.forEach((e, i) => { root.querySelector('[data-show="x' + i + '"]')!.textContent = num(x[i]); });
        root.querySelector('[data-calc]')!.innerHTML = MATRIX_W.map((row, k) => '<li>' + t('Rij ') + (k + 1) + ': ' + row.map((wv, i) => num(wv) + ' × ' + num(x[i])).join(' + ') + ' = <b>' + num(y[k]) + '</b></li>').join('');
        const ok = matrixOk(x);
        root.querySelector('[data-out]')!.innerHTML = t('Uit de tabel: ') + '(' + y.map((v) => num(v)).join('; ') + ')<br>' + t('Na de knik: ') + '<b>(' + r.map((v) => num(v)).join('; ') + ')</b>' + (ok ? '<br>' + t('Gelukt: precies (5, 0).') : '');
        if (ok) done();
      };
      ins.forEach((e) => { e.oninput = show; }); show();
    },
  },
  helling: {
    html: () => range('rate', t('Leersnelheid:'), 0.05, 1.2, 0.1, 0.05) + '<span data-svg></span>' +
      '<div class="row"><button type="button" class="btn primary" data-step>' + icon('step') + t('Zet een stap') + '</button><button type="button" class="btn" data-reset>' + icon('again') + t('Opnieuw') + '</button></div>' +
      '<p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const rate = root.querySelector<HTMLInputElement>('[data-rate]')!;
      let w = VALLEY_START, steps = 0, last = '';
      const show = () => {
        root.querySelector('[data-show="rate"]')!.textContent = num(+rate.value);
        root.querySelector('[data-svg]')!.innerHTML = valleySvg(w);
        const ok = valleyOk(w), far = Math.abs(w - 3) > 50;
        root.querySelector('[data-out]')!.innerHTML = last + 'w = <b>' + num(w, 3) + '</b> · ' + t('fout: ') + num(valleyLoss(w), 3) + ' · ' + t('helling: ') + num(valleySlope(w), 3) + '<br>' + t('Stappen: ') + steps +
          (ok ? '<br>' + t('Gelukt: je staat bijna op de bodem.') : far ? '<br>' + t('De stappen zijn te groot: je springt steeds verder weg. Begin opnieuw met een kleinere leersnelheid.') : '');
        if (ok) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('step' in b.dataset) {
          const s = valleySlope(w), nw = descend(w, +rate.value);
          last = num(w, 3) + ' − ' + num(+rate.value) + ' × ' + num(s, 3) + ' = ' + num(nw, 3) + '<br>';
          w = nw; steps++;
        } else { w = VALLEY_START; steps = 0; last = ''; }
        show();
      };
      rate.oninput = show; show();
    },
  },
  verlies: {
    html: () => range('s0', t('Score kat:'), -3, 6, LOSS_START[0], 0.5) + range('s1', t('Score hond:'), -3, 6, LOSS_START[1], 0.5) + range('s2', t('Score vogel:'), -3, 6, LOSS_START[2], 0.5) +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const ins = [0, 1, 2].map((i) => root.querySelector<HTMLInputElement>('[data-s' + i + ']')!);
      const names = () => [t('kat'), t('hond'), t('vogel')];
      const show = () => {
        const s = ins.map((e) => +e.value), p = softmax(s), loss = crossEntropy(p, 0), g = scoreSlopes(p, 0);
        ins.forEach((e, i) => { root.querySelector('[data-show="s' + i + '"]')!.textContent = num(s[i]); });
        root.querySelector('[data-bars]')!.innerHTML = p.map((v, i) => '<span class="aivak-bar' + (i === 0 ? ' right' : '') + '"><i style="width:' + (v * 100).toFixed(1) + '%"></i><b>' + names()[i] + ' ' + num(v) + '</b></span>').join('');
        const ok = lossOk(s);
        root.querySelector('[data-out]')!.innerHTML = t('Verlies: ') + '−ln ' + num(p[0]) + ' = <b>' + num(loss) + '</b><br>' + t('Helling naar de scores: ') + g.map((v, i) => names()[i] + ' ' + num(v)).join(' · ') +
          (ok ? '<br>' + t('Gelukt: het verlies is kleiner dan ') + num(LOSS_GOAL) + '.' : '');
        if (ok) done();
      };
      ins.forEach((e) => { e.oninput = show; }); show();
    },
  },
};
