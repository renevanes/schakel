/* Grote modellen trainen en bewaken: de lessen in volgorde. */
import vakSchaalRekenwerk from './vak-schaal-rekenwerk';
import vakSchaalVerdelen from './vak-schaal-verdelen';
import vakSchaalInzetten from './vak-schaal-inzetten';
import vakSchaalBewaken from './vak-schaal-bewaken';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakSchaalRekenwerk, vakSchaalVerdelen, vakSchaalInzetten, vakSchaalBewaken];
