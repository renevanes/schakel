/** Een overzicht wordt nooit langer door een knop, en elk hoofdstuk en elke les heeft een plaatje (wens Rene, 24 dec 2026). */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { PATHS, codeSet, pathItems } from '../src/paths.ts';
import { coverArt, makeArt } from '../src/lesson-art.ts';
import { buildThumb } from '../src/item-art.ts';

describe('overzichten', () => {
  it('bladeren in plaats van een lijst die steeds langer wordt', () => {
    const fout = readdirSync('src').filter((f) => f.endsWith('.ts')).flatMap((f) =>
      [...readFileSync('src/' + f, 'utf8').matchAll(/t\('((?:Meer (?:lessen|hoofdstukken|paden|routes|bronnen|begrippen|vragen)|Toon (?:meer|alle|alles))[^']*)'\)/g)].map((m) => f + ': ' + m[1]));
    expect(fout).toEqual([]);
  });
  it('hebben bij elke les een tekening', () => {
    const zonder = PATHS.flatMap((p) => pathItems(nl, p).filter((i) => !(i.lesson ? buildThumb(i.lesson).includes('<svg') : coverArt(i.slug) || makeArt(i.slug, 0) || (p.code && codeSet(p.key).lessons.some((l) => l.slug === i.slug)))).map((i) => p.key + '/' + i.slug));
    expect(zonder).toEqual([]);
  });
});
