/**
 * Het verhaal van het pad Hoe apparaten werken (keuze Rene, 15 dec 2026): drie korte kijklessen zonder spullen over
 * het grote idee van het pad, een signaal dat verandert, reist en wordt omgezet. Staat in PAD_VERHALEN (pad-verhaal.ts).
 * Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import { naarKijkles } from '../lessen/les.ts';
import { LESSEN as VERHAAL } from '../lessen/apparaten/verhaal/index.ts';
import type { PadVerhaal } from './pad-verhaal.ts';


export const APPARATEN_VERHAAL: PadVerhaal = {
  pad: 'apparaten', id: 28, titel: ['Wat een signaal is', 'What a signal is'],
  sub: ['Wat een radio, een telefoon en een tv gemeen hebben: een signaal dat verandert, reist en wordt omgezet', 'What a radio, a phone and a TV have in common: a signal that changes, travels and is converted'],
  end: ['Je weet nu wat een signaal is, dat geluid, radio en licht golven zijn, en waarom apparaten golven in getallen omzetten. In het volgende hoofdstuk duik je in geluid.', 'You now know what a signal is, that sound, radio and light are waves, and why devices turn waves into numbers. In the next chapter you dive into sound.'],
  proeven: {
    'pv-app-signaal': { soort: 'sorteer', vraag: ['Wat verandert er in dit signaal?', 'What changes in this signal?'], bakken: [['Luchtdruk', 'Air pressure'], ['Spanning', 'Voltage'], ['Licht', 'Light']], items: [
      [['Een stem in de kamer', 'A voice in the room'], 0],
      [['Het snoer van je oortjes', 'The cord of your earphones'], 1],
      [['Een glasvezelkabel', 'A glass fibre cable'], 2],
      [['Muziek uit een gitaar', 'Music from a guitar'], 0],
      [['Een tv-scherm', 'A TV screen'], 2],
      [['De draad van een microfoon naar een versterker', 'The wire from a microphone to an amplifier'], 1],
    ] },
    'pv-app-golven': { soort: 'sorteer', vraag: ['Is dit geluid, radio of licht?', 'Is this sound, radio or light?'], bakken: [['Geluid', 'Sound'], ['Radio', 'Radio'], ['Licht', 'Light']], items: [
      [['Donder na een bliksem', 'Thunder after lightning'], 0],
      [['Het signaal van je wifi', 'The signal of your wifi'], 1],
      [['Een regenboog', 'A rainbow'], 2],
      [['Het gezoem van een mug', 'The buzz of a mosquito'], 0],
      [['Een draadloos oortje', 'A wireless earbud'], 1],
      [['Het onzichtbare straaltje van de afstandsbediening', 'The invisible beam of the remote control'], 2],
    ] },
    'pv-app-keten': { soort: 'volgorde', stappen: [
      ['Je stem laat de lucht trillen', 'Your voice makes the air vibrate'],
      ['De microfoon maakt er een trillende spanning van', 'The microphone turns it into a vibrating voltage'],
      ['Een omzetter meet de spanning en maakt er getallen van', 'A converter measures the voltage and turns it into numbers'],
      ['De getallen gaan over internet naar de ander', 'The numbers travel over the internet to the other person'],
      ['Een omzetter maakt van de getallen weer een spanning', 'A converter turns the numbers back into a voltage'],
      ['De luidspreker laat de lucht trillen', 'The loudspeaker makes the air vibrate'],
    ] },
  },
  lessons: VERHAAL.map(naarKijkles),
};
