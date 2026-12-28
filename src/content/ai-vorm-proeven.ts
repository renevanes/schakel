/** Proefjes bij De bouw van een netwerk (17-20). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const AI_VORM_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'ai-vorm-wie-kiest-p': { soort: 'sorteer', vraag: ["Wie of wat bepaalt dit?", "Who or what decides this?"], bakken: [["Ligt vast door de vraag", "Fixed by the question"], ["Kiest de maker", "Chosen by the maker"], ["Leert het netwerk", "Learned by the network"]], items: [
    [["Twee ingangen, voor water en licht", "Two inputs, for water and light"], 0],
    [["Drie verborgen lagen", "Three hidden layers"], 1],
    [["Een gewicht van 2,87", "A weight of 2.87"], 2],
    [["Tien uitgangen, voor de cijfers 0 tot en met 9", "Ten outputs, for the digits 0 to 9"], 0],
    [["Zestien neuronen in een laag", "Sixteen neurons in a layer"], 1],
    [["De drempel van een neuron", "The threshold of a neuron"], 2],
    [["Hoe groot elke leerstap is", "How big each learning step is"], 1],
    [["Welk lijntje zwaar telt en welk licht", "Which line counts heavily and which lightly"], 2],
  ] },
  'ai-vorm-andere-vormen-p': { soort: 'sorteer', vraag: ["Met welke vorm begin je?", "Which shape do you start with?"], bakken: [["Alles met alles", "Everything with everything"], ["Filters die schuiven", "Filters that slide"], ["Aandacht (transformer)", "Attention (transformer)"]], items: [
    [["De prijs van een huis uit vijf metingen", "The price of a house from five measurements"], 0],
    [["Een kat zoeken op een foto", "Finding a cat in a photo"], 1],
    [["Een verhaal samenvatten", "Summarising a story"], 2],
    [["Of een plant groeit, uit water en licht", "Whether a plant grows, from water and light"], 0],
    [["Een scheur vinden op een foto van een muur", "Finding a crack in a photo of a wall"], 1],
    [["Een zin vertalen naar het Frans", "Translating a sentence into French"], 2],
  ] },
};
