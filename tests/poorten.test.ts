import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { allParts, type State } from '../src/core.ts';
import { PROEVEN } from '../src/content/proberen.ts';
import { DIAGRAMS, VRAGEN, diagramDelen, diagramDoos, diagramSvg, diagramValues, lampGroups } from '../src/poorten.ts';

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
    it(slug + ': zet geen poorten over elkaar heen', () => {
      for (const g of d.gates) for (const h of d.gates) if (g !== h && Math.abs(g.x - h.x) < 70) expect(Math.abs(g.y - h.y), slug + ' ' + g.id + '/' + h.id).toBeGreaterThanOrEqual(60);
    });
    it(slug + ': laat geen draad door een poort lopen', () => {
      for (const w of d.wires) {
        const segs = [...w.d.matchAll(/M(-?[\d.]+) (-?[\d.]+)([HV])(-?[\d.]+)/g)].map((m) => ({ x: +m[1], y: +m[2], dir: m[3], to: +m[4] }));
        for (const sg of segs) for (const g of d.gates) {
          if (g.id === w.from) continue;
          const top = g.y - 22, bottom = g.y + 22, left = g.x + 4, right = g.x + 58;
          const hit = sg.dir === 'H' ? sg.y > top && sg.y < bottom && Math.max(sg.x, sg.to) > left && Math.min(sg.x, sg.to) < right
            : sg.x > left && sg.x < right && Math.max(sg.y, sg.to) > top && Math.min(sg.y, sg.to) < bottom;
          expect(hit, slug + ': draad van ' + w.from + ' door poort ' + g.id).toBe(false);
        }
      }
    });
    it(slug + ': heeft voor elk lampje een vraag, en de lagen Doos en Delen', () => {
      for (const l of d.lamps) {
        const v = VRAGEN[slug]?.[l.led];
        expect(v, slug + ' ' + l.led).toBeTruthy();
        expect(v!.vraag[0]).toMatch(/\?$/); expect(v!.vraag[1]).toMatch(/\?$/);
      }
      const groups = lampGroups(d, slug);
      for (const g of groups) expect(g.gates.length + g.inputs.length).toBeGreaterThan(0);
      expect(diagramDoos(d, {}, slug, {})).toContain('doos-q');
      expect(diagramDelen(d, {}, slug, {})).toContain('<svg');
    });
  }
});
