/**
 * AI onder de motorkap: de proefjes van Netwerken die praten. Ze horen bij de kijklessen van het AI-pad (ai.ts);
 * de rekenregels staan in ai-core.ts.
 */
import { ATTN_GOAL, ATTN_WORDS, BLOCK_CONTEXT, BLOCK_STAGES, BLOCK_WORDS, STORY, STORY_QUESTION, TEMPS, TEMP_CONTEXT, TEMP_LOGITS, TEMP_WORDS, WINDOWS, WORD_SUM_GOAL, WORD_SUM_START, WORD_VECS, attention, nearestWords, sampleWords, softmax, storyWords, windowAnswer, wordSum } from './ai-core';
import type { Words } from './content/pc-lessen';
import { fmt } from './ai-motor';
import { icon } from './icons';
import { lang, t } from './i18n';
import type { Widget } from './pc';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const pct = (p: number): string => Math.round(p * 100) + '%';
export const bars = (rows: [string, number][], hl = -1): string => '<ul class="ai-bars">' + rows.map(([name, p], i) => '<li class="' + (i === hl ? 'hl' : '') + '"><span>' + name + '</span><i><b style="width:' + Math.max(1, Math.round(p * 100)) + '%"></b></i><em>' + pct(p) + '</em></li>').join('') + '</ul>';

export const TAAL_WIDGETS: Record<string, Widget> = {
  woordkaart: {
    html: () => '<div class="ai-sum3" data-sum></div><p class="pc-big" data-out role="status"></p><div data-map></div><p class="note" data-near></p>',
    mount: (root, done) => {
      const pick = [...WORD_SUM_START];
      const sel = (k: number) => '<select data-pick="' + k + '" aria-label="' + [t('Eerste woord'), t('Min'), t('Plus')][k] + '">' + WORD_VECS.map((x, i) => '<option value="' + i + '"' + (pick[k] === i ? ' selected' : '') + '>' + w(x.w) + '</option>').join('') + '</select>';
      const draw = () => {
        root.querySelector('[data-sum]')!.innerHTML = sel(0) + '<b>−</b>' + sel(1) + '<b>+</b>' + sel(2);
        const r = wordSum(pick[0], pick[1], pick[2]), a = WORD_VECS[pick[0]];
        root.querySelector('[data-out]')!.innerHTML = '= <b>' + w(WORD_VECS[r].w) + '</b>';
        const arrow = (p: [number, number], q: [number, number], cls: string) => '<path d="M' + p[0] + ' ' + p[1] + 'L' + q[0] + ' ' + q[1] + '" class="' + cls + '"/>';
        root.querySelector('[data-map]')!.innerHTML = '<svg class="ai-plot" viewBox="0 0 250 130" aria-hidden="true" focusable="false">' + arrow(a.pos, WORD_VECS[r].pos, 'hop') +
          WORD_VECS.map((x, i) => '<circle cx="' + x.pos[0] + '" cy="' + x.pos[1] + '" r="4" class="' + (i === r ? 'ball' : pick.includes(i) ? 'pt' : 'trail') + '"/><text x="' + x.pos[0] + '" y="' + (x.pos[1] - 7) + '" class="lbl">' + w(x.w) + '</text>').join('') + '</svg>';
        root.querySelector('[data-near]')!.textContent = t('Dichtst bij ') + w(a.w) + ': ' + nearestWords(a.v, [pick[0]]).slice(0, 3).map((i) => w(WORD_VECS[i].w)).join(', ') + '.';
        if (r === WORD_SUM_GOAL) done();
      };
      root.onchange = (e) => { const s = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-pick]'); if (s) { pick[+s.dataset.pick!] = +s.value; draw(); root.querySelector<HTMLElement>('[data-pick="' + s.dataset.pick + '"]')?.focus(); } };
      draw();
    },
  },
  aandacht: {
    html: () => '<p class="ai-words" data-words role="group" aria-label="' + t('Kies een woord') + '"></p><div data-attn></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let cur = 9;
      const draw = (focus = false) => {
        root.querySelector('[data-words]')!.innerHTML = ATTN_WORDS.map((x, i) => '<button type="button" class="chip" data-word="' + i + '" aria-pressed="' + (i === cur) + '">' + w(x) + '</button>').join('');
        const a = attention(cur), top = a.slice(0, cur).reduce((m, v, j) => (v > a[m] ? j : m), 0);
        root.querySelector('[data-attn]')!.innerHTML = bars(a.map((p, j) => [w(ATTN_WORDS[j]) + (j === cur ? ' ' + t('(zelf)') : ''), p] as [string, number]), cur ? top : -1);
        root.querySelector('[data-say]')!.textContent = cur === 0 ? t('Het eerste woord heeft niets om naar terug te kijken.') : w(ATTN_WORDS[cur]) + t(' kijkt het meest naar ') + w(ATTN_WORDS[top]) + ' (' + pct(a[top]) + ').' + (cur === ATTN_GOAL ? ' ' + t('Zo weet het model wie er moe was.') : '');
        if (focus) root.querySelector<HTMLElement>('[data-word="' + cur + '"]')?.focus();
        if (cur === ATTN_GOAL) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-word]'); if (b) { cur = +b.dataset.word!; draw(true); } };
      draw();
    },
  },
  blokken: {
    html: () => '<p class="pc-big" data-ctx></p><ol class="ai-stages" data-stages></ol><div data-probs></div><div class="row"><button type="button" class="btn primary" data-next>' + icon('next') + t('Volgend blok') + '</button><button type="button" class="btn" data-restart>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let k = 0;
      const draw = () => {
        const s = BLOCK_STAGES[k];
        root.querySelector('[data-ctx]')!.textContent = w(BLOCK_CONTEXT);
        root.querySelector('[data-stages]')!.innerHTML = BLOCK_STAGES.map((x, i) => '<li class="' + (i === k ? 'cur' : i < k ? 'done' : '') + '">' + w(x.name) + '</li>').join('');
        root.querySelector('[data-probs]')!.innerHTML = bars(BLOCK_WORDS.map((x, i) => [w(x), s.p[i] / 100] as [string, number]), 0);
        root.querySelector('[data-say]')!.textContent = t('Ziet: ') + w(s.sees) + '.' + (k === BLOCK_STAGES.length - 1 ? ' ' + t('Na het laatste blok kiest het model een woord.') : '');
        root.querySelector<HTMLButtonElement>('[data-next]')!.disabled = k === BLOCK_STAGES.length - 1;
        if (k === BLOCK_STAGES.length - 1) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('next' in b.dataset) k = Math.min(BLOCK_STAGES.length - 1, k + 1);
        else if ('restart' in b.dataset) k = 0;
        draw();
      };
      draw();
    },
  },
  temperatuur: {
    html: () => '<label class="field pc-range"><span>' + t('Temperatuur') + ': <b data-tv></b></span><input type="range" min="0" max="' + (TEMPS.length - 1) + '" step="1" value="2" data-temp></label><div data-probs></div><div class="row"><button type="button" class="btn primary" data-roll>' + icon('again') + t('Vijf keer afmaken') + '</button></div><ol class="ai-rolls" data-rolls></ol><p data-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-temp]')!;
      let round = 0, same = false, varied = false;
      const show = () => {
        const tt = TEMPS[+input.value];
        root.querySelector('[data-tv]')!.textContent = fmt(tt, 1);
        root.querySelector('[data-probs]')!.innerHTML = bars(TEMP_WORDS.map((x, i) => [w(x), softmax(TEMP_LOGITS, tt)[i]] as [string, number]), 0);
      };
      const say = () => { root.querySelector('[data-say]')!.textContent = same && varied ? t('Bij een lage temperatuur komt er steeds hetzelfde uit. Bij een hoge wordt het verrassend, en soms vreemd.') : same ? t('Vijf keer hetzelfde. Probeer nu een hoge temperatuur.') : varied ? t('Veel verschillende woorden. Probeer nu een lage temperatuur.') : ''; if (same && varied) done(); };
      input.oninput = () => { show(); root.querySelector('[data-rolls]')!.innerHTML = ''; };
      root.onclick = (e) => {
        if (!(e.target as HTMLElement).closest('[data-roll]')) return;
        const tt = TEMPS[+input.value], picks = sampleWords(tt, ++round), kinds = new Set(picks).size;
        root.querySelector('[data-rolls]')!.innerHTML = picks.map((k) => '<li>' + w(TEMP_CONTEXT).replace('…', '<b>' + w(TEMP_WORDS[k]) + '</b>') + '</li>').join('');
        if (kinds === 1) same = true;
        if (kinds >= 3) varied = true;
        say();
      };
      show();
    },
  },
  venster: {
    html: () => '<label class="field pc-range"><span>' + t('Venster') + ': <b data-n></b> ' + t('woorden') + '</span><input type="range" min="0" max="' + (WINDOWS.length - 1) + '" step="1" value="0" data-win></label><p class="ai-story" data-story></p><p class="pc-big" data-ans role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-win]')!;
      const show = () => {
        const n = WINDOWS[+input.value], story = w(STORY), q = w(STORY_QUESTION), r = windowAnswer(story, q, n);
        const all = [...storyWords(story), ...storyWords(q)];
        root.querySelector('[data-n]')!.textContent = String(n);
        root.querySelector('[data-story]')!.innerHTML = all.map((x, i) => '<span class="' + (i < r.seen ? 'out' : '') + (i >= all.length - storyWords(q).length ? ' q' : '') + '">' + x + '</span>').join(' ');
        root.querySelector('[data-ans]')!.innerHTML = t('Model: ') + '<b>' + (r.right ? t('De kat heet ') : t('De kat heet vast ')) + r.answer + '.</b> ' + (r.right ? t('Klopt: de naam staat in het venster.') : t('Verzonnen: de naam viel buiten het venster, dus koos het een kattennaam die het vaak las.'));
        if (r.right) done();
      };
      input.oninput = show;
      show();
    },
  },
};
