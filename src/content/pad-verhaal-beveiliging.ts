/**
 * Het verhaal van het pad Beveiliging (keuze Rene, 18 dec 2026): drie korte kijklessen zonder spullen over het grote
 * idee van het pad: drie vragen bij elk bericht, het geheim zit in de sleutel, en wie ben jij op internet.
 * Staat in PAD_VERHALEN (pad-verhaal.ts). Teksten staan als [Nederlands, Engels]; levels: bouwer = Met vakwoorden, maker = Technisch.
 */
import { naarKijkles } from '../lessen/les';
import { LESSEN as VERHAAL } from '../lessen/beveiliging/verhaal';
import type { PcLesson, Words } from './pc-lessen';
import type { PadVerhaal } from './pad-verhaal';

type Card = PcLesson['cards'][number];
const card = (h: Words, p: Words, bouwer: Words, maker: Words): Card => ({ h, p, levels: { bouwer, maker } });

export const BEVEILIGING_VERHAAL: PadVerhaal = {
  pad: 'beveiliging', id: 36, titel: ['Waarom geheimen werken', 'Why secrets work'],
  sub: ['Drie vragen bij elk bericht, een geheim dat in de sleutel zit en bewijzen wie je bent', 'Three questions for every message, a secret that sits in the key and proving who you are'],
  end: ['Je weet nu welke drie vragen je bij elk bericht stelt, waarom het geheim in de sleutel zit en waarom bewijzen wie je bent een eigen probleem is. In het volgende hoofdstuk duik je in geheimschrift.', 'You now know which three questions you ask for every message, why the secret sits in the key and why proving who you are is a problem of its own. In the next chapter you dive into secret writing.'],
  proeven: {
    'pv-bev-drie-vragen': { soort: 'sorteer', vraag: ['Welke vraag gaat hier mis?', 'Which question goes wrong here?'], bakken: [['Meelezen', 'Reading along'], ['Knoeien', 'Tampering'], ['Wie is het?', 'Who is it?']], items: [
      [['Iemand op dezelfde wifi leest je berichtjes', 'Someone on the same wifi reads your messages'], 0],
      [['Een download is onderweg veranderd', 'A download was changed on the way'], 1],
      [['Een nepwebsite doet zich voor als je bank', 'A fake website pretends to be your bank'], 2],
      [['Een spion onderschept een brief en leest hem', 'A spy intercepts a letter and reads it'], 0],
      [['Het bedrag op een betaalopdracht wordt verhoogd', 'The amount on a payment order is raised'], 1],
      [['Iemand logt in met jouw gestolen wachtwoord', 'Someone logs in with your stolen password'], 2],
    ] },
    'pv-bev-sleutel': { soort: 'sorteer', vraag: ['Mag iedereen dit weten, of moet het geheim blijven?', 'May everyone know this, or must it stay secret?'], bakken: [['Mag iedereen weten', 'Everyone may know'], ['Moet geheim blijven', 'Must stay secret']], items: [
      [['Hoe de rekenregel van AES werkt', 'How the rule of AES works'], 0],
      [['De sleutel van jouw gesprek', 'The key of your conversation'], 1],
      [['Dat je met je bank praat', 'That you are talking to your bank'], 0],
      [['Het wachtwoord van je account', 'The password of your account'], 1],
      [['De broncode van je browser', 'The source code of your browser'], 0],
      [['Het geheime deel van een sleutelpaar', 'The secret part of a key pair'], 1],
    ] },
    'pv-bev-bewijzen': { soort: 'sorteer', vraag: ['Hoe bewijs je hier wie je bent?', 'How do you prove who you are here?'], bakken: [['Iets wat je weet', 'Something you know'], ['Iets wat je hebt', 'Something you have'], ['Iets wat je bent', 'Something you are']], items: [
      [['Een wachtwoord', 'A password'], 0],
      [['Je telefoon met een code-app', 'Your phone with a code app'], 1],
      [['Je vingerafdruk op de knop', 'Your fingerprint on the button'], 2],
      [['Een pincode', 'A PIN'], 0],
      [['Een bankpas met chip', 'A bank card with a chip'], 1],
      [['Je gezicht voor de camera', 'Your face in front of the camera'], 2],
    ] },
  },
  lessons: VERHAAL.map(naarKijkles),
};
