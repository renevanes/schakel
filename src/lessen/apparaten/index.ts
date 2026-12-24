/* Pad Hoe apparaten werken, hoofdstuk 29: de lessen van de delen in volgorde. De delen over energie staan in src/lessen/energie/. */
import { LESSEN as GELUID } from './geluid';
import { LESSEN as GELUID_ALS_GETALLEN } from './geluid-als-getallen';
import { LESSEN as RADIO } from './radio';
import { LESSEN as BEELD } from './beeld';
import { LESSEN as TELEVISIE } from './televisie';
import { LESSEN as IN_HUIS } from './in-huis';
import { LESSEN as WAAR_BEN_JE } from './waar-ben-je';
import { LESSEN as TELEFOON } from './telefoon';
import { LESSEN as LICHAAM } from './lichaam';
import { LESSEN as AUTO } from './auto';
import { LESSEN as VLIEGEN } from './vliegen';
import { LESSEN as TREIN } from './trein';
import { LESSEN as PRINTEN } from './printen';
import { LESSEN as KRACHT } from './kracht';
import { LESSEN as LICHT } from './licht';
import { LESSEN as SIGNALEN } from './signalen';
import type { Les } from '../les';

export { GELUID, GELUID_ALS_GETALLEN, RADIO, BEELD, TELEVISIE, IN_HUIS, WAAR_BEN_JE, TELEFOON, LICHAAM, AUTO, VLIEGEN, TREIN, PRINTEN, KRACHT, LICHT, SIGNALEN };
export const APP_LESSEN: Les[] = [...GELUID, ...GELUID_ALS_GETALLEN, ...RADIO, ...BEELD, ...TELEVISIE, ...IN_HUIS, ...WAAR_BEN_JE, ...TELEFOON, ...LICHAAM, ...AUTO, ...VLIEGEN, ...TREIN, ...PRINTEN, ...KRACHT, ...LICHT, ...SIGNALEN];
