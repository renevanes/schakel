/**
 * Hulpjes voor lestekeningen (viewBox 240 × 120), gedeeld door de tekeningen van de hoofdstukken van 22 dec 2026 en later.
 * Oudere tekenbestanden hebben hun eigen versie. Tekst op een donker blokje (chip) krijgt vanzelf een lichte kleur.
 */
import { tx } from './term-art';
import { lang } from './i18n';

export type Words = readonly [nl: string, en: string];
export type Art = readonly [caption: Words, svg: string];

export const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
export const pad = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
export const lijn = (x1: number, y1: number, x2: number, y2: number, cls = 'w'): string => pad('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, cls);
export const vak = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
export const rond = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
export const ovaal = (x: number, y: number, rx: number, ry: number, cls = 'part'): string => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + cls + '"/>';
/** Een pijl met een punt van (x1, y1) naar (x2, y2). */
export const pijl = (x1: number, y1: number, x2: number, y2: number): string => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d: number): string => (x2 - 7 * Math.cos(a + d)).toFixed(1) + ' ' + (y2 - 7 * Math.sin(a + d)).toFixed(1);
  return pad('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + p(0.5) + 'L' + x2 + ' ' + y2 + 'L' + p(-0.5), 'arrow');
};
/** Klein bijschrift, gecentreerd op x. */
export const bij = (x: number, y: number, nl: string, en = nl): string => tx(x, y, L(nl, en), 'mid tiny');
/** Een vakje met tekst erin. */
export const kader = (x: number, y: number, w: number, h: number, nl: string, en = nl, cls = 'part'): string => vak(x, y, w, h, cls) + tx(x + w / 2, y + h / 2 + 3, L(nl, en), cls === 'chip' ? 'mid tiny chiptx' : 'mid tiny');
export const goed = (x: number, y: number): string => tx(x, y, '✓', 'mid ok');
export const fout = (x: number, y: number): string => tx(x, y, '✗', 'mid bad');
export const groot = (x: number, y: number, nl: string, en = nl): string => tx(x, y, L(nl, en), 'mid');
/** Een poppetje; (x, y) is het hoofd. */
export const mens = (x: number, y: number, cls = 'part'): string => rond(x, y, 8, cls) + pad('M' + (x - 13) + ' ' + (y + 28) + 'a13 15 0 0 1 26 0Z', cls);
export const telefoon = (x: number, y: number, h = 70): string => '<rect x="' + (x - h * 0.28) + '" y="' + (y - h / 2) + '" width="' + h * 0.56 + '" height="' + h + '" rx="6" class="chip"/><rect x="' + (x - h * 0.22) + '" y="' + (y - h * 0.4) + '" width="' + h * 0.44 + '" height="' + h * 0.74 + '" rx="2" class="part"/>';
export const huis = (x: number, y: number, w = 70): string => pad('M' + x + ' ' + y + 'v' + -w * 0.5 + 'l' + w / 2 + ' ' + -w * 0.4 + 'l' + w / 2 + ' ' + w * 0.4 + 'v' + w * 0.5 + 'Z', 'part');
export const rij = (n: number, f: (i: number) => string): string => Array.from({ length: n }, (_, i) => f(i)).join('');
