/* Altijd aan: de lessen in volgorde. */
import dubbelBewaren from './dubbel-bewaren.ts';
import alsEenServerUitvalt from './als-een-server-uitvalt.ts';
import hoeveelProcentAltijdAan from './hoeveel-procent-altijd-aan.ts';
import verdelenOverVeelServers from './verdelen-over-veel-servers.ts';
import eenKopieDichtbij from './een-kopie-dichtbij.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [dubbelBewaren, alsEenServerUitvalt, hoeveelProcentAltijdAan, verdelenOverVeelServers, eenKopieDichtbij];
