import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { allParts, type State } from '../src/core';
import { PROEVEN } from '../src/content/proberen';
import { DIAGRAMS, diagramSvg, diagramValues } from '../src/poorten';

/*
 * Van binnen (wens Rene, 14 dec 2026): bij Proberen zie je de poorten van de schakeling, die meeleven met de knoppen.
 * De tekening rekent zelf met de poorten. Deze tests houden haar gelijk aan de echte schakeling van de les.
 */
describe('de tekening Van binnen', () => {
  for (const [slug, d] of Object.entries(DIAGRAMS)) {
    const L = nl.lessons.find((l) => l.slug === slug)!;
    it(slug + ': geeft bij elke stand van de knoppen dezelfde lampjes als de les', () => {
      expect(L, slug).toBeTruthy();
      const ids = d.inputs.map((i) => i.id);
      expect(ids.sort()).toEqual(L.inputs.map((i) => i.id).sort());
      for (let n = 0; n < 1 << ids.length; n++) {
        const s: State = Object.fromEntries(ids.map((id, k) => [id, !!((n >> k) & 1)]));
        const v = diagramValues(d, s), leds = L.logic(s, {}, {});
        for (const lamp of d.lamps) expect(v[lamp.from], slug + ' ' + JSON.stringify(s) + ' ' + lamp.led).toBe(!!leds[lamp.led]);
      }
    });
    it(slug + ': gebruikt de blokjes die ook op het bord staan', () => {
      const types = allParts(L).filter((p) => p.t === 'chip').map((p) => (p as { type: string }).type);
      for (const type of Object.values(d.chips)) expect(types).toContain(type);
    });
    it(slug + ': laat de proeven alleen naar bestaande poorten wijzen', () => {
      const gates = d.gates.map((g) => g.id);
      for (const p of PROEVEN[slug] ?? []) for (const k of p.kijk ?? []) expect(gates).toContain(k);
      expect(diagramSvg(d, {})).toContain('<svg');
    });
  }
});
