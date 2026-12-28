/**
 * Het verhaal van het pad Ruimtevaart (keuze Rene, 18 dec 2026): drie korte kijklessen zonder spullen over het grote
 * idee van het pad: waar de ruimte begint en waarom het om snelheid gaat, de race naar de Maan, en wat ruimtevaart jou
 * elke dag brengt. Staat in PAD_VERHALEN (pad-verhaal.ts). Teksten staan als [Nederlands, Engels];
 * levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import { naarKijkles } from '../lessen/les.ts';
import { LESSEN as VERHAAL } from '../lessen/ruimtevaart/verhaal/index.ts';
import type { PadVerhaal } from './pad-verhaal.ts';


export const RUIMTEVAART_VERHAAL: PadVerhaal = {
  pad: 'ruimtevaart', id: 37, titel: ['Waarom de ruimte zo ver is', 'Why space is so far away'],
  sub: ['Waar de ruimte begint, de race naar de Maan en wat satellieten jou elke dag brengen', 'Where space begins, the race to the Moon and what satellites bring you every day'],
  end: ['Je weet nu waar de ruimte begint, waarom het om snelheid gaat en niet om hoogte, en hoe vaak je zelf een satelliet gebruikt. In het volgende hoofdstuk zie je hoe een raket echt omhoog komt.', 'You now know where space begins, why it is about speed and not height, and how often you use a satellite yourself. In the next chapter you see how a rocket really gets up.'],
  proeven: {
    'pv-ruimte-hoogte': { soort: 'sorteer', vraag: ['Is dit nog in de lucht, of al in de ruimte?', 'Is this still in the air, or already in space?'], bakken: [['In de lucht', 'In the air'], ['In de ruimte', 'In space']], items: [
      [['Een passagiersvliegtuig op 10 km hoogte', 'A passenger plane at 10 km high'], 0],
      [['Een weerballon op 35 km hoogte', 'A weather balloon at 35 km high'], 0],
      [['Een onweerswolk op 12 km hoogte', 'A thunder cloud at 12 km high'], 0],
      [['Het ruimtestation op 400 km hoogte', 'The space station at 400 km high'], 1],
      [['Een tv-satelliet op 36.000 km hoogte', 'A TV satellite at 36,000 km high'], 1],
      [['De Maan, 384.000 km ver', 'The Moon, 384,000 km away'], 1],
    ] },
    'pv-ruimte-race': { soort: 'volgorde', stappen: [
      ['1957: Spoetnik, de eerste satelliet, piept rond de aarde', '1957: Sputnik, the first satellite, beeps around the Earth'],
      ['1961: Joeri Gagarin is de eerste mens in de ruimte', '1961: Yuri Gagarin is the first person in space'],
      ['1969: Neil Armstrong zet de eerste voet op de Maan', '1969: Neil Armstrong sets the first foot on the Moon'],
      ['2000: in het ruimtestation woont voortaan altijd iemand', '2000: from now on someone always lives in the space station'],
      ['2015: een gebruikte raket landt weer rechtop op aarde', '2015: a used rocket lands upright on Earth again'],
    ] },
    'pv-ruimte-nut': { soort: 'sorteer', vraag: ['Gaat dit via een satelliet, of zonder?', 'Does this go through a satellite, or without?'], bakken: [['Via een satelliet', 'Through a satellite'], ['Zonder satelliet', 'Without a satellite']], items: [
      [['De wolken op de weerkaart', 'The clouds on the weather map'], 0],
      [['Je plek op de kaart in je telefoon', 'Your place on the map in your phone'], 0],
      [['Een noodbaken van een boot ver op zee', 'An emergency beacon of a boat far out at sea'], 0],
      [['De wifi in je huis', 'The wifi in your home'], 1],
      [['Een koptelefoon met bluetooth', 'Headphones with bluetooth'], 1],
      [['Een telefoongesprek met de buren via de vaste lijn', 'A phone call with the neighbours over the landline'], 1],
    ] },
  },
  lessons: VERHAAL.map(naarKijkles),
};
