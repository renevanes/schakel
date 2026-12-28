import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { AI_INGANGEN } from '../src/content/ai-ingangen.ts';
import { PATHS, pathTabs } from '../src/paths.ts';
import { routeOf } from '../src/content/leerroutes.ts';
import { aiIngangArt } from '../src/ai-ingang-art.ts';
import { BEELDEN } from '../src/beeld.ts';
import { pathArt } from '../src/path-art.ts';

/** Alles over AI op Start (keuze Rene, 21 dec 2026): zes ingangen die elk naar bestaande lessen wijzen. */
describe('Alles over AI', () => {
  it('heeft zes ingangen met een bestaand doel en lessen erachter', () => {
    expect(AI_INGANGEN).toHaveLength(6);
    for (const i of AI_INGANGEN) {
      if ('route' in i.bron) {
        expect(routeOf(i.bron.route), i.key).toBeDefined();
        expect(i.href).toBe('#route-' + i.bron.route);
      } else {
        const b = i.bron, p = PATHS.find((x) => x.key === b.pad)!;
        const tabs = pathTabs(nl, p).filter((x) => b.hoofdstukken.some((h) => x.id.startsWith(h)));
        expect(tabs.length, i.key).toBeGreaterThan(0);
        expect(i.href === '#pad-' + p.key || tabs.some((x) => i.href === '#pad-' + p.key + '/' + x.id), i.key + ' ' + i.href).toBe(true);
      }
    }
  });

  it('heeft per ingang een eigen plaatje in elke beeldstijl, zonder tekst in Speels', () => {
    for (const b of BEELDEN) expect(new Set(AI_INGANGEN.map((i) => aiIngangArt(i, b))).size, b).toBe(6);
    for (const i of AI_INGANGEN) {
      const svgs = BEELDEN.map((b) => aiIngangArt(i, b));
      expect(new Set(svgs).size, i.key).toBe(3);
      for (const svg of svgs) { expect(svg).toContain('aria-hidden="true"'); expect(svg, i.key).not.toMatch(/undefined|NaN|<image|href=/); }
      expect(aiIngangArt(i, 'speels'), i.key).not.toContain('<text');
    }
  });

  it('toont op de padkaart van een AI-pad dezelfde tekening als op Start', () => {
    const inhoud = (svg: string): string => svg.replace(/^<svg[^>]*>/, '');
    for (const i of AI_INGANGEN) expect(inhoud(pathArt(i.pad)), i.key).toBe(inhoud(aiIngangArt(i)));
  });
});
