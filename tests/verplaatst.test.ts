import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { KIJK_DATA } from '../src/content/kijk-index.gen.ts';
import { VERPLAATST } from '../src/content/verplaatst.ts';
import { moveProgress } from '../src/progress-core.ts';
import type { Store } from '../src/shared.ts';

const slugs = new Set(KIJK_DATA.flatMap((c) => c.lessons.map((l) => l.slug)));

describe('verplaatste lessen', () => {
  it('wijzen naar een les die bestaat, en de oude naam komt nergens meer voor', () => {
    const src = ['src/content/leerroutes.ts', 'src/content/uitstapjes.ts', 'src/content/kernpunten.ts', 'src/content/term-links.ts', 'src/content/pad-programma.ts'].map((f) => readFileSync(f, 'utf8')).join('\n');
    for (const [from, to] of Object.entries(VERPLAATST)) {
      expect(slugs.has(to), to).toBe(true);
      expect(slugs.has(from), from).toBe(false);
      expect(src.includes("'" + from + "'"), from).toBe(false);
    }
  });
  it('nemen de voortgang mee naar de nieuwe les', () => {
    const store: Store = { done: { 'app-watt-en-wattuur': true, 'ai-ai-laat-programmeren': true, 'prog-ai-hoe-een-ai-code-schrijft': false }, have: {}, test: {}, order: [],
      started: { 'app-lading-als-buffer': 5 }, looked: { 'ai-woorden-als-getallen': 2 }, levels: { 'app-het-lampje-dimmen': 'maker' } };
    expect(moveProgress(store, VERPLAATST)).toBe(true);
    expect(store.done).toEqual({ 'app-watt-en-kilowattuur': true, 'prog-ai-hoe-een-ai-code-schrijft': false });
    expect(store.started).toEqual({ 'vak-lading-als-buffer': 5 });
    expect(store.looked).toEqual({ 'ai-rekenen-met-woorden': 2 });
    expect(store.levels).toEqual({ 'vak-het-lampje-dimmen': 'maker' });
    expect(moveProgress(store, VERPLAATST)).toBe(false);
  });
});
