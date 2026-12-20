/* Magneten en motoren: de lessen in volgorde. */
import stroomMaaktEenMagneet from './stroom-maakt-een-magneet';
import deElektromotor from './de-elektromotor';
import deDynamo from './de-dynamo';
import stappenmotorEnServo from './stappenmotor-en-servo';
import deElektrischeFietsEnAuto from './de-elektrische-fiets-en-auto';
import type { Les } from '../../les';

export const LESSEN: Les[] = [stroomMaaktEenMagneet, deElektromotor, deDynamo, stappenmotorEnServo, deElektrischeFietsEnAuto];
