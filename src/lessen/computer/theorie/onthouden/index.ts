/* Theorie, deel 4: Onthouden. De modules in volgorde. */
import flipflop from './flipflop';
import lekkendGeheugen from './lekkend-geheugen';
import schuifregister from './schuifregister';
import eenNeuron from './een-neuron';
import registerEnTeller from './register-en-teller';
import kijkenOpDeTik from './kijken-op-de-tik';
import deAccumulator from './de-accumulator';
import keerIsVaakOptellen from './keer-is-vaak-optellen';
import delenIsVaakAftrekken from './delen-is-vaak-aftrekken';
import vanBitsNaarCijfers from './van-bits-naar-cijfers';
import type { TheorieDeel } from '../../../theorie';

export const DEEL: TheorieDeel = {
  titel: ["Onthouden", "Remembering"],
  modules: [flipflop, lekkendGeheugen, schuifregister, eenNeuron, registerEnTeller, kijkenOpDeTik, deAccumulator, keerIsVaakOptellen, delenIsVaakAftrekken, vanBitsNaarCijfers],
};
