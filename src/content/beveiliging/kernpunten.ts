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
  'bev-wie-ben-je-wat-mag-je': [
    ['Inloggen is drie stappen: zeggen wie je bent, het bewijzen, en vaststellen wat je mag.', 'Logging in is three steps: saying who you are, proving it, and deciding what you may do.'],
    ['Twee factoren zijn twee soorten bewijs: iets wat je weet, hebt of bent.', 'Two factors are two kinds of proof: something you know, have or are.'],
    ['De server controleert bij elke vraag wat je mag, niet alleen bij het inloggen.', 'The server checks what you may do at every request, not just at login.'],
  ],
  'bev-ingelogd-blijven': [
    ['Na het inloggen stuurt je browser bij elke klik een sessienummer in een cookie mee.', 'After logging in your browser sends a session number in a cookie with every click.'],
    ['Wie de sessiecookie steelt, is binnen zonder wachtwoord of tweede stap.', 'Whoever steals the session cookie is inside without password or second step.'],
    ['Een sessie moet verlopen, en uitloggen wist hem op de server.', 'A session must expire, and logging out deletes it on the server.'],
  ],
  'bev-codes-die-steeds-veranderen': [
    ['Een code-app rekent met een gedeeld geheim en de klok elke 30 seconden een nieuwe code uit.', 'A code app computes a new code every 30 seconds from a shared secret and the clock.'],
    ['Een nepsite kan je code meteen doorgeven aan de echte site.', 'A fake site can pass your code straight on to the real site.'],
    ['Een passkey is gebonden aan de naam van de site en werkt daarom niet op een nepsite.', 'A passkey is bound to the site’s name and therefore does not work on a fake site.'],
  ],
  'bev-rollen-en-rechten': [
    ['Rechten horen bij rollen, en mensen krijgen rollen.', 'Rights belong to roles, and people get roles.'],
    ['Geef elke rol zo min mogelijk, zodat een gestolen account weinig kan.', 'Give each role as little as possible, so a stolen account can do little.'],
    ['Sommige taken vragen twee mensen, zodat niemand alleen geld kan wegsluizen.', 'Some tasks need two people, so nobody can siphon off money alone.'],
  ],
  'bev-het-adresboek-van-een-organisatie': [
    ['Een organisatie houdt mensen, computers en groepen bij in één adresboek (directory).', 'An organisation keeps people, computers and groups in one address book (directory).'],
    ['Rechten gaan naar groepen; wie je in een groep zet, krijgt die rechten.', 'Rights go to groups; whoever you put in a group gets those rights.'],
    ['Wie het adresboek beheerst, beheerst de hele organisatie.', 'Whoever controls the address book controls the whole organisation.'],
  ],
  'bev-kerberos': [
    ['Bij Kerberos haal je één dagkaart en ruil je die in voor kaartjes per server.', 'With Kerberos you fetch one day pass and exchange it for tickets per server.'],
    ['Je wachtwoord gaat niet over het netwerk; het opent alleen het doosje met de dagkaart.', 'Your password does not cross the network; it only opens the box with the day pass.'],
    ['Met de sleutel van het loket kun je zelf dagkaarten maken: een golden ticket.', 'With the office’s key you can make day passes yourself: a golden ticket.'],
  ],
  'bev-een-keer-inloggen-voor-alles': [
    ['Bij één keer inloggen kent alleen de identiteitsleverancier je wachtwoord.', 'With single sign-on only the identity provider knows your password.'],
    ['Je browser brengt een ondertekende verklaring van de identiteitsleverancier naar het programma.', 'Your browser carries a signed statement from the identity provider to the program.'],
    ['Die ene inlog is de sleutel tot alles, dus hij heeft een sterke tweede stap nodig.', 'That one login is the key to everything, so it needs a strong second step.'],
  ],
  'bev-saml-stap-voor-stap': [
    ['Bij SAML stuurt het programma je browser met een verzoek naar de identiteitsleverancier.', 'With SAML the program sends your browser with a request to the identity provider.'],
    ['De identiteitsleverancier maakt een ondertekende bewering in XML, die je browser terug post.', 'The identity provider makes a signed assertion in XML, which your browser posts back.'],
    ['Het programma controleert handtekening, ontvanger en tijd, en maakt dan een eigen sessie.', 'The program checks signature, audience and time, and then creates its own session.'],
  ],
  'bev-een-saml-bewering-lezen': [
    ['Een bewering zegt wie hem maakte, over wie, voor welk programma en hoe lang.', 'An assertion says who made it, about whom, for which program and for how long.'],
    ['Bij signature wrapping leest het programma een ander deel dan de controle ondertekend vond.', 'With signature wrapping the program reads a different part than the check found signed.'],
    ['Met de ondertekensleutel van de identiteitsleverancier maak je beweringen voor iedereen.', 'With the identity provider’s signing key you make assertions for anyone.'],
  ],
  'bev-oauth-toestemming-zonder-wachtwoord': [
    ['Met OAuth krijgt een app een toegangstoken in plaats van je wachtwoord.', 'With OAuth an app gets an access token instead of your password.'],
    ['Scopes bepalen wat de app mag, en jij keurt ze goed.', 'Scopes decide what the app may do, and you approve them.'],
    ['Een toegangstoken is kort geldig; een verversingstoken haalt een nieuw en kun je intrekken.', 'An access token is valid briefly; a refresh token fetches a new one and can be revoked.'],
  ],
  'bev-inloggen-met-google-of-apple': [
    ['OpenID Connect voegt aan OAuth een ID-token toe dat zegt wie er inlogde.', 'OpenID Connect adds an ID token to OAuth that says who logged in.'],
    ['OAuth is voor toestemming; SAML en OpenID Connect zijn voor inloggen.', 'OAuth is for permission; SAML and OpenID Connect are for logging in.'],
    ['Een app moet controleren dat het ID-token voor hem bedoeld is.', 'An app must check that the ID token is meant for it.'],
  ],
  'bev-een-webtoken-ontleden': [
    ['Een webtoken bestaat uit kop, inhoud en handtekening, met punten ertussen.', 'A web token consists of header, payload and signature, with dots between them.'],
    ['Kop en inhoud zijn alleen omgezet, niet versleuteld: iedereen kan ze lezen.', 'Header and payload are only converted, not encrypted: anyone can read them.'],
    ['De server bepaalt zelf welk algoritme hij eist, en controleert ook ontvanger en tijd.', 'The server decides itself which algorithm it demands, and also checks audience and time.'],
  ],
  'bev-komen-wisselen-en-gaan': [
    ['Wie begint, van baan wisselt of vertrekt, krijgt andere accounts en rechten.', 'Whoever starts, changes jobs or leaves gets different accounts and rights.'],
    ['Een koppeling zet wijzigingen uit het adresboek door naar alle programma’s.', 'A link passes changes from the address book on to all programs.'],
    ['Bij zero trust wordt elk verzoek opnieuw nagekeken, ook binnen het netwerk.', 'With zero trust every request is checked again, also inside the network.'],
  ],
  'bev-een-versleutelde-schijf': [
    ['Een inlogwachtwoord beschermt de schijf niet; alleen versleuteling houdt een dief buiten.', 'A login password does not protect the disk; only encryption keeps a thief out.'],
    ['De schijf is versleuteld met een volumesleutel, die zelf op slot zit met je wachtwoord of de TPM.', 'The disk is encrypted with a volume key, which is itself locked with your password or the TPM.'],
    ['Bewaar de herstelsleutel goed en niet bij de laptop, want zonder hem ben je alles kwijt.', 'Keep the recovery key safe and not with the laptop, because without it you lose everything.'],
  ],
  'bev-de-kluis-in-je-computer': [
    ['De TPM bewaart sleutels en rekent ermee, maar geeft ze nooit af.', 'The TPM keeps keys and computes with them, but never gives them away.'],
    ['Bij het opstarten wordt elk stuk software gemeten en in een register verwerkt dat alleen vooruit kan.', 'At startup every piece of software is measured and folded into a register that only goes forward.'],
    ['De sleutel van de schijf komt alleen vrij als het register de verwachte waarde heeft.', 'The disk key is only released if the register has the expected value.'],
  ],
  'bev-opstarten-dat-je-kunt-vertrouwen': [
    ['Software die vóór het besturingssysteem start, kan alles zien en veranderen.', 'Software that starts before the operating system can see and change everything.'],
    ['Bij veilig opstarten controleert elke schakel de handtekening van de volgende.', 'With secure boot each link checks the signature of the next.'],
    ['De firmware heeft een lijst met toegestane en verboden handtekeningen, en ook die sleutels verlopen.', 'The firmware has a list of allowed and banned signatures, and those keys expire too.'],
  ],
  'bev-je-telefoon-op-slot': [
    ['Een moderne telefoon versleutelt alles, met een sleutel uit je pincode en een geheim in de chip.', 'A modern phone encrypts everything, with a key from your PIN and a secret in the chip.'],
    ['Door wachttijden en wissen kan een dief maar een handvol codes proberen.', 'Because of waiting times and wiping a thief can only try a handful of codes.'],
    ['Vinger en gezicht zijn een gemak; na een herstart is de pincode weer nodig.', 'Finger and face are a convenience; after a restart the PIN is needed again.'],
  ],
  'bev-wifi-van-wep-tot-wpa3': [
    ['WEP was gebroken omdat zijn startwaarde te klein was en zich herhaalde.', 'WEP was broken because its starting value was too small and repeated.'],
    ['Bij WPA2 kan wie de begroeting opvangt thuis het wachtwoord raden.', 'With WPA2 whoever captures the greeting can guess the password at home.'],
    ['Bij WPA3 kan raden alleen nog live bij de router, en dat valt op.', 'With WPA3 guessing only works live at the router, and that stands out.'],
  ],
  'bev-wifi-op-het-werk': [
    ['Op het werk log je op de wifi in met je eigen account of een certificaat, niet met een gedeeld wachtwoord.', 'At work you log in to the wifi with your own account or a certificate, not a shared password.'],
    ['Het toegangspunt bewaakt de deur, de server beslist.', 'The access point guards the door, the server decides.'],
    ['Hetzelfde kan met een netwerkkabel, zodat een vreemd apparaat er niet zomaar op komt.', 'The same works with a network cable, so a strange device cannot simply get on.'],
  ],
  'bev-een-tunnel-door-internet': [
    ['Een VPN stopt elk pakketje in een versleuteld pakketje naar de VPN-server.', 'A VPN puts every packet in an encrypted packet to the VPN server.'],
    ['Een VPN verschuift het vertrouwen van je provider naar de VPN-server.', 'A VPN shifts trust from your provider to the VPN server.'],
    ['Een VPN beschermt de weg, niet de bestemming.', 'A VPN protects the road, not the destination.'],
  ],
  'bev-wireguard-van-binnen': [
    ['WireGuard is klein met opzet, zodat er weinig plekken voor fouten zijn.', 'WireGuard is small on purpose, so there are few places for mistakes.'],
    ['Elke openbare sleutel hoort bij vaste adressen, en een pakketje moet bij allebei passen.', 'Each public key belongs to fixed addresses, and a packet must match both.'],
    ['Wie geen goede sleutel heeft, krijgt geen antwoord.', 'Whoever has no good key gets no answer.'],
  ],
  'net-wachtwoordkluis': [
    ['Een wachtwoordkluis maakt en bewaart voor elke site een lang, willekeurig wachtwoord, zodat één lek de rest niet raakt.', 'A password safe makes and keeps a long, random password for every site, so one leak does not affect the rest.'],
    ['De kluis vult niets in op een nepsite met een ander adres, en dat is een waarschuwing.', 'The safe fills in nothing on a fake site with a different address, and that is a warning.'],
    ['De kluis is zo sterk als het hoofdwachtwoord: een lange zin die je nergens anders gebruikt.', 'The safe is as strong as the master password: a long sentence you use nowhere else.'],
  ],
  'net-account-terug': [
    ['Een account wordt overgenomen met een gelekt wachtwoord, een nepsite, een doorgestuurde code of je telefoonnummer.', 'An account is taken over with a leaked password, a fake site, a forwarded code or your phone number.'],
    ['Herstelcodes op papier zijn de nooduitgang als je telefoon of wachtwoord weg is.', 'Recovery codes on paper are the emergency exit when your phone or password is gone.'],
    ['Na het herstel: nieuw wachtwoord, alle apparaten uitloggen, herstelgegevens en doorstuurregels nakijken.', 'After recovery: new password, log out all devices, check recovery details and forwarding rules.'],
  ],
  'net-vak-inbreken-met-toestemming': [
    ['Bij een pentest valt een beveiliger systemen aan met toestemming, om lekken te vinden voordat een inbreker dat doet.', 'In a pentest a security tester attacks systems with permission, to find holes before an intruder does.'],
    ['Vooraf staat vast wat getest mag worden, wanneer en hoe ver; daarbuiten is het strafbaar.', 'Beforehand it is fixed what may be tested, when and how far; outside that it is a crime.'],
    ['Een lek zonder opdracht meld je bij de eigenaar, zonder verder te kijken dan nodig.', 'A hole found without an assignment you report to the owner, without looking further than needed.'],
  ],
  'net-vak-een-aanval-afhandelen': [
    ['Een aanval afhandelen gaat in stappen: ontdekken, indammen, opruimen, herstellen en terugkijken.', 'Handling an attack goes in steps: detect, contain, clean up, restore and look back.'],
    ['Eerst sporen veiligstellen, dan isoleren: in het geheugen zit bewijs dat bij uitzetten verdwijnt.', 'First secure traces, then isolate: the memory holds evidence that disappears when switched off.'],
    ['Een datalek meld je binnen 72 uur bij de Autoriteit Persoonsgegevens.', 'A data breach is reported within 72 hours to the Dutch Data Protection Authority.'],
  ],
  'net-vak-verdachte-software-bekijken': [
    ['Een verdacht bestand bekijk je van buiten of in een afgesloten zandbak, nooit op je gewone computer.', 'You examine a suspicious file from outside or in a sealed-off sandbox, never on your own computer.'],
    ['Statisch kijk je naar vingerafdruk en tekst; dynamisch zie je wat het programma doet en waar het contact zoekt.', 'Statically you look at fingerprint and text; dynamically you see what the program does and where it seeks contact.'],
    ['Gedeelde sporen laten andere organisaties dezelfde aanval herkennen.', 'Shared traces let other organisations recognise the same attack.'],
  ],
};
