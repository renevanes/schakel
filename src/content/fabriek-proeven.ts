/** De proefjes van Hoe apparaten werken, deel Hoe een fabriek werkt (29-22). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const FABRIEK_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'app-een-computer-in-de-machine-p': { soort: 'volgorde', stappen: [
    ["De sensor ziet een fles en geeft 24 volt", "The sensor sees a bottle and gives 24 volts"],
    ["De computer leest alle ingangen", "The computer reads all the inputs"],
    ["Het programma rekent uit: stop de band", "The program works out: stop the belt"],
    ["De uitgang van de bandmotor gaat uit", "The output of the belt motor goes off"],
    ["De band staat stil", "The belt stands still"],
  ] },
  'app-kracht-uit-lucht-en-olie-p': { soort: 'sorteer', vraag: ["Wat past hier het best?", "What fits best here?"], bakken: [["Lucht", "Air"], ["Olie", "Oil"]], items: [
    [["Snel een lege doos van de band duwen", "Quickly push an empty box off the belt"], 0],
    [["Een schep grond van 2000 kilo optillen", "Lift a 2000-kilo scoop of soil"], 1],
    [["Een staalplaat in de vorm van een autodeur persen", "Press a steel sheet into the shape of a car door"], 1],
    [["Een deur van een bus open en dicht laten gaan", "Open and close the door of a bus"], 0],
    [["Honderd keer per minuut een dop aandrukken", "Press on a cap a hundred times a minute"], 0],
    [["De arm van een hijskraan omhoog houden", "Keep the arm of a crane up"], 1],
  ] },
  'app-bijregelen-tot-het-klopt-p': { soort: 'sorteer', vraag: ["Wat moet de monteur doen?", "What should the technician do?"], bakken: [["Feller zetten", "Make it stronger"], ["Rustiger zetten", "Make it gentler"]], items: [
    [["De temperatuur kruipt een uur lang omhoog", "The temperature creeps up for an hour"], 0],
    [["De lijn schiet telkens boven en onder het doel", "The line keeps shooting above and below the target"], 1],
    [["De klep gaat elke seconde open en dicht", "The valve opens and closes every second"], 1],
    [["Na een koude lading duurt het lang voor het weer klopt", "After a cold batch it takes long to be right again"], 0],
    [["De slingering wordt steeds groter", "The swing keeps getting larger"], 1],
    [["De klep beweegt nauwelijks, ook bij 10 graden verschil", "The valve hardly moves, even at 10 degrees off"], 0],
  ] },
  'app-de-robotarm-p': { soort: 'volgorde', stappen: [
    ["De camera vindt de plek van de doos", "The camera finds the place of the box"],
    ["De robot rekent de zes hoeken uit", "The robot works out the six angles"],
    ["De arm beweegt naar de doos", "The arm moves to the box"],
    ["De zuignap zuigt zich vast", "The suction cup holds on"],
    ["De druksensor meldt dat de doos vastzit", "The pressure sensor reports that the box is held"],
    ["De arm tilt de doos naar de stapel", "The arm lifts the box to the stack"],
  ] },
  'app-veilig-stoppen-p': { soort: 'sorteer', vraag: ["Hoe werkt deze maatregel?", "How does this measure work?"], bakken: [["Werkt vanzelf", "Works by itself"], ["Iemand moet eraan denken", "Someone has to think of it"]], items: [
    [["Een hek dat de machine stopt als je het opent", "A fence that stops the machine when you open it"], 0],
    [["Een bord: pas op je vingers", "A sign: mind your fingers"], 1],
    [["Een lichtscherm voor de pers", "A light curtain in front of the press"], 0],
    [["Een cursus veilig werken", "A course on working safely"], 1],
    [["Een robot die de platen inlegt", "A robot that puts in the sheets"], 0],
    [["Handschoenen die klaarliggen", "Gloves lying ready"], 1],
  ] },
};
