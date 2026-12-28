/* Theorie, deel 1: Hoe onderdelen werken. De modules in volgorde. */
import stroomEnSpanning from './stroom-en-spanning.ts';
import geleiders from './geleiders.ts';
import nEnP from './n-en-p.ts';
import diodeEnLed from './diode-en-led.ts';
import deTransistor from './de-transistor.ts';
import deLichtsensor from './de-lichtsensor.ts';
import type { TheorieDeel } from '../../../theorie.ts';

export const DEEL: TheorieDeel = {
  titel: ["Hoe onderdelen werken", "How parts work"],
  modules: [stroomEnSpanning, geleiders, nEnP, diodeEnLed, deTransistor, deLichtsensor],
};
