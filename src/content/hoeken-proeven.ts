/** De proefjes van Wiskunde achter techniek, deel Hoeken en afstanden (46-6). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const HOEKEN_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'wis-afstand-en-plek-p': { soort: 'sorteer', vraag: ["Hoe lang is de schuine weg?", "How long is the slanted way?"], bakken: [["10 of minder", "10 or less"], ["Meer dan 10", "More than 10"]], items: [
    [["3 opzij en 4 omhoog", "3 across and 4 up"], 0],
    [["6 opzij en 8 omhoog", "6 across and 8 up"], 0],
    [["9 opzij en 12 omhoog", "9 across and 12 up"], 1],
    [["7 opzij en 7 omhoog", "7 across and 7 up"], 0],
    [["1 opzij en 11 omhoog", "1 across and 11 up"], 1],
    [["8 opzij en 8 omhoog", "8 across and 8 up"], 1],
  ] },
  'wis-hoeken-en-draaien-p': { soort: 'volgorde', stappen: [
    ["Beide wielen even snel vooruit", "Both wheels forwards equally fast"],
    ["Tikken tellen tot de zijde lang genoeg is", "Count ticks until the side is long enough"],
    ["Beide wielen stilzetten", "Stop both wheels"],
    ["Eén wiel vooruit en één achteruit tot 90 graden", "One wheel forwards and one backwards up to 90 degrees"],
    ["Weer beide wielen vooruit voor de volgende zijde", "Both wheels forwards again for the next side"],
  ] },
  'wis-sinus-als-wiel-p': { soort: 'sorteer', vraag: ["Waar zit het punt?", "Where is the point?"], bakken: [["Boven de as", "Above the axle"], ["Op de hoogte van de as", "Level with the axle"], ["Onder de as", "Below the axle"]], items: [
    [["Na 30 graden", "After 30 degrees"], 0],
    [["Na 180 graden", "After 180 degrees"], 1],
    [["Na 270 graden", "After 270 degrees"], 2],
    [["Na 90 graden", "After 90 degrees"], 0],
    [["Na 360 graden", "After 360 degrees"], 1],
    [["Na 200 graden", "After 200 degrees"], 2],
  ] },
  'wis-diepte-op-een-plat-scherm-p': { soort: 'volgorde', stappen: [
    ["Opzoeken waar het punt in de wereld ligt", "Look up where the point is in the world"],
    ["Verschuiven zodat de camera in het midden staat", "Shift it so that the camera is in the middle"],
    ["Draaien naar de kijkrichting", "Turn it to the viewing direction"],
    ["Delen door de afstand", "Divide by the distance"],
    ["De driehoek op het scherm inkleuren", "Colour in the triangle on the screen"],
  ] },
};
