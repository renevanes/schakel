/**
 * Tekeningen bij het pad Wiskunde achter techniek: het verhaal Rekenen in de techniek en de hoofdstukken
 * Verhoudingen en procenten, Machten en grote getallen en Grafieken lezen.
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van de andere lestekeningen (lesson-art-energie.ts).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Art = readonly [caption: readonly [nl: string, en: string], svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const line = (x1: number, y1: number, x2: number, y2: number, cls = 'w'): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="' + cls + '"/>';
const path = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const dot = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => path('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 'arrow');
/** Een pijl met een kop naar rechts. */
const pijl = (x1: number, y: number, x2: number): string => arrow(x1, y, x2, y) + path('M' + (x2 - 6) + ' ' + (y - 5) + 'L' + x2 + ' ' + y + 'L' + (x2 - 6) + ' ' + (y + 5), 'arrow');
/** Een staaf in een staafdiagram, onderkant op y. */
const staaf = (x: number, y: number, w: number, h: number, cls = 'bar'): string => '<rect x="' + x + '" y="' + (y - h).toFixed(1) + '" width="' + w + '" height="' + h.toFixed(1) + '" class="' + cls + '"/>';
/** Twee assen met de oorsprong op (x, y). */
const assen = (x: number, y: number, w: number, h: number): string => path('M' + x + ' ' + (y - h) + 'V' + y + 'H' + (x + w), 'w');
/** Een lijn door punten. */
const kromme = (pts: [number, number][], cls = 'sig'): string => path(pts.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(''), cls);
/** Een lijn uit een functie, van x0 tot x1 in n stappen. */
const functie = (x0: number, x1: number, f: (x: number) => number, n = 30, cls = 'sig'): string => kromme(Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return [x, f(x)] as [number, number]; }), cls);
/** Een scherm met de onderkant links op (x, y). */
const scherm = (x: number, y: number, w: number, h: number): string => box(x, y - h, w, h, 'part') + box(x + 3, y - h + 3, w - 6, h - 6, 'paper');
/** Een batterij liggend, gevuld van 0 tot 1. */
const batterij = (x: number, y: number, w: number, h: number, vol: number): string => box(x, y, w, h, 'part') + box(x + w, y + h / 2 - 4, 4, 8, 'part') + '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + ((w - 6) * vol).toFixed(1) + '" height="' + (h - 6) + '" class="bar strong"/>';
/** Een rij hokjes (bits), de eerste n gevuld. */
const bits = (x: number, y: number, tot: number, n: number, s = 12): string => Array.from({ length: tot }, (_, i) => '<rect x="' + (x + i * (s + 3)) + '" y="' + y + '" width="' + s + '" height="' + s + '" class="' + (i < n ? 'bar strong' : 'paper') + '"/>').join('');
/** Een lampje. */
const lamp = (x: number, y: number): string => dot(x, y, 10, 'lamp on') + box(x - 5, y + 9, 10, 8, 'part');

export const WISKUNDE_ART: Record<string, Art[]> = {
  /* ---------------------------------------------------------------- Het verhaal: Rekenen in de techniek */
  'verhaal-wiskunde-waarom-techniek-rekent': [
    [['Een telefoon, een thermostaat en een navigatie rekenen de hele dag.', 'A phone, a thermostat and a navigation system calculate all day long.'],
      scherm(20, 96, 40, 70) + tx(40, 112, L('telefoon', 'phone'), 'mid tiny') + box(96, 40, 48, 48, 'part') + dot(120, 64, 14, 'paper') + tx(120, 67, '21°', 'mid tiny') + tx(120, 112, L('thermostaat', 'thermostat'), 'mid tiny') +
      path('M170 96l20 -60l20 60l-20 -14z', 'part') + tx(190, 112, L('navigatie', 'navigation'), 'mid tiny')],
    [['Een verhouding vergelijkt twee hoeveelheden, zoals breedte en hoogte.', 'A ratio compares two amounts, like width and height.'],
      scherm(30, 96, 112, 63) + tx(86, 112, '16', 'mid tiny') + tx(152, 66, '9', 'mid tiny') + scherm(170, 96, 48, 27) + tx(194, 112, '16:9', 'mid tiny')],
    [['Machten maken heel grote en heel kleine getallen kort.', 'Powers make very big and very small numbers short.'],
      tx(60, 50, '1 000 000 000', 'mid small') + pijl(40, 66, 80) + tx(60, 90, '10⁹', 'mid') + tx(180, 50, '0,000 001', 'mid small') + pijl(160, 66, 200) + tx(180, 90, '10⁻⁶', 'mid')],
    [['Een grafiek laat zien hoe iets verandert.', 'A graph shows how something changes.'],
      assen(30, 100, 190, 84) + functie(30, 210, (x) => 96 - 70 * Math.exp(-((x - 120) ** 2) / 1800)) + tx(214, 112, L('tijd', 'time'), 'mid tiny')],
    [['Zonder eenheid zegt een getal niets: 5 meter is iets anders dan 5 minuten.', 'Without a unit a number says nothing: 5 metres is not the same as 5 minutes.'],
      box(20, 40, 60, 36) + tx(50, 63, '5 ?', 'mid') + box(100, 40, 60, 36) + tx(130, 63, '5 m', 'mid') + box(180, 40, 50, 36) + tx(205, 63, '5 min', 'mid small') + tx(130, 100, L('meter', 'metres'), 'mid tiny') + tx(205, 100, L('minuten', 'minutes'), 'mid tiny')],
  ],
  'verhaal-wiskunde-van-turven-tot-formules': [
    [['Al tienduizenden jaren geleden kerfden mensen streepjes in een bot.', 'Tens of thousands of years ago people already cut notches into a bone.'],
      path('M30 70q0 -14 14 -12h150q14 -2 14 12q0 14 -14 12h-150q-14 2 -14 -12z', 'paper') + Array.from({ length: 12 }, (_, i) => line(60 + i * 10, 62, 60 + i * 10, 78)).join('') + tx(120, 104, L('turven', 'tally marks'), 'mid tiny')],
    [['De Babyloniërs rekenden in zestigtallen; daarom heeft een uur 60 minuten.', 'The Babylonians calculated in sixties; that is why an hour has 60 minutes.'],
      box(30, 24, 80, 70, 'wood') + path('M44 44l6 8l6 -8M64 44l6 8l6 -8M84 44l6 8l6 -8M44 68l6 8l6 -8', 'w') + dot(176, 60, 34, 'paper') + line(176, 60, 176, 34) + line(176, 60, 196, 66) + tx(176, 110, '60', 'mid tiny')],
    [['Met de nul kreeg elk cijfer een plaats: 205 is iets anders dan 25.', 'With zero every digit got a place: 205 is not the same as 25.'],
      tx(70, 60, '205', 'mid big') + tx(170, 60, '25', 'mid big') + tx(70, 90, L('2 honderdtallen', '2 hundreds'), 'mid tiny') + tx(170, 90, L('2 tientallen', '2 tens'), 'mid tiny')],
    [['Met een rekenliniaal schuif je twee schalen langs elkaar en vermenigvuldig je.', 'With a slide rule you slide two scales along each other and multiply.'],
      box(20, 40, 200, 20) + box(60, 60, 160, 20, 'part') + Array.from({ length: 10 }, (_, i) => line(24 + 60 * Math.log10(1 + i) * 3, 52, 24 + 60 * Math.log10(1 + i) * 3, 60, 'w fine')).join('') + line(60, 30, 60, 90, 'sig') + tx(120, 106, L('rekenliniaal', 'slide rule'), 'mid tiny')],
    [['Een spreadsheet rekent een hele tabel in één keer uit.', 'A spreadsheet works out a whole table in one go.'],
      Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => box(40 + c * 42, 20 + r * 20, 40, 18, r === 3 ? 'part' : 'paper')).join('')).join('') + tx(166, 92, '=SOM', 'mid tiny') + tx(120, 112, L('tabel', 'table'), 'mid tiny')],
  ],
  'verhaal-wiskunde-schatten-voor-je-rekent': [
    [['Eerst schat je ongeveer, dan reken je precies.', 'First you estimate roughly, then you calculate exactly.'],
      tx(70, 50, '≈ 2000', 'mid') + tx(70, 80, L('schatten', 'estimating'), 'mid tiny') + pijl(110, 60, 140) + tx(180, 50, '1 968', 'mid') + tx(180, 80, L('rekenen', 'calculating'), 'mid tiny')],
    [['Rond af op getallen waar je makkelijk mee rekent.', 'Round to numbers that are easy to calculate with.'],
      tx(60, 50, '48 × 21', 'mid') + pijl(100, 46, 130) + tx(180, 50, '50 × 20', 'mid') + tx(180, 80, '= 1000', 'mid small')],
    [['Bij grote getallen tel je vooral de nullen.', 'With big numbers you mainly count the zeros.'],
      tx(120, 50, '1 000 × 1 000 = 1 000 000', 'mid small') + tx(120, 84, L('3 + 3 = 6 nullen', '3 + 3 = 6 zeros'), 'mid small')],
    [['Een laptop van 50 watt die 8 uur aanstaat: ongeveer 400 wattuur.', 'A 50 watt laptop that is on for 8 hours: about 400 watt-hours.'],
      path('M40 80h80l12 14h-104z', 'part') + box(48, 36, 64, 44, 'paper') + tx(80, 62, '50 W', 'mid small') + tx(180, 50, '× 8', 'mid') + tx(180, 84, '≈ 400 Wh', 'mid small')],
    [['Klopt je antwoord niet met je schatting, dan reken je nog eens na.', 'If your answer does not match your estimate, you check the sum again.'],
      tx(60, 50, '≈ 400', 'mid') + tx(180, 50, '4000 ?', 'mid') + path('M150 70l60 0', 'sig hot') + tx(120, 94, L('tien keer te veel', 'ten times too much'), 'mid tiny')],
  ],

  /* ---------------------------------------------------------------- Verhoudingen en procenten */
  'wis-verhouding-en-schaal': [
    [['Bij 16:9 horen bij elke 16 stukjes breedte 9 stukjes hoogte.', 'With 16:9, every 16 pieces of width go with 9 pieces of height.'],
      scherm(40, 100, 160, 90) + tx(120, 114, '16', 'mid tiny') + tx(210, 58, '9', 'mid tiny')],
    [['1920 bij 1080 deel je allebei door 120, en dan houd je 16:9 over.', 'Divide both 1920 and 1080 by 120, and you are left with 16:9.'],
      tx(70, 50, '1920 : 1080', 'mid') + pijl(130, 46, 160) + tx(196, 50, '16 : 9', 'mid') + tx(120, 86, '÷ 120', 'mid small')],
    [['Op schaal 1:100 is 1 centimeter op papier 1 meter in het echt.', 'At a scale of 1:100, 1 centimetre on paper is 1 metre in real life.'],
      box(24, 30, 60, 48) + tx(54, 96, '4 cm', 'mid tiny') + pijl(96, 54, 126) + box(140, 18, 80, 72, 'part') + tx(180, 104, '4 m', 'mid tiny') + tx(110, 40, '1:100', 'mid small')],
    [['Op 100:1 zie je de pootjes van een chip groot genoeg om op te meten.', 'At 100:1 you see the legs of a chip big enough to measure.'],
      box(30, 54, 12, 8, 'part') + pijl(56, 58, 90) + box(110, 30, 110, 56, 'part') + Array.from({ length: 6 }, (_, i) => line(122 + i * 17, 86, 122 + i * 17, 100)).join('') + tx(165, 112, '100:1', 'mid tiny')],
    [['Twee scheppen op één liter blijft dezelfde verhouding als vier op twee.', 'Two scoops per litre is the same ratio as four per two.'],
      box(30, 40, 50, 60, 'paper') + tx(55, 74, '1 L', 'mid small') + tx(55, 30, '2 ×', 'mid tiny') + box(150, 20, 60, 80, 'paper') + tx(180, 64, '2 L', 'mid small') + tx(180, 14, '4 ×', 'mid tiny')],
  ],
  'wis-procenten-en-rendement': [
    [['Procent betekent per honderd: 20 procent is 20 van elke 100.', 'Percent means per hundred: 20 percent is 20 out of every 100.'],
      Array.from({ length: 100 }, (_, i) => '<rect x="' + (70 + (i % 10) * 10) + '" y="' + (12 + Math.floor(i / 10) * 10) + '" width="8" height="8" class="' + (i < 20 ? 'bar strong' : 'paper') + '"/>').join('')],
    [['20 procent van 4000 is 4000 gedeeld door 100, maal 20: 800.', '20 percent of 4000 is 4000 divided by 100, times 20: 800.'],
      batterij(30, 50, 80, 30, 0.2) + tx(70, 100, '20 %', 'mid small') + tx(180, 58, '4000 ÷ 100 × 20', 'mid tiny') + tx(180, 80, '= 800', 'mid small')],
    [['Er 21 procent bij doen is hetzelfde als maal 1,21.', 'Adding 21 percent is the same as times 1.21.'],
      tx(60, 50, '100', 'mid') + pijl(90, 46, 140) + tx(115, 36, L('× 1,21', '× 1.21'), 'mid tiny') + tx(180, 50, '121', 'mid')],
    [['Rendement is wat er nuttig uitkomt, gedeeld door wat erin gaat.', 'Efficiency is what comes out usefully, divided by what goes in.'],
      box(90, 34, 60, 50, 'part') + pijl(20, 58, 86) + tx(50, 48, '25 W', 'mid tiny') + pijl(154, 58, 220) + tx(190, 48, '20 W', 'mid tiny') + path('M120 88v18', 'heat') + tx(120, 116, '5 W', 'mid tiny')],
    [['Van 20 naar 25 procent is 5 procentpunt erbij, maar 25 procent meer.', 'From 20 to 25 percent is 5 percentage points more, but 25 percent more.'],
      assen(40, 100, 160, 90) + staaf(70, 100, 40, 60) + staaf(140, 100, 40, 75, 'bar strong') + tx(90, 112, '20 %', 'mid tiny') + tx(160, 112, '25 %', 'mid tiny')],
  ],
  'wis-evenredig': [
    [['Twee keer zo lang laden is twee keer zoveel energie.', 'Charging twice as long is twice as much energy.'],
      batterij(30, 40, 60, 24, 0.3) + tx(60, 84, '1 ×', 'mid tiny') + batterij(140, 40, 60, 24, 0.6) + tx(170, 84, '2 ×', 'mid tiny')],
    [['Evenredig betekent: altijd maal hetzelfde vaste getal.', 'Proportional means: always times the same fixed number.'],
      tx(120, 40, 'y = 0,3 × x', 'mid') + tx(120, 76, L('vast getal: 0,3', 'fixed number: 0.3'), 'mid small')],
    [['In een grafiek is evenredig een rechte lijn door nul.', 'In a graph, proportional is a straight line through zero.'],
      assen(40, 104, 170, 90) + line(40, 104, 200, 24, 'sig') + dot(40, 104, 4, 'part') + tx(40, 116, '0', 'mid tiny')],
    [['Een taxi met instapbedrag begint niet bij nul, dus is het niet evenredig.', 'A taxi with a starting fee does not start at zero, so it is not proportional.'],
      assen(40, 104, 170, 90) + line(40, 80, 200, 24, 'sig') + line(40, 104, 200, 44, 'sig dash') + tx(32, 82, '€', 'mid tiny')],
    [['Weet je één paar, dan vind je elk ander paar met hetzelfde getal.', 'If you know one pair, you find every other pair with the same number.'],
      box(40, 30, 160, 60) + line(120, 30, 120, 90) + line(40, 60, 200, 60) + tx(80, 50, '2 kWh', 'mid small') + tx(160, 50, '€ 0,60', 'mid small') + tx(80, 80, '10 kWh', 'mid small') + tx(160, 80, '€ 3,00', 'mid small')],
  ],
  'wis-omgekeerd-evenredig': [
    [['Twee keer zo snel fietsen kost half zoveel tijd.', 'Cycling twice as fast takes half as much time.'],
      dot(40, 80, 12) + dot(80, 80, 12) + line(40, 80, 60, 60) + line(60, 60, 80, 80) + tx(60, 104, '2 ×', 'mid tiny') + tx(170, 50, L('tijd ÷ 2', 'time ÷ 2'), 'mid')],
    [['Bij hetzelfde vermogen geeft twee keer de spanning de halve stroom.', 'At the same power, twice the voltage gives half the current.'],
      lamp(60, 50) + tx(60, 96, '12 V · 5 A', 'mid tiny') + lamp(180, 50) + tx(180, 96, '24 V · 2,5 A', 'mid tiny')],
    [['Snelheid maal reistijd is steeds dezelfde afstand.', 'Speed times journey time is always the same distance.'],
      box(30, 30, 180, 60) + tx(120, 54, '60 km/h × 2 h', 'mid small') + tx(120, 78, '120 km/h × 1 h', 'mid small')],
    [['De kromme zakt steeds verder, maar raakt nul nooit.', 'The curve keeps dropping, but never reaches zero.'],
      assen(30, 104, 190, 92) + functie(40, 215, (x) => 104 - 900 / (x - 28)) + tx(214, 112, 'U', 'mid tiny')],
    [['Meer mensen maken een klus sneller, maar niet altijd precies zo.', 'More people make a job faster, but not always exactly so.'],
      [40, 70, 100].map((x) => dot(x, 50, 6) + line(x, 56, x, 76)).join('') + tx(70, 100, '3 ×', 'mid tiny') + tx(170, 56, L('tijd ÷ 3 ?', 'time ÷ 3 ?'), 'mid')],
  ],
  'wis-eenheden-omrekenen': [
    [['Een getal zonder eenheid kun je niet vergelijken.', 'You cannot compare a number without a unit.'],
      tx(70, 60, '36', 'mid big') + tx(170, 60, '10', 'mid big') + tx(120, 96, L('welke is sneller?', 'which is faster?'), 'mid tiny')],
    [['36 kilometer per uur is 10 meter per seconde: delen door 3,6.', '36 kilometres per hour is 10 metres per second: divide by 3.6.'],
      tx(60, 54, '36 km/h', 'mid') + pijl(104, 50, 140) + tx(122, 38, L('÷ 3,6', '÷ 3.6'), 'mid tiny') + tx(186, 54, '10 m/s', 'mid')],
    [['Een byte is 8 bits, dus 100 megabit is 12,5 megabyte.', 'A byte is 8 bits, so 100 megabits is 12.5 megabytes.'],
      bits(40, 40, 8, 8, 16) + tx(98, 80, '8 bits = 1 byte', 'mid small')],
    [['Een uur is 60 minuten van 60 seconden: 3600 seconden.', 'An hour is 60 minutes of 60 seconds: 3600 seconds.'],
      dot(70, 60, 34, 'paper') + line(70, 60, 70, 34) + line(70, 60, 90, 66) + tx(170, 50, '60 × 60', 'mid') + tx(170, 80, '= 3600 s', 'mid small')],
    [['Watt maal uur geeft wattuur; met de eenheden erbij zie je wat eruit komt.', 'Watts times hours gives watt-hours; with the units included you see what comes out.'],
      tx(120, 50, '2000 W × 1,5 h', 'mid') + tx(120, 84, '= 3000 Wh = 3 kWh', 'mid small')],
  ],

  /* ---------------------------------------------------------------- Machten en grote getallen */
  'wis-machten-van-twee': [
    [['Elk bit erbij verdubbelt het aantal mogelijkheden.', 'Every extra bit doubles the number of possibilities.'],
      bits(30, 20, 1, 1) + tx(150, 30, '2', 'mid small') + bits(30, 46, 2, 2) + tx(150, 56, '4', 'mid small') + bits(30, 72, 3, 3) + tx(150, 82, '8', 'mid small') + bits(30, 98, 4, 4) + tx(150, 108, '16', 'mid small')],
    [['2 × 2 × 2 × 2 × 2 schrijf je kort als 2 tot de macht 5.', '2 × 2 × 2 × 2 × 2 you write briefly as 2 to the power of 5.'],
      tx(120, 50, '2 × 2 × 2 × 2 × 2', 'mid') + tx(120, 84, '= 2⁵ = 32', 'mid')],
    [['Drie keer 8 bits geeft ruim 16 miljoen kleuren.', 'Three times 8 bits gives over 16 million colours.'],
      box(30, 30, 50, 50, 'bar hot') + box(95, 30, 50, 50, 'bar strong') + box(160, 30, 50, 50, 'part') + tx(120, 100, '2²⁴ ≈ 16 000 000', 'mid small')],
    [['Voor 26 letters heb je 5 bits nodig: 4 bits geven maar 16.', 'For 26 letters you need 5 bits: 4 bits give only 16.'],
      bits(40, 36, 5, 5, 16) + tx(84, 76, '2⁵ = 32 ≥ 26', 'mid small')],
    [['Een teller van 8 bits loopt na 255 weer naar 0.', 'An 8-bit counter goes back to 0 after 255.'],
      bits(40, 36, 8, 8, 16) + tx(98, 76, '255 + 1 → 0', 'mid small')],
  ],
  'wis-machten-van-tien': [
    [['Bij machten van 10 tel je de nullen: 10 tot de macht 3 is 1000.', 'With powers of 10 you count the zeros: 10 to the power of 3 is 1000.'],
      tx(120, 50, '10³ = 1 000', 'mid') + tx(120, 84, '10⁶ = 1 000 000', 'mid')],
    [['Kilo is duizend, mega een miljoen en giga een miljard.', 'Kilo is a thousand, mega a million and giga a billion.'],
      staaf(40, 100, 30, 10) + staaf(105, 100, 30, 40) + staaf(170, 100, 30, 80, 'bar strong') + tx(55, 114, 'k', 'mid tiny') + tx(120, 114, 'M', 'mid tiny') + tx(185, 114, 'G', 'mid tiny')],
    [['Milli is een duizendste, micro een miljoenste en nano een miljardste.', 'Milli is a thousandth, micro a millionth and nano a billionth.'],
      dot(60, 60, 30, 'paper') + tx(60, 104, 'm', 'mid tiny') + dot(130, 60, 12, 'paper') + tx(130, 104, 'µ', 'mid tiny') + dot(180, 60, 4, 'part') + tx(180, 104, 'n', 'mid tiny')],
    [['Van gigahertz naar megahertz is maal duizend.', 'From gigahertz to megahertz is times a thousand.'],
      tx(60, 56, '3 GHz', 'mid') + pijl(96, 52, 140) + tx(118, 38, '× 1000', 'mid tiny') + tx(188, 56, '3000 MHz', 'mid small')],
    [['De voorvoegsels gaan in stappen van duizend: drie nullen per stap.', 'The prefixes go in steps of a thousand: three zeros per step.'],
      ['m', '', 'k', 'M', 'G'].map((s, i) => box(20 + i * 44, 46, 36, 28) + tx(38 + i * 44, 64, s || '1', 'mid small')).join('') + tx(120, 96, '× 1000', 'mid tiny')],
  ],
  'wis-wetenschappelijke-notatie': [
    [['De afstand tot de zon heeft zoveel nullen dat je ze snel verkeerd telt.', 'The distance to the Sun has so many zeros that you quickly miscount them.'],
      dot(40, 60, 20, 'sun') + dot(200, 60, 6, 'part') + line(64, 60, 190, 60, 'sig dash') + tx(128, 92, '150 000 000 km', 'mid small')],
    [['Je schrijft een getal tussen 1 en 10, maal een macht van 10.', 'You write a number between 1 and 10, times a power of 10.'],
      tx(120, 50, '4 700 000', 'mid') + tx(120, 84, L('4,7 × 10⁶', '4.7 × 10⁶'), 'mid')],
    [['Bij kleine getallen is de macht negatief.', 'For small numbers the power is negative.'],
      tx(120, 50, L('0,001', '0.001'), 'mid') + tx(120, 84, '1 × 10⁻³', 'mid')],
    [['Een rekenmachine toont 10 tot de macht vaak als een E.', 'A calculator often shows 10 to the power as an E.'],
      box(60, 20, 120, 84, 'part') + box(70, 30, 100, 28, 'paper') + tx(120, 49, '4.7E6', 'mid small')],
    [['Een orde van grootte is een stap van keer tien.', 'An order of magnitude is a step of times ten.'],
      [1, 10, 100, 1000].map((v, i) => line(30 + i * 60, 56, 30 + i * 60, 72) + tx(30 + i * 60, 92, String(v), 'mid tiny')).join('') + line(30, 64, 210, 64)],
  ],
  'wis-groeien-met-een-vast-getal': [
    [['Er steeds evenveel bij geeft een rechte lijn; steeds maal twee schiet omhoog.', 'Adding the same each time gives a straight line; times two each time shoots up.'],
      assen(30, 104, 190, 94) + line(30, 104, 210, 60, 'sig dash') + functie(30, 210, (x) => 104 - 90 * (2 ** ((x - 30) / 36) - 1) / 31)],
    [['De verdubbelingstijd is hoe lang het duurt tot iets twee keer zo groot is.', 'The doubling time is how long it takes for something to become twice as big.'],
      [1, 2, 4, 8].map((n, i) => staaf(40 + i * 46, 104, 30, n * 10, 'bar strong') + tx(55 + i * 46, 116, String(n), 'mid tiny')).join('')],
    [['De wet van Moore: het aantal schakelaars op een chip verdubbelde ongeveer elke twee jaar.', 'Moore’s law: the number of switches on a chip doubled about every two years.'],
      box(40, 30, 40, 40, 'part') + box(120, 22, 56, 56, 'part') + Array.from({ length: 16 }, (_, i) => dot(128 + (i % 4) * 13, 30 + Math.floor(i / 4) * 13, 3, 'paper')).join('') + dot(54, 44, 3, 'paper') + dot(66, 56, 3, 'paper') + tx(120, 104, L('elke twee jaar × 2', 'every two years × 2'), 'mid tiny')],
    [['Groei stopt altijd ergens: de lijn buigt af als er geen plek meer is.', 'Growth always stops somewhere: the line bends over when there is no room left.'],
      assen(30, 104, 190, 94) + functie(30, 210, (x) => 104 - 80 / (1 + Math.exp(-(x - 120) / 18))) + line(30, 24, 210, 24, 'sig dash')],
    [['Na 10 keer verdubbelen is iets 1024 keer zo groot.', 'After doubling 10 times something is 1024 times as big.'],
      tx(120, 50, '2¹⁰ = 1024', 'mid') + tx(120, 84, L('ruim duizend keer', 'over a thousand times'), 'mid small')],
  ],
  'wis-logaritmen': [
    [['Een logaritme stelt de vraag andersom: hoe vaak keer 10 geeft 1000?', 'A logarithm asks the question the other way round: how many times 10 gives 1000?'],
      tx(120, 50, '10ˣ = 1000', 'mid') + tx(120, 84, 'x = 3', 'mid')],
    [['Het aantal cijfers van een getal is ongeveer zijn logaritme plus één.', 'The number of digits of a number is about its logarithm plus one.'],
      tx(120, 50, '1 000 000', 'mid') + tx(120, 84, L('7 cijfers · log = 6', '7 digits · log = 6'), 'mid small')],
    [['1024 tien keer halveren brengt je bij 1.', 'Halving 1024 ten times brings you to 1.'],
      [64, 32, 16, 8, 4, 2].map((h, i) => staaf(30 + i * 32, 100, 22, h)).join('') + tx(120, 114, '1024 → 512 → … → 1', 'mid tiny')],
    [['Op een schaal in stappen van tien staat 1, 10, 100 en 1000 even ver uit elkaar.', 'On a scale in steps of ten, 1, 10, 100 and 1000 are equally far apart.'],
      line(30, 64, 210, 64) + [1, 10, 100, 1000].map((v, i) => line(30 + i * 60, 56, 30 + i * 60, 72) + tx(30 + i * 60, 90, String(v), 'mid tiny')).join('')],
    [['Elke 10 decibel erbij is tien keer zoveel geluidsenergie.', 'Every 10 decibels more is ten times as much sound energy.'],
      path('M40 50h14l20 -18v56l-20 -18h-14z', 'part') + path('M90 46q10 14 0 28M102 38q18 22 0 44', 'sig') + tx(170, 50, '+10 dB', 'mid') + tx(170, 80, '× 10', 'mid small')],
  ],

  /* ---------------------------------------------------------------- Grafieken lezen */
  'wis-assen-en-eenheden': [
    [['Een grafiek heeft een liggende en een staande as.', 'A graph has a horizontal and a vertical axis.'],
      assen(40, 100, 180, 86) + pijl(40, 100, 220) + tx(214, 112, 'x', 'mid tiny') + tx(32, 18, 'y', 'mid tiny')],
    [['Lees eerst wat er op de assen staat, en in welke eenheid.', 'First read what is on the axes, and in which unit.'],
      assen(50, 100, 170, 86) + tx(46, 18, '%', 'mid tiny') + tx(214, 112, L('uur', 'hours'), 'mid tiny') + kromme([[50, 20], [110, 50], [160, 76], [210, 94]])],
    [['Kijk hoeveel één streepje op de as waard is.', 'Check how much one mark on the axis is worth.'],
      line(30, 70, 210, 70) + Array.from({ length: 10 }, (_, i) => line(30 + i * 20, 64, 30 + i * 20, 76)).join('') + tx(30, 92, '0', 'mid tiny') + tx(130, 92, '50', 'mid tiny') + tx(120, 40, L('1 streepje = 10', '1 mark = 10'), 'mid small')],
    [['Aflezen: ga omhoog tot de lijn en dan opzij naar de as.', 'Reading off: go up to the line and then across to the axis.'],
      assen(40, 104, 180, 92) + kromme([[40, 20], [120, 60], [210, 96]]) + path('M120 104V60H40', 'sig dash') + dot(120, 60, 4)],
    [['Een grafiek zegt niets over wat er tussen of na de metingen gebeurt.', 'A graph says nothing about what happens between or after the measurements.'],
      assen(40, 104, 180, 92) + [[50, 80], [90, 60], [130, 64]].map(([x, y]) => dot(x, y, 4)).join('') + tx(180, 60, '?', 'mid big')],
  ],
  'wis-rechte-lijn-en-helling': [
    [['Komt er elke stap evenveel bij, dan is de lijn recht.', 'If the same amount is added every step, the line is straight.'],
      assen(40, 104, 180, 92) + line(40, 96, 210, 24, 'sig') + [0, 1, 2, 3].map((i) => path('M' + (60 + i * 40) + ' ' + (87.5 - i * 17).toFixed(1) + 'h40v-17', 'w fine')).join('')],
    [['De helling zegt hoeveel de lijn stijgt per stap opzij.', 'The slope tells how much the line rises per step across.'],
      assen(40, 104, 180, 92) + line(40, 104, 200, 24, 'sig') + path('M100 74h40v-20', 'w') + tx(120, 86, '1', 'mid tiny') + tx(150, 66, '0,5', 'mid tiny')],
    [['Waar de lijn de staande as raakt, is het beginbedrag.', 'Where the line meets the vertical axis is the starting amount.'],
      assen(40, 104, 180, 92) + line(40, 80, 210, 24, 'sig') + dot(40, 80, 5) + tx(28, 84, '€', 'mid tiny')],
    [['De prijs per kilowattuur is de helling van de lijn voor je stroomrekening.', 'The price per kilowatt-hour is the slope of the line for your electricity bill.'],
      assen(40, 104, 180, 92) + line(40, 96, 210, 30, 'sig') + line(40, 96, 210, 60, 'sig dash') + tx(214, 112, 'kWh', 'mid tiny') + tx(32, 18, '€', 'mid tiny')],
    [['Neem twee punten en deel het verschil omhoog door het verschil opzij.', 'Take two points and divide the difference up by the difference across.'],
      assen(40, 104, 180, 92) + line(40, 100, 210, 30, 'sig') + dot(80, 83.5, 4) + dot(180, 42.4, 4) + path('M80 83.5H180V42.4', 'sig dash')],
  ],
  'wis-kromme-en-piek': [
    [['Zonnestroom over de dag is geen rechte lijn maar een kromme.', 'Solar power over the day is not a straight line but a curve.'],
      assen(30, 104, 190, 92) + functie(40, 210, (x) => 104 - 80 * Math.sin((Math.PI * (x - 40)) / 170))],
    [['De piek is het hoogste punt van de kromme.', 'The peak is the highest point of the curve.'],
      assen(30, 104, 190, 92) + functie(40, 210, (x) => 104 - 80 * Math.sin((Math.PI * (x - 40)) / 170)) + dot(125, 24, 5) + tx(125, 14, L('piek', 'peak'), 'mid tiny')],
    [['Het oppervlak onder de kromme is de energie van die dag.', 'The area under the curve is the energy of that day.'],
      assen(30, 104, 190, 92) + path('M40 104' + Array.from({ length: 18 }, (_, i) => { const x = 40 + i * 10; return 'L' + x + ' ' + (104 - 80 * Math.sin((Math.PI * (x - 40)) / 170)).toFixed(1); }).join('') + 'L210 104z', 'bar') + tx(125, 90, 'kWh', 'mid tiny')],
    [['Waar de kromme steil is, verandert het snel; waar hij vlak is, langzaam.', 'Where the curve is steep it changes fast; where it is flat, slowly.'],
      assen(30, 104, 190, 92) + functie(40, 210, (x) => 104 - 80 / (1 + Math.exp(-(x - 110) / 14))) + tx(100, 70, L('snel', 'fast'), 'mid tiny') + tx(190, 16, L('langzaam', 'slow'), 'mid tiny')],
    [['Links en rechts van de piek liggen punten even hoog, zoals 10 en 16 uur.', 'Left and right of the peak, points are equally high, like 10 and 16 o’clock.'],
      assen(30, 104, 190, 92) + functie(40, 210, (x) => 104 - 80 * Math.sin((Math.PI * (x - 40)) / 170)) + line(70, 60, 180, 60, 'sig dash') + dot(76, 60, 4) + dot(174, 60, 4)],
  ],
  'wis-gemiddelde-en-uitschieters': [
    [['Het gemiddelde: tel alles op en deel door het aantal.', 'The average: add everything up and divide by the count.'],
      [20, 24, 21, 23].map((v, i) => staaf(40 + i * 40, 100, 26, v * 2.5)).join('') + line(30, 44, 200, 44, 'sig dash') + tx(120, 114, '88 ÷ 4 = 22', 'mid tiny')],
    [['Eén uitschieter trekt het gemiddelde ver omhoog.', 'One outlier pulls the average far up.'],
      [20, 24, 21, 23].map((v, i) => staaf(30 + i * 36, 100, 24, v * 1)).join('') + staaf(180, 100, 24, 88, 'bar hot') + line(24, 40, 210, 40, 'sig dash') + tx(192, 114, '212', 'mid tiny')],
    [['De mediaan is de middelste als je ze op volgorde zet.', 'The median is the middle one when you put them in order.'],
      ['20', '21', '23', '24', '212'].map((s, i) => box(20 + i * 42, 46, 36, 26, i === 2 ? 'part' : 'paper') + tx(38 + i * 42, 63, s, 'mid small')).join('')],
    [['Twee rijen met hetzelfde gemiddelde kunnen heel verschillend verspreid zijn.', 'Two rows with the same average can be spread very differently.'],
      line(20, 40, 220, 40) + [110, 116, 120, 124, 130].map((x) => dot(x, 40, 4)).join('') + line(20, 84, 220, 84) + [40, 80, 120, 160, 200].map((x) => dot(x, 84, 4)).join('')],
    [['Kies het gemiddelde voor het totaal, de mediaan voor het gewone geval.', 'Choose the average for the total, the median for the typical case.'],
      box(30, 36, 80, 48) + tx(70, 64, '60', 'mid') + tx(70, 100, L('gemiddelde', 'average'), 'mid tiny') + box(130, 36, 80, 48, 'part') + tx(170, 64, '23', 'mid') + tx(170, 100, L('mediaan', 'median'), 'mid tiny')],
  ],
  'wis-misleidende-grafieken': [
    [['Begint de as bij 9 in plaats van 0, dan lijkt 11 veel meer dan 10.', 'If the axis starts at 9 instead of 0, 11 looks much more than 10.'],
      assen(30, 100, 80, 86) + staaf(44, 100, 22, 40) + staaf(76, 100, 22, 80, 'bar strong') + tx(26, 100, '9', 'mid tiny') + assen(140, 100, 80, 86) + staaf(154, 100, 22, 72) + staaf(186, 100, 22, 79, 'bar strong') + tx(136, 100, '0', 'mid tiny')],
    [['Dezelfde cijfers lijken steil of vlak, afhankelijk van hoe je de grafiek uitrekt.', 'The same figures look steep or flat, depending on how you stretch the graph.'],
      assen(20, 100, 80, 86) + line(20, 96, 100, 20, 'sig') + assen(130, 100, 100, 86) + line(130, 90, 230, 76, 'sig')],
    [['Een uitgekozen stukje kan stijgen terwijl het geheel daalt.', 'A hand-picked stretch can rise while the whole falls.'],
      assen(30, 104, 190, 92) + kromme([[30, 20], [70, 40], [100, 34], [130, 60], [160, 52], [210, 90]]) + box(126, 44, 40, 24, 'paper') + path('M130 60L160 52', 'sig hot')],
    [['Twee keer zo hoog én twee keer zo breed is vier keer zoveel plaatje.', 'Twice as tall and twice as wide is four times as much picture.'],
      box(40, 64, 30, 30, 'part') + box(120, 34, 60, 60, 'part') + tx(55, 108, '1', 'mid tiny') + tx(150, 108, '2 × 2 = 4', 'mid tiny')],
    [['Kijk na: waar begint de as, wat is de eenheid, en wat is weggelaten?', 'Check: where does the axis start, what is the unit, and what was left out?'],
      assen(40, 100, 120, 86) + staaf(60, 100, 24, 50) + staaf(100, 100, 24, 64) + [30, 56, 82].map((y) => path('M180 ' + y + 'l6 6l12 -12', 'sig')).join('')],
  ],
};
