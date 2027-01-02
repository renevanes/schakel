/** De proefjes van Zelf apparaten maken, deel Werken met een database. Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const DATABASE_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'maak-een-tabel-die-klopt-p': { soort: 'sorteer', vraag: ["Waar hoort dit feit?", "Where does this fact belong?"], bakken: [["Leden", "Members"], ["Uitleningen", "Loans"]], items: [
    [["Het telefoonnummer van Sam", "Sam’s telephone number"], 0],
    [["De dag waarop de boor is meegenomen", "The day the drill was taken"], 1],
    [["De voornaam", "The first name"], 0],
    [["Wanneer het terug moet zijn", "When it has to be back"], 1],
    [["De dag waarop iemand lid werd", "The day someone became a member"], 0],
    [["Of het heel terugkwam", "Whether it came back whole"], 1],
  ] },
  'maak-vragen-stellen-met-sql-p': { soort: 'volgorde', stappen: [
    ["De tabel uitleningen erbij pakken", "Take the loans table"],
    ["Alleen de rijen van dit jaar houden", "Keep only this year’s rows"],
    ["Per lid een stapel maken", "Make a pile per member"],
    ["Tellen hoeveel rijen er op elke stapel liggen", "Count how many rows are on each pile"],
    ["De hoogste aantallen bovenaan zetten", "Put the highest numbers at the top"],
    ["Na drie rijen afknippen", "Cut off after three rows"],
  ] },
  'maak-tabellen-koppelen-p': { soort: 'sorteer', vraag: ["Staat dit lid in het antwoord?", "Is this member in the answer?"], bakken: [["Ja", "Yes"], ["Nee, valt weg", "No, drops out"]], items: [
    [["Sam leende drie keer iets", "Sam borrowed something three times"], 0],
    [["Noor werd gisteren lid en leende nog niets", "Noor joined yesterday and has not borrowed anything"], 1],
    [["Kim leende één keer een zaag", "Kim borrowed a saw once"], 0],
    [["Alex kijkt alleen mee en leent nooit", "Alex only watches and never borrows"], 1],
    [["Robin leende iets en bracht het al terug", "Robin borrowed something and has returned it"], 0],
    [["Lou schreef zich in maar kwam nooit", "Lou signed up but never came"], 1],
  ] },
  'maak-wie-mag-wat-zien-p': { soort: 'sorteer', vraag: ["Heeft de website dit nodig?", "Does the website need this?"], bakken: [["Nodig", "Needed"], ["Niet geven", "Do not give"]], items: [
    [["De namen van de spullen lezen", "Read the names of the tools"], 0],
    [["De ledenlijst lezen", "Read the list of members"], 1],
    [["Zien of een ding nu uitgeleend is", "See whether a tool is out on loan"], 0],
    [["Tabellen wissen", "Delete tables"], 1],
    [["De foto van een ding ophalen", "Fetch the picture of a tool"], 0],
    [["Een ander account meer rechten geven", "Give another account more rights"], 1],
  ] },
  'maak-gegevens-die-blijven-p': { soort: 'volgorde', stappen: [
    ["Het programma stilzetten, zodat er niets bijkomt", "Stop the program, so that nothing is added"],
    ["De kopie van afgelopen nacht op een lege computer zetten", "Put last night’s copy on an empty computer"],
    ["Het logboek afspelen tot vlak voor tien uur", "Replay the log until just before ten o’clock"],
    ["Nakijken of het aantal leden klopt", "Check whether the number of members is right"],
    ["De herstelde database in gebruik nemen", "Start using the restored database"],
    ["Opschrijven hoe het kon gebeuren", "Write down how it could happen"],
  ] },
};
