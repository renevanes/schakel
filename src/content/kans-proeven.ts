/** De proefjes van Wiskunde achter techniek, deel Kans en toeval (46-4). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const KANS_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'wis-wat-een-kans-is-p': { soort: 'sorteer', vraag: ["Hoe groot is deze kans?", "How big is this chance?"], bakken: [["Kleiner dan de helft", "Less than half"], ["Precies de helft", "Exactly half"], ["Groter dan de helft", "More than half"]], items: [
    [["Je gooit een zes", "You throw a six"], 0],
    [["Je gooit een even getal", "You throw an even number"], 1],
    [["Je gooit geen zes", "You do not throw a six"], 2],
    [["Je gooit een 1 of een 2", "You throw a 1 or a 2"], 0],
    [["Je gooit hoger dan 2", "You throw higher than 2"], 2],
    [["Je gooit een zes, na vijf keer geen zes", "You throw a six, after five times no six"], 0],
    [["Je gooit 4 of hoger", "You throw 4 or higher"], 1],
  ] },
  'wis-kansen-bij-elkaar-p': { soort: 'sorteer', vraag: ["Wat doe je met de kansen?", "What do you do with the chances?"], bakken: [["Vermenigvuldigen", "Multiply"], ["Optellen", "Add"]], items: [
    [["Twee keer achter elkaar kop", "Heads twice in a row"], 0],
    [["Een 3 of een 4 met één dobbelsteen", "A 3 or a 4 with one die"], 1],
    [["Beide schijven gaan in hetzelfde jaar stuk", "Both disks fail in the same year"], 0],
    [["Een rode of een blauwe knikker uit een zak pakken", "Picking a red or a blue marble from a bag"], 1],
    [["Alle drie de lampen in een rij werken", "All three lamps in a row work"], 0],
    [["Vandaag is het zaterdag of zondag", "Today is Saturday or Sunday"], 1],
  ] },
  'wis-steekproef-p': { soort: 'sorteer', vraag: ["Wat voor steekproef is dit?", "What kind of sample is this?"], bakken: [["Eerlijk", "Fair"], ["Scheef", "Skewed"]], items: [
    [["Duizend adressen, geloot uit alle adressen", "A thousand addresses, drawn by lot from all addresses"], 0],
    [["Iedereen die langs de fietsenstalling loopt", "Everyone who walks past the bike shed"], 1],
    [["Een vraag op de site van een fietsclub", "A question on the website of a cycling club"], 1],
    [["Bellen met nummers die een computer willekeurig maakt", "Calling numbers that a computer makes at random"], 0],
    [["Alleen je eigen vrienden", "Only your own friends"], 1],
    [["Alleen wie om acht uur in de file staat", "Only people stuck in traffic at eight o’clock"], 1],
  ] },
  'wis-test-die-het-mis-heeft-p': { soort: 'sorteer', vraag: ["Welke fout is dit?", "Which mistake is this?"], bakken: [["Vals alarm", "False alarm"], ["Gemist", "Missed"]], items: [
    [["De rookmelder piept door een warme douche", "The smoke alarm beeps because of a hot shower"], 0],
    [["Een nepmail komt gewoon in je postvak terecht", "A fake email simply lands in your inbox"], 1],
    [["Een mail van je oma belandt bij de spam", "An email from your grandma ends up in the spam folder"], 0],
    [["Het winkelpoortje piept bij iemand die netjes betaald heeft", "The shop gate beeps at someone who has paid properly"], 0],
    [["Een scheur in een vleugel staat op de foto, en niemand ziet hem", "A crack in a wing is on the picture, and nobody sees it"], 1],
    [["Een kapotte lamp gaat in de doos voor de winkel", "A broken lamp goes in the box for the shop"], 1],
  ] },
  'wis-verband-of-toeval-p': { soort: 'sorteer', vraag: ["Wat is hier aan de hand?", "What is going on here?"], bakken: [["Het een veroorzaakt het ander", "One causes the other"], ["Iets anders zit erachter", "Something else is behind it"]], items: [
    [["Meer ijsjes verkocht, meer mensen verbrand", "More ice creams sold, more people sunburnt"], 1],
    [["Een zwaardere last op de fiets, een langere remweg", "A heavier load on the bike, a longer braking distance"], 0],
    [["Meer ooievaars in een land, meer baby’s", "More storks in a country, more babies"], 1],
    [["Een dikkere trui aan, warmer aan je lijf", "A thicker jumper on, warmer on your body"], 0],
    [["Meer brandweerwagens bij een brand, meer schade", "More fire engines at a fire, more damage"], 1],
    [["Grotere voeten, beter kunnen lezen (bij opgroeiende mensen)", "Bigger feet, better at reading (in people who are growing up)"], 1],
  ] },
};
