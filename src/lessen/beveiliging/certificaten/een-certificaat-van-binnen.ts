import { les } from '../../les';

export default les({
  slug: "bev-een-certificaat-van-binnen",
  titel: ["Een certificaat van binnen", "A certificate from the inside"],
  doel: ["Lees een certificaat veld voor veld en ontdek wat je browser bij elk veld controleert.", "Read a certificate field by field and discover what your browser checks for each field."],
  leer: ["Een certificaat is een klein bestand volgens de afspraak X.509. Er staan namen in waarvoor het geldt, de tijd waarin het geldig is, een openbare sleutel, de naam van de uitgever en diens handtekening over alles samen. Je browser controleert de naam, de tijd en de handtekening; klopt één ervan niet, dan waarschuwt hij.", "A certificate is a small file following the X.509 standard. It holds names it is valid for, the time it is valid, a public key, the issuer’s name and their signature over everything together. Your browser checks the name, the time and the signature; if one of them is wrong, it warns you."],
  kaarten: [
    {
      kop: ["Wat erin staat", "What is in it"],
      tekst: ["Een certificaat is als een paspoort. Er staat in voor wie het is, wie het uitgaf, van wanneer tot wanneer het geldig is, en de openbare sleutel van de eigenaar. Onderaan staat de handtekening van de uitgever.", "A certificate is like a passport. It says who it is for, who issued it, from when until when it is valid, and the owner’s public key. At the bottom is the issuer’s signature."],
      bouwer: ["De velden heten onder meer onderwerp (subject), uitgever (issuer), geldig vanaf (not before), geldig tot (not after), openbare sleutel (public key), serienummer en handtekening. De afspraak voor deze opbouw heet X.509.", "The fields include subject, issuer, not before, not after, public key, serial number and signature. The standard for this structure is called X.509."],
      maker: ["Een X.509-certificaat versie 3 is in ASN.1 opgeschreven en met DER als bytes gecodeerd, vaak verpakt als base64 tussen BEGIN CERTIFICATE-regels (PEM). Het ondertekende deel heet tbsCertificate; de handtekening staat erachter met het gebruikte algoritme, bijvoorbeeld ECDSA met SHA-256.", "An X.509 version 3 certificate is written in ASN.1 and encoded as bytes with DER, often wrapped as base64 between BEGIN CERTIFICATE lines (PEM). The signed part is called tbsCertificate; the signature follows with the algorithm used, for example ECDSA with SHA-256."]
    },
    {
      kop: ["De namen", "The names"],
      tekst: ["Een certificaat geldt voor één of meer namen, zoals bank.nl en www.bank.nl. Je browser kijkt of de naam in de adresbalk erin staat. Staat er *.bank.nl, dan geldt het voor alles direct onder bank.nl.", "A certificate is valid for one or more names, such as bank.nl and www.bank.nl. Your browser checks whether the name in the address bar is in it. If it says *.bank.nl, it is valid for everything directly under bank.nl."],
      bouwer: ["De namen staan in het veld andere namen van het onderwerp (Subject Alternative Name, SAN). Het oude veld Common Name telt in browsers niet meer. Een sterretje (wildcard) geldt voor precies één niveau: *.bank.nl dekt www.bank.nl, maar niet bank.nl zelf en niet a.b.bank.nl.", "The names are in the Subject Alternative Name (SAN) field. The old Common Name field no longer counts in browsers. A star (wildcard) covers exactly one level: *.bank.nl covers www.bank.nl, but not bank.nl itself and not a.b.bank.nl."],
      maker: ["Eén certificaat kan honderden namen hebben, wat handig is voor een dienst met veel domeinen. Het nadeel: iedereen kan ze allemaal lezen. Een wildcard verbergt de losse namen, maar wie de geheime sleutel steelt kan dan elke naam onder het domein nadoen.", "One certificate can have hundreds of names, which is handy for a service with many domains. The downside: everyone can read them all. A wildcard hides the separate names, but whoever steals the secret key can then imitate every name under the domain."]
    },
    {
      kop: ["De tijd", "The time"],
      tekst: ["Een certificaat is maar een tijdje geldig. Daarna moet de eigenaar een nieuw halen. Zo blijft een gestolen of vergeten sleutel niet eeuwig bruikbaar. Je browser kijkt bij elk bezoek naar de datum. Is het certificaat verlopen, dan krijg je een waarschuwing.", "A certificate is only valid for a while. After that the owner has to get a new one. That way a stolen or forgotten key does not stay usable forever. Your browser checks the date on every visit. If the certificate has expired, you get a warning."],
      bouwer: ["Sinds maart 2026 mag een certificaat voor een website hooguit 200 dagen geldig zijn. In maart 2027 wordt dat 100 dagen en in maart 2029 47 dagen. Daarom vernieuwt bijna iedereen zijn certificaten automatisch.", "Since March 2026 a certificate for a website may be valid for at most 200 days. In March 2027 that becomes 100 days and in March 2029 47 days. That is why almost everyone renews their certificates automatically."],
      maker: ["Staat de klok van je apparaat verkeerd, bijvoorbeeld op 1 januari 2000 na een lege batterij, dan lijken alle certificaten nog niet geldig en werkt geen enkele site met https. De controle gebruikt gewoon de klok van je eigen apparaat.", "If your device’s clock is wrong, for example set to 1 January 2000 after a flat battery, all certificates seem not yet valid and no https site works. The check simply uses your own device’s clock."]
    },
    {
      kop: ["De sleutel en wat hij mag", "The key and what it may do"],
      tekst: ["In het certificaat staat de openbare sleutel van de website. Alleen wie de bijbehorende geheime sleutel heeft, kan de handtekening in de handdruk zetten. Er staat ook bij waarvoor het certificaat gebruikt mag worden, bijvoorbeeld alleen voor een website.", "The certificate holds the website’s public key. Only whoever has the matching secret key can make the signature in the handshake. It also says what the certificate may be used for, for example only for a website."],
      bouwer: ["Die toegestane gebruiken staan in uitbreidingen (extensions): sleutelgebruik (key usage), uitgebreid sleutelgebruik zoals serverAuth, en of het zelf een uitgever mag zijn (basic constraints, CA:FALSE). Een certificaat voor een website mag dus geen andere certificaten ondertekenen.", "Those allowed uses are in extensions: key usage, extended key usage such as serverAuth, and whether it may be an issuer itself (basic constraints, CA:FALSE). So a certificate for a website may not sign other certificates."],
      maker: ["Hier ging het vaak mis. Oude software controleerde basic constraints niet, zodat elk websitecertificaat een nepcertificaat voor een andere site kon ondertekenen. Een andere fout: de naam vergelijken op het eerste nul-teken, zodat bank.nl\\0.aanvaller.nl als bank.nl gelezen werd.", "This often went wrong. Old software did not check basic constraints, so any website certificate could sign a fake certificate for another site. Another mistake: comparing the name up to the first zero character, so that bank.nl\\0.attacker.nl was read as bank.nl."]
    },
    {
      kop: ["Een voorbeeld: klik op het slotje", "An example: click the padlock"],
      tekst: ["Klik in je browser op het slotje of het knopje voor de adresbalk, en kies iets als Verbinding is beveiligd en dan Certificaat. Je ziet voor wie het is, wie het uitgaf en tot wanneer het geldig is.", "Click the padlock or the button in front of the address bar in your browser, and choose something like Connection is secure and then Certificate. You see who it is for, who issued it and until when it is valid."],
      bouwer: ["Bij de details zie je ook de vingerafdruk van het certificaat (SHA-256) en het serienummer. Die vingerafdruk is wat je zou vergelijken als iemand je via een ander kanaal vertelt welk certificaat het hoort te zijn.", "In the details you also see the certificate’s fingerprint (SHA-256) and the serial number. That fingerprint is what you would compare if someone tells you through another channel which certificate it should be."],
      maker: ["Met openssl s_client -connect bank.nl:443 -showcerts zie je in een terminal de hele keten zoals de server hem stuurt, en met openssl x509 -text lees je elk veld. Daar zie je ook de links naar het intrekkingsoverzicht en de verwijzingen naar de openbare logboeken.", "With openssl s_client -connect bank.nl:443 -showcerts you see in a terminal the whole chain as the server sends it, and with openssl x509 -text you read every field. There you also see the links to the revocation list and the references to the public logs."]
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
