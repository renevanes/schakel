/* Wat een model is: de lessen in volgorde. */
import leerEenCijfer from './leer-een-cijfer.ts';
import watIsAi from './wat-is-ai.ts';
import watIsEenModel from './wat-is-een-model.ts';
import oefenenEnToetsen from './oefenen-en-toetsen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [leerEenCijfer, watIsAi, watIsEenModel, oefenenEnToetsen];
