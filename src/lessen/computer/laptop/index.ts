/* Rekenen en onthouden in je laptop: de lessen in volgorde. */
import processor from './processor.ts';
import microcode from './microcode.ts';
import werkgeheugen from './werkgeheugen.ts';
import opslag from './opslag.ts';
import bitbreedte from './bitbreedte.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [processor, microcode, werkgeheugen, opslag, bitbreedte];
