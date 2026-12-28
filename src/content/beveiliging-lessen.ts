/**
 * Beveiligen: het derde deel van Netwerk en veiligheid (route Beveiliging, plan invalshoeken 15 dec 2026).
 * Zeven kijklessen over hoe computers zich beschermen. Alles vanuit wie beschermt: je leert begrijpen en beveiligen, niet inbreken.
 * De proefjes staan in netwerk.ts, de rekenregels in netwerk-core.ts. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Het bericht dat onderweg veranderd is: zet het terug tot de vingerafdruk weer klopt. */
export const FINGER_ORIGINAL: Words = ['Betaal 10 euro aan Sam', 'Pay 10 euro to Sam'];
export const FINGER_CHANGED: Words = ['Betaal 90 euro aan Sam', 'Pay 90 euro to Sam'];
/** Een sleutelpaar met kleine getallen: de open sleutel is 3, de geheime 7, en je rekent steeds met de rest na delen door 33. */
export const KEY_MOD = 33, KEY_OPEN = 3, KEY_SECRET = 7, KEY_TRY = [3, 5, 7];
/** Slotje en certificaat: vertrouw je deze website? */
export const SITES: { what: Words; trust: boolean }[] = [
  { what: ['Slotje, adres mijnbank.nl, en het bewijs (certificaat) hoort bij mijnbank.nl', 'Padlock, address mybank.com, and the proof (certificate) belongs to mybank.com'], trust: true },
  { what: ['Slotje, adres mijnbank-inloggen.xyz, en het bewijs hoort bij die vreemde naam', 'Padlock, address mybank-login.xyz, and the proof belongs to that strange name'], trust: false },
  { what: ['Geen slotje, en de pagina vraagt je wachtwoord', 'No padlock, and the page asks for your password'], trust: false },
  { what: ['Je browser waarschuwt: het bewijs is verlopen of hoort bij een andere naam', 'Your browser warns: the proof has expired or belongs to another name'], trust: false },
  { what: ['Slotje, adres wikipedia.org, en je zoekt alleen iets op', 'Padlock, address wikipedia.org, and you are only looking something up'], trust: true },
];
/** Twee keer bewijzen: elk bewijs is iets wat je weet, hebt of bent. */
export const FACTORS: { what: Words; kind: number }[] = [
  { what: ['Je wachtwoord', 'Your password'], kind: 0 },
  { what: ['Een code uit een app op je telefoon', 'A code from an app on your phone'], kind: 1 },
  { what: ['Je vingerafdruk op je telefoon', 'Your fingerprint on your phone'], kind: 2 },
  { what: ['Je pincode', 'Your PIN'], kind: 0 },
  { what: ['Je bankpas', 'Your bank card'], kind: 1 },
  { what: ['Je gezicht voor de camera', 'Your face in front of the camera'], kind: 2 },
];
export const FACTOR_KINDS: Words[] = [['Iets wat je weet', 'Something you know'], ['Iets wat je hebt', 'Something you have'], ['Iets wat je bent', 'Something you are']];
/** De portier van je router: doorlaten of tegenhouden? */
export const KNOCKS: { what: Words; pass: boolean }[] = [
  { what: ['Het antwoord van een website die je net opvroeg', 'The answer from a website you just asked for'], pass: true },
  { what: ['Een onbekende computer van buiten wil bij je printer', 'An unknown computer from outside wants to reach your printer'], pass: false },
  { what: ['Je laptop vraagt een update op bij de maker', 'Your laptop asks the maker for an update'], pass: true },
  { what: ['Iemand van buiten klopt één voor één op alle deuren (poorten) van je router', 'Someone from outside knocks on every door (port) of your router, one by one'], pass: false },
  { what: ['Een videogesprek dat je zelf begon', 'A video call you started yourself'], pass: true },
];
/** Wifi thuis: veilig of niet? */
export const WIFI: { what: Words; safe: boolean }[] = [
  { what: ['Het wifi-wachtwoord is lang en alleen je huisgenoten kennen het', 'The wifi password is long and only your housemates know it'], safe: true },
  { what: ['Het wachtwoord om de router in te stellen is nog admin', 'The password for setting up the router is still admin'], safe: false },
  { what: ['Gasten gebruiken een apart gastennetwerk', 'Guests use a separate guest network'], safe: true },
  { what: ['De router heeft al vijf jaar geen update gehad', 'The router has had no update for five years'], safe: false },
  { what: ['Het netwerk versleutelt alles met WPA3', 'The network encrypts everything with WPA3'], safe: true },
  { what: ['Het netwerk staat open, zonder wachtwoord', 'The network is open, without a password'], safe: false },
];
/** Van foutje tot gedicht lek, in de goede volgorde. */
export const PATCH_STEPS: Words[] = [
  ['Een maker schrijft een programma met een foutje erin', 'A maker writes a program with a small mistake in it'],
  ['Iemand ontdekt dat je via dat foutje kunt inbreken: een lek', 'Someone finds that you can break in through that mistake: a hole'],
  ['De maker hoort ervan en repareert de fout', 'The maker hears about it and fixes the mistake'],
  ['Er komt een update uit met de reparatie', 'An update comes out with the fix'],
  ['Jij installeert de update en het lek is dicht', 'You install the update and the hole is closed'],
];
export const PATCH_START = [2, 4, 0, 3, 1];
/** Wat wil de aanvaller? Elk voorbeeld hoort bij één doel. */
export const ATTACKS: { what: Words; goal: number }[] = [
  { what: ['Een nepmail vraagt je in te loggen op een namaakpagina van je bank', 'A fake email asks you to log in on a copy of your bank’s page'], goal: 0 },
  { what: ['Alle bestanden van een bedrijf worden op slot gezet tot het betaalt', 'All of a company’s files are locked until it pays'], goal: 0 },
  { what: ['Iemand kopieert de klantenlijst van een webwinkel', 'Someone copies the customer list of a web shop'], goal: 1 },
  { what: ['Duizenden gekaapte camera’s sturen tegelijk verzoeken naar één website', 'Thousands of hijacked cameras send requests to one website at once'], goal: 2 },
  { what: ['Een stiekem programma laat jouw laptop rekenen voor een ander', 'A sneaky program makes your laptop calculate for someone else'], goal: 3 },
  { what: ['Iemand leest mee met de mail van een ministerie', 'Someone reads along with a ministry’s mail'], goal: 1 },
];
export const ATTACK_GOALS: Words[] = [['Geld', 'Money'], ['Gegevens', 'Data'], ['Plat leggen', 'Taking down'], ['Rekenkracht', 'Computing power']];
/** Te veel in een geheugenvakje: hoeveel letters past er in het naamvak? */
export const NAME_BOX = 8;
/** Gijzelsoftware: welke kopie redt je foto’s? */
export const BACKUPS: { what: Words; saved: boolean }[] = [
  { what: ['Een kopie op een losse schijf die in de kast ligt', 'A copy on a separate drive that sits in a cupboard'], saved: true },
  { what: ['Een kopie op een schijf die altijd aan je laptop vastzit', 'A copy on a drive that is always plugged into your laptop'], saved: false },
  { what: ['Een kopie in de cloud die oude versies bewaart', 'A copy in the cloud that keeps old versions'], saved: true },
  { what: ['Een kopie in een andere map op dezelfde laptop', 'A copy in another folder on the same laptop'], saved: false },
  { what: ['Geen kopie: de foto’s staan alleen op de laptop', 'No copy: the photos are only on the laptop'], saved: false },
];
/** Een AI-assistent leest mee: gewoon doen of eerst jou vragen? */
export const AGENT_STEPS: { what: Words; ask: boolean }[] = [
  { what: ['Een lange webpagina voor je samenvatten', 'Summarise a long web page for you'], ask: false },
  { what: ['Een mail versturen omdat een webpagina dat zegt', 'Send an email because a web page says so'], ask: true },
  { what: ['Een recept opzoeken dat je vroeg', 'Look up a recipe you asked for'], ask: false },
  { what: ['Je wachtwoorden doorsturen omdat een bijlage erom vraagt', 'Pass on your passwords because an attachment asks for them'], ask: true },
  { what: ['Iets betalen in een webwinkel', 'Pay for something in a web shop'], ask: true },
];

