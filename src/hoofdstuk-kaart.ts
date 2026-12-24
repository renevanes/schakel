/** Een hoofdstuk als kaart met zijn vraag voorop: op Ontdekken en op het scherm van een onderwerp. */
import type { HoofdstukVraag } from './ontdekken-core';
import { itemThumb } from './pages';
import { store } from './shared';
import { t } from './i18n';

/** metNaam: ook de naam van het hoofdstuk erbij. */
export function hoofdstukKaart(v: HoofdstukVraag, metNaam = false): string {
  const n = v.tab.list.length, klaar = v.tab.list.filter((l) => store.done[l.slug]).length;
  return '<li><a class="lesson-row has-thumb od-vraag pad-' + v.pad.key + '" href="#pad-' + v.pad.key + '/' + v.tab.id + '">' + itemThumb(v.pad, v.tab.list[0]) +
    '<span class="lr-t"><b>' + v.vraag + '</b>' + (metNaam ? '<small>' + v.tab.title + '</small>' : '') + '<small>' + v.pad.title + ' · ' + (klaar ? klaar + t(' van ') + n + t(' lessen klaar') : n + (n === 1 ? t(' les') : t(' lessen'))) + '</small></span></a></li>';
}
