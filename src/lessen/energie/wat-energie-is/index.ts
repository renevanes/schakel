/* Wat energie is: de lessen in volgorde. */
import vormen from './vormen-van-energie';
import joule from './de-joule';
import vermogen from './vermogen';
import raaktNietOp from './energie-raakt-niet-op';
import verlies from './waar-het-verlies-heen-gaat';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vormen, joule, vermogen, raaktNietOp, verlies];
