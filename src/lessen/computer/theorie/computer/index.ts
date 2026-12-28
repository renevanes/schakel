/* Theorie, deel 5: De computer. De modules in volgorde. */
import rekenblok from './rekenblok.ts';
import deProcessor from './de-processor.ts';
import eenOpdrachtOnthouden from './een-opdracht-onthouden.ts';
import laatjesMetNummers from './laatjes-met-nummers.ts';
import deVingerDieAanwijst from './de-vinger-die-aanwijst.ts';
import opdrachtVoorOpdracht from './opdracht-voor-opdracht.ts';
import eenGetalAlsOpdracht from './een-getal-als-opdracht.ts';
import hetRekenhartVanDeComputer from './het-rekenhart-van-de-computer.ts';
import herhalenEnBeslissen from './herhalen-en-beslissen.ts';
import keerZonderKeer from './keer-zonder-keer.ts';
import toetsenWordenGetallen from './toetsen-worden-getallen.ts';
import lettersZijnGetallen from './letters-zijn-getallen.ts';
import beslissenOpNul from './beslissen-op-nul.ts';
import geheugenZonderStroom from './geheugen-zonder-stroom.ts';
import type { TheorieDeel } from '../../../theorie.ts';

export const DEEL: TheorieDeel = {
  titel: ["De computer", "The computer"],
  modules: [rekenblok, deProcessor, eenOpdrachtOnthouden, laatjesMetNummers, deVingerDieAanwijst, opdrachtVoorOpdracht, eenGetalAlsOpdracht, hetRekenhartVanDeComputer, herhalenEnBeslissen, keerZonderKeer, toetsenWordenGetallen, lettersZijnGetallen, beslissenOpNul, geheugenZonderStroom],
};
