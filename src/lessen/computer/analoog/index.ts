/* Analoge elektronica: de lessen in volgorde. */
import deTransistorAlsVersterker from './de-transistor-als-versterker';
import deOpamp from './de-opamp';
import metenMetEenOscilloscoop from './meten-met-een-oscilloscoop';
import spanningRegelen from './spanning-regelen';
import vanGetalNaarSpanning from './van-getal-naar-spanning';
import storingTegengaan from './storing-tegengaan';
import type { Les } from '../../les';

export const LESSEN: Les[] = [deTransistorAlsVersterker, deOpamp, metenMetEenOscilloscoop, spanningRegelen, vanGetalNaarSpanning, storingTegengaan];
