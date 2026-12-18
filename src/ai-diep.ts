/**
 * Hoe AI werkt, deep dive (keuze Rene, 18 dec 2026): de proefjes van de Technische delen 6 tot en met 10.
 * De rekenregels staan in ai-diep-core.ts, de teksten in content/ai-diep/.
 */
import {
  BATCH_DATA, BATCH_SIZES, INIT_LAYERS, INIT_SCALES, OPTIM_GOAL, OPTIM_RATES, OPTIM_STEPS, RIDGE_LAMBDAS, RIDGE_TRAIN_X, RIDGE_TRAIN_Y, RIDGE_VAL_X, RIDGE_VAL_Y,
  SEARCH_GOAL, SEARCH_POINTS, batchNoise, batchOk, batchSteps, initOk, initSpread, optimEnd, optimOk, optimPath, ravineLoss, ridgeErrors, ridgeFit, ridgePredict, searchBest, searchOk, searchScore,
  type Optim, type Search,
} from './ai-diep-core';
import { lang, t } from './i18n';
import type { Widget } from './pc';
import './ai-vak.css';
import './ai-diep.css';

const num = (n: number, digits = 2): string => {
  if (!Number.isFinite(n)) return '∞';
  const s = ((Math.round(n * 10 ** digits) / 10 ** digits) || 0).toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: digits });
  return s.replace(/^-/, '−');
};
const toggle = (key: string, label: string, opts: [string, string][], on: string, cls = ''): string =>
  '<div class="pace-toggle' + (cls ? ' ' + cls : '') + '" role="group" aria-label="' + label + '">' +
  opts.map(([v, txt]) => '<button type="button" data-' + key + '="' + v + '" aria-pressed="' + (v === on) + '">' + txt + '</button>').join('') + '</div>';
const press = (root: HTMLElement, key: string, on: string): void =>
  root.querySelectorAll<HTMLElement>('[data-' + key + ']').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[key] === on)));
const pick = (e: Event, key: string): string | undefined => (e.target as HTMLElement).closest<HTMLElement>('[data-' + key + ']')?.dataset[key];

/** Het smalle dal van boven, met de weg die je nam. */
function ravineSvg(m: Optim, lr: number): string {
  const X = (a: number) => 20 + (a + 1) * 33, Y = (b: number) => 60 - b * 40;
  const rings = [0.25, 1, 2.5].map((l) => '<ellipse cx="' + X(0) + '" cy="' + Y(0) + '" rx="' + (Math.sqrt(l / 0.1) * 33).toFixed(1) + '" ry="' + (Math.sqrt(l / 10) * 40).toFixed(1) + '" class="ring"/>').join('');
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const pts = optimPath(m, lr).map(([a, b]) => clamp(X(a), 2, 238).toFixed(1) + ' ' + clamp(Y(b), 2, 118).toFixed(1));
  return '<svg class="diep-ravine" viewBox="0 0 240 120" aria-hidden="true"><rect x="0" y="0" width="240" height="120" rx="6" class="bg"/>' + rings +
    '<path d="M' + pts.join('L') + '" class="path"/><circle cx="' + X(0) + '" cy="' + Y(0) + '" r="4" class="goal"/><circle cx="' + X(5) + '" cy="' + Y(1) + '" r="4" class="start"/></svg>';
}

/** De oefenpunten, de nieuwe punten en de kromme bij strafje λ. */
function ridgeSvg(lambda: number): string {
  const X = (x: number) => 120 + x * 105, Y = (y: number) => 60 - y * 45;
  const w = ridgeFit(lambda);
  let d = '';
  for (let x = -1; x <= 1.0001; x += 0.025) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Math.max(-4, Math.min(124, Y(ridgePredict(w, x)))).toFixed(1);
  const dots = (xs: number[], ys: number[], cls: string) => xs.map((x, i) => '<circle cx="' + X(x).toFixed(1) + '" cy="' + Y(ys[i]).toFixed(1) + '" r="3.5" class="' + cls + '"/>').join('');
  return '<svg class="diep-ridge" viewBox="0 0 240 120" aria-hidden="true"><rect x="0" y="0" width="240" height="120" rx="6" class="bg"/><path d="M8 60H232" class="axis"/>' +
    '<path d="' + d + '" class="fit"/>' + dots(RIDGE_TRAIN_X, RIDGE_TRAIN_Y, 'train') + dots(RIDGE_VAL_X, RIDGE_VAL_Y, 'val') + '</svg>';
}

/** Negen pogingen in het vlak leertempo × weglaten, gekleurd naar score. */
function searchSvg(s: Search): string {
  const X = (l: number) => 20 + (l + 4.2) * 64, Y = (d: number) => 96 - d * 160;
  const best = searchBest(s);
  const dots = SEARCH_POINTS[s].map(([l, d]) => { const sc = searchScore(l, d); return '<circle cx="' + X(l).toFixed(1) + '" cy="' + Y(d).toFixed(1) + '" r="' + (sc === best ? 7 : 5) + '" class="' + (sc >= SEARCH_GOAL ? 'good' : sc >= 0.8 ? 'mid' : 'bad') + '"/>'; }).join('');
  return '<svg class="diep-search" viewBox="0 0 240 120" aria-hidden="true"><rect x="0" y="0" width="240" height="120" rx="6" class="bg"/>' +
    '<rect x="' + X(-2.85).toFixed(1) + '" y="6" width="' + (0.6 * 64).toFixed(1) + '" height="108" class="zone"/>' + dots +
    '<text x="' + X(-4) + '" y="115" class="lbl">' + num(0.0001, 4) + '</text><text x="' + X(-1.2) + '" y="115" class="lbl">' + num(0.06) + '</text></svg>';
}

export const AI_DIEP_WIDGETS: Record<string, Widget> = {
  diepBergaf: {
    html: () => toggle('m', t('Manier'), [['gewoon', t('Gewoon')], ['momentum', t('Vaart')], ['adam', 'Adam']], 'gewoon') +
      toggle('lr', t('Leertempo'), OPTIM_RATES.map((r) => [String(r), num(r)]), String(OPTIM_RATES[1])) +
      '<div data-svg></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let m: Optim = 'gewoon', lr: number = OPTIM_RATES[1];
      const show = () => {
        press(root, 'm', m); press(root, 'lr', String(lr));
        root.querySelector('[data-svg]')!.innerHTML = ravineSvg(m, lr);
        const end = optimEnd(m, lr), ok = optimOk(m, lr);
        root.querySelector('[data-out]')!.innerHTML = t('Fout aan het begin: ') + num(ravineLoss(5, 1)) + '<br>' + t('Fout na ') + OPTIM_STEPS + t(' stappen: ') + '<b>' + (Number.isFinite(end) ? num(end, 3) : t('ontploft')) + '</b><br>' +
          (ok ? t('Gelukt: onder ') + num(OPTIM_GOAL) + '.' : !Number.isFinite(end) ? t('Te grote stappen: de steile richting schiet door.') : t('Nog niet beneden. Probeer een andere manier of een ander leertempo.'));
        if (ok) done();
      };
      root.onclick = (e) => { const a = pick(e, 'm'), b = pick(e, 'lr'); if (a) m = a as Optim; if (b) lr = +b; if (a || b) show(); };
      show();
    },
  },
  diepPortie: {
    html: () => toggle('b', t('Grootte van een portie'), BATCH_SIZES.map((b) => [String(b), num(b, 0)]), '1', 'diep-five') +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let b = 1;
      const show = () => {
        press(root, 'b', String(b));
        const steps = batchSteps(b), noise = batchNoise(b), ok = batchOk(b);
        root.querySelector('[data-bars]')!.innerHTML =
          '<span class="aivak-bar' + (steps >= 20 ? ' right' : '') + '"><i style="width:' + Math.max(3, Math.min(100, (Math.log10(steps) / Math.log10(BATCH_DATA)) * 100)).toFixed(1) + '%"></i><b>' + t('Stappen per ronde: ') + num(steps, 0) + '</b></span>' +
          '<span class="aivak-bar' + (noise <= 0.2 ? ' right' : '') + '"><i style="width:' + (noise * 100).toFixed(1) + '%"></i><b>' + t('Ruis per stap: ') + num(noise) + '</b></span>';
        root.querySelector('[data-out]')!.innerHTML = num(BATCH_DATA, 0) + ' ÷ ' + num(b, 0) + ' → <b>' + num(steps, 0) + '</b> ' + t('stappen') + '<br>1 ÷ √' + num(b, 0) + ' = <b>' + num(noise) + '</b><br>' +
          (ok ? t('Gelukt: weinig ruis en toch genoeg stappen.') : noise > 0.2 ? t('Te veel ruis: neem een grotere portie.') : t('Te weinig stappen per ronde: neem een kleinere portie.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'b'); if (v) { b = +v; show(); } };
      show();
    },
  },
  diepStrafje: {
    html: () => toggle('l', t('Strafje λ'), RIDGE_LAMBDAS.map((l) => [String(l), num(l, 3)]), '0', 'diep-four') +
      '<div data-svg></div><p class="diep-legend"><span class="train"></span>' + t('oefenpunt') + ' <span class="val"></span>' + t('nieuw punt') + '</p><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let l = 0;
      const tried = new Set<number>();
      const show = () => {
        press(root, 'l', String(l)); tried.add(l);
        root.querySelector('[data-svg]')!.innerHTML = ridgeSvg(l);
        const e = ridgeErrors(l), best = RIDGE_LAMBDAS.every((x) => ridgeErrors(x).val >= e.val);
        root.querySelector('[data-out]')!.innerHTML = t('Fout op de oefenpunten: ') + '<b>' + num(e.train, 3) + '</b><br>' + t('Fout op de nieuwe punten: ') + '<b>' + num(e.val, 3) + '</b><br>' + t('Grootste gewicht: ') + num(e.biggest, 1) + '<br>' +
          (best ? t('Gelukt: dit strafje raakt de nieuwe punten het best.') : l === 0 ? t('Precies door de oefenpunten, maar wild ertussen.') : e.biggest < 1 ? t('Te hard geremd: de kromme mist de golf.') : t('Beter, maar het kan nog beter.'));
        if (best) done();
      };
      root.onclick = (e) => { const v = pick(e, 'l'); if (v !== undefined) { l = +v; show(); } };
      show();
    },
  },
  diepBegin: {
    html: () => toggle('s', t('Beginwaarden'), INIT_SCALES.map((s) => [String(s), num(s)]), String(INIT_SCALES[2]), 'diep-three') +
      '<label class="diep-check"><input type="checkbox" data-norm> ' + t('Na elke laag rechtzetten') + '</label>' +
      '<div class="diep-layers" data-layers aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let s: number = INIT_SCALES[2];
      const norm = root.querySelector<HTMLInputElement>('[data-norm]')!;
      const show = () => {
        press(root, 's', String(s));
        const sp = initSpread(s, norm.checked), end = sp[INIT_LAYERS], ok = initOk(s, norm.checked);
        root.querySelector('[data-layers]')!.innerHTML = sp.map((v) => { const h = Math.max(2, Math.min(60, 30 + Math.log10(v) * 5)); return '<i class="' + (v > 2 ? 'hot' : v < 0.5 ? 'cold' : 'ok') + '" style="height:' + h.toFixed(1) + 'px"></i>'; }).join('');
        root.querySelector('[data-out]')!.innerHTML = (norm.checked ? t('Rechtgezet na elke laag: steeds 1.') : t('Per laag: ') + num(s) + ' × √100 = <b>' + num(s * 10, 1) + '</b>') + '<br>' +
          t('Na 20 lagen: ') + '<b>' + (norm.checked || (end <= 1000 && end >= 0.001) ? num(end) : num(s * 10, 1) + '²⁰ ≈ ' + num(end, 7)) + '</b><br>' +
          (ok ? t('Gelukt: het signaal blijft in balans.') : end > 2 ? t('Het signaal ontploft.') : t('Het signaal dooft uit.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 's'); if (v) { s = +v; show(); } };
      norm.onchange = show;
      show();
    },
  },
  diepZoeken: {
    html: () => toggle('z', t('Zoeken'), [['rooster', t('Rooster')], ['willekeurig', t('Willekeurig')]], 'rooster') +
      '<div data-svg></div><p class="diep-legend">' + t('Links klein leertempo, rechts groot. Hoger is meer weglaten.') + '</p><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let z: Search = 'rooster';
      const show = () => {
        press(root, 'z', z);
        root.querySelector('[data-svg]')!.innerHTML = searchSvg(z);
        const lrs = new Set(SEARCH_POINTS[z].map(([l]) => l)).size, best = searchBest(z), ok = searchOk(z);
        root.querySelector('[data-out]')!.innerHTML = t('Verschillende leertempo’s geprobeerd: ') + '<b>' + lrs + '</b><br>' + t('Beste score: ') + '<b>' + num(best) + '</b><br>' +
          (ok ? t('Gelukt: een poging viel in de goede strook.') : t('Geen poging in de goede strook: het rooster sloeg die over.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'z'); if (v) { z = v as Search; show(); } };
      show();
    },
  },
};
