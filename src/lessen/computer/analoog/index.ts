/* Analoge elektronica: de lessen in volgorde. */
import deTransistorAlsVersterker from './de-transistor-als-versterker.ts';
import deOpamp from './de-opamp.ts';
import metenMetEenOscilloscoop from './meten-met-een-oscilloscoop.ts';
import spanningRegelen from './spanning-regelen.ts';
import vanGetalNaarSpanning from './van-getal-naar-spanning.ts';
import storingTegengaan from './storing-tegengaan.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [deTransistorAlsVersterker, deOpamp, metenMetEenOscilloscoop, spanningRegelen, vanGetalNaarSpanning, storingTegengaan];
