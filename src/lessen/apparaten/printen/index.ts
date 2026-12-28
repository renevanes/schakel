/* Printen, laag voor laag: de lessen in volgorde (deel 29-18). */
import inktInDruppels from './inkt-in-druppels.ts';
import deLaserprinter from './de-laserprinter.ts';
import de3dPrinter from './de-3d-printer.ts';
import vanTekeningNaarLaagjes from './van-tekening-naar-laagjes.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [inktInDruppels, deLaserprinter, de3dPrinter, vanTekeningNaarLaagjes];
