/* Modellen die zien en horen: de lessen in volgorde. */
import vakZienEenTaalmodelDatKijkt from './vak-zien-een-taalmodel-dat-kijkt';
import vakZienLezenWatErStaat from './vak-zien-lezen-wat-er-staat';
import vakZienPratenMetJeStem from './vak-zien-praten-met-je-stem';
import vakZienFilmpjesBegrijpen from './vak-zien-filmpjes-begrijpen';
import vakZienWaarKijkenMisgaat from './vak-zien-waar-kijken-misgaat';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakZienEenTaalmodelDatKijkt, vakZienLezenWatErStaat, vakZienPratenMetJeStem, vakZienFilmpjesBegrijpen, vakZienWaarKijkenMisgaat];
