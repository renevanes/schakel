/**
 * Komt ook voor in (plan invalshoeken, keuze Rene 17 dec 2026): op het lesvoorblad de routes waarin deze les ook staat,
 * met het hoofdstuk van de route. Tik je erop, dan open je dat hoofdstuk van de route; je voortgang telt daar meteen mee.
 */
import { lang, t } from './i18n';
import { icon as btnIcon } from './icons';
import { routeContext, routesWith } from './paths';

const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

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
