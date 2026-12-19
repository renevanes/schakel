/* Hoe een netwerk leert: de lessen in volgorde. */
import lerenVanVoorbeelden from './leren-van-voorbeelden';
import eenLeerstapVanDichtbij from './een-leerstap-van-dichtbij';
import lagenVanNeuronen from './lagen-van-neuronen';
import eenNetwerkNarekenen from './een-netwerk-narekenen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [lerenVanVoorbeelden, eenLeerstapVanDichtbij, lagenVanNeuronen, eenNetwerkNarekenen];
