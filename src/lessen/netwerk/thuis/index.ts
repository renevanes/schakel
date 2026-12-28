/* Je netwerk thuis: de lessen in volgorde. */
import watJeRouterDoet from './wat-je-router-doet.ts';
import adressenInHuis from './adressen-in-huis.ts';
import wifiInElkeKamer from './wifi-in-elke-kamer.ts';
import eenNetwerkVoorGasten from './een-netwerk-voor-gasten.ts';
import zoekenAlsHetNietWerkt from './zoeken-als-het-niet-werkt.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [watJeRouterDoet, adressenInHuis, wifiInElkeKamer, eenNetwerkVoorGasten, zoekenAlsHetNietWerkt];
