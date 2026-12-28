import { describe, expect, it } from 'vitest';
import { catalogus, dateText } from '../src/content/catalogus.ts';
import { nl } from '../src/content/nl.ts';

const today = new Date().toISOString().slice(0, 10);
const offers = Object.entries(catalogus.onderdelen).flatMap(([id, c]) => c.aanbod.map((a) => ({ id, ...a })));

describe('de catalogus', () => {
  it('heeft voor elk onderdeel tekst, en voor elke tekst een onderdeel', () => {
    expect(Object.keys(catalogus.onderdelen).sort()).toEqual(Object.keys(nl.parts).sort());
  });
  it('heeft een winkel voor elk onderdeel dat een les gebruikt', () => {
    for (const l of nl.lessons) for (const [id] of l.parts) expect(catalogus.onderdelen[id]?.aanbod.length, id).toBeGreaterThan(0);
  });
  it('kent elke winkel en noemt geen winkel die niets verkoopt', () => {
    for (const o of offers) expect(Object.keys(catalogus.winkels), o.id).toContain(o.winkel);
    for (const w of Object.keys(catalogus.winkels)) expect(offers.some((o) => o.winkel === w), w).toBe(true);
  });
  it('biedt een onderdeel maar één keer per winkel aan', () => {
    for (const [id, c] of Object.entries(catalogus.onderdelen)) expect(new Set(c.aanbod.map((a) => a.winkel)).size, id).toBe(c.aanbod.length);
  });
  it('heeft een veilige link naar de site van de winkel', () => {
    for (const o of offers) {
      expect(o.url, o.id).toMatch(/^https:\/\//);
      expect(new URL(o.url).hostname.replace(/^www\./, ''), o.id + ' bij ' + o.winkel).toBe(new URL(catalogus.winkels[o.winkel].site).hostname.replace(/^www\./, ''));
    }
  });
  it('heeft geldige prijzen in euro', () => {
    for (const o of offers) if (o.prijs !== null) {
      expect(o.prijs, o.id).toBeGreaterThan(0);
      expect(Math.round(o.prijs * 100) / 100, o.id).toBe(o.prijs);
    }
  });
  it('zet bij elke prijs een echte datum van nakijken, niet in de toekomst', () => {
    for (const o of offers) {
      expect(o.nagekeken, o.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(o.nagekeken)), o.id).toBe(false);
      expect(o.nagekeken <= today, o.id).toBe(true);
    }
  });
  it('heeft een bestelnummer bij elke winkel met een koppeling, anders kan de prijs niet vanzelf worden bijgewerkt', () => {
    for (const o of offers) if (catalogus.winkels[o.winkel].koppeling) expect(o.bestelnummer, o.id + ' bij ' + o.winkel).toBeTruthy();
  });
  it('heeft een typenummer bij elk blokje', () => {
    for (const id of Object.keys(catalogus.onderdelen)) if (/^c\d/.test(id)) expect(catalogus.onderdelen[id].typenummer, id).toBeTruthy();
  });
  it('schrijft een datum in gewone woorden', () => {
    expect(dateText('2026-12-06', 'nl')).toBe('6 december 2026');
    expect(dateText('2026-12-06', 'en')).toBe('December 6, 2026');
    expect(dateText('2026-12-06', 'nl', true)).toMatch(/^6 dec/);
  });
  it('geeft verzendkosten met een bron en een datum', () => {
    for (const [naam, w] of Object.entries(catalogus.winkels)) if (w.verzending) {
      expect(w.verzending.kosten, naam).toBeGreaterThanOrEqual(0);
      expect(w.verzending.nagekeken, naam).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(() => new URL(w.verzending!.bron), naam).not.toThrow();
    }
  });
});
