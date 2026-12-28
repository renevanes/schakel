/* Grote modellen trainen en bewaken: de lessen in volgorde. */
import vakSchaalRekenwerk from './vak-schaal-rekenwerk.ts';
import vakSchaalVerdelen from './vak-schaal-verdelen.ts';
import vakSchaalInzetten from './vak-schaal-inzetten.ts';
import vakSchaalBewaken from './vak-schaal-bewaken.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakSchaalRekenwerk, vakSchaalVerdelen, vakSchaalInzetten, vakSchaalBewaken];
