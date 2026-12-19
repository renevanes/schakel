import { les } from '../../les';

export default les({
  slug: "bev-je-eigen-certificaat-thuis",
  titel: ["Je eigen certificaat thuis", "Your own certificate at home"],
  doel: ["Ontdek waarom je browser waarschuwt bij je router of een apparaat thuis, en hoe je dat goed oplost.", "Discover why your browser warns you at your router or a device at home, and how to solve it properly."],
  leer: ["Apparaten thuis, zoals een router of een printer, hebben vaak een certificaat dat ze zelf ondertekenden. Je browser kent die uitgever niet en waarschuwt. Je kunt die waarschuwing voor dat ene apparaat accepteren, of beter: een eigen kleine uitgever maken en die op je eigen apparaten vertrouwen. Een openbare uitgever geeft geen certificaat voor namen die alleen bij jou thuis bestaan.", "Devices at home, such as a router or a printer, often have a certificate they signed themselves. Your browser does not know that issuer and warns. You can accept that warning for that one device, or better: make your own small issuer and trust it on your own devices. A public issuer gives no certificate for names that only exist in your home."],
  kaarten: [
    {
      kop: ["Zelf ondertekend", "Self-signed"],
      tekst: ["Een apparaat kan zelf een certificaat maken en het met zijn eigen sleutel ondertekenen. Het gesprek is dan wel versleuteld, maar niemand anders heeft gecontroleerd dat het echt jouw router is. Daarom waarschuwt je browser.", "A device can make a certificate itself and sign it with its own key. The conversation is then encrypted, but nobody else has checked that it really is your router. That is why your browser warns."],
      bouwer: ["Zo’n certificaat heet zelf ondertekend (self-signed): onderwerp en uitgever zijn hetzelfde, net als bij een wortel, maar het staat in geen enkele lijst. Klik je door, dan ben je beschermd tegen meeluisteren, maar niet tegen een man in het midden.", "Such a certificate is called self-signed: subject and issuer are the same, just like a root, but it is on no list. If you click through, you are protected against listening in, but not against a man in the middle."],
      maker: ["Veel apparaten maken bij de eerste start een sleutelpaar met weinig toeval, omdat er nog niets gebeurd is. In 2012 vonden onderzoekers dat duizenden routers daardoor RSA-sleutels deelden met een gemeenschappelijk priemgetal, zodat ze met één deling te kraken waren.", "Many devices make a key pair at first start with little chance, because nothing has happened yet. In 2012 researchers found that thousands of routers thereby shared RSA keys with a common prime, so they could be cracked with one division."]
    },
    {
      kop: ["Waarom geen echt certificaat?", "Why not a real certificate?"],
      tekst: ["Een openbare uitgever controleert of een naam van jou is. Maar een naam als router.thuis of het adres 192.168.1.1 is niet van jou: iedereen heeft er zo een. Daarom krijg je daar geen echt certificaat voor.", "A public issuer checks whether a name is yours. But a name like router.home or the address 192.168.1.1 is not yours: everyone has one. That is why you cannot get a real certificate for it."],
      bouwer: ["Openbare CA’s mogen sinds 2015 geen certificaten meer geven voor interne namen of privé-adressen. Heb je wel een eigen domein, dan kun je een echt certificaat voor bijvoorbeeld nas.mijnnaam.nl halen met de DNS-opdracht, ook als het apparaat alleen thuis bereikbaar is.", "Since 2015 public CAs may no longer give certificates for internal names or private addresses. If you do have your own domain, you can get a real certificate for, say, nas.myname.nl with the DNS challenge, even if the device can only be reached at home."],
      maker: ["Let op het logboek: die naam komt dan openbaar in Certificate Transparency te staan. Met een wildcard voor *.thuis.mijnnaam.nl blijven de losse apparaatnamen verborgen, maar dan moet die ene sleutel wel op elk apparaat.", "Mind the log: that name then appears publicly in Certificate Transparency. With a wildcard for *.home.myname.nl the separate device names stay hidden, but then that one key has to be on every device."]
    },
    {
      kop: ["Je eigen kleine uitgever", "Your own small issuer"],
      tekst: ["Je kunt zelf een uitgever spelen. Je maakt een eigen wortel, zet die in de lijst van je eigen laptop en telefoon, en ondertekent daarmee certificaten voor je apparaten thuis. Dan waarschuwt je browser niet meer, en alleen bij jou.", "You can play issuer yourself. You make your own root, put it in the list on your own computer and phone, and sign certificates for your devices at home with it. Then your browser no longer warns, and only for you."],
      bouwer: ["Programma’s als mkcert of step-ca doen dit met een paar opdrachten. Bedrijven doen precies hetzelfde op grote schaal met een interne CA. De wortel moet je wel goed bewaren: wie hem steelt, kan op jouw apparaten elke website nadoen.", "Programs like mkcert or step-ca do this with a few commands. Companies do exactly the same on a large scale with an internal CA. You must keep the root safe though: whoever steals it can imitate any website on your devices."],
      maker: ["Beperk het risico met naamgrenzen: geef je wortel name constraints mee voor alleen .thuis.mijnnaam.nl, dan kan hij nooit een certificaat voor bank.nl maken. Niet elke software respecteert die uitbreiding bij een wortel, dus test het.", "Limit the risk with name constraints: give your root name constraints for only .home.myname.nl, and it can never make a certificate for bank.nl. Not every piece of software respects that extension on a root, so test it."]
    },
    {
      kop: ["Kleine apparaten met TLS", "Small devices with TLS"],
      tekst: ["Ook een klein bordje met wifi, zoals een ESP32, kan TLS praten. Het moet dan wel weten welke wortel het vertrouwt, want het heeft geen lijst zoals je browser. Vaak zet je die ene wortel zelf in de code.", "Even a small board with wifi, such as an ESP32, can speak TLS. It does need to know which root it trusts, because it has no list like your browser. Often you put that one root in the code yourself."],
      bouwer: ["Een bordje dat met een clouddienst praat, krijgt de wortel van die dienst ingebakken. Verloopt of wisselt die wortel, dan stopt het bordje met werken tot er een update komt. Daarom zet je liever twee wortels erin, of laat je het bordje de lijst kunnen bijwerken.", "A board that talks to a cloud service gets that service’s root baked in. If that root expires or changes, the board stops working until an update comes. That is why you would rather put two roots in, or let the board update the list."],
      maker: ["Een ESP32 doet een handdruk met ECDHE op P-256 in ongeveer een halve seconde met zijn ingebouwde rekenhulp. Klokcontrole is lastig zonder batterij: zonder tijd van een tijdserver (NTP) kan hij de geldigheid niet nakijken, en sommige code slaat die controle dan over.", "An ESP32 does a handshake with ECDHE on P-256 in about half a second with its built-in maths helper. Checking the time is hard without a battery: without the time from a time server (NTP) it cannot check validity, and some code then skips that check."]
    },
    {
      kop: ["Een voorbeeld: de waarschuwing bij je router", "An example: the warning at your router"],
      tekst: ["Je typt https://192.168.1.1 om je router in te stellen. Je browser zegt: je verbinding is niet privé. Thuis, via een kabel, is het risico klein. Op het wifi van iemand anders zou je nooit doorklikken.", "You type https://192.168.1.1 to set up your router. Your browser says: your connection is not private. At home, through a cable, the risk is small. On someone else’s wifi you would never click through."],
      bouwer: ["Het nette alternatief: zet de vingerafdruk van het routercertificaat op en vergelijk hem met wat je browser toont. Of maak een eigen uitgever en geef de router een certificaat. Dan zie je een gewoon slotje.", "The tidy alternative: write down the fingerprint of the router certificate and compare it with what your browser shows. Or make your own issuer and give the router a certificate. Then you see an ordinary padlock."],
      maker: ["Wen jezelf niet aan doorklikken. Onderzoek liet zien dat mensen die vaak waarschuwingen wegklikken, ze ook wegklikken als het echt fout is. Browsers maakten de waarschuwingen daarom steeds groter en lastiger te omzeilen.", "Do not get used to clicking through. Research showed people who often click warnings away also click them away when something is really wrong. That is why browsers made the warnings bigger and harder to bypass."]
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
