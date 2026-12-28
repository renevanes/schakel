/**
 * Verder kijken: aan het eind van elke les en bij elk begrip drie verwante lessen, waarvan minstens één uit een ander pad
 * (plan Vinden en ontdekken, keuze Rene 24 dec 2026). Welke lessen dat zijn rekent scripts/lijsten/verder.ts vooraf uit;
 * die lijst laadt pas bij het eerste blok. Er wordt niets bijgehouden over wie wat bekijkt.
 */
import { homeOf } from './paths.ts';
import { itemThumb } from './pages.ts';
import { C, store } from './shared.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';

import './verder-kijken.css';

let lijst: Map<string, string[]> | undefined, laden: Promise<void> | undefined;
function laad(): Promise<void> {
  return (laden ??= import('./content/verder.gen.ts').then(({ VERDER_LESSEN: s, VERDER_NRS }) => {
    lijst = new Map(s.map((slug, i) => [slug, VERDER_NRS[i].map((n) => s[n])]));
    for (const el of document.querySelectorAll<HTMLElement>('[data-verder]')) el.outerHTML = blok(el.dataset.verder!);
  }));
}

function rij(slug: string): string {
  const h = homeOf(C, slug);
  if (!h) return '';
  return '<li><a href="' + h.item.href + '" class="lesson-row has-thumb pad-' + h.path.key + (store.done[slug] ? ' done' : '') + '">' + itemThumb(h.path, h.item) +
    '<span class="lr-t"><b>' + h.item.title + '</b><small>' + h.path.title + '</small></span></a></li>';
}
const blok = (slug: string): string => verderLessen(lijst?.get(slug) ?? []);
/** Het blok met zelf gekozen lessen, zoals bij een begrip. */
export function verderLessen(slugs: string[]): string {
  const rijen = slugs.map(rij).join('');
  return rijen ? '<section class="stack verder-kijken"><h3>' + icon('eye') + t('Verder kijken') + '</h3><ol class="lesson-rows">' + rijen + '</ol></section>' : '';
}

/** Het blok aan het eind van een les. Is de lijst er nog niet, dan komt hij er vanzelf in zodra hij geladen is. */
export function verderKijken(slug: string): string {
  if (lijst) return blok(slug);
  void laad();
  return '<div data-verder="' + slug + '"></div>';
}
