/**
 * Tekeningen bij Een nepstem of nepbeeld bij fraude (content/ai-nepstem.ts): één per uitlegkaart.
 * viewBox 240 × 120, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const phone = (x: number, y: number, w = 44, h = 84): string => box(x, y, w, h, 'part') + box(x + 4, y + 10, w - 8, h - 22, 'screen');
const person = (x: number, y: number, cls = 'node'): string => '<circle cx="' + x + '" cy="' + (y - 10) + '" r="7" class="' + cls + '"/><path d="M' + (x - 11) + ' ' + (y + 12) + 'a11 11 0 0 1 22 0" class="w"/>';
const bubble = (x: number, y: number, w: number, h: number): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" class="bubble"/>';
/** Een geluidsgolf als rij streepjes van verschillende hoogte. */
const wave = (x: number, y: number, n: number, cls = 'w'): string => Array.from({ length: n }, (_, i) => { const h = 6 + ((i * 7) % 5) * 5; return '<path d="M' + (x + i * 6) + ' ' + (y - h / 2) + 'v' + h + '" class="' + cls + '"/>'; }).join('');

export const NEPSTEM_ART: Record<string, Art[]> = {
  'ai-een-nepstem-bij-fraude': [
    [['De stem van de baas vraagt met haast om geld. Maar een AI praat, en het geld gaat naar een oplichter.', 'The boss’s voice asks for money in a hurry. But an AI is talking, and the money goes to a fraudster.'],
      phone(14, 18) + tx(36, 56, L('baas', 'boss'), 'mid tiny') + bubble(68, 18, 104, 40) + tx(120, 36, L('Maak snel', 'Transfer'), 'mid tiny') + tx(120, 50, '€ 9.800', 'mid small one') +
      arrow(120, 64, 120, 84) + box(98, 86, 44, 26, 'chip') + tx(120, 103, 'AI', 'mid tiny chiptx') + arrow(146, 99, 186, 99) + person(204, 100, 'node')],
    [['Uit een korte opname leert de AI hoe een stem klinkt. Daarna zegt hij elke zin met die stem.', 'From a short recording the AI learns how a voice sounds. After that it says any sentence in that voice.'],
      person(30, 60) + wave(48, 56, 8) + arrow(100, 56, 120, 56) + box(124, 34, 40, 44, 'chip') + tx(144, 61, 'AI', 'mid tiny chiptx') + arrow(168, 56, 182, 56) + wave(186, 56, 8, 'w hot') +
      tx(66, 100, L('10 seconden', '10 seconds'), 'mid tiny') + tx(206, 100, L('elke zin', 'any sentence'), 'mid tiny')],
    [['Het nummer en de foto op je scherm kiest de oplichter zelf.', 'The number and the photo on your screen are chosen by the fraudster.'],
      phone(30, 16) + person(52, 52, 'node') + tx(52, 82, '06-1234…', 'mid tiny') + '<path d="M84 58H150" class="w dash"/>' + tx(117, 48, L('nep', 'fake'), 'mid tiny one') +
      box(156, 30, 70, 56, 'part') + '<path d="M168 70l12-16 12 16 12-16 12 16" class="w"/>' + tx(191, 102, L('oplichter', 'fraudster'), 'mid tiny')],
    [['Let op het verzoek: haast, geheim en een nieuw rekeningnummer.', 'Watch the request: hurry, secret and a new account number.'],
      [L('haast', 'hurry'), L('niemand vertellen', 'tell nobody'), L('nieuw rekeningnummer', 'new account number')].map((w, i) =>
        box(14, 12 + i * 34, 150, 28, 'paper') + tx(26, 30 + i * 34, w, 'tiny') + '<circle cx="150" cy="' + (26 + i * 34) + '" r="8" class="warn"/>' + tx(150, 30 + i * 34, '!', 'mid tiny chiptx')).join('') +
      arrow(170, 60, 190, 60) + tx(212, 66, '?', 'mid big one')],
    [['Hang op en bel zelf het nummer dat je al had. Een tweede persoon kijkt mee.', 'Hang up and call the number you already had yourself. A second person checks too.'],
      phone(14, 18) + box(22, 36, 28, 36, 'paper') + tx(36, 50, L('baas', 'boss'), 'mid tiny') + tx(36, 64, '✓', 'mid ok') + '<path d="M62 60H140" class="w"/>' + tx(100, 50, L('zelf bellen', 'call yourself'), 'mid tiny') +
      person(160, 66) + person(206, 66) + tx(183, 104, L('vier ogen', 'four eyes'), 'mid tiny')],
  ],
};
