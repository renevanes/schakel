/* Fase 3 van scripts/lijsten.mjs: de begrippen per kijkles en de verwante lessen. Gebruikt de lijsten uit fase 1 en 2. */
import { buildTerms } from './begrippen';
import { buildVerder } from './verder';
export const bestanden = { ...await buildTerms(), ...await buildVerder() };
