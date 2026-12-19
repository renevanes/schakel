/* Waar ben je?: de lessen in volgorde. */
import gpsEnSatellieten from './gps-en-satellieten';
import echoSonarEnRadar from './echo-sonar-en-radar';
import kompasEnBewegingsmeter from './kompas-en-bewegingsmeter';
import type { Les } from '../../les';

export const LESSEN: Les[] = [gpsEnSatellieten, echoSonarEnRadar, kompasEnBewegingsmeter];
