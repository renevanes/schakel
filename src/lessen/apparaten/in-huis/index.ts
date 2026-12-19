/* Apparaten in huis: de lessen in volgorde. */
import deMagnetron from './de-magnetron';
import inductiekoken from './inductiekoken';
import koelkastEnWarmtepomp from './koelkast-en-warmtepomp';
import deWasmachine from './de-wasmachine';
import deAfstandsbediening from './de-afstandsbediening';
import type { Les } from '../../les';

export const LESSEN: Les[] = [deMagnetron, inductiekoken, koelkastEnWarmtepomp, deWasmachine, deAfstandsbediening];
