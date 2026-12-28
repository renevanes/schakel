import { les } from '../../les.ts';

export default les({
  slug: "bev-een-certificaat-van-binnen",
  titel: ["Een certificaat van binnen", "A certificate from the inside"],
  doel: ["Lees een certificaat veld voor veld en ontdek wat je browser bij elk veld controleert.", "Read a certificate field by field and discover what your browser checks for each field."],
  leer: ["Een certificaat is een klein bestand volgens de afspraak X.509. Er staan namen in waarvoor het geldt, de tijd waarin het geldig is, een openbare sleutel, de naam van de uitgever en diens handtekening over alles samen. Je browser controleert de naam, de tijd en de handtekening; klopt één ervan niet, dan waarschuwt hij.", "A certificate is a small file following the X.509 standard. It holds names it is valid for, the time it is valid, a public key, the issuer’s name and their signature over everything together. Your browser checks the name, the time and the signature; if one of them is wrong, it warns you."],
  kaarten: [
    {
      kop: ["Wat erin staat", "What is in it"],
      tekst: ["Een certificaat is als een paspoort. Er staat in voor wie het is, wie het uitgaf, van wanneer tot wanneer het geldig is, en de openbare sleutel van de eigenaar. Onderaan staat de handtekening van de uitgever. Alles erin mag iedereen lezen, en je krijgt het bij elk bezoek toegestuurd. Verander je er één letter in, dan past de handtekening er niet meer bij. Er staat niet in of de eigenaar aardig of eerlijk is.", "A certificate is like a passport. It says who it is for, who issued it, from when until when it is valid, and the owner’s public key. At the bottom is the issuer’s signature. Everyone may read everything in it, and you are sent it on every visit. If you change a single letter, the signature no longer fits. It does not say whether the owner is nice or honest."],
      bouwer: ["De velden heten onder meer onderwerp (subject), uitgever (issuer), geldig vanaf (not before), geldig tot (not after), openbare sleutel (public key), serienummer en handtekening. De afspraak voor deze opbouw heet X.509.", "The fields include subject, issuer, not before, not after, public key, serial number and signature. The standard for this structure is called X.509."],
      maker: ["Een X.509-certificaat versie 3 is in ASN.1 opgeschreven en met DER als bytes gecodeerd, vaak verpakt als base64 tussen BEGIN CERTIFICATE-regels (PEM). Het ondertekende deel heet tbsCertificate; de handtekening staat erachter met het gebruikte algoritme, bijvoorbeeld ECDSA met SHA-256.", "An X.509 version 3 certificate is written in ASN.1 and encoded as bytes with DER, often wrapped as base64 between BEGIN CERTIFICATE lines (PEM). The signed part is called tbsCertificate; the signature follows with the algorithm used, for example ECDSA with SHA-256."]
    },
    {
      kop: ["De namen", "The names"],
      tekst: ["Een certificaat geldt voor één of meer namen, zoals bank.nl en www.bank.nl. Je browser kijkt of de naam in de adresbalk erin staat. Staat er *.bank.nl, dan geldt het voor alles direct onder bank.nl. Voor iets als a.b.bank.nl geldt dat sterretje niet: het staat maar voor één laag. Klopt de naam niet, dan is het vaak een vergissing van de beheerder, maar jij kunt dat niet weten. Ga dan liever niet verder.", "A certificate is valid for one or more names, such as bank.nl and www.bank.nl. Your browser checks whether the name in the address bar is in it. If it says *.bank.nl, it is valid for everything directly under bank.nl. That star does not cover something like a.b.bank.nl: it only stands for one layer. If the name is wrong, it is often a mistake by the administrator, but you cannot know that. So it is better not to go on."],
      bouwer: ["De namen staan in het veld andere namen van het onderwerp (Subject Alternative Name, SAN). Het oude veld Common Name telt in browsers niet meer. Een sterretje (wildcard) geldt voor precies één niveau: *.bank.nl dekt www.bank.nl, maar niet bank.nl zelf en niet a.b.bank.nl.", "The names are in the Subject Alternative Name (SAN) field. The old Common Name field no longer counts in browsers. A star (wildcard) covers exactly one level: *.bank.nl covers www.bank.nl, but not bank.nl itself and not a.b.bank.nl."],
      maker: ["Eén certificaat kan honderden namen hebben, wat handig is voor een dienst met veel domeinen. Het nadeel: iedereen kan ze allemaal lezen. Een wildcard verbergt de losse namen, maar wie de geheime sleutel steelt kan dan elke naam onder het domein nadoen.", "One certificate can have hundreds of names, which is handy for a service with many domains. The downside: everyone can read them all. A wildcard hides the separate names, but whoever steals the secret key can then imitate every name under the domain."]
    },
    {
      kop: ["De tijd", "The time"],
      tekst: ["Een certificaat is maar een tijdje geldig. Daarna moet de eigenaar een nieuw halen. Zo blijft een gestolen of vergeten sleutel niet eeuwig bruikbaar. Je browser kijkt bij elk bezoek naar de datum. Is het certificaat verlopen, dan krijg je een waarschuwing. Zie je die bij elke website, kijk dan eerst naar de klok van je apparaat: staat die een jaar verkeerd, dan lijkt alles verlopen.", "A certificate is only valid for a while. After that the owner has to get a new one. That way a stolen or forgotten key does not stay usable forever. Your browser checks the date on every visit. If the certificate has expired, you get a warning. If you see it on every website, first look at your own computer’s clock: if that is a year off, everything seems to have expired."],
      bouwer: ["Sinds maart 2026 mag een certificaat voor een website hooguit 200 dagen geldig zijn. In maart 2027 wordt dat 100 dagen en in maart 2029 47 dagen. Daarom vernieuwt bijna iedereen zijn certificaten automatisch.", "Since March 2026 a certificate for a website may be valid for at most 200 days. In March 2027 that becomes 100 days and in March 2029 47 days. That is why almost everyone renews their certificates automatically."],
      maker: ["Staat de klok van je apparaat verkeerd, bijvoorbeeld op 1 januari 2000 na een lege batterij, dan lijken alle certificaten nog niet geldig en werkt geen enkele site met https. De controle gebruikt gewoon de klok van je eigen apparaat.", "If your device’s clock is wrong, for example set to 1 January 2000 after a flat battery, all certificates seem not yet valid and no https site works. The check simply uses your own device’s clock."]
    },
    {
      kop: ["De sleutel en wat hij mag", "The key and what it may do"],
      tekst: ["In het certificaat staat de openbare sleutel van de website. Alleen wie de bijbehorende geheime sleutel heeft, kan de handtekening in de handdruk zetten. Er staat ook bij waarvoor het certificaat gebruikt mag worden, bijvoorbeeld alleen voor een website. Iemand die het certificaat kopieert, heeft er dus niets aan: dat is alleen het slot, zonder de sleutel.", "The certificate holds the website’s public key. Only whoever has the matching secret key can make the signature in the handshake. It also says what the certificate may be used for, for example only for a website. So someone who copies the certificate gains nothing: that is only the lock, without the key."],
      bouwer: ["Die toegestane gebruiken staan in uitbreidingen (extensions): sleutelgebruik (key usage), uitgebreid sleutelgebruik zoals serverAuth, en of het zelf een uitgever mag zijn (basic constraints, CA:FALSE). Een certificaat voor een website mag dus geen andere certificaten ondertekenen.", "Those allowed uses are in extensions: key usage, extended key usage such as serverAuth, and whether it may be an issuer itself (basic constraints, CA:FALSE). So a certificate for a website may not sign other certificates."],
      maker: ["Hier ging het vaak mis. Oude software controleerde basic constraints niet, zodat elk websitecertificaat een nepcertificaat voor een andere site kon ondertekenen. Een andere fout: de naam vergelijken op het eerste nul-teken, zodat bank.nl\\0.aanvaller.nl als bank.nl gelezen werd.", "This often went wrong. Old software did not check basic constraints, so any website certificate could sign a fake certificate for another site. Another mistake: comparing the name up to the first zero character, so that bank.nl\\0.attacker.nl was read as bank.nl."]
    },
    {
      kop: ["Een voorbeeld: klik op het slotje", "An example: click the padlock"],
      tekst: ["Klik in je browser op het slotje of het knopje voor de adresbalk, en kies iets als Verbinding is beveiligd en dan Certificaat. Je ziet voor wie het is, wie het uitgaf en tot wanneer het geldig is. Doe het eens bij je bank en bij een klein winkeltje, en vergelijk. Je zult zien dat ze verrassend veel op elkaar lijken. Op een telefoon zit het vaak wat dieper verstopt, onder de gegevens van de site.", "Click the padlock or the button in front of the address bar in your browser, and choose something like Connection is secure and then Certificate. You see who it is for, who issued it and until when it is valid. Try it with your bank and with a small shop, and compare. You will see that they are surprisingly alike. On a phone it is often hidden a bit deeper, under the site information."],
      bouwer: ["Bij de details zie je ook de vingerafdruk van het certificaat (SHA-256) en het serienummer. Die vingerafdruk is wat je zou vergelijken als iemand je via een ander kanaal vertelt welk certificaat het hoort te zijn.", "In the details you also see the certificate’s fingerprint (SHA-256) and the serial number. That fingerprint is what you would compare if someone tells you through another channel which certificate it should be."],
      maker: ["Met openssl s_client -connect bank.nl:443 -showcerts zie je in een terminal de hele keten zoals de server hem stuurt, en met openssl x509 -text lees je elk veld. Daar zie je ook de links naar het intrekkingsoverzicht en de verwijzingen naar de openbare logboeken.", "With openssl s_client -connect bank.nl:443 -showcerts you see in a terminal the whole chain as the server sends it, and with openssl x509 -text you read every field. There you also see the links to the revocation list and the references to the public logs."]
    },
    {
      kop: ["Een sterretje in de naam", "A star in the name"],
      tekst: ["Een certificaat kan voor een hele groep namen tegelijk gelden met een sterretje: *.bakkerij.nl. Dat geldt voor www.bakkerij.nl en winkel.bakkerij.nl. Maar het sterretje telt maar voor één stukje: oud.winkel.bakkerij.nl valt erbuiten, en bakkerij.nl zelf ook. Handig voor wie veel namen heeft, maar lekt de sleutel van zo’n certificaat, dan zijn alle namen tegelijk in gevaar.", "A certificate can apply to a whole group of names at once with a star: *.bakkerij.nl. That covers www.bakkerij.nl and winkel.bakkerij.nl. But the star counts for only one part: oud.winkel.bakkerij.nl falls outside it, and so does bakkerij.nl itself. Handy for anyone with many names, but if the key of such a certificate leaks, all names are at risk at once."],
      bouwer: ["Daarom zetten veel websites zowel *.bakkerij.nl als bakkerij.nl in één certificaat. Grote bedrijven geven liever elke dienst een eigen certificaat met een eigen sleutel: lekt er één, dan blijven de andere veilig. Omdat certificaten tegenwoordig gratis en automatisch zijn, is dat geen extra werk meer. Het sterretje mag alleen helemaal vooraan staan, nooit midden in een naam.", "That is why many websites put both *.bakkerij.nl and bakkerij.nl in one certificate. Big companies prefer to give each service its own certificate with its own key: if one leaks, the others stay safe. Because certificates are now free and automatic, that is no longer extra work. The star may only be at the very front, never in the middle of a name."],
      maker: ["Wildcards (RFC 6125) matchen precies één label in de meest linkse positie; *.example.com dekt niet example.com of a.b.example.com. Gedeeltelijke wildcards zoals w*.example.com zijn door de Baseline Requirements verboden. De namen staan in de Subject Alternative Name-extensie; de Common Name wordt door browsers genegeerd. Een wildcard vergroot de impact van sleutelcompromittering.", "Wildcards (RFC 6125) match exactly one label in the leftmost position; *.example.com does not cover example.com or a.b.example.com. Partial wildcards such as w*.example.com are forbidden by the Baseline Requirements. The names are in the Subject Alternative Name extension; browsers ignore the Common Name. A wildcard increases the impact of a key compromise."]
    },
    {
      kop: ["Zo ziet het eruit als tekst", "What it looks like as text"],
      tekst: ["Open je een certificaatbestand in een gewone teksteditor, dan zie je een regel BEGIN CERTIFICATE, daarna een blok van letters en cijfers dat nergens op lijkt, en dan END CERTIFICATE. Het blok is het certificaat, omgezet in gewone letters zodat je het makkelijk in een mail of bestand kunt zetten. Een programma maakt er weer de velden van met naam, uitgever, datums en sleutel.", "If you open a certificate file in an ordinary text editor, you see a line BEGIN CERTIFICATE, then a block of letters and digits that looks like nothing, and then END CERTIFICATE. The block is the certificate, turned into ordinary letters so you can easily put it in an email or file. A program turns it back into the fields with name, issuer, dates and key."],
      bouwer: ["Binnenin is een certificaat een strak geordende rij velden, elk met een soort, een lengte en de inhoud. Die vaste opbouw zorgt dat elke computer het op precies dezelfde manier leest. Dat is belangrijk, want de handtekening staat over de bytes van die velden. Een andere computer die het net iets anders zou lezen, zou een andere naam kunnen zien dan de uitgever heeft ondertekend.", "Inside, a certificate is a tightly ordered row of fields, each with a type, a length and the content. That fixed structure makes every computer read it in exactly the same way. That matters, because the signature covers the bytes of those fields. Another computer that read it slightly differently could see a different name than the issuer signed."],
      maker: ["Een X.509-certificaat is ASN.1-gestructureerd en DER-gecodeerd (TLV: tag, lengte, waarde): tbsCertificate, signatureAlgorithm en signatureValue. PEM is DER in Base64 tussen -----BEGIN CERTIFICATE----- en -----END CERTIFICATE-----. Parserverschillen hebben tot aanvallen geleid, zoals een null-byte in de CN (Marlinspike, 2009) en BERserk bij handtekeningverificatie (2014).", "An X.509 certificate is ASN.1-structured and DER-encoded (TLV: tag, length, value): tbsCertificate, signatureAlgorithm and signatureValue. PEM is DER in Base64 between -----BEGIN CERTIFICATE----- and -----END CERTIFICATE-----. Parser differences have led to attacks, such as a null byte in the CN (Marlinspike, 2009) and BERserk in signature verification (2014)."]
    }
  ],
  proef: {
    w: "velden",
    kop: ["Proefje: lees het certificaat", "Try it: read the certificate"],
    tekst: ["Dit is het certificaat dat www.bank.nl op 18 december 2026 meestuurt. Zeg bij elke bewering of hij klopt.", "This is the certificate www.bank.nl sends on 18 December 2026. Say for each statement whether it is true."],
    opdracht: ["Zeg bij elke bewering over het certificaat of hij klopt.", "Say for each statement about the certificate whether it is true."]
  },
  vragen: [
    {
      q: ["Waar kijkt je browser naar om te zien of een certificaat bij de website hoort?", "What does your browser look at to see whether a certificate belongs to the website?"],
      opts: [
        ["De namen in het veld andere namen (SAN)", "The names in the Subject Alternative Name field"],
        ["De kleur van het logo van de uitgever", "The colour of the issuer’s logo"],
        ["Hoe snel de website de pagina laadt", "How fast the website loads the page"],
        ["Het land waar de server van de website staat", "The country where the website’s server stands"]
      ],
      a: 0,
      why: ["De naam in de adresbalk moet in de lijst met namen staan.", "The name in the address bar must be in the list of names."]
    },
    {
      q: ["Voor welke namen geldt een certificaat voor *.bank.nl?", "Which names does a certificate for *.bank.nl cover?"],
      opts: [
        ["www.bank.nl", "www.bank.nl"],
        ["mijn.bank.nl", "mijn.bank.nl"],
        ["bank.nl", "bank.nl"],
        ["a.b.bank.nl", "a.b.bank.nl"]
      ],
      a: [0, 1],
      why: ["Het sterretje geldt voor precies één niveau.", "The star covers exactly one level."],
      kind: "multiple"
    },
    {
      q: ["Waarom mag een certificaat steeds korter geldig zijn?", "Why may a certificate be valid for shorter and shorter times?"],
      opts: [
        ["Een gestolen of fout certificaat werkt dan minder lang", "A stolen or wrong certificate then works for less time"],
        ["Korte certificaten passen in kleinere pakketjes", "Short certificates fit in smaller packets"],
        ["De uitgevers verdienen zo meer geld per jaar", "The issuers earn more money per year that way"],
        ["Oude browsers kunnen lange datums niet lezen", "Old browsers cannot read long dates"]
      ],
      a: 0,
      why: ["Hoe korter de tijd, hoe kleiner de schade.", "The shorter the time, the smaller the damage."]
    }
  ],
  kern: [
    ["Een certificaat volgens X.509 bevat namen, een geldigheid, een openbare sleutel, een uitgever en een handtekening.", "An X.509 certificate contains names, a validity period, a public key, an issuer and a signature."],
    ["Je browser kijkt of de naam in het veld SAN staat; een sterretje geldt voor één niveau.", "Your browser checks whether the name is in the SAN field; a star covers one level."],
    ["Een certificaat voor een website mag sinds maart 2026 hooguit 200 dagen geldig zijn.", "Since March 2026 a website certificate may be valid for at most 200 days."]
  ]
});
