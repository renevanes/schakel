import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Versie en informatie in de navigatie', () => {
  const html = readFileSync('index.html', 'utf8');
  const app = readFileSync('src/main.ts', 'utf8');
  const pages = readFileSync('src/pages.ts', 'utf8');
  const css = readFileSync('src/styles.css', 'utf8');

  it('toont het actuele versienummer naast Bèta, niet in de vaste tabbalk', () => {
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
    const dock = html.match(/<div class="dock">([\s\S]*?)<\/div>/)?.[1];
    expect(header).toMatch(/href="#nieuw"><span data-t>Bèta<\/span> <span id="head-version">/);
    expect(app).toContain("$('#head-version').textContent = VERSION");
    expect(dock).toContain('data-tab="meer"');
    expect(dock).not.toMatch(/<footer|#nieuw|#over/);
  });

  it('houdt alle vijf tabs bedienbaar en geeft de huidige tab een zichtbaar teken', () => {
    const dock = html.match(/<div class="dock">([\s\S]*?)<\/div>/)?.[1];
    expect([...dock?.matchAll(/data-tab="([^"]+)"/g) ?? []].map((link) => link[1]))
      .toEqual(['start', 'leren', 'bestellen', 'begrippen', 'meer']);
    const tab = css.match(/\.tabs a \{([^}]+)\}/)?.[1] ?? '';
    for (const axis of ['width', 'height']) {
      const px = Number(tab.match(new RegExp('min-' + axis + ': (\\d+)px'))?.[1]);
      expect(px).toBeGreaterThanOrEqual(44);
    }
    const current = css.match(/\.tabs a\[aria-current="page"\] \{([^}]+)\}/)?.[1];
    expect(current).toContain('text-decoration: underline');
    expect(app).toContain("setAttribute('aria-current', 'page')");
    expect(css.match(/\.dock \{([^}]+)\}/)?.[1]).toContain('env(safe-area-inset-bottom, 0px)');
  });

  it('houdt de versie-informatie en het colofon bereikbaar via Meer', () => {
    const more = pages.split('export function renderMore')[1]?.split('export function renderAbout')[0];
    expect(more).toContain("item('#nieuw', t('Wat is er nieuw'), t('Versie ') + VERSION");
    expect(more).toContain("item('#over', t('Over Schakel')");
  });
});
