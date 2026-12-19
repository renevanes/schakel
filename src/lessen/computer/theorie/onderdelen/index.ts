/* Theorie, deel 1: Hoe onderdelen werken. De modules in volgorde. */
import stroomEnSpanning from './stroom-en-spanning';
import geleiders from './geleiders';
import nEnP from './n-en-p';
import diodeEnLed from './diode-en-led';
import deTransistor from './de-transistor';
import deLichtsensor from './de-lichtsensor';
import type { TheorieDeel } from '../../../theorie';

export const DEEL: TheorieDeel = {
  titel: ["Hoe onderdelen werken", "How parts work"],
  modules: [stroomEnSpanning, geleiders, nEnP, diodeEnLed, deTransistor, deLichtsensor],
};
