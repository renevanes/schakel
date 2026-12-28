import { les } from '../../les.ts';

export default les({
  slug: "bev-als-een-certificaat-misgaat",
  titel: ["Als een certificaat misgaat", "When a certificate goes wrong"],
  doel: ["Ontdek wat er gebeurt als een geheime sleutel lekt of een uitgever een fout certificaat maakt, en wat DigiNotar ons leerde.", "Discover what happens when a secret key leaks or an issuer makes a wrong certificate, and what DigiNotar taught us."],
  leer: ["Lekt de geheime sleutel van een website, dan moet het certificaat ongeldig worden voordat het verloopt: intrekken. Je browser kon dat vragen aan de uitgever, maar dat bleek traag en lekte wat je bezocht. Daarom kiest de wereld nu vooral voor certificaten die heel kort geldig zijn. Bij DigiNotar in 2011 maakte een inbreker honderden nepcertificaten, en het bedrijf ging failliet.", "If a website’s secret key leaks, the certificate must become invalid before it expires: revoking. Your browser could ask the issuer, but that turned out slow and leaked what you visited. So the world now mainly chooses certificates that are valid for a very short time. At DigiNotar in 2011 an intruder made hundreds of fake certificates, and the company went bankrupt."],
  kaarten: [
    {
      kop: ["Intrekken", "Revoking"],
      tekst: ["Is de geheime sleutel van een website gestolen, dan kan de dief zich als die website voordoen tot het certificaat verloopt. Daarom kan de uitgever een certificaat eerder ongeldig verklaren. Dat heet intrekken. Het is als een gestolen bankpas: die blijft er echt uitzien, dus moet er ergens een lijst zijn met passen die niet meer gelden. De moeilijkheid zit niet in het blokkeren zelf, maar in iedereen op tijd laten weten dat het zo is.", "If a website’s secret key is stolen, the thief can pretend to be that website until the certificate expires. That is why the issuer can declare a certificate invalid early. That is called revoking. It is like a stolen bank card: it still looks real, so somewhere there has to be a list of cards that no longer count. The difficulty is not the blocking itself, but letting everyone know in time."],
      bouwer: ["De uitgever zet ingetrokken serienummers op een ondertekende lijst (Certificate Revocation List, CRL). Een tweede manier was een vraag per certificaat aan de uitgever: is dit nummer nog goed? Dat heet OCSP.", "The issuer puts revoked serial numbers on a signed list (Certificate Revocation List, CRL). A second way was a question per certificate to the issuer: is this number still good? That is called OCSP."],
      maker: ["Een CRL bevat per ingetrokken certificaat het serienummer, de datum en een reden, zoals keyCompromise. Browsers halen niet alle lijsten zelf op; Firefox gebruikt CRLite, een compacte samenvatting van alle lijsten in een paar megabyte, en Chrome een eigen kortere lijst (CRLSet).", "A CRL contains, per revoked certificate, the serial number, the date and a reason, such as keyCompromise. Browsers do not fetch all lists themselves; Firefox uses CRLite, a compact summary of all lists in a few megabytes, and Chrome its own shorter list (CRLSet)."]
    },
    {
      kop: ["Waarom vragen niet werkt", "Why asking does not work"],
      tekst: ["Als je browser bij elke website eerst de uitgever moet vragen of het certificaat nog goed is, wordt alles trager. En de uitgever ziet dan welke sites jij bezoekt. Kan je browser de uitgever niet bereiken, dan gaat hij meestal toch door. Daarom haalt je browser nu af en toe zelf één ingepakte lijst op met alles wat niet meer geldt. En certificaten krijgen een steeds kortere looptijd, zodat een fout vanzelf voorbijgaat.", "If your browser has to ask the issuer first for every website whether the certificate is still good, everything gets slower. And the issuer then sees which sites you visit. If your browser cannot reach the issuer, it usually carries on anyway. That is why your browser now and then fetches one packed list of everything that no longer counts. And certificates get an ever shorter lifetime, so that a mistake passes by itself."],
      bouwer: ["Dat laatste heet zacht falen (soft fail): een aanvaller die het OCSP-antwoord tegenhoudt, maakt de controle dus waardeloos. Een oplossing was dat de website het OCSP-antwoord zelf meestuurt (OCSP stapling), maar weinig sites deden dat goed.", "That last part is called soft fail: an attacker who blocks the OCSP answer makes the check worthless. One fix was for the website to send the OCSP answer itself (OCSP stapling), but few sites did that well."],
      maker: ["Let’s Encrypt zette zijn OCSP-dienst in augustus 2025 uit en geeft alleen nog CRL’s. Het idee: maak certificaten zo kort geldig dat intrekken bijna niet meer nodig is. Bij zes dagen is een gestolen sleutel na hooguit een week waardeloos.", "Let’s Encrypt switched off its OCSP service in August 2025 and now only gives CRLs. The idea: make certificates valid so briefly that revoking is hardly needed any more. With six days a stolen key is worthless after a week at most."]
    },
    {
      kop: ["DigiNotar, 2011", "DigiNotar, 2011"],
      tekst: ["DigiNotar was een Nederlandse uitgever, ook voor certificaten van de overheid. In 2011 brak iemand in en maakte meer dan 500 nepcertificaten, onder meer voor google.com. Daarmee werden mensen in Iran afgeluisterd. De eigen controle merkte het wel, maar het bedrijf vertelde het pas weken later. Browsers haalden DigiNotar uit hun lijst, overheidssites moesten halsoverkop over op een ander, en binnen een maand was het bedrijf failliet.", "DigiNotar was a Dutch issuer, also for government certificates. In 2011 someone broke in and made more than 500 fake certificates, including for google.com. People in Iran were eavesdropped on with them. Its own checks did notice, but the company only told people weeks later. Browsers removed DigiNotar from their list, government sites had to switch in a hurry, and within a month the company was bankrupt."],
      bouwer: ["Chrome merkte het, omdat Google zijn eigen certificaten in de browser had vastgezet (pinning): een ander certificaat voor google.com viel meteen op. Alle browsers haalden DigiNotar uit hun lijst, de overheid nam het beheer over en DigiD moest snel nieuwe certificaten krijgen.", "Chrome noticed, because Google had fixed its own certificates in the browser (pinning): another certificate for google.com stood out at once. All browsers removed DigiNotar from their list, the government took over control and DigiD had to get new certificates quickly."],
      maker: ["Het onderzoek door Fox-IT liet zien dat de inbreker al weken binnen was, dat alle servers met de CA-sleutels in één netwerk zaten met een zwak beheerderswachtwoord, en dat de logboeken gewist waren. Ongeveer 300.000 verschillende adressen, vooral in Iran, vroegen een OCSP-antwoord op voor het nep-googlecertificaat.", "The investigation by Fox-IT showed the intruder had been inside for weeks, that all servers with the CA keys were in one network with a weak administrator password, and that the logs had been wiped. About 300,000 different addresses, mostly in Iran, asked for an OCSP answer for the fake Google certificate."]
    },
    {
      kop: ["Wat we ervan leerden", "What we learned from it"],
      tekst: ["Na DigiNotar was duidelijk: elke uitgever kan voor elke naam een certificaat maken, en één slechte uitgever maakt het hele systeem zwak. Daarom kwamen er strengere regels en openbare logboeken van alle certificaten. In zo’n logboek kan iedereen meekijken: staat er een certificaat op jouw naam dat je nooit hebt aangevraagd, dan weet je het dezelfde dag. Je browser weigert er een dat niet in het logboek staat.", "After DigiNotar it was clear: every issuer can make a certificate for every name, and one bad issuer makes the whole system weak. That is why stricter rules came, and public logs of all certificates. Anyone can look in such a log: if there is a certificate in your name that you never requested, you know the same day. Your browser refuses one that is not in the log."],
      bouwer: ["Het belangrijkste antwoord werd Certificate Transparency: elk certificaat moet in openbare logboeken, zodat een eigenaar ziet als iemand anders er een voor zijn naam krijgt. Pinning door websites zelf (HPKP) werd juist afgeschaft, omdat sites zichzelf ermee buitensloten.", "The main answer became Certificate Transparency: every certificate must be in public logs, so an owner sees when someone else gets one for their name. Pinning by websites themselves (HPKP) was actually dropped, because sites locked themselves out with it."],
      maker: ["Andere lessen: CAA-regels in de DNS, verplichte controles vanaf meerdere plekken, en naamgrenzen (name constraints) waarmee een tussencertificaat alleen voor bijvoorbeeld .nl-namen mag ondertekenen. Apps pinnen soms nog wel op hun eigen servers.", "Other lessons: CAA records in DNS, required checks from several places, and name constraints with which an intermediate may only sign for, say, .nl names. Apps sometimes still pin to their own servers."]
    },
    {
      kop: ["Een voorbeeld: Heartbleed en intrekken", "An example: Heartbleed and revoking"],
      tekst: ["In 2014 bleek een fout in veel servers geheime sleutels te kunnen lekken. Honderdduizenden websites moesten een nieuw sleutelpaar maken en hun oude certificaat laten intrekken. Veel deden alleen het eerste. Maar een gestolen sleutel met een certificaat dat nog geldt, is voor een dief nog steeds bruikbaar. Pas met allebei de stappen is het klaar. Zo zie je dat herstellen vaak meer werk is dan het gat zelf dichten.", "In 2014 a bug in many servers turned out to be able to leak secret keys. Hundreds of thousands of websites had to make a new key pair and have their old certificate revoked. Many only did the first. But a stolen key with a certificate that is still valid remains useful to a thief. Only with both steps is it done. It shows that recovering is often more work than closing the hole itself."],
      bouwer: ["Een nieuw certificaat zonder het oude in te trekken helpt niet: de dief heeft nog steeds een geldig certificaat met de oude sleutel. Onderzoekers vonden dat maanden later nog veel lekke certificaten niet waren ingetrokken.", "A new certificate without revoking the old one does not help: the thief still has a valid certificate with the old key. Researchers found that months later many leaked certificates had still not been revoked."],
      maker: ["Na Heartbleed groeide de CRL van sommige uitgevers zo hard dat het ophalen ervan zelf een probleem werd. Ook dat werkte mee aan de keuze voor korte geldigheid: een kort certificaat dat je vergeet in te trekken, verloopt vanzelf.", "After Heartbleed some issuers’ CRLs grew so much that fetching them became a problem itself. That also pushed the choice for short validity: a short certificate you forget to revoke expires on its own."]
    },
    {
      kop: ["Een lijst die je browser zelf meekrijgt", "A list your browser receives itself"],
      tekst: ["Omdat vragen bij de uitgever traag is en je privacy kost, krijgen browsers nu zelf een lijst met ingetrokken certificaten. De browsermaker verzamelt alle intrekkingen, perst ze heel klein samen en stuurt ze een paar keer per dag mee met gewone updates. Je browser kijkt dan op je eigen apparaat of een certificaat op de lijst staat, zonder dat iemand weet welke website je bezoekt.", "Because asking the issuer is slow and costs your privacy, browsers now receive a list of revoked certificates themselves. The browser maker collects all revocations, squeezes them very small and sends them a few times a day with ordinary updates. Your browser then checks on your own device whether a certificate is on the list, without anyone knowing which website you visit."],
      bouwer: ["Er zijn honderden miljoenen geldige certificaten, en miljoenen ingetrokken. Een gewone lijst zou te groot zijn voor elke telefoon. Daarom gebruiken browsers een slimme samengeperste vorm die alleen kan zeggen: dit certificaat is ingetrokken, of niet. Sommige browsers nemen alleen de belangrijkste intrekkingen op, zoals die na een gestolen sleutel, en vertrouwen voor de rest op de korte geldigheid.", "There are hundreds of millions of valid certificates, and millions of revoked ones. An ordinary list would be too big for any phone. That is why browsers use a clever compressed form that can only say: this certificate is revoked, or not. Some browsers include only the most important revocations, such as those after a stolen key, and rely on short validity for the rest."],
      maker: ["OCSP-verzoeken lekken browsegedrag en falen vaak soft. Chrome gebruikt CRLSets, een gecureerde subset van intrekkingen; Firefox gebruikt CRLite, een cascade van Bloom-filters over alle certificaten uit CT-logs, die compact en zonder valse uitkomsten aangeeft of een certificaat is ingetrokken. Let’s Encrypt stopte in 2025 met OCSP en publiceert alleen nog CRL’s.", "OCSP requests leak browsing behaviour and often fail soft. Chrome uses CRLSets, a curated subset of revocations; Firefox uses CRLite, a cascade of Bloom filters over all certificates from CT logs, which states compactly and without false results whether a certificate is revoked. Let’s Encrypt ended OCSP in 2025 and now publishes only CRLs."]
    },
    {
      kop: ["Heartbleed van binnen", "Heartbleed from the inside"],
      tekst: ["Een server en je browser sturen elkaar soms een seintje om te laten weten dat ze er nog zijn: stuur dit woord terug, het is drie letters lang. Bij de fout heette het woord bijvoorbeeld HOI, maar zei de vraag dat het vierenzestigduizend letters lang was. De server controleerde dat niet, en stuurde HOI terug plus alles wat er toevallig achter in zijn geheugen stond, soms ook geheime sleutels.", "A server and your browser sometimes send each other a signal to say they are still there: send this word back, it is two letters long. With the bug the word was for example HI, but the request said it was sixty-four thousand letters long. The server did not check that, and sent back HI plus whatever happened to be behind it in its memory, sometimes including secret keys."],
      bouwer: ["Het geheugen dat terugkwam, was elke keer een ander stukje: wachtwoorden van andere bezoekers, inlogkoekjes, en bij sommige servers de geheime sleutel van het certificaat. Een aanvaller kon het zo vaak vragen als hij wilde, en de server hield niets bij in een logboek. Daarom moest na de reparatie elke getroffen website een nieuw sleutelpaar maken, een nieuw certificaat halen en het oude intrekken.", "The memory that came back was a different piece each time: passwords of other visitors, login cookies, and on some servers the certificate’s secret key. An attacker could ask as often as they wanted, and the server kept nothing in a logbook. That is why after the repair every affected website had to make a new key pair, get a new certificate and revoke the old one."],
      maker: ["Heartbleed (CVE-2014-0160) zat in de TLS-heartbeat-extensie van OpenSSL 1.0.1 tot 1.0.1f: de server kopieerde payload_length bytes zonder die te vergelijken met de werkelijke recordlengte, tot 64 KB per verzoek. Het lekken van privésleutels werd in de Cloudflare Challenge binnen een dag aangetoond. Het leidde tot massale herbelegging en intrekking, en tot het Core Infrastructure Initiative.", "Heartbleed (CVE-2014-0160) was in the TLS heartbeat extension of OpenSSL 1.0.1 to 1.0.1f: the server copied payload_length bytes without comparing it with the actual record length, up to 64 KB per request. Leaking private keys was demonstrated within a day in the Cloudflare Challenge. It led to mass reissuance and revocation, and to the Core Infrastructure Initiative."]
    }
  ],
  proef: {
    w: "intrekken",
    kop: ["Proefje: is dit certificaat nog goed?", "Try it: is this certificate still good?"],
    tekst: ["Het is 18 december 2026. Zeg bij elk certificaat of je browser het accepteert.", "It is 18 December 2026. Say for each certificate whether your browser accepts it."],
    opdracht: ["Zeg bij elk certificaat of je browser het accepteert.", "Say for each certificate whether your browser accepts it."]
  },
  vragen: [
    {
      q: ["Waarom wordt intrekken via een vraag aan de uitgever bijna niet meer gebruikt?", "Why is revoking through a question to the issuer hardly used any more?"],
      opts: [
        ["Het is traag, lekt wat je bezoekt en faalt zacht", "It is slow, leaks what you visit and fails softly"],
        ["Uitgevers mogen geen vragen meer beantwoorden", "Issuers are no longer allowed to answer questions"],
        ["Certificaten hebben geen serienummer meer", "Certificates no longer have a serial number"],
        ["Browsers kunnen geen handtekeningen controleren", "Browsers cannot check signatures"]
      ],
      a: 0,
      why: ["Een aanvaller kan het antwoord gewoon tegenhouden.", "An attacker can simply block the answer."]
    },
    {
      q: ["Wat kwam er na DigiNotar om zo’n inbraak te ontdekken of te beperken?", "What came after DigiNotar to discover or limit such a break-in?"],
      opts: [
        ["Openbare logboeken van alle certificaten", "Public logs of all certificates"],
        ["CAA-regels in de DNS", "CAA records in DNS"],
        ["Certificaten die tien jaar geldig zijn", "Certificates valid for ten years"],
        ["Websites zonder versleuteling", "Websites without encryption"]
      ],
      a: [0, 1],
      why: ["Meer zichtbaarheid en minder uitgevers per naam.", "More visibility and fewer issuers per name."],
      kind: "multiple"
    },
    {
      q: ["Een website heeft na een lek een nieuw certificaat, maar het oude niet ingetrokken. Wat is het probleem?", "After a leak a website has a new certificate, but did not revoke the old one. What is the problem?"],
      opts: [
        ["De dief kan het oude nog gebruiken tot het verloopt", "The thief can still use the old one until it expires"],
        ["Het nieuwe certificaat werkt pas na een maand", "The new certificate only works after a month"],
        ["Browsers accepteren nooit twee certificaten", "Browsers never accept two certificates"],
        ["De website verliest zijn naam", "The website loses its name"]
      ],
      a: 0,
      why: ["Een gestolen sleutel met een geldig certificaat is genoeg.", "A stolen key with a valid certificate is enough."]
    }
  ],
  kern: [
    ["Lekt een geheime sleutel, dan moet het certificaat ingetrokken worden voordat het verloopt.", "If a secret key leaks, the certificate must be revoked before it expires."],
    ["Nagaan bij de uitgever (OCSP) was traag en lekte wat je bezocht; korte geldigheid vervangt het.", "Checking with the issuer (OCSP) was slow and leaked what you visited; short validity replaces it."],
    ["Bij DigiNotar maakte een inbreker in 2011 honderden nepcertificaten; het bedrijf werd uit alle browsers gezet.", "At DigiNotar an intruder made hundreds of fake certificates in 2011; the company was removed from every browser."]
  ]
});
