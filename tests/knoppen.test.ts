import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';

/*
 * Knoppen blijven compact en in verhouding (13 dec 2026). Rene zag op zijn telefoon knoppen als torens:
 * twee knoppen naast elkaar met een vaste smalle breedte, zodat de tekst over vijf regels liep, en iconen
 * die de hele knop vulden. Deze tests houden die fouten tegen.
 */
const css = readdirSync('src').filter((f) => f.endsWith('.css')).map((f) => readFileSync('src/' + f, 'utf8')).join('\n').replace(/\/\*[^]*?\*\//g, '');
const rules = (sel: RegExp): string[] => (css.match(/[^{}]*\{[^{}]*\}/g) ?? []).filter((r) => sel.test(r.split('{')[0]));
const px = (rule: string, prop: string): number[] => [...rule.matchAll(new RegExp('(?:^|[;{\\s])' + prop + ':\\s*(\\d+)px', 'g'))].map((m) => +m[1]);

describe('knoppen in verhouding', () => {
  it('geeft elk lijnicoon (.ic) een standaardmaat, zodat het nooit de hele knop vult', () => {
    expect(rules(/^\s*\.ic\s*$/).join(' ')).toMatch(/width:\s*1\.25em/);
  });
  it('laat een gewone knop met zijn tekst meegroeien in plaats van een vaste smalle breedte', () => {
    const base = rules(/^\s*\.btn\s*$/)[0];
    expect(base).toMatch(/flex:\s*1 1 auto/);
  });
  it('houdt knoppen laag: geen knop hoger dan 48 px als minimum', () => {
    for (const r of rules(/\.btn\b|\.pill\b/)) for (const h of px(r, 'min-height')) expect(h, r.trim().slice(0, 120)).toBeLessThanOrEqual(48);
  });
  it('maakt de knoppen in de kop niet groter dan 32 px', () => {
    for (const r of rules(/\.top \.pill|\.head-search/)) for (const h of px(r, 'min-height')) expect(h, r).toBeLessThanOrEqual(32);
  });
  it('zet geen groot tekening-icoon (.icon, 40 px) op ware grootte in een knop', () => {
    expect(css).toMatch(/:is\(\.btn, \.pill, \.chip, \.letters button\) \.icon \{ width: 20px; height: 20px; \}/);
  });
});

describe('korte knopteksten', () => {
  const src = readdirSync('src').filter((f) => f.endsWith('.ts')).map((f) => [f, readFileSync('src/' + f, 'utf8')] as const);
  it('zet in een knop hooguit vier woorden en 24 tekens (Rene, 13 dec 2026)', () => {
    const re = /class="btn[^"]*"[^>]*>' \+ (?:(?:btnIcon|icon)\('[^']*'\) \+ )?t\('([^']*)'\)\s*\+\s*'<\/(?:a|button)>/g;
    const long = src.flatMap(([f, s]) => [...s.matchAll(re)].map((m) => m[1]).filter((x) => x.trim().split(/\s+/).length > 4 || x.length > 24).map((x) => f + ': ' + x));
    expect(long).toEqual([]);
  });
  it('zet geen lesnaam of chipnaam in een knop: die staat als tekst erboven', () => {
    for (const [f, s] of src) expect(s, f).not.toMatch(/t\('(?:Ga verder|Begin): '\)|t\('Alles over de '\)|class="resume"/);
  });
  /* 15 dec 2026: op het begripscherm liep de naam van het vorige begrip uit de knop, zoals "Dichtstbijzijnde buren (k-nearest neighbours)".
     Een naam van een les, begrip, proefje of spel komt daarom nooit in een knop; gebruik nameLinks uit icons.ts of zet de naam erboven. */
  it('zet geen naam uit de inhoud (title of begrip) in een knop', () => {
    const re = /class="btn[^"]*"[^>]*>'((?:(?!<\/(?:a|button)>)[^])*?)<\/(?:a|button)>/g;
    const bad = src.flatMap(([f, s]) => [...s.matchAll(re)].filter((m) => /\.title\b|glossary\[[^\]]+\]\.t\b/.test(m[1])).map((m) => f + ': ' + m[0].slice(0, 140)));
    expect(bad).toEqual([]);
  });
  /* Ook 15 dec: Met echte onderdelen liep op 320 px uit een knop die niet mocht afbreken en geen eigen breedte had. */
  it('laat knoptekst afbreken als de knop smal kan worden of overloop verstopt', () => {
    for (const r of rules(/\.btn\b/)) expect(/white-space:\s*nowrap/.test(r) && /overflow:\s*hidden|flex-basis:\s*0|max-width/.test(r), r.trim().slice(0, 120)).toBe(false);
  });
  /* 14 dec 2026: in de kijklessen (AI, pc, netwerk, verhaal) stonden Terug en Verder los onder de kaart, met een lege strook eronder. */
  it('zet Terug en Verder in elke lessoort in de vaste balk onderin', () => {
    const bar = rules(/body\.lesmodus \.les-bar/).find((r) => /position:\s*fixed/.test(r)) ?? '';
    expect(bar.split('{')[0]).toContain('.code-nav');
  });
  it('laat onder een les niet meer ruimte dan de balk onderin nodig heeft', () => {
    const pads = rules(/^\s*body\.lesmodus\s*$/).flatMap((r) => [...r.matchAll(/padding-bottom:\s*calc\((\d+)px/g)].map((m) => +m[1]));
    expect(pads.length).toBeGreaterThan(0);
    for (const h of pads) expect(h).toBeLessThanOrEqual(96);
  });
});
