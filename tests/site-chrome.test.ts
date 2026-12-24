import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Versie en informatie in de navigatie', () => {
  const html = readFileSync('index.html', 'utf8');
  const app = readFileSync('src/main.ts', 'utf8');
  const pages = readFileSync('src/pages.ts', 'utf8');
  const css = readFileSync('src/styles.css', 'utf8');

  it('toont weergave, taal en versie als eigen knoppen in de kop, niet in de vaste tabbalk (keuze Rene, 14 dec 2026)', () => {
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
    const dock = html.match(/<div class="dock">([\s\S]*?)<\/div>/)?.[1];
    expect(header).toContain('id="head-display"');
    expect(header).toContain('id="lang"');
    /* Sinds versie 1 (20 dec 2026) heet Schakel geen bèta meer: de kop zegt Versie. */
    expect(header).toMatch(/href="#nieuw"><span data-t>Versie<\/span> <span id="head-version">/);
    expect(html).not.toMatch(/[Bb]èta/);
    expect(app).toContain("$('#head-version').textContent = VERSION");
    expect(app).toContain("$('#head-display').innerHTML = displaySwitch()");
    /* Het menu Weergave is alleen voor het beeld: geen taal, versie, Sam of voorlezen (Rene, 14 dec 2026). */
    const menu = readFileSync('src/display-menu.ts', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(menu).not.toMatch(/VERSION|#nieuw|data-display-lang|setLang|samLookRow|data-sam-look|speak|speech/);
    expect(dock).toContain('data-tab="meer"');
    expect(dock).not.toMatch(/<footer|#nieuw|#over/);
  });

  it('houdt alle vijf tabs bedienbaar en geeft de huidige tab een zichtbaar teken', () => {
    const dock = html.match(/<div class="dock">([\s\S]*?)<\/div>/)?.[1];
    expect([...dock?.matchAll(/data-tab="([^"]+)"/g) ?? []].map((link) => link[1]))
      .toEqual(['start', 'ontdekken', 'leren', 'begrippen', 'meer']);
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
