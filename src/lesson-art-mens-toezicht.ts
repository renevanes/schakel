/**
 * Tekeningen bij Waarom een mens het laatste woord houdt (content/ai-mens-toezicht.ts): één per uitlegkaart.
 * viewBox 240 × 120, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const line = (x: number, y: number, w: number, cls = 'w fine'): string => '<path d="M' + x + ' ' + y + 'h' + w + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const person = (x: number, y: number, cls = 'node'): string => '<circle cx="' + x + '" cy="' + (y - 10) + '" r="7" class="' + cls + '"/><path d="M' + (x - 11) + ' ' + (y + 12) + 'a11 11 0 0 1 22 0" class="w"/>';
const ai = (x: number, y: number): string => box(x, y, 40, 34, 'chip') + tx(x + 20, y + 21, 'AI', 'mid small chiptx');
const page = (x: number, y: number, w = 40, h = 50, rows = 4): string => box(x, y, w, h) + Array.from({ length: rows }, (_, i) => line(x + 6, y + 12 + i * 9, w - 12 - (i % 2) * 8)).join('');

export const MENS_TOEZICHT_ART: Record<string, Art[]> = {
  'ai-een-mens-beslist': [
    [['De AI doet een voorstel met een kans erbij. De mens weegt het en beslist.', 'The AI makes a proposal with a probability. The person weighs it and decides.'],
      ai(14, 40) + arrow(58, 57, 84, 57) + page(90, 28, 50, 58, 4) + tx(115, 104, '87%', 'mid small') + arrow(146, 57, 168, 57) + person(196, 62) + tx(196, 96, L('beslist', 'decides'), 'mid tiny')],
    [['Hoe erger een fout en hoe lastiger te herstellen, hoe meer een mens meekijkt.', 'The worse a mistake and the harder to put right, the more closely a person keeps watch.'],
      '<path d="M20 100H220" class="arrow"/>' + tx(30, 114, L('klein', 'small'), 'tiny') + tx(210, 114, L('groot', 'big'), 'tiny end') +
      box(24, 58, 56, 30) + tx(52, 77, L('mail', 'email'), 'mid tiny') + box(92, 44, 56, 44) + tx(120, 70, L('brief', 'letter'), 'mid tiny') + box(160, 22, 64, 66, 'hot') + tx(192, 50, L('baan', 'job'), 'mid tiny') + person(192, 78)],
    [['Blind vertrouwen: de navigatie zegt rechtdoor, ook al is daar water.', 'Blind trust: the satnav says straight on, even though there is water.'],
      '<path d="M10 92H120" class="w thick"/>' + '<path d="M120 86c20-8 40 8 60 0s40 8 54 0v26H120z" class="screen"/>' + '<path d="M130 100c10-4 20 4 30 0s20 4 30 0s20 4 30 0" class="w fine"/>' + tx(176, 116, L('water', 'water'), 'mid tiny') +
      box(40, 66, 44, 18, 'part') + '<circle cx="52" cy="86" r="5" class="node"/><circle cx="72" cy="86" r="5" class="node"/>' +
      box(150, 12, 60, 44) + '<path d="M180 46V22m-8 8 8-8 8 8" class="arrow"/>' + tx(180, 72, '?', 'mid big one')],
    [['Voorstel, nakijken, beslissen, en wie het raakt kan bij een mens terecht.', 'Proposal, check, decide, and whoever it affects can turn to a person.'],
      ai(6, 42) + arrow(48, 59, 62, 59) + page(66, 34, 34, 46, 3) + arrow(104, 59, 118, 59) + person(136, 64) + tx(136, 96, '✓', 'mid ok') +
      arrow(152, 59, 170, 59) + person(194, 64, 'hot') + tx(194, 96, L('bezwaar?', 'object?'), 'mid tiny')],
  ],
};
