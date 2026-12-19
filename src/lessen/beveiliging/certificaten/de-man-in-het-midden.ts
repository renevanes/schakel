import { les } from '../../les';

export default les({
  slug: "bev-de-man-in-het-midden",
  titel: ["De man in het midden", "The man in the middle"],
  doel: ["Ontdek waarom versleutelen niet genoeg is als je niet zeker weet met wie je praat.", "Discover why encrypting is not enough if you do not know for sure who you are talking to."],
  leer: ["Spreek je een sleutel af met iemand die je niet kunt controleren, dan kan een ander ertussen gaan zitten. Hij spreekt met jou een sleutel af en met de website een tweede, en geeft alles door. Alles is versleuteld, maar hij leest alles. Daarom moet de website bewijzen dat zijn sleutel echt van hem is: dat doet een certificaat.", "If you agree a key with someone you cannot check, someone else can sit in between. They agree one key with you and a second with the website, and pass everything on. Everything is encrypted, but they read everything. That is why the website has to prove its key really belongs to it: that is what a certificate does."],
  kaarten: [
    {
      kop: ["Twee sloten, één luisteraar", "Two locks, one listener"],
      tekst: ["Jij wilt met je bank een geheime sleutel afspreken. Op het wifi van een café zit iemand die jouw berichten onderschept. Hij doet tegen jou alsof hij de bank is, en tegen de bank alsof hij jou is. Met allebei spreekt hij een sleutel af.", "You want to agree a secret key with your bank. On the café wifi someone intercepts your messages. To you they pretend to be the bank, and to the bank they pretend to be you. They agree a key with both."],
      bouwer: ["Dit heet een aanval van de man in het midden (man-in-the-middle). Diffie-Hellman en andere manieren om een sleutel af te spreken beschermen tegen meeluisteren, maar niet tegen iemand die zelf meedoet. Je hebt een manier nodig om te controleren van wie de sleutel is.", "This is called a man-in-the-middle attack. Diffie-Hellman and other ways to agree a key protect against listening in, but not against someone who takes part themselves. You need a way to check whose key it is."],
      maker: ["De aanvaller maakt twee sessies: met jou op basis van zijn sleuteldeel g tot de macht m, met de bank op basis van hetzelfde of een ander deel. Hij ontsleutelt elk pakketje, leest of verandert het, en versleutelt het opnieuw. Voor beide kanten lijkt alles normaal, tot je een ondertekend sleuteldeel eist.", "The attacker makes two sessions: with you based on their key share g to the power m, with the bank based on the same or another share. They decrypt every packet, read or change it, and encrypt it again. To both sides everything looks normal, until you demand a signed key share."]
    },
    {
      kop: ["Hoe kom je ertussen?", "How do you get in between?"],
      tekst: ["Om in het midden te zitten moet je verkeer langs jou laten lopen. Dat kan met een nep-wifinetwerk met dezelfde naam als dat van het café, of door de computer wijs te maken dat jouw apparaat de router is.", "To sit in the middle you have to make the traffic pass through you. That works with a fake wifi network with the same name as the café’s, or by fooling the computer into thinking your device is the router."],
      bouwer: ["Bekende manieren zijn een nep-toegangspunt (evil twin), ARP-vervalsing in het lokale netwerk en een vals antwoord op een DNS-vraag, zodat bank.nl naar het adres van de aanvaller wijst. Ook een router of provider onderweg zit al in het midden.", "Well-known ways are a fake access point (evil twin), ARP spoofing in the local network and a false answer to a DNS question, so that bank.nl points to the attacker’s address. A router or provider on the way is already in the middle too."],
      maker: ["Daarom gaat de beveiliging van internet ervan uit dat het netwerk zelf vijandig is. TLS vertrouwt geen enkele router of DNS-antwoord: alleen de handtekening op het sleuteldeel telt. Met HSTS onthoudt je browser bovendien dat een site alleen via https mag, zodat een aanvaller je niet naar http kan terugduwen.", "That is why internet security assumes the network itself is hostile. TLS trusts no router or DNS answer: only the signature on the key share counts. With HSTS your browser also remembers that a site may only use https, so an attacker cannot push you back to http."]
    },
    {
      kop: ["Het paspoort van een website", "The passport of a website"],
      tekst: ["De oplossing is een bewijs dat de openbare sleutel echt van de bank is. Een bekende uitgever heeft gecontroleerd dat bank.nl van de bank is, en heeft dat met zijn handtekening op een certificaat gezet: naam plus openbare sleutel.", "The solution is proof that the public key really belongs to the bank. A well-known issuer has checked that bank.nl belongs to the bank, and put that with their signature on a certificate: name plus public key."],
      bouwer: ["De website stuurt zijn certificaat mee en zet met zijn geheime sleutel een handtekening onder zijn sleuteldeel. Je browser controleert de handtekening van de uitgever op het certificaat en daarna de handtekening van de website. De man in het midden heeft de geheime sleutel van de bank niet.", "The website sends its certificate along and signs its key share with its secret key. Your browser checks the issuer’s signature on the certificate and then the website’s signature. The man in the middle does not have the bank’s secret key."],
      maker: ["Zo verschuift het probleem: in plaats van elke website te kennen, moet je browser alleen de sleutels van een paar honderd uitgevers kennen. Die staan ingebouwd in je besturingssysteem of browser. Het hele bouwwerk heet publieke sleutelinfrastructuur (PKI).", "That way the problem shifts: instead of knowing every website, your browser only needs to know the keys of a few hundred issuers. Those are built into your operating system or browser. The whole structure is called public key infrastructure (PKI)."]
    },
    {
      kop: ["Wat je wel en niet ziet", "What you do and do not see"],
      tekst: ["Het slotje zegt: dit gesprek is versleuteld, en de andere kant heeft een geldig certificaat voor deze naam. Het zegt niet dat de website eerlijk is. Een nepwinkel kan ook een slotje hebben, voor zijn eigen nepnaam.", "The padlock says: this conversation is encrypted, and the other side has a valid certificate for this name. It does not say the website is honest. A fake shop can also have a padlock, for its own fake name."],
      bouwer: ["Krijgt je browser een certificaat dat niet klopt, bijvoorbeeld voor een andere naam of van een onbekende uitgever, dan toont hij een grote waarschuwing. Klik je toch door, dan kan er precies een man in het midden zitten. Bij een site met HSTS kun je niet eens doorklikken.", "If your browser gets a certificate that does not match, for example for another name or from an unknown issuer, it shows a big warning. If you click through anyway, there may be exactly a man in the middle. With a site that uses HSTS you cannot even click through."],
      maker: ["Sommige bedrijven en virusscanners zetten bewust een eigen uitgever op je computer om verkeer te kunnen bekijken (TLS-inspectie). Voor je browser is dat een toegestane man in het midden. Je ziet het als je het certificaat opent: de uitgever is dan je werkgever of je scanner.", "Some companies and virus scanners deliberately install their own issuer on your computer to be able to inspect traffic (TLS inspection). To your browser that is an allowed man in the middle. You see it when you open the certificate: the issuer is then your employer or your scanner."]
    },
    {
      kop: ["Een voorbeeld: het café-wifi", "An example: the café wifi"],
      tekst: ["In het café zie je twee netwerken: Cafe-Gratis en Cafe_Gratis. Het tweede is van iemand aan het tafeltje naast je. Ga je naar je bank, dan krijgt je browser een certificaat dat niet van een vertrouwde uitgever is, en waarschuwt hij. Zonder certificaten zou je niets merken.", "In the café you see two networks: Cafe-Free and Cafe_Free. The second one belongs to someone at the next table. If you go to your bank, your browser gets a certificate that is not from a trusted issuer, and warns you. Without certificates you would notice nothing."],
      bouwer: ["Kan de aanvaller alleen gewone http-pagina’s zien, dan ziet hij alles. Bij https ziet hij wel met welke website je verbinding maakt, omdat de naam vaak nog leesbaar in het eerste bericht staat, maar niet wat je daar doet.", "If the attacker can only see plain http pages, they see everything. With https they can see which website you connect to, because the name is often still readable in the first message, but not what you do there."],
      maker: ["Die leesbare naam heet SNI. Met versleutelde ClientHello (ECH) wordt ook die verborgen achter een gedeelde voorkant. Wat overblijft voor de aanvaller: het IP-adres, de tijd en hoeveel bytes er gaan.", "That readable name is called SNI. With encrypted ClientHello (ECH) even that is hidden behind a shared front. What is left for the attacker: the IP address, the time and how many bytes go across."]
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
