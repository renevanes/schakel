import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { AI_INGANGEN } from '../src/content/ai-ingangen';
import { PATHS, pathTabs } from '../src/paths';
import { routeOf } from '../src/content/leerroutes';
import { ICON_NAMES } from '../src/icons';

/** Alles over AI op Start (keuze Rene, 21 dec 2026): vijf ingangen die elk naar bestaande lessen wijzen. */
describe('Alles over AI', () => {
  it('heeft vijf ingangen met een bestaand doel en lessen erachter', () => {
    expect(AI_INGANGEN).toHaveLength(5);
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
      expect(ICON_NAMES(), i.key).toContain(i.icon);
    }
  });
});
