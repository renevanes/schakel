/* Geheugen, lading en tijd: de lessen in volgorde. */
import vanWoordenNaarOpdrachtgetallen from './van-woorden-naar-opdrachtgetallen.ts';
import geheugenEnBussen from './geheugen-en-bussen.ts';
import condensatorenEnTijd from './condensatoren-en-tijd.ts';
import ladingAlsBuffer from './lading-als-buffer.ts';
import hetLampjeDimmen from './het-lampje-dimmen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vanWoordenNaarOpdrachtgetallen, geheugenEnBussen, condensatorenEnTijd, ladingAlsBuffer, hetLampjeDimmen];
