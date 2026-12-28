/* Apparaten in huis: de lessen in volgorde. */
import deMagnetron from './de-magnetron.ts';
import inductiekoken from './inductiekoken.ts';
import koelkastEnWarmtepomp from './koelkast-en-warmtepomp.ts';
import deWasmachine from './de-wasmachine.ts';
import deAfstandsbediening from './de-afstandsbediening.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [deMagnetron, inductiekoken, koelkastEnWarmtepomp, deWasmachine, deAfstandsbediening];
