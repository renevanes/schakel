import { describe, expect, it } from 'vitest';
import { LEER_ROUTES, routeOf } from '../src/content/leerroutes.ts';
import { readFileSync } from 'node:fs';
import { cleanName, decodeGroup, encodeGroup, newGroupId, routeChapters, routeGroup } from '../src/groep-core.ts';

const g = { id: 'abc23xyz', name: 'Robotclub', lessons: ['je-eerste-lampje', 'hallo-bordje', 'rij-naar-de-vlag'] };

describe('groepen zonder server', () => {
  it('zet een groep in een link en weer terug', () => {
    expect(decodeGroup(encodeGroup(g))).toEqual(g);
    expect(decodeGroup('onzin')).toBeNull();
    expect(decodeGroup(encodeGroup({ ...g, lessons: [] }))).toBeNull();
  });
  it('maakt bijnamen veilig en kort', () => {
    expect(cleanName('  <b>Super  Sam</b> ')).toBe('bSuper Sam/b');
    expect(cleanName('x'.repeat(50)).length).toBe(24);
    const codes = Array.from({ length: 500 }, newGroupId);
    for (const c of codes) expect(c).toMatch(/^[a-hjkmnp-z2-9]{8}$/);
    expect(new Set(codes.join('')).size).toBe(31);
  });
});

describe('groepslink voor een hele route', () => {
  const r = routeOf('ai-op-het-werk')!;
  const rg = routeGroup('abc23xyz', 'Team inkoop', r, 'kort');
  const chs = routeChapters(r, 'kort');

  it('zet alleen de route en de maat in de link, en rekent de lessen uit', () => {
    const code = encodeGroup(rg);
    expect(code.length).toBeLessThan(120);
    expect(decodeGroup(code)).toEqual(rg);
    expect(rg.lessons).toEqual(chs.flatMap((c) => c.lessons));
    expect(chs.every((c) => c.lessons.length > 0)).toBe(true);
    expect(routeChapters(r, 'vak').flatMap((c) => c.lessons).length).toBeGreaterThan(rg.lessons.length);
  });
  it('weigert een onbekende route of maat', () => {
    expect(decodeGroup(encodeGroup({ ...rg, route: { key: 'bestaat-niet', maat: 'kort' } }))).toBeNull();
    expect(decodeGroup(encodeGroup({ ...rg, route: { key: r.key, maat: 'alles' as never } }))).toBeNull();
  });
  it('elke route past in een groepslink', () => {
    for (const x of LEER_ROUTES) for (const m of ['kort', 'volledig', 'vak'] as const) expect(decodeGroup(encodeGroup(routeGroup('abc23xyz', 'Groep', x, m)))?.route).toEqual({ key: x.key, maat: m });
  });
});

/* Geen functies voor leraren of managers (AGENTS.md; plan Schakel 1.0 fase 2, keuze Rene 20 dec 2026): een groep deelt
   alleen lessen of een route. Niemand ziet hoe ver een ander is. */
describe('groepen zonder overzicht van anderen', () => {
  it('stuurt geen stand terug en toont geen deelnemers', () => {
    const src = readFileSync('src/groep.ts', 'utf8') + readFileSync('src/groep-core.ts', 'utf8');
    expect(src).not.toMatch(/encodeStand|teamOverview|members\[|Hoe ver is iedereen/);
  });
});
