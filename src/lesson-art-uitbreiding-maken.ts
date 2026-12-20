/**
 * Tekeningen bij uitgebreide lessen van Zelf apparaten maken. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, bit, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const bord = (x: number, y: number, w = 90, h = 70): string => box(x, y, w, h, 'part', 6);

export const UITBREIDING_MAKEN: Record<string, Art[]> = {
  'maak-wat-er-op-je-bordje-zit': [
    [['Een hulpchip bij de USB zet je programma in de processor.', 'A helper chip by the USB puts your program into the processor.'],
      bord(60, 20, 120, 80) + box(76, 40, 34, 34, 'chip', 3) + box(140, 30, 22, 22, 'chip', 3) + box(150, 12, 20, 12, 'part', 2) + arrow(140, 46, 114, 54, 'arrow hot')],
    [['Vijf grote gaten voor krokodillenklemmen.', 'Five big holes for crocodile clips.'],
      bord(20, 20, 200, 60) + [0, 1, 2, 3, 4].map((i) => '<circle cx="' + (44 + i * 38) + '" cy="72" r="8" class="w"/>' + tx(44 + i * 38, 104, ['0', '1', '2', '3V', 'GND'][i], 'mid tiny')).join('')],
  ],
  'maak-25-lampjes-met-10-draden': [
    [['Minder lang aan per beurt ziet er zachter uit.', 'On for less of each turn looks dimmer.'],
      line('M20 50h20v-30h20v30h60M20 100h20v-30h70v30h10', 'sig') + dot(170, 35, 'hot', 6) + dot(170, 85, 'hot', 12)],
    [['Even alles uit tussen twee rijen: geen spookjes.', 'Everything briefly off between rows: no ghosts.'],
      [0, 1, 2].map((i) => box(20 + i * 70, 40, 50, 30, 'chip', 3) + (i < 2 ? box(72 + i * 70, 40, 14, 30, 'paper', 2) : '')).join('')],
  ],
  'maak-wat-een-knop-van-binnen-doet': [
    [['Toetsen in een rooster, met een eenrichtingsonderdeel per toets.', 'Keys in a grid, with a one-way part per key.'],
      [0, 1, 2].map((r) => line('M30 ' + (30 + r * 30) + 'H210', 'w fine')).join('') + [0, 1, 2, 3].map((c) => line('M' + (50 + c * 50) + ' 20V100', 'w fine')).join('') + Array.from({ length: 12 }, (_, i) => box(44 + (i % 4) * 50, 24 + Math.floor(i / 4) * 30, 12, 12, i === 5 ? 'hot' : 'part', 2)).join('')],
    [['Een magneet weg van het buisje: de deur is open.', 'Magnet away from the tube: the door is open.'],
      box(20, 40, 80, 24, 'paper', 12) + line('M30 52H56M64 52H90', 'w') + box(140, 30, 60, 44, 'hot', 4) + tx(170, 56, 'N S', 'mid small')],
  ],
  'maak-steeds-opnieuw-kijken': [
    [['Een getal onthoudt in welke stand het stoplicht is.', 'A number remembers which state the traffic light is in.'],
      [0, 1, 2].map((i) => dot(50 + i * 70, 60, ['hot', 'paper', 'part'][i], 18) + tx(50 + i * 70, 64, String(i + 1), 'mid small') + (i < 2 ? arrow(72 + i * 70, 60, 96 + i * 70, 60) : '')).join('') + line('M190 80Q120 120 50 80', 'w fine')],
    [['Vaak genoeg kijken om een korte druk niet te missen.', 'Check often enough not to miss a short press.'],
      line('M20 90H90V50H110V90H220', 'sig') + Array.from({ length: 10 }, (_, i) => line('M' + (24 + i * 20) + ' 100V106', 'w')).join('')],
  ],
  'maak-van-spanning-naar-getal': [
    [['Meer stapjes: fijner meten.', 'More steps: finer measuring.'],
      line('M20 100' + [0, 1, 2, 3].map((i) => 'v-20h20').join(''), 'w') + line('M120 100' + Array.from({ length: 8 }, () => 'v-10h10').join(''), 'sig')],
    [['Twee stroomremmen geven een derde van de spanning door.', 'Two current brakes pass on a third of the voltage.'],
      line('M60 14V30M60 90V106', 'w') + box(50, 30, 20, 24, 'part', 2) + box(50, 66, 20, 24, 'part', 2) + line('M60 54V66M60 60H130', 'w') + tx(40, 22, '9 V', 'mid tiny') + tx(170, 64, '3 V', 'mid small')],
  ],
  'maak-een-lampje-dat-licht-meet': [
    [['Binnen, bij het raam en buiten in de zon.', 'Indoors, by the window and outside in the sun.'],
      bars([[L('kamer', 'room'), 6, '300'], [L('raam', 'window'), 20, '2000'], [L('zon', 'sun'), 110, L('100 000', '100,000'), 'hot']], 14, 32)],
    [['Ledlampen knipperen honderd keer per seconde.', 'LED lamps flicker a hundred times a second.'],
      wave(14, 60, 212, 24, 6, 'sig hot') + line('M14 60H226', 'w fine')],
  ],
  'maak-afstand-meten-met-geluid': [
    [['Een hoge toon gaat in een smalle bundel.', 'A high tone goes in a narrow beam.'],
      dot(30, 60, 'chip', 12) + line('M42 60L220 40M42 60L220 80', 'w fine') + [80, 120, 160, 200].map((x) => '<path d="M' + x + ' ' + (60 - (x - 30) * 0.13) + 'Q' + (x + 6) + ' 60 ' + x + ' ' + (60 + (x - 30) * 0.13) + '" class="sig"/>').join('')],
    [['Warmer is sneller.', 'Warmer is faster.'],
      bars([['0 °C', 66, '331 m/s'], ['20 °C', 86, '343 m/s', 'hot'], ['40 °C', 106, '355 m/s']], 14, 32)],
  ],
};
