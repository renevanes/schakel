/* Theorie, deel 2: Schakelaars en poorten. De modules in volgorde. */
import aanEnUit from './aan-en-uit.ts';
import niet from './niet.ts';
import en from './en.ts';
import of from './of.ts';
import nen from './nen.ts';
import anders from './anders.ts';
import meerPoorten from './meer-poorten.ts';
import poortenUitPoorten from './poorten-uit-poorten.ts';
import type { TheorieDeel } from '../../../theorie.ts';

export const DEEL: TheorieDeel = {
  titel: ["Schakelaars en poorten", "Switches and gates"],
  modules: [aanEnUit, niet, en, of, nen, anders, meerPoorten, poortenUitPoorten],
};
