/* Televisie en schermen: de lessen in volgorde. */
import lijnVoorLijn from './lijn-voor-lijn';
import hetBeeldsignaal from './het-beeldsignaal';
import lcd from './lcd';
import oledEnLed from './oled-en-led';
import beeldOverEenDraad from './beeld-over-een-draad';
import vanUitzendingTotStream from './van-uitzending-tot-stream';
import hetAanraakscherm from './het-aanraakscherm';
import type { Les } from '../../les';

export const LESSEN: Les[] = [lijnVoorLijn, hetBeeldsignaal, lcd, oledEnLed, beeldOverEenDraad, vanUitzendingTotStream, hetAanraakscherm];
