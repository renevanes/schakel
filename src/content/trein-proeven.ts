/** De proefjes van Hoe apparaten werken, deel Trein en spoor (29-19). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const TREIN_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'app-stroom-van-de-bovenleiding-p': { soort: 'volgorde', stappen: [
    ["Het voedingsgebouwtje langs het spoor", "The supply building beside the track"],
    ["De draad boven het spoor", "The wire above the track"],
    ["De beugel op het dak", "The arm on the roof"],
    ["De motor onder de trein", "The motor under the train"],
    ["De stalen wielen", "The steel wheels"],
    ["De rails, terug naar het gebouwtje", "The rails, back to the building"],
  ] },
  'app-is-het-spoor-vrij-p': { soort: 'sorteer', vraag: ["Wat meldt het spoor?", "What does the track report?"], bakken: [["Vrij", "Clear"], ["Bezet", "Occupied"]], items: [
    [["Het stroompje komt aan bij het relais", "The current arrives at the relay"], 0],
    [["Een trein staat op de rails", "A train stands on the rails"], 1],
    [["De rail is gebroken", "The rail is broken"], 1],
    [["Er gingen 24 wielen in en 24 uit", "24 wheels went in and 24 came out"], 0],
    [["De stroom is uitgevallen", "The power has failed"], 1],
    [["Er gingen 24 wielen in en 20 uit", "24 wheels went in and 20 came out"], 1],
  ] },
  'app-seinen-en-wissels-p': { soort: 'volgorde', stappen: [
    ["Iemand vraagt een weg aan voor de trein", "Someone requests a route for the train"],
    ["De computer kijkt of het spoor leeg is", "The computer checks that the track is empty"],
    ["De wissels schuiven in de goede stand", "The points slide into the right position"],
    ["De wissels gaan op slot", "The points are locked"],
    ["Het sein wordt groen", "The signal turns green"],
    ["De trein rijdt voorbij en het sein wordt rood", "The train passes and the signal turns red"],
  ] },
  'app-een-trein-die-zelf-remt-p': { soort: 'sorteer', vraag: ["Wat doet de trein?", "What does the train do?"], bakken: [["Remt zelf", "Brakes itself"], ["Laat je rijden", "Lets you drive"]], items: [
    [["Je mag 80 en rijdt 120 zonder te remmen", "The limit is 80 and you do 120 without braking"], 0],
    [["Je mag 140 en rijdt 130", "The limit is 140 and you do 130"], 1],
    [["Vlak voor rood ga je nog veel te hard", "Just before red you are still much too fast"], 0],
    [["Je mag 40 en rijdt 35", "The limit is 40 and you do 35"], 1],
    [["De bel gaat en je doet niets", "The bell rings and you do nothing"], 0],
    [["De bel gaat en je remt meteen flink", "The bell rings and you brake firmly at once"], 1],
  ] },
};
