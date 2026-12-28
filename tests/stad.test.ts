import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { city, districtSvg } from '../src/stad.ts';
import { PATHS, pathItems } from '../src/paths.ts';

describe('Schakelstad', () => {
  it('heeft een wijk per pad met een gebouw per les', () => {
    const ds = city(nl, { done: {} });
    for (const d of ds) expect(d.plots.length, d.key).toBe(pathItems(nl, PATHS.find((p) => p.key === d.key)!).length);
    expect(ds.map((d) => d.key)).toContain('computer');
  });

  it('toont klaar, echt gebouwd en de volgende les', () => {
    const items = pathItems(nl, PATHS[0]);
    const s = { done: { [items[0].slug]: true, [items[1].slug]: true }, started: { [items[2].slug]: 1 }, builder: { builds: [items[1].slug] } };
    const plots = city(nl, s)[0].plots;
    expect(plots.slice(0, 4).map((p) => p.status)).toEqual(['klaar', 'gebouwd', 'bezig', 'nieuw']);
    expect(plots.filter((p) => p.next).map((p) => p.slug)).toEqual([items[2].slug]);
    const svg = districtSvg(city(nl, s)[0]);
    expect(svg).toContain('lamp-dot');
    expect(svg.match(/<a /g)?.length).toBe(items.length);
  });

  it('zet geen twee gebouwen op dezelfde plek', () => {
    for (const d of city(nl, { done: {} })) expect(new Set(d.plots.map((p) => p.u + ',' + p.v)).size, d.key).toBe(d.plots.length);
  });
});
