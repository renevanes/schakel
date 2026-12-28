/**
 * Het verhaal van het pad Wiskunde achter techniek (keuze Rene, 20 dec 2026): drie korte kijklessen zonder spullen over
 * het grote idee van het pad: techniek rekent overal, mensen bedachten steeds handiger manieren om te rekenen, en schatten gaat voor rekenen.
 * Staat in PAD_VERHALEN (pad-verhaal.ts). Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import { naarKijkles } from '../lessen/les.ts';
import { LESSEN as VERHAAL } from '../lessen/wiskunde/verhaal/index.ts';
import type { PadVerhaal } from './pad-verhaal.ts';

export const WISKUNDE_VERHAAL: PadVerhaal = {
  pad: 'wiskunde', id: 45, titel: ['Rekenen in de techniek', 'Calculating in technology'],
  sub: ['Waar techniek rekent, hoe mensen leerden rekenen en waarom je eerst schat', 'Where technology calculates, how people learned to calculate and why you estimate first'],
  end: ['Je weet nu dat achter bijna alle techniek een paar soorten rekenen zitten, hoe mensen steeds handiger leerden rekenen en hoe je met schatten snel ziet of een antwoord klopt. In het volgende hoofdstuk reken je met verhoudingen en procenten.', 'You now know that a few kinds of calculating sit behind almost all technology, how people learned to calculate more and more cleverly and how estimating quickly shows whether an answer is right. In the next chapter you calculate with ratios and percentages.'],
  proeven: {
    'pv-wiskunde-soorten': { soort: 'sorteer', vraag: ['Wat voor rekenen zit hier vooral achter?', 'What kind of calculating is mainly behind this?'], bakken: [['Verhouding', 'Ratio'], ['Macht', 'Power'], ['Grafiek', 'Graph']], items: [
      [['Een recept voor vier personen omrekenen naar zes', 'Converting a recipe for four people to six'], 0],
      [['Een wandelkaart waarop 4 centimeter 1 kilometer is', 'A walking map on which 4 centimetres is 1 kilometre'], 0],
      [['Hoeveel wachtwoorden er zijn met acht tekens', 'How many passwords there are with eight characters'], 1],
      [['Kilo, mega en giga op een geheugenkaart', 'Kilo, mega and giga on a memory card'], 1],
      [['Een filmpje dat elke dag twee keer zoveel kijkers krijgt', 'A video that gets twice as many viewers every day'], 1],
      [['De lijn van de temperatuur in de weerapp', 'The line of the temperature in the weather app'], 2],
      [['Je hartslag tijdens het hardlopen, minuut na minuut', 'Your heart rate while running, minute by minute'], 2],
    ] },
    'pv-wiskunde-geschiedenis': { soort: 'volgorde', stappen: [
      ['Mensen kerven streepjes in een bot om te tellen', 'People cut notches into a bone to count'],
      ['Babyloniërs rekenen in zestigtallen op kleitabletten', 'Babylonians calculate in sixties on clay tablets'],
      ['In India krijgt de nul een eigen cijfer', 'In India zero gets its own digit'],
      ['Napier bedenkt de logaritme en de rekenliniaal volgt', 'Napier comes up with the logarithm and the slide rule follows'],
      ['Een rekenmachine past in je broekzak', 'A calculator fits in your pocket'],
      ['Een spreadsheet rekent een hele tabel in één keer uit', 'A spreadsheet works out a whole table in one go'],
    ] },
    'pv-wiskunde-schatten': { soort: 'sorteer', vraag: ['Hoe groot is het antwoord ongeveer?', 'Roughly how big is the answer?'], bakken: [['Minder dan duizend', 'Less than a thousand'], ['Duizend tot een miljoen', 'A thousand to a million'], ['Meer dan een miljoen', 'More than a million']], items: [
      [['Liters water in een vol bad', 'Litres of water in a full bath'], 0],
      [['Seconden in een dag', 'Seconds in a day'], 1],
      [['Pixels op een scherm van 1920 bij 1080', 'Pixels on a screen of 1920 by 1080'], 2],
      [['Hartslagen in een uur', 'Heartbeats in an hour'], 1],
      [['Kilometers van Amsterdam naar Parijs', 'Kilometres from Amsterdam to Paris'], 0],
      [['Bytes in een foto van je telefoon', 'Bytes in a photo from your phone'], 2],
      [['Stappen op een gewone dag', 'Steps on an ordinary day'], 1],
    ] },
  },
  lessons: VERHAAL.map(naarKijkles),
};
