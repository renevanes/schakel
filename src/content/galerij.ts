/**
 * De galerij: programma's om te proberen en van te leren. Alles zit in de deellink, net als bij delen door jezelf.
 * Zolang er nog geen ingestuurde projecten zijn, staan hier voorbeelden van Schakel zelf. Ingestuurde projecten
 * komen via het GitHub-formulier "Project voor de galerij" binnen; Claude kijkt ze na en zet ze hier, met de bijnaam die erbij stond.
 */
import type { Program } from '../code-core.ts';

type W = [string, string];
export interface GalleryItem { key: string; title: W; about: W; by: string; world?: string; program: Program }

const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });

export const GALLERY: GalleryItem[] = [
  {
    key: 'stemmingsmeter', by: 'Schakel',
    title: ['De stemmingsmeter', 'The mood meter'],
    about: ['A, B en schudden geven elk een ander gezicht. Zo laat je zonder woorden weten hoe je je voelt.', 'A, B and shaking each give a different face. Tell how you feel without words.'],
    program: P({ start: [{ k: 'plaatje', p: 'blij' }], knopA: [{ k: 'plaatje', p: 'blij' }], knopB: [{ k: 'plaatje', p: 'verdrietig' }], schud: [{ k: 'plaatje', p: 'boos' }] }),
  },
  {
    key: 'stappenteller', by: 'Schakel',
    title: ['Stappenteller', 'Step counter'],
    about: ['Doe het bordje in je zak: elke keer dat het schudt, telt het een stap. Met A zie je het aantal, met B begin je opnieuw.', 'Put the board in your pocket: every shake counts a step. A shows the number, B starts again.'],
    program: P({ schud: [{ k: 'verhoog', n: 'stappen', e: { k: 'getal', v: 1 } }], knopA: [{ k: 'toongetal', e: { k: 'var', n: 'stappen' } }], knopB: [{ k: 'zet', n: 'stappen', e: { k: 'getal', v: 0 } }, { k: 'wis' }] }),
  },
  {
    key: 'waterpas', by: 'Schakel',
    title: ['Waterpas', 'Spirit level'],
    about: ['Ligt het bordje recht, dan zie je een vinkje. Helt het over, dan een pijl. Handig bij het ophangen van een plank.', 'When the board lies flat you see a tick. When it tilts, an arrow. Handy when putting up a shelf.'],
    program: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'kantel' }, b: { k: 'getal', v: -100 } }, dan: [{ k: 'plaatje', p: 'pijl' }], anders: [{ k: 'als', c: { k: 'vergelijk', op: '>', a: { k: 'sensor', s: 'kantel' }, b: { k: 'getal', v: 100 } }, dan: [{ k: 'plaatje', p: 'pijl' }], anders: [{ k: 'plaatje', p: 'ja' }] }] }] }),
  },
  {
    key: 'nachtwacht', by: 'Schakel',
    title: ['Nachtwacht', 'Night watch'],
    about: ['Wordt het donker, dan gaat er een hart aan dat zachtjes klopt. Overdag blijft het scherm uit.', 'When it gets dark a heart switches on and gently beats. In the daytime the screen stays off.'],
    program: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'licht' }, b: { k: 'getal', v: 60 } }, dan: [{ k: 'plaatje', p: 'hart' }, { k: 'wacht', ms: 500 }, { k: 'plaatje', p: 'kleinhart' }, { k: 'wacht', ms: 500 }], anders: [{ k: 'wis' }, { k: 'wacht', ms: 200 }] }] }),
  },
  {
    key: 'botsauto', by: 'Schakel', world: 'blokken',
    title: ['De voorzichtige botsauto', 'The careful bumper car'],
    about: ['De robotauto rijdt rond en draait weg als er iets voor hem staat. Op het scherm zie je wat hij denkt.', 'The robot car drives around and turns away when something is in front of it. The screen shows what it thinks.'],
    program: P({ steeds: [{ k: 'als', c: { k: 'vergelijk', op: '<', a: { k: 'sensor', s: 'afstand' }, b: { k: 'getal', v: 18 } }, dan: [{ k: 'plaatje', p: 'nee' }, { k: 'motoren', l: -30, r: 30 }, { k: 'wacht', ms: 600 }], anders: [{ k: 'plaatje', p: 'pijl' }, { k: 'motoren', l: 45, r: 45 }] }] }),
  },
  {
    key: 'lijnracer', by: 'Schakel', world: 'lijn',
    title: ['Lijnracer', 'Line racer'],
    about: ['Een snelle lijnvolger: rechtdoor geeft hij gas, in de bocht remt hij één wiel af.', 'A fast line follower: straight on it speeds up, in a turn it slows down one wheel.'],
    program: P({ steeds: [{ k: 'als', c: { k: 'sensor', s: 'lijnR' }, dan: [{ k: 'als', c: { k: 'sensor', s: 'lijnL' }, dan: [{ k: 'motoren', l: 60, r: 60 }], anders: [{ k: 'motoren', l: 50, r: 10 }] }], anders: [{ k: 'motoren', l: 10, r: 50 }] }] }),
  },
];
