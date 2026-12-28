/* Hoe een netwerk leert: de lessen in volgorde. */
import lerenVanVoorbeelden from './leren-van-voorbeelden.ts';
import eenLeerstapVanDichtbij from './een-leerstap-van-dichtbij.ts';
import lagenVanNeuronen from './lagen-van-neuronen.ts';
import eenNetwerkNarekenen from './een-netwerk-narekenen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [lerenVanVoorbeelden, eenLeerstapVanDichtbij, lagenVanNeuronen, eenNetwerkNarekenen];
