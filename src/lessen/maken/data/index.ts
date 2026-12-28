/* Data: de lessen in volgorde. */
import grafiekLezen from './grafiek-lezen.ts';
import hoeEenDatabaseZoekt from './hoe-een-database-zoekt.ts';
import tabellenEnValkuilen from './tabellen-en-valkuilen.ts';
import tekensEnEmojis from './tekens-en-emojis.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [grafiekLezen, hoeEenDatabaseZoekt, tabellenEnValkuilen, tekensEnEmojis];
