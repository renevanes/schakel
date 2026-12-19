/* Hoe een taalmodel schrijft: de lessen in volgorde. */
import tekstInStukjes from './tekst-in-stukjes';
import eenTaalmodel from './een-taalmodel';
import woordenAlsPlekken from './woorden-als-plekken';
import vanScoresNaarKansen from './van-scores-naar-kansen';
import kiezenMetTemperatuur from './kiezen-met-temperatuur';
import eenAntwoordWoordVoorWoord from './een-antwoord-woord-voor-woord';
import type { Les } from '../../les';

export const LESSEN: Les[] = [tekstInStukjes, eenTaalmodel, woordenAlsPlekken, vanScoresNaarKansen, kiezenMetTemperatuur, eenAntwoordWoordVoorWoord];
