/* Waar ben je?: de lessen in volgorde. */
import gpsEnSatellieten from './gps-en-satellieten.ts';
import echoSonarEnRadar from './echo-sonar-en-radar.ts';
import kompasEnBewegingsmeter from './kompas-en-bewegingsmeter.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [gpsEnSatellieten, echoSonarEnRadar, kompasEnBewegingsmeter];
