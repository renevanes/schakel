import { describe, expect, it } from 'vitest';
import { cleanNotes, emptyNotes, isPinned, togglePin } from '../src/notities.ts';

describe('mijn notities', () => {
  it('pint een begrip vast en maakt het weer los, zonder de aantekening te bewaren', () => {
    let n = togglePin(emptyNotes(), 'transformer');
    n = togglePin(n, 'embedding');
    expect(n.ids).toEqual(['transformer', 'embedding']);
    expect(n.cur).toBe('embedding');
    n = { ...n, text: { embedding: 'rij getallen' } };
    n = togglePin(n, 'embedding');
    expect(isPinned(n, 'embedding')).toBe(false);
    expect(n.text.embedding).toBeUndefined();
    expect(n.cur).toBe('transformer');
  });
  it('laat onbekende begrippen en kapotte opslag vallen', () => {
    const n = cleanNotes({ ids: ['led', 'bestaatniet', 'led', 3], text: { led: 'lampje', bestaatniet: 'x' }, open: true, cur: 'bestaatniet' }, (id) => id === 'led');
    expect(n).toEqual({ ids: ['led'], text: { led: 'lampje' }, open: true, cur: 'led' });
    expect(cleanNotes('rommel', () => true)).toEqual({ ids: [], text: {}, open: false, cur: undefined });
  });
});
