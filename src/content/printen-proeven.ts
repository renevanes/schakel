/** De proefjes van Hoe apparaten werken, deel Printen, laag voor laag (29-18). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const PRINTEN_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'app-inkt-in-druppels-p': { soort: 'volgorde', stappen: [
    ["De kop komt boven de goede plek", "The head arrives above the right spot"],
    ["Het plaatje achter het gaatje wordt heet", "The plate behind the hole gets hot"],
    ["Een beetje inkt verdampt tot een bel", "A little ink evaporates into a bubble"],
    ["De bel duwt een druppel naar buiten", "The bubble pushes a drop out"],
    ["De bel klapt in en er stroomt nieuwe inkt toe", "The bubble collapses and new ink flows in"],
  ] },
  'app-de-laserprinter-p': { soort: 'volgorde', stappen: [
    ["De rol krijgt overal lading", "The drum gets charge everywhere"],
    ["De laser tekent de letters op de rol", "The laser draws the letters on the drum"],
    ["Poeder blijft aan de letters hangen", "Powder sticks to the letters"],
    ["Het papier trekt het poeder van de rol", "The paper pulls the powder off the drum"],
    ["Hete rollen smelten het poeder vast", "Hot rollers melt the powder in place"],
    ["De rol wordt schoongeveegd", "The drum is wiped clean"],
  ] },
  'app-de-3d-printer-p': { soort: 'sorteer', vraag: ["Heeft deze vorm steun nodig?", "Does this shape need support?"], bakken: [["Steun nodig", "Needs support"], ["Gaat zo goed", "Fine as it is"]], items: [
    [["Een letter T, met de armen bovenaan", "A letter T, with the arms at the top"], 0],
    [["Een piramide met de punt omhoog", "A pyramid with the point up"], 1],
    [["Een paddenstoel met een platte hoed", "A mushroom with a flat cap"], 0],
    [["Een rechte bloempot", "A straight flower pot"], 1],
    [["Een poppetje met gestrekte armen", "A figure with outstretched arms"], 0],
    [["Een letter Y met schuine armen", "A letter Y with slanted arms"], 1],
  ] },
  'app-van-tekening-naar-laagjes-p': { soort: 'volgorde', stappen: [
    ["Het oude knopje opmeten", "Measure the old knob"],
    ["De vorm tekenen op het scherm", "Draw the shape on the screen"],
    ["De tekening in laagjes laten snijden", "Have the drawing cut into layers"],
    ["De lagen nakijken op het scherm", "Check the layers on the screen"],
    ["Het knopje printen", "Print the knob"],
    ["Passen op de radio en de maat verbeteren", "Try it on the radio and improve the size"],
  ] },
};
