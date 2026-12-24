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
  /* ---------- Hoe AI werkt ---------- */
  'ai-verhaal-van-schaakcomputer-tot-chatbot': [
    [['Twee keer ging het geld voor AI bijna op, rond 1974 en rond 1988.', 'Twice the money for AI nearly ran out, around 1974 and around 1988.'],
      graph([[20, 70], [50, 40], [70, 90], [100, 50], [120, 92], [160, 60], [190, 30], [228, 14]]) + tx(70, 112, '1974', 'mid tiny') + tx(120, 112, '1988', 'mid tiny') + tx(210, 112, '2012', 'mid tiny') + tx(24, 12, L('geld en hoop', 'money and hope'), 'tiny')],
  ],
  'ai-een-vraag-aan-een-chatbot': [
    [['Eén vraag is ongeveer een ledlamp die een paar minuten brandt.', 'One question is about an LED lamp shining for a few minutes.'],
      box(14, 40, 80, 30, 'bubble', 10) + tx(54, 59, L('vraag?', 'question?'), 'mid tiny') + tx(120, 60, '≈', 'mid big') + bulb(170, 50) + tx(200, 54, L('± 2 min', '± 2 min'), 'tiny') + tx(120, 104, L('0,3 wattuur', '0.3 watt-hours'), 'mid tiny')],
  ],
  'ai-wat-je-in-een-chatbot-zet': [
    [['Eerst de naam, het adres en het nummer eruit, dan pas de chatbot.', 'First take out the name, the address and the number, only then the chatbot.'],
      box(8, 14, 100, 90, 'paper', 4) + tx(16, 32, L('Jan Smit', 'Jane Smith'), 'tiny') + tx(16, 48, L('Kerkweg 4', '4 Church Rd'), 'tiny') + tx(16, 64, L('order 8812', 'order 8812'), 'tiny') + tx(16, 84, L('boos over…', 'angry about…'), 'tiny') +
      arrow(112, 58, 128, 58) + box(132, 14, 100, 90, 'paper', 4) + tx(140, 32, L('Klant A', 'Customer A'), 'tiny') + box(140, 40, 60, 10, 'chip', 2) + box(140, 56, 60, 10, 'chip', 2) + tx(140, 84, L('boos over…', 'angry about…'), 'tiny')],
  ],
  'ai-een-mens-beslist': [
    [['Een mens leest de tien bovenaan, en kijkt af en toe ook onderaan.', 'A person reads the top ten, and now and then also looks at the bottom.'],
      Array.from({ length: 10 }, (_, i) => box(20, 8 + i * 10, 70, 7, i < 3 ? 'code' : 'paper', 2)).join('') + tx(110, 22, L('lezen', 'read'), 'tiny') + arrow(106, 18, 94, 18) + tx(110, 96, L('steekproef', 'sample'), 'tiny') + arrow(106, 92, 94, 92) + dot(196, 56, 'part', 14) + tx(196, 92, L('mens', 'person'), 'mid tiny')],
  ],
  'ai-hoe-fout-is-fout': [
    [['De fout zakt van 1,67 naar 0,33 na één leerstap.', 'The error drops from 1.67 to 0.33 after one learning step.'],
      bars([[L('voor', 'before'), 120, L('1,67', '1.67'), 'weak'], [L('na', 'after'), 24, L('0,33', '0.33')]], 30, 36)],
    [['Hoe lager de kans op het goede antwoord, hoe groter de fout.', 'The lower the chance of the right answer, the bigger the error.'],
      graph([[24, 14], [34, 52], [50, 72], [80, 86], [130, 96], [228, 104]]) + tx(124, 116, L('kans op goed antwoord', 'chance of right answer'), 'mid tiny') + tx(28, 12, L('fout', 'error'), 'tiny')],
  ],
  'ai-bergafwaarts-lopen': [
    [['Bij gewicht 5 gaat het naar rechts omhoog, dus moet het gewicht kleiner worden.', 'At weight 5 it goes up to the right, so the weight has to get smaller.'],
      graph([[30, 20], [60, 62], [90, 88], [120, 98], [150, 88], [180, 62], [210, 20]], 'sig') + dot(180, 62, 'hot', 4) + line('M160 74L200 50', 'w hot') + arrow(176, 70, 150, 86) + tx(120, 116, L('gewicht 3', 'weight 3'), 'mid tiny') + tx(190, 78, L('gewicht 5', 'weight 5'), 'tiny')],
    [['Is de helling steil, dan zet je een grote stap. Is hij bijna vlak, dan een klein stapje. Op de bodem blijf je staan.', 'If the slope is steep, you take a big step. If it is almost flat, a small step. At the bottom you stand still.'],
      '<path d="M20 20Q120 190 220 20" class="w thick"/>' + [[40, 46], [74, 82], [100, 98], [116, 102]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="5" class="pixel on"/>').join('') + '<path d="M44 50Q60 70 70 78M78 86Q90 94 96 97" class="arrow"/>'],
    [['Elke stap is half zo groot als de vorige.', 'Each step is half the size of the one before.'],
      line('M' + Array.from({ length: 25 }, (_, k) => { const w = 0.6 + k * 0.2; return (120 + (w - 3) * 42).toFixed(1) + ' ' + (92 - (w - 3) ** 2 * 13.5).toFixed(1); }).join('L')) + [5, 4, 3.5, 3.25].map((w) => dot(120 + (w - 3) * 42, 92 - (w - 3) ** 2 * 13.5, w < 3.4 ? 'on' : 'hot', 4)).join('') + tx(120, 112, L('gewicht 5 → 4 → 3,5 → 3,25', 'weight 5 → 4 → 3.5 → 3.25'), 'mid tiny')],
  ],
  'ai-hoe-groot-zijn-je-stapjes': [
    [['Leersnelheid 0,1: kleine stap. 0,5: meteen op de bodem. 1,2: eroverheen.', 'Learning rate 0.1: small step. 0.5: straight to the bottom. 1.2: overshoot.'],
      graph([[30, 14], [70, 70], [120, 98], [170, 70], [210, 14]], 'sig') + dot(170, 70, 'part', 4) + dot(160, 78, 'ok', 3) + dot(120, 98, 'hot', 4) + dot(80, 64, 'bad', 3) +
      tx(196, 92, L('0,1', '0.1'), 'tiny') + tx(120, 114, L('0,5', '0.5'), 'mid tiny') + tx(60, 58, L('1,2', '1.2'), 'tiny')],
    [['Met vaart rolt de bal over een kleine hobbel heen.', 'With speed the ball rolls over a small bump.'],
      graph([[20, 20], [60, 60], [80, 54], [100, 66], [150, 98], [228, 40]], 'sig') + dot(80, 46, 'hot', 5) + line('M50 40Q70 30 84 40', 'arrow dash')],
  ],
  'ai-bochten-in-een-neuron': [
    [['Som −2 wordt 0, som 1 blijft 1.', 'Sum −2 becomes 0, sum 1 stays 1.'],
      line('M20 90H228M124 14V108', 'w fine') + line('M20 90H124L220 20', 'sig') + dot(84, 90, 'hot', 4) + tx(84, 106, '−2 → 0', 'mid tiny') + dot(144, 76, 'hot', 4) + tx(170, 92, '1 → 1', 'tiny')],
    [['De S loopt van bijna 0 via een half naar bijna 1.', 'The S runs from almost 0 through a half to almost 1.'],
      line('M20 100H228M124 14V108', 'w fine') + line('M20 98C90 98 100 20 124 56C148 92 158 16 228 16', 'w fine dash') + line('M20 98C100 98 100 16 228 16', 'sig') + tx(130, 60, L('0,5', '0.5'), 'tiny') + tx(228, 30, '1', 'end tiny')],
  ],
  'ai-terugrekenen': [
    [['De helling 4 loopt terug langs b en a; allebei omlaag.', 'The slope 4 travels back past b and a; both go down.'],
      dot(24, 60, 'part', 10) + tx(24, 64, '1', 'mid tiny') + arrow(36, 60, 76, 60) + tx(56, 52, '× 2', 'mid tiny') + dot(90, 60, 'part', 12) + tx(90, 64, '2', 'mid tiny') + arrow(104, 60, 144, 60) + tx(124, 52, '× 3', 'mid tiny') + dot(160, 60, 'part', 12) + tx(160, 64, '6', 'mid tiny') + tx(206, 64, L('moet 4', 'should be 4'), 'mid tiny') +
      line('M150 86H40', 'arrow hot') + tx(96, 104, L('a: 12 ← b: 8 ← 4', 'a: 12 ← b: 8 ← 4'), 'mid tiny')],
    [['Trainen kost acht keer zoveel geheugen als de gewichten alleen.', 'Training takes eight times as much memory as the weights alone.'],
      bars([[L('gebruiken', 'using'), 16, '2 B'], [L('trainen', 'training'), 128, '16 B', 'weak']], 30, 36)],
  ],
  'ai-rijen-getallen-en-videokaarten': [
    [['Twee rijen gewichten keer drie ingangen geeft 4 en −1.', 'Two rows of weights times three inputs gives 4 and −1.'],
      [['1', '0', '1'], ['0', '1', '−1']].map((r, i) => r.map((v, j) => tag(16 + j * 28, 30 + i * 30, 24, v, 'paper')).join('')).join('') + tx(112, 60, '×', 'mid small') +
      ['1', '2', '3'].map((v, i) => tag(126, 16 + i * 28, 24, v, 'paper')).join('') + tx(168, 60, '=', 'mid small') + tag(186, 30, 30, '4', 'code') + tag(186, 60, 30, '−1', 'code')],
    [['Het geheugen levert de gewichten trager aan dan de chip ze kan gebruiken.', 'The memory delivers the weights more slowly than the chip can use them.'],
      box(14, 34, 70, 50, 'chip', 4) + tx(49, 62, L('geheugen', 'memory'), 'mid tiny chiptx') + line('M86 59H150', 'arrow') + box(152, 24, 76, 70, 'code', 4) + tx(190, 62, L('rekenblokken', 'compute'), 'mid tiny codetx') + tx(118, 50, L('te traag', 'too slow'), 'mid tiny')],
  ],
  'ai-een-filter-dat-schuift': [
    [['Het filter −1, 0, 1 geeft 0 op egaal grijs en 3 op een rand.', 'The filter −1, 0, 1 gives 0 on even grey and 3 on an edge.'],
      [0, 1, 2].map((r) => ['−1', '0', '1'].map((v, j) => tag(12 + j * 26, 22 + r * 26, 22, v, 'paper')).join('')).join('') +
      box(110, 22, 36, 74, 'chip', 2) + box(146, 22, 36, 74, 'paper', 2) + tx(146, 112, L('rand: 3', 'edge: 3'), 'mid tiny') + tx(212, 62, '3', 'mid big')],
    [['Van elk blokje van 2 bij 2 blijft het grootste getal over.', 'Of every 2 by 2 block the largest number is kept.'],
      [['1', '3', '0', '2'], ['2', '0', '1', '4'], ['0', '1', '5', '1'], ['2', '2', '0', '3']].map((r, i) => r.map((v, j) => tag(12 + j * 26, 8 + i * 26, 22, v, (i < 2) === (j < 2) ? 'paper' : 'part')).join('')).join('') + arrow(120, 60, 146, 60) +
      [['3', '4'], ['2', '5']].map((r, i) => r.map((v, j) => tag(156 + j * 30, 34 + i * 28, 26, v, 'code')).join('')).join('')],
  ],
  'ai-rekenen-met-woorden': [
    [['Koning 1,1,1 min man 0,1,1 plus vrouw 0,0,1 is koningin 1,0,1.', 'King 1,1,1 minus man 0,1,1 plus woman 0,0,1 is queen 1,0,1.'],
      [[L('koning', 'king'), '1 1 1'], [L('− man', '− man'), '0 1 1'], [L('+ vrouw', '+ woman'), '0 0 1'], [L('= koningin', '= queen'), '1 0 1']].map(([w, v], i) => tx(60, 22 + i * 26, w, 'end tiny') + tag(70, 8 + i * 26, 70, v, i === 3 ? 'code' : 'paper')).join('')],
    [['Kat en hond wijzen bijna dezelfde kant op, auto een heel andere.', 'Cat and dog point almost the same way, car a very different one.'],
      line('M30 100H228M30 100V12', 'w fine') + arrow(30, 100, 180, 30) + arrow(30, 100, 190, 46) + arrow(30, 100, 70, 16) + tx(184, 26, L('kat', 'cat'), 'tiny') + tx(194, 50, L('hond', 'dog'), 'tiny') + tx(76, 16, L('auto', 'car'), 'tiny')],
  ],
  'ai-aandacht': [
    [['Hij kijkt vooral naar kat (0,8), een beetje naar mat (0,1).', 'He looks mostly at cat (0.8), a little at mat (0.1).'],
      [[L('de', 'the'), 6], [L('kat', 'cat'), 80], [L('zat', 'sat'), 3], [L('op', 'on'), 3], [L('de', 'the'), 3], [L('mat', 'mat'), 10], [L('want', 'for'), 3]].map(([w, v], i) => tx(14 + i * 32, 110, w as string, 'tiny') + box(14 + i * 32, 98 - (v as number), 20, v as number, i === 1 ? 'bar strong' : 'bar weak', 2)).join('')],
    [['Twee keer zoveel tekst is ongeveer vier keer zoveel vergelijkingen.', 'Twice as much text is about four times as many comparisons.'],
      box(20, 70, 30, 30, 'paper', 2) + tx(35, 112, 'n', 'mid tiny') + box(80, 40, 60, 60, 'paper', 2) + tx(110, 112, '2n', 'mid tiny') + tx(110, 74, '× 4', 'mid small') + box(170, 10, 60, 90, 'code', 2) + tx(200, 112, L('venster', 'window'), 'mid tiny')],
  ],
  'ai-het-transformerblok': [
    [['De rij getallen loopt rechtdoor; elk deel telt er iets bij op.', 'The row of numbers runs straight on; every part adds something to it.'],
      line('M120 6V114', 'w hot') + tag(150, 22, 74, L('aandacht', 'attention')) + tag(150, 70, 74, L('laag', 'layer')) + line('M120 20H150M224 33H232V50H124', 'w') + line('M120 68H150M224 81H232V98H124', 'w') + tx(100, 50, '+', 'mid small') + tx(100, 98, '+', 'mid small')],
    [['De gewone laag is vier keer zo breed en draagt de meeste gewichten.', 'The ordinary layer is four times as wide and carries most of the weights.'],
      box(96, 14, 48, 16, 'paper', 3) + tx(120, 26, 'd', 'mid tiny') + box(48, 46, 144, 22, 'code', 3) + tx(120, 61, '4 × d', 'mid tiny codetx') + box(96, 84, 48, 16, 'paper', 3) + tx(120, 96, 'd', 'mid tiny') + arrow(120, 30, 120, 44) + arrow(120, 68, 120, 82)],
  ],
  'ai-hoe-groot-is-een-model': [
    [['8 miljard gewichten: 16, 8 of 4 gigabyte, naar hoe precies je ze bewaart.', '8 billion weights: 16, 8 or 4 gigabytes, depending on how precisely you store them.'],
      bars([['2 bytes', 112, '16 GB'], ['1 byte', 56, '8 GB'], [L('½ byte', '½ byte'), 28, '4 GB']], 14, 32)],
    [['Trainen: 6 × gewichten × stukjes tekst, een getal met 25 cijfers.', 'Training: 6 × weights × pieces of text, a number with 25 digits.'],
      tx(120, 46, L('6 × 7·10¹⁰ × 1,5·10¹³', '6 × 7·10¹⁰ × 1.5·10¹³'), 'mid small') + tx(120, 80, '≈ 6·10²⁴', 'mid big')],
  ],
  'ai-leren-met-beloning': [
    [['De waarde loopt terug: 5 bij de batterij, 2,2 een vakje eerder.', 'The value travels back: 5 at the battery, 2.2 one square earlier.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 50, 44, 44, 34, 'paper', 3)).join('') + tx(42, 66, '0', 'mid small') + tx(92, 66, '0', 'mid small') + tx(142, 66, L('2,2', '2.2'), 'mid small') + tx(192, 66, '5', 'mid small') + box(206, 20, 16, 22, 'hot', 3) + line('M190 92H40', 'arrow dash')],
    [['Mensen kiezen het betere antwoord; daaruit leert het beloningsmodel.', 'People pick the better answer; the reward model learns from that.'],
      box(14, 20, 90, 40, 'bubble', 8) + tx(59, 44, 'A', 'mid small') + box(136, 20, 90, 40, 'bubble', 8) + tx(181, 44, 'B', 'mid small') + tx(181, 80, '✓', 'mid small ok') + tag(70, 90, 100, L('beloningsmodel', 'reward model'), 'code')],
  ],
  'ai-plaatjes-maken-uit-ruis': [
    [['Van sneeuw naar plaatje in een paar tientallen stappen.', 'From snow to picture in a few dozen steps.'],
      [0, 1, 2, 3].map((k) => box(10 + k * 58, 30, 50, 50, 'paper', 3) + Array.from({ length: 30 - k * 9 }, (_, i) => dot(14 + k * 58 + ((i * 17) % 44), 34 + ((i * 29) % 44), 'part', 1.5)).join('') + (k > 0 ? '<circle cx="' + (35 + k * 58) + '" cy="58" r="' + (6 + k * 4) + '" class="hot" opacity="' + (k / 3) + '"/>' : '')).join('') + tx(120, 100, L('stap 1 … 30', 'step 1 … 30'), 'mid tiny')],
    [['Een watermerk zit in de pixels, een label staat naast het plaatje.', 'A watermark sits in the pixels, a label sits next to the picture.'],
      box(14, 20, 90, 70, 'photo', 4) + tx(59, 60, '≈≈≈', 'mid small') + tx(59, 106, L('watermerk', 'watermark'), 'mid tiny') + box(136, 20, 90, 70, 'photo', 4) + tag(146, 90, 70, L('label', 'label'), 'code')],
  ],
  /* ---------- Rekenen ---------- */
  'reken-schakelaar-en-lampje': [
    [['Het lichtknopje in je kamer opent en sluit het rondje, net als een schakelaar bij een batterij.', 'The light switch in your room opens and closes the loop, just like a switch with a battery.'],
      box(14, 20, 56, 76, 'paper', 6) + box(30, 40, 24, 36, 'part', 4) + line('M42 46V58', 'w hot') + tx(42, 112, L('knopje', 'switch'), 'mid tiny') +
      line('M70 58H120V20H190', 'w') + line('M70 70H120V100H190', 'w') + bulb(200, 52) + line('M190 20H200V43M190 100H200V67', 'w') + tx(150, 114, L('door de muur', 'through the wall'), 'mid tiny')],
    [['Met twee wisselschakelaars kun je het licht beneden aan en boven uit zetten.', 'With two two-way switches you can turn the light on downstairs and off upstairs.'],
      line('M10 104H60V80H110V56H160V32H230', 'w') + tag(14, 74, 60, L('beneden', 'downstairs')) + tag(166, 4, 60, L('boven', 'upstairs')) + bulb(200, 62) + tx(120, 112, L('één omzetten: licht verandert', 'flip one: light changes'), 'mid tiny')],
  ],
  'reken-lampjes-zijn-getallen': [
    [['8, 2 en 1 branden: samen is dat 11, en je schrijft het als 1011.', '8, 2 and 1 are lit: together that is 11, and you write it as 1011.'],
      ['8', '4', '2', '1'].map((n, i) => bulb(48 + i * 48, 40, i !== 1) + tx(48 + i * 48, 76, n, 'mid tiny') + tx(48 + i * 48, 100, i === 1 ? '0' : '1', 'mid')).join('') + tx(220, 100, '= 11', 'mid tiny')],
    [['Elk lampje erbij verdubbelt hoeveel getallen je kunt maken.', 'Every extra light doubles how many numbers you can make.'],
      bars([[L('4 lampjes', '4 lights'), 8, L('tot 15', 'to 15')], [L('5 lampjes', '5 lights'), 16, L('tot 31', 'to 31')], [L('8 lampjes', '8 lights'), 104, L('tot 255', 'to 255')]], 14, 32)],
  ],
  'reken-optellen': [
    [['5 + 3 onder elkaar: drie keer geef je 1 door, en het antwoord is 1000.', '5 + 3 in columns: you carry 1 three times, and the answer is 1000.'],
      tx(70, 24, '1 1 1', 'tiny') + tx(60, 46, '0 1 0 1', '') + tx(60, 68, '0 0 1 1', '') + tx(40, 68, '+', '') + line('M38 76H140', 'w') + tx(60, 96, '1 0 0 0', '') +
      tx(170, 46, '= 5', 'tiny') + tx(170, 68, '= 3', 'tiny') + tx(170, 96, '= 8', 'tiny')],
    [['9 + 9 = 18 past niet in vier lampjes: je ziet 2, en een extra lampje meldt het.', '9 + 9 = 18 does not fit in four lights: you see 2, and an extra light warns you.'],
      bulb(30, 40, true) + tx(30, 76, L('extra', 'extra'), 'mid tiny') + [0, 0, 1, 0].map((b, i) => bulb(84 + i * 40, 40, b === 1)).join('') + tx(144, 96, '0010 = 2', 'mid tiny') + line('M56 18V70', 'w fine dash')],
  ],
  'reken-aftrekken': [
    [['6 − 3 onder elkaar: twee keer leen je bij de buurman, en het antwoord is 0011.', '6 − 3 in columns: you borrow from the neighbour twice, and the answer is 0011.'],
      tx(60, 40, '0 1 1 0', '') + tx(60, 62, '0 0 1 1', '') + tx(40, 62, '−', '') + line('M38 70H140', 'w') + tx(60, 92, '0 0 1 1', '') + tx(170, 40, '= 6', 'tiny') + tx(170, 62, '= 3', 'tiny') + tx(170, 92, '= 3', 'tiny') + tx(120, 22, L('leen', 'borrow'), 'mid tiny')],
    [['Omdraaien, 1 erbij en optellen: het voorste lampje valt weg en 0011 blijft over.', 'Flip, add 1 and add up: the front light drops off and 0011 is left.'],
      chain([L('om: 1100', 'flip: 1100'), '+ 1: 1101', '+ 0110'], 20) + tx(120, 74, '= 10011', 'mid') + tx(120, 100, L('voorste 1 valt weg: 0011 = 3', 'front 1 drops off: 0011 = 3'), 'mid tiny')],
  ],
  'reken-keer': [
    [['6 × 5 = 6 × 4 + 6: twee keer schuiven geeft 24, plus 6 is 30.', '6 × 5 = 6 × 4 + 6: shifting twice gives 24, plus 6 is 30.'],
      tag(8, 20, 70, '0110 = 6') + arrow(80, 31, 92, 31) + tag(94, 20, 70, '11000 = 24') + tx(200, 36, L('2 × schuiven', 'shift 2 ×'), 'mid tiny') +
      tx(120, 76, '24 + 6 = 30', 'mid')],
    [['13 × 11 kost elf optellingen, of drie met schuiven.', '13 × 11 takes eleven additions, or three with shifting.'],
      bars([[L('optellen', 'adding'), 121, '11'], [L('schuiven', 'shifting'), 33, '3', 'weak']], 24, 36)],
  ],
  'reken-delen': [
    [['Vier keer 3 aftrekken van 14, en er blijft 2 over.', 'Take 3 away from 14 four times, and 2 is left.'],
      ['14', '11', '8', '5', '2'].map((n, i) => tag(6 + i * 47, 40, 36, n, i === 4 ? 'code' : 'part') + (i ? arrow(i * 47 - 5, 51, i * 47 + 5, 51) : '')).join('') + tx(120, 30, L('steeds − 3', 'minus 3 each time'), 'mid tiny') + tx(120, 92, L('4 rest 2', '4 remainder 2'), 'mid')],
    [['Steeds 0 aftrekken van 5 verandert niets, dus de machine stopt nooit.', 'Taking 0 away from 5 again and again changes nothing, so the machine never stops.'],
      ['5', '5', '5', '5'].map((n, i) => tag(10 + i * 50, 40, 36, n) + (i ? arrow(i * 50, 51, i * 50 + 8, 51) : '')).join('') + tx(214, 56, '…', 'mid') + tx(120, 92, L('fout', 'error'), 'mid tiny')],
  ],
  'verhaal-van-rekenkamer-tot-telefoon': [
    [['Van 2300 stroomdeurtjes in 1971 naar miljarden op een chip van nu.', 'From 2,300 valves in 1971 to billions on a chip today.'],
      graph([[20, 104], [80, 100], [140, 88], [180, 60], [210, 26]]) + tx(24, 116, '1971', 'tiny') + tx(226, 116, L('nu', 'now'), 'end tiny') + tx(26, 96, '2300', 'tiny') + tx(206, 22, L('miljarden', 'billions'), 'end tiny')],
  ],
  'pc-samenstellen': [
    [['Een pc voor werk met ruimte om later een videokaart erbij te zetten.', 'A PC for work with room to add a graphics card later.'],
      box(10, 10, 110, 100, 'part', 6) + tag(18, 18, 94, L('processor', 'processor')) + tag(18, 44, 94, '16 GB') + tag(18, 70, 94, 'SSD 1 TB') +
      box(132, 18, 100, 40, 'paper', 4) + tx(182, 42, L('plek vrij', 'free slot'), 'mid tiny') + tag(132, 72, 100, L('voeding 650 W', 'PSU 650 W'))],
  ],
  'pcb-een-oude-laptop-sneller': [
    [['Met een SSD start de laptop in een halve minuut in plaats van twee minuten.', 'With an SSD the laptop starts in half a minute instead of two minutes.'],
      bars([[L('harde schijf', 'hard disk'), 120, '2 min', 'weak'], ['SSD', 30, '30 s']], 26, 36)],
  ],
  'pcb-stof-en-koelpasta': [
    [['Na het schoonmaken blijft de processor 10 graden koeler.', 'After cleaning, the processor stays 10 degrees cooler.'],
      bars([[L('voor', 'before'), 112, '90 °C', 'weak'], [L('na', 'after'), 100, '80 °C']], 26, 36)],
  ],
  'pcb-een-nieuwe-accu': [
    [['Een accu gaat het langst mee tussen ongeveer 20 en 80 procent.', 'A battery lasts longest between about 20 and 80 per cent.'],
      box(30, 40, 170, 40, 'paper', 6) + box(200, 52, 8, 16, 'chip', 2) + box(64, 44, 102, 32, 'field', 3) + tx(64, 98, '20%', 'mid tiny') + tx(166, 98, '80%', 'mid tiny') + tx(115, 26, L('hier voelt hij zich goed', 'it is happy here'), 'mid tiny')],
  ],
  'pcb-een-tweede-leven': [
    [['Zes jaar gebruiken geeft ongeveer 62 kilo CO₂ per jaar, drie jaar ruim 100.', 'Six years of use gives about 62 kilos of CO₂ a year, three years over 100.'],
      bars([[L('3 jaar', '3 years'), 103, '103 kg', 'weak'], [L('6 jaar', '6 years'), 62, '62 kg']], 26, 36)],
  ],
  'prog-code-van-anderen': [
    [['Haal één klein blokje weg, en alles wat erop rust valt om.', 'Take away one small block, and everything resting on it falls over.'],
      [[20, 80], [70, 80], [120, 80], [170, 80], [45, 56], [95, 56], [145, 56], [70, 32], [120, 32], [95, 8]].map(([x, y]) => box(x, y, 46, 20, 'part', 3)).join('') + box(220, 84, 14, 14, 'hot', 2) + tx(206, 112, L('11 regels', '11 lines'), 'mid tiny')],
  ],
  'diep-een-stroomrem-van-potlood': [
    [['Twee keer zo lang is twee keer zoveel rem, twee keer zo breed de helft.', 'Twice as long is twice the brake, twice as wide is half.'],
      box(20, 18, 60, 8, 'chip', 2) + tx(160, 26, '20 000 Ω', 'tiny') + box(20, 48, 120, 8, 'chip', 2) + tx(160, 56, '40 000 Ω', 'tiny') + box(20, 76, 60, 16, 'chip', 2) + tx(160, 90, '10 000 Ω', 'tiny')],
    [['Met een zacht potlood brandt het lampje feller dan met een hard potlood.', 'With a soft pencil the light shines brighter than with a hard one.'],
      box(20, 30, 70, 10, 'chip', 2) + tx(55, 60, '6B', 'mid tiny') + bulb(55, 84, true) + box(150, 30, 70, 10, 'paper', 2) + tx(185, 60, '2H', 'mid tiny') + bulb(185, 84, false)],
  ],
  'diep-een-schakelaar-van-een-paperclip': [
    [['Deur dicht: de paperclip raakt beide punaises en het rondje is dicht.', 'Door shut: the paper clip touches both pins and the loop is closed.'],
      box(150, 10, 14, 100, 'wood', 2) + tx(196, 60, L('deur', 'door'), 'mid tiny') + dot(60, 60, 'chip', 6) + dot(120, 60, 'chip', 6) + line('M56 60H126', 'w hot') + line('M60 66V100H120V66', 'w') + tx(90, 40, 'paperclip', 'mid tiny')],
    [['A en B achter elkaar, C ernaast: (A EN B) OF C.', 'A and B in a row, C beside them: (A AND B) OR C.'],
      line('M10 40H40M80 40H110M150 40H180V80H200M10 40V90H100M140 90H180V80', 'w') + tag(40, 29, 40, 'A') + tag(110, 29, 40, 'B') + tag(100, 79, 40, 'C') + bulb(214, 70)],
  ],
  'diep-een-relais-van-een-spijker': [
    [['50 windingen met 0,4 ampère trekken even hard als 100 windingen met 0,2 ampère.', '50 turns at 0.4 amps pull as hard as 100 turns at 0.2 amps.'],
      box(30, 50, 70, 12, 'chip', 2) + Array.from({ length: 6 }, (_, i) => line('M' + (36 + i * 11) + ' 44V68', 'w hot')).join('') + tx(65, 90, L('50 × 0,4', '50 × 0.4'), 'mid tiny') +
      box(140, 50, 70, 12, 'chip', 2) + Array.from({ length: 12 }, (_, i) => line('M' + (144 + i * 5.5) + ' 44V68', 'w hot')).join('') + tx(175, 90, L('100 × 0,2', '100 × 0.2'), 'mid tiny') + tx(120, 112, '= 20', 'mid tiny')],
    [['In een auto schakelt een klein stroompje via een relais de grote stroom voor de koplampen.', 'In a car a small current switches the big current for the headlights through a relay.'],
      tag(8, 48, 50, L('knopje', 'button')) + arrow(60, 59, 82, 59) + box(84, 40, 56, 38, 'chip', 4) + tx(112, 63, L('relais', 'relay'), 'mid tiny chiptx') + line('M142 59H182', 'w hot') + bulb(200, 58) + tx(200, 92, L('koplamp', 'headlight'), 'mid tiny')],
  ],
  'diep-een-poort-van-relais': [
    [['Knop aan trekt het plaatje weg van het rustcontact: lampje uit, dat is NIET (NOT).', 'Button on pulls the plate away from the resting contact: light off, that is NOT.'],
      box(20, 70, 50, 20, 'chip', 2) + tx(45, 106, L('spoel', 'coil'), 'mid tiny') + line('M80 40L150 54', 'w hot') + dot(80, 40, 'part', 4) + dot(156, 30, 'part', 4) + tx(160, 22, L('rustcontact', 'resting contact'), 'tiny') + bulb(200, 70, false) + arrow(110, 50, 110, 66)],
    [['Een relais schakelt een paar keer per seconde, een stroomdeurtje miljarden keren.', 'A relay switches a few times a second, a valve billions of times.'],
      tx(10, 36, L('relais', 'relay'), 'tiny') + line('M80 40V24H130V40H180V24H230', 'sig') + tx(10, 86, L('stroomdeurtje', 'valve'), 'tiny') + line('M80 90' + Array.from({ length: 18 }, (_, i) => 'V' + (i % 2 ? 90 : 74) + 'h8.3').join(''), 'sig')],
  ],
  'diep-zo-maak-je-een-transistor': [
    [['Silicium zit in zand, en vormt vanzelf een dun laagje glas.', 'Silicon is in sand, and forms a thin layer of glass by itself.'],
      Array.from({ length: 30 }, (_, i) => dot(14 + (i % 10) * 9 + (i > 9 ? 4 : 0), 70 + Math.floor(i / 10) * 8, 'part', 3)).join('') + tx(56, 110, L('zand', 'sand'), 'mid tiny') + arrow(110, 80, 140, 80) +
      box(150, 70, 80, 24, 'chip', 2) + box(150, 62, 80, 8, 'screen', 2) + tx(190, 50, L('laagje glas', 'glass layer'), 'mid tiny')],
  ],
  'diep-zo-maak-je-een-chip': [
    [['Een haar is 80 000 nanometer dik, een stroomdeurtje maar een paar tientallen.', 'A hair is 80,000 nanometres thick, a valve only a few dozen.'],
      bars([[L('haar', 'hair'), 100, '80 000 nm'], [L('stroomdeurtje', 'valve'), 2, '± 30 nm', 'weak']], 26, 36)],
    [['Na het testen zaagt de fabriek de plak in stukjes en pakt ze in.', 'Test, saw and pack: that is how the wafer becomes separate blocks.'],
      chain([L('testen', 'test'), L('zagen', 'saw'), L('inpakken', 'pack')], 20) + box(96, 62, 48, 30, 'chip', 3) + Array.from({ length: 4 }, (_, i) => line('M' + (102 + i * 12) + ' 92V104M' + (102 + i * 12) + ' 62V50', 'w')).join('')],
  ],
  'diep-zo-werkt-een-lettervenster': [
    [['Een A in een vakje van 5 bij 8 puntjes.', 'An A in a box of 5 by 8 dots.'],
      ['01110', '10001', '10001', '10001', '11111', '10001', '10001', '00000'].map((r, y) => r.split('').map((b, x) => box(90 + x * 12, 8 + y * 13, 10, 11, b === '1' ? 'hot' : 'paper', 1)).join('')).join('')],
  ],
  'diep-zo-onthoudt-een-eeprom': [
    [['Na zo’n honderdduizend keer schrijven slijt een vakje, lezen slijt niet.', 'After about a hundred thousand writes a cell wears out, reading does not.'],
      graph([[20, 24], [120, 26], [170, 34], [200, 70], [214, 104]]) + tx(24, 116, L('schrijven', 'writes'), 'tiny') + tx(200, 116, '100 000', 'mid tiny') + tx(26, 18, L('werkt goed', 'works well'), 'tiny')],
  ],
  /* ---------- Netwerk ---------- */
  'net-hoe-een-website-werkt': [
    [['Eerst komt de tekst binnen, daarna de plaatjes, de opmaak en het programmaatje.', 'First the text arrives, then the pictures, the layout and the small program.'],
      box(8, 20, 70, 80, 'screen', 6) + tx(43, 112, 'browser', 'mid tiny') + box(170, 20, 62, 80, 'part', 6) + tx(201, 112, 'server', 'mid tiny') +
      [L('tekst', 'text'), L('plaatjes', 'pictures'), L('opmaak', 'layout'), 'JavaScript'].map((s, i) => arrow(168, 30 + i * 20, 80, 30 + i * 20) + tx(124, 26 + i * 20, s, 'mid tiny')).join('')],
  ],
  'net-hoe-een-zoekmachine-kiest': [
    [['Pagina A heeft de woorden in de titel en veel verwijzingen, en komt daarom bovenaan.', 'Page A has the words in its title and many links pointing to it, so it comes out on top.'],
      box(150, 14, 80, 40, 'code', 5) + tx(190, 38, 'A', 'mid codetx') + box(150, 66, 80, 40, 'paper', 5) + tx(190, 90, 'B', 'mid') +
      [14, 32, 50, 68].map((y) => tag(8, y, 60, 'site') + arrow(70, y + 11, 148, 34)).join('') + tx(40, 108, L('verwijzingen', 'links'), 'mid tiny')],
  ],
  'net-een-bron-nakijken': [
    [['Wie zegt het, wie zegt het nog meer en hoe oud is het: na twee minuten weet je genoeg.', 'Who says it, who else says it and how old is it: after two minutes you know enough.'],
      steps(60, [L('wie zegt het?', 'who says it?'), L('wie nog meer?', 'who else?'), L('hoe oud?', 'how old?')], 120) + tag(60, 90, 120, L('niet doorsturen', 'do not pass on'), 'code')],
  ],
  'net-een-foto-nakijken': [
    [['De foto van de storm blijkt vier jaar oud en uit een ander land.', 'The storm photo turns out to be four years old and from another country.'],
      box(14, 20, 80, 60, 'screen', 4) + wave(20, 60, 68, 8, 3) + tx(54, 96, L('nu gedeeld', 'shared now'), 'mid tiny') + arrow(98, 50, 140, 50) +
      box(146, 20, 80, 60, 'screen', 4) + wave(152, 60, 68, 8, 3) + tx(186, 96, L('4 jaar geleden', '4 years ago'), 'mid tiny')],
  ],
  'net-wat-apps-over-je-weten': [
    [['Hetzelfde stukje code op drie sites ziet dat je van hardlopen houdt.', 'The same bit of code on three sites sees that you like running.'],
      [L('schoenen', 'shoes'), L('route', 'route'), L('sport', 'sport')].map((s, i) => tag(8, 10 + i * 34, 70, s) + dot(84, 21 + i * 34, 'hot', 4) + arrow(90, 21 + i * 34, 150, 52)).join('') +
      tag(152, 41, 82, L('profiel', 'profile'), 'code')],
  ],
  'net-van-begin-tot-eind-versleuteld': [
    [['De post vervoert het kistje, maar alleen de ontvanger heeft het sleuteltje.', 'The post carries the box, but only the recipient has the key.'],
      phone(30, 60) + phone(210, 60) + box(98, 44, 44, 32, 'chip', 4) + lockIcon(120, 54) + arrow(48, 60, 94, 60) + arrow(146, 60, 192, 60) + tx(120, 100, L('dienst kan niet open', 'service cannot open'), 'mid tiny')],
  ],
  'net-inloggen-zonder-wachtwoord': [
    [['De bank stuurt een getal, je telefoon tekent het, de bank kijkt het na.', 'The bank sends a number, your phone signs it, the bank checks it.'],
      phone(30, 60) + box(170, 30, 62, 60, 'part', 6) + tx(201, 64, L('bank', 'bank'), 'mid tiny') + arrow(168, 44, 50, 44) + tx(110, 38, '58 213', 'mid tiny') + arrow(50, 76, 168, 76) + tx(110, 70, L('getekend', 'signed'), 'mid tiny')],
  ],
  'net-digitaal-bewijzen': [
    [['Eén getal anders in het contract geeft een heel andere vingerafdruk.', 'One number changed in the contract gives a completely different fingerprint.'],
      tag(8, 20, 80, '800 euro') + arrow(90, 31, 120, 31) + tag(122, 20, 110, '7f3a 91c2', 'code') + tag(8, 70, 80, '900 euro') + arrow(90, 81, 120, 81) + tag(122, 70, 110, 'e04b 2d58', 'code')],
  ],
  'net-koper-en-glasvezel': [
    [['Een film van 4 gigabyte: ruim tien minuten over koper, 32 seconden over glas.', 'A 4-gigabyte film: over ten minutes over copper, 32 seconds over glass.'],
      bars([[L('koper', 'copper'), 120, '640 s', 'weak'], [L('glasvezel', 'fibre'), 6, '32 s']], 26, 36)],
  ],
  'net-kabels-onder-de-zee': [
    [['Een schip laat de kabel achter zich naar de bodem zakken.', 'A ship lets the cable sink to the seabed behind it.'],
      line('M0 40H240', 'sig') + box(150, 22, 70, 18, 'part', 4) + line('M150 36C110 50 80 90 10 104', 'w hot') + line('M0 108H240', 'w fine') + tx(60, 70, L('kabel', 'cable'), 'mid tiny')],
  ],
  'net-zendmasten-en-cellen': [
    [['In de stad zijn de cellen klein, op het platteland groot.', 'In the city the cells are small, in the countryside large.'],
      [[20, 30], [44, 30], [32, 52], [56, 52], [20, 74], [44, 74]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="12" class="field"/>' + dot(x, y, 'part', 2)).join('') + tx(38, 104, L('stad', 'city'), 'mid tiny') +
      '<circle cx="170" cy="52" r="44" class="field"/>' + dot(170, 52, 'part', 3) + tx(170, 112, L('platteland', 'countryside'), 'mid tiny')],
  ],
  'net-wat-er-gebeurt-als-je-belt': [
    [['Na het klein maken is een minuut bellen ruim tien keer minder bits.', 'After shrinking, a minute of calling is more than ten times fewer bits.'],
      bars([[L('metingen', 'readings'), 100, '256 000'], [L('klein', 'small'), 11, '24 000']], 26, 36)],
  ],
  'net-internet-via-satellieten': [
    [['Via een hoge satelliet is de weg 144 000 kilometer, via een lage 2200.', 'Via a high satellite the path is 144,000 kilometres, via a low one 2,200.'],
      line('M10 104H230', 'w') + dot(60, 14, 'chip', 6) + line('M30 104L60 20L90 104', 'arrow dash') + tx(60, 116, L('hoog', 'high'), 'mid tiny') +
      dot(180, 76, 'chip', 5) + line('M160 104L180 82L200 104', 'arrow') + tx(180, 116, L('laag', 'low'), 'mid tiny')],
  ],
  'net-wat-er-in-een-datacenter-staat': [
    [['Een rek met 40 servers, een zaal met 500 rekken.', 'A rack with 40 servers, a hall with 500 racks.'],
      box(14, 8, 50, 104, 'part', 3) + Array.from({ length: 12 }, (_, i) => box(18, 12 + i * 8, 42, 6, 'chip', 1)).join('') + tx(100, 64, '× 500', 'mid') +
      Array.from({ length: 12 }, (_, i) => box(136 + (i % 6) * 16, 30 + Math.floor(i / 6) * 34, 12, 28, 'part', 2)).join('')],
  ],
  'net-koelen-en-stroom': [
    [['Een dun buisje met water voert de warmte van de chip naar buiten.', 'A thin pipe of water carries the heat from the chip outside.'],
      box(70, 50, 70, 40, 'chip', 4) + line('M20 60H60V70H150V60H220', 'w hot') + arrow(150, 60, 220, 60) + tx(196, 50, L('warm', 'warm'), 'mid tiny') + tx(30, 50, L('koud', 'cold'), 'mid tiny')],
  ],
  'net-de-cloud': [
    [['Twee servers het hele jaar, achttien extra voor één drukke week.', 'Two servers all year, eighteen extra for one busy week.'],
      line('M20 104H228M20 104V12', 'w fine') + box(22, 88, 196, 16, 'bar strong', 2) + box(190, 20, 12, 68, 'bar weak', 2) + tx(196, 14, '+ 18', 'mid tiny') + tx(110, 116, L('een jaar', 'one year'), 'mid tiny')],
  ],
  'net-een-tik-op-verstuur': [
    [['Van tik tot scherm in minder dan een tiende seconde.', 'From tap to screen in less than a tenth of a second.'],
      chain([L('tik', 'tap'), L('slot', 'lock'), 'wifi', L('glas', 'glass'), L('scherm', 'screen')], 40) + tx(120, 96, L('samen < 100 ms', 'together < 100 ms'), 'mid tiny')],
  ],
  'net-dubbel-bewaren': [
    [['Er moet een even aantal enen zijn, dus de ontbrekende bit was een 0.', 'There must be an even number of ones, so the missing bit was a 0.'],
      ['1', '?', '1', '0'].map((b, i) => box(24 + i * 50, 30, 40, 50, i === 3 ? 'code' : 'part', 4) + tx(44 + i * 50, 60, b, 'mid' + (i === 3 ? ' codetx' : ''))).join('') + tx(194, 100, L('controle', 'check'), 'mid tiny') + tx(94, 100, '= 0', 'mid tiny')],
  ],
  'net-als-een-server-uitvalt': [
    [['Na drie keer geen antwoord haalt de bewaker de server uit de lijst.', 'After three missed answers the watcher takes the server off the list.'],
      [0, 5, 10, 15].map((t, i) => tx(30 + i * 56, 30, t + ' s', 'mid tiny') + box(14 + i * 56, 40, 32, 24, i === 0 ? 'code' : 'paper', 4) + tx(30 + i * 56, 56, i === 0 ? 'ok' : '?', 'mid tiny' + (i === 0 ? ' codetx' : ''))).join('') + tx(198, 90, L('eruit', 'removed'), 'mid tiny bad')],
  ],
  'net-hoeveel-procent-altijd-aan': [
    [['Drie schakels van 99 procent werken samen maar 97 procent van de tijd.', 'Three links of 99 per cent together work only 97 per cent of the time.'],
      chain(['server 99%', 'database 99%', L('netwerk 99%', 'network 99%')], 30) + tx(120, 86, L('0,99 × 0,99 × 0,99 = 0,97', '0.99 × 0.99 × 0.99 = 0.97'), 'mid tiny')],
  ],
  'net-verdelen-over-veel-servers': [
    [['Bij de finale zet het systeem tot 50 servers bij.', 'At the final the system adds up to 50 servers.'],
      tx(50, 20, L('normaal', 'normal'), 'mid tiny') + Array.from({ length: 5 }, (_, i) => box(16 + i * 14, 34, 10, 26, 'part', 2)).join('') +
      tx(170, 20, L('finale', 'final'), 'mid tiny') + Array.from({ length: 50 }, (_, i) => box(118 + (i % 10) * 11, 30 + Math.floor(i / 10) * 16, 8, 12, 'part', 1)).join('')],
  ],
  'net-een-kopie-dichtbij': [
    [['Twintig vragen naar Amerika kosten 1,2 seconde, dichtbij een tiende seconde.', 'Twenty requests to America take 1.2 seconds, nearby a tenth of a second.'],
      bars([[L('Amerika', 'America'), 120, L('1,2 s', '1.2 s'), 'weak'], [L('dichtbij', 'nearby'), 10, L('0,1 s', '0.1 s')]], 26, 36)],
  ],
  /* ---------- Apparaten ---------- */
  'app-de-slimme-meter': [
    [['’s Ochtends en ’s avonds telt de meter naar binnen, rond de middag naar buiten.', 'In the morning and evening the meter counts inwards, around midday outwards.'],
      line('M20 60H228', 'w fine') + line('M20 60Q40 30 60 50T110 60Q130 100 150 60', 'sig') + line('M150 60Q180 20 210 50', 'sig') + tx(40, 20, L('erin', 'in'), 'mid tiny') + tx(96, 98, L('eruit', 'out'), 'mid tiny') + tx(190, 20, L('erin', 'in'), 'mid tiny') + tx(24, 116, '7:00', 'tiny') + tx(130, 116, '12:00', 'mid tiny') + tx(226, 116, '18:00', 'end tiny')],
  ],
  'app-een-videogesprek': [
    [['Na het inpakken blijft er meer dan vierhonderd keer minder over.', 'After packing, more than four hundred times less is left.'],
      bars([[L('zonder', 'without'), 90, '660 Mbit/s', 'weak'], [L('ingepakt', 'packed'), 2, L('1,5 Mbit/s', '1.5 Mbit/s')]], 26, 36)],
  ],
  'app-vak-decibel-en-gehoor': [
    [['Elke 3 decibel erbij halveert hoe lang je oor het aankan.', 'Every 3 extra decibels halves how long your ear can take it.'],
      bars([['80 dB', 120, '40 h'], ['83 dB', 60, '20 h'], ['86 dB', 30, '10 h'], ['104 dB', 2, '< 10 min', 'weak']], 8, 26)],
  ],
  'app-vak-golven-uit-elkaar-halen': [
    [['Een akkoord geeft drie pieken: 262, 330 en 392.', 'A chord gives three peaks: 262, 330 and 392.'],
      line('M20 100H228', 'w fine') + [[60, 70], [110, 60], [160, 66], [200, 24]].map(([x, h], i) => box(x - 6, 100 - h, 12, h, 'bar ' + (i < 3 ? 'strong' : 'weak'), 2)).join('') + tx(60, 114, '262', 'mid tiny') + tx(110, 114, '330', 'mid tiny') + tx(160, 114, '392', 'mid tiny') + tx(200, 114, L('boven', 'over'), 'mid tiny')],
  ],
  'app-vak-filters-uitgerekend': [
    [['Boven ongeveer 1600 trillingen per seconde wordt het steeds zachter.', 'Above about 1,600 vibrations per second it gets quieter and quieter.'],
      graph([[20, 30], [110, 30], [140, 40], [228, 96]]) + line('M120 12V104', 'w dash') + tx(120, 116, '1600', 'mid tiny')],
  ],
  'app-vak-modulatie-uitgerekend': [
    [['In een strook van 20,5 miljoen passen ongeveer 100 FM-zenders.', 'About 100 FM stations fit in a strip 20.5 million wide.'],
      Array.from({ length: 20 }, (_, i) => box(14 + i * 10.6, 40, 8, 30, i % 2 ? 'part' : 'field', 2)).join('') + tx(20, 90, L('87,5', '87.5'), 'tiny') + tx(226, 90, '108', 'end tiny') + tx(120, 24, L('± 100 zenders', '± 100 stations'), 'mid tiny')],
  ],
  'app-vak-hoeveel-bits-erdoor-passen': [
    [['20 miljoen breed maal bijna 10 bits is 200 miljoen bits per seconde.', '20 million wide times almost 10 bits is 200 million bits per second.'],
      tx(120, 40, '20 000 000 × log₂(1 + 1000)', 'mid tiny') + tx(120, 70, '≈ 20 000 000 × 10', 'mid tiny') + tx(120, 100, '= 200 Mbit/s', 'mid')],
  ],
  'app-vak-beeld-in-blokjes': [
    [['Van 36 megabyte naar een paar megabyte: ongeveer tien keer kleiner.', 'From 36 megabytes to a few megabytes: about ten times smaller.'],
      box(14, 14, 120, 90, 'paper', 3) + Array.from({ length: 6 }, (_, i) => line('M' + (14 + i * 20) + ' 14V104', 'w fine')).join('') + Array.from({ length: 4 }, (_, i) => line('M14 ' + (14 + i * 22.5) + 'H134', 'w fine')).join('') + tx(74, 116, '36 MB', 'mid tiny') +
      arrow(140, 60, 170, 60) + box(178, 40, 40, 30, 'paper', 3) + tx(198, 84, '± 4 MB', 'mid tiny')],
  ],
  /* ---------- Grote ideeën ---------- */
  'idee-wat-een-algoritme-is': [
    [['Tanden poetsen: stappen, vier keer herhalen en één keuze.', 'Brushing teeth: steps, repeating four times and one choice.'],
      steps(10, [L('borstel + pasta', 'brush + paste'), L('4 × poets 30 s', '4 × brush 30 s'), L('pasta over? spoel', 'paste left? rinse'), L('borstel terug', 'brush back')], 140)],
  ],
  'idee-sorteren': [
    [['4, 3, 2, 1: na drie rondes en zes wissels staat alles op volgorde.', '4, 3, 2, 1: after three rounds and six swaps everything is in order.'],
      ['4 3 2 1', '3 2 1 4', '2 1 3 4', '1 2 3 4'].map((r, i) => tx(30, 24 + i * 26, i ? L('ronde ', 'round ') + i : L('begin', 'start'), 'tiny') + tx(150, 24 + i * 26, r, 'mid')).join('')],
  ],
  'idee-raad-het-getal': [
    [['50, 25, 37: drie keer raden en het getal is gevonden.', '50, 25, 37: three guesses and the number is found.'],
      line('M14 60H226', 'w') + [[14, '1'], [226, '100']].map(([x, s]) => tx(x as number, 80, s as string, 'mid tiny')).join('') +
      [[120, '50', L('lager', 'lower')], [67, '25', L('hoger', 'higher')], [96, '37', L('goed!', 'yes!')]].map(([x, s, w], i) => dot(x as number, 60, i === 2 ? 'ok' : 'hot', 4) + tx(x as number, 44 - i * 12, s + ' ' + w, 'mid tiny')).join('')],
  ],
  'idee-de-kortste-route': [
    [['Via park en bakker ben je in 6 minuten op school.', 'Via the park and the bakery you reach school in 6 minutes.'],
      line('M30 60L110 24', 'w') + line('M30 60L110 96', 'w hot') + line('M110 96L110 24', 'w hot') + line('M110 24L210 60', 'w hot') + line('M110 96L210 60', 'w') +
      dot(30, 60, 'part', 6) + dot(110, 24, 'part', 6) + dot(110, 96, 'part', 6) + dot(210, 60, 'ok', 6) +
      tx(30, 84, L('huis', 'home'), 'mid tiny') + tx(110, 12, L('bakker', 'bakery'), 'mid tiny') + tx(110, 116, 'park', 'mid tiny') + tx(210, 84, L('school', 'school'), 'mid tiny') +
      tx(64, 34, '4', 'tiny') + tx(64, 92, '2', 'tiny') + tx(116, 64, '1', 'tiny') + tx(164, 34, '3', 'tiny') + tx(164, 92, '7', 'tiny')],
  ],
  'idee-inpakken-zonder-verlies': [
    [['A krijgt de korte code 0, B en C een langere: 14 bits worden er 10.', 'A gets the short code 0, B and C a longer one: 14 bits become 10.'],
      tag(10, 20, 40, 'A = 0', 'code') + tag(60, 20, 46, 'B = 10') + tag(116, 20, 46, 'C = 11') + tx(14, 72, 'AAAABBC', 'tiny') + tx(120, 72, '0000 1010 11', 'tiny') + tx(120, 100, L('14 → 10 bits', '14 → 10 bits'), 'mid tiny')],
  ],
  'idee-fouten-zelf-herstellen': [
    [['De bovenste rij en de rechterkolom kloppen niet: daar kruisen ze, daar zit de fout.', 'The top row and the right-hand column do not add up: they cross there, that is where the error is.'],
      [['1', '1', '1'], ['1', '1', '0'], ['0', '1', '']].map((r, y) => r.map((b, x) => b ? box(70 + x * 34, 14 + y * 32, 28, 26, (x === 2 || y === 2) ? 'code' : (x === 1 && y === 0) ? 'hot' : 'part', 4) + tx(84 + x * 34, 32 + y * 32, b, 'mid tiny' + ((x === 2 || y === 2) ? ' codetx' : '')) : '').join('')).join('') + tx(200, 32, L('fout', 'wrong'), 'tiny bad')],
  ],
  'idee-hoe-snel-groeit-het-werk': [
    [['Twintig kaarten: halveren kost 5 stappen, alle volgordes proberen 77 jaar.', 'Twenty cards: halving takes 5 steps, trying every order 77 years.'],
      bars([[L('halveren', 'halving'), 4, L('5 stappen', '5 steps')], [L('volgordes', 'orders'), 100, L('77 jaar', '77 years'), 'weak']], 26, 36)],
  ],
  'idee-een-opdracht-die-zichzelf-aanroept': [
    [['Elke schijf erbij: twee keer zoveel zetten plus één.', 'Every extra disc: twice as many moves plus one.'],
      bars([[L('1 schijf', '1 disc'), 8, '1'], [L('2 schijven', '2 discs'), 24, '3'], [L('3 schijven', '3 discs'), 56, '7'], [L('4 schijven', '4 discs'), 120, '15']], 8, 26)],
  ],
  'idee-wat-een-computer-nooit-kan': [
    [['Vanaf 6: 3, 10, 5, 16, 8, 4, 2, 1.', 'From 6: 3, 10, 5, 16, 8, 4, 2, 1.'],
      graph([[20, 70], [44, 86], [68, 50], [92, 80], [116, 20], [140, 68], [164, 86], [188, 94], [212, 98]]) + ['6', '3', '10', '5', '16', '8', '4', '2', '1'].map((s, i) => tx(20 + i * 24, 116, s, 'mid tiny')).join('')],
  ],
  /* ---------- Werken met data ---------- */
  'data-grafiek-lezen': [
    [['Eén meting van 35 graden trekt het gemiddelde van 21 naar 24.', 'One reading of 35 degrees pulls the average from 21 to 24.'],
      graph([[30, 80], [70, 76], [110, 24], [150, 76], [190, 68]]) + dot(110, 24, 'hot', 4) + line('M20 58H228', 'w dash') + tx(226, 52, '24', 'end tiny') + line('M20 74H228', 'w fine') + tx(226, 90, '21', 'end tiny')],
  ],
  'data-hoe-een-database-zoekt': [
    [['Een miljoen rijen: een half miljoen keer kijken, of 20 keer met een register.', 'A million rows: looking half a million times, or 20 times with an index.'],
      bars([[L('zonder', 'without'), 100, '500 000', 'weak'], [L('register', 'index'), 2, '20']], 26, 36)],
  ],
  'data-tabellen-en-valkuilen': [
    [['Het gemiddelde is 400 duizend, het middelste huis kost 250 duizend.', 'The average is 400 thousand, the middle house costs 250 thousand.'],
      [200, 220, 250, 260, 1070].map((v, i) => box(30 + i * 38, 104 - v / 12, 24, v / 12, 'bar ' + (i === 2 ? 'strong' : 'weak'), 2)).join('') + line('M20 71H228', 'w dash') + tx(24, 66, L('gemiddeld', 'average'), 'tiny')],
  ],
  'data-tekens-en-emojis': [
    [['c, a en f kosten één byte, é twee, € drie en een emoji vier.', 'c, a and f cost one byte, é two, € three and an emoji four.'],
      [['c', 1], ['a', 1], ['f', 1], ['é', 2], ['€', 3], ['', 4]].map(([s, n], i) => (s ? tx(30 + i * 36, 30, s as string, 'mid') : '<circle cx="210" cy="25" r="8" class="hot"/>') + Array.from({ length: n as number }, (_, j) => box(20 + i * 36, 42 + j * 14, 20, 10, 'part', 2)).join('')).join('')],
  ],
  /* ---------- Ruimtevaart ---------- */
  'ruimte-hoe-een-raket-omhoog-komt': [
    [['De motoren duwen meer dan de raket weegt: wat over is, maakt hem sneller.', 'The engines push more than the rocket weighs: what is left over makes it faster.'],
      box(100, 14, 40, 70, 'part', 8) + arrow(120, 112, 120, 88) + tx(132, 108, L('duw 750 000', 'push 750,000'), 'tiny') + arrow(80, 30, 80, 90) + tx(14, 100, L('gewicht 500 000', 'weight 500,000'), 'tiny')],
  ],
  'ruimte-waarom-een-raket-in-stukken-gaat': [
    [['Maar 3 procent van de raket komt in een baan.', 'Only 3 per cent of the rocket reaches orbit.'],
      box(40, 20, 160, 30, 'paper', 4) + box(40, 20, 5, 30, 'hot', 2) + tx(42, 66, L('3% lading', '3% cargo'), 'tiny') + tx(196, 66, L('97% brandstof en tanks', '97% fuel and tanks'), 'end tiny')],
  ],
  'ruimte-vallen-en-toch-missen': [
    [['Ruim 42 000 kilometer in 92 minuten: bijna 8 kilometer per seconde.', 'Over 42,000 kilometres in 92 minutes: almost 8 kilometres per second.'],
      globe(120, 60, 34) + '<circle cx="120" cy="60" r="50" class="w dash"/>' + dot(170, 60, 'chip', 5) + arrow(170, 60, 170, 30) + tx(200, 108, '92 min', 'mid tiny')],
  ],
  'ruimte-wat-satellieten-doen': [
    [['Hoog boven de evenaar ziet de weersatelliet steeds hetzelfde stuk aarde.', 'High above the equator the weather satellite always sees the same part of the Earth.'],
      globe(60, 60, 30) + dot(200, 60, 'chip', 6) + line('M194 56L78 42M194 64L78 78', 'w dash') + tx(200, 86, '36 000 km', 'mid tiny')],
  ],
  'ruimte-hoe-je-telefoon-weet-waar-je-bent': [
    [['Een duizendste seconde fout is 300 kilometer, een miljoenste nog 300 meter.', 'A thousandth of a second off is 300 kilometres, a millionth still 300 metres.'],
      bars([['1/1000 s', 120, '300 km', 'weak'], ['1/1 000 000 s', 12, '300 m']], 26, 36)],
  ],
  'ruimte-leven-in-het-ruimtestation': [
    [['Van 3240 liter water hoeft er maar zo’n 65 liter bij te komen.', 'Of 3,240 litres of water only about 65 litres need to be added.'],
      bars([[L('nodig', 'needed'), 120, '3240 l'], [L('erbij', 'added'), 3, '65 l', 'weak']], 26, 36)],
  ],
  'ruimte-praten-met-een-ruimtesonde': [
    [['Een signaal naar Voyager is bijna 23 uur onderweg.', 'A signal to Voyager takes almost 23 hours.'],
      globe(24, 60, 12) + line('M40 60H200', 'w dash') + dot(214, 60, 'chip', 5) + tx(120, 50, L('± 23 uur', '± 23 hours'), 'mid tiny') + tx(214, 84, 'Voyager 1', 'mid tiny')],
  ],
  'ruimte-landen-op-mars': [
    [['Het hitteschild doet het meeste remwerk, de raketten het laatste stukje.', 'The heat shield does most of the braking, the rockets the last bit.'],
      bars([[L('hitteschild', 'heat shield'), 111, '18 500'], [L('parachute', 'parachute'), 7, '1200'], [L('raketten', 'rockets'), 2, '300']], 10, 32)],
  ],
};
