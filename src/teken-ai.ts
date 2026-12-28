/**
 * Symbolen voor de tekeningen van de AI-hoofdstukken (lesson-art-ai-*-meer.ts en verwanten): ballonnen van jij en de
 * chatbot, een telefoon, een slot, een klok en meer (viewBox 240 × 120). Algemene vormen staan in teken-hulp.ts.
 */
import { tx } from './term-art.ts';
import { lijnDun as line, pad, vakCode as box } from './teken-hulp.ts';

/** Een vakje met tekst erin. */
export const label = (x: number, y: number, w: number, h: number, s: string, cls = 'part'): string => box(x, y, w, h, cls) + tx(x + w / 2, y + h / 2 + 4, s, cls === 'chip' ? 'mid tiny chiptx' : 'mid tiny');
/** Een tekstballon: jij rechts (part), de chatbot links (paper). */
export const jij = (y: number, s: string, w = 120): string => label(232 - w, y, w, 20, s, 'part');
export const bot = (y: number, s: string, w = 150): string => label(8, y, w, 20, s, 'paper');
export const phone = (x: number, y: number): string => '<rect x="' + (x - 20) + '" y="' + (y - 36) + '" width="40" height="72" rx="7" class="part"/><rect x="' + (x - 15) + '" y="' + (y - 28) + '" width="30" height="52" rx="3" class="screen"/>';
export const persoon = (x: number, y: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="9" class="' + cls + '"/><path d="M' + (x - 15) + ' ' + (y + 30) + 'a15 15 0 0 1 30 0Z" class="' + cls + '"/>';
export const slot = (x: number, y: number): string => '<rect x="' + (x - 12) + '" y="' + y + '" width="24" height="20" rx="3" class="chip"/><path d="M' + (x - 7) + ' ' + y + 'v-6a7 7 0 0 1 14 0v6" class="w"/>';
export const loep = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="12" class="part"/>' + line(x + 9, y + 9, x + 20, y + 20, 'w');
export const golf = (x: number, y: number, w: number): string => '<path d="M' + x + ' ' + y + Array.from({ length: Math.floor(w / 12) }, (_, i) => 'q3 ' + (i % 2 ? 10 : -10) + ' 6 0q3 ' + (i % 2 ? -10 : 10) + ' 6 0').join('') + '" class="sig"/>';
export const bar = (x: number, h: number, cls = 'part', w = 22): string => box(x, 100 - h, w, h, cls);
export const munt = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="9" class="chip"/>' + tx(x, y + 4, '€', 'mid tiny chiptx');
export const druppel = (x: number, y: number): string => pad('M' + x + ' ' + (y - 12) + 'q9 12 0 20q-9-8 0-20Z', 'screen');
export const bol = (x: number, y: number, r: number): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="screen"/>' + line(x - r, y, x + r, y) + line(x, y - r, x, y + r);
export const doc = (x: number, y: number): string => box(x, y, 34, 44, 'paper') + line(x + 6, y + 12, x + 28, y + 12) + line(x + 6, y + 20, x + 28, y + 20) + line(x + 6, y + 28, x + 22, y + 28);
export const chipje = (x: number, y: number, s: string): string => label(x, y, 50, 30, s, 'chip');
export const klok = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="14" class="part"/>' + line(x, y, x, y - 9, 'w') + line(x, y, x + 7, y, 'w');
export const weegschaal = (): string => line(120, 20, 120, 100, 'w') + line(60, 30, 180, 30, 'w') + line(60, 30, 60, 50) + line(180, 30, 180, 60);
export const drie = (a: string, b: string, c: string): string => label(14, 30, 64, 26, a) + label(88, 30, 64, 26, b) + label(162, 30, 64, 26, c);
export const foto = (x: number, y: number): string => box(x, y, 70, 56, 'screen') + pad('M' + (x + 6) + ' ' + (y + 50) + 'l18-22 14 14 10-8 16 16Z', 'part');
export const huis = (x: number): string => pad('M' + x + ' 100V60l30-24 30 24v40Z', 'part');
export const kromme = (d: string): string => pad(d, 'sig');
