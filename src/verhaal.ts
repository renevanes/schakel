/**
 * Het verhaal: de proefjes van het eerste deel van Computer bouwen (#verhaal-*).
 * Het lesscherm zelf is renderKijkLesson uit pc.ts. Teksten staan in content/verhaal-lessen.ts.
 */
import { LETTERS_MIN, VERHAAL_CHAPTER, VERHAAL_LESSONS, bitsOf, codeOf } from './content/verhaal-lessen';
import { PAD_PROGRAMMA } from './content/pad-programma';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { icon } from './icons';
import { lang, t } from './i18n';
import { C } from './shared';
import './verhaal.css';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const lights = (bits: number[]): string => '<span class="vh-bits" aria-hidden="true">' + bits.map((b) => '<i' + (b ? ' class="on"' : '') + '></i>').join('') + '</span>';

/** Les 1: typ een woord en zie elke letter als getal en als acht lampjes. */
const letters: Widget = {
  html: () => '<label class="field"><span>' + t('Typ een woord') + '</span><input type="text" maxlength="10" autocomplete="off" autocapitalize="off" spellcheck="false" data-word></label><ol class="vh-letters" data-out aria-live="polite"></ol>',
  mount: (root, done) => {
    const input = root.querySelector<HTMLInputElement>('[data-word]')!, out = root.querySelector<HTMLElement>('[data-out]')!;
    const show = () => {
      const chars = [...input.value].slice(0, 10);
      out.innerHTML = chars.length ? chars.map((ch) => {
        const code = codeOf(ch);
        return '<li><b>' + (ch === ' ' ? '␣' : esc(ch)) + '</b><span class="vh-num">' + (code === undefined ? '?' : code) + '</span>' + (code === undefined ? '<small>' + t('past niet in acht lampjes') + '</small>' : lights(bitsOf(code))) + '</li>';
      }).join('') : '<li class="vh-empty">' + t('Hier komen je letters.') + '</li>';
      if (chars.filter((c) => c.trim() && codeOf(c) !== undefined).length >= LETTERS_MIN) done();
    };
    input.oninput = show; show();
  },
};

/** Les 2: een schakelaar zet lampje 1 aan; die stroom zet een stroomdeurtje om dat lampje 2 bedient. Het deurtje kun je omdraaien. */
const deurtje: Widget = {
  html: () => '<div class="vh-chain" data-chain></div><div class="row"><button type="button" class="btn" data-flip>' + icon('flip') + t('Draai het deurtje om') + '</button></div>',
  mount: (root, done) => {
    let sw = false, inv = false, both = false, split = false;
    const box = root.querySelector<HTMLElement>('[data-chain]')!, flip = root.querySelector<HTMLButtonElement>('[data-flip]')!;
    const lamp = (on: boolean, n: number) => '<span class="vh-lamp' + (on ? ' on' : '') + '" role="img" aria-label="' + t('Lampje ') + n + ': ' + (on ? t('aan') : t('uit')) + '"><i></i><small>' + t('Lampje ') + n + '</small></span>';
    const draw = () => {
      const l1 = sw, l2 = inv ? !sw : sw;
      box.innerHTML = '<button type="button" class="vh-switch' + (sw ? ' on' : '') + '" aria-pressed="' + sw + '" data-sw><span class="vh-knob"></span><small>' + (sw ? t('dicht') : t('open')) + '</small></button>' +
        '<span class="vh-wire' + (sw ? ' live' : '') + '"></span>' + lamp(l1, 1) + '<span class="vh-wire' + (sw ? ' live' : '') + '"></span>' +
        '<span class="vh-valve' + (l2 ? ' on' : '') + '"><b>' + (inv ? t('omgedraaid') : t('stroomdeurtje')) + '</b><small>' + (l2 ? t('dicht: stroom door') : t('open: geen stroom')) + '</small></span>' +
        '<span class="vh-wire' + (l2 ? ' live' : '') + '"></span>' + lamp(l2, 2);
      flip.setAttribute('aria-pressed', String(inv));
      if (l1 && l2) both = true;
      if (l1 && !l2) split = true;
      if (both && split) done();
    };
    box.onclick = (e) => { if ((e.target as HTMLElement).closest('[data-sw]')) { sw = !sw; draw(); } };
    flip.onclick = () => { inv = !inv; draw(); };
    draw();
  },
};

/** Les 3: de mijlpalen van Computer bouwen, één per hoofdstuk, met de vraag die je daarna kunt beantwoorden. */
const reis: Widget = {
  html: () => {
    const g = PAD_PROGRAMMA.computer;
    return '<ol class="vh-reis">' + (g.reis ?? []).map((r, n) => '<li><button type="button" data-stop="' + n + '"><span class="vh-n">' + (n + 1) + '</span>' + w(r.titel) + '</button></li>').join('') + '</ol><div class="vh-stop card stack" data-detail aria-live="polite"><p>' + t('Tik op een mijlpaal.') + '</p></div>';
  },
  mount: (root, done) => {
    const g = PAD_PROGRAMMA.computer, stops = g.reis ?? [], seen = new Set<number>(), detail = root.querySelector<HTMLElement>('[data-detail]')!;
    root.querySelector<HTMLElement>('.vh-reis')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-stop]');
      if (!b) return;
      const n = +b.dataset.stop!, r = stops[n], ch = C.chapters.find((c) => String(c.id) === r.hoofdstuk), vraag = g.vragen?.[r.hoofdstuk];
      seen.add(n);
      root.querySelectorAll<HTMLElement>('[data-stop]').forEach((x) => { x.classList.toggle('seen', seen.has(+x.dataset.stop!)); x.setAttribute('aria-pressed', String(x === b)); });
      detail.innerHTML = '<small class="vh-kicker">' + t('Mijlpaal ') + (n + 1) + (ch ? ' · ' + ch.title : '') + '</small><h3>' + w(r.titel) + '</h3>' + (vraag ? '<p>' + t('Daarna kun je deze vraag beantwoorden:') + ' <b>' + w(vraag) + '</b></p>' : '') +
        '<p class="note">' + seen.size + t(' van ') + stops.length + t(' bekeken') + '</p>';
      if (seen.size === stops.length) done();
    };
  },
};

const VERHAAL_SET: KijkSet = {
  lessons: VERHAAL_LESSONS, chapter: VERHAAL_CHAPTER, home: '#pad-computer', widgets: { letters, deurtje, reis },
  cover: () => '',
  end: t('Je weet nu wat een computer doet en hoe je hem gaat bouwen. In het volgende hoofdstuk maak je kennis met je spullen en het prikbord.'),
};
export const renderVerhaalLesson = (slug: string): void => renderKijkLesson(VERHAAL_SET, slug);
