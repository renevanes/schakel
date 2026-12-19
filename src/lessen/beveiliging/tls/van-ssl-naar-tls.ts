import { les } from '../../les';

export default les({
  slug: "bev-van-ssl-naar-tls",
  titel: ["Van SSL naar TLS", "From SSL to TLS"],
  doel: ["Volg hoe het slotje van 1995 tot nu vijf keer opnieuw gebouwd werd, en wat er telkens brak.", "Follow how the padlock was rebuilt five times from 1995 until now, and what broke each time."],
  leer: ["Netscape bedacht in 1995 SSL om winkelen op internet veilig te maken. Na fouten kwam SSL 3.0, en in 1999 nam een open werkgroep het over onder de naam TLS. Elke nieuwe versie haalde zwakke onderdelen weg na aanvallen als BEAST, POODLE en Heartbleed. TLS 1.3 uit 2018 is de versie van nu; SSL zelf is al tien jaar verboden, maar de naam zeggen we nog.", "Netscape came up with SSL in 1995 to make shopping on the internet safe. After mistakes came SSL 3.0, and in 1999 an open working group took it over under the name TLS. Each new version removed weak parts after attacks such as BEAST, POODLE and Heartbleed. TLS 1.3 from 2018 is the current version; SSL itself has been forbidden for ten years, but we still say the name."],
  kaarten: [
    {
      kop: ["Netscape en de eerste webwinkels", "Netscape and the first web shops"],
      tekst: ["In 1995 was Netscape de browser die bijna iedereen gebruikte. Om betalen op internet mogelijk te maken, bouwden ze een laag die het gesprek met een website versleutelt. Ze noemden het Secure Sockets Layer: SSL.", "In 1995 Netscape was the browser almost everyone used. To make paying on the internet possible, they built a layer that encrypts the conversation with a website. They called it Secure Sockets Layer: SSL."],
      bouwer: ["SSL 1.0 is nooit uitgebracht, omdat er te veel fouten in zaten. SSL 2.0 kwam in 1995 en had ook ernstige zwakten, zoals een handdruk die een aanvaller kon terugduwen naar zwakke versleuteling. In 1996 volgde SSL 3.0, helemaal opnieuw ontworpen.", "SSL 1.0 was never released, because it had too many mistakes. SSL 2.0 came in 1995 and also had serious weaknesses, such as a handshake an attacker could push back to weak encryption. In 1996 came SSL 3.0, completely redesigned."],
      maker: ["De Verenigde Staten stonden toen alleen zwakke sleutels toe voor export: 40 bits. Browsers buiten de VS hadden daarom export-versleuteling. Twintig jaar later konden aanvallen als FREAK en Logjam (2015) moderne servers nog steeds naar die exportsleutels terugduwen.", "The United States then only allowed weak keys for export: 40 bits. Browsers outside the US therefore had export encryption. Twenty years later attacks like FREAK and Logjam (2015) could still push modern servers back to those export keys."]
    },
    {
      kop: ["Van SSL naar TLS", "From SSL to TLS"],
      tekst: ["In 1999 nam een open groep van internetbouwers het over. Om te laten zien dat het niet meer alleen van Netscape was, kreeg het een nieuwe naam: Transport Layer Security, TLS. Van binnen leek TLS 1.0 sterk op SSL 3.0.", "In 1999 an open group of internet builders took it over. To show it no longer belonged to Netscape alone, it got a new name: Transport Layer Security, TLS. Inside, TLS 1.0 looked a lot like SSL 3.0."],
      bouwer: ["Daarna kwamen TLS 1.1 (2006), TLS 1.2 (2008) en TLS 1.3 (2018), allemaal vastgelegd door de IETF. TLS 1.0 en 1.1 zijn sinds 2021 officieel afgeschreven. Bijna alle verbindingen gebruiken nu TLS 1.3.", "Then came TLS 1.1 (2006), TLS 1.2 (2008) and TLS 1.3 (2018), all laid down by the IETF. TLS 1.0 and 1.1 have been officially retired since 2021. Almost all connections now use TLS 1.3."],
      maker: ["In TLS 1.2 kon je kiezen uit honderden combinaties van sleutelafspraak, versleuteling en vingerafdruk. TLS 1.3 houdt er vijf over, allemaal met AEAD en voorwaartse geheimhouding. Het ontwerp werd voor het eerst vooraf wiskundig nagerekend door onderzoekers.", "In TLS 1.2 you could choose from hundreds of combinations of key agreement, encryption and fingerprint. TLS 1.3 keeps five, all with AEAD and forward secrecy. For the first time the design was mathematically checked in advance by researchers."]
    },
    {
      kop: ["Wat er brak", "What broke"],
      tekst: ["Steeds vonden onderzoekers manieren om versleutelde stukjes te raden of geheimen uit een server te halen. Na elke aanval werd een onderdeel weggehaald of een versie afgeschreven.", "Again and again researchers found ways to guess encrypted pieces or get secrets out of a server. After each attack a part was removed or a version retired."],
      bouwer: ["BEAST (2011) en POODLE (2014) misbruikten de manier waarop TLS 1.0 en SSL 3.0 blokken aan elkaar reeg en opvulden; na POODLE werd SSL 3.0 overal uitgezet. Heartbleed (2014) was geen fout in de afspraak zelf, maar in OpenSSL: een server stuurde stukjes geheugen terug, soms met de geheime sleutel.", "BEAST (2011) and POODLE (2014) abused the way TLS 1.0 and SSL 3.0 chained and padded blocks; after POODLE SSL 3.0 was switched off everywhere. Heartbleed (2014) was not a mistake in the protocol itself, but in OpenSSL: a server sent back pieces of memory, sometimes with the secret key."],
      maker: ["Bij Heartbleed vroeg de aanvaller in een hartslagbericht (heartbeat) om 64 kilobyte terug, terwijl hij maar 1 byte meestuurde. OpenSSL controleerde de lengte niet en kopieerde 64 kilobyte uit het geheugen. Eén ontbrekende controle in code van twee jaar oud, in software die op een groot deel van alle webservers draaide.", "With Heartbleed the attacker asked in a heartbeat message for 64 kilobytes back, while sending only 1 byte. OpenSSL did not check the length and copied 64 kilobytes from memory. One missing check in two-year-old code, in software that ran on a large share of all web servers."]
    },
    {
      kop: ["Waarom we nog SSL zeggen", "Why we still say SSL"],
      tekst: ["SSL bestaat al jaren niet meer, maar veel mensen en winkels zeggen nog SSL-certificaat. Bedoeld wordt een certificaat voor TLS. Het certificaat zelf is trouwens gewoon hetzelfde: alleen de afspraak eromheen is veranderd.", "SSL has not existed for years, but many people and shops still say SSL certificate. What they mean is a certificate for TLS. The certificate itself is actually the same: only the protocol around it has changed."],
      bouwer: ["Een server die nog SSL 3.0 of TLS 1.0 aanbiedt, krijgt bij een test een onvoldoende. Browsers weigeren TLS 1.0 en 1.1 sinds 2020. Websites met oude apparaten, zoals betaalautomaten, hielden het het langst vol.", "A server that still offers SSL 3.0 or TLS 1.0 gets a fail in a test. Browsers have refused TLS 1.0 and 1.1 since 2020. Websites with old devices, such as payment terminals, held out the longest."],
      maker: ["Een nieuwe versie uitrollen bleek lastig: veel kastjes onderweg (middleboxes) gooiden onbekende versienummers weg. Daarom doet TLS 1.3 zich in het eerste bericht voor als TLS 1.2 en noemt het de echte versie in een uitbreiding (supported_versions).", "Rolling out a new version turned out hard: many boxes on the way (middleboxes) threw away unknown version numbers. That is why TLS 1.3 pretends to be TLS 1.2 in the first message and names the real version in an extension (supported_versions)."]
    },
    {
      kop: ["Een voorbeeld: een oude server testen", "An example: testing an old server"],
      tekst: ["Je test de website van een vereniging met een online test. Die zegt: TLS 1.0 en 1.1 staan nog aan. Je zet die uit, en de site werkt in elke moderne browser nog net zo goed, maar is sterker.", "You test a club’s website with an online test. It says: TLS 1.0 and 1.1 are still on. You switch them off, and the site still works just as well in every modern browser, but is stronger."],
      bouwer: ["De test kijkt ook naar het certificaat, de keten, welke versleuteling de server als eerste kiest en of HSTS aanstaat. Een A-score haal je met alleen TLS 1.2 en 1.3, sterke versleuteling en een complete keten.", "The test also looks at the certificate, the chain, which encryption the server chooses first and whether HSTS is on. You get an A score with only TLS 1.2 and 1.3, strong encryption and a complete chain."],
      maker: ["In de configuratie van een webserver is dat een paar regels, bijvoorbeeld ssl_protocols TLSv1.2 TLSv1.3; in nginx. De naam van de instelling begint nog steeds met ssl: ook in code leeft de oude naam door.", "In a web server’s configuration that is a few lines, for example ssl_protocols TLSv1.2 TLSv1.3; in nginx. The name of the setting still starts with ssl: the old name lives on in code too."]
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
