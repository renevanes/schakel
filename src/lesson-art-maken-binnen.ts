/**
 * Tekeningen bij Microcontroller van binnen in Zelf apparaten maken (content/maken-binnen-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'sig'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
/** Een rij bits; aan bevat de posities (van rechts, 0 = rechts) die 1 zijn. */
const bits = (x: number, y: number, n: number, aan: number[], s = 18): string => Array.from({ length: n }, (_, i) => {
  const b = n - 1 - i, on = aan.includes(b);
  return box(x + i * s, y, s - 3, 18, on ? 'hot' : 'paper') + tx(x + i * s + (s - 3) / 2, y + 13, on ? '1' : '0', 'mid tiny');
}).join('');
const chip = (x: number, y: number, w: number, h: number, s: string): string => box(x, y, w, h, 'chip') + tx(x + w / 2, y + h / 2 + 4, s, 'mid tiny chiptx');
const blok = (x: number, y: number, w: number, s: string, cls = 'paper'): string => box(x, y, w, 18, cls) + tx(x + w / 2, y + 13, s, 'mid tiny' + (cls === 'chip' ? ' chiptx' : ''));
const golf = (x: number, y: number, n: number, p: number, h = 16): string => line('M' + x + ' ' + y + Array.from({ length: n }, () => 'v-' + h + 'h' + p / 2 + 'v' + h + 'h' + p / 2).join(''));
const stapel = (x: number, y: number, n: number, hot = -1): string => Array.from({ length: n }, (_, i) => box(x, y - i * 12, 60, 10, i === hot ? 'hot' : 'paper')).join('');
const lamp = (x: number, y: number, aan: boolean): string => circ(x, y, 7, aan ? 'hot' : 'screen');

export const MAAK_BINNEN_ART: Record<string, Art[]> = {
  'maak-binnen-een-pin-is-een-vakje': [
    [['Geheugen en pinnen liggen op één rij adressen.', 'Memory and pins lie on one row of addresses.'],
      blok(20, 20, 200, L('flashgeheugen', 'flash memory')) + blok(20, 46, 200, L('werkgeheugen', 'working memory')) + blok(20, 72, 200, L('vakjes voor de pinnen', 'boxes for the pins'), 'chip') + arrow(120, 96, 120, 110) + label(120, 118, L('adressen', 'addresses'))],
    [['Bit 0 en bit 3 aan: het getal 9 zet pin 0 en pin 3 aan.', 'Bit 0 and bit 3 on: the number 9 switches pin 0 and pin 3 on.'],
      bits(60, 16, 5, [0, 3]) + label(30, 29, '9 =') + [4, 3, 2, 1, 0].map((p, i) => line('M' + (67 + i * 18) + ' 36V70', 'sig fine') + lamp(67 + i * 18, 80, p === 0 || p === 3) + label(67 + i * 18, 104, String(p))).join('') + label(190, 104, L('pin', 'pin'))],
    [['Een masker haalt één knop uit het ingangsvakje.', 'A mask picks one button out of the input box.'],
      bits(70, 10, 5, [1, 2, 4]) + label(40, 23, L('in', 'in')) + bits(70, 40, 5, [2]) + label(40, 53, L('masker', 'mask')) + line('M70 64h87') + bits(70, 70, 5, [2]) + label(40, 83, 'EN') + label(120, 110, L('niet 0: de knop is ingedrukt', 'not 0: the button is pressed'))],
    [['Een zetvakje zet alleen de bits die 1 zijn.', 'A set box only sets the bits that are 1.'],
      bits(70, 10, 5, [0]) + label(36, 23, L('was', 'was')) + bits(70, 40, 5, [3]) + label(36, 53, L('zet', 'set')) + arrow(160, 66, 160, 74) + bits(70, 78, 5, [0, 3]) + label(36, 91, L('nu', 'now')) + label(200, 60, L('één stap', 'one step'))],
    [['Een bibliotheek verbergt het adres achter een naam.', 'A library hides the address behind a name.'],
      blok(14, 20, 70, 'pin.on()') + arrow(88, 29, 110, 29) + blok(112, 20, 110, L('schrijf 1 naar adres', 'write 1 to address'), 'chip') + arrow(167, 42, 167, 66) + lamp(167, 80, true) + label(60, 70, L('naam', 'name')) + label(60, 84, L('een paar microseconden', 'a few microseconds'))],
  ],
  'maak-binnen-de-klok-en-de-timers': [
    [['Een trillend kwartsplaatje geeft de tikken.', 'A vibrating quartz plate gives the ticks.'],
      box(20, 40, 50, 30, 'part') + label(45, 84, L('kristal', 'crystal')) + arrow(74, 55, 100, 55) + golf(104, 64, 6, 20) + label(170, 90, L('tik, tik, tik', 'tick, tick, tick'))],
    [['De timer telt mee en geeft bij het eindgetal een seintje.', 'The timer counts along and gives a signal at the end number.'],
      golf(14, 40, 5, 16) + arrow(98, 32, 116, 32) + chip(120, 18, 60, 28, '0 … 999') + arrow(184, 32, 206, 32) + circ(214, 32, 6, 'hot') + label(150, 64, L('teller', 'counter')) + label(120, 96, L('1 miljoen ÷ 1000 = 1000 per seconde', '1 million ÷ 1000 = 1000 per second'))],
    [['Het programma werkt door terwijl de timer telt.', 'The program keeps working while the timer counts.'],
      blok(14, 20, 100, L('programma werkt', 'program works')) + blok(126, 20, 100, L('timer telt', 'timer counts'), 'chip') + arrow(176, 42, 176, 64) + circ(176, 74, 7, 'hot') + arrow(168, 78, 70, 92) + blok(14, 88, 100, L('even knipperen', 'blink briefly'), 'hot')],
    [['Bij 0 aan, bij het tweede getal uit: een kwart van de tijd aan.', 'On at 0, off at the second number: on a quarter of the time.'],
      line('M20 80v-30h40v30h120v-30h40v30', 'sig hot') + line('M20 92h200', 'sig fine') + label(40, 106, '0') + label(60, 106, '250') + label(180, 106, '1000') + label(120, 40, L('25 procent aan', '25 percent on'))],
    [['Warmte en kou laten de tijd een beetje verlopen.', 'Warmth and cold make time drift a little.'],
      circ(60, 60, 30, 'paper') + line('M60 60V38M60 60l14 8') + label(60, 106, L('bordje', 'board')) + circ(180, 60, 30, 'paper') + line('M180 60V36M180 60l16 6', 'sig hot') + label(180, 106, L('echte tijd', 'real time')) + arrow(96, 60, 144, 60) + label(120, 50, L('gelijkzetten', 'set right'))],
  ],
  'maak-binnen-onderbrekingen-van-binnen': [
    [['Elk onderdeel heeft een draadje naar de regelaar.', 'Every part has a wire to the controller.'],
      blok(10, 14, 54, L('knop', 'button')) + blok(10, 50, 54, 'timer') + blok(10, 86, 54, 'radio') + line('M64 23H100M64 59H100M64 95H100') + chip(102, 40, 56, 38, L('regelaar', 'controller')) + arrow(160, 59, 180, 59) + chip(182, 40, 50, 38, 'CPU')],
    [['Eerst gaat waar je was op de stapel.', 'First where you were goes on the stack.'],
      stapel(150, 96, 5, 4) + label(180, 24, L('stapel', 'stack')) + blok(20, 50, 90, L('regel 12', 'line 12'), 'hot') + arrow(114, 59, 146, 49)],
    [['Een tabel zegt waar elk seintje heen springt.', 'A table says where every signal jumps to.'],
      blok(20, 10, 90, L('begin', 'start')) + blok(20, 32, 90, L('fouten', 'faults')) + blok(20, 54, 90, 'timer', 'hot') + blok(20, 76, 90, L('knop', 'button')) + arrow(114, 63, 150, 63) + blok(152, 54, 80, L('jouw stukje', 'your piece'), 'chip') + label(65, 110, L('vectortabel', 'vector table'))],
    [['Kort: een vlag zetten en weer terug.', 'Short: set a flag and go back.'],
      line('M14 70H90', 'sig') + box(90, 52, 30, 18, 'hot') + line('M120 70H226', 'sig') + label(105, 44, L('kort', 'short')) + label(50, 92, L('hoofdlus', 'main loop')) + label(175, 92, L('hoofdlus', 'main loop'))],
    [['Twee kanten aan één getal: soms gaat het net mis.', 'Two sides on one number: sometimes it just goes wrong.'],
      blok(20, 20, 80, L('hoofdlus', 'main loop')) + blok(140, 20, 80, L('onderbreking', 'interrupt'), 'hot') + arrow(60, 42, 112, 66) + arrow(180, 42, 128, 66) + box(100, 68, 40, 28, 'chip') + tx(120, 87, '7', 'mid small chiptx')],
  ],
  'maak-binnen-flash-en-werkgeheugen': [
    [['Flash is groot en blijft, werkgeheugen is klein en vergeet.', 'Flash is big and stays, working memory is small and forgets.'],
      box(20, 20, 120, 70, 'chip') + tx(80, 58, L('flash 512 kB', 'flash 512 kB'), 'mid tiny chiptx') + box(160, 50, 60, 40, 'paper') + tx(190, 74, '128 kB', 'mid tiny') + label(190, 104, L('werkgeheugen', 'working memory'))],
    [['Wat vast is in flash, wat verandert in werkgeheugen.', 'What is fixed in flash, what changes in working memory.'],
      blok(14, 20, 100, L('programma', 'program'), 'chip') + blok(14, 46, 100, L('vast plaatje', 'fixed picture'), 'chip') + blok(126, 20, 100, L('teller', 'counter')) + blok(126, 46, 100, L('meting', 'measurement')) + label(64, 84, 'flash') + label(176, 84, L('werkgeheugen', 'working memory'))],
    [['De stapel groeit naar beneden, je lijsten naar boven.', 'The stack grows down, your lists grow up.'],
      box(80, 10, 80, 100, 'paper') + box(80, 10, 80, 24, 'hot') + box(80, 86, 80, 24, 'chip') + arrow(120, 36, 120, 52) + arrow(120, 84, 120, 68) + label(200, 24, L('stapel', 'stack')) + label(200, 100, L('vaste getallen', 'fixed numbers'))],
    [['Eerst de taal zelf, dan jouw programma als tekst.', 'First the language itself, then your program as text.'],
      box(20, 30, 200, 30, 'chip') + box(20, 30, 140, 30, 'part') + tx(90, 49, 'MicroPython', 'mid tiny') + tx(190, 49, 'main.py', 'mid tiny chiptx') + label(120, 80, 'flash')],
    [['Een blok flash kun je maar een beperkt aantal keer wissen.', 'A block of flash can only be erased a limited number of times.'],
      Array.from({ length: 8 }, (_, i) => box(20 + i * 26, 40, 22, 30, i < 3 ? 'hot' : 'paper')).join('') + label(120, 92, L('elk blok slijt een beetje', 'every block wears a little'))],
  ],
  'maak-binnen-van-aanzetten-tot-programma': [
    [['De spanning stijgt; pas daarna mag de chip beginnen.', 'The voltage rises; only after that may the chip start.'],
      line('M20 96C50 96 60 30 100 30H220', 'sig hot') + line('M20 40H220', 'sig dash') + label(40, 34, L('goed', 'right')) + label(150, 108, L('tijd', 'time'))],
    [['Op een vaste plek staat waar de processor begint.', 'At a fixed place it says where the processor starts.'],
      blok(20, 30, 90, L('adres 0', 'address 0')) + blok(20, 52, 90, L('adres 4', 'address 4'), 'hot') + arrow(114, 61, 150, 61) + blok(152, 52, 74, L('begin', 'start'), 'chip')],
    [['De opstartcode zet klok en werkgeheugen klaar.', 'The start-up code prepares clock and working memory.'],
      blok(14, 20, 70, L('opstartcode', 'start-up code'), 'chip') + arrow(88, 29, 110, 29) + blok(112, 10, 110, L('klok goed', 'clock set')) + blok(112, 34, 110, L('werkgeheugen klaar', 'memory ready')) + arrow(167, 56, 167, 76) + blok(112, 80, 110, L('jouw programma', 'your program'), 'hot')],
    [['De bootloader schrijft een nieuw programma in flash.', 'The bootloader writes a new program into flash.'],
      box(16, 40, 50, 34, 'paper') + label(41, 61, L('laptop', 'laptop')) + arrow(70, 57, 96, 57) + chip(100, 40, 60, 34, 'bootloader') + arrow(164, 57, 186, 57) + box(190, 40, 40, 34, 'chip') + tx(210, 61, 'flash', 'mid tiny chiptx')],
    [['Waarom startte het opnieuw? Lees het na het aanzetten.', 'Why did it restart? Read it after switching on.'],
      blok(20, 20, 200, L('reden: waakhond', 'reason: watchdog'), 'hot') + blok(20, 50, 200, L('reden: te lage spanning', 'reason: voltage too low')) + blok(20, 80, 200, L('reden: aanzetten', 'reason: switching on'))],
  ],
  'maak-binnen-als-het-vastloopt': [
    [['De waakhond telt af; je hoofdlus zet hem steeds terug.', 'The watchdog counts down; your main loop keeps resetting it.'],
      line('M20 30L80 90V30L140 90V30L200 90', 'sig') + line('M20 96H220', 'sig dash') + label(208, 108, '0') + label(50, 24, L('terug', 'reset')) + circ(200, 90, 5, 'hot')],
    [['Een motor laat de spanning even wegzakken.', 'A motor makes the voltage dip for a moment.'],
      line('M14 40H90Q100 90 112 90Q126 90 140 40H226', 'sig hot') + line('M14 70H226', 'sig dash') + label(200, 64, L('grens', 'limit')) + label(100, 106, L('motor aan', 'motor on'))],
    [['Een onmogelijke vraag laat de processor naar het foutstukje springen.', 'An impossible request makes the processor jump to the fault piece.'],
      blok(20, 30, 100, L('lees adres 0xFFFF0000', 'read address 0xFFFF0000')) + arrow(124, 39, 150, 39) + blok(152, 30, 76, L('fout', 'fault'), 'hot')],
    [['Een debugger zet het programma stil op een stopplek.', 'A debugger pauses the program at a stopping point.'],
      box(16, 30, 60, 40, 'paper') + label(46, 54, L('laptop', 'laptop')) + line('M76 44H130M76 56H130') + label(103, 38, L('2 draden', '2 wires')) + chip(132, 26, 70, 48, L('regel 12', 'line 12')) + circ(214, 50, 6, 'hot')],
    [['Een pin aan en uit laat zien hoe lang iets duurt.', 'A pin on and off shows how long something takes.'],
      line('M20 80H70V40H150V80H220', 'sig hot') + arrow(74, 30, 146, 30) + label(110, 22, L('hoe lang', 'how long')) + label(120, 104, L('meten op een vrije pin', 'measure on a free pin'))],
  ],
};
