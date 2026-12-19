/* Signalen uitgerekend: de lessen in volgorde. */
import vakDecibelEnGehoor from './vak-decibel-en-gehoor';
import vakGolvenUitElkaarHalen from './vak-golven-uit-elkaar-halen';
import vakFiltersUitgerekend from './vak-filters-uitgerekend';
import vakModulatieUitgerekend from './vak-modulatie-uitgerekend';
import vakHoeveelBitsErdoorPassen from './vak-hoeveel-bits-erdoor-passen';
import vakBeeldInBlokjes from './vak-beeld-in-blokjes';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakDecibelEnGehoor, vakGolvenUitElkaarHalen, vakFiltersUitgerekend, vakModulatieUitgerekend, vakHoeveelBitsErdoorPassen, vakBeeldInBlokjes];
