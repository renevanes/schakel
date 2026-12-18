/** De kernpunten van Ruimtevaart uitgerekend (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const REKEN_KERNPUNTEN: Record<string, Point[]> = {
  'ruimte-reken-het-snelheidsbudget': [
    ['Een reis in de ruimte reken je in snelheid: het snelheidsbudget.', 'A journey in space is counted in speed: the speed budget.'],
    ['Elke keer de gassnelheid erbij vraagt een raket die vol 2,7 keer zo zwaar is als leeg.', 'Every extra gas speed asks for a rocket that is 2.7 times as heavy full as empty.'],
    ['Trappen, de draaiing van de aarde en langsvluchten maken het budget haalbaar.', 'Stages, the rotation of the Earth and fly-bys make the budget achievable.'],
  ],
  'ruimte-reken-banen-uitrekenen': [
    ['Hoe hoger de baan, hoe langzamer de satelliet en hoe langer een rondje.', 'The higher the orbit, the slower the satellite and the longer a lap.'],
    ['Kepler: 4 keer zo ver van het midden is 8 keer zo lang per rondje.', 'Kepler: 4 times as far from the centre is 8 times as long per lap.'],
    ['Een stoot op het laagste punt tilt het hoogste punt op.', 'A burn at the lowest point raises the highest point.'],
  ],
  'ruimte-reken-de-overstap-naar-mars': [
    ['Een overstapbaan is een halve ellips om de zon die net Mars raakt.', 'A transfer orbit is half an ellipse around the Sun that just touches Mars.'],
    ['De reis duurt ruim acht maanden, en vertrekken kan eens in de 26 maanden.', 'The journey takes just over eight months, and leaving is possible once every 26 months.'],
    ['Heen en terug met wachten op Mars duurt bijna drie jaar.', 'There and back with waiting on Mars takes almost three years.'],
  ],
  'ruimte-reken-een-zwak-signaal': [
    ['Een signaal valt met de afstand in het kwadraat: tien keer zo ver is honderd keer zo zwak.', 'A signal falls with the distance squared: ten times as far is a hundred times as weak.'],
    ['Grote schotels en langzaam zenden maken een heel zwak signaal toch leesbaar.', 'Big dishes and slow sending still make a very weak signal readable.'],
    ['Uit de looptijd en de toonhoogte van het antwoord volgen afstand en snelheid.', 'From the travel time and the pitch of the answer follow distance and speed.'],
  ],
  'ruimte-reken-stroom-ver-van-de-zon': [
    ['Ook zonlicht valt met het kwadraat: bij Jupiter is er nog 4 procent.', 'Sunlight also falls with the square: at Jupiter there is 4 percent left.'],
    ['Ver weg of bij veel stof maakt een sonde stroom uit de warmte van plutonium.', 'Far away or with lots of dust a probe makes power from the heat of plutonium.'],
    ['Een sonde moet ook zijn warmte regelen: niet te heet in de zon, niet te koud in de schaduw.', 'A probe must also manage its heat: not too hot in the sun, not too cold in the shade.'],
  ],
};
