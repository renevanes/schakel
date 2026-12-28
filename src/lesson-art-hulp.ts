/** Tekenhulpjes die lesson-art.ts, lesson-art-netwerk.ts en lesson-art-ai-basis.ts delen. */
import { tx } from './term-art.ts';

export const device = (x: number, y: number, label: string): string => '<rect x="' + (x - 22) + '" y="' + (y - 14) + '" width="44" height="28" rx="3" class="screen"/><path d="M' + (x - 28) + ' ' + (y + 17) + 'h56" class="w"/>' + tx(x, y + 32, label, 'mid tiny');
export const bubble = (x: number, y: number, w: number, h: number, cls = ''): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" class="bubble ' + cls + '"/><path d="M' + (x + 14) + ' ' + (y + h) + 'l-4 10 14-10" class="bubble ' + cls + '"/>';
export const packet = (x: number, y: number, n: string, cls = ''): string => '<rect x="' + (x - 11) + '" y="' + (y - 9) + '" width="22" height="18" rx="3" class="packet ' + cls + '"/>' + tx(x, y + 4, n, 'mid tiny');

/** Regels code op een donker vlak. */
export const codeLines = (x: number, y: number, lines: string[], cls = ''): string => '<rect x="' + x + '" y="' + y + '" width="' + (Math.max(...lines.map((l) => l.length)) * 7 + 16) + '" height="' + (lines.length * 15 + 10) + '" rx="5" class="code ' + cls + '"/>' + lines.map((l, i) => tx(x + 8, y + 18 + i * 15, l, 'tiny codetx')).join('');
/** Lagen neuronen, alles verbonden met alles. */
export const layers = (cols: number[], x0 = 30, w = 180): string => {
  const pos = cols.map((n, c) => Array.from({ length: n }, (_, i) => [x0 + (c * w) / (cols.length - 1), 60 + (i - (n - 1) / 2) * 20] as const));
  let s = '';
  for (let c = 0; c < pos.length - 1; c++) for (const a of pos[c]) for (const b of pos[c + 1]) s += '<path d="M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1] + '" class="synapse"/>';
  return s + pos.flat().map(([x, y], i) => '<circle cx="' + x + '" cy="' + y + '" r="7" class="neuron' + (i % 3 === 1 ? ' fire' : '') + '" style="animation-delay:' + (i % 4) * 0.4 + 's"/>').join('');
};

/** Een telefoon met iets op het scherm. */
export const phone = (x: number, y: number, inner: string): string => '<rect x="' + (x - 22) + '" y="' + (y - 38) + '" width="44" height="76" rx="8" class="part"/><rect x="' + (x - 17) + '" y="' + (y - 30) + '" width="34" height="56" rx="3" class="screen"/>' + inner;
