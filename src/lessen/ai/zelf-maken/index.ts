/* Maak zelf een model: het fietstocht-model van vraag tot toets (deel 10-12, keuze Rene 22 dec 2026). */
import fietstochtMeten from './fietstocht-meten.ts';
import fietstochtRaden from './fietstocht-raden.ts';
import fietstochtTrainen from './fietstocht-trainen.ts';
import fietstochtToetsen from './fietstocht-toetsen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [fietstochtMeten, fietstochtRaden, fietstochtTrainen, fietstochtToetsen];
