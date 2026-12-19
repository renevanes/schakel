/* Pad Hoe apparaten werken, hoofdstuk 29: de lessen van de delen in volgorde. */
import { LESSEN as GELUID } from './geluid';
import { LESSEN as GELUID_ALS_GETALLEN } from './geluid-als-getallen';
import { LESSEN as RADIO } from './radio';
import { LESSEN as BEELD } from './beeld';
import { LESSEN as TELEVISIE } from './televisie';
import { LESSEN as BATTERIJEN } from './batterijen';
import { LESSEN as STROOM_IN_HUIS } from './stroom-in-huis';
import { LESSEN as STROOMNET } from './stroomnet';
import { LESSEN as MAGNETEN } from './magneten';
import { LESSEN as IN_HUIS } from './in-huis';
import { LESSEN as WAAR_BEN_JE } from './waar-ben-je';
import { LESSEN as TELEFOON } from './telefoon';
import { LESSEN as LICHAAM } from './lichaam';
import { LESSEN as SIGNALEN } from './signalen';
import { LESSEN as ENERGIE } from './energie';
import type { Les } from '../les';

export { GELUID, GELUID_ALS_GETALLEN, RADIO, BEELD, TELEVISIE, BATTERIJEN, STROOM_IN_HUIS, STROOMNET, MAGNETEN, IN_HUIS, WAAR_BEN_JE, TELEFOON, LICHAAM, SIGNALEN, ENERGIE };
export const APP_LESSEN: Les[] = [...GELUID, ...GELUID_ALS_GETALLEN, ...RADIO, ...BEELD, ...TELEVISIE, ...BATTERIJEN, ...STROOM_IN_HUIS, ...STROOMNET, ...MAGNETEN, ...IN_HUIS, ...WAAR_BEN_JE, ...TELEFOON, ...LICHAAM, ...SIGNALEN, ...ENERGIE];
