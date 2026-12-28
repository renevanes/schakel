/* Theorie, deel 4: Onthouden. De modules in volgorde. */
import flipflop from './flipflop.ts';
import lekkendGeheugen from './lekkend-geheugen.ts';
import schuifregister from './schuifregister.ts';
import eenNeuron from './een-neuron.ts';
import registerEnTeller from './register-en-teller.ts';
import kijkenOpDeTik from './kijken-op-de-tik.ts';
import deAccumulator from './de-accumulator.ts';
import keerIsVaakOptellen from './keer-is-vaak-optellen.ts';
import delenIsVaakAftrekken from './delen-is-vaak-aftrekken.ts';
import vanBitsNaarCijfers from './van-bits-naar-cijfers.ts';
import type { TheorieDeel } from '../../../theorie.ts';

export const DEEL: TheorieDeel = {
  titel: ["Onthouden", "Remembering"],
  modules: [flipflop, lekkendGeheugen, schuifregister, eenNeuron, registerEnTeller, kijkenOpDeTik, deAccumulator, keerIsVaakOptellen, delenIsVaakAftrekken, vanBitsNaarCijfers],
};
