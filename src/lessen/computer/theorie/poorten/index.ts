/* Theorie, deel 2: Schakelaars en poorten. De modules in volgorde. */
import aanEnUit from './aan-en-uit';
import niet from './niet';
import en from './en';
import of from './of';
import nen from './nen';
import anders from './anders';
import meerPoorten from './meer-poorten';
import poortenUitPoorten from './poorten-uit-poorten';
import type { TheorieDeel } from '../../../theorie';

export const DEEL: TheorieDeel = {
  titel: ["Schakelaars en poorten", "Switches and gates"],
  modules: [aanEnUit, niet, en, of, nen, anders, meerPoorten, poortenUitPoorten],
};
