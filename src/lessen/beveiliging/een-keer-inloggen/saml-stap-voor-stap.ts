import { les } from '../../les.ts';

export default les({
  slug: "bev-saml-stap-voor-stap",
  titel: ["SAML stap voor stap", "SAML step by step"],
  doel: ["Volg een inlog met SAML bericht voor bericht, van de klik op het programma tot je binnen bent.", "Follow a SAML login message by message, from the click on the program until you are inside."],
  leer: ["SAML is een afspraak uit 2005 voor één keer inloggen, vooral bij organisaties. Het programma stuurt je browser met een verzoek naar de identiteitsleverancier. Die controleert je en maakt een bewering in XML: wie je bent, voor welk programma, hoe lang geldig, met een handtekening. Je browser post die bewering terug naar het programma, dat de handtekening en de voorwaarden controleert en je binnenlaat.", "SAML is a standard from 2005 for single sign-on, mostly in organisations. The program sends your browser with a request to the identity provider. That checks you and makes an assertion in XML: who you are, for which program, how long valid, with a signature. Your browser posts that assertion back to the program, which checks the signature and the conditions and lets you in."],
  kaarten: [
    {
      kop: ["Wat SAML is", "What SAML is"],
      tekst: ["SAML is een vaste afspraak over hoe een identiteitsleverancier en een programma elkaar berichten sturen over wie je bent. Omdat iedereen dezelfde afspraak volgt, kan elk programma met elke identiteitsleverancier samenwerken. Zo hoeft een ziekenhuis met tweehonderd programma’s niet tweehonderd koppelingen te bedenken. De afspraak is uit 2005 en wordt op kantoren nog elke dag gebruikt, meestal zonder dat iemand de naam kent.", "SAML is a fixed agreement on how an identity provider and a program send each other messages about who you are. Because everyone follows the same agreement, any program can work with any identity provider. That way a hospital with two hundred programs need not invent two hundred links. The agreement dates from 2005 and is still used in offices every day, usually without anyone knowing the name."],
      bouwer: ["SAML staat voor Security Assertion Markup Language. Versie 2.0 is van 2005. De berichten zijn in XML geschreven, een tekstvorm met labels tussen punthaken. Bijna alle zakelijke software ondersteunt het, net als DigiD en eHerkenning.", "SAML stands for Security Assertion Markup Language. Version 2.0 dates from 2005. The messages are written in XML, a text format with labels between angle brackets. Almost all business software supports it, as do DigiD and eHerkenning."],
      maker: ["De berichten gaan via binding: met doorsturen in het adres (HTTP-Redirect, het verzoek ingepakt en in base64) of met een formulier dat vanzelf verstuurd wordt (HTTP-POST, voor de grotere ondertekende bewering). Er is ook een binding waarbij de servers direct praten (Artifact).", "The messages travel via a binding: with a redirect in the address (HTTP-Redirect, the request compressed and in base64) or with a form that submits itself (HTTP-POST, for the larger signed assertion). There is also a binding where the servers talk directly (Artifact)."]
    },
    {
      kop: ["Het verzoek", "The request"],
      tekst: ["Je opent het rooster van je werk. Het rooster ziet dat je niet ingelogd bent en stuurt je browser naar de identiteitsleverancier, met een briefje: wil je deze persoon voor mij controleren? Er staat ook een nummer op dat briefje. Komt er straks een antwoord met een ander nummer, dan hoort het niet bij deze vraag en wordt het geweigerd. Jij ziet hier niets van, behalve dat het adres even verandert.", "You open your work schedule. The schedule sees you are not logged in and sends your browser to the identity provider, with a note: would you check this person for me? There is also a number on that note. If an answer comes back later with a different number, it does not belong to this question and is refused. You see none of this, except that the address changes for a moment."],
      bouwer: ["Dat briefje heet het authenticatieverzoek (AuthnRequest). Er staat in wie het vraagt (de Issuer van de SP), een uniek nummer (ID) en waar het antwoord heen moet: de assertion consumer service (ACS), het adres van de SP dat beweringen aanneemt.", "That note is called the authentication request (AuthnRequest). It says who is asking (the SP’s Issuer), a unique number (ID) and where the answer must go: the assertion consumer service (ACS), the SP address that accepts assertions."],
      maker: ["De IdP stuurt het antwoord alleen naar ACS-adressen die vooraf in de metadata van de SP stonden, niet naar een willekeurig adres uit het verzoek. Anders kan een aanvaller een verzoek maken met zijn eigen adres en jouw bewering opvangen. Het ID komt later terug als InResponseTo.", "The IdP only sends the answer to ACS addresses that were listed beforehand in the SP’s metadata, not to any address from the request. Otherwise an attacker could make a request with their own address and catch your assertion. The ID comes back later as InResponseTo."]
    },
    {
      kop: ["De bewering", "The assertion"],
      tekst: ["De identiteitsleverancier vraagt je wachtwoord en je tweede stap, of ziet dat je al ingelogd bent. Dan schrijft hij een bewering: dit is Noor Bakker, voor het rooster, geldig tot 10.05 uur. Hij zet er zijn handtekening onder. Hij is met opzet maar een paar minuten geldig: lang genoeg om over te brengen, te kort om te bewaren. Je browser brengt hem terug, maar kan er niets in veranderen.", "The identity provider asks your password and your second step, or sees you are already logged in. Then it writes an assertion: this is Noor Bakker, for the schedule, valid until 10:05. It signs it. It is valid for only a few minutes on purpose: long enough to deliver, too short to keep. Your browser takes it back, but cannot change anything in it."],
      bouwer: ["Die bewering (assertion) zit in een antwoord (Response). Je browser krijgt een pagina met een verborgen formulier met de bewering in base64, en een script dat het formulier meteen naar de ACS van het rooster verstuurt. Jij ziet alleen een korte flits.", "That assertion sits inside a Response. Your browser gets a page with a hidden form holding the assertion in base64, and a script that immediately submits the form to the schedule’s ACS. You only see a short flash."],
      maker: ["De IdP kan de hele Response ondertekenen, alleen de Assertion, of allebei. Daarnaast kan hij de bewering versleutelen met de openbare sleutel van de SP (EncryptedAssertion), zodat je browser en eventuele extensies de inhoud niet kunnen lezen.", "The IdP can sign the whole Response, only the Assertion, or both. It can also encrypt the assertion with the SP’s public key (EncryptedAssertion), so your browser and any extensions cannot read the content."]
    },
    {
      kop: ["De controle", "The check"],
      tekst: ["Het rooster krijgt de bewering en controleert drie dingen. Is de handtekening van onze identiteitsleverancier? Is de bewering voor mij bedoeld? Is hij nog geldig? Pas als alles klopt, maakt het rooster een eigen sessie voor je. Daarna is de bewering niet meer nodig en wordt hij niet nog eens geaccepteerd. Zo kan niemand hem later opnieuw aanbieden, ook al is er verder niets mis mee.", "The schedule receives the assertion and checks three things. Is the signature from our identity provider? Is the assertion meant for me? Is it still valid? Only when everything matches does the schedule create its own session for you. After that the assertion is no longer needed and is not accepted again. So nobody can present it again later, even if there is nothing else wrong with it."],
      bouwer: ["Concreet: de handtekening met de sleutel uit de metadata van de IdP, de Audience moet de naam van deze SP zijn, NotBefore en NotOnOrAfter moeten om het huidige moment heen liggen, en InResponseTo moet bij een verzoek horen dat de SP zelf stuurde.", "Concretely: the signature with the key from the IdP’s metadata, the Audience must be the name of this SP, NotBefore and NotOnOrAfter must lie around the current moment, and InResponseTo must belong to a request the SP sent itself."],
      maker: ["Daarnaast houdt de SP bij welke bewerings-ID’s hij al zag, zodat een opgevangen bewering niet twee keer werkt (replay). Een bewering is meestal maar een paar minuten geldig. Daarna leeft alleen de eigen sessie van de SP verder, met een eigen cookie.", "In addition the SP keeps track of which assertion IDs it has seen, so a captured assertion does not work twice (replay). An assertion is usually only valid for a few minutes. After that only the SP’s own session lives on, with its own cookie."]
    },
    {
      kop: ["Een voorbeeld: beginnen bij de identiteitsleverancier", "An example: starting at the identity provider"],
      tekst: ["Je kunt ook beginnen bij de identiteitsleverancier: je opent een portaal met tegels voor al je programma’s en klikt op Rooster. Dan maakt de identiteitsleverancier meteen een bewering en stuurt je naar het rooster, zonder dat het rooster eerst iets vroeg. Handig, maar iets minder sterk: er is geen vraag om het antwoord mee te vergelijken. Daarom staan sommige programma’s dit niet toe.", "You can also start at the identity provider: you open a portal with tiles for all your programs and click Schedule. Then the identity provider makes an assertion straight away and sends you to the schedule, without the schedule asking first. Handy, but slightly less strong: there is no question to compare the answer with. That is why some programs do not allow this."],
      bouwer: ["Dat heet een IdP-initiated inlog, tegenover SP-initiated als je bij het programma begint. Het is handig, maar er is geen verzoek-ID om te controleren. Een aanvaller die een bewering voor zijn eigen account opvangt, kan die naar jou sturen, zodat jij ongemerkt in zijn account werkt.", "That is called an IdP-initiated login, as opposed to SP-initiated when you start at the program. It is handy, but there is no request ID to check. An attacker who captures an assertion for their own account can send it to you, so you work in their account without noticing."],
      maker: ["Daarom raden beveiligers SP-initiated aan, en zetten portalen vaak toch een SP-initiated inlog in gang achter de tegel. In metadata, een XML-bestand per partij, staan sleutels, adressen en welke bindingen ze ondersteunen. Een verlopen IdP-certificaat in de metadata is de klassieke oorzaak van een ochtend waarop niemand kan inloggen.", "That is why security people recommend SP-initiated, and portals often still start an SP-initiated login behind the tile. Metadata, one XML file per party, holds keys, addresses and which bindings they support. An expired IdP certificate in the metadata is the classic cause of a morning when nobody can log in."]
    },
    {
      kop: ["Terug naar waar je was", "Back to where you were"],
      tekst: ["Je klikte op een link naar je rooster van volgende week, en moest eerst inloggen. Na het inloggen wil je natuurlijk weer op die pagina uitkomen, niet op de voorpagina. Daarom stopt het rooster een klein briefje bij het verzoek: hier wilde deze persoon heen. De identiteitsleverancier geeft dat briefje ongeopend terug. Zo sta je meteen weer op de goede plek.", "You clicked a link to your timetable for next week, and had to log in first. After logging in you of course want to land on that page again, not on the front page. So the timetable puts a small note with the request: this is where this person wanted to go. The identity provider hands that note back unopened. That way you are right back in the right place."],
      bouwer: ["Het rooster moet dat briefje wel nakijken. Staat er een adres op een heel andere website in, dan stuurt het rooster je daar niet heen. Anders kan een aanvaller een link maken die na het inloggen naar een nepsite springt. Jij ziet dan eerst de echte inlogpagina en vertrouwt wat erna komt, terwijl je op een site van de aanvaller bent beland.", "The timetable must check that note though. If it holds an address on a completely different website, the timetable does not send you there. Otherwise an attacker can make a link that jumps to a fake site after logging in. You first see the real login page and trust what comes next, while you have landed on the attacker’s site."],
      maker: ["De SP geeft RelayState mee met de AuthnRequest; de IdP retourneert die ongewijzigd naast de SAMLResponse in de POST naar de ACS. Gebruik RelayState als opaque sleutel naar server-side opgeslagen state, of valideer een URL strikt tegen een allowlist van eigen paden. Een onvalideerde RelayState geeft een open redirect, handig voor phishing direct na een echte inlog.", "The SP passes RelayState with the AuthnRequest; the IdP returns it unchanged next to the SAMLResponse in the POST to the ACS. Use RelayState as an opaque key to server-side stored state, or validate a URL strictly against an allowlist of your own paths. An unvalidated RelayState gives an open redirect, handy for phishing right after a real login."]
    },
    {
      kop: ["Elkaar leren kennen", "Getting to know each other"],
      tekst: ["Voordat het eerste verzoek kan gaan, moeten het programma en de identiteitsleverancier elkaar kennen. Ze wisselen daarom een soort visitekaartje uit. Daarop staat hun naam, het adres waar berichten heen moeten en hun openbare sleutel. Met die sleutel controleert het programma later de handtekening onder elke bewering. Verloopt die sleutel, dan moet er op tijd een nieuw kaartje komen.", "Before the first request can go, the program and the identity provider must know each other. So they exchange a kind of business card. It holds their name, the address messages should go to and their public key. With that key the program later checks the signature under every assertion. If that key expires, a new card has to come in time."],
      bouwer: ["Zo’n visitekaartje heeft een vervaldatum, net als de sleutel erop. Vergeet iemand op tijd een nieuw kaartje met een nieuwe sleutel uit te wisselen, dan kan op een ochtend opeens niemand meer inloggen bij dat programma. Daarom zet een goede identiteitsleverancier de nieuwe sleutel al weken vooraf op het kaartje, naast de oude.", "Such a business card has an expiry date, just like the key on it. If someone forgets to exchange a new card with a new key in time, one morning suddenly nobody can log in to that program. So a good identity provider puts the new key on the card weeks in advance, next to the old one."],
      maker: ["SAML-metadata is een XML-document met EntityID, SingleSignOnService- en AssertionConsumerService-endpoints en KeyDescriptor-elementen met X.509-certificaten voor signing en encryption. Bij sleutelrotatie publiceert de IdP beide certificaten; SP’s die metadata automatisch ophalen van een URL nemen de nieuwe sleutel vanzelf over. Federaties van onderwijsinstellingen ondertekenen geaggregeerde metadata.", "SAML metadata is an XML document with EntityID, SingleSignOnService and AssertionConsumerService endpoints and KeyDescriptor elements with X.509 certificates for signing and encryption. During key rotation the IdP publishes both certificates; SPs that fetch metadata automatically from a URL pick up the new key by themselves. Federations of educational institutions sign aggregated metadata."]
    }
  ],
  proef: {
    w: "saml",
    kop: ["Proefje: volg een SAML-inlog", "Try it: follow a SAML login"],
    tekst: ["Zet de berichten van een inlog met SAML in de goede volgorde, van je klik tot je binnen bent.", "Put the messages of a SAML login in the right order, from your click until you are inside."],
    opdracht: ["Zet de stappen van SAML in de goede volgorde.", "Put the SAML steps in the right order."]
  },
  vragen: [
    {
      q: ["Hoe komt de bewering van de identiteitsleverancier bij het programma?", "How does the assertion get from the identity provider to the program?"],
      opts: [
        ["Je browser verstuurt hem in een formulier", "Your browser submits it in a form"],
        ["De identiteitsleverancier mailt hem naar het programma", "The identity provider emails it to the program"],
        ["Je typt hem zelf over", "You type it in yourself"],
        ["Het programma raadt hem", "The program guesses it"]
      ],
      a: 0,
      why: ["Je browser is de boodschapper.", "Your browser is the messenger."]
    },
    {
      q: ["Wat controleert het programma bij een SAML-bewering?", "What does the program check in a SAML assertion?"],
      opts: [
        ["De handtekening van de identiteitsleverancier", "The identity provider’s signature"],
        ["Of de bewering voor dit programma bedoeld is", "Whether the assertion is meant for this program"],
        ["Of de bewering nog geldig is", "Whether the assertion is still valid"],
        ["Het wachtwoord dat je bij de identiteitsleverancier intikte", "The password you typed at the identity provider"]
      ],
      a: [0, 1, 2],
      why: ["Het programma ziet je wachtwoord nooit.", "The program never sees your password."],
      kind: "multiple"
    },
    {
      q: ["Waarom stuurt de identiteitsleverancier antwoorden alleen naar adressen uit de metadata?", "Why does the identity provider only send answers to addresses from the metadata?"],
      opts: [
        ["Anders kan een aanvaller jouw bewering naar zijn adres laten sturen", "Otherwise an attacker can have your assertion sent to their address"],
        ["Omdat andere adressen geen ondertekende XML kunnen lezen", "Because other addresses cannot read signed XML"],
        ["Om het internet onderweg minder zwaar te belasten", "To put less load on the internet along the way"],
        ["Omdat metadata veel sneller is dan een gewoon adres", "Because metadata is much faster than an ordinary address"]
      ],
      a: 0,
      why: ["Een bewering in verkeerde handen is een inlog in verkeerde handen.", "An assertion in the wrong hands is a login in the wrong hands."]
    }
  ],
  kern: [
    ["Bij SAML stuurt het programma je browser met een verzoek naar de identiteitsleverancier.", "With SAML the program sends your browser with a request to the identity provider."],
    ["De identiteitsleverancier maakt een ondertekende bewering in XML, die je browser terug post.", "The identity provider makes a signed assertion in XML, which your browser posts back."],
    ["Het programma controleert handtekening, ontvanger en tijd, en maakt dan een eigen sessie.", "The program checks signature, audience and time, and then creates its own session."]
  ]
});
