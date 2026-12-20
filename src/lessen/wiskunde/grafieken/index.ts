/* Grafieken lezen: de lessen in volgorde. */
import assen from './assen-en-eenheden';
import helling from './rechte-lijn-en-helling';
import piek from './kromme-en-piek';
import gemiddelde from './gemiddelde-en-uitschieters';
import misleidend from './misleidende-grafieken';
import type { Les } from '../../les';

export const LESSEN: Les[] = [assen, helling, piek, gemiddelde, misleidend];
