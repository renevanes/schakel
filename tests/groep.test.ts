import { describe, expect, it } from 'vitest';
import { LEER_ROUTES, routeOf } from '../src/content/leerroutes';
import { cleanName, decodeGroup, decodeStand, encodeGroup, encodeStand, newGroupId, routeChapters, routeGroup, standDone, standFor, teamOverview } from '../src/groep-core';

const g = { id: 'abc23xyz', name: 'Robotclub', lessons: ['je-eerste-lampje', 'hallo-bordje', 'rij-naar-de-vlag'] };

describe('groepen zonder server', () => {
  it('zet een groep in een link en weer terug', () => {
    expect(decodeGroup(encodeGroup(g))).toEqual(g);
    expect(decodeGroup('onzin')).toBeNull();
    expect(decodeGroup(encodeGroup({ ...g, lessons: [] }))).toBeNull();
  });
  it('maakt een stand uit de eigen voortgang', () => {
    const s = standFor(g, 'Robotfan', { done: { 'je-eerste-lampje': true, 'hallo-bordje': true }, builder: { builds: ['je-eerste-lampje'] } }, '2026-12-08');
    expect(s.marks).toBe('210');
    expect(standDone(s.marks)).toBe(2);
    expect(decodeStand(encodeStand(s))).toEqual(s);
  });
  it('weigert een kapotte of vreemde stand', () => {
    expect(decodeStand(encodeStand({ group: 'abc', nick: 'x', marks: '01a', at: '2026-12-08' }))).toBeNull();
    expect(decodeStand('')).toBeNull();
  });
  it('maakt bijnamen veilig en kort', () => {
    expect(cleanName('  <b>Super  Sam</b> ')).toBe('bSuper Sam/b');
    expect(cleanName('x'.repeat(50)).length).toBe(24);
    expect(newGroupId(() => 0.5)).toMatch(/^[a-z2-9]{8}$/);
  });
  it('een stand bij losse lessen heeft altijd een bijnaam', () => {
    expect(decodeStand(encodeStand({ group: 'abc', nick: '', marks: '01', at: '2026-12-08' }))).toBeNull();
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
  it('stuurt alleen hoofdstukken die af zijn en of de route af is', () => {
    const done = Object.fromEntries(chs[0].lessons.map((s) => [s, true]));
    const s = standFor(rg, '', { done }, '2026-12-17', 'k7mq2xpa');
    expect(s.chapters).toEqual([chs[0].id]);
    expect(s.finished).toBe(false);
    expect(s.nick).toBe('');
    const back = decodeStand(encodeStand(s))!;
    expect(back).toEqual(s);
    expect(Object.keys(JSON.parse(atob(encodeStand(s).replace(/-/g, '+').replace(/_/g, '/')))).sort()).toEqual(['a', 'c', 'g', 't', 'w']);
    const all = Object.fromEntries(rg.lessons.map((x) => [x, true]));
    expect(standFor(rg, 'Sam', { done: all }, '2026-12-17', 'k7mq2xpa')).toMatchObject({ nick: 'Sam', finished: true, chapters: chs.map((c) => c.id) });
  });
  it('een naam staat er alleen bij als de deelnemer dat kiest', () => {
    const s = standFor(rg, '', { done: {} }, '2026-12-17', 'k7mq2xpa');
    expect(encodeStand(s)).not.toContain('Sam');
    expect(decodeStand(encodeStand({ ...s, nick: '<b>Sam</b>' }))!.nick).toBe('bSam/b');
    expect(decodeStand(encodeStand({ ...s, who: '' }))).toBeNull();
  });
  it('toont aantallen per hoofdstuk', () => {
    const ov = teamOverview(rg, [
      { chapters: [chs[0].id, chs[1].id] },
      { chapters: [chs[0].id] },
      { chapters: chs.map((c) => c.id), finished: true },
    ]);
    expect(ov.total).toBe(3);
    expect(ov.finished).toBe(1);
    expect(ov.chapters[0]).toEqual({ id: chs[0].id, done: 3 });
    expect(ov.chapters[1]).toEqual({ id: chs[1].id, done: 2 });
    expect(ov.chapters.at(-1)!.done).toBe(1);
  });
});
