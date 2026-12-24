/* Pad Netwerk en internet, hoofdstuk 13: de lessen van de delen in volgorde. */
import { LESSEN as BITS } from './bits';
import { LESSEN as WEB } from './web';
import { LESSEN as THUIS } from './thuis';
import { LESSEN as SLIM_HUIS } from './slim-huis';
import { LESSEN as PRIVACY } from './privacy';
import { LESSEN as BINNEN } from './binnen';
import { LESSEN as DATACENTERS } from './datacenters';
import { LESSEN as ALTIJD_AAN } from './altijd-aan';
import { LESSEN as PROTOCOLLEN } from './protocollen';
import { LESSEN as DRAADLOOS } from './draadloos';
import { LESSEN as WACHTTIJD } from './wachttijd';
import type { Les } from '../les';

export { BITS, WEB, THUIS, SLIM_HUIS, PRIVACY, BINNEN, DATACENTERS, WACHTTIJD, ALTIJD_AAN, PROTOCOLLEN, DRAADLOOS };

export const NET_LESSEN: Les[] = [...BITS, ...WEB, ...THUIS, ...SLIM_HUIS, ...PRIVACY, ...BINNEN, ...DATACENTERS, ...WACHTTIJD, ...ALTIJD_AAN, ...PROTOCOLLEN, ...DRAADLOOS];
