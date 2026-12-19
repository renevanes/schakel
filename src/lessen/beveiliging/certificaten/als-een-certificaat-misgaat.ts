import { les } from '../../les';

export default les({
  slug: "bev-als-een-certificaat-misgaat",
  titel: ["Als een certificaat misgaat", "When a certificate goes wrong"],
  doel: ["Ontdek wat er gebeurt als een geheime sleutel lekt of een uitgever een fout certificaat maakt, en wat DigiNotar ons leerde.", "Discover what happens when a secret key leaks or an issuer makes a wrong certificate, and what DigiNotar taught us."],
  leer: ["Lekt de geheime sleutel van een website, dan moet het certificaat ongeldig worden voordat het verloopt: intrekken. Je browser kon dat vragen aan de uitgever, maar dat bleek traag en lekte wat je bezocht. Daarom kiest de wereld nu vooral voor certificaten die heel kort geldig zijn. Bij DigiNotar in 2011 maakte een inbreker honderden nepcertificaten, en het bedrijf ging failliet.", "If a website’s secret key leaks, the certificate must become invalid before it expires: revoking. Your browser could ask the issuer, but that turned out slow and leaked what you visited. So the world now mainly chooses certificates that are valid for a very short time. At DigiNotar in 2011 an intruder made hundreds of fake certificates, and the company went bankrupt."],
  kaarten: [
    {
      kop: ["Intrekken", "Revoking"],
      tekst: ["Is de geheime sleutel van een website gestolen, dan kan de dief zich als die website voordoen tot het certificaat verloopt. Daarom kan de uitgever een certificaat eerder ongeldig verklaren. Dat heet intrekken.", "If a website’s secret key is stolen, the thief can pretend to be that website until the certificate expires. That is why the issuer can declare a certificate invalid early. That is called revoking."],
      bouwer: ["De uitgever zet ingetrokken serienummers op een ondertekende lijst (Certificate Revocation List, CRL). Een tweede manier was een vraag per certificaat aan de uitgever: is dit nummer nog goed? Dat heet OCSP.", "The issuer puts revoked serial numbers on a signed list (Certificate Revocation List, CRL). A second way was a question per certificate to the issuer: is this number still good? That is called OCSP."],
      maker: ["Een CRL bevat per ingetrokken certificaat het serienummer, de datum en een reden, zoals keyCompromise. Browsers halen niet alle lijsten zelf op; Firefox gebruikt CRLite, een compacte samenvatting van alle lijsten in een paar megabyte, en Chrome een eigen kortere lijst (CRLSet).", "A CRL contains, per revoked certificate, the serial number, the date and a reason, such as keyCompromise. Browsers do not fetch all lists themselves; Firefox uses CRLite, a compact summary of all lists in a few megabytes, and Chrome its own shorter list (CRLSet)."]
    },
    {
      kop: ["Waarom vragen niet werkt", "Why asking does not work"],
      tekst: ["Als je browser bij elke website eerst de uitgever moet vragen of het certificaat nog goed is, wordt alles trager. En de uitgever ziet dan welke sites jij bezoekt. Kan je browser de uitgever niet bereiken, dan gaat hij meestal toch door.", "If your browser has to ask the issuer first for every website whether the certificate is still good, everything gets slower. And the issuer then sees which sites you visit. If your browser cannot reach the issuer, it usually carries on anyway."],
      bouwer: ["Dat laatste heet zacht falen (soft fail): een aanvaller die het OCSP-antwoord tegenhoudt, maakt de controle dus waardeloos. Een oplossing was dat de website het OCSP-antwoord zelf meestuurt (OCSP stapling), maar weinig sites deden dat goed.", "That last part is called soft fail: an attacker who blocks the OCSP answer makes the check worthless. One fix was for the website to send the OCSP answer itself (OCSP stapling), but few sites did that well."],
      maker: ["Let’s Encrypt zette zijn OCSP-dienst in augustus 2025 uit en geeft alleen nog CRL’s. Het idee: maak certificaten zo kort geldig dat intrekken bijna niet meer nodig is. Bij zes dagen is een gestolen sleutel na hooguit een week waardeloos.", "Let’s Encrypt switched off its OCSP service in August 2025 and now only gives CRLs. The idea: make certificates valid so briefly that revoking is hardly needed any more. With six days a stolen key is worthless after a week at most."]
    },
    {
      kop: ["DigiNotar, 2011", "DigiNotar, 2011"],
      tekst: ["DigiNotar was een Nederlandse uitgever, ook voor certificaten van de overheid. In 2011 brak iemand in en maakte meer dan 500 nepcertificaten, onder meer voor google.com. Daarmee werden mensen in Iran afgeluisterd.", "DigiNotar was a Dutch issuer, also for government certificates. In 2011 someone broke in and made more than 500 fake certificates, including for google.com. People in Iran were eavesdropped on with them."],
      bouwer: ["Chrome merkte het, omdat Google zijn eigen certificaten in de browser had vastgezet (pinning): een ander certificaat voor google.com viel meteen op. Alle browsers haalden DigiNotar uit hun lijst, de overheid nam het beheer over en DigiD moest snel nieuwe certificaten krijgen.", "Chrome noticed, because Google had fixed its own certificates in the browser (pinning): another certificate for google.com stood out at once. All browsers removed DigiNotar from their list, the government took over control and DigiD had to get new certificates quickly."],
      maker: ["Het onderzoek door Fox-IT liet zien dat de inbreker al weken binnen was, dat alle servers met de CA-sleutels in één netwerk zaten met een zwak beheerderswachtwoord, en dat de logboeken gewist waren. Ongeveer 300.000 verschillende adressen, vooral in Iran, vroegen een OCSP-antwoord op voor het nep-googlecertificaat.", "The investigation by Fox-IT showed the intruder had been inside for weeks, that all servers with the CA keys were in one network with a weak administrator password, and that the logs had been wiped. About 300,000 different addresses, mostly in Iran, asked for an OCSP answer for the fake Google certificate."]
    },
    {
      kop: ["Wat we ervan leerden", "What we learned from it"],
      tekst: ["Na DigiNotar was duidelijk: elke uitgever kan voor elke naam een certificaat maken, en één slechte uitgever maakt het hele systeem zwak. Daarom kwamen er strengere regels en openbare logboeken van alle certificaten.", "After DigiNotar it was clear: every issuer can make a certificate for every name, and one bad issuer makes the whole system weak. That is why stricter rules came, and public logs of all certificates."],
      bouwer: ["Het belangrijkste antwoord werd Certificate Transparency: elk certificaat moet in openbare logboeken, zodat een eigenaar ziet als iemand anders er een voor zijn naam krijgt. Pinning door websites zelf (HPKP) werd juist afgeschaft, omdat sites zichzelf ermee buitensloten.", "The main answer became Certificate Transparency: every certificate must be in public logs, so an owner sees when someone else gets one for their name. Pinning by websites themselves (HPKP) was actually dropped, because sites locked themselves out with it."],
      maker: ["Andere lessen: CAA-regels in de DNS, verplichte controles vanaf meerdere plekken, en naamgrenzen (name constraints) waarmee een tussencertificaat alleen voor bijvoorbeeld .nl-namen mag ondertekenen. Apps pinnen soms nog wel op hun eigen servers.", "Other lessons: CAA records in DNS, required checks from several places, and name constraints with which an intermediate may only sign for, say, .nl names. Apps sometimes still pin to their own servers."]
    },
    {
      kop: ["Een voorbeeld: Heartbleed en intrekken", "An example: Heartbleed and revoking"],
      tekst: ["In 2014 bleek een fout in veel servers geheime sleutels te kunnen lekken. Honderdduizenden websites moesten een nieuw sleutelpaar maken en hun oude certificaat laten intrekken. Veel deden alleen het eerste.", "In 2014 a bug in many servers turned out to be able to leak secret keys. Hundreds of thousands of websites had to make a new key pair and have their old certificate revoked. Many only did the first."],
      bouwer: ["Een nieuw certificaat zonder het oude in te trekken helpt niet: de dief heeft nog steeds een geldig certificaat met de oude sleutel. Onderzoekers vonden dat maanden later nog veel lekke certificaten niet waren ingetrokken.", "A new certificate without revoking the old one does not help: the thief still has a valid certificate with the old key. Researchers found that months later many leaked certificates had still not been revoked."],
      maker: ["Na Heartbleed groeide de CRL van sommige uitgevers zo hard dat het ophalen ervan zelf een probleem werd. Ook dat werkte mee aan de keuze voor korte geldigheid: een kort certificaat dat je vergeet in te trekken, verloopt vanzelf.", "After Heartbleed some issuers’ CRLs grew so much that fetching them became a problem itself. That also pushed the choice for short validity: a short certificate you forget to revoke expires on its own."]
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
