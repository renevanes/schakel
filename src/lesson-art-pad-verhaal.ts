/**
 * Tekeningen bij Het verhaal van de andere paden (content/pad-verhaal.ts) en bij de derde verhaalles van Computer bouwen en AI: één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { lamp, tx, wire } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'code'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const dot = (x: number, y: number, cls = 'hot', r = 5): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const grid = (x: number, y: number, rows: string[], s = 12): string => rows.map((r, i) => [...r].map((c, j) => '<rect x="' + (x + j * s) + '" y="' + (y + i * s) + '" width="' + (s - 1) + '" height="' + (s - 1) + '" rx="1.5" class="pixel ' + (c === '1' ? 'on' : 'off') + '"/>').join('')).join('');
/** Drie vakjes met pijlen ertussen: zo loopt iets van links naar rechts. */
const three = (a: string, b: string, c: string, cls = 'part'): string => box(8, 40, 64, 36, cls) + tx(40, 62, a, 'mid tiny') + arrow(74, 58, 86, 58) + box(88, 40, 64, 36, cls) + tx(120, 62, b, 'mid tiny') + arrow(154, 58, 166, 58) + box(168, 40, 64, 36, cls) + tx(200, 62, c, 'mid tiny');
/** Een rondje van vakjes, voor een lus die steeds opnieuw begint. */
const loop3 = (a: string, b: string, c: string): string => box(84, 6, 72, 28, 'part') + tx(120, 24, a, 'mid tiny') + box(156, 74, 72, 28, 'part') + tx(192, 92, b, 'mid tiny') + box(12, 74, 72, 28, 'part') + tx(48, 92, c, 'mid tiny') +
  arrow(158, 30, 182, 70) + arrow(154, 90, 88, 90) + arrow(52, 72, 84, 30);
/** Een micro:bit van boven: 5 × 5 lampjes en twee knoppen. */
const microbit = (x: number, y: number, rows = ['00000', '01010', '11111', '01110', '00100']): string => box(x, y, 96, 76, 'board') + grid(x + 22, y + 10, rows, 11) + '<circle cx="' + (x + 11) + '" cy="' + (y + 38) + '" r="6" class="part"/><circle cx="' + (x + 85) + '" cy="' + (y + 38) + '" r="6" class="part"/>' + tx(x + 11, y + 58, 'A', 'mid tiny') + tx(x + 85, y + 58, 'B', 'mid tiny');
/** Een robotauto van boven, met twee wielen. */
const car = (x: number, y: number, rot = 0): string => '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><rect x="' + (x - 18) + '" y="' + (y - 22) + '" width="36" height="44" rx="8" class="part"/><rect x="' + (x - 26) + '" y="' + (y - 10) + '" width="8" height="22" rx="2" class="chip"/><rect x="' + (x + 18) + '" y="' + (y - 10) + '" width="8" height="22" rx="2" class="chip"/>' + dot(x, y - 16, 'hot', 3) + '</g>';
const phone = (x: number, y: number, inner = ''): string => '<rect x="' + (x - 20) + '" y="' + (y - 36) + '" width="40" height="72" rx="7" class="part"/><rect x="' + (x - 15) + '" y="' + (y - 28) + '" width="30" height="52" rx="3" class="screen"/>' + inner;
const house = (x: number, y: number): string => '<path d="M' + (x - 28) + ' ' + (y + 30) + 'V' + y + 'L' + x + ' ' + (y - 24) + 'L' + (x + 28) + ' ' + y + 'V' + (y + 30) + 'Z" class="house"/>';
const packet = (x: number, y: number, n: string): string => box(x, y, 26, 18, 'packet') + tx(x + 13, y + 13, n, 'mid tiny');
const router = (x: number, y: number): string => '<circle cx="' + x + '" cy="' + y + '" r="11" class="router"/>' + tx(x, y + 4, 'R', 'mid tiny');
const pico = (x: number, y: number): string => box(x, y, 120, 44, 'board') + box(x + 46, y + 10, 26, 24, 'chip') + Array.from({ length: 10 }, (_, i) => dot(x + 8 + i * 11.5, y + 4, 'pinhead', 2.5) + dot(x + 8 + i * 11.5, y + 40, 'pinhead', 2.5)).join('');

/** Een grafiek met twee assen: de waarden van lo (onder) tot hi (boven), van links naar rechts. */
const chart = (x: number, y: number, w: number, h: number, vs: number[], lo: number, hi: number): string => {
  const px = (i: number) => (x + 6 + (i * (w - 12)) / (vs.length - 1)).toFixed(1), py = (v: number) => (y + h - ((v - lo) / (hi - lo)) * h).toFixed(1);
  return '<path d="M' + x + ' ' + y + 'V' + (y + h) + 'H' + (x + w) + '" class="w fine"/><path d="M' + vs.map((v, i) => px(i) + ' ' + py(v)).join('L') + '" class="w hot"/>' + vs.map((v, i) => dot(+px(i), +py(v), 'part', 2.5)).join('');
};
/** Een radiobuis: glas met een gloeidraadje. */
const tube = (x: number, y: number, s = 1): string => '<rect x="' + (x - 6 * s) + '" y="' + (y - 14 * s) + '" width="' + 12 * s + '" height="' + 24 * s + '" rx="' + 6 * s + '" class="paper"/>' + '<path d="M' + (x - 3 * s) + ' ' + (y + 4 * s) + 'v' + -10 * s + 'h' + 6 * s + 'v' + 10 * s + '" class="w hot"/>' + '<rect x="' + (x - 7 * s) + '" y="' + (y + 10 * s) + '" width="' + 14 * s + '" height="' + 5 * s + '" rx="1" class="chip"/>';
/** Een transistor: zwart lijfje met drie pootjes. */
const transistor = (x: number, y: number): string => '<path d="M' + (x - 10) + ' ' + (y + 6) + 'V' + (y - 6) + 'a10 10 0 0 1 20 0V' + (y + 6) + 'Z" class="chip"/><path d="M' + (x - 6) + ' ' + (y + 6) + 'v18M' + x + ' ' + (y + 6) + 'v18M' + (x + 6) + ' ' + (y + 6) + 'v18" class="w"/>';
/** Een tandwiel. */
const gear = (x: number, y: number, r: number): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="part"/>' + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return '<rect x="' + (x + Math.cos(a) * (r + 2) - 3) + '" y="' + (y + Math.sin(a) * (r + 2) - 3) + '" width="6" height="6" class="part"/>'; }).join('') + dot(x, y, 'chip', r / 3);
/** Een blokgolf: aan en uit, met een deel aan van duty (0 tot 1). */
const pwm = (x: number, y: number, w: number, duty: number, n = 4): string => { const p = w / n, on = p * duty; let d = 'M' + x + ' ' + (y + 20); for (let i = 0; i < n; i++) { const x0 = x + i * p; d += 'H' + x0 + 'V' + y + 'H' + (x0 + on) + 'V' + (y + 20); } return '<path d="' + d + 'H' + (x + w) + '" class="w hot"/>'; };

export const PAD_VERHAAL_ART: Record<string, Art[]> = {
  /* ---------- Programmeren ---------- */
  'verhaal-programmeren-opdrachten': [
    [['Een programma is een lijstje opdrachten, van boven naar beneden.', 'A program is a list of instructions, from top to bottom.'],
      [L('toon hartje', 'show heart'), L('wacht 1 s', 'wait 1 s'), L('toon klein hartje', 'show small heart'), L('wacht 1 s', 'wait 1 s')].map((s, i) => box(30, 10 + i * 26, 110, 22, 'code') + tx(85, 25 + i * 26, s, 'mid tiny codetx')).join('') + arrow(18, 14, 18, 106) + microbit(150, 22, ['00000', '01010', '11111', '01110', '00100'])],
    [['Eerst je sokken, dan je schoenen: andersom lukt het niet.', 'First your socks, then your shoes: the other way round does not work.'],
      box(20, 30, 90, 30, 'code') + tx(65, 50, L('1 sokken', '1 socks'), 'mid tiny codetx') + box(20, 66, 90, 30, 'code') + tx(65, 86, L('2 schoenen', '2 shoes'), 'mid tiny codetx') + tx(65, 112, '✓', 'mid ok') +
      box(130, 30, 90, 30, 'code') + tx(175, 50, L('1 schoenen', '1 shoes'), 'mid tiny codetx') + box(130, 66, 90, 30, 'code') + tx(175, 86, L('2 sokken', '2 socks'), 'mid tiny codetx') + tx(175, 112, '✗', 'mid bad')],
    [['Een blok en een regel Python zeggen hetzelfde.', 'A block and a line of Python say the same thing.'],
      box(14, 34, 96, 34, 'part') + tx(62, 55, L('toon hartje', 'show heart'), 'mid tiny') + tx(120, 56, '=', 'mid big') + box(132, 34, 96, 34, 'code') + tx(180, 55, 'show(HEART)', 'mid tiny codetx') + tx(62, 92, L('blok', 'block'), 'mid tiny') + tx(180, 92, 'Python', 'mid tiny')],
  ],
  'verhaal-programmeren-invoer-uitvoer': [
    [['Er komt iets binnen, het programma doet er iets mee, en er komt iets uit.', 'Something comes in, the program does something with it, and something comes out.'], three(L('invoer', 'input'), L('verwerken', 'process'), L('uitvoer', 'output'))],
    [['Een micro:bit heeft 25 lampjes, twee knoppen en een paar meters.', 'A micro:bit has 25 lights, two buttons and a few meters.'],
      microbit(72, 20, ['11111', '10001', '10101', '10001', '11111']) + tx(36, 62, L('knop A', 'button A'), 'mid tiny') + tx(206, 62, L('knop B', 'button B'), 'mid tiny') + tx(120, 112, L('25 lampjes', '25 lights'), 'mid tiny')],
    [['Met als-dan, herhalen en onthouden maak je bijna elk programma.', 'With if-then, repeating and remembering you make almost every program.'],
      box(8, 36, 68, 44, 'code') + tx(42, 62, L('als … dan', 'if … then'), 'mid tiny codetx') + box(86, 36, 68, 44, 'code') + '<path d="M104 70a14 14 0 1 1 28 0" class="arrow"/>' + tx(120, 52, L('herhaal', 'repeat'), 'mid tiny codetx') + box(164, 36, 68, 44, 'code') + tx(198, 54, 'score', 'mid tiny codetx') + tx(198, 72, '7', 'mid small codetx')],
  ],
  /* ---------- Robots ---------- */
  'verhaal-robots-wat-is-een-robot': [
    [['Een robot meet, beslist en beweegt.', 'A robot measures, decides and moves.'], three(L('meten', 'measure'), L('beslissen', 'decide'), L('bewegen', 'move'))],
    [['Een robotstofzuiger voelt een stoelpoot en kiest een andere kant.', 'A robot vacuum cleaner feels a chair leg and picks another direction.'],
      '<circle cx="80" cy="64" r="30" class="part"/>' + dot(80, 44, 'hot', 4) + '<rect x="150" y="20" width="12" height="90" rx="3" class="wood"/>' + '<path d="M112 64h28" class="w dash"/>' + '<path d="M80 98C80 112 40 112 30 98" class="arrow"/>'],
    [['Meten, beslissen en bewegen, en dan weer van voren.', 'Measure, decide and move, and then back to the start.'], loop3(L('meten', 'measure'), L('beslissen', 'decide'), L('bewegen', 'move'))],
  ],
  'verhaal-robots-twee-wielen': [
    [['Elk wiel heeft een eigen motortje.', 'Every wheel has its own little motor.'],
      car(120, 60) + tx(70, 62, L('motor L', 'motor L'), 'mid tiny') + tx(176, 62, L('motor R', 'motor R'), 'mid tiny') + tx(120, 110, '−100 … 0 … 100', 'mid tiny')],
    [['Gelijk is rechtdoor, verschillend is een bocht, tegengesteld is draaien.', 'Equal is straight on, different is a turn, opposite is spinning.'],
      car(40, 70) + arrow(40, 40, 40, 14) + car(120, 70, -20) + '<path d="M120 42C118 26 104 18 90 16" class="arrow"/>' + car(200, 70) + '<path d="M226 70a26 26 0 1 1-8-18" class="arrow"/>' + tx(40, 114, L('rechtdoor', 'straight'), 'mid tiny') + tx(120, 114, L('bocht', 'turn'), 'mid tiny') + tx(200, 114, L('draaien', 'spin'), 'mid tiny')],
    [['Zonder meten loopt de robot langzaam scheef weg van de lijn.', 'Without measuring the robot slowly drifts away from the line.'],
      '<path d="M20 100H220" class="w dash"/>' + '<path d="M20 100Q120 96 220 40" class="arrow"/>' + car(212, 44, 60) + tx(120, 116, L('steeds verder ernaast', 'further and further off'), 'mid tiny')],
  ],
  /* ---------- Sensoren ---------- */
  'verhaal-sensoren-meten': [
    [['Natte grond laat meer stroom door: het getal wordt hoger.', 'Wet soil lets more current through: the number goes up.'],
      '<rect x="20" y="60" width="90" height="46" rx="4" class="sand"/>' + '<path d="M50 20V80M80 20V80" class="w thick"/>' + arrow(118, 50, 150, 50) + box(156, 30, 70, 40, 'code') + tx(191, 56, '0 … 1023', 'mid tiny codetx')],
    [['Een sensor meet, een actuator doet iets.', 'A sensor measures, an actuator does something.'],
      box(10, 40, 60, 36, 'part') + tx(40, 62, L('sensor', 'sensor'), 'mid tiny') + arrow(72, 58, 88, 58) + box(90, 40, 60, 36, 'code') + tx(120, 62, L('bordje', 'board'), 'mid tiny codetx') + arrow(152, 58, 168, 58) + '<circle cx="200" cy="58" r="22" class="part"/><path d="M200 58l14-10M200 58l-14 10M200 58l10 14M200 58l-10-14" class="blade"/>'],
    [['Een thermostaat meet de warmte en zet de verwarming aan.', 'A thermostat measures the warmth and switches the heating on.'],
      house(120, 64) + '<rect x="100" y="64" width="14" height="22" rx="3" class="part"/>' + tx(107, 80, '°', 'mid tiny') + '<path d="M128 72h22M128 80h22M128 88h22" class="w hot"/>' + tx(120, 116, L('21 graden', '21 degrees'), 'mid tiny')],
  ],
  'verhaal-sensoren-regelen': [
    [['Boven de grens gaat de ventilator aan.', 'Above the limit the fan goes on.'],
      '<path d="M20 100H220" class="w fine"/><path d="M20 50H220" class="w dash"/>' + tx(28, 44, '25°', 'tiny') + '<path d="M20 90L80 80L120 40L160 30L220 60" class="arrow"/>' + tx(150, 22, L('aan', 'on'), 'mid tiny hot')],
    [['Het apparaat meet, vergelijkt en schakelt, en meet dan opnieuw.', 'The device measures, compares and switches, and then measures again.'], loop3(L('meten', 'measure'), L('vergelijk', 'compare'), L('schakel', 'switch'))],
    [['Twee grenzen: aan boven 26, pas uit onder 24.', 'Two limits: on above 26, only off below 24.'],
      '<path d="M20 40H220M20 70H220" class="w dash"/>' + tx(226, 44, '26', 'tiny') + tx(226, 74, '24', 'tiny') + '<path d="M20 90L70 36L110 64L150 74L200 38" class="arrow"/>' + tx(70, 28, L('aan', 'on'), 'mid tiny hot') + tx(150, 92, L('uit', 'off'), 'mid tiny')],
  ],
  /* Metingen bewaren en lezen (content/sensor-data-lessen.ts) */
  'data-grafiek-lezen': [
    [['Een rij getallen wordt een lijn: zo zie je of het warmer werd.', 'A row of numbers becomes a line: that way you see whether it got warmer.'],
      box(8, 34, 74, 52, 'code') + tx(45, 56, '18 18 19', 'mid tiny codetx') + tx(45, 74, '21 23 22', 'mid tiny codetx') + arrow(86, 60, 104, 60) + chart(112, 18, 120, 84, [18, 18, 19, 21, 23, 22], 16, 24)],
    [['Het gemiddelde ligt tussen de laagste en de hoogste meting.', 'The average lies between the lowest and the highest measurement.'],
      chart(30, 14, 180, 84, [18, 22, 19, 21, 20, 20], 16, 24) + '<path d="M32 56H210" class="w dash"/>' + tx(120, 114, L('gemiddeld 20 graden', 'on average 20 degrees'), 'mid tiny')],
    [['Eén meting ver buiten de rest: een uitschieter.', 'One measurement far outside the rest: an outlier.'],
      chart(30, 10, 180, 88, [20, 21, 35, 21, 20, 21], 15, 37) + dot(103, 18, 'hot', 6) + tx(114, 16, '35', 'tiny') + tx(120, 114, L('zon op de sensor?', 'sun on the sensor?'), 'mid tiny')],
    [['Dezelfde metingen: links ingezoomd, rechts vanaf 0.', 'The same measurements: zoomed in on the left, from 0 on the right.'],
      chart(14, 12, 96, 80, [20, 20.5, 21, 21.5, 22], 20, 22) + tx(10, 18, '22', 'tiny') + tx(10, 94, '20', 'tiny') + chart(136, 12, 96, 80, [20, 20.5, 21, 21.5, 22], 0, 22) + tx(132, 18, '22', 'tiny') + tx(132, 94, '0', 'tiny') + tx(62, 112, L('lijkt veel', 'looks like a lot'), 'mid tiny') + tx(184, 112, L('is weinig', 'is little'), 'mid tiny')],
  ],
  /* ---------- Pico ---------- */
  'verhaal-pico-computer-op-een-chip': [
    [['Processor, geheugen en aansluitingen zitten op één chip.', 'Processor, memory and connections sit on one chip.'],
      pico(20, 50) + '<path d="M80 50L120 20" class="w fine"/>' + box(120, 6, 108, 30, 'chip') + tx(174, 25, L('rekenen + geheugen', 'calc + memory'), 'mid tiny chiptx')],
    [['Zo’n chip zit in een magnetron, een wasmachine en een afstandsbediening.', 'A chip like that is in a microwave, a washing machine and a remote control.'],
      box(10, 30, 70, 50, 'part') + box(18, 38, 40, 34, 'screen') + '<circle cx="70" cy="46" r="4" class="chip"/>' + '<circle cx="120" cy="56" r="26" class="part"/><circle cx="120" cy="56" r="16" class="screen"/>' + box(178, 24, 30, 70, 'part') + Array.from({ length: 6 }, (_, i) => dot(186 + (i % 2) * 14, 40 + Math.floor(i / 2) * 14, 'pinhead', 3)).join('')],
    [['Een uitgang zet een lampje aan, een ingang leest een knop.', 'An output switches a light on, an input reads a button.'],
      pico(60, 10) + wire('M83 54V80H40') + lamp(30, 80, true, 9) + tx(84, 100, 'GP15 = 1', 'mid tiny') + wire('M163 54V80H200') + '<circle cx="210" cy="80" r="8" class="part"/>' + tx(170, 100, 'GP14 → 1', 'mid tiny')],
  ],
  'verhaal-pico-python': [
    [['Een programma in Python is gewone tekst, regel voor regel.', 'A program in Python is plain text, line by line.'],
      box(16, 10, 208, 100, 'code') + ['led = Pin(15, Pin.OUT)', 'while True:', '    led.on()', '    sleep(0.5)', '    led.off()'].map((s, i) => tx(28, 30 + i * 17, s, 'tiny codetx')).join('')],
    [['In de shell praat de Pico terug.', 'In the shell the Pico talks back.'],
      box(16, 16, 208, 88, 'screen') + tx(28, 40, '>>> print(7 * 6)', 'tiny') + tx(28, 58, '42', 'tiny') + tx(28, 76, '>>> led.on()', 'tiny') + lamp(200, 76, true, 9)],
    [['Een herhaalblok wordt while True, een als-danblok wordt if.', 'A repeat block becomes while True, an if-then block becomes if.'],
      box(12, 30, 100, 28, 'part') + tx(62, 48, L('herhaal altijd', 'repeat forever'), 'mid tiny') + box(12, 66, 100, 28, 'part') + tx(62, 84, L('als … dan', 'if … then'), 'mid tiny') + arrow(116, 44, 128, 44) + arrow(116, 80, 128, 80) + box(130, 30, 100, 28, 'code') + tx(180, 48, 'while True:', 'mid tiny codetx') + box(130, 66, 100, 28, 'code') + tx(180, 84, 'if …:', 'mid tiny codetx')],
  ],
  /* ---------- ESP32 ---------- */
  'verhaal-esp32-wifi': [
    [['Elk apparaat praat via de radio met de router.', 'Every device talks to the router by radio.'],
      router(120, 60) + [[40, 30], [40, 90], [200, 30], [200, 90]].map(([x, y]) => box(x - 16, y - 12, 32, 24, 'part') + '<path d="M' + (x < 120 ? x + 18 : x - 18) + ' ' + y + 'L' + (x < 120 ? 108 : 132) + ' 60" class="w dash"/>').join('')],
    [['De router geeft elk apparaat een eigen adres.', 'The router gives every device its own address.'],
      router(40, 60) + arrow(54, 60, 90, 40) + arrow(54, 60, 90, 84) + box(92, 28, 136, 24, 'code') + tx(160, 44, '192.168.1.42', 'mid tiny codetx') + box(92, 72, 136, 24, 'code') + tx(160, 88, '192.168.1.43', 'mid tiny codetx')],
    [['Je telefoon vraagt de pagina, het bordje stuurt hem terug.', 'Your phone asks for the page, the board sends it back.'],
      phone(40, 60, box(28, 40, 24, 10, 'code') + box(28, 56, 24, 10, 'part')) + '<path d="M66 48H160" class="arrow"/>' + tx(112, 40, L('geef pagina', 'give page'), 'mid tiny') + '<path d="M160 76H66" class="arrow"/>' + tx(112, 92, 'HTML', 'mid tiny') + box(166, 40, 64, 44, 'board') + box(184, 52, 28, 20, 'chip')],
  ],
  'verhaal-esp32-zonder-cloud': [
    [['De cloud is een hal vol computers van een bedrijf.', 'The cloud is a hall full of a company’s computers.'],
      Array.from({ length: 4 }, (_, i) => box(120 + i * 26, 24, 20, 70, 'chip') + Array.from({ length: 4 }, (_, j) => dot(130 + i * 26, 36 + j * 14, 'hot', 2)).join('')).join('') + house(46, 66) + '<path d="M78 60C96 30 110 30 118 40" class="w dash"/>'],
    [['Valt de cloud weg, dan krijgt de lamp geen opdracht meer.', 'If the cloud goes away, the lamp gets no more instructions.'],
      phone(30, 60) + '<path d="M54 50C80 14 160 14 186 50" class="w dash"/>' + tx(120, 22, '✗', 'mid bad') + lamp(200, 66, false, 14)],
    [['In je eigen wifi blijft alles in huis.', 'In your own wifi everything stays at home.'],
      house(120, 66) + phone(96, 76) + box(126, 70, 26, 20, 'board') + '<path d="M116 76H126" class="w"/>' + tx(120, 114, L('blijft thuis', 'stays home'), 'mid tiny')],
  ],
  /* ---------- Pc samenstellen ---------- */
  'verhaal-samenstellen-wat-zit-erin': [
    [['De kok werkt, het aanrecht houdt even vast, de kast bewaart.', 'The cook works, the counter holds things for a while, the pantry keeps them.'],
      three(L('processor', 'processor'), L('werkgeheugen', 'memory'), 'SSD', 'chip').replace(/class="tx mid tiny"/g, 'class="tx mid tiny chiptx"')],
    [['Op het moederbord lopen koperen sporen tussen alle onderdelen.', 'Copper tracks run between all the parts on the motherboard.'],
      '<rect x="14" y="10" width="212" height="100" rx="6" class="mobo"/>' + box(40, 30, 44, 44, 'socket') + Array.from({ length: 4 }, (_, i) => '<rect x="' + (110 + i * 12) + '" y="20" width="6" height="64" rx="2" class="slot"/>').join('') + box(40, 86, 70, 14, 'slot') + '<path d="M84 52H110M62 74V86" class="trace"/>'],
    [['De voeding maakt van 230 volt de lage spanningen.', 'The power supply turns 230 volts into the low voltages.'],
      box(20, 34, 80, 52, 'part') + '<circle cx="60" cy="60" r="18" class="part"/><path d="M60 60l12-8M60 60l-12 8M60 60l8 12M60 60l-8-12" class="blade"/>' + arrow(104, 60, 130, 60) + ['12 V', '5 V', '3,3 V'].map((v, i) => tx(170, 40 + i * 22, v, 'mid small')).join('')],
  ],
  'verhaal-samenstellen-passen': [
    [['Een processor past alleen in zijn eigen voetje.', 'A processor only fits in its own socket.'],
      box(20, 30, 70, 60, 'socket') + Array.from({ length: 25 }, (_, i) => dot(30 + (i % 5) * 12.5, 40 + Math.floor(i / 5) * 10, 'pinhead', 2)).join('') + tx(55, 106, 'AM5', 'mid tiny') + tx(120, 66, '≠', 'mid big') + box(150, 30, 70, 60, 'socket') + Array.from({ length: 16 }, (_, i) => dot(160 + (i % 4) * 16, 40 + Math.floor(i / 4) * 13, 'pinhead', 2)).join('') + tx(185, 106, 'LGA1700', 'mid tiny')],
    [['De inkeping zit bij elke soort geheugen op een andere plek.', 'The notch is in a different place for each kind of memory.'],
      '<path d="M16 40H100V60H96V66H90V60H16Z" class="pcb"/>' + tx(58, 90, 'DDR4', 'mid tiny') + '<path d="M130 40H224V60H184V66H178V60H130Z" class="pcb"/>' + tx(177, 90, 'DDR5', 'mid tiny')],
    [['Een voeding met ruimte over, en een kast met plek genoeg.', 'A power supply with room to spare, and a case with enough space.'],
      box(14, 30, 90, 60, 'part') + '<rect x="24" y="70" width="70" height="10" rx="3" class="bar strong"/><rect x="24" y="70" width="44" height="10" rx="3" class="hot"/>' + tx(59, 104, '450 / 650 W', 'mid tiny') + box(130, 20, 96, 80, 'case') + '<rect x="138" y="70" width="80" height="12" rx="3" class="chip"/>' + tx(178, 112, L('30 cm plek', '30 cm room'), 'mid tiny')],
  ],
  /* ---------- Netwerk ---------- */
  'verhaal-netwerk-reis-van-een-bericht': [
    [['Een foto wordt een rij enen en nullen op een draad.', 'A photo becomes a row of ones and zeros on a wire.'],
      grid(14, 30, ['1101', '1011', '0110', '1101'], 14) + arrow(76, 58, 96, 58) + '<path d="M100 70H120V44H140V70H160V44H180V70H220" class="w hot"/>' + tx(160, 96, '0 1 0 1 0', 'mid tiny')],
    [['Elk pakketje heeft een adres en een nummer.', 'Every packet has an address and a number.'],
      [1, 2, 3, 4].map((n, i) => packet(20 + i * 54, 44, String(n)) + tx(33 + i * 54, 82, L('naar', 'to') + ' B', 'mid tiny')).join('')],
    [['Routers sturen elk pakketje een stukje verder.', 'Routers pass each packet a bit further.'],
      box(6, 48, 30, 24, 'part') + tx(21, 64, 'A', 'mid tiny') + router(70, 30) + router(70, 90) + router(140, 60) + router(190, 30) + box(204, 48, 30, 24, 'part') + tx(219, 64, 'B', 'mid tiny') +
      '<path d="M36 56L60 36M36 64L60 84M81 34L130 56M81 86L130 64M151 56L180 36M151 62L204 60M200 36L210 48" class="w fine"/>' + packet(92, 30, '2')],
  ],
  'verhaal-netwerk-wie-kijkt-mee': [
    [['Zonder versleuteling kan iedereen onderweg meelezen.', 'Without encryption anyone on the way can read along.'],
      box(20, 34, 110, 56, 'paper') + tx(75, 58, L('hoi, mijn code', 'hi, my code'), 'mid tiny') + tx(75, 74, '1234', 'mid small') + '<circle cx="180" cy="54" r="14" class="w"/><circle cx="210" cy="54" r="14" class="w"/><path d="M194 54h2" class="w"/>' + tx(195, 92, L('meelezen', 'reading along'), 'mid tiny')],
    [['Alleen wie de sleutel heeft, kan het bericht weer lezen.', 'Only whoever has the key can read the message again.'],
      box(14, 40, 60, 36, 'paper') + tx(44, 62, L('hoi', 'hi'), 'mid small') + arrow(78, 58, 96, 58) + '<rect x="100" y="48" width="40" height="32" rx="5" class="lockbody"/><path d="M108 48V38a12 12 0 0 1 24 0V48" class="w"/>' + arrow(144, 58, 162, 58) + box(166, 40, 60, 36, 'code') + tx(196, 62, 'x7#q', 'mid small codetx')],
    [['Een nepbericht maakt je bang en wil dat je snel klikt.', 'A fake message scares you and wants you to click quickly.'],
      phone(60, 60, box(48, 38, 24, 14, 'redflag') + box(48, 58, 24, 8, 'part')) + tx(160, 44, L('Vandaag geblokkeerd!', 'Blocked today!'), 'mid tiny bad') + tx(160, 70, L('Klik snel hier', 'Click here fast'), 'mid tiny') + tx(160, 100, L('rustig blijven', 'stay calm'), 'mid tiny ok')],
  ],

  /* ---------- Inhoudslessen in plaats van Jouw reis (Rene, 14 dec 2026) ---------- */
  'verhaal-van-rekenkamer-tot-telefoon': [
    [['De ENIAC uit 1945 vulde een zaal met bijna 18 000 radiobuizen.', 'The ENIAC of 1945 filled a hall with almost 18,000 radio tubes.'],
      Array.from({ length: 30 }, (_, i) => tube(22 + (i % 10) * 20, 26 + Math.floor(i / 10) * 32, 0.8)).join('') + tx(120, 116, L('18 000 buizen · 27 000 kilo', '18,000 tubes · 27,000 kilos'), 'mid tiny')],
    [['Een transistor schakelt net als een buis, maar zonder glas en gloeidraad.', 'A transistor switches just like a tube, but without glass and a glowing wire.'],
      tube(70, 54, 2.4) + tx(70, 110, L('buis', 'tube'), 'mid tiny') + arrow(108, 58, 140, 58) + transistor(180, 50) + tx(180, 110, 'transistor (1947)', 'mid tiny')],
    [['In 1971 paste een hele processor op één chip: 2300 transistors.', 'In 1971 a whole processor fitted on one chip: 2300 transistors.'],
      '<rect x="80" y="20" width="80" height="70" rx="4" class="chip"/>' + Array.from({ length: 8 }, (_, i) => '<path d="M' + (86 + i * 10) + ' 20v-8M' + (86 + i * 10) + ' 90v8" class="w"/>').join('') + grid(92, 30, ['101101', '011010', '110111', '010110'], 9) + tx(120, 114, 'Intel 4004 · 2300 transistors', 'mid tiny')],
    [['Een telefoonchip heeft miljarden transistors op een plaatje als een vingernagel.', 'A phone chip has billions of transistors on a slice like a fingernail.'],
      phone(60, 60, '<rect x="50" y="48" width="20" height="20" rx="2" class="chip"/>') + '<path d="M72 58L120 40M72 58L120 96" class="w fine"/>' + box(120, 30, 100, 76, 'paper') + grid(128, 38, ['10110110', '01101011', '11011010', '01101101', '10110110'], 11.5) + tx(170, 22, L('≈ 20 miljard', '≈ 20 billion'), 'mid tiny')],
  ],
  'ai-verhaal-van-schaakcomputer-tot-chatbot': [
    [['Turing vroeg: merk je via een scherm of je met een mens of een machine praat?', 'Turing asked: can you tell through a screen whether you are chatting with a person or a machine?'],
      box(14, 30, 64, 50, 'screen') + tx(46, 60, L('hallo?', 'hello?'), 'mid tiny') + '<path d="M86 55H148" class="w dash"/>' + box(156, 14, 70, 36, 'part') + tx(191, 36, L('mens', 'person'), 'mid tiny') + box(156, 62, 70, 36, 'part') + tx(191, 84, L('machine', 'machine'), 'mid tiny') + tx(120, 48, '?', 'mid big') + tx(120, 114, '1950', 'mid tiny')],
    [['Deep Blue rekende 200 miljoen stellingen per seconde door, met regels van mensen.', 'Deep Blue calculated 200 million positions per second, with rules made by people.'],
      Array.from({ length: 16 }, (_, i) => '<rect x="' + (14 + (i % 4) * 20) + '" y="' + (20 + Math.floor(i / 4) * 20) + '" width="20" height="20" class="' + (((i % 4) + Math.floor(i / 4)) % 2 ? 'chip' : 'paper') + '"/>').join('') +
      dot(150, 24, 'hot', 5) + '<path d="M150 29L124 60M150 29L150 60M150 29L176 60M124 65L112 96M124 65L136 96M176 65L164 96M176 65L188 96" class="w fine"/>' + [124, 150, 176].map((x) => dot(x, 62, 'part', 4)).join('') + [112, 136, 164, 188].map((x) => dot(x, 98, 'part', 3)).join('') + tx(150, 116, L('zetten vooruit rekenen', 'calculating moves ahead'), 'mid tiny')],
    [['Een netwerk leerde van 1,2 miljoen foto’s met het goede antwoord erbij.', 'A network learned from 1.2 million photos with the right answer.'],
      Array.from({ length: 12 }, (_, i) => box(10 + (i % 4) * 18, 24 + Math.floor(i / 4) * 22, 15, 18, 'paper')).join('') + arrow(86, 58, 104, 58) + [0, 1, 2].map((c) => [0, 1, 2].map((r) => dot(116 + c * 22, 36 + r * 22, 'part', 6)).join('')).join('') + arrow(170, 58, 186, 58) + box(188, 44, 44, 28, 'part') + tx(210, 62, L('kat', 'cat'), 'mid tiny') + tx(120, 114, '2012', 'mid tiny')],
    [['Een taalmodel voorspelt welk woord waarschijnlijk volgt.', 'A language model predicts which word is likely to follow.'],
      tx(12, 30, L('De kat zit op de …', 'The cat sits on the …'), 'tiny') + [[L('mat', 'mat'), 62], [L('bank', 'sofa'), 21], [L('stoep', 'step'), 9], [L('maan', 'moon'), 1]].map(([w, p], i) => tx(14, 56 + i * 18, String(w), 'tiny') + '<rect x="70" y="' + (47 + i * 18) + '" width="' + (+p * 2) + '" height="11" rx="2" class="' + (i ? 'part' : 'hot') + '"/>' + tx(76 + +p * 2, 56 + i * 18, p + '%', 'tiny')).join('')],
  ],
  'verhaal-programmeren-van-ponskaart-tot-blokken': [
    [['Ada Lovelace schreef stappen voor een machine van tandwielen.', 'Ada Lovelace wrote steps for a machine of gears.'],
      gear(50, 50, 22) + gear(92, 76, 16) + box(130, 16, 98, 88, 'paper') + [L('1 neem a', '1 take a'), L('2 tel b op', '2 add b'), L('3 herhaal', '3 repeat'), L('4 schrijf op', '4 write down')].map((t2, i) => tx(140, 38 + i * 18, t2, 'tiny')).join('') + tx(60, 112, '1843', 'mid tiny')],
    [['Op een ponskaart is een gaatje een 1 en een dichte plek een 0.', 'On a punched card a hole is a 1 and a closed spot a 0.'],
      '<path d="M20 20H210L226 36V100H20Z" class="paper"/>' + ['1011001', '0110110', '1100101'].map((r, i) => [...r].map((c, j) => c === '1' ? '<rect x="' + (36 + j * 24) + '" y="' + (34 + i * 22) + '" width="10" height="14" rx="2" class="chip"/>' : '').join('')).join('') + tx(120, 114, L('gaatje = 1', 'hole = 1'), 'mid tiny')],
    [['Een vertaalprogramma (compiler) maakt van een formule opdrachtgetallen.', 'A translating program (compiler) turns a formula into instruction numbers.'],
      box(8, 42, 70, 32, 'paper') + tx(43, 62, 'y = a + b', 'mid tiny') + arrow(80, 58, 92, 58) + box(94, 38, 56, 40, 'part') + tx(122, 62, 'compiler', 'mid tiny') + arrow(152, 58, 164, 58) + box(166, 30, 66, 56, 'paper') + ['0001 0100', '0010 0101', '0011 0110'].map((t2, i) => tx(199, 48 + i * 14, t2, 'mid tiny')).join('')],
    [['Of je nu blokken, tekst of AI-code gebruikt, testen blijft nodig.', 'Whether you use blocks, text or AI code, testing is still needed.'],
      '<path d="M14 30h26l4 5h8l4-5h40v24H14Z" class="part"/>' + tx(54, 46, L('toon hartje', 'show heart'), 'mid tiny') + tx(54, 76, '=', 'mid') + box(14, 84, 82, 24, 'paper') + tx(55, 100, 'show(HEART)', 'mid tiny') + arrow(104, 60, 130, 60) + box(134, 36, 60, 48, 'paper') + tx(164, 56, 'AI', 'mid small') + tx(164, 74, L('schrijft', 'writes'), 'mid tiny') + tx(216, 66, '✓?', 'mid ok')],
  ],
  'verhaal-robots-waar-ben-ik': [
    [['Tien keer rond met een omtrek van 20 cm is 2 meter.', 'Ten turns with a circumference of 20 cm is 2 metres.'],
      '<circle cx="50" cy="56" r="30" class="part"/>' + Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return '<path d="M' + (50 + Math.cos(a) * 22) + ' ' + (56 + Math.sin(a) * 22) + 'L' + (50 + Math.cos(a) * 30) + ' ' + (56 + Math.sin(a) * 30) + '" class="w"/>'; }).join('') + dot(50, 56, 'chip', 6) +
      '<path d="M100 96H226" class="w"/>' + Array.from({ length: 11 }, (_, i) => '<path d="M' + (104 + i * 12) + ' 92v8" class="w fine"/>').join('') + tx(166, 80, '10 × 20 cm = 2 m', 'mid tiny')],
    [['Een kleine fout in de richting wordt groter hoe verder je rijdt.', 'A small error in direction grows the further you drive.'],
      car(26, 60, 90) + '<path d="M44 60H226" class="w dash"/>' + '<path d="M44 60L226 98" class="w hot"/>' + tx(140, 50, L('bedoeld', 'intended'), 'mid tiny') + tx(200, 112, L('echt', 'actual'), 'mid tiny hot')],
    [['Bij een herkenningspunt zet de robot zijn telling weer goed.', 'At a landmark the robot corrects its count again.'],
      '<path d="M14 100H226" class="w"/>' + '<rect x="196" y="20" width="12" height="80" rx="2" class="wood"/>' + car(70, 70, 90) + '<path d="M90 70H192" class="w dash"/>' + tx(140, 62, '40 cm', 'mid tiny') + tx(202, 114, L('muur', 'wall'), 'mid tiny')],
    [['Uit de afstand tot minstens vier satellieten volgt je plek.', 'Your position follows from the distance to at least four satellites.'],
      [[30, 22], [90, 12], [160, 14], [214, 26]].map(([x, y]) => '<rect x="' + (x - 8) + '" y="' + (y - 5) + '" width="16" height="10" rx="2" class="chip"/><path d="M' + (x - 16) + ' ' + y + 'h6m20 0h6" class="w"/>' + '<path d="M' + x + ' ' + (y + 6) + 'L120 98" class="w dash"/>').join('') + dot(120, 100, 'hot', 6)],
  ],
  'verhaal-sensoren-van-meting-tot-getal': [
    [['Twee stroomremmen in een rij: de spanning in het midden volgt de warmte.', 'Two resistors in a row: the voltage in the middle follows the heat.'],
      '<path d="M60 12V30M60 54V66M60 90V108" class="w"/><rect x="50" y="30" width="20" height="24" rx="3" class="hot"/><rect x="50" y="66" width="20" height="24" rx="3" class="part"/>' + tx(60, 10, '3,3 V', 'mid tiny') + tx(60, 118, '0 V', 'mid tiny') + '<path d="M60 60H130" class="w"/>' + tx(84, 44, L('warmte', 'heat'), 'tiny') + box(134, 44, 90, 32, 'paper') + tx(179, 64, L('spanning', 'voltage'), 'mid tiny')],
    [['De omzetter verdeelt 0 tot 3,3 volt in 1024 stapjes.', 'The converter divides 0 to 3.3 volts into 1024 steps.'],
      '<path d="M20 100' + Array.from({ length: 10 }, (_, i) => 'H' + (20 + (i + 1) * 20) + 'V' + (100 - (i + 1) * 8)).join('') + '" class="w hot"/>' + '<path d="M20 100H224M20 100V12" class="w fine"/>' + tx(120, 116, L('spanning →', 'voltage →'), 'mid tiny') + tx(26, 12, L('getal', 'number'), 'tiny') + tx(190, 26, '1023', 'mid tiny')],
    [['Tien metingen wiebelen; hun gemiddelde wiebelt veel minder.', 'Ten readings wobble; their average wobbles much less.'],
      '<path d="M16 60' + [-8, 6, -4, 10, -10, 4, -6, 8, -2, 5].map((d, i) => 'L' + (26 + i * 20) + ' ' + (60 + d)).join('') + '" class="w"/>' + '<path d="M16 60H220" class="w hot"/>' + tx(120, 100, L('gemiddeld 512', 'average 512'), 'mid tiny hot')],
    [['Twee bekende punten geven een rechte lijn van getal naar graden.', 'Two known points give a straight line from number to degrees.'],
      '<path d="M24 104H226M24 104V10" class="w fine"/>' + '<path d="M40 92L210 22" class="w hot"/>' + dot(60, 84, 'part', 5) + dot(190, 30, 'part', 5) + tx(64, 104, L('0 °C', '0 °C'), 'tiny') + tx(150, 20, '35 °C', 'tiny') + tx(120, 118, L('getal →', 'number →'), 'mid tiny')],
  ],
  'verhaal-pico-half-aan': [
    [['Een pin staat aan op 3,3 volt of uit op 0 volt; daartussen kan niet.', 'A pin is on at 3.3 volts or off at 0 volts; nothing in between.'],
      pico(10, 40) + '<path d="M130 62H160" class="w"/>' + lamp(176, 40, true, 9) + lamp(176, 86, false, 9) + tx(206, 44, '3,3 V', 'tiny') + tx(206, 90, '0 V', 'tiny')],
    [['Snel aan en uit: je ogen zien alleen het gemiddelde.', 'Quickly on and off: your eyes only see the average.'],
      tx(14, 30, '25%', 'tiny') + pwm(44, 16, 130, 0.25) + lamp(208, 26, 'dim', 9) + tx(14, 84, '75%', 'tiny') + pwm(44, 70, 130, 0.75) + lamp(208, 80, true, 9)],
    [['De helft van de tijd aan geeft gemiddeld 1,65 volt.', 'On half of the time gives 1.65 volts on average.'],
      pwm(20, 30, 200, 0.5) + '<path d="M20 40H220" class="w dash"/>' + tx(120, 86, '3,3 × 0,5 = 1,65 V', 'mid small') + tx(230, 44, '', 'tiny')],
    [['Twee keer zo vaak aan en uit klinkt een octaaf hoger.', 'Twice as often on and off sounds an octave higher.'],
      tx(14, 30, '440', 'tiny') + pwm(44, 16, 140, 0.5, 4) + tx(14, 84, '880', 'tiny') + pwm(44, 70, 140, 0.5, 8) + '<path d="M200 50l14-10v30zM218 44q6 6 0 12" class="w"/>'],
  ],
  'verhaal-esp32-zuinig-met-stroom': [
    [['Zenden over wifi kost zo’n 150 milliampère.', 'Sending over wifi takes about 150 milliamperes.'],
      box(20, 40, 70, 44, 'board') + box(34, 50, 30, 24, 'chip') + '<path d="M96 50a16 16 0 0 1 0 24M104 42a28 28 0 0 1 0 40M112 34a40 40 0 0 1 0 56" class="w hot"/>' + '<rect x="160" y="' + (104 - 75) + '" width="40" height="75" rx="3" class="hot"/>' + tx(180, 116, '150 mA', 'mid tiny')],
    [['In diepe slaap blijft alleen een klein klokje aan.', 'In deep sleep only a small clock stays on.'],
      box(20, 30, 110, 66, 'board') + box(36, 42, 40, 40, 'part') + tx(56, 66, 'zZ', 'mid small') + '<circle cx="104" cy="62" r="14" class="paper"/><path d="M104 52V62L112 66" class="w"/>' + '<rect x="160" y="101" width="40" height="3" rx="1" class="part"/>' + tx(180, 116, '0,01 mA', 'mid tiny')],
    [['2 seconden wakker per 10 minuten maakt het gemiddelde klein.', '2 seconds awake per 10 minutes makes the average small.'],
      '<path d="M14 96H40V30H46V96H120V30H126V96H200V30H206V96H228" class="w hot"/>' + tx(120, 18, L('elke 10 minuten 2 s wakker', 'every 10 minutes 2 s awake'), 'mid tiny') + tx(120, 114, L('gemiddeld ≈ 0,5 mA', 'average ≈ 0.5 mA'), 'mid tiny')],
    [['Alleen zenden als de meting echt verandert.', 'Only send when the reading really changes.'],
      '<path d="M14 70H90L110 40H226" class="w"/>' + [30, 60, 90, 140, 180, 220].map((x) => dot(x, x < 100 ? 70 : 40, 'part', 4)).join('') + '<path d="M110 30a10 10 0 0 1 0 -14M118 32a18 18 0 0 1 0 -22" class="w hot"/>' + tx(110, 100, L('alleen hier zenden', 'only send here'), 'mid tiny hot')],
  ],
  'verhaal-samenstellen-opstarten': [
    [['De voeding maakt van 230 volt lage spanningen en meldt dan dat alles goed is.', 'The power supply turns 230 volts into low voltages and then reports all is well.'],
      box(14, 34, 76, 52, 'part') + tx(52, 56, L('voeding', 'PSU'), 'mid tiny') + tx(52, 72, '230 V', 'mid tiny') + ['12 V', '5 V', '3,3 V'].map((v, i) => '<path d="M92 ' + (44 + i * 16) + 'H150" class="w"/>' + tx(160, 48 + i * 16, v, 'tiny')).join('') + tx(180, 104, 'power good', 'mid tiny') + tx(226, 106, '✓', 'mid ok')],
    [['Bij de zelftest wijzen lampjes aan welk onderdeel niet werkt.', 'During the self-test, lights point to the part that does not work.'],
      ['CPU', 'DRAM', 'VGA', 'BOOT'].map((n, i) => lamp(40 + i * 54, 50, i === 1, 9) + tx(40 + i * 54, 84, n, 'mid tiny')).join('') + tx(120, 110, L('DRAM brandt: kijk naar het geheugen', 'DRAM is lit: check the memory'), 'mid tiny')],
    [['De UEFI zoekt een schijf met een opstartprogramma.', 'The UEFI looks for a drive with a start-up program.'],
      box(14, 40, 60, 36, 'chip') + tx(44, 62, 'UEFI', 'mid tiny chiptx') + arrow(76, 58, 100, 40) + arrow(76, 58, 100, 80) + box(102, 24, 60, 30, 'paper') + tx(132, 43, 'USB', 'mid tiny') + box(102, 64, 60, 30, 'paper') + tx(132, 83, 'SSD', 'mid tiny') + tx(202, 70, 'bootloader', 'mid tiny') + tx(202, 98, '✓', 'mid ok')],
    [['Het besturingssysteem laadt zijn kern en de stuurprogramma’s.', 'The operating system loads its core and the device drivers.'],
      box(80, 14, 80, 30, 'part') + tx(120, 33, L('kern', 'kernel'), 'mid tiny') + [[L('beeld', 'display'), 30], [L('schijf', 'drive'), 120], [L('netwerk', 'network'), 210]].map(([n, x]) => '<path d="M120 44L' + x + ' 70" class="w fine"/>' + box(+x - 30, 70, 60, 26, 'paper') + tx(+x, 87, String(n), 'mid tiny')).join('')],
  ],
  'verhaal-netwerk-koper-glas-radio': [
    [['In koper is een bit een spanning; gedraaide paren houden storing buiten.', 'In copper a bit is a voltage; twisted pairs keep interference out.'],
      '<path d="M14 50' + Array.from({ length: 12 }, (_, i) => 'Q' + (24 + i * 18) + ' ' + (i % 2 ? 66 : 34) + ' ' + (32 + i * 18) + ' 50').join('') + '" class="w copper"/>' + '<path d="M14 50' + Array.from({ length: 12 }, (_, i) => 'Q' + (24 + i * 18) + ' ' + (i % 2 ? 34 : 66) + ' ' + (32 + i * 18) + ' 50').join('') + '" class="w"/>' + tx(120, 100, L('tot 100 m · 1 Gbit/s', 'up to 100 m · 1 Gbit/s'), 'mid tiny')],
    [['In glasvezel kaatst licht heen en weer en gaat het tientallen kilometers ver.', 'In optical fibre light bounces back and forth and travels tens of kilometres.'],
      '<rect x="10" y="36" width="220" height="40" rx="20" class="paper"/>' + '<path d="M20 56L50 40L90 72L130 40L170 72L210 40L226 50" class="w hot"/>' + tx(120, 100, L('licht aan = 1, uit = 0', 'light on = 1, off = 0'), 'mid tiny')],
    [['Wifi gaat als radiogolven door de lucht; muren maken het zwakker.', 'Wifi travels as radio waves through the air; walls make it weaker.'],
      router(36, 60) + '<path d="M54 44a22 22 0 0 1 0 32M64 34a36 36 0 0 1 0 52M74 24a50 50 0 0 1 0 72" class="w hot"/>' + '<rect x="120" y="14" width="10" height="92" class="wood"/>' + '<path d="M140 46a18 18 0 0 1 0 28" class="w fine"/>' + phone(200, 60)],
    [['Amsterdam–New York kost licht in glas minstens 30 milliseconden.', 'Amsterdam–New York takes light in glass at least 30 milliseconds.'],
      dot(30, 60, 'hot', 6) + tx(30, 86, 'AMS', 'mid tiny') + '<path d="M36 60Q120 10 204 60" class="w dash"/>' + dot(210, 60, 'hot', 6) + tx(210, 86, 'NY', 'mid tiny') + tx(120, 30, '5900 km', 'mid tiny') + tx(120, 108, '≈ 30 ms', 'mid small')],
  ],
};
