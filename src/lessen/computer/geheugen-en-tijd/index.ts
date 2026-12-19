/* Geheugen, lading en tijd: de lessen in volgorde. */
import vanWoordenNaarOpdrachtgetallen from './van-woorden-naar-opdrachtgetallen';
import geheugenEnBussen from './geheugen-en-bussen';
import condensatorenEnTijd from './condensatoren-en-tijd';
import ladingAlsBuffer from './lading-als-buffer';
import hetLampjeDimmen from './het-lampje-dimmen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vanWoordenNaarOpdrachtgetallen, geheugenEnBussen, condensatorenEnTijd, ladingAlsBuffer, hetLampjeDimmen];
