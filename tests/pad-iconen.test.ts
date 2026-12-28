import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PATHS } from '../src/paths.ts';
import { nl } from '../src/content/nl.ts';

/* Een pad of hoofdstuk met een icoonnaam die niet in ICONS (src/shared.ts) staat, toont een leeg vakje (gevonden bij AI goed gebruiken, 21 dec 2026). */
const src = readFileSync('src/shared.ts', 'utf8');
const blok = src.slice(src.indexOf('const ICONS'), src.indexOf('\n};', src.indexOf('const ICONS')));
const namen = new Set([...blok.matchAll(/^ {2}([a-z]+): '/gm)].map((m) => m[1]));

describe('Iconen van paden en hoofdstukken', () => {
  it('elk pad en elk hoofdstuk heeft een icoon dat echt iets tekent', () => {
    expect(namen.size).toBeGreaterThan(20);
    expect(PATHS.filter((p) => !namen.has(p.icon)).map((p) => p.key + ': ' + p.icon)).toEqual([]);
    expect(nl.chapters.filter((c) => !namen.has(c.icon)).map((c) => c.title + ': ' + c.icon)).toEqual([]);
  });
});
