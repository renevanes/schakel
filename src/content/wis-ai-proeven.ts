/** De proefjes van Wiskunde achter techniek, deel De wiskunde achter AI (46-5). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const WIS_AI_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'wis-ai-formule-lezen-p': { soort: 'volgorde', stappen: [
    ["Vul voor elke letter het getal in", "Fill in the number for every letter"],
    ["Doe elke invoer keer zijn gewicht", "Multiply every input by its weight"],
    ["Tel alle uitkomsten op", "Add up all the results"],
    ["Doe het vaste getal b erbij", "Add the fixed number b"],
    ["Pas de laatste regel f toe", "Apply the last rule f"],
  ] },
  'wis-ai-rijen-als-pijlen-p': { soort: 'sorteer', vraag: ["Wat zegt de som over deze film?", "What does the sum say about this film?"], bakken: [["Past goed", "Good match"], ["Nul: zegt niets", "Zero: says nothing"], ["Botst", "Clashes"]], items: [
    [["Film (3, 1)", "Film (3, 1)"], 0],
    [["Film (−1, 2)", "Film (−1, 2)"], 1],
    [["Film (−3, 0)", "Film (−3, 0)"], 2],
    [["Film (1, 4)", "Film (1, 4)"], 0],
    [["Film (2, −4)", "Film (2, −4)"], 1],
    [["Film (1, −5)", "Film (1, −5)"], 2],
  ] },
  'wis-ai-verandering-doorgeven-p': { soort: 'sorteer', vraag: ["Wat doe je met dit gewicht?", "What do you do with this weight?"], bakken: [["Omhoog", "Up"], ["Omlaag", "Down"], ["Laten staan", "Leave it"]], items: [
    [["2 × 0,5 × −4", "2 × 0.5 × −4"], 0],
    [["3 × 1 × 2", "3 × 1 × 2"], 1],
    [["0 × 0,5 × 8", "0 × 0.5 × 8"], 2],
    [["−1 × 0,5 × −6", "−1 × 0.5 × −6"], 1],
    [["−2 × 1 × 3", "−2 × 1 × 3"], 0],
    [["5 × 0 × −4", "5 × 0 × −4"], 2],
  ] },
  'wis-ai-verrassing-als-getal-p': { soort: 'sorteer', vraag: ["Hoe groot is de verrassing?", "How big is the surprise?"], bakken: [["0 bits", "0 bits"], ["1 bit", "1 bit"], ["2 bits", "2 bits"], ["3 bits", "3 bits"]], items: [
    [["Een munt geeft kop", "A coin gives heads"], 1],
    [["Na maandag komt dinsdag", "Tuesday comes after Monday"], 0],
    [["Een kans van 1 op 8", "A chance of 1 in 8"], 3],
    [["Twee munten geven allebei kop", "Two coins both give heads"], 2],
    [["Drie munten geven allemaal kop", "Three coins all give heads"], 3],
    [["Een model gaf het goede woord kans 1 op 4", "A model gave the right word a chance of 1 in 4"], 2],
  ] },
};
