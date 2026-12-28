/* De theorie van Computer bouwen: van één schakelaar tot een processor, in vijf delen. */
import { DEEL as ONDERDELEN } from './onderdelen/index.ts';
import { DEEL as POORTEN } from './poorten/index.ts';
import { DEEL as REKENEN } from './rekenen/index.ts';
import { DEEL as ONTHOUDEN } from './onthouden/index.ts';
import { DEEL as COMPUTER } from './computer/index.ts';
import type { TheorieDeel } from '../../theorie.ts';

export const THEORIE_DELEN: TheorieDeel[] = [ONDERDELEN, POORTEN, REKENEN, ONTHOUDEN, COMPUTER];
