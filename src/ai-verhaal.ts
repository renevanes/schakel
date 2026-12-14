/**
 * Het verhaal van het AI-pad (#ai-verhaal-*) en het deel AI om je heen: de proefjes.
 * Teksten en rekenregels staan in content/ai-verhaal.ts en content/ai-omjeheen.ts; het lesscherm is renderKijkLesson uit pc.ts.
 */
import { GUESS_CASES, GUESS_KINDS, STEM_THRESHOLD, stemSum, stemYes } from './content/ai-verhaal';
import { AI_PARTS } from './content/ai-lessen';
import { PAD_PROGRAMMA } from './content/pad-programma';
import type { Words } from './content/pc-lessen';
import { AGENT_START, AGENT_STEPS, FAIR_TOTAL, FEED_TOPICS, SOUND_HEARD, SOUND_WORDS, WHERE_CASES, fairScores, feed, feedShare, soundDiff, soundGuess } from './content/ai-omjeheen';
import { matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { icon } from './icons';
import type { Widget } from './pc';
import { lang, t } from './i18n';
import './verhaal.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];

export const VERHAAL_AI_WIDGETS: Record<string, Widget> = {
  raden: matchWidget(GUESS_CASES, () => GUESS_KINDS.map(w)),
  stem: {
    html: () => '<div class="vh-stem" data-stem></div><p class="note" data-stem-say role="status"></p>',
    mount: (root, done) => {
      const on = [false, false, false];
      let yes = false, noWithOne = false;
      const draw = (focus?: number) => {
        const sum = stemSum(on), fire = stemYes(on);
        if (fire) yes = true;
        if (yes && !fire && sum === 1) noWithOne = true;
        root.querySelector('[data-stem]')!.innerHTML = '<div class="vh-stem-in">' + on.map((v, i) => '<button type="button" class="vh-switch' + (v ? ' on' : '') + '" aria-pressed="' + v + '" data-in="' + i + '"><span class="vh-knob"></span><small>' + 'ABC'[i] + ': ' + (v ? '1' : '0') + '</small></button>').join('') + '</div>' +
          '<span class="vh-wire' + (sum ? ' live' : '') + '"></span><span class="vh-valve' + (fire ? ' on' : '') + '"><b>' + t('Som') + ' ' + sum + '</b><small>' + t('ja vanaf') + ' ' + STEM_THRESHOLD + '</small></span>' +
          '<span class="vh-wire' + (fire ? ' live' : '') + '"></span><span class="vh-lamp' + (fire ? ' on' : '') + '" role="img" aria-label="' + t('Neuron') + ': ' + (fire ? t('ja') : t('nee')) + '"><i></i><small>' + (fire ? t('ja') : t('nee')) + '</small></span>';
        root.querySelector('[data-stem-say]')!.textContent = noWithOne ? t('Precies. Eén stem is te weinig, twee is genoeg: dit neuron is een meerderheidspoort.') : yes ? t('Ja! Zet nu ingangen uit tot er nog één aan staat.') : t('Zet ingangen aan tot het neuron ja zegt.');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-in="' + focus + '"]')?.focus();
        if (noWithOne) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-in]'); if (b) { const i = +b.dataset.in!; on[i] = !on[i]; draw(i); } };
      draw();
    },
  },
  aireis: {
    html: () => '<ol class="vh-reis">' + (PAD_PROGRAMMA.ai.reis ?? []).map((r, n) => '<li><button type="button" data-stop="' + n + '"><span class="vh-n">' + (n + 1) + '</span>' + w(r.titel) + '</button></li>').join('') + '</ol><div class="vh-stop card stack" data-detail aria-live="polite"><p>' + t('Tik op een mijlpaal.') + '</p></div>',
    mount: (root, done) => {
      const g = PAD_PROGRAMMA.ai, stops = g.reis ?? [], seen = new Set<number>(), detail = root.querySelector<HTMLElement>('[data-detail]')!;
      root.querySelector<HTMLElement>('.vh-reis')!.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-stop]');
        if (!b) return;
        const n = +b.dataset.stop!, r = stops[n], part = AI_PARTS[+r.hoofdstuk.split('-')[1] - 1], vraag = g.vragen?.[r.hoofdstuk];
        seen.add(n);
        root.querySelectorAll<HTMLElement>('[data-stop]').forEach((x) => { x.classList.toggle('seen', seen.has(+x.dataset.stop!)); x.setAttribute('aria-pressed', String(x === b)); });
        detail.innerHTML = '<small class="vh-kicker">' + t('Hoofdstuk ') + (n + 1) + (part ? ' · ' + w(part.title) : '') + '</small><h3>' + w(r.titel) + '</h3>' + (vraag ? '<p>' + t('Daarna kun je deze vraag beantwoorden:') + ' <b>' + w(vraag) + '</b></p>' : '') +
          '<p class="note">' + seen.size + t(' van ') + stops.length + t(' bekeken') + '</p>';
        if (seen.size === stops.length) done();
      };
    },
  },
};

/** Een klankplaatje van 4 bij 6 vakjes; met other kleuren de vakjes die anders zijn rood. */
const soundGrid = (grid: string, label: string, other?: string): string => '<span class="ai-sound" role="img" aria-label="' + label + '">' + [...grid].map((c, i) => '<i class="' + (c === '1' ? 'on' : '') + (other && other[i] !== c ? ' diff' : '') + '"></i>').join('') + '</span>';

export const OMJEHEEN_WIDGETS: Record<string, Widget> = {
  tijdlijn: {
    html: () => '<p class="vh-kicker">' + t('Bekijk een filmpje') + '</p><div class="row ai-topics" data-topics></div><p class="vh-kicker">' + t('Jouw tijdlijn') + '</p><ol class="ai-feed" data-feed aria-live="polite"></ol>' +
      '<label class="ai-wild"><input type="checkbox" data-wild> ' + t('Verras me') + '</label><p class="note" data-feed-say role="status"></p>',
    mount: (root, done) => {
      const watched = FEED_TOPICS.map(() => 0);
      let bubble = false, surprised = false;
      const wild = root.querySelector<HTMLInputElement>('[data-wild]')!;
      const draw = (focus?: number) => {
        const items = feed(watched, wild.checked), top = Math.max(...FEED_TOPICS.map((_, i) => feedShare(items, i)));
        if (!wild.checked && top >= 0.75) bubble = true;
        if (bubble && wild.checked) surprised = true;
        root.querySelector('[data-topics]')!.innerHTML = FEED_TOPICS.map((x, i) => '<button type="button" class="btn ai-topic ai-t' + i + '" data-topic="' + i + '">' + icon('play') + w(x) + ' <small>' + watched[i] + '×</small></button>').join('');
        root.querySelector('[data-feed]')!.innerHTML = items.map((x, n) => '<li class="ai-t' + x + (wild.checked && n === items.length - 1 ? ' wild' : '') + '">' + w(FEED_TOPICS[x]) + '</li>').join('');
        root.querySelector('[data-feed-say]')!.textContent = surprised ? t('Zie je het? Eén plek is nu bewust iets anders. Zo kom je uit je bubbel.') : bubble ? t('Je tijdlijn is een bubbel geworden. Zet nu Verras me aan.') : t('Tik een paar keer op hetzelfde onderwerp en kijk wat je tijdlijn doet.');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-topic="' + focus + '"]')?.focus();
        if (surprised) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-topic]'); if (b) { watched[+b.dataset.topic!]++; draw(+b.dataset.topic!); } };
      wild.onchange = () => draw();
      draw();
    },
  },
  klank: {
    html: () => '<div class="ai-sound-heard"><span class="vh-kicker">' + t('Gehoord') + '</span>' + soundGrid(SOUND_HEARD, t('Gehoord')) + '</div>' +
      '<ul class="ai-sound-words">' + SOUND_WORDS.map((s, i) => '<li><button type="button" class="ai-sound-pick" data-word="' + i + '">' + soundGrid(s.grid, w(s.word), SOUND_HEARD) + '<b>' + w(s.word) + '</b><small>' + soundDiff(SOUND_HEARD, s.grid) + t(' anders') + '</small></button></li>').join('') + '</ul><p class="note" data-sound-say role="status"></p>',
    mount: (root, done) => {
      const best = soundGuess(SOUND_HEARD);
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-word]');
        if (!b) return;
        const i = +b.dataset.word!, ok = i === best;
        root.querySelectorAll<HTMLElement>('[data-word]').forEach((x) => { x.setAttribute('aria-pressed', String(x === b)); x.classList.toggle('ok', ok && x === b); x.classList.toggle('bad', !ok && x === b); });
        root.querySelector('[data-sound-say]')!.textContent = ok ? t('Goed. Dit woord verschilt het minst: de dichtstbijzijnde buur. Twee vakjes ruis maken niet uit.') : t('Tel de rode vakjes nog eens. Welk woord heeft er het minst?');
        if (ok) done();
      };
    },
  },
  eerlijk: {
    html: () => '<label class="ai-fair-range"><span>' + t('Voorbeelden uit groep B') + ' <b data-fair-n></b></span><input type="range" min="0" max="100" step="5" value="10" data-fair></label><div class="ai-fair" data-fair-out></div><p class="note" data-fair-say role="status"></p>',
    mount: (root, done) => {
      const range = root.querySelector<HTMLInputElement>('[data-fair]')!;
      const draw = () => {
        const share = +range.value, [a, b] = fairScores(share), nB = Math.round(FAIR_TOTAL * share / 100);
        root.querySelector('[data-fair-n]')!.textContent = nB + t(' van ') + FAIR_TOTAL;
        root.querySelector('[data-fair-out]')!.innerHTML = [[t('Groep A'), a], [t('Groep B'), b]].map(([g, v]) => '<div class="ai-fair-row"><span>' + g + '</span><span class="ai-bar"><i style="width:' + v + '%" class="' + (+v >= 90 ? 'ok' : 'bad') + '"></i></span><b>' + v + '%</b></div>').join('');
        const fair = a >= 90 && b >= 90;
        root.querySelector('[data-fair-say]')!.textContent = fair ? t('Eerlijk: beide groepen gaan bijna altijd goed. Daarvoor had groep B genoeg voorbeelden nodig.') : b < a ? t('Groep B gaat vaker fout. Dat zie je alleen als je per groep meet.') : t('Nu gaat groep A vaker fout. Zoek het midden.');
        if (fair) done();
      };
      range.oninput = draw;
      draw();
    },
  },
  assistent: orderWidget(AGENT_STEPS, AGENT_START, () => t('Goed zo. Eerst begrijpen en opzoeken, dan jou vragen, dan pas doen en nakijken.')),
  waarrekent: twoWayWidget(WHERE_CASES, ['phone', () => t('Op je telefoon')], ['server', () => t('In een rekencentrum')], () => t('Alles goed. Klein en snel kan op je telefoon; groot en zwaar gebeurt in een rekencentrum.')),
};
