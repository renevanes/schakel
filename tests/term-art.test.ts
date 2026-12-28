import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { theoryModules } from '../src/content/theorie.ts';
import { theoryPicture } from '../src/course-pictures.ts';
import { VAKTERMEN } from '../src/content/vaktermen.ts';
import { termArt, termArtIds, theoryArt, theoryArtKeys } from '../src/term-art.ts';

describe('de tekeningen bij begrippen', () => {
  /* Vaktermen (src/content/vaktermen.ts) hebben nog geen eigen tekening. */
  it('geven elk begrip een eigen tekening met onderschrift', () => {
    for (const id of Object.keys(nl.glossary)) {
      if (VAKTERMEN[id]) continue;
      const html = termArt(id);
      expect(html, id).toContain('<svg');
      expect(html, id).toMatch(/<figcaption>[^<]{10,}<\/figcaption>/);
    }
  });
  it('maken geldige svg zonder lege of kapotte waarden', () => {
    for (const id of termArtIds()) {
      const html = termArt(id);
      expect(html, id).not.toMatch(/NaN|undefined|,<|>,/);
      expect((html.match(/<g\b/g) ?? []).length, id).toBe((html.match(/<\/g>/g) ?? []).length);
    }
  });
  it('vullen theoriekaarten die nog alleen tekst hadden, en wijzen alleen naar bestaande kaarten', () => {
    const mods = new Map(theoryModules().map((m) => [m.slug, m]));
    for (const [key, art] of theoryArtKeys()) {
      const [slug, k] = key.split(':');
      const card = mods.get(slug)?.cards[Number(k)];
      expect(card, key).toBeTruthy();
      expect(card?.w, key).toBeUndefined();
      expect(theoryPicture(slug, Number(k)), key + ' heeft al een plaatje').toBe('');
      expect(termArtIds(), key).toContain(art);
      expect(theoryArt(slug, Number(k))).toContain('<svg');
    }
  });
});
