/* Je telefoon van binnen: de lessen in volgorde. */
import allesInJeZak from './alles-in-je-zak.ts';
import vanFotoTotGalerij from './van-foto-tot-galerij.ts';
import betalenMetPasEnTelefoon from './betalen-met-pas-en-telefoon.ts';
import eenVideogesprek from './een-videogesprek.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [allesInJeZak, vanFotoTotGalerij, betalenMetPasEnTelefoon, eenVideogesprek];
