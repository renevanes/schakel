/* Verhaal van het pad Energie en elektriciteit: de lessen in volgorde. */
import zon from './zon.ts';
import vuur from './vuur.ts';
import opraken from './opraken.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [zon, vuur, opraken];
