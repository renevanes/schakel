import { describe, expect, it } from 'vitest';
import { cleanName, decodeGroup, decodeStand, encodeGroup, encodeStand, newGroupId, standDone, standFor } from '../src/groep-core';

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
});
