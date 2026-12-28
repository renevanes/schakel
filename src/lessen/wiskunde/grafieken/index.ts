/* Grafieken lezen: de lessen in volgorde. */
import assen from './assen-en-eenheden.ts';
import helling from './rechte-lijn-en-helling.ts';
import piek from './kromme-en-piek.ts';
import gemiddelde from './gemiddelde-en-uitschieters.ts';
import misleidend from './misleidende-grafieken.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [assen, helling, piek, gemiddelde, misleidend];
