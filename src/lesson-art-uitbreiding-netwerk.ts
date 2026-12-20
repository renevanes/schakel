/**
 * Tekeningen bij uitgebreide lessen van Netwerk en internet. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, bit, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const pc = (x: number, y: number): string => box(x, y, 40, 28, 'part', 3) + line('M' + (x + 12) + ' ' + (y + 34) + 'h16', 'w');
const srv = (x: number, y: number): string => box(x, y, 34, 50, 'chip', 3) + line('M' + (x + 6) + ' ' + (y + 12) + 'h22M' + (x + 6) + ' ' + (y + 24) + 'h22M' + (x + 6) + ' ' + (y + 36) + 'h22', 'w fine');
const env = (x: number, y: number, cls = 'part'): string => box(x, y, 40, 26, cls, 2) + line('M' + x + ' ' + y + 'L' + (x + 20) + ' ' + (y + 14) + 'L' + (x + 40) + ' ' + y, 'w fine');

export const UITBREIDING_NETWERK: Record<string, Art[]> = {
  'net-bits-over-een-draad': [
    [['Bij een 1 springt het signaal halverwege omhoog, bij een 0 omlaag.', 'For a 1 the signal jumps up halfway, for a 0 down.'],
      ['1', '0', '1', '1', '0'].map((b, i) => tx(44 + i * 40, 20, b, 'mid small')).join('') + line('M24 ' + (['1', '0', '1', '1', '0'][0] === '1' ? 80 : 40) + ['1', '0', '1', '1', '0'].map((b, i) => { const a = b === '1' ? 80 : 40; const z = b === '1' ? 40 : 80; return 'V' + a + 'H' + (44 + i * 40) + 'V' + z + 'H' + (64 + i * 40); }).join(''), 'sig') + [24, 64, 104, 144, 184, 224].map((x) => line('M' + x + ' 30V96', 'w fine')).join('')],
    [['Vier gedraaide paren, beide kanten praten tegelijk.', 'Four twisted pairs, both ends talk at once.'],
      pc(10, 40) + pc(190, 40) + [0, 1, 2, 3].map((i) => wave(56, 34 + i * 14, 128, 3, 8, i % 2 ? 'sig' : 'w')).join('') + arrow(70, 100, 110, 100) + arrow(170, 108, 130, 108)],
  ],
  'net-pakketjes': [
    [['Elke router haalt er één af; bij nul is het pakketje weg.', 'Every router takes one off; at zero the packet is gone.'],
      [0, 1, 2, 3].map((i) => box(14 + i * 58, 44, 36, 30, 'part', 4) + tx(32 + i * 58, 64, String(3 - i), 'mid small') + (i < 3 ? arrow(52 + i * 58, 59, 70 + i * 58, 59) : '')).join('') + line('M188 40L222 78M222 40L188 78', 'sig hot')],
    [['Te groot voor de tunnel: stuur kleiner.', 'Too big for the tunnel: send smaller.'],
      box(10, 30, 70, 50, 'part', 4) + tx(45, 60, '1500', 'mid small') + box(110, 40, 120, 30, 'chip', 15) + box(140, 46, 50, 18, 'paper', 3) + tx(165, 59, '1400', 'mid tiny') + arrow(82, 55, 106, 55, 'sig hot')],
  ],
  'net-adressen': [
    [['Eén adres naar buiten; de router onthoudt wie wat vroeg.', 'One address outside; the router remembers who asked what.'],
      dot(20, 26, 'on', 6) + dot(20, 60, 'hot', 6) + dot(20, 94, 'on', 6) + [26, 60, 94].map((y) => line('M28 ' + y + 'L90 60', 'w fine')).join('') + box(90, 40, 60, 40, 'chip', 5) + tx(120, 64, 'NAT', 'mid small chiptx') + arrow(152, 60, 220, 60) + tx(190, 52, L('één adres', 'one address'), 'mid tiny')],
    [['Oude adressen zijn op; nieuwe zijn er genoeg.', 'Old addresses ran out; new ones are plentiful.'],
      bars([['IPv4', 40, '32 bit'], ['IPv6', 110, '128 bit', 'on']], 34, 36)],
  ],
  'net-hoe-een-website-werkt': [
    [['Elke keer heen en weer kost tijd; nieuwe afspraken doen het in één keer.', 'Every round trip costs time; new agreements do it in one.'],
      pc(10, 20) + srv(196, 14) + [0, 1, 2].map((i) => arrow(56, 30 + i * 24, 190, 40 + i * 24) + arrow(190, 52 + i * 24, 56, 42 + i * 24, 'arrow hot')).join('')],
    [['Een eigen kopie: de server zegt alleen dat hij nog klopt.', 'Its own copy: the server only says it is still valid.'],
      pc(14, 40) + box(14, 84, 40, 22, 'paper', 3) + tx(34, 99, L('kopie', 'copy'), 'mid tiny') + srv(190, 34) + arrow(60, 50, 184, 50) + arrow(184, 70, 60, 70, 'arrow hot') + tx(122, 88, '304', 'mid small')],
  ],
  'net-een-adres-opzoeken': [
    [['Wie het eerst antwoordt, wordt geloofd, tenzij er een handtekening onder staat.', 'Whoever answers first is believed, unless there is a signature.'],
      srv(100, 10) + box(10, 76, 70, 30, 'part', 4) + tx(55, 95, L('echt', 'real'), 'mid tiny') + box(160, 76, 70, 30, 'hot', 4) + tx(195, 95, L('vals', 'fake'), 'mid tiny chiptx') + arrow(45, 74, 104, 56) + arrow(195, 74, 134, 56, 'arrow hot') + line('M18 90l5 5l10 -10', 'sig')],
    [['Versleuteld vragen: onderweg kan niemand meelezen.', 'Asking encrypted: nobody along the way can read along.'],
      pc(10, 40) + srv(196, 30) + box(56, 46, 134, 18, 'code', 9) + tx(123, 59, '••••••', 'mid tiny codetx')],
  ],
  'net-een-pagina-opvragen': [
    [['Antwoorden in stukjes, door elkaar over één lijn.', 'Answers in pieces, woven together over one line.'],
      pc(10, 40) + srv(196, 30) + box(56, 50, 134, 20, 'part', 10) + ['on', 'hot', 'on', 'chip', 'hot', 'on', 'chip'].map((c, i) => box(64 + i * 17, 54, 12, 12, c, 2)).join('')],
    [['Kleine details samen maken je browser bijna uniek.', 'Small details together make your browser almost unique.'],
      tag(10, 14, 64, L('taal', 'language'), 'part') + tag(84, 14, 64, L('scherm', 'screen'), 'part') + tag(158, 14, 72, L('letters', 'fonts'), 'part') + tag(46, 46, 64, L('tijdzone', 'time zone'), 'part') + tag(120, 46, 72, 'browser', 'part') + box(90, 80, 60, 30, 'chip', 6) + tx(120, 99, '#a7f3', 'mid tiny chiptx')],
  ],
  'net-wat-een-cookie-onthoudt': [
    [['Sommige briefjes verdwijnen bij sluiten, andere hebben een einddatum.', 'Some notes vanish on closing, others have an end date.'],
      box(20, 30, 80, 50, 'paper', 6) + tx(60, 58, L('sessie', 'session'), 'mid tiny') + box(140, 30, 80, 50, 'paper', 6) + tx(180, 52, L('blijvend', 'lasting'), 'mid tiny') + tx(180, 68, L('30 dagen', '30 days'), 'mid tiny') + line('M30 90h60', 'w fine')],
    [['Elke site een eigen potje: de volger ziet geen verband.', 'Every site its own jar: the tracker sees no link.'],
      [0, 1, 2].map((i) => box(20 + i * 74, 30, 52, 60, 'part', 8) + dot(46 + i * 74, 64, ['on', 'hot', 'chip'][i], 8)).join('')],
  ],
  'net-een-email-reist': [
    [['De ontvanger kijkt of de handtekening bij het domein past.', 'The receiver checks that the signature fits the domain.'],
      env(20, 44) + line('M30 64l6 6l12 -12', 'sig') + arrow(66, 57, 120, 57) + srv(126, 32) + box(180, 40, 52, 34, 'paper', 4) + tx(206, 61, L('sleutel', 'key'), 'mid tiny')],
    [['Dicht op de lijn, open bij elk postkantoor.', 'Sealed on the line, open at each post office.'],
      srv(10, 34) + srv(103, 34) + srv(196, 34) + box(48, 52, 50, 14, 'code', 7) + box(141, 52, 50, 14, 'code', 7) + env(100, 92, 'paper')],
  ],
  'net-een-chatbericht-via-de-server': [
    [['Eén keer versleutelen, de server stuurt hem naar iedereen.', 'Encrypt once, the server sends it to everyone.'],
      env(10, 46, 'code') + arrow(54, 59, 90, 59) + srv(94, 34) + [24, 50, 76, 102].map((y) => arrow(132, 59, 196, y - 6) + box(200, y - 14, 18, 16, 'part', 3)).join('')],
    [['Een reservekopie op slot met je eigen sleutel.', 'A backup locked with your own key.'],
      box(20, 30, 40, 60, 'part', 6) + arrow(66, 60, 106, 60) + box(110, 40, 70, 44, 'paper', 6) + box(130, 54, 30, 22, 'chip', 3) + line('M137 54v-6a8 8 0 0 1 16 0v6', 'w') + arrow(186, 60, 206, 60) + box(208, 30, 26, 60, 'part', 6)],
  ],
  'net-een-melding-terwijl-de-app-dicht-is': [
    [['Een stil seintje maakt de app heel even wakker.', 'A silent signal wakes the app very briefly.'],
      box(90, 14, 60, 96, 'part', 8) + box(100, 50, 40, 26, 'chip', 4) + wave(20, 62, 64, 5, 3) + tx(196, 66, L('3 s', '3 s'), 'mid small')],
    [['Belangrijk mag wekken, de rest wacht even.', 'Important may wake, the rest waits a bit.'],
      tag(10, 24, 90, L('gesprek', 'call'), 'hot') + arrow(104, 35, 150, 35, 'sig hot') + tag(10, 70, 90, L('nieuws', 'news'), 'part') + line('M104 81H150', 'w fine') + box(156, 14, 60, 92, 'part', 8) + tx(186, 66, 'z', 'mid small')],
  ],
};
