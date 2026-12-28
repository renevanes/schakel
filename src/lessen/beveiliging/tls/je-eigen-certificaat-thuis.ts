import { les } from '../../les.ts';

export default les({
  slug: "bev-je-eigen-certificaat-thuis",
  titel: ["Je eigen certificaat thuis", "Your own certificate at home"],
  doel: ["Ontdek waarom je browser waarschuwt bij je router of een apparaat thuis, en hoe je dat goed oplost.", "Discover why your browser warns you at your router or a device at home, and how to solve it properly."],
  leer: ["Apparaten thuis, zoals een router of een printer, hebben vaak een certificaat dat ze zelf ondertekenden. Je browser kent die uitgever niet en waarschuwt. Je kunt die waarschuwing voor dat ene apparaat accepteren, of beter: een eigen kleine uitgever maken en die op je eigen apparaten vertrouwen. Een openbare uitgever geeft geen certificaat voor namen die alleen bij jou thuis bestaan.", "Devices at home, such as a router or a printer, often have a certificate they signed themselves. Your browser does not know that issuer and warns. You can accept that warning for that one device, or better: make your own small issuer and trust it on your own devices. A public issuer gives no certificate for names that only exist in your home."],
  kaarten: [
    {
      kop: ["Zelf ondertekend", "Self-signed"],
      tekst: ["Een apparaat kan zelf een certificaat maken en het met zijn eigen sleutel ondertekenen. Het gesprek is dan wel versleuteld, maar niemand anders heeft gecontroleerd dat het echt jouw router is. Daarom waarschuwt je browser. Het is als een paspoort dat je zelf hebt getekend: misschien klopt elk woord, maar een ander kan dat niet weten. Doet de waarschuwing dat elke keer, dan raak je eraan gewend, en juist dat is het gevaar.", "A device can make a certificate itself and sign it with its own key. The conversation is then encrypted, but nobody else has checked that it really is your router. That is why your browser warns. It is like a passport you drew yourself: perhaps every word is true, but others cannot know that. If the warning appears every time, you get used to it, and that is exactly the danger."],
      bouwer: ["Zo’n certificaat heet zelf ondertekend (self-signed): onderwerp en uitgever zijn hetzelfde, net als bij een wortel, maar het staat in geen enkele lijst. Klik je door, dan ben je beschermd tegen meeluisteren, maar niet tegen een man in het midden.", "Such a certificate is called self-signed: subject and issuer are the same, just like a root, but it is on no list. If you click through, you are protected against listening in, but not against a man in the middle."],
      maker: ["Veel apparaten maken bij de eerste start een sleutelpaar met weinig toeval, omdat er nog niets gebeurd is. In 2012 vonden onderzoekers dat duizenden routers daardoor RSA-sleutels deelden met een gemeenschappelijk priemgetal, zodat ze met één deling te kraken waren.", "Many devices make a key pair at first start with little chance, because nothing has happened yet. In 2012 researchers found that thousands of routers thereby shared RSA keys with a common prime, so they could be cracked with one division."]
    },
    {
      kop: ["Waarom geen echt certificaat?", "Why not a real certificate?"],
      tekst: ["Een openbare uitgever controleert of een naam van jou is. Maar een naam als router.thuis of het adres 192.168.1.1 is niet van jou: iedereen heeft er zo een. Daarom krijg je daar geen echt certificaat voor. Hoe zou een uitgever dan moeten weten welke van de miljoenen routers met dat adres er bedoeld wordt? Heb je zelf een echte domeinnaam, dan kan het wel: die is van jou alleen, ook als hij naar iets in je huis wijst.", "A public issuer checks whether a name is yours. But a name like router.home or the address 192.168.1.1 is not yours: everyone has one. That is why you cannot get a real certificate for it. How would an issuer know which of the millions of routers with that address is meant? If you have a real domain name of your own, it is possible: that is yours alone, even if it points to something in your house."],
      bouwer: ["Openbare CA’s mogen sinds 2015 geen certificaten meer geven voor interne namen of privé-adressen. Heb je wel een eigen domein, dan kun je een echt certificaat voor bijvoorbeeld nas.mijnnaam.nl halen met de DNS-opdracht, ook als het apparaat alleen thuis bereikbaar is.", "Since 2015 public CAs may no longer give certificates for internal names or private addresses. If you do have your own domain, you can get a real certificate for, say, nas.myname.nl with the DNS challenge, even if the device can only be reached at home."],
      maker: ["Let op het logboek: die naam komt dan openbaar in Certificate Transparency te staan. Met een wildcard voor *.thuis.mijnnaam.nl blijven de losse apparaatnamen verborgen, maar dan moet die ene sleutel wel op elk apparaat.", "Mind the log: that name then appears publicly in Certificate Transparency. With a wildcard for *.home.myname.nl the separate device names stay hidden, but then that one key has to be on every device."]
    },
    {
      kop: ["Je eigen kleine uitgever", "Your own small issuer"],
      tekst: ["Je kunt zelf een uitgever spelen. Je maakt een eigen wortel, zet die in de lijst van je eigen laptop en telefoon, en ondertekent daarmee certificaten voor je apparaten thuis. Dan waarschuwt je browser niet meer, en alleen bij jou. Bewaar de sleutel van die wortel wel heel goed: wie hem heeft, kan voor jouw laptop elke website namaken, ook die van je bank.", "You can play issuer yourself. You make your own root, put it in the list on your own computer and phone, and sign certificates for your devices at home with it. Then your browser no longer warns, and only for you. But keep the key of that root very safe: whoever has it can fake any website for your laptop, including your bank’s."],
      bouwer: ["Programma’s als mkcert of step-ca doen dit met een paar opdrachten. Bedrijven doen precies hetzelfde op grote schaal met een interne CA. De wortel moet je wel goed bewaren: wie hem steelt, kan op jouw apparaten elke website nadoen.", "Programs like mkcert or step-ca do this with a few commands. Companies do exactly the same on a large scale with an internal CA. You must keep the root safe though: whoever steals it can imitate any website on your devices."],
      maker: ["Beperk het risico met naamgrenzen: geef je wortel name constraints mee voor alleen .thuis.mijnnaam.nl, dan kan hij nooit een certificaat voor bank.nl maken. Niet elke software respecteert die uitbreiding bij een wortel, dus test het.", "Limit the risk with name constraints: give your root name constraints for only .home.myname.nl, and it can never make a certificate for bank.nl. Not every piece of software respects that extension on a root, so test it."]
    },
    {
      kop: ["Kleine apparaten met TLS", "Small devices with TLS"],
      tekst: ["Ook een klein bordje met wifi, zoals een ESP32, kan TLS praten. Het moet dan wel weten welke wortel het vertrouwt, want het heeft geen lijst zoals je browser. Vaak zet je die ene wortel zelf in de code. Zulke wortels verlopen ook, soms pas na tien of twintig jaar. Een thermometer die al die tijd goed werkte, stopt dan op een dag zomaar. Denk er dus vooraf over na hoe je hem kunt bijwerken.", "Even a small board with wifi, such as an ESP32, can speak TLS. It does need to know which root it trusts, because it has no list like your browser. Often you put that one root in the code yourself. Such roots expire too, sometimes only after ten or twenty years. A thermometer that worked well all that time then simply stops one day. So think beforehand about how you can update it."],
      bouwer: ["Een bordje dat met een clouddienst praat, krijgt de wortel van die dienst ingebakken. Verloopt of wisselt die wortel, dan stopt het bordje met werken tot er een update komt. Daarom zet je liever twee wortels erin, of laat je het bordje de lijst kunnen bijwerken.", "A board that talks to a cloud service gets that service’s root baked in. If that root expires or changes, the board stops working until an update comes. That is why you would rather put two roots in, or let the board update the list."],
      maker: ["Een ESP32 doet een handdruk met ECDHE op P-256 in ongeveer een halve seconde met zijn ingebouwde rekenhulp. Klokcontrole is lastig zonder batterij: zonder tijd van een tijdserver (NTP) kan hij de geldigheid niet nakijken, en sommige code slaat die controle dan over.", "An ESP32 does a handshake with ECDHE on P-256 in about half a second with its built-in maths helper. Checking the time is hard without a battery: without the time from a time server (NTP) it cannot check validity, and some code then skips that check."]
    },
    {
      kop: ["Een voorbeeld: de waarschuwing bij je router", "An example: the warning at your router"],
      tekst: ["Je typt https://192.168.1.1 om je router in te stellen. Je browser zegt: je verbinding is niet privé. Thuis, via een kabel, is het risico klein. Op het wifi van iemand anders zou je nooit doorklikken. Het gaat er dus niet om of je wegklikt, maar waar je op dat moment bent en wat je verwacht. Zie je zo’n melding opeens bij een website die het anders altijd goed doet, stop dan.", "You type https://192.168.1.1 to set up your router. Your browser says: your connection is not private. At home, through a cable, the risk is small. On someone else’s wifi you would never click through. So it is not about whether you click it away, but where you are at that moment and what you expect. If you suddenly see such a notice at a website that is normally fine, stop."],
      bouwer: ["Het nette alternatief: zet de vingerafdruk van het routercertificaat op en vergelijk hem met wat je browser toont. Of maak een eigen uitgever en geef de router een certificaat. Dan zie je een gewoon slotje.", "The tidy alternative: write down the fingerprint of the router certificate and compare it with what your browser shows. Or make your own issuer and give the router a certificate. Then you see an ordinary padlock."],
      maker: ["Wen jezelf niet aan doorklikken. Onderzoek liet zien dat mensen die vaak waarschuwingen wegklikken, ze ook wegklikken als het echt fout is. Browsers maakten de waarschuwingen daarom steeds groter en lastiger te omzeilen.", "Do not get used to clicking through. Research showed people who often click warnings away also click them away when something is really wrong. That is why browsers made the warnings bigger and harder to bypass."]
    },
    {
      kop: ["Een echt certificaat voor thuis", "A real certificate for home"],
      tekst: ["Heb je een eigen domeinnaam, zoals mijnhuis.nl, dan kun je ook voor een apparaat thuis een echt certificaat krijgen, bijvoorbeeld voor nas.mijnhuis.nl. De server hoeft daarvoor niet van buiten bereikbaar te zijn. Je bewijst via het adresboek van internet dat de naam van jou is. Dan vertrouwt elke browser het meteen, zonder waarschuwing en zonder zelf een wortel te installeren.", "If you have your own domain name, such as myhome.com, you can also get a real certificate for a device at home, for example for nas.myhome.com. The server does not need to be reachable from outside for that. You prove via the internet’s address book that the name is yours. Then every browser trusts it straight away, without a warning and without installing a root yourself."],
      bouwer: ["Het enige wat erbij komt: de naam komt in de openbare logboeken. Iedereen kan dan zien dat je een apparaat met de naam nas hebt. Wil je dat niet, dan neem je een certificaat met een sterretje voor alles onder je naam. In je thuisnetwerk zorg je dat nas.mijnhuis.nl naar het adres van het apparaat wijst, en buiten je huis komt niemand erbij.", "The only thing that comes with it: the name goes into the public logbooks. Anyone can then see that you have a device called nas. If you do not want that, you take a certificate with a star for everything under your name. In your home network you make nas.myhome.com point to the device’s address, and outside your home nobody can reach it."],
      maker: ["Met ACME DNS-01 via een DNS-provider-API kan een interne host een publiek vertrouwd certificaat krijgen zonder inkomende poorten. Split-horizon DNS of een lokale resolver koppelt de naam intern aan een RFC 1918-adres. CT-logging onthult hostnamen; een wildcardcertificaat voorkomt dat. Tools als Caddy, Traefik en acme.sh automatiseren dit.", "With ACME DNS-01 via a DNS provider API, an internal host can get a publicly trusted certificate without inbound ports. Split-horizon DNS or a local resolver maps the name internally to an RFC 1918 address. CT logging reveals hostnames; a wildcard certificate avoids that. Tools such as Caddy, Traefik and acme.sh automate this."]
    },
    {
      kop: ["Twee kanten laten zich zien", "Both sides show themselves"],
      tekst: ["Meestal laat alleen de website een certificaat zien. Maar het kan ook andersom: het apparaat laat zich óók zien met een eigen certificaat. Een slim apparaat dat met de cloud van de maker praat, bewijst zo dat het echt zijn eigen apparaat is, en geen nagemaakt kastje. Zonder geldig certificaat komt het er niet in, ook niet met het goede wachtwoord.", "Usually only the website shows a certificate. But it can also work the other way: the device shows itself too, with its own certificate. A smart device that talks to the maker’s cloud proves that way that it really is its own device, and not an imitation box. Without a valid certificate it does not get in, not even with the right password."],
      bouwer: ["Elk apparaat krijgt in de fabriek een eigen sleutelpaar en een certificaat van de maker, liefst op een kleine beveiligde chip. Bij het verbinden vraagt de server erom en controleert het met de wortel van de maker. Wordt één apparaat gehackt of gestolen, dan trekt de maker alleen dat ene certificaat in. Ook bedrijven gebruiken dit, zodat alleen laptops van de zaak bij interne diensten kunnen.", "Each device gets its own key pair and a certificate from the maker in the factory, preferably on a small secured chip. When connecting, the server asks for it and checks it against the maker’s root. If one device is hacked or stolen, the maker revokes only that one certificate. Companies use this too, so that only company laptops can reach internal services."],
      maker: ["Mutual TLS (mTLS): de server stuurt een CertificateRequest en de client antwoordt met Certificate en CertificateVerify. IoT-platforms als AWS IoT Core en Azure IoT Hub vereisen X.509-clientcertificaten; de sleutel zit idealiter in een secure element zoals een ATECC608 · beveiligde sleutelchip. In zero-trust-netwerken dient een apparaatcertificaat als identiteitssignaal naast de gebruikerslogin.", "Mutual TLS (mTLS): the server sends a CertificateRequest and the client replies with Certificate and CertificateVerify. IoT platforms such as AWS IoT Core and Azure IoT Hub require X.509 client certificates; the key ideally sits in a secure element such as an ATECC608 · secure key chip. In zero-trust networks a device certificate serves as an identity signal alongside the user login."]
    }
  ],
  proef: {
    w: "thuis",
    kop: ["Proefje: waarom die waarschuwing?", "Try it: why that warning?"],
    tekst: ["Zeg bij elk apparaat of je browser een waarschuwing geeft als je het opent.", "Say for each device whether your browser gives a warning when you open it."],
    opdracht: ["Zeg bij elk apparaat of je browser waarschuwt.", "Say for each device whether your browser warns."]
  },
  vragen: [
    {
      q: ["Waarom waarschuwt je browser bij een zelf ondertekend certificaat?", "Why does your browser warn about a self-signed certificate?"],
      opts: [
        ["Niemand die hij vertrouwt heeft het apparaat gecontroleerd", "Nobody it trusts has checked the device"],
        ["Het gesprek is dan helemaal niet versleuteld", "The conversation is then not encrypted at all"],
        ["Zelf ondertekende certificaten zijn altijd verlopen", "Self-signed certificates are always expired"],
        ["Het apparaat heeft geen sleutelpaar", "The device has no key pair"]
      ],
      a: 0,
      why: ["Versleuteld wel, gecontroleerd niet.", "Encrypted yes, checked no."]
    },
    {
      q: ["Waarom krijg je geen openbaar certificaat voor 192.168.1.1?", "Why can you not get a public certificate for 192.168.1.1?"],
      opts: [
        ["Dat adres is niet van jou, iedereen heeft het thuis", "That address is not yours, everyone has it at home"],
        ["Certificaten werken alleen met namen van vijf letters", "Certificates only work with names of five letters"],
        ["Routers kunnen geen certificaten lezen", "Routers cannot read certificates"],
        ["Het adres is te kort voor een handtekening", "The address is too short for a signature"]
      ],
      a: 0,
      why: ["Een uitgever moet kunnen controleren dat een naam van jou is.", "An issuer has to be able to check that a name is yours."]
    },
    {
      q: ["Zet op volgorde hoe je een eigen uitgever voor thuis opzet.", "Put in order how you set up your own issuer at home."],
      opts: [
        ["Maak een eigen wortel met een sleutelpaar", "Make your own root with a key pair"],
        ["Zet die wortel in de lijst van je eigen apparaten", "Put that root in the list on your own devices"],
        ["Onderteken een certificaat voor de router", "Sign a certificate for the router"],
        ["Zet het certificaat op de router", "Put the certificate on the router"]
      ],
      why: ["Eerst de wortel, dan pas de certificaten.", "First the root, only then the certificates."],
      kind: "order"
    }
  ],
  kern: [
    ["Een zelf ondertekend certificaat versleutelt wel, maar niemand heeft het gecontroleerd.", "A self-signed certificate does encrypt, but nobody has checked it."],
    ["Voor namen en adressen die alleen thuis bestaan geeft een openbare uitgever geen certificaat.", "A public issuer gives no certificate for names and addresses that only exist at home."],
    ["Met een eigen uitgever op je eigen apparaten verdwijnt de waarschuwing, alleen bij jou.", "With your own issuer on your own devices the warning disappears, only for you."]
  ]
});
