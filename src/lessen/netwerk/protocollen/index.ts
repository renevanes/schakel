/* Protocollen en routering: de lessen in volgorde. */
import vakPakketInLagen from './vak-pakket-in-lagen';
import vakBlokkenAdressen from './vak-blokken-adressen';
import vakKortsteWeg from './vak-kortste-weg';
import vakTcpRaaktNietsKwijt from './vak-tcp-raakt-niets-kwijt';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakPakketInLagen, vakBlokkenAdressen, vakKortsteWeg, vakTcpRaaktNietsKwijt];
