/** De proefjes van Netwerk en internet, deel Het slimme huis (13-13). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const SLIM_HUIS_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'net-lamp-eigen-netwerk-p': { soort: 'sorteer', vraag: ["Welke radio past hier het best?", "Which radio fits best here?"], bakken: [["Wifi", "Wifi"], ["Zuinige radio", "Thrifty radio"]], items: [
    [["Een deurbel die beeld doorstuurt", "A doorbell that sends video"], 0],
    [["Een sensor op een raam, met een knoopcel", "A sensor on a window, with a coin cell"], 1],
    [["Een thermometer die elk kwartier meet", "A thermometer that measures every quarter of an hour"], 1],
    [["Een tv waarop je films kijkt", "A TV on which you watch films"], 0],
    [["Een losse knop aan de muur, zonder snoer", "A loose button on the wall, without a cable"], 1],
    [["Een laptop", "A laptop"], 0],
  ] },
  'net-berichten-doorgeven-p': { soort: 'sorteer', vraag: ["Wat doet dit apparaat?", "What does this device do?"], bakken: [["Geeft door", "Passes on"], ["Doet niet mee", "Does not take part"]], items: [
    [["Een slimme lamp die aan de stroom hangt", "A smart lamp connected to the power"], 0],
    [["Een raamsensor met een knoopcel", "A window sensor with a coin cell"], 1],
    [["Een slimme stekker", "A smart plug"], 0],
    [["Een slimme lamp die met de muurschakelaar uit staat", "A smart lamp switched off at the wall"], 1],
    [["Een draadloze knop op een batterij", "A wireless button on a battery"], 1],
    [["Een ledstrip met een eigen adapter in het stopcontact", "An LED strip with its own adapter in the socket"], 0],
  ] },
  'net-een-taal-alle-merken-p': { soort: 'volgorde', stappen: [
    ["Je draait de lamp in en geeft hem stroom", "You screw in the lamp and give it power"],
    ["Je scant de code met je telefoon", "You scan the code with your phone"],
    ["Telefoon en lamp praten versleuteld via bluetooth", "Phone and lamp talk in encrypted form over bluetooth"],
    ["De lamp krijgt de gegevens van je netwerk", "The lamp gets the details of your network"],
    ["De lamp vertelt wat hij kan", "The lamp tells what it can do"],
    ["De app laat de goede knoppen zien", "The app shows the right buttons"],
  ] },
  'net-internet-valt-uit-p': { soort: 'sorteer', vraag: ["Werkt dit nog zonder internet?", "Does this still work without the internet?"], bakken: [["Werkt nog", "Still works"], ["Werkt niet", "Does not work"]], items: [
    [["Een knop die via de hub een lamp aandoet", "A button that turns on a lamp through the hub"], 0],
    [["Een luidspreker die je vraag naar een datacenter stuurt", "A speaker that sends your question to a data centre"], 1],
    [["Een regel op de hub: raam open, verwarming uit", "A rule on the hub: window open, heating off"], 0],
    [["Vanaf je werk kijken of het licht uit is", "Checking from work whether the light is off"], 1],
    [["De voordeur opendoen met een gewone sleutel", "Opening the front door with an ordinary key"], 0],
    [["Een lamp waarvan de app alleen via de cloud werkt", "A lamp whose app only works through the cloud"], 1],
  ] },
};
