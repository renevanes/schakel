/**
 * Pad Beveiliging (keuze Rene, 18 dec 2026): versleuteling in alle details, certificaten en het slotje, en inloggen
 * en toegang (SSO, SAML, OAuth). Eén hoofdstuk met delen (BEV_PARTS), net als Hoe apparaten werken; elk deel eindigt
 * met een mijlpaal. Elke les heeft uitleg op drie niveaus (levels: bouwer = Met vakwoorden, maker = Technisch), een
 * tekening per kaart (lesson-art-beveiliging.ts), een eigen proefje (beveiliging.ts, rekenwerk in beveiliging-core.ts)
 * en vragen. De lessen staan per deel in deze map. Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, Words } from '../pc-lessen';
import { GEHEIMSCHRIFT_LESSEN } from './geheimschrift';
import { SLEUTEL_LESSEN } from './sleutels';
import { CERTIFICAAT_LESSEN } from './certificaten';

export const BEV_CHAPTER_ID = 35;
export const BEV_CHAPTER = {
  key: String(BEV_CHAPTER_ID),
  title: ['Beveiliging', 'Security'] as Words,
  sub: ['Geheimschrift, sleutels, certificaten en inloggen', 'Secret writing, keys, certificates and logging in'] as Words,
  icon: 'shield',
};

/** De delen van het hoofdstuk, elk met een eigen mijlpaal op de padpagina (sleutel '35-1', '35-2' ...). */
export const BEV_PARTS: { title: Words; sub: Words; first: string }[] = [
  { title: ['Geheimschrift', 'Secret writing'], sub: ['Van letters verschuiven en de Enigma tot het kladblok, toeval, DES, AES en blokken aan elkaar', 'From shifting letters and the Enigma to the notepad, chance, DES, AES and blocks in a row'], first: 'bev-geheimschrift-door-de-eeuwen' },
  { title: ['Vingerafdrukken en sleutelparen', 'Fingerprints and key pairs'], sub: ['Hashes, wachtwoorden bewaren, stempels met een sleutel, RSA, krommen, twee soorten sleutels samen en quantumcomputers', 'Hashes, storing passwords, stamps with a key, RSA, curves, two kinds of keys together and quantum computers'], first: 'bev-een-goede-vingerafdruk' },
  { title: ['Certificaten en het slotje', 'Certificates and the padlock'], sub: ['De man in het midden, certificaten van binnen, de keten van vertrouwen, intrekken, openbare logboeken, SSL en TLS en de handdruk', 'The man in the middle, certificates from the inside, the chain of trust, revoking, public logs, SSL and TLS and the handshake'], first: 'bev-de-man-in-het-midden' },
];

/* ---------- De gegevens van de proefjes ---------- */
/** Sleutelwoord: het bericht en de sleutel (verschuiving per letter), per taal. */
export const SLEUTELWOORD: { tekst: Words; sleutel: [number[], number[]] } = {
  tekst: ['MORGEN OM ACHT UUR BIJ DE OUDE BRUG', 'MEET ME AT EIGHT BY THE OLD BRIDGE'],
  sleutel: [[10, 0, 19], [2, 0, 19]],
};
/** Enigma: de geheimtekst en het bekende woord (crib). Alleen plek 4 past. */
export const CRIB = { geheim: 'WQEKTXMBRELR', woord: 'WETTER' };
/** Kladblok: de onderschepte geheimtekst (vijf bits per letter) en de twee woorden die hij moet zeggen, per taal. */
export const KLADBLOK = { geheim: [16, 23, 5], woorden: [['AAN', 'UIT'], ['YES', 'NAY']] as [string, string][] };
/** Raad de volgende: drie rijen uit de slechte toevalsmaker (keer 5, plus 3, rest na delen door 16). */
export const TOEVAL_RONDES = [7, 2, 12];
/** Mini-DES: het blok (links, rechts) en de twee rondesleutels, elk vier bits. */
export const FEISTEL = { blok: [0b1011, 0b0110] as [number, number], sleutels: [6, 11] };
/** Lawine: het bericht van 16 bits waarmee je begint. */
export const LAWINE_BEGIN = 0x1234;
/** Rijen schuiven: de bytes van het raster, rij voor rij. */
export const RASTER = [['d4', 'e0', 'b8', '1e'], ['27', 'bf', 'b4', '41'], ['11', '98', '5d', '52'], ['ae', 'f1', 'e5', '30']];

/** Wachtwoord bewaren: manieren om een wachtwoord op te slaan, en of dat veilig genoeg is als de lijst lekt. */
export const BEWAARWIJZEN: { what: Words; yes: boolean }[] = [
  { what: ['Het wachtwoord gewoon als tekst', 'The password as plain text'], yes: false },
  { what: ['De vingerafdruk met SHA-256, zonder zout', 'The fingerprint with SHA-256, without salt'], yes: false },
  { what: ['Versleuteld met een sleutel op dezelfde server', 'Encrypted with a key on the same server'], yes: false },
  { what: ['Met bcrypt, met een eigen zout per gebruiker', 'With bcrypt, with its own salt per user'], yes: true },
  { what: ['De vingerafdruk met MD5, met zout', 'The fingerprint with MD5, with salt'], yes: false },
  { what: ['Met Argon2, met zout en veel geheugen', 'With Argon2, with salt and lots of memory'], yes: true },
];
/** Stempel: het bedrag in het betaalbericht en de geheime sleutel van jou en de bank. */
export const STEMPEL = { bedrag: 100, sleutel: 'k7#Rq', aan: 'Sam' };
/** Rekenen met resten: [a, b, n, soort] voor a + b, a × b of a tot de macht b, modulo n. */
export const KLOK_SOMMEN: { a: number; b: number; n: number; soort: '+' | '×' | '^' }[] = [{ a: 9, b: 5, n: 12, soort: '+' }, { a: 3, b: 4, n: 7, soort: '^' }, { a: 2, b: 10, n: 11, soort: '^' }];
export const KLOK_KEUZES = [1, 2, 3, 4, 5, 6];
/** RSA met kleine getallen: p, q, de openbare macht e en het bericht m. */
export const RSA_KLEIN = { p: 5, q: 11, e: 3, m: 7 };
export const RSA_KEUZES = [13, 16, 27, 40, 50, 55];
/** Even sterk: per ronde [soort, veiligheid in bits] en het goede antwoord. */
export const LENGTE_RONDES: { soort: 'rsa' | 'kromme'; bits: number; goed: number }[] = [
  { soort: 'kromme', bits: 128, goed: 256 }, { soort: 'rsa', bits: 128, goed: 3072 }, { soort: 'kromme', bits: 192, goed: 384 }, { soort: 'rsa', bits: 192, goed: 7680 },
];
export const LENGTE_KEUZES = [256, 384, 512, 2048, 3072, 7680];
/** Twee soorten sleutels samen: de stappen van een versleuteld bericht, en de husselde beginvolgorde. */
export const HYBRIDE_STAPPEN: Words[] = [
  ['Je telefoon maakt een nieuwe, toevallige AES-sleutel', 'Your phone makes a new, random AES key'],
  ['Hij versleutelt het bericht snel met die AES-sleutel', 'It quickly encrypts the message with that AES key'],
  ['Hij pakt de AES-sleutel in met de openbare sleutel van de ander', 'It wraps the AES key with the other side’s public key'],
  ['Hij stuurt het versleutelde bericht en de ingepakte sleutel samen', 'It sends the encrypted message and the wrapped key together'],
  ['De ander haalt de AES-sleutel eruit met zijn geheime sleutel', 'The other side gets the AES key out with their secret key'],
  ['De ander ontsleutelt het bericht met de AES-sleutel', 'The other side decrypts the message with the AES key'],
];
export const HYBRIDE_START = [2, 4, 0, 5, 1, 3];
/** Quantumcomputer: welke versleuteling breekt er (yes = gebroken). */
export const QUANTUM_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['RSA met 3072 bits', 'RSA with 3072 bits'], yes: true },
  { what: ['AES met 256 bits', 'AES with 256 bits'], yes: false },
  { what: ['Sleutel afspreken op Curve25519', 'Agreeing a key on Curve25519'], yes: true },
  { what: ['De vingerafdruk SHA-384', 'The fingerprint SHA-384'], yes: false },
  { what: ['Sleutel afspreken met ML-KEM', 'Agreeing a key with ML-KEM'], yes: false },
  { what: ['Sleutel afspreken met Diffie-Hellman', 'Agreeing a key with Diffie-Hellman'], yes: true },
];

/** De man in het midden: kan hij meelezen (yes)? */
export const MIDDEN_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Je opent winkel.nl via gewoon http, zonder slotje', 'You open shop.nl over plain http, without a padlock'], yes: true },
  { what: ['Je opent bank.nl via https en het certificaat klopt', 'You open bank.nl over https and the certificate matches'], yes: false },
  { what: ['Je klikt door een certificaatwaarschuwing bij je bank heen', 'You click through a certificate warning at your bank'], yes: true },
  { what: ['Je stuurt een bericht in een app die van begin tot eind versleutelt', 'You send a message in an app that encrypts end to end'], yes: false },
  { what: ['Hij heeft eerder zijn eigen wortel op je laptop gezet', 'They earlier put their own root on your laptop'], yes: true },
  { what: ['Je opent bank.nl via https op zijn nep-wifi, en het certificaat klopt', 'You open bank.nl over https on their fake wifi, and the certificate matches'], yes: false },
];
/** Een certificaat van binnen: de velden van het voorbeeld, en beweringen die kloppen (yes) of niet. */
export const CERT_VELDEN: [Words, Words][] = [
  [['Namen (SAN)', 'Names (SAN)'], ['www.bank.nl, bank.nl', 'www.bank.nl, bank.nl']],
  [['Uitgever', 'Issuer'], ['Tussen CA 7', 'Intermediate CA 7']],
  [['Geldig vanaf', 'Not before'], ['1 november 2026', '1 November 2026']],
  [['Geldig tot', 'Not after'], ['30 januari 2027', '30 January 2027']],
  [['Sleutel', 'Key'], ['elliptische kromme P-256', 'elliptic curve P-256']],
  [['Gebruik', 'Use'], ['alleen websites, geen uitgever (CA:FALSE)', 'websites only, not an issuer (CA:FALSE)']],
];
export const CERT_BEWERINGEN: { what: Words; yes: boolean }[] = [
  { what: ['Het geldt voor www.bank.nl', 'It is valid for www.bank.nl'], yes: true },
  { what: ['Het geldt voor mijn.bank.nl', 'It is valid for mijn.bank.nl'], yes: false },
  { what: ['Het is vandaag geldig', 'It is valid today'], yes: true },
  { what: ['Het is op 1 maart 2027 nog geldig', 'It is still valid on 1 March 2027'], yes: false },
  { what: ['Het mag zelf andere certificaten ondertekenen', 'It may sign other certificates itself'], yes: false },
  { what: ['Tussen CA 7 heeft het ondertekend', 'Intermediate CA 7 signed it'], yes: true },
];
/** De keten van vertrouwen: vertrouwt je browser deze keten (yes)? */
export const KETENS: { what: Words; yes: boolean }[] = [
  { what: ['www.bank.nl, getekend door Tussen CA 7, getekend door Wortel CA uit je lijst', 'www.bank.nl, signed by Intermediate CA 7, signed by Root CA from your list'], yes: true },
  { what: ['shop.nl, getekend door Tussen CA 3, die vorige week verliep', 'shop.nl, signed by Intermediate CA 3, which expired last week'], yes: false },
  { what: ['post.nl, getekend door Wortel Zelfgemaakt, die niet in je lijst staat', 'post.nl, signed by Homemade Root, which is not on your list'], yes: false },
  { what: ['mail.nl, getekend door het websitecertificaat van blog.nl', 'mail.nl, signed by the website certificate of blog.nl'], yes: false },
  { what: ['club.nl, getekend door Tussen CA 7, getekend door Wortel CA uit je lijst', 'club.nl, signed by Intermediate CA 7, signed by Root CA from your list'], yes: true },
];
/** Een certificaat krijgen: de stappen, en de gehusselde beginvolgorde. */
export const ACME_STAPPEN: Words[] = [
  ['De server maakt een eigen sleutelpaar', 'The server makes its own key pair'],
  ['Hij stuurt een aanvraag met de openbare sleutel en de namen', 'It sends a request with the public key and the names'],
  ['De uitgever geeft een opdracht met een willekeurig woord', 'The issuer gives a challenge with a random word'],
  ['De server zet dat woord in een bestand op de website', 'The server puts that word in a file on the website'],
  ['De uitgever haalt het bestand op vanaf meerdere plekken', 'The issuer fetches the file from several places'],
  ['De uitgever ondertekent het certificaat en stuurt het terug', 'The issuer signs the certificate and sends it back'],
];
export const ACME_START = [3, 0, 5, 2, 4, 1];
/** Als het misgaat: accepteert je browser dit certificaat op 18 december 2026 (yes)? */
export const INTREK_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Geldig van 1 december tot 28 februari, de keten klopt', 'Valid from 1 December to 28 February, the chain matches'], yes: true },
  { what: ['Verlopen op 30 november', 'Expired on 30 November'], yes: false },
  { what: ['Ingetrokken, omdat de geheime sleutel lekte', 'Revoked, because the secret key leaked'], yes: false },
  { what: ['Na de stopdatum uitgegeven door een uitgever die uit de lijst is gezet', 'Issued after the cut-off date by an issuer removed from the list'], yes: false },
  { what: ['Zes dagen geldig, van 15 tot 21 december', 'Valid for six days, from 15 to 21 December'], yes: true },
  { what: ['Geldig vanaf 1 januari 2027', 'Valid from 1 January 2027'], yes: false },
];
/** Iedereen kijkt mee: past dit certificaat bij de bakkerij (yes) of is het verdacht? */
export const CT_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['2 oktober · Let’s Encrypt · bakkerij.nl, www.bakkerij.nl', '2 October · Let’s Encrypt · bakery.nl, www.bakery.nl'], yes: true },
  { what: ['30 oktober · Let’s Encrypt · bakkerij.nl, www.bakkerij.nl', '30 October · Let’s Encrypt · bakery.nl, www.bakery.nl'], yes: true },
  { what: ['14 november · Quickcert Ltd · bakkerij.nl, login.bakkerij.nl', '14 November · Quickcert Ltd · bakery.nl, login.bakery.nl'], yes: false },
  { what: ['27 november · Let’s Encrypt · bakkerij.nl, www.bakkerij.nl', '27 November · Let’s Encrypt · bakery.nl, www.bakery.nl'], yes: true },
  { what: ['3 december · Let’s Encrypt · bakkerij-nl-inloggen.com', '3 December · Let’s Encrypt · bakery-nl-login.com'], yes: false },
];
/** Van SSL naar TLS: de versies van oud naar nieuw, en de gehusselde beginvolgorde. */
export const TLS_VERSIES: Words[] = [
  ['SSL 2.0: van Netscape, met zwakke exportsleutels', 'SSL 2.0: from Netscape, with weak export keys'],
  ['SSL 3.0: opnieuw ontworpen, later gebroken door POODLE', 'SSL 3.0: redesigned, later broken by POODLE'],
  ['TLS 1.0: nieuwe naam en een open werkgroep', 'TLS 1.0: a new name and an open working group'],
  ['TLS 1.1: een kleine reparatie tegen aanvallen op blokken', 'TLS 1.1: a small repair against attacks on blocks'],
  ['TLS 1.2: AES-GCM en SHA-256, nog veel gebruikt', 'TLS 1.2: AES-GCM and SHA-256, still widely used'],
  ['TLS 1.3: vijf suites en één keer heen en terug', 'TLS 1.3: five suites and one round trip'],
];
export const TLS_START = [4, 1, 5, 0, 3, 2];
/** De handdruk van TLS 1.3: de berichten op volgorde, en de gehusselde beginvolgorde. */
export const HANDDRUK_STAPPEN: Words[] = [
  ['Browser: hallo, met sleuteldeel en de naam van de site', 'Browser: hello, with key share and the site’s name'],
  ['Website: hallo, met zijn eigen sleuteldeel', 'Website: hello, with its own key share'],
  ['Website: zijn certificaatketen, al versleuteld', 'Website: its certificate chain, already encrypted'],
  ['Website: handtekening over de hele handdruk', 'Website: signature over the whole handshake'],
  ['Website: controlegetal Finished', 'Website: check value Finished'],
  ['Browser: controlegetal Finished en meteen de eerste vraag', 'Browser: check value Finished and the first request straight away'],
];
export const HANDDRUK_START = [2, 5, 0, 4, 1, 3];
/** Elke keer een nieuwe sleutel: kan de dief met de gestolen sleutel dit opgenomen gesprek lezen (yes)? */
export const VOORWAARTS_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['2012: TLS 1.2 met RSA-sleutelafspraak', '2012: TLS 1.2 with RSA key exchange'], yes: true },
  { what: ['2016: TLS 1.2 met ECDHE', '2016: TLS 1.2 with ECDHE'], yes: false },
  { what: ['2014: TLS 1.0 met RSA-sleutelafspraak', '2014: TLS 1.0 with RSA key exchange'], yes: true },
  { what: ['2024: TLS 1.3', '2024: TLS 1.3'], yes: false },
  { what: ['2026: TLS 1.3 met X25519 en ML-KEM', '2026: TLS 1.3 with X25519 and ML-KEM'], yes: false },
];
/** Certificaten buiten de browser: de keuzes en per situatie de goede. */
export const WAARBIJ_KEUZES: Words[] = [
  ['Code ondertekenen', 'Code signing'], ['S/MIME', 'S/MIME'], ['Paspoortwortel van het land', 'Country passport root'], ['Wederzijdse TLS', 'Mutual TLS'], ['PGP', 'PGP'],
];
export const WAARBIJ_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Je telefoon controleert een nieuwe app voordat hij hem installeert.', 'Your phone checks a new app before installing it.'], goed: 0 },
  { vraag: ['Een grenspoort controleert dat niemand de foto in de chip heeft verwisseld.', 'A border gate checks nobody has swapped the photo in the chip.'], goed: 2 },
  { vraag: ['Twee servers in een datacenter laten elkaar een certificaat zien.', 'Two servers in a data centre show each other a certificate.'], goed: 3 },
  { vraag: ['Een gemeente ondertekent een e-mail met een certificaat van een uitgever.', 'A council signs an email with a certificate from an issuer.'], goed: 1 },
  { vraag: ['Je controleert zelf de sleutel van een vriendin en zet er je handtekening onder.', 'You check a friend’s key yourself and put your signature on it.'], goed: 4 },
];
/** Je eigen certificaat thuis: geeft je browser een waarschuwing (yes)? */
export const THUIS_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Je router op https://192.168.1.1, zelf ondertekend', 'Your router at https://192.168.1.1, self-signed'], yes: true },
  { what: ['nas.thuis.mijnnaam.nl met een certificaat van Let’s Encrypt', 'nas.home.myname.nl with a certificate from Let’s Encrypt'], yes: false },
  { what: ['De printer, getekend door je eigen uitgever die op deze laptop staat', 'The printer, signed by your own issuer that is on this laptop'], yes: false },
  { what: ['Dezelfde printer op de laptop van een logé zonder jouw wortel', 'The same printer on a guest’s laptop without your root'], yes: true },
  { what: ['Een slimme lamp met een certificaat dat vorig jaar verliep', 'A smart lamp with a certificate that expired last year'], yes: true },
];

export const BEV_LESSONS: PcLesson[] = [...GEHEIMSCHRIFT_LESSEN, ...SLEUTEL_LESSEN, ...CERTIFICAAT_LESSEN];
