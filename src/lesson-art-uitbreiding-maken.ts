/**
 * Tekeningen bij uitgebreide lessen van Zelf apparaten maken. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, bit, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp.ts';
import { tx } from './term-art.ts';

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
      line('M20 100' + [0, 1, 2, 3].map(() => 'v-20h20').join(''), 'w') + line('M120 100' + Array.from({ length: 8 }, () => 'v-10h10').join(''), 'sig')],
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
  'maak-hoe-een-robot-een-lijn-ziet': [
    [['Wit meten, zwart meten, de grens in het midden.', 'Measure white, measure black, the limit in the middle.'],
      bars([[L('wit', 'white'), 110, '900', 'part'], [L('grens', 'limit'), 62, '500', 'hot'], [L('zwart', 'black'), 14, '100', 'chip']], 14, 32)],
    [['Een beetje bijsturen bij een beetje afwijken.', 'Steer a little for a little drift.'],
      box(110, 10, 20, 100, 'chip', 2) + line('M60 110Q80 60 116 40Q124 30 120 10', 'sig') + line('M190 110Q150 80 118 60Q140 40 100 10', 'w fine')],
  ],
  'data-grafiek-lezen': [
    [['Het schuivende gemiddelde is rustiger, maar loopt iets achter.', 'The moving average is calmer, but lags a little.'],
      line('M10 80L30 60L50 90L70 50L90 70L110 40L130 60L150 30L170 50L190 20L210 40L230 15', 'w fine') + line('M10 80C60 72 110 56 150 44S210 28 230 24', 'sig hot')],
    [['Een lijn voor tijd, staafjes om te vergelijken.', 'A line for time, bars to compare.'],
      line('M14 90L40 70L66 76L92 40', 'sig') + line('M14 100H100', 'w fine') + [0, 1, 2].map((i) => box(130 + i * 34, 100 - [50, 70, 30][i], 24, [50, 70, 30][i], ['on', 'hot', 'part'][i], 2)).join('') + line('M124 100H230', 'w fine')],
  ],
  'data-hoe-een-database-zoekt': [
    [['Elk register moet bij elke nieuwe regel bijgewerkt worden.', 'Every index must be updated with every new line.'],
      box(14, 30, 70, 70, 'paper', 3) + [40, 52, 64, 76, 88].map((y) => line('M20 ' + y + 'H78', 'w fine')).join('') + [0, 1, 2].map((i) => box(120 + i * 38, 40, 30, 50, 'chip', 3)).join('') + arrow(88, 64, 116, 64, 'arrow hot')],
    [['Bestellingen wijzen met een nummer naar de klant.', 'Orders point to the customer with a number.'],
      box(14, 20, 90, 80, 'paper', 3) + [36, 56, 76].map((y) => tag(20, y - 10, 78, '#17', 'part')).join('') + box(146, 40, 80, 40, 'chip', 4) + tx(186, 64, L('klant 17', 'customer 17'), 'mid tiny chiptx') + arrow(100, 47, 142, 58)],
  ],
  'data-tabellen-en-valkuilen': [
    [['Twee keer zoveel: van 1 naar 2 op de tienduizend.', 'Twice as much: from 1 to 2 in ten thousand.'],
      Array.from({ length: 200 }, (_, i) => box(14 + (i % 25) * 8.6, 14 + Math.floor(i / 25) * 11, 6, 8, i === 0 || i === 101 ? 'hot' : 'part', 1)).join('')],
    [['33 plus 33 plus 33 is 99.', '33 plus 33 plus 33 is 99.'],
      [0, 1, 2].map((i) => box(20 + i * 60, 40, 54, 36, 'paper', 3) + tx(47 + i * 60, 63, '33', 'mid small')).join('') + tx(214, 63, '99', 'mid small')],
  ],
  'data-tekens-en-emojis': [
    [['Drie figuurtjes met onzichtbare lijm ertussen worden één plaatje.', 'Three figures with invisible glue in between become one picture.'],
      [30, 80, 130].map((x, i) => dot(x, 44, 'part', 12) + box(x - 10, 58, 20, 26, 'part', 4) + (i < 2 ? tx(x + 25, 60, '+', 'mid small') : '')).join('') + arrow(150, 60, 180, 60) + box(186, 36, 44, 48, 'chip', 6)],
    [['Twee bytes van de é, gelezen als twee losse tekens.', 'Two bytes of é, read as two separate characters.'],
      bit(40, 30, 'C3', 'code') + bit(62, 30, 'A9', 'code') + arrow(90, 40, 130, 40) + tag(140, 28, 80, 'Ã ©', 'part') + tag(40, 76, 60, 'é', 'part')],
  ],
  'maak-waarom-een-motor-een-schakelaar-nodig-heeft': [
    [['Vier schakelaars als een H, de motor in het midden.', 'Four switches like an H, the motor in the middle.'],
      line('M60 14V106M180 14V106M60 60H100M140 60H180', 'w') + '<circle cx="120" cy="60" r="20" class="part"/>' + tx(120, 64, 'M', 'mid small') + [[60, 34], [180, 34], [60, 86], [180, 86]].map(([x, y], i) => box(x - 10, y - 10, 20, 20, i === 0 || i === 3 ? 'hot' : 'paper', 3)).join('')],
    [['Een spoeltje trekt het schakelaartje aan: klik.', 'A coil pulls the switch: click.'],
      box(30, 40, 50, 40, 'chip', 4) + [0, 1, 2, 3].map((i) => line('M' + (36 + i * 10) + ' 40V80', 'w fine')).join('') + line('M100 70L150 50M150 50h40M100 70h-10', 'w') + dot(190, 50, 'hot', 4) + tx(130, 30, L('klik', 'click'), 'mid tiny')],
  ],
  'maak-een-servo-draait-tot-een-hoek': [
    [['Twee keer zo lang armpje: de helft tillen.', 'Arm twice as long: lift half.'],
      box(20, 50, 40, 30, 'chip', 4) + line('M40 64H120', 'w') + box(110, 72, 20, 20, 'hot', 2) + line('M40 64H210', 'w fine') + box(200, 72, 14, 14, 'hot', 2) + tx(120, 110, '1 cm', 'mid tiny') + tx(207, 110, '2 cm', 'mid tiny')],
    [['Een wiebelend pulsje laat de servo trillen.', 'A wobbly pulse makes the servo jitter.'],
      line('M14 90H40V50H70V90H110V50H144V90H180V50H206V90H226', 'sig') + line('M70 44V96M144 44V96M206 44V96', 'w fine')],
  ],
  'maak-stapjes-in-een-meting': [
    [['Zakt de voeding, dan zakken sensor en maatlat samen mee.', 'If the supply drops, sensor and ruler drop together.'],
      bars([[L('sensor', 'sensor'), 70, L('1,6 V', '1.6 V')], [L('maatlat', 'ruler'), 100, L('3,3 V', '3.3 V')], [L('getal', 'number'), 70, L('half', 'half'), 'hot']])],
  ],
  'maak-een-webpagina-op-je-bordje': [
    [['De pagina vraagt elke paar seconden een nieuw getal.', 'The page asks for a new number every few seconds.'],
      box(14, 24, 80, 70, 'paper', 4) + tx(54, 64, '21,4', 'mid small') + box(160, 36, 60, 46, 'chip', 4) + tx(190, 63, 'ESP32', 'mid tiny chiptx') + arrow(98, 46, 154, 46) + arrow(154, 74, 98, 74, 'arrow hot')],
  ],
  'maak-binnen-een-pin-is-een-vakje': [
    [['Eén schrijfactie zet twee bits tegelijk.', 'One write sets two bits at once.'],
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => bit(30 + i * 24, 40, i === 0 || i === 3 ? '1' : '0', i === 0 || i === 3 ? 'code' : 'part')).join('') + line('M39 66V90M111 66V90', 'w') + dot(39, 96, 'hot', 6) + dot(111, 96, 'hot', 6)],
  ],
  'maak-binnen-de-klok-en-de-timers': [
    [['Elke draai van de windmeter is een pulsje voor de teller.', 'Every turn of the wind meter is a pulse for the counter.'],
      '<circle cx="50" cy="60" r="28" class="part"/>' + line('M50 60L50 34M50 60L72 74M50 60L28 74', 'w') + line('M96 80h14v-30h10v30h14v-30h10v30h14v-30h10v30h14', 'sig') + box(186, 44, 40, 34, 'chip', 4) + tx(206, 66, '3', 'mid small chiptx')],
  ],
  'maak-binnen-onderbrekingen-van-binnen': [
    [['Het seintje met de hoogste voorrang gaat eerst.', 'The signal with the highest priority goes first.'],
      tag(20, 30, 70, L('knop', 'button'), 'part') + tag(20, 70, 70, L('timer', 'timer'), 'hot') + arrow(94, 81, 150, 60, 'arrow hot') + arrow(94, 41, 130, 50) + box(154, 40, 70, 40, 'chip', 4) + tx(189, 64, '1', 'mid small chiptx')],
  ],
  'maak-binnen-flash-en-werkgeheugen': [
    [['Programma: honderden keren. Meting per minuut: veel vaker.', 'Program: hundreds of times. Reading per minute: far more often.'],
      bars([[L('programma', 'program'), 20, '300'], [L('grens', 'limit'), 70, L('10 000', '10,000')], [L('metingen', 'readings'), 110, L('1 dag', '1 day'), 'hot']])],
  ],
  'maak-binnen-van-aanzetten-tot-programma': [
    [['Twee plekken: het nieuwe programma gaat naar de lege plek.', 'Two slots: the new program goes to the empty slot.'],
      box(20, 30, 80, 60, 'chip', 4) + tx(60, 64, 'A', 'mid small chiptx') + box(140, 30, 80, 60, 'paper', 4) + tx(180, 64, 'B', 'mid small') + arrow(60, 104, 180, 104, 'arrow hot')],
  ],
  'maak-binnen-als-het-vastloopt': [
    [['De chip onthoudt waarom hij opnieuw begon.', 'The chip remembers why it started again.'],
      box(20, 30, 70, 60, 'chip', 4) + arrow(94, 60, 124, 60) + [L('waakhond', 'watchdog'), L('spanning', 'voltage'), L('knop', 'button')].map((s, i) => tag(130, 16 + i * 32, 96, s, i === 0 ? 'hot' : 'part')).join('')],
  ],
  'prog-een-naam-voor-een-geheugenvakje': [
    [['Vier vakjes met elk een ander soort inhoud.', 'Four boxes, each with a different kind of content.'],
      [['15', 'part'], [L('21,5', '21.5'), 'part'], ['"Sam"', 'paper'], [L('ja', 'yes'), 'hot']].map(([s, c], i) => tag(14 + i * 56, 48, 48, s, c)).join('')],
  ],
  'prog-een-stukje-dat-je-vaker-gebruikt': [
    [['Drie getallen erin, één getal eruit.', 'Three numbers in, one number out.'],
      ['4', '6', '8'].map((s, i) => bit(20, 20 + i * 30, s)).join('') + arrow(44, 60, 84, 60) + box(88, 36, 70, 48, 'chip', 6) + arrow(162, 60, 196, 60, 'arrow hot') + bit(200, 50, '6', 'code')],
  ],
  'prog-een-app-en-een-server': [
    [['Na 1, 2 en 4 seconden opnieuw proberen.', 'Try again after 1, 2 and 4 seconds.'],
      line('M14 90H226', 'w fine') + [[30, '1'], [70, '2'], [150, '4']].map(([x, s]) => dot(+x, 90, 'hot', 6) + tx(+x, 76, s + ' s', 'mid tiny')).join('') + dot(226, 90, 'part', 6)],
  ],
  'prog-zeg-precies-wat-je-wilt': [
    [['Eerst vragen, dan een plan, dan pas code.', 'Questions first, then a plan, then code.'],
      tag(10, 48, 64, '?', 'part') + arrow(76, 59, 90, 59) + tag(92, 48, 60, L('plan', 'plan'), 'paper') + arrow(154, 59, 168, 59) + tag(170, 48, 60, L('code', 'code'), 'code')],
  ],
  'prog-fouten-vinden': [
    [['Steeds halverwege kijken: 1000, 500, 250 regels.', 'Always check halfway: 1000, 500, 250 lines.'],
      bars([['1000', 110, ''], ['500', 55, ''], ['250', 28, '', 'hot']])],
  ],
  'prog-testen-of-het-klopt': [
    [['Eerst faalt de test door de expres gemaakte fout, daarna slaagt hij.', 'First the test fails because of the error made on purpose, then it passes.'],
      dot(70, 60, 'hot', 22) + arrow(100, 60, 140, 60) + '<circle cx="170" cy="60" r="22" class="on"/>' + tx(70, 104, L('fout', 'error'), 'mid tiny') + tx(170, 104, L('goed', 'right'), 'mid tiny')],
  ],
  'prog-versies-bewaren': [
    [['Twee takken veranderen dezelfde regel: een mens kiest.', 'Two branches change the same line: a person chooses.'],
      line('M20 60H80M80 60L130 30M80 60L130 90M130 30L190 60M130 90L190 60M190 60H222', 'w') + dot(130, 30, 'part', 7) + dot(130, 90, 'hot', 7) + dot(190, 60, 'part', 9) + dot(80, 60, 'part', 6)],
  ],
  'prog-code-van-anderen': [
    [['Elke bouwsteen heeft zijn eigen licentie.', 'Every building block has its own licence.'],
      ['MIT', 'Apache', 'GPL'].map((s, i) => box(20 + i * 72, 30, 60, 46, 'part', 4) + tag(20 + i * 72, 84, 60, s, i === 2 ? 'hot' : 'paper')).join('')],
  ],
  'prog-ai-hoe-een-ai-code-schrijft': [
    [['Dezelfde vraag, twee keer: twee verschillende antwoorden.', 'The same question, twice: two different answers.'],
      tag(14, 49, 40, '?', 'part') + arrow(56, 54, 100, 34) + arrow(56, 66, 100, 86) + box(104, 20, 110, 28, 'code', 4) + box(104, 72, 110, 28, 'code', 4) + dot(226, 34, 'on', 6) + dot(226, 86, 'hot', 6)],
  ],
  'prog-ai-de-ai-kent-je-project-niet': [
    [['Te veel bestanden: het belangrijke stukje raakt zoek.', 'Too many files: the important piece gets lost.'],
      Array.from({ length: 18 }, (_, i) => box(16 + (i % 9) * 24, 28 + Math.floor(i / 9) * 36, 18, 26, i === 13 ? 'hot' : 'paper', 2)).join('')],
  ],
  'prog-ai-lezen-wat-de-ai-schreef': [
    [['Probeer een leeg rijtje, één getal en vijf getallen.', 'Try an empty list, one number and five numbers.'],
      [[0, 'hot'], [1, 'part'], [5, 'part']].map(([n, c], i) => box(20 + i * 72, 30, 60, 50, 'paper', 4) + Array.from({ length: +n }, (_, j) => dot(32 + i * 72 + j * 9, 55, String(c), 3)).join('')).join('') + tx(50, 100, '0', 'mid tiny') + tx(122, 100, '1', 'mid tiny') + tx(194, 100, '5', 'mid tiny')],
  ],
  'prog-ai-als-de-ai-iets-verzint': [
    [['Een nieuw pakket met precies de verzonnen naam.', 'A new package with exactly the invented name.'],
      tag(14, 30, 90, L('verzonnen', 'invented'), 'paper') + arrow(108, 41, 140, 60, 'arrow hot') + box(144, 44, 80, 52, 'hot', 4) + line('M144 58H224', 'w fine')],
  ],
  'prog-ai-een-ai-die-zelf-test': [
    [['Schrijver en meekijker los van elkaar.', 'Writer and reviewer kept apart.'],
      box(20, 34, 70, 52, 'chip', 6) + box(150, 34, 70, 52, 'chip', 6) + box(98, 46, 44, 28, 'code', 3) + arrow(90, 60, 98, 60) + arrow(150, 60, 142, 60, 'arrow hot')],
  ],
  'prog-ai-veilig-met-code-van-ai': [
    [['De agent werkt in een afgeschermd hok, zonder je sleutels.', 'The agent works in a shielded pen, without your keys.'],
      box(20, 20, 120, 80, 'paper', 6) + box(50, 44, 50, 34, 'chip', 4) + '<circle cx="190" cy="54" r="12" class="part"/>' + line('M190 66V96M190 84h10M190 92h8', 'w')],
  ],
};
