/* Kiezen en vergelijken: de lessen in volgorde. */
import waarvoorGebruikJeHem from './waarvoor-gebruik-je-hem';
import processorsVergelijken from './processors-vergelijken';
import hoeveelGeheugenEnOpslag from './hoeveel-geheugen-en-opslag';
import deVoedingUitrekenen from './de-voeding-uitrekenen';
import eenSpecificatielijstLezen from './een-specificatielijst-lezen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [waarvoorGebruikJeHem, processorsVergelijken, hoeveelGeheugenEnOpslag, deVoedingUitrekenen, eenSpecificatielijstLezen];
