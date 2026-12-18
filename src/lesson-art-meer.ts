/**
 * Tekeningen bij de extra uitlegkaarten uit src/content/meer-uitleg/ (wens Rene, 18 dec 2026: minstens vijf uitlegschermen per les).
 * Ze komen achter de tekeningen die de les al had, net als de kaarten zelf. Zelfgetekende SVG, viewBox 240 × 120.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part', r = 5): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number, cls = 'arrow'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
/** Een vakje met een woord erin. */
const tag = (x: number, y: number, w: number, s: string, cls = 'part'): string => box(x, y, w, 22, cls, 4) + tx(x + w / 2, y + 15, s, 'mid tiny' + (cls === 'code' ? ' codetx' : cls === 'chip' ? ' chiptx' : ''));
/** Vakjes onder elkaar met een pijl ertussen: een rij stappen. */
const steps = (x: number, items: string[], w = 120): string => items.map((s, i) => tag(x, 6 + i * 28, w, s) + (i ? arrow(x + w / 2, i * 28 - 1, x + w / 2, 5 + i * 28) : '')).join('');
/** Vakjes naast elkaar met een pijl ertussen. */
const chain = (items: string[], y = 48, cls = 'part'): string => {
  const w = Math.floor((232 - (items.length - 1) * 10) / items.length);
  return items.map((s, i) => tag(4 + i * (w + 10), y, w, s, cls) + (i ? arrow(4 + i * (w + 10) - 9, y + 11, 4 + i * (w + 10) - 1, y + 11) : '')).join('');
};
/** Liggende balkjes met een naam en een waarde. */
const bars = (rows: [label: string, w: number, value: string, cls?: string][], y0 = 14, gap = 32): string =>
  rows.map(([label, w, value, cls], i) => tx(8, y0 + i * gap + 11, label, 'tiny') + box(84, y0 + i * gap, w, 14, 'bar ' + (cls ?? 'strong'), 3) + tx(90 + w, y0 + i * gap + 11, value, 'tiny')).join('');
/** Een lijn door punten, met assen. */
const graph = (pts: [number, number][], cls = 'sig'): string => line('M20 104H228M20 104V12', 'w fine') + line('M' + pts.map((p) => p.join(' ')).join('L'), cls);
const phone = (x: number, y: number): string => box(x - 16, y - 28, 32, 56, 'screen', 6);
const router = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="11" class="router"/>' + tx(x, y + 4, 'R', 'mid tiny');
const packet = (x: number, y: number, n: string, cls = 'packet'): string => box(x, y, 24, 16, cls, 3) + tx(x + 12, y + 12, n, 'mid tiny');
const house = (x: number, y: number): string => '<path d="M' + (x - 26) + ' ' + (y + 28) + 'V' + y + 'L' + x + ' ' + (y - 22) + 'L' + (x + 26) + ' ' + y + 'V' + (y + 28) + 'Z" class="house"/>';
const globe = (x: number, y: number, r = 16): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="globe"/>';
const lockIcon = (x: number, y: number): string => line('M' + (x - 6) + ' ' + y + 'v-6a6 6 0 0 1 12 0v6') + box(x - 9, y, 18, 14, 'lockbody', 3);
const wave = (x: number, y: number, w: number, a: number, n: number, cls = 'sig'): string => {
  let d = 'M' + x + ' ' + y;
  for (let i = 0; i < n; i++) { const s = w / n; d += 'q' + s / 4 + ' ' + -a + ' ' + s / 2 + ' 0t' + s / 2 + ' 0'; }
  return line(d, cls);
};
const car = (x: number, y: number): string => box(x - 16, y - 20, 32, 40, 'part', 8) + box(x - 24, y - 10, 8, 20, 'chip', 2) + box(x + 16, y - 10, 8, 20, 'chip', 2);
const bulb = (x: number, y: number, on = true): string => dot(x, y, on ? 'hot' : 'off', 9) + box(x - 5, y + 8, 10, 7, 'chip', 1);

export const MEER_ART: Record<string, Art[]> = {
  /* ---------- Programmeren ---------- */
  'verhaal-programmeren-opdrachten': [
    [['Thee zetten in zes stappen. Mist er één, dan is er geen thee.', 'Making tea in six steps. Miss one and there is no tea.'],
      steps(8, [L('water op', 'water on'), L('wacht: kookt het?', 'wait: boiling?'), L('zakje in beker', 'bag in mug')], 104) + steps(128, [L('giet water erop', 'pour the water'), L('wacht 3 minuten', 'wait 3 minutes'), L('zakje eruit', 'bag out')], 104) + arrow(112, 73, 128, 17)],
    [['Tien keer hetzelfde, of één keer: herhaal tien keer.', 'The same ten times, or once: repeat ten times.'],
      Array.from({ length: 10 }, (_, i) => box(8, 6 + i * 11, 80, 8, 'paper', 2)).join('') + tx(48, 117, L('10 keer opschrijven', 'write 10 times'), 'mid tiny') +
      box(124, 28, 108, 64, 'code', 6) + tx(178, 44, L('herhaal 10 ×', 'repeat 10 ×'), 'mid tiny codetx') + tx(178, 62, L('aan, wacht', 'on, wait'), 'mid tiny codetx') + tx(178, 78, L('uit, wacht', 'off, wait'), 'mid tiny codetx')],
  ],
  'verhaal-programmeren-invoer-uitvoer': [
    [['Schok erin, één erbij in het vakje stappen, getal eruit.', 'A jolt in, one added to the steps box, a number out.'],
      chain([L('schok', 'jolt'), L('stappen + 1', 'steps + 1'), '128'], 30) + tx(40, 74, L('invoer', 'input'), 'mid tiny') + tx(120, 74, L('verwerken', 'processing'), 'mid tiny') + tx(200, 74, L('uitvoer', 'output'), 'mid tiny')],
    [['Steeds opnieuw kijken: nee, nee, nee, ja.', 'Looking again and again: no, no, no, yes.'],
      [L('nee', 'no'), L('nee', 'no'), L('nee', 'no'), L('ja!', 'yes!')].map((s, i) => box(10 + i * 58, 36, 48, 30, i === 3 ? 'code' : 'paper', 6) + tx(34 + i * 58, 55, s, 'mid tiny' + (i === 3 ? ' codetx' : ''))).join('') +
      tx(120, 26, L('gedrukt?', 'pressed?'), 'mid tiny') + line('M20 84H222', 'w fine') + tx(120, 100, L('honderden keren per seconde', 'hundreds of times a second'), 'mid tiny')],
  ],
  'verhaal-programmeren-van-ponskaart-tot-blokken': [
    [['Elke taal heeft een eigen plek: dicht bij de chip, in de browser of om te leren.', 'Every language has its own place: close to the chip, in the browser or for learning.'],
      tag(8, 20, 64, 'C', 'code') + tx(40, 60, L('apparaten', 'devices'), 'mid tiny') + tag(88, 20, 64, 'JavaScript', 'code') + tx(120, 60, 'browser', 'mid tiny') + tag(168, 20, 64, 'Python', 'code') + tx(200, 60, L('rekenen, leren', 'maths, learning'), 'mid tiny') +
      line('M20 88H220', 'w fine') + tx(20, 104, L('dicht bij de chip', 'close to the chip'), 'tiny') + tx(220, 104, L('dicht bij mensen', 'close to people'), 'end tiny')],
  ],
  /* ---------- Robots ---------- */
  'verhaal-robots-wat-is-een-robot': [
    [['Raakt de stofzuiger een stoelpoot, dan rijdt hij terug en kiest hij een andere kant.', 'When the vacuum hits a chair leg, it backs up and picks another direction.'],
      '<circle cx="70" cy="64" r="22" class="part"/>' + dot(70, 46, 'hot', 3) + box(120, 30, 10, 60, 'wood', 2) + tx(125, 104, L('stoelpoot', 'chair leg'), 'mid tiny') +
      line('M92 64H116', 'arrow') + line('M100 76Q150 110 196 70', 'arrow dash') + tx(200, 56, L('andere kant', 'other way'), 'mid tiny')],
    [['Een ei vasthouden: niet te slap, niet te hard.', 'Holding an egg: not too loose, not too hard.'],
      '<ellipse cx="120" cy="58" rx="16" ry="22" class="paper"/>' + box(76, 46, 22, 24, 'chip', 3) + box(142, 46, 22, 24, 'chip', 3) +
      bars([[L('te slap', 'too loose'), 30, L('valt', 'drops'), 'weak'], [L('te hard', 'too hard'), 100, L('breekt', 'breaks'), 'weak']], 86, 16)],
  ],
  'verhaal-robots-twee-wielen': [
    [['Vier keer rechtdoor en een kwartslag: het vierkant sluit net niet.', 'Four times straight on and a quarter turn: the square just does not close.'],
      line('M40 100H140L144 18L60 12L50 94', 'sig') + dot(40, 100, 'ok', 4) + dot(50, 94, 'hot', 4) + tx(170, 54, L('begin', 'start'), 'tiny') + tx(170, 70, L('eind', 'end'), 'tiny') + dot(164, 51, 'ok', 3) + dot(164, 67, 'hot', 3)],
    [['Rustig optrekken: de snelheid loopt in stapjes op.', 'Pulling away gently: the speed rises in steps.'],
      graph([[20, 104], [40, 104], [40, 92], [60, 92], [60, 80], [80, 80], [80, 68], [100, 68], [100, 56], [120, 56], [120, 44], [228, 44]]) + tx(124, 116, L('tijd', 'time'), 'mid tiny') + tx(24, 12, L('snelheid', 'speed'), 'tiny')],
  ],
  'verhaal-robots-waar-ben-ik': [
    [['De maaier keert om bij de draad rond het gazon.', 'The mower turns round at the wire around the lawn.'],
      box(14, 12, 212, 96, 'paper', 12) + box(24, 22, 192, 76, 'field', 8) + line('M24 22H216V98H24Z', 'w hot dash') + car(186, 66) + line('M186 42V26', 'arrow') + tx(90, 62, L('draad in de grond', 'wire in the ground'), 'mid tiny')],
  ],
  /* ---------- Sensoren ---------- */
  'verhaal-sensoren-meten': [
    [['Nat geeft 700, droog 250. Onder de 300 knippert het lampje.', 'Wet gives 700, dry 250. Below 300 the light blinks.'],
      bars([[L('nat', 'wet'), 120, '700'], [L('droog', 'dry'), 43, '250', 'weak']], 24, 34) + line('M136 16V96', 'w dash') + tx(136, 110, L('grens 300', 'limit 300'), 'mid tiny') + bulb(212, 80)],
    [['Bovenaan zijn bereik geeft de sensor steeds hetzelfde getal.', 'At the top of its range the sensor keeps giving the same number.'],
      graph([[20, 100], [70, 70], [120, 40], [150, 24], [228, 24]]) + line('M20 24H228', 'w fine dash') + tx(224, 18, L('hoogste getal', 'highest number'), 'end tiny') + tx(124, 116, L('licht', 'light'), 'mid tiny')],
  ],
  'verhaal-sensoren-regelen': [
    [['In een kas regelt elke meting iets anders: ramen, lampen of nevel.', 'In a greenhouse every reading controls something else: windows, lamps or mist.'],
      line('M20 100V44L70 18L120 44L170 18L220 44V100Z', 'w') + tag(28, 52, 56, L('warm?', 'warm?')) + tag(92, 52, 56, L('donker?', 'dark?')) + tag(156, 52, 56, L('droog?', 'dry?')) +
      tx(56, 92, L('ramen', 'windows'), 'mid tiny') + tx(120, 92, L('lampen', 'lamps'), 'mid tiny') + tx(184, 92, L('nevel', 'mist'), 'mid tiny')],
    [['Aan-uit schommelt, evenredig regelen komt rustig uit.', 'On-off swings, proportional control settles calmly.'],
      graph([[20, 100], [60, 40], [90, 68], [120, 40], [150, 68], [180, 40], [210, 68]], 'sig') + graph([[20, 100], [60, 70], [100, 58], [140, 54], [228, 54]], 'w hot') + line('M20 54H228', 'w fine dash') +
      tx(228, 116, L('rood: rustig bijsturen', 'red: calm correcting'), 'end tiny')],
  ],
  'verhaal-sensoren-van-meting-tot-getal': [
    [['Langzaam veranderen: weinig meten. Snel trillen: heel vaak meten.', 'Slow change: measure rarely. Fast vibration: measure very often.'],
      wave(14, 36, 100, 12, 1) + [14, 64, 114].map((x) => dot(x, 36, 'part', 3)).join('') + tx(64, 66, L('kamer', 'room'), 'mid tiny') +
      wave(128, 36, 100, 12, 6) + Array.from({ length: 25 }, (_, i) => dot(128 + i * 4.16, 36, 'part', 1.2)).join('') + tx(178, 66, L('machine', 'machine'), 'mid tiny')],
  ],
  /* ---------- Pico ---------- */
  'verhaal-pico-computer-op-een-chip': [
    [['Eén chip leest de knoppen en de deur, en stuurt de verwarming, het lampje en de piep.', 'One chip reads the buttons and the door, and drives the heating, the light and the beep.'],
      tag(6, 20, 60, L('knoppen', 'buttons')) + tag(6, 50, 60, L('deur', 'door')) + box(96, 30, 48, 48, 'chip', 4) + tx(120, 58, 'chip', 'mid tiny chiptx') +
      tag(174, 10, 60, L('verwarming', 'heating')) + tag(174, 42, 60, L('lampje', 'light')) + tag(174, 74, 60, L('piep', 'beep')) + arrow(68, 31, 94, 44) + arrow(68, 61, 94, 60) + arrow(146, 44, 172, 21) + arrow(146, 54, 172, 53) + arrow(146, 64, 172, 85)],
    [['Van de laptop via USB naar het geheugen dat niet vergeet.', 'From the laptop over USB to the memory that does not forget.'],
      box(8, 30, 70, 44, 'screen', 4) + line('M2 78H84', 'w') + tx(43, 96, 'laptop', 'mid tiny') + line('M84 60C110 60 120 50 140 50', 'w') + tx(112, 44, 'USB', 'mid tiny') +
      box(140, 30, 90, 40, 'board', 4) + box(150, 40, 30, 20, 'chip', 2) + box(190, 40, 30, 20, 'code', 2) + tx(205, 84, 'flash', 'mid tiny')],
  ],
  'verhaal-pico-python': [
    [['Het lampje gaat aan en uit, met steeds een halve seconde wachten ertussen.', 'The light goes on and off, with half a second of waiting in between each time.'],
      box(8, 10, 140, 100, 'code', 6) + tx(16, 28, 'while True:', 'tiny codetx') + tx(30, 46, L('lampje.on()', 'light.on()'), 'tiny codetx') + tx(30, 62, 'sleep(0.5)', 'tiny codetx') + tx(30, 78, L('lampje.off()', 'light.off()'), 'tiny codetx') + tx(30, 94, 'sleep(0.5)', 'tiny codetx') +
      bulb(196, 40, true) + bulb(196, 86, false)],
    [['De shell zegt welke regel hij niet snapt.', 'The shell says which line it does not understand.'],
      box(8, 14, 224, 84, 'code', 6) + tx(18, 34, '>>> Sleep(0.5)', 'tiny codetx') + tx(18, 54, 'Traceback:', 'tiny codetx') + tx(18, 70, L('  regel 6', '  line 6'), 'tiny codetx') + tx(18, 86, "NameError: 'Sleep'", 'tiny codetx')],
  ],
  'verhaal-pico-half-aan': [
    [['60 procent van de tijd aan: de ventilator draait op ongeveer 60 procent.', 'On 60 per cent of the time: the fan runs at about 60 per cent.'],
      line('M10 80V40H40V80H52V40H82V80H94V40H124V80H136V40H150', 'sig') + tx(80, 100, L('60% aan', '60% on'), 'mid tiny') +
      '<circle cx="196" cy="60" r="30" class="part"/>' + [0, 120, 240].map((a) => '<ellipse cx="196" cy="44" rx="7" ry="15" class="paper" transform="rotate(' + a + ' 196 60)"/>').join('') + dot(196, 60, 'chip', 5)],
  ],
  /* ---------- ESP32 ---------- */
  'verhaal-esp32-wifi': [
    [['Tik op Aan: de telefoon vraagt /aan, het bordje zet het lampje aan.', 'Tap On: the phone asks for /on, the board switches the light on.'],
      phone(30, 60) + tag(16, 44, 28, L('Aan', 'On'), 'code') + arrow(52, 50, 120, 50) + tx(86, 42, L('/aan', '/on'), 'mid tiny') + box(124, 38, 60, 40, 'board', 4) + tx(154, 62, 'ESP32', 'mid tiny') + arrow(186, 58, 204, 58) + bulb(218, 56) +
      arrow(120, 72, 52, 72) + tx(86, 86, L('pagina', 'page'), 'mid tiny')],
    [['Hoe verder en hoe meer muren, hoe zwakker het signaal.', 'The further away and the more walls, the weaker the signal.'],
      bars([[L('zelfde kamer', 'same room'), 120, '−50'], [L('twee muren', 'two walls'), 70, '−70', 'weak'], [L('schuur', 'shed'), 24, '−85', 'weak']], 14, 32)],
  ],
  'verhaal-esp32-zonder-cloud': [
    [['Bij de cloud verlaten de beelden je huis, thuis blijven ze binnen.', 'With the cloud the images leave your home, at home they stay inside.'],
      house(50, 54) + box(36, 62, 28, 18, 'screen', 3) + line('M64 60C110 20 150 20 190 40', 'arrow dash') + globe(206, 46) + tx(206, 80, L('bedrijf', 'company'), 'mid tiny') +
      tx(50, 104, L('thuis bewaren', 'kept at home'), 'mid tiny')],
    [['Server uit: het cloudapparaat doet niets meer, het thuisapparaat werkt door.', 'Server off: the cloud device stops, the home device keeps working.'],
      globe(40, 36) + line('M28 24L52 48M52 24L28 48', 'w bad') + bulb(40, 86, false) + tx(40, 112, 'cloud', 'mid tiny') + house(170, 58) + bulb(170, 66, true) + tx(170, 112, L('thuis', 'at home'), 'mid tiny')],
  ],
  'verhaal-esp32-zuinig-met-stroom': [
    [['Per dag: zenden 0,25 en slapen 0,24 milliampère-uur.', 'Per day: transmitting 0.25 and sleeping 0.24 milliamp-hours.'],
      bars([[L('zenden', 'sending'), 104, L('0,25 mAh', '0.25 mAh')], [L('slapen', 'sleeping'), 100, L('0,24 mAh', '0.24 mAh'), 'weak']], 26, 36)],
  ],
  /* ---------- Pc samenstellen ---------- */
  'verhaal-samenstellen-wat-zit-erin': [
    [['De foto gaat van de SSD naar het werkgeheugen en dan naar het scherm.', 'The photo goes from the SSD to the working memory and then to the screen.'],
      chain(['SSD', L('werkgeheugen', 'memory'), L('videokaart', 'graphics'), L('scherm', 'screen')], 46)],
    [['Een laptop heeft dezelfde onderdelen, dicht op elkaar.', 'A laptop has the same parts, close together.'],
      box(30, 20, 180, 70, 'board', 6) + tag(40, 30, 50, 'CPU', 'chip') + tag(96, 30, 50, 'RAM', 'chip') + tag(152, 30, 50, 'SSD', 'chip') + box(40, 60, 162, 22, 'paper', 4) + tx(121, 75, L('accu', 'battery'), 'mid tiny') + line('M14 96H226', 'w')],
  ],
  'verhaal-samenstellen-passen': [
    [['Het voetje past, maar DDR4 past niet in een sleuf voor DDR5.', 'The socket fits, but DDR4 does not fit a DDR5 slot.'],
      tag(10, 20, 60, 'AM5') + tx(80, 35, '✓', 'small ok') + tag(100, 20, 60, 'AM5') + tag(10, 64, 60, 'DDR4') + tx(80, 79, '✗', 'small bad') + tag(100, 64, 60, 'DDR5') +
      tx(200, 35, L('processor', 'processor'), 'mid tiny') + tx(200, 79, L('geheugen', 'memory'), 'mid tiny')],
    [['ATX, micro-ATX en mini-ITX naast elkaar, op schaal.', 'ATX, micro-ATX and mini-ITX side by side, to scale.'],
      box(8, 10, 75, 98, 'board', 3) + tx(45, 64, 'ATX', 'mid tiny') + box(96, 48, 60, 60, 'board', 3) + tx(126, 82, 'micro', 'mid tiny') + box(170, 66, 42, 42, 'board', 3) + tx(191, 90, 'mini', 'mid tiny')],
  ],
  'verhaal-samenstellen-opstarten': [
    [['Een stukje zoeken: 10 milliseconden op een harde schijf, een tiende op een SSD.', 'Finding a piece: 10 milliseconds on a hard disk, a tenth on an SSD.'],
      bars([[L('harde schijf', 'hard disk'), 110, '10 ms', 'weak'], ['SSD', 2, L('0,1 ms', '0.1 ms')]], 30, 36)],
  ],
  /* ---------- Netwerk ---------- */
  'verhaal-netwerk-reis-van-een-bericht': [
    [['Een foto wordt pakketjes, die via routers reizen en weer een foto worden.', 'A photo becomes packets, which travel through routers and become a photo again.'],
      box(6, 40, 34, 34, 'photo', 3) + packet(48, 34, '1') + packet(48, 54, '2') + packet(48, 74, '3') + router(102, 40) + router(132, 80) + router(162, 44) + arrow(76, 50, 90, 44) + arrow(110, 50, 124, 72) + arrow(140, 72, 154, 52) + arrow(174, 48, 196, 56) + box(200, 40, 34, 34, 'photo', 3)],
    [['Pakketje 3 ontbreekt en wordt opnieuw gestuurd.', 'Packet 3 is missing and is sent again.'],
      packet(20, 30, '1') + packet(50, 30, '2') + box(80, 30, 24, 16, 'missing', 3) + packet(110, 30, '4') + tx(92, 64, L('3?', '3?'), 'mid small') + line('M92 72V88', 'arrow') + packet(80, 92, '3', 'packet new')],
  ],
  'verhaal-netwerk-wie-kijkt-mee': [
    [['Twee netwerken met dezelfde naam: één is van de buurman.', 'Two networks with the same name: one belongs to the person next to you.'],
      tag(20, 20, 90, 'Cafe-Wifi') + tag(130, 20, 90, 'Cafe-Wifi') + tx(65, 62, L('van het café', 'the café’s'), 'mid tiny') + tx(175, 62, L('van de buurman', 'the neighbour’s'), 'mid tiny') + box(148, 74, 54, 32, 'screen', 4)],
    [['Klopt het bewijs niet, dan waarschuwt de browser. Niet doorklikken.', 'If the proof does not check out, the browser warns. Do not click through.'],
      box(20, 14, 200, 92, 'paper', 6) + lockIcon(120, 40) + line('M106 32L134 60M134 32L106 60', 'w bad') + tx(120, 78, L('niet privé', 'not private'), 'mid small') + tx(120, 96, L('ga terug', 'go back'), 'mid tiny')],
  ],
  'verhaal-netwerk-koper-glas-radio': [
    [['Radio naar de router, koper of glas naar de straat, glas naar het datacenter.', 'Radio to the router, copper or glass to the street, glass to the data centre.'],
      phone(20, 60) + wave(40, 50, 34, 6, 3) + router(88, 50) + line('M100 50H148', 'w copper') + box(150, 40, 20, 22, 'part', 3) + line('M172 50H206', 'w fiber') + box(206, 30, 28, 40, 'chip', 3) +
      tx(58, 86, 'radio', 'mid tiny') + tx(124, 86, L('koper', 'copper'), 'mid tiny') + tx(190, 86, L('glas', 'glass'), 'mid tiny')],
  ],
  /* ---------- Hoe apparaten werken ---------- */
  'verhaal-apparaten-wat-een-signaal-is': [
    [['SOS in morse: drie korte, drie lange, drie korte.', 'SOS in Morse: three short, three long, three short.'],
      [0, 1, 2].map((i) => dot(20 + i * 14, 50, 'hot', 4)).join('') + [0, 1, 2].map((i) => box(66 + i * 30, 46, 22, 8, 'hot', 3)).join('') + [0, 1, 2].map((i) => dot(168 + i * 14, 50, 'hot', 4)).join('') +
      tx(34, 80, 'S', 'mid small') + tx(110, 80, 'O', 'mid small') + tx(182, 80, 'S', 'mid small')],
    [['Ver van de zender wordt het signaal zwakker, en de ruis valt meer op.', 'Far from the transmitter the signal gets weaker, and the noise stands out more.'],
      wave(10, 40, 100, 18, 3) + tx(60, 80, L('dichtbij', 'close by'), 'mid tiny') + line('M130 40' + Array.from({ length: 24 }, (_, i) => 'L' + (132 + i * 4) + ' ' + (40 + Math.sin(i * 0.8) * 5 + ((i * 7) % 5) - 2)).join(''), 'sig') + tx(180, 80, L('ver weg', 'far away'), 'mid tiny')],
  ],
  'verhaal-apparaten-golven-om-je-heen': [
    [['6 seconden tussen flits en donder: het onweer is zo’n 2 kilometer weg.', '6 seconds between flash and thunder: the storm is about 2 kilometres away.'],
      line('M50 10L40 40H54L40 70', 'w hot') + line('M60 90H220', 'w fine') + tx(60, 104, '0 s', 'tiny') + tx(220, 104, '6 s', 'end tiny') + dot(60, 90, 'hot', 4) + dot(220, 90, 'part', 4) + tx(140, 82, L('2 km', '2 km'), 'mid tiny')],
    [['Van radio tot röntgen: dezelfde golven, steeds sneller.', 'From radio to X-rays: the same waves, faster and faster.'],
      wave(10, 50, 220, 12, 8) + ['radio', 'wifi', L('warmte', 'heat'), L('licht', 'light'), 'UV', L('röntgen', 'X-ray')].map((s, i) => tx(10 + i * 38, 90, s, 'tiny')).join('') + line('M10 104H226', 'arrow')],
  ],
  'verhaal-apparaten-van-golf-naar-getallen': [
    [['De golf wordt elke fractie van een seconde gemeten en opgeschreven als getal.', 'The wave is measured every fraction of a second and written down as a number.'],
      wave(14, 50, 210, 30, 2, 'w fine') + Array.from({ length: 22 }, (_, i) => { const x = 14 + i * 10, y = 50 - Math.sin(((x - 14) / 105) * Math.PI) * 30 * 0.75; return line('M' + x + ' 50V' + y.toFixed(1), 'w hot'); }).join('') + tx(120, 108, L('44 100 metingen per seconde', '44,100 readings per second'), 'mid tiny')],
    [['Bellen: 8000 metingen per seconde. Een cd: 44 100.', 'A phone call: 8000 readings a second. A CD: 44,100.'],
      bars([[L('bellen', 'phone'), 22, '8000', 'weak'], ['cd', 120, L('44 100', '44,100')]], 30, 36)],
  ],
  /* ---------- Beveiliging ---------- */
  'verhaal-beveiliging-drie-vragen': [
    [['Ook een nepwinkel heeft een slotje. Kijk naar de naam in het adres.', 'A fake shop has a padlock too. Look at the name in the address.'],
      box(10, 24, 220, 26, 'paper', 6) + lockIcon(28, 32) + tx(44, 42, 'mijnbank.nl', 'tiny') + box(10, 70, 220, 26, 'paper', 6) + lockIcon(28, 78) + tx(44, 88, 'mijnb4nk.nl', 'tiny') + tx(210, 42, '✓', 'end small ok') + tx(210, 88, '✗', 'end small bad')],
  ],
  'verhaal-beveiliging-het-geheim-zit-in-de-sleutel': [
    [['Drie wieltjes: 1000 standen. Vier wieltjes: 10 000.', 'Three wheels: 1000 settings. Four wheels: 10,000.'],
      [0, 1, 2].map((i) => tag(12 + i * 26, 24, 22, String(7 - i), 'code')).join('') + tx(130, 39, L('1000 standen', '1000 settings'), 'tiny') +
      [0, 1, 2, 3].map((i) => tag(12 + i * 26, 70, 22, String(4 + i), 'code')).join('') + tx(130, 85, L('10 000 standen', '10,000 settings'), 'tiny')],
  ],
  'verhaal-beveiliging-wie-ben-jij': [
    [['Wachtwoord plus een code die elke 30 seconden verandert.', 'Password plus a code that changes every 30 seconds.'],
      tag(10, 46, 80, '••••••••') + tx(104, 62, '+', 'mid small') + box(126, 30, 48, 60, 'screen', 6) + tx(150, 64, '482 913', 'mid tiny') + tx(206, 50, '30 s', 'mid tiny') + '<circle cx="206" cy="66" r="9" class="part"/>' + line('M206 66V60M206 66H211')],
  ],
  /* ---------- Ruimtevaart ---------- */
  'verhaal-ruimtevaart-omhoog': [
    [['Hoe harder je gooit, hoe verder de bal valt. Hard genoeg, en hij valt om de aarde heen.', 'The harder you throw, the further the ball falls. Hard enough, and it falls around the earth.'],
      line('M0 118Q120 62 240 118', 'w globe') + tx(200, 112, L('aarde', 'earth'), 'mid tiny') + dot(40, 40, 'part', 4) + line('M44 40Q70 40 78 86', 'arrow dash') + line('M44 40Q110 38 130 76', 'arrow dash') +
      line('M44 40Q120 16 200 44Q226 56 236 70', 'arrow dash') + tx(78, 104, '1', 'mid tiny') + tx(132, 96, '2', 'mid tiny') + tx(214, 40, '3', 'mid tiny')],
    [['Gas naar achteren, raket naar voren.', 'Gas backwards, rocket forwards.'],
      '<path d="M120 10L134 36V84H106V36Z" class="part"/>' + line('M110 90L100 112M120 90V114M130 90L140 112', 'w hot') + arrow(160, 70, 160, 20) + tx(176, 46, L('duw', 'push'), 'tiny') + arrow(80, 80, 80, 112) + tx(40, 100, 'gas', 'tiny')],
  ],
  'verhaal-ruimtevaart-race': [
    [['Drie trappen vallen af. Alleen de capsule komt terug.', 'Three stages drop away. Only the capsule comes back.'],
      box(20, 70, 40, 40, 'paper', 3) + box(80, 70, 40, 30, 'paper', 3) + box(140, 70, 40, 22, 'paper', 3) + '<path d="M200 70L214 92H186Z" class="part"/>' + tx(40, 64, '1', 'mid tiny') + tx(100, 64, '2', 'mid tiny') + tx(160, 64, '3', 'mid tiny') + tx(200, 108, 'capsule', 'mid tiny') + arrow(200, 60, 200, 20)],
    [['De Apollo-computer: één soort chip, telkens weer.', 'The Apollo computer: one kind of chip, over and over.'],
      Array.from({ length: 24 }, (_, i) => box(16 + (i % 8) * 27, 16 + Math.floor(i / 8) * 28, 22, 20, 'chip', 2)).join('') + tx(120, 108, L('NOF, NOF, NOF …', 'NOR, NOR, NOR …'), 'mid tiny')],
  ],
  'verhaal-ruimtevaart-nut': [
    [['De satelliet draait even snel als de aarde en lijkt stil te staan.', 'The satellite turns as fast as the earth and seems to stand still.'],
      '<circle cx="60" cy="60" r="26" class="globe"/>' + '<circle cx="60" cy="60" r="50" class="w fine dash" fill="none"/>' + box(104, 54, 12, 12, 'chip', 2) + line('M116 60L196 84', 'w dash') + '<path d="M196 78a14 14 0 0 0 20 14" class="w"/>' + tx(206, 112, L('schotel', 'dish'), 'mid tiny')],
    [['Zonder satellieten: geen navigatie, slechter weer, haperende betalingen.', 'Without satellites: no navigation, worse weather, stalling payments.'],
      [L('navigatie', 'navigation'), L('weer', 'weather'), L('betalen', 'payments')].map((s, i) => tag(14 + i * 76, 40, 64, s) + line('M' + (20 + i * 76) + ' 34L' + (72 + i * 76) + ' 68', 'w bad')).join('')],
  ],
};
