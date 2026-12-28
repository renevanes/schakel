/**
 * SCORM in de site (src/scorm-core.ts): alleen in het SCORM-pakket. Bij het openen meldt Schakel zich bij het LMS en gaat naar
 * de route of het hoofdstuk van het onderdeel. Na elke stap kijkt hij of alle lessen af zijn; bij het sluiten geeft hij de tijd door.
 */
import { C, store } from './shared.ts';
import { VASTE_MAAT, routeItems, setRouteMaat } from './paths.ts';
import { routeOf } from './content/leerroutes.ts';
import { BRONNEN, orgItems } from './organisatie/bron.ts';
import { doelPagina, leesDoel, scormSessie, zoekApi, type Doel } from './scorm-core.ts';

const SESSIE_KEY = 'schakel-scorm-doel';

/** Zijn alle lessen van het doel af? Een doel zonder lessen is nooit af. */
function klaarMet(d: Doel): boolean {
  const slugs = d.soort === 'route'
    ? (() => { const r = routeOf(d.key); return r ? routeItems(C, r, d.maat).map((x) => x.slug) : []; })()
    : orgItems(C, BRONNEN.organisatie).filter((x) => x.hoofdstuk === d.id).map((x) => x.slug);
  return slugs.length > 0 && slugs.every((s) => store.done[s]);
}

export function startScorm(): void {
  /* Het doel staat in het startadres; daarna bewaart het tabblad het, want Schakel past het adres aan. */
  let d = leesDoel(location.search);
  try {
    if (d) sessionStorage.setItem(SESSIE_KEY, location.search);
    else d = leesDoel(sessionStorage.getItem(SESSIE_KEY) ?? '');
  } catch { /* geen opslag */ }
  if (!d) return;
  const doel = d;
  if (doel.soort === 'route') { setRouteMaat(doel.key, doel.maat); VASTE_MAAT.add(doel.key); }
  if (!location.hash || location.hash === '#' || location.hash === '#start') location.replace(doelPagina(doel));
  const api = zoekApi(window as never);
  if (!api) return;
  const sessie = scormSessie(api, () => klaarMet(doel));
  if (!sessie.open) return;
  const kijk = () => sessie.kijk();
  /* Misschien waren de lessen al af, bijvoorbeeld via een andere route. */
  kijk();
  window.addEventListener('hashchange', kijk);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') kijk(); });
  /* Een les wordt binnen hetzelfde adres afgerond (het Klaar-scherm): kijk daarom ook af en toe. */
  setInterval(kijk, 20_000);
  let dicht = false;
  const sluit = () => { if (!dicht) { dicht = true; sessie.sluit(); } };
  window.addEventListener('pagehide', sluit);
  window.addEventListener('beforeunload', sluit);
}
