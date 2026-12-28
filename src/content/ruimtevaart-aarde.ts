/**
 * Ruimtevaart, deel De aarde van boven (38-4, gaten in de paden, 20 dec 2026): weersatellieten, de aarde opmeten,
 * ruimtepuin en terug door de dampkring. De lessen staan in src/lessen/ruimtevaart/aarde/, de proefjes in ruimtevaart.ts.
 * Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/** Het weer van boven: welke weersatelliet past bij de taak? 0 = stil boven Europa, 1 = laag over de polen. */
export const WEER_SATS: Words[] = [['Stil boven Europa (36.000 km)', 'Still above Europe (36,000 km)'], ['Laag over de polen (800 km)', 'Low over the poles (800 km)']];
export const WEER_RIJEN: { what: Words; right: number }[] = [
  { what: ['Elke paar minuten zien hoe een onweersbui boven Frankrijk groeit', 'Seeing every few minutes how a thunderstorm grows over France'], right: 0 },
  { what: ['Het zee-ijs rond de Noordpool scherp in beeld brengen', 'Getting a sharp picture of the sea ice around the North Pole'], right: 1 },
  { what: ['Elke bliksemflits boven Europa en Afrika tellen', 'Counting every lightning flash over Europe and Africa'], right: 0 },
  { what: ['De temperatuur van de lucht laag voor laag meten, over de hele aarde', 'Measuring the temperature of the air layer by layer, over the whole Earth'], right: 1 },
  { what: ['Een film maken van wolken die over de Noordzee trekken', 'Making a film of clouds moving across the North Sea'], right: 0 },
];

/** De aarde opmeten: welk oog ziet het? 0 = gewone camera, 1 = infrarood, 2 = radar. */
export const OGEN: Words[] = [['Gewone camera', 'Ordinary camera'], ['Infrarood', 'Infrared'], ['Radar', 'Radar']];
export const OGEN_RIJEN: { what: Words; right: number }[] = [
  { what: ['Waar een olievlek op zee drijft, onder een dik wolkendek', 'Where an oil slick floats on the sea, under thick cloud'], right: 2 },
  { what: ['Welk deel van een akker last heeft van droogte', 'Which part of a field is suffering from drought'], right: 1 },
  { what: ['De groene kleur van algen in een meer, op een zonnige dag', 'The green colour of algae in a lake, on a sunny day'], right: 0 },
  { what: ['Hoeveel millimeter de grond onder een dijk is gezakt', 'How many millimetres the ground under a dike has sunk'], right: 2 },
  { what: ['Waar een bosbrand ’s nachts nog brandt', 'Where a forest fire is still burning at night'], right: 1 },
];

/** Rommel rond de aarde: hoe lang blijft puin hangen op deze hoogte? (ongeveer; het hangt af van de zon) */
export const PUIN_KEUZES: Words[] = [['Weken tot maanden', 'Weeks to months'], ['Een paar jaar', 'A few years'], ['Tientallen jaren', 'Decades'], ['Eeuwen of langer', 'Centuries or longer']];
export const PUIN_RONDES: { km: number; goed: number }[] = [{ km: 600, goed: 2 }, { km: 250, goed: 0 }, { km: 1200, goed: 3 }, { km: 400, goed: 1 }];

/** Terug door de dampkring: de stappen in volgorde. */
export const TERUG: Words[] = [
  ['De capsule draait zich om en remt een paar minuten met zijn motor', 'The capsule turns round and brakes with its engine for a few minutes'],
  ['Het hitteschild wijst naar voren en de capsule raakt de dampkring', 'The heat shield points forwards and the capsule hits the atmosphere'],
  ['De lucht gloeit en de radio valt even weg', 'The air glows and the radio drops out for a while'],
  ['Kleine parachutes houden de capsule rustig', 'Small parachutes keep the capsule steady'],
  ['De grote parachutes gaan open', 'The big parachutes open'],
  ['De capsule landt zacht in zee of op het land', 'The capsule lands gently in the sea or on land'],
];
export const TERUG_START = [2, 5, 0, 4, 1, 3];
