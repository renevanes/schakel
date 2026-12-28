/**
 * Ruimtevaart, Verdieping Ruimtevaart uitgerekend (38-3, plan verdieping fase 3, 18 dec 2026): vijf kijklessen op
 * Technisch niveau met het rekenwerk achter de reis: het snelheidsbudget, banen, de overstap naar Mars, een zwak
 * signaal van ver en stroom ver van de zon. Hoort bij RUIMTE_LESSONS; de proefjes staan in src/ruimtevaart-reken.ts.
 * Teksten als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import type { Words } from './pc-lessen.ts';

/* ---------------------------------------------------------------- Gegevens voor de proefjes */
/** Hoe zwaar vol tegen leeg (keer), bij gas dat 3 km per seconde uit de motor komt; goed = km per seconde erbij. */
export const BUDGET_RONDES: { keer: number; goed: number }[] = [{ keer: 2.7, goed: 3 }, { keer: 7.4, goed: 6 }, { keer: 20, goed: 9 }, { keer: 55, goed: 12 }];
export const BUDGET_KEUZES = [3, 6, 9, 12, 15, 20];

/** De baan is zoveel keer zo ver van het midden van de planeet; goed = zoveel keer zo lang rondje. */
export const KEPLER_RONDES: { verder: number; goed: number }[] = [{ verder: 4, goed: 8 }, { verder: 9, goed: 27 }, { verder: 1, goed: 1 }, { verder: 16, goed: 64 }];
export const KEPLER_KEUZES = [1, 2, 4, 8, 16, 27, 64];

export const MARS_STAPPEN: Words[] = [
  ['Wachten op het moment dat Mars goed staat', 'Waiting for the moment Mars is in the right place'],
  ['Een motorstoot laat de sonde de baan om de aarde verlaten', 'A burn makes the probe leave the orbit around Earth'],
  ['Een halve ellips om de zon, ruim acht maanden lang', 'Half an ellipse around the Sun, just over eight months long'],
  ['Remmen bij Mars, met de motor of door de lucht', 'Braking at Mars, with the engine or through the air'],
  ['Ruim een jaar wachten tot de terugweg weer open is', 'Waiting over a year until the way back is open again'],
];
export const MARS_START = [2, 4, 0, 3, 1];

/** Zoveel keer zo ver weg; goed = zoveel keer zo zwak. */
export const ZWAK_RONDES: { verder: number; goed: number }[] = [{ verder: 2, goed: 4 }, { verder: 10, goed: 100 }, { verder: 3, goed: 9 }, { verder: 1000, goed: 1000000 }];
export const ZWAK_KEUZES = [2, 4, 9, 20, 100, 1000, 1000000];

export const STROOM_LABELS: Words[] = [['Zonnepanelen', 'Solar panels'], ['Stroom uit warmte van plutonium', 'Power from the heat of plutonium']];
export const STROOM_RIJEN: { what: Words; right: number }[] = [
  { what: ['Een satelliet om de aarde', 'A satellite around Earth'], right: 0 },
  { what: ['Een sonde die naar Pluto vliegt', 'A probe flying to Pluto'], right: 1 },
  { what: ['Het ruimtestation', 'The space station'], right: 0 },
  { what: ['Een Marswagen die jaren door stof en winter moet rijden', 'A Mars rover that has to drive for years through dust and winter'], right: 1 },
  { what: ['Een sonde die jarenlang rond Saturnus draait', 'A probe circling Saturn for years'], right: 1 },
  { what: ['Een telescoop die tussen aarde en zon zweeft', 'A telescope floating between Earth and the Sun'], right: 0 },
];

/* ---------------------------------------------------------------- Lessen */
