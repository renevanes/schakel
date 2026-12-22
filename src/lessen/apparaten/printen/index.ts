/* Printen, laag voor laag: de lessen in volgorde (deel 29-18). */
import inktInDruppels from './inkt-in-druppels';
import deLaserprinter from './de-laserprinter';
import de3dPrinter from './de-3d-printer';
import vanTekeningNaarLaagjes from './van-tekening-naar-laagjes';
import type { Les } from '../../les';

export const LESSEN: Les[] = [inktInDruppels, deLaserprinter, de3dPrinter, vanTekeningNaarLaagjes];
