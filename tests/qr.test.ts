import { describe, expect, it } from 'vitest';
import jsQR from 'jsqr';
import { qrMatrix, qrSvg } from '../src/qr.ts';

/** Lees een QR-code terug zoals een telefoon dat doet: teken hem als plaatje en laat jsQR hem ontcijferen. */
function read(text: string): string | undefined {
  const m = qrMatrix(text), scale = 4, quiet = 4, n = (m.length + quiet * 2) * scale;
  const px = new Uint8ClampedArray(n * n * 4).fill(255);
  m.forEach((row, y) => row.forEach((dark, x) => {
    if (!dark) return;
    for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
      const o = (((y + quiet) * scale + dy) * n + (x + quiet) * scale + dx) * 4; px[o] = px[o + 1] = px[o + 2] = 0;
    }
  }));
  return jsQR(px, n, n)?.data;
}

describe('de QR-codemaker', () => {
  it.each([
    'Schakel',
    'https://renevanes.github.io/schakel/#code-deel-abc',
    'https://renevanes.github.io/schakel/#code-deel-' + 'eyJzdGFydCI6W3siayI6InBsYWF0amUiLCJwIjoiaGFydCJ9XX0'.repeat(6),
    'é ü ñ — 😀',
    'x'.repeat(1200),
  ])('maakt een code die een telefoon kan lezen: %s', (text) => {
    expect(read(text)).toBe(text);
  });
  it('kiest een grotere code voor meer tekst', () => {
    expect(qrMatrix('a').length).toBe(21);
    expect(qrMatrix('a'.repeat(100)).length).toBeGreaterThan(21);
  });
  it('maakt een SVG met een witte rand', () => {
    expect(qrSvg('hoi', 'QR-code')).toMatch(/^<svg class="qr" viewBox="0 0 29 29"/);
  });
});
