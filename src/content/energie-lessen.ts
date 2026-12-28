/**
 * Pad Energie en elektriciteit (keuze Rene, 20 dec 2026): waar energie vandaan komt, wat energie is, warmte, batterijen,
 * stroom in huis, het stroomnet en motoren. Eén hoofdstuk met delen (ENERGIE_PARTS), net als Hoe apparaten werken.
 * De delen Batterijen, Stroom in huis, Zon en wind, Magneten en motoren en Energie uitgerekend stonden eerst in Hoe apparaten werken;
 * hun lessen houden hun naam (app-…), zodat voortgang en adressen blijven werken.
 * De lessen staan per deel in src/lessen/energie/; hier staan de getallen voor de proefjes (energie.ts) en komen de delen samen.
 * Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import { ENERGIE_LESSEN } from '../lessen/energie/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const ENERGIE_CHAPTER_ID = 42;
export const ENERGIE_CHAPTER = {
  key: String(ENERGIE_CHAPTER_ID),
  title: ['Energie en elektriciteit', 'Energy and electricity'] as Words,
  sub: ['Wat energie is, warmte, batterijen, stroom in huis, het stroomnet, motoren, energie thuis en water', 'What energy is, heat, batteries, power at home, the grid, motors, energy at home and water'] as Words,
  icon: 'bolt',
};

/** De delen van het hoofdstuk, elk met een eigen mijlpaal op de padpagina (sleutel '42-1', '42-2' ...). */
export const ENERGIE_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Wat energie is', 'What energy is'], sub: ['Vormen van energie, de joule, vermogen, rendement en waar het verlies blijft', 'Forms of energy, the joule, power, efficiency and where the loss goes'], first: 'energie-vormen-van-energie', nr: 1 },
  { title: ['Warmte', 'Heat'], sub: ['Warmte en temperatuur, geleiding, stroming en straling, isoleren en de warmtepomp', 'Heat and temperature, conduction, convection and radiation, insulating and the heat pump'], first: 'energie-warmte-en-temperatuur', nr: 2 },
  { title: ['Batterijen en accu’s', 'Batteries and rechargeables'], sub: ['Wat er in een batterij gebeurt, de accu, soorten batterijen en waarom een accu slijt', 'What happens inside a battery, the rechargeable battery, kinds of batteries and why a battery wears out'], first: 'app-wat-er-in-een-batterij-gebeurt', nr: 3 },
  { title: ['Stroom in huis', 'Power at home'], sub: ['Watt en kilowattuur, het stopcontact, veilig met stroom en de oplader', 'Watts and kilowatt-hours, the socket, safety with electricity and the charger'], first: 'app-watt-en-kilowattuur', nr: 4 },
  { title: ['Zon, wind en het stroomnet', 'Sun, wind and the power grid'], sub: ['Het stroomnet, zonnepanelen, windmolens, energie opslaan, het net in balans, een grote storing en de slimme meter', 'The power grid, solar panels, wind turbines, storing energy, a balanced grid, a big failure and the smart meter'], first: 'app-het-stroomnet', nr: 5 },
  { title: ['Magneten en motoren', 'Magnets and motors'], sub: ['Hoe stroom een magneet maakt, hoe een motor draait, hoe een dynamo stroom maakt, hoe een motor precies naar een stand gaat en hoe een elektrische fiets en auto rijden', 'How current makes a magnet, how a motor turns, how a dynamo makes electricity, how a motor goes exactly to a position and how an e-bike and an electric car run'], first: 'app-stroom-maakt-een-magneet', nr: 6 },
  { title: ['Energie thuis', 'Energy at home'], sub: ['Waar de energie in huis blijft, stroom die stiekem wegloopt, wat een apparaat kost, verwarmen met gas en warm water', 'Where the energy at home goes, electricity that quietly slips away, what an appliance costs, heating with gas and hot water'], first: 'energie-energie-in-huis', nr: 8 },
  { title: ['Water in huis', 'Water at home'], sub: ['Waar kraanwater vandaan komt, waarom het uit de kraan spuit, hoeveel water je gebruikt, waar het daarna heen gaat en hoeveel energie water kost', 'Where tap water comes from, why it gushes from the tap, how much water you use, where it goes afterwards and how much energy water costs'], first: 'energie-drinkwater-maken', nr: 9 },
  { title: ['Kernenergie', 'Nuclear energy'], sub: ['Energie uit een atoomkern, een kerncentrale van binnen, straling en afval, en kernfusie', 'Energy from an atomic nucleus, inside a nuclear power station, radiation and waste, and nuclear fusion'], first: 'energie-uit-een-atoomkern', nr: 10 },
  { title: ['Energie uitgerekend', 'Energy worked out'], sub: ['Een accu doorgerekend, verlies in de draad, een motor regelen, het beste punt van een zonnepaneel en stroom uit de maat, met de sommen erbij', 'A battery worked out, loss in the wire, controlling a motor, the best point of a solar panel and current out of step, with the sums included'], first: 'app-vak-accu-doorgerekend', nr: 7 },
];

/* ---------------------------------------------------------------- Gegevens voor de proefjes: Batterijen, Stroom in huis, Zon en wind, Magneten */
/** Les Wat er in een batterij gebeurt: apparaten en de spanning die ze nodig hebben; elke cel geeft CEL_VOLT. */
export const CEL_VOLT = 1.5;
export const BATTERIJ_DOELEN: { what: Words; volt: number }[] = [
  { what: ['Zaklamp', 'Torch'], volt: 3 },
  { what: ['Speelgoedauto', 'Toy car'], volt: 4.5 },
  { what: ['Rookmelder', 'Smoke detector'], volt: 9 },
];
/** Les De accu: een telefoonaccu en wat hij bij elk gebruik geeft, in milliampère. */
export const ACCU_MAH = 4000;
export const ACCU_GEBRUIK: { what: Words; ma: number }[] = [
  { what: ['Filmpje kijken met het scherm aan', 'Watching a video with the screen on'], ma: 400 },
  { what: ['Een zwaar spel spelen', 'Playing a demanding game'], ma: 800 },
  { what: ['In je zak met het scherm uit', 'In your pocket with the screen off'], ma: 20 },
];
export const ACCU_KEUZES = [5, 10, 50, 200];
/** Les Soorten batterijen: mag hij aan de lader (true) of niet? */
export const OPLADEN_MAG: { what: Words; mag: boolean }[] = [
  { what: ['Een gewone penlite met alkaline op het etiket', 'An ordinary AA battery with alkaline on the label'], mag: false },
  { what: ['Een oplaadbare penlite van 1,2 volt', 'A rechargeable 1.2-volt AA battery'], mag: true },
  { what: ['De knoopcel uit een autosleutel', 'The button cell from a car key'], mag: false },
  { what: ['De accu van je telefoon', 'The battery of your phone'], mag: true },
  { what: ['De blokbatterij uit een rookmelder', 'The block battery from a smoke detector'], mag: false },
  { what: ['De accu van een elektrische tandenborstel', 'The battery of an electric toothbrush'], mag: true },
];
/** Les Waarom een accu slijt: powerbanks (milliampère-uur, volt) en de wattuur waaruit je kiest. Tot POWERBANK_MAX mag hij mee. */
export const POWERBANKS: { mah: number; volt: number }[] = [{ mah: 10000, volt: 3.6 }, { mah: 20000, volt: 3.7 }, { mah: 50000, volt: 3.6 }];
export const POWERBANK_KEUZES = [36, 74, 180, 360, 740];
export const POWERBANK_MAX = 100;
/** Les Watt en kilowattuur: apparaten met hun watt en uren per dag. */
export const KWH_APPARATEN: { what: Words; w: number; uur: number }[] = [
  { what: ['Waterkoker, 6 minuten', 'Kettle, 6 minutes'], w: 2000, uur: 0.1 },
  { what: ['Ledlamp, 5 uur', 'LED lamp, 5 hours'], w: 8, uur: 5 },
  { what: ['Laptop, 8 uur', 'Laptop, 8 hours'], w: 50, uur: 8 },
  { what: ['Wasdroger, 1 uur', 'Tumble dryer, 1 hour'], w: 2000, uur: 1 },
];
export const KWH_KEUZES = [0.04, 0.2, 0.4, 2];
/** Les Stroom uit het stopcontact: de top van de golf in volt, en de momenten (ms) om te vinden. */
export const WISSEL_TOP = 325;
export const WISSEL_DOELEN: { what: Words; ms: number }[] = [
  { what: ['de top', 'the peak'], ms: 5 },
  { what: ['het nulpunt in het midden', 'the zero point in the middle'], ms: 10 },
  { what: ['het dal', 'the trough'], ms: 15 },
];
/** Les Transformator en oplader: de eerste spoel en de spanningen om te maken. */
export const TRAFO = { wikkelingen: 460, volt: 230 };
export const TRAFO_DOELEN = [12, 5];
/** Les Veilig met stroom thuis: wat grijpt in (een van BEVEILIGINGEN)? */
export const BEVEILIGINGEN: Words[] = [['Zekering', 'Fuse'], ['Aardlekschakelaar', 'Residual current device'], ['Aarde', 'Earth']];
export const BEVEILIG_RONDES: { wat: Words; b: number }[] = [
  { wat: ['De oven, de waterkoker en de wasdroger staan tegelijk aan op één groep.', 'The oven, the kettle and the tumble dryer are on at the same time on one group.'], b: 0 },
  { wat: ['Iemand raakt een kapot snoer aan, en de stroom gaat door hem naar de vloer.', 'Someone touches a broken cord, and the current goes through them to the floor.'], b: 1 },
  { wat: ['Binnen in de wasmachine raakt een losse draad de metalen kast. Wat voert de stroom van de kast weg?', 'Inside the washing machine a loose wire touches the metal case. What carries the current away from the case?'], b: 2 },
  { wat: ['In een oud snoer raken de twee draden elkaar, en de stroom schiet in één klap omhoog.', 'In an old cord the two wires touch, and the current shoots up in one go.'], b: 0 },
  { wat: ['Een föhn valt in een wasbak vol water, en er lekt stroom weg door het water.', 'A hairdryer falls into a basin full of water, and current leaks away through the water.'], b: 1 },
];
/** Les Het stroomnet: de stappen in de goede volgorde. */
/** Les Als het stroomnet uitvalt: het net weer opstarten, in de goede volgorde. */
export const HERSTART_STAPPEN: Words[] = [
  ['Een stuwmeer start zonder hulp van het net', 'A reservoir starts without help from the grid'],
  ['Die stroom gaat naar een grote centrale, die nu ook kan starten', 'That power goes to a big power station, which can now start too'],
  ['Eén wijk wordt aangesloten', 'One neighbourhood is connected'],
  ['Om en om: iets meer stroom, weer een wijk erbij', 'In turns: a little more power, another neighbourhood'],
  ['De losse stukken net worden aan elkaar geknoopt', 'The separate pieces of grid are tied together'],
];
export const HERSTART_START = [3, 0, 4, 2, 1];

export const NET_STAPPEN: Words[] = [
  ['De centrale of het windpark maakt stroom', 'The power station or wind farm makes electricity'],
  ['Een transformator zet hem op 380 000 volt', 'A power transformer steps it up to 380,000 volts'],
  ['Hoogspanningsmasten voeren hem door het land', 'High-voltage pylons carry it across the country'],
  ['Een onderstation zet hem omlaag voor de regio', 'A substation steps it down for the region'],
  ['Het wijkstation zet hem omlaag naar 230 volt', 'The neighbourhood station steps it down to 230 volts'],
  ['Een kabel onder de stoep brengt hem naar je stopcontact', 'A cable under the pavement brings it to your socket'],
];
/** Les Het zonnepaneel: hoe hoog de zon staat (graden), eerst zomer dan winter. */
export const ZON_HOOGTES = [60, 15];
/** Les Zonnestroom over de dag en het jaar: een thuisbatterij van THUIS_ACCU kWh, en per dag wat er overdag over is en wat het huis 's avonds nodig heeft (kWh). */
export const THUIS_ACCU = 5;
export const THUIS_DAGEN: { what: Words; over: number; avond: number }[] = [
  { what: ['Een zonnige dag in juni', 'A sunny day in June'], over: 8, avond: 4 },
  { what: ['Een grijze dag in december', 'A grey day in December'], over: 2, avond: 5 },
  { what: ['Een zonnige dag, en ’s avonds laadt de auto', 'A sunny day, and the car charges in the evening'], over: 9, avond: 7 },
];
export const THUIS_KEUZES = [0, 1, 2, 3, 4, 5];
/** Les De windmolen: vanaf welke wind hij draait, vol vermogen haalt en stilgezet wordt (m/s). */
export const WIND = { start: 3, vol: 12, storm: 25 };
/** Les Energie opslaan: is het goed voor uren (true) of voor weken en langer (false)? */
export const OPSLAG_DUUR: { what: Words; uren: boolean }[] = [
  { what: ['Een thuisaccu', 'A home battery'], uren: true },
  { what: ['Waterstof in een leeg gasveld', 'Hydrogen in an empty gas field'], uren: false },
  { what: ['Een accupark naast een zonnepark', 'A battery park next to a solar park'], uren: true },
  { what: ['Een stuwmeer in de bergen van Noorwegen', 'A reservoir in the mountains of Norway'], uren: false },
  { what: ['De accu van een auto aan de laadpaal', 'The battery of a car at the charging point'], uren: true },
  { what: ['Zomerwarmte in de grond voor de winter', 'Summer heat in the ground for the winter'], uren: false },
];
/** Les Vraag en aanbod: per moment de vraag en wat zon en wind geven, in gigawatt. */
export const NET_RONDES: { what: Words; vraag: number; zon: number; wind: number }[] = [
  { what: ['Ochtend', 'Morning'], vraag: 12, zon: 0, wind: 3 },
  { what: ['Zonnige middag', 'Sunny afternoon'], vraag: 14, zon: 6, wind: 3 },
  { what: ['Winderige middag', 'Windy afternoon'], vraag: 11, zon: 6, wind: 4 },
  { what: ['Etenstijd', 'Dinner time'], vraag: 16, zon: 4, wind: 4 },
];
/** Les Stroom maakt een magneet: hoeveel paperclips de magneet moet tillen, in deze volgorde. */
export const CLIP_DOELEN = [1, 3, 5];
/** Les De elektromotor: hoeveel halve slagen de spoel moet maken. */
export const MOTOR_HALVE_SLAGEN = 4;
/** Les De dynamo: de frequentie van het stopcontact. */
export const DYNAMO_DOEL = 50;
/** Les Stappenmotor en servo: stappen per rondje, de hoeken om te draaien en de keuzes. */
export const STAPPEN_RONDJE = 200;
export const STAP_HOEKEN = [90, 180, 9];
export const STAP_KEUZES = [5, 50, 100, 200];
/** Les De elektrische fiets en auto: kost dit moment stroom (true) of laadt het de accu bij (false)? */
export const RIT_MOMENTEN: { what: Words; kost: boolean }[] = [
  { what: ['Optrekken bij het stoplicht', 'Pulling away at the traffic light'], kost: true },
  { what: ['Afremmen voor het stoplicht', 'Slowing down for the traffic light'], kost: false },
  { what: ['Bergop fietsen met de hoogste hulpstand', 'Cycling uphill on the highest help setting'], kost: true },
  { what: ['Een lange helling af, met de voet van het gaspedaal', 'Down a long slope, with your foot off the accelerator'], kost: false },
  { what: ['Hard rijden op de snelweg', 'Driving fast on the motorway'], kost: true },
  { what: ['Uitrollen naar een rotonde', 'Coasting towards a roundabout'], kost: false },
];

/* ---------------------------------------------------------------- Gegevens voor de proefjes: Wat energie is */
/** Les Vormen van energie: van zonlicht tot fietslamp, in de goede volgorde. */
export const ENERGIE_KETEN: Words[] = [
  ['Zonlicht laat het graan op het veld groeien', 'Sunlight makes the grain in the field grow'],
  ['Je eet een boterham van dat graan', 'You eat a slice of bread made from that grain'],
  ['Je spieren duwen de trappers rond', 'Your muscles push the pedals round'],
  ['Het dynamootje draait mee met het wiel', 'The little dynamo turns along with the wheel'],
  ['Stroom loopt door de draad naar het lampje', 'Current flows through the wire to the light'],
  ['Het lampje geeft licht en een beetje warmte', 'The light gives off light and a little heat'],
];
export const ENERGIE_KETEN_START = [2, 4, 0, 5, 1, 3];
/** Les De joule: iets optillen kost massa (kg) × 10 × hoogte (m) joule. */
export const TIL_RONDES: { what: Words; kg: number; m: number }[] = [
  { what: ['Je tilt een pak melk van 1 kilo één meter op', 'You lift a 1 kilo carton of milk one metre'], kg: 1, m: 1 },
  { what: ['Je tilt een appel van 100 gram één meter op', 'You lift an apple of 100 grams one metre'], kg: 0.1, m: 1 },
  { what: ['Je draagt een tas van 2 kilo twee meter de trap op', 'You carry a 2 kilo bag two metres up the stairs'], kg: 2, m: 2 },
  { what: ['Iemand van 50 kilo loopt een trap van 3 meter op', 'Someone of 50 kilos walks up a 3 metre staircase'], kg: 50, m: 3 },
];
export const TIL_KEUZES = [1, 10, 40, 150, 1500];
/** Les Vermogen: hoeveel joule een apparaat gebruikt, uit watt en seconden. */
export const JOULE_RONDES: { what: Words; w: number; s: number }[] = [
  { what: ['Een ledlamp van 10 watt brandt één minuut', 'A 10 watt LED lamp is on for one minute'], w: 10, s: 60 },
  { what: ['Een laptop van 50 watt staat één minuut aan', 'A 50 watt laptop is on for one minute'], w: 50, s: 60 },
  { what: ['Een telefoonlader van 5 watt laadt één uur', 'A 5 watt phone charger charges for one hour'], w: 5, s: 3600 },
  { what: ['Een waterkoker van 2000 watt kookt drie minuten', 'A 2000 watt kettle boils for three minutes'], w: 2000, s: 180 },
];
export const JOULE_KEUZES = [600, 3000, 18000, 360000];
/** Les Energie raakt niet op: wat erin gaat en wat er nuttig uitkomt, in joule. */
export const RENDEMENT_RONDES: { what: Words; erin: number; nuttig: number }[] = [
  { what: ['Een gloeilamp krijgt 100 joule stroom en geeft 5 joule licht', 'An incandescent bulb gets 100 joules of electricity and gives 5 joules of light'], erin: 100, nuttig: 5 },
  { what: ['Een ledlamp krijgt 100 joule stroom en geeft 40 joule licht', 'An LED lamp gets 100 joules of electricity and gives 40 joules of light'], erin: 100, nuttig: 40 },
  { what: ['Een elektromotor krijgt 1000 joule en geeft 900 joule beweging', 'An electric motor gets 1000 joules and gives 900 joules of movement'], erin: 1000, nuttig: 900 },
  { what: ['Een benzinemotor krijgt 1000 joule uit benzine en geeft 250 joule beweging', 'A petrol engine gets 1000 joules from petrol and gives 250 joules of movement'], erin: 1000, nuttig: 250 },
];
export const RENDEMENT_KEUZES = [5, 25, 40, 90];
/** Les Waar het verlies heen gaat: is deze warmte wat je wilde (true), of verlies (false)? */
export const WARMTE_GEWILD: { what: Words; gewild: boolean }[] = [
  { what: ['De warmte uit een waterkoker', 'The heat from a kettle'], gewild: true },
  { what: ['De warmte van een gloeilamp', 'The heat from an incandescent bulb'], gewild: false },
  { what: ['De warmte uit een föhn', 'The heat from a hairdryer'], gewild: true },
  { what: ['Een oplader die warm wordt', 'A charger that gets warm'], gewild: false },
  { what: ['Remmen die heet worden als je bergaf fietst', 'Brakes that get hot when you cycle downhill'], gewild: false },
  { what: ['De warmte uit een strijkijzer', 'The heat from an iron'], gewild: true },
];

/* ---------------------------------------------------------------- Gegevens voor de proefjes: Warmte */
/** Les Warmte en temperatuur: water opwarmen kost 4,2 kilojoule per liter per graad. */
export const WATER_KJ = 4.2;
export const WATER_RONDES: { what: Words; liter: number; graden: number }[] = [
  { what: ['Een liter water 10 graden warmer maken', 'Making a litre of water 10 degrees warmer'], liter: 1, graden: 10 },
  { what: ['Een kop thee: 0,25 liter van 20 naar 100 graden', 'A cup of tea: 0.25 litres from 20 to 100 degrees'], liter: 0.25, graden: 80 },
  { what: ['Twee liter water 20 graden warmer maken', 'Making two litres of water 20 degrees warmer'], liter: 2, graden: 20 },
  { what: ['Een pan soep: 2 liter van 20 naar 70 graden', 'A pan of soup: 2 litres from 20 to 70 degrees'], liter: 2, graden: 50 },
];
export const WATER_KEUZES = [42, 84, 168, 420];
/** Les Warmte door aanraking: geleidt dit warmte goed (true) of slecht? */
export const GELEIDERS: { what: Words; goed: boolean }[] = [
  { what: ['Een koperen pan', 'A copper pan'], goed: true },
  { what: ['Stilstaande lucht in een dikke trui', 'Still air in a thick jumper'], goed: false },
  { what: ['Een stalen lepel', 'A steel spoon'], goed: true },
  { what: ['Een houten pollepel', 'A wooden ladle'], goed: false },
  { what: ['Het aluminium van een blikje', 'The aluminium of a can'], goed: true },
  { what: ['Een plaat piepschuim', 'A sheet of polystyrene foam'], goed: false },
];
/** Les Stroming en straling: hoe gaat de warmte hier? 0 geleiding, 1 stroming, 2 straling. */
export const WARMTE_WEGEN: Words[] = [['Geleiding', 'Conduction'], ['Stroming', 'Convection'], ['Straling', 'Radiation']];
export const WARMTE_WEG_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een lepel in hete thee wordt aan het eind ook warm', 'A spoon in hot tea gets warm at the end too'], right: 0 },
  { what: ['Warme lucht boven de verwarming stijgt naar het plafond', 'Warm air above the radiator rises to the ceiling'], right: 1 },
  { what: ['De zon verwarmt je gezicht', 'The Sun warms your face'], right: 2 },
  { what: ['Je voelt een kampvuur op een paar meter afstand', 'You feel a campfire from a few metres away'], right: 2 },
  { what: ['Water in een pan op het vuur gaat rond', 'Water in a pan on the stove goes round'], right: 1 },
  { what: ['Je hand wordt warm op een warme kruik', 'Your hand gets warm on a hot water bottle'], right: 0 },
];
/** Les Isoleren: warmte die door een raam van 2 m² weglekt bij 15 graden verschil, per soort glas (warmteverlies in watt per m² per graad). */
export const RAAM_M2 = 2;
export const RAAM_VERSCHIL = 15;
export const RAAM_RONDES: { what: Words; u: number }[] = [
  { what: ['Enkel glas', 'Single glazing'], u: 6 },
  { what: ['Dubbel glas', 'Double glazing'], u: 3 },
  { what: ['Isolatieglas', 'Insulating glass'], u: 1.2 },
  { what: ['Driedubbel glas', 'Triple glazing'], u: 0.6 },
];
export const RAAM_KEUZES = [18, 36, 90, 180];
/** Les De warmtepomp: rondes met de stroom of de warmte in kilowattuur, en hoeveel keer zoveel warmte hij geeft. */
export const COP_RONDES: { vraag: 'warmte' | 'stroom'; kwh: number; cop: number }[] = [
  { vraag: 'warmte', kwh: 1, cop: 4 },
  { vraag: 'warmte', kwh: 3, cop: 3 },
  { vraag: 'stroom', kwh: 12, cop: 4 },
];
export const COP_KEUZES = [3, 4, 9, 12];

/** De lessen zelf staan in src/lessen/energie/, elk in één bestand. */
export const ENERGIE_LESSONS: PcLesson[] = ENERGIE_LESSEN.map(naarKijkles);
