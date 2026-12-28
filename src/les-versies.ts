/** #versies-<les>: alle versies van een les, de nieuwste eerst, met de datum en wat er veranderde (keuze Rene, 26 dec 2026). */
import { homeOf } from './paths.ts';
import { lesAdres } from './bronnen-link.ts';
import { datumTekst } from './les-versies-link.ts';
import { regel } from './les-versies-tekst.ts';
import type { LesVersie, LesVersies } from './les-versies-core.ts';
import { $, C, view } from './shared.ts';
import { t } from './i18n.ts';
import { blader } from './blader.ts';
import './les-versies.css';
import { esc } from './html.ts';


export function renderLesVersies(h: string, alle: LesVersies): void {
  const slug = h.slice('versies-'.length), thuis = homeOf(C, slug), lijst = alle[slug];
  if (!thuis || !lijst?.length) { location.replace(thuis?.item.href ?? '#leren'); return; }
  const { item } = thuis, laatste = lijst.length, genummerd = lijst.map((v, i): [number, LesVersie] => [laatste - i, v]);
  view.innerHTML = '<section class="stack"><a class="back" href="' + esc(lesAdres.get(slug) ?? item.href) + '">← ' + item.title + '</a><p class="kicker">' + t('Versies') + '</p><h1>' + item.title + '</h1>' +
    '<p class="lead">' + t('Je leest versie ') + laatste + t(', van ') + datumTekst(lijst[0][1]) + '.</p><div id="versie-lijst"></div></section>';
  blader($('#versie-lijst'), 'versies-' + slug, genummerd, (deel) => '<ol class="versie-lijst">' + deel.map(([nr, [schakel, datum, wat]]) =>
    '<li class="card"><h2>' + t('Versie ') + nr + '</h2><p class="note">' + datumTekst(datum) + ' · Schakel ' + schakel + '</p><ul class="plain">' + wat.map((x) => '<li>' + regel(x) + '</li>').join('') + '</ul></li>').join('') + '</ol>', { per: { smal: 3, midden: 4, breed: 4 } });
}
