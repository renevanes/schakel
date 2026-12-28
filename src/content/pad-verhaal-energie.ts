/**
 * Het verhaal van het pad Energie en elektriciteit (keuze Rene, 20 dec 2026): drie korte kijklessen zonder spullen over
 * het grote idee van het pad: bijna alle energie komt van de zon, mensen leerden er steeds meer mee doen, en sommige bronnen raken op.
 * Staat in PAD_VERHALEN (pad-verhaal.ts). Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import { naarKijkles } from '../lessen/les.ts';
import { LESSEN as VERHAAL } from '../lessen/energie/verhaal/index.ts';
import type { PadVerhaal } from './pad-verhaal.ts';

export const ENERGIE_VERHAAL: PadVerhaal = {
  pad: 'energie', id: 41, titel: ['Waar energie vandaan komt', 'Where energy comes from'],
  sub: ['Bijna alles komt van de zon, van vuur tot stopcontact, en welke bronnen opraken', 'Almost everything comes from the Sun, from fire to socket, and which sources run out'],
  end: ['Je weet nu dat bijna alle energie ooit zonlicht was, hoe mensen er steeds meer mee leerden doen en welke bronnen opraken. In het volgende hoofdstuk ontdek je wat energie precies is en hoe je hem meet.', 'You now know that almost all energy was once sunlight, how people learned to do more and more with it and which sources run out. In the next chapter you find out what energy exactly is and how you measure it.'],
  proeven: {
    'pv-energie-zon': { soort: 'sorteer', vraag: ['Komt deze energie uiteindelijk van de zon?', 'Does this energy come from the Sun in the end?'], bakken: [['Van de zon', 'From the Sun'], ['Ergens anders vandaan', 'From somewhere else']], items: [
      [['De wind die een windmolen laat draaien', 'The wind that turns a wind turbine'], 0],
      [['Een boterham met kaas', 'A cheese sandwich'], 0],
      [['Aardgas uit de grond', 'Natural gas from the ground'], 0],
      [['Water in een stuwmeer in de bergen', 'Water in a reservoir in the mountains'], 0],
      [['Uranium in een kerncentrale', 'Uranium in a nuclear power station'], 1],
      [['Eb en vloed bij de kust', 'The tides at the coast'], 1],
      [['Hete stenen diep in de aarde', 'Hot rocks deep in the Earth'], 1],
    ] },
    'pv-energie-geschiedenis': { soort: 'volgorde', stappen: [
      ['Mensen koken en warmen zich bij een vuur', 'People cook and warm themselves by a fire'],
      ['Watermolens malen graan, al in de tijd van de Romeinen', 'Watermills grind grain, as early as Roman times'],
      ['Windmolens pompen de polders droog', 'Windmills pump the polders dry'],
      ['Stoommachines laten fabrieken en treinen draaien', 'Steam engines drive factories and trains'],
      ['De eerste centrales brengen stroom naar straten en huizen', 'The first power stations bring electricity to streets and homes'],
      ['Zonnepanelen liggen op miljoenen daken', 'Solar panels lie on millions of roofs'],
    ] },
    'pv-energie-opraken': { soort: 'sorteer', vraag: ['Raakt deze bron op, of komt hij steeds terug?', 'Does this source run out, or does it keep coming back?'], bakken: [['Raakt op', 'Runs out'], ['Komt steeds terug', 'Keeps coming back']], items: [
      [['Steenkool', 'Coal'], 0],
      [['Aardgas', 'Natural gas'], 0],
      [['Aardolie voor benzine', 'Oil for petrol'], 0],
      [['Zonlicht op een paneel', 'Sunlight on a panel'], 1],
      [['Wind op zee', 'Wind at sea'], 1],
      [['Water dat door een rivier stroomt', 'Water flowing down a river'], 1],
      [['Uranium voor een kerncentrale', 'Uranium for a nuclear power station'], 0],
    ] },
  },
  lessons: VERHAAL.map(naarKijkles),
};
