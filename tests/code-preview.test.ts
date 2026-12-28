import { describe, expect, it } from 'vitest';
import { codeSet } from '../src/paths.ts';
import { previewArt } from '../src/code-preview.ts';

describe('Zo ziet het eruit bij programmeerlessen', () => {
  for (const k of ['programmeren', 'robots', 'sensoren', 'pico', 'esp32']) for (const L of codeSet(k).lessons)
    it(k + ': ' + L.slug, () => { const svg = previewArt(L); expect(svg).toContain('<svg'); expect(svg).not.toContain('NaN'); expect(svg).not.toMatch(/\b(width|height|r|rx|ry)="-/); });
});
