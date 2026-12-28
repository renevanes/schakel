/**
 * Tekeningen bij uitgebreide lessen van Wiskunde. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp.ts';
import { tx } from './term-art.ts';

const assen = (): string => line('M24 100H226M24 100V12', 'w fine');

export const UITBREIDING_WISKUNDE: Record<string, Art[]> = {
  'wis-assen-en-eenheden': [
    [['Links graden, rechts millimeters: elke lijn hoort bij een eigen as.', 'Degrees on the left, millimetres on the right: each line has its own axis.'],
      line('M24 100H216M24 100V12M216 100V12', 'w fine') + tx(20, 20, '°C', 'end tiny') + tx(220, 20, 'mm', 'tiny') +
      [0, 1, 2, 3, 4].map((i) => box(44 + i * 34, 100 - [20, 34, 50, 28, 14][i], 16, [20, 34, 50, 28, 14][i], 'bar', 2)).join('') + line('M52 70L86 52L120 34L154 46L188 64', 'sig')],
    [['Een lijn voor wat geleidelijk verandert, staven voor losse dingen.', 'A line for what changes gradually, bars for separate things.'],
      line('M12 100H112M12 100V20', 'w fine') + line('M16 86C40 80 52 30 70 34S96 70 108 60', 'sig') + tx(62, 114, L('dag', 'day'), 'mid tiny') +
      line('M128 100H228M128 100V20', 'w fine') + [40, 70, 24, 56, 34].map((h, i) => box(134 + i * 18, 100 - h, 12, h, 'bar', 2)).join('') + tx(178, 114, L('apparaten', 'devices'), 'mid tiny')],
  ],
  'wis-gemiddelde-en-uitschieters': [
    [['Heen 1 uur, terug 2 uur: gemiddeld geen 15 maar ruim 13 km per uur.', 'Out 1 hour, back 2 hours: on average not 15 but just over 13 km per hour.'],
      box(20, 30, 60, 22, 'hot', 4) + tx(50, 45, L('1 u', '1 h'), 'mid tiny chiptx') + box(84, 30, 120, 22, 'part', 4) + tx(144, 45, L('2 u', '2 h'), 'mid tiny') +
      tx(50, 74, '20', 'mid small') + tx(144, 74, '10', 'mid small') + tx(120, 104, L('40 km in 3 u ≈ 13,3', '40 km in 3 h ≈ 13.3'), 'mid tiny')],
    [['De meeste keren snel, een paar keer heel traag.', 'Most times fast, a few times very slow.'],
      assen() + [70, 64, 58, 50, 40, 30, 22, 16, 12, 10, 8, 6, 6, 5, 5, 4].map((h, i) => box(30 + i * 12, 100 - h, 9, h, 'bar', 1)).join('') +
      line('M190 20V100', 'arrow hot') + tx(186, 24, '95 %', 'end tiny')],
  ],
  'wis-kromme-en-piek': [
    [['Verbruik met twee bulten; na aftrek van zon een diep dal.', 'Use with two humps; after subtracting sun, a deep dip.'],
      assen() + line('M28 70C50 70 54 46 70 48S110 56 130 52S170 26 186 30S214 64 222 66', 'sig') +
      line('M28 74C60 74 80 80 110 92S150 84 170 40S210 60 222 70', 'arrow hot') + tx(120, 114, L('ochtend · middag · avond', 'morning · noon · evening'), 'mid tiny')],
    [['Om 13 uur 18 graden, om 14 uur 22: daartussen ongeveer 20.', 'At 13:00 18 degrees, at 14:00 22: in between about 20.'],
      assen() + line('M50 80L190 30', 'w dash') + dot(50, 80, 'hot', 5) + dot(190, 30, 'hot', 5) + dot(120, 55, 'on', 5) +
      tx(50, 96, '18°', 'mid tiny') + tx(190, 22, '22°', 'mid tiny') + tx(120, 46, '20°', 'mid tiny')],
  ],
  'wis-misleidende-grafieken': [
    [['IJs en zonnebrand stijgen samen, door hetzelfde mooie weer.', 'Ice cream and sunburn rise together, because of the same sunny weather.'],
      tag(85, 10, 70, L('zon', 'sun'), 'hot') + arrow(110, 34, 60, 76) + arrow(130, 34, 180, 76) + tag(20, 80, 80, L('ijs', 'ice cream')) + tag(140, 80, 80, L('zonnebrand', 'sunburn')) +
      line('M104 91H136', 'w dash')],
    [['Stukken van samen 130 procent passen niet in één taart.', 'Slices that add up to 130 percent do not fit in one pie.'],
      dot(70, 60, 'part', 40) + line('M70 60V20M70 60L108 72M70 60L40 88', 'w') + tag(130, 30, 96, '60 % + 40 %', 'paper') + tag(130, 66, 96, '+ 30 % = 130', 'hot')],
  ],
  'wis-rechte-lijn-en-helling': [
    [['Elk uur 8 procent minder accu: een dalende rechte lijn.', 'Every hour 8 percent less battery: a falling straight line.'],
      assen() + line('M24 20L216 84', 'sig') + [0, 1, 2, 3].map((i) => dot(24 + i * 24, 20 + i * 8, 'hot', 4)).join('') +
      tx(30, 16, '100', 'tiny') + tx(90, 92, L('min 8 per uur', 'minus 8 per hour'), 'mid tiny')],
    [['Na het kruispunt is de ledlamp goedkoper.', 'After the crossing point the LED lamp is cheaper.'],
      assen() + line('M24 86L220 20', 'arrow hot') + line('M24 62L220 46', 'sig') + dot(120, 54, 'on', 5) +
      tx(214, 16, L('gloeilamp', 'bulb'), 'end tiny') + tx(214, 62, L('ledlamp', 'LED lamp'), 'end tiny') + tx(120, 114, L('branduren', 'hours on'), 'mid tiny')],
  ],
  'wis-eenheden-omrekenen': [
    [['2 kilowatt, 3 minuten aan: samen 0,1 kilowattuur.', '2 kilowatts, on for 3 minutes: 0.1 kilowatt-hours in total.'],
      tag(14, 48, 60, '2 kW', 'part') + tx(86, 63, '×', 'mid small') + tag(98, 48, 50, L('0,05 u', '0.05 h'), 'paper') + tx(160, 63, '=', 'mid small') + tag(172, 48, 60, L('0,1 kWh', '0.1 kWh'), 'hot')],
    [['27 inch schuin is ongeveer 60 bij 34 centimeter.', '27 inches diagonal is about 60 by 34 centimetres.'],
      box(40, 16, 150, 84, 'paper', 4) + line('M40 100L190 16', 'arrow hot') + tx(115, 112, '60 cm', 'mid tiny') + tx(204, 62, '34', 'mid tiny') + tx(126, 52, '27"', 'mid small')],
    [['Van de pool naar de evenaar: tien miljoen meter.', 'From the pole to the equator: ten million metres.'],
      '<circle cx="80" cy="60" r="46" class="paper"/>' + line('M34 60H126', 'w fine') + line('M80 14Q112 30 114 60', 'arrow hot') + dot(80, 14, 'hot', 3) + tx(140, 40, L('10 000 000 meter', '10,000,000 metres'), 'tiny') + tx(140, 64, L('evenaar', 'equator'), 'tiny')],
  ],
  'wis-evenredig': [
    [['Twee keer zo breed: vier keer zoveel pizza.', 'Twice as wide: four times as much pizza.'],
      dot(60, 70, 'part', 20) + dot(160, 60, 'hot', 40) + tx(60, 108, '1×', 'mid tiny') + tx(160, 114, '4×', 'mid tiny')],
    [['3 kWh kost 90 cent; terug naar 1 en dan naar 7.', '3 kWh costs 90 cents; back to 1, then to 7.'],
      tag(20, 28, 60, '3 kWh') + tag(90, 28, 60, '1 kWh') + tag(160, 28, 60, '7 kWh') +
      tag(20, 70, 60, '90 ct', 'paper') + tag(90, 70, 60, '30 ct', 'paper') + tag(160, 70, 60, '210 ct', 'hot') + arrow(80, 60, 90, 60) + arrow(150, 60, 160, 60)],
  ],
  'wis-omgekeerd-evenredig': [
    [['Twee keer zo ver: vier keer zo grote vlek, een kwart zo fel.', 'Twice as far: four times the spot, a quarter as bright.'],
      dot(20, 60, 'hot', 6) + line('M20 60L100 40M20 60L100 80M20 60L200 20M20 60L200 100', 'w fine') + line('M100 40V80', 'w thick') + line('M200 20V100', 'w thick') +
      tx(110, 64, '1', 'tiny') + tx(210, 64, L('¼', '¼'), 'tiny')],
    [['Twee keer zoveel tanden: half zo snel rond.', 'Twice as many teeth: half as fast round.'],
      dot(80, 60, 'part', 40) + dot(140, 60, 'hot', 20) + dot(80, 60, 'w', 3) + dot(140, 60, 'w', 3) +
      tx(80, 114, L('32 tanden', '32 teeth'), 'mid tiny') + tx(140, 96, L('16 tanden', '16 teeth'), 'mid tiny')],
  ],
  'wis-procenten-en-rendement': [
    [['Twee keer 10 procent korting: van 100 naar 81.', 'Two times 10 percent off: from 100 to 81.'],
      bars([['start', 110, '100'], [L('1e korting', '1st discount'), 99, '90'], [L('2e korting', '2nd discount'), 89, '81', 'hot']], 14, 32)],
    [['121 euro gedeeld door 1,21 is 100 euro zonder btw.', '121 euros divided by 1.21 is 100 euros without VAT.'],
      tag(20, 48, 60, '121') + tx(96, 63, '÷', 'mid small') + tag(110, 48, 50, L('1,21', '1.21'), 'paper') + tx(172, 63, '=', 'mid small') + tag(182, 48, 46, '100', 'hot')],
  ],
  'wis-verhouding-en-schaal': [
    [['Schaal 1 op 10: lengte 10, vloer 100, inhoud 1000 keer kleiner.', 'Scale 1 to 10: length 10, floor 100, volume 1000 times smaller.'],
      bars([[L('lengte', 'length'), 12, '10×'], [L('vloer', 'floor'), 40, '100×'], [L('inhoud', 'volume'), 110, '1000×', 'hot']], 14, 32)],
    [['Op 1 op 25 000 is vier centimeter een kilometer.', 'At 1 to 25,000 four centimetres is one kilometre.'],
      line('M20 70H220', 'w thick') + [0, 1, 2, 3, 4].map((i) => line('M' + (20 + i * 50) + ' 62V78', 'w')).join('') +
      tx(20, 96, '0', 'mid tiny') + tx(220, 96, '4 cm', 'mid tiny') + tx(120, 40, L('1 km in het echt', '1 km in reality'), 'mid small')],
  ],
  'wis-groeien-met-een-vast-getal': [
    [['Elke 5 uur de helft: een half, een kwart, een achtste.', 'Every 5 hours half: a half, a quarter, an eighth.'],
      bars([['0 u', 110, '100 %'], ['5 u', 55, '50 %'], ['10 u', 28, '25 %'], ['15 u', 14, L('12,5 %', '12.5 %'), 'hot']], 10, 27)],
    [['Met 3 procent rente per jaar is je geld na 24 jaar verdubbeld.', 'At 3 percent interest a year your money doubles after 24 years.'],
      line('M24 100H226M24 100V12', 'w fine') + line('M24 70C80 64 150 50 216 32', 'sig') + line('M24 70H216', 'w dash') + dot(216, 32, 'hot', 5) +
      tx(30, 64, '100', 'tiny') + tx(212, 26, L('203', '203'), 'end tiny') + tx(120, 114, L('24 jaar', '24 years'), 'mid tiny')],
  ],
  'wis-logaritmen': [
    [['Elke stap omhoog: ongeveer 32 keer zoveel energie.', 'Every step up: about 32 times as much energy.'],
      bars([['4', 3, '1'], ['5', 12, '32'], ['6', 110, '1000', 'hot']], 18, 32)],
    [['Logaritmen optellen is getallen vermenigvuldigen: 2 plus 3 wordt 100 000.', 'Adding logarithms is multiplying numbers: 2 plus 3 becomes 100,000.'],
      tag(14, 48, 60, '100') + tx(86, 63, '×', 'mid small') + tag(98, 48, 60, '1000') + tx(120, 30, '2 + 3 = 5', 'mid small') + tx(170, 63, '=', 'mid small') + tag(178, 48, 56, '10⁵', 'hot')],
  ],
  'wis-machten-van-tien': [
    [['Telkens duizend keer zo groot: giga, tera, peta, exa.', 'Each time a thousand times as big: giga, tera, peta, exa.'],
      tag(6, 48, 52, 'G') + arrow(58, 59, 64, 59) + tag(64, 48, 52, 'T') + arrow(116, 59, 122, 59) + tag(122, 48, 52, 'P') + arrow(174, 59, 180, 59) + tag(180, 48, 52, 'E', 'hot') +
      tx(120, 96, L('elke stap × 1000', 'each step × 1000'), 'mid tiny')],
    [['Bij 3 gigahertz gaat licht per tik maar 10 centimeter ver.', 'At 3 gigahertz light only travels 10 centimetres per tick.'],
      wave(20, 50, 200, 18, 6) + line('M20 90H53', 'arrow hot') + tx(36, 108, '10 cm', 'mid tiny') + tx(150, 108, L('één tik ≈ 0,33 ns', 'one tick ≈ 0.33 ns'), 'mid tiny')],
  ],
  'wis-machten-van-twee': [
    [['Elk vakje het dubbele: het laatste heeft 2⁶³ korrels.', 'Every square double: the last has 2⁶³ grains.'],
      Array.from({ length: 16 }, (_, i) => box(60 + (i % 8) * 15, 40 + Math.floor(i / 8) * 15, 15, 15, (i + Math.floor(i / 8)) % 2 ? 'bar' : 'paper', 0)).join('') +
      tx(67, 34, '1', 'mid tiny') + tx(82, 34, '2', 'mid tiny') + tx(97, 34, '4', 'mid tiny') + tx(112, 34, '8', 'mid tiny') + tx(120, 84, '…', 'mid small') + tag(80, 92, 80, '2⁶³', 'hot')],
    [['Tien vingers als bits: tellen tot 1023.', 'Ten fingers as bits: counting to 1023.'],
      [512, 256, 128, 64, 32, 16, 8, 4, 2, 1].map((v, i) => box(14 + i * 22, v === 1 || v === 4 || v === 512 ? 30 : 50, 16, v === 1 || v === 4 || v === 512 ? 50 : 30, v === 1 || v === 4 || v === 512 ? 'hot' : 'part', 7)).join('') +
      tx(22, 96, '512', 'mid tiny') + tx(220, 96, '1', 'mid tiny') + tx(120, 114, '512 + 4 + 1 = 517', 'mid tiny')],
  ],
  'wis-wetenschappelijke-notatie': [
    [['Getallen keer, exponenten erbij: van de zon naar hier 1,5 × 10¹¹ meter.', 'Numbers times, exponents added: from the sun to here 1.5 × 10¹¹ metres.'],
      tag(6, 40, 70, '3 × 10⁸') + tx(86, 55, '×', 'mid small') + tag(96, 40, 60, '5 × 10²') + tx(166, 55, '=', 'mid small') + tag(176, 40, 58, L('1,5 × 10¹¹', '1.5 × 10¹¹'), 'hot') +
      tx(120, 90, L('3 × 5 en 8 + 2', '3 × 5 and 8 + 2'), 'mid tiny')],
    [['Twee cijfers zeker of vier: het verschil zie je meteen.', 'Two digits certain or four: you see the difference at once.'],
      tag(20, 30, 200, L('1,5 × 10⁸ km', '1.5 × 10⁸ km')) + tag(20, 70, 200, L('1,496 × 10⁸ km', '1.496 × 10⁸ km'), 'hot')],
  ],
};
