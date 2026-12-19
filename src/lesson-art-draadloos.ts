/**
 * Tekeningen bij de vakroute draadloos, Netwerk deel 9 (content/netwerk-draadloos-lessen.ts).
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const dot = (x: number, y: number, r = 3, cls = 'sig'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
/** Een router met antenne en golfjes naar rechts. */
const router = (x: number, y: number, label = 'Router'): string => box(x, y, 40, 22, 'chip') + tx(x + 20, y + 15, label, 'mid tiny chiptx') + line(x + 30, y, x + 30, y - 12) +
  '<path d="M' + (x + 36) + ' ' + (y - 14) + 'a8 8 0 0 1 0 10M' + (x + 41) + ' ' + (y - 18) + 'a14 14 0 0 1 0 18" class="w"/>';
const laptop = (x: number, y: number, label: string): string => box(x, y, 34, 22, 'part') + line(x - 4, y + 26, x + 38, y + 26, 'thick') + tx(x + 17, y + 15, label, 'mid tiny');
/** Een kanaal op 2,4 GHz als heuveltje: midden op x, 20 MHz breed is 4 nummers breed. */
const heuvel = (x: number, base: number, w: number, h: number, cls: string): string => '<path d="M' + (x - w / 2) + ' ' + base + 'C' + (x - w / 4) + ' ' + base + ' ' + (x - w / 4) + ' ' + (base - h) + ' ' + x + ' ' + (base - h) + 'S' + (x + w / 4) + ' ' + base + ' ' + (x + w / 2) + ' ' + base + '" class="' + cls + '"/>';
/** As met kanaalnummers 1 tot 13, 14 pixels per nummer. */
const kx = (k: number): number => 24 + (k - 1) * 16;
const kanaalAs = (base: number): string => line(14, base, 228, base, 'fine') + [1, 6, 11, 13].map((k) => tx(kx(k), base + 12, String(k), 'mid tiny')).join('');
/** Een balkje van een staafgrafiek, van onder naar boven. */
const staaf = (x: number, base: number, h: number, cls = 'chip'): string => box(x, base - h, 16, h, cls);

export const DRAADLOOS_ART: Record<string, Art[]> = {
  'net-vak-kanalen-en-storing': [
    [
      ['De dertien wifi-kanalen op 2,4 GHz liggen 5 megahertz uit elkaar, maar elk signaal is 20 megahertz breed.', 'The thirteen wifi channels at 2.4 GHz are 5 megahertz apart, but every signal is 20 megahertz wide.'],
      Array.from({ length: 13 }, (_, i) => heuvel(kx(i + 1), 92, 64, 30 + (i % 2) * 6, 'w fine')).join('') + heuvel(kx(6), 92, 64, 52, 'w thick') + kanaalAs(92) + tx(120, 22, '2400 – 2483,5 MHz', 'mid tiny'),
    ],
    [
      ['Kanaal 1 en 3 overlappen half en verstaan elkaar niet; kanaal 1 en 6 liggen netjes naast elkaar.', 'Channels 1 and 3 half overlap and do not understand each other; channels 1 and 6 lie neatly side by side.'],
      heuvel(kx(1), 92, 64, 50, 'w thick') + heuvel(kx(3), 92, 64, 44, 'w bad') + heuvel(kx(6), 92, 64, 50, 'w ok') + heuvel(kx(11), 92, 64, 50, 'w ok') + kanaalAs(92) +
      tx(kx(2), 30, L('botst', 'clashes'), 'mid tiny bad') + tx(kx(8.5), 30, L('vrij', 'clear'), 'mid tiny ok'),
    ],
    [
      ['Een magnetron en bluetooth zenden ook op 2,4 GHz en kunnen wifi in de keuken laten haperen.', 'A microwave oven and Bluetooth also send at 2.4 GHz and can make wifi in the kitchen stutter.'],
      box(16, 40, 64, 46, 'part') + box(22, 46, 38, 34, 'paper') + dot(70, 52, 3, 'hot') + tx(48, 100, L('Magnetron', 'Microwave'), 'mid tiny') +
      '<path d="M88 60q6 -10 12 0t12 0t12 0" class="w hot"/>' +
      router(140, 52) + [0, 1, 2, 3].map((i) => box(196 + (i % 2) * 14, 40 + i * 12, 10, 6, 'chip')).join('') + tx(212, 100, 'Bluetooth', 'mid tiny'),
    ],
    [
      ['Op 5 GHz liggen veel meer kanalen naast elkaar, en vier ervan samen geven één breed kanaal van 80 megahertz.', 'At 5 GHz many more channels lie side by side, and four of them together give one wide channel of 80 megahertz.'],
      Array.from({ length: 12 }, (_, i) => box(14 + i * 18, 58, 16, 26, i < 4 ? 'chip' : 'paper')).join('') + line(14, 50, 84, 50, 'thick') + tx(49, 44, '80 MHz', 'mid tiny') +
      tx(22, 96, '36', 'mid tiny') + tx(76, 96, '48', 'mid tiny') + tx(170, 44, L('20 MHz per vakje', '20 MHz per box'), 'mid tiny'),
    ],
    [
      ['Hoort een router weerradar op zijn kanaal, dan verhuist hij meteen naar een ander kanaal.', 'If a router hears weather radar on its channel, it moves to another channel straight away.'],
      '<path d="M24 92l18 -40 18 40z" class="part"/>' + '<path d="M42 48a10 10 0 0 1 14 -10M42 40a18 18 0 0 1 22 -14" class="w"/>' + tx(42, 106, L('Radar', 'Radar'), 'mid tiny') +
      router(110, 62) + tx(130, 100, L('kanaal 120', 'channel 120'), 'mid tiny') + arrow(160, 72, 196, 72) + box(198, 60, 30, 24, 'paper') + tx(213, 76, '36', 'mid tiny ok'),
    ],
  ],
  'net-vak-om-de-beurt': [
    [
      ['Drie apparaten delen één kanaal; zenden er twee tegelijk, dan lopen hun golven door elkaar.', 'Three devices share one channel; if two send at once, their waves mix.'],
      router(100, 26) + laptop(18, 76, 'A') + laptop(100, 80, 'B') + laptop(186, 76, 'C') +
      '<path d="M40 70q30 -30 60 -24M200 70q-30 -30 -60 -24" class="w bad"/>' + tx(120, 70, '✗', 'mid bad'),
    ],
    [
      ['Elk apparaat telt een willekeurig aantal tijdvakjes af; wie eerst op nul is, mag zenden.', 'Every device counts down a random number of time slots; whoever reaches zero first may send.'],
      ['A', 'B', 'C'].map((n, r) => tx(18, 36 + r * 28, n, 'mid tiny') + Array.from({ length: [3, 7, 5][r] }, (_, i) => box(30 + i * 20, 26 + r * 28, 16, 16, r === 0 && i === 2 ? 'chip' : 'paper')).join('')).join('') +
      tx(200, 38, L('zendt!', 'sends!'), 'mid tiny ok'),
    ],
    [
      ['Na het pakketje wacht de ontvanger heel even en stuurt dan een bevestiging, nog voordat een ander mag beginnen.', 'After the packet the receiver waits a moment and then sends a confirmation, before anyone else may start.'],
      line(14, 86, 228, 86, 'fine') + box(20, 52, 100, 34, 'chip') + tx(70, 73, L('pakketje', 'packet'), 'mid tiny chiptx') +
      box(132, 66, 30, 20, 'paper') + tx(147, 80, 'ACK', 'mid tiny ok') + tx(126, 104, 'SIFS', 'mid tiny') + tx(196, 104, 'DIFS', 'mid tiny') + line(162, 76, 228, 76, 'fine'),
    ],
    [
      ['Laptop A en C horen allebei de router, maar niet elkaar; het antwoord van de router houdt C stil.', 'Laptops A and C both hear the router, but not each other; the router’s answer keeps C quiet.'],
      laptop(14, 76, 'A') + router(100, 40) + laptop(190, 76, 'C') + box(108, 80, 24, 30, 'part') + tx(120, 98, L('muur', 'wall'), 'mid tiny') +
      tx(56, 52, 'RTS', 'mid tiny') + tx(176, 52, 'CTS', 'mid tiny ok') + arrow(40, 70, 96, 50) + arrow(144, 50, 196, 70),
    ],
    [
      ['Wifi 6 deelt één kanaal op in smalle stukjes en bedient zo meerdere apparaten tegelijk.', 'Wifi 6 splits one channel into narrow pieces and so serves several devices at once.'],
      router(16, 52) + Array.from({ length: 4 }, (_, i) => box(86, 24 + i * 20, 72, 16, ['chip', 'paper', 'part', 'paper'][i]) + arrow(162, 32 + i * 20, 186, 32 + i * 20) + tx(206, 36 + i * 20, ['A', 'B', 'C', 'D'][i], 'mid tiny')).join(''),
    ],
  ],
  'net-vak-signaalsterkte': [
    [
      ['Elke 10 dBm erbij is tien keer zoveel vermogen: 0 dBm is 1 milliwatt, 20 dBm is 100 milliwatt.', 'Every 10 dBm more is ten times as much power: 0 dBm is 1 milliwatt, 20 dBm is 100 milliwatts.'],
      [[0, 1, '1 mW'], [10, 3, '10 mW'], [20, 9, '100 mW']].map(([d, h, mw], i) => staaf(40 + i * 64, 92, (h as number) * 7) + tx(48 + i * 64, 106, (d as number) + ' dBm', 'mid tiny') + tx(48 + i * 64, 96 - (h as number) * 7 - 6, String(mw), 'mid tiny')).join(''),
    ],
    [
      ['Twee keer zo ver spreidt het signaal over een vier keer zo grote bol: 6 dB minder.', 'Twice as far the signal spreads over a sphere four times as big: 6 dB less.'],
      router(10, 56) + '<path d="M70 30a40 40 0 0 1 0 60" class="w"/><path d="M120 14a80 80 0 0 1 0 92" class="w fine"/>' +
      tx(74, 104, '1 m · −20', 'mid tiny') + tx(150, 104, '2 m · −26', 'mid tiny') + tx(206, 60, 'dBm', 'mid tiny'),
    ],
    [
      ['Een gipsmuur kost weinig, een bakstenen muur zo’n 10 dB en een betonnen vloer nog meer.', 'A plasterboard wall costs little, a brick wall about 10 dB and a concrete floor even more.'],
      router(10, 56) + arrow(54, 66, 230, 66) + box(76, 34, 8, 64, 'paper') + tx(80, 108, '−3', 'mid tiny') +
      box(128, 34, 14, 64, 'part') + tx(135, 108, '−10', 'mid tiny') + box(184, 34, 20, 64, 'chip') + tx(194, 108, '−20', 'mid tiny'),
    ],
    [
      ['Het signaal moet boven het geruis uitkomen; het verschil heet de signaal-ruisverhouding.', 'The signal has to rise above the hiss; the difference is called the signal-to-noise ratio.'],
      '<path d="M14 92' + Array.from({ length: 27 }, (_, i) => 'L' + (18 + i * 8) + ' ' + (88 + ((i * 7) % 5) - 2)).join('') + '" class="w fine"/>' +
      line(14, 40, 228, 40, 'thick') + tx(40, 34, '−60 dBm', 'mid tiny') + tx(40, 106, '−90 dBm', 'mid tiny') + arrow(170, 82, 170, 46) + tx(200, 68, '30 dB', 'mid tiny ok'),
    ],
    [
      ['De router zendt sterk, maar de telefoon moet ook terug; de zwakste kant bepaalt hoe goed het gaat.', 'The router sends strongly, but the phone must also answer; the weakest side decides how well it goes.'],
      router(14, 52) + box(184, 40, 22, 40, 'part') + tx(195, 92, L('telefoon', 'phone'), 'mid tiny') +
      arrow(62, 54, 178, 54) + tx(120, 46, '20 dBm', 'mid tiny') + arrow(178, 74, 62, 74) + tx(120, 90, '15 dBm', 'mid tiny'),
    ],
  ],
  'net-vak-snelheid-kiezen': [
    [
      ['Een rooster van 16 punten: elk punt staat voor een getal van 4 bits.', 'A grid of 16 points: every point stands for a number of 4 bits.'],
      line(40, 60, 200, 60, 'fine') + line(120, 12, 120, 108, 'fine') +
      Array.from({ length: 16 }, (_, i) => dot(78 + (i % 4) * 28, 18 + Math.floor(i / 4) * 28, 4, i === 6 ? 'hot' : 'sig')).join('') + tx(212, 34, '0110', 'mid tiny'),
    ],
    [
      ['Ruis schuift een punt van zijn plek; in een fijn rooster ligt het dan al snel bij een buurpunt.', 'Noise shifts a point from its place; in a fine grid it soon lands at a neighbouring point.'],
      [0, 1, 2, 3].map((i) => dot(26 + (i % 2) * 40, 34 + Math.floor(i / 2) * 40, 5)).join('') + '<circle cx="34" cy="40" r="12" class="w fine"/>' + tx(46, 106, L('grof', 'coarse'), 'mid tiny ok') +
      Array.from({ length: 36 }, (_, i) => dot(130 + (i % 6) * 18, 16 + Math.floor(i / 6) * 16, 3)).join('') + '<circle cx="139" cy="22" r="12" class="w fine"/>' + tx(176, 114, L('fijn', 'fine'), 'mid tiny bad'),
    ],
    [
      ['Bij een slecht signaal is de helft van de bits reserve, bij een goed signaal maar een zesde.', 'With a poor signal half of the bits are spares, with a good signal only a sixth.'],
      Array.from({ length: 6 }, (_, i) => box(24 + i * 18, 34, 16, 18, i < 3 ? 'chip' : 'paper')).join('') + tx(76, 28, '1/2', 'mid tiny') +
      Array.from({ length: 6 }, (_, i) => box(24 + i * 18, 78, 16, 18, i < 5 ? 'chip' : 'paper')).join('') + tx(76, 72, '5/6', 'mid tiny') +
      box(146, 34, 16, 18, 'chip') + tx(196, 46, L('gegevens', 'data'), 'mid tiny') + box(146, 78, 16, 18, 'paper') + tx(196, 90, L('reserve', 'spare'), 'mid tiny'),
    ],
    [
      ['Honderden smalle golfjes naast elkaar dragen elk een eigen punt, en samen geven ze de snelheid.', 'Hundreds of narrow little waves side by side each carry their own point, and together they give the speed.'],
      Array.from({ length: 18 }, (_, i) => heuvel(26 + i * 11, 80, 22, 40, 'w fine')).join('') + line(14, 80, 228, 80, 'fine') + tx(120, 98, '234 × 10 × 5/6 × 73 500', 'mid tiny') + tx(120, 112, '≈ 143 Mbit/s', 'mid tiny ok'),
    ],
    [
      ['Hoe verder van de router, hoe grover het rooster en hoe lager de snelheid.', 'The further from the router, the coarser the grid and the lower the speed.'],
      router(8, 30) + [[10, 92], [8, 74], [6, 56], [4, 38], [2, 22]].map(([b, h], i) => staaf(70 + i * 32, 100, h) + tx(78 + i * 32, 112, String(b), 'mid tiny')).join('') + tx(196, 20, L('bits per punt', 'bits per point'), 'mid tiny'),
    ],
  ],
};
