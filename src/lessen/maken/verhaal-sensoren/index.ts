/* Verhaal: de lessen in volgorde. */
import meten from './meten.ts';
import regelen from './regelen.ts';
import vanMetingTotGetal from './van-meting-tot-getal.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [meten, regelen, vanMetingTotGetal];
