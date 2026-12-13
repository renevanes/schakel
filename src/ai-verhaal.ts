/**
 * Het verhaal van het AI-pad: de proefjes van de drie eerste lessen (#ai-verhaal-*).
 * Teksten en rekenregels staan in content/ai-verhaal.ts; het lesscherm is renderKijkLesson uit pc.ts.
 */
import { GUESS_CASES, GUESS_KINDS, STEM_THRESHOLD, stemSum, stemYes } from './content/ai-verhaal';
import { AI_PARTS } from './content/ai-lessen';
import { PAD_PROGRAMMA } from './content/pad-programma';
import type { Words } from './content/pc-lessen';
import { matchWidget } from './kijk-widgets';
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
        detail.innerHTML = '<small class="vh-kicker">' + t('Mijlpaal ') + (n + 1) + (part ? ' · ' + w(part.title) : '') + '</small><h3>' + w(r.titel) + '</h3>' + (vraag ? '<p>' + t('Daarna kun je deze vraag beantwoorden:') + ' <b>' + w(vraag) + '</b></p>' : '') +
          '<p class="note">' + seen.size + t(' van ') + stops.length + t(' bekeken') + '</p>';
        if (seen.size === stops.length) done();
      };
    },
  },
};
