/** #versies-<les>: alle versies van een les, de nieuwste eerst, met de datum en wat er veranderde (keuze Rene, 26 dec 2026). */
import { homeOf } from './paths';
import { lesAdres } from './bronnen-link';
import { datumTekst } from './les-versies-link';
import { regel } from './les-versies-tekst';
import type { LesVersie, LesVersies } from './les-versies-core';
import { $, C, view } from './shared';
import { t } from './i18n';
import { blader } from './blader';
import './les-versies.css';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function renderLesVersies(h: string, alle: LesVersies): void {
  const slug = h.slice('versies-'.length), thuis = homeOf(C, slug), lijst = alle[slug];
  if (!thuis || !lijst?.length) { location.replace(thuis?.item.href ?? '#leren'); return; }
  const { item } = thuis, laatste = lijst.length, genummerd = lijst.map((v, i): [number, LesVersie] => [laatste - i, v]);
  view.innerHTML = '<section class="stack"><a class="back" href="' + esc(lesAdres.get(slug) ?? item.href) + '">← ' + item.title + '</a><p class="kicker">' + t('Versies') + '</p><h1>' + item.title + '</h1>' +
    '<p class="lead">' + t('Je leest versie ') + laatste + t(', van ') + datumTekst(lijst[0][1]) + '.</p><div id="versie-lijst"></div></section>';
  blader($('#versie-lijst'), 'versies-' + slug, genummerd, (deel) => '<ol class="versie-lijst">' + deel.map(([nr, [schakel, datum, wat]]) =>
    '<li class="card"><h2>' + t('Versie ') + nr + '</h2><p class="note">' + datumTekst(datum) + ' · Schakel ' + schakel + '</p><ul class="plain">' + wat.map((x) => '<li>' + regel(x) + '</li>').join('') + '</ul></li>').join('') + '</ol>', { per: { smal: 3, midden: 4, breed: 4 } });
}
