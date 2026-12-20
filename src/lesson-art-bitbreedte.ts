/**
 * Tekeningen bij 32-bit en 64-bit (src/lessen/computer/laptop/bitbreedte.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';
import { cpu } from './lesson-art-pc-delen';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
/** Een rij bits: n vakjes van breedte s, aan of uit. */
const row = (x: number, y: number, n: number, s: number, h: number, on: (i: number) => boolean): string =>
  Array.from({ length: n }, (_, i) => box(x + i * s, y, s - Math.max(1, s * 0.25), h, 'cell' + (on(i) ? ' set' : ''))).join('');

export const BITBREEDTE_ART: Record<string, Art[]> = {
  'pc-32-en-64-bit': [
    [['Jouw computer pakt 8 bits tegelijk, een oude pc 32 en een laptop van nu 64.', 'Your computer takes 8 bits at once, an old PC 32 and a laptop today 64.'],
      tx(12, 26, '8', 'small') + row(40, 16, 8, 12, 12, () => true) +
      tx(12, 58, '32', 'small') + row(40, 48, 32, 6, 12, () => true) +
      tx(12, 94, '64', 'small') + row(40, 80, 32, 6, 8, () => true) + row(40, 92, 32, 6, 8, () => true) + tx(130, 114, 'bit', 'mid tiny')],
    [['Past een getal niet meer, dan begint de teller weer bij 0.', 'When a number no longer fits, the counter starts again at 0.'],
      row(20, 30, 8, 13, 16, () => true) + tx(70, 66, '255', 'mid small') +
      arrow(126, 38, 146, 38) + tx(136, 26, '+1', 'mid small one') +
      row(152, 30, 8, 10, 16, () => false) + tx(190, 66, '0', 'mid small') + tx(120, 100, L('de teller loopt over', 'the counter overflows'), 'mid tiny')],
    [['De processor wijst een plek in het werkgeheugen aan met een nummer: het adres.', 'The processor points to a place in working memory with a number: the address.'],
      cpu(46, 60, 44) + arrow(72, 60, 128, 60) + tx(100, 52, L('adres 2', 'address 2'), 'mid tiny') +
      [0, 1, 2, 3, 4].map((i) => box(136, 14 + i * 19, 70, 16, 'cell' + (i === 2 ? ' set' : '')) + tx(218, 26 + i * 19, String(i), 'mid tiny')).join('') + tx(171, 114, '…', 'mid small')],
    [['Met 64 adresbits zijn er miljoenen keren meer plekken dan een laptop werkgeheugen heeft.', 'With 64 address bits there are millions of times more places than a laptop has working memory.'],
      box(20, 22, 4, 16, 'bar weak') + tx(32, 34, L('32 bit: 4 gigabyte', '32 bit: 4 gigabytes'), 'tiny') +
      box(20, 50, 16, 16, 'bar strong') + tx(44, 62, L('laptop: 16 gigabyte', 'laptop: 16 gigabytes'), 'tiny') +
      box(20, 78, 216, 10, 'bar strong') + tx(20, 100, L('64 bit: 17 miljard gigabyte', '64 bit: 17 billion gigabytes'), 'tiny') + tx(128, 114, L('(niet op schaal: nog veel langer)', '(not to scale: far longer still)'), 'mid tiny')],
    [['Een 64-bit processor draait ook 32-bit programma’s, maar een 32-bit processor geen 64-bit programma’s.', 'A 64-bit processor also runs 32-bit programs, but a 32-bit processor runs no 64-bit programs.'],
      [[4, '64', true], [124, '32', false]].map(([x0, label, both]) => {
        const x = x0 as number;
        return cpu(x + 22, 60, 32, label as string) + [[28, '32-bit', true], [76, '64-bit', both]].map(([y, app, ok]) =>
          '<path d="M' + (x + 38) + ' 60L' + (x + 52) + ' ' + ((y as number) + 10) + '" class="w"/>' + box(x + 52, y as number, 46, 20, 'paper') + tx(x + 75, (y as number) + 13, app as string, 'mid tiny') +
          tx(x + 106, (y as number) + 14, ok ? '✓' : '✗', 'mid small ' + (ok ? 'ok' : 'bad'))).join('');
      }).join('')],
    [['Elk adresbit erbij verdubbelt het werkgeheugen: 34 bits geven 16 gigabyte.', 'Every extra address bit doubles the working memory: 34 bits give 16 gigabytes.'],
      [[32, 4], [33, 8], [34, 16]].map(([b, gb], i) => tx(14, 32 + i * 30, b + ' bit', 'small') + box(70, 20 + i * 30, gb * 8, 16, 'bar ' + (i === 2 ? 'strong' : 'weak')) + tx(76 + gb * 8, 32 + i * 30, gb + ' GB', 'tiny')).join('')],
  ],
};
