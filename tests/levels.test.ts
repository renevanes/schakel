import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { niveausNl } from '../src/content/niveaus';
import { niveausEn } from '../src/content/en-niveaus';
import { icon } from '../src/icons';
import { t } from '../src/i18n';
import { LEVELS, applyLevel, chooseLevel, easierButton, easierLevel, lessonLevel, levelOf, levelText } from '../src/levels';

describe('de niveaus (hoe de uitleg klinkt)', () => {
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

describe('niveau per les kiezen', () => {
  it('onthoudt per les een eigen keuze, en een nieuwe les begint bij de laatste keuze', () => {
    const s: { level?: 'ontdekker' | 'bouwer' | 'maker'; levels?: Record<string, 'ontdekker' | 'bouwer' | 'maker'> } = {};
    expect(lessonLevel(s, 'a')).toBe('ontdekker');
    chooseLevel(s, 'a', 'maker');
    expect(lessonLevel(s, 'a')).toBe('maker');
    expect(lessonLevel(s, 'b')).toBe('maker');
    chooseLevel(s, 'b', 'ontdekker');
    expect(lessonLevel(s, 'a')).toBe('maker');
    expect(lessonLevel(s, 'b')).toBe('ontdekker');
    expect(lessonLevel(s, 'c')).toBe('ontdekker');
  });
  it('zet per les de tekst van het gekozen niveau', () => {
    const [a, b] = nl.lessons;
    applyLevel(nl, niveausNl, (slug) => (slug === a.slug ? 'maker' : 'ontdekker'));
    expect(a.snap).toBe(niveausNl[a.slug].maker.snap);
    expect(b.snap).not.toBe(niveausNl[b.slug].maker.snap);
    applyLevel(nl, niveausNl, 'ontdekker');
  });
  it('Zeg het makkelijker gaat een stand omlaag, en vraagt Sam pas op Gewone woorden', () => {
    expect(easierLevel('maker')).toBe('bouwer');
    expect(easierLevel('bouwer')).toBe('ontdekker');
    expect(easierLevel('ontdekker')).toBeUndefined();
    expect(easierButton('bouwer', 'x', true)).toContain('data-easier');
    expect(easierButton('ontdekker', '<b>Een "lastige"</b> tekst', true)).toContain('data-ask-sam="');
    expect(easierButton('ontdekker', '<b>Een "lastige"</b> tekst', true)).toContain('&quot;lastige&quot;');
    expect(easierButton('ontdekker', 'x', false)).toBe('');
    const button = easierButton('ontdekker', 'Lesuitleg', true);
    expect(button).toContain(icon('question'));
    expect(button).not.toContain(icon('chat'));
    expect(button).toContain('aria-label="' + t('Meer uitleg van Sam') + '"');
    expect(easierButton('bouwer', 'Lesuitleg', false)).toContain(icon('chat'));
  });
  it('noemt nergens een leeftijd bij de niveaus', () => {
    for (const l of LEVELS) expect(l.name + l.sub).not.toMatch(/\d+ (tot|to) \d+|jaar|volwassen|years|adult/i);
  });
});
