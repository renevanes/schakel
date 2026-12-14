/**
 * Tekeningen bij Het verhaal van de andere paden (content/pad-verhaal.ts): één per uitlegkaart.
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
  'verhaal-programmeren-jouw-reis': [
    [['Van een hartje naar een spel: elke stap gebruikt de vorige.', 'From a heart to a game: every step uses the one before.'],
      [L('hartje', 'heart'), L('knoppen', 'buttons'), L('herhalen', 'repeat'), L('meten', 'measure'), L('spel', 'game')].map((x, i) => '<rect x="' + (40 + i * 8) + '" y="' + (96 - i * 20) + '" width="' + (160 - i * 16) + '" height="18" rx="4" class="part"/>' + tx(120, 109 - i * 20, x, 'mid tiny')).join('')],
    [['Hetzelfde programma op het scherm en op een echte micro:bit.', 'The same program on the screen and on a real micro:bit.'],
      '<rect x="10" y="20" width="100" height="76" rx="6" class="screen"/>' + microbit(18, 30) + wire('M112 60H130') + microbit(132, 22) + tx(60, 112, L('scherm', 'screen'), 'mid tiny') + tx(180, 112, L('echt', 'real'), 'mid tiny')],
    [['Uitleg, programmeren en testen. Dan ben je klaar.', 'Explanation, programming and testing. Then you are done.'],
      [L('uitleg', 'explain'), L('programma', 'program'), L('testen', 'test'), L('klaar', 'done')].map((x, i) => '<circle cx="' + (36 + i * 56) + '" cy="56" r="14" class="part"/>' + tx(36 + i * 56, 61, String(i + 1), 'mid small') + tx(36 + i * 56, i % 2 ? 100 : 86, x, 'mid tiny')).join('') + '<path d="M50 56h28M106 56h28M162 56h28" class="w fine"/>'],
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
  'verhaal-robots-jouw-reis': [
    [['Eerst bewegen, dan meten, dan zelf beslissen.', 'First move, then measure, then decide by yourself.'],
      [L('rijden', 'drive'), L('bochten', 'turns'), L('afstand', 'distance'), L('lijn', 'line'), L('doolhof', 'maze'), L('bezorgen', 'deliver')].map((x, i) => '<rect x="' + (36 + i * 7) + '" y="' + (100 - i * 17) + '" width="' + (168 - i * 14) + '" height="15" rx="4" class="part"/>' + tx(120, 111 - i * 17, x, 'mid tiny')).join('')],
    [['Een speelveld met muren, een lijn en een vlag.', 'A playing field with walls, a line and a flag.'],
      '<rect x="14" y="10" width="212" height="100" rx="6" class="paper"/>' + '<path d="M80 10V70M160 50V110" class="w thick"/>' + '<path d="M30 96C60 96 60 30 120 30S200 90 206 30" class="w dash"/>' + car(36, 90) + '<path d="M206 16V40" class="w"/><path d="M206 16h14l-4 6 4 6h-14" class="hot"/>'],
    [['Lukt het net niet, kijk dan naar de remafstand.', 'If it just fails, look at the braking distance.'],
      '<rect x="200" y="20" width="12" height="80" rx="3" class="wood"/>' + car(150, 60, 90) + '<path d="M172 86H200" class="arrow"/>' + tx(186, 106, '3 cm', 'mid tiny') + tx(80, 62, L('te laat geremd', 'braked too late'), 'mid tiny')],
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
  'verhaal-sensoren-jouw-reis': [
    [['Je leert eerst meten en schakelen, daarna regelen en bewaken.', 'You first learn to measure and switch, then to control and guard.'],
      [L('meten', 'measure'), L('schakelen', 'switch'), L('regelen', 'control'), L('bewaken', 'guard')].map((x, i) => '<rect x="' + (40 + i * 10) + '" y="' + (94 - i * 24) + '" width="' + (160 - i * 20) + '" height="20" rx="4" class="part"/>' + tx(120, 108 - i * 24, x, 'mid tiny')).join('')],
    [['Op het scherm droogt de grond en geeft het pompje water.', 'On the screen the soil dries and the pump gives water.'],
      '<rect x="20" y="70" width="80" height="36" rx="4" class="sand"/>' + '<path d="M60 70V40" class="w"/><circle cx="60" cy="34" r="10" class="part"/>' + box(140, 64, 60, 40, 'part') + tx(170, 88, L('pomp', 'pump'), 'mid tiny') + '<path d="M140 80C110 80 110 50 80 50" class="w dash"/>' + dot(90, 56, 'hot', 3) + dot(98, 62, 'hot', 3)],
    [['Een paar volt van een batterij is veilig, ook bij water.', 'A few volts from a battery is safe, even near water.'],
      '<rect x="40" y="40" width="50" height="40" rx="5" class="part"/>' + tx(65, 66, '4,5 V', 'mid tiny') + tx(65, 100, '✓', 'mid ok') + '<rect x="150" y="34" width="50" height="52" rx="8" class="part"/><circle cx="166" cy="60" r="4" class="chip"/><circle cx="184" cy="60" r="4" class="chip"/>' + tx(175, 100, '✗ 230 V', 'mid bad')],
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
  'verhaal-pico-jouw-reis': [
    [['Een pin kan iets aanzetten, een knop lezen en spanning meten.', 'A pin can switch something on, read a button and measure voltage.'], three(L('uitgang', 'output'), L('ingang', 'input'), L('meten', 'measure'))],
    [['De Pico past in hetzelfde prikbord als je andere spullen.', 'The Pico fits in the same breadboard as your other parts.'],
      '<rect x="10" y="20" width="220" height="86" rx="6" class="paper"/>' + Array.from({ length: 4 }, (_, r) => Array.from({ length: 18 }, (_, c) => dot(22 + c * 12, 30 + r * 22, 'hole-dot', 1.6)).join('')).join('') + pico(40, 40) + lamp(196, 62, true, 9)],
    [['3,3 volt op een pin is goed, 5 volt kan hem kapotmaken.', '3.3 volts on a pin is fine, 5 volts can break it.'],
      pico(60, 38) + tx(60, 24, '3,3 V ✓', 'small ok') + tx(170, 24, '5 V ✗', 'small bad')],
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
  'verhaal-esp32-jouw-reis': [
    [['Eerst een lampje, dan meten, en daarna de wifi.', 'First a light, then measuring, and after that the wifi.'], three(L('lampje', 'light'), L('meten', 'measure'), L('wifi', 'wifi'))],
    [['De telefoon op het scherm doet net als een echte.', 'The phone on the screen behaves just like a real one.'],
      '<rect x="10" y="16" width="220" height="90" rx="6" class="screen"/>' + box(24, 40, 64, 44, 'board') + box(42, 52, 28, 20, 'chip') + '<path d="M92 62H150" class="w dash"/>' + phone(180, 62, box(168, 42, 24, 10, 'code'))],
    [['Bij testen drukt Schakel op knoppen en vraagt het de pagina op.', 'While testing, Schakel presses buttons and asks for the page.'],
      [L('knop', 'button'), L('licht', 'light'), L('pagina', 'page')].map((x, i) => box(16 + i * 76, 40, 60, 36, 'part') + tx(46 + i * 76, 62, x, 'mid tiny') + tx(46 + i * 76, 98, '✓', 'mid ok')).join('')],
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
  'verhaal-samenstellen-jouw-reis': [
    [['Eerst in elkaar zetten, dan aanzetten en installeren.', 'First put together, then switch on and install.'], three(L('in elkaar', 'assemble'), L('aanzetten', 'switch on'), L('installeren', 'install'))],
    [['De handleiding zegt waar elk stekkertje komt.', 'The manual says where every little plug goes.'],
      box(30, 20, 76, 84, 'book') + ['', '', '', ''].map((_, i) => '<path d="M40 ' + (36 + i * 16) + 'H96" class="w fine"/>').join('') + '<rect x="130" y="20" width="96" height="84" rx="6" class="mobo"/>' + box(196, 84, 22, 12, 'slot') + '<path d="M106 60C150 60 170 90 196 90" class="w dash"/>'],
    [['Druk een processor nooit, hij valt er zonder kracht in.', 'Never press a processor, it drops in without force.'],
      box(70, 50, 100, 60, 'socket') + box(90, 14, 60, 30, 'chip') + '<path d="M90 44L96 38" class="w hot"/>' + arrow(120, 46, 120, 60) + tx(200, 40, L('geen kracht', 'no force'), 'mid tiny')],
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
  'verhaal-netwerk-jouw-reis': [
    [['Eerst hoe berichten reizen, daarna hoe je veilig blijft.', 'First how messages travel, then how you stay safe.'],
      [L('bits', 'bits'), L('pakketjes', 'packets'), L('adressen', 'addresses'), L('wachtwoorden', 'passwords'), L('versleutelen', 'encrypt'), L('echt of nep', 'real or fake')].map((x, i) => '<rect x="' + (36 + i * 7) + '" y="' + (100 - i * 17) + '" width="' + (168 - i * 14) + '" height="15" rx="4" class="part"/>' + tx(120, 111 - i * 17, x, 'mid tiny')).join('')],
    [['Twee blokjes sturen bits over één draadje.', 'Two blocks send bits over one wire.'],
      box(20, 40, 60, 40, 'chip') + tx(50, 64, '74HC595', 'mid tiny chiptx') + '<path d="M80 60H160" class="w hot"/>' + tx(120, 52, '1 0 1 1', 'mid tiny') + box(160, 40, 60, 40, 'chip') + [0, 1, 2, 3].map((i) => lamp(172 + i * 13, 98, i !== 1, 5)).join('')],
    [['Wifi traag? Kijk stap voor stap: huis, router, internet.', 'Wifi slow? Check step by step: house, router, internet.'],
      phone(30, 60) + '<path d="M52 60H96" class="w dash"/>' + router(110, 60) + '<path d="M122 60H170" class="w"/>' + '<circle cx="200" cy="60" r="24" class="globe"/>' + tx(74, 96, '1', 'mid small') + tx(146, 96, '2', 'mid small') + tx(200, 102, '3', 'mid small')],
  ],
};
