import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { symbol, icon } from '../src/icons.ts';
import { tx } from '../src/term-art.ts';
import { lessonBadges, STAMP_ICONS } from '../src/stempels.ts';
import { nl as C } from '../src/content/nl.ts';

/*
 * Geen emoji op de site (14 dec 2026). Rene vindt 🎯, 💡, 🔥 en dergelijke "te standaard AI".
 * Schakel gebruikt eigen lijniconen (src/icons.ts) en zelfgetekende SVG. Ook tekens als ☀, ☂ en ⚡
 * worden op een telefoon vaak als gekleurde emoji getoond; in tekeningen schrijf je daarom {sun}, {rain} of {bolt}
 * en tekent tx() in term-art.ts het icoon.
 * Toegestaan blijven gewone leestekens die nooit als emoji verschijnen: pijlen ↔ ↗, © en ™.
 */
const ALLOWED = new Set(['↔', '↗', '©', '™']);
const PICTO = /\p{Extended_Pictographic}|️/gu;

const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : /\.(ts|css|html|json|webmanifest)$/.test(f) ? [p] : [];
});

describe('geen emoji als icoon', () => {
  it('heeft nergens in de site een emoji staan, ook niet in de Engelse vertaling', () => {
    const found: string[] = [];
    for (const f of [...files('src'), 'index.html', ...files('public')]) {
      readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
        const bad = [...line.matchAll(PICTO)].map((m) => m[0]).filter((c) => !ALLOWED.has(c));
        if (bad.length) found.push(f + ':' + (i + 1) + ' ' + bad.join(' '));
      });
    }
    expect(found).toEqual([]);
  });

  it('geeft elke badge en stempel een getekend icoon', () => {
    const store = { done: {} };
    const names = [...lessonBadges(C, store).map((b) => b.icon), ...STAMP_ICONS.filter(Boolean)];
    for (const n of names) expect(n, n).toMatch(/^[a-z0-9-]+$/);
    for (const n of STAMP_ICONS.filter(Boolean)) expect(icon(n), n).toContain('<svg');
  });

  it('tekent zon, maan, regen, bliksem en weegschaal in een tekening in plaats van een teken', () => {
    for (const n of ['sun', 'moon', 'rain', 'bolt', 'scales']) {
      const out = tx(60, 40, '{' + n + '} 1', 'mid small');
      expect(out).toContain('class="sym ' + n);
      expect(out).not.toContain('{' + n + '}');
      expect(symbol(n, 0, 0, 12)).toMatch(/^<path d="M/);
    }
  });
});
