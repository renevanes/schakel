/**
 * Hoe AI werkt, vakroute: de proefjes van de wiskunde onder AI (keuze Rene, 14 dec 2026).
 * De rekenregels staan in ai-vak-core.ts, de teksten in content/ai-vak-lessen.ts.
 */
import { QUANT_WEIGHTS, loraOk, loraParams, loraShare, modelGB, quantOk, quantize, MAILS, confusion, evalOk, ATT_K, ATT_Q, ATT_WORDS, LINE_IMG, LOSS_GOAL, LOSS_START, MATRIX_START, MATRIX_W, TINY_GOAL, TINY_RATE, VALLEY_START, attOk, attend, convolve, kernelOk, tinyPass, tinyStep, type Tiny, crossEntropy, descend, lossOk, matVec, matrixOk, relu, scoreSlopes, softmax, valleyLoss, valleyOk, valleySlope } from './ai-vak-core.ts';
import { icon } from './icons.ts';
import { keuzeRondes, orderWidget } from './kijk-widgets.ts';
import { GEHEUGEN_KEUZES, GEHEUGEN_RONDES, INZET_KEUZES, INZET_RONDES, SCHAAL_KEUZES, SCHAAL_RONDES, UITROL_START, UITROL_STAPPEN } from './content/ai-schaal-lessen.ts';
import { euroPerMiljoen, kaartUren, kaartenNodig, kvGB, schaalTokens, trainGB } from './ai-vak-core.ts';
import { lang, t } from './i18n.ts';
import type { Widget } from './pc.ts';
import './ai-vak.css';

const num = (n: number, digits = 2): string => {
  const s = ((Math.round(n * 10 ** digits) / 10 ** digits) || 0).toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: digits });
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


/* ---------- Grote modellen trainen en bewaken (keuze Rene, 18 dec 2026) ---------- */
const schaalGoed = (i: number): number => { const r = SCHAAL_RONDES[i]; return r.soort === 'tokens' ? schaalTokens(r.n) : r.soort === 'uren' ? kaartUren(r.n, r.d) : kaartUren(r.n, r.d) / r.kaarten; };
const schaalVraag = (i: number): string => {
  const r = SCHAAL_RONDES[i];
  if (r.soort === 'tokens') return t('Een model met ') + r.n + t(' miljard gewichten. Hoeveel miljard woordstukjes moet het lezen?');
  if (r.soort === 'uren') return r.n + t(' miljard gewichten, ') + r.d + t(' miljard woordstukjes. Hoeveel kaarturen?');
  return r.n + t(' miljard gewichten, ') + r.d + t(' miljard woordstukjes, op ') + r.kaarten + t(' kaarten. Hoeveel uur duurt het?');
};
const schaalUitleg = (i: number): string => {
  const r = SCHAAL_RONDES[i];
  if (r.soort === 'tokens') return t('Goed: ') + '20 × ' + r.n + ' = ' + schaalTokens(r.n) + t(' miljard woordstukjes.');
  if (r.soort === 'uren') return t('Goed: ') + '6 × ' + r.n + ' × ' + r.d + t(' miljard miljard ÷ 10¹⁸ = ') + kaartUren(r.n, r.d) + t(' kaarturen.');
  return t('Goed: ') + kaartUren(r.n, r.d) + t(' kaarturen ÷ ') + r.kaarten + t(' kaarten = ') + schaalGoed(i) + t(' uur.');
};
const geheugenGoed = (i: number): number => { const r = GEHEUGEN_RONDES[i]; return r.vraag === 'gb' ? trainGB(r.n) : kaartenNodig(r.n); };
const inzetGoed = (i: number): number => {
  const r = INZET_RONDES[i];
  return r.soort === 'sec' ? r.tokens / r.perSec : r.soort === 'samen' ? r.gebruikers * r.perSec : r.soort === 'euro' ? euroPerMiljoen(r.uur, r.perSec) : kvGB(r.tokens, r.mbPerToken);
};
const inzetVraag = (i: number): string => {
  const r = INZET_RONDES[i];
  if (r.soort === 'sec') return t('Een antwoord van ') + r.tokens + t(' woordstukjes, ') + r.perSec + t(' per seconde. Hoeveel seconden?');
  if (r.soort === 'samen') return r.gebruikers + t(' gebruikers tegelijk, elk ') + r.perSec + t(' woordstukjes per seconde. Hoeveel samen per seconde?');
  if (r.soort === 'euro') return t('Een kaart kost € ') + num(r.uur) + t(' per uur en maakt ') + r.perSec + t(' woordstukjes per seconde. Hoeveel euro per miljoen?');
  return t('Een gesprek van ') + r.tokens + t(' woordstukjes, ') + num(r.mbPerToken, 1) + t(' megabyte per woordstukje. Hoeveel gigabyte?');
};
const inzetUitleg = (i: number): string => {
  const r = INZET_RONDES[i];
  if (r.soort === 'sec') return t('Goed: ') + r.tokens + ' ÷ ' + r.perSec + ' = ' + inzetGoed(i) + t(' seconden.');
  if (r.soort === 'samen') return t('Goed: ') + r.gebruikers + ' × ' + r.perSec + ' = ' + inzetGoed(i) + t(' woordstukjes per seconde.');
  if (r.soort === 'euro') return t('Goed: ') + r.perSec + t(' × 3600 = 3,6 miljoen per uur, dus € ') + num(inzetGoed(i)) + t(' per miljoen.');
  return t('Goed: ') + r.tokens + ' × ' + num(r.mbPerToken, 1) + ' = 2000 ' + t('megabyte, dat is ') + inzetGoed(i) + ' GB.';
};
export const SCHAAL_WIDGETS: Record<string, Widget> = {
  schaalRekenwerk: keuzeRondes(SCHAAL_RONDES.length, schaalVraag, schaalGoed, SCHAAL_KEUZES, (v) => num(v, 0), t('Tip: 20 woordstukjes per gewicht, en 6 × gewichten × woordstukjes ÷ 10¹⁸ voor de kaarturen.'), schaalUitleg, t('Zo rekenen makers vooraf uit wat een training kost.')),
  schaalGeheugen: keuzeRondes(GEHEUGEN_RONDES.length, (i) => GEHEUGEN_RONDES[i].n + (GEHEUGEN_RONDES[i].vraag === 'gb' ? t(' miljard gewichten. Hoeveel gigabyte bij het trainen?') : t(' miljard gewichten. Hoeveel kaarten van 80 GB minstens?')), geheugenGoed, GEHEUGEN_KEUZES, (v) => num(v, 0),
    t('Tip: 16 bytes per gewicht, en deel door 80 gigabyte per kaart. Rond kaarten naar boven af.'),
    (i) => t('Goed: ') + GEHEUGEN_RONDES[i].n + ' × 16 = ' + trainGB(GEHEUGEN_RONDES[i].n) + ' GB' + (GEHEUGEN_RONDES[i].vraag === 'gb' ? '.' : ', ÷ 80 = ' + num(trainGB(GEHEUGEN_RONDES[i].n) / 80, 1) + t(', dus ') + geheugenGoed(i) + t(' kaarten.')),
    t('Daarom knippen makers een groot model in stukken over veel kaarten.')),
  schaalInzetten: keuzeRondes(INZET_RONDES.length, inzetVraag, inzetGoed, INZET_KEUZES, (v) => num(v, 0), t('Tip: delen voor tijd, keer voor samen, en reken per uur voor geld.'), inzetUitleg, t('Zo rekent een aanbieder uit hoeveel servers en geld hij nodig heeft.')),
  schaalUitrol: orderWidget(UITROL_STAPPEN, UITROL_START, () => t('Goed: eerst meten, dan klein proberen, vergelijken, voor iedereen aan en blijven meten.')),
};

export const AI_VAK_WIDGETS: Record<string, Widget> = {
  ...SCHAAL_WIDGETS,
  laagtabel: {
    html: () => range('x0', t('Ingang 1:'), -3, 3, MATRIX_START[0]) + range('x1', t('Ingang 2:'), -3, 3, MATRIX_START[1]) + range('x2', t('Ingang 3:'), -3, 3, MATRIX_START[2]) +
      '<ol class="ai-calc" data-calc></ol><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const ins = [0, 1, 2].map((i) => root.querySelector<HTMLInputElement>('[data-x' + i + ']')!);
      const show = () => {
        const x = ins.map((e) => +e.value), y = matVec(MATRIX_W, x), r = relu(y);
        ins.forEach((_, i) => { root.querySelector('[data-show="x' + i + '"]')!.textContent = num(x[i]); });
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
        ins.forEach((_, i) => { root.querySelector('[data-show="s' + i + '"]')!.textContent = num(s[i]); });
        root.querySelector('[data-bars]')!.innerHTML = p.map((v, i) => '<span class="aivak-bar' + (i === 0 ? ' right' : '') + '"><i style="width:' + (v * 100).toFixed(1) + '%"></i><b>' + names()[i] + ' ' + num(v) + '</b></span>').join('');
        const ok = lossOk(s);
        root.querySelector('[data-out]')!.innerHTML = t('Verlies: ') + '−ln ' + num(p[0]) + ' = <b>' + num(loss) + '</b><br>' + t('Helling naar de scores: ') + g.map((v, i) => names()[i] + ' ' + num(v)).join(' · ') +
          (ok ? '<br>' + t('Gelukt: het verlies is kleiner dan ') + num(LOSS_GOAL) + '.' : '');
        if (ok) done();
      };
      ins.forEach((e) => { e.oninput = show; }); show();
    },
  },
  terugdiep: {
    html: () => '<div class="pace-toggle" role="group" aria-label="' + t('Startgewichten') + '"><button type="button" data-start="2" aria-pressed="true">w₁ = 2</button><button type="button" data-start="-1" aria-pressed="false">w₁ = −1</button></div>' +
      '<ol class="ai-calc" data-calc></ol><div class="row"><button type="button" class="btn primary" data-step>' + icon('step') + t('Leerstap') + '</button></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let start = 2, n: Tiny = { w1: 2, w2: 3 }, steps = 0, stuck = false, solved = false;
      const show = () => {
        const p = tinyPass(n);
        root.querySelectorAll<HTMLElement>('[data-start]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.start! === start)));
        root.querySelector('[data-calc]')!.innerHTML =
          '<li>' + t('Vooruit: ') + 'z = ' + num(n.w1) + ' × 1 = ' + num(p.z) + ', h = ' + num(p.h) + ', y = ' + num(n.w2) + ' × ' + num(p.h) + ' = <b>' + num(p.y) + '</b></li>' +
          '<li>' + t('Fout: ') + '(' + num(p.y) + ' − 4)² = <b>' + num(p.loss, 4) + '</b></li>' +
          '<li>' + t('Terug: ') + 'dy = ' + num(p.dy) + ', dw₂ = ' + num(p.dy) + ' × ' + num(p.h) + ' = <b>' + num(p.dw2) + '</b></li>' +
          '<li>' + 'dh = ' + num(p.dy) + ' × ' + num(n.w2) + ' = ' + num(p.dh) + (p.z > 0 ? '' : t(' (de knik geeft 0 door)')) + ', dw₁ = <b>' + num(p.dw1) + '</b></li>';
        if (p.loss < TINY_GOAL && start === 2) solved = true;
        if (start === -1 && steps > 0 && p.dw1 === 0) stuck = true;
        root.querySelector('[data-out]')!.innerHTML = t('Stappen: ') + steps + ' · w₁ = ' + num(n.w1) + ' · w₂ = ' + num(n.w2) +
          (start === -1 && stuck ? '<br>' + t('Vast: z is negatief, de knik geeft 0 door, dus w₁ krijgt nooit een helling.') : '') +
          (solved && start === 2 ? '<br>' + t('Gelukt: de fout is kleiner dan 0,01.') : '') +
          (solved && stuck ? '<br>' + t('Je zag allebei: een levend neuron leert, een dood neuron niet.') : '');
        if (solved && stuck) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.start) { start = +b.dataset.start; n = { w1: start, w2: 3 }; steps = 0; }
        else if ('step' in b.dataset) { n = tinyStep(n, TINY_RATE); steps++; }
        show();
      };
      show();
    },
  },
  kern: {
    html: () => '<div class="aivak-conv"><div><b>' + t('Plaatje') + '</b><div class="aivak-grid g5" data-img aria-hidden="true"></div></div><div><b>' + t('Filter') + '</b><div class="aivak-grid g3" data-k role="group" aria-label="' + t('Filter') + '"></div></div><div><b>' + t('Uitkomst') + '</b><div class="aivak-grid g3" data-res aria-hidden="true"></div></div></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const k = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      const cell = (v: number, cls = '') => '<span class="aivak-cell' + cls + '">' + num(v) + '</span>';
      root.querySelector('[data-img]')!.innerHTML = LINE_IMG.flat().map((v) => cell(v, v ? ' on' : '')).join('');
      const show = (focus?: number) => {
        root.querySelector('[data-k]')!.innerHTML = k.flat().map((v, i) => '<button type="button" class="aivak-cell btn" data-c="' + i + '" aria-label="' + t('Vakje ') + (i + 1) + ': ' + num(v) + '">' + num(v) + '</button>').join('');
        const out = convolve(LINE_IMG, k);
        root.querySelector('[data-res]')!.innerHTML = out.flat().map((v) => cell(v, v > 0 ? ' on' : v < 0 ? ' neg' : '')).join('');
        const ok = kernelOk(k);
        root.querySelector('[data-out]')!.innerHTML = t('Middelste kolom: ') + out.map((r) => num(r[1])).join(', ') + (ok ? '<br>' + t('Gelukt: dit filter vindt de staande streep.') : '');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-c="' + focus + '"]')?.focus();
        if (ok) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-c]');
        if (!b) return;
        const i = +b.dataset.c!, r = Math.floor(i / 3), c = i % 3;
        k[r][c] = k[r][c] === 0 ? 1 : k[r][c] === 1 ? -1 : 0;
        show(i);
      };
      show();
    },
  },
  qkv: {
    html: () => range('q0', t('Vraag, getal 1:'), -2, 2, ATT_Q[0], 0.5) + range('q1', t('Vraag, getal 2:'), -2, 2, ATT_Q[1], 0.5) +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><ol class="ai-calc" data-calc></ol><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const ins = [0, 1].map((i) => root.querySelector<HTMLInputElement>('[data-q' + i + ']')!);
      const word = (i: number) => ATT_WORDS[i][lang === 'en' ? 1 : 0];
      const vec = (v: number[]) => '(' + v.map((x) => num(x)).join('; ') + ')';
      const show = () => {
        const q = ins.map((e) => +e.value), a = attend(q);
        ins.forEach((_, i) => { root.querySelector('[data-show="q' + i + '"]')!.textContent = num(q[i]); });
        root.querySelector('[data-bars]')!.innerHTML = a.weights.map((v, i) => '<span class="aivak-bar' + (i === 1 ? ' right' : '') + '"><i style="width:' + (v * 100).toFixed(1) + '%"></i><b>' + word(i) + ' ' + num(v) + '</b></span>').join('');
        root.querySelector('[data-calc]')!.innerHTML = ATT_K.map((k, i) => '<li>' + word(i) + ': ' + vec(q) + ' · ' + vec(k) + ' ÷ 1,41 = ' + num(a.scores[i]) + '</li>').join('').replace(/1,41/g, lang === 'en' ? '1.41' : '1,41');
        const ok = attOk(q);
        root.querySelector('[data-out]')!.innerHTML = t('Gemengde waarde: ') + '<b>' + vec(a.out) + '</b>' + (ok ? '<br>' + t('Gelukt: sliep kijkt nu vooral naar kat.') : '');
        if (ok) done();
      };
      ins.forEach((e) => { e.oninput = show; }); show();
    },
  },
  drempel: {
    html: () => range('th', t('Drempel:'), 0.05, 0.95, 0.8, 0.05) + '<span data-svg></span>' +
      '<table class="aivak-conf"><thead><tr><th></th><th>' + t('echt spam') + '</th><th>' + t('gewoon') + '</th></tr></thead><tbody data-conf></tbody></table><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const th = root.querySelector<HTMLInputElement>('[data-th]')!;
      const show = () => {
        const v = +th.value, c = confusion(v), X = (s: number) => 14 + s * 292;
        root.querySelector('[data-show="th"]')!.textContent = num(v);
        root.querySelector('[data-svg]')!.innerHTML = '<svg class="aivak-mails" viewBox="0 0 320 82" aria-hidden="true"><path d="M14 40H306" class="tick"/>' +
          '<rect x="' + X(v) + '" y="8" width="' + (306 - X(v)) + '" height="46" class="zone"/>' +
          MAILS.map((m, i) => '<circle cx="' + X(m.score).toFixed(1) + '" cy="' + (i % 2 ? 26 : 40) + '" r="6" class="' + (m.spam ? 'spam' : 'ham') + '"/>').join('') +
          '<path d="M' + X(v) + ' 4V58" class="cut"/><text x="14" y="66" class="lbl">0</text><text x="306" y="66" class="lbl">1</text><text x="' + Math.min(Math.max(X(v), 60), 250) + '" y="80" class="lbl">' + t('spam vanaf hier') + ' →</text></svg>';
        root.querySelector('[data-conf]')!.innerHTML = '<tr><th>' + t('gemeld') + '</th><td>' + c.tp + '</td><td>' + c.fp + '</td></tr><tr><th>' + t('doorgelaten') + '</th><td>' + c.fn + '</td><td>' + c.tn + '</td></tr>';
        const ok = evalOk(v);
        root.querySelector('[data-out]')!.innerHTML = t('Vangst: ') + c.tp + ' ÷ ' + (c.tp + c.fn) + ' = <b>' + num(c.recall) + '</b> · ' + t('precisie: ') + c.tp + ' ÷ ' + (c.tp + c.fp) + ' = <b>' + num(c.precision) + '</b><br>' +
          t('Procent goed: ') + Math.round(c.accuracy * 100) + '%<br>' +
          (ok ? t('Gelukt: bijna alle spam gevangen, met weinig vals alarm.') : c.recall < 0.85 ? t('Je mist te veel spam: zet de drempel lager.') : t('Te veel vals alarm: zet de drempel hoger.'));
        if (ok) done();
      };
      th.oninput = show; show();
    },
  },
  lora: {
    html: () => '<div class="pace-toggle" role="group" aria-label="' + t('Smalle maat') + '">' + [1, 2, 4, 8, 16, 32, 64].map((r) => '<button type="button" data-r="' + r + '" aria-pressed="' + (r === 2) + '">' + r + '</button>').join('') + '</div>' +
      '<p class="note">' + t('Kies de smalle maat r.') + '</p><div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const d = 4096;
      let r = 2;
      const show = () => {
        const extra = loraParams(d, r), share = loraShare(d, r);
        root.querySelectorAll<HTMLElement>('[data-r]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.r! === r)));
        root.querySelector('[data-bars]')!.innerHTML = '<span class="aivak-bar"><i style="width:100%"></i><b>' + t('hele tabel ') + num(d * d, 0) + '</b></span>' +
          '<span class="aivak-bar right"><i style="width:' + Math.max(1, share * 100).toFixed(1) + '%"></i><b>' + t('smalle tabellen ') + num(extra, 0) + '</b></span>';
        const ok = loraOk(d, r);
        root.querySelector('[data-out]')!.innerHTML = '2 × 4096 × ' + r + ' = <b>' + num(extra, 0) + '</b> ' + t('getallen') + '<br>' + t('Deel van de hele tabel: ') + '<b>' + num(share * 100, 2) + '%</b><br>' +
          (ok ? t('Gelukt: genoeg ruimte om te leren, voor minder dan 1 procent.') : r < 8 ? t('Erg smal: daarin past weinig nieuws. Kies een grotere maat.') : t('Meer dan 1 procent: kies een kleinere maat.'));
        if (ok) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-r]'); if (b) { r = +b.dataset.r!; show(); } };
      show();
    },
  },
  kwant: {
    html: () => '<div class="pace-toggle" role="group" aria-label="' + t('Bits per getal') + '">' + [16, 8, 4, 2].map((b) => '<button type="button" data-bits="' + b + '" aria-pressed="' + (b === 16) + '">' + b + ' bits</button>').join('') + '</div>' +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><table class="aivak-conf"><thead><tr><th>' + t('gewicht') + '</th><th>' + t('afgerond') + '</th><th>' + t('fout') + '</th></tr></thead><tbody data-rows></tbody></table><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let bits = 16;
      const show = () => {
        const gb = modelGB(7, bits);
        root.querySelectorAll<HTMLElement>('[data-bits]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.bits! === bits)));
        root.querySelector('[data-bars]')!.innerHTML = '<span class="aivak-bar' + (gb <= 6 ? ' right' : '') + '"><i style="width:' + ((gb / 14) * 100).toFixed(1) + '%"></i><b>' + num(gb, 1) + ' GB · ' + t('past in 6 GB: ') + (gb <= 6 ? t('ja') : t('nee')) + '</b></span>';
        root.querySelector('[data-rows]')!.innerHTML = QUANT_WEIGHTS.map((w) => { const q = quantize(w, bits); return '<tr><td>' + num(w, 3) + '</td><td>' + num(q, 3) + '</td><td>' + num(Math.abs(q - w), 3) + '</td></tr>'; }).join('');
        const ok = quantOk(7, bits);
        root.querySelector('[data-out]')!.innerHTML = '7 ' + t('miljard') + ' × ' + bits + ' bits ÷ 8 = <b>' + num(gb, 1) + ' GB</b><br>' + t('Stappen tussen −1 en 1: ') + num(2 ** bits, 0) + '<br>' +
          (ok ? t('Gelukt: het model past, en de afrondfouten blijven klein.') : gb > 6 ? t('Te groot: neem minder bits per getal.') : t('Het past, maar de afrondfouten zijn te groot.'));
        if (ok) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bits]'); if (b) { bits = +b.dataset.bits!; show(); } };
      show();
    },
  },
};
