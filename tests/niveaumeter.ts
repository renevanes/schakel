/**
 * De niveaumeter (taak I3 uit het onderhoudsvoorstel): hoeveel verschillen Gewone woorden, Met vakwoorden en Technisch
 * echt van elkaar? Per les en per niveau telt hij de woorden per zin, de lange woorden, de begrippen en de getallen
 * en formules. Hoe hoger de zwaarte, hoe meer een tekst van de lezer vraagt.
 * Overzicht bekijken: METER=1 npx vitest run tests/niveaumeter.test.ts (schrijft build/niveaumeter.txt)
 */
import type { PcLesson } from '../src/content/pc-lessen.ts';

export interface Maat { zin: number; lang: number; vak: number; getal: number; zwaarte: number }
export interface LesMaat { slug: string; gewoon: Maat; bouwer: Maat; maker: Maat; verschil: number }

const plain = (s: string): string => s.replace(/<[^>]+>/g, ' ').replace(/\[\[([^|\]]+)(\|[^\]]*)?\]\]/g, '$1');

/** Meet een of meer teksten. `vakwoorden` geeft de begrippen uit de begrippenlijst die in een tekst staan. */
export function meet(teksten: string[], vakwoorden: (s: string) => Iterable<string>): Maat {
  const s = plain(teksten.join('\n')), zinnen = s.split(/(?<=[.!?…])\s+|\n+/).filter((z) => /\p{L}/u.test(z));
  const woorden = s.match(/\p{L}[\p{L}’'-]*/gu) ?? [], n = Math.max(1, woorden.length);
  const zin = n / Math.max(1, zinnen.length);
  const lang = 100 * woorden.filter((w) => w.length >= 11).length / n;
  const vak = 100 * [...vakwoorden(s)].length / n;
  const getal = Math.min(5, 100 * (s.match(/\d+(?:[.,]\d+)*|[=×÷√²³⁻≈]/gu) ?? []).length / n);
  return { zin, lang, vak, getal, zwaarte: zin / 2 + lang + vak + getal };
}

/** Het verschil is hoeveel zwaarder Technisch is dan Gewone woorden. */
export function meetLes(l: PcLesson, taal: 0 | 1, vakwoorden: (s: string) => Iterable<string>): LesMaat {
  const van = (key?: 'bouwer' | 'maker') => meet(l.cards.map((c) => (key ? c.levels?.[key]?.[taal] ?? '' : c.p[taal])), vakwoorden);
  const gewoon = van(), bouwer = van('bouwer'), maker = van('maker');
  return { slug: l.slug, gewoon, bouwer, maker, verschil: maker.zwaarte - gewoon.zwaarte };
}
