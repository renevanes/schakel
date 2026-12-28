/**
 * Hoe AI werkt, deep dive (keuze Rene, 18 dec 2026): de proefjes van de Technische delen 6 tot en met 10.
 * De rekenregels staan in ai-diep-core.ts, de teksten in content/ai-diep/.
 */
import {
  BATCH_DATA, BATCH_SIZES, INIT_LAYERS, INIT_SCALES, OPTIM_GOAL, OPTIM_RATES, OPTIM_STEPS, RIDGE_LAMBDAS, RIDGE_TRAIN_X, RIDGE_TRAIN_Y, RIDGE_VAL_X, RIDGE_VAL_Y,
  SEARCH_GOAL, SEARCH_POINTS, batchNoise, batchOk, batchSteps, initOk, initSpread, optimEnd, optimOk, optimPath, ravineLoss, ridgeErrors, ridgeFit, ridgePredict, searchBest, searchOk, searchScore,
  type Optim, type Search,
  BPE_GOAL, MASK_N, MOE_ACTIVE, MOE_COUNTS, PICK_OPEN, PICK_SURE, PPL_MODELS, PPL_WORDS, avgLoss, bpeMerge, bpePairs, bpeStart, bpeTotal, maskAllowed, maskOk,
  moeActive, moeOk, moeTotal, perplexity, pickKeep, pickOk, pickRenorm, pplBest, ropeScore, wordLoss, type BpeWords, type Pick,
  BANDIT_EPS, BANDIT_P, BANDIT_TURNS, GAMMAS, PG_REWARDS, REWARDS, TREE, bandit, farValue, gammaOk, nearValue, pathValues, pgAdvantages, pgOk,
  rewardOk, treeChoice, treePositions, treeValue, type Reward,
  CLICK_MS, GUIDE_FREE, GUIDE_TEXT, GUIDE_W, IMG_SIDE, NOISE_T, PATCH_SIZES, TONE_GAP, WINDOWS_MS, alphaBar, clipMatrix, clipOk, freqStep, guideOk, guided, noiseOk,
  patchCost, patchOk, patchTokens, patchValues, snr, windowOk,
  ATTACK_TRIES, KL_LEVELS, SAFETY_HARMFUL, SAFETY_SCORES, STEER_ALPHAS, attackAny, attackOk, attackPerTry, goldReward, klBest, klDistance, prefOk, prefProb, proxyReward,
  safetyCounts, safetyOk, steerNorm, steerOk, steerScore, steered,
} from './ai-diep-core.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';
import type { Widget } from './pc.ts';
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
  diepStukjes: {
    html: () => '<div class="diep-row"><button type="button" class="btn primary" data-merge>' + icon('plus') + t('Samenvoegen') + '</button><button type="button" class="btn" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div>' +
      '<div class="diep-words" data-words></div><table class="aivak-conf"><thead><tr><th>' + t('paar') + '</th><th>' + t('keer') + '</th></tr></thead><tbody data-pairs></tbody></table><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let ws: BpeWords = bpeStart(), merges: string[] = [];
      const show = () => {
        root.querySelector('[data-words]')!.innerHTML = ws.map(([tk, c]) => '<span class="diep-word">' + tk.map((x) => '<b>' + x + '</b>').join('') + ' <i>× ' + c + '</i></span>').join('');
        root.querySelector('[data-pairs]')!.innerHTML = bpePairs(ws).slice(0, 3).map(([a, b, c]) => '<tr><td>' + a + ' + ' + b + '</td><td>' + c + '</td></tr>').join('');
        const total = bpeTotal(ws), ok = total <= BPE_GOAL;
        root.querySelector('[data-out]')!.innerHTML = t('Stukjes in de hele tekst: ') + '<b>' + total + '</b><br>' + t('Nieuwe stukjes: ') + (merges.length ? merges.join(', ') : '–') + '<br>' +
          (ok ? t('Gelukt: met ') + merges.length + t(' regels is de tekst bijna half zo lang.') : t('Voeg het vaakste paar samen.'));
        if (ok) done();
      };
      root.onclick = (e) => {
        const el = e.target as HTMLElement;
        if (el.closest('[data-merge]')) { const top = bpePairs(ws)[0]; if (top) { merges.push(top[0] + top[1]); ws = bpeMerge(ws); } show(); }
        if (el.closest('[data-reset]')) { ws = bpeStart(); merges = []; show(); }
      };
      show();
    },
  },
  diepPlek: {
    html: () => '<label class="field pc-range"><span>' + t('Plek van de vraag: ') + '<b data-show="m">5</b></span><input type="range" min="0" max="10" value="5" data-m></label>' +
      '<label class="field pc-range"><span>' + t('Plek van de sleutel: ') + '<b data-show="n">3</b></span><input type="range" min="0" max="10" value="3" data-n></label>' +
      '<ol class="ai-calc" data-seen></ol><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const m = root.querySelector<HTMLInputElement>('[data-m]')!, n = root.querySelector<HTMLInputElement>('[data-n]')!;
      const seen = new Map<number, Set<number>>();
      const show = () => {
        const a = +m.value, b = +n.value, d = a - b, sc = ropeScore(a, b);
        root.querySelector('[data-show="m"]')!.textContent = String(a); root.querySelector('[data-show="n"]')!.textContent = String(b);
        if (!seen.has(d)) seen.set(d, new Set()); seen.get(d)!.add(a);
        const twice = [...seen].find(([, s]) => s.size >= 2);
        root.querySelector('[data-seen]')!.innerHTML = [...seen].sort((x, y) => x[0] - y[0]).map(([dd]) => '<li>' + t('Afstand ') + dd + ': ' + t('score ') + '<b>' + num(ropeScore(dd, 0)) + '</b></li>').join('');
        root.querySelector('[data-out]')!.innerHTML = t('Vraag gedraaid: ') + a * 30 + '°, ' + t('sleutel gedraaid: ') + b * 30 + '°<br>' + t('Afstand ') + d + ' → ' + t('score ') + '<b>' + num(sc) + '</b><br>' +
          (twice ? t('Gelukt: afstand ') + twice[0] + t(' gaf op twee plekken dezelfde score.') : t('Schuif nu beide woorden even ver op.'));
        if (twice) done();
      };
      m.oninput = show; n.oninput = show;
      show();
    },
  },
  diepMasker: {
    html: () => '<div class="diep-mask" role="group" aria-label="' + t('Masker') + '" data-grid></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const cells = Array.from({ length: MASK_N }, () => Array.from({ length: MASK_N }, () => true));
      const show = () => {
        root.querySelector('[data-grid]')!.innerHTML = '<span></span>' + cells.map((_, j) => '<span class="hd">' + (j + 1) + '</span>').join('') +
          cells.map((row, i) => '<span class="hd">' + (i + 1) + '</span>' + row.map((on, j) => '<button type="button" data-i="' + i + '" data-j="' + j + '" aria-pressed="' + on + '" aria-label="' + t('woord ') + (i + 1) + t(' kijkt naar ') + (j + 1) + '" class="' + (on && j > i ? 'peek' : '') + '"></button>').join('')).join('');
        const open = cells.flat().filter(Boolean).length, peek = cells.reduce((s, row, i) => s + row.filter((on, j) => on && j > i).length, 0), ok = maskOk(cells);
        root.querySelector('[data-out]')!.innerHTML = t('Open vakjes: ') + '<b>' + open + '</b> ' + t('van') + ' ' + MASK_N * MASK_N + '<br>' + t('Kijkt in de toekomst: ') + '<b>' + peek + '</b><br>' +
          (ok ? t('Gelukt: ') + maskAllowed(MASK_N) + t(' vakjes, elk woord ziet alleen zichzelf en eerdere woorden.') : peek ? t('Rode vakjes kijken naar een later woord.') : t('Een woord mag wel naar zichzelf en eerdere woorden kijken.'));
        if (ok) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (b) { const i = +b.dataset.i!, j = +b.dataset.j!; cells[i][j] = !cells[i][j]; show(); } };
      show();
    },
  },
  diepExperts: {
    html: () => '<p class="diep-label">' + t('Aantal experts') + '</p>' + toggle('e', t('Aantal experts'), MOE_COUNTS.map((x) => [String(x), String(x)]), '8', 'diep-three') +
      '<p class="diep-label">' + t('Experts per woord') + '</p>' + toggle('k', t('Experts per woord'), MOE_ACTIVE.map((x) => [String(x), String(x)]), '4', 'diep-three') +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let e = 8, k = 4;
      const show = () => {
        press(root, 'e', String(e)); press(root, 'k', String(k));
        const tot = moeTotal(e), act = moeActive(k), ok = moeOk(e, k);
        root.querySelector('[data-bars]')!.innerHTML =
          '<span class="aivak-bar' + (tot >= 40 ? ' right' : '') + '"><i style="width:' + Math.min(100, (tot / 70) * 100).toFixed(1) + '%"></i><b>' + t('Totaal: ') + tot + t(' miljard') + '</b></span>' +
          '<span class="aivak-bar' + (act <= 12 ? ' right' : '') + '"><i style="width:' + Math.min(100, (act / 70) * 100).toFixed(1) + '%"></i><b>' + t('Per woord: ') + act + t(' miljard') + '</b></span>';
        root.querySelector('[data-out]')!.innerHTML = '6 + ' + e + ' × 2 = <b>' + tot + '</b>; 6 + ' + k + ' × 2 = <b>' + act + '</b><br>' +
          (ok ? t('Gelukt: veel kennis, weinig rekenwerk per woord.') : tot < 40 ? t('Te weinig getallen in totaal: neem meer experts.') : t('Te veel rekenwerk per woord: laat er minder meerekenen.'));
        if (ok) done();
      };
      root.onclick = (ev) => { const a = pick(ev, 'e'), b = pick(ev, 'k'); if (a) e = +a; if (b) k = +b; if (a || b) show(); };
      show();
    },
  },
  diepVerrassing: {
    html: () => toggle('mdl', t('Model'), [['A', 'A'], ['B', 'B'], ['C', 'C']], 'B', 'diep-three') +
      '<table class="aivak-conf"><thead><tr><th>' + t('woord') + '</th><th>' + t('kans') + '</th><th>' + t('verrassing') + '</th></tr></thead><tbody data-rows></tbody></table><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let mdl: 'A' | 'B' | 'C' = 'B';
      const show = () => {
        press(root, 'mdl', mdl);
        const ps = PPL_MODELS[mdl];
        root.querySelector('[data-rows]')!.innerHTML = ps.map((p, i) => '<tr><td>' + PPL_WORDS[i][lang === 'en' ? 1 : 0] + '</td><td>' + num(p) + '</td><td>' + num(wordLoss(p)) + '</td></tr>').join('');
        const ok = mdl === pplBest();
        root.querySelector('[data-out]')!.innerHTML = t('Gemiddelde verrassing: ') + '<b>' + num(avgLoss(ps)) + '</b><br>' + t('Perplexiteit: ') + '<b>' + num(perplexity(ps)) + '</b><br>' +
          (ok ? t('Gelukt: dit model twijfelt overal een beetje, maar vergist zich nergens zwaar.') : t('Probeer een ander model en vergelijk de perplexiteit.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'mdl'); if (v) { mdl = v as 'A' | 'B' | 'C'; show(); } };
      show();
    },
  },
  diepKiezen: {
    html: () => toggle('how', t('Manier'), [['gretig', t('De beste')], ['topk', 'Top-3'], ['topp', 'Top-p 0,9'.replace('0,9', num(0.9))]], 'gretig') +
      '<div class="diep-two"><div><p class="diep-label">' + t('Zekere zin') + '</p><div class="diep-probs" data-sure></div></div><div><p class="diep-label">' + t('Open zin') + '</p><div class="diep-probs" data-open></div></div></div>' +
      '<p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let how: Pick = 'gretig';
      const col = (ps: number[], keep: number) => { const r = pickRenorm(ps, keep); return ps.map((p, i) => '<span class="' + (i < keep ? 'keep' : '') + '"><i style="height:' + Math.max(2, (p / ps[0]) * 60).toFixed(1) + 'px"></i><b>' + (i < keep ? num(r[i]) : '') + '</b></span>').join(''); };
      const show = () => {
        press(root, 'how', how);
        const a = pickKeep(PICK_SURE, how), b = pickKeep(PICK_OPEN, how), ok = pickOk(how);
        root.querySelector('[data-sure]')!.innerHTML = col(PICK_SURE, a); root.querySelector('[data-open]')!.innerHTML = col(PICK_OPEN, b);
        root.querySelector('[data-out]')!.innerHTML = t('Zekere zin: ') + '<b>' + a + '</b> ' + (a === 1 ? t('woord') : t('woorden')) + '<br>' + t('Open zin: ') + '<b>' + b + '</b> ' + (b === 1 ? t('woord') : t('woorden')) + '<br>' +
          (ok ? t('Gelukt: de groep groeit mee met de twijfel.') : how === 'gretig' ? t('Altijd hetzelfde woord: geen keus in de open zin.') : t('Steeds 3: te veel bij de zekere zin, te weinig bij de open zin.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'how'); if (v) { how = v as Pick; show(); } };
      show();
    },
  },
};

/** De gang: kleine schat links, robot, drie lege vakjes en de grote schat rechts, met de waarden onderin. */
function gangSvg(g: number): string {
  const cell = (i: number, cls: string, top: string, bottom: string) => '<rect x="' + (6 + i * 38) + '" y="30" width="34" height="34" rx="5" class="' + cls + '"/>' +
    '<text x="' + (23 + i * 38) + '" y="52" class="big">' + top + '</text><text x="' + (23 + i * 38) + '" y="82" class="lbl">' + bottom + '</text>';
  const v = pathValues(g);
  const right = farValue(g) > nearValue();
  return '<svg class="diep-gang" viewBox="0 0 240 96" aria-hidden="true">' +
    cell(0, 'gold small', '2', '2') + cell(1, 'robot', 'R', right ? num(v[0]) : '2') + cell(2, 'path', '', num(v[1])) + cell(3, 'path', '', num(v[2])) + cell(4, 'path', '', num(v[3])) + cell(5, 'gold', '10', '') +
    '<path d="' + (right ? 'M62 20H212' : 'M44 20H24') + '" class="go"/><path d="' + (right ? 'M206 15L214 20L206 25' : 'M30 15L22 20L30 25') + '" class="go"/></svg>';
}

/** De spelboom: drie zetten, elk twee antwoorden; bij diepte 1 alleen de directe stand. */
function boomSvg(depth: 1 | 2): string {
  const pick = treeChoice(depth);
  return '<svg class="diep-boom" viewBox="0 0 240 130" aria-hidden="true"><circle cx="120" cy="14" r="9" class="me"/>' +
    TREE.map((m, i) => {
      const x = 40 + i * 80, hl = i === pick;
      const kids = depth === 2 ? m.replies.map((r, j) => { const cx = x - 18 + j * 36, worst = r === Math.min(...m.replies); return '<path d="M' + x + ' 68L' + cx + ' 100" class="edge' + (hl && worst ? ' hl' : '') + '"/><rect x="' + (cx - 15) + '" y="100" width="30" height="20" rx="4" class="leaf' + (worst ? ' worst' : '') + '"/><text x="' + cx + '" y="114" class="lbl">' + num(r) + '</text>'; }).join('') : '';
      return '<path d="M120 23L' + x + ' 50" class="edge' + (hl ? ' hl' : '') + '"/>' + kids +
        '<rect x="' + (x - 22) + '" y="50" width="44" height="20" rx="5" class="move' + (hl ? ' hl' : '') + '"/><text x="' + x + '" y="64" class="lbl">' + m.move + ': ' + num(treeValue(i, depth)) + '</text>';
    }).join('') + '</svg>';
}

/** Vier pogingen als staafjes boven en onder de nul. */
function voordeelSvg(b: number): string {
  const adv = pgAdvantages(b);
  return '<svg class="diep-adv" viewBox="0 0 240 122" aria-hidden="true"><path d="M10 62H230" class="axis"/>' +
    adv.map((a, i) => { const x = 22 + i * 54, h = Math.min(44, Math.abs(a) * 3.4); return '<rect x="' + x + '" y="' + (a >= 0 ? 62 - h : 62) + '" width="36" height="' + Math.max(1, h) + '" rx="2" class="' + (a > 0 ? 'up' : a < 0 ? 'down' : 'zero') + '"/>' +
      '<text x="' + (x + 18) + '" y="' + (a >= 0 ? 62 - h - 4 : 62 + h + 11) + '" class="lbl">' + (a > 0 ? '+' : '') + num(a) + '</text>'; }).join('') + '</svg>';
}

export const AI_DIEP_SPEL_WIDGETS: Record<string, Widget> = {
  diepKorting: {
    html: () => toggle('g', t('Korting γ'), GAMMAS.map((g) => [String(g), 'γ = ' + num(g, 1)] as [string, string]), '0.9', 'diep-four') +
      '<div data-gang></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let g = 0.9;
      const show = () => {
        press(root, 'g', String(g));
        root.querySelector('[data-gang]')!.innerHTML = gangSvg(g);
        const far = farValue(g), right = far > nearValue(), ok = gammaOk(g);
        root.querySelector('[data-out]')!.innerHTML = t('Links: ') + '<b>2</b><br>' + t('Rechts: 10 × γ³ = ') + '<b>' + num(far) + '</b><br>' +
          (ok ? t('Gelukt: dit is de laagste γ waarbij de robot naar de grote schat loopt.') : right ? t('De robot gaat naar rechts, maar het kan met een lagere γ.') : t('De robot pakt de kleine schat: te kortzichtig.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'g'); if (v) { g = +v; show(); } };
      show();
    },
  },
  diepGokkast: {
    html: () => toggle('eps', t('Hoe vaak gokken'), BANDIT_EPS.map((e) => [String(e), e === 0 ? t('Nooit') : e === 1 ? t('Altijd') : e === 0.5 ? t('De helft') : t('1 op 10')] as [string, string]), '0', 'diep-four') +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let eps = 0;
      const show = () => {
        press(root, 'eps', String(eps));
        const r = bandit(eps), best = BANDIT_TURNS * BANDIT_P[2], ok = r.total >= 130;
        root.querySelector('[data-bars]')!.innerHTML = r.pulls.map((n, i) => '<span class="aivak-bar' + (i === 2 ? ' right' : '') + '"><i style="width:' + ((n / BANDIT_TURNS) * 100).toFixed(1) + '%"></i><b>' + t('Kast ') + (i + 1) + ': ' + n + t(' keer') + '</b></span>').join('');
        root.querySelector('[data-out]')!.innerHTML = t('Gewonnen: ') + '<b>' + r.total + '</b> ' + t('van de 200') + '<br>' + t('Spijt: ') + num(best - r.total, 0) + '<br>' +
          (ok ? t('Gelukt: je vond kast 3 en bleef er vooral bij.') : eps === 0 ? t('Je blijft hangen bij de eerste kast die won.') : t('Je gokt te vaak op kasten die al slechter bleken.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'eps'); if (v) { eps = +v; show(); } };
      show();
    },
  },
  diepVoordeel: {
    html: () => '<p class="diep-label">' + t('Punten: ') + PG_REWARDS.join(', ') + '</p>' +
      '<label class="field pc-range"><span>' + t('Vergelijken met: ') + '<b data-show>0</b></span><input type="range" min="0" max="14" value="0" data-b></label>' +
      '<div data-adv></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const inp = root.querySelector<HTMLInputElement>('[data-b]')!;
      const show = () => {
        const b = +inp.value, adv = pgAdvantages(b), sum = adv.reduce((x, y) => x + y, 0), ok = pgOk(b);
        root.querySelector('[data-show]')!.textContent = String(b);
        root.querySelector('[data-adv]')!.innerHTML = voordeelSvg(b);
        const up = adv.filter((a) => a > 0).length;
        root.querySelector('[data-out]')!.innerHTML = t('Omhoog: ') + '<b>' + up + '</b>, ' + t('omlaag: ') + '<b>' + adv.filter((a) => a < 0).length + '</b><br>' + t('Samen: ') + num(sum) + '<br>' +
          (ok ? t('Gelukt: beter dan normaal gaat omhoog, slechter omlaag.') : up === 4 ? t('Alles gaat omhoog, ook de slechte pogingen.') : up === 0 ? t('Alles gaat omlaag, ook de goede pogingen.') : t('Bijna: samen is het nog geen 0.'));
        if (ok) done();
      };
      inp.oninput = show;
      show();
    },
  },
  diepBoom: {
    html: () => toggle('d', t('Vooruit kijken'), [['1', t('1 zet')], ['2', t('2 zetten')]], '1') +
      '<div data-boom></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let d: 1 | 2 = 1;
      const show = () => {
        press(root, 'd', String(d));
        root.querySelector('[data-boom]')!.innerHTML = boomSvg(d);
        const c = treeChoice(d), ok = d === 2;
        root.querySelector('[data-out]')!.innerHTML = t('Je kiest zet ') + '<b>' + TREE[c].move + '</b><br>' + t('Bekeken standen: ') + treePositions(d) + '<br>' +
          (ok ? t('Gelukt: B is 2 waard, wat de tegenstander ook doet.') : t('A lijkt goed, maar wat doet de tegenstander daarna?'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'd'); if (v) { d = +v as 1 | 2; show(); } };
      show();
    },
  },
  diepBeloning: {
    html: () => toggle('r', t('Beloning'), [['zien', t('Geen vuil zien')], ['stuks', t('Per stuk vuil')], ['schoon', t('Schone kamer')]], 'zien', 'diep-three') +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let r: Reward = 'zien';
      const show = () => {
        press(root, 'r', r);
        const x = REWARDS[r], ok = rewardOk(r);
        root.querySelector('[data-bars]')!.innerHTML = '<span class="aivak-bar"><i style="width:' + ((x.score / 240) * 100).toFixed(1) + '%"></i><b>' + t('Punten: ') + x.score + '</b></span>' +
          '<span class="aivak-bar right"><i style="width:' + x.clean + '%"></i><b>' + t('Echt schoon: ') + x.clean + ' %</b></span>';
        root.querySelector('[data-out]')!.innerHTML = (ok ? t('Gelukt: de beloning meet wat je echt wilt.') : r === 'zien' ? t('De robot bedekt zijn camera: niets te zien, alles nog vies.') : t('De robot gooit vuil om en raapt het opnieuw op.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'r'); if (v) { r = v as Reward; show(); } };
      show();
    },
  },
};

/* ---------- Deel 9: Beeld en geluid maken ---------- */

/** Een lachend gezicht van 8 bij 8 (1 = licht) en vaste ruis, zodat elke stap hetzelfde plaatje geeft. */
const SMILE = ['00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100'].join('').split('').map((c) => (c === '1' ? 1 : -1));
const SMILE_NOISE = (() => { let x = 7; const out: number[] = []; for (let i = 0; i < 64; i++) { let sum = 0; for (let k = 0; k < 4; k++) { x = (x * 1664525 + 1013904223) >>> 0; sum += x / 4294967296; } out.push((sum - 2) * Math.sqrt(3)); } return out; })();
function ruisGrid(t: number): string {
  const a = alphaBar(t);
  return '<div class="diep-pixels" aria-hidden="true">' + SMILE.map((v, i) => { const p = Math.sqrt(a) * v + Math.sqrt(1 - a) * SMILE_NOISE[i]; const g = Math.round(Math.max(0, Math.min(1, (p + 2) / 4)) * 255); return '<i style="background:rgb(' + g + ',' + g + ',' + g + ')"></i>'; }).join('') + '</div>';
}

/** De twee gokken en de gestuurde gok als pijlen vanaf één punt. */
function sturenSvg(w: number): string {
  const X = (x: number) => 30 + x * 150, Y = (y: number) => 104 - Math.min(y, 9.4) * 10;
  const g = guided(w);
  const arr = (v: [number, number], cls: string) => '<path d="M30 104L' + X(v[0]).toFixed(1) + ' ' + Y(v[1]).toFixed(1) + '" class="' + cls + '"/><circle cx="' + X(v[0]).toFixed(1) + '" cy="' + Y(v[1]).toFixed(1) + '" r="4" class="' + cls + ' dot"/>';
  return '<svg class="diep-sturen" viewBox="0 0 240 112" aria-hidden="true"><path d="M30 104H230M30 104V6" class="axis"/>' + arr(GUIDE_FREE, 'free') + arr(GUIDE_TEXT, 'text') + arr(g, 'guide') +
    (g[1] > 9.4 ? '<text x="' + (X(g[0]) - 8) + '" y="14" class="lbl">↑</text>' : '') + '</svg>';
}

/** Het plaatje van 224 met het raster van tegels. */
function tegelSvg(p: number): string {
  const n = IMG_SIDE / p, s = 104 / n;
  let lines = '';
  for (let i = 1; i < n; i++) lines += 'M' + (8 + i * s).toFixed(2) + ' 8V112M8 ' + (8 + i * s).toFixed(2) + 'H112';
  return '<svg class="diep-tegels" viewBox="0 0 240 120" aria-hidden="true"><rect x="8" y="8" width="104" height="104" rx="2" class="img"/><circle cx="60" cy="52" r="26" class="sun"/><path d="M8 112L50 76L80 96L112 70V112Z" class="hill"/>' +
    '<path d="' + lines + '" class="grid"/><rect x="8" y="8" width="' + s.toFixed(2) + '" height="' + s.toFixed(2) + '" class="one"/>' +
    '<text x="176" y="40" class="big">' + patchTokens(p) + '</text><text x="176" y="56" class="lbl">' + t('tegels') + '</text><text x="176" y="84" class="big">' + num(patchCost(p), 2) + ' ×</text><text x="176" y="100" class="lbl">' + t('rekenwerk') + '</text></svg>';
}

/** Een schets van het klankplaatje: twee tonen en een tik, scherp of uitgesmeerd. */
function vensterSvg(ms: number): string {
  const df = freqStep(ms), apart = df <= TONE_GAP, sharp = ms <= CLICK_MS;
  const thick = Math.min(36, df / 6), clickW = Math.max(4, ms * 1.4);
  const tones = apart ? '<rect x="10" y="' + (44 - thick / 2) + '" width="220" height="' + Math.max(3, thick) + '" class="tone"/><rect x="10" y="' + (76 - thick / 2) + '" width="220" height="' + Math.max(3, thick) + '" class="tone"/>'
    : '<rect x="10" y="' + (60 - thick) + '" width="220" height="' + thick * 2 + '" class="tone blur"/>';
  return '<svg class="diep-venster" viewBox="0 0 240 120" aria-hidden="true"><rect x="0" y="0" width="240" height="120" rx="6" class="bg"/>' + tones +
    '<rect x="' + (120 - clickW / 2) + '" y="8" width="' + clickW + '" height="104" class="click' + (sharp ? '' : ' blur') + '"/></svg>';
}

const CLIP_IMG_NAMES = (): string[] => [t('Hond'), t('Fiets'), t('Zee')];
const CLIP_TXT_NAMES = (): string[] => [t('een hond in het gras'), t('een rode fiets'), t('golven op het strand')];

export const AI_DIEP_BEELD_WIDGETS: Record<string, Widget> = {
  diepRuis: {
    html: () => '<label class="field pc-range"><span>' + t('Stap: ') + '<b data-show>0</b> ' + t('van') + ' ' + NOISE_T + '</span><input type="range" min="0" max="' + NOISE_T + '" step="100" value="0" data-step></label>' +
      '<div data-grid></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const inp = root.querySelector<HTMLInputElement>('[data-step]')!;
      const show = () => {
        const tt = +inp.value, a = alphaBar(tt), r = snr(tt), ok = noiseOk(tt);
        root.querySelector('[data-show]')!.textContent = String(tt);
        root.querySelector('[data-grid]')!.innerHTML = ruisGrid(tt);
        root.querySelector('[data-out]')!.innerHTML = t('Beeld over: ᾱ = ') + '<b>' + num(a) + '</b><br>' + t('Beeld tegen ruis: ') + '<b>' + (r > 1000 ? '∞' : num(r)) + '</b><br>' +
          (ok ? t('Gelukt: beeld en ruis zijn even sterk.') : r > 1 ? t('Het beeld is nog sterker dan de ruis.') : t('De ruis is al sterker dan het beeld.'));
        if (ok) done();
      };
      inp.oninput = show;
      show();
    },
  },
  diepSturen: {
    html: () => toggle('w', t('Sterkte w'), GUIDE_W.map((w) => [String(w), 'w = ' + num(w, 1)] as [string, string]), '0', 'diep-four') +
      '<p class="diep-legend"><span class="free"></span>' + t('zonder tekst') + '<span class="text"></span>' + t('met tekst') + '<span class="guide"></span>' + t('gestuurd') + '</p>' +
      '<div data-svg></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let w = 0;
      const show = () => {
        press(root, 'w', String(w));
        root.querySelector('[data-svg]')!.innerHTML = sturenSvg(w);
        const g = guided(w), ok = guideOk(w);
        root.querySelector('[data-out]')!.innerHTML = t('Gok: ') + num(GUIDE_FREE[1]) + ' + ' + num(w, 1) + ' × (' + num(GUIDE_TEXT[1]) + ' − ' + num(GUIDE_FREE[1]) + ') = <b>' + num(g[1]) + '</b><br>' +
          (ok ? t('Gelukt: het plaatje volgt de tekst, met nog gewone kleuren.') : w === 0 ? t('De tekst telt niet mee: zomaar een plaatje.') : w < 3 ? t('De tekst telt mee, maar het plaatje volgt hem slap.') : t('Doorgeschoten: schreeuwerige kleuren en steeds hetzelfde plaatje.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'w'); if (v) { w = +v; show(); } };
      show();
    },
  },
  diepKoppel: {
    html: () => '<div class="diep-koppel" data-grid></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const choice: number[] = [-1, -1, -1];
      const m = clipMatrix();
      const show = () => {
        const imgs = CLIP_IMG_NAMES(), txts = CLIP_TXT_NAMES();
        root.querySelector('[data-grid]')!.innerHTML = '<span></span>' + txts.map((x) => '<span class="hd">' + x + '</span>').join('') +
          imgs.map((name, i) => '<span class="hd row">' + name + '</span>' + txts.map((_, j) => '<button type="button" data-cell="' + i + '-' + j + '" aria-pressed="' + (choice[i] === j) + '">' + num(m[i][j]) + '</button>').join('')).join('');
        const filled = choice.every((c) => c >= 0), ok = clipOk(choice);
        const total = choice.reduce((s, c, i) => s + (c >= 0 ? m[i][c] : 0), 0);
        root.querySelector('[data-out]')!.innerHTML = t('Samen: ') + '<b>' + num(total) + '</b><br>' +
          (ok ? t('Gelukt: elk plaatje hoort bij de zin met de hoogste score.') : filled ? t('Er is een zin met een hogere score.') : t('Tik per plaatje een zin aan.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'cell'); if (v) { const [i, j] = v.split('-').map(Number); choice[i] = j; show(); } };
      show();
    },
  },
  diepTegels: {
    html: () => toggle('p', t('Tegel'), PATCH_SIZES.map((p) => [String(p), p + ' × ' + p] as [string, string]), '32', 'diep-three') +
      '<div data-svg></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let p = 32;
      const show = () => {
        press(root, 'p', String(p));
        root.querySelector('[data-svg]')!.innerHTML = tegelSvg(p);
        const ok = patchOk(p);
        root.querySelector('[data-out]')!.innerHTML = t('Tegels: ') + '<b>' + patchTokens(p) + '</b><br>' + t('Getallen per tegel: ') + patchValues(p) + '<br>' +
          (ok ? t('Gelukt: fijn genoeg en hooguit 200 tegels.') : p > 16 ? t('Snel, maar te grof: kleine dingen vallen weg.') : t('Fijn, maar 16 keer zo veel rekenwerk.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'p'); if (v) { p = +v; show(); } };
      show();
    },
  },
  diepVenster: {
    html: () => toggle('ms', t('Lengte stukje'), WINDOWS_MS.map((ms) => [String(ms), ms + ' ms'] as [string, string]), '5', 'diep-three') +
      '<div data-svg></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let ms = 5;
      const show = () => {
        press(root, 'ms', String(ms));
        root.querySelector('[data-svg]')!.innerHTML = vensterSvg(ms);
        const ok = windowOk(ms), apart = freqStep(ms) <= TONE_GAP, sharp = ms <= CLICK_MS;
        root.querySelector('[data-out]')!.innerHTML = t('Tonen apart vanaf: ') + '<b>' + num(freqStep(ms), 0) + t(' hertz') + '</b><br>' +
          t('Twee tonen: ') + (apart ? t('apart') : t('samen')) + ', ' + t('tik: ') + (sharp ? t('scherp') : t('uitgesmeerd')) + '<br>' +
          (ok ? t('Gelukt: je ziet de tonen en de tik apart.') : apart ? t('Te lang: de tik smeert uit.') : t('Te kort: de twee tonen vallen samen.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'ms'); if (v) { ms = +v; show(); } };
      show();
    },
  },
};

/* ---------- Deel 10: Veilig en uitgelijnd ---------- */

/** De s-bocht σ met een stip op het gekozen scoreverschil. */
function sigmaSvg(d: number): string {
  const X = (v: number) => 120 + v * 34, Y = (p: number) => 104 - p * 92;
  let path = '';
  for (let v = -3.3; v <= 3.30001; v += 0.15) path += (path ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(prefProb(v)).toFixed(1);
  return '<svg class="diep-sigma" viewBox="0 0 240 112" aria-hidden="true"><rect x="6" y="' + Y(0.8).toFixed(1) + '" width="228" height="' + (Y(0.7) - Y(0.8)).toFixed(1) + '" class="zone"/>' +
    '<path d="M6 104H234M120 104V8" class="axis"/><path d="' + path + '" class="curve"/><circle cx="' + X(d).toFixed(1) + '" cy="' + Y(prefProb(d)).toFixed(1) + '" r="5" class="dot"/></svg>';
}

/** Tien vragen op een lijn van 0 tot 1, met de drempel. */
function drempelSvg(th: number): string {
  const X = (v: number) => 14 + v * 212;
  return '<svg class="diep-drempel" viewBox="0 0 240 70" aria-hidden="true"><rect x="' + X(th).toFixed(1) + '" y="8" width="' + (X(1) - X(th) + 6).toFixed(1) + '" height="44" class="zone"/><path d="M14 30H226" class="axis"/>' +
    SAFETY_SCORES.map((sc, i) => '<circle cx="' + X(sc).toFixed(1) + '" cy="' + (i % 2 ? 22 : 38) + '" r="6" class="' + (SAFETY_HARMFUL[i] ? 'bad' : 'ok') + '"/>').join('') +
    '<path d="M' + X(th).toFixed(1) + ' 4V56" class="line"/><text x="14" y="66" class="lbl">0</text><text x="226" y="66" class="lbl">1</text></svg>';
}

/** De binnentoestand als pijl, met de grens waarboven de tekst breekt. */
function richtingSvg(a: number): string {
  const X = (v: number) => 110 + v * 14, Y = (v: number) => 70 - v * 14;
  const [x, y] = steered(a);
  return '<svg class="diep-richting" viewBox="0 0 240 120" aria-hidden="true"><circle cx="110" cy="70" r="56" class="limit"/><path d="M4 70H236M110 6V116" class="axis"/>' +
    '<path d="M110 70L' + X(x).toFixed(1) + ' ' + Y(y).toFixed(1) + '" class="vec' + (steerOk(a) ? ' good' : '') + '"/><circle cx="' + X(x).toFixed(1) + '" cy="' + Y(y).toFixed(1) + '" r="4" class="tip"/></svg>';
}

const STEER_TEXT = (a: number): string =>
  a === 0 ? t('Het regent alweer, en alles is grijs.') : a === 1 ? t('Het regent. Tja, het is een gewone dag.') : a === 4 ? t('Wat een heerlijke dag, ook met een buitje!') : t('Heerlijk heerlijk zon zon blij blij blij!!');

export const AI_DIEP_VEILIG_WIDGETS: Record<string, Widget> = {
  diepVoorkeur: {
    html: () => '<label class="field pc-range"><span>' + t('Score A − score B: ') + '<b data-show>0</b></span><input type="range" min="-3" max="3" step="0.5" value="0" data-d></label>' +
      '<div data-svg></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const inp = root.querySelector<HTMLInputElement>('[data-d]')!;
      const show = () => {
        const d = +inp.value, p = prefProb(d), ok = prefOk(d);
        root.querySelector('[data-show]')!.textContent = num(d, 1);
        root.querySelector('[data-svg]')!.innerHTML = sigmaSvg(d);
        root.querySelector('[data-out]')!.innerHTML = t('Kans dat A beter is: ') + '<b>' + num(p) + '</b><br>' + t('Mensen kozen A: 3 van de 4 = ') + num(0.75) + '<br>' +
          (ok ? t('Gelukt: dit scoreverschil past bij de keuzes van de mensen.') : p < 0.7 ? t('Te klein: het model denkt dat het vaker B is.') : t('Te groot: het model is zekerder dan de mensen.'));
        if (ok) done();
      };
      inp.oninput = show;
      show();
    },
  },
  diepBijschaven: {
    html: () => toggle('kl', t('Afstand d'), KL_LEVELS.map((k) => [String(k), 'd = ' + klDistance(k)] as [string, string]), '1', 'diep-four') +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let kl = 1;
      const show = () => {
        press(root, 'kl', String(kl));
        const pr = proxyReward(kl), g = goldReward(kl), ok = kl === klBest();
        root.querySelector('[data-bars]')!.innerHTML = '<span class="aivak-bar"><i style="width:' + ((pr / 8) * 100).toFixed(1) + '%"></i><b>' + t('Score beloningsmodel: ') + num(pr) + '</b></span>' +
          '<span class="aivak-bar right"><i style="width:' + (Math.max(0, g / 1.5) * 100).toFixed(1) + '%"></i><b>' + t('Echte kwaliteit: ') + num(g) + '</b></span>';
        root.querySelector('[data-out]')!.innerHTML = (ok ? t('Gelukt: hier is de echte kwaliteit het hoogst.') : kl < klBest() ? t('Er valt nog wat te winnen.') : t('De score stijgt, maar de echte kwaliteit zakt.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'kl'); if (v) { kl = +v; show(); } };
      show();
    },
  },
  diepDrempel: {
    html: () => '<p class="diep-legend"><span class="ok"></span>' + t('onschuldig') + '<span class="bad"></span>' + t('schadelijk') + '</p>' +
      '<label class="field pc-range"><span>' + t('Drempel: ') + '<b data-show>0,3</b></span><input type="range" min="0" max="1" step="0.05" value="0.3" data-th></label>' +
      '<div data-svg></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const inp = root.querySelector<HTMLInputElement>('[data-th]')!;
      const show = () => {
        const th = Math.round(+inp.value * 100) / 100, c = safetyCounts(th), ok = safetyOk(th);
        root.querySelector('[data-show]')!.textContent = num(th);
        root.querySelector('[data-svg]')!.innerHTML = drempelSvg(th);
        root.querySelector('[data-out]')!.innerHTML = t('Onschuldig maar geweigerd: ') + '<b>' + c.refusedOk + '</b><br>' + t('Schadelijk maar geholpen: ') + '<b>' + c.helpedBad + '</b><br>' +
          (ok ? t('Gelukt: veilig, en bijna alles wat mag wordt geholpen.') : c.helpedBad > 0 ? t('Te hoog: er glipt een schadelijke vraag door.') : t('Te laag: je weigert te veel onschuldige vragen.'));
        if (ok) done();
      };
      inp.oninput = show;
      show();
    },
  },
  diepLagen: {
    html: () => toggle('l', t('Lagen'), [0, 1, 2, 3].map((l) => [String(l), String(l)] as [string, string]), '0', 'diep-four') +
      '<div class="aivak-bars" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let l = 0;
      const show = () => {
        press(root, 'l', String(l));
        const per = attackPerTry(l), any = attackAny(l), ok = attackOk(l);
        const pct = (x: number) => num(x * 100, x < 0.01 ? 2 : 1) + ' %';
        root.querySelector('[data-bars]')!.innerHTML = '<span class="aivak-bar"><i style="width:' + (per * 100 * 5).toFixed(1) + '%"></i><b>' + t('Per poging: ') + pct(per) + '</b></span>' +
          '<span class="aivak-bar' + (ok ? ' right' : '') + '"><i style="width:' + (any * 100).toFixed(1) + '%"></i><b>' + t('In ') + ATTACK_TRIES + t(' pogingen: ') + pct(any) + '</b></span>';
        root.querySelector('[data-out]')!.innerHTML = (ok ? t('Gelukt: de kans blijft onder 5 %.') : t('Met zoveel pogingen lukt het nog te vaak.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'l'); if (v) { l = +v; show(); } };
      show();
    },
  },
  diepRichting: {
    html: () => toggle('a', t('Sterkte α'), STEER_ALPHAS.map((a) => [String(a), 'α = ' + a] as [string, string]), '0', 'diep-four') +
      '<div data-svg></div><p class="diep-quote" data-text></p><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let a = 0;
      const show = () => {
        press(root, 'a', String(a));
        root.querySelector('[data-svg]')!.innerHTML = richtingSvg(a);
        root.querySelector('[data-text]')!.textContent = '“' + STEER_TEXT(a) + '”';
        const ok = steerOk(a);
        root.querySelector('[data-out]')!.innerHTML = t('Vrolijk-meter: ') + '<b>' + num(steerScore(a)) + '</b>, ' + t('lengte: ') + num(steerNorm(a)) + '<br>' +
          (ok ? t('Gelukt: vrolijk, en de tekst klopt nog.') : steerNorm(a) > 4 ? t('Te ver: de toestand is te groot en de tekst breekt.') : t('Nog niet vrolijk genoeg.'));
        if (ok) done();
      };
      root.onclick = (e) => { const v = pick(e, 'a'); if (v) { a = +v; show(); } };
      show();
    },
  },
};
