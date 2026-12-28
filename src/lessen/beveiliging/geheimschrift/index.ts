/* Geheimschrift: de lessen in volgorde. */
import geheimschriftDoorDeEeuwen from './geheimschrift-door-de-eeuwen.ts';
import deEnigma from './de-enigma.ts';
import hetOnkraakbareKladblok from './het-onkraakbare-kladblok.ts';
import echtToevalMaken from './echt-toeval-maken.ts';
import desDeEersteStandaard from './des-de-eerste-standaard.ts';
import husselenEnVervangen from './husselen-en-vervangen.ts';
import aesDeOpvolger from './aes-de-opvolger.ts';
import blokkenAanElkaar from './blokken-aan-elkaar.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [geheimschriftDoorDeEeuwen, deEnigma, hetOnkraakbareKladblok, echtToevalMaken, desDeEersteStandaard, husselenEnVervangen, aesDeOpvolger, blokkenAanElkaar];
