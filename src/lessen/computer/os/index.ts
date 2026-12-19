/* Besturingssysteem van binnen: de lessen in volgorde. */
import osAppsVragenHetSysteem from './os-apps-vragen-het-systeem';
import osWieIsErAanDeBeurt from './os-wie-is-er-aan-de-beurt';
import osGeheugenInPaginas from './os-geheugen-in-paginas';
import osBestandenOpEenSchijf from './os-bestanden-op-een-schijf';
import osOnderdelenAansturen from './os-onderdelen-aansturen';
import osProgrammasInHunEigenHok from './os-programmas-in-hun-eigen-hok';
import type { Les } from '../../les';

export const LESSEN: Les[] = [osAppsVragenHetSysteem, osWieIsErAanDeBeurt, osGeheugenInPaginas, osBestandenOpEenSchijf, osOnderdelenAansturen, osProgrammasInHunEigenHok];
