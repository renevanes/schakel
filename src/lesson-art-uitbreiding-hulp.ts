/** Tekenhulpjes voor de tekeningen bij uitgebreide lessen (lesson-art-uitbreiding*.ts). */
import { tx } from './term-art';
import { lang } from './i18n';

export type Words = readonly [nl: string, en: string];
export type Art = readonly [caption: Words, svg: string];
export const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
export const box = (x: number, y: number, w: number, h: number, cls = 'part', r = 5): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" class="' + cls + '"/>';
export const arrow = (x1: number, y1: number, x2: number, y2: number, cls = 'arrow'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
export const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
export const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
export const tag = (x: number, y: number, w: number, s: string, cls = 'part'): string => box(x, y, w, 22, cls, 4) + tx(x + w / 2, y + 15, s, 'mid tiny' + (cls === 'code' ? ' codetx' : cls === 'chip' ? ' chiptx' : ''));
export const bars = (rows: [label: string, w: number, value: string, cls?: string][], y0 = 14, gap = 32): string =>
  rows.map(([label, w, value, cls], i) => tx(8, y0 + i * gap + 11, label, 'tiny') + box(84, y0 + i * gap, w, 14, 'bar ' + (cls ?? 'strong'), 3) + tx(90 + w, y0 + i * gap + 11, value, 'tiny')).join('');
export const rek = (x: number, y: number, n = 4): string => box(x, y, 36, n * 12 + 6, 'part', 3) + Array.from({ length: n }, (_, i) => line('M' + (x + 6) + ' ' + (y + 9 + i * 12) + 'H' + (x + 30), 'w fine')).join('');
export const wave = (x: number, y: number, w: number, a: number, n: number, cls = 'sig'): string => {
  let d = 'M' + x + ' ' + y;
  for (let i = 0; i < n; i++) { const st = w / n; d += 'q' + st / 4 + ' ' + -a + ' ' + st / 2 + ' 0t' + st / 2 + ' 0'; }
  return line(d, cls);
};
export const bit = (x: number, y: number, s: string, cls = 'part'): string => box(x, y, 18, 20, cls, 3) + tx(x + 9, y + 14, s, 'mid small' + (cls === 'code' ? ' codetx' : ''));
