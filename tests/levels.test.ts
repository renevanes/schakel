import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { niveausNl } from '../src/content/niveaus';
import { niveausEn } from '../src/content/en-niveaus';
import { applyLevel, levelOf, levelText } from '../src/levels';

describe('de niveaus per leeftijd', () => {
  it('heeft voor elke les een tekst voor Bouwer en Maker, in beide talen', () => {
    for (const [c, texts] of [[nl, niveausNl], [en, niveausEn]] as const) {
      expect(Object.keys(texts).sort()).toEqual(c.lessons.map((l) => l.slug).sort());
      for (const l of c.lessons) for (const lv of ['bouwer', 'maker'] as const) {
        const x = texts[l.slug][lv];
        expect(x.learn.length, l.slug + ' ' + lv).toBeGreaterThan(30);
        expect(x.snap.length, l.slug + ' ' + lv).toBeGreaterThan(60);
        expect(x.snap, l.slug + ' ' + lv).not.toBe(l.snap);
      }
      for (const l of c.lessons) expect(texts[l.slug].bouwer.snap).not.toBe(texts[l.slug].maker.snap);
    }
  });
  it('heeft een echte Engelse vertaling, geen kopie', () => {
    for (const slug of Object.keys(niveausNl)) expect(niveausEn[slug].bouwer.snap).not.toBe(niveausNl[slug].bouwer.snap);
  });
  it('wisselt de lesteksten en zet ze weer terug', () => {
    const l = nl.lessons[2], snap = l.snap, learn = l.intro.learn;
    applyLevel(nl, niveausNl, 'maker');
    expect(l.snap).toBe(niveausNl[l.slug].maker.snap);
    expect(l.intro.learn).toBe(niveausNl[l.slug].maker.learn);
    applyLevel(nl, niveausNl, 'bouwer');
    expect(l.snap).toBe(niveausNl[l.slug].bouwer.snap);
    applyLevel(nl, niveausNl, 'ontdekker');
    expect(l.snap).toBe(snap);
    expect(l.intro.learn).toBe(learn);
  });
  it('valt terug op het niveau eronder als een tekst ontbreekt', () => {
    const texts = { a: { bouwer: { learn: 'B', snap: 'B' } } } as never;
    expect(levelText(texts, 'a', 'maker')?.snap).toBe('B');
    expect(levelText(texts, 'b', 'maker')).toBeUndefined();
    expect(levelOf('iets')).toBe('ontdekker');
  });
});
