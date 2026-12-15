import { describe, expect, it, vi } from 'vitest';

/*
 * Tekst in een tekening moet binnen het plaatje blijven (viewBox 0 0 240 120), in het Nederlands én in het Engels.
 * De tekeningen gebruiken een letter met vaste breedte (JetBrains Mono, 0,6 × de lettergrootte per teken),
 * dus de breedte van een tekst is goed uit te rekenen zonder browser.
 * Aanleiding: bij Aandacht liep de zin "De kat zat op de mat, want hij was moe." op de laptop rechts uit het plaatje.
 */
const W = 240, H = 120;
const size = (cls: string[]): number =>
  cls.includes('t-lcdtx') ? 24 : cls.includes('t-big') ? 20 : cls.includes('t-small') ? 11 : cls.includes('t-tiny') ? 8 : cls.includes('t-ok') || cls.includes('t-bad') ? 16 : cls.includes('t-note') ? 12 : 13;

function overflow(svg: string): string[] {
  const out: string[] = [];
  /* Tekst in een gedraaide, geschaalde of verschoven groep (poortnamen) of in een bewegende groep (zoals t-slide,
     die met opzet in en uit beeld schuift) rekenen we niet na. */
  const skip: boolean[] = [];
  for (const m of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text x="([-\d.]+)" y="([-\d.]+)" class="([^"]*)">([\s\S]*?)<\/text>/g)) {
    if (m[0] === '</g>') { skip.pop(); continue; }
    if (m[0].startsWith('<g')) { skip.push(/transform=|t-(slide|carry)\b/.test(m[1] ?? '')); continue; }
    if (skip.includes(true)) continue;
    const [, , xs, ys, c, raw] = m;
    const cls = c.split(/\s+/), fs = size(cls), s = raw.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '&');
    const w = [...s].length * fs * (cls.includes('t-note') ? 0.5 : 0.6) + (cls.includes('t-lcdtx') ? 2 * [...s].length : 0);
    const x = +xs, y = +ys, x0 = cls.includes('t-mid') ? x - w / 2 : cls.includes('t-end') ? x - w : x;
    if (x0 < -1 || x0 + w > W + 1 || y - fs * 0.75 < -1 || y + fs * 0.2 > H + 1) out.push(JSON.stringify(s) + ' x ' + x0.toFixed(0) + '..' + (x0 + w).toFixed(0) + ' y ' + y);
  }
  return out;
}

async function allArt(): Promise<[string, string][]> {
  const { lessonArtKeys, lessonArt, makeArt } = await import('../src/lesson-art');
  const { termArtIds, termArt } = await import('../src/term-art');
  const { previewArt } = await import('../src/code-preview');
  const lessons = [
    ...(await import('../src/content/code-lessen')).CODE_LESSONS, ...(await import('../src/content/robot-lessen')).ROBOT_LESSONS,
    ...(await import('../src/content/sensor-lessen')).SENSOR_LESSONS, ...(await import('../src/content/esp32-lessen')).ESP32_LESSONS,
  ];
  const items: [string, string][] = [];
  for (const k of lessonArtKeys()) {
    for (let i = 0; i < k.cards; i++) items.push([k.slug + ':' + i, lessonArt(k.slug, i)]);
    for (let i = 0; i < k.make; i++) items.push([k.slug + ':maak' + i, makeArt(k.slug, i)]);
  }
  for (const id of termArtIds()) items.push(['begrip:' + id, termArt(id)]);
  for (const L of lessons) items.push(['code:' + L.slug, previewArt(L)]);
  return items;
}

describe('tekst in de tekeningen', () => {
  for (const taal of ['nl', 'en'] as const) {
    it('blijft binnen het plaatje (' + taal + ')', async () => {
      vi.resetModules();
      vi.doMock('../src/i18n', async (orig) => ({ ...(await orig<typeof import('../src/i18n')>()), lang: taal, ...(taal === 'nl' ? { t: (x: string) => x } : {}) }));
      if (taal === 'en') (await import('../src/lang-pack')).fillPack(await import('../src/content/en-pack'));
      const items = await allArt();
      expect(items.length).toBeGreaterThan(500);
      const bad = items.flatMap(([k, svg]) => overflow(svg).map((o) => k + ' ' + o));
      expect(bad).toEqual([]);
      vi.doUnmock('../src/i18n');
    });
  }
  it('vindt tekst die uit het plaatje loopt', () => {
    expect(overflow('<text x="10" y="60" class="t-tx t-small">De kat zat op de mat, want hij was moe.</text>')).toHaveLength(1);
    expect(overflow('<text x="20" y="40" class="t-tx">De kat zat op de mat,</text>')).toEqual([]);
  });
});
