/* Geluid als getallen: de lessen in volgorde. */
import metenOpVasteTijden from './meten-op-vaste-tijden.ts';
import bitsPerMeting from './bits-per-meting.ts';
import getallenTerugNaarGeluid from './getallen-terug-naar-geluid.ts';
import weglatenWatJeNietHoort from './weglaten-wat-je-niet-hoort.ts';
import muziekStreamen from './muziek-streamen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [metenOpVasteTijden, bitsPerMeting, getallenTerugNaarGeluid, weglatenWatJeNietHoort, muziekStreamen];
