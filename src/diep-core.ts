/**
 * Nog dieper: de rekenregels van de proefjes, zonder scherm. De gegevens staan in content/diep-lessen.ts.
 * Het zijn eenvoudige modellen om te snappen wat er gebeurt; echte potloodstrepen en spoelen verschillen sterk.
 */
import { BATTERY_OHM, COIL_OHM_PER_TURN, HOT_AMP, PENCIL_OHM_PER_CM, PULL_AT } from './content/diep-lessen';

/** Een potloodstreep: lengte in centimeter, laag = hoe vaak je eroverheen kleurt. */
export const pencilOhm = (cm: number, layers: number): number => (PENCIL_OHM_PER_CM * cm) / layers;
/** De stroom door een lampje (2 V) met de streep als stroomrem, bij 5 V, in milliampère. */
export const pencilMilliamp = (cm: number, layers: number): number => (3 / pencilOhm(cm, layers)) * 1000;
export type Glow = 'uit' | 'zwak' | 'goed';
export const glow = (mA: number): Glow => (mA < 0.1 ? 'uit' : mA < 1 ? 'zwak' : 'goed');

/** Een spoel om een spijker: windingen en AA-batterijen van 1,5 V. */
export function coil(turns: number, batteries: number): { amp: number; pull: number; pulls: boolean; hot: boolean } {
  const amp = (1.5 * batteries) / (COIL_OHM_PER_TURN * turns + BATTERY_OHM), pull = amp * turns;
  return { amp, pull, pulls: pull >= PULL_AT, hot: amp > HOT_AMP };
}

/** Twee relais, A en B: hoe hun contacten zitten. */
export type Wiring = 'serie' | 'naast' | 'rust';
export const relayLamp = (wiring: Wiring, a: boolean, b: boolean): boolean => (wiring === 'serie' ? a && b : wiring === 'naast' ? a || b : !a);
export const wiringGate = (wiring: Wiring): 'EN' | 'OF' | 'NIET' => (wiring === 'serie' ? 'EN' : wiring === 'naast' ? 'OF' : 'NIET');

/** Drie laagjes silicium. Alleen N-P-N is een stroomdeurtje dat je met de basis (het midden) open zet. */
export type Layer = 'N' | 'P';
export const isNpn = (layers: Layer[]): boolean => layers.join('') === 'NPN';
/** Laat de stroom door van boven naar onder, als de basis wel of geen stroompje krijgt? */
export const conducts = (layers: Layer[], base: boolean): boolean => (isNpn(layers) ? base : layers.every((l) => l === layers[0]));
