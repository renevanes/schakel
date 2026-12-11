/**
 * AI onder de motorkap: de proefjes van Zien, belonen en maken. Ze horen bij de kijklessen van het AI-pad (ai.ts);
 * de rekenregels staan in ai-core.ts en ai-nn.ts.
 */
import { ANIMALS, CONV_SIZE, DIGITS, FILTERS, FRUIT, FRUIT_MAX, FRUIT_NAMES, FRUIT_START, HOUSE, KINDS, MAZE, MODEL_SIZES, NOISE_STEPS, QUESTIONS, Q_START, SHAPES_8, TREE_START, convAt, denoise, digitGuess, digitNet, digitTeach, knn, knnDiffers, mazeShortest, modelBytes, modelSums, qEpisode, qPath, treeLeaves, treeScore, type Tree } from './ai-core';
import type { Net } from './ai-nn';
import { fmt, stepper } from './ai-motor';
import { bars } from './ai-taal';
import type { Words } from './content/pc-lessen';
import { icon } from './icons';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const chips = (key: string, labels: string[], cur: number, label: string): string => '<p class="ai-words" role="group" aria-label="' + label + '">' + labels.map((l, i) => '<button type="button" class="chip" data-' + key + '="' + i + '" aria-pressed="' + (i === cur) + '">' + l + '</button>').join('') + '</p>';

/** Grote getallen in woorden: 1,5 miljard. */
export const bigNumber = (n: number): string => (n >= 1e9 ? fmt(n / 1e9, 1) + ' ' + t('miljard') : n >= 1e6 ? fmt(n / 1e6, 1) + ' ' + t('miljoen') : n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL'));
export const bytesText = (b: number): string => (b >= 1e9 ? fmt(b / 1e9, 1) + ' GB' : b >= 1e6 ? fmt(b / 1e6, 1) + ' MB' : b >= 1e3 ? fmt(b / 1e3, 1) + ' kB' : b + ' bytes');
/** Hoe lang je erover doet met één som per seconde, dag en nacht. */
export const handTime = (s: number): string => (s < 120 ? Math.round(s) + ' ' + t('seconden') : s < 7200 ? Math.round(s / 60) + ' ' + t('minuten') : s < 172800 ? Math.round(s / 3600) + ' ' + t('uur') : s < 31557600 * 2 ? Math.round(s / 86400) + ' ' + t('dagen') : bigNumber(Math.round(s / 31557600)) + ' ' + t('jaar'));

export const ZIEN_WIDGETS: Record<string, Widget> = {
  buur: {
    html: () => '<div class="ai-knobs" data-knobs></div><div data-k></div><div data-plot></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let [x, y] = FRUIT_START, k = 1;
      const X = (v: number): number => 24 + v * 21, Y = (v: number): number => 146 - v * 17;
      const draw = (focus?: string) => {
        root.querySelector('[data-knobs]')!.innerHTML = '<label><span>' + t('Zwaar') + '</span>' + stepper('x', String(x), t('Zwaar')) + '</label><label><span>' + t('Langwerpig') + '</span>' + stepper('y', String(y), t('Langwerpig')) + '</label>';
        root.querySelector('[data-k]')!.innerHTML = chips('k', ['1 ' + t('buur'), '3 ' + t('buren'), '5 ' + t('buren')], [1, 3, 5].indexOf(k), t('Hoeveel buren tellen mee?'));
        const r = knn(x, y, k);
        root.querySelector('[data-plot]')!.innerHTML = '<svg class="ai-plot" viewBox="0 0 240 170" aria-hidden="true" focusable="false"><path d="M20 150H226M20 150V18" class="axis"/><text x="122" y="166" class="lbl">' + t('zwaar') + ' →</text><text x="56" y="12" class="lbl">↑ ' + t('langwerpig') + '</text>' +
          r.near.map((i) => '<path d="M' + X(x) + ' ' + Y(y) + 'L' + X(FRUIT[i].x) + ' ' + Y(FRUIT[i].y) + '" class="hop"/>').join('') +
          FRUIT.map((f) => '<circle cx="' + X(f.x) + '" cy="' + Y(f.y) + '" r="6" class="' + (f.c ? 'pear' : 'apple') + '"/>').join('') +
          '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="8" class="ball"/><text x="' + X(x) + '" y="' + (Y(y) + 3.5) + '" class="lbl">?</text></svg>' +
          '<p class="note"><span class="ai-key apple"></span> ' + w(FRUIT_NAMES[0]) + ' <span class="ai-key pear"></span> ' + w(FRUIT_NAMES[1]) + '</p>';
        const one = knn(x, y, 1).vote, five = knn(x, y, 5).vote;
        root.querySelector('[data-say]')!.innerHTML = '<b>' + (k === 1 ? t('1 buur zegt: ') : k + t(' buren zeggen: ')) + w(FRUIT_NAMES[r.vote]) + '.</b> ' +
          (knnDiffers(x, y) ? t('Hier zijn ze het oneens: 1 buur zegt ') + w(FRUIT_NAMES[one]) + t(', 5 buren zeggen ') + w(FRUIT_NAMES[five]) + t('. Die ene vreemde appel zit dichtbij.') : t('Zoek een plek waar 1 buur en 5 buren iets anders zeggen.'));
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
        if (knnDiffers(x, y)) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const key = b.dataset.up ?? b.dataset.dn, d = b.dataset.up ? 1 : -1;
        if (key === 'x') { x = Math.max(0, Math.min(FRUIT_MAX[0], x + d)); draw('[data-' + (d > 0 ? 'up' : 'dn') + '="x"]'); }
        else if (key === 'y') { y = Math.max(0, Math.min(FRUIT_MAX[1], y + d)); draw('[data-' + (d > 0 ? 'up' : 'dn') + '="y"]'); }
        else if (b.dataset.k) { k = [1, 3, 5][+b.dataset.k]; draw('[data-k="' + b.dataset.k + '"]'); }
      };
      draw();
    },
  },
  boom: {
    html: () => '<div class="ai-tree" data-sel></div><ul class="ai-leaves" data-leaves></ul><p class="pc-big" data-score role="status"></p>',
    mount: (root, done) => {
      const tree: Tree = [...TREE_START];
      const sel = (k: number, label: string) => '<label class="field"><span>' + label + '</span><select data-q="' + k + '">' + (k ? '<option value="-1"' + (tree[k] < 0 ? ' selected' : '') + '>' + t('Geen vraag meer') + '</option>' : '') + QUESTIONS.map((q, i) => '<option value="' + i + '"' + (tree[k] === i ? ' selected' : '') + '>' + w(q) + '</option>').join('') + '</select></label>';
      const draw = () => {
        root.querySelector('[data-sel]')!.innerHTML = sel(0, t('Eerste vraag')) + sel(1, t('Bij ja, daarna')) + sel(2, t('Bij nee, daarna'));
        root.querySelector('[data-leaves]')!.innerHTML = treeLeaves(tree).map((l) => '<li><b>' + [...l.path].map((c) => (c === 'j' ? t('ja') : t('nee'))).join(', ') + '</b>: ' + (l.ids.length ? l.ids.map((i) => '<span class="' + (ANIMALS[i].kind === l.says ? 'ok' : 'bad') + '">' + w(ANIMALS[i].w) + '</span>').join(' ') + ' → ' + w(KINDS[l.says]) : t('geen dieren')) + '</li>').join('');
        const s = treeScore(tree);
        root.querySelector('[data-score]')!.textContent = s + t(' van de ') + ANIMALS.length + t(' dieren goed.') + (s === ANIMALS.length ? ' ' + t('Je boom klopt voor alle dieren.') : '');
        if (s === ANIMALS.length) done();
      };
      root.onchange = (e) => { const s = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-q]'); if (s) { tree[+s.dataset.q!] = +s.value; draw(); root.querySelector<HTMLElement>('[data-q="' + s.dataset.q + '"]')?.focus(); } };
      draw();
    },
  },
  filter: {
    html: () => '<div data-f></div><div class="ai-pixrow"><div class="ai-img" data-img aria-hidden="true"></div><div><span class="ai-mini" data-kernel aria-hidden="true"></span></div><div class="ai-img out" data-out aria-hidden="true"></div></div><p data-calc role="status"></p><div class="row"><button type="button" class="btn primary" data-step>' + icon('step') + t('Schuif één stap') + '</button><button type="button" class="btn" data-all>' + icon('next') + t('Schuif tot het eind') + '</button></div><p data-say></p>',
    mount: (root, done) => {
      let f = 0;
      const pos = [0, 0], full = CONV_SIZE * CONV_SIZE;
      const draw = (focus?: string) => {
        const p = Math.min(pos[f], full - 1), r = Math.floor(p / CONV_SIZE), c = p % CONV_SIZE, k = FILTERS[f].k;
        root.querySelector('[data-f]')!.innerHTML = chips('f', FILTERS.map((x) => w(x.w)), f, t('Kies een filter'));
        root.querySelector('[data-img]')!.innerHTML = HOUSE.flatMap((row, i) => row.map((v, j) => '<i class="' + (v ? 'on' : '') + (pos[f] < full && i >= r && i < r + 3 && j >= c && j < c + 3 ? ' win' : '') + '"></i>')).join('');
        root.querySelector('[data-kernel]')!.innerHTML = k.flat().map((v) => '<i class="' + (v > 0 ? 'p' : v < 0 ? 'm' : 'z') + '">' + (v > 0 ? '+' : v < 0 ? '−' : '0') + '</i>').join('');
        root.querySelector('[data-out]')!.innerHTML = Array.from({ length: full }, (_, i) => { if (i >= pos[f]) return '<i></i>'; const v = convAt(HOUSE, k, Math.floor(i / CONV_SIZE), i % CONV_SIZE); return '<i class="' + (v > 0 ? 'pos' : v < 0 ? 'neg' : '') + '">' + fmt(v, 0) + '</i>'; }).join('');
        root.querySelector('[data-calc]')!.textContent = pos[f] >= full ? t('Klaar: het filter is over het hele plaatje geschoven.') : t('Rij ') + (r + 1) + t(', kolom ') + (c + 1) + ': ' + t('9 puntjes keer de gewichten, opgeteld = ') + fmt(convAt(HOUSE, k, r, c), 0) + '.';
        const both = pos.every((x) => x >= full);
        root.querySelector('[data-say]')!.textContent = both ? t('Beide filters zijn rond. Het ene ziet de muren, het andere het dak en de vloer.') : t('Felle vakjes rechts: daar vond het filter zijn rand.');
        root.querySelector<HTMLButtonElement>('[data-step]')!.disabled = pos[f] >= full;
        root.querySelector<HTMLButtonElement>('[data-all]')!.disabled = pos[f] >= full;
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
        if (both) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.f) { f = +b.dataset.f; draw('[data-f="' + f + '"]'); }
        else if ('step' in b.dataset) { pos[f]++; draw(pos[f] < full ? '[data-step]' : undefined); }
        else if ('all' in b.dataset) { pos[f] = full; draw(); }
      };
      draw();
    },
  },
  cijfers: {
    html: () => '<div class="ai-pixrow"><div class="ai-pix ai-draw" data-grid role="group" aria-label="' + t('Tekenvel van 5 bij 5 puntjes') + '"></div><div class="ai-guess" data-guess></div></div><div class="row"><button type="button" class="btn" data-clear>' + icon('undo') + t('Maak leeg') + '</button><label class="field"><span>' + t('Dit is een') + '</span><select data-label>' + DIGITS.map((_, i) => '<option value="' + i + '">' + i + '</option>').join('') + '</select></label><button type="button" class="btn primary" data-teach>' + icon('again') + t('Leer bij') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const grid = [...DIGITS[3]];
      let net: Net | null = null;
      const say = (s: string) => { root.querySelector('[data-say]')!.textContent = s; };
      const draw = (focus?: number) => {
        root.querySelector('[data-grid]')!.innerHTML = grid.map((v, i) => '<button type="button" class="ai-dot' + (v ? ' on' : '') + '" data-px="' + i + '" aria-pressed="' + (v === 1) + '" aria-label="' + t('Puntje ') + (i + 1) + '"></button>').join('');
        if (net) {
          const g = digitGuess(net, grid);
          root.querySelector('[data-guess]')!.innerHTML = '<p class="pc-big">' + t('Het netwerk denkt: ') + '<b>' + g.best + '</b></p>' + bars(g.p.map((p, i) => [String(i), p] as [string, number]), g.best);
        } else root.querySelector('[data-guess]')!.innerHTML = '<p class="pc-big">' + t('Het netwerk oefent …') + '</p>';
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-px="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b || !net) return;
        if (b.dataset.px) { const i = +b.dataset.px; grid[i] = 1 - grid[i]; draw(i); }
        else if ('clear' in b.dataset) { grid.fill(0); draw(); say(''); }
        else if ('teach' in b.dataset) {
          const k = +root.querySelector<HTMLSelectElement>('[data-label]')!.value;
          net = digitTeach(net, [...grid], k);
          draw();
          const right = digitGuess(net, grid).best === k;
          say(right ? t('Geleerd: nu herkent het jouw tekening als ') + k + '.' : t('Nog niet. Druk nog een keer op Leer bij.'));
          if (right) done();
        }
      };
      draw();
      setTimeout(() => { net = digitNet(); draw(); say(t('Klaar met oefenen op 50 voorbeelden. Teken een cijfer.')); }, 30);
    },
  },
  beloning: {
    html: () => '<div class="ai-maze" data-maze aria-hidden="true"></div><div class="row"><button type="button" class="btn primary" data-one>' + icon('step') + t('Probeer 1 keer') + '</button><button type="button" class="btn" data-many>' + icon('next') + t('Probeer 20 keer') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let st = Q_START();
      const shortest = mazeShortest(), flat = MAZE.join(''), arrows = ['↑', '→', '↓', '←'];
      const draw = () => {
        const path = qPath(st.q), there = flat[path[path.length - 1]] === 'B';
        root.querySelector('[data-maze]')!.innerHTML = [...flat].map((ch, i) => {
          const q = st.q[i], best = q.indexOf(Math.max(...q)), known = q.some((v) => v !== 0);
          return '<i class="' + (ch === '#' ? 'wall' : '') + (path.includes(i) && st.episodes ? ' path' : '') + '">' + (ch === 'S' ? t('start') : ch === 'B' ? icon('power') : ch === '#' || !known ? '' : arrows[best]) + '</i>';
        }).join('');
        const win = there && path.length - 1 === shortest;
        root.querySelector('[data-say]')!.textContent = !st.episodes ? t('Het robotje weet nog niets. Laat het proberen.') : t('Na ') + st.episodes + t(' pogingen. Laatste poging: ') + st.lastSteps + t(' stappen. ') + (there ? t('Beste weg volgens de tabel: ') + (path.length - 1) + t(' stappen') + (win ? t(', de kortste weg!') : '.') : t('De tabel kent de weg nog niet.'));
        if (win) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('one' in b.dataset) st = qEpisode(st);
        else if ('many' in b.dataset) for (let i = 0; i < 20; i++) st = qEpisode(st);
        else if ('restart' in b.dataset) st = Q_START();
        draw();
      };
      draw();
    },
  },
  ruis: {
    html: () => '<div data-shape></div><label class="field pc-range"><span>' + t('Stap') + ': <b data-sv></b></span><input type="range" min="0" max="' + NOISE_STEPS + '" step="1" value="0" data-step></label><div class="ai-img big" data-img aria-hidden="true"></div><div class="row"><button type="button" class="btn" data-new>' + icon('again') + t('Nieuwe ruis') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-step]')!;
      let shape = 0, seed = 1;
      const made = new Set<number>();
      const draw = (focus?: string) => {
        const k = +input.value, img = denoise(shape, k, seed);
        root.querySelector('[data-shape]')!.innerHTML = chips('s', SHAPES_8.map((s) => w(s.w)), shape, t('Kies wat je wilt maken'));
        root.querySelector('[data-sv]')!.textContent = k + ' / ' + NOISE_STEPS;
        root.querySelector('[data-img]')!.innerHTML = img.flat().map((v) => '<i style="opacity:' + (0.15 + 0.85 * v).toFixed(2) + '" class="on"></i>').join('');
        if (k === NOISE_STEPS) made.add(shape);
        root.querySelector('[data-say]')!.textContent = k === 0 ? t('Alleen ruis. Schuif om stap voor stap ruis weg te halen.') : k === NOISE_STEPS ? t('Klaar: een ') + w(SHAPES_8[shape].w) + '.' + (made.size >= 2 ? ' ' + t('Zelfde ruis, ander doel, ander plaatje.') : ' ' + t('Maak nu ook iets anders.')) : t('Nog ') + Math.round((1 - k / NOISE_STEPS) * 100) + t('% ruis.');
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
        if (made.size >= 2) done();
      };
      input.oninput = () => draw();
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.s) { shape = +b.dataset.s; input.value = '0'; draw('[data-s="' + shape + '"]'); }
        else if ('new' in b.dataset) { seed++; input.value = '0'; draw(); }
      };
      draw();
    },
  },
  grootte: {
    html: () => '<div data-models></div><dl class="ai-facts" data-facts></dl><div data-bar></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let cur = 0;
      const seen = new Set<number>([0]), maxLog = Math.log10(MODEL_SIZES[MODEL_SIZES.length - 1].params);
      const draw = (focus = false) => {
        const m = MODEL_SIZES[cur];
        root.querySelector('[data-models]')!.innerHTML = chips('m', MODEL_SIZES.map((x) => w(x.w)), cur, t('Kies een model'));
        root.querySelector('[data-facts]')!.innerHTML = '<dt>' + t('Gewichten') + '</dt><dd>' + bigNumber(m.params) + '</dd><dt>' + t('Opslag') + '</dt><dd>' + bytesText(modelBytes(m.params)) + '</dd><dt>' + t('Sommen per woord') + '</dt><dd>' + bigNumber(modelSums(m.params)) + '</dd><dt>' + t('Met de hand, één som per seconde') + '</dt><dd>' + handTime(modelSums(m.params)) + '</dd>';
        root.querySelector('[data-bar]')!.innerHTML = bars(MODEL_SIZES.map((x) => [w(x.w).split(',')[0], Math.log10(x.params) / maxLog] as [string, number]), cur).replace(/<em>\d+%<\/em>/g, '<em></em>');
        root.querySelector('[data-say]')!.textContent = seen.size === MODEL_SIZES.length ? t('Elke stap in de balk is tien keer zo groot. Zo groot zijn taalmodellen echt.') : t('Bekijk alle modellen. De balk telt in stappen van keer tien.');
        if (focus) root.querySelector<HTMLElement>('[data-m="' + cur + '"]')?.focus();
        if (seen.size === MODEL_SIZES.length) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-m]'); if (b) { cur = +b.dataset.m!; seen.add(cur); draw(true); } };
      draw();
    },
  },
};
