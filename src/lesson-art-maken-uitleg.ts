/**
 * Tekeningen bij de uitleglessen van Zelf apparaten maken (content/maken-uitleg-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const circ = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const label = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
/** Een bordje met een raster van 5 × 5 lampjes; aan bevat de nummers (0..24) die branden. */
const bordje = (x: number, y: number, aan: number[] = [], s = 1): string => box(x, y, 70 * s, 56 * s, 'chip') +
  Array.from({ length: 25 }, (_, i) => circ(x + (19 + (i % 5) * 8) * s, y + (12 + Math.floor(i / 5) * 8) * s, 2.4 * s, aan.includes(i) ? 'hot' : 'screen')).join('') +
  circ(x + 8 * s, y + 28 * s, 3.5 * s, 'paper') + circ(x + 62 * s, y + 28 * s, 3.5 * s, 'paper');
/** Een blokgolf van pulsjes: breed is de lengte van het aan-stuk, per periode p. */
const pulsen = (x: number, y: number, n: number, breed: number, p: number, h = 20): string => line('M' + x + ' ' + y + Array.from({ length: n }, () => 'v-' + h + 'h' + breed + 'v' + h + 'h' + (p - breed)).join(''));
const motor = (x: number, y: number): string => circ(x, y, 16, 'paper') + tx(x, y + 4, 'M', 'mid small') + line('M' + (x + 16) + ' ' + y + 'h10');
const wifi = (x: number, y: number): string => [8, 14, 20].map((r) => '<path d="M' + (x - r) + ' ' + (y - r * 0.4) + 'Q' + x + ' ' + (y - r * 1.4) + ' ' + (x + r) + ' ' + (y - r * 0.4) + '" class="w fine" fill="none"/>').join('') + circ(x, y, 2, 'dot');
const telefoon = (x: number, y: number, inhoud = ''): string => box(x - 16, y - 28, 32, 56, 'chip') + box(x - 12, y - 22, 24, 40, 'screen') + inhoud;

export const MAAK_UITLEG_ART: Record<string, Art[]> = {
  'maak-wat-er-op-je-bordje-zit': [
    [['In het midden zit de processor: de computer zelf.', 'In the middle is the processor: the computer itself.'],
      box(40, 16, 160, 88, 'paper') + box(98, 42, 44, 36, 'chip') + tx(120, 64, 'CPU', 'mid tiny chiptx') + label(120, 116, L('processor met geheugen', 'processor with memory'))],
    [['Sensoren voelen hoe je het bordje kantelt, of het warm is en wat het hoort.', 'Sensors feel how you tilt the board, whether it is warm and what it hears.'],
      bordje(85, 30) + arrow(40, 30, 80, 46) + label(30, 24, L('kantelen', 'tilting')) + arrow(40, 90, 80, 76) + label(30, 104, L('geluid', 'sound')) + arrow(200, 30, 160, 46) + label(210, 24, L('knop', 'button')) + arrow(200, 90, 160, 76) + label(210, 104, L('warmte', 'warmth'))],
    [['Lampjes en een luidspreker zijn de uitvoer.', 'Lights and a speaker are the output.'],
      bordje(30, 30, [1, 3, 10, 14, 16, 17, 18]) + label(65, 104, L('lampjes', 'lights')) + '<path d="M150 50h12l14 -12v44l-14 -12h-12z" class="paper"/>' + '<path d="M184 48q8 12 0 24M192 42q14 18 0 36" class="w fine" fill="none"/>' + label(170, 104, L('luidspreker', 'speaker'))],
    [['Radio en pinnen praten met de buitenwereld.', 'Radio and pins talk to the outside world.'],
      bordje(20, 20) + [0, 1, 2, 3, 4].map((i) => box(24 + i * 13, 78, 9, 14, 'packet')).join('') + label(55, 108, L('pinnen', 'pins')) + wifi(140, 54) + bordje(170, 30, [], 0.8) + label(190, 108, L('radio', 'radio'))],
    [['Stroom komt uit USB of twee batterijen en wordt 3,3 volt.', 'Power comes from USB or two batteries and becomes 3.3 volts.'],
      box(14, 40, 40, 24, 'paper') + label(34, 80, 'USB 5 V') + box(14, 86, 18, 26, 'part') + box(36, 86, 18, 26, 'part') + label(80, 104, '2 × 1,5 V') + arrow(60, 60, 96, 60) + box(100, 44, 40, 32, 'chip') + tx(120, 64, '3,3 V', 'mid tiny chiptx') + arrow(144, 60, 166, 60) + bordje(168, 34, [], 0.9)],
  ],
  'maak-25-lampjes-met-10-draden': [
    [['Elk lampje hangt tussen een rijdraad en een kolomdraad.', 'Each light hangs between a row wire and a column wire.'],
      [0, 1, 2, 3, 4].map((i) => line('M70 ' + (20 + i * 18) + 'H170') + line('M' + (80 + i * 20) + ' 12V100', 'w fine')).join('') + Array.from({ length: 25 }, (_, i) => circ(80 + (i % 5) * 20, 20 + Math.floor(i / 5) * 18, 4, i === 13 ? 'hot' : 'screen')).join('') + label(40, 60, L('5 rijen', '5 rows')) + label(120, 114, L('5 kolommen', '5 columns'))],
    [['Steeds één rij tegelijk, heel snel na elkaar.', 'One row at a time, very quickly after each other.'],
      [0, 1, 2].map((k) => Array.from({ length: 25 }, (_, i) => circ(20 + k * 76 + (i % 5) * 10, 30 + Math.floor(i / 5) * 10, 3.2, Math.floor(i / 5) === k && [0, 2, 4].includes(i % 5) ? 'hot' : 'screen')).join('') + label(40 + k * 76, 96, L('rij ', 'row ') + (k + 1))).join('') + arrow(74, 50, 90, 50) + arrow(150, 50, 166, 50)],
    [['Je oog middelt het knipperen tot een stilstaand plaatje.', 'Your eye averages the blinking into a still picture.'],
      pulsen(14, 70, 6, 6, 18, 30) + label(66, 100, L('aan, uit, aan', 'on, off, on')) + arrow(130, 56, 150, 56) + '<ellipse cx="190" cy="56" rx="30" ry="18" class="paper"/>' + circ(190, 56, 9, 'hot') + label(190, 100, L('je ziet: aan', 'you see: on'))],
    [['Ook een toetsenbord leest zijn toetsen rij voor rij.', 'A keyboard also reads its keys row by row.'],
      Array.from({ length: 24 }, (_, i) => box(20 + (i % 8) * 25, 24 + Math.floor(i / 8) * 24, 21, 19, Math.floor(i / 8) === 1 ? 'packet' : 'paper')).join('') + label(120, 108, L('rij 2 wordt nu gelezen', 'row 2 is being read now'))],
    [['Een letter is een plaatje van 5 bij 5 uit een tabel.', 'A letter is a 5 by 5 picture from a table.'],
      bordje(30, 30, [1, 2, 3, 5, 9, 10, 11, 12, 13, 14, 15, 19, 20, 24]) + label(65, 104, 'A') + arrow(110, 58, 140, 58) + bordje(146, 30, [0, 1, 2, 5, 10, 11, 12, 15, 20, 21, 22]) + label(181, 104, L('schuift op', 'shifts along'))],
  ],
  'maak-wat-een-knop-van-binnen-doet': [
    [['Druk je, dan raken twee stukjes metaal elkaar.', 'When you press, two pieces of metal touch.'],
      box(70, 24, 100, 20, 'part') + line('M90 44v20M150 44v20') + '<path d="M110 74q10 -10 20 0" class="w" fill="none"/>' + line('M80 86H112M128 86H160', 'w thick') + label(120, 112, L('veertje en contact', 'spring and contact'))],
    [['Een stroomrem naar de plus houdt de pin op 1.', 'A brake to the plus keeps the pin at 1.'],
      label(60, 16, '3,3 V') + line('M60 22V34') + box(52, 34, 16, 28, 'paper') + line('M60 62V74H140') + circ(140, 74, 4, 'dot') + label(170, 78, 'pin = 1') + line('M60 74V84') + '<path d="M52 92l16 -8" class="w"/>' + line('M60 94V104') + label(60, 116, 'GND') + label(100, 50, L('stroomrem', 'brake'))],
    [['Bij een druk stuitert het metaal een paar keer.', 'With a press the metal bounces a few times.'],
      line('M10 30H70V80h6v-50h4v50h5v-50h3v50h4v-50h2v50H230', 'w') + label(70, 100, L('stuiteren', 'bouncing')) + label(170, 100, L('echt ingedrukt', 'really pressed'))],
    [['Het logo voelt je vinger aan een beetje lading.', 'The logo feels your finger by a little charge.'],
      '<path d="M90 70a30 18 0 1 0 60 0a30 18 0 1 0 -60 0z" class="packet"/>' + '<path d="M120 20c-8 0 -10 8 -10 16v28h20v-28c0 -8 -2 -16 -10 -16z" class="paper"/>' + label(120, 112, L('aanraken zonder te drukken', 'touching without pressing'))],
    [['Kort, lang of twee keer snel achter elkaar.', 'Short, long or twice quickly in a row.'],
      line('M10 40H30v-16h10v16H230', 'w') + label(80, 34, L('kort', 'short')) + line('M10 76H30v-16h60v16H230', 'w') + label(60, 96, L('lang', 'long')) + line('M110 110H130v-14h8v14h8v-14h8v14H230', 'w') + label(180, 90, L('dubbel', 'double'))],
  ],
  'maak-steeds-opnieuw-kijken': [
    [['Het programma draait in een lus die nooit stopt.', 'The program runs in a loop that never stops.'],
      '<path d="M120 20a40 40 0 1 1 -40 40" class="w" fill="none"/>' + arrow(80, 60, 80, 52) + label(120, 64, L('altijd', 'forever')) + label(120, 114, L('lezen, rekenen, doen', 'read, calculate, do'))],
    [['Steeds kijken: een korte druk in de pauze mis je.', 'Checking every time: you miss a short press in the pause.'],
      [0, 1, 2, 3].map((i) => line('M' + (20 + i * 56) + ' 40v20', 'arrow')).join('') + line('M10 80H230', 'w fine') + box(100, 70, 20, 10, 'hot') + label(110, 100, L('gemist', 'missed')) + label(120, 26, L('kijken', 'check'))],
    [['Een onderbreking stopt de chip even voor de knop.', 'An interruption briefly stops the chip for the button.'],
      line('M10 50H100', 'w') + line('M100 50L120 80H170L190 50', 'arrow') + line('M190 50H230', 'w') + label(145, 100, L('stukje voor de knop', 'piece for the button')) + label(50, 40, L('lus', 'loop'))],
    [['Slapen en wakker worden van een druk scheelt stroom.', 'Sleeping and waking from a press saves power.'],
      bordje(30, 30) + tx(110, 40, 'z', 'mid small') + tx(122, 30, 'z', 'mid small') + arrow(140, 60, 170, 60) + box(176, 44, 36, 30, 'paper') + label(194, 96, L('knop', 'button'))],
    [['Op de klok kijken in plaats van stilstaan.', 'Looking at the clock instead of standing still.'],
      circ(70, 58, 34, 'paper') + line('M70 58V34M70 58L88 66') + label(70, 110, L('looptijd', 'running time')) + label(170, 46, L('nu − vorige', 'now − last')) + label(170, 70, '> 1000 ms ?')],
  ],
  'maak-van-spanning-naar-getal': [
    [['Meer licht, meer spanning: de sensor gaat mee.', 'More light, more voltage: the sensor goes along.'],
      line('M20 100L210 30', 'w') + line('M20 100H220M20 100V20', 'w fine') + label(120, 116, L('licht', 'light')) + label(16, 14, 'V')],
    [['De omzetter maakt van 0 tot 3,3 volt een getal van 0 tot 1023.', 'The converter turns 0 to 3.3 volts into a number from 0 to 1023.'],
      label(30, 50, '1,65 V') + arrow(56, 46, 90, 46) + box(94, 30, 52, 32, 'chip') + tx(120, 50, 'ADC', 'mid tiny chiptx') + arrow(150, 46, 184, 46) + label(206, 50, '512') + line('M30 90H210', 'w fine') + label(30, 108, '0') + label(210, 108, '1023')],
    [['De warmtemeter zit in de processor zelf.', 'The warmth meter is in the processor itself.'],
      box(70, 30, 100, 60, 'chip') + circ(120, 60, 10, 'hot') + label(120, 108, L('chip warmer dan de kamer', 'chip warmer than the room'))],
    [['Middelen maakt een springerige meting rustiger.', 'Averaging makes a jumpy measurement calmer.'],
      line('M10 60l10 -8l10 14l10 -10l10 6l10 -12l10 16l10 -8l10 4', 'w') + label(60, 100, L('los', 'single')) + line('M130 60H230', 'w thick') + label(180, 100, L('gemiddeld', 'averaged'))],
    [['Twee ijkpunten: droog is 0 procent, nat is 100.', 'Two reference points: dry is 0 percent, wet is 100.'],
      line('M30 60H210', 'w') + circ(30, 60, 5, 'paper') + circ(210, 60, 5, 'packet') + circ(120, 60, 5, 'hot') + label(30, 84, '300 = 0%') + label(210, 84, '700 = 100%') + label(120, 40, '500 = 50%')],
  ],
  'maak-een-lampje-dat-licht-meet': [
    [['Licht op een lampje maakt een piepklein stroompje.', 'Light on a light makes a tiny current.'],
      circ(40, 30, 12, 'hot') + arrow(54, 40, 96, 60) + '<path d="M110 40v40l30 -20z" class="paper"/>' + line('M142 40v40') + label(170, 60, 'nA') + label(124, 104, L('lampje andersom', 'light backwards'))],
    [['Opladen en kijken hoe snel het weglekt.', 'Charging and seeing how fast it leaks away.'],
      line('M20 30C80 30 90 90 110 90', 'w') + label(60, 106, L('veel licht', 'much light')) + line('M120 30C200 30 210 80 230 90', 'w') + label(180, 106, L('donker', 'dark'))],
    [['Tijdens het meten zijn de lampjes heel even uit.', 'While measuring, the lights are off for a moment.'],
      bordje(30, 30, [6, 8, 16, 17, 18]) + arrow(110, 58, 136, 58) + bordje(142, 30) + label(177, 104, L('meten', 'measuring'))],
    [['Een losse lichtsensor meet nauwkeuriger.', 'A separate light sensor measures more accurately.'],
      box(90, 40, 60, 30, 'paper') + '<path d="M100 55q5 -8 10 0t10 0t10 0t10 0" class="w fine" fill="none"/>' + line('M100 70v20M140 70v20') + label(120, 108, 'LDR')],
    [['Een afstandsbediening knippert een code in onzichtbaar licht.', 'A remote control blinks a code in invisible light.'],
      box(20, 30, 30, 70, 'chip') + circ(35, 26, 4, 'hot') + pulsen(70, 60, 5, 6, 14) + pulsen(150, 60, 3, 14, 22) + label(140, 96, L('code', 'code'))],
  ],
  'maak-waarom-een-motor-een-schakelaar-nodig-heeft': [
    [['Een pin levert een paar milliampère, een motor vraagt honderden.', 'A pin supplies a few milliamps, a motor asks for hundreds.'],
      box(30, 50, 20, 20, 'chip') + label(40, 86, '5 mA') + motor(170, 60) + label(170, 96, '200 mA')],
    [['De transistor is een kraan: klein signaal, grote stroom.', 'The transistor is a tap: small signal, big current.'],
      box(14, 46, 40, 28, 'chip') + tx(34, 64, L('pin', 'pin'), 'mid tiny chiptx') + line('M54 60H96', 'w fine') + box(96, 44, 30, 32, 'part') + tx(111, 64, 'T', 'mid tiny') + line('M111 44V24H170', 'w thick') + motor(186, 24) + line('M111 76V100H200', 'w thick') + label(200, 114, L('eigen batterij', 'own battery'))],
    [['Een diode over de motor vangt de spanningsklap op.', 'A diode across the motor catches the voltage kick.'],
      motor(100, 60) + '<path d="M150 40v16l-10 0l10 10l10 -10h-10" class="w" fill="none"/>' + line('M100 44V30H150V40M100 76V90H150V66') + label(150, 112, L('diode', 'diode'))],
    [['230 volt sluit je nooit zelf aan: gebruik een slimme stekker.', 'You never connect 230 volts yourself: use a smart plug.'],
      box(50, 30, 50, 60, 'paper') + circ(66, 60, 5, 'dot') + circ(84, 60, 5, 'dot') + box(130, 34, 50, 52, 'part') + wifi(155, 30) + label(155, 104, L('slimme stekker', 'smart plug'))],
    [['Snel aan en uit maakt de motor half zo hard.', 'Fast on and off makes the motor half as fast.'],
      pulsen(10, 70, 6, 10, 20, 30) + label(70, 96, L('half aan', 'half on')) + motor(190, 56)],
  ],
  'maak-een-servo-draait-tot-een-hoek': [
    [['Een servo draait naar een hoek en blijft daar.', 'A servo turns to an angle and stays there.'],
      box(70, 46, 70, 40, 'part') + circ(96, 46, 8, 'paper') + line('M96 46L150 20', 'w thick') + label(160, 60, '90°') + label(105, 108, 'SG90')],
    [['Meten, vergelijken en bijsturen tot het klopt.', 'Measuring, comparing and correcting until it is right.'],
      box(20, 40, 50, 30, 'paper') + label(45, 59, L('meten', 'measure')) + arrow(74, 55, 96, 55) + box(98, 40, 50, 30, 'paper') + label(123, 59, L('verschil', 'difference')) + arrow(152, 55, 174, 55) + box(176, 40, 50, 30, 'paper') + label(201, 59, L('draaien', 'turn')) + line('M201 72V96H45V72', 'arrow')],
    [['Elke 20 milliseconden een pulsje van 1 tot 2 milliseconden.', 'Every 20 milliseconds a pulse of 1 to 2 milliseconds.'],
      pulsen(10, 70, 3, 12, 74, 36) + label(16, 90, '1,5 ms') + label(120, 112, '20 ms')],
    [['De servo krijgt stroom uit een eigen batterij.', 'The servo gets power from its own battery.'],
      bordje(10, 30, [], 0.8) + line('M66 60H110', 'w fine') + box(112, 44, 44, 30, 'part') + box(180, 30, 40, 60, 'paper') + line('M180 50H156M180 70H156', 'w thick') + label(200, 104, '4 × AA')],
    [['Een rondom draaiende servo als wiel van een robot.', 'A servo that keeps turning as a robot wheel.'],
      circ(80, 60, 30, 'paper') + circ(80, 60, 8, 'part') + '<path d="M120 40a40 40 0 0 1 0 40" class="arrow" fill="none"/>' + box(150, 44, 60, 32, 'part') + label(180, 96, L('1,5 ms is stil', '1.5 ms is still'))],
  ],
  'maak-afstand-meten-met-geluid': [
    [['Eén oog piept, het andere luistert naar de echo.', 'One eye beeps, the other listens for the echo.'],
      circ(40, 44, 14, 'paper') + circ(40, 80, 14, 'paper') + '<path d="M64 44q10 -10 0 -20M72 48q16 -16 0 -32" class="w fine" fill="none"/>' + box(200, 10, 14, 100, 'part') + arrow(60, 44, 196, 44) + arrow(196, 80, 60, 80) + label(130, 110, '40 kHz')],
    [['Heen en terug: deel de tijd door twee.', 'There and back: divide the time by two.'],
      label(60, 40, '2 ms') + arrow(30, 50, 200, 50) + arrow(200, 70, 30, 70) + box(206, 30, 10, 60, 'part') + label(120, 100, '= 34 cm')],
    [['Zachte en schuine dingen kaatsen slecht terug.', 'Soft and slanted things reflect badly.'],
      circ(30, 60, 10, 'paper') + arrow(44, 60, 110, 60) + '<path d="M116 30L150 90" class="w thick"/>' + arrow(130, 60, 180, 20) + circ(210, 60, 16, 'packet') + label(210, 96, L('knuffel', 'cuddly toy'))],
    [['Parkeersensoren werken net zo, met ultrageluid.', 'Parking sensors work the same way, with ultrasound.'],
      '<path d="M20 80h40l16 -20h60l16 20h30v20h-162z" class="part"/>' + circ(60, 100, 10, 'dot') + circ(150, 100, 10, 'dot') + '<path d="M190 70q10 10 0 20M198 64q16 16 0 32" class="w fine" fill="none"/>' + box(222, 40, 8, 70, 'paper')],
    [['Wie rijdt, moet vaak meten en op tijd remmen.', 'Whoever drives has to measure often and brake in time.'],
      box(20, 60, 50, 28, 'part') + arrow(74, 74, 140, 74) + box(210, 30, 10, 70, 'part') + label(110, 60, '30 cm/s') + label(170, 100, L('stop op 15 cm', 'stop at 15 cm'))],
  ],
  'maak-hoe-een-robot-een-lijn-ziet': [
    [['Wit kaatst licht terug, zwart slikt het op.', 'White reflects light, black swallows it.'],
      box(10, 90, 110, 20, 'paper') + '<rect x="120" y="90" width="110" height="20" fill="#20252b"/>' + box(50, 40, 20, 14, 'chip') + box(160, 40, 20, 14, 'chip') + arrow(56, 56, 56, 86) + arrow(64, 86, 64, 56) + arrow(166, 56, 166, 86) + label(60, 30, L('veel terug', 'much back')) + label(170, 30, L('weinig', 'little'))],
    [['Twee sensoren, vier situaties.', 'Two sensors, four situations.'],
      '<rect x="104" y="10" width="32" height="100" fill="#20252b"/>' + box(80, 50, 80, 30, 'part') + circ(96, 82, 5, 'hot') + circ(144, 82, 5, 'screen') + label(60, 100, L('links zwart', 'left black')) + label(186, 100, L('rechts wit', 'right white'))],
    [['Te snel in een bocht schiet je over de lijn.', 'Too fast in a bend you shoot over the line.'],
      '<path d="M20 100Q20 30 100 30H220" stroke="#20252b" stroke-width="10" fill="none"/>' + box(40, 40, 30, 20, 'part') + arrow(56, 40, 40, 10)],
    [['Een robotmaaier volgt een draad in de grond.', 'A robot mower follows a wire in the ground.'],
      '<path d="M10 100H230" class="mountain"/>' + box(14, 96, 212, 4, 'packet') + box(90, 62, 60, 30, 'part') + circ(100, 94, 6, 'dot') + circ(140, 94, 6, 'dot') + label(120, 116, L('draad in de grond', 'wire in the ground'))],
    [['Kruisingen tellen is de weg weten.', 'Counting crossings is knowing the way.'],
      [40, 100, 160].map((x) => '<rect x="' + (x - 3) + '" y="20" width="6" height="80" fill="#20252b"/>').join('') + '<rect x="20" y="57" width="200" height="6" fill="#20252b"/>' + box(60, 50, 20, 20, 'part') + label(160, 112, L('derde: linksaf', 'third: left'))],
  ],
  'maak-stapjes-in-een-meting': [
    [['Meer bits geeft meer en kleinere stapjes.', 'More bits gives more and smaller steps.'],
      line('M20 100h20v-20h20v-20h20v-20h20v-20', 'w') + label(60, 114, '2 bits') + line('M130 100' + Array.from({ length: 16 }, () => 'h5v-5').join(''), 'w') + label(180, 114, '4 bits')],
    [['Een sensor die maar een klein stukje gebruikt, meet grof.', 'A sensor that uses only a small part measures coarsely.'],
      box(20, 50, 200, 20, 'paper') + box(80, 50, 20, 20, 'hot') + label(20, 90, '0 V') + label(220, 90, '3,3 V') + label(90, 40, '1,0–1,3 V')],
    [['Een vaste stroomrem even groot als de sensor.', 'A fixed brake as big as the sensor.'],
      line('M60 14V24') + box(52, 24, 16, 30, 'paper') + label(30, 42, 'LDR') + line('M60 54V64H120') + label(146, 68, '1,65 V') + line('M60 64V70') + box(52, 70, 16, 30, 'paper') + label(30, 88, '10 kΩ') + line('M60 100V110')],
    [['Alles wordt vergeleken met de voeding.', 'Everything is compared with the supply.'],
      line('M20 40H220', 'w') + label(120, 30, '3,3 V') + line('M20 80H220', 'w fine') + line('M20 46H220', 'dash') + label(120, 100, L('zakt de voeding, dan schuift alles mee', 'if the supply drops, everything shifts'))],
    [['Voor geluid moet je duizenden keren per seconde meten.', 'For sound you must measure thousands of times per second.'],
      '<path d="M10 60' + Array.from({ length: 8 }, (_, i) => 'q7 ' + (i % 2 ? 30 : -30) + ' 14 0').join('') + '" class="w" fill="none"/>' + Array.from({ length: 23 }, (_, i) => circ(10 + i * 5, 60 + Math.sin(i * 5 / 14 * Math.PI) * 15, 2, 'hot')).join('') + label(180, 64, L('meetpunten', 'samples'))],
  ],
  'maak-een-webpagina-op-je-bordje': [
    [['De router geeft het bordje een adres in huis.', 'The router gives the board an address in the house.'],
      box(20, 50, 60, 26, 'part') + wifi(50, 46) + arrow(84, 63, 130, 63) + bordje(134, 36, [], 0.8) + label(160, 100, '192.168.1.42')],
    [['Je telefoon vraagt een pagina, het bordje stuurt hem terug.', 'Your phone asks for a page, the board sends it back.'],
      telefoon(40, 60) + arrow(64, 50, 150, 50) + arrow(150, 74, 64, 74) + bordje(156, 34, [], 0.8) + label(108, 42, 'GET /') + label(108, 92, L('pagina', 'page'))],
    [['Een tik op de knop is een nieuwe vraag: /aan.', 'A tap on the button is a new request: /aan.'],
      telefoon(40, 60, box(30, 50, 20, 12, 'hot')) + arrow(64, 56, 130, 56) + label(98, 48, '/aan') + circ(170, 56, 16, 'hot') + label(170, 92, L('lamp aan', 'lamp on'))],
    [['Zonder cloud blijft alles in huis.', 'Without a cloud everything stays in the house.'],
      '<path d="M20 60L120 14L220 60V110H20z" class="paper"/>' + telefoon(80, 80) + bordje(130, 70, [], 0.6)],
    [['Een nieuw bordje maakt eerst zelf een wifinetwerk.', 'A new board first makes a wifi network itself.'],
      bordje(20, 34, [], 0.8) + wifi(48, 30) + arrow(84, 60, 140, 60) + telefoon(176, 62) + label(110, 110, '192.168.4.1')],
  ],
};
