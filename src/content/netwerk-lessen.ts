/**
 * Netwerk en veiligheid: hoe computers met elkaar praten, en hoe je dat veilig houdt.
 * Zes kijklessen met uitleg, een proefje op het scherm en vragen; de bouwles staat in nl-lessen-2.ts (hoofdstuk NET_CHAPTER_ID).
 * Teksten staan als [Nederlands, Engels], net als in pc-lessen.ts.
 */
import type { PcLesson, Words } from './pc-lessen';
import { SEC_LESSONS } from './beveiliging-lessen';
import { INT_LESSONS, WEB_LESSON } from './internet-lessen';
import { ALT_LESSONS } from './altijd-aan-lessen';
import { SEC_VAK_LESSONS } from './beveiliging-vak-lessen';
import { NET_VAK_LESSONS } from './netwerk-vak-lessen';
import { PRIV_LESSONS } from './privacy-lessen';
import { multi } from './kijk-vragen';

export const NET_CHAPTER_ID = 13;
export const NET_CHAPTER = { key: String(NET_CHAPTER_ID), title: ['Netwerk en veiligheid', 'Networks and security'] as Words, sub: ['Hoe computers met elkaar praten, en hoe je dat veilig houdt', 'How computers talk to each other, and how to keep that safe'] as Words, icon: 'wifi' };
/**
 * Zeven delen, elk met één mijlpaal (blauwdruk, 14 dec 2026): eerst hoe berichten reizen, dan hoe je ze veilig houdt, wat waar is en wie wat over je weet,
 * hoe je apparaten beveiligt, hoe het internet van binnen werkt, hoe een datacenter altijd aan blijft en tot slot beveiliging op Technisch niveau.
 * nr: een vaste sleutel (13-7) voor een deel dat later tussen de andere kwam, zodat hun sleutels en opgeloste denkpuzzels blijven.
 */
export const NET_PARTS: { title: Words; sub: Words; first: string; nr?: number }[] = [
  { title: ['Hoe berichten reizen', 'How messages travel'], sub: ['Bits over een draad, pakketjes, adressen en hoe een website werkt', 'Bits over a wire, packets, addresses and how a website works'], first: 'net-bits-over-een-draad' },
  { title: ['Veilig online', 'Safe online'], sub: ['Sterke wachtwoorden, versleutelen en nepberichten herkennen', 'Strong passwords, encryption and spotting fake messages'], first: 'net-wachtwoorden' },
  { title: ['Informatie en privacy', 'Information and privacy'], sub: ['Zoekmachines, bronnen en nepbeeld nakijken, wat apps over je weten en versleuteling van begin tot eind', 'Search engines, checking sources and fake images, what apps know about you and end-to-end encryption'], first: 'net-hoe-een-zoekmachine-kiest', nr: 8 },
  { title: ['Beveiligen', 'Securing'], sub: ['Aanvallen, sleutels, de poortwachter, updates en reservekopieën', 'Attacks, keys, the gatekeeper, updates and backups'], first: 'net-wat-is-een-aanval' },
  { title: ['Het internet van binnen', 'Inside the internet'], sub: ['Koper en glasvezel, zeekabels, zendmasten, bellen, satellieten en datacenters', 'Copper and fibre, sea cables, phone masts, calling, satellites and data centres'], first: 'net-koper-en-glasvezel' },
  { title: ['Altijd aan', 'Always on'], sub: ['Dubbel bewaren, uitvallen en overnemen, verdelen en kopieën dichtbij', 'Storing twice, failing and taking over, spreading out and copies close by'], first: 'net-dubbel-bewaren' },
  { title: ['Onder de motorkap', 'Under the hood'], sub: ['Op Technisch niveau: wat een chip verraadt, sleutels afspreken en aanvallen herkennen', 'At Technical level: what a chip gives away, agreeing keys and spotting attacks'], first: 'net-vak-wat-een-chip-verraadt' },
  { title: ['Vakroute: protocollen en routering', 'Specialist route: protocols and routing'], sub: ['Op Technisch niveau: lagen, blokken adressen, de kortste weg en hoe TCP niets kwijtraakt', 'At Technical level: layers, blocks of addresses, the shortest route and how TCP loses nothing'], first: 'net-vak-pakket-in-lagen' },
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

export const NET_LESSONS: PcLesson[] = [
  {
    slug: 'net-bits-over-een-draad',
    title: ['Bits over één draad', 'Bits over one wire'],
    goal: ['Ontdek hoe een letter als een rijtje bits over één draad gaat, na elkaar.', 'Discover how a letter travels over one wire as a row of bits, one after another.'],
    learn: ['Een netwerk stuurt bits na elkaar, in een vast ritme.', 'A network sends bits one after another, at a fixed rhythm.'],
    bouw: 'het-berichtje-over-de-draad',
    cards: [
      { h: ['Acht draden is te veel', 'Eight wires is too many'], p: ['Binnen in een computer gaan getallen vaak over acht of meer draadjes tegelijk. Naar de buren of naar de andere kant van de wereld kan dat niet: daar heb je maar één draad, één glasvezel of één radiogolf.', 'Inside a computer numbers often travel over eight or more wires at once. To the neighbours or the other side of the world that does not work: there you have just one wire, one fibre or one radio wave.'] },
      { h: ['Na elkaar', 'One after another'], p: ['Dus stuur je de bits na elkaar: aan is 1, uit is 0. Zender en ontvanger spreken een ritme af, zoals jouw tikker. Bij elke tik leest de ontvanger één bit.', 'So you send the bits one after another: on is 1, off is 0. Sender and receiver agree a rhythm, like your ticker. At every tick the receiver reads one bit.'] },
      { h: ['Heel snel', 'Very fast'], p: ['Thuis-wifi stuurt honderden miljoenen bits per seconde. Een glasvezel stuurt er nog veel meer. Het idee blijft hetzelfde: bits na elkaar.', 'Home wifi does hundreds of millions of bits per second. A fibre far more. The idea stays the same: bits one after another.'] },
    ],
    widget: { w: 'serieel', h: ['Proefje: lees de draad', 'Try it: read the wire'], p: ['Hieronder zie je wat er over de draad ging: acht tikken, hoog is 1 en laag is 0. Zet de acht bits goed en zie welke letter het is.', 'Below you see what went over the wire: eight ticks, high is 1 and low is 0. Set the eight bits and see which letter it is.'], goal: ['Lees alle drie de letters van het bericht.', 'Read all three letters of the message.'] },
    quiz: [
      { q: ['Waarom gaan bits over een netwerk na elkaar?', 'Why do bits travel one after another over a network?'], opts: [['Er is maar één draad of golf', 'There is only one wire or wave'], ['Zo is het veiliger', 'It is safer'], ['Computers kunnen niet tellen', 'Computers cannot count'], ["Een ontvanger kan maar één getal per dag onthouden","A receiver can only remember one number per day"]], a: 0, why: ['Acht draden naar elke computer op aarde is onmogelijk.', 'Eight wires to every computer on earth is impossible.'] },
      { q: ['Wat moeten zender en ontvanger afspreken?', 'What must sender and receiver agree on?'], opts: [['Het ritme: hoe snel de bits komen', 'The rhythm: how fast the bits come'], ['De kleur van de draad', 'The colour of the wire'], ['Niets', 'Nothing'], ["Welk scherm het laatst is gebruikt","Which screen was used most recently"]], a: 0, why: ['Anders leest de ontvanger een bit te vroeg of te laat.', 'Otherwise the receiver reads a bit too early or too late.'] },
      { q: ['De letter A is 65. Hoeveel bits gaan er over de draad?', 'The letter A is 65. How many bits go over the wire?'], opts: [['8', '8'], ['65', '65'], ['1', '1'], ["7","7"]], a: 0, why: ['Elk getal tot 255 past in 8 bits.', 'Every number up to 255 fits in 8 bits.'] },
    ],
  },
  {
    slug: 'net-pakketjes',
    title: ['Pakketjes', 'Packets'],
    goal: ['Zie hoe een bericht in pakketjes uit elkaar gaat en aan de andere kant weer in elkaar wordt gezet.', 'See how a message is split into packets and put back together at the other end.'],
    learn: ['Elk pakketje heeft een nummer, zodat de ontvanger de volgorde weet.', 'Every packet has a number, so the receiver knows the order.'],
    cards: [
      { h: ['In stukjes', 'In pieces'], p: ['Een bericht of foto gaat niet in één keer over internet. Hij wordt in kleine pakketjes geknipt. Elk pakketje krijgt een adres en een volgnummer.', 'A message or photo does not cross the internet in one go. It is cut into small packets. Every packet gets an address and a sequence number.'] },
      { h: ['Elk zijn eigen weg', 'Each its own way'], p: ['De pakketjes kunnen verschillende wegen nemen en in een andere volgorde aankomen. De ontvanger zet ze op volgnummer weer goed.', 'The packets can take different routes and arrive in a different order. The receiver puts them back in order by number.'] },
      { h: ['Kwijt? Opnieuw', 'Lost? Again'], p: ['Mist er een nummer, dan vraagt de ontvanger dat pakketje opnieuw. Daarom komt een foto altijd heel aan, ook als er onderweg iets misgaat.', 'If a number is missing, the receiver asks for that packet again. That is why a photo always arrives whole, even if something goes wrong on the way.'] },
    ],
    widget: { w: 'pakketjes', h: ['Proefje: zet het bericht in elkaar', 'Try it: put the message together'], p: ['De pakketjes kwamen door elkaar binnen. Schuif ze op volgnummer.', 'The packets arrived jumbled. Move them into number order.'], goal: ['Maak het bericht weer leesbaar.', 'Make the message readable again.'] },
    quiz: [
      { q: ['Waarom heeft elk pakketje een volgnummer?', 'Why does every packet have a sequence number?'], opts: [['Zodat de ontvanger de volgorde weet', 'So the receiver knows the order'], ['Om ze te tellen voor de rekening', 'To count them for the bill'], ['Dat heeft het niet', 'It does not'], ["Zodat de router zonder adres de bestemming kan raden","So the router can guess the destination without an address"]], a: 0, why: ['Pakketjes kunnen in een andere volgorde aankomen.', 'Packets can arrive in a different order.'] },
      { q: ['Er mist één pakketje. Wat gebeurt er?', 'One packet is missing. What happens?'], opts: [['De ontvanger vraagt het opnieuw', 'The receiver asks for it again'], ['De hele foto is weg', 'The whole photo is gone'], ['Er komt een gat in de foto', 'A hole appears in the photo'], ["Alleen de router kiest een ander nummer voor het pakketje","Only the router changes the packet's number"]], a: 0, why: ['Aan het ontbrekende nummer ziet de ontvanger wat er mist.', 'From the missing number the receiver sees what is missing.'] },
      multi(['Wat staat er op elk pakketje, naast een stukje van het bericht?', 'What is on every packet, next to a piece of the message?'], [['Een adres', 'An address'], ['Een volgnummer', 'A sequence number'], ['De weg die het moet nemen', 'The route it has to take'], ['Het wachtwoord van de zender', 'The sender’s password']], [0, 1], ['Met het adres weten de routers waarheen, met het volgnummer zet de ontvanger alles weer op volgorde. De weg staat er niet op: elk pakketje kan onderweg een andere weg nemen.', 'With the address the routers know where to go, and with the sequence number the receiver puts everything back in order. The route is not on it: each packet can take a different route on the way.']),
    ],
  },
  {
    slug: 'net-adressen',
    title: ['Adressen en de router', 'Addresses and the router'],
    goal: ['Ontdek hoe een pakketje bij het goede apparaat komt, thuis en op internet.', 'Discover how a packet reaches the right device, at home and on the internet.'],
    learn: ['Elk apparaat heeft een adres; de router stuurt alles wat niet thuis is naar internet.', 'Every device has an address; the router sends everything that is not at home to the internet.'],
    cards: [
      { h: ['Een IP-adres', 'An IP address'], p: ['Elk apparaat in een netwerk heeft een adres, zoals 192.168.1.23. Dat heet een IP-adres. Thuis beginnen ze vaak met 192.168.', 'Every device on a network has an address, like 192.168.1.23. It is called an IP address. At home they often start with 192.168.'] },
      { h: ['De router', 'The router'], p: ['Het kastje van je internet is de router. Hij kent de adressen in huis. Een pakketje voor een adres in huis stuurt hij naar dat apparaat; al het andere gaat naar internet.', 'Your internet box is the router. It knows the addresses in the house. It sends a packet for a home address to that device; everything else goes to the internet.'] },
      { h: ['Namen in plaats van nummers', 'Names instead of numbers'], p: ['Websites hebben ook een adres, maar dat onthoudt niemand. Daarom typ je een naam, zoals schakel.nl. Een soort telefoonboek op internet (DNS) zoekt het nummer erbij.', 'Websites have an address too, but nobody remembers it. So you type a name, like schakel.nl. A kind of phone book on the internet (DNS) looks up the number.'] },
    ],
    widget: { w: 'router', h: ['Proefje: jij bent de router', 'Try it: you are the router'], p: ['Vier pakketjes komen binnen. Kies bij elk het apparaat waar het heen moet.', 'Four packets come in. For each, choose the device it must go to.'], goal: ['Stuur alle vier de pakketjes goed.', 'Route all four packets correctly.'] },
    quiz: [
      { q: ['Een pakketje is voor een adres dat niet in huis is. Waar stuurt de router het heen?', 'A packet is for an address outside the house. Where does the router send it?'], opts: [['Naar internet', 'To the internet'], ['Naar de printer', 'To the printer'], ['Nergens', 'Nowhere'], ["Terug naar de zender in huis","Back to the sender in the house"]], a: 0, why: ['Alles wat niet thuis is, gaat naar buiten.', 'Everything not at home goes out.'] },
      { q: ['Wat doet DNS?', 'What does DNS do?'], opts: [['Het zoekt het nummer bij een naam', 'It looks up the number for a name'], ['Het versleutelt je wachtwoord', 'It encrypts your password'], ['Het maakt wifi sneller', 'It makes wifi faster'], ["Het deelt bestanden op in pakketjes","It divides files into packets"]], a: 0, why: ['Mensen onthouden namen, computers gebruiken nummers.', 'People remember names, computers use numbers.'] },
      { q: ['Hoe lijkt een IP-adres op je geheugenchip?', 'How is an IP address like your memory chip?'], opts: [['Allebei zijn het nummers die een plek aanwijzen', 'Both are numbers that point to a place'], ['Allebei onthouden ze getallen', 'Both remember numbers'], ['Ze lijken er niet op', 'They are not alike'], ["Allebei vertellen ze wat er in een ontvangen bericht staat","They both tell you what is inside a received message"]], a: 0, why: ['Een adres wijst aan waar iets heen moet.', 'An address points to where something must go.'] },
    ],
  },
  WEB_LESSON,
  {
    slug: 'net-wachtwoorden',
    title: ['Sterke wachtwoorden', 'Strong passwords'],
    goal: ['Reken uit hoe lang een computer nodig heeft om je wachtwoord te raden.', 'Work out how long a computer needs to guess your password.'],
    learn: ['Een lang wachtwoord is veel sterker dan een ingewikkeld kort wachtwoord.', 'A long password is far stronger than a complicated short one.'],
    cards: [
      { h: ['Raden met kracht', 'Guessing by force'], p: ['Een aanvaller laat een computer gewoon alle wachtwoorden proberen. Een snelle computer probeert er tien miljard per seconde.', 'An attacker simply lets a computer try every password. A fast computer tries ten billion a second.'] },
      { h: ['Lengte wint', 'Length wins'], p: ['Elke letter extra vermenigvuldigt het aantal mogelijkheden. Vier gewone woorden achter elkaar is daarom sterker dan een kort woord met een uitroepteken.', 'Every extra letter multiplies the number of possibilities. Four ordinary words in a row is therefore stronger than a short word with an exclamation mark.'] },
      { h: ['Overal een ander', 'A different one everywhere'], p: ['Lekt één website je wachtwoord, dan proberen oplichters het overal. Gebruik dus overal een ander wachtwoord, met een wachtwoordbeheerder, en zet waar het kan een tweede stap aan, zoals een code op je telefoon.', 'If one website leaks your password, crooks try it everywhere. So use a different one everywhere, with a password manager, and switch on a second step where you can, like a code on your phone.'] },
    ],
    widget: { w: 'wachtwoord', h: ['Proefje: hoe lang duurt raden?', 'Try it: how long does guessing take?'], p: ['Typ een verzonnen wachtwoord, niet je echte. Schakel rekent uit hoe lang een computer met tien miljard pogingen per seconde erover doet. Er gaat niets het internet op.', 'Type a made-up password, not your real one. Schakel works out how long a computer with ten billion tries a second needs. Nothing goes onto the internet.'], goal: ['Maak een wachtwoord dat langer dan duizend jaar duurt om te raden.', 'Make a password that takes more than a thousand years to guess.'] },
    quiz: [
      { q: ['Wat maakt een wachtwoord het moeilijkst te raden?', 'What makes a password hardest to guess?'], opts: [['Lengte: elke letter extra vermenigvuldigt het aantal', 'Length: every extra letter multiplies the possibilities'], ['Een uitroepteken, want dat probeert een computer als laatste', 'An exclamation mark, as a computer tries that one last'], ['Een hoofdletter vooraan, want daar let een computer niet op', 'A capital letter at the start, which a computer skips'], ['Een getal achteraan, zoals het jaar waarin je bent geboren', 'A number at the end, such as the year you were born']], a: 0, why: ['Lengte telt het zwaarst: vier gewone woorden achter elkaar is sterker dan een kort woord met een uitroepteken.', 'Length counts most: four ordinary words in a row is stronger than a short word with an exclamation mark.'] },
      { q: ['Waarom gebruik je overal een ander wachtwoord?', 'Why use a different password everywhere?'], opts: [['Lekt er één, dan zijn de rest nog veilig', 'If one leaks, the rest are still safe'], ['Dat is makkelijker te onthouden', 'It is easier to remember'], ['Websites eisen dat', 'Websites require it'], ["Dan hoeft de site geen tweede inlogstap meer te vragen","Then a website no longer needs to ask for a second sign-in step"]], a: 0, why: ['Oplichters proberen een gelekt wachtwoord overal.', 'Crooks try a leaked password everywhere.'] },
      { q: ['Wat is een tweede stap bij inloggen?', 'What is a second step when logging in?'], opts: [['Een extra code, bijvoorbeeld op je telefoon', 'An extra code, for example on your phone'], ['Twee keer je wachtwoord typen', 'Typing your password twice'], ['Een tweede computer', 'A second computer'], ["Na een fout het wachtwoord nog eens intypen","Typing the password again after a mistake"]], a: 0, why: ['Zonder je telefoon heeft een oplichter niets aan je wachtwoord.', 'Without your phone a crook gains nothing from your password.'] },
    ],
  },
  {
    slug: 'net-versleutelen',
    title: ['Versleutelen', 'Encryption'],
    goal: ['Kraak een geheim bericht, en zie waarom echte versleuteling niet te kraken is.', 'Crack a secret message, and see why real encryption cannot be cracked.'],
    learn: ['Versleutelen maakt een bericht onleesbaar voor iedereen zonder de sleutel.', 'Encryption makes a message unreadable for everyone without the key.'],
    cards: [
      { h: ['Letters verschuiven', 'Shifting letters'], p: ['Een heel oude geheimtaal: schuif elke letter een paar plekken op. Met 3 wordt A een D. De sleutel is het getal 3. Wie hem kent, schuift terug.', 'A very old secret code: shift every letter a few places. With 3, A becomes D. The key is the number 3. Whoever knows it shifts back.'] },
      { h: ['Te makkelijk', 'Too easy'], p: ['Er zijn maar 25 sleutels. Een computer probeert ze in een oogwenk allemaal. Echte versleuteling gebruikt een sleutel van 256 bits: een getal van 78 cijfers aan mogelijkheden. Alle computers op aarde samen kunnen die nooit allemaal proberen.', 'There are only 25 keys. A computer tries them all in a blink. Real encryption uses a 256-bit key: a number of possibilities with 78 digits. All the computers on earth together could never try them all.'] },
      { h: ['Het slotje', 'The padlock'], p: ['Staat er een slotje bij het webadres (https), dan is alles tussen jou en de website versleuteld. Onderweg kan niemand meelezen. Het zegt niets over of de website zelf te vertrouwen is.', 'If there is a padlock by the web address (https), everything between you and the website is encrypted. Nobody can read along on the way. It says nothing about whether the website itself can be trusted.'] },
    ],
    widget: { w: 'geheim', h: ['Proefje: kraak de geheimtaal', 'Try it: crack the secret code'], p: ['Dit bericht is versleuteld door letters te verschuiven. Probeer sleutels tot je een woord leest.', 'This message was encrypted by shifting letters. Try keys until you read a word.'], goal: ['Vind de sleutel en lees het geheime woord.', 'Find the key and read the secret word.'] },
    quiz: [
      { q: ['Waarom is letters verschuiven geen goede versleuteling?', 'Why is shifting letters not good encryption?'], opts: [['Er zijn maar 25 sleutels om te proberen', 'There are only 25 keys to try'], ['Het is te langzaam', 'It is too slow'], ['Je kunt het niet terugdraaien', 'You cannot undo it'], ["Elke letter krijgt een heel eigen, geheim alfabet","Every letter gets its own secret alphabet"]], a: 0, why: ['Een computer probeert 25 sleutels in een oogwenk.', 'A computer tries 25 keys in a blink.'] },
      { q: ['Wat betekent het slotje bij een webadres?', 'What does the padlock by a web address mean?'], opts: [['Niemand kan onderweg meelezen', 'Nobody can read along on the way'], ['De website is betrouwbaar', 'The website is trustworthy'], ['Je hebt een sterk wachtwoord', 'You have a strong password'], ["De site kan nooit een verkeerd adres hebben","The site can never have the wrong address"]], a: 0, why: ['Ook een nepwebsite kan een slotje hebben.', 'A fake website can have a padlock too.'] },
      { q: ['Hoeveel bits heeft een sleutel van echte versleuteling vaak?', 'How many bits does a real encryption key often have?'], opts: [['256 bits', '256 bits'], ['3 bits', '3 bits'], ['8 bits', '8 bits'], ['25 bits', '25 bits']], a: 0, why: ['Zoveel mogelijkheden kan geen computer ooit allemaal proberen.', 'No computer can ever try that many possibilities.'] },
    ],
  },
  {
    slug: 'net-echt-of-nep',
    title: ['Echt of nep?', 'Real or fake?'],
    goal: ['Herken oplichting in berichten, voordat je klikt.', 'Recognise scams in messages, before you click.'],
    learn: ['Heeft een bericht haast en vraagt het om geld of gegevens, dan is het bijna altijd nep.', 'If a message is in a hurry and asks for money or details, it is almost always fake.'],
    cards: [
      { h: ['De slimste aanval', 'The smartest attack'], p: ['De meeste inbraken gaan niet via de computer, maar via de mens. Een nepbericht (phishing) probeert je zelf je wachtwoord of geld te laten geven.', 'Most break-ins do not go through the computer, but through the person. A fake message (phishing) tries to make you hand over your password or money yourself.'] },
      { h: ['De kenmerken', 'The signs'], p: ['Haast (“binnen 1 uur”), geld, een link naar een inlogpagina, een nieuw nummer van een bekende, of iets wat te mooi is om waar te zijn. Een echte bank vraagt nooit om je pincode.', 'Hurry (“within 1 hour”), money, a link to a login page, a new number from someone you know, or something too good to be true. A real bank never asks for your PIN.'] },
      { h: ['Wat je doet', 'What you do'], p: ['Twijfel je? Klik niet. Ga zelf naar de app of website, of bel de persoon op het nummer dat je al had. Even wachten kost niets.', 'In doubt? Do not click. Go to the app or website yourself, or call the person on the number you already had. Waiting a moment costs nothing.'] },
    ],
    widget: { w: 'nep', h: ['Proefje: echt of nep?', 'Try it: real or fake?'], p: ['Kies bij elk bericht of je het vertrouwt.', 'For each message, choose whether you trust it.'], goal: ['Beoordeel alle zes berichten goed.', 'Judge all six messages correctly.'] },
    quiz: [
      { q: ['Je bank mailt: “Controleer je pincode via deze link.” Wat doe je?', 'Your bank emails: “Check your PIN via this link.” What do you do?'], opts: [['Niet klikken: een bank vraagt nooit om je pincode', 'Do not click: a bank never asks for your PIN'], ['Snel invullen, anders wordt je rekening geblokkeerd', 'Fill it in quickly, or your account is blocked'], ['Doorsturen naar vrienden', 'Forward it to friends'], ["In de link kijken of het logo van de bank erop staat","Open the link to check for the bank’s logo"]], a: 0, why: ['Een link en een vraag om je pincode: twee kenmerken van nep.', 'A link and a request for your PIN: two signs of fake.'] },
      { q: ['“Hoi mam, nieuw nummer!” en dan een betaalverzoek. Wat doe je?', '“Hi mum, new number!” and then a payment request. What do you do?'], opts: [['Bellen op het oude nummer', 'Call the old number'], ['Meteen betalen', 'Pay straight away'], ['Het nieuwe nummer opslaan', 'Save the new number'], ["Een betrouwbaar nummer pas opzoeken als je al betaald hebt","Look up a trusted number only after you have paid"]], a: 0, why: ['Zo check je of het echt je kind is.', 'That way you check it is really your child.'] },
      multi(['Welke kenmerken wijzen op een nepbericht?', 'Which signs point to a fake message?'], [['Haast, zoals: regel het binnen 1 uur', 'Hurry, such as: sort it out within 1 hour'], ['Een link naar een inlogpagina', 'A link to a login page'], ['Een nieuw nummer van een bekende die geld vraagt', 'A new number of someone you know, asking for money'], ['Een verjaardagsgroet van een nummer dat je al had', 'A birthday greeting from a number you already had'], ['Een herinnering van je tandarts, zonder link of vraag', 'A reminder from your dentist, with no link or request']], [0, 1, 2], ['Haast, een inloglink en een nieuw nummer dat om geld vraagt zijn de bekende trucs: ze spelen in op haast en vertrouwen. Een groet of herinnering die niets van je vraagt, is meestal gewoon echt.', 'Hurry, a login link and a new number asking for money are the well-known tricks: they play on hurry and trust. A greeting or reminder that asks nothing of you is usually just real.']),
    ],
  },
  ...PRIV_LESSONS,
  ...SEC_LESSONS,
  ...INT_LESSONS,
  ...ALT_LESSONS,
  ...SEC_VAK_LESSONS,
  ...NET_VAK_LESSONS,
];
