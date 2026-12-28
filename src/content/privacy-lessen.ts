/**
 * Informatie en privacy: een deel van Netwerk en veiligheid, na Veilig online (plan inhoud-verbeteringen, voorstel 2).
 * Hoe een zoekmachine kiest, hoe je een bron en een foto nakijkt, wat apps over je weten en wat versleuteling van begin tot eind betekent.
 * De proefjes staan in netwerk.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Van vraag tot lijst: wat een zoekmachine na elkaar doet. */
export const ZOEK_STAPPEN: Words[] = [
  ['Een zoekrobot leest webpagina’s en volgt hun links', 'A search robot reads web pages and follows their links'],
  ['De woorden van elke pagina komen in de zoekindex', 'The words of every page go into the search index'],
  ['Jij typt een vraag', 'You type a question'],
  ['De zoekmachine pakt de pagina’s met jouw woorden uit de zoekindex', 'The search engine takes the pages with your words from the search index'],
  ['Hij zet ze op volgorde: past het, linken anderen ernaar, is het nieuw?', 'It puts them in order: does it fit, do others link to it, is it new?'],
  ['Bovenaan zet hij eerst de advertenties, daaronder de gewone lijst', 'At the top it puts the adverts first, the normal list below them'],
];
export const ZOEK_START = [2, 0, 5, 3, 1, 4];
/** Een bron nakijken: een goed teken (yes) of iets om op te letten. */
export const BRON_TEKENS: { what: Words; yes: boolean }[] = [
  { what: ['Er staan een naam en een datum bij het stuk.', 'The piece has a name and a date.'], yes: true },
  { what: ['Twee bekende nieuwssites melden hetzelfde, in hun eigen woorden.', 'Two well-known news sites report the same, in their own words.'], yes: true },
  { what: ['De kop roept: “Dit willen ze niet dat je weet!”', 'The headline shouts: “They don’t want you to know this!”'], yes: false },
  { what: ['Je vindt alleen kopieën van precies dezelfde tekst.', 'You only find copies of exactly the same text.'], yes: false },
  { what: ['Het stuk zegt waar de cijfers vandaan komen.', 'The piece says where the numbers come from.'], yes: true },
  { what: ['“Deel dit voordat het wordt verwijderd!”', '“Share this before it gets deleted!”'], yes: false },
];
/** Een foto nakijken: helpt dit bij het nakijken (yes), of bewijst het niets? */
export const FOTO_AANWIJZINGEN: { what: Words; yes: boolean }[] = [
  { what: ['Omgekeerd zoeken vindt dezelfde foto op een nieuwssite uit 2019.', 'A reverse search finds the same photo on a news site from 2019.'], yes: true },
  { what: ['De foto is al tienduizend keer gedeeld.', 'The photo has already been shared ten thousand times.'], yes: false },
  { what: ['De foto is scherp en ziet er heel echt uit.', 'The photo is sharp and looks very real.'], yes: false },
  { what: ['Op het bord in de achtergrond staan letters die geen woord vormen.', 'The sign in the background has letters that do not form a word.'], yes: true },
  { what: ['Een persbureau zet erbij wie hem maakte, waar en wanneer.', 'A press agency adds who took it, where and when.'], yes: true },
  { what: ['Iemand schrijft eronder: “Echt gebeurd!”', 'Someone writes underneath: “This really happened!”'], yes: false },
];
/** Wat een app vraagt: heeft hij het nodig voor wat hij doet (yes)? */
export const APP_VRAGEN: { what: Words; yes: boolean }[] = [
  { what: ['Een kaart-app wil weten waar je bent.', 'A map app wants to know where you are.'], yes: true },
  { what: ['Een zaklamp-app wil je contacten zien.', 'A torch app wants to see your contacts.'], yes: false },
  { what: ['Een app om te videobellen wil je camera en je microfoon.', 'A video calling app wants your camera and your microphone.'], yes: true },
  { what: ['Een rekenmachine wil weten waar je bent.', 'A calculator wants to know where you are.'], yes: false },
  { what: ['Een spelletje wil altijd je microfoon gebruiken.', 'A game wants to use your microphone all the time.'], yes: false },
  { what: ['Een app om foto’s te bewerken wil bij je foto’s.', 'A photo editing app wants access to your photos.'], yes: true },
];
/** Wie kan meelezen met een bericht in een chatapp met versleuteling van begin tot eind? right is een plek in MEELEZEN_KEUZES. */
export const MEELEZEN_KEUZES: Words[] = [
  ['Leest het bericht', 'Reads the message'],
  ['Ziet wie en wanneer, niet wat', 'Sees who and when, not what'],
  ['Ziet alleen dat je de chatapp gebruikt', 'Only sees that you use the chat app'],
];
export const MEELEZERS: { what: Words; right: number }[] = [
  { what: ['Je vriend die het bericht krijgt', 'Your friend who gets the message'], right: 0 },
  { what: ['Het bedrijf achter de chatapp', 'The company behind the chat app'], right: 1 },
  { what: ['De wifi in het café', 'The wifi in the café'], right: 2 },
  { what: ['Iemand die je ontgrendelde telefoon pakt', 'Someone who picks up your unlocked phone'], right: 0 },
  { what: ['Je internetaanbieder', 'Your internet provider'], right: 2 },
];


