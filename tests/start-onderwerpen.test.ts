/**
 * Start als ingang tot alle inhoud (keuze Rene, 18 dec 2026): elk pad, elke route en elke startvraag hoort bij precies één
 * van de zeven onderwerpen, zodat Start de hele site laat zien. Een nieuw pad of een nieuwe route krijgt hier dus een plek.
 */
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { PATHS, pathTabs } from '../src/paths';
import { LEER_ROUTES } from '../src/content/leerroutes';
import { START_QUESTIONS } from '../src/content/startvragen';
import { ONDERWERPEN } from '../src/content/onderwerpen';
import { START_ONDERWERPEN, WERK_ROUTES } from '../src/content/start-onderwerpen';

const eenKeer = (lijst: string[], alles: string[]) => {
  const tel = new Map<string, number>();
  for (const x of lijst) tel.set(x, (tel.get(x) ?? 0) + 1);
  return alles.filter((x) => tel.get(x) !== 1);
};

describe('de onderwerpen op Start', () => {
  it('heeft elk onderwerp van de bibliotheek precies één keer, met een eigen vraag op de tegel', () => {
    expect(START_ONDERWERPEN.map((o) => o.key).sort()).toEqual(ONDERWERPEN.map((o) => o.key).sort());
    expect(new Set(START_ONDERWERPEN.map((o) => o.vraag)).size).toBe(START_ONDERWERPEN.length);
  });
  it('geeft elk pad, elke route en elke startvraag precies één onderwerp', () => {
    expect(eenKeer(START_ONDERWERPEN.flatMap((o) => o.paden), PATHS.map((p) => p.key))).toEqual([]);
    expect(eenKeer(START_ONDERWERPEN.flatMap((o) => o.routes), LEER_ROUTES.map((r) => r.key))).toEqual([]);
    expect(eenKeer(START_ONDERWERPEN.flatMap((o) => [o.vraag, ...o.vragen]), START_QUESTIONS.map((q) => q.art))).toEqual([]);
  });
  it('wijst alleen bestaande hoofdstukken en een pad uit de eigen lijst aan als begin', () => {
    for (const o of START_ONDERWERPEN) {
      if (o.begin) expect(o.paden, o.key).toContain(o.begin);
      for (const ref of o.hoofdstukken) {
        const [pk, id] = ref.split('/'), p = PATHS.find((x) => x.key === pk);
        expect(p && pathTabs(nl, p).some((tab) => tab.id === id && tab.list.length > 0), ref).toBe(true);
      }
      expect(o.paden.length + o.hoofdstukken.length, o.key).toBeGreaterThan(0);
    }
  });
  it('noemt in de rij voor het werk alleen routes die bestaan', () => {
    for (const k of WERK_ROUTES) expect(LEER_ROUTES.some((r) => r.key === k), k).toBe(true);
  });
});
