/**
 * Hoe AI werkt: de proefjes van de stap-voor-staplessen (keuze Rene, 14 dec 2026). Elk proefje laat één begrip
 * met kleine getallen uitrekenen, zodat je elke stap zelf kunt volgen. De rekenregels staan in ai-stap-core.ts.
 */
import {
  ANIMALS, CLUES, CLUE_STEPS, CLUE_TH, DAYS, WEIGHT_TH, clueSays, cluesOk, noorCycles, weightRight, weightSays,
  BIKE_INPUTS, BIKE_MODEL, CHANCE_CONTEXT, CHANCE_MAX, CHANCE_START, CHANCE_WORDS, CHECK_CLAIMS, CHECK_SOURCE, FILM_CASES, FILM_GOAL, FILM_INPUTS, FILM_THRESHOLD, FILM_W,
  PIX_SIZE, PIX_TARGET, PLACES, STEP_EXAMPLES, STEP_START, TOKEN_SENTENCES, WFW_START, WFW_STEPS,
  bikeModel, chanceGoal, filmSteps, learnOnce, nearestPlace, net2, pixRows, pixSame, placeDist, shares, sunnyNo, wfwText, type StepState,
} from './ai-stap-core';
import type { Words } from './content/pc-lessen';
import { bars } from './ai-taal';
import { fmt, stepper } from './ai-motor';
import { neuronSum } from './ai-core';
import { icon } from './icons';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => (n < 0 ? '−' + -n : String(n));
const signed = (n: number): string => (n < 0 ? '− ' + -n : '+ ' + n);
const yesNo = (b: boolean | number): string => (b ? t('ja') : t('nee'));
const toggles = (names: Words[], x: number[]): string => '<p class="ai-words" role="group">' + names.map((n, i) => '<button type="button" class="chip" data-in="' + i + '" aria-pressed="' + (x[i] === 1) + '">' + w(n) + ': ' + (x[i] ? t('aan') : t('uit')) + '</button>').join('') + '</p>';
const say = (root: HTMLElement, s: string): void => { root.querySelector('[data-say]')!.textContent = s; };

export const STAP_WIDGETS: Record<string, Widget> = {
  model: {
    html: () => '<div data-in-row></div><ol class="ai-calc" data-calc></ol><p class="pc-big" data-out role="status"></p><p data-say role="status"></p>',
    mount: (root, done) => {
      const x = [1, 1, 0];
      const draw = (focus?: number) => {
        root.querySelector('[data-in-row]')!.innerHTML = toggles(BIKE_INPUTS, x);
        const r = bikeModel(x);
        root.querySelector('[data-calc]')!.innerHTML = BIKE_INPUTS.map((n, i) => '<li>' + w(n) + ': ' + x[i] + ' × ' + num(BIKE_MODEL.w[i]) + ' = <b>' + num(x[i] * BIKE_MODEL.w[i]) + '</b></li>').join('') +
          '<li>' + t('Samen: ') + '<b>' + num(r.sum) + '</b>. ' + t('Grens: ') + BIKE_MODEL.threshold + '.</li>';
        root.querySelector('[data-out]')!.innerHTML = t('Het model zegt: ') + '<b>' + (r.yes ? t('ja, fietsen') : t('nee, niet fietsen')) + '</b>';
        say(root, sunnyNo(x) ? t('Gevonden: de zon schijnt, maar de regen telt zwaarder. Het model zegt nee.') : t('De getallen van het model blijven gelijk. Alleen de dag verandert.'));
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-in="' + focus + '"]')?.focus();
        if (sunnyNo(x)) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-in]'); if (b) { x[+b.dataset.in!] ^= 1; draw(+b.dataset.in!); } };
      draw();
    },
  },
  narekenen: {
    html: () => '<p class="note" data-case></p><ul class="ai-calc" data-ins></ul><div class="row" data-guess-row></div><ol class="ai-calc" data-steps></ol><p data-say role="status"></p>',
    mount: (root, done) => {
      let k = 0, right = 0, answered: boolean | null = null;
      const draw = () => {
        const x = FILM_CASES[k], s = filmSteps(x);
        root.querySelector('[data-case]')!.textContent = t('Film ') + (k + 1) + t(' van ') + FILM_CASES.length + '. ' + t('Drempel: ') + FILM_THRESHOLD + '. ' + t('Goed voorspeld: ') + right + t(' van ') + FILM_GOAL + '.';
        root.querySelector('[data-ins]')!.innerHTML = FILM_INPUTS.map((n, i) => '<li>' + w(n) + ': ' + t('ingang ') + x[i] + ', ' + t('gewicht ') + num(FILM_W[i]) + '</li>').join('');
        root.querySelector('[data-guess-row]')!.innerHTML = answered === null
          ? '<button type="button" class="btn" data-guess="1">' + icon('check') + t('Ik denk ja') + '</button><button type="button" class="btn" data-guess="0">' + icon('x') + t('Ik denk nee') + '</button>'
          : '<button type="button" class="btn primary" data-next>' + icon('next') + t('Volgende film') + '</button>';
        root.querySelector('[data-steps]')!.innerHTML = answered === null ? '' :
          '<li>' + t('Stap 1, keer het gewicht: ') + s.products.map(num).join(', ') + '.</li><li>' + t('Stap 2, optellen: ') + num(s.products[0]) + ' ' + s.products.slice(1).map(signed).join(' ') + ' = <b>' + num(s.sum) + '</b>.</li>' +
          '<li>' + t('Stap 3, vergelijken: ') + num(s.sum) + (s.yes ? t(' is minstens ') : t(' is minder dan ')) + FILM_THRESHOLD + '. ' + t('Het neuron zegt ') + '<b>' + yesNo(s.yes) + '</b>.</li>';
        say(root, answered === null ? t('Reken eerst zelf. Kies dan ja of nee.') : answered ? t('Goed voorspeld.') : t('Niet goed. Kijk welke stap anders uitkwam.'));
        if (right >= FILM_GOAL) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.guess !== undefined && answered === null) { answered = (b.dataset.guess === '1') === filmSteps(FILM_CASES[k]).yes; if (answered) right++; draw(); root.querySelector<HTMLElement>('[data-next]')?.focus(); }
        else if ('next' in b.dataset) { k = (k + 1) % FILM_CASES.length; answered = null; draw(); root.querySelector<HTMLElement>('[data-guess="1"]')?.focus(); }
      };
      draw();
    },
  },
  leerstap: {
    html: () => '<p class="note" data-ex></p><ol class="ai-calc" data-steps></ol><p class="pc-big" data-weights></p><div class="row"><button type="button" class="btn primary" data-next>' + icon('next') + t('Volgende stap') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let ex = 0, stage = 0, state: StepState = { ...STEP_START, w: [...STEP_START.w] };
      const names = BIKE_INPUTS.map(w);
      const draw = () => {
        const e = STEP_EXAMPLES[ex], r = learnOnce(state, e);
        root.querySelector('[data-ex]')!.textContent = t('Voorbeeld ') + (ex + 1) + t(' van 2: ') + names.map((n, i) => n + ' ' + (e.x[i] ? t('aan') : t('uit'))).join(', ') + '. ' + t('Goed antwoord: ') + yesNo(e.yes) + '.';
        const lines = [
          t('Gok: ') + e.x.map((v, i) => v + ' × ' + num(state.w[i])).join(' + ') + ' = ' + num(r.sum) + '. ' + (r.guess ? t('Minstens de drempel ') : t('Minder dan de drempel ')) + num(state.threshold) + t(', dus ') + yesNo(r.guess) + '.',
          t('Fout: goed antwoord ') + +e.yes + t(' min gok ') + +r.guess + ' = ' + num(r.error) + '.',
          t('Schuif: elk gewicht krijgt fout × ingang erbij. ') + names.map((n, i) => n + ' ' + num(state.w[i]) + ' → ' + num(r.next.w[i])).join(', ') + '. ' + t('Drempel ') + num(state.threshold) + ' → ' + num(r.next.threshold) + '.',
          t('Opnieuw: ') + e.x.map((v, i) => v + ' × ' + num(r.next.w[i])).join(' + ') + ' = ' + num(r.next.w.reduce((s, v, i) => s + v * e.x[i], 0)) + '. ' + t('Nu zegt het neuron ') + yesNo(r.after) + '.',
        ];
        root.querySelector('[data-steps]')!.innerHTML = lines.slice(0, stage).map((l) => '<li>' + l + '</li>').join('');
        const shown = stage >= 3 ? r.next : state;
        root.querySelector('[data-weights]')!.textContent = t('Gewichten: ') + names.map((n, i) => n + ' ' + num(shown.w[i])).join(', ') + ' · ' + t('drempel ') + num(shown.threshold);
        const last = ex === STEP_EXAMPLES.length - 1 && stage === 4;
        root.querySelector<HTMLButtonElement>('[data-next]')!.disabled = last;
        say(root, stage < 4 ? t('Druk op Volgende stap.') : last ? t('Klaar. Het ene voorbeeld zette gewichten omhoog, het andere een gewicht omlaag.') : t('Goed nu. Op naar het volgende voorbeeld.'));
        if (last) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('next' in b.dataset) {
          if (stage < 4) stage++;
          else if (ex < STEP_EXAMPLES.length - 1) { state = learnOnce(state, STEP_EXAMPLES[ex]).next; ex++; stage = 0; }
        } else if ('restart' in b.dataset) { ex = 0; stage = 0; state = { ...STEP_START, w: [...STEP_START.w] }; }
        draw();
      };
      draw();
    },
  },
  netwerk2: {
    html: () => '<div data-in-row></div><ol class="ai-calc" data-calc></ol><p class="pc-big" data-out role="status"></p><p data-say role="status"></p>',
    mount: (root, done) => {
      const x = [0, 0], seen = new Set<string>();
      const names: Words[] = [['A', 'A'], ['B', 'B']];
      const draw = (focus?: number) => {
        root.querySelector('[data-in-row]')!.innerHTML = toggles(names, x);
        const r = net2(x);
        seen.add(x.join(''));
        root.querySelector('[data-calc]')!.innerHTML =
          '<li>' + t('Neuron 1 (OF): ') + x[0] + ' × 1 + ' + x[1] + ' × 1 = ' + r.sa + '. ' + t('Drempel 1, dus ') + '<b>' + r.a + '</b>.</li>' +
          '<li>' + t('Neuron 2 (NEN): ') + x[0] + ' × −1 + ' + x[1] + ' × −1 = ' + num(r.sb) + '. ' + t('Drempel −1, dus ') + '<b>' + r.b + '</b>.</li>' +
          '<li>' + t('Uitgang (EN): ') + r.a + ' × 1 + ' + r.b + ' × 1 = ' + r.so + '. ' + t('Drempel 2, dus ') + '<b>' + r.out + '</b>.</li>';
        root.querySelector('[data-out]')!.innerHTML = t('Het netwerk zegt: ') + '<b>' + r.out + '</b>';
        say(root, seen.size < 4 ? t('Geprobeerd: ') + seen.size + t(' van de 4 standen.') : t('Alle 4 standen gedaan. Alleen als precies één ingang aan staat, zegt het netwerk 1.'));
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-in="' + focus + '"]')?.focus();
        if (seen.size === 4) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-in]'); if (b) { x[+b.dataset.in!] ^= 1; draw(+b.dataset.in!); } };
      draw();
    },
  },
  pixelgetallen: {
    html: () => '<div class="ai-pixrow"><pre class="ai-numgrid" data-target aria-label="' + t('De getallen van het plaatje') + '"></pre><div class="ai-pix ai-draw" data-grid role="group" aria-label="' + t('Tekenvel van 5 bij 5 puntjes') + '"></div></div><pre class="ai-numgrid" data-mine></pre><p data-say role="status"></p>',
    mount: (root, done) => {
      const grid = Array(PIX_SIZE * PIX_SIZE).fill(0) as number[];
      const draw = (focus?: number) => {
        root.querySelector('[data-target]')!.textContent = t('Doel:') + '\n' + pixRows(PIX_TARGET).join('\n');
        root.querySelector('[data-grid]')!.innerHTML = grid.map((v, i) => '<button type="button" class="ai-dot' + (v ? ' on' : '') + '" data-px="' + i + '" aria-pressed="' + (v === 1) + '" aria-label="' + t('Puntje ') + (i + 1) + '"></button>').join('');
        root.querySelector('[data-mine]')!.textContent = t('Jouw plaatje als getallen:') + '\n' + pixRows(grid).join('\n');
        const wrong = grid.filter((v, i) => v !== PIX_TARGET[i]).length;
        say(root, pixSame(grid) ? t('Precies goed. Voor de computer is dit plaatje alleen deze 25 getallen.') : wrong + t(' puntjes zijn nog anders dan de getallen.'));
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-px="' + focus + '"]')?.focus();
        if (pixSame(grid)) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-px]'); if (b) { grid[+b.dataset.px!] ^= 1; draw(+b.dataset.px!); } };
      draw();
    },
  },
  stukjes: {
    html: () => '<p class="ai-words" role="group" data-pick></p><p class="ai-tokens" data-tokens></p><p class="note" data-ids></p><p data-say role="status"></p>',
    mount: (root, done) => {
      let k = 0;
      const seen = new Set<number>();
      const draw = (focus = false) => {
        const en = lang === 'en';
        root.querySelector('[data-pick]')!.innerHTML = TOKEN_SENTENCES.map((s, i) => '<button type="button" class="chip" data-s="' + i + '" aria-pressed="' + (i === k) + '">' + s[en ? 'en' : 'nl'].map((x) => x[0]).join('') + '</button>').join('');
        const toks = TOKEN_SENTENCES[k][en ? 'en' : 'nl'];
        seen.add(k);
        root.querySelector('[data-tokens]')!.innerHTML = toks.map((x, i) => '<span class="tok t' + (i % 4) + '">' + x[0].replace(/ /g, '·') + '</span>').join('');
        root.querySelector('[data-ids]')!.textContent = t('Wat het model krijgt: ') + toks.map((x) => x[1]).join(', ');
        say(root, toks.length + t(' stukjes. ') + (seen.size < TOKEN_SENTENCES.length ? t('Bekijk ook de andere zinnen.') : t('Een lang of zeldzaam woord wordt in meer stukjes geknipt.')));
        if (focus) root.querySelector<HTMLElement>('[data-s="' + k + '"]')?.focus();
        if (seen.size === TOKEN_SENTENCES.length) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-s]'); if (b) { k = +b.dataset.s!; draw(true); } };
      draw();
    },
  },
  woordbuurt: {
    html: () => '<p class="note" data-step></p><p class="ai-words" role="group" data-words></p><ul class="ai-calc" data-dist></ul><p data-say role="status"></p>',
    mount: (root, done) => {
      const from = 1;
      let pick = -1;
      const draw = (focus?: number) => {
        root.querySelector('[data-step]')!.textContent = t('Welk woord ligt het dichtst bij ') + w(PLACES[from].w) + '? ' + t('Elk woord heeft twee getallen: levend en groot.');
        root.querySelector('[data-words]')!.innerHTML = PLACES.map((p, i) => i === from ? '' : '<button type="button" class="chip" data-w="' + i + '" aria-pressed="' + (i === pick) + '">' + w(p.w) + ' (' + p.v.join(', ') + ')</button>').join('');
        const a = PLACES[from].v;
        root.querySelector('[data-dist]')!.innerHTML = pick < 0 ? '' : '<li>' + w(PLACES[from].w) + ' (' + a.join(', ') + t(') en ') + w(PLACES[pick].w) + ' (' + PLACES[pick].v.join(', ') + '): ' +
          t('verschil levend ') + Math.abs(a[0] - PLACES[pick].v[0]) + ' + ' + t('verschil groot ') + Math.abs(a[1] - PLACES[pick].v[1]) + ' = <b>' + placeDist(from, pick) + '</b>.</li>';
        const ok = pick === nearestPlace(from);
        say(root, pick < 0 ? t('Kies een woord en kijk hoe ver het ligt.') : ok ? t('Ja, dat is het dichtstbij. Het model ziet: deze twee woorden lijken op elkaar.') : t('Er ligt er nog een dichterbij. Probeer een ander woord.'));
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-w="' + focus + '"]')?.focus();
        if (ok) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-w]'); if (b) { pick = +b.dataset.w!; draw(pick); } };
      draw();
    },
  },
  kansen: {
    html: () => '<p class="pc-big" data-ctx></p><div class="ai-knobs" data-knobs></div><ol class="ai-calc" data-calc></ol><div data-bars></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const s = [...CHANCE_START];
      const draw = (focus?: string) => {
        root.querySelector('[data-ctx]')!.textContent = w(CHANCE_CONTEXT);
        root.querySelector('[data-knobs]')!.innerHTML = CHANCE_WORDS.map((x, i) => '<label><span>' + w(x) + '</span>' + stepper(String(i), String(s[i]), t('Score van ') + w(x)) + '</label>').join('');
        const tot = s.reduce((a, b) => a + b, 0), p = shares(s);
        root.querySelector('[data-calc]')!.innerHTML = '<li>' + t('Totaal: ') + s.join(' + ') + ' = <b>' + tot + '</b>.</li>' + CHANCE_WORDS.map((x, i) => '<li>' + w(x) + ': ' + s[i] + ' / ' + tot + ' = ' + fmt(p[i], 2) + ' = <b>' + Math.round(p[i] * 100) + '%</b></li>').join('');
        root.querySelector('[data-bars]')!.innerHTML = bars(CHANCE_WORDS.map((x, i) => [w(x), p[i]] as [string, number]), 0);
        say(root, chanceGoal(s) ? t('Precies de helft. Samen zijn de kansen altijd 100%.') : t('Maak de kans op het eerste woord precies 50%.'));
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (chanceGoal(s)) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b || !(b.dataset.up || b.dataset.dn)) return;
        const k = +(b.dataset.up ?? b.dataset.dn)!;
        s[k] = Math.max(0, Math.min(CHANCE_MAX, s[k] + (b.dataset.up ? 1 : -1)));
        draw((b.dataset.up ? 'up' : 'dn') + '="' + k + '"');
      };
      draw();
    },
  },
  woordvoorwoord: {
    html: () => '<p class="pc-big" data-text></p><div data-bars></div><div class="row"><button type="button" class="btn primary" data-next>' + icon('next') + t('Volgend woord') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let n = 0;
      const draw = () => {
        const en = lang === 'en';
        root.querySelector('[data-text]')!.innerHTML = w(WFW_START) + '<b>' + wfwText(n, en) + '</b>' + (n < WFW_STEPS.length ? ' …' : '');
        const st = WFW_STEPS[n];
        root.querySelector('[data-bars]')!.innerHTML = st ? '<p class="note">' + t('De drie beste kandidaten voor het volgende stukje:') + '</p>' + bars(st.top.map(([x, p]) => [w(x), p] as [string, number]), 0) : '';
        root.querySelector<HTMLButtonElement>('[data-next]')!.disabled = n >= WFW_STEPS.length;
        say(root, n >= WFW_STEPS.length ? t('Klaar: ') + WFW_STEPS.length + t(' keer hetzelfde gedaan. Elk nieuw stukje werd daarna deel van de invoer.') : t('Stap ') + (n + 1) + t('. Het model leest alles wat er al staat en kiest één stukje.'));
        if (n >= WFW_STEPS.length) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('next' in b.dataset) n = Math.min(WFW_STEPS.length, n + 1);
        else if ('restart' in b.dataset) n = 0;
        draw();
      };
      draw();
    },
  },
  controleer: {
    html: () => '<p class="note" data-src></p><ul class="ai-sort" data-claims></ul><div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const pick: (boolean | null)[] = CHECK_CLAIMS.map(() => null);
      let marks: boolean[] | null = null;
      const draw = (focus?: string) => {
        root.querySelector('[data-src]')!.textContent = w(CHECK_SOURCE);
        root.querySelector('[data-claims]')!.innerHTML = CHECK_CLAIMS.map((c, i) => '<li><p>' + (marks ? (marks[i] ? '✓ ' : '✗ ') : '') + w(c.w) + '</p><span class="row">' +
          '<button type="button" class="chip" data-c="' + i + '" data-v="1" aria-pressed="' + (pick[i] === true) + '">' + t('Staat in de bron') + '</button>' +
          '<button type="button" class="chip" data-c="' + i + '" data-v="0" aria-pressed="' + (pick[i] === false) + '">' + t('Niet in de bron') + '</button></span></li>').join('');
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.c !== undefined) { pick[+b.dataset.c] = b.dataset.v === '1'; marks = null; draw('[data-c="' + b.dataset.c + '"][data-v="' + b.dataset.v + '"]'); }
        else if ('check' in b.dataset) {
          marks = CHECK_CLAIMS.map((c, i) => pick[i] === c.ok);
          const right = marks.filter(Boolean).length;
          draw();
          say(root, right === CHECK_CLAIMS.length ? t('Alles goed. Twee zinnen klinken net zo zeker, maar staan nergens in de bron.') : right + t(' van ') + CHECK_CLAIMS.length + t(' goed. Lees de bron nog eens precies.'));
          if (right === CHECK_CLAIMS.length) done();
        }
      };
      draw();
    },
  },
  aanwijzingen: {
    html: () => '<p class="ai-words" role="group" data-clues></p><table class="ai-weigh"><thead><tr><th>' + t('dier') + '</th><th>' + t('som') + '</th><th>' + t('neuron') + '</th><th></th></tr></thead><tbody data-rows></tbody></table><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const wt = [0, 0, 0, 0];
      const draw = (focus?: number) => {
        root.querySelector('[data-clues]')!.innerHTML = CLUES.map((c, i) => '<button type="button" class="chip" data-clue="' + i + '" aria-label="' + w(c) + ', ' + t('gewicht ') + num(wt[i]) + '">' + w(c) + ' <b>' + (wt[i] > 0 ? '+' : '') + num(wt[i]) + '</b></button>').join('');
        let right = 0;
        root.querySelector('[data-rows]')!.innerHTML = ANIMALS.map((a) => {
          const yes = clueSays(wt, a.x), ok = yes === a.cat; if (ok) right++;
          const parts = a.x.map((v, i) => (v ? num(wt[i]) : '')).filter(Boolean);
          return '<tr><td>' + w(a.w) + '</td><td>' + (parts.length ? parts.join(' + ').replace(/\+ −/g, '− ') + ' = ' : '') + num(neuronSum(a.x, wt)) + '</td><td>' + (yes ? t('kat') : t('geen kat')) + '</td><td>' + (ok ? '✓' : '✗') + '</td></tr>';
        }).join('');
        root.querySelector('[data-out]')!.innerHTML = t('Goed: ') + right + t(' van ') + ANIMALS.length + '. ' + t('Kat vanaf een som van ') + CLUE_TH + '.' + (cluesOk(wt) ? '<br>' + t('Gelukt: snorharen maken de som hoger en blaffen maakt hem lager.') : '');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-clue="' + focus + '"]')?.focus();
        if (cluesOk(wt)) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-clue]'); if (b) { const i = +b.dataset.clue!; wt[i] = CLUE_STEPS[(CLUE_STEPS.indexOf(wt[i]) + 1) % CLUE_STEPS.length]; draw(i); } };
      draw();
    },
  },
  weegschaal: {
    html: () => BIKE_INPUTS.map((n, i) => '<label class="field pc-range"><span>' + t('Gewicht ') + w(n) + ': <b data-show="' + i + '">0</b></span><input type="range" min="-3" max="3" step="1" value="0" data-wt="' + i + '"></label>').join('') +
      '<table class="ai-weigh"><thead><tr>' + BIKE_INPUTS.map((n) => '<th>' + w(n) + '</th>').join('') + '<th>' + t('som') + '</th><th>Noor</th><th>' + t('neuron') + '</th></tr></thead><tbody data-rows></tbody></table><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const ins = [0, 1, 2].map((i) => root.querySelector<HTMLInputElement>('[data-wt="' + i + '"]')!);
      const draw = () => {
        const wt = ins.map((e) => +e.value);
        wt.forEach((v, i) => { root.querySelector('[data-show="' + i + '"]')!.textContent = num(v); });
        root.querySelector('[data-rows]')!.innerHTML = DAYS.map((x) => { const yes = weightSays(wt, x), ok = yes === noorCycles(x);
          return '<tr class="' + (ok ? '' : 'wrong') + '">' + x.map((v) => '<td>' + v + '</td>').join('') + '<td>' + num(neuronSum(x, wt)) + '</td><td>' + yesNo(noorCycles(x)) + '</td><td>' + yesNo(yes) + (ok ? ' ✓' : ' ✗') + '</td></tr>'; }).join('');
        const right = weightRight(wt);
        root.querySelector('[data-out]')!.innerHTML = t('Goed: ') + right + t(' van 8 dagen. Ja vanaf een som van ') + WEIGHT_TH + '.' + (right === 8 ? '<br>' + t('Gelukt: zon en warm tellen mee, en regen remt zo hard dat hij alles tegenhoudt.') : '');
        if (right === 8) done();
      };
      ins.forEach((e) => { e.oninput = draw; }); draw();
    },
  },
};
