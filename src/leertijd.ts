/**
 * Meet op dit toestel hoelang je in een les bent, en noteert wanneer een route af is (leertijd-core.ts).
 * Alleen terwijl de pagina zichtbaar is en je de afgelopen vijf minuten iets deed. Er gaat niets naar een server.
 */
import { C, store } from './shared';
import { scoped } from './profiles';
import { parseLessonHash } from './course-route';
import { readLessonAddress } from './lesson-links';
import { allItems } from './werkplaats';
import { LEER_ROUTES } from './content/leerroutes';
import { LEERTIJD_KEY, LeerKlok, leesLeertijd, noteerAfgerond, schrijfLeertijd, telLeertijd, type Leertijd, type Telling } from './leertijd-core';

/** Wat er nu op dit toestel staat, voor het huidige profiel. */
export function leertijd(): Leertijd {
  try { return leesLeertijd(localStorage.getItem(scoped(LEERTIJD_KEY))); } catch { return leesLeertijd(null); }
}
function bewaar(tijd: Leertijd): void {
  try { localStorage.setItem(scoped(LEERTIJD_KEY), schrijfLeertijd(tijd)); } catch { /* zonder opslag telt er niets */ }
}

let lesAdres: Map<string, string> | undefined;
/** De les achter een adres: #les-12, #code-…, een kijkles of het proefbord van een bouwles. */
function lesVan(hash: string): string | undefined {
  const base = readLessonAddress(hash.replace(/^#/, '')).base, m = parseLessonHash(base);
  if (m) return C.lessons.find((l) => l.id === m.id)?.slug;
  const bord = /^proefbord-(?:les|bewerk)-(.+)$/.exec(base);
  if (bord) return C.lessons.some((l) => l.slug === bord[1]) ? bord[1] : undefined;
  lesAdres ??= new Map([...allItems(C).values()].map(({ item }) => [item.href.replace(/^#/, '').split('?')[0], item.slug]));
  return lesAdres.get(base);
}

const klok = new LeerKlok();
function boek(...tellingen: (Telling | undefined)[]): void {
  const echt = tellingen.filter((x): x is Telling => !!x);
  if (!echt.length) return;
  const tijd = leertijd();
  if (echt.map((x) => telLeertijd(tijd, x.slug, x.ms)).some(Boolean)) bewaar(tijd);
}

/** Noteert de dag waarop een route af is, als die er nog niet stond. */
export function noteerRoutes(): void {
  const tijd = leertijd();
  if (noteerAfgerond(tijd, store.done, LEER_ROUTES, new Date())) bewaar(tijd);
}

/** Bewaar de tijd van de les die nu open is, zodat een scherm met de bestede tijd die meetelt. */
export const bewaarLopendeTijd = (): void => boek(klok.meet(Date.now()));

let gestart = false;
export function startLeertijd(): void {
  if (gestart) return;
  gestart = true;
  const volg = () => {
    const slug = lesVan(location.hash);
    if (slug !== klok.les) boek(klok.begin(slug, Date.now()));
    noteerRoutes();
  };
  window.addEventListener('hashchange', volg);
  volg();
  if (document.visibilityState === 'hidden') klok.pauze(Date.now());
  const actief = () => boek(klok.actief(Date.now()));
  for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const) window.addEventListener(e, actief, { passive: true, capture: true });
  window.addEventListener('scroll', actief, { passive: true, capture: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') boek(klok.pauze(Date.now())); else klok.verder(Date.now());
  });
  window.addEventListener('pagehide', () => boek(klok.pauze(Date.now())));
  setInterval(bewaarLopendeTijd, 30_000);
}
