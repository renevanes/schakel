/**
 * Verdieping op alledaags vertrouwen en moderne software:
 * - net-inloggen-zonder-wachtwoord (passkeys en biometrie, in Netwerk en veiligheid)
 * - net-digitaal-bewijzen (digitale handtekening en paspoortchip, in Netwerk en veiligheid)
 * - prog-code-van-anderen (open source, bibliotheken en ketenveiligheid, in Hoe software werkt)
 * Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, PcQuestion, Words } from './pc-lessen';
import { multi } from './kijk-vragen';

const q = (qq: Words, opts: Words[], why: Words): PcQuestion => ({ q: qq, opts, a: 0, why });
type Card = PcLesson['cards'][number];
const card = (h: Words, p: Words, bouwer: Words, maker: Words): Card => ({ h, p, levels: { bouwer, maker } });

/** Proefje passkey: houdt een passkey deze aanval tegen? */
export const PASSKEY_SITUATIES: { what: Words; veilig: boolean }[] = [
  { what: ['Een nepsite met een bijna echt webadres vraagt je om in te loggen', 'A fake site with an almost real web address asks you to sign in'], veilig: true },
  { what: ['De databank met inloggegevens van een webwinkel wordt gestolen', 'A web shop’s database of login details is stolen'], veilig: true },
  { what: ['Iemand kijkt over je schouder mee terwijl je met je gezicht ontgrendelt', 'Someone looks over your shoulder while you unlock with your face'], veilig: true },
  { what: ['Je geeft iemand zelf je ontgrendelde telefoon met je schermcode erbij', 'You hand someone your unlocked phone together with your screen code'], veilig: false },
  { what: ['Je keurt op je telefoon een vreemde inlogvraag goed zonder te lezen van welke site die komt', 'You approve a strange login prompt on your phone without reading which site it is from'], veilig: false },
];

/** Proefje digitaal ondertekenen: klopt het digitale bewijs of is er geknoeid? */
export const BEWIJS_CASES: { what: Words; echt: boolean }[] = [
  { what: ['De vingerafdruk van het bestand klopt en de handtekening past bij de open sleutel van de afzender', 'The file’s fingerprint matches and the signature fits the sender’s open key'], echt: true },
  { what: ['Eén bedrag in het contract is later aangepast, waardoor de nieuwe vingerafdruk afwijkt', 'One amount in the contract was changed later, so the new fingerprint differs'], echt: false },
  { what: ['De chip in een paspoort beantwoordt een eenmalige vraag met zijn geheime sleutel', 'The chip in a passport answers a one-time challenge with its secret key'], echt: true },
  { what: ['Een bestand heeft wel een plaatje van een handtekening, maar geen controleerbare sleutel', 'A file has a picture of a signature, yet no checkable key'], echt: false },
  { what: ['De bank-app controleert de digitale handtekening van een betaalopdracht met de sleutel op jouw toestel', 'The banking app checks the digital signature of a payment order with the key on your device'], echt: true },
];

/** Proefje bouwen op code van anderen: helpt deze gewoonte om software veilig te houden? */
export const KETEN_STAPPEN: { what: Words; helpt: boolean }[] = [
  { what: ['Bijhouden welke bibliotheken en versies je app gebruikt', 'Keeping track of which libraries and versions your app uses'], helpt: true },
  { what: ['Beveiligingsupdates van gebruikte bouwstenen snel installeren', 'Installing security updates for used building blocks quickly'], helpt: true },
  { what: ['Een onbekend pakketje met een tikfout in de naam blind toevoegen', 'Blindly adding an unknown package with a typo in its name'], helpt: false },
  { what: ['Oude bouwstenen jarenlang laten staan omdat alles nog lijkt te werken', 'Leaving old building blocks untouched for years because everything still seems to work'], helpt: false },
  { what: ['Liever één kleine, goed onderhouden bibliotheek kiezen dan tien onbekende', 'Preferring one small, well-maintained library over ten unknown ones'], helpt: true },
];

export const VERTROUWEN_NET_LESSONS: PcLesson[] = [
  {
    slug: 'net-inloggen-zonder-wachtwoord',
    title: ['Inloggen zonder wachtwoord', 'Signing in without a password'],
    goal: ['Ontdek hoe een passkey en biometrie werken, en waarom een nepsite er niets aan heeft.', 'Discover how a passkey and biometrics work, and why a fake site gets nothing from them.'],
    learn: ['Een passkey gebruikt een sleutelpaar op je eigen toestel; je vingerafdruk of gezicht ontgrendelt die sleutel alleen voor het echte webadres.', 'A passkey uses a key pair on your own device; your fingerprint or face unlocks that key only for the real web address.'],
    cards: [
      card(
        ['Waarom wachtwoorden zwak blijven', 'Why passwords stay weak'],
        ['Zelfs een sterk wachtwoord heeft één groot zwak punt: jij moet het intypen op een website. Kom je per ongeluk op een nepsite terecht die er precies zo uitziet als je bank, dan geef je het wachtwoord toch weg. En als een website wordt gehackt, kan de hele lijst wachtwoorden uitlekken.', 'Even a strong password has one big weak spot: you have to type it into a website. If you land on a fake site that looks just like your bank, you hand the password over anyway. And if a website is hacked, the whole list of passwords can leak.'],
        ['Wachtwoorden zijn gedeelde geheimen: zowel jij als de server kennen het (of de vingerafdruk ervan). Bij phishing stuurt een nepsite jouw ingetypte wachtwoord en zelfs een eenmalige code direct door naar de echte site.', 'Passwords are shared secrets: both you and the server know it (or its fingerprint). In phishing, a fake site forwards your typed password and even a one-time code straight to the real site.'],
        ['Daarom zochten beveiligers naar een manier waarop er nooit een geheim over de lijn gaat en waarbij de browser zelf controleert of het webadres echt klopt. Dat werd de passkey (toegangssleutel).', 'That is why security engineers looked for a way where no secret ever crosses the wire and the browser itself verifies that the web address is genuine. That became the passkey.'],
      ),
      card(
        ['Een sleutelpaar op je eigen toestel', 'A key pair on your own device'],
        ['Maak je een passkey aan voor een site, dan maakt je telefoon of computer een sleutelpaar: een open sleutel en een geheime sleutel. De open sleutel gaat naar de website. De geheime sleutel verlaat je toestel nooit. Bij het inloggen stuurt de site een willekeurig getal, jouw toestel tekent het met de geheime sleutel, en de site controleert dat met de open sleutel.', 'When you make a passkey for a site, your phone or computer creates a key pair: an open key and a secret key. The open key goes to the website. The secret key never leaves your device. When signing in, the site sends a random number, your device signs it with the secret key, and the site checks it with the open key.'],
        ['Omdat de website alleen jouw open sleutel bewaart, heeft een inbreker bij een datalek van die site niets om mee in te loggen. Elke site krijgt bovendien een eigen uniek sleutelpaar.', 'Because the website keeps only your open key, an intruder who steals its database gets nothing to sign in with. Every site also gets its own unique key pair.'],
        ['Die open webstandaard voor inlogsleutels werkt op telefoons, laptops en losse beveiligingssleutels. De eenmalige uitdaging van de server is elke keer nieuw, zodat een afgeluisterd antwoord niet opnieuw te gebruiken is.', 'That open web standard for sign-in keys works on phones, laptops and standalone security keys. The server’s one-time challenge is fresh every time, so an overheard reply cannot be reused.'],
      ),
      card(
        ['Wat je gezicht of vinger echt doet', 'What your face or finger really does'],
        ['Vaak tik je bij het inloggen met je vinger op de sensor of kijk je in de camera. Dat heet biometrie: herkennen aan iets van je eigen lichaam. Veel mensen denken dat hun vingerafdruk naar de website gaat, maar dat gebeurt niet. Je vinger of gezicht ontgrendelt alleen de geheime sleutel binnenin je eigen telefoon.', 'Often when signing in you touch the sensor with your finger or look at the camera. That is called biometrics: recognising you by part of your own body. Many people think their fingerprint is sent to the website, yet that does not happen. Your finger or face only unlocks the secret key inside your own phone.'],
        ['Een apart beveiligd stukje chip in je telefoon bewaart de kenmerken van je vinger of gezicht én de geheime sleutel. De website krijgt alleen een getekend bewijs dat de sleutel op het echte toestel is gebruikt.', 'A separate secured piece of chip in your phone keeps the features of your finger or face and the secret key. The website receives only a signed proof that the key on the real device was used.'],
        ['Die aparte beveiligingschip houdt sleutels afgeschermd van de rest van het geheugen. Zelfs als een kwaadaardige app toegang krijgt tot gewone bestanden op het toestel, kan hij de geheime sleutel niet uit die beveiligde chip lezen.', 'That separate security chip keeps keys isolated from the rest of memory. Even if a malicious app gains access to ordinary files on the device, it cannot read the secret key out of that secured chip.'],
      ),
      card(
        ['Waarom nepsites vastlopen', 'Why fake sites hit a wall'],
        ['Elke passkey hoort vast bij één echt webadres, zoals mijnbank.nl. Kom je op een slimme nepsite zoals mijnbank-veilig.nl, dan herkent je browser dat het adres anders is en weigert hij de sleutel te gebruiken. Zelfs als jij de truc niet doorhad, houdt je toestel je tegen.', 'Every passkey is tied tightly to one real web address, such as mybank.example. If you land on a clever fake site like mybank-safe.example, your browser sees the address differs and refuses to use the key. Even when you did not spot the trick, your device stops you.'],
        ['De browser vergelijkt het echte domein (de herkomst) voordat hij de handtekening maakt. Alleen bij een exacte overeenkomst stuurt hij het bewijs. Raak je je telefoon kwijt, dan heb je een reservekopie in je kluis of een tweede toestel nodig.', 'The browser checks the real domain (the origin) before creating the signature. Only on an exact match does it send the proof. If you lose your phone, you need a backup in your vault or a second device.'],
        ['Omdat domeinbinding cryptografisch in het getekende bericht staat, werkt een tussenpersoon (phishing-proxy) niet. Wel blijft goede beveiliging van het herstelproces belangrijk, zodat een aanvaller je account niet via een vergeten-wachtwoordroute kan overnemen.', 'Because domain binding is cryptographically baked into the signed message, a middleman phishing proxy fails. Securing the recovery route still matters, so an attacker cannot take over your account via a forgotten-password path.'],
      ),
    ],
    widget: {
      w: 'passkey',
      h: ['Proefje: houdt een passkey dit tegen?', 'Try it: does a passkey stop this?'],
      p: ['Kies bij elke situatie of een passkey je beschermt of dat je nog steeds zelf moet opletten.', 'For each situation choose whether a passkey protects you or you still have to watch out yourself.'],
      goal: ['Beoordeel alle vijf situaties goed.', 'Judge all five situations correctly.'],
    },
    quiz: [
      q(
        ['Waar gaat je vingerafdruk heen als je met een passkey inlogt op een website?', 'Where does your fingerprint go when you sign in to a website with a passkey?'],
        [
          ['Nergens heen: hij ontgrendelt alleen de sleutel op je eigen toestel', 'Nowhere: it only unlocks the key on your own device'],
          ['Versleuteld naar de website, die hem vergelijkt met haar lijst', 'Encrypted to the website, which compares it with its list'],
          ['Naar de maker van de browser om je account te controleren', 'To the browser maker in order to check your account'],
          ['Naar alle websites waar je ooit een account hebt aangemaakt', 'To every website where you have ever created an account'],
        ],
        ['Biometrie blijft lokaal op je apparaat en geeft alleen toestemming om de geheime sleutel te gebruiken.', 'Biometrics stay locally on your device and only grant permission to use the secret key.'],
      ),
      q(
        ['Waarom werkt een passkey niet op een nepsite die sprekend lijkt op je bank?', 'Why does a passkey fail on a fake site that looks just like your bank?'],
        [
          ['De browser ziet dat het webadres anders is en gebruikt de sleutel niet', 'The browser sees the web address differs and will not use the key'],
          ['Een nepsite kan nooit een slotje in de adresbalk laten zien', 'A fake site can never display a padlock in the address bar'],
          ['Een passkey werkt alleen als je op je eigen thuiswifi zit', 'A passkey works only when you are on your own home wifi'],
          ['De bank blokkeert automatisch elke nieuwe website op internet', 'The bank automatically blocks every new website on the internet'],
        ],
        ['Elke passkey is gebonden aan het echte webadres; een ander domein krijgt geen geldige handtekening.', 'Every passkey is bound to the real web address; another domain gets no valid signature.'],
      ),
      q(
        ['Wat maakt een datalek bij een website minder gevaarlijk als je een passkey gebruikt?', 'What makes a data breach at a website less dangerous when you use a passkey?'],
        [
          ['Op de server staat alleen je open sleutel, niet je geheime sleutel', 'The server holds only your open key, not your secret key'],
          ['Een passkey verandert je naam op de server elke vijf minuten', 'A passkey changes your name on the server every five minutes'],
          ['De website bewaart helemaal geen gegevens meer over jouw account', 'The website stores no data about your account at all any more'],
          ['Een gestolen passkey wist zichzelf op de computer van de inbreker', 'A stolen passkey erases itself on the intruder’s computer'],
        ],
        ['Met alleen de open sleutel kan niemand zich als jou voordoen; daarvoor is de geheime sleutel op jouw toestel nodig.', 'With only the open key nobody can pretend to be you; that requires the secret key on your device.'],
      ),
    ],
  },
  {
    slug: 'net-digitaal-bewijzen',
    title: ['Digitaal ondertekenen en bewijzen', 'Signing and proving digitally'],
    goal: ['Ontdek hoe een digitale handtekening en de chip in je paspoort bewijzen dat iets echt is en niet is veranderd.', 'Discover how a digital signature and the chip in your passport prove something is genuine and unchanged.'],
    learn: ['Een digitale handtekening combineert een vingerafdruk (hash) met een geheime sleutel, zodat iedereen knoeien meteen ziet.', 'A digital signature combines a fingerprint (hash) with a secret key, so anyone spots tampering at once.'],
    cards: [
      card(
        ['Een krabbel op een scherm is makkelijk te kopiëren', 'A scribble on a screen is easy to copy'],
        ['Zet je op papier een handtekening, dan ziet iemand aan de inkt en het papier dat het origineel is. Maar een plaatje van een krabbel op een computer kan iedereen in twee seconden kopiëren en onder een heel ander contract plakken. Voor digitaal vertrouwen is iets beters nodig: een rekenbewijs.', 'When you sign on paper, someone can see from the ink and paper that it is original. Yet anyone can copy a picture of a scribble on a computer in two seconds and paste it under a totally different contract. Digital trust needs something better: a mathematical proof.'],
        ['Een echte digitale handtekening is geen plaatje, maar een rij getallen die hoort bij precies dat ene document én bij precies jouw geheime sleutel. Kopieer je die getallen onder een ander document, dan klopt het bewijs meteen niet meer.', 'A real digital signature is not a picture, but a string of numbers tied to that exact document and your exact secret key. Copy those numbers under another document, and the proof fails straight away.'],
        ['Daarmee bewijst een digitale handtekening twee dingen tegelijk: wie het heeft ondertekend (authenticiteit) en dat er na het tekenen geen enkele byte is veranderd (integriteit).', 'A digital signature thereby proves two things at once: who signed it (authenticity) and that not a single byte was altered after signing (integrity).'],
      ),
      card(
        ['Vingerafdruk plus geheime sleutel', 'Fingerprint plus secret key'],
        ['Eerst rekent de computer de vingerafdruk (hash) van het hele document uit: één korte code die bij precies deze tekst hoort. Daarna versleutelt hij die code met jouw geheime sleutel. Dat resultaat is de digitale handtekening. De ontvanger maakt de handtekening open met jouw open sleutel en vergelijkt de vingerafdruk met het document.', 'First the computer works out the fingerprint (hash) of the entire document: one short code belonging to this exact text. Next it locks that code with your secret key. That result is the digital signature. The receiver opens the signature with your open key and compares the fingerprint with the document.'],
        ['Verandert iemand achteraf één cijfer, bijvoorbeeld € 100 in € 1000, dan wordt de vingerafdruk van het bestand compleet anders. De vergelijking faalt en de computer waarschuwt direct dat er geknoeid is.', 'If someone later changes a single digit, such as €100 to €1,000, the file’s fingerprint becomes completely different. The check fails and the computer warns immediately that it was tampered with.'],
        ['In de praktijk wordt niet het hele document maar alleen de hash ondertekend, omdat asymmetrische wiskunde traag is op grote bestanden. Ook updates van apps en besturingssystemen worden op precies deze manier ondertekend voordat je toestel ze installeert.', 'In practice only the hash is signed rather than the whole document, because asymmetric maths is slow on large files. Updates for apps and operating systems are signed in this exact way before your device installs them.'],
      ),
      card(
        ['De chip in je paspoort', 'The chip in your passport'],
        ['In een modern paspoort of identiteitskaart zit een piepkleine chip met een antenne (NFC). Daarin staan je gegevens en foto, ondertekend met de geheime sleutel van de overheid. Daarnaast heeft de chip een eigen geheime sleutel die er niet uit kan, zodat niemand de chip kan namaken.', 'Inside a modern passport or identity card sits a tiny chip with an antenna (NFC). Inside are your details and photo, signed with the government’s secret key. The chip also holds its own secret key that cannot come out, so nobody can clone the chip.'],
        ['Houd je je paspoort tegen je telefoon (bijvoorbeeld voor een overheidsapp), dan controleert de app eerst de handtekening van de overheid en stelt de chip daarna een eenmalige rekenvraag om te bewijzen dat het geen kopie is.', 'When you hold your passport against your phone (for example for a government app), the app first checks the government’s signature and then asks the chip a one-time challenge to prove it is not a copy.'],
        ['De chip laat zich pas uitlezen nadat de telefoon een korte code van het paspoort heeft gescand (zodat niemand stiekem op afstand meeleest). Daarna bewijst actieve authenticatie dat de originele chip de privésleutel bezit.', 'The chip only allows reading after the phone scans a short code printed on the passport (stopping covert remote reads). Active authentication then proves the original chip holds the private key.'],
      ),
      card(
        ['Wie zegt dat de open sleutel van jou is?', 'Who says the open key is yours?'],
        ['Eén vraag blijft over: hoe weet de ontvanger dat die open sleutel echt van de bank, de overheid of jou is, en niet van een oplichter? Daarvoor bestaat een certificaat: een betrouwbare instantie controleert wie je bent en zet háár digitale handtekening onder jouw open sleutel.', 'One question remains: how does the receiver know that open key really belongs to the bank, the government or you, and not to a scammer? That is what a certificate is for: a trusted authority checks who you are and puts its own digital signature on your open key.'],
        ['Dat werkt als een keten van vertrouwen: jouw browser of telefoon kent een vaste lijst met betrouwbare uitgevers. Vanuit daar kan hij elk certificaat voor een website, paspoort of officiële handtekening narekenen.', 'That works like a chain of trust: your browser or phone knows a fixed list of trusted issuers. From there it can check every certificate for a website, passport or official signature.'],
        ['Europese regels leggen vast welke gekwalificeerde digitale handtekeningen juridisch gelijk staan aan een geschreven handtekening op papier. Zo kun je op afstand veilig een contract of aanvraag bevestigen.', 'European rules set out which qualified digital signatures carry the same legal weight as a handwritten signature on paper. That lets you safely confirm a contract or application from afar.'],
      ),
    ],
    widget: {
      w: 'tekenen',
      h: ['Proefje: echt bewijs of geknoeid?', 'Try it: genuine proof or tampered?'],
      p: ['Kijk bij elk geval of het digitale bewijs echt klopt of niet te vertrouwen is.', 'For each case judge whether the digital proof really holds up or cannot be trusted.'],
      goal: ['Beoordeel alle vijf gevallen goed.', 'Judge all five cases correctly.'],
    },
    quiz: [
      q(
        ['Hoe merkt een ontvanger dat één getal in een digitaal ondertekend document is veranderd?', 'How does a receiver notice that one number in a digitally signed document was changed?'],
        [
          ['De nieuwe vingerafdruk van het bestand past niet meer bij de handtekening', 'The file’s new fingerprint no longer matches the signature'],
          ['De tekst van het document wordt automatisch rood op het scherm', 'The text of the document automatically turns red on screen'],
          ['Het bestand wordt twee keer zo groot zodra iemand iets aanpast', 'The file becomes twice as big as soon as someone edits it'],
          ['De geheime sleutel van de afzender verschijnt boven het document', 'The sender’s secret key appears at the top of the document'],
        ],
        ['Eén ander teken geeft een heel andere vingerafdruk, waardoor de controle met de open sleutel mislukt.', 'One changed character produces a totally different fingerprint, so the check with the open key fails.'],
      ),
      q(
        ['Waarom is een ingescand plaatje van een krabbel géén echte digitale handtekening?', 'Why is a scanned picture of a scribble not a real digital signature?'],
        [
          ['Iedereen kan het plaatje kopiëren en onder een ander document plakken', 'Anyone can copy the picture and paste it under another document'],
          ['Een computer kan een plaatje nooit samen met tekst bewaren', 'A computer can never save a picture together with text'],
          ['Een plaatje kan niet worden afgedrukt op een gewone printer', 'A picture cannot be printed on an ordinary printer'],
          ['Een ingescand plaatje werkt alleen op de telefoon van de maker', 'A scanned picture works only on the maker’s own phone'],
        ],
        ['Een plaatje is niet gekoppeld aan de inhoud van het document of aan een geheime sleutel.', 'A picture is not bound to the document’s contents or to a secret key.'],
      ),
      q(
        ['Waarom kun je de chip in een paspoort niet zomaar kopiëren naar een lege chip?', 'Why can you not simply copy the chip in a passport onto a blank chip?'],
        [
          ['De geheime sleutel van de chip kan niet uitgelezen worden', 'The chip’s secret key cannot be read out'],
          ['Een paspoortchip werkt alleen in het land waar hij gemaakt is', 'A passport chip works only in the country where it was made'],
          ['De gegevens op de chip worden na één keer lezen gewist', 'The data on the chip is erased after being read once'],
          ['Een lege chip kan geen radiogolven van een telefoon ontvangen', 'A blank chip cannot receive radio waves from a phone'],
        ],
        ['De chip bewaart een geheime sleutel die nooit naar buiten komt, en bewijst daarmee bij elke controle dat hij echt is.', 'The chip holds a secret key that never comes out, proving on every check that it is genuine.'],
      ),
    ],
  },
];

export const KETEN_SOFTWARE_LES: PcLesson = {
  slug: 'prog-code-van-anderen',
  title: ['Bouwen op code van anderen', 'Building on code from others'],
  goal: ['Ontdek waarom bijna elke app en website op open-source bibliotheken draait, en hoe je die veilig houdt.', 'Discover why almost every app and website runs on open-source libraries, and how to keep them safe.'],
  learn: ['Software bouwt voort op bestaande bibliotheken van anderen; dat scheelt enorm veel werk, maar vraagt om overzicht en snelle updates.', 'Software builds on existing libraries made by others; that saves huge effort, yet calls for oversight and timely updates.'],
  cards: [
    card(
      ['Niemand begint helemaal opnieuw', 'Nobody starts completely from scratch'],
      ['Als iemand een webwinkel of een app bouwt, schrijft hij niet zelf de code om plaatjes te openen, datums uit te rekenen of berichten te versleutelen. Daarvoor gebruikt hij kant-en-klare bouwstenen die anderen al maakten en testten: een bibliotheek. Vaak bestaat een moderne app voor het grootste deel uit zulke gedeelde bouwstenen.', 'When someone builds a web shop or an app, they do not write the code to open pictures, calculate dates or encrypt messages from scratch. Instead they use ready-made building blocks that others already wrote and tested: a library. Often most of a modern app consists of such shared building blocks.'],
      ['Veel van die bouwstenen zijn open source: iedereen mag de broncode lezen, gebruiken en verbeteren volgens een licentie. Een pakketbeheerder haalt die bibliotheken met één commando binnen.', 'Many of those building blocks are open source: anyone may read, use and improve the source code under a licence. A package manager fetches those libraries with a single command.'],
      ['Een bibliotheek gebruikt vaak weer andere bibliotheken, waardoor een hele boom van afhankelijkheden ontstaat. Zo rust een kleine webdienst al snel op tientallen of honderden pakketten van verschillende makers.', 'A library often uses other libraries in turn, creating a whole tree of dependencies. A small web service can therefore quickly rest on dozens or hundreds of packages from different makers.'],
    ),
    card(
      ['Waarom delen zo sterk is', 'Why sharing is so strong'],
      ['Gedeelde code heeft grote voordelen. Een klein team kan iets bouwen dat anders jaren zou kosten. Omdat duizenden programmeurs dezelfde open bouwsteen gebruiken en kunnen meelezen, worden fouten vaak sneller gevonden en opgelost dan in gesloten code waar niemand naar kijkt.', 'Shared code has big advantages. A small team can build something that would otherwise take years. Because thousands of programmers use the same open building block and can read along, mistakes are often found and fixed faster than in closed code nobody inspects.'],
      ['Standaardtaken zoals versleuteling of het lezen van bestanden zijn berucht lastig om zelf foutloos te schrijven. Door een bekende, veel geteste bibliotheek te gebruiken, voorkom je veel beginnersfouten.', 'Standard tasks such as encryption or reading files are notoriously hard to write without mistakes. By using a well-known, heavily tested library, you avoid many common bugs.'],
      ['Vrije en open-source software vormt de stille onderlaag van het hele internet: van besturingssystemen op servers tot browsers en wetenschappelijke hulpmiddelen. Organisaties dragen soms zelf verbeteringen terug aan de projecten waar ze op leunen.', 'Free and open-source software forms the quiet foundation of the entire internet: from server operating systems to browsers and scientific tools. Organisations sometimes contribute fixes back to the projects they rely on.'],
    ),
    card(
      ['Eén lek, miljoenen websites', 'One hole, millions of websites'],
      ['Er is ook een keerzijde. Zit er een fout in één kleine bibliotheek die miljoenen apps gebruiken, dan zijn al die apps tegelijk kwetsbaar. En soms probeert een aanvaller een vals pakketje met bijna dezelfde naam ertussen te smokkelen, in de hoop dat iemand een tikfout maakt.', 'There is a flip side too. If a mistake sits in one small library used by millions of apps, all those apps are vulnerable at the same time. And sometimes an attacker tries to sneak in a fake package with almost the same name, hoping someone makes a typo.'],
      ['Zulke fouten in gebruikte bouwstenen heten problemen in de softwareketen. Bekende voorbeelden, zoals een lek in een kleine log-bibliotheek, dwongen in één week bedrijven over de hele wereld om hun servers bij te werken.', 'Such flaws in used building blocks are called supply-chain issues. Famous examples, such as a hole in a small logging library, forced companies worldwide to update their servers in a single week.'],
      ['Soms wordt een kleine maar cruciale open-source bibliotheek onderhouden door één vrijwilliger in zijn vrije tijd. Als die stopt of wordt misleid, raken grote bedrijven die erop vertrouwen ineens in de problemen.', 'Sometimes a tiny yet crucial open-source library is maintained by a single volunteer in their spare time. If that person stops or is tricked, large companies relying on it suddenly face trouble.'],
    ),
    card(
      ['Overzicht houden en bijwerken', 'Keeping track and updating'],
      ['Hoe blijf je veilig als je op code van anderen bouwt? Kies zo min mogelijk onnodige bouwstenen, kijk of een bibliotheek bekend en actief onderhouden is, en houd een vaste lijst bij van elke versie die je gebruikt. Komt er een waarschuwing over een lek, dan kun je meteen gericht bijwerken.', 'How do you stay safe when building on others’ code? Choose as few unnecessary building blocks as possible, check whether a library is well known and actively maintained, and keep a fixed list of every version you use. When a warning about a hole arrives, you can update right away.'],
      ['Veel projecten laten automatische hulpmiddelen elke week controleren of er een veiligere versie van een bibliotheek is en draaien direct hun automatische tests om te zien of alles blijft werken.', 'Many projects let automated tools check every week whether a safer version of a library exists and immediately run their automated tests to make sure everything keeps working.'],
      ['Veel teams bewaren een volledige ingrediëntenlijst van alle gebruikte bibliotheken en versies. Samen met vastgezette vingerafdrukken (lockfiles) voorkomt dat ongemerkte wijzigingen tijdens het bouwen.', 'Many teams keep a complete list of ingredients for all used libraries and versions. Together with pinned fingerprints (lockfiles), it prevents unnoticed changes during a build.'],
    ),
  ],
  widget: {
    w: 'keten',
    h: ['Proefje: veilig bouwen op anderen', 'Try it: building safely on others'],
    p: ['Kies bij elke gewoonte of hij helpt om je software veilig te houden of juist risico geeft.', 'For each habit choose whether it helps keep your software safe or adds risk.'],
    goal: ['Beoordeel alle vijf gewoonten goed.', 'Judge all five habits correctly.'],
  },
  quiz: [
    q(
      ['Waarom gebruiken bijna alle programmeurs bestaande bibliotheken in plaats van alles zelf te schrijven?', 'Why do almost all programmers use existing libraries instead of writing everything themselves?'],
      [
        ['Het scheelt veel werk en bekende bouwstenen zijn al goed getest', 'It saves a lot of work and known building blocks are already well tested'],
        ['Omdat een computer geen eigen geschreven code mag uitvoeren', 'Because a computer is not allowed to run code you wrote yourself'],
        ['Omdat bibliotheken nooit een fout of beveiligingslek bevatten', 'Because libraries never contain a bug or security hole'],
        ['Omdat een app anders maar op één merk telefoon kan draaien', 'Because otherwise an app can run on only one brand of phone'],
      ],
      ['Bestaande, goed geteste bouwstenen besparen tijd en voorkomen bekende fouten, zolang je ze netjes bijhoudt.', 'Existing, well-tested building blocks save time and prevent common mistakes, as long as you keep them up to date.'],
    ),
    q(
      ['Waarom kan één lek in een kleine open-source bibliotheek plotseling miljoenen websites raken?', 'Why can one hole in a small open-source library suddenly affect millions of websites?'],
      [
        ['Omdat heel veel apps en andere bibliotheken op hetzelfde stukje code leunen', 'Because very many apps and other libraries rely on that same piece of code'],
        ['Omdat open-source code automatisch naar elke computer wordt gestuurd', 'Because open-source code is sent automatically to every computer'],
        ['Omdat websites met open source geen firewall mogen gebruiken', 'Because websites using open source are not allowed to use a firewall'],
        ['Omdat open-source code niet met een update te repareren is', 'Because open-source code cannot be repaired with an update'],
      ],
      ['Doordat projecten op elkaars bouwstenen steunen, verspreidt één zwakke plek zich door de hele keten.', 'Because projects lean on one another’s building blocks, one weak spot spreads through the whole chain.'],
    ),
    multi(
      ['Welke twee gewoonten helpen om veilig op code van anderen te bouwen?', 'Which two habits help you build safely on code from others?'],
      [
        ['Bijhouden welke bibliotheken en versies je project gebruikt', 'Keeping track of which libraries and versions your project uses'],
        ['Beveiligingsupdates snel installeren en testen', 'Installing and testing security updates quickly'],
        ['Zoveel mogelijk onbekende pakketjes toevoegen voor de zekerheid', 'Adding as many unknown packages as possible just in case'],
        ['Nooit updaten zolang het programma op een computer nog start', 'Never updating as long as the program still starts on a computer'],
      ],
      [0, 1],
      ['Overzicht en snel bijwerken dichten lekken zodra ze bekend worden; overbodige pakketten vergroten juist het risico.', 'Oversight and timely updates close holes as soon as they are known; extra unneeded packages increase the risk.'],
    ),
  ],
};
