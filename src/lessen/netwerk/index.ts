/* Pad Netwerk en internet, hoofdstuk 13: de lessen van de delen in volgorde. */
import { LESSEN as BITS } from './bits/index.ts';
import { LESSEN as WEB } from './web/index.ts';
import { LESSEN as THUIS } from './thuis/index.ts';
import { LESSEN as SLIM_HUIS } from './slim-huis/index.ts';
import { LESSEN as PRIVACY } from './privacy/index.ts';
import { LESSEN as BINNEN } from './binnen/index.ts';
import { LESSEN as DATACENTERS } from './datacenters/index.ts';
import { LESSEN as ALTIJD_AAN } from './altijd-aan/index.ts';
import { LESSEN as PROTOCOLLEN } from './protocollen/index.ts';
import { LESSEN as DRAADLOOS } from './draadloos/index.ts';
import { LESSEN as WACHTTIJD } from './wachttijd/index.ts';
import type { Les } from '../les.ts';

export { BITS, WEB, THUIS, SLIM_HUIS, PRIVACY, BINNEN, DATACENTERS, WACHTTIJD, ALTIJD_AAN, PROTOCOLLEN, DRAADLOOS };

export const NET_LESSEN: Les[] = [...BITS, ...WEB, ...THUIS, ...SLIM_HUIS, ...PRIVACY, ...BINNEN, ...DATACENTERS, ...WACHTTIJD, ...ALTIJD_AAN, ...PROTOCOLLEN, ...DRAADLOOS];
