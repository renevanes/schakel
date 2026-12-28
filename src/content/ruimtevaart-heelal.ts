/**
 * Het pad Ruimtevaart, deel Kijken naar het heelal (plan verdieping, fase 2, 18 dec 2026): kijklessen zonder spullen
 * over telescopen, licht dat lang onderweg is, wat sterlicht vertelt, telescopen boven de lucht en planeten bij andere
 * sterren. De lessen zelf staan in src/lessen/ruimtevaart/; hier de gegevens van de proefjes (src/ruimtevaart.ts). Teksten als [Nederlands, Engels];
 * levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';

/* ---------------------------------------------------------------- Gegevens voor de proefjes */
/** Hoeveel keer breder dan je pupil, en hoeveel keer meer licht dat geeft. */
export const OPENING_RONDES: { breder: number; goed: number }[] = [{ breder: 2, goed: 4 }, { breder: 10, goed: 100 }, { breder: 3, goed: 9 }, { breder: 100, goed: 10000 }];
export const OPENING_KEUZES = [2, 4, 9, 20, 100, 1000, 10000];

/** Hoe lang het licht onderweg was. */
export const LICHTTIJD_KEUZES: Words[] = [['Ruim 1 seconde', 'Just over 1 second'], ['8 minuten', '8 minutes'], ['4 jaar', '4 years'], ['2,5 miljoen jaar', '2.5 million years'], ['Een uur', 'An hour']];
export const LICHTTIJD_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Je kijkt naar de Maan. Hoe lang was dat licht onderweg?', 'You look at the Moon. How long was that light on its way?'], goed: 0 },
  { vraag: ['Je kijkt naar de zon, door een veilige zonnebril. Hoe lang was dat licht onderweg?', 'You look at the Sun, through safe eclipse glasses. How long was that light on its way?'], goed: 1 },
  { vraag: ['Je kijkt naar Proxima Centauri, de ster het dichtst bij de zon. Hoe lang was dat licht onderweg?', 'You look at Proxima Centauri, the star closest to the Sun. How long was that light on its way?'], goed: 2 },
  { vraag: ['Je kijkt naar de Andromedanevel, een ander sterrenstelsel. Hoe lang was dat licht onderweg?', 'You look at the Andromeda galaxy, another galaxy. How long was that light on its way?'], goed: 3 },
];

/** Wat je uit het licht van een ster haalt. */
export const STERLICHT_LABELS: Words[] = [['Koeler dan de zon', 'Cooler than the Sun'], ['Heter dan de zon', 'Hotter than the Sun'], ['Er zit natrium in', 'It contains sodium'], ['Hij gaat van ons af', 'It is moving away from us']];
export const STERLICHT_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een ster gloeit oranjerood', 'A star glows orange-red'], right: 0 },
  { what: ['Een ster is blauwwit', 'A star is bluish white'], right: 1 },
  { what: ['In het geel staan twee donkere streepjes vlak naast elkaar', 'In the yellow there are two dark lines right next to each other'], right: 2 },
  { what: ['Alle donkere streepjes zijn een stukje naar rood geschoven', 'All the dark lines have shifted a little towards red'], right: 3 },
  { what: ['Het licht is het felst in het rood, niet in het geel', 'The light is brightest in the red, not in the yellow'], right: 0 },
];

/** Waar je een telescoop voor dit licht neerzet. */
export const WAAR_LABELS: Words[] = [['Op aarde', 'On Earth'], ['In de ruimte', 'In space']];
export const WAAR_RIJEN: { what: Words; right: number }[] = [
  { what: ['Radiogolven van verre sterrenstelsels', 'Radio waves from distant galaxies'], right: 0 },
  { what: ['Ultraviolet licht van hete jonge sterren', 'Ultraviolet light from hot young stars'], right: 1 },
  { what: ['Gewoon licht, met een spiegel van 39 meter breed', 'Ordinary light, with a mirror 39 metres wide'], right: 0 },
  { what: ['Warmtestraling van de eerste sterrenstelsels', 'Heat radiation from the first galaxies'], right: 1 },
  { what: ['Straling van gas rond een zwart gat, die door je botten zou gaan', 'Radiation from gas around a black hole, which would go through your bones'], right: 1 },
];

/** Hoe groot is de planeet, uit hoeveel donkerder de ster wordt. */
export const OVERGANG_KEUZES: Words[] = [['Zo groot als Jupiter', 'As big as Jupiter'], ['Zo groot als Neptunus', 'As big as Neptune'], ['Zo groot als de aarde', 'As big as the Earth'], ['Nog niet zeker', 'Not sure yet']];
export const OVERGANG_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Een ster als de zon wordt elke 12 dagen 1 procent donkerder. Hoe groot is de planeet?', 'A star like the Sun gets 1 percent darker every 12 days. How big is the planet?'], goed: 0 },
  { vraag: ['Een ster als de zon wordt elke 300 dagen 0,01 procent donkerder. Hoe groot is de planeet?', 'A star like the Sun gets 0.01 percent darker every 300 days. How big is the planet?'], goed: 2 },
  { vraag: ['Een ster als de zon wordt één keer 1 procent donkerder, en daarna niet meer. Wat weet je?', 'A star like the Sun gets 1 percent darker once, and never again after that. What do you know?'], goed: 3 },
  { vraag: ['Een ster als de zon wordt elke 40 dagen 0,1 procent donkerder. Hoe groot is de planeet?', 'A star like the Sun gets 0.1 percent darker every 40 days. How big is the planet?'], goed: 1 },
];

/* ---------------------------------------------------------------- De lessen */
