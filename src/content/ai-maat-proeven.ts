/** Proefjes bij De juiste grootte vinden (17-21). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const AI_MAAT_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'ai-maat-stap-voor-stap-p': { soort: 'volgorde', stappen: [
    ["De voorbeelden in drie stapels verdelen", "Divide the examples into three piles"],
    ["Een heel simpel netwerk trainen als lat", "Train a very simple network as the bar"],
    ["Eén ding veranderen en opnieuw trainen", "Change one thing and train again"],
    ["Elke bouw een paar keer herhalen", "Repeat every build a few times"],
    ["De kleinste kiezen die goed genoeg is", "Choose the smallest that is good enough"],
    ["Eén keer de echte toets doen", "Do the real test once"],
  ] },
  'ai-maat-wanneer-groter-p': { soort: 'sorteer', vraag: ["Wat doe je als eerste?", "What do you do first?"], bakken: [["Groter maken", "Make it bigger"], ["Meer voorbeelden zoeken", "Find more examples"], ["Langer trainen", "Train longer"]], items: [
    [["Oefenen 68, nieuw 66, de foutlijn is vlak", "Practice 68, new 66, the error line is flat"], 0],
    [["Oefenen 100, nieuw 74", "Practice 100, new 74"], 1],
    [["Oefenen 80, nieuw 79, de foutlijn zakt nog hard", "Practice 80, new 79, the error line still drops fast"], 2],
    [["Eén neuron, en de grens moet een kring zijn", "One neuron, and the border has to be a circle"], 0],
    [["Foto’s van zwarte katten gaan steeds mis, er zijn er maar drie", "Photos of black cats keep going wrong, there are only three"], 1],
    [["Pas tien stappen gezet, alles is nog fout", "Only ten steps taken, everything is still wrong"], 2],
  ] },
};
