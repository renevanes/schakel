/**
 * Een nepstem of nepbeeld bij fraude: een kijkles in het AI-pad, deel Verantwoord gebruiken (plan Schakel voor ondernemingen, stap 5).
 * Hoe AI een stem of gezicht nadoet, waarom je fraude herkent aan het verzoek en niet aan de stem, en wat echt helpt.
 * Het proefje staat in ai.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/** Je baas belt en vraagt snel geld over te maken. Helpt dit om na te gaan of het echt is (yes), of bewijst het niets? */
export const NEPSTEM_TEKENS: { what: Words; yes: boolean }[] = [
  { what: ['Je hangt op en belt zelf het nummer dat je al van je baas had.', 'You hang up and call the number you already had for your boss yourself.'], yes: true },
  { what: ['De stem klinkt precies als die van je baas.', 'The voice sounds exactly like your boss.'], yes: false },
  { what: ['Op je scherm staat het nummer van je baas.', 'Your boss’s number is on your screen.'], yes: false },
  { what: ['Je vraagt naar het codewoord dat jullie samen afspraken.', 'You ask for the code word you agreed together.'], yes: true },
  { what: ['De beller weet hoe je collega’s heten.', 'The caller knows the names of your colleagues.'], yes: false },
  { what: ['Een collega kijkt het betaalverzoek ook na, via de gewone weg.', 'A colleague also checks the payment request, the usual way.'], yes: true },
];


