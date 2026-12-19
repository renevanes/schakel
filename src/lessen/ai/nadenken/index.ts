/* Nadenken voor je antwoordt: de lessen in volgorde. */
import vakDenkenHardopRekenen from './vak-denken-hardop-rekenen';
import vakDenkenEenDenkmodelTrainen from './vak-denken-een-denkmodel-trainen';
import vakDenkenLangerNadenken from './vak-denken-langer-nadenken';
import vakDenkenKloptWatHetDenkt from './vak-denken-klopt-wat-het-denkt';
import vakDenkenWaarDenkenTekortschiet from './vak-denken-waar-denken-tekortschiet';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakDenkenHardopRekenen, vakDenkenEenDenkmodelTrainen, vakDenkenLangerNadenken, vakDenkenKloptWatHetDenkt, vakDenkenWaarDenkenTekortschiet];
