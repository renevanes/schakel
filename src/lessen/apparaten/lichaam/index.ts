/* Kijken in je lichaam: de lessen in volgorde. */
import eenRontgenfoto from './een-rontgenfoto.ts';
import eenEcho from './een-echo.ts';
import deMriScanner from './de-mri-scanner.ts';
import jeHartslagMeten from './je-hartslag-meten.ts';
import hetGehoorapparaat from './het-gehoorapparaat.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenRontgenfoto, eenEcho, deMriScanner, jeHartslagMeten, hetGehoorapparaat];
