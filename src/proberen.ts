import type { Lesson } from './content/types';
import type { Proef, Words } from './content/proberen';
import { lang, t } from './i18n';
import { icon } from './icons';
import { proefCheck } from './proberen-core';
import './proberen.css';

/**
 * De kaart met de proeven in de fase Proberen: één proef tegelijk, stap voor stap.
 * Eerst staat er alleen wat je doet. Zodra het gelukt is (of je tikt op Ik zie het), komen erbij:
 * wat je ziet en waarom het zo werkt. Laat het zien doet de proef voor je, als voorbeeld.
 */
const word = (w: Words): string => w[lang === 'en' ? 1 : 0];

/** sheet: op een telefoon staat de uitleg na het lukken in een paneel onderin. false = klein paneel (Gelukt, Waarom, Volgende proef), true = met Waarom erbij. */
export function proefCard(L: Lesson, list: Proef[], at: number, open: ReadonlySet<number>, rich: (s: string) => string, sheet = false): string {
  const p = list[at], done = open.has(at), checked = !!proefCheck(p), last = at === list.length - 1;
  const dots = '<ol class="proef-dots" aria-label="' + t('Proeven') + '">' + list.map((_, n) =>
    '<li><button type="button" class="proef-dot' + (open.has(n) ? ' done' : '') + '"' + (n === at ? ' aria-current="step"' : '') +
    ' aria-label="' + t('Proef ') + (n + 1) + '"' + (n !== at && (open.has(n) || open.has(n - 1)) ? ' data-proef-go="' + n + '"' : ' disabled') + '>' +
    (open.has(n) ? icon('check') : String(n + 1)) + '</button></li>').join('') + '</ol>';
  /* Na het lukken: Wat je ziet in het paneel onderin, Waarom erbij als je erom vraagt. De opdracht bovenin blijft klein. */
  const result = done ? '<div class="proef-result' + (sheet ? ' is-open' : '') + '" data-proef-sheet>' +
    '<p class="proef-part proef-ziet"><span class="proef-label">' + icon('eye') + t('Wat je ziet') + '</span>' + rich(word(p.ziet)) + '</p>' +
    '<div class="proef-sheet-top">' + (checked ? '<p class="proef-ok">' + icon('check') + '<b>' + t('Gelukt') + '</b></p>' : '<span></span>') +
    (sheet ? '<button type="button" class="btn proef-hide" data-proef-hide>' + icon('down') + t('Kleiner') + '</button>' :
      '<button type="button" class="btn proef-hide" data-proef-read>' + icon('bulb') + t('Waarom') + '</button>') + '</div>' +
    '<p class="proef-part proef-waarom"><span class="proef-label">' + icon('bulb') + t('Waarom') + '</span>' + rich(word(p.waarom)) + '</p>' +
    (last ? '<p class="note proef-end">' + t('Alle proeven gedaan. Tik op Verder.') + '</p>' :
      '<div class="row"><button type="button" class="btn primary" data-proef-next>' + icon('next') + t('Volgende proef') + '</button></div>') + '</div>' :
    '<div class="row proef-actions">' +
    (p.zet ? '<button type="button" class="btn" data-proef-show>' + icon('play') + t('Laat het zien') + '</button>' : '') +
    (checked ? '' : '<button type="button" class="btn" data-proef-seen>' + icon('eye') + t('Ik zie het') + '</button>') + '</div>' +
    (checked ? '<p class="note proef-wait">' + t('Schakel ziet vanzelf wanneer het gelukt is.') + '</p>' : '');
  return '<section class="card proef stack' + (done ? ' is-done' : '') + '" data-proef aria-labelledby="proef-kop-' + L.slug + '">' +
    '<div class="proef-top"><p class="proef-kop" id="proef-kop-' + L.slug + '">' + icon('target') + t('Proef ') + (at + 1) + t(' van ') + list.length + '</p>' + dots + '</div>' +
    '<p class="proef-part proef-doe"><span class="proef-label">' + icon('press') + t('Doe') + '</span>' + rich(word(p.doe)) + '</p>' +
    '<div aria-live="polite">' + result + '</div></section>';
}
