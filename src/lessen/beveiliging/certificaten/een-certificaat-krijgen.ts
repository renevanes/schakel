import { les } from '../../les.ts';

export default les({
  slug: "bev-een-certificaat-krijgen",
  titel: ["Een certificaat krijgen", "Getting a certificate"],
  doel: ["Ontdek hoe een website een certificaat aanvraagt en hoe hij bewijst dat de naam van hem is.", "Discover how a website requests a certificate and how it proves the name belongs to it."],
  leer: ["Een website maakt zelf een sleutelpaar en stuurt een aanvraag met zijn openbare sleutel naar een uitgever. De uitgever wil bewijs dat de naam van de aanvrager is: de website moet een opdracht uitvoeren die alleen de eigenaar kan, zoals een bestand op de site zetten. Let’s Encrypt doet dit sinds 2015 gratis en automatisch met ACME.", "A website makes its own key pair and sends a request with its public key to an issuer. The issuer wants proof the name belongs to the requester: the website must carry out a task only the owner can, like putting a file on the site. Let’s Encrypt has done this for free and automatically with ACME since 2015."],
  kaarten: [
    {
      kop: ["Eerst een eigen sleutelpaar", "First your own key pair"],
      tekst: ["De geheime sleutel van een website verlaat de server nooit. De website maakt zelf een sleutelpaar en stuurt alleen de openbare sleutel naar de uitgever, met de namen waarvoor het certificaat moet gelden. Zo hoeft de uitgever jouw geheim nooit te zien, en kan hij het ook niet kwijtraken. Vraagt een bedrijf je om de geheime sleutel op te sturen, dan klopt er iets niet. Maak bij verhuizen liever een nieuw paar.", "A website’s secret key never leaves the server. The website makes its own key pair and sends only the public key to the issuer, with the names the certificate should cover. That way the issuer never has to see your secret, and cannot lose it either. If a company asks you to send the secret key, something is wrong. When you move, it is better to make a new pair."],
      bouwer: ["Dat pakketje heet een certificaataanvraag (Certificate Signing Request, CSR). Het is ondertekend met de nieuwe geheime sleutel, zodat de uitgever ziet dat de aanvrager die sleutel echt heeft.", "That package is called a Certificate Signing Request (CSR). It is signed with the new secret key, so the issuer can see the requester really has that key."],
      maker: ["Een CSR volgt PKCS #10. Met openssl req -new -key site.key -subj /CN=bank.nl -addext subjectAltName=DNS:bank.nl,DNS:www.bank.nl maak je er een. De CA negeert vaak alles behalve de openbare sleutel en de namen, en vult de rest zelf in.", "A CSR follows PKCS #10. With openssl req -new -key site.key -subj /CN=bank.nl -addext subjectAltName=DNS:bank.nl,DNS:www.bank.nl you make one. The CA often ignores everything except the public key and the names, and fills in the rest itself."]
    },
    {
      kop: ["Bewijs dat de naam van jou is", "Prove the name is yours"],
      tekst: ["De uitgever geeft je een opdracht met een willekeurig woord. Je zet dat woord op een plek die alleen de eigenaar van de naam kan aanpassen: een bestand op de website, of een regel in het adresboek van de naam. De uitgever kijkt of het er staat. Het is als een brief met een code naar je huisadres: wie hem kan voorlezen, woont er blijkbaar. Ze vragen het vanaf meer plekken op de wereld tegelijk.", "The issuer gives you a task with a random word. You put that word in a place only the owner of the name can change: a file on the website, or a line in the name’s address book. The issuer checks whether it is there. It is like a letter with a code sent to your home address: whoever can read it out apparently lives there. They ask from several places in the world at once."],
      bouwer: ["De twee gewone manieren heten HTTP-01 (een bestand onder /.well-known/acme-challenge/ op de website) en DNS-01 (een TXT-regel bij _acme-challenge in de DNS). Met DNS-01 kun je ook een wildcard krijgen.", "The two usual ways are called HTTP-01 (a file under /.well-known/acme-challenge/ on the website) and DNS-01 (a TXT record at _acme-challenge in DNS). With DNS-01 you can also get a wildcard."],
      maker: ["Omdat een aanvaller het netwerk van de CA misschien kan omleiden, kijken CA’s vanaf meerdere plekken op de wereld tegelijk (multi-perspective validation). Met een CAA-regel in de DNS bepaalt een eigenaar welke CA’s überhaupt voor zijn naam mogen uitgeven.", "Because an attacker might be able to redirect the CA’s network, CAs check from several places in the world at once (multi-perspective validation). With a CAA record in DNS an owner decides which CAs may issue for their name at all."]
    },
    {
      kop: ["Gratis en automatisch", "Free and automatic"],
      tekst: ["Vroeger kostte een certificaat geld en moest je het elk jaar met de hand vernieuwen. Daardoor hadden veel sites geen slotje. Sinds 2015 geeft Let’s Encrypt gratis certificaten, en een programmaatje op de server vernieuwt ze vanzelf. Dat veranderde het internet in een paar jaar: nu gaat bijna elke pagina versleuteld. Gaat het vernieuwen een keer stuk, dan merk je dat pas als hij verloopt, dus laat je waarschuwen.", "Certificates used to cost money and you had to renew them by hand every year. So many sites had no padlock. Since 2015 Let’s Encrypt gives free certificates, and a small program on the server renews them by itself. That changed the internet in a few years: now almost every page is encrypted. If renewing breaks one day, you only notice when it expires, so have yourself warned."],
      bouwer: ["Het afsprakenstelsel tussen dat programmaatje en de CA heet ACME. Bekende programma’s zijn certbot en de ingebouwde ACME van webservers zoals Caddy. Let’s Encrypt geeft nu het grootste deel van alle certificaten op internet uit.", "The protocol between that small program and the CA is called ACME. Well-known programs are certbot and the built-in ACME of web servers such as Caddy. Let’s Encrypt now issues most of all certificates on the internet."],
      maker: ["ACME (RFC 8555) is een reeks ondertekende JSON-berichten: account maken, bestelling (order) met namen, per naam een autorisatie met opdrachten, de CSR insturen (finalize) en het certificaat ophalen. Let’s Encrypt geeft sinds 2025 ook certificaten die maar zes dagen gelden.", "ACME (RFC 8555) is a series of signed JSON messages: create an account, an order with names, per name an authorization with challenges, send in the CSR (finalize) and fetch the certificate. Since 2025 Let’s Encrypt also issues certificates valid for only six days."]
    },
    {
      kop: ["DV, OV en EV", "DV, OV and EV"],
      tekst: ["Er zijn soorten certificaten die verschillen in wat de uitgever controleert. Bij de gewone soort alleen dat je de naam beheert. Bij duurdere soorten ook dat je organisatie echt bestaat. In je browser zie je het verschil bijna niet meer. De versleuteling is bij alle soorten precies even sterk. Je betaalt dus voor het nakijken van papieren, niet voor een beter slot.", "There are kinds of certificates that differ in what the issuer checks. With the usual kind only that you control the name. With more expensive kinds also that your organisation really exists. In your browser you hardly see the difference any more. The encryption is exactly equally strong with all kinds. So you pay for the checking of papers, not for a better lock."],
      bouwer: ["Domeinvalidatie (DV) controleert alleen de naam, organisatievalidatie (OV) ook de organisatie, en uitgebreide validatie (EV) nog strenger. Browsers lieten vroeger bij EV een groene balk met de bedrijfsnaam zien, maar stopten daarmee rond 2019.", "Domain validation (DV) checks only the name, organisation validation (OV) also the organisation, and extended validation (EV) more strictly still. Browsers used to show a green bar with the company name for EV, but stopped around 2019."],
      maker: ["Onderzoek liet zien dat mensen de groene balk niet opmerkten of niet begrepen, en een onderzoeker kreeg een EV-certificaat voor een zelf opgericht bedrijf met de naam Stripe, Inc in een andere staat. Het idee dat een slotje iets over eerlijkheid zegt, hebben browsers daarom losgelaten.", "Research showed people did not notice or did not understand the green bar, and a researcher got an EV certificate for a company they had set up called Stripe, Inc in another state. Browsers have therefore let go of the idea that a padlock says something about honesty."]
    },
    {
      kop: ["Een voorbeeld: een site op een nieuwe server", "An example: a site on a new server"],
      tekst: ["Je zet een website op een nieuwe server en wijst de naam ernaartoe. De server maakt een sleutelpaar, vraagt een certificaat aan, zet het opdrachtbestand neer, en binnen een minuut heeft de site een slotje. Vroeger was dat een middag werk met formulieren. Lukt het niet, kijk dan eerst of de naam al echt naar de nieuwe plek wijst: soms duurt dat een paar uur, en dan zoekt de uitgever nog op het oude adres.", "You put a website on a new server and point the name at it. The server makes a key pair, requests a certificate, puts the challenge file in place, and within a minute the site has a padlock. It used to be an afternoon of work with forms. If it fails, first check whether the name really points to the new place yet: sometimes that takes a few hours, and the issuer is then still looking at the old address."],
      bouwer: ["Na een paar weken, ruim voordat het certificaat verloopt, doet de server het opnieuw. Zie je toch een verlopen certificaat op een site, dan is dat automatische vernieuwen meestal stilletjes kapotgegaan.", "After a few weeks, well before the certificate expires, the server does it again. If you still see an expired certificate on a site, that automatic renewing has usually broken quietly."],
      maker: ["In de logboeken zie je de stappen: newOrder, een opdracht http-01 met token, de CA haalt /.well-known/acme-challenge/token op vanaf meerdere plekken, status valid, finalize met de CSR, en dan het certificaat plus tussencertificaat als één PEM-bestand.", "In the logs you see the steps: newOrder, an http-01 challenge with a token, the CA fetches /.well-known/acme-challenge/token from several places, status valid, finalize with the CSR, and then the certificate plus intermediate as one PEM file."]
    },
    {
      kop: ["Bewijzen via de adressenlijst", "Proving via the address list"],
      tekst: ["Je kunt ook bewijzen dat een naam van jou is zonder een website te draaien. Je zet het willekeurige woord van de uitgever in het adresboek van internet, waar staat welk adres bij welke naam hoort. Alleen de eigenaar van de naam kan daar iets in zetten. Zo kun je ook een certificaat krijgen voor alle namen tegelijk, zoals alles wat eindigt op bakkerij.nl.", "You can also prove that a name is yours without running a website. You put the issuer’s random word in the internet’s address book, which says which address belongs to which name. Only the owner of the name can put something there. That way you can also get a certificate for all names at once, such as everything ending in bakkerij.nl."],
      bouwer: ["Bij deze manier maak je een extra regel in het adresboek, met een vaste naam ervoor en het woord van de uitgever erin. De uitgever kijkt die regel na, vanaf meerdere plekken op internet tegelijk, zodat een aanvaller hem niet ergens onderweg kan vervalsen. Programma’s die certificaten automatisch vernieuwen, kunnen het adresboek zelf aanpassen als ze daar toestemming voor hebben.", "With this method you add an extra line to the address book, with a fixed name in front and the issuer’s word in it. The issuer checks that line, from several places on the internet at once, so an attacker cannot forge it somewhere on the way. Programs that renew certificates automatically can edit the address book themselves if they are allowed to."],
      maker: ["Wildcardcertificaten vereisen DNS-01. Let’s Encrypt valideert met multi-perspective validation vanaf meerdere netwerkpunten tegen BGP-kaping; sinds 2025 is dat ook in de Baseline Requirements verplicht.", "Wildcard certificates require DNS-01. Let’s Encrypt validates with multi-perspective validation from several network vantage points against BGP hijacking; since 2025 this is also required in the Baseline Requirements."]
    },
    {
      kop: ["Zeggen wie het mag", "Saying who may do it"],
      tekst: ["Elke uitgever kan in principe voor elke naam een certificaat maken. Als eigenaar kun je dat beperken. Je zet in het adresboek van internet een regel: alleen deze uitgever mag certificaten voor mijn naam maken. Elke andere uitgever moet die regel nakijken en weigeren. Zo kan een oplichter niet bij een slordige uitgever ergens anders toch een certificaat voor jouw naam halen.", "In principle every issuer can make a certificate for any name. As the owner you can restrict that. You put a line in the internet’s address book: only this issuer may make certificates for my name. Every other issuer must check that line and refuse. That way a fraudster cannot get a certificate for your name from a sloppy issuer somewhere else."],
      bouwer: ["Die regel geldt ook voor alle namen onder jouw naam, tenzij je daar iets anders zet. Je kunt er ook een adres in zetten waar een uitgever een melding naartoe stuurt als iemand een certificaat probeert aan te vragen die niet mag. De regel beschermt alleen bij het aanvragen: een browser kijkt er niet naar. Daarom werkt hij samen met de openbare logboeken van alle certificaten.", "That line also applies to all names under your name, unless you put something else there. You can also include an address where an issuer sends a notice if someone tries to request a certificate who is not allowed to. The line only protects at the time of requesting: a browser does not look at it. That is why it works together with the public logbooks of all certificates."],
      maker: ["Een CAA-record (RFC 8659) zoals bakkerij.nl. CAA 0 issue \"letsencrypt.org\" beperkt uitgifte; issuewild regelt wildcards en iodef geeft een meldadres. CA’s moeten CAA sinds september 2017 controleren (Baseline Requirements), waarbij de zoektocht omhoog loopt door de DNS-boom. RFC 8657 voegt accounturi en validationmethods toe om uitgifte aan één ACME-account te binden.", "A CAA record (RFC 8659) such as bakkerij.nl. CAA 0 issue \"letsencrypt.org\" restricts issuance; issuewild handles wildcards and iodef gives a reporting address. CAs have had to check CAA since September 2017 (Baseline Requirements), with the lookup climbing up the DNS tree. RFC 8657 adds accounturi and validationmethods to bind issuance to one ACME account."]
    }
  ],
  proef: {
    w: "acme",
    kop: ["Proefje: een certificaat aanvragen", "Try it: requesting a certificate"],
    tekst: ["Zet de stappen op volgorde, van een nieuwe server tot een slotje.", "Put the steps in order, from a new server to a padlock."],
    opdracht: ["Zet alle stappen in de goede volgorde.", "Put all the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom stuurt een website alleen zijn openbare sleutel naar de uitgever?", "Why does a website send only its public key to the issuer?"],
      opts: [
        ["De geheime sleutel mag de server nooit verlaten", "The secret key must never leave the server"],
        ["De geheime sleutel past niet in een aanvraag", "The secret key does not fit in a request"],
        ["De uitgever maakt de geheime sleutel zelf wel", "The issuer makes the secret key itself"],
        ["Openbare sleutels zijn sneller te versturen", "Public keys are faster to send"]
      ],
      a: 0,
      why: ["Alleen de website hoort de geheime sleutel te kennen.", "Only the website should know the secret key."]
    },
    {
      q: ["Hoe kun je bewijzen dat een naam van jou is?", "How can you prove a name is yours?"],
      opts: [
        ["Een opdrachtbestand op de website zetten", "Put a challenge file on the website"],
        ["Een regel met de opdracht in de DNS zetten", "Put a record with the challenge in DNS"],
        ["Een foto van je paspoort mailen", "Email a photo of your passport"],
        ["De naam van je website hardop zeggen", "Say the name of your website out loud"]
      ],
      a: [0, 1],
      why: ["Alleen wie de naam beheert, kan de website of de DNS aanpassen.", "Only whoever controls the name can change the website or DNS."],
      kind: "multiple"
    },
    {
      q: ["Wat veranderde er toen certificaten gratis en automatisch werden?", "What changed when certificates became free and automatic?"],
      opts: [
        ["Bijna alle websites kregen een slotje", "Almost all websites got a padlock"],
        ["Websites werden allemaal eerlijker", "Websites all became more honest"],
        ["Certificaten werden langer geldig", "Certificates became valid for longer"],
        ["Browsers hadden geen wortels meer nodig", "Browsers no longer needed roots"]
      ],
      a: 0,
      why: ["Een slotje zegt nog steeds niets over eerlijkheid.", "A padlock still says nothing about honesty."]
    }
  ],
  kern: [
    ["Een website maakt zelf een sleutelpaar en stuurt alleen de openbare sleutel in een aanvraag (CSR).", "A website makes its own key pair and sends only the public key in a request (CSR)."],
    ["De uitgever laat je bewijzen dat de naam van jou is, met een bestand op de site of een regel in de DNS.", "The issuer has you prove the name is yours, with a file on the site or a record in DNS."],
    ["Met ACME vraagt en vernieuwt een server zijn certificaat vanzelf, gratis bij Let’s Encrypt.", "With ACME a server requests and renews its certificate by itself, free at Let’s Encrypt."]
  ]
});
