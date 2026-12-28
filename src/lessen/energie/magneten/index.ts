/* Magneten en motoren: de lessen in volgorde. */
import stroomMaaktEenMagneet from './stroom-maakt-een-magneet.ts';
import deElektromotor from './de-elektromotor.ts';
import deDynamo from './de-dynamo.ts';
import stappenmotorEnServo from './stappenmotor-en-servo.ts';
import deElektrischeFietsEnAuto from './de-elektrische-fiets-en-auto.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [stroomMaaktEenMagneet, deElektromotor, deDynamo, stappenmotorEnServo, deElektrischeFietsEnAuto];
