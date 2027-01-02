/* Pad Hoe apparaten werken, hoofdstuk 29: de lessen van de delen in volgorde. De delen over energie staan in src/lessen/energie/. */
import { LESSEN as GELUID } from './geluid/index.ts';
import { LESSEN as GELUID_ALS_GETALLEN } from './geluid-als-getallen/index.ts';
import { LESSEN as RADIO } from './radio/index.ts';
import { LESSEN as BEELD } from './beeld/index.ts';
import { LESSEN as TELEVISIE } from './televisie/index.ts';
import { LESSEN as IN_HUIS } from './in-huis/index.ts';
import { LESSEN as WAAR_BEN_JE } from './waar-ben-je/index.ts';
import { LESSEN as TELEFOON } from './telefoon/index.ts';
import { LESSEN as LICHAAM } from './lichaam/index.ts';
import { LESSEN as AUTO } from './auto/index.ts';
import { LESSEN as VLIEGEN } from './vliegen/index.ts';
import { LESSEN as TREIN } from './trein/index.ts';
import { LESSEN as PRINTEN } from './printen/index.ts';
import { LESSEN as KRACHT } from './kracht/index.ts';
import { LESSEN as LICHT } from './licht/index.ts';
import { LESSEN as FABRIEK } from './fabriek/index.ts';
import { LESSEN as SIGNALEN } from './signalen/index.ts';
import type { Les } from '../les.ts';

export { GELUID, GELUID_ALS_GETALLEN, RADIO, BEELD, TELEVISIE, IN_HUIS, WAAR_BEN_JE, TELEFOON, LICHAAM, AUTO, VLIEGEN, TREIN, PRINTEN, KRACHT, LICHT, FABRIEK, SIGNALEN };
export const APP_LESSEN: Les[] = [...GELUID, ...GELUID_ALS_GETALLEN, ...RADIO, ...BEELD, ...TELEVISIE, ...IN_HUIS, ...WAAR_BEN_JE, ...TELEFOON, ...LICHAAM, ...AUTO, ...VLIEGEN, ...TREIN, ...PRINTEN, ...KRACHT, ...LICHT, ...FABRIEK, ...SIGNALEN];
