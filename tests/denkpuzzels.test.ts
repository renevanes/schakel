import { describe, expect, it } from 'vitest';
import { DENKPUZZELS } from '../src/content/denkpuzzels.ts';
import { PAD_PROGRAMMA } from '../src/content/pad-programma.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
import { VERHAAL_CHAPTER_ID } from '../src/content/verhaal-lessen.ts';
import { isRight, readNumber } from '../src/denkpuzzel-core.ts';

/* Verhaalhoofdstukken (korte lessen zonder spullen) krijgen geen puzzel. */
const VERHAAL = new Set([String(VERHAAL_CHAPTER_ID), ...PAD_VERHALEN.map((v) => String(v.id))]);
const chapters = Object.entries(PAD_PROGRAMMA).flatMap(([pad, g]) => Object.keys(g.vragen ?? {}).filter((id) => !VERHAAL.has(id)).map((id) => pad + '/' + id));

describe('denkpuzzels', () => {
  it('staan bij elk hoofdstuk met een leerdoelvraag, behalve het verhaal, en nergens anders', () => {
    expect(chapters.filter((k) => !DENKPUZZELS[k])).toEqual([]);
    expect(Object.keys(DENKPUZZELS).filter((k) => !chapters.includes(k))).toEqual([]);
  });
  it('hebben in beide talen een vraag, twee hints en een uitwerking met het antwoord erin', () => {
    for (const [k, p] of Object.entries(DENKPUZZELS)) {
      for (const x of [p.titel, p.vraag, ...p.hints, p.uitwerking, ...(p.eenheid ? [p.eenheid] : [])]) for (const s of x) expect(s.trim(), k).not.toBe('');
      expect(p.uitwerking[0], k).toContain(String(p.antwoord).replace('.', ','));
      expect(p.uitwerking[1], k).toContain(String(p.antwoord));
      expect(p.vraag[0], k).toMatch(/\?$/);
      expect(p.vraag[1], k).toMatch(/\?$/);
      expect(isRight(p, p.antwoord), k).toBe(true);
      expect(isRight(p, p.antwoord + (p.marge ?? 0) + 1), k).toBe(false);
    }
  });
  it('leest een ingevuld getal met komma, punt of spaties', () => {
    expect(readNumber('4,5')).toBe(4.5);
    expect(readNumber('4.5')).toBe(4.5);
    expect(readNumber(' 10 000 ')).toBe(10000);
    expect(readNumber('10.000')).toBe(10000);
    expect(readNumber('0,7')).toBe(0.7);
    expect(readNumber('abc')).toBeUndefined();
    expect(readNumber('')).toBeUndefined();
  });
});
