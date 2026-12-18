/** De kernpunten van de lessen in het pad Beveiliging (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from '../kernpunten';

export const BEV_KERNPUNTEN: Record<string, Point[]> = {
  'verhaal-beveiliging-drie-vragen': [
    ['Een bericht reist langs vreemden, dus iemand kan meelezen, knoeien of doen alsof hij een ander is.', 'A message travels past strangers, so someone can read along, tamper or pretend to be someone else.'],
    ['Versleutelen houdt alleen meelezers buiten; tegen knoeien en nepafzenders heb je meer nodig.', 'Encryption only keeps readers out; against tampering and fake senders you need more.'],
    ['Een goede beveiliging beantwoordt alle drie de vragen: geheim, onveranderd en echt.', 'Good security answers all three questions: secret, unchanged and genuine.'],
  ],
  'verhaal-beveiliging-het-geheim-zit-in-de-sleutel': [
    ['Een goed slot blijft veilig, ook als iedereen weet hoe het werkt.', 'A good lock stays safe, even when everyone knows how it works.'],
    ['Openbare versleuteling is sterker, omdat iedereen haar mag proberen te kraken.', 'Public encryption is stronger, because everyone may try to crack it.'],
    ['Elk extra bit in een sleutel verdubbelt het aantal sleutels dat een kraker moet proberen.', 'Every extra bit in a key doubles the number of keys a cracker has to try.'],
  ],
  'verhaal-beveiliging-wie-ben-jij': [
    ['Op internet ziet niemand je, dus je moet bewijzen dat jij het bent.', 'On the internet nobody sees you, so you have to prove it is you.'],
    ['Er zijn drie soorten bewijs: iets wat je weet, iets wat je hebt en iets wat je bent.', 'There are three kinds of proof: something you know, something you have and something you are.'],
    ['Met één keer inloggen voor alles vraagt elk programma aan één centrale plek wie je bent.', 'With one login for everything, each program asks one central place who you are.'],
  ],
  'bev-geheimschrift-door-de-eeuwen': [
    ['Vervang je elke letter door een vaste andere, dan verraadt het tellen van letters de sleutel.', 'If you replace each letter by a fixed other one, counting letters gives the key away.'],
    ['Met een sleutelwoord schuift dezelfde letter steeds anders, zodat letters tellen niet meer direct werkt.', 'With a key word the same letter shifts differently each time, so counting letters no longer works directly.'],
    ['Wie de lengte van het sleutelwoord vindt, kan elk stukje weer met letters tellen kraken.', 'Whoever finds the length of the key word can crack each piece by counting letters again.'],
  ],
  'bev-de-enigma': [
    ['De Enigma veranderde na elke letter van stand, dus dezelfde letter werd steeds iets anders.', 'The Enigma changed its setting after every letter, so the same letter kept becoming something else.'],
    ['Een letter werd nooit zichzelf, en daardoor kon je een bekend woord op veel plekken uitsluiten.', 'A letter never became itself, so you could rule out a known word in many places.'],
    ['De krakers wonnen vooral door de gewoontes en fouten van de mensen die de machine bedienden.', 'The crackers won mostly through the habits and mistakes of the people who operated the machine.'],
  ],
  'bev-het-onkraakbare-kladblok': [
    ['ANDERS met dezelfde sleutel twee keer geeft je oude bit terug: één handeling sluit af en maakt open.', 'XOR with the same key twice gives your old bit back: one action locks and unlocks.'],
    ['Bij een kladblok past elk bericht bij de geheimtekst, dus die verraadt niets.', 'With a notepad every message fits the secret text, so it gives nothing away.'],
    ['Het kladblok werkt alleen als de sleutel echt toeval is, even lang als het bericht en nooit opnieuw gebruikt wordt.', 'The notepad only works if the key is real chance, as long as the message and never used again.'],
  ],
  'bev-echt-toeval-maken': [
    ['Een computer doet precies wat zijn programma zegt, dus toeval moet ergens anders vandaan komen.', 'A computer does exactly what its program says, so chance has to come from somewhere else.'],
    ['Wie de regel van een slechte toevalsmaker kent, kan elk volgend getal voorspellen.', 'Whoever knows the rule of a bad random maker can predict every next number.'],
    ['Echt toeval komt uit dingen die niemand kan voorspellen, zoals ruis in een chip en tijd tussen toetsaanslagen.', 'Real chance comes from things nobody can predict, like noise in a chip and the time between keystrokes.'],
  ],
  'bev-des-de-eerste-standaard': [
    ['DES versleutelt een blok van 64 bits in 16 rondes, telkens met een linker- en een rechterhelft.', 'DES encrypts a block of 64 bits in 16 rounds, each time with a left and a right half.'],
    ['Een Feistelronde draai je terug met dezelfde husselstap, alleen met de sleutels in omgekeerde volgorde.', 'You turn a Feistel round back with the same mixing step, only with the keys in reverse order.'],
    ['Met 56 bits werd de sleutel te kort: in 1998 probeerde een machine alle sleutels in een paar dagen.', 'With 56 bits the key became too short: in 1998 a machine tried every key in a few days.'],
  ],
  'bev-husselen-en-vervangen': [
    ['Een goed blokcijfer verwart met vervangtabellen en verspreidt door bits te verplaatsen.', 'A good block cipher confuses with replacement tables and spreads by moving bits.'],
    ['Na genoeg rondes verandert één bit van het bericht ongeveer de helft van de uitkomst.', 'After enough rounds one bit of the message changes about half of the result.'],
    ['Dat lawine-effect zorgt dat je aan de geheimtekst niet kunt zien wat er in het bericht veranderde.', 'That avalanche effect means you cannot see from the secret text what changed in the message.'],
  ],
  'bev-aes-de-opvolger': [
    ['AES won in 2000 een open wedstrijd en versleutelt blokken van 16 bytes in een raster van 4 bij 4.', 'AES won an open contest in 2000 and encrypts blocks of 16 bytes in a grid of 4 by 4.'],
    ['Elke ronde vervangt AES bytes, schuift rijen, mengt kolommen en doet de rondesleutel erbij.', 'Each round AES replaces bytes, shifts rows, mixes columns and adds the round key.'],
    ['Na meer dan twintig jaar is er geen aanval gevonden die veel sneller is dan alle sleutels proberen.', 'After more than twenty years no attack has been found that is much faster than trying every key.'],
  ],
  'bev-blokken-aan-elkaar': [
    ['Versleutel je elk blok los, dan worden gelijke blokken gelijke geheimtekst en blijft een patroon zichtbaar.', 'If you encrypt each block separately, equal blocks become equal secret text and a pattern stays visible.'],
    ['CBC koppelt elk blok aan het vorige, en een teller maakt een rij toeval die over het bericht gaat.', 'CBC links each block to the one before, and a counter makes a row of chance that goes over the message.'],
    ['Een controlegetal erbij zorgt dat je merkt als iemand bits van de geheimtekst heeft veranderd.', 'An extra check number makes sure you notice when someone has changed bits of the secret text.'],
  ],
  'bev-een-goede-vingerafdruk': [
    ['Uit een goede vingerafdruk kun je het bestand niet terugrekenen, en je vindt er geen tweede bestand bij.', 'From a good fingerprint you cannot work back the file, and you cannot find a second file for it.'],
    ['Door de verjaardagsparadox vind je twee gelijke vingerafdrukken veel sneller dan je denkt.', 'Because of the birthday paradox you find two equal fingerprints much sooner than you think.'],
    ['MD5 en SHA-1 zijn gebroken; gebruik SHA-256 of SHA-3.', 'MD5 and SHA-1 are broken; use SHA-256 or SHA-3.'],
  ],
  'bev-wachtwoorden-bewaren': [
    ['Een website bewaart alleen de vingerafdruk van je wachtwoord, niet het wachtwoord zelf.', 'A website stores only the fingerprint of your password, not the password itself.'],
    ['Een eigen zout per gebruiker zorgt dat gelijke wachtwoorden er verschillend uitzien.', 'Its own salt per user makes equal passwords look different.'],
    ['Een trage rekenregel zoals Argon2 maakt raden duur voor een aanvaller.', 'A slow method such as Argon2 makes guessing expensive for an attacker.'],
  ],
  'bev-een-stempel-met-een-sleutel': [
    ['Een vingerafdruk alleen beschermt niet tegen knoeien, want een knoeier rekent er gewoon een nieuwe bij.', 'A fingerprint alone does not protect against tampering, because a tamperer just works out a new one.'],
    ['Een stempel (HMAC) is een vingerafdruk van sleutel en bericht samen.', 'A stamp (HMAC) is a fingerprint of key and message together.'],
    ['Wie geheim én onveranderd wil, versleutelt eerst en stempelt daarna.', 'Whoever wants secret and unchanged encrypts first and stamps afterwards.'],
  ],
  'bev-rekenen-op-een-klok': [
    ['Bij rekenen modulo een getal houd je alleen de rest over na delen.', 'When calculating modulo a number you keep only the remainder after dividing.'],
    ['Machten modulo een getal zijn snel uit te rekenen, terugrekenen welke macht het was niet.', 'Powers modulo a number are quick to work out, working back which power it was is not.'],
    ['Vermenigvuldigen is makkelijk, een groot getal in priemgetallen splitsen niet.', 'Multiplying is easy, splitting a big number into primes is not.'],
  ],
  'bev-rsa-een-sleutelpaar-maken': [
    ['RSA vermenigvuldigt twee geheime priemgetallen; het product is openbaar.', 'RSA multiplies two secret primes; the product is public.'],
    ['Met de openbare macht versleutel je, met de geheime macht reken je het terug.', 'With the public power you encrypt, with the secret power you work it back.'],
    ['Andersom gebruikt, met de geheime sleutel, zet RSA een handtekening.', 'Used the other way round, with the secret key, RSA makes a signature.'],
  ],
  'bev-rekenen-op-een-kromme': [
    ['Op een elliptische kromme tel je punten op met een lijn en een spiegeling.', 'On an elliptic curve you add points with a line and a mirror.'],
    ['Omdat er geen sluiproute bestaat, kan een sleutel op een kromme veel korter zijn dan bij RSA.', 'Because there is no shortcut, a key on a curve can be much shorter than with RSA.'],
    ['Iedereen gebruikt een paar bekende krommen, zoals Curve25519.', 'Everyone uses a few well-known curves, such as Curve25519.'],
  ],
  'bev-samen-sterk': [
    ['Een sleutelpaar is traag, AES is snel maar heeft een gedeelde sleutel nodig.', 'A key pair is slow, AES is fast but needs a shared key.'],
    ['Daarom spreek je met een sleutelpaar een AES-sleutel af en versleutel je de rest met AES.', 'So you agree an AES key with a key pair and encrypt the rest with AES.'],
    ['Zo werken het slotje in je browser en berichtenapps die van begin tot eind versleutelen.', 'That is how the padlock in your browser and end-to-end encrypted messaging apps work.'],
  ],
  'bev-quantumcomputers-en-sleutels': [
    ['Een grote quantumcomputer zou RSA en krommen breken met het algoritme van Shor.', 'A big quantum computer would break RSA and curves with Shor’s algorithm.'],
    ['AES en vingerafdrukken blijven staan; een langere sleutel is genoeg.', 'AES and fingerprints stay standing; a longer key is enough.'],
    ['Nieuwe sleutelparen zoals ML-KEM worden nu al samen met de oude gebruikt.', 'New key pairs such as ML-KEM are already used now together with the old ones.'],
  ],
  'bev-de-man-in-het-midden': [
    ['Wie een sleutel afspreekt zonder te controleren met wie, kan een man in het midden treffen.', 'Whoever agrees a key without checking with whom can meet a man in the middle.'],
    ['Een certificaat bewijst dat de openbare sleutel echt van de website is.', 'A certificate proves the public key really belongs to the website.'],
    ['Het slotje zegt dat het gesprek versleuteld en de naam gecontroleerd is, niet dat de site eerlijk is.', 'The padlock says the conversation is encrypted and the name checked, not that the site is honest.'],
  ],
  'bev-een-certificaat-van-binnen': [
    ['Een certificaat volgens X.509 bevat namen, een geldigheid, een openbare sleutel, een uitgever en een handtekening.', 'An X.509 certificate contains names, a validity period, a public key, an issuer and a signature.'],
    ['Je browser kijkt of de naam in het veld SAN staat; een sterretje geldt voor één niveau.', 'Your browser checks whether the name is in the SAN field; a star covers one level.'],
    ['Een certificaat voor een website mag sinds maart 2026 hooguit 200 dagen geldig zijn.', 'Since March 2026 a website certificate may be valid for at most 200 days.'],
  ],
  'bev-de-keten-van-vertrouwen': [
    ['Je browser vertrouwt een korte lijst met wortelcertificaten van uitgevers (CA’s).', 'Your browser trusts a short list of root certificates from issuers (CAs).'],
    ['Een wortel ondertekent een tussencertificaat, en dat ondertekent de website.', 'A root signs an intermediate certificate, and that signs the website.'],
    ['Klopt één schakel niet, dan vertrouwt je browser de hele keten niet.', 'If one link is wrong, your browser does not trust the whole chain.'],
  ],
  'bev-een-certificaat-krijgen': [
    ['Een website maakt zelf een sleutelpaar en stuurt alleen de openbare sleutel in een aanvraag (CSR).', 'A website makes its own key pair and sends only the public key in a request (CSR).'],
    ['De uitgever laat je bewijzen dat de naam van jou is, met een bestand op de site of een regel in de DNS.', 'The issuer has you prove the name is yours, with a file on the site or a record in DNS.'],
    ['Met ACME vraagt en vernieuwt een server zijn certificaat vanzelf, gratis bij Let’s Encrypt.', 'With ACME a server requests and renews its certificate by itself, free at Let’s Encrypt.'],
  ],
  'bev-als-een-certificaat-misgaat': [
    ['Lekt een geheime sleutel, dan moet het certificaat ingetrokken worden voordat het verloopt.', 'If a secret key leaks, the certificate must be revoked before it expires.'],
    ['Nagaan bij de uitgever (OCSP) was traag en lekte wat je bezocht; korte geldigheid vervangt het.', 'Checking with the issuer (OCSP) was slow and leaked what you visited; short validity replaces it.'],
    ['Bij DigiNotar maakte een inbreker in 2011 honderden nepcertificaten; het bedrijf werd uit alle browsers gezet.', 'At DigiNotar an intruder made hundreds of fake certificates in 2011; the company was removed from every browser.'],
  ],
  'bev-iedereen-kijkt-mee': [
    ['Elk certificaat moet in openbare logboeken staan, anders weigert je browser het.', 'Every certificate must be in public logs, or your browser refuses it.'],
    ['Een boom van vingerafdrukken zorgt dat een logboek niets ongemerkt kan weghalen.', 'A tree of fingerprints makes sure a log cannot remove anything unnoticed.'],
    ['Een eigenaar ziet zo meteen als iemand anders een certificaat voor zijn naam krijgt.', 'That way an owner sees at once when someone else gets a certificate for their name.'],
  ],
  'bev-van-ssl-naar-tls': [
    ['SSL kwam in 1995 van Netscape; vanaf 1999 heet de opvolger TLS.', 'SSL came from Netscape in 1995; from 1999 the successor is called TLS.'],
    ['Na aanvallen als POODLE en Heartbleed werden zwakke onderdelen en versies uitgezet.', 'After attacks such as POODLE and Heartbleed weak parts and versions were switched off.'],
    ['TLS 1.3 uit 2018 is de versie van nu; SSL bestaat alleen nog als naam.', 'TLS 1.3 from 2018 is the current version; SSL only lives on as a name.'],
  ],
  'bev-de-handdruk-stap-voor-stap': [
    ['De browser stuurt in zijn eerste bericht al een sleuteldeel mee.', 'The browser already sends a key share in its first message.'],
    ['De website stuurt zijn sleuteldeel, zijn certificaat, een handtekening over de handdruk en een controlegetal.', 'The website sends its key share, its certificate, a signature over the handshake and a check value.'],
    ['Na één keer heen en terug is alles versleuteld, zelfs het certificaat.', 'After one round trip everything is encrypted, even the certificate.'],
  ],
  'bev-elke-keer-een-nieuwe-sleutel': [
    ['Met voorwaartse geheimhouding opent een gestolen vaste sleutel geen oude gesprekken.', 'With forward secrecy a stolen fixed key opens no old conversations.'],
    ['Daarvoor maak je per gesprek een nieuw sleutelpaar en gooi je het daarna weg.', 'For that you make a new key pair per conversation and throw it away afterwards.'],
    ['TLS 1.3 heeft nog maar vijf cipher suites en geen RSA-sleutelafspraak meer.', 'TLS 1.3 has only five cipher suites and no RSA key exchange any more.'],
  ],
  'bev-certificaten-buiten-de-browser': [
    ['Apps en updates zijn ondertekend, zodat niemand onderweg iets kan toevoegen.', 'Apps and updates are signed, so nobody can add anything on the way.'],
    ['E-mail kan ondertekend en versleuteld worden met S/MIME of met PGP.', 'Email can be signed and encrypted with S/MIME or with PGP.'],
    ['De chip in je paspoort bevat gegevens die de overheid heeft ondertekend.', 'The chip in your passport holds data the government has signed.'],
  ],
  'bev-je-eigen-certificaat-thuis': [
    ['Een zelf ondertekend certificaat versleutelt wel, maar niemand heeft het gecontroleerd.', 'A self-signed certificate does encrypt, but nobody has checked it.'],
    ['Voor namen en adressen die alleen thuis bestaan geeft een openbare uitgever geen certificaat.', 'A public issuer gives no certificate for names and addresses that only exist at home.'],
    ['Met een eigen uitgever op je eigen apparaten verdwijnt de waarschuwing, alleen bij jou.', 'With your own issuer on your own devices the warning disappears, only for you.'],
  ],
};
