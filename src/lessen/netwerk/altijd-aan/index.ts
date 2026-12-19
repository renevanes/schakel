/* Altijd aan: de lessen in volgorde. */
import dubbelBewaren from './dubbel-bewaren';
import alsEenServerUitvalt from './als-een-server-uitvalt';
import hoeveelProcentAltijdAan from './hoeveel-procent-altijd-aan';
import verdelenOverVeelServers from './verdelen-over-veel-servers';
import eenKopieDichtbij from './een-kopie-dichtbij';
import type { Les } from '../../les';

export const LESSEN: Les[] = [dubbelBewaren, alsEenServerUitvalt, hoeveelProcentAltijdAan, verdelenOverVeelServers, eenKopieDichtbij];
