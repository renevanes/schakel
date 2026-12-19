/* De codelessen in volgorde. */
import vochtmeter from './vochtmeter';
import hoogsteTemperatuur from './hoogste-temperatuur';
import temperatuurlogger from './temperatuurlogger';
import vochtgrafiek from './vochtgrafiek';
import ventilator from './ventilator';
import slagboom from './slagboom';
import plantenwachter from './plantenwachter';
import deuralarm from './deuralarm';
import codeslot from './codeslot';
import type { CodeLes } from '../../codeles';

export const LESSEN: CodeLes[] = [vochtmeter, hoogsteTemperatuur, temperatuurlogger, vochtgrafiek, ventilator, slagboom, plantenwachter, deuralarm, codeslot];
