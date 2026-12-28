/* De codelessen in volgorde. */
import vochtmeter from './vochtmeter.ts';
import hoogsteTemperatuur from './hoogste-temperatuur.ts';
import temperatuurlogger from './temperatuurlogger.ts';
import vochtgrafiek from './vochtgrafiek.ts';
import ventilator from './ventilator.ts';
import slagboom from './slagboom.ts';
import plantenwachter from './plantenwachter.ts';
import deuralarm from './deuralarm.ts';
import codeslot from './codeslot.ts';
import type { CodeLes } from '../../codeles.ts';

export const LESSEN: CodeLes[] = [vochtmeter, hoogsteTemperatuur, temperatuurlogger, vochtgrafiek, ventilator, slagboom, plantenwachter, deuralarm, codeslot];
