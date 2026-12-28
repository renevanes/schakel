import { les } from '../../les.ts';

export default les({
  slug: "bev-een-webtoken-ontleden",
  titel: ["Een webtoken ontleden", "Taking a web token apart"],
  doel: ["Haal een webtoken uit elkaar in kop, inhoud en handtekening, en ontdek welke fouten je bij het controleren kunt maken.", "Take a web token apart into header, payload and signature, and discover which mistakes you can make when checking it."],
  leer: ["Een webtoken (JWT) zijn drie stukken tekst met punten ertussen: een kop die zegt hoe er ondertekend is, de inhoud met de gegevens, en de handtekening. Kop en inhoud zijn niet versleuteld, alleen omgezet in letters en cijfers: iedereen kan ze lezen. Alleen de handtekening bewijst dat niemand iets veranderde, en dan moet je die ook echt en op de goede manier controleren.", "A web token (JWT) is three pieces of text with dots between them: a header that says how it was signed, the payload with the data, and the signature. Header and payload are not encrypted, only turned into letters and digits: anyone can read them. Only the signature proves nobody changed anything, and then you must really check it, and in the right way."],
  kaarten: [
    {
      kop: ["Drie stukken", "Three pieces"],
      tekst: ["Een webtoken ziet eruit als een lange rij tekens met twee punten erin: eyJhbGci…eyJzdWIi…SflKxw… Het eerste stuk is de kop, het tweede de inhoud, het derde de handtekening. Kop en inhoud zijn gewone gegevens die in een tekstvorm gezet zijn. Vergelijk het met een ansichtkaart in een doorzichtige envelop met een zegel erop: je kunt alles lezen, maar niets veranderen zonder dat het zegel breekt.", "A web token looks like a long string of characters with two dots in it: eyJhbGci…eyJzdWIi…SflKxw… The first piece is the header, the second the payload, the third the signature. Header and payload are ordinary data put into a text form. Compare it with a postcard in a see-through envelope with a seal on it: you can read everything, but change nothing without breaking the seal."],
      bouwer: ["JWT staat voor JSON Web Token. Kop en inhoud zijn JSON, omgezet met base64url: een manier om bytes als letters, cijfers, - en _ op te schrijven. Elk webtoken begint met eyJ, want dat is {\" in base64url. De handtekening is gezet over kop.inhoud samen.", "JWT stands for JSON Web Token. Header and payload are JSON, converted with base64url: a way to write bytes as letters, digits, - and _. Every web token starts with eyJ, because that is {\" in base64url. The signature covers header.payload together."],
      maker: ["De afspraak is RFC 7519 (2015). Een ondertekend webtoken heet officieel JWS; er bestaat ook een versleutelde vorm (JWE) met vijf stukken. De kop noemt het algoritme (alg), vaak RS256 (RSA met SHA-256), ES256 (ECDSA) of HS256 (HMAC met een gedeeld geheim), en welke sleutel (kid).", "The standard is RFC 7519 (2015). A signed web token is officially called JWS; there is also an encrypted form (JWE) with five pieces. The header names the algorithm (alg), often RS256 (RSA with SHA-256), ES256 (ECDSA) or HS256 (HMAC with a shared secret), and which key (kid)."]
    },
    {
      kop: ["Leesbaar voor iedereen", "Readable for anyone"],
      tekst: ["Omdat kop en inhoud alleen omgezet zijn, kan iedereen ze terugzetten en lezen. Zet dus nooit iets geheims in een webtoken, zoals een wachtwoord of een burgerservicenummer. Het webtoken bewijst alleen dat de inhoud niet veranderd is. Er zijn zelfs websites waar je er een kunt plakken om hem te bekijken. Doe dat nooit met een echte, want wie hem heeft, kan hem ook gebruiken.", "Because header and payload are only converted, anyone can convert them back and read them. So never put anything secret in a web token, such as a password or a citizen service number. The web token only proves the content has not been changed. There are even websites where you can paste one to view it. Never do that with a real one, because whoever has it can use it too."],
      bouwer: ["In de inhoud staan claims, zoals sub, iss, aud, exp en zelf bedachte velden als rol of afdeling. Een webtoken in je browser, in een adres of in een logboek is door iedereen te lezen die het ziet. Wie privégegevens moet meesturen, gebruikt de versleutelde vorm.", "The payload contains claims, such as sub, iss, aud, exp and invented fields like role or department. A web token in your browser, in an address or in a log can be read by anyone who sees it. Whoever must send private data uses the encrypted form."],
      maker: ["Base64url is geen versleuteling, maar een codering: er is geen sleutel. Je kunt een webtoken plakken in elk hulpmiddel dat base64 kan terugzetten, en je ziet de JSON. Plak echte webtokens met rechten nooit in een website van een ander: dat is hetzelfde als je sessiecookie weggeven.", "Base64url is not encryption, but an encoding: there is no key. You can paste a web token into any tool that can decode base64, and you see the JSON. Never paste real web tokens with rights into someone else’s website: that is the same as giving away your session cookie."]
    },
    {
      kop: ["Geen handtekening", "No signature"],
      tekst: ["De kop zegt hoe het webtoken ondertekend is. Een slordig gemaakt programma gelooft dat gewoon. Zet een aanvaller in de kop: niet ondertekend, en laat hij de handtekening weg, dan accepteert zo’n programma alles wat hij in de inhoud zet. Een goed programma bepaalt dus zelf welke handtekening het verwacht en negeert wat het briefje daarover zegt. Je vraagt een bezoeker ook niet of zijn eigen pas echt is.", "The header says how the web token was signed. A carelessly made program simply believes that. If an attacker puts in the header: not signed, and leaves out the signature, such a program accepts everything they put in the payload. So a good program decides for itself which signature it expects and ignores what the note says about that. You do not ask a visitor whether their own pass is real either."],
      bouwer: ["Dit heet de alg-none-aanval. De afspraak kent het algoritme none voor gevallen waarin de verbinding zelf al vertrouwd is. In 2015 bleken veel bibliotheken het ook te accepteren als de server een handtekening verwachtte. Een server hoort zelf te bepalen welk algoritme hij eist.", "This is called the alg-none attack. The standard has the algorithm none for cases where the connection itself is already trusted. In 2015 many libraries turned out to accept it even when the server expected a signature. A server should decide itself which algorithm it demands."],
      maker: ["Een verwante fout is algoritmeverwarring: de server verwacht RS256 met een openbare sleutel, maar de aanvaller zet HS256 in de kop. Een slordige bibliotheek gebruikt dan de openbare sleutel als gedeeld HMAC-geheim, en die kent de aanvaller. Bind daarom elke sleutel aan één algoritme.", "A related flaw is algorithm confusion: the server expects RS256 with a public key, but the attacker puts HS256 in the header. A careless library then uses the public key as the shared HMAC secret, which the attacker knows. So bind every key to one algorithm."]
    },
    {
      kop: ["Verlopen en intrekken", "Expiring and revoking"],
      tekst: ["Een webtoken heeft een vervaltijd. Daarna moet een server hem weigeren. Maar zolang hij nog geldig is, kan de server niet zomaar zeggen: deze niet meer. Hij zoekt het webtoken namelijk niet op, hij controleert alleen de handtekening. Daarom is hij vaak maar een kwartier geldig, en haalt de app steeds stilletjes een verse op. Bij dat ophalen kan de server dan wel nee zeggen.", "A web token has an expiry time. After that a server must refuse it. But as long as it is still valid, the server cannot simply say: not this one any more. It does not look up the web token, it only checks the signature. That is why it is often only valid for fifteen minutes, and the app keeps quietly fetching a fresh one. When it does, the server can say no after all."],
      bouwer: ["Dat is het voordeel en het nadeel van webtokens: de server hoeft niets op te slaan, maar intrekken is lastig. Daarom laat je ze kort geldig zijn, minuten tot een uur, en gebruik je een verversingstoken dat de autorisatieserver wel kan intrekken.", "That is the advantage and the disadvantage of web tokens: the server need not store anything, but revoking is hard. That is why you keep them valid briefly, minutes to an hour, and use a refresh token that the authorization server can revoke."],
      maker: ["Voor directe intrekking houdt een server een lijst met ingetrokken nummers (jti) bij, of vraagt hij bij elke aanroep de autorisatieserver of het toegangstoken nog goed is (introspection). Dan ben je het voordeel van niets opslaan kwijt. Het is een afweging tussen snelheid en hoe snel je iemand eruit kunt zetten.", "For immediate revocation a server keeps a list of revoked numbers (jti), or asks the authorization server at every call whether the access token is still good (introspection). Then you lose the advantage of storing nothing. It is a trade-off between speed and how quickly you can throw someone out."]
    },
    {
      kop: ["Een voorbeeld: ontleed er een", "An example: take one apart"],
      tekst: ["In het proefje zie je een webtoken van login.werk.nl voor de rooster-app. Terugzetten levert de kop: ondertekend met RS256. En de inhoud: uitgever login.werk.nl, persoon noor, voor rooster-app, verloopt om 10.15 uur. Verander noor in de baas, en de handtekening past niet meer bij de inhoud. Kom je er om half elf mee, dan klopt alles behalve de tijd, en ook dan zegt de server nee.", "In the try-it you see a web token from login.work.nl for the schedule app. Decoding gives the header: signed with RS256. And the payload: issuer login.work.nl, person noor, for schedule-app, expires at 10:15. Change noor into the boss, and the signature no longer matches the content. If you turn up with it at half past ten, everything is right except the time, and then too the server says no."],
      bouwer: ["Een rooster-app die het goed doet, controleert in deze volgorde: het algoritme is wat hij verwacht, de handtekening klopt met de sleutel van login.werk.nl, iss is login.werk.nl, aud is rooster-app, en exp ligt in de toekomst. Pas dan leest hij sub.", "A schedule app that gets it right checks in this order: the algorithm is what it expects, the signature matches the key of login.work.nl, iss is login.work.nl, aud is schedule-app, and exp lies in the future. Only then does it read sub."],
      maker: ["Tijden in een webtoken zijn seconden sinds 1 januari 1970, zoals 1797585300. Servers laten een paar seconden speling toe voor klokken die niet gelijk lopen. Wie kid uit de kop gebruikt om een sleutel van schijf of uit een database te halen, moet oppassen dat de aanvaller daar niet zijn eigen pad of zoekvraag in zet.", "Times in a web token are seconds since 1 January 1970, such as 1797585300. Servers allow a few seconds of leeway for clocks that do not agree. Whoever uses kid from the header to fetch a key from disk or from a database must take care the attacker does not put their own path or query in it."]
    },
    {
      kop: ["Het verkeerde slot", "The wrong lock"],
      tekst: ["Een programma dat webtokens controleert, heeft de openbare sleutel van de uitgever. Iedereen mag die sleutel kennen. Maar een slordig programma laat de kop van het webtoken bepalen hoe het moet controleren. Een aanvaller zet in de kop: controleer met een gedeeld geheim. Het programma pakt dan de openbare sleutel als geheim, en die kent de aanvaller ook.", "A program that checks web tokens has the public key of the issuer. Anyone may know that key. But a careless program lets the header of the web token decide how to check. An attacker writes in the header: check with a shared secret. The program then uses the public key as the secret, and the attacker knows that one too."],
      bouwer: ["De aanvaller maakt dus een eigen webtoken met de naam van de directeur en zet er een handtekening onder, gemaakt met de openbare sleutel als geheim. Het programma rekent op dezelfde manier na en vindt een kloppende handtekening. De oplossing is simpel: het programma beslist zelf welke soort handtekening het verwacht, en kijkt niet naar wat de kop daarover zegt.", "So the attacker makes their own web token with the director’s name and signs it, using the public key as the secret. The program checks in the same way and finds a matching signature. The fix is simple: the program decides itself which kind of signature it expects, and ignores what the header says about it."],
      maker: ["Algorithm confusion: de verifier gebruikt alg uit de header en roept verify(token, key) aan met de RSA public key. Bij alg=HS256 wordt die PEM-tekst de HMAC-sleutel, die de aanvaller kent. Mitigatie: een allowlist van algoritmen per sleutel (bijvoorbeeld alleen RS256 of ES256), sleutels typeren in de bibliotheek, en alg=none altijd weigeren.", "Algorithm confusion: the verifier takes alg from the header and calls verify(token, key) with the RSA public key. With alg=HS256 that PEM text becomes the HMAC key, which the attacker knows. Mitigation: an allowlist of algorithms per key (for example only RS256 or ES256), typed keys in the library, and always rejecting alg=none."]
    },
    {
      kop: ["Waar bewaar je een webtoken?", "Where do you keep a web token?"],
      tekst: ["Een website in je browser moet het webtoken ergens bewaren om het bij elke vraag mee te sturen. Een makkelijke plek is een opslagvakje dat elk script op de pagina kan lezen. Maar komt er ooit een kwaadaardig script op de pagina, bijvoorbeeld via een reactie of een advertentie, dan leest dat het webtoken uit en stuurt het weg. Daarom zit het liever in een cookie waar scripts niet bij kunnen.", "A website in your browser has to keep the web token somewhere to send it with every request. An easy place is a storage box that every script on the page can read. But if a malicious script ever gets onto the page, for example through a comment or an advert, it reads the web token and sends it away. So it is better kept in a cookie that scripts cannot reach."],
      bouwer: ["Een veiliger plek is een cookie met het vinkje Niet voor scripts. Dat cookie gaat vanzelf mee met elke vraag aan de eigen website, maar geen script kan het lezen. Nog een stap verder: de browser krijgt helemaal geen webtoken, alleen een gewoon cookie. De server van de website zelf bewaart het webtoken en stuurt het door naar de andere diensten.", "A safer place is a cookie with the tick Not for scripts. That cookie goes along automatically with every request to the website itself, but no script can read it. One step further: the browser gets no web token at all, only an ordinary cookie. The website’s own server keeps the web token and passes it on to the other services."],
      maker: ["Tokens in localStorage of sessionStorage zijn bij XSS direct uit te lezen. Een HttpOnly, Secure, SameSite-cookie beperkt dat tot misbruik binnen de sessie zelf. Het backend-for-frontend-patroon (BFF) houdt access- en refresh-tokens volledig server-side; de SPA praat alleen met de eigen BFF via een sessiecookie, wat ook CSRF-maatregelen vraagt.", "Tokens in localStorage or sessionStorage can be read directly through XSS. An HttpOnly, Secure, SameSite cookie limits that to misuse within the session itself. The backend-for-frontend pattern (BFF) keeps access and refresh tokens fully server-side; the SPA only talks to its own BFF via a session cookie, which also needs CSRF measures."]
    }
  ],
  proef: {
    w: "jwt",
    kop: ["Proefje: ontleed het webtoken", "Try it: take the web token apart"],
    tekst: ["Bovenaan zie je een webtoken en wat er na terugzetten in staat. De rooster-app krijgt om 10.10 uur steeds een iets ander webtoken. Zeg of hij het aanneemt.", "At the top you see a web token and what it says after decoding. At 10:10 the schedule app keeps receiving a slightly different web token. Say whether it accepts it."],
    opdracht: ["Zeg bij elk webtoken of de rooster-app het aanneemt.", "Say for each web token whether the schedule app accepts it."]
  },
  vragen: [
    {
      q: ["Wie kan de inhoud van een webtoken lezen?", "Who can read the payload of a web token?"],
      opts: [
        ["Iedereen die het webtoken ziet", "Anyone who sees the web token"],
        ["Alleen wie de geheime sleutel heeft", "Only whoever has the secret key"],
        ["Alleen de identiteitsleverancier", "Only the identity provider"],
        ["Niemand, het is versleuteld", "Nobody, it is encrypted"]
      ],
      a: 0,
      why: ["Base64url is een codering, geen versleuteling.", "Base64url is an encoding, not encryption."]
    },
    {
      q: ["Hoe werkt de alg-none-aanval?", "How does the alg-none attack work?"],
      opts: [
        ["De kop zegt niet ondertekend, en de server gelooft dat", "The header says not signed, and the server believes it"],
        ["De aanvaller kraakt RSA met een snelle computer", "The attacker cracks RSA with a fast computer"],
        ["Het webtoken wordt heel lang gemaakt", "The web token is made very long"],
        ["De aanvaller verzet de klok van de server", "The attacker changes the server’s clock"]
      ],
      a: 0,
      why: ["De server moet zelf bepalen welk algoritme hij eist.", "The server must decide itself which algorithm it demands."]
    },
    {
      q: ["Wat controleert een goede app voordat hij sub leest?", "What does a good app check before reading sub?"],
      opts: [
        ["De handtekening en het algoritme", "The signature and the algorithm"],
        ["Dat aud deze app is", "That aud is this app"],
        ["Dat exp nog niet voorbij is", "That exp has not passed yet"],
        ["Hoe lang het webtoken is", "How long the web token is"]
      ],
      a: [0, 1, 2],
      why: ["De lengte zegt niets over echtheid.", "The length says nothing about authenticity."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een webtoken bestaat uit kop, inhoud en handtekening, met punten ertussen.", "A web token consists of header, payload and signature, with dots between them."],
    ["Kop en inhoud zijn alleen omgezet, niet versleuteld: iedereen kan ze lezen.", "Header and payload are only converted, not encrypted: anyone can read them."],
    ["De server bepaalt zelf welk algoritme hij eist, en controleert ook ontvanger en tijd.", "The server decides itself which algorithm it demands, and also checks audience and time."]
  ]
});
