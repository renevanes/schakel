/* Hoe een taalmodel schrijft: de lessen in volgorde. */
import tekstInStukjes from './tekst-in-stukjes.ts';
import eenTaalmodel from './een-taalmodel.ts';
import woordenAlsPlekken from './woorden-als-plekken.ts';
import vanScoresNaarKansen from './van-scores-naar-kansen.ts';
import kiezenMetTemperatuur from './kiezen-met-temperatuur.ts';
import eenAntwoordWoordVoorWoord from './een-antwoord-woord-voor-woord.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [tekstInStukjes, eenTaalmodel, woordenAlsPlekken, vanScoresNaarKansen, kiezenMetTemperatuur, eenAntwoordWoordVoorWoord];
