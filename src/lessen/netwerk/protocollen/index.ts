/* Protocollen en routering: de lessen in volgorde. */
import vakPakketInLagen from './vak-pakket-in-lagen.ts';
import vakBlokkenAdressen from './vak-blokken-adressen.ts';
import vakKortsteWeg from './vak-kortste-weg.ts';
import vakTcpRaaktNietsKwijt from './vak-tcp-raakt-niets-kwijt.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakPakketInLagen, vakBlokkenAdressen, vakKortsteWeg, vakTcpRaaktNietsKwijt];
