/** Een vakje met een groot plaatje bovenaan: een onderwerp, een hoofdstuk of een les in een overzicht. */
import type { HoofdstukVraag } from './ontdekken-core.ts';
import { itemThumb } from './pages.ts';
import { store } from './shared.ts';
import { t } from './i18n.ts';
import './beeld-kaart.css';

export interface Beeld { href: string; kleur: string; plaatje: string; titel: string; sub: string; onder?: string; klaar?: boolean }
export const beeldKaart = (b: Beeld): string => '<li><a class="beeld-kaart pad-' + b.kleur + (b.klaar ? ' done' : '') + '" href="' + b.href + '"><span class="bk-art">' + b.plaatje + '</span>' +
  '<span class="bk-t"><b>' + b.titel + '</b><small>' + b.sub + '</small>' + (b.onder ?? '') + '</span></a></li>';
/** klein: drie naast elkaar op een telefoon, voor korte namen. */
export const beeldLijst = (kaarten: string[], klein = false): string => '<ol class="beeld-kaarten' + (klein ? ' klein' : '') + '">' + kaarten.join('') + '</ol>';

export const aantalLessen = (n: number): string => (n + (n === 1 ? t(' les') : t(' lessen'))).replace(/ /g, '&nbsp;');

/** Een hoofdstuk, met zijn vraag voorop en het plaatje van zijn eerste les. */
export function hoofdstukKaart(v: HoofdstukVraag): string {
  const n = v.tab.list.length, klaar = v.tab.list.filter((l) => store.done[l.slug]).length;
  return beeldKaart({ href: '#pad-' + v.pad.key + '/' + v.tab.id, kleur: v.pad.key, plaatje: itemThumb(v.pad, v.tab.list[0]), titel: v.vraag, sub: v.pad.title + ' · ' + (klaar ? klaar + t(' van ') + n + t(' lessen klaar') : aantalLessen(n)) });
}
