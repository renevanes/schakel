/* De theorie van Computer bouwen: van één schakelaar tot een processor, in vijf delen. */
import { DEEL as ONDERDELEN } from './onderdelen';
import { DEEL as POORTEN } from './poorten';
import { DEEL as REKENEN } from './rekenen';
import { DEEL as ONTHOUDEN } from './onthouden';
import { DEEL as COMPUTER } from './computer';
import type { TheorieDeel } from '../../theorie';

export const THEORIE_DELEN: TheorieDeel[] = [ONDERDELEN, POORTEN, REKENEN, ONTHOUDEN, COMPUTER];
