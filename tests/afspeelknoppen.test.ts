import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/*
 * Voorbeelden en animaties spelen vanzelf en blijven herhalen zolang ze in beeld zijn (Rene, 17 dec 2026:
 * "Verwijder knoppen zoals speel het voorbeeld af. Dit moet automatisch gaan afspelen en in loopjes blijven.").
 * Alleen een klein pauzeicoon mag blijven. Wie minder beweging wil, ziet een stilstaand beeld.
 */
const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true })
  .flatMap((e) => e.isDirectory() ? files(join(dir, e.name)) : e.name.endsWith('.ts') ? [join(dir, e.name)] : []);
const src = files('src').map((f) => [f, readFileSync(f, 'utf8')] as const);
const NL = /\b(speel|start|stop|bekijk)\b[^']*\b(voorbeeld|animatie)\b|voorbeeldstap|afspelen|\bspeel\b[^']*\baf\b|laat vollopen/i;
/** Knopteksten zijn kort; langere zinnen met zulke woorden zijn uitleg. */
const short = (x: string): boolean => x.trim().split(/\s+/).length <= 6;
const EN = /\b(play|start|stop|watch|run)\b[^"']*\b(example|animation)\b|\breplay\b|fill it up/i;

describe('geen afspeelknoppen voor voorbeelden', () => {
  it('heeft geen schermtekst die een voorbeeld of animatie laat starten', () => {
    const bad = src.flatMap(([f, s]) => [...s.matchAll(/\bt\('([^']*)'\)/g)].map((m) => m[1]).filter((x) => short(x) && NL.test(x)).map((x) => f + ': ' + x));
    expect(bad).toEqual([]);
  });
  it('heeft geen Engelse vertaling voor zo\'n knop', () => {
    const en = readFileSync('src/content/en-ui.ts', 'utf8');
    const bad = [...en.matchAll(/^\s*(['"])(.*?)\1:\s*(['"])(.*?)\3,?$/gm)].filter((m) => short(m[2]) && (NL.test(m[2]) || EN.test(m[4]))).map((m) => m[2] + ' → ' + m[4]);
    expect(bad).toEqual([]);
  });
  it('zet geen afspeelknop bij een voorproef of bewegende tekening', () => {
    for (const [f, s] of src) expect(s, f).not.toMatch(/data-(play-art|scene-play|fill)\b|teaser-controls/);
  });
  it('laat voorproefjes vanzelf lopen, in beeld en met oog voor minder beweging', () => {
    const teaser = readFileSync('src/lesson-teaser.ts', 'utf8');
    expect(teaser).toMatch(/IntersectionObserver/);
    expect(teaser).toMatch(/reducedMotion\(\)/);
    expect(teaser).not.toMatch(/auto\s*=\s*false/);
  });
});
