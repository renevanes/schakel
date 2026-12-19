/* Draadloos uitgerekend: de lessen in volgorde. */
import vakKanalenEnStoring from './vak-kanalen-en-storing';
import vakOmDeBeurt from './vak-om-de-beurt';
import vakSignaalsterkte from './vak-signaalsterkte';
import vakSnelheidKiezen from './vak-snelheid-kiezen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakKanalenEnStoring, vakOmDeBeurt, vakSignaalsterkte, vakSnelheidKiezen];
