/* Nadenken voor je antwoordt: de lessen in volgorde. */
import vakDenkenHardopRekenen from './vak-denken-hardop-rekenen.ts';
import vakDenkenEenDenkmodelTrainen from './vak-denken-een-denkmodel-trainen.ts';
import vakDenkenLangerNadenken from './vak-denken-langer-nadenken.ts';
import vakDenkenKloptWatHetDenkt from './vak-denken-klopt-wat-het-denkt.ts';
import vakDenkenWaarDenkenTekortschiet from './vak-denken-waar-denken-tekortschiet.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakDenkenHardopRekenen, vakDenkenEenDenkmodelTrainen, vakDenkenLangerNadenken, vakDenkenKloptWatHetDenkt, vakDenkenWaarDenkenTekortschiet];
