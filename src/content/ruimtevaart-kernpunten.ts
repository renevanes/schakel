/** De kernpunten van de lessen in het pad Ruimtevaart (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const RUIMTE_KERNPUNTEN: Record<string, Point[]> = {
  'verhaal-ruimtevaart-omhoog': [
    ['De lucht wordt dunner naarmate je hoger komt; op 100 kilometer spreken we af dat de ruimte begint.', 'The air gets thinner the higher you go; at 100 kilometres we agree that space begins.'],
    ['Boven blijven gaat om snelheid opzij: bijna 8 kilometer per seconde.', 'Staying up is about sideways speed: almost 8 kilometres per second.'],
    ['In de ruimte is geen lucht, dus geen adem, geen geluid en heel grote verschillen in warmte.', 'In space there is no air, so no breath, no sound and very big differences in warmth.'],
  ],
  'verhaal-ruimtevaart-race': [
    ['Spoetnik was in 1957 de eerste satelliet en deed niets anders dan piepen op de radio.', 'Sputnik was the first satellite in 1957 and did nothing but beep on the radio.'],
    ['In 1961 ging de eerste mens om de aarde en in 1969 liepen mensen op de Maan.', 'In 1961 the first person went around the Earth and in 1969 people walked on the Moon.'],
    ['Sinds 2000 wonen er altijd mensen in het ruimtestation, waar landen samenwerken.', 'Since 2000 people have always lived in the space station, where countries work together.'],
  ],
  'verhaal-ruimtevaart-nut': [
    ['Weersatellieten zien een storm dagen van tevoren aankomen.', 'Weather satellites see a storm coming days in advance.'],
    ['Je telefoon bepaalt je plek uit hoe lang signalen van satellieten onderweg zijn.', 'Your phone finds your place from how long signals from satellites are on their way.'],
    ['Satellieten houden ijs, bossen, zee en overstromingen in de gaten.', 'Satellites keep an eye on ice, forests, the sea and floods.'],
  ],
};
