/**
 * Extra route Hoe software werkt in het pad Programmeren (plan invalshoeken, stap 6, 15 dec 2026): zeven kijklessen
 * zonder spullen over hoe een programma in elkaar zit en hoe je met AI software laat maken en controleert.
 * Zelf leren programmeren is niet het doel (AGENTS.md); begrijpen wel. Ze staan ook in de route Hoe software werkt.
 * De proefjes staan in software.ts. Teksten als [Nederlands, Engels].
 */
import { naarKijkles } from '../lessen/les.ts';
import { SOFTWARE } from '../lessen/maken/index.ts';
import type { PcLesson, Words } from './pc-lessen.ts';

export const SOFT_CHAPTER_ID = 32;
export const SOFT_CHAPTER = {
  key: String(SOFT_CHAPTER_ID),
  title: ['Hoe software werkt', 'How software works'] as Words,
  sub: ['Zonder spullen: geheugenvakjes met een naam, stukjes die je hergebruikt, apps en servers, en software maken met AI', 'Without parts: memory boxes with a name, pieces you reuse, apps and servers, and making software with AI'] as Words,
  icon: 'board',
};

/* ---------- De gegevens van de proefjes ---------- */
/** Een kort programma met geheugenvakjes: elke regel zet één vakje. */
export const VAR_LINES: { code: string; set: string; to: (v: Record<string, number>) => number; say: Words }[] = [
  { code: 'punten = 0', set: 'punten', to: () => 0, say: ['Maak een vakje punten en zet er 0 in.', 'Make a box called points and put 0 in it.'] },
  { code: 'levens = 3', set: 'levens', to: () => 3, say: ['Maak een vakje levens en zet er 3 in.', 'Make a box called lives and put 3 in it.'] },
  { code: 'punten = punten + 10', set: 'punten', to: (v) => v.punten + 10, say: ['Pak wat in punten zit, tel er 10 bij en zet het terug.', 'Take what is in points, add 10 and put it back.'] },
  { code: 'levens = levens - 1', set: 'levens', to: (v) => v.levens - 1, say: ['Pak wat in levens zit, haal er 1 af en zet het terug.', 'Take what is in lives, take 1 away and put it back.'] },
  { code: 'punten = punten * 2', set: 'punten', to: (v) => v.punten * 2, say: ['Verdubbel wat in punten zit.', 'Double what is in points.'] },
];
/** De namen van de vakjes in het Engels: de code blijft hetzelfde, de uitleg niet. */
export const VAR_NAMES: Record<string, Words> = { punten: ['punten', 'points'], levens: ['levens', 'lives'] };
/** Een stukje dat je vaker gebruikt: teken een vierkant met deze zijden. */
export const SQUARE_SIZES = [1, 2, 3, 4];
/** Van tik tot scherm: wat er gebeurt als je in een app op Ververs tikt. */
export const APP_STEPS: Words[] = [
  ['Je tikt in de weer-app op Ververs', 'You tap Refresh in the weather app'],
  ['De app stuurt een verzoek over internet naar de server: geef het weer voor Utrecht', 'The app sends a request over the internet to the server: give me the weather for Utrecht'],
  ['De server zoekt de gegevens op in zijn databank', 'The server looks up the data in its database'],
  ['De server stuurt alleen de getallen terug, zonder plaatjes', 'The server sends back only the numbers, without pictures'],
  ['De app tekent de zon en de temperatuur op je scherm', 'The app draws the sun and the temperature on your screen'],
];
export const APP_START = [2, 0, 4, 1, 3];
/** Opdrachten aan een AI die code schrijft: duidelijk genoeg of te vaag? */
export const PROMPTS: { what: Words; clear: boolean }[] = [
  { what: ['Maak een app', 'Make an app'], clear: false },
  { what: ['Maak een rekenmachine voor de telefoon die plus en min kan, met grote knoppen, en die nooit door nul deelt', 'Make a calculator for the phone that can do plus and minus, with big buttons, and that never divides by zero'], clear: true },
  { what: ['Doe het beter', 'Do it better'], clear: false },
  { what: ['De knop Opslaan doet niets als de naam leeg is. Laat dan een melding zien: Vul eerst een naam in', 'The Save button does nothing when the name is empty. Show a message then: Fill in a name first'], clear: true },
  { what: ['Fix de fout', 'Fix the bug'], clear: false },
];
/** Fouten vinden: dit programma rekent het gemiddelde van drie cijfers uit, maar het antwoord klopt niet. */
export const BUG_LINES: { code: string; why: Words }[] = [
  { code: 'cijfers = [6, 7, 8]', why: ['Hier staan de drie cijfers. Dat klopt.', 'Here are the three marks. That is right.'] },
  { code: 'totaal = 6 + 7 + 8', why: ['Opgeteld is dat 21. Dat klopt.', 'Added up that is 21. That is right.'] },
  { code: 'gemiddelde = totaal / 2', why: ['Gevonden: je moet delen door 3, want er zijn drie cijfers.', 'Found it: you must divide by 3, because there are three marks.'] },
  { code: 'toon(gemiddelde)', why: ['Dit laat alleen zien wat er al is uitgerekend.', 'This only shows what has already been worked out.'] },
];
export const BUG_AT = 2;
/** Testen: korting vanaf 50 euro, maar de code zegt "meer dan 50". Welke bedragen probeer je? */
export const TEST_AMOUNTS = [20, 49, 50, 80];
export const DISCOUNT_FROM = 50;
/** Versies bewaren: in welke versie zat de fout nog niet? */
export const VERSIONS: { name: string; what: Words; ok: boolean }[] = [
  { name: 'v1', what: ['Eerste versie: je kunt een lijstje maken', 'First version: you can make a list'], ok: true },
  { name: 'v2', what: ['Je kunt dingen afvinken', 'You can tick things off'], ok: true },
  { name: 'v3', what: ['Nieuwe kleuren, maar afvinken werkt niet meer', 'New colours, but ticking off no longer works'], ok: false },
  { name: 'v4', what: ['Grotere letters, afvinken werkt nog steeds niet', 'Bigger letters, ticking off still does not work'], ok: false },
];
export const LAST_GOOD = 1;

/** Extra uitlegkaarten (wens Rene, 18 dec 2026: minstens vijf uitlegschermen vóór de vragen). */

export const SOFT_LESSONS: PcLesson[] = SOFTWARE.map(naarKijkles);
