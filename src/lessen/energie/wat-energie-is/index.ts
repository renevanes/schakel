/* Wat energie is: de lessen in volgorde. */
import vormen from './vormen-van-energie.ts';
import joule from './de-joule.ts';
import vermogen from './vermogen.ts';
import raaktNietOp from './energie-raakt-niet-op.ts';
import verlies from './waar-het-verlies-heen-gaat.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vormen, joule, vermogen, raaktNietOp, verlies];
