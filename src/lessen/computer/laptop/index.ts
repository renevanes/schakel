/* Rekenen en onthouden in je laptop: de lessen in volgorde. */
import processor from './processor';
import microcode from './microcode';
import werkgeheugen from './werkgeheugen';
import opslag from './opslag';
import bitbreedte from './bitbreedte';
import type { Les } from '../../les';

export const LESSEN: Les[] = [processor, microcode, werkgeheugen, opslag, bitbreedte];
