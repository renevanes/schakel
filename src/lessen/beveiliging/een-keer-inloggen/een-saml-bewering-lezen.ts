import { les } from '../../les.ts';

export default les({
  slug: "bev-een-saml-bewering-lezen",
  titel: ["Een SAML-bewering lezen", "Reading a SAML assertion"],
  doel: ["Lees een SAML-bewering regel voor regel en ontdek hoe aanvallers geknoeide beweringen langs de controle proberen te krijgen.", "Read a SAML assertion line by line and discover how attackers try to get tampered assertions past the check."],
  leer: ["Een SAML-bewering is een XML-tekst met vaste onderdelen: wie hem maakte, over wie hij gaat, voor wie hij bedoeld is, wanneer hij geldig is, extra gegevens en een handtekening. Elk onderdeel moet gecontroleerd worden. Bekende aanvallen verstoppen een tweede, ongetekende bewering naast de echte, of stelen de sleutel van de identiteitsleverancier zelf.", "A SAML assertion is an XML text with fixed parts: who made it, who it is about, who it is meant for, when it is valid, extra data and a signature. Every part must be checked. Well-known attacks hide a second, unsigned assertion next to the real one, or steal the identity provider’s own key."],
  kaarten: [
    {
      kop: ["Van boven naar beneden", "From top to bottom"],
      tekst: ["Een bewering begint met wie hem maakte: de identiteitsleverancier. Dan over wie hij gaat: jij. Dan voor wie hij bedoeld is en hoe lang hij geldig is. Daarna extra gegevens, zoals je afdeling. En ergens staat de handtekening. Het lijkt op een doktersbriefje: wie schreef het, over wie, voor welke school, en tot welke datum. Een programma leest alles, en laat je pas binnen als elk regeltje klopt.", "An assertion starts with who made it: the identity provider. Then who it is about: you. Then who it is meant for and how long it is valid. After that extra data, such as your department. And somewhere is the signature. It is like a doctor’s note: who wrote it, about whom, for which school, and until what date. A program reads everything, and only lets you in if every line is right."],
      bouwer: ["In XML heten die onderdelen Issuer, Subject (met NameID, je gebruikersnaam of e-mailadres), Conditions (met Audience en de tijden), AuthnStatement (wanneer en hoe je inlogde) en AttributeStatement (de extra gegevens). De handtekening is een Signature-blok.", "In XML those parts are called Issuer, Subject (with NameID, your username or email address), Conditions (with Audience and the times), AuthnStatement (when and how you logged in) and AttributeStatement (the extra data). The signature is a Signature block."],
      maker: ["In AuthnStatement staat ook AuthnContextClassRef: hoe sterk je inlog was, bijvoorbeeld alleen een wachtwoord of met een tweede factor. Een SP die voor gevoelige delen een sterke inlog eist, moet dat veld controleren en niet alleen vragen om een sterke inlog in zijn verzoek.", "AuthnStatement also contains AuthnContextClassRef: how strong your login was, for example a password only or with a second factor. An SP that demands a strong login for sensitive parts must check that field and not just ask for a strong login in its request."]
    },
    {
      kop: ["Een handtekening in XML", "A signature in XML"],
      tekst: ["De handtekening onder een bewering zit in de tekst zelf. Ze zegt: dit stuk XML, met dit nummer, heb ik ondertekend. Het programma zoekt dat stuk op, berekent de vingerafdruk en controleert de handtekening met de openbare sleutel van de identiteitsleverancier. Belangrijk is dat hij maar over dat ene stuk gaat. Wat er verder in het bericht staat, is dus niet gecontroleerd.", "The signature under an assertion sits in the text itself. It says: this piece of XML, with this number, I signed. The program looks up that piece, computes the fingerprint and checks the signature with the identity provider’s public key. It matters that it only covers that one piece. So whatever else is in the message has not been checked."],
      bouwer: ["Dit heet XML Signature. In het blok staat een Reference naar het ID van de bewering, de vingerafdruk (DigestValue) en de handtekening (SignatureValue). Omdat XML op veel manieren hetzelfde kan betekenen (spaties, volgorde van eigenschappen), wordt het eerst in een vaste vorm gezet: canonicalisatie.", "This is called XML Signature. The block has a Reference to the assertion’s ID, the fingerprint (DigestValue) and the signature (SignatureValue). Because XML can mean the same thing in many ways (spaces, order of properties), it is first put into a fixed form: canonicalisation."],
      maker: ["De zwakte zit in het verschil tussen wat ondertekend is en wat de software daarna leest. De controle zoekt het element met het juiste ID; de rest van de code pakt misschien gewoon de eerste Assertion in het document. Als dat verschillende elementen zijn, gaat het mis.", "The weakness is in the difference between what is signed and what the software reads afterwards. The check looks for the element with the right ID; the rest of the code may simply take the first Assertion in the document. If those are different elements, things go wrong."]
    },
    {
      kop: ["Een bewering inpakken", "Wrapping an assertion"],
      tekst: ["Een aanvaller met een echte, ondertekende bewering voor zijn eigen account zet daar een tweede bewering naast: dezelfde, maar met de naam van de directeur, zonder handtekening. De controle vindt de echte en zegt: klopt. Het programma leest de nep en laat de directeur binnen. De les: gebruik nooit iets anders dan precies het stuk dat je gecontroleerd hebt.", "An attacker with a real, signed assertion for their own account puts a second assertion next to it: the same, but with the director’s name, without a signature. The check finds the real one and says: fine. The program reads the fake one and lets the director in. The lesson: never use anything other than exactly the piece you have checked."],
      bouwer: ["Dit heet XML signature wrapping (XSW). Er zijn veel varianten, met de nep voor, na of in de echte bewering. Het werkte in 2012 bij een groot deel van de geteste SAML-software. Ook nu worden er nog geregeld zulke fouten gevonden in bibliotheken.", "This is called XML signature wrapping (XSW). There are many variants, with the fake before, after or inside the real assertion. In 2012 it worked on a large part of the SAML software tested. Such flaws are still found regularly in libraries today."],
      maker: ["De verdediging: gebruik alleen precies het element dat de handtekeningcontrole teruggeeft, controleer dat er maar één Assertion is, weiger XML met commentaar binnen namen (een fout uit 2018 knipte de NameID bij een commentaar af) en gebruik een goed onderhouden bibliotheek in plaats van eigen XML-code.", "The defence: use only exactly the element the signature check returns, check there is only one Assertion, reject XML with comments inside names (a flaw from 2018 cut off the NameID at a comment) and use a well-maintained library instead of your own XML code."]
    },
    {
      kop: ["Een gestolen sleutel", "A stolen key"],
      tekst: ["Alles hangt aan de geheime sleutel van de identiteitsleverancier. Wie die steelt, kan zelf beweringen maken voor iedereen, voor elk programma. De programma’s zien een geldige handtekening en laten hem binnen. Een wachtwoord of tweede stap is dan niet meer nodig. Daarom staat die sleutel in een aparte kluis, en wordt hij af en toe vervangen. In 2020 gebeurde dit echt bij een grote aanval.", "Everything hangs on the identity provider’s secret key. Whoever steals it can make assertions themselves for anyone, for any program. The programs see a valid signature and let them in. A password or second step is then no longer needed. That is why that key is in a separate vault, and gets replaced now and then. In 2020 this really happened in a big attack."],
      bouwer: ["Dit heet golden SAML, naar het golden ticket bij Kerberos. Het werd bekend door de SolarWinds-inbraak van 2020, waarbij aanvallers de ondertekensleutel van een lokale identiteitsleverancier stalen en zo bij mailboxen in de cloud kwamen.", "This is called golden SAML, after the golden ticket in Kerberos. It became known through the SolarWinds breach of 2020, in which attackers stole the signing key of an on-premises identity provider and reached mailboxes in the cloud that way."],
      maker: ["Bescherming: de ondertekensleutel in een hardwarekluis, de server van de IdP behandelen als het belangrijkste systeem, en in de logboeken van de programma’s zoeken naar inlogs zonder bijbehorende inlog bij de IdP. Zo’n bewering zonder echte inlog is het spoor dat golden SAML achterlaat.", "Protection: the signing key in a hardware vault, treating the IdP server as the most important system, and searching the programs’ logs for logins without a matching login at the IdP. Such an assertion without a real login is the trace golden SAML leaves."]
    },
    {
      kop: ["Een voorbeeld: lees mee", "An example: read along"],
      tekst: ["Een bewering voor het rooster zegt in gewone woorden: Gemaakt door login.werk.nl. Over noor@werk.nl. Voor het rooster. Geldig van 10.00 tot 10.05 uur. Afdeling: HR. Ondertekend door login.werk.nl. Het zijn dus vooral antwoorden op wie, voor wie en hoelang. Komt iemand er om kwart over tien mee aan, dan is hij verlopen. Laat iemand hem zien bij de loonadministratie, dan is hij voor het verkeerde programma.", "An assertion for the schedule says in plain words: Made by login.work.nl. About noor@work.nl. For the schedule. Valid from 10:00 to 10:05. Department: HR. Signed by login.work.nl. So it is mainly answers to who, for whom and how long. If someone turns up with it at a quarter past ten, it has expired. If someone shows it to payroll, it is for the wrong program."],
      bouwer: ["Komt dezelfde bewering bij de salarisapp, dan weigert die: de Audience is het rooster, niet de salarisapp. Om 10.07 uur weigert het rooster hem ook: verlopen. Zo kan een bewering die ergens uitlekt maar op één plek en kort gebruikt worden.", "If the same assertion reaches the payroll app, it refuses: the Audience is the schedule, not the payroll app. At 10:07 the schedule refuses it too: expired. That way an assertion that leaks somewhere can only be used in one place and briefly."],
      maker: ["Met een browserextensie zoals SAML-tracer zie je de echte berichten tijdens een inlog: het verzoek in het adres en de Response in het formulier, gedecodeerd uit base64. Kijk naar NotOnOrAfter, Audience en of de handtekening om de Assertion of de Response staat.", "With a browser extension such as SAML-tracer you see the real messages during a login: the request in the address and the Response in the form, decoded from base64. Look at NotOnOrAfter, Audience and whether the signature is around the Assertion or the Response."]
    },
    {
      kop: ["Vier vinkjes bij het lezen", "Four ticks when reading"],
      tekst: ["Een goed programma kijkt bij elke bewering niet alleen naar de handtekening. Het controleert ook of de bewering voor dit programma bedoeld is en of hij nog geldig is. Verder kijkt het of hij antwoord geeft op een eigen vraag, en of hij niet al eens gebruikt is. Ontbreekt één vinkje, dan kan een aanvaller een bewering voor een ander programma hergebruiken.", "A good program does not only look at the signature of every assertion. It also checks whether the assertion is meant for this program, whether it is still valid, whether it answers a question the program asked itself, and whether it has not been used before. If one tick is missing, an attacker can reuse an assertion meant for another program."],
      bouwer: ["Stel dat de kantine-app vergeet te kijken voor wie de bewering is. Dan kan iemand met een geldige bewering voor de kantine-app die doorsturen naar de salaris-app, als die ook slordig is. Daarom staat in elke bewering een vak Voor wie, een begintijd en eindtijd en een nummer. Het programma onthoudt de nummers die het al zag, zodat een bewering maar één keer werkt.", "Suppose the canteen app forgets to check who the assertion is for. Then someone with a valid assertion for the canteen app can pass it on to the salary app, if that one is careless too. That is why every assertion has a field For whom, a start and end time and a number. The program remembers the numbers it has seen, so an assertion only works once."],
      maker: ["Validatie van een SAML-response: signature over de juiste Assertion (referentie-ID), en Audience gelijk aan de eigen EntityID. Recipient en Destination moeten gelijk zijn aan de ACS-URL; NotBefore en NotOnOrAfter krijgen een kleine klokmarge. InResponseTo is gelijk aan de uitgegeven AuthnRequest-ID, en een replay-cache houdt het Assertion-ID vast tot NotOnOrAfter. Gebruik een beproefde bibliotheek, geen eigen XML-parsing.", "Validating a SAML response: signature over the right Assertion (reference ID), and Audience equal to your own EntityID. Recipient and Destination must equal the ACS URL; NotBefore and NotOnOrAfter get a small clock margin. InResponseTo equals the issued AuthnRequest ID, and a replay cache holds the Assertion ID until NotOnOrAfter. Use a proven library, not your own XML parsing."]
    },
    {
      kop: ["Een bewering op slot", "An assertion under lock"],
      tekst: ["Een bewering reist via je browser. Daardoor kan iedereen die meekijkt in je browser hem lezen, ook een kwaadaardige uitbreiding. Meestal is dat geen probleem: er staat je naam in en voor welk programma hij is. Maar soms staan er gevoelige dingen in, zoals je personeelsnummer of je groepen. Dan kan de identiteitsleverancier de bewering ook op slot doen.", "An assertion travels through your browser. So anyone watching your browser can read it, including a malicious extension. Usually that is not a problem: it contains your name and which program it is for. But sometimes it holds sensitive things, such as your staff number or your groups. Then the identity provider can also lock the assertion."],
      bouwer: ["Het slot zit dan op de openbare sleutel van het programma. Alleen het programma heeft de bijpassende geheime sleutel en kan de bewering openen. De handtekening van de identiteitsleverancier zit eronder, dus het programma weet ook nog steeds wie hem schreef. Zo is de bewering zowel geheim als echt: twee verschillende sloten voor twee verschillende vragen.", "The lock then uses the public key of the program. Only the program has the matching secret key and can open the assertion. The signature of the identity provider sits underneath, so the program still knows who wrote it. That way the assertion is both secret and genuine: two different locks for two different questions."],
      maker: ["Een EncryptedAssertion gebruikt XML Encryption: een willekeurige inhoudssleutel versleutelt de Assertion (bij voorkeur AES-GCM; AES-CBC is kwetsbaar gebleken), en die sleutel wordt met RSA-OAEP op de encryptiesleutel uit de SP-metadata versleuteld. De Assertion wordt vóór versleuteling ondertekend. Let op: sign-then-encrypt vraagt dat de SP na ontsleuteling alsnog volledig valideert.", "An EncryptedAssertion uses XML Encryption: a random content key encrypts the Assertion (preferably AES-GCM; AES-CBC has proved vulnerable), and that key is encrypted with RSA-OAEP to the encryption key from the SP metadata. The Assertion is signed before encryption. Note: sign-then-encrypt requires the SP to still validate fully after decryption."]
    }
  ],
  proef: {
    w: "bewering",
    kop: ["Proefje: neemt het rooster deze bewering aan?", "Try it: does the schedule accept this assertion?"],
    tekst: ["Het rooster krijgt om 10.02 uur een bewering. Zeg bij elke bewering of het rooster hem aanneemt of weigert.", "The schedule receives an assertion at 10:02. Say for each assertion whether the schedule accepts or refuses it."],
    opdracht: ["Zeg bij elke bewering of het rooster hem aanneemt.", "Say for each assertion whether the schedule accepts it."]
  },
  vragen: [
    {
      q: ["Een bewering voor het rooster komt bij de salarisapp. Wat doet die?", "An assertion for the schedule reaches the payroll app. What does it do?"],
      opts: [
        ["Weigeren, want de Audience klopt niet", "Refuse, because the Audience does not match"],
        ["Aannemen, want de handtekening klopt", "Accept, because the signature is valid"],
        ["Aannemen als het binnen vijf minuten is", "Accept if it is within five minutes"],
        ["Doorsturen naar het rooster", "Forward it to the schedule"]
      ],
      a: 0,
      why: ["Een bewering geldt alleen voor het programma in Audience.", "An assertion is only valid for the program in Audience."]
    },
    {
      q: ["Hoe werkt signature wrapping?", "How does signature wrapping work?"],
      opts: [
        ["Een ongetekende nep staat naast de echte, en het programma leest de nep", "An unsigned fake sits next to the real one, and the program reads the fake"],
        ["De aanvaller kraakt de handtekening met een supercomputer in een paar uur", "The attacker cracks the signature with a supercomputer in a few hours"],
        ["De aanvaller raadt het wachtwoord van de directeur met een lijst", "The attacker guesses the director’s password from a list"],
        ["De bewering wordt twee keer zo lang gemaakt met lege regels", "The assertion is made twice as long with empty lines"]
      ],
      a: 0,
      why: ["De controle en het lezen kijken naar verschillende elementen.", "The check and the reading look at different elements."]
    },
    {
      q: ["Wat kan iemand die de ondertekensleutel van de identiteitsleverancier steelt?", "What can someone who steals the identity provider’s signing key do?"],
      opts: [
        ["Beweringen maken voor iedereen, zonder wachtwoord", "Make assertions for anyone, without password"],
        ["Alleen de eigen bewering een uur langer maken", "Only make their own assertion an hour longer"],
        ["Alleen zien wie er inlogt", "Only see who logs in"],
        ["Niets zonder ook de metadata", "Nothing without the metadata too"]
      ],
      a: 0,
      why: ["Dat heet golden SAML.", "That is called golden SAML."]
    }
  ],
  kern: [
    ["Een bewering zegt wie hem maakte, over wie, voor welk programma en hoe lang.", "An assertion says who made it, about whom, for which program and for how long."],
    ["Bij signature wrapping leest het programma een ander deel dan de controle ondertekend vond.", "With signature wrapping the program reads a different part than the check found signed."],
    ["Met de ondertekensleutel van de identiteitsleverancier maak je beweringen voor iedereen.", "With the identity provider’s signing key you make assertions for anyone."]
  ]
});
