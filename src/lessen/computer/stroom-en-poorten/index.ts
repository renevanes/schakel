/* Stroom en poorten uitgerekend: de lessen in volgorde. */
import deWettenVanStroom from './de-wetten-van-stroom';
import spanningAanHetEind from './spanning-aan-het-eind';
import rekenenMetPoorten from './rekenen-met-poorten';
import hoeSnelKanEenSchakeling from './hoe-snel-kan-een-schakeling';
import poortenVanBinnen from './poorten-van-binnen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [deWettenVanStroom, spanningAanHetEind, rekenenMetPoorten, hoeSnelKanEenSchakeling, poortenVanBinnen];
