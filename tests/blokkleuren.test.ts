import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

/* Blokken hebben witte tekst. Zonder eigen achtergrond zie je een blok niet op de lichte werkplek. */
describe('blokkleuren', () => {
  it('geeft elke groep blokken een eigen achtergrond', () => {
    const code = readFileSync('src/code.ts', 'utf8'), css = readFileSync('src/code.css', 'utf8');
    const union = code.match(/const PALETTE: \{ kind: Kind; group: ([^;]+);/)![1];
    const groups = [...union.matchAll(/'([a-z]+)'/g)].map((m) => m[1]);
    expect(groups.length).toBeGreaterThan(5);
    expect(groups.filter((g) => !new RegExp('\\.g-' + g + ' \\{ background: #').test(css))).toEqual([]);
  });
});
