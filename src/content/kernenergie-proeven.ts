/** De proefjes van Energie en elektriciteit, deel Kernenergie (42-10). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const KERNENERGIE_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'energie-uit-een-atoomkern-p': { soort: 'sorteer', vraag: ["Wat doet de kettingreactie?", "What does the chain reaction do?"], bakken: [["Dooft uit", "Dies out"], ["Blijft gelijk", "Stays steady"], ["Groeit", "Grows"]], items: [
    [["Elke breuk maakt precies één nieuwe breuk", "Every break causes exactly one new break"], 1],
    [["Honderd breuken maken er samen negentig", "A hundred breaks together cause ninety"], 0],
    [["Elke breuk maakt er twee", "Every break causes two"], 2],
    [["Alle losse deeltjes worden opgeslokt", "All loose particles are swallowed"], 0],
    [["Honderd breuken maken er 101", "A hundred breaks cause 101"], 2],
    [["Er komen er evenveel bij als er stoppen", "As many start as stop"], 1],
  ] },
  'energie-kerncentrale-p': { soort: 'volgorde', stappen: [
    ["Atoomkernen van uranium breken en worden heet", "Uranium nuclei break and get hot"],
    ["Het eerste water neemt de warmte mee", "The first water carries the heat away"],
    ["Dat water maakt ander water heet genoeg voor stoom", "That water makes other water hot enough for steam"],
    ["De stoom draait de turbine rond", "The steam spins the turbine"],
    ["De turbine draait de dynamo, en die maakt stroom", "The turbine turns the generator, which makes electricity"],
  ] },
  'energie-straling-en-afval-p': { soort: 'sorteer', vraag: ["Wat helpt hier het meest?", "What helps most here?"], bakken: [["Kort blijven", "Stay briefly"], ["Afstand houden", "Keep your distance"], ["Iets ertussen", "Something in between"]], items: [
    [["De medewerker gaat achter een muur met lood staan", "The worker stands behind a wall with lead in it"], 2],
    [["Met een lange tang een bron oppakken", "Picking up a source with long tongs"], 1],
    [["Om de tien minuten van ploeg wisselen", "Changing crews every ten minutes"], 0],
    [["Gebruikte brandstof onder tien meter water bewaren", "Keeping used fuel under ten metres of water"], 2],
    [["De omgeving van een ongeluk ruim afzetten", "Closing off a wide area around an accident"], 1],
    [["Het werk eerst oefenen met een namaakbron", "Practising the job first with a dummy source"], 0],
  ] },
  'energie-kernfusie-p': { soort: 'sorteer', vraag: ["Waar gaat dit over?", "What is this about?"], bakken: [["Kernsplijting", "Fission"], ["Kernfusie", "Fusion"]], items: [
    [["Zo komt de zon aan zijn warmte", "This is how the Sun gets its heat"], 1],
    [["De brandstof is uranium", "The fuel is uranium"], 0],
    [["Een kettingreactie houdt het gaande", "A chain reaction keeps it going"], 0],
    [["Het gas zweeft tussen magneten", "The gas floats between magnets"], 1],
    [["De centrale in Borssele werkt hiermee", "The station in Borssele works with this"], 0],
    [["Er is gas van 150 miljoen graden voor nodig", "It needs gas of 150 million degrees"], 1],
  ] },
};
