/**
 * Komt ook voor in (plan invalshoeken, keuze Rene 17 dec 2026): op het lesvoorblad de routes waarin deze les ook staat,
 * met het hoofdstuk van de route. Tik je erop, dan open je dat hoofdstuk van de route; je voortgang telt daar meteen mee.
 */
import { t, w as wd } from './i18n.ts';
import { icon as btnIcon } from './icons.ts';
import { routeContext, routesWith } from './paths.ts';


export function alsoInNote(slug: string): string {
  const routes = routesWith(slug);
  if (!routes.length) return '';
  const cur = routeContext()?.key;
  return '<div class="prior also-in"><b>' + btnIcon('route') + t('Komt ook voor in') + '</b><ul class="also-list">' +
    routes.map((r) => {
      const ch = r.chapters.find((c) => c.lessen.some(([s]) => s === slug))!;
      return '<li><a href="#route-' + r.key + '/' + ch.id + '"><span><b>' + wd(r.title) + '</b><small>' + t('Route') + ' · ' + wd(ch.title) +
        (r.key === cur ? ' · ' + t('je volgt deze route') : '') + '</small></span>' + btnIcon('next') + '</a></li>';
    }).join('') + '</ul></div>';
}
