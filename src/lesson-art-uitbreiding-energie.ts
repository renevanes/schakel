/**
 * Tekeningen bij uitgebreide lessen van Energie en elektriciteit. Zelfgetekende SVG, viewBox 240 × 120.
 * lesson-art-uitbreiding.ts voegt dit samen met de andere delen.
 */
import { L, arrow, bars, box, dot, line, tag, wave, type Art } from './lesson-art-uitbreiding-hulp.ts';
import { tx } from './term-art.ts';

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
  'energie-energie-in-huis': [
    [['In de winter stookt een huis veel meer gas dan in de zomer.', 'In winter a house burns much more gas than in summer.'],
      [100, 90, 70, 40, 18, 10, 10, 10, 20, 45, 75, 95].map((h, i) => box(16 + i * 18, 104 - h * 0.9, 12, h * 0.9, i < 3 || i > 9 ? 'hot' : 'part', 1)).join('') + line('M12 104H230', 'w fine')],
    [['Zomer terug, winter erbij: over een jaar ongeveer nul.', 'Summer back, winter in: about zero over a year.'],
      line('M14 60H226', 'w fine') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const v = Math.round(36 * Math.cos(((i + 0.5) / 12) * 2 * Math.PI)); return v > 0 ? box(18 + i * 17, 60, 12, v, 'hot', 1) : box(18 + i * 17, 60 + v, 12, -v, 'on', 1); }).join('')],
  ],
  'energie-sluipverbruik': [
    [['Een oude lader bleef warm, een nieuwe valt bijna stil.', 'An old charger stayed warm, a new one goes almost quiet.'],
      bars([[L('oud', 'old'), 110, '3 W', 'hot'], [L('nieuw', 'new'), 4, L('0,1 W', '0.1 W')]], 30, 40)],
    [['Slaapstand kost een paar watt, uit bijna niets.', 'Sleep costs a few watts, off almost nothing.'],
      bars([[L('wachtstand', 'rest mode'), 110, '12 W', 'hot'], [L('slaap', 'sleep'), 20, '2 W'], [L('uit', 'off'), 2, L('0,3 W', '0.3 W')]])],
  ],
  'energie-verwarmen-met-gas': [
    [['Komt het water koel terug, dan haalt de ketel er meer uit.', 'If the water comes back cool, the boiler gets more out.'],
      box(20, 20, 50, 80, 'part', 4) + line('M70 40H200V80H70', 'w') + box(150, 32, 50, 56, 'paper', 3) + tx(110, 34, '60°', 'mid tiny') + tx(110, 96, '45°', 'mid tiny') + dot(70, 80, 'hot', 5)],
    [['Een melder aan het plafond piept bij koolmonoxide.', 'A detector on the ceiling beeps at carbon monoxide.'],
      line('M10 14H230', 'w') + '<circle cx="120" cy="24" r="12" class="paper"/>' + dot(120, 24, 'hot', 3) + wave(140, 24, 40, 5, 3, 'hot') + box(40, 70, 50, 40, 'part', 3) + Array.from({ length: 6 }, (_, i) => dot(100 + i * 14, 80 - (i % 2) * 10, 'part', 3)).join('')],
  ],
  'energie-warm-water': [
    [['Eén keer per week heet genoeg tegen bacteriën.', 'Hot enough once a week against bacteria.'],
      line('M14 100H226', 'w fine') + line('M14 60H200L210 20H220L226 60', 'sig') + line('M14 40H226', 'hot') + tx(30, 34, '60°', 'tiny')],
    [['Een paneel op het dak maakt water warm voor het vat.', 'A panel on the roof heats water for the tank.'],
      dot(30, 24, 'hot', 12) + line('M60 80L140 30', 'w') + box(80, 40, 50, 10, 'chip', 1) + line('M130 50V96H170', 'arrow hot') + box(170, 70, 40, 40, 'paper', 6)],
  ],
  'energie-wat-een-apparaat-kost': [
    [['De prijs bestaat uit de stroom zelf, het net en belasting.', 'The price is made up of the power itself, the grid and tax.'],
      box(20, 46, 70, 28, 'part', 2) + box(90, 46, 50, 28, 'paper', 2) + box(140, 46, 80, 28, 'hot', 2) + tx(55, 88, L('stroom', 'power'), 'mid tiny') + tx(115, 88, L('net', 'grid'), 'mid tiny') + tx(180, 88, L('belasting', 'tax'), 'mid tiny')],
    [['Op 60 graden kost een was ongeveer twee keer zoveel.', 'At 60 degrees a wash costs about twice as much.'],
      bars([['30°', 50, L('0,5 kWh', '0.5 kWh')], ['60°', 110, L('1,1 kWh', '1.1 kWh'), 'hot']], 30, 40)],
  ],
  'energie-drinkwater-maken': [
    [['Rivierwater zakt door het duinzand en wordt schoner.', 'River water sinks through the dune sand and gets cleaner.'],
      line('M10 50Q60 20 120 50T230 50', 'w') + Array.from({ length: 24 }, (_, i) => dot(20 + (i * 47) % 200, 60 + (i * 13) % 40, 'paper', 2)).join('') + arrow(60, 44, 80, 100, 'arrow hot') + arrow(150, 100, 190, 100, 'arrow hot')],
    [['Watervlooien houden zich vreemd als er iets niet klopt.', 'Water fleas behave strangely when something is wrong.'],
      box(30, 30, 180, 70, 'paper', 6) + [[60, 60], [100, 76], [140, 54], [180, 70]].map(([x, y], i) => dot(x, y, i === 2 ? 'hot' : 'part', 5)).join('')],
  ],
  'energie-hoeveel-water': [
    [['Elke seconde een druppel: meer dan duizend liter per jaar.', 'A drop every second: over a thousand litres a year.'],
      line('M60 20H120V40', 'w') + [56, 72, 88].map((y) => dot(120, y, 'part', 4)).join('') + box(170, 50, 50, 50, 'hot', 4) + tx(195, 112, L('1600 l', '1600 l'), 'mid tiny')],
    [['Regen van het dak gaat in een ton voor de tuin.', 'Rain from the roof goes into a barrel for the garden.'],
      line('M20 50L80 20L140 50', 'w') + box(26, 50, 108, 60, 'paper', 2) + line('M140 50H160V70', 'w') + box(150, 70, 40, 40, 'part', 6) + Array.from({ length: 5 }, (_, i) => line('M' + (40 + i * 20) + ' 6l-4 8', 'w fine')).join('')],
  ],
  'energie-riool-en-zuivering': [
    [['Bij een stortbui loopt het teveel over in de sloot.', 'In a downpour the excess overflows into the ditch.'],
      box(20, 50, 140, 30, 'part', 4) + line('M160 56H200V100', 'arrow hot') + line('M180 100H230', 'w') + Array.from({ length: 8 }, (_, i) => line('M' + (30 + i * 16) + ' 10l-4 10', 'w fine')).join('')],
    [['Fosfaat wordt witte korrels, bruikbaar als mest.', 'Phosphate becomes white grains, usable as fertiliser.'],
      box(20, 40, 70, 60, 'part', 4) + arrow(94, 70, 130, 70) + Array.from({ length: 10 }, (_, i) => dot(150 + (i % 5) * 14, 60 + Math.floor(i / 5) * 16, 'paper', 5)).join('')],
  ],
  'energie-water-kost-energie': [
    [['Zout water wordt door een vlies geduwd: water erdoor, zout niet.', 'Salt water is pushed through a membrane: water through, salt not.'],
      box(116, 14, 8, 92, 'paper', 1) + Array.from({ length: 9 }, (_, i) => dot(40 + (i % 3) * 20, 30 + Math.floor(i / 3) * 26, i % 2 ? 'hot' : 'part', 4)).join('') + [40, 70, 100].map((y) => dot(170, y, 'part', 4)).join('') + arrow(90, 60, 112, 60)],
    [['Een liter uit de fles kost honderden keren meer energie.', 'A litre from the bottle costs hundreds of times more energy.'],
      bars([[L('kraan', 'tap'), 1, '1 ×'], [L('fles', 'bottle'), 110, '1000 ×', 'hot']], 30, 40)],
  ],
  'energie-water-onder-druk': [
    [['Tien meter water duwt met één bar.', 'Ten metres of water pushes with one bar.'],
      box(90, 10, 40, 100, 'part', 2) + line('M140 10V110', 'w fine') + tx(170, 64, '10 m', 'mid tiny') + tx(110, 104, '1 bar', 'mid tiny')],
    [['Snel dicht: het water botst en een drukgolf loopt terug.', 'Closed fast: the water crashes and a pressure wave runs back.'],
      line('M14 50H190M14 74H190', 'w') + box(190, 40, 14, 44, 'chip', 2) + arrow(40, 62, 90, 62) + wave(110, 62, 70, 8, 4, 'hot')],
  ],
  'app-de-accu': [
    [['Milliampère-uur maal volt: de wattuur.', 'Milliamp-hours times volts: the watt-hours.'],
      tag(14, 48, 70, '10 000 mAh', 'paper') + tx(96, 63, '×', 'mid small') + tag(108, 48, 50, L('3,7 V', '3.7 V'), 'paper') + tx(170, 63, '=', 'mid small') + tag(180, 48, 50, '37 Wh', 'part')],
    [['Eerst veel stroom, aan het eind een rustige spanning.', 'Lots of current first, a steady voltage at the end.'],
      line('M14 104H226', 'w fine') + line('M20 30H120Q160 40 220 96', 'arrow hot') + line('M20 90Q70 50 120 34H220', 'sig') + tx(60, 24, L('stroom', 'current'), 'mid tiny') + tx(180, 28, L('spanning', 'voltage'), 'mid tiny')],
  ],
  'app-soorten-batterijen': [
    [['Bij veel stroom zakt de spanning even in.', 'With lots of current the voltage sags for a moment.'],
      line('M14 40H90V80H130V40H226', 'sig') + line('M14 104H226', 'w fine') + tx(110, 96, L('flits', 'flash'), 'mid tiny')],
    [['Sorteren, en dan komen de metalen er weer uit.', 'Sorting, and then the metals come out again.'],
      box(14, 40, 60, 50, 'paper', 4) + Array.from({ length: 6 }, (_, i) => box(20 + (i % 3) * 16, 50 + Math.floor(i / 3) * 18, 10, 14, 'part', 2)).join('') + arrow(78, 65, 110, 65) + [0, 1, 2].map((i) => dot(140 + i * 30, 65, i === 1 ? 'hot' : 'part', 10)).join('')],
  ],
  'app-waarom-een-accu-slijt': [
    [['Gezondheid: hoeveel hij nog bevat vergeleken met nieuw.', 'Health: how much it still holds compared with new.'],
      box(40, 40, 150, 40, 'paper', 6) + box(46, 46, 110, 28, 'hot', 3) + box(190, 52, 8, 16, 'paper', 2) + tx(101, 64, '80 %', 'mid small')],
    [['IJzerfosfaat: minder per kilo, maar veel meer keren laden.', 'Iron phosphate: less per kilo, but many more charges.'],
      bars([[L('NMC', 'NMC'), 28, L('1000 ×', '1000 ×')], [L('LFP', 'LFP'), 110, L('4000 ×', '4000 ×'), 'hot']], 30, 40)],
  ],
  'app-wat-er-in-een-batterij-gebeurt': [
    [['Naast elkaar: dezelfde spanning, maar langer.', 'Side by side: the same voltage, but longer.'],
      [0, 1, 2].map((i) => box(60 + i * 44, 30, 24, 60, 'part', 3)).join('') + line('M72 24H182M72 96H182', 'w') + tx(120, 116, L('1,5 V', '1.5 V'), 'mid tiny')],
    [['Ook in de la loopt een batterij langzaam leeg.', 'Even in the drawer a battery slowly runs down.'],
      bars([[L('wegwerp', 'disposable'), 107, '97 %'], [L('oud oplaadbaar', 'old rechargeable'), 40, '35 %', 'hot']], 30, 40)],
  ],
  'app-stroom-uit-het-stopcontact': [
    [['Drie draden die om de beurt het hardst duwen.', 'Three wires that take turns pushing hardest.'],
      wave(14, 60, 210, 30, 2, 'sig') + '<path d="M14 60' + Array.from({ length: 43 }, (_, i) => 'L' + (14 + i * 5) + ' ' + (60 - 30 * Math.sin((i * 5 / 105) * 2 * Math.PI + 2.09)).toFixed(1)).join('') + '" class="arrow hot"/>' + '<path d="M14 60' + Array.from({ length: 43 }, (_, i) => 'L' + (14 + i * 5) + ' ' + (60 - 30 * Math.sin((i * 5 / 105) * 2 * Math.PI + 4.19)).toFixed(1)).join('') + '" class="w fine"/>'],
    [['De toppen zijn ruim 320 volt, het gemiddelde 230.', 'The peaks are over 320 volts, the average 230.'],
      wave(14, 60, 210, 44, 2, 'sig') + line('M14 30H226', 'hot') + line('M14 16H226', 'w fine') + tx(226, 28, '230', 'tiny') + tx(226, 14, '325', 'tiny')],
  ],
  'app-transformator-en-oplader': [
    [['Eerst afspreken: dan 5, 9 of 20 volt over dezelfde kabel.', 'Agree first: then 5, 9 or 20 volts over the same cable.'],
      box(14, 40, 50, 40, 'part', 6) + line('M64 60H170', 'w') + box(170, 44, 50, 32, 'chip', 4) + ['5 V', '9 V', '20 V'].map((s, i) => tag(74 + i * 32, 28, 28, s, i === 2 ? 'hot' : 'paper')).join('')],
    [['Twee spoelen met lucht ertussen: draadloos laden.', 'Two coils with air in between: wireless charging.'],
      box(60, 76, 120, 16, 'part', 6) + box(70, 30, 100, 28, 'chip', 6) + wave(80, 67, 80, 3, 6, 'hot')],
  ],
  'app-veilig-met-stroom-thuis': [
    [['Kriebel, niet meer loslaten, gevaar voor het hart.', 'Tingle, cannot let go, danger for the heart.'],
      bars([[L('voelen', 'feel'), 2, L('0,5 mA', '0.5 mA')], [L('vastzitten', 'cannot let go'), 22, '10 mA'], [L('aardlek', 'RCD'), 66, '30 mA', 'hot'], [L('hart', 'heart'), 110, '50 mA']], 10, 27)],
    [['Door een klein contactpuntje moet alle stroom: daar wordt het heet.', 'All current has to pass a tiny contact point: it gets hot there.'],
      line('M14 60H110', 'w') + line('M130 60H226', 'w') + dot(120, 60, 'hot', 8) + line('M110 60L120 60L130 60', 'w fine')],
  ],
  'app-de-dynamo': [
    [['Vijftig keer per seconde komt een pool langs.', 'Fifty times per second a pole passes.'],
      '<circle cx="80" cy="60" r="44" class="part"/>' + '<circle cx="80" cy="60" r="26" class="paper"/>' + dot(80, 34, 'hot', 7) + dot(80, 86, 'on', 7) + wave(140, 60, 86, 22, 2, 'sig')],
    [['In de naaf draaien magneten rond een vaste spoel.', 'In the hub magnets turn around a fixed coil.'],
      '<circle cx="120" cy="60" r="50" class="w fine"/>' + '<circle cx="120" cy="60" r="20" class="part"/>' + Array.from({ length: 12 }, (_, i) => dot(120 + 26 * Math.cos(i * Math.PI / 6), 60 + 26 * Math.sin(i * Math.PI / 6), i % 2 ? 'hot' : 'on', 3)).join('')],
  ],
  'app-de-elektrische-fiets-en-auto': [
    [['Snel tot 80 procent, daarna veel rustiger.', 'Fast to 80 percent, then much calmer.'],
      line('M14 104H226', 'w fine') + line('M20 100L140 30Q180 22 220 18', 'sig') + line('M140 24V104', 'w fine') + tx(140, 116, '80 %', 'mid tiny')],
    [['Een elektromotor geeft al vanaf stilstand zijn volle kracht.', 'An electric motor gives full force right from standstill.'],
      line('M14 104H226M14 104V14', 'w fine') + line('M14 30H130Q170 40 220 90', 'arrow hot') + line('M14 100Q80 40 150 46Q190 50 220 70', 'sig')],
  ],
  'app-de-elektromotor': [
    [['Een kooitje van staven draait achter het veld aan.', 'A little cage of bars turns after the field.'],
      '<circle cx="120" cy="60" r="48" class="part"/>' + box(96, 34, 48, 52, 'paper', 3) + [0, 1, 2, 3].map((i) => line('M' + (102 + i * 12) + ' 34V86', 'w')).join('') + arrow(176, 30, 196, 60, 'arrow hot')],
    [['Kort kan veel meer dan altijd; daarna moet hij afkoelen.', 'Briefly it can do much more than always; then it must cool.'],
      bars([[L('altijd', 'always'), 55, '100 kW'], [L('kort', 'briefly'), 110, '200 kW', 'hot']], 30, 40)],
  ],
  'app-stroom-maakt-een-magneet': [
    [['Een kleine stroom in de spoel trekt het contact dicht.', 'A small current in the coil pulls the contact closed.'],
      box(30, 50, 40, 50, 'part', 3) + [0, 1, 2, 3].map((i) => line('M30 ' + (58 + i * 10) + 'H70', 'w fine')).join('') + line('M60 40L150 30', 'w') + dot(150, 30, 'hot', 5) + line('M150 46H220', 'w') + dot(150, 46, 'part', 4)],
    [['Een spoel bij een magneet laat de kegel trillen.', 'A coil near a magnet makes the cone vibrate.'],
      box(30, 40, 30, 40, 'chip', 3) + box(62, 48, 16, 24, 'hot', 2) + line('M78 50L130 20V100L78 70', 'w') + wave(150, 60, 70, 10, 3, 'sig')],
  ],
  'app-vak-accu-doorgerekend': [
    [['1C is vol in een uur, 2C in een half uur.', '1C is full in an hour, 2C in half an hour.'],
      bars([[L('0,5C', '0.5C'), 110, L('2 u', '2 h')], ['1C', 55, L('1 u', '1 h')], ['2C', 28, L('½ u', '½ h'), 'hot']])],
  ],
  'app-vak-een-motor-regelen': [
    [['Zes schakelaars zetten de drie spoelen om de beurt aan.', 'Six switches turn the three coils on in turn.'],
      [0, 1, 2].map((i) => box(30 + i * 40, 20, 24, 24, i === 0 ? 'hot' : 'paper', 3) + box(30 + i * 40, 76, 24, 24, i === 1 ? 'hot' : 'paper', 3) + line('M' + (42 + i * 40) + ' 44V76', 'w')).join('') + '<circle cx="190" cy="60" r="26" class="part"/>'],
  ],
  'app-vak-verlies-in-de-draad': [
    [['Op een lange, dunne kabel valt onderweg spanning weg.', 'On a long, thin cable voltage is lost on the way.'],
      line('M20 40L220 64', 'sig') + line('M20 104H220', 'w fine') + tx(20, 30, '230 V', 'tiny') + tx(220, 56, '223 V', 'end tiny')],
  ],
  'app-vak-zonnepaneel-op-zijn-best': [
    [['Per paneel een eigen kastje dat het beste punt zoekt.', 'Per panel its own box that finds the best point.'],
      [0, 1, 2, 3].map((i) => box(20 + i * 52, 24, 44, 56, i === 1 ? 'on' : 'chip', 3) + box(32 + i * 52, 86, 20, 14, 'hot', 2)).join('')],
  ],
  'app-de-slimme-meter': [
    [['Elk uur een andere prijs: draai op de goedkope uren.', 'A different price every hour: run in the cheap hours.'],
      [5, 4, 4, 4, 5, 7, 9, 8, 6, 4, 2, 1, 1, 2, 3, 5, 8, 10, 10, 9, 8, 7, 6, 5].map((h, i) => box(14 + i * 9, 104 - h * 8, 7, h * 8, h < 3 ? 'hot' : 'part', 1)).join('')],
    [['Het poortje geeft gegevens alleen naar buiten, niet naar binnen.', 'The port only gives data out, not in.'],
      box(30, 24, 70, 76, 'paper', 4) + box(46, 40, 38, 16, 'chip', 2) + box(96, 70, 8, 12, 'hot', 1) + arrow(108, 76, 170, 76, 'arrow hot') + box(174, 60, 46, 32, 'part', 4)],
  ],
  'app-de-windmolen': [
    [['Op zee: grote molens op palen, een kabel naar het land.', 'At sea: big turbines on piles, a cable to land.'],
      wave(10, 70, 160, 3, 8) + [40, 100].map((x) => line('M' + x + ' 104V30M' + x + ' 30l-16 -14M' + x + ' 30l20 -6M' + x + ' 30l-2 22', 'w')).join('') + line('M100 104H230', 'hot') + box(200, 60, 30, 44, 'paper', 2)],
    [['Achter een molen waait het minder: het zog.', 'Behind a turbine the wind is weaker: the wake.'],
      line('M50 30V100M50 30l-12 -12M50 30l16 -4', 'w') + '<path d="M56 40L200 20V100L56 80Z" class="paper"/>' + line('M170 40V100M170 40l-12 -12M170 40l16 -4', 'w') + [30, 60, 90].map((y) => arrow(10, y, 40, y)).join('')],
  ],
  'app-energie-opslaan': [
    [['Vermogen is hoe hard, energie is hoeveel: samen de duur.', 'Power is how hard, energy is how much: together the duration.'],
      box(40, 30, 160, 60, 'paper', 4) + line('M40 104H200', 'w') + line('M30 30V90', 'hot') + tx(120, 64, L('2 uur', '2 hours'), 'mid small') + tx(30, 22, '100 MW', 'tiny')],
    [['Accu bijna alles terug, waterstof ongeveer een derde.', 'Battery almost all back, hydrogen about a third.'],
      bars([[L('accu', 'battery'), 99, '90 %'], [L('pompen', 'pumped'), 83, '75 %'], [L('waterstof', 'hydrogen'), 38, '35 %', 'hot']])],
  ],
  'app-het-stroomnet': [
    [['Landelijk net, regionaal net, en de leverancier zonder kabels.', 'National grid, regional grid, and the supplier without cables.'],
      line('M20 30H220', 'w') + line('M60 30V70H180V30', 'w fine') + [80, 120, 160].map((x) => box(x - 10, 80, 20, 20, 'paper', 2) + line('M' + x + ' 70V80', 'w fine')).join('') + tag(160, 2, 70, L('leverancier', 'supplier'), 'hot')],
    [['Eerst een klein eiland onder spanning, dan steeds meer.', 'First a small island energised, then more and more.'],
      dot(120, 60, 'hot', 10) + '<circle cx="120" cy="60" r="28" class="w fine"/>' + '<circle cx="120" cy="60" r="48" class="w fine"/>' + [[92, 40], [150, 70], [80, 96], [168, 30]].map(([x, y]) => dot(x, y, 'part', 5)).join('')],
  ],
  'app-het-zonnepaneel': [
    [['In het lab 430 watt, op het dak meestal minder.', 'In the lab 430 watts, on the roof usually less.'],
      bars([[L('lab', 'lab'), 110, '430 W'], [L('zomerdag', 'summer day'), 78, '300 W', 'hot']], 30, 40)],
    [['Elk jaar een halve procent minder.', 'Half a percent less every year.'],
      line('M20 104H226M20 104V14', 'w fine') + line('M20 24L220 38', 'sig') + tx(220, 30, '88 %', 'end tiny') + tx(220, 116, L('25 jaar', '25 years'), 'end tiny')],
  ],
  'app-vraag-en-aanbod': [
    [['Bij te veel zon en wind zakt de prijs onder nul.', 'With too much sun and wind the price drops below zero.'],
      line('M14 60H226', 'w fine') + line('M14 40Q60 30 90 50T130 90T170 50T226 30', 'sig') + box(104, 60, 50, 36, 'hot', 2)],
    [['Een dag vooraf schatten, vandaag bijsturen.', 'Estimate a day ahead, adjust today.'],
      tag(20, 48, 80, L('morgen', 'tomorrow'), 'paper') + arrow(104, 59, 136, 59) + tag(140, 48, 80, L('vandaag', 'today'), 'hot')],
    [['De ovenklok telt de trillingen en loopt zes minuten achter.', 'The oven clock counts the vibrations and runs six minutes slow.'],
      wave(14, 60, 70, 16, 3) + arrow(90, 60, 110, 60) + box(116, 34, 52, 50, 'paper', 4) + tx(142, 64, '12:00', 'mid small') + box(180, 34, 52, 50, 'part', 4) + tx(206, 64, '12:06', 'mid small') +
      tx(142, 100, L('oven', 'oven'), 'mid tiny') + tx(206, 100, L('echte tijd', 'real time'), 'mid tiny')],
  ],
  'app-zonnestroom-over-dag-en-jaar': [
    [['Per wattpiek ongeveer 0,9 kilowattuur per jaar.', 'Per watt-peak about 0.9 kilowatt-hours per year.'],
      tag(20, 48, 70, '400 Wp', 'paper') + arrow(94, 59, 126, 59) + tag(130, 48, 90, '360 kWh', 'part')],
    [['Te hoge spanning in de straat: de omvormer stopt even.', 'Too high voltage in the street: the inverter stops for a moment.'],
      line('M14 30H226', 'hot') + line('M14 100Q80 90 120 50Q150 20 170 34', 'sig') + line('M170 34L180 100', 'sig') + tx(226, 24, '253 V', 'end tiny')],
  ],
};
