/**
 * Netwerk en internet: hoe computers met elkaar praten. De veiligheidslessen staan hier ook, maar horen in het pad Beveiliging (VEILIG_SLUGS).
 * Zes kijklessen met uitleg, een proefje op het scherm en vragen; de bouwles staat in src/lessen/computer/bouw (hoofdstuk NET_CHAPTER_ID).
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen.ts';
import * as N from '../lessen/netwerk/index.ts';
import * as V from '../lessen/beveiliging/index.ts';
import { naarKijkles } from '../lessen/les.ts';

export const NET_CHAPTER_ID = 13;
export const NET_CHAPTER = { key: String(NET_CHAPTER_ID), title: ['Netwerk en internet', 'Networks and the internet'] as Words, sub: ['Hoe computers met elkaar praten, van één draad tot zeekabels en datacenters', 'How computers talk to each other, from one wire to sea cables and data centres'] as Words, icon: 'wifi' };
/**
 * Netwerk en internet heeft zes delen, elk met één mijlpaal (blauwdruk, 14 dec 2026): hoe berichten reizen, wat waar is en wie wat over je weet,
 * hoe het internet van binnen werkt, hoe een datacenter altijd aan blijft, en twee delen op Technisch niveau.
 * nr: een vaste sleutel (13-7), zodat de sleutels en opgeloste denkpuzzels blijven als er delen bij komen of weggaan.
 * De delen over veiligheid (Veilig online, Beveiligen, Aanvallen van dichtbij) staan sinds de doorlichting van 18 dec 2026 in het pad Beveiliging,
 * als hoofdstuk VEILIG_CHAPTER_ID. De lessen zelf blijven in dit bestand (zelfde proefjes in netwerk.ts); kijk-index.gen.ts verdeelt ze met NET_SLUGS en VEILIG_SLUGS.
 */
type Part = { title: Words; sub: Words; first: string; nr?: number };
export const NET_PARTS: Part[] = [
  { title: ['Bits, pakketjes en adressen', 'Bits, packets and addresses'], sub: ['Bits over een draad, pakketjes, adressen en hoe een website werkt', 'Bits over a wire, packets, addresses and how a website works'], first: 'net-bits-over-een-draad', nr: 1 },
  { title: ['Het web en je apps', 'The web and your apps'], sub: ['Een adres opzoeken, een pagina opvragen, cookies, e-mail, chatberichten en meldingen', 'Looking up an address, requesting a page, cookies, email, chat messages and notifications'], first: 'net-een-adres-opzoeken', nr: 11 },
  { title: ['Je netwerk thuis', 'Your network at home'], sub: ['Wat je router doet, adressen in huis, wifi in elke kamer, een gastnetwerk en zoeken als het niet werkt', 'What your router does, addresses at home, wifi in every room, a guest network and searching when it does not work'], first: 'net-wat-je-router-doet', nr: 12 },
  { title: ['Het slimme huis', 'The smart home'], sub: ['Waarom een lamp een eigen netwerk heeft, apparaten die berichten doorgeven, één taal voor alle merken en wat er werkt zonder internet', 'Why a lamp has its own network, devices that pass messages on, one language for all brands and what works without the internet'], first: 'net-lamp-eigen-netwerk', nr: 13 },
  { title: ['Informatie en privacy', 'Information and privacy'], sub: ['Zoekmachines, bronnen en nepbeeld nakijken, wat apps over je weten en versleuteling van begin tot eind', 'Search engines, checking sources and fake images, what apps know about you and end-to-end encryption'], first: 'net-hoe-een-zoekmachine-kiest', nr: 8 },
  { title: ['Het internet van binnen', 'Inside the internet'], sub: ['Koper en glasvezel, zeekabels, zendmasten, bellen en satellieten', 'Copper and fibre, sea cables, phone masts, calling and satellites'], first: 'net-koper-en-glasvezel', nr: 4 },
  { title: ['Datacenters en de cloud', 'Data centres and the cloud'], sub: ['Wat er in een datacenter staat, koelen en stroom, de cloud en wat er gebeurt na een tik op Verstuur', 'What is inside a data centre, cooling and power, the cloud and what happens after one tap on Send'], first: 'net-wat-er-in-een-datacenter-staat', nr: 10 },
  { title: ['Wachttijd op internet', 'Delay on the internet'], sub: ['Heen en weer met de snelheid van het licht, breed of snel, files en waarom beeld hapert, met de sommen erbij', 'There and back at the speed of light, wide or fast, traffic jams and why video stutters, with the sums'], first: 'net-heen-en-terug', nr: 14 },
  { title: ['Altijd aan', 'Always on'], sub: ['Dubbel bewaren, uitvallen en overnemen, verdelen en kopieën dichtbij', 'Storing twice, failing and taking over, spreading out and copies close by'], first: 'net-dubbel-bewaren', nr: 5 },
  { title: ['Protocollen en routering', 'Protocols and routing'], sub: ['Op Technisch niveau: lagen, blokken adressen, de kortste weg en hoe TCP niets kwijtraakt', 'At Technical level: layers, blocks of addresses, the shortest route and how TCP loses nothing'], first: 'net-vak-pakket-in-lagen', nr: 7 },
  { title: ['Draadloos uitgerekend', 'Wireless worked out'], sub: ['Op Technisch niveau: kanalen en storing, om de beurt zenden, signaal over afstand en hoe snel het kan', 'At Technical level: channels and interference, taking turns to send, signal over distance and how fast it can go'], first: 'net-vak-kanalen-en-storing', nr: 9 },
];
/** Het hoofdstuk Veilig online in het pad Beveiliging: de veiligheidslessen die eerst in Netwerk stonden. */
export const VEILIG_CHAPTER_ID = 39;
export const VEILIG_CHAPTER = { key: String(VEILIG_CHAPTER_ID), title: ['Jezelf beschermen', 'Protecting yourself'] as Words, sub: ['Sterke wachtwoorden, nepberichten, sleutels, de portier, updates en reservekopieën', 'Strong passwords, fake messages, keys, the doorkeeper, updates and backups'] as Words, icon: 'shield' };
export const VEILIG_PARTS: Part[] = [
  { title: ['Veilig online', 'Safe online'], sub: ['Sterke wachtwoorden, versleutelen, nepberichten herkennen, een wachtwoordkluis en je account terugkrijgen', 'Strong passwords, encryption, spotting fake messages, a password safe and getting your account back'], first: 'net-wachtwoorden', nr: 1 },
  { title: ['Oplichting en je telefoon', 'Scams and your phone'], sub: ['De nepmedewerker van de bank, een valse factuur, je nummer gestolen, wat een app mag en je telefoon kwijt', 'The fake bank employee, a fake invoice, your number stolen, what an app may do and losing your phone'], first: 'net-nepmedewerker-bank', nr: 5 },
  { title: ['Inbrekers en sleutels', 'Burglars and keys'], sub: ['Wat een aanval is, een vingerafdruk, een sleutelpaar, het slotje en twee keer bewijzen', 'What an attack is, a fingerprint, a key pair, the padlock and proving it twice'], first: 'net-wat-is-een-aanval', nr: 2 },
  { title: ['Je apparaten beschermen', 'Protecting your devices'], sub: ['De portier, wifi, updates, lekken, gijzelsoftware, een AI om de tuin leiden en inloggen zonder wachtwoord', 'The doorkeeper, wifi, updates, holes, ransomware, tricking an AI and logging in without a password'], first: 'net-firewall', nr: 3 },
  { title: ['Aanvallen van dichtbij', 'Attacks up close'], sub: ['Op Technisch niveau: wat een chip verraadt, sleutels afspreken, aanvallen herkennen, inbreken met toestemming, een aanval afhandelen en verdachte software bekijken', 'At Technical level: what a chip gives away, agreeing keys, spotting attacks, breaking in with permission, handling an attack and examining suspicious software'], first: 'net-vak-wat-een-chip-verraadt', nr: 4 },
];

/* ---------- De gegevens van de proefjes ---------- */
/** Het bericht dat in pakketjes aankomt, in de goede volgorde. */
export const PACKETS: Words[] = [
  ['Hoi Sam,', 'Hi Sam,'],
  ['morgen bouwen', 'tomorrow we build'],
  ['we samen de', 'the computer'],
  ['computer af.', 'together.'],
  ['Neem jij de', 'Will you bring'],
  ['draadjes mee?', 'the wires?'],
];
export const PACKET_START = [2, 4, 0, 5, 1, 3];
/** De apparaten thuis, met hun adres in het thuisnetwerk. */
export const DEVICES: { name: Words; ip: string }[] = [
  { name: ['Laptop', 'Laptop'], ip: '192.168.1.10' },
  { name: ['Telefoon', 'Phone'], ip: '192.168.1.23' },
  { name: ['Printer', 'Printer'], ip: '192.168.1.40' },
  { name: ['De router, naar internet', 'The router, to the internet'], ip: '192.168.1.1' },
];
export const ROUTE_PACKETS: { what: Words; to: string; device: number }[] = [
  { what: ['Een foto voor 192.168.1.23', 'A photo for 192.168.1.23'], to: '192.168.1.23', device: 1 },
  { what: ['Een document voor 192.168.1.40', 'A document for 192.168.1.40'], to: '192.168.1.40', device: 2 },
  { what: ['Een webpagina voor 192.168.1.10', 'A web page for 192.168.1.10'], to: '192.168.1.10', device: 0 },
  { what: ['Een vraag aan een website op 151.101.2.132', 'A question for a website at 151.101.2.132'], to: '151.101.2.132', device: 3 },
];
/** Echt of nep: berichten met en zonder kenmerken van oplichting (phishing). */
export const MESSAGES: { what: Words; fake: boolean }[] = [
  { what: ['“Je pakket ligt klaar. Betaal binnen 1 uur €1,95 via deze link, anders gaat het terug.”', '“Your parcel is waiting. Pay €1.95 via this link within 1 hour, or it will be returned.”'], fake: true },
  { what: ['“Hoi, met je zoon. Nieuw nummer! Kun je snel iets voor me betalen?”', '“Hi, it’s your son. New number! Can you quickly pay something for me?”'], fake: true },
  { what: ['Je bank vraagt in een e-mail om je pincode ter controle.', 'Your bank asks for your PIN in an email, to check it.'], fake: true },
  { what: ['Je logt zelf in via de app van je bank en ziet daar een bericht.', 'You log in yourself through your bank’s app and see a message there.'], fake: false },
  { what: ['Een collega die je vandaag sprak, stuurt het verslag waarover jullie praatten.', 'A colleague you spoke to today sends the report you talked about.'], fake: false },
  { what: ['“Gefeliciteerd! Je hebt een telefoon gewonnen. Vul je gegevens in.”', '“Congratulations! You won a phone. Fill in your details.”'], fake: true },
];
/** Het geheime bericht: met een verschuiving van 3 letters versleuteld. */
export const SECRET: Words = ['ZDFKWZRRUG', 'SDVVZRUG'];
export const SECRET_SHIFT = 3;

/** De lessen zelf staan in src/lessen/netwerk/ en (Jezelf beschermen) src/lessen/beveiliging/, elk in één bestand. */
/* De volgorde is de oude volgorde van de hoofdstukken door elkaar: daarop rekent Schakel uit in welke les een begrip het eerst staat. */
export const NET_LESSONS: PcLesson[] = [
  ...N.BITS, ...V.VEILIG_ONLINE, ...V.OPLICHTING, ...N.WEB, ...N.THUIS, ...N.SLIM_HUIS, ...N.PRIVACY, ...V.INBREKERS, ...V.APPARATEN_BESCHERMEN,
  ...N.BINNEN, ...N.DATACENTERS, ...N.WACHTTIJD, ...N.ALTIJD_AAN, ...V.AANVALLEN, ...N.PROTOCOLLEN, ...N.DRAADLOOS,
].map(naarKijkles);

/** De lessen van Jezelf beschermen (pad Beveiliging), in de volgorde van NET_LESSONS. */
export const VEILIG_SLUGS: string[] = [
  'net-wachtwoorden', 'net-versleutelen', 'net-echt-of-nep', 'net-wachtwoordkluis', 'net-account-terug',
  'net-nepmedewerker-bank', 'net-valse-factuur', 'net-nummer-gestolen', 'net-wat-een-app-mag', 'net-telefoon-kwijt',
  'net-wat-is-een-aanval', 'net-vingerafdruk', 'net-sleutelpaar', 'net-slotje', 'net-tweestaps',
  'net-firewall', 'net-wifi-veilig', 'net-updates', 'net-te-veel-in-een-vakje', 'net-gijzelsoftware', 'net-ai-om-de-tuin', 'net-inloggen-zonder-wachtwoord', 'net-digitaal-bewijzen',
  'net-vak-wat-een-chip-verraadt', 'net-vak-sleutel-afspreken', 'net-vak-aanval-in-het-logboek',
  'net-vak-inbreken-met-toestemming', 'net-vak-een-aanval-afhandelen', 'net-vak-verdachte-software-bekijken',
];
/** De lessen van het pad Netwerk en internet: alle andere. */
export const NET_SLUGS: string[] = NET_LESSONS.map((l) => l.slug).filter((s) => !VEILIG_SLUGS.includes(s));
