/**
 * Tekeningen bij Als het stroomnet uitvalt (deel 42-5) en Stroom en spanning uit de maat (deel 42-7).
 * viewBox 240 × 120, één tekening per uitlegkaart.
 */
import { tx } from './term-art.ts';
import { L, type Art, box, dot, line, tag, wave } from './lesson-art-uitbreiding-hulp.ts';

/** Een pijl met punt: bij stroom en spanning telt de richting. */
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = 'arrow'): string => {
  const h = Math.atan2(y2 - y1, x2 - x1), punt = (d: number): string => (x2 - 6 * Math.cos(h + d)).toFixed(1) + ' ' + (y2 - 6 * Math.sin(h + d)).toFixed(1);
  return line('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + punt(0.6) + 'L' + x2 + ' ' + y2 + 'L' + punt(-0.6), cls);
};
/** Een huisje; aan betekent met licht achter het raam. */
const huis = (x: number, y: number, aan: boolean): string => line('M' + x + ' ' + (y + 14) + 'l15-14 15 14', 'w') + box(x + 3, y + 14, 24, 22, 'paper', 2) + box(x + 10, y + 20, 10, 10, aan ? 'hot' : 'chip', 1);
/** Een hoogspanningsmast. */
const mast = (x: number, y: number): string => line('M' + (x - 9) + ' ' + (y + 44) + 'L' + x + ' ' + y + 'L' + (x + 9) + ' ' + (y + 44) + 'M' + (x - 12) + ' ' + (y + 12) + 'H' + (x + 12), 'w');

export const ENERGIE_STORING_ART: Record<string, Art[]> = {
  'energie-als-het-net-uitvalt': [
    [['Even na half één: in één klap overal donker.', 'Shortly after half past twelve: dark everywhere at once.'],
      [0, 1, 2].map((i) => huis(8 + i * 34, 44, true)).join('') + arrow(112, 64, 130, 64) + [0, 1, 2].map((i) => huis(136 + i * 34, 44, false)).join('') + tx(58, 104, '12:32', 'mid tiny') + tx(186, 104, '12:33', 'mid tiny')],
    [['De ene centrale laat los en maakt het zwaarder voor de volgende.', 'One power station lets go and makes it harder for the next.'],
      [0, 1, 2, 3, 4].map((i) => '<rect x="' + (30 + i * 40) + '" y="34" width="12" height="58" rx="2" class="' + (i < 3 ? 'hot' : 'part') + '" transform="rotate(' + [52, 36, 18, 0, 0][i] + ' ' + (42 + i * 40) + ' 92)"/>').join('') + line('M14 94H228', 'w')],
    [['De verbinding gaat open, en aan de andere kant blijft het licht aan.', 'The link opens, and on the other side the lights stay on.'],
      huis(10, 40, false) + huis(44, 40, false) + line('M80 64H104M136 64H160', 'w') + line('M104 64L128 46', 'arrow hot') + dot(104, 64, 'sig', 3) + dot(136, 64, 'sig', 3) + huis(164, 40, true) + huis(198, 40, true) + tx(120, 100, L('los', 'open'), 'mid tiny')],
    [['Water valt vanzelf: een stuwmeer start zonder stroom.', 'Water falls by itself: a reservoir starts without power.'],
      box(8, 24, 70, 56, 'part', 2) + tx(43, 56, L('water', 'water'), 'mid tiny') + line('M78 20L94 104H78Z', 'w') + line('M94 88H126', 'arrow hot') + dot(140, 88, 'w', 12) + line('M130 88H150M140 78V98', 'w') + arrow(156, 88, 176, 88) + mast(200, 50)],
    [['Een beetje meer stroom, een wijk erbij, en weer opnieuw.', 'A little more power, one more neighbourhood, and again.'],
      [1, 2, 3].map((n, k) => tx(38 + k * 80, 18, String(n), 'mid tiny') + [0, 1].map((i) => huis(6 + k * 80 + i * 32, 28, k >= i)).join('') + box(8 + k * 80, 84, 60, 10, 'paper', 2) + box(8 + k * 80, 84, 20 * n, 10, 'hot', 2)).join('') + tx(120, 112, L('stroom', 'power'), 'mid tiny')],
    [['Wel zon, toch geen stroom: de omvormer wacht op het net.', 'Sun, yet no power: the inverter waits for the grid.'],
      tx(28, 34, '{sun}', 'mid') + line('M44 66L90 34L136 66', 'w') + line('M56 56L82 38', 'arrow hot') + box(52, 66, 76, 42, 'paper', 2) + box(80, 76, 18, 18, 'chip', 1) + tag(152, 20, 80, L('zaklamp', 'torch')) + tag(152, 48, 80, L('radio', 'radio')) + tag(152, 76, 80, L('water', 'water'))],
  ],
  'energie-vak-uit-de-maat': [
    [['Boven loopt de stroom in de maat, onder komt hij later.', 'Above, the current is in step; below, it comes later.'],
      wave(14, 32, 150, 26, 2) + wave(14, 32, 150, 14, 2, 'w') + tx(176, 36, L('in de maat', 'in step'), 'tiny') + wave(14, 88, 150, 26, 2) + wave(32, 88, 150, 14, 2, 'w') + tx(190, 92, L('te laat', 'too late'), 'tiny')],
    [['Een spoel bouwt een magneet op en geeft de energie weer terug.', 'A coil builds up a magnet and gives the energy back again.'],
      tag(8, 48, 50, L('net', 'grid'), 'part') + arrow(64, 50, 120, 50, 'arrow hot') + arrow(120, 68, 64, 68) + line('M130 60' + 'c0-20 16-20 16 0'.repeat(5), 'sig') + tx(170, 92, L('spoel in de motor', 'coil in the motor'), 'mid tiny')],
    [['800 opzij en 600 omhoog: de schuine zijde is 1000.', '800 across and 600 up: the slanted side is 1000.'],
      line('M50 96H170V24', 'w') + line('M50 96L170 24', 'arrow hot') + line('M160 96V86H170', 'w fine') + tx(110, 112, '800 W', 'mid small') + tx(178, 64, '600 var', 'small') + tx(92, 52, '1000 VA', 'mid small')],
    [['Condensator en spoel geven de energie aan elkaar door.', 'Capacitor and coil pass the energy to each other.'],
      tag(4, 48, 44, L('net', 'grid'), 'part') + arrow(52, 59, 84, 59) + tag(90, 48, 54, L('spoel', 'coil'), 'part') + arrow(148, 52, 170, 52, 'arrow hot') + arrow(170, 66, 148, 66, 'arrow hot') + tag(174, 48, 62, L('emmertje', 'bucket'), 'code') + tx(68, 84, '800 W', 'mid tiny') + tx(160, 84, '600 var', 'mid tiny')],
    [['Te weinig blindvermogen: spanning omlaag. Te veel: omhoog.', 'Too little reactive power: voltage down. Too much: up.'],
      mast(34, 40) + mast(206, 40) + line('M34 52Q120 74 206 52', 'w fine') + tag(56, 84, 56, L('te weinig', 'too little')) + tag(128, 84, 56, L('te veel', 'too much')) + arrow(84, 30, 84, 54, 'arrow hot') + arrow(156, 54, 156, 30, 'arrow hot') + tx(120, 22, L('spanning', 'voltage'), 'mid tiny')],
  ],
};
