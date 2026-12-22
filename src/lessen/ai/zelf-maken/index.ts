/* Maak zelf een model: het fietstocht-model van vraag tot toets (deel 10-12, keuze Rene 22 dec 2026). */
import fietstochtMeten from './fietstocht-meten';
import fietstochtRaden from './fietstocht-raden';
import fietstochtTrainen from './fietstocht-trainen';
import fietstochtToetsen from './fietstocht-toetsen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [fietstochtMeten, fietstochtRaden, fietstochtTrainen, fietstochtToetsen];
