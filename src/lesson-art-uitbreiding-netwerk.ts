/**
 * Tekeningen bij uitgebreide lessen van Netwerk en internet. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, bit, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp.ts';
import { tx } from './term-art.ts';

const pc = (x: number, y: number): string => box(x, y, 40, 28, 'part', 3) + line('M' + (x + 12) + ' ' + (y + 34) + 'h16', 'w');
const srv = (x: number, y: number): string => box(x, y, 34, 50, 'chip', 3) + line('M' + (x + 6) + ' ' + (y + 12) + 'h22M' + (x + 6) + ' ' + (y + 24) + 'h22M' + (x + 6) + ' ' + (y + 36) + 'h22', 'w fine');
const srvArt = (x: number, y: number): string => box(x, y, 34, 50, 'chip', 3);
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
  'net-wat-je-router-doet': [
    [['Een router zonder updates houdt oude lekken.', 'A router without updates keeps old holes.'],
      box(70, 50, 100, 40, 'chip', 6) + [90, 110, 130, 150].map((x) => dot(x, 70, 'on', 4)).join('') + arrow(120, 14, 120, 44, 'sig') + tx(150, 26, L('update', 'update'), 'mid tiny')],
    [['Per apparaat een eigen rijtje: het gesprek hoeft niet te wachten.', 'A queue per device: the call does not have to wait.'],
      Array.from({ length: 8 }, (_, i) => box(20 + i * 16, 30, 12, 14, 'part', 2)).join('') + box(20, 70, 12, 14, 'hot', 2) + arrow(152, 37, 190, 55) + arrow(36, 77, 190, 65, 'sig hot') + box(192, 44, 36, 32, 'chip', 4)],
  ],
  'net-adressen-in-huis': [
    [['Wie is hier een printer? Ik!', 'Who here is a printer? Me!'],
      box(14, 40, 30, 50, 'part', 6) + [20, 34, 48].map((r) => '<path d="M' + (44 + r) + ' 50a' + r + ' ' + r + ' 0 0 1 0 30" class="w fine"/>').join('') + box(170, 46, 56, 36, 'part', 4) + box(180, 38, 36, 10, 'paper', 2) + tx(198, 100, 'printer.local', 'mid tiny')],
    [['Het eerste stuk komt van de router, het tweede kiest het apparaat zelf.', 'The first part comes from the router, the device picks the second.'],
      box(10, 46, 104, 28, 'chip', 4) + tx(62, 64, '2001:db8:1:2', 'mid tiny chiptx') + box(118, 46, 112, 28, 'hot', 4) + tx(174, 64, L('willekeurig', 'random'), 'mid tiny chiptx') + tx(62, 96, 'router', 'mid tiny') + tx(174, 96, L('apparaat', 'device'), 'mid tiny')],
  ],
  'net-wifi-in-elke-kamer': [
    [['Laag komt verder, hoog is sneller.', 'Low reaches further, high is faster.'],
      wave(14, 40, 200, 12, 3) + wave(14, 84, 110, 8, 9, 'sig hot')],
    [['Elke antenne iets later: de golven tellen op bij jou.', 'Each antenna slightly later: the waves add up at you.'],
      [30, 60, 90].map((y) => line('M20 ' + y + 'h14', 'w') + dot(34, y, 'on', 3)).join('') + [0, 1, 2].map((i) => '<path d="M' + (50 + i * 30) + ' 40Q' + (90 + i * 30) + ' 60 ' + (50 + i * 30) + ' 80" class="sig fine"/>').join('') + box(190, 44, 40, 30, 'part', 3)],
  ],
  'net-een-netwerk-voor-gasten': [
    [['In de code staan naam en wachtwoord.', 'The code holds name and password.'],
      box(14, 20, 80, 80, 'paper', 4) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => box(22 + (i % 3) * 22, 28 + Math.floor(i / 3) * 22, 16, 16, i % 2 ? 'part' : 'chip', 1)).join('') + arrow(100, 60, 124, 60) + box(128, 40, 104, 40, 'code', 4) + tx(180, 64, 'WIFI:S:..;P:..', 'mid tiny codetx')],
    [['Elke gok moet langs de router, en dat gaat traag.', 'Every guess has to go past the router, and that is slow.'],
      box(10, 40, 40, 40, 'hot', 4) + [0, 1, 2].map((i) => arrow(54, 50 + i * 10, 150, 50 + i * 10)).join('') + box(156, 40, 70, 40, 'chip', 6) + line('M176 56l20 10l-20 10', 'w') + tx(191, 100, L('traag', 'slow'), 'mid tiny')],
  ],
  'net-zoeken-als-het-niet-werkt': [
    [['Brede weg, lange rij: de reistijd loopt op.', 'Wide road, long queue: the travel time rises.'],
      bars([[L('rustig', 'quiet'), 16, '15 ms', 'on'], [L('download', 'download'), 110, '300 ms', 'hot']], 34, 36)],
    [['Elke nacht om drie uur even weg: onderhoud.', 'Gone briefly every night at three: maintenance.'],
      line('M10 90H230', 'w fine') + [0, 1, 2, 3].map((i) => line('M' + (20 + i * 56) + ' 40H' + (50 + i * 56) + 'V90H' + (56 + i * 56) + 'V40H' + (76 + i * 56), 'sig')).join('') + tx(120, 108, '03:00', 'mid tiny')],
  ],
  'net-hoe-een-zoekmachine-kiest': [
    [['Vraag en pagina die op elkaar lijken, staan dicht bij elkaar.', 'Question and page that are alike sit close together.'],
      line('M20 100H220M20 100V14', 'w fine') + dot(70, 40, 'hot', 6) + dot(84, 50, 'on', 5) + dot(76, 30, 'on', 5) + dot(180, 80, 'part', 5) + dot(160, 30, 'part', 5) + dot(130, 86, 'part', 5)],
    [['Bovenaan een antwoord, de bronnen eronder.', 'An answer on top, the sources below.'],
      box(20, 12, 200, 40, 'code', 4) + tx(120, 37, L('antwoord', 'answer'), 'mid small codetx') + [64, 80, 96].map((y) => line('M24 ' + y + 'H140', 'w')).join('')],
  ],
  'net-een-bron-nakijken': [
    [['Nieuw tabblad: wat zeggen anderen over deze site?', 'New tab: what do others say about this site?'],
      box(14, 20, 100, 80, 'paper', 4) + box(14, 20, 100, 14, 'part', 4) + box(126, 30, 100, 80, 'paper', 4) + box(126, 30, 100, 14, 'chip', 4) + arrow(104, 66, 130, 66, 'sig hot') + [56, 70, 84].map((y) => line('M136 ' + y + 'H210', 'w fine')).join('')],
    [['Het eerste stuk eruit geknipt zegt het omgekeerde.', 'Cutting out the first part says the opposite.'],
      box(10, 40, 220, 34, 'paper', 6) + line('M118 34V82', 'sig hot') + tx(64, 61, L('sommigen zeggen', 'some say'), 'mid tiny') + tx(174, 61, L('maar niet waar', 'but untrue'), 'mid tiny')],
  ],
  'net-een-foto-nakijken': [
    [['Een ondertekend briefje over herkomst en bewerkingen.', 'A signed note about origin and edits.'],
      box(14, 20, 120, 80, 'part', 4) + line('M24 88L60 50L84 74L100 62L124 88', 'w') + box(146, 30, 84, 60, 'paper', 4) + [44, 56, 68].map((y) => line('M154 ' + y + 'H222', 'w fine')).join('') + line('M200 78l5 5l10 -10', 'sig')],
    [['Een percentage zegt weinig; zoek andere hoeken.', 'A percentage says little; look for other angles.'],
      box(14, 36, 76, 44, 'chip', 6) + tx(52, 63, '87%', 'mid small chiptx') + [0, 1, 2].map((i) => box(110 + i * 40, 30 + (i % 2) * 20, 32, 28, 'part', 3)).join('')],
  ],
  'net-wat-apps-over-je-weten': [
    [['Zonder toestemming krijgt de app alleen nullen.', 'Without consent the app gets only zeros.'],
      ['0', '0', '0', '0', '0', '0', '0', '0'].map((b, i) => bit(30 + i * 23, 50, b, 'part')).join('')],
    [['Download je gegevens: vaak verrassend veel.', 'Download your data: often surprisingly much.'],
      box(90, 14, 60, 40, 'chip', 4) + arrow(120, 56, 120, 74) + [0, 1, 2, 3, 4].map((i) => box(40 + i * 34, 78, 26, 30, 'paper', 2)).join('')],
  ],
  'net-van-begin-tot-eind-versleuteld': [
    [['Dezelfde code op beide telefoons: niemand ertussen.', 'The same code on both phones: nobody in between.'],
      box(20, 20, 60, 90, 'part', 8) + box(160, 20, 60, 90, 'part', 8) + tx(50, 66, '4821', 'mid small') + tx(190, 66, '4821', 'mid small') + line('M90 62H150', 'sig')],
    [['Na elk bericht een nieuwe sleutel, de oude weg.', 'After every message a new key, the old one gone.'],
      [0, 1, 2, 3, 4].map((i) => dot(30 + i * 44, 60, i < 4 ? 'part' : 'hot', 10) + (i < 4 ? arrow(42 + i * 44, 60, 62 + i * 44, 60) : '')).join('')],
  ],
  'net-koper-en-glasvezel': [
    [['Dichtbij komen de snelle trillingen nog aan, verder weg niet.', 'Close by the fast vibrations still arrive, further away they do not.'],
      wave(14, 40, 100, 10, 8) + wave(126, 40, 100, 3, 8) + wave(14, 84, 100, 10, 2, 'sig hot') + wave(126, 84, 100, 8, 2, 'sig hot') + line('M120 20V104', 'w fine') + tx(60, 112, L('dichtbij', 'close'), 'mid tiny') + tx(176, 112, L('ver', 'far'), 'mid tiny')],
    [['Het licht kaatst steeds terug naar de kern.', 'The light keeps bouncing back into the core.'],
      box(10, 40, 220, 40, 'paper', 4) + line('M10 40H230M10 80H230', 'w') + line('M10 60L50 42L100 78L150 42L200 78L230 64', 'sig hot')],
  ],
  'net-kabels-onder-de-zee': [
    [['Stroom van de kust door alle versterkers, terug door de zee.', 'Power from the coast through all amplifiers, back through the sea.'],
      box(4, 30, 30, 40, 'chip', 3) + line('M34 50H206', 'w') + [70, 120, 170].map((x) => box(x - 8, 42, 16, 16, 'hot', 3)).join('') + box(206, 30, 30, 40, 'part', 3) + wave(20, 96, 200, 4, 10)],
    [['De meeste schade komt van ankers.', 'Most damage comes from anchors.'],
      line('M10 100H230', 'w') + line('M120 14V70M104 60Q120 84 136 60M112 26h16', 'w') + line('M60 100L180 100', 'sig hot') + box(116, 94, 8, 12, 'hot', 1)],
  ],
  'net-zendmasten-en-cellen': [
    [['Lange golf komt ver, korte golf draagt meer.', 'Long wave goes far, short wave carries more.'],
      line('M20 20V100M12 30L20 20L28 30', 'w') + [40, 80, 120].map((r) => '<path d="M' + (20 + r * 1.6) + ' 30a50 50 0 0 1 0 60" class="w fine"/>').join('') + [24, 36, 48].map((r) => '<path d="M' + (20 + r) + ' 44a24 24 0 0 1 0 32" class="sig"/>').join('')],
    [['Het netwerk kent je groep cellen; 112 krijgt je precieze plek.', 'The network knows your group of cells; 112 gets your exact spot.'],
      [0, 1, 2, 3, 4, 5].map((i) => '<path d="M' + (40 + (i % 3) * 60) + ' ' + (30 + Math.floor(i / 3) * 52) + 'l26 0l13 22l-13 22l-26 0l-13 -22z" class="' + (i === 4 ? 'paper' : 'part') + '"/>').join('') + dot(113, 94, 'hot', 5)],
  ],
  'net-wat-er-gebeurt-als-je-belt': [
    [['Je stem in stukjes van twintig milliseconden.', 'Your voice in pieces of twenty milliseconds.'],
      wave(14, 40, 212, 12, 6) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(16 + i * 27, 74, 22, 18, i % 2 ? 'part' : 'chip', 3)).join('') + tx(120, 110, '20 ms', 'mid tiny')],
    [['Een kort gat wordt opgevuld met het vorige stukje.', 'A short gap is filled with the previous piece.'],
      [0, 1, 2, 3, 4].map((i) => box(20 + i * 42, 46, 34, 26, i === 2 ? 'paper' : 'chip', 3)).join('') + line('M86 40Q105 22 122 40', 'sig hot') + tx(122, 92, L('kopie', 'copy'), 'mid tiny')],
  ],
  'net-internet-via-satellieten': [
    [['Van satelliet naar satelliet met laserlicht.', 'From satellite to satellite with laser light.'],
      [30, 90, 150, 210].map((x) => box(x - 10, 24, 20, 12, 'chip', 2)).join('') + line('M40 30H80M100 30H140M160 30H200', 'sig hot') + line('M30 36L20 96M210 36L220 96', 'w fine') + box(6, 96, 30, 16, 'part', 3) + box(206, 96, 30, 16, 'part', 3)],
    [['Plat paneel, de bundel draait zonder te bewegen.', 'Flat panel, the beam turns without moving.'],
      box(50, 84, 140, 14, 'part', 3) + Array.from({ length: 12 }, (_, i) => dot(58 + i * 11.5, 91, 'on', 2)).join('') + line('M120 84L170 20', 'sig') + line('M120 84L80 20', 'w fine')],
  ],
  'net-wat-er-in-een-datacenter-staat': [
    [['Een AI-rek gebruikt tien keer zoveel stroom.', 'An AI rack uses ten times as much power.'],
      bars([[L('gewoon rek', 'normal rack'), 12, '12 kW'], [L('AI-rek', 'AI rack'), 112, '120 kW', 'hot']], 34, 36)],
    [['Schijf wisselen terwijl de server doordraait.', 'Swapping a disk while the server keeps running.'],
      box(40, 14, 90, 96, 'chip', 4) + [0, 1, 2, 3, 4, 5].map((i) => box(50, 22 + i * 14, 70, 10, i === 3 ? 'hot' : 'part', 2)).join('') + arrow(126, 69, 170, 69) + box(174, 62, 50, 14, 'paper', 2)],
  ],
  'net-koelen-en-stroom': [
    [['Ongeveer anderhalf procent van alle stroom.', 'About one and a half percent of all electricity.'],
      Array.from({ length: 100 }, (_, i) => box(30 + (i % 20) * 9, 14 + Math.floor(i / 20) * 18, 7, 14, i < 2 ? 'hot' : 'part', 1)).join('')],
    [['Verdampen kost water; rondpompen kost stroom.', 'Evaporating costs water; circulating costs power.'],
      box(14, 40, 80, 50, 'part', 6) + [30, 50, 70].map((x) => line('M' + x + ' 36q-6 -8 0 -16', 'sig fine')).join('') + box(146, 40, 80, 50, 'part', 6) + line('M160 65h52M212 65v-14h-52v14', 'sig')],
  ],
  'net-de-cloud': [
    [['Draait alleen als er een vraag komt.', 'Runs only when a request arrives.'],
      line('M10 90H230', 'w fine') + [30, 90, 100, 110, 180].map((x) => box(x, 50, 8, 40, 'hot', 2)).join('')],
    [['De server staat in een land met eigen wetten.', 'The server stands in a country with its own laws.'],
      box(20, 30, 80, 60, 'part', 6) + box(46, 44, 28, 34, 'chip', 3) + box(140, 30, 80, 60, 'paper', 6) + arrow(104, 60, 136, 60, 'sig hot') + box(170, 48, 20, 22, 'chip', 3)],
  ],
  'net-een-tik-op-verstuur': [
    [['Steeds langere pauzes tussen de pogingen.', 'Longer and longer pauses between attempts.'],
      [0, 6, 18, 42, 90].map((x) => box(20 + x * 2, 50, 10, 24, 'chip', 2)).join('') + line('M20 90H220', 'w fine')],
    [['De server bepaalt de volgorde.', 'The server decides the order.'],
      box(10, 20, 40, 30, 'part', 4) + box(10, 70, 40, 30, 'part', 4) + arrow(54, 35, 100, 55) + arrow(54, 85, 100, 65, 'arrow hot') + box(104, 40, 34, 40, 'chip', 3) + tag(150, 34, 80, '1', 'part') + tag(150, 62, 80, '2', 'hot')],
  ],
  'net-dubbel-bewaren': [
    [['Tien stukjes plus vier extra: elke tien zijn genoeg.', 'Ten pieces plus four extra: any ten are enough.'],
      Array.from({ length: 14 }, (_, i) => box(12 + i * 16, 46, 12, 28, i < 10 ? 'part' : 'hot', 2)).join('') + tx(84, 96, '10', 'mid small') + tx(196, 96, '+4', 'mid small')],
    [['Een vingerafdruk per blok verraadt een omgevallen bit.', 'A fingerprint per block reveals a flipped bit.'],
      ['1', '0', '1', '1', '0', '0', '1', '0'].map((b, i) => bit(14 + i * 22, 50, b, i === 3 ? 'hot' : 'part')).join('') + box(196, 48, 34, 24, 'chip', 3) + tx(213, 64, '#', 'mid small chiptx')],
  ],
  'net-een-kopie-dichtbij': [
    [['Hetzelfde nummer op veel plekken; je komt bij de dichtstbijzijnde.', 'The same number in many places; you reach the nearest.'],
      [30, 120, 210].map((x) => box(x - 18, 20, 36, 26, 'chip', 3)).join('') + dot(140, 96, 'hot', 6) + arrow(136, 90, 124, 50, 'sig') + line('M30 46L130 92M210 46L146 92', 'w fine')],
    [['Elke kopie een houdbaarheid; daarna vraagt hij het origineel.', 'Every copy a shelf life; then it asks the original.'],
      box(14, 36, 70, 50, 'paper', 4) + tx(49, 66, L('1 u', '1 h'), 'mid small') + arrow(90, 61, 150, 61) + srvArt(160, 30)],
  ],
  'net-hoeveel-procent-altijd-aan': [
    [['Even vaak stuk: één lange of veel korte storingen.', 'Down just as much: one long or many short outages.'],
      line('M10 40H230M10 90H230', 'w fine') + box(100, 30, 40, 20, 'hot', 2) + Array.from({ length: 20 }, (_, i) => box(14 + i * 11, 80, 2, 20, 'hot', 0)).join('')],
    [['Zolang er budget over is, mag je iets nieuws proberen.', 'While budget is left, you may try something new.'],
      box(20, 46, 200, 24, 'part', 4) + box(20, 46, 130, 24, 'hot', 4) + tx(120, 96, '43 min', 'mid small')],
  ],
  'net-verdelen-over-veel-servers': [
    [['Servers als punten op een cirkel; een nieuwe neemt een stukje over.', 'Servers as points on a circle; a new one takes over a slice.'],
      '<circle cx="120" cy="60" r="44" class="w"/>' + [[120, 16], [164, 60], [120, 104], [76, 60]].map(([x, y]) => dot(x, y, 'part', 6)).join('') + dot(151, 29, 'hot', 6)],
    [['Willekeurig wachten: ze komen verspreid terug.', 'Waiting randomly: they come back spread out.'],
      line('M10 90H230', 'w fine') + [14, 40, 52, 88, 120, 134, 170, 204].map((x, i) => box(x, 90 - (10 + (i * 7) % 30), 10, 10 + (i * 7) % 30, 'chip', 2)).join('')],
  ],
  'net-vak-kanalen-en-storing': [
    [['Breder kanaal: meer bits, maar zwakker per stukje.', 'Wider channel: more bits, but weaker per slice.'],
      box(20, 30, 40, 60, 'hot', 3) + box(90, 60, 130, 30, 'chip', 3) + tx(40, 108, '20 MHz', 'mid tiny') + tx(155, 108, '160 MHz', 'mid tiny')],
  ],
  'net-vak-om-de-beurt': [
    [['Eén keer wachten, veel pakketjes, één bevestiging.', 'Wait once, many packets, one acknowledgement.'],
      box(10, 46, 30, 26, 'paper', 3) + Array.from({ length: 8 }, (_, i) => box(46 + i * 18, 46, 16, 26, 'chip', 2)).join('') + box(196, 46, 34, 26, 'on', 3) + tx(213, 63, 'ack', 'mid tiny chiptx')],
  ],
  'net-vak-signaalsterkte': [
    [['20 erin, 60 eraf, 10 eraf: min 50.', '20 in, 60 off, 10 off: minus 50.'],
      bars([[L('zender', 'sender'), 100, '20 dBm', 'on'], [L('na lucht', 'after air'), 50, '-40 dBm'], [L('na muur', 'after wall'), 40, '-50 dBm', 'hot']], 14, 32)],
  ],
  'net-vak-snelheid-kiezen': [
    [['Van 1200 op de doos blijft in de kamer zo’n zestig procent over.', 'Of 1200 on the box about sixty percent is left in the room.'],
      bars([[L('doos', 'box'), 110, '1200', 'part'], [L('echt', 'real'), 66, '~700', 'hot']], 34, 36)],
  ],
  'net-vak-blokken-adressen': [
    [['Vier blokken naast elkaar worden één /22.', 'Four blocks side by side become one /22.'],
      [0, 1, 2, 3].map((i) => box(14 + i * 54, 20, 50, 24, 'part', 3) + tx(39 + i * 54, 36, '.' + i + '.0/24', 'mid tiny')).join('') + line('M14 56H226', 'sig') + box(14, 66, 212, 26, 'chip', 3) + tx(120, 83, '10.1.0.0/22', 'mid small chiptx')],
  ],
  'net-vak-kortste-weg': [
    [['Op een knooppunt wisselen netwerken verkeer uit.', 'At a hub networks exchange traffic.'],
      [[30, 24], [30, 96], [210, 24], [210, 96], [120, 108]].map(([x, y]) => line('M120 60L' + x + ' ' + y, 'w fine') + dot(x, y, 'part', 9)).join('') + box(96, 42, 48, 36, 'chip', 6)],
  ],
  'net-vak-pakket-in-lagen': [
    [['Wie heeft dit adres? De router antwoordt.', 'Who has this address? The router answers.'],
      box(14, 40, 44, 30, 'part', 3) + [16, 28, 40].map((r) => '<path d="M' + (58 + r) + ' 40a' + r + ' ' + r + ' 0 0 1 0 30" class="w fine"/>').join('') + box(180, 40, 50, 30, 'chip', 4) + tx(205, 90, '192.168.1.1', 'mid tiny')],
  ],
  'net-vak-tcp-raakt-niets-kwijt': [
    [['Elke kant zegt apart dat hij klaar is.', 'Each side says separately that it is done.'],
      line('M30 14V106M210 14V106', 'w') + arrow(30, 30, 210, 44) + arrow(210, 50, 30, 64, 'arrow hot') + arrow(210, 70, 30, 84) + arrow(30, 90, 210, 104, 'arrow hot')],
  ],
};
