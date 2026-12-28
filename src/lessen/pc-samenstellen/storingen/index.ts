/* Instellen en storingen zoeken: de lessen in volgorde. */
import hetBiosInstellen from './het-bios-instellen.ts';
import stuurprogrammasGoedZetten from './stuurprogrammas-goed-zetten.ts';
import hijStartNiet from './hij-start-niet.ts';
import vastlopersEnUitvallers from './vastlopers-en-uitvallers.ts';
import traagWarmOfLuid from './traag-warm-of-luid.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [hetBiosInstellen, stuurprogrammasGoedZetten, hijStartNiet, vastlopersEnUitvallers, traagWarmOfLuid];
