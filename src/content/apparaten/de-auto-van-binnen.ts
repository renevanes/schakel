/**
 * Hoe apparaten werken, deel De auto van binnen (29-16, gaten in de paden, 20 dec 2026): de verbrandingsmotor, remmen en ABS,
 * gordel en airbag, radar en camera’s, en het netwerk in je auto. De lessen staan in src/lessen/apparaten/auto/,
 * de proefjes in apparaten.ts, de tekeningen in lesson-art-auto.ts. De elektrische auto staat in het pad Energie en elektriciteit.
 */
import type { Words } from '../pc-lessen.ts';

/** De verbrandingsmotor: vier stappen en de volgende ronde. */
export const VIERTAKT: Words[] = [
  ['De zuiger gaat omlaag en zuigt lucht met benzine aan', 'The piston goes down and draws in air with petrol'],
  ['De zuiger gaat omhoog en perst het mengsel samen', 'The piston goes up and squeezes the mixture'],
  ['De bougie geeft een vonk en het hete gas duwt de zuiger omlaag', 'The spark plug sparks and the hot gas pushes the piston down'],
  ['De zuiger gaat omhoog en duwt het uitlaatgas naar buiten', 'The piston goes up and pushes the exhaust gas out'],
  ['De zuiger gaat weer omlaag en zuigt nieuwe lucht aan', 'The piston goes down again and draws in fresh air'],
];
export const VIERTAKT_START = [3, 0, 4, 2, 1];

/** Remmen en ABS: de remweg op een droge weg bij 8 meter per seconde per seconde (snelheid² / 16, afgerond). */
export const REMWEG_RONDES: { kmu: number; m: number }[] = [{ kmu: 100, m: 48 }, { kmu: 30, m: 4 }, { kmu: 80, m: 31 }, { kmu: 50, m: 12 }];
export const REMWEG_KEUZES = [4, 12, 24, 31, 48];

/** Gordel en airbag: de botsing in volgorde. */
export const BOTSING: Words[] = [
  ['De auto raakt de muur en de kreukelzone begint te vouwen', 'The car hits the wall and the crumple zone starts to fold'],
  ['De versnellingsmeter meet een veel hardere vertraging dan bij remmen', 'The accelerometer measures a much harder deceleration than when braking'],
  ['Het rekenkastje beslist: dit is een botsing', 'The small computer decides: this is a crash'],
  ['De gordelspanner trekt de gordel strak en de airbag blaast op', 'The belt tensioner pulls the belt tight and the airbag inflates'],
  ['Je hoofd zakt in de airbag, die meteen leegloopt', 'Your head sinks into the airbag, which empties straight away'],
  ['De auto belt zelf het noodnummer en geeft zijn plek door', 'The car itself calls the emergency number and passes on its location'],
];
export const BOTSING_START = [4, 1, 5, 0, 3, 2];

/** Radar en camera’s: welke sensor doet het meeste werk? 0 = radar, 1 = camera, 2 = geluid in de bumper. */
export const AUTO_SENSOREN: Words[] = [['Radar', 'Radar'], ['Camera', 'Camera'], ['Geluid in de bumper', 'Sound in the bumper']];
export const AUTO_SENSOR_RIJEN: { what: Words; right: number }[] = [
  { what: ['Afstand houden tot de auto voor je, in dichte mist', 'Keeping your distance from the car in front, in thick fog'], right: 0 },
  { what: ['De lijnen op de weg volgen', 'Following the lines on the road'], right: 1 },
  { what: ['Een paaltje vlak achter je bij het inparkeren', 'A post just behind you when parking'], right: 2 },
  { what: ['De maximumsnelheid op een bord lezen', 'Reading the speed limit on a sign'], right: 1 },
  { what: ['Meten hoe snel de auto voor je afremt', 'Measuring how fast the car in front is slowing down'], right: 0 },
];

/** Een netwerk in je auto: berichten met hun nummer; het laagste gaat voor. In de goede volgorde. */
export const VOORRANG: Words[] = [
  ['Nummer 16: botsing, airbags aan', 'Number 16: crash, airbags on'],
  ['Nummer 160: remdruk bij de wielen', 'Number 160: brake pressure at the wheels'],
  ['Nummer 496: toerental van de motor', 'Number 496: engine speed'],
  ['Nummer 704: snelheid voor het dashboard', 'Number 704: speed for the dashboard'],
  ['Nummer 1520: temperatuur binnen', 'Number 1520: temperature inside'],
];
export const VOORRANG_START = [3, 0, 4, 2, 1];
