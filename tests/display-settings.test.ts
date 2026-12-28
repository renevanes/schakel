import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cleanDisplay, DEFAULT_DISPLAY } from '../src/display-settings.ts';

describe('weergavevoorkeuren', () => {
  it('volgt het toestel bij een nieuwe of ongeldige instelling', () => {
    for (const data of [null, 1, [], 'donker', {}]) expect(cleanDisplay(data)).toEqual(DEFAULT_DISPLAY);
  });
  it('houdt geldige keuzes, negeert onbekende velden en vervangt ongeldige waarden', () => {
    expect(cleanDisplay({theme:'dark', contrast:'more', size:'largest', font:'clear', motion:'reduce', sam:'lichtje', extra:8})).toEqual({
      theme: 'dark', contrast: 'more', size: 'largest', font: 'clear', motion: 'reduce', sam: 'lichtje',
    });
    expect(cleanDisplay({theme:'sepia', size:125, font:'clear', motion:'always', sam:'robot'})).toEqual({...DEFAULT_DISPLAY, font:'clear'});
  });
  it('toont standaard Sam als bol (keuze Rene, 14 dec 2026)', () => {
    expect(DEFAULT_DISPLAY.sam).toBe('bol');
  });
});

describe('uiterlijk van Sam', () => {
  it('heeft voor elke keuze een eigen plaatje met unieke id\'s', async () => {
    const { samAvatar } = await import('../src/sam-avatars.ts');
    const { DISPLAY_CHOICES } = await import('../src/display-settings.ts');
    for (const look of DISPLAY_CHOICES.sam) {
      const a = samAvatar(look), b = samAvatar(look);
      expect(a).toContain('class="sam-portrait sam-' + look + '"');
      const ids = (s: string) => [...s.matchAll(/id="([^"]+)"/g)].map(m => m[1]);
      expect(ids(a).some(id => ids(b).includes(id))).toBe(false);
    }
  });

  it('laat elk uiterlijk rustig bewegen, en staat stil als iemand minder beweging wil', async () => {
    const { samAvatar } = await import('../src/sam-avatars.ts');
    const { DISPLAY_CHOICES } = await import('../src/display-settings.ts');
    const css = readFileSync('src/sam.css', 'utf8');
    const rustig = css.match(/@media \(prefers-reduced-motion: no-preference\) \{([\s\S]*?)\n\}/)?.[1] ?? '';
    for (const look of DISPLAY_CHOICES.sam) {
      for (const deel of ['sam-lijf', 'sam-blik', 'sam-ogen', 'sam-mond']) expect(samAvatar(look), look).toContain('class="' + deel + '"');
      expect(rustig, look).toContain('.sam-' + look + ' .sam-lijf {');
    }
    expect(css.replace(rustig, '')).not.toMatch(/\.sam-portrait[^{]*\{[^}]*animation:(?! none)/);
  });
});
