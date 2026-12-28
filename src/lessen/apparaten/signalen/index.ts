/* Signalen uitgerekend: de lessen in volgorde. */
import vakDecibelEnGehoor from './vak-decibel-en-gehoor.ts';
import vakGolvenUitElkaarHalen from './vak-golven-uit-elkaar-halen.ts';
import vakFiltersUitgerekend from './vak-filters-uitgerekend.ts';
import vakModulatieUitgerekend from './vak-modulatie-uitgerekend.ts';
import vakHoeveelBitsErdoorPassen from './vak-hoeveel-bits-erdoor-passen.ts';
import vakBeeldInBlokjes from './vak-beeld-in-blokjes.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakDecibelEnGehoor, vakGolvenUitElkaarHalen, vakFiltersUitgerekend, vakModulatieUitgerekend, vakHoeveelBitsErdoorPassen, vakBeeldInBlokjes];
