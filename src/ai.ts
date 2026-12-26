/**
 * Hoe AI werkt: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten staan in content/ai-lessen.ts, de rekenregels in ai-core.ts.
 */
import { AI_BOUW_CHAPTER, AI_BOUW_LESSONS, AI_GEBRUIK_CHAPTER, AI_GEBRUIK_LESSONS, AI_WERELD_CHAPTER, AI_WERELD_LESSONS, AI_WERK_CHAPTER, AI_WERK_LESSONS, AI_CHAPTER, AI_FIRST, AI_MAIN_LESSONS, AI_TECH_CHAPTER, AI_TECH_LESSONS, SOFTWARE_CHAPTER, SOFTWARE_CHAPTER_ID, SOFTWARE_LESSONS } from './content/ai-lessen';
import { AI_GEBRUIK_PROEVEN } from './content/ai-gebruik-proeven';
import { AI_WERELD_PROEVEN } from './content/ai-wereld-proeven';
import { AI_ONTSTAAN_PROEVEN } from './content/ai-ontstaan-proeven';
import { AI_DOORBRAAK_PROEVEN } from './content/ai-doorbraak-proeven';
import { AI_WERK_PROEVEN } from './content/ai-werk-proeven';
import { AI_BOUW_PROEVEN } from './content/ai-bouw-proeven';
import { AI_MEER_PROEVEN } from './content/ai-meer-proeven';
import { proefSpel } from './proef-spel';
import type { Words } from './content/pc-lessen';
import { BIKE, CHATBOT_START, CHATBOT_STEPS, CORPUS, FIT_TEST, FIT_TRAIN, INPUTS2, INPUTS3, LAYER_MAX, LAYER_MIN, LAYER_START, PIXEL_THRESHOLD, RULE_OR_LEARNED, SHAPES, WORLD_CASES, WORLD_ISSUES, bestRound, isXor, layerNet, pixelFires, pixelSum, pixelWeights, xor, type Shape, LEARN_START, MUSIC_WAIT, SORT_TASKS, bestQuantum, bigrams, compile, firstWords, fires, followers, learnStep, learnedRight, majority, neuronSum, osStats, runLines, schedule, type Bin, type Op, type Task } from './ai-core';
import { digitCard } from './ai-start';
import { CODES } from './cpu8';
import { icon } from './icons';
import { lang, t } from './i18n';
import { MOTOR_WIDGETS } from './ai-motor';
import { TAAL_WIDGETS } from './ai-taal';
import { STAP_WIDGETS } from './ai-stap';
import { AI_VAK_WIDGETS } from './ai-vak';
import { AI_DIEP_BEELD_WIDGETS, AI_DIEP_SPEL_WIDGETS, AI_DIEP_VEILIG_WIDGETS, AI_DIEP_WIDGETS } from './ai-diep';
import { ZIEN_WIDGETS } from './ai-zien';
import { EIND_WIDGETS, importProject } from './ai-eind';
import { FIETS_WIDGETS } from './ai-fiets';
import { GROEI_WIDGETS } from './ai-groei';
import { GEWICHT_WIDGETS } from './ai-gewicht';
import { SCORE_WIDGETS } from './ai-score';
import { VORM_WIDGETS } from './ai-vorm';
import { SOFTWARE_WIDGETS } from './ai-software';
import { OS_WIDGETS } from './os';
import { AI_PRAKTIJK_WIDGETS } from './ai-praktijk';
import { AI_DENKEN_WIDGETS } from './ai-denken';
import { AI_DATA_WIDGETS } from './ai-data';
import { OMJEHEEN_WIDGETS, VERHAAL_AI_WIDGETS } from './ai-verhaal';
import { matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { TOEZICHT_TAKEN } from './content/ai-mens-toezicht';
import { DELEN_KEUZES, DELEN_TEKSTEN } from './content/ai-chatbot-gegevens';
import { CHATBOT_KETEN_STAPPEN, CHATBOT_KETEN_START } from './content/keten-lessen';
import { NEPSTEM_TEKENS } from './content/ai-nepstem';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import './ai.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const opName = (code: number, arg: number): string => t(CODES[code]) + ([1, 2, 3, 4, 6, 7].includes(code) ? ' ' + t('plek') + ' ' + arg : '');
const stepper = (key: string, v: number, label: string): string => '<span class="stepper" role="group" aria-label="' + label + '"><button type="button" data-dn="' + key + '" aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b>' + v + '</b><button type="button" data-up="' + key + '" aria-label="' + t('Meer') + '">' + icon('plus') + '</button></span>';
const TASK_NAMES = (): Record<Task, string> => ({ muziek: t('Muziek'), browser: t('Browser'), download: t('Download'), wissel: t('Wissel') });

const WIDGETS: Record<string, Widget> = {
  ...OS_WIDGETS,
  ...AI_PRAKTIJK_WIDGETS,
  ...AI_DENKEN_WIDGETS,
  ...AI_DATA_WIDGETS,
  ...MOTOR_WIDGETS,
  ...TAAL_WIDGETS,
  ...STAP_WIDGETS,
  ...AI_VAK_WIDGETS,
  ...AI_DIEP_WIDGETS,
  ...AI_DIEP_SPEL_WIDGETS,
  ...AI_DIEP_BEELD_WIDGETS,
  ...AI_DIEP_VEILIG_WIDGETS,
  ...ZIEN_WIDGETS,
  ...EIND_WIDGETS,
  ...FIETS_WIDGETS,
  ...GROEI_WIDGETS,
  ...VORM_WIDGETS,
  ...GEWICHT_WIDGETS,
  ...SCORE_WIDGETS,
  ...VERHAAL_AI_WIDGETS,
  ...OMJEHEEN_WIDGETS,
  ...SOFTWARE_WIDGETS,
  cijferstart: digitCard,
  compile: {
    html: () => '<div class="ai-sum" data-sum></div><ol class="ai-prog" data-prog></ol><p class="pc-big" data-out></p>',
    mount: (root, done) => {
      const nums = [30, 12, 5], ops: Op[] = ['+', '-'];
      const draw = (focus?: string) => {
        root.querySelector('[data-sum]')!.innerHTML = '<code>' + t('toon') + '</code> ' + nums.map((n, i) => (i ? '<button type="button" class="chip ai-op" data-op="' + (i - 1) + '" aria-label="' + t('Wissel plus en min') + '">' + (ops[i - 1] === '+' ? '+' : '−') + '</button>' : '') + stepper('n' + i, n, t('Getal ') + (i + 1))).join('');
        const lines = compile(nums, ops), r = runLines(lines);
        root.querySelector('[data-prog]')!.innerHTML = lines.map((l) => '<li><span class="n">' + l.place + '</span><span>' + (l.data ? t('Getal') + ' ' + l.value : opName(l.code, l.arg)) + '</span><b>' + l.value + '</b></li>').join('');
        root.querySelector('[data-out]')!.innerHTML = t('De computer van Schakel laat zien: ') + '<b>' + r.out + '</b>';
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (r.out === 42 && nums.every((n) => n > 0)) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const d = b.dataset;
        if (d.op) { ops[+d.op] = ops[+d.op] === '+' ? '-' : '+'; draw('op="' + d.op + '"'); }
        else if (d.up || d.dn) { const i = +(d.up ?? d.dn)!.slice(1); nums[i] = Math.max(0, Math.min(99, nums[i] + (d.up ? 1 : -1))); draw((d.up ? 'up' : 'dn') + '="n' + i + '"'); }
      };
      draw();
    },
  },
  os: {
    html: () => '<label class="field pc-range"><span>' + t('Tikken per beurt') + ': <b data-q></b></span><input type="range" min="1" max="6" step="1" value="4" data-quantum></label>' +
      '<div class="ai-line" data-line aria-hidden="true"></div><p class="ai-legend">' + (['muziek', 'browser', 'download', 'wissel'] as Task[]).map((k) => '<span><i class="t-' + k + '"></i>' + TASK_NAMES()[k] + '</span>').join('') + '</p><p data-os-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-quantum]')!, best = bestQuantum();
      const show = () => {
        const q = +input.value, line = schedule(q), s = osStats(line), names = TASK_NAMES();
        root.querySelector('[data-q]')!.textContent = String(q);
        root.querySelector('[data-line]')!.innerHTML = line.map((x) => '<i class="t-' + x + '" title="' + names[x] + '"></i>').join('');
        root.querySelector('[data-os-say]')!.innerHTML = (s.wait > MUSIC_WAIT ? '<b class="bad">' + t('De muziek hapert') + '</b>: ' + t('hij wacht ') + s.wait + t(' tikken.') : '<b class="ok">' + t('De muziek loopt door') + '</b>: ' + t('hij wacht hooguit ') + s.wait + t(' tikken.')) +
          ' ' + s.switches + t(' wissels; ') + Math.round(s.useful * 100) + t('% van de tikken is nuttig werk.');
        if (q === best) done();
      };
      input.oninput = show; show();
    },
  },
  neuron: {
    html: () => '<div class="ai-knobs" data-knobs></div><table class="ai-table" data-table></table><p data-neuron-say role="status"></p>',
    mount: (root, done) => {
      const wt = [1, 1, 1], th = { v: 3 };
      const draw = (focus?: string) => {
        root.querySelector('[data-knobs]')!.innerHTML = wt.map((v, i) => '<label><span>' + t('Gewicht ') + 'ABC'[i] + '</span>' + stepper('w' + i, v, t('Gewicht ') + 'ABC'[i]) + '</label>').join('') + '<label><span>' + t('Drempel') + '</span>' + stepper('th', th.v, t('Drempel')) + '</label>';
        let right = 0;
        root.querySelector('[data-table]')!.innerHTML = '<thead><tr><th>A</th><th>B</th><th>C</th><th>' + t('Som') + '</th><th>' + t('Neuron') + '</th><th>' + t('Doel') + '</th></tr></thead><tbody>' + INPUTS3.map((x) => {
          const yes = fires(x, wt, th.v), want = majority(x), ok = yes === want;
          if (ok) right++;
          return '<tr class="' + (ok ? 'ok' : 'bad') + '"><td>' + x.join('</td><td>') + '</td><td>' + neuronSum(x, wt) + '</td><td>' + (yes ? t('ja') : t('nee')) + '</td><td>' + (want ? t('ja') : t('nee')) + ' ' + (ok ? '✓' : '✗') + '</td></tr>';
        }).join('') + '</tbody>';
        root.querySelector('[data-neuron-say]')!.textContent = right + t(' van 8 standen kloppen.');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (right === 8) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b || !(b.dataset.up || b.dataset.dn)) return;
        const key = (b.dataset.up ?? b.dataset.dn)!, d = b.dataset.up ? 1 : -1;
        if (key === 'th') th.v = Math.max(0, Math.min(6, th.v + d)); else { const i = +key.slice(1); wt[i] = Math.max(-2, Math.min(3, wt[i] + d)); }
        draw((b.dataset.up ? 'up' : 'dn') + '="' + key + '"');
      };
      draw();
    },
  },
  regels: twoWayWidget(RULE_OR_LEARNED, ['list', () => t('Regels van een mens')], ['bulb', () => t('Geleerd uit voorbeelden')], () => t('Alles goed. Bij machinaal leren vindt een model patronen in voorbeelden.')),
  lagen: {
    html: () => '<div class="ai-knobs" data-knobs></div><table class="ai-table" data-table></table><p data-lagen-say role="status"></p>',
    mount: (root, done) => {
      const th = [...LAYER_START];
      const names = () => [t('Drempel neuron 1'), t('Drempel neuron 2'), t('Drempel uitgang')];
      const draw = (focus?: string) => {
        root.querySelector('[data-knobs]')!.innerHTML = names().map((n, i) => '<label><span>' + n + '</span>' + stepper('t' + i, th[i], n) + '</label>').join('');
        const yn = (b: boolean) => (b ? t('ja') : t('nee'));
        root.querySelector('[data-table]')!.innerHTML = '<thead><tr><th>A</th><th>B</th><th>' + t('Neuron 1') + '</th><th>' + t('Neuron 2') + '</th><th>' + t('Uitgang') + '</th><th>' + t('ANDERS') + '</th></tr></thead><tbody>' +
          INPUTS2.map((x) => { const r = layerNet(x, th), ok = r.out === xor(x); return '<tr class="' + (ok ? 'ok' : 'bad') + '"><td>' + x[0] + '</td><td>' + x[1] + '</td><td>' + yn(r.a) + '</td><td>' + yn(r.b) + '</td><td>' + yn(r.out) + '</td><td>' + yn(xor(x)) + ' ' + (ok ? '✓' : '✗') + '</td></tr>'; }).join('') + '</tbody>';
        const good = isXor(th);
        root.querySelector('[data-lagen-say]')!.textContent = good ? t('Gelukt: neuron 1 is een OF, neuron 2 een NEN, en de uitgang een EN. Samen een ANDERS.') : t('Neuron 1 telt A + B, neuron 2 telt −A − B. Welk neuron moet OF worden, en welk NEN?');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (good) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b || !(b.dataset.up || b.dataset.dn)) return;
        const i = +(b.dataset.up ?? b.dataset.dn)!.slice(1);
        th[i] = Math.max(LAYER_MIN, Math.min(LAYER_MAX, th[i] + (b.dataset.up ? 1 : -1)));
        draw((b.dataset.up ? 'up' : 'dn') + '="t' + i + '"');
      };
      draw();
    },
  },
  pixels: {
    html: () => '<div class="ai-pixrow"><div class="ai-pix" data-grid role="group" aria-label="' + t('Raster van 3 bij 3 puntjes') + '"></div><ul class="ai-finders" data-finders></ul></div><div class="row"><button type="button" class="btn" data-clear>' + icon('undo') + t('Maak leeg') + '</button></div><p data-pix-say role="status"></p>',
    mount: (root, done) => {
      const grid = Array(9).fill(0) as number[], seen = new Set<Shape>();
      const label: Record<Shape, () => string> = { staand: () => t('Staande streep'), liggend: () => t('Liggende streep'), schuin: () => t('Schuine streep') };
      const draw = (focus?: number) => {
        root.querySelector('[data-grid]')!.innerHTML = grid.map((v, i) => '<button type="button" class="ai-dot' + (v ? ' on' : '') + '" data-px="' + i + '" aria-pressed="' + (v === 1) + '" aria-label="' + t('Puntje ') + (i + 1) + '"></button>').join('');
        for (const s of SHAPES) if (pixelFires(grid, s)) seen.add(s);
        root.querySelector('[data-finders]')!.innerHTML = SHAPES.map((s) => {
          const sum = pixelSum(grid, s), yes = pixelFires(grid, s);
          return '<li class="' + (yes ? 'ok' : '') + '"><span class="ai-mini" aria-hidden="true">' + pixelWeights(s).map((wt) => '<i class="' + (wt > 0 ? 'p' : 'm') + '">' + (wt > 0 ? '+' : '−') + '</i>').join('') + '</span><span><b>' + label[s]() + '</b><br>' + t('som') + ' ' + sum + ' · ' + (yes ? t('ja') : t('nee')) + (seen.has(s) ? ' ✓' : '') + '</span></li>';
        }).join('');
        root.querySelector('[data-pix-say]')!.textContent = seen.size === SHAPES.length ? t('Alle drie gevonden. Zo zoekt de eerste laag van een beeldherkenner naar streepjes.') : seen.size + t(' van 3 neuronen zeiden al een keer ja.');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-px="' + focus + '"]')?.focus();
        if (seen.size === SHAPES.length) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.px) { const i = +b.dataset.px; grid[i] = 1 - grid[i]; draw(i); }
        else if ('clear' in b.dataset) { grid.fill(0); draw(); }
      };
      draw();
    },
  },
  toetsen: {
    html: () => '<label class="field pc-range"><span>' + t('Oefenrondes') + ': <b data-r></b></span><input type="range" min="1" max="' + FIT_TRAIN.length + '" step="1" value="1" data-round></label>' +
      '<div class="ai-fit" data-fit aria-hidden="true"></div><p class="ai-legend"><span><i class="t-oefen"></i>' + t('Oefenfoto’s') + '</span><span><i class="t-toets"></i>' + t('Nieuwe toetsfoto’s') + '</span></p><p data-fit-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-round]')!, best = bestRound();
      const show = () => {
        const r = +input.value;
        root.querySelector('[data-r]')!.textContent = String(r);
        root.querySelector('[data-fit]')!.innerHTML = FIT_TRAIN.map((a, i) => '<span class="' + (i + 1 === r ? 'cur' : '') + '"><i class="t-oefen" style="height:' + a + '%"></i><i class="t-toets" style="height:' + FIT_TEST[i] + '%"></i></span>').join('');
        const a = FIT_TRAIN[r - 1], b = FIT_TEST[r - 1];
        root.querySelector('[data-fit-say]')!.textContent = t('Oefenfoto’s ') + a + t('% goed, nieuwe foto’s ') + b + '%. ' +
          (r === best ? t('Hier is het netwerk het best op nieuwe foto’s. Stop hier met oefenen.') : r < best ? t('Het netwerk wordt nog beter. Oefen verder.') : t('De oefenscore stijgt, maar op nieuwe foto’s gaat het slechter: overleren.'));
        if (r === best) done();
      };
      input.oninput = show;
      show();
    },
  },
  learn: {
    html: () => '<p class="pc-big" data-weights></p><table class="ai-table" data-table></table><div class="row"><button type="button" class="btn primary" data-step>' + icon('step') + t('Leer één voorbeeld') + '</button><button type="button" class="btn" data-round>' + icon('next') + t('Leer een hele ronde') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-learn-say role="status"></p>',
    mount: (root, done) => {
      let l = LEARN_START, last = -1;
      const yn = (b: boolean) => (b ? t('ja') : t('nee'));
      const draw = () => {
        root.querySelector('[data-weights]')!.innerHTML = t('Gewichten') + ': ' + t('zon') + ' <b>' + l.w[0] + '</b>, ' + t('warm') + ' <b>' + l.w[1] + '</b>, ' + t('regen') + ' <b>' + l.w[2] + '</b> · ' + t('drempel') + ' <b>' + l.threshold + '</b>';
        const ok = learnedRight(l);
        root.querySelector('[data-table]')!.innerHTML = '<thead><tr><th>' + t('zon') + '</th><th>' + t('warm') + '</th><th>' + t('regen') + '</th><th>' + t('Gok') + '</th><th>' + t('Fietsen?') + '</th></tr></thead><tbody>' +
          BIKE.map((ex, i) => '<tr class="' + (ok[i] ? 'ok' : 'bad') + (i === last ? ' cur' : '') + '"><td>' + ex.x.join('</td><td>') + '</td><td>' + yn(fires(ex.x, l.w, l.threshold)) + '</td><td>' + yn(ex.yes) + ' ' + (ok[i] ? '✓' : '✗') + '</td></tr>').join('') + '</tbody>';
        const n = ok.filter(Boolean).length;
        root.querySelector('[data-learn-say]')!.textContent = n + t(' van 7 voorbeelden kloppen') + (l.steps ? t(', na ') + l.steps + t(' stapjes leren.') : '.');
        if (n === 7) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('step' in b.dataset) { last = l.next; l = learnStep(l); }
        else if ('round' in b.dataset) for (let k = 0; k < BIKE.length; k++) { last = l.next; l = learnStep(l); }
        else if ('restart' in b.dataset) { l = LEARN_START; last = -1; }
        draw();
      };
      draw();
    },
  },
  words: {
    html: () => '<label class="field"><span>' + t('Eerste woord') + '</span><select data-first></select></label><p class="pc-big ai-sentence" data-sentence aria-live="polite"></p><div class="row" data-next></div>' +
      '<div class="row"><button type="button" class="btn primary" data-pick>' + icon('next') + t('Laat het model kiezen') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p class="note" data-words-say></p>',
    mount: (root, done) => {
      const lines = CORPUS.map(w), model = bigrams(lines), firsts = firstWords(lines), select = root.querySelector<HTMLSelectElement>('[data-first]')!;
      select.innerHTML = firsts.map((x) => '<option>' + x + '</option>').join('');
      let words = [firsts[0]];
      const ended = () => words[words.length - 1] === '.' || words.length >= 14;
      const draw = () => {
        root.querySelector('[data-sentence]')!.textContent = words.join(' ').replace(' .', '.');
        const f = ended() ? [] : followers(model, words[words.length - 1]), total = f.reduce((s, [, n]) => s + n, 0);
        root.querySelector('[data-next]')!.innerHTML = f.map(([x, n]) => '<button type="button" class="chip" data-word="' + x + '">' + (x === '.' ? t('punt') : x) + ' <small>' + Math.round((n / total) * 100) + '%</small></button>').join('');
        root.querySelector<HTMLButtonElement>('[data-pick]')!.disabled = ended();
        const count = words.filter((x) => x !== '.').length;
        root.querySelector('[data-words-say]')!.textContent = ended() ? count + t(' woorden. Het model las nooit wat waar is, alleen wat vaak na elkaar komt.') : t('Kies zelf een woord, of laat het model het vaakste woord kiezen.');
        if (ended() && count >= 6) done();
      };
      select.onchange = () => { words = [select.value]; draw(); };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.word) words.push(b.dataset.word);
        else if ('pick' in b.dataset && !ended()) words.push(followers(model, words[words.length - 1])[0]?.[0] ?? '.');
        else if ('restart' in b.dataset) words = [select.value];
        draw();
      };
      draw();
    },
  },
  chatbot: orderWidget(CHATBOT_STEPS, CHATBOT_START, () => t('Goed zo. Eerst taal leren uit tekst, dan leren van mensen, dan testen.')),
  wereld: matchWidget(WORLD_CASES, () => WORLD_ISSUES.map(w)),
  toezicht: twoWayWidget(TOEZICHT_TAKEN, ['star', () => t('AI mag het')], ['user', () => t('Mens beslist')], () => t('Alles goed. Hoe groter de gevolgen, hoe meer een mens beslist.')),
  chatbotdelen: matchWidget(DELEN_TEKSTEN, () => DELEN_KEUZES.map(w)),
  nepstem: twoWayWidget(NEPSTEM_TEKENS, ['check', () => t('Helpt nagaan')], ['x', () => t('Bewijst niets')], () => t('Alles goed. Ga het na via een weg die jij kiest, niet via de stem of het nummer.')),
  sort: {
    html: () => '<ul class="ai-sort" data-sort></ul><div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><p data-sort-say role="status"></p>',
    mount: (root, done) => {
      const pick: (Bin | undefined)[] = SORT_TASKS.map(() => undefined);
      let marked = false;
      const bins = (): [Bin, string, string][] => [['ai', 'star', t('AI doet het')], ['check', 'search', t('Controleer')], ['niet', 'lock', t('Niet delen')]];
      const draw = (focus?: string) => {
        root.querySelector('[data-sort]')!.innerHTML = SORT_TASKS.map((task, i) => '<li class="' + (marked && pick[i] ? (pick[i] === task.bin ? 'ok' : 'bad') : '') + '"><span>' + w(task.what) + '</span><span class="ai-bins" role="group" aria-label="' + w(task.what) + '">' +
          bins().map(([b, ic, label]) => '<button type="button" class="chip" data-bin="' + i + ':' + b + '" aria-pressed="' + (pick[i] === b) + '">' + icon(ic) + label + '</button>').join('') + '</span></li>').join('');
        if (focus) root.querySelector<HTMLElement>('[data-bin="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.bin) { const [i, bin] = b.dataset.bin.split(':'); pick[+i] = bin as Bin; marked = false; root.querySelector('[data-sort-say]')!.textContent = ''; draw(b.dataset.bin); }
        else if ('check' in b.dataset) {
          marked = true; draw();
          const right = SORT_TASKS.filter((x, i) => pick[i] === x.bin).length;
          root.querySelector('[data-sort-say]')!.textContent = right === SORT_TASKS.length ? t('Alles goed. AI helpt, jij blijft opletten.') : right + t(' van ') + SORT_TASKS.length + t(' goed. Kijk nog eens naar de rode.');
          if (right === SORT_TASKS.length) done();
        }
      };
      draw();
    },
  },
  ketenchatbot: orderWidget(CHATBOT_KETEN_STAPPEN, CHATBOT_KETEN_START, () => t('Goed: van typen en datacenter tot jouw eigen controle als laatste schakel.')),
};

const AI_SET: KijkSet = {
  lessons: AI_MAIN_LESSONS, chapter: AI_CHAPTER, home: '#pad-ai', tryFirst: AI_FIRST,
  widgets: { ...WIDGETS, ...Object.fromEntries(Object.entries(AI_MEER_PROEVEN).map(([k, p]) => [k, proefSpel(p)])) },
  cover: () => '',
  end: t('Je hebt de kern gedaan. Vergelijk je model met nieuwe tekeningen of kies een hoofdstuk bij Verdieping.'),
};
const AI_TECH_SET: KijkSet = { ...AI_SET, lessons: AI_TECH_LESSONS, chapter: AI_TECH_CHAPTER, home: '#pad-ai-binnen', tryFirst: undefined,
  end: t('Je hebt AI van binnen bekeken. Kies een ander hoofdstuk of ga verder met AI bouwen en inzetten.') };
const AI_BOUW_SET: KijkSet = { ...AI_SET, lessons: AI_BOUW_LESSONS, chapter: AI_BOUW_CHAPTER, home: '#pad-ai-bouwen', tryFirst: undefined,
  widgets: { ...AI_SET.widgets, ...Object.fromEntries(Object.entries(AI_BOUW_PROEVEN).map(([k, p]) => [k, proefSpel(p)])) },
  end: t('Je weet nu hoe AI gebouwd, gemeten en ingezet wordt. Kies een ander hoofdstuk of kijk in AI van binnen.') };
const AI_GEBRUIK_SET: KijkSet = { ...AI_SET, lessons: AI_GEBRUIK_LESSONS, chapter: AI_GEBRUIK_CHAPTER, home: '#pad-ai-gebruiken', tryFirst: undefined,
  widgets: Object.fromEntries(Object.entries(AI_GEBRUIK_PROEVEN).map(([k, p]) => [k, proefSpel(p)])),
  end: t('Je weet nu hoe je AI duidelijk vraagt, nakijkt en veilig gebruikt. Kies een ander hoofdstuk of kijk in Hoe AI werkt hoe het van binnen werkt.') };
const AI_WERELD_SET: KijkSet = { ...AI_SET, lessons: AI_WERELD_LESSONS, chapter: AI_WERELD_CHAPTER, home: '#pad-ai-wereld', tryFirst: undefined,
  widgets: Object.fromEntries(Object.entries({ ...AI_WERELD_PROEVEN, ...AI_ONTSTAAN_PROEVEN, ...AI_DOORBRAAK_PROEVEN }).map(([k, p]) => [k, proefSpel(p)])),
  end: t('Je weet nu wat AI met eerlijkheid, werk, de aarde en de macht doet. Kies een ander hoofdstuk of kijk in AI goed gebruiken hoe je het zelf slim inzet.') };
const AI_WERK_SET: KijkSet = { ...AI_SET, lessons: AI_WERK_LESSONS, chapter: AI_WERK_CHAPTER, home: '#pad-ai-werk', tryFirst: undefined,
  widgets: Object.fromEntries(Object.entries(AI_WERK_PROEVEN).map(([k, p]) => [k, proefSpel(p)])),
  end: t('Je weet nu hoe je AI op je werk slim, veilig en samen inzet. Kies een ander hoofdstuk of kijk in AI goed gebruiken hoe je beter vraagt en nakijkt.') };
const SOFTWARE_SET: KijkSet = { ...AI_SET, lessons: SOFTWARE_LESSONS, chapter: SOFTWARE_CHAPTER,
  home: '#hoofdstuk-' + SOFTWARE_CHAPTER_ID, tryFirst: undefined, end: t('Je weet nu hoe een programma vertaald wordt, hoe apps de processor en het geheugen delen en hoe een spel een wereld tekent.') };

/** Een AI-les openen. Een gedeeld eindproject (#ai-eindproject-deel-…) wordt eerst overgenomen. */
export function renderAiLesson(slug: string): void {
  const shared = slug.match(/^(ai-eindproject)-deel-(.+)$/);
  if (shared) { importProject(shared[2]); history.replaceState(null, '', '#' + shared[1]); slug = shared[1]; }
  const set = SOFTWARE_LESSONS.some((l) => l.slug === slug) ? SOFTWARE_SET : AI_TECH_LESSONS.some((l) => l.slug === slug) ? AI_TECH_SET : AI_BOUW_LESSONS.some((l) => l.slug === slug) ? AI_BOUW_SET : AI_GEBRUIK_LESSONS.some((l) => l.slug === slug) ? AI_GEBRUIK_SET : AI_WERELD_LESSONS.some((l) => l.slug === slug) ? AI_WERELD_SET : AI_WERK_LESSONS.some((l) => l.slug === slug) ? AI_WERK_SET : AI_SET;
  renderKijkLesson(set, slug);
}
