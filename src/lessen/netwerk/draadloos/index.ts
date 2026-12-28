/* Draadloos uitgerekend: de lessen in volgorde. */
import vakKanalenEnStoring from './vak-kanalen-en-storing.ts';
import vakOmDeBeurt from './vak-om-de-beurt.ts';
import vakSignaalsterkte from './vak-signaalsterkte.ts';
import vakSnelheidKiezen from './vak-snelheid-kiezen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakKanalenEnStoring, vakOmDeBeurt, vakSignaalsterkte, vakSnelheidKiezen];
