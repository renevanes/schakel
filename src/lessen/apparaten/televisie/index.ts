/* Televisie en schermen: de lessen in volgorde. */
import lijnVoorLijn from './lijn-voor-lijn.ts';
import hetBeeldsignaal from './het-beeldsignaal.ts';
import lcd from './lcd.ts';
import oledEnLed from './oled-en-led.ts';
import beeldOverEenDraad from './beeld-over-een-draad.ts';
import vanUitzendingTotStream from './van-uitzending-tot-stream.ts';
import hetAanraakscherm from './het-aanraakscherm.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [lijnVoorLijn, hetBeeldsignaal, lcd, oledEnLed, beeldOverEenDraad, vanUitzendingTotStream, hetAanraakscherm];
