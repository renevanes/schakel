/** De proefjes van Ruimtevaart, deel Terug naar de Maan (38-5). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const MAAN_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'ruimte-raketten-die-landen-p': { soort: 'volgorde', stappen: [
    ["De eerste trap laat de rest van de raket los", "The first stage lets go of the rest of the rocket"],
    ["Straaltjes gas draaien hem om", "Jets of gas turn it round"],
    ["De motor gaat aan om vaart te minderen", "The engine comes on to slow down"],
    ["Roosters sturen hem door de lucht", "Grids steer it through the air"],
    ["Vlak boven de grond remt de motor nog eens", "Just above the ground the engine brakes again"],
    ["Hij staat stil op zijn poten", "It stands still on its legs"],
  ] },
  'ruimte-rond-de-maan-met-artemis-p': { soort: 'volgorde', stappen: [
    ["De raket brengt de capsule in een baan om de aarde", "The rocket takes the capsule into orbit around the Earth"],
    ["Eén lange duw stuurt je naar de Maan", "One long push sends you to the Moon"],
    ["Je vliegt dagen zonder motor", "You fly for days without an engine"],
    ["De Maan buigt je pad om en de radio valt stil", "The Moon bends your path and the radio goes quiet"],
    ["Je valt terug naar de aarde", "You fall back to Earth"],
    ["Het schild remt je af in de lucht", "The shield slows you down in the air"],
    ["Parachutes laten je zakken in zee", "Parachutes lower you into the sea"],
  ] },
  'ruimte-ijs-op-de-maan-p': { soort: 'sorteer', vraag: ["Waar hoort dit?", "Where does this belong?"], bakken: [["Op de zonnige rand", "On the sunny rim"], ["In de donkere krater", "In the dark crater"]], items: [
    [["Zonnepanelen, rechtop", "Solar panels, upright"], 0],
    [["Een graafmachine voor ijs", "A digger for ice"], 1],
    [["Een antenne naar de aarde", "An antenna to Earth"], 0],
    [["Een boor die water zoekt", "A drill looking for water"], 1],
    [["Een kas met planten", "A greenhouse with plants"], 0],
    [["Een voorraad die koud moet blijven", "A supply that must stay cold"], 1],
  ] },
  'ruimte-zonnestormen-p': { soort: 'volgorde', stappen: [
    ["Een lus van heet gas breekt los op de zon", "A loop of hot gas breaks loose on the Sun"],
    ["Na acht minuten zien we de flits", "After eight minutes we see the flash"],
    ["De wolk is dagen onderweg", "The cloud travels for days"],
    ["Een satelliet voor de aarde voelt de wolk", "A satellite in front of the Earth feels the cloud"],
    ["Het magneetveld van de aarde gaat schudden", "The Earth’s magnetic field starts to shake"],
    ["In lange kabels gaat extra stroom lopen", "Extra current flows in long cables"],
  ] },
  'ruimte-poollicht-p': { soort: 'sorteer', vraag: ["Welk gas geeft dit licht?", "Which gas gives this light?"], bakken: [["Zuurstof", "Oxygen"], ["Stikstof", "Nitrogen"]], items: [
    [["Een groen gordijn op 150 kilometer", "A green curtain at 150 kilometres"], 0],
    [["Een paarse rand onderaan", "A purple edge at the bottom"], 1],
    [["Een rode gloed op 300 kilometer", "A red glow at 300 kilometres"], 0],
    [["Blauwe strepen onderin", "Blue streaks low down"], 1],
    [["De rode bovenkant boven Nederland", "The red top above the Netherlands"], 0],
  ] },
};
