/** De proefjes van Hoe apparaten werken, deel Vliegen (29-17). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const VLIEGEN_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'app-waarom-een-vliegtuig-vliegt-p': { soort: 'sorteer', vraag: ["Geeft dit meer of minder draagkracht?", "Does this give more or less lift?"], bakken: [["Meer", "More"], ["Minder", "Less"]], items: [
    [["Sneller vliegen", "Flying faster"], 0],
    [["Kleppen uitschuiven, zodat de vleugel groter wordt", "Sliding out flaps, so the wing gets bigger"], 0],
    [["Hoger vliegen, waar de lucht dunner is", "Flying higher, where the air is thinner"], 1],
    [["De vleugel van 2 naar 6 graden schuin zetten", "Tilting the wing from 2 to 6 degrees"], 0],
    [["De vleugel zo schuin zetten dat de lucht loslaat", "Tilting the wing so far that the air lets go"], 1],
    [["Afremmen vlak voor de landing", "Slowing down just before landing"], 1],
  ] },
  'app-sturen-in-de-lucht-p': { soort: 'sorteer', vraag: ["Welk roer gebruikt de piloot hier vooral?", "Which control surface does the pilot mainly use here?"], bakken: [["Rolroeren", "Ailerons"], ["Hoogteroer", "Elevator"], ["Richtingsroer", "Rudder"]], items: [
    [["De neus omhoog om te stijgen", "Nose up to climb"], 1],
    [["Opzij kantelen voor een bocht", "Tilting sideways for a turn"], 0],
    [["De neus recht zetten bij zijwind vlak voor de landing", "Straightening the nose in a side wind just before landing"], 2],
    [["De neus omlaag na een overtrek", "Nose down after a stall"], 1],
    [["Weer recht gaan hangen na een bocht", "Levelling out after a turn"], 0],
    [["Recht blijven als één motor uitvalt", "Staying straight when one engine fails"], 2],
  ] },
  'app-de-straalmotor-p': { soort: 'volgorde', stappen: [
    ["De ventilator zuigt lucht aan", "The fan sucks in air"],
    ["Rijen schoepen persen de lucht samen", "Rows of blades squeeze the air"],
    ["Brandstof komt erbij en verbrandt", "Fuel is added and burns"],
    ["Het hete gas draait de turbine", "The hot gas turns the turbine"],
    ["Het gas spuit naar achteren", "The gas shoots out of the back"],
  ] },
  'app-hoe-een-drone-stil-hangt-p': { soort: 'sorteer', vraag: ["Welke motoren gaan sneller?", "Which motors speed up?"], bakken: [["Alle vier", "All four"], ["Twee naast elkaar", "Two side by side"], ["Twee schuin tegenover elkaar", "Two diagonally opposite"]], items: [
    [["Recht omhoog", "Straight up"], 0],
    [["Vooruit vliegen", "Flying forwards"], 1],
    [["Op de plek ronddraaien", "Turning on the spot"], 2],
    [["Naar links schuiven", "Moving to the left"], 1],
    [["Een zwaardere camera dragen", "Carrying a heavier camera"], 0],
    [["Met de neus naar het noorden draaien", "Turning the nose to the north"], 2],
  ] },
  'app-de-automatische-piloot-p': { soort: 'sorteer', vraag: ["Wie doet dit?", "Who does this?"], bakken: [["De automatische piloot", "The autopilot"], ["De piloten", "The pilots"]], items: [
    [["Urenlang precies dezelfde hoogte vasthouden", "Holding exactly the same height for hours"], 0],
    [["Kiezen naar welk ander vliegveld je gaat bij onweer", "Choosing which other airport to go to in a storm"], 1],
    [["De route van punt naar punt volgen", "Following the route from point to point"], 0],
    [["Opstijgen van de startbaan", "Taking off from the runway"], 1],
    [["Overleggen met de verkeersleiding", "Talking to air traffic control"], 1],
    [["Bij dikke mist de radiobundels volgen tot op de baan", "Following the radio beams to the runway in thick fog"], 0],
  ] },
};
