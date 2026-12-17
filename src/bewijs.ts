/** #bewijs-<route>: het bewijs van deelname na een afgeronde route (bewijs-core.ts). Afdrukken of als pdf bewaren gaat via de browser. */
import { C, store, view } from './shared';
import { lang, t } from './i18n';
import { icon as btnIcon } from './icons';
import { scoped } from './profiles';
import { routeOf } from './content/leerroutes';
import { MAAT_NAMES, routeProgress, routeMaat } from './paths';
import { dagVan, hoogsteAfgerondeMaat, routeAfKey, routeSeconden } from './leertijd-core';
import { bewaarLopendeTijd, leertijd, noteerRoutes } from './leertijd';
import { bewijsBlad } from './bewijs-core';
import './bewijs.css';

const NAAM_KEY = 'schakel.bewijs-naam';
/** In de Android-app kan de WebView niet afdrukken. */
const KAN_AFDRUKKEN = typeof window.print === 'function' && !(window as unknown as { SchakelApp?: unknown }).SchakelApp;

export function renderBewijs(key: string): void {
  const r = routeOf(key);
  if (!r) { location.replace('#leren'); return; }
  const titel = r.title[lang === 'en' ? 1 : 0], terug = '<a class="back" href="#route-' + r.key + '">← ' + titel + '</a>';
  const maat = hoogsteAfgerondeMaat(store.done, r);
  if (!maat) {
    const m = routeMaat(r.key), pr = routeProgress(C, store, r, m);
    view.innerHTML = terug + '<section class="stack bewijs-scherm"><p class="cs-kicker">' + t('Bewijs van deelname') + '</p><h1>' + titel + '</h1>' +
      '<p class="lead">' + t('Het bewijs van deelname komt als je alle lessen van de route klaar hebt.') + '</p>' +
      '<p>' + MAAT_NAMES[m] + ': ' + pr.done + t(' van ') + pr.total + t(' lessen klaar') + '.</p>' +
      '<div class="row"><a class="btn primary" href="#route-' + r.key + '">' + btnIcon('next') + t('Naar de route') + '</a></div></section>';
    return;
  }
  bewaarLopendeTijd();
  noteerRoutes();
  const tijd = leertijd(), naam = (() => { try { return localStorage.getItem(scoped(NAAM_KEY)) ?? ''; } catch { return ''; } })();
  view.innerHTML = terug + '<section class="stack bewijs-scherm">' +
    '<p class="lead bewijs-intro">' + t('Je hebt deze route afgerond. Vul je naam in en druk het blad af, of bewaar het als pdf.') + '</p>' +
    bewijsBlad({ route: r, maat, dag: tijd.af[routeAfKey(r.key, maat)] ?? dagVan(new Date()), seconden: routeSeconden(tijd, r, maat), naam }) +
    (KAN_AFDRUKKEN
      ? '<div class="row bewijs-knoppen"><button class="btn primary" type="button" id="bewijs-print">' + btnIcon('print') + t('Afdrukken') + '</button></div>' +
        '<p class="note bewijs-uitleg">' + t('Wil je een pdf? Kies bij afdrukken Opslaan als pdf.') + '</p>'
      : '<p class="note bewijs-uitleg">' + t('In de app kun je niet afdrukken. Maak een schermafbeelding van het blad.') + '</p>') +
    '</section>';
  const veld = view.querySelector<HTMLInputElement>('#bewijs-naam')!, druk = view.querySelector<HTMLElement>('.bewijs-naam-druk')!;
  veld.oninput = () => {
    const v = veld.value.trim();
    druk.textContent = v;
    try { if (v) localStorage.setItem(scoped(NAAM_KEY), v); else localStorage.removeItem(scoped(NAAM_KEY)); } catch { /* geen opslag */ }
  };
  const knop = view.querySelector<HTMLButtonElement>('#bewijs-print');
  if (knop) knop.onclick = () => window.print();
}
