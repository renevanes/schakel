import { les } from '../../les.ts';

export default les({
  slug: "bev-van-ssl-naar-tls",
  titel: ["Van SSL naar TLS", "From SSL to TLS"],
  doel: ["Volg hoe het slotje van 1995 tot nu vijf keer opnieuw gebouwd werd, en wat er telkens brak.", "Follow how the padlock was rebuilt five times from 1995 until now, and what broke each time."],
  leer: ["Netscape bedacht in 1995 SSL om winkelen op internet veilig te maken. Na fouten kwam SSL 3.0, en in 1999 nam een open werkgroep het over onder de naam TLS. Elke nieuwe versie haalde zwakke onderdelen weg na aanvallen als BEAST, POODLE en Heartbleed. TLS 1.3 uit 2018 is de versie van nu; SSL zelf is al tien jaar verboden, maar de naam zeggen we nog.", "Netscape came up with SSL in 1995 to make shopping on the internet safe. After mistakes came SSL 3.0, and in 1999 an open working group took it over under the name TLS. Each new version removed weak parts after attacks such as BEAST, POODLE and Heartbleed. TLS 1.3 from 2018 is the current version; SSL itself has been forbidden for ten years, but we still say the name."],
  kaarten: [
    {
      kop: ["Netscape en de eerste webwinkels", "Netscape and the first web shops"],
      tekst: ["In 1995 was Netscape de browser die bijna iedereen gebruikte. Om betalen op internet mogelijk te maken, bouwden ze een laag die het gesprek met een website versleutelt. Ze noemden het Secure Sockets Layer: SSL. De eerste versie kwam nooit naar buiten, omdat er meteen gaten in werden gevonden. Bij de tweede ging het ook mis. Pas versie 3, een jaar later, hield jarenlang stand. Zo gaat het vaker: veilig worden dingen pas door ze te laten aanvallen.", "In 1995 Netscape was the browser almost everyone used. To make paying on the internet possible, they built a layer that encrypts the conversation with a website. They called it Secure Sockets Layer: SSL. The first version never came out, because holes were found in it at once. The second went wrong too. Only version 3, a year later, held up for years. It often goes like that: things only become safe by letting them be attacked."],
      bouwer: ["SSL 1.0 is nooit uitgebracht, omdat er te veel fouten in zaten. SSL 2.0 kwam in 1995 en had ook ernstige zwakten, zoals een handdruk die een aanvaller kon terugduwen naar zwakke versleuteling. In 1996 volgde SSL 3.0, helemaal opnieuw ontworpen.", "SSL 1.0 was never released, because it had too many mistakes. SSL 2.0 came in 1995 and also had serious weaknesses, such as a handshake an attacker could push back to weak encryption. In 1996 came SSL 3.0, completely redesigned."],
      maker: ["De Verenigde Staten stonden toen alleen zwakke sleutels toe voor export: 40 bits. Browsers buiten de VS hadden daarom export-versleuteling. Twintig jaar later konden aanvallen als FREAK en Logjam (2015) moderne servers nog steeds naar die exportsleutels terugduwen.", "The United States then only allowed weak keys for export: 40 bits. Browsers outside the US therefore had export encryption. Twenty years later attacks like FREAK and Logjam (2015) could still push modern servers back to those export keys."]
    },
    {
      kop: ["Van SSL naar TLS", "From SSL to TLS"],
      tekst: ["In 1999 nam een open groep van internetbouwers het over. Om te laten zien dat het niet meer alleen van Netscape was, kreeg het een nieuwe naam: Transport Layer Security, TLS. Van binnen leek TLS 1.0 sterk op SSL 3.0. De verandering was dus vooral wie erover ging. Sindsdien kan iedereen meelezen en meepraten over elke nieuwe versie, en is het geen bezit van één bedrijf meer.", "In 1999 an open group of internet builders took it over. To show it no longer belonged to Netscape alone, it got a new name: Transport Layer Security, TLS. Inside, TLS 1.0 looked a lot like SSL 3.0. So the main change was who was in charge. Since then anyone can read along and have a say in every new version, and it no longer belongs to one company."],
      bouwer: ["Daarna kwamen TLS 1.1 (2006), TLS 1.2 (2008) en TLS 1.3 (2018), allemaal vastgelegd door de IETF. TLS 1.0 en 1.1 zijn sinds 2021 officieel afgeschreven. Bijna alle verbindingen gebruiken nu TLS 1.3.", "Then came TLS 1.1 (2006), TLS 1.2 (2008) and TLS 1.3 (2018), all laid down by the IETF. TLS 1.0 and 1.1 have been officially retired since 2021. Almost all connections now use TLS 1.3."],
      maker: ["In TLS 1.2 kon je kiezen uit honderden combinaties van sleutelafspraak, versleuteling en vingerafdruk. TLS 1.3 houdt er vijf over, allemaal met AEAD en voorwaartse geheimhouding. Het ontwerp werd voor het eerst vooraf wiskundig nagerekend door onderzoekers.", "In TLS 1.2 you could choose from hundreds of combinations of key agreement, encryption and fingerprint. TLS 1.3 keeps five, all with AEAD and forward secrecy. For the first time the design was mathematically checked in advance by researchers."]
    },
    {
      kop: ["Wat er brak", "What broke"],
      tekst: ["Steeds vonden onderzoekers manieren om versleutelde stukjes te raden of geheimen uit een server te halen. Na elke aanval werd een onderdeel weggehaald of een versie afgeschreven. Dat klinkt als een reeks mislukkingen, maar het is juist hoe het hoort: beter dat iemand het openbaar vertelt dan dat een dief het stil gebruikt. Vaak ging het mis omdat men iets ouds nog aan liet staan, voor een handvol heel oude apparaten.", "Again and again researchers found ways to guess encrypted pieces or get secrets out of a server. After each attack a part was removed or a version retired. That sounds like a string of failures, but it is exactly how it should be: better that someone tells it publicly than that a thief uses it quietly. Often it went wrong because something old was left on, for a handful of very old devices."],
      bouwer: ["BEAST (2011) en POODLE (2014) misbruikten de manier waarop TLS 1.0 en SSL 3.0 blokken aan elkaar reeg en opvulden; na POODLE werd SSL 3.0 overal uitgezet. Heartbleed (2014) was geen fout in de afspraak zelf, maar in OpenSSL: een server stuurde stukjes geheugen terug, soms met de geheime sleutel.", "BEAST (2011) and POODLE (2014) abused the way TLS 1.0 and SSL 3.0 chained and padded blocks; after POODLE SSL 3.0 was switched off everywhere. Heartbleed (2014) was not a mistake in the protocol itself, but in OpenSSL: a server sent back pieces of memory, sometimes with the secret key."],
      maker: ["Bij Heartbleed vroeg de aanvaller in een hartslagbericht (heartbeat) om 64 kilobyte terug, terwijl hij maar 1 byte meestuurde. OpenSSL controleerde de lengte niet en kopieerde 64 kilobyte uit het geheugen. Eén ontbrekende controle in code van twee jaar oud, in software die op een groot deel van alle webservers draaide.", "With Heartbleed the attacker asked in a heartbeat message for 64 kilobytes back, while sending only 1 byte. OpenSSL did not check the length and copied 64 kilobytes from memory. One missing check in two-year-old code, in software that ran on a large share of all web servers."]
    },
    {
      kop: ["Waarom we nog SSL zeggen", "Why we still say SSL"],
      tekst: ["SSL bestaat al jaren niet meer, maar veel mensen en winkels zeggen nog SSL-certificaat. Bedoeld wordt een certificaat voor TLS. Het certificaat zelf is trouwens gewoon hetzelfde: alleen de afspraak eromheen is veranderd. Je kent dat van de telefoon ophangen, terwijl er al lang geen haak meer is. Verkoopt iemand je een duurder SSL-certificaat dat veiliger zou zijn, dan klopt dat niet: de versleuteling is overal gelijk.", "SSL has not existed for years, but many people and shops still say SSL certificate. What they mean is a certificate for TLS. The certificate itself is actually the same: only the protocol around it has changed. You know this from hanging up the phone, while there has long been no hook. If someone sells you a dearer SSL certificate that is supposedly safer, that is not true: the encryption is the same everywhere."],
      bouwer: ["Een server die nog SSL 3.0 of TLS 1.0 aanbiedt, krijgt bij een test een onvoldoende. Browsers weigeren TLS 1.0 en 1.1 sinds 2020. Websites met oude apparaten, zoals betaalautomaten, hielden het het langst vol.", "A server that still offers SSL 3.0 or TLS 1.0 gets a fail in a test. Browsers have refused TLS 1.0 and 1.1 since 2020. Websites with old devices, such as payment terminals, held out the longest."],
      maker: ["Een nieuwe versie uitrollen bleek lastig: veel kastjes onderweg (middleboxes) gooiden onbekende versienummers weg. Daarom doet TLS 1.3 zich in het eerste bericht voor als TLS 1.2 en noemt het de echte versie in een uitbreiding (supported_versions).", "Rolling out a new version turned out hard: many boxes on the way (middleboxes) threw away unknown version numbers. That is why TLS 1.3 pretends to be TLS 1.2 in the first message and names the real version in an extension (supported_versions)."]
    },
    {
      kop: ["Een voorbeeld: een oude server testen", "An example: testing an old server"],
      tekst: ["Je test de website van een vereniging met een online test. Die zegt: TLS 1.0 en 1.1 staan nog aan. Je zet die uit, en de site werkt in elke moderne browser nog net zo goed, maar is sterker. Een enkeling met een telefoon van tien jaar oud komt er dan niet meer op. Dat is een keuze die je bewust maakt: voor een paar bezoekers de deur open laten staan, of iedereen beter beschermen.", "You test a club’s website with an online test. It says: TLS 1.0 and 1.1 are still on. You switch them off, and the site still works just as well in every modern browser, but is stronger. The odd person with a ten-year-old phone then can no longer get in. That is a choice you make on purpose: leave the door ajar for a few visitors, or protect everyone better."],
      bouwer: ["De test kijkt ook naar het certificaat, de keten, welke versleuteling de server als eerste kiest en of HSTS aanstaat. Een A-score haal je met alleen TLS 1.2 en 1.3, sterke versleuteling en een complete keten.", "The test also looks at the certificate, the chain, which encryption the server chooses first and whether HSTS is on. You get an A score with only TLS 1.2 and 1.3, strong encryption and a complete chain."],
      maker: ["In de configuratie van een webserver is dat een paar regels, bijvoorbeeld ssl_protocols TLSv1.2 TLSv1.3; in nginx. De naam van de instelling begint nog steeds met ssl: ook in code leeft de oude naam door.", "In a web server’s configuration that is a few lines, for example ssl_protocols TLSv1.2 TLSv1.3; in nginx. The name of the setting still starts with ssl: the old name lives on in code too."]
    },
    {
      kop: ["Terugduwen naar een oude versie", "Pushing back to an old version"],
      tekst: ["Een slimme aanval werkte zo: als de verbinding misging, probeerden browsers het opnieuw met een oudere versie. Een aanvaller in het midden liet de verbinding expres mislukken, tot de browser op het oude SSL 3.0 uitkwam. Daar zat een zwakte in waarmee hij inlogkoekjes letter voor letter kon raden. Daarna zetten alle browsers en websites SSL 3.0 voorgoed uit.", "A clever attack worked like this: when the connection failed, browsers tried again with an older version. An attacker in the middle deliberately made the connection fail, until the browser ended up on the old SSL 3.0. That had a weakness with which the attacker could guess login cookies letter by letter. After that all browsers and websites switched SSL 3.0 off for good."],
      bouwer: ["Het probleem was dat de browser zelf terugviel, zonder te weten of dat nodig was. Nu zit er een beveiliging in de handdruk: de browser zegt welke versie hij het liefst wil, en dat stuk wordt aan het eind meegerekend in de controle. Probeert iemand onderweg een oudere versie af te dwingen, dan klopt de controle niet en stopt de verbinding.", "The problem was that the browser itself fell back, without knowing whether that was needed. Now there is a protection in the handshake: the browser says which version it prefers, and that part is included in the check at the end. If someone on the way tries to force an older version, the check does not match and the connection stops."],
      maker: ["POODLE (Möller, Duong, Kotowicz, oktober 2014) misbruikte niet-deterministische CBC-opvulling in SSL 3.0, gecombineerd met de downgrade-dans van browsers; circa 256 verzoeken per byte lekten cookiebytes. Tegenmaatregel was TLS_FALLBACK_SCSV (RFC 7507) en het uitzetten van SSL 3.0 (RFC 7568). TLS 1.3 beschermt tegen downgrade met een speciale waarde in ServerHello.random.", "POODLE (Möller, Duong, Kotowicz, October 2014) abused non-deterministic CBC padding in SSL 3.0, combined with the browsers’ downgrade dance; about 256 requests per byte leaked cookie bytes. The countermeasure was TLS_FALLBACK_SCSV (RFC 7507) and switching off SSL 3.0 (RFC 7568). TLS 1.3 protects against downgrade with a special value in ServerHello.random."]
    },
    {
      kop: ["Van uitzondering naar gewoonte", "From exception to habit"],
      tekst: ["Tien jaar geleden had ongeveer de helft van de webpagina’s een slotje. Alleen banken en webwinkels namen de moeite. Nu gaat meer dan negen op de tien pagina’s die je opent versleuteld. Dat kwam door gratis certificaten, doordat browsers onversleutelde sites als Niet veilig gingen tonen, en doordat zoekmachines versleutelde sites een beetje voortrokken.", "Ten years ago about half of web pages had a padlock. Only banks and web shops took the trouble. Now more than nine out of ten pages you open are encrypted. That was thanks to free certificates, to browsers starting to show unencrypted sites as Not secure, and to search engines slightly favouring encrypted sites."],
      bouwer: ["Een slotje werd zo de gewone toestand. Daarom laten sommige browsers het slotje nu juist weg, en tonen ze alleen nog een waarschuwing als een site níet versleuteld is. Het slotje gaf mensen namelijk het idee dat een site te vertrouwen was, terwijl het alleen zegt dat de verbinding dicht is. Een waarschuwing bij het afwijkende werkt beter dan een beloning voor het gewone.", "A padlock thus became the normal state. That is why some browsers now leave the padlock out, and only show a warning when a site is not encrypted. The padlock gave people the idea that a site could be trusted, while it only says that the connection is closed. A warning for the exception works better than a reward for the normal."],
      maker: ["Volgens Chrome-telemetrie steeg het aandeel paginaladingen via HTTPS op Windows van circa 40-50 procent in 2015 naar ruim 90 procent rond 2020. Chrome markeerde HTTP vanaf versie 68 (2018) als Niet veilig en verving in 2023 het slotje door een neutraal tune-icoon. Chrome werkt toe naar standaard HTTPS-first, met een waarschuwing vóór elke HTTP-navigatie.", "According to Chrome telemetry, the share of page loads over HTTPS on Windows rose from about 40 to 50 percent in 2015 to over 90 percent around 2020. Chrome marked HTTP as Not secure from version 68 (2018) and in 2023 replaced the padlock with a neutral tune icon. Chrome is moving towards HTTPS-first by default, with a warning before every HTTP navigation."]
    }
  ],
  proef: {
    w: "tijdlijn",
    kop: ["Proefje: van oud naar nieuw", "Try it: from old to new"],
    tekst: ["Zet de versies van het slotje op volgorde, van de oudste tot de nieuwste.", "Put the versions of the padlock in order, from the oldest to the newest."],
    opdracht: ["Zet alle versies in de goede volgorde.", "Put all versions in the right order."]
  },
  vragen: [
    {
      q: ["Zet de versies op volgorde, van oud naar nieuw.", "Put the versions in order, from old to new."],
      opts: [
        ["SSL 2.0", "SSL 2.0"],
        ["SSL 3.0", "SSL 3.0"],
        ["TLS 1.0", "TLS 1.0"],
        ["TLS 1.2", "TLS 1.2"],
        ["TLS 1.3", "TLS 1.3"]
      ],
      why: ["TLS 1.3 kwam in 2018.", "TLS 1.3 came in 2018."],
      kind: "order"
    },
    {
      q: ["Wat ging er mis bij Heartbleed?", "What went wrong with Heartbleed?"],
      opts: [
        ["OpenSSL stuurde ongecontroleerd geheugen terug", "OpenSSL sent back unchecked memory"],
        ["De versleuteling van TLS 1.3 bleek te kraken", "The encryption of TLS 1.3 turned out to be crackable"],
        ["Een uitgever maakte nepcertificaten voor Google", "An issuer made fake certificates for Google"],
        ["Browsers vergaten het slotje te tonen", "Browsers forgot to show the padlock"]
      ],
      a: 0,
      why: ["Een fout in de code, niet in de afspraak.", "A mistake in the code, not in the protocol."]
    },
    {
      q: ["Waarom heet een certificaat voor TLS vaak nog een SSL-certificaat?", "Why is a certificate for TLS often still called an SSL certificate?"],
      opts: [
        ["De oude naam is blijven hangen", "The old name has stuck"],
        ["Het certificaat gebruikt nog SSL 3.0", "The certificate still uses SSL 3.0"],
        ["TLS werkt alleen met oude certificaten", "TLS only works with old certificates"],
        ["SSL is de nieuwste versie", "SSL is the newest version"]
      ],
      a: 0,
      why: ["SSL zelf is al lang uitgezet.", "SSL itself was switched off long ago."]
    }
  ],
  kern: [
    ["SSL kwam in 1995 van Netscape; vanaf 1999 heet de opvolger TLS.", "SSL came from Netscape in 1995; from 1999 the successor is called TLS."],
    ["Na aanvallen als POODLE en Heartbleed werden zwakke onderdelen en versies uitgezet.", "After attacks such as POODLE and Heartbleed weak parts and versions were switched off."],
    ["TLS 1.3 uit 2018 is de versie van nu; SSL bestaat alleen nog als naam.", "TLS 1.3 from 2018 is the current version; SSL only lives on as a name."]
  ]
});
