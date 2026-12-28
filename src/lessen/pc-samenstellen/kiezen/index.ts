/* Kiezen en vergelijken: de lessen in volgorde. */
import waarvoorGebruikJeHem from './waarvoor-gebruik-je-hem.ts';
import processorsVergelijken from './processors-vergelijken.ts';
import hoeveelGeheugenEnOpslag from './hoeveel-geheugen-en-opslag.ts';
import deVoedingUitrekenen from './de-voeding-uitrekenen.ts';
import eenSpecificatielijstLezen from './een-specificatielijst-lezen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [waarvoorGebruikJeHem, processorsVergelijken, hoeveelGeheugenEnOpslag, deVoedingUitrekenen, eenSpecificatielijstLezen];
