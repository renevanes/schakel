import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Versie en informatie in de navigatie', () => {
  const html = readFileSync('index.html', 'utf8');
  const app = readFileSync('src/main.ts', 'utf8');
  const pages = readFileSync('src/pages.ts', 'utf8');

  it('toont het actuele versienummer naast Bèta, niet in de vaste tabbalk', () => {
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
    const dock = html.match(/<div class="dock">([\s\S]*?)<\/div>/)?.[1];
    expect(header).toMatch(/href="#nieuw"><span data-t>Bèta<\/span> <span id="head-version">/);
    expect(app).toContain("$('#head-version').textContent = VERSION");
    expect(dock).toContain('data-tab="meer"');
    expect(dock).not.toMatch(/<footer|#nieuw|#over/);
  });

  it('houdt de versie-informatie en het colofon bereikbaar via Meer', () => {
    const more = pages.split('export function renderMore')[1]?.split('export function renderAbout')[0];
    expect(more).toContain("item('#nieuw', t('Wat is er nieuw'), t('Versie ') + VERSION");
    expect(more).toContain("item('#over', t('Over Schakel')");
  });
});
