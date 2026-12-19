/* Theorie, deel 5: De computer. De modules in volgorde. */
import rekenblok from './rekenblok';
import deProcessor from './de-processor';
import eenOpdrachtOnthouden from './een-opdracht-onthouden';
import laatjesMetNummers from './laatjes-met-nummers';
import deVingerDieAanwijst from './de-vinger-die-aanwijst';
import opdrachtVoorOpdracht from './opdracht-voor-opdracht';
import eenGetalAlsOpdracht from './een-getal-als-opdracht';
import hetRekenhartVanDeComputer from './het-rekenhart-van-de-computer';
import herhalenEnBeslissen from './herhalen-en-beslissen';
import keerZonderKeer from './keer-zonder-keer';
import toetsenWordenGetallen from './toetsen-worden-getallen';
import lettersZijnGetallen from './letters-zijn-getallen';
import beslissenOpNul from './beslissen-op-nul';
import geheugenZonderStroom from './geheugen-zonder-stroom';
import type { TheorieDeel } from '../../../theorie';

export const DEEL: TheorieDeel = {
  titel: ["De computer", "The computer"],
  modules: [rekenblok, deProcessor, eenOpdrachtOnthouden, laatjesMetNummers, deVingerDieAanwijst, opdrachtVoorOpdracht, eenGetalAlsOpdracht, hetRekenhartVanDeComputer, herhalenEnBeslissen, keerZonderKeer, toetsenWordenGetallen, lettersZijnGetallen, beslissenOpNul, geheugenZonderStroom],
};
