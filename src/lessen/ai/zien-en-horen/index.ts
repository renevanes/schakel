/* Modellen die zien en horen: de lessen in volgorde. */
import vakZienEenTaalmodelDatKijkt from './vak-zien-een-taalmodel-dat-kijkt.ts';
import vakZienLezenWatErStaat from './vak-zien-lezen-wat-er-staat.ts';
import vakZienPratenMetJeStem from './vak-zien-praten-met-je-stem.ts';
import vakZienFilmpjesBegrijpen from './vak-zien-filmpjes-begrijpen.ts';
import vakZienWaarKijkenMisgaat from './vak-zien-waar-kijken-misgaat.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakZienEenTaalmodelDatKijkt, vakZienLezenWatErStaat, vakZienPratenMetJeStem, vakZienFilmpjesBegrijpen, vakZienWaarKijkenMisgaat];
