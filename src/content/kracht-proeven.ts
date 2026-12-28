/** De proefjes van Hoe apparaten werken, deel Kracht en beweging (29-20). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const KRACHT_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'app-kracht-en-massa-p': { soort: 'sorteer', vraag: ["Wat gebeurt er met de snelheid?", "What happens to the speed?"], bakken: [["Neemt toe", "Goes up"], ["Blijft gelijk", "Stays the same"], ["Neemt af", "Goes down"]], items: [
    [["De motor duwt met 500 newton, de wind remt met 300", "The motor pushes with 500 newtons, the wind brakes with 300"], 0],
    [["Een sonde vliegt met de motor uit door de lege ruimte", "A probe flies through empty space with its engine off"], 1],
    [["Een fiets rolt uit op een vlakke weg", "A bike coasts on a flat road"], 2],
    [["Een bal valt van een balkon", "A ball falls from a balcony"], 0],
    [["De trapkracht is precies even groot als de weerstand", "The pedalling force is exactly as large as the resistance"], 1],
    [["Een trein remt voor het station", "A train brakes for the station"], 2],
  ] },
  'app-hefboom-en-tandwiel-p': { soort: 'sorteer', vraag: ["Wat win je hiermee?", "What do you gain with this?"], bakken: [["Meer kracht", "More force"], ["Meer snelheid of afstand", "More speed or distance"]], items: [
    [["Een lange moersleutel", "A long spanner"], 0],
    [["Een klein tandwiel achter op je fiets", "A small gear at the back of your bike"], 1],
    [["Een krik onder een auto", "A jack under a car"], 0],
    [["Een motortje dat een groot tandwiel aandrijft", "A little motor driving a big gear"], 0],
    [["Een hengel waarvan het topje ver uitzwaait", "A fishing rod whose tip swings out far"], 1],
    [["Een groot tandwiel dat een klein aandrijft", "A big gear driving a small one"], 1],
  ] },
  'app-wrijving-en-lucht-p': { soort: 'sorteer', vraag: ["Wat wil je hier?", "What do you want here?"], bakken: [["Veel wrijving", "A lot of friction"], ["Weinig wrijving", "Little friction"]], items: [
    [["Een remblok tegen de schijf", "A brake pad against the disc"], 0],
    [["De as van een windmolen", "The shaft of a wind turbine"], 1],
    [["De zool van een klimschoen", "The sole of a climbing shoe"], 0],
    [["Een schaats op het ijs", "A skate on the ice"], 1],
    [["Een autoband in een bocht", "A car tyre in a bend"], 0],
    [["De ketting van je fiets", "The chain of your bike"], 1],
  ] },
  'app-energie-van-beweging-p': { soort: 'volgorde', stappen: [
    ["De motor trekt het karretje omhoog", "The motor pulls the car up"],
    ["Op de top is er vooral hoogte", "At the top there is mostly height"],
    ["Onderaan is er vooral snelheid", "At the bottom there is mostly speed"],
    ["De volgende, lagere heuvel maakt er weer hoogte van", "The next, lower hill turns it into height again"],
    ["De remmen maken er aan het eind warmte van", "The brakes turn it into heat at the end"],
  ] },
};
