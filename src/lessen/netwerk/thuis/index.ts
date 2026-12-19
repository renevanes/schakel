/* Je netwerk thuis: de lessen in volgorde. */
import watJeRouterDoet from './wat-je-router-doet';
import adressenInHuis from './adressen-in-huis';
import wifiInElkeKamer from './wifi-in-elke-kamer';
import eenNetwerkVoorGasten from './een-netwerk-voor-gasten';
import zoekenAlsHetNietWerkt from './zoeken-als-het-niet-werkt';
import type { Les } from '../../les';

export const LESSEN: Les[] = [watJeRouterDoet, adressenInHuis, wifiInElkeKamer, eenNetwerkVoorGasten, zoekenAlsHetNietWerkt];
