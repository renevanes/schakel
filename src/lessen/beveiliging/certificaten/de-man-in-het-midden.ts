import { les } from '../../les';

export default les({
  slug: "bev-de-man-in-het-midden",
  titel: ["De man in het midden", "The man in the middle"],
  doel: ["Ontdek waarom versleutelen niet genoeg is als je niet zeker weet met wie je praat.", "Discover why encrypting is not enough if you do not know for sure who you are talking to."],
  leer: ["Spreek je een sleutel af met iemand die je niet kunt controleren, dan kan een ander ertussen gaan zitten. Hij spreekt met jou een sleutel af en met de website een tweede, en geeft alles door. Alles is versleuteld, maar hij leest alles. Daarom moet de website bewijzen dat zijn sleutel echt van hem is: dat doet een certificaat.", "If you agree a key with someone you cannot check, someone else can sit in between. They agree one key with you and a second with the website, and pass everything on. Everything is encrypted, but they read everything. That is why the website has to prove its key really belongs to it: that is what a certificate does."],
  kaarten: [
    {
      kop: ["Twee sloten, één luisteraar", "Two locks, one listener"],
      tekst: ["Jij wilt met je bank een geheime sleutel afspreken. Op het wifi van een café zit iemand die jouw berichten onderschept. Hij doet tegen jou alsof hij de bank is, en tegen de bank alsof hij jou is. Met allebei spreekt hij een sleutel af. Hij leest elk bericht, versleutelt het opnieuw en stuurt het door. Jij en de bank zien niets vreemds, want alles komt gewoon aan.", "You want to agree a secret key with your bank. On the café wifi someone intercepts your messages. To you they pretend to be the bank, and to the bank they pretend to be you. They agree a key with both. They read every message, encrypt it again and pass it on. You and the bank see nothing odd, because everything simply arrives."],
      bouwer: ["Dit heet een aanval van de man in het midden (man-in-the-middle). Diffie-Hellman en andere manieren om een sleutel af te spreken beschermen tegen meeluisteren, maar niet tegen iemand die zelf meedoet. Je hebt een manier nodig om te controleren van wie de sleutel is.", "This is called a man-in-the-middle attack. Diffie-Hellman and other ways to agree a key protect against listening in, but not against someone who takes part themselves. You need a way to check whose key it is."],
      maker: ["De aanvaller maakt twee sessies: met jou op basis van zijn sleuteldeel g tot de macht m, met de bank op basis van hetzelfde of een ander deel. Hij ontsleutelt elk pakketje, leest of verandert het, en versleutelt het opnieuw. Voor beide kanten lijkt alles normaal, tot je een ondertekend sleuteldeel eist.", "The attacker makes two sessions: with you based on their key share g to the power m, with the bank based on the same or another share. They decrypt every packet, read or change it, and encrypt it again. To both sides everything looks normal, until you demand a signed key share."]
    },
    {
      kop: ["Hoe kom je ertussen?", "How do you get in between?"],
      tekst: ["Om in het midden te zitten moet je verkeer langs jou laten lopen. Dat kan met een nep-wifinetwerk met dezelfde naam als dat van het café, of door de computer wijs te maken dat jouw apparaat de router is. Je telefoon kiest graag een netwerk waarvan hij de naam al kent, en ziet niet wie er achter zit. Zet dat automatisch verbinden dus uit voor netwerken in hotels, treinen en cafés.", "To sit in the middle you have to make the traffic pass through you. That works with a fake wifi network with the same name as the café’s, or by fooling the computer into thinking your device is the router. Your phone likes to choose a network whose name it already knows, and does not see who is behind it. So switch off automatic connecting for networks in hotels, trains and cafés."],
      bouwer: ["Bekende manieren zijn een nep-toegangspunt (evil twin), ARP-vervalsing in het lokale netwerk en een vals antwoord op een DNS-vraag, zodat bank.nl naar het adres van de aanvaller wijst. Ook een router of provider onderweg zit al in het midden.", "Well-known ways are a fake access point (evil twin), ARP spoofing in the local network and a false answer to a DNS question, so that bank.nl points to the attacker’s address. A router or provider on the way is already in the middle too."],
      maker: ["Daarom gaat de beveiliging van internet ervan uit dat het netwerk zelf vijandig is. TLS vertrouwt geen enkele router of DNS-antwoord: alleen de handtekening op het sleuteldeel telt. Met HSTS onthoudt je browser bovendien dat een site alleen via https mag, zodat een aanvaller je niet naar http kan terugduwen.", "That is why internet security assumes the network itself is hostile. TLS trusts no router or DNS answer: only the signature on the key share counts. With HSTS your browser also remembers that a site may only use https, so an attacker cannot push you back to http."]
    },
    {
      kop: ["Het paspoort van een website", "The passport of a website"],
      tekst: ["De oplossing is een bewijs dat de openbare sleutel echt van de bank is. Een bekende uitgever heeft gecontroleerd dat bank.nl van de bank is, en heeft dat met zijn handtekening op een certificaat gezet: naam plus openbare sleutel. De luisteraar kan dat kaartje wel laten zien, maar hij heeft de geheime sleutel niet die erbij hoort. Bij de eerste vraag valt hij dus door de mand.", "The solution is proof that the public key really belongs to the bank. A well-known issuer has checked that bank.nl belongs to the bank, and put that with their signature on a certificate: name plus public key. The listener can show that card, but does not have the secret key that goes with it. So they are found out at the first question."],
      heel: ['bouwer'], bouwer: ["De website stuurt zijn certificaat mee en zet met zijn geheime sleutel een handtekening onder zijn sleuteldeel. Je browser controleert de handtekening van de uitgever op het certificaat en daarna de handtekening van de website. De man in het midden heeft de geheime sleutel van de bank niet.", "The website sends its certificate along and signs its key share with its secret key. Your browser checks the issuer’s signature on the certificate and then the website’s signature. The man in the middle does not have the bank’s secret key."],
      maker: ["Zo verschuift het probleem: in plaats van elke website te kennen, moet je browser alleen de sleutels van een paar honderd uitgevers kennen. Die staan ingebouwd in je besturingssysteem of browser. Het hele bouwwerk heet publieke sleutelinfrastructuur (PKI).", "That way the problem shifts: instead of knowing every website, your browser only needs to know the keys of a few hundred issuers. Those are built into your operating system or browser. The whole structure is called public key infrastructure (PKI)."]
    },
    {
      kop: ["Wat je wel en niet ziet", "What you do and do not see"],
      tekst: ["Het slotje zegt: dit gesprek is versleuteld, en de andere kant heeft een geldig certificaat voor deze naam. Het zegt niet dat de website eerlijk is. Een nepwinkel kan ook een slotje hebben, voor zijn eigen nepnaam. Het is als een geldig nummerbord: je weet welke auto het is, niet of de bestuurder aardig is. Daarom blijft lezen wat er in de adresbalk staat het belangrijkste wat jij zelf kunt doen.", "The padlock says: this conversation is encrypted, and the other side has a valid certificate for this name. It does not say the website is honest. A fake shop can also have a padlock, for its own fake name. It is like a valid number plate: you know which car it is, not whether the driver is nice. So reading what is in the address bar remains the most important thing you can do yourself."],
      bouwer: ["Krijgt je browser een certificaat dat niet klopt, bijvoorbeeld voor een andere naam of van een onbekende uitgever, dan toont hij een grote waarschuwing. Klik je toch door, dan kan er precies een man in het midden zitten. Bij een site met HSTS kun je niet eens doorklikken.", "If your browser gets a certificate that does not match, for example for another name or from an unknown issuer, it shows a big warning. If you click through anyway, there may be exactly a man in the middle. With a site that uses HSTS you cannot even click through."],
      maker: ["Sommige bedrijven en virusscanners zetten bewust een eigen uitgever op je computer om verkeer te kunnen bekijken (TLS-inspectie). Voor je browser is dat een toegestane man in het midden. Je ziet het als je het certificaat opent: de uitgever is dan je werkgever of je scanner.", "Some companies and virus scanners deliberately install their own issuer on your computer to be able to inspect traffic (TLS inspection). To your browser that is an allowed man in the middle. You see it when you open the certificate: the issuer is then your employer or your scanner."]
    },
    {
      kop: ["Een voorbeeld: het café-wifi", "An example: the café wifi"],
      tekst: ["In het café zie je twee netwerken: Cafe-Gratis en Cafe_Gratis. Het tweede is van iemand aan het tafeltje naast je. Ga je naar je bank, dan krijgt je browser een certificaat dat niet van een vertrouwde uitgever is, en waarschuwt hij. Zonder certificaten zou je niets merken. Klik zo’n waarschuwing dus nooit weg, maar gebruik even je eigen mobiele internet.", "In the café you see two networks: Cafe-Free and Cafe_Free. The second one belongs to someone at the next table. If you go to your bank, your browser gets a certificate that is not from a trusted issuer, and warns you. Without certificates you would notice nothing. So never click such a warning away, but use your own mobile internet for a moment."],
      bouwer: ["Kan de aanvaller alleen gewone http-pagina’s zien, dan ziet hij alles. Bij https ziet hij wel met welke website je verbinding maakt, omdat de naam vaak nog leesbaar in het eerste bericht staat, maar niet wat je daar doet.", "If the attacker can only see plain http pages, they see everything. With https they can see which website you connect to, because the name is often still readable in the first message, but not what you do there."],
      maker: ["Die leesbare naam heet SNI. Met versleutelde ClientHello (ECH) wordt ook die verborgen achter een gedeelde voorkant. Wat overblijft voor de aanvaller: het IP-adres, de tijd en hoeveel bytes er gaan.", "That readable name is called SNI. With encrypted ClientHello (ECH) even that is hidden behind a shared front. What is left for the attacker: the IP address, the time and how many bytes go across."]
    },
    {
      kop: ["Met opzet in het midden", "In the middle on purpose"],
      tekst: ["Sommige bedrijven en scholen zetten met opzet een man in het midden op hun eigen netwerk. Ze zetten op elke laptop een eigen wortelcertificaat. Hun portier kan dan al het versleutelde verkeer openmaken, nakijken op gevaarlijke dingen, en weer dichtmaken. Je ziet nog steeds een slotje. Op een laptop of telefoon van je werk is je verkeer dus niet altijd zo privé als het lijkt.", "Some companies and schools deliberately put a man in the middle on their own network. They install their own root certificate on every laptop. Their doorkeeper can then open all encrypted traffic, check it for dangerous things, and close it again. You still see a padlock. On a work laptop or phone your traffic is therefore not always as private as it looks."],
      bouwer: ["Dat werkt alleen omdat het bedrijf zijn eigen wortel op het apparaat heeft gezet. Op je eigen telefoon zonder die wortel zie je meteen een waarschuwing. Je kunt de uitgever van een certificaat bekijken door op het slotje te tikken: staat daar de naam van je werkgever in plaats van een bekende uitgever, dan kijkt er iemand mee. Zo’n portier kan zelf ook een zwakke plek worden als hij slecht gebouwd is.", "That only works because the company has put its own root on the device. On your own phone without that root you see a warning at once. You can view a certificate’s issuer by tapping the padlock: if it shows your employer’s name instead of a well-known issuer, someone is watching. Such a doorkeeper can itself become a weak spot if it is badly built."],
      maker: ["TLS-inspectie (TLS-onderschepping) door middleboxes en endpointsoftware termineert de verbinding met een on-the-fly gegenereerd certificaat, ondertekend door een privéroot die via groepsbeleid of MDM is uitgerold. Onderzoek (Durumeric e.a., 2017) toonde dat veel producten de beveiliging verlaagden: zwakkere cipher suites, gebrekkige certificaatvalidatie. Gepinde apps en certificaattransparantie detecteren zulke certificaten niet automatisch.", "TLS inspection (TLS interception) by middleboxes and endpoint software terminates the connection with an on-the-fly generated certificate, signed by a private root rolled out via group policy or MDM. Research (Durumeric et al., 2017) showed that many products lowered security: weaker cipher suites, flawed certificate validation. Pinned apps and certificate transparency do not automatically detect such certificates."]
    },
    {
      kop: ["Een app die de sleutel al kent", "An app that already knows the key"],
      tekst: ["Een bank-app hoeft niet alle uitgevers in de wereld te vertrouwen. De makers kunnen in de app zetten welke open sleutel hun server heeft. Klopt de sleutel van de server niet met die in de app, dan weigert hij, ook als het certificaat verder geldig lijkt. Dat heet vastpinnen. Een man in het midden komt er dan niet tussen, zelfs niet met een eigen wortel op je telefoon.", "A banking app does not need to trust every issuer in the world. The makers can put into the app which open key their server has. If the server’s key does not match the one in the app, it refuses, even if the certificate otherwise looks valid. That is called pinning. A man in the middle then cannot get in between, not even with their own root on your phone."],
      bouwer: ["Vastpinnen heeft een risico: verandert de sleutel van de server, bijvoorbeeld na een lek, dan werkt de oude app niet meer tot iedereen een update heeft. Daarom pinnen makers vaak twee sleutels: de huidige en een reserve die veilig opgeborgen ligt. Voor websites werd vastpinnen ooit ook gebruikt, maar daar bleek het te gevaarlijk: één fout en een site was maandenlang onbereikbaar.", "Pinning has a risk: if the server’s key changes, for example after a leak, the old app stops working until everyone has an update. That is why makers often pin two keys: the current one and a spare that is safely stored. Pinning was once also used for websites, but there it turned out to be too dangerous: one mistake and a site was unreachable for months."],
      maker: ["Certificate pinning legt de verwachte SPKI-hash vast in de client (bijvoorbeeld Android Network Security Config of een TrustManager). Best practice is een back-uppin van een offline sleutel. HTTP Public Key Pinning (HPKP, RFC 7469) werd door Chrome in 2018 verwijderd vanwege het risico op zelf veroorzaakte onbereikbaarheid en ransom-pinning; certificaattransparantie verving het grotendeels.", "Certificate pinning fixes the expected SPKI hash in the client (for example Android Network Security Config or a TrustManager). Best practice is a backup pin from an offline key. HTTP Public Key Pinning (HPKP, RFC 7469) was removed by Chrome in 2018 because of the risk of self-inflicted unreachability and ransom pinning; certificate transparency largely replaced it."]
    }
  ],
  proef: {
    w: "midden",
    kop: ["Proefje: wat ziet de man in het midden?", "Try it: what does the man in the middle see?"],
    tekst: ["Iemand zit tussen jou en het internet. Zeg bij elke situatie of hij kan meelezen.", "Someone sits between you and the internet. Say for each situation whether they can read along."],
    opdracht: ["Zeg bij elke situatie of de man in het midden kan meelezen.", "Say for each situation whether the man in the middle can read along."]
  },
  vragen: [
    {
      q: ["Waarom beschermt alleen versleutelen niet tegen de man in het midden?", "Why does encrypting alone not protect against the man in the middle?"],
      opts: [
        ["Je kunt een sleutel afspreken met de verkeerde partij", "You can agree a key with the wrong party"],
        ["Versleuteling werkt niet via wifi in een café of op straat", "Encryption does not work over wifi in a café or outside"],
        ["De man in het midden kan AES in een paar seconden kraken", "The man in the middle can crack AES in a few seconds"],
        ["Versleuteling werkt alleen voor tekst, niet voor plaatjes", "Encryption only works for text, not for pictures"]
      ],
      a: 0,
      why: ["Hij heeft gewoon de sleutels, want hij sprak ze zelf af.", "They simply have the keys, because they agreed them themselves."]
    },
    {
      q: ["Wat zegt het slotje in je browser?", "What does the padlock in your browser say?"],
      opts: [
        ["Het gesprek is versleuteld", "The conversation is encrypted"],
        ["De site heeft een geldig certificaat voor deze naam", "The site has a valid certificate for this name"],
        ["De winkel is eerlijk en levert echt", "The shop is honest and really delivers"],
        ["De site heeft geen virussen", "The site has no viruses"]
      ],
      a: [0, 1],
      why: ["Een slotje zegt niets over eerlijkheid.", "A padlock says nothing about honesty."],
      kind: "multiple"
    },
    {
      q: ["Je browser waarschuwt dat het certificaat van je bank niet klopt. Wat doe je?", "Your browser warns that your bank’s certificate does not match. What do you do?"],
      opts: [
        ["Niet doorklikken en het later via een ander netwerk proberen", "Not click through and try later on another network"],
        ["Doorklikken, want je kent je bank en het adres klopt", "Click through, because you know your bank and the address is right"],
        ["Het wachtwoord intikken maar geen geld overmaken", "Type the password but not transfer money"],
        ["De pagina een paar keer opnieuw laden tot het werkt", "Reload the page a few times until it works"]
      ],
      a: 0,
      why: ["Een waarschuwing kan betekenen dat er iemand in het midden zit.", "A warning can mean someone is in the middle."]
    }
  ],
  kern: [
    ["Wie een sleutel afspreekt zonder te controleren met wie, kan een man in het midden treffen.", "Whoever agrees a key without checking with whom can meet a man in the middle."],
    ["Een certificaat bewijst dat de openbare sleutel echt van de website is.", "A certificate proves the public key really belongs to the website."],
    ["Het slotje zegt dat het gesprek versleuteld en de naam gecontroleerd is, niet dat de site eerlijk is.", "The padlock says the conversation is encrypted and the name checked, not that the site is honest."]
  ]
});
