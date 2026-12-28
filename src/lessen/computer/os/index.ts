/* Besturingssysteem van binnen: de lessen in volgorde. */
import osAppsVragenHetSysteem from './os-apps-vragen-het-systeem.ts';
import osWieIsErAanDeBeurt from './os-wie-is-er-aan-de-beurt.ts';
import osGeheugenInPaginas from './os-geheugen-in-paginas.ts';
import osBestandenOpEenSchijf from './os-bestanden-op-een-schijf.ts';
import osOnderdelenAansturen from './os-onderdelen-aansturen.ts';
import osProgrammasInHunEigenHok from './os-programmas-in-hun-eigen-hok.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [osAppsVragenHetSysteem, osWieIsErAanDeBeurt, osGeheugenInPaginas, osBestandenOpEenSchijf, osOnderdelenAansturen, osProgrammasInHunEigenHok];
