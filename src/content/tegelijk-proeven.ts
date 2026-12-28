/** De proefjes van Computer bouwen, deel Sneller door tegelijk (9-3). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const TEGELIJK_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'pc-lopende-band-p': { soort: 'volgorde', stappen: [
    ["De opdracht ophalen", "Fetch the instruction"],
    ["Ontcijferen wat er moet gebeuren", "Decode what has to be done"],
    ["De plek in het geheugen uitrekenen", "Work out the place in the memory"],
    ["Het getal uit het geheugen lezen", "Read the number from the memory"],
    ["Het getal in vakje A schrijven", "Write the number into cell A"],
  ] },
  'pc-dichtbij-is-sneller-p': { soort: 'volgorde', stappen: [
    ["Vakjes in de kern zelf (registers)", "Cells in the core itself (registers)"],
    ["Het voorraadje L1", "The L1 store"],
    ["Het voorraadje L3 voor alle kernen", "The L3 store for all cores"],
    ["Het werkgeheugen", "The memory"],
    ["De SSD", "The SSD"],
    ["Een server aan de andere kant van de wereld", "A server on the other side of the world"],
  ] },
  'pc-werk-verdelen-p': { soort: 'sorteer', vraag: ["Kun je dit werk verdelen?", "Can you divide this work?"], bakken: [["Goed te verdelen", "Easy to divide"], ["Moet na elkaar", "One after the other"]], items: [
    [["Duizend foto’s kleiner maken", "Making a thousand photos smaller"], 0],
    [["Steeds de vorige uitkomst keer twee doen", "Doubling the previous result again and again"], 1],
    [["Een woord zoeken in honderd boeken", "Searching for a word in a hundred books"], 0],
    [["Een slot openen met drie codes, waarbij elke code de volgende geeft", "Opening a lock with three codes, each code giving the next"], 1],
    [["Voor elke pixel van een beeld de kleur uitrekenen", "Working out the colour of every pixel of an image"], 0],
    [["Inloggen, dan je saldo ophalen, dan betalen", "Logging in, then fetching your balance, then paying"], 1],
  ] },
  'pc-duizenden-kleine-rekenaars-p': { soort: 'sorteer', vraag: ["Wie doet dit het best?", "Who does this best?"], bakken: [["Processor", "Processor"], ["Videokaart", "Graphics card"]], items: [
    [["De kleur van acht miljoen pixels uitrekenen", "Working out the colour of eight million pixels"], 1],
    [["Beslissen welk programma aan de beurt is", "Deciding which program’s turn it is"], 0],
    [["Een miljard keer- en plussommen voor een AI-model", "A billion multiplications and additions for an AI model"], 1],
    [["Eén formulier controleren met veel als-dan-regels", "Checking one form with many if-then rules"], 0],
    [["Voor elk blokje lucht dezelfde weersom", "The same weather sum for each block of air"], 1],
    [["Reageren op een toets die je indrukt", "Responding to a key you press"], 0],
  ] },
  'pc-twee-keer-zoveel-p': { soort: 'sorteer', vraag: ["Helpt dit flink?", "Does this help a lot?"], bakken: [["Ja, dit is de rem", "Yes, this is the brake"], ["Nee, de rem zit ergens anders", "No, the brake is elsewhere"]], items: [
    [["Het geheugen is vol. Plan: meer geheugen", "The memory is full. Plan: more memory"], 0],
    [["Het geheugen is vol. Plan: een snellere processor", "The memory is full. Plan: a faster processor"], 1],
    [["Eén kern werkt zich te pletter, de rest niet. Plan: meer kernen", "One core is flat out, the rest is not. Plan: more cores"], 1],
    [["Alle kernen zijn druk met een film. Plan: meer kernen", "All cores are busy with a film. Plan: more cores"], 0],
    [["Alles wacht op een oude harde schijf. Plan: een SSD", "Everything waits for an old hard disk. Plan: an SSD"], 0],
    [["Een website is traag door een zwakke wifi. Plan: een nieuwe videokaart", "A website is slow because of weak wifi. Plan: a new graphics card"], 1],
  ] },
};
