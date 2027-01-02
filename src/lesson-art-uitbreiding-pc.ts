/**
 * Tekeningen bij uitgebreide lessen van Pc samenstellen. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp.ts';
import { tx } from './term-art.ts';

const schroef = (x: number, y: number, r: number, cls = 'part'): string => dot(x, y, cls, r) + line('M' + (x - r / 2) + ' ' + y + 'h' + r + 'M' + x + ' ' + (y - r / 2) + 'v' + r, 'w fine');

export const UITBREIDING_PC: Record<string, Art[]> = {
  'pcb-veilig-beginnen': [
    [['Elk schroefje heeft zijn eigen plek.', 'Every screw has its own place.'],
      schroef(50, 50, 18) + schroef(120, 50, 14) + schroef(184, 50, 8) + tx(50, 96, '6-32', 'mid tiny') + tx(120, 96, 'M3', 'mid tiny') + tx(184, 96, 'M2', 'mid tiny')],
    [['De tekening in de handleiding wijst elke aansluiting aan.', 'The drawing in the manual points out every connector.'],
      box(30, 14, 180, 92, 'paper', 4) + box(46, 26, 70, 56, 'part', 3) + box(56, 36, 24, 24, 'chip', 2) + [40, 54, 68].map((y) => line('M128 ' + y + 'H196', 'w fine')).join('') + line('M92 70L128 68', 'sig hot')],
  ],
  'pcb-processor-en-koeler': [
    [['Kruislings: steeds een paar slagen per schroef.', 'Crosswise: a few turns per screw at a time.'],
      box(70, 20, 100, 80, 'part', 6) + [[84, 34, '1'], [156, 86, '2'], [156, 34, '3'], [84, 86, '4']].map(([x, y, n]) => dot(x as number, y as number, 'chip', 9) + tx(x as number, (y as number) + 4, n as string, 'mid tiny chiptx')).join('')],
    [['Luchtkoeler of waterkoeler met de pomp niet bovenaan.', 'Air cooler or water cooler with the pump not on top.'],
      box(14, 30, 60, 70, 'part', 3) + [0, 1, 2, 3, 4, 5].map((i) => line('M' + (20 + i * 9) + ' 34V96', 'w fine')).join('') + box(150, 14, 80, 24, 'chip', 3) + box(124, 74, 26, 26, 'hot', 3) + line('M137 74Q137 40 160 38M145 74Q150 46 190 38', 'w')],
  ],
  'pcb-geheugen-en-ssd': [
    [['Eerst afstemmen: het scherm blijft even zwart.', 'Tuning first: the screen stays black for a while.'],
      box(14, 30, 90, 60, 'chip', 4) + [0, 1, 2, 3].map((i) => box(130 + i * 24, 24, 14, 72, 'part', 2)).join('') + wave(20, 60, 78, 6, 4, 'sig')],
    [['Een metalen plaatje met warmtekussen boven de SSD.', 'A metal plate with thermal pad above the SSD.'],
      box(20, 40, 200, 30, 'chip', 6) + box(20, 72, 200, 6, 'hot', 1) + box(20, 80, 200, 16, 'part', 2)],
  ],
  'pcb-schijf-stick-en-schijfje': [
    [['De lading in een cel lekt heel langzaam weg.', 'The charge in a cell leaks away very slowly.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 54, 40, 40, 50, 'part', 3) + box(24 + i * 54, 90 - (40 - i * 10), 32, 40 - i * 10, 'on', 2)).join('') + tx(120, 110, L('jaren', 'years'), 'mid tiny')],
    [['Bijna vol: weinig lege plek, veel schuiven.', 'Almost full: little empty space, lots of moving.'],
      Array.from({ length: 10 }, (_, i) => box(20 + i * 20, 44, 16, 30, i < 9 ? 'chip' : 'part', 2)).join('') + arrow(196, 90, 30, 90, 'arrow hot')],
  ],
  'pcb-alles-in-de-kast': [
    [['Koel erin aan de voorkant, warm eruit achter en boven.', 'Cool in at the front, warm out at back and top.'],
      box(40, 14, 160, 96, 'paper', 4) + arrow(10, 62, 46, 62, 'sig') + arrow(194, 40, 232, 40, 'sig hot') + arrow(140, 18, 140, 4, 'sig hot')],
    [['Kabels achter de plaat, alleen naar voren waar nodig.', 'Cables behind the plate, forward only where needed.'],
      box(30, 14, 180, 92, 'part', 4) + [40, 70].map((y) => dot(200, y, 'chip', 5)).join('') + line('M200 40C230 40 230 70 200 70', 'sig') + box(60, 30, 100, 60, 'paper', 3)],
    [['De schermkabel gaat in de videokaart, niet in het moederbord.', 'The screen cable goes into the graphics card, not the motherboard.'],
      box(8, 10, 120, 100, 'part', 4) + box(18, 20, 12, 28, 'chip', 2) + tx(36, 38, L('moederbord', 'motherboard'), 'tiny') + box(18, 66, 100, 26, 'part', 3) + box(10, 72, 12, 14, 'hot', 2) + tx(70, 83, L('videokaart', 'graphics card'), 'mid tiny') + box(164, 20, 66, 46, 'part', 4) + tx(197, 47, L('scherm', 'screen'), 'mid tiny') + line('M197 66V80', 'w') + line('M10 79H4V116H150V44H164', 'sig')],
  ],
  'pcb-de-eerste-keer-aan': [
    [['Eén lange en twee korte: een code.', 'One long and two short: a code.'],
      box(20, 50, 80, 16, 'hot', 3) + box(120, 50, 26, 16, 'hot', 3) + box(160, 50, 26, 16, 'hot', 3) + box(190, 86, 36, 22, 'code', 3) + tx(208, 101, '55', 'mid small codetx')],
    [['Een uur flink werken; kijk naar de temperatuur.', 'An hour of hard work; watch the temperature.'],
      line('M20 100H220M20 100V14', 'w fine') + line('M20 96C60 40 90 44 220 42', 'sig hot') + line('M20 30H220', 'w fine') + tx(200, 26, '95°', 'mid tiny')],
  ],
  'pcb-besturingssysteem-erop': [
    [['Eerst proberen vanaf de stick, de SSD blijft onaangeroerd.', 'Try from the stick first, the SSD stays untouched.'],
      box(14, 46, 50, 24, 'chip', 4) + box(64, 52, 14, 12, 'part', 2) + arrow(84, 58, 120, 58) + box(124, 24, 100, 70, 'paper', 4) + box(132, 32, 84, 10, 'part', 2)],
    [['Ondertekend opstarten met een kluis in de processor.', 'Signed start-up with a vault in the processor.'],
      box(80, 24, 80, 70, 'chip', 6) + box(104, 50, 32, 26, 'hot', 3) + line('M110 50v-8a10 10 0 0 1 20 0v8', 'w') + tag(10, 90, 60, L('ondertekend', 'signed'), 'part')],
  ],
  'pcb-waarvoor-gebruik-je-hem': [
    [['Een grote toren, een kleine kast of een mini-pc.', 'A big tower, a small case or a mini PC.'],
      box(20, 14, 60, 96, 'part', 4) + box(100, 50, 50, 60, 'part', 4) + box(170, 86, 50, 24, 'chip', 4)],
    [['Laptop mee, vaste pc sneller voor hetzelfde geld.', 'Laptop to go, desktop faster for the same money.'],
      box(20, 30, 80, 50, 'part', 3) + line('M10 84H110', 'w') + box(140, 20, 40, 84, 'chip', 4) + box(186, 36, 44, 34, 'part', 3)],
  ],
  'pcb-processors-vergelijken': [
    [['Een paar grote kernen en een groep kleine.', 'A few big cores and a group of small ones.'],
      [0, 1, 2].map((i) => box(20 + i * 40, 30, 32, 32, 'chip', 3)).join('') + Array.from({ length: 8 }, (_, i) => box(146 + (i % 4) * 20, 30 + Math.floor(i / 4) * 20, 14, 14, 'part', 2)).join('')],
    [['Zonder ingebouwd beeld blijft het scherm zwart zonder videokaart.', 'Without built-in graphics the screen stays black without a card.'],
      box(20, 30, 70, 60, 'chip', 4) + box(30, 66, 24, 16, 'on', 2) + box(150, 30, 70, 50, 'code', 3) + arrow(94, 60, 146, 56)],
  ],
  'pcb-hoeveel-geheugen-en-opslag': [
    [['Op de doos 1000, voor de computer 931.', 'On the box 1000, to the computer 931.'],
      bars([[L('doos', 'box'), 100, '1000 GB', 'part'], ['Windows', 93, '931 GB', 'hot']], 34, 36)],
    [['Een model van acht miljard getallen past in acht gigabyte.', 'A model of eight billion numbers fits in eight gigabytes.'],
      bars([[L('model', 'model'), 60, '4-5 GB', 'hot'], [L('kaart', 'card'), 120, '8 GB', 'part']], 34, 36)],
  ],
  'pcb-de-voeding-uitrekenen': [
    [['Van honderd watt uit het stopcontact blijft er zoveel over.', 'Of a hundred watts from the socket this much remains.'],
      bars([[L('laag', 'low'), 85, '85', 'part'], [L('goud', 'gold'), 90, '90', 'hot'], ['titanium', 94, '94', 'on']], 14, 32)],
    [['Helemaal aandrukken: geen kiertje.', 'Push in fully: no gap.'],
      box(30, 40, 90, 40, 'chip', 4) + Array.from({ length: 6 }, (_, i) => box(38 + i * 13, 50, 8, 20, 'part', 1)).join('') + box(124, 40, 80, 40, 'part', 4) + line('M204 60H230', 'w')],
  ],
  'pcb-een-specificatielijst-lezen': [
    [['Vier getallen beschrijven het scherm.', 'Four numbers describe the screen.'],
      box(40, 14, 160, 90, 'code', 4) + tag(52, 26, 64, '1920×1080', 'part') + tag(124, 26, 64, '120 Hz', 'part') + tag(52, 70, 64, '400 nits', 'part') + tag(124, 70, 64, 'OLED', 'part')],
    [['60 wattuur gedeeld door het verbruik.', '60 watt-hours divided by the use.'],
      bars([['6 W', 110, L('10 u', '10 h'), 'on'], ['12 W', 55, L('5 u', '5 h'), 'hot']], 34, 36)],
  ],
  'pcb-een-oude-laptop-sneller': [
    [['Een licht systeem op een oude laptop.', 'A light system on an old laptop.'],
      box(40, 24, 120, 70, 'part', 3) + line('M30 98H170', 'w') + box(52, 34, 96, 50, 'paper', 2) + box(176, 50, 50, 20, 'chip', 4)],
    [['Bestanden veilig, dan schoon opnieuw.', 'Files safe, then clean again.'],
      box(14, 30, 60, 60, 'part', 3) + arrow(80, 60, 110, 60) + box(116, 40, 40, 40, 'paper', 3) + arrow(162, 60, 186, 60) + box(190, 30, 40, 60, 'chip', 3)],
  ],
  'pcb-stof-en-koelpasta': [
    [['Ratelt hij, kijk eerst of er iets tegenaan zit.', 'If it rattles, first check whether something touches it.'],
      '<circle cx="120" cy="60" r="40" class="w"/>' + dot(120, 60, 'chip', 10) + [0, 1, 2, 3, 4].map((i) => line('M120 60L' + (120 + 36 * Math.cos(i * 1.256)).toFixed(0) + ' ' + (60 + 36 * Math.sin(i * 1.256)).toFixed(0), 'w')).join('') + line('M170 30l14 -10M176 40l16 -6', 'sig hot')],
    [['Een kussentje van precies de goede dikte.', 'A pad of exactly the right thickness.'],
      box(20, 30, 200, 20, 'chip', 3) + box(40, 52, 50, 14, 'hot', 2) + box(150, 52, 50, 14, 'hot', 2) + box(30, 68, 70, 20, 'part', 2) + box(140, 68, 70, 20, 'part', 2)],
  ],
  'pcb-een-nieuwe-accu': [
    [['Tot tachtig procent laden spaart de accu.', 'Charging to eighty percent spares the battery.'],
      box(30, 40, 170, 40, 'part', 4) + box(200, 52, 8, 16, 'part', 2) + box(34, 44, 130, 32, 'on', 2) + line('M168 36V84', 'sig hot') + tx(168, 100, '80%', 'mid tiny')],
    [['Nieuw tegen nu: hoeveel kan hij nog bevatten?', 'New against now: how much can it still hold?'],
      bars([[L('nieuw', 'new'), 120, '60 Wh', 'part'], [L('nu', 'now'), 90, '45 Wh', 'hot']], 34, 36)],
  ],
  'pcb-een-tweede-leven': [
    [['Een letter voor repareren op het energielabel.', 'A letter for repair on the energy label.'],
      ['A', 'B', 'C', 'D', 'E'].map((c, i) => box(40, 12 + i * 20, 40 + i * 20, 16, ['paper', 'paper', 'hot', 'paper', 'paper'][i], 2) + tx(50, 24 + i * 20, c, 'mid tiny')).join('')],
    [['Eerst alles wissen, dan doorgeven.', 'Wipe everything first, then pass it on.'],
      box(20, 30, 90, 60, 'part', 3) + line('M40 50L90 70M90 50L40 70', 'sig hot') + arrow(116, 60, 150, 60) + box(156, 30, 64, 60, 'paper', 3)],
  ],
  'pcb-het-bios-instellen': [
    [['Bijwerken vanaf een stick; de stroom mag niet uitvallen.', 'Updating from a stick; the power must not fail.'],
      box(20, 30, 110, 70, 'part', 4) + box(40, 44, 30, 20, 'chip', 2) + box(150, 50, 50, 22, 'chip', 4) + box(200, 56, 12, 10, 'part', 2) + arrow(146, 61, 74, 54)],
  ],
  'pcb-hij-start-niet': [
    [['Het knoopbatterijtje houdt de instellingen vast.', 'The coin battery holds the settings.'],
      '<circle cx="80" cy="60" r="30" class="part"/>' + tx(80, 64, '3 V', 'mid small') + box(140, 40, 80, 40, 'chip', 4) + tx(180, 64, 'CMOS', 'mid tiny chiptx')],
  ],
  'pcb-stuurprogrammas-goed-zetten': [
    [['Een fout in het hart stopt de hele computer.', 'A fault in the heart stops the whole computer.'],
      '<circle cx="120" cy="60" r="48" class="part"/>' + '<circle cx="120" cy="60" r="20" class="chip"/>' + dot(128, 54, 'hot', 5)],
  ],
  'pcb-traag-warm-of-luid': [
    [['Zuinig, gebalanceerd of zo snel mogelijk.', 'Frugal, balanced or as fast as possible.'],
      line('M30 70H210', 'w') + [30, 120, 210].map((x, i) => dot(x, 70, i === 1 ? 'hot' : 'part', 9)).join('') + tx(30, 100, L('zuinig', 'frugal'), 'mid tiny') + tx(210, 100, L('snel', 'fast'), 'mid tiny')],
  ],
  'pcb-vastlopers-en-uitvallers': [
    [['Per dag een kruisje bij elke crash.', 'Per day a cross at every crash.'],
      line('M14 90H226', 'w fine') + Array.from({ length: 10 }, (_, i) => line('M' + (24 + i * 21) + ' 90V' + (i === 6 || i === 7 ? 40 : 70), 'w')).join('') + line('M146 28l10 10M156 28l-10 10M167 28l10 10M177 28l-10 10', 'sig hot')],
  ],
};
