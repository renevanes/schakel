/**
 * Pad Beveiliging (keuze Rene, 18 dec 2026): versleuteling in alle details, certificaten en het slotje, en inloggen
 * en toegang (SSO, SAML, OAuth). Eén hoofdstuk met delen (BEV_PARTS), net als Hoe apparaten werken; elk deel eindigt
 * met een mijlpaal. Elke les heeft uitleg op drie niveaus (levels: bouwer = Met vakwoorden, maker = Technisch), een
 * tekening per kaart (lesson-art-beveiliging.ts), een eigen proefje (beveiliging.ts, rekenwerk in beveiliging-core.ts)
 * en vragen. De lessen staan per deel in deze map. Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, Words } from '../pc-lessen.ts';
import { BEV_LESSEN } from '../../lessen/beveiliging/index.ts';
import { naarKijkles } from '../../lessen/les.ts';

export const BEV_CHAPTER_ID = 35;
export const BEV_CHAPTER = {
  key: String(BEV_CHAPTER_ID),
  title: ['Beveiliging', 'Security'] as Words,
  sub: ['Geheimschrift, sleutels, certificaten en inloggen', 'Secret writing, keys, certificates and logging in'] as Words,
  icon: 'shield',
};

/** De delen van het hoofdstuk, elk met een eigen mijlpaal op de padpagina (sleutel '35-1', '35-2' ...). */
export const BEV_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Geheimschrift', 'Secret writing'], sub: ['Van letters verschuiven en de Enigma tot het kladblok, toeval, DES, AES en blokken aan elkaar', 'From shifting letters and the Enigma to the notepad, chance, DES, AES and blocks in a row'], first: 'bev-geheimschrift-door-de-eeuwen' },
  { title: ['Vingerafdrukken en sleutelparen', 'Fingerprints and key pairs'], sub: ['Hashes, wachtwoorden bewaren, stempels met een sleutel, RSA, krommen, twee soorten sleutels samen en quantumcomputers', 'Hashes, storing passwords, stamps with a key, RSA, curves, two kinds of keys together and quantum computers'], first: 'bev-een-goede-vingerafdruk' },
  { title: ['Certificaten en het slotje', 'Certificates and the padlock'], sub: ['De man in het midden, certificaten van binnen, de keten van vertrouwen, een certificaat krijgen, intrekken en openbare logboeken', 'The man in the middle, certificates from the inside, the chain of trust, getting a certificate, revoking and public logs'], first: 'bev-de-man-in-het-midden' },
  { title: ['TLS en de handdruk', 'TLS and the handshake'], sub: ['Van SSL naar TLS, de handdruk stap voor stap, elke keer een nieuwe sleutel en certificaten buiten de browser', 'From SSL to TLS, the handshake step by step, a new key every time and certificates outside the browser'], first: 'bev-van-ssl-naar-tls', nr: 6 },
  { title: ['Inloggen en toegang', 'Logging in and access'], sub: ['Wie je bent en wat je mag, sessies, codes, rollen, het adresboek van een organisatie en Kerberos', 'Who you are and what you may do, sessions, codes, roles, the address book of an organisation and Kerberos'], first: 'bev-wie-ben-je-wat-mag-je' },
  { title: ['Eén keer inloggen', 'Logging in once'], sub: ['Eén keer inloggen voor alles, SAML, OAuth, inloggen met Google of Apple, webtokens en komen, wisselen en gaan', 'Single sign-on, SAML, OAuth, logging in with Google or Apple, web tokens and joining, moving and leaving'], first: 'bev-een-keer-inloggen-voor-alles', nr: 7 },
  { title: ['Schijven, wifi en tunnels', 'Disks, wifi and tunnels'], sub: ['Versleutelde schijven, de TPM, veilig opstarten, je telefoon op slot, wifi van WEP tot WPA3, wifi op het werk, VPN en WireGuard', 'Encrypted disks, the TPM, secure boot, your phone locked, wifi from WEP to WPA3, wifi at work, VPN and WireGuard'], first: 'bev-een-versleutelde-schijf' },
  { title: ['Kwaadaardige software', 'Malicious software'], sub: ['Virus, worm en trojaans paard, hoe het binnenkomt, hoe een virusscanner werkt en botnets', 'Virus, worm and trojan horse, how it gets in, how a virus scanner works and botnets'], first: 'bev-soorten-kwaadaardige-software', nr: 8 },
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

/** Wie ben je, wat mag je: de drie stappen en per handeling de goede. */
export const DRIEA_KEUZES: Words[] = [['Zeggen wie je bent', 'Saying who you are'], ['Bewijzen', 'Proving'], ['Toestaan', 'Allowing']];
export const DRIEA_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Je typt je gebruikersnaam in.', 'You type your username.'], goed: 0 },
  { vraag: ['Je legt je vinger op de lezer van je laptop.', 'You put your finger on your laptop’s reader.'], goed: 1 },
  { vraag: ['Het poortje kijkt of je pas op verdieping 3 mag komen.', 'The gate checks whether your pass may enter floor 3.'], goed: 2 },
  { vraag: ['Je tikt de code van zes cijfers uit je app in.', 'You type the six-digit code from your app.'], goed: 1 },
  { vraag: ['De app toont de knop Salarissen alleen aan HR.', 'The app only shows the Salaries button to HR.'], goed: 2 },
  { vraag: ['Je noemt je naam bij de balie van het kantoor.', 'You give your name at the office desk.'], goed: 0 },
];
/** Ingelogd blijven: komt de dief met de gestolen cookie erin (yes)? */
export const SESSIE_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Je bent nog ingelogd en de sessie loopt', 'You are still logged in and the session is running'], yes: true },
  { what: ['Je klikte op Uitloggen en de server wiste de sessie', 'You clicked Log out and the server deleted the session'], yes: false },
  { what: ['De sessie verliep na een kwartier niets doen, een uur geleden', 'The session expired after fifteen idle minutes, an hour ago'], yes: false },
  { what: ['Je sloot alleen het tabblad, zonder uit te loggen', 'You only closed the tab, without logging out'], yes: true },
  { what: ['De sessie is vastgemaakt aan een sleutel in de chip van je laptop', 'The session is bound to a key in your laptop’s chip'], yes: false },
  { what: ['Je veranderde je wachtwoord en alle andere sessies stopten', 'You changed your password and all other sessions stopped'], yes: false },
];
/** Codes die steeds veranderen: het speelgoedgeheim en de klokstanden. */
export const TOTP = { geheim: 5, tijden: [125, 150] };
export const TOTP_KEUZES = [1, 2, 3, 4, 5, 6];
/** Rollen en rechten: heeft de rol Kassa dit nodig (yes)? */
export const ROLLEN_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Betalingen aannemen', 'Take payments'], yes: true },
  { what: ['Salarissen van collega’s inzien', 'View colleagues’ salaries'], yes: false },
  { what: ['Prijzen in de kassa opzoeken', 'Look up prices in the till'], yes: true },
  { what: ['Een eigen terugbetaling boven 500 euro goedkeuren', 'Approve an own refund above 500 euros'], yes: false },
  { what: ['Het eigen rooster bekijken', 'View the own schedule'], yes: true },
  { what: ['Accounts voor nieuwe collega’s maken', 'Create accounts for new colleagues'], yes: false },
];
/** Het adresboek: vier mensen met hun groepen. */
export const ADRESBOEK: { naam: string; groepen: Words[] }[] = [
  { naam: 'Noor', groepen: [['HR', 'HR']] },
  { naam: 'Daan', groepen: [['ICT', 'IT'], ['Beheerders', 'Admins']] },
  { naam: 'Sem', groepen: [['Verkoop', 'Sales']] },
  { naam: 'Lot', groepen: [['Verkoop', 'Sales'], ['HR', 'HR']] },
];
export const ADRES_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Wie mag de servers beheren (groep Beheerders)?', 'Who may manage the servers (Admins group)?'], goed: 1 },
  { vraag: ['Wie zit zowel in Verkoop als in HR?', 'Who is in both Sales and HR?'], goed: 3 },
  { vraag: ['Wie zit alleen in Verkoop?', 'Who is only in Sales?'], goed: 2 },
  { vraag: ['Noor gaat van HR naar Verkoop. Wie kan de map Salarissen (groep HR) dan nog openen?', 'Noor moves from HR to Sales. Who can then still open the Salaries folder (HR group)?'], goed: 3 },
];
/** Kerberos: de stappen in de goede volgorde, en waarmee het proefje begint. */
export const KERBEROS_STAPPEN: Words[] = [
  ['Je logt in en je laptop vraagt het loket om een dagkaart', 'You log in and your laptop asks the office for a day pass'],
  ['Het loket stuurt de dagkaart in een doosje dat alleen jouw wachtwoord opent', 'The office sends the day pass in a box only your password opens'],
  ['Je opent een map; je laptop toont de dagkaart aan het loket', 'You open a folder; your laptop shows the day pass to the office'],
  ['Het loket geeft een dienstkaartje, op slot met de sleutel van de bestandsserver', 'The office gives a service ticket, locked with the file server’s key'],
  ['Je laptop geeft het dienstkaartje aan de bestandsserver', 'Your laptop gives the service ticket to the file server'],
  ['De bestandsserver opent het kaartje met zijn eigen sleutel en laat je binnen', 'The file server opens the ticket with its own key and lets you in'],
];
export const KERBEROS_START = [4, 2, 0, 5, 1, 3];
/** Eén keer inloggen: wie doet wat? */
export const SSO_KEUZES: Words[] = [['Jij met je browser', 'You with your browser'], ['De identiteitsleverancier', 'The identity provider'], ['Het programma', 'The program']];
export const SSO_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Wie controleert je wachtwoord?', 'Who checks your password?'], goed: 1 },
  { vraag: ['Wie zet een handtekening onder de verklaring?', 'Who signs the statement?'], goed: 1 },
  { vraag: ['Wie brengt de verklaring naar het programma?', 'Who carries the statement to the program?'], goed: 0 },
  { vraag: ['Wie controleert de handtekening met de openbare sleutel?', 'Who checks the signature with the public key?'], goed: 2 },
  { vraag: ['Wie beslist welke knoppen je in het rooster ziet?', 'Who decides which buttons you see in the schedule?'], goed: 2 },
];
/** SAML stap voor stap: de berichten in de goede volgorde, en waarmee het proefje begint. */
export const SAML_STAPPEN: Words[] = [
  ['Je opent het rooster; het ziet dat je niet ingelogd bent', 'You open the schedule; it sees you are not logged in'],
  ['Het rooster stuurt je browser met een verzoek naar de identiteitsleverancier', 'The schedule sends your browser with a request to the identity provider'],
  ['De identiteitsleverancier vraagt je wachtwoord en je tweede stap', 'The identity provider asks your password and your second step'],
  ['Hij maakt een ondertekende bewering; je browser post die naar het rooster', 'It makes a signed assertion; your browser posts it to the schedule'],
  ['Het rooster controleert handtekening, Audience en tijd', 'The schedule checks signature, Audience and time'],
  ['Het rooster maakt een eigen sessie en je bent binnen', 'The schedule creates its own session and you are inside'],
];
export const SAML_START = [5, 3, 1, 4, 0, 2];
/** Een SAML-bewering lezen: neemt het rooster hem om 10.02 uur aan (yes)? */
export const BEWERING_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Van login.werk.nl, voor het rooster, geldig tot 10.05, handtekening klopt', 'From login.work.nl, for the schedule, valid until 10:05, signature valid'], yes: true },
  { what: ['Alles klopt, maar de Audience is de salarisapp', 'Everything matches, but the Audience is the payroll app'], yes: false },
  { what: ['Alles klopt, maar NotOnOrAfter is 9.55', 'Everything matches, but NotOnOrAfter is 9:55'], yes: false },
  { what: ['Een tweede, ongetekende bewering voor de directeur naast een echte', 'A second, unsigned assertion for the director next to a real one'], yes: false },
  { what: ['Dezelfde bewering als vijf minuten geleden, met hetzelfde ID', 'The same assertion as five minutes ago, with the same ID'], yes: false },
  { what: ['Van login.werk.nl, voor het rooster, met attribuut afdeling HR', 'From login.work.nl, for the schedule, with attribute department HR'], yes: true },
];
/** OAuth: geef je de agenda-app op je horloge dit recht (yes)? */
export const OAUTH_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Je agenda lezen', 'Read your calendar'], yes: true },
  { what: ['Je mail lezen en versturen', 'Read and send your mail'], yes: false },
  { what: ['Je naam zien om je te begroeten', 'See your name to greet you'], yes: true },
  { what: ['Afspraken in je agenda verwijderen', 'Delete appointments in your calendar'], yes: false },
  { what: ['Al je contacten en hun nummers lezen', 'Read all your contacts and their numbers'], yes: false },
  { what: ['Ook bijwerken als je de app een dag niet opent', 'Also update when you do not open the app for a day'], yes: true },
];
/** SAML, OAuth of OpenID Connect: de keuzes en per situatie de goede. */
export const OIDC_KEUZES: Words[] = [['SAML', 'SAML'], ['OAuth', 'OAuth'], ['OpenID Connect', 'OpenID Connect']];
export const OIDC_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Een medewerker logt in bij een oud salarispakket dat alleen XML-beweringen kent.', 'An employee logs in to an old payroll package that only knows XML assertions.'], goed: 0 },
  { vraag: ['Een printwebsite mag je foto’s uit je cloud halen, en hoeft niet te weten wie je bent.', 'A print website may fetch your photos from your cloud, and need not know who you are.'], goed: 1 },
  { vraag: ['Een nieuwe sportapp laat je inloggen met je Google-account.', 'A new sports app lets you log in with your Google account.'], goed: 2 },
  { vraag: ['Een nachtelijk script haalt cijfers op uit een API, zonder mens erbij.', 'A nightly script fetches numbers from an API, with no person involved.'], goed: 1 },
  { vraag: ['Een webwinkel wil weten wie je bent en je e-mailadres, en logt je in.', 'A web shop wants to know who you are and your email address, and logs you in.'], goed: 2 },
];
/** Een webtoken ontleden: kop en inhoud van het voorbeeld (als JSON). */
export const JWT_KOP = { alg: 'RS256', typ: 'JWT', kid: 'werk-2026' };
export const JWT_INHOUD = { iss: 'login.werk.nl', sub: 'noor', aud: 'rooster-app', exp: 1797585300 };
/** Neemt de rooster-app dit webtoken om 10.10 uur aan (yes)? */
export const JWT_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Het voorbeeld hierboven, handtekening klopt', 'The example above, signature valid'], yes: true },
  { what: ['Kop zegt alg none, er is geen handtekening', 'Header says alg none, there is no signature'], yes: false },
  { what: ['Handtekening klopt, maar aud is de-salaris-app', 'Signature valid, but aud is payroll-app'], yes: false },
  { what: ['Handtekening klopt, maar exp was om 10.00 uur', 'Signature valid, but exp was at 10:00'], yes: false },
  { what: ['In de inhoud is sub na het ondertekenen veranderd in directeur', 'In the payload sub was changed to director after signing'], yes: false },
  { what: ['Zelfde webtoken, maar met een extra veld afdeling: HR, ondertekend', 'Same web token, but with an extra field department: HR, signed'], yes: true },
];
/** Komen, wisselen en gaan: moet dit dicht als Noor vertrekt (yes)? */
export const VERTREK_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Haar account in het adresboek', 'Her account in the address book'], yes: true },
  { what: ['Haar open sessies en verversingstokens', 'Her open sessions and refresh tokens'], yes: true },
  { what: ['Het gedeelde wachtwoord van de teamaccount', 'The shared password of the team account'], yes: true },
  { what: ['Haar mail en bestanden, bewaard voor haar opvolger', 'Her mail and files, kept for her successor'], yes: false },
  { what: ['API-sleutels die ze zelf aanmaakte', 'API keys she created herself'], yes: true },
  { what: ['De groep Verkoop', 'The Sales group'], yes: false },
];

/** De lessen zelf staan in src/lessen/beveiliging/, elk in één bestand. */
export const BEV_LESSONS: PcLesson[] = BEV_LESSEN.map(naarKijkles);

/* Deel 5: Schijven, wifi en tunnels. */
export const SCHIJF_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Geen versleuteling, laptop staat uit', 'No encryption, laptop is off'], yes: true },
  { what: ['Versleuteld, laptop staat uit', 'Encrypted, laptop is off'], yes: false },
  { what: ['Versleuteld, laptop staat aan en is niet vergrendeld', 'Encrypted, laptop is on and not locked'], yes: true },
  { what: ['Versleuteld, herstelsleutel op een briefje in de tas', 'Encrypted, recovery key on a note in the bag'], yes: true },
  { what: ['Versleuteld, herstelsleutel alleen in je online account', 'Encrypted, recovery key only in your online account'], yes: false },
  { what: ['Geen versleuteling, wel een heel sterk inlogwachtwoord', 'No encryption, but a very strong login password'], yes: true },
];
/** Speelgoed-TPM: nieuw = (oud × 31 + meting) modulo 97. */
export const TPM_RONDES: { oud: number; meting: number; wie: Words }[] = [
  { oud: 0, meting: 12, wie: ['de firmware', 'the firmware'] },
  { oud: 12, meting: 40, wie: ['de opstartlader', 'the boot loader'] },
  { oud: 12, meting: 41, wie: ['een vreemde opstartlader', 'a strange boot loader'] },
  { oud: 24, meting: 5, wie: ['de kern van het besturingssysteem', 'the operating system kernel'] },
];
export const TPM_KEUZES = [12, 24, 25, 40, 52, 70];
export const OPSTART_STAPPEN: Words[] = [
  ['Je drukt op de aan-knop en de boot ROM in de processor start', 'You press the power button and the boot ROM in the processor starts'],
  ['De boot ROM controleert de handtekening van de firmware', 'The boot ROM checks the signature of the firmware'],
  ['De firmware controleert de handtekening van de opstartlader', 'The firmware checks the signature of the boot loader'],
  ['De opstartlader vraagt de TPM om de schijfsleutel', 'The boot loader asks the TPM for the disk key'],
  ['De opstartlader controleert de kern en start hem', 'The boot loader checks the kernel and starts it'],
  ['De kern toont het inlogscherm', 'The kernel shows the login screen'],
];
export const OPSTART_START = [3, 0, 5, 2, 4, 1];
export const PIN_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Hoeveel codes heeft een pincode van 4 cijfers?', 'How many codes does a 4-digit PIN have?'], goed: 10000 },
  { vraag: ['Hoeveel codes heeft een pincode van 6 cijfers?', 'How many codes does a 6-digit PIN have?'], goed: 1000000 },
  { vraag: ['4 cijfers, 10 pogingen: de kans is 1 op hoeveel?', '4 digits, 10 tries: the chance is 1 in how many?'], goed: 1000 },
  { vraag: ['6 cijfers, 10 pogingen: de kans is 1 op hoeveel?', '6 digits, 10 tries: the chance is 1 in how many?'], goed: 100000 },
];
export const PIN_KEUZES = [1000, 10000, 100000, 1000000];
export const WIFI_TIJD: Words[] = [
  ['1999: WEP, met een startwaarde van maar 24 bits', '1999: WEP, with a starting value of only 24 bits'],
  ['2003: WPA met TKIP, een lap op WEP', '2003: WPA with TKIP, a patch on WEP'],
  ['2004: WPA2 met AES', '2004: WPA2 with AES'],
  ['2017: KRACK laat WPA2 een sleutel opnieuw gebruiken', '2017: KRACK makes WPA2 reuse a key'],
  ['2018: WPA3, raden kan alleen nog live', '2018: WPA3, guessing only works live'],
  ['2024: Wi-Fi 7 eist WPA3', '2024: Wi-Fi 7 requires WPA3'],
];
export const WIFI_START = [4, 1, 5, 0, 3, 2];
export const DOT1X_KEUZES: Words[] = [['Je laptop', 'Your laptop'], ['Het toegangspunt', 'The access point'], ['De server', 'The server']];
export const DOT1X_RONDES: { vraag: Words; goed: number }[] = [
  { vraag: ['Wie laat een certificaat of gebruikersnaam zien?', 'Who shows a certificate or user name?'], goed: 0 },
  { vraag: ['Wie laat tot het ja niets door behalve het aanmelden?', 'Who lets nothing through but the sign-in until the yes?'], goed: 1 },
  { vraag: ['Wie kijkt in het adresboek of je bestaat?', 'Who looks in the address book to see if you exist?'], goed: 2 },
  { vraag: ['Wie zegt ja of nee?', 'Who says yes or no?'], goed: 2 },
  { vraag: ['Wie controleert het certificaat van de server, tegen nepnetwerken?', 'Who checks the server certificate, against fake networks?'], goed: 0 },
];
export const VPN_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Op open wifi in een café wil je niet dat anderen meekijken', 'On open wifi in a café you do not want others to watch'], yes: true },
  { what: ['Je wilt thuis bij de gedeelde map op kantoor', 'At home you want to reach the shared folder at the office'], yes: true },
  { what: ['Je klikt op een nepbericht en tikt je wachtwoord in', 'You click a fake message and type your password'], yes: false },
  { what: ['Je provider hoeft niet te zien welke sites je bezoekt', 'Your provider need not see which sites you visit'], yes: true },
  { what: ['Je downloadt een programma met een virus erin', 'You download a program with a virus in it'], yes: false },
  { what: ['Een webwinkel waar je inlogt, mag niet weten wie je bent', 'A web shop where you log in must not know who you are'], yes: false },
];
export const WIREGUARD_RIJEN: { what: Words; yes: boolean }[] = [
  { what: ['Sleutel van A, afzender 10.0.0.2', 'Key of A, sender 10.0.0.2'], yes: true },
  { what: ['Sleutel van A, afzender 10.0.0.3', 'Key of A, sender 10.0.0.3'], yes: false },
  { what: ['Sleutel van B, afzender 10.0.0.3', 'Key of B, sender 10.0.0.3'], yes: true },
  { what: ['Onbekende sleutel, afzender 10.0.0.2', 'Unknown key, sender 10.0.0.2'], yes: false },
  { what: ['Sleutel van B, afzender 10.0.0.2', 'Key of B, sender 10.0.0.2'], yes: false },
  { what: ['Geen geldige sleutel, alleen een klop', 'No valid key, just a knock'], yes: false },
];
