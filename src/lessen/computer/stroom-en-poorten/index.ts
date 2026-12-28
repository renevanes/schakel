/* Stroom en poorten uitgerekend: de lessen in volgorde. */
import deWettenVanStroom from './de-wetten-van-stroom.ts';
import spanningAanHetEind from './spanning-aan-het-eind.ts';
import rekenenMetPoorten from './rekenen-met-poorten.ts';
import hoeSnelKanEenSchakeling from './hoe-snel-kan-een-schakeling.ts';
import poortenVanBinnen from './poorten-van-binnen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [deWettenVanStroom, spanningAanHetEind, rekenenMetPoorten, hoeSnelKanEenSchakeling, poortenVanBinnen];
