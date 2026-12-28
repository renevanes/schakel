/** De proefjes van Zelf apparaten maken, deel Van prikbord naar echt apparaat. Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const ECHT_APPARAAT_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'maak-solderen-p': { soort: 'volgorde', stappen: [
    ["Het pootje door het gaatje steken", "Put the leg through the hole"],
    ["De hete punt tegen pootje en koper zetten", "Put the hot tip against leg and copper"],
    ["Tin tegen de warme plek houden", "Hold solder against the hot spot"],
    ["Het tin weghalen", "Take the solder away"],
    ["De bout weghalen", "Take the iron away"],
    ["Stil laten afkoelen", "Let it cool without moving"],
  ] },
  'maak-eigen-printplaat-p': { soort: 'volgorde', stappen: [
    ["Het schema tekenen", "Draw the schematic"],
    ["Van elk onderdeel de voetafdruk kiezen", "Choose the footprint of each part"],
    ["De onderdelen op de plaat schuiven", "Shuffle the parts on the board"],
    ["De lijnen trekken", "Draw the lines"],
    ["De controle laten draaien", "Run the check"],
    ["De bestanden naar de fabriek sturen", "Send the files to the factory"],
  ] },
  'maak-een-kastje-p': { soort: 'sorteer', vraag: ["Wat vind je van dit plan?", "What do you think of this plan?"], bakken: [["Goed plan", "Good plan"], ["Dit gaat mis", "This goes wrong"]], items: [
    [["Een wifi-bordje in een dicht metalen blik", "A wifi board in a closed metal tin"], 1],
    [["Een halve millimeter ruimte rond de printplaat", "Half a millimetre of space around the circuit board"], 0],
    [["De thermometer vlak naast de warme voeding", "The thermometer right next to the warm power supply"], 1],
    [["Eerst een versie van karton maken", "Making a cardboard version first"], 0],
    [["Een klem op het snoer, zodat trekken geen kwaad kan", "A clamp on the cable, so pulling does no harm"], 0],
    [["Alles dichtlijmen, ook het vakje van de batterij", "Gluing everything shut, including the battery compartment"], 1],
  ] },
  'maak-veilig-voeden-p': { soort: 'sorteer', vraag: ["Is dit veilig?", "Is this safe?"], bakken: [["Veilig", "Safe"], ["Niet doen", "Do not do this"]], items: [
    [["Een gekochte USB-adapter van 5 volt gebruiken", "Using a bought 5 volt USB adapter"], 0],
    [["Zelf twee draden in het stopcontact steken", "Putting two wires in the socket yourself"], 1],
    [["Een bolle accu nog één keer opladen", "Charging a swollen battery one more time"], 1],
    [["Een zekering vlak na de accu zetten", "Putting a fuse right after the battery"], 0],
    [["Een adapter met meer ampère dan nodig, en de goede volt", "An adapter with more amps than needed, and the right volts"], 0],
    [["Een nieuw apparaat meteen een nacht alleen aan laten", "Leaving a new device on alone for a night right away"], 1],
  ] },
  'maak-van-een-naar-honderd-p': { soort: 'sorteer', vraag: ["Hoe vaak betaal je dit?", "How often do you pay this?"], bakken: [["Eén keer", "Once"], ["Voor elk stuk", "For each piece"]], items: [
    [["Het ontwerp van de printplaat", "The design of the circuit board"], 0],
    [["De chip op de plaat", "The chip on the board"], 1],
    [["De mal om de kastjes te maken", "The mould for making the cases"], 0],
    [["Het doosje om het te versturen", "The box to ship it in"], 1],
    [["De keuring van het ontwerp", "The approval of the design"], 0],
    [["Tien tellen testen", "Ten seconds of testing"], 1],
  ] },
};
