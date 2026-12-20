/**
 * Tekeningen bij uitgebreide lessen van Energie en elektriciteit. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp';
import { tx } from './term-art';

const huis = (x: number, y: number, cls = 'paper'): string => line('M' + x + ' ' + (y + 30) + 'L' + (x + 40) + ' ' + y + 'L' + (x + 80) + ' ' + (y + 30), 'w') + box(x + 6, y + 30, 68, 50, cls, 2);

export const UITBREIDING_ENERGIE: Record<string, Art[]> = {
  'energie-de-joule': [
    [['Eén kilocalorie is ongeveer 4,2 kilojoule.', 'One kilocalorie is about 4.2 kilojoules.'],
      tag(20, 48, 70, '1 kcal', 'paper') + tx(120, 63, '=', 'mid small') + tag(150, 48, 70, L('4,2 kJ', '4.2 kJ'), 'part')],
    [['Per kilo: benzine heel veel, hout minder, een accu weinig.', 'Per kilo: petrol very much, wood less, a battery little.'],
      bars([[L('benzine', 'petrol'), 110, '46 MJ', 'hot'], [L('hout', 'wood'), 36, '15 MJ'], [L('accu', 'battery'), 3, '1 MJ']])],
  ],
  'energie-energie-raakt-niet-op': [
    [['Van netjes naar rommelig: stroom wordt lauwe warmte.', 'From tidy to messy: electricity becomes lukewarm heat.'],
      [0, 1, 2, 3].map((i) => line('M' + (20 + i * 12) + ' 30V90', 'sig')).join('') + arrow(80, 60, 130, 60) + Array.from({ length: 14 }, (_, i) => dot(150 + (i * 37) % 70, 30 + (i * 23) % 60, 'hot', 3)).join('')],
    [['Elke stap houdt een deel over: samen blijft er weinig.', 'Every step keeps a part: together little remains.'],
      bars([[L('gas', 'gas'), 110, '100 %'], [L('centrale', 'plant'), 55, '50 %'], [L('net', 'grid'), 52, '48 %'], [L('licht', 'light'), 21, '19 %', 'hot']], 10, 27)],
  ],
  'energie-vermogen': [
    [['Eén paardenkracht is ongeveer 735 watt.', 'One horsepower is about 735 watts.'],
      tag(30, 48, 70, '1 pk', 'paper') + tx(120, 63, '=', 'mid small') + tag(140, 48, 80, '735 W', 'part')],
    [['Kort een hoge piek, of de hele dag een beetje.', 'A high peak briefly, or a little all day.'],
      line('M14 100H226', 'w fine') + line('M14 100H60V24H76V100', 'hot') + line('M90 100V80H110V100H130V80H150V100H170V80H190V100H210V80H226', 'sig')],
  ],
  'energie-vormen-van-energie': [
    [['Twee keer zo ver ingedrukt: vier keer zoveel energie.', 'Pressed twice as far: four times as much energy.'],
      bars([[L('1 cm', '1 cm'), 27, '1 ×'], [L('2 cm', '2 cm'), 110, '4 ×', 'hot']], 30, 40)],
    [['Bij samensmelten gaat een klein beetje massa verloren.', 'In fusion a tiny bit of mass is lost.'],
      dot(40, 60, 'part', 10) + dot(66, 60, 'part', 10) + arrow(84, 60, 120, 60) + dot(144, 60, 'part', 14) + wave(166, 60, 60, 8, 4, 'hot')],
  ],
  'energie-waar-het-verlies-heen-gaat': [
    [['Twee keer zo snel: acht keer zoveel vermogen voor de lucht.', 'Twice as fast: eight times as much power for the air.'],
      bars([[L('15 km/u', '15 km/h'), 14, '1 ×'], [L('30 km/u', '30 km/h'), 110, '8 ×', 'hot']], 30, 40)],
    [['Warmte van een datacenter verwarmt huizen in de buurt.', 'Heat from a data centre warms nearby homes.'],
      box(14, 30, 60, 70, 'chip', 4) + line('M74 50H150M74 80H150', 'hot') + huis(150, 20)],
  ],
  'energie-de-warmtepomp': [
    [['Buiten verdampen, samenpersen, binnen weer vloeibaar.', 'Evaporate outside, compress, liquid again inside.'],
      box(20, 30, 50, 60, 'paper', 4) + box(170, 30, 50, 60, 'part', 4) + line('M70 40H170M170 80H70', 'w') + dot(120, 40, 'hot', 10) + tx(45, 106, L('buiten', 'outside'), 'mid tiny') + tx(195, 106, L('binnen', 'inside'), 'mid tiny')],
    [['De koelkast pompt warmte van binnen naar achter.', 'The fridge pumps heat from inside to the back.'],
      box(60, 14, 70, 96, 'paper', 4) + box(70, 26, 50, 40, 'part', 2) + arrow(120, 46, 170, 46, 'arrow hot') + wave(176, 30, 40, 6, 3, 'hot') + wave(176, 60, 40, 6, 3, 'hot')],
  ],
  'energie-geleiding': [
    [['Koper geleidt duizenden keren beter dan piepschuim.', 'Copper conducts thousands of times better than foam.'],
      bars([[L('koper', 'copper'), 110, '400', 'hot'], [L('staal', 'steel'), 14, '50'], [L('glas', 'glass'), 2, '1'], [L('piepschuim', 'foam'), 1, L('0,035', '0.035')]], 10, 27)],
    [['Van de chip gaat de warmte via pasta naar de vinnen.', 'From the chip the heat goes via paste to the fins.'],
      box(80, 90, 80, 12, 'chip', 2) + box(80, 84, 80, 6, 'hot', 1) + box(70, 54, 100, 30, 'part', 2) + Array.from({ length: 9 }, (_, i) => line('M' + (76 + i * 11) + ' 54V20', 'w')).join('') + '<circle cx="210" cy="50" r="20" class="w fine"/>'],
  ],
  'energie-isoleren': [
    [['Waar de isolatie ophoudt, lekt warmte weg.', 'Where the insulation stops, heat leaks away.'],
      box(40, 10, 30, 100, 'paper', 0) + box(70, 10, 20, 100, 'part', 0) + box(40, 56, 110, 10, 'chip', 0) + arrow(150, 61, 200, 61, 'arrow hot') + tx(20, 30, L('binnen', 'inside'), 'tiny') + tx(110, 30, L('buiten', 'outside'), 'tiny')],
    [['Warme, vochtige lucht raakt koud glas: druppels.', 'Warm, moist air touches cold glass: droplets.'],
      box(130, 14, 12, 92, 'paper', 1) + [30, 50, 70, 90].map((y) => dot(124, y, 'part', 3)).join('') + wave(30, 40, 80, 5, 4) + wave(30, 70, 80, 5, 4)],
  ],
  'energie-stroming-en-straling': [
    [['Zwart neemt straling op, glanzend kaatst hem terug.', 'Black absorbs radiation, shiny reflects it.'],
      box(40, 60, 60, 40, 'chip', 3) + box(140, 60, 60, 40, 'paper', 3) + arrow(70, 14, 70, 56, 'arrow hot') + arrow(160, 14, 170, 56, 'arrow hot') + arrow(170, 56, 190, 16, 'arrow hot')],
    [['Wind blaast het warme laagje om je huid steeds weg.', 'Wind keeps blowing away the warm layer around your skin.'],
      '<circle cx="160" cy="60" r="30" class="paper"/>' + '<circle cx="160" cy="60" r="38" class="w fine"/>' + [40, 60, 80].map((y) => arrow(20, y, 110, y)).join('')],
  ],
  'energie-warmte-en-temperatuur': [
    [['Zolang er ijs in zit, blijft het water op 0 graden.', 'As long as there is ice in it, the water stays at 0 degrees.'],
      line('M20 100L60 60H150L200 20', 'sig') + line('M20 104H220', 'w fine') + tx(105, 52, L('ijs smelt', 'ice melts'), 'mid tiny')],
    [['Een vloeistof zet uit, een stroomrem verandert, een oor straalt.', 'A liquid expands, a resistor changes, an ear radiates.'],
      box(30, 20, 12, 70, 'paper', 6) + dot(36, 94, 'hot', 9) + box(32, 50, 8, 40, 'hot', 2) + box(100, 50, 40, 16, 'part', 3) + wave(170, 58, 50, 6, 3, 'hot')],
  ],
};
