/**
 * Tekeningen bij het pad Energie en elektriciteit, delen Energie thuis (42-8) en Water in huis (42-9).
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van lesson-art-energie.ts.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const path = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => path('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 'arrow');
const dot = (x: number, y: number, r: number, cls = 'part'): string => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
const lab = (x: number, y: number, s: string): string => tx(x, y, s, 'mid tiny');
/** Een pijl met een kop naar rechts. */
const pijl = (x1: number, y: number, x2: number): string => arrow(x1, y, x2, y) + path('M' + (x2 - 6) + ' ' + (y - 5) + 'L' + x2 + ' ' + y + 'L' + (x2 - 6) + ' ' + (y + 5), 'arrow');
/** Drie golvende warmtestreepjes vanaf (x, y). */
const warmte = (x: number, y: number): string => [0, 8, 16].map((d) => path('M' + (x + d) + ' ' + y + 'q-4 -6 0 -12q4 -6 0 -12', 'heat')).join('');
/** Een huisje met de onderkant links op (x, y). */
const huis = (x: number, y: number, w = 40, h = 30): string => path('M' + x + ' ' + y + 'v' + -h + 'l' + w / 2 + ' ' + -w / 2.5 + 'l' + w / 2 + ' ' + w / 2.5 + 'v' + h + 'z', 'house');
/** Een staaf, onderkant op y. */
const staaf = (x: number, y: number, w: number, h: number, cls = 'bar'): string => '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" class="' + cls + '"/>';
/** Een meter met een venstertje en een getal. */
const meter = (x: number, y: number, s: string): string => box(x, y, 56, 40, 'part') + box(x + 6, y + 8, 44, 14, 'paper') + lab(x + 28, y + 19, s);
/** Een vallende druppel. */
const druppel = (x: number, y: number): string => '<path d="M' + x + ' ' + y + 'q-5 8 0 11q5 -3 0 -11z" class="drop"/>';
/** Water in een bak: een vlak met een golfje erop. */
const water = (x: number, y: number, w: number, h: number): string => staaf(x, y + h, w, h) + path('M' + x + ' ' + y + 'q' + w / 8 + ' -4 ' + w / 4 + ' 0t' + w / 4 + ' 0t' + w / 4 + ' 0t' + w / 4 + ' 0', 'sig');
/** Een kraan met de uitloop naar beneden op (x, y). */
const kraan = (x: number, y: number): string => path('M' + (x - 30) + ' ' + (y - 14) + 'h30v14', 'w thick') + box(x - 22, y - 24, 10, 8, 'chip');
/** Een lamp: bol met voetje. */
const lamp = (x: number, y: number): string => dot(x, y, 10, 'lamp on') + box(x - 5, y + 9, 10, 8, 'part');
/** Een radiator met ribben. */
const radiator = (x: number, y: number): string => [0, 10, 20, 30].map((d) => box(x + d, y, 8, 36, 'part')).join('') + path('M' + x + ' ' + (y + 6) + 'h38M' + x + ' ' + (y + 30) + 'h38', 'w');
/** Een vlammetje met de voet op (x, y). */
const vlam = (x: number, y: number): string => path('M' + x + ' ' + y + 'c-10 0 -12 -12 -4 -22c0 8 6 8 6 2c4 6 10 10 2 20z', 'hot');
/** Een douchekop met stralen. */
const douche = (x: number, y: number): string => path('M' + (x - 30) + ' ' + (y - 20) + 'h30v10', 'w thick') + path('M' + (x - 10) + ' ' + y + 'h20l-4 -10h-12z', 'part') + [-6, 0, 6].map((d) => druppel(x + d, y + 6)).join('');
/** Een poppetje met de voeten op (x, y). */
const mens = (x: number, y: number): string => dot(x, y - 36, 6) + path('M' + x + ' ' + (y - 30) + 'v18l-7 12M' + x + ' ' + (y - 12) + 'l7 12M' + (x - 9) + ' ' + (y - 24) + 'h18');
/** Een buis van links naar rechts. */
const buis = (x1: number, y: number, x2: number): string => path('M' + x1 + ' ' + y + 'H' + x2, 'w thick');

export const ENERGIE_THUIS_ART: Record<string, Art[]> = {
  /* ---------------------------------------------------------------- Energie thuis */
  'energie-energie-in-huis': [
    [['In de meterkast tellen twee meters: stroom in kilowattuur en gas in kuub.', 'In the meter cupboard two meters count: electricity in kilowatt-hours and gas in cubic metres.'],
      box(20, 10, 200, 100, 'paper') + meter(40, 34, '1747 kWh') + meter(144, 34, '928 m³') + lab(68, 92, L('stroom', 'electricity')) + lab(172, 92, L('gas', 'gas'))],
    [['Een kuub gas geeft zo’n 10 kilowattuur warmte: het gas is vijf keer zoveel energie als de stroom.', 'A cubic metre of gas gives about 10 kilowatt-hours of heat: the gas is five times as much energy as the electricity.'],
      staaf(50, 100, 40, 18) + staaf(150, 100, 40, 90, 'bar hot') + path('M30 100H210', 'w') + lab(70, 112, L('stroom', 'electricity')) + lab(170, 112, L('gas', 'gas')) + lab(70, 76, '1750 kWh') + lab(120, 40, '9000 kWh')],
    [['Ruim driekwart van het gas gaat naar verwarmen, zo’n vijfde naar warm water.', 'More than three quarters of the gas goes into heating, about a fifth into hot water.'],
      staaf(30, 100, 140, 30, 'bar hot') + staaf(170, 100, 36, 30) + staaf(206, 100, 6, 30, 'bar strong') + lab(100, 60, L('verwarmen', 'heating')) + lab(188, 60, L('warm water', 'hot water')) + lab(209, 112, L('koken', 'cooking'))],
    [['Veel watt of heel veel uren: allebei tellen ze mee.', 'Many watts or a great many hours: both count.'],
      box(24, 40, 50, 50, 'part') + warmte(36, 36) + lab(49, 104, L('droger: veel watt', 'dryer: many watts')) + box(150, 30, 44, 60, 'part') + path('M150 56h44', 'w') +
      dot(210, 30, 10, 'paper') + path('M210 22v8h6', 'w') + lab(172, 104, L('koelkast: veel uren', 'fridge: many hours'))],
    [['Een warmtepomp en zonnepanelen: meer stroom, maar veel minder energie in totaal.', 'A heat pump and solar panels: more electricity, but much less energy in total.'],
      huis(70, 100, 100, 46) + path('M80 54l30 -24l10 8l-30 24z', 'part') + box(178, 70, 40, 30, 'part') + dot(198, 85, 9, 'paper') + path('M190 85h16M198 77v16', 'w fine') +
      lab(198, 112, L('warmtepomp', 'heat pump')) + lab(186, 30, L('zonnepanelen', 'solar panels'))],
  ],
  'energie-sluipverbruik': [
    [['Een tv in de wachtstand: een klein stukje blijft luisteren naar de afstandsbediening.', 'A TV in standby: a small part keeps listening for the remote control.'],
      box(40, 20, 110, 70, 'part') + box(48, 28, 94, 54, 'paper') + dot(140, 86, 3, 'lamp on') + box(190, 50, 20, 40, 'part') + path('M180 60q-10 10 0 20M172 54q-16 16 0 32', 'sig dash') + lab(95, 106, L('wachtstand', 'standby'))],
    [['1 watt dag en nacht is 8760 wattuur: bijna 9 kilowattuur per jaar.', '1 watt day and night is 8760 watt-hours: almost 9 kilowatt-hours a year.'],
      dot(60, 60, 34, 'paper') + path('M60 60V34M60 60l18 10', 'w') + lab(60, 108, '24 × 365 = 8760') + pijl(110, 60, 140) + tx(186, 66, L('8,8 kWh', '8.8 kWh'), 'mid')],
    [['De kastjes rond de televisie zijn vaak de grootste stille gebruikers.', 'The boxes around the television are often the biggest quiet users.'],
      box(60, 14, 120, 60, 'part') + box(40, 84, 44, 16, 'part') + box(98, 84, 44, 16, 'part') + box(156, 84, 44, 16, 'part') + [62, 120, 178].map((x) => dot(x + 16, 92, 2, 'lamp on')).join('') +
      lab(62, 112, L('decoder', 'decoder')) + lab(120, 112, L('speler', 'player')) + lab(178, 112, L('spelcomputer', 'console'))],
    [['Midden in de nacht wijst de slimme meter aan wat altijd doorloopt.', 'In the middle of the night the smart meter shows what always keeps running.'],
      dot(50, 40, 14, 'paper') + path('M44 34a10 10 0 1 0 12 12a8 8 0 0 1 -12 -12z', 'part') + lab(50, 70, '03:00') + meter(120, 40, '120 W') + lab(148, 98, L('slimme meter', 'smart meter'))],
    [['Zet groepen één voor één uit en kijk hoeveel de meter zakt.', 'Switch groups off one by one and watch how much the meter drops.'],
      box(20, 20, 90, 80, 'part') + [0, 1, 2, 3].map((i) => box(30 + i * 20, 40, 12, 24, i === 2 ? 'paper' : 'chip')).join('') + lab(65, 82, L('groepen', 'groups')) +
      pijl(120, 60, 150) + meter(160, 40, '45 W')],
  ],
  'energie-wat-een-apparaat-kost': [
    [['Kilowattuur maal prijs: 200 kilowattuur maal 30 cent is 60 euro.', 'Kilowatt-hours times price: 200 kilowatt-hours times 30 cents is 60 euros.'],
      tx(40, 66, '200 kWh', 'mid') + tx(96, 66, '×', 'mid') + tx(140, 66, L('€ 0,30', '€ 0.30'), 'mid') + tx(180, 66, '=', 'mid') + tx(212, 66, '€ 60', 'mid')],
    [['Het energielabel: een letter van A tot G en het verbruik per jaar.', 'The energy label: a letter from A to G and the use per year.'],
      box(60, 6, 120, 108, 'paper') + ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((c, i) => staaf(84, 20 + i * 11, 30 + i * 8, 9, i < 3 ? 'bar strong' : i > 4 ? 'bar hot' : 'bar') + tx(72, 18 + i * 11, c, 'tiny')).join('') + lab(140, 104, '150 kWh')],
    [['Duurder in de winkel kan goedkoper zijn over vijftien jaar.', 'More expensive in the shop can be cheaper over fifteen years.'],
      path('M30 100H220M30 100V14', 'w') + path('M30 70L210 20', 'sig') + path('M30 50L210 46', 'arrow') + lab(200, 14, L('oud', 'old')) + lab(200, 58, L('zuinig', 'efficient')) + lab(125, 112, L('15 jaar', '15 years'))],
    [['Op een zonnige middag is stroom goedkoop, op een koude avond duur.', 'On a sunny afternoon electricity is cheap, on a cold evening expensive.'],
      path('M20 100H224', 'w') + [30, 26, 24, 22, 14, 8, 6, 10, 26, 40, 44, 34].map((h, i) => staaf(24 + i * 16, 100, 12, h * 1.8, h < 15 ? 'bar strong' : h > 35 ? 'bar hot' : 'bar')).join('') + lab(104, 112, L('middag', 'afternoon')) + lab(184, 112, L('avond', 'evening'))],
    [['Een oude vriezer kost 120 euro per jaar, een nieuwe 45 euro.', 'An old freezer costs 120 euros a year, a new one 45 euros.'],
      box(40, 20, 50, 80, 'part') + box(150, 20, 50, 80, 'part') + path('M46 40h38M156 40h38', 'w') + lab(65, 112, '€ 120') + lab(175, 112, '€ 45') + lab(65, 14, L('oud', 'old')) + lab(175, 14, L('nieuw', 'new'))],
  ],
  'energie-verwarmen-met-gas': [
    [['De ketel maakt water warm; een pompje stuurt het door de radiatoren.', 'The boiler heats water; a small pump sends it through the radiators.'],
      box(20, 30, 46, 60, 'part') + vlam(43, 82) + path('M66 44H150V60M66 80H150V96', 'w thick') + radiator(150, 56) + warmte(204, 70) + lab(43, 104, L('ketel', 'boiler')) + lab(169, 104, L('radiator', 'radiator'))],
    [['Een HR-ketel koelt de damp tot water; daarom druppelt er een slangetje.', 'A condensing boiler cools the vapour into water; that is why a small hose drips.'],
      box(80, 16, 70, 80, 'part') + vlam(115, 80) + path('M115 16V4', 'w thick') + path('M108 4q4 -4 8 0', 'heat') + path('M115 96v10', 'w') + druppel(115, 106) + lab(190, 60, L('damp → water', 'vapour → water'))],
    [['De thermostaat meet, vergelijkt en zet de ketel aan of uit.', 'The thermostat measures, compares and switches the boiler on or off.'],
      dot(60, 60, 30, 'paper') + tx(60, 66, '20°', 'mid') + pijl(100, 60, 140) + box(150, 34, 46, 56, 'part') + vlam(173, 82) + lab(60, 108, L('thermostaat', 'thermostat')) + lab(173, 108, L('ketel', 'boiler'))],
    [['Het gas komt nu door pijpleidingen en per schip uit andere landen.', 'The gas now comes through pipelines and by ship from other countries.'],
      path('M10 60H120', 'w thick') + lab(60, 50, L('pijpleiding', 'pipeline')) + path('M140 80h80l-10 16h-60z', 'part') + dot(160, 72, 8, 'paper') + dot(180, 72, 8, 'paper') + dot(200, 72, 8, 'paper') + lab(180, 112, L('vloeibaar gas', 'liquid gas'))],
    [['900 kuub gas is zo’n 9000 kilowattuur warmte en 1600 kilo koolstofdioxide.', '900 cubic metres of gas is about 9000 kilowatt-hours of heat and 1600 kilos of carbon dioxide.'],
      huis(20, 100, 70, 40) + tx(55, 80, '900 m³', 'mid tiny') + pijl(100, 60, 130) + lab(180, 46, '9000 kWh') + lab(180, 80, '1600 kg CO₂')],
  ],
  'energie-warm-water': [
    [['Een liter water één graad warmer maken kost 4,2 kilojoule.', 'Making a litre of water one degree warmer takes 4.2 kilojoules.'],
      box(40, 30, 50, 70, 'paper') + water(42, 56, 46, 42) + lab(65, 112, '1 l') + pijl(110, 64, 140) + tx(186, 70, L('4,2 kJ / °C', '4.2 kJ / °C'), 'mid')],
    [['Een douchebeurt: 7,4 minuten maal 7,7 liter per minuut is 57 liter.', 'A shower: 7.4 minutes times 7.7 litres per minute is 57 litres.'],
      douche(70, 40) + mens(70, 108) + lab(170, 50, L('7,4 min × 7,7 l', '7.4 min × 7.7 l')) + lab(170, 76, '= 57 l ≈ 2 kWh')],
    [['Een combiketel maakt warm water op het moment zelf; een boiler houdt een voorraad warm.', 'A combi boiler heats water on the spot; a hot water tank keeps a store warm.'],
      box(30, 20, 50, 70, 'part') + vlam(55, 80) + lab(55, 104, L('combiketel', 'combi boiler')) + box(150, 10, 60, 90, 'paper') + water(152, 24, 56, 74) + lab(180, 112, L('boiler', 'tank'))],
    [['Een douchewarmtewisselaar: het warme afvoerwater geeft warmte aan het koude toevoerwater.', 'A shower heat exchanger: the warm drain water gives heat to the cold supply water.'],
      path('M100 10V110', 'w thick') + path('M110 10V110', 'sig') + arrow(96, 20, 96, 100) + arrow(116, 100, 116, 20) + lab(60, 60, L('35° omlaag', '35° down')) + lab(170, 60, L('10° → 22° omhoog', '10° → 22° up'))],
    [['Twee minuten korter: 16 liter per dag, zo’n 190 kilowattuur per jaar.', 'Two minutes shorter: 16 litres a day, about 190 kilowatt-hours a year.'],
      dot(60, 60, 34, 'paper') + path('M60 60V32M60 60A28 28 0 0 1 84 46', 'w') + path('M60 32A28 28 0 0 1 84 46L60 60z', 'bar strong') + lab(60, 108, L('2 minuten', '2 minutes')) + pijl(110, 60, 140) + lab(186, 54, L('16 l / dag', '16 l / day')) + lab(186, 78, L('190 kWh / jaar', '190 kWh / year'))],
  ],
  /* ---------------------------------------------------------------- Water in huis */
  'energie-drinkwater-maken': [
    [['Regen zakt de grond in en wordt grondwater.', 'Rain sinks into the ground and becomes groundwater.'],
      path('M40 30q10 -14 26 -6q14 -8 24 6q10 2 6 12h-56q-8 -6 0 -12z', 'paper') + druppel(56, 48) + druppel(72, 48) + path('M10 70H230', 'w') + '<rect x="10" y="70" width="220" height="40" class="sand"/>' + water(10, 92, 220, 18) + lab(120, 86, L('grondwater', 'groundwater'))],
    [['Rivierwater wordt soms eerst in de duinen gelaten, die het verder filteren.', 'River water is sometimes first let into the dunes, which filter it further.'],
      water(10, 80, 70, 30) + lab(45, 70, L('rivier', 'river')) + pijl(84, 90, 110) + path('M110 110q40 -70 120 0z', 'sand') + druppel(150, 60) + druppel(180, 64) + lab(170, 112, L('duinen', 'dunes'))],
    [['Zuiveren in stappen: bezinken, door zand, door kool.', 'Cleaning in steps: settling, through sand, through carbon.'],
      [[20, 'paper', L('bezinken', 'settling')], [96, 'sand', L('zand', 'sand')], [172, 'chip', L('kool', 'carbon')]].map(([x, c, s]) => box(+x, 30, 50, 60, 'paper') + '<rect x="' + (+x + 4) + '" y="60" width="42" height="26" class="' + c + '"/>' + lab(+x + 25, 104, String(s))).join('') + pijl(72, 50, 92) + pijl(148, 50, 168)],
    [['Ultraviolet licht maakt kiemen onschadelijk, zonder chloor.', 'Ultraviolet light makes germs harmless, without chlorine.'],
      buis(10, 60, 230) + box(90, 40, 60, 40, 'paper') + path('M100 50v20M110 50v20M120 50v20M130 50v20M140 50v20', 'sig') + lab(120, 96, L('UV-lampen', 'UV lamps')) + pijl(20, 30, 70) + lab(45, 20, L('water', 'water'))],
    [['Nieuwe stoffen: een vlies met heel kleine gaatjes houdt ze tegen.', 'New substances: a membrane with very small holes holds them back.'],
      path('M120 10V110', 'w thick') + path('M120 10V110', 'sig dash') + [30, 50, 70, 90].map((y) => dot(80, y, 5, 'hot') + dot(170, y + 6, 3, 'drop')).join('') + lab(60, 112, L('stoffen', 'substances')) + lab(180, 112, L('schoon water', 'clean water'))],
  ],
  'energie-water-onder-druk': [
    [['Water in de leiding wordt de hele tijd aangeduwd: dat heet druk.', 'Water in the pipe is pushed all the time: that is called pressure.'],
      buis(10, 50, 160) + kraan(190, 64) + druppel(190, 70) + druppel(190, 86) + pijl(30, 36, 80) + lab(60, 26, L('druk', 'pressure'))],
    [['Elke 10 meter water boven je geeft 1 bar extra druk.', 'Every 10 metres of water above you gives 1 bar of extra pressure.'],
      box(80, 6, 80, 108, 'paper') + water(82, 10, 76, 102) + path('M70 10V112M66 10h8M66 61h8M66 112h8', 'w') + lab(50, 38, '10 m') + lab(50, 90, '10 m') + lab(200, 61, '1 bar') + lab(200, 112, '2 bar')],
    [['Een watertoren: het water stroomt vanzelf naar de huizen.', 'A water tower: the water flows by itself to the houses.'],
      box(30, 10, 50, 30, 'paper') + water(32, 16, 46, 22) + path('M42 40V110M68 40V110', 'w') + path('M55 110H200', 'w thick') + huis(140, 106, 30, 24) + huis(186, 106, 30, 24) + lab(55, 6, L('watertoren', 'water tower'))],
    [['Hoge gebouwen hebben een eigen pomp voor de bovenste verdiepingen.', 'Tall buildings have their own pump for the top floors.'],
      box(130, 8, 60, 102, 'part') + [0, 1, 2, 3, 4].map((i) => path('M136 ' + (20 + i * 18) + 'h48', 'w fine')).join('') + dot(160, 102, 6, 'chip') + path('M10 110H130', 'w thick') + path('M160 96V16', 'sig') + lab(60, 100, L('straat', 'street')) + lab(160, 118, L('pomp', 'pump'))],
    [['Een lek sist: microfoons op de buis horen waar het zit.', 'A leak hisses: microphones on the pipe hear where it is.'],
      buis(10, 70, 230) + druppel(120, 76) + path('M112 58q8 -8 16 0M106 50q14 -14 28 0', 'sig dash') + box(30, 50, 14, 14, 'chip') + box(196, 50, 14, 14, 'chip') + lab(37, 92, L('microfoon', 'microphone')) + lab(203, 92, L('microfoon', 'microphone'))],
  ],
  'energie-hoeveel-water': [
    [['Zo’n 120 liter per persoon per dag: meer dan een vol bad.', 'About 120 litres per person per day: more than a full bath.'],
      path('M40 50h140v30a20 20 0 0 1 -20 20h-100a20 20 0 0 1 -20 -20z', 'paper') + water(42, 58, 136, 30) + lab(110, 40, L('118 liter per dag', '118 litres a day'))],
    [['Liter per persoon per dag in 2021: de douche en het toilet het meest.', 'Litres per person per day in 2021: the shower and the toilet the most.'],
      path('M20 100H224', 'w') + [[46, L('douche', 'shower')], [30, L('wc', 'toilet')], [17, L('was', 'laundry')], [9, L('wastafel', 'basin')], [3, L('drinken', 'drinking')]].map(([v, s], i) => staaf(30 + i * 40, 100, 26, +v * 1.8) + lab(43 + i * 40, 112, String(s)) + lab(43 + i * 40, 94 - +v * 1.8, String(v))).join('')],
    [['Verborgen water: 130 liter voor één kopje koffie.', 'Hidden water: 130 litres for one cup of coffee.'],
      path('M50 60h40v30a10 10 0 0 1 -10 10h-20a10 10 0 0 1 -10 -10z', 'part') + path('M90 68h8a6 6 0 0 1 0 12h-8', 'w') + warmte(60, 54) + pijl(110, 80, 140) + box(150, 40, 70, 60, 'paper') + water(152, 50, 66, 48) + lab(185, 112, '130 l')],
    [['In een droge zomer zakt het grondwater en staan rivieren laag.', 'In a dry summer the groundwater falls and rivers run low.'],
      dot(40, 30, 12, 'lamp on') + path('M10 70H230', 'w') + '<rect x="10" y="70" width="220" height="40" class="sand"/>' + water(10, 102, 220, 8) + path('M120 82v14', 'arrow') + path('M114 90l6 6l6 -6', 'arrow') + lab(170, 92, L('grondwater zakt', 'groundwater falls'))],
    [['Een gezin van vier: 480 liter per dag, 175 kuub per jaar.', 'A family of four: 480 litres a day, 175 cubic metres a year.'],
      [40, 70, 100, 130].map((x) => mens(x, 100)).join('') + pijl(150, 60, 175) + lab(205, 50, L('480 l / dag', '480 l / day')) + lab(205, 76, L('175 m³ / jaar', '175 m³ / year'))],
  ],
  'energie-riool-en-zuivering': [
    [['Het afvoerwater stroomt door het riool; gemalen pompen het omhoog.', 'The drain water flows through the sewer; pumping stations pump it up.'],
      huis(14, 50, 40, 30) + path('M34 50V70L120 90', 'w thick') + box(120, 70, 36, 40, 'part') + dot(138, 90, 7, 'chip') + path('M156 80L230 60', 'w thick') + lab(138, 118, L('gemaal', 'pumping station')) + lab(80, 100, L('riool', 'sewer'))],
    [['Een rooster vangt grote dingen, daarna zakt zand naar de bodem.', 'A screen catches large things, then sand sinks to the bottom.'],
      water(10, 50, 220, 50) + [70, 80, 90, 100].map((x) => path('M' + x + ' 30V104', 'w')).join('') + '<rect x="150" y="92" width="70" height="8" class="sand"/>' + lab(85, 20, L('rooster', 'screen')) + lab(185, 20, L('zand zakt', 'sand settles'))],
    [['Bacteriën eten het opgeloste vuil op; lucht borrelt erdoorheen.', 'Bacteria eat the dissolved dirt; air bubbles through.'],
      box(30, 20, 180, 86, 'paper') + water(32, 30, 176, 74) + [50, 80, 110, 140, 170, 195].map((x, i) => dot(x, 90 - (i % 3) * 20, 4, 'bubble') + dot(x + 10, 60 + (i % 2) * 20, 3, 'electron')).join('') + lab(120, 116, L('lucht en bacteriën', 'air and bacteria'))],
    [['In een gesloten tank maken bacteriën biogas uit het slib.', 'In a closed tank bacteria make biogas from the sludge.'],
      path('M60 110V40a50 24 0 0 1 100 0V110z', 'part') + '<rect x="64" y="80" width="92" height="28" class="sand"/>' + path('M110 16V4h60', 'w thick') + vlam(184, 16) + lab(110, 70, L('slib', 'sludge')) + lab(200, 34, L('biogas', 'biogas'))],
    [['Doekjes draaien zich om de pomp; vet stolt in de buis.', 'Wipes wrap around the pump; fat sets in the pipe.'],
      dot(60, 60, 26, 'part') + path('M40 46q20 30 40 0M44 70q16 -20 32 6', 'hot') + lab(60, 104, L('doekjes', 'wipes')) + buis(130, 60, 230) + box(170, 52, 26, 16, 'paper') + lab(183, 90, L('vet', 'fat'))],
  ],
  'energie-water-kost-energie': [
    [['Pompen en zuiveren kost zo’n halve kilowattuur per kuub.', 'Pumping and cleaning take about half a kilowatt-hour per cubic metre.'],
      box(20, 40, 60, 60, 'paper') + water(22, 54, 56, 44) + lab(50, 112, '1 m³') + pijl(90, 70, 120) + dot(150, 70, 16, 'part') + path('M142 70h16M150 62v16', 'w') + lab(200, 74, L('0,5 kWh', '0.5 kWh'))],
    [['Diezelfde kuub 30 graden warmer maken kost 35 kilowattuur: zeventig keer zoveel.', 'Making that same cubic metre 30 degrees warmer takes 35 kilowatt-hours: seventy times as much.'],
      path('M20 100H224', 'w') + staaf(60, 100, 40, 2) + staaf(140, 100, 40, 84, 'bar hot') + lab(80, 112, L('pompen', 'pumping')) + lab(160, 112, L('opwarmen', 'heating')) + lab(80, 90, L('0,5', '0.5')) + lab(160, 10, '35 kWh')],
    [['Een zuivering blaast lucht voor de bacteriën en maakt biogas terug.', 'A treatment plant blows air for the bacteria and makes biogas back.'],
      box(20, 40, 90, 60, 'paper') + water(22, 54, 86, 44) + [40, 64, 88].map((x) => dot(x, 80, 4, 'bubble')).join('') + pijl(116, 70, 146) + vlam(176, 90) + lab(65, 112, L('lucht', 'air')) + lab(176, 112, L('biogas', 'biogas'))],
    [['Een centrale koelt zijn stoom met rivierwater.', 'A power station cools its steam with river water.'],
      path('M40 100l10 -70h40l10 70z', 'part') + path('M60 26q6 -10 0 -18M76 26q6 -10 0 -18', 'heat') + water(10, 104, 220, 6) + path('M100 96h40v8', 'w thick') + lab(70, 118, L('koeltoren', 'cooling tower')) + lab(180, 96, L('rivier', 'river'))],
    [['Een dag water: het warme deel kost dertig keer zoveel energie als al het pompen.', 'A day of water: the hot part costs thirty times as much energy as all the pumping.'],
      path('M20 100H224', 'w') + staaf(50, 100, 40, 3) + staaf(150, 100, 40, 88, 'bar hot') + lab(70, 112, L('120 l pompen', 'pump 120 l')) + lab(170, 112, L('50 l warm', '50 l hot')) + lab(70, 90, L('0,06', '0.06')) + lab(170, 8, L('1,8 kWh', '1.8 kWh'))],
  ],
};
