/* Geluid als getallen: de lessen in volgorde. */
import metenOpVasteTijden from './meten-op-vaste-tijden';
import bitsPerMeting from './bits-per-meting';
import getallenTerugNaarGeluid from './getallen-terug-naar-geluid';
import weglatenWatJeNietHoort from './weglaten-wat-je-niet-hoort';
import muziekStreamen from './muziek-streamen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [metenOpVasteTijden, bitsPerMeting, getallenTerugNaarGeluid, weglatenWatJeNietHoort, muziekStreamen];
