/* Instellen en storingen zoeken: de lessen in volgorde. */
import hetBiosInstellen from './het-bios-instellen';
import stuurprogrammasGoedZetten from './stuurprogrammas-goed-zetten';
import hijStartNiet from './hij-start-niet';
import vastlopersEnUitvallers from './vastlopers-en-uitvallers';
import traagWarmOfLuid from './traag-warm-of-luid';
import type { Les } from '../../les';

export const LESSEN: Les[] = [hetBiosInstellen, stuurprogrammasGoedZetten, hijStartNiet, vastlopersEnUitvallers, traagWarmOfLuid];
