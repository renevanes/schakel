/**
 * Tekeningen bij Computer bouwen, deel Analoge elektronica (content/analoog-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '" fill="none"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
/** Een golf van n perioden over breedte b, amplitude a, rond hoogte y. */
const golf = (x: number, y: number, b: number, a: number, n = 2, cls = 'sig'): string => {
  const p = b / n;
  return line('M' + x + ' ' + y + Array.from({ length: n }, (_, i) => 'q' + p / 4 + ' ' + -a * 2 + ' ' + p / 2 + ' 0q' + p / 4 + ' ' + a * 2 + ' ' + p / 2 + ' 0').join(''), cls);
};
/** Transistor (NPN) met basis links, collector boven, emitter onder, rond (x, y). */
const transistor = (x: number, y: number): string => circ(x, y, 16, 'paper') + line('M' + (x - 22) + ' ' + y + 'h14M' + (x - 8) + ' ' + (y - 10) + 'v20M' + (x - 8) + ' ' + (y - 4) + 'l12 -10v-12M' + (x - 8) + ' ' + (y + 4) + 'l12 10v12') + arrow(x - 2, y + 9, x + 4, y + 14);
/** Opamp-driehoek met ingangen links (+ boven, − onder) en uitgang rechts, punt op (x + 50, y). */
const opamp = (x: number, y: number): string => '<path d="M' + x + ' ' + (y - 26) + 'L' + (x + 50) + ' ' + y + 'L' + x + ' ' + (y + 26) + 'z" class="chip"/>' + tx(x + 8, y - 9, '+', 'mid small chiptx') + tx(x + 8, y + 15, '−', 'mid small chiptx');
/** Een stroomrem (weerstand) als blokje van (x, y) naar rechts. */
const rem = (x: number, y: number, w = 24): string => box(x, y - 5, w, 10, 'part');
/** Scoopscherm met raster. */
const scherm = (x: number, y: number, w: number, h: number): string => box(x, y, w, h, 'screen') +
  Array.from({ length: Math.floor(w / 20) - 1 }, (_, i) => line('M' + (x + 20 * (i + 1)) + ' ' + y + 'v' + h, 'dash')).join('') +
  Array.from({ length: Math.floor(h / 20) - 1 }, (_, i) => line('M' + x + ' ' + (y + 20 * (i + 1)) + 'h' + w, 'dash')).join('');
const chip = (x: number, y: number, s = ''): string => box(x, y, 36, 26, 'chip') + (s ? tx(x + 18, y + 17, s, 'mid tiny chiptx') : '');
const cond = (x: number, y: number): string => line('M' + x + ' ' + (y - 10) + 'v6M' + (x - 7) + ' ' + (y - 4) + 'h14M' + (x - 7) + ' ' + (y + 1) + 'h14M' + x + ' ' + (y + 1) + 'v6', 'w thick');

export const ANALOOG_ART: Record<string, Art[]> = {
  'vak-de-transistor-als-versterker': [
    [['Tussen dicht en open volgt de transistor het signaal.', 'Between closed and open the transistor follows the signal.'],
      transistor(120, 56) + golf(20, 56, 70, 4) + label(50, 40, L('klein', 'small')) + golf(150, 30, 70, 14, 2) + label(186, 108, L('veel groter', 'much bigger'))],
    [['Een kleine basisstroom stuurt een honderd keer zo grote collectorstroom.', 'A small base current steers a collector current a hundred times as big.'],
      transistor(120, 60) + arrow(40, 60, 96, 60) + label(60, 50, '10 µA') + '<path d="M124 8V40" class="arrow thick"/>' + label(170, 22, '1 mA') + label(120, 112, L('honderd keer', 'a hundred times'))],
    [['De transistor staat in rust half open, zodat het geluid twee kanten op kan.', 'At rest the transistor is half open, so the sound can go both ways.'],
      line('M20 90h200', 'w fine') + line('M20 30h200', 'w fine') + line('M20 60h200', 'sig dash') + golf(20, 60, 180, 14, 3) + label(30, 102, L('dicht', 'closed')) + label(30, 22, L('open', 'open')) + label(212, 54, L('midden', 'middle'))],
    [['Twee stroomremmen bepalen hoeveel groter het signaal wordt.', 'Two resistors decide how much bigger the signal gets.'],
      transistor(120, 60) + '<g transform="rotate(90 124 20)">' + rem(112, 20) + '</g>' + '<g transform="rotate(90 124 100)">' + rem(112, 100) + '</g>' + label(160, 22, '10 kΩ') + label(160, 104, '1 kΩ') + label(50, 104, L('ongeveer 10 keer', 'about 10 times'))],
    [['Een radiobuis deed vroeger het werk dat nu een transistor doet.', 'A radio valve used to do the work a transistor does now.'],
      '<path d="M40 100V44a24 24 0 0 1 48 0V100z" class="paper"/>' + line('M52 92V50M64 92V40M76 92V50', 'w fine') + arrow(100, 70, 140, 70) + transistor(180, 66) + label(64, 114, L('buis', 'valve')) + label(180, 114, L('transistor', 'transistor'))],
  ],
  'vak-de-opamp': [
    [['De opamp versterkt het verschil tussen plus en min enorm.', 'The op-amp amplifies the difference between plus and minus enormously.'],
      opamp(80, 60) + line('M40 46h40M40 74h40M130 60h50') + label(30, 42, '2,001 V') + label(30, 90, '2,000 V') + label(200, 50, L('hoogste', 'highest'))],
    [['Zonder terugkoppeling zegt de opamp alleen welke ingang hoger is.', 'Without feedback the op-amp only says which input is higher.'],
      opamp(70, 60) + line('M30 46h40M30 74h40M120 60h30') + label(30, 38, L('sensor', 'sensor')) + label(30, 92, L('grens', 'limit')) + circ(170, 60, 12, 'sig hot') + label(170, 92, L('aan', 'on'))],
    [['Een deel van de uitgang gaat terug naar de min-ingang.', 'Part of the output goes back to the minus input.'],
      opamp(80, 60) + line('M40 46h40M130 60h40M150 60v40h-30M96 100h-30v-26h14') + rem(96, 100) + label(110, 116, 'Rf') + '<g transform="rotate(90 66 100)">' + rem(54, 100, 18) + '</g>' + label(48, 116, 'Rg')],
    [['Drie ingangen met elk een stroomrem tellen op aan de min-ingang.', 'Three inputs with a resistor each add up at the minus input.'],
      opamp(130, 60) + rem(40, 30) + rem(40, 60) + rem(40, 90) + line('M64 30h40v44h26M64 60h40M64 90h40v-16M180 60h30') + label(24, 30, 'A') + label(24, 60, 'B') + label(24, 90, 'C') + label(214, 50, 'A+B+C')],
    [['Hoe meer de opamp versterkt, hoe lagere tonen hij nog bijhoudt.', 'The more the op-amp amplifies, the lower the tones it still keeps up with.'],
      line('M30 20v80h190', 'w') + line('M30 36h80l90 58', 'w thick') + line('M30 70h140l20 14', 'sig hot') + label(60, 24, L('veel versterken', 'amplify a lot')) + label(90, 64, L('weinig', 'little')) + label(190, 112, L('hogere toon', 'higher tone'))],
  ],
  'vak-meten-met-een-oscilloscoop': [
    [['Op een oscilloscoop loopt de tijd naar rechts en de spanning omhoog.', 'On an oscilloscope time runs to the right and voltage upwards.'],
      scherm(40, 10, 160, 80) + line('M40 70h20v-40h20v40h20v-40h20v40h20v-40h20v40h20v-40', 'sig hot') + arrow(40, 104, 200, 104) + label(120, 116, L('tijd', 'time'))],
    [['Bij één milliseconde per hokje past er tien milliseconden op het scherm.', 'At one millisecond per division ten milliseconds fit on the screen.'],
      scherm(20, 10, 200, 80) + golf(20, 50, 200, 26, 1, 'sig hot') + label(120, 108, L('10 hokjes = 10 ms', '10 divisions = 10 ms'))],
    [['De trigger laat elke tekening op dezelfde plek beginnen.', 'The trigger makes every drawing start at the same place.'],
      scherm(40, 10, 160, 80) + golf(40, 50, 160, 24, 2, 'sig hot') + line('M30 50h180', 'dash') + '<path d="M30 44l8 6l-8 6z" class="hot"/>' + label(120, 108, L('begin bij deze grens', 'start at this limit'))],
    [['De tastkop op 10× belast je schakeling tien keer minder.', 'The probe at 10× loads your circuit ten times less.'],
      box(30, 50, 110, 14, 'paper') + '<path d="M140 52l40 5l-40 5z" class="part"/>' + line('M30 57h-20') + box(70, 42, 26, 30, 'chip') + tx(83, 62, '10×', 'mid tiny chiptx') + label(110, 100, L('tastkop', 'probe'))],
    [['De aardklem hoort op de min van je eigen schakeling.', 'The earth clip belongs on the minus of your own circuit.'],
      box(30, 30, 80, 56, 'paper') + line('M70 86v20') + line('M60 106h20M64 110h12M68 114h4') + box(150, 40, 60, 40, 'chip') + line('M110 74h20v14h40v-8', 'w') + label(180, 100, L('min', 'minus')) + label(70, 24, L('scoop', 'scope'))],
  ],
  'vak-spanning-regelen': [
    [['De batterij zakt, maar de chip krijgt steeds hetzelfde.', 'The battery drops, but the chip always gets the same.'],
      line('M20 30l90 40', 'w thick') + label(40, 22, '9 V') + label(100, 88, '7 V') + box(118, 40, 40, 30, 'chip') + tx(138, 59, L('vast', 'fixed'), 'mid tiny chiptx') + line('M158 55h62', 'sig hot') + label(200, 46, '5 V')],
    [['Het verschil in spanning keer de stroom wordt warmte.', 'The difference in voltage times the current becomes heat.'],
      chip(100, 46, '7805') + line('M30 59h70M136 59h70') + label(50, 50, '12 V') + label(186, 50, '5 V') + line('M108 40q4 -8 0 -16M118 40q4 -8 0 -16M128 40q4 -8 0 -16', 'sig hot') + label(118, 98, '7 V × 0,5 A = 3,5 W')],
    [['Snel aan en uit, gladgestreken door een spoel en een condensator.', 'Quickly on and off, smoothed out by a coil and a capacitor.'],
      line('M20 70v-30h12v30h12v-30h12v30h12v-30h12v30', 'w') + line('M96 50q6 -12 12 0q6 -12 12 0q6 -12 12 0', 'w thick') + cond(160, 62) + line('M180 52h40', 'sig hot') + label(50, 92, L('aan, uit', 'on, off')) + label(200, 44, L('glad', 'smooth'))],
    [['Bij veel stroom of een groot verschil wint de schakelende.', 'With a lot of current or a big difference the switching one wins.'],
      box(30, 70, 40, 30, 'sig hot') + box(140, 30, 40, 70, 'part') + box(80, 50, 40, 50, 'sig hot') + box(190, 20, 40, 80, 'part') + label(75, 114, L('lineair: verlies', 'linear: loss')) + label(185, 114, L('schakelend', 'switching'))],
    [['Een condensator aan beide kanten houdt de regelaar rustig.', 'A capacitor on both sides keeps the regulator calm.'],
      chip(102, 30, L('regelaar', 'regulator')) + line('M30 43h72M138 43h72M70 43v30M170 43v30') + cond(70, 80) + cond(170, 80) + line('M30 100h180', 'w fine')],
  ],
  'vak-van-getal-naar-spanning': [
    [['De DAC maakt van elk getal een spanning.', 'The DAC turns each number into a voltage.'],
      tx(40, 40, '0', 'mid small') + tx(40, 60, '128', 'mid small') + tx(40, 80, '255', 'mid small') + arrow(60, 60, 96, 60) + chip(100, 47, 'DAC') + arrow(140, 60, 170, 60) + line('M175 90v-10h10v-20h10v-30h10v40h10', 'sig hot')],
    [['Elk bit heeft een tak met zijn eigen gewicht.', 'Each bit has a branch with its own weight.'],
      line('M30 30h180') + [0, 1, 2, 3].map((i) => '<g transform="rotate(90 ' + (60 + i * 45) + ' 50)">' + rem(48 + i * 45, 50) + '</g>' + label(60 + i * 45, 86, ['½', '¼', '⅛', '1/16'][i])).join('') + label(120, 108, L('het hoogste bit telt het zwaarst', 'the highest bit weighs the most'))],
    [['Een kwart van de tijd aan geeft een kwart van de spanning.', 'On a quarter of the time gives a quarter of the voltage.'],
      line('M20 80v-40h15v40h45v-40h15v40h45', 'w') + rem(150, 60) + cond(190, 70) + line('M174 60h16') + line('M196 72h30', 'sig hot') + label(60, 100, L('25 procent aan', '25 percent on'))],
    [['Eén bit dat heel snel schakelt, valt gemiddeld precies goed uit.', 'One bit switching very fast comes out exactly right on average.'],
      line('M20 70v-30h6v30h4v-30h10v30h4v-30h6v30h10v-30h4v30h8v-30h10v30h4', 'w') + arrow(120, 56, 150, 56) + line('M160 50h60', 'sig hot') + label(64, 92, L('miljoenen keren per seconde', 'millions of times a second'))],
    [['In je koptelefoon maakt een DAC de muziek hoorbaar.', 'In your headphones a DAC makes the music audible.'],
      line('M70 70a50 50 0 0 1 100 0', 'w thick') + box(56, 66, 24, 34, 'part') + box(160, 66, 24, 34, 'part') + chip(102, 74, 'DAC')],
  ],
  'vak-storing-tegengaan': [
    [['Een lange losse draad vangt brommen, wifi en vonken op.', 'A long loose wire picks up hum, wifi and sparks.'],
      line('M20 60q40 -30 80 0t80 0', 'w thick') + golf(60, 26, 40, 5, 2, 'sig hot') + golf(140, 96, 40, 5, 3, 'sig hot') + label(200, 60, L('antenne', 'antenna'))],
    [['Een condensator vlak bij de chip levert de stroomstootjes zelf.', 'A capacitor right next to the chip supplies the bursts of current itself.'],
      chip(110, 46, 'CPU') + line('M20 40h90') + cond(96, 70) + line('M96 40v20') + label(96, 100, '100 nF') + label(50, 30, L('lange draad', 'long wire'))],
    [['Motor en sensor krijgen elk hun eigen mindraad naar één punt.', 'Motor and sensor each get their own minus wire to one point.'],
      circ(50, 40, 16, 'paper') + tx(50, 44, 'M', 'mid small') + chip(160, 28, L('sensor', 'sensor')) + line('M50 56v30h70M178 54v32h-58') + circ(120, 86, 5, 'dot') + label(120, 106, L('één punt', 'one point'))],
    [['Ook zonder storing ruist elke stroomrem een beetje.', 'Even without interference every resistor makes a little noise.'],
      rem(30, 60, 40) + line('M90 60l4 -6l4 10l4 -12l4 8l4 -4l4 9l4 -10l4 7l4 -5l4 11l4 -8l4 4l4 -9l4 6l4 -3l4 8l4 -7l4 5l4 -2', 'sig hot') + label(140, 90, L('warmte laat elektronen bewegen', 'heat makes electrons move'))],
    [['Een metalen kastje houdt elektrische velden buiten.', 'A metal box keeps electric fields out.'],
      box(70, 30, 100, 60, 'part') + chip(102, 47, L('meten', 'measure')) + golf(10, 30, 40, 6, 2, 'sig hot') + golf(190, 90, 40, 6, 2, 'sig hot') + label(120, 108, L('afscherming', 'shielding'))],
  ],
};
