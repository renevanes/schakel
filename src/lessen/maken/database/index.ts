/* Zelf apparaten maken, deel Werken met een database. */
import eenTabelDieKlopt from './een-tabel-die-klopt.ts';
import vragenStellenMetSql from './vragen-stellen-met-sql.ts';
import tabellenKoppelen from './tabellen-koppelen.ts';
import wieMagWatZien from './wie-mag-wat-zien.ts';
import gegevensDieBlijven from './gegevens-die-blijven.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenTabelDieKlopt, vragenStellenMetSql, tabellenKoppelen, wieMagWatZien, gegevensDieBlijven];
