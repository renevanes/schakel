import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';

/*
 * Vakjes in een overzicht zijn allemaal even groot (wens Rene, 23 dec 2026). De regel staat op één plek, in
 * src/overzicht.css. Deze test houdt tegen dat een overzicht daar uitvalt of dat een ander stijlblad de regel ongedaan maakt.
 */
const zonder = (s: string): string => s.replace(/\/\*[^]*?\*\//g, '');
const overzicht = zonder(readFileSync('src/overzicht.css', 'utf8'));
const gelijk = overzicht.match(/:root :is\(([^)]*)\) \{ grid-auto-rows: 1fr; \}/)?.[1].split(',').map((s) => s.trim()) ?? [];
const css = readdirSync('src').filter((f) => f.endsWith('.css') && f !== 'overzicht.css').map((f) => zonder(readFileSync('src/' + f, 'utf8'))).join('\n');
const regels = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]] as const);

describe('vakjes in overzichten zijn even groot', () => {
  it('geldt voor elk soort overzicht', () => {
    for (const k of ['.lesson-rows', '.path', '.pad-route', '.path-cards', '.sq-grid', '.ow-grid', '.ow-chs', '.ai-ingangen', '.tiles', '.term-grid', '.bron-lijst', '.badge-grid', '.gallery', '.city']) expect(gelijk, k).toContain(k);
  });
  /* term-cards is lopende uitleg bij een begrip, geen vakjes. */
  it('gebruikt voor elke lijst met lessen een van deze overzichten', () => {
    const bron = ['src', 'src/organisatie'].flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => readFileSync(d + '/' + f, 'utf8'))).join('\n');
    const lijsten = [...bron.matchAll(/<(?:ol|ul) class="([^"'$]*(?:-rows|-cards|-tiles|term-grid|sq-grid|ow-grid|badge-grid)[^"'$]*)"/g)].map((m) => m[1].split(/\s+/)).filter((k) => !k.includes('term-cards'));
    expect(lijsten.length).toBeGreaterThan(5);
    for (const k of lijsten) expect(k.some((x) => gelijk.includes('.' + x)), k.join(' ') + ' staat niet in src/overzicht.css').toBe(true);
  });
  it('is nergens ongedaan gemaakt', () => {
    for (const [sel, body] of regels) {
      const lijst = gelijk.filter((k) => sel.split(',').some((s) => s.trim().endsWith(k)));
      if (!lijst.length) continue;
      expect(body, sel).not.toMatch(/grid-auto-rows|align-items:\s*(flex-)?(start|end|center)|flex-direction:\s*column/);
    }
  });
});
