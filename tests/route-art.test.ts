import { describe, expect, it } from 'vitest';
import { LEER_ROUTES } from '../src/content/leerroutes.ts';
import { ROUTE_ART, routeArt } from '../src/route-art.ts';
import { pathArt } from '../src/path-art.ts';
import { PATHS } from '../src/paths.ts';

/* Elke route een eigen plaatje (wens Rene, 18 dec 2026): op Lessen stonden routes met het plaatje van hun pad, dus dubbel. */
describe('plaatjes bij routes', () => {
  it('elke route heeft een eigen tafereel', () => {
    for (const r of LEER_ROUTES) expect(ROUTE_ART[r.key], r.key).toBeTruthy();
    expect(Object.keys(ROUTE_ART).filter((k) => !LEER_ROUTES.some((r) => r.key === k))).toEqual([]);
  });

  it('geen twee routes en geen route en pad hebben hetzelfde plaatje', () => {
    const all = [...LEER_ROUTES.map((r) => routeArt(r.key)), ...PATHS.map((p) => pathArt(p.key))];
    expect(new Set(all).size).toBe(all.length);
  });

  it('is geldige, losse SVG die niet voorgelezen wordt', () => {
    for (const r of LEER_ROUTES) {
      const svg = routeArt(r.key);
      expect(svg).toMatch(/^<svg [^>]*aria-hidden="true"/);
      /* Elke <g> en <text> die opengaat, gaat ook dicht. */
      for (const tag of ['g', 'text']) expect((svg.match(new RegExp('<' + tag + '[ >]', 'g')) ?? []).length, r.key + ' ' + tag).toBe((svg.match(new RegExp('</' + tag + '>', 'g')) ?? []).length);
      expect(svg.match(/<svg/g)?.length).toBe(1);
    }
  });
});
