/**
 * Pad Energie en elektriciteit, delen Energie thuis (42-8) en Water in huis (42-9), 20 dec 2026 (wens Rene: lessen over
 * energiegebruik, stroom en water). De lessen staan in src/lessen/energie/thuis/ en water/, de proefjes in energie.ts,
 * de tekeningen in lesson-art-energie-thuis.ts. Teksten als [Nederlands, Engels].
 * Bronnen: CBS De energierekening januari 2026 (1747 kWh, 928 m³), CBS Watergebruik thuis 2021 (129 liter, douche 7,4 min × 7,7 l),
 * Vewin Kerngegevens drinkwater 2025 (bronnen, 0,51 kWh per m³, 122.000 km leiding), Rijksoverheid juni 2026 (118 liter, doel 100).
 */
import type { Words } from './pc-lessen.ts';

/** Waar de energie in huis blijft: posten per jaar in kilowattuur, van groot naar klein. */
export const VERBRUIK_POSTEN: Words[] = [
  ['Het huis verwarmen: zo’n 700 kuub gas', 'Heating the home: about 700 cubic metres of gas'],
  ['Alle apparaten en lampen samen: zo’n 1750 kilowattuur', 'All the devices and lamps together: about 1750 kilowatt-hours'],
  ['De koelkast: zo’n 150 kilowattuur', 'The fridge: about 150 kilowatt-hours'],
  ['Een ledlamp van 8 watt, elke avond 5 uur', 'An 8 watt LED lamp, 5 hours every evening'],
  ['Elke dag je telefoon opladen', 'Charging your phone every day'],
];
export const VERBRUIK_START = [2, 4, 0, 1, 3];

/** Stroom die stiekem wegloopt: watt dag en nacht; een jaar is 8760 uur. */
export const JAAR_UUR = 8760;
export const SLUIP_RONDES: { what: Words; w: number }[] = [
  { what: ['Een router van 10 watt', 'A 10 watt router'], w: 10 },
  { what: ['Een oplader die 1 watt blijft trekken', 'A charger that keeps drawing 1 watt'], w: 1 },
  { what: ['Een tv-hoek die samen 40 watt trekt', 'A TV corner that draws 40 watts together'], w: 40 },
  { what: ['Een magnetron met een klok van 5 watt', 'A microwave with a 5 watt clock'], w: 5 },
];
export const SLUIP_KEUZES = [9, 44, 88, 175, 350];

/** Wat een apparaat kost: kilowattuur per jaar maal de prijs. */
export const KWH_PRIJS = 0.3;
export const KOSTEN_RONDES: { what: Words; kwh: number }[] = [
  { what: ['Een koelkast van 150 kilowattuur per jaar', 'A fridge of 150 kilowatt-hours a year'], kwh: 150 },
  { what: ['Een oude vriezer van 400 kilowattuur per jaar', 'An old freezer of 400 kilowatt-hours a year'], kwh: 400 },
  { what: ['Een televisie van 100 kilowattuur per jaar', 'A television of 100 kilowatt-hours a year'], kwh: 100 },
  { what: ['Een wasmachine van 50 kilowattuur per jaar', 'A washing machine of 50 kilowatt-hours a year'], kwh: 50 },
];
export const KOSTEN_KEUZES = [15, 30, 45, 120, 150];

/** Verwarmen met gas: een kuub geeft ongeveer GAS_KWH kilowattuur. */
export const GAS_KWH = 10;
export const GAS_RONDES = [50, 1, 900, 300];
export const GAS_KEUZES = [10, 100, 500, 3000, 9000];

/** Warm water en douchen: minuten en liter per minuut. */
export const DOUCHE_RONDES: { what: Words; min: number; lpm: number }[] = [
  { what: ['5 minuten met een kop van 8 liter per minuut', '5 minutes with a head of 8 litres per minute'], min: 5, lpm: 8 },
  { what: ['10 minuten met een kop van 8 liter per minuut', '10 minutes with a head of 8 litres per minute'], min: 10, lpm: 8 },
  { what: ['10 minuten met een zuinige kop van 6 liter per minuut', '10 minutes with an efficient head of 6 litres per minute'], min: 10, lpm: 6 },
  { what: ['8 minuten onder een regendouche van 12 liter per minuut', '8 minutes under a rain shower of 12 litres per minute'], min: 8, lpm: 12 },
];
export const DOUCHE_KEUZES = [40, 60, 80, 96, 120];

/** Van regen tot kraanwater: de stappen voor rivierwater in volgorde. */
export const ZUIVER_STAPPEN: Words[] = [
  ['Water uit de rivier pompen', 'Pump water from the river'],
  ['Vuil naar de bodem laten zakken', 'Let dirt sink to the bottom'],
  ['Door dikke lagen zand laten stromen', 'Let it flow through thick layers of sand'],
  ['Door actieve kool laten stromen', 'Let it flow through activated carbon'],
  ['Met ultraviolet licht kiemen onschadelijk maken', 'Make germs harmless with ultraviolet light'],
  ['Door de buizen naar de huizen pompen', 'Pump it through the pipes to the houses'],
];
export const ZUIVER_START = [3, 0, 5, 1, 2, 4];

/** Waarom water uit de kraan spuit: elke 10 meter water geeft 1 bar. */
export const DRUK_RONDES = [30, 10, 5, 20];
export const DRUK_KEUZES = [0.5, 1, 2, 3, 5];

/** Hoeveel water je gebruikt: liter per persoon per dag (CBS 2021), van veel naar weinig. */
export const WATER_POSTEN: Words[] = [
  ['Douchen: 46 liter', 'Showering: 46 litres'],
  ['Het toilet doorspoelen', 'Flushing the toilet'],
  ['De wasmachine', 'The washing machine'],
  ['De wastafel: handen wassen en tanden poetsen', 'The washbasin: washing hands and brushing teeth'],
  ['Drinken en koken', 'Drinking and cooking'],
];
export const WATER_START = [3, 0, 4, 1, 2];

/** Waar het water daarna heen gaat: mag het door de wc (true) of niet? */
export const RIOOL_MAG: { what: Words; mag: boolean }[] = [
  { what: ['Wc-papier', 'Toilet paper'], mag: true },
  { what: ['Vochtige doekjes', 'Wet wipes'], mag: false },
  { what: ['Plas en poep', 'Pee and poo'], mag: true },
  { what: ['Frituurvet', 'Frying fat'], mag: false },
  { what: ['Oude medicijnen', 'Old medicines'], mag: false },
  { what: ['Wattenstaafjes', 'Cotton buds'], mag: false },
];

/** Water kost energie: een liter 30 graden warmer kost 0,035 kilowattuur. */
export const WARM_KWH_PER_LITER = 0.035;
export const WARM_RONDES = [100, 1000, 60, 200];
export const WARM_KEUZES = [2.1, 3.5, 7, 35, 70];
