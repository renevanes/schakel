/* De grote rekenmachine: de lessen in volgorde. */
import schakelaarEnLampje from './schakelaar-en-lampje.ts';
import lampjesZijnGetallen from './lampjes-zijn-getallen.ts';
import optellen from './optellen.ts';
import aftrekken from './aftrekken.ts';
import keer from './keer.ts';
import delen from './delen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [schakelaarEnLampje, lampjesZijnGetallen, optellen, aftrekken, keer, delen];
