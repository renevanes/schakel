import { les } from '../../les.ts';

export default les({
  slug: "net-een-netwerk-voor-gasten",
  titel: ["Een netwerk voor gasten", "A network for guests"],
  doel: ["Ontdek waarom je gasten en goedkope slimme apparaten beter op een apart netwerk zet, en hoe dat in je router werkt.", "Discover why you had better put guests and cheap smart devices on a separate network, and how that works in your router."],
  leer: ["Iedereen op je eigen wifi kan in principe de andere apparaten in huis zien en proberen te bereiken, zoals je laptop of je printer. Een gastnetwerk is een tweede wifinetwerk uit dezelfde router, met een eigen naam en wachtwoord, dat alleen naar het internet mag en niet bij je eigen apparaten. Zet daar de telefoons van bezoek op, en ook slimme apparaten die je niet helemaal vertrouwt.", "Everyone on your own wifi can in principle see and try to reach the other devices in the house, such as your laptop or printer. A guest network is a second wifi network from the same router, with its own name and password, that may only go to the internet and not to your own devices. Put visitors’ phones on it, and also smart devices you do not fully trust."],
  kaarten: [
    {
      kop: ["Op je wifi zie je elkaar", "On your wifi you see each other"],
      tekst: ["Wie op je wifi zit, zit in hetzelfde netwerk als je laptop, je printer en je tv. Die apparaten roepen soms wie ze zijn, en andere apparaten kunnen ze proberen te bereiken. Een besmette telefoon van een gast kan zo ook bij jouw apparaten aankloppen. Vergelijk het met bezoek in de woonkamer: de voordeur is al open, dus vanaf daar kun je ook bij de keuken en de slaapkamer.", "Whoever is on your wifi is in the same network as your laptop, printer and TV. Those devices sometimes call out who they are, and other devices can try to reach them. An infected phone of a guest can then also knock on the door of your devices. Compare it with visitors in the living room: the front door is already open, so from there you can reach the kitchen and the bedroom too."],
      bouwer: ["In één netwerk kan elk apparaat elk ander rechtstreeks bereiken, zonder langs de portier van de router te gaan. De portier houdt alleen verkeer van buiten tegen, niet tussen apparaten in huis.", "In one network every device can reach every other directly, without passing the router’s doorkeeper. The doorkeeper only stops traffic from outside, not between devices in the house."],
      maker: ["Binnen één netwerk werkt verkeer op laag 2: apparaten vinden elkaar met ARP en roepen zich aan met mDNS en SSDP. Aanvallen als ARP-spoofing laten één apparaat zich voordoen als de router, en lezen dan mee met wat niet versleuteld is.", "Within one network traffic works at layer 2: devices find each other with ARP and announce themselves with mDNS and SSDP. Attacks such as ARP spoofing let one device pretend to be the router, and then read along with whatever is not encrypted."]
    },
    {
      kop: ["Een apart netwerk uit dezelfde router", "A separate network from the same router"],
      tekst: ["Een gastnetwerk is een tweede wifi met een eigen naam, zoals Thuis-gast, en een eigen wachtwoord. Wie erop zit, kan wel naar het internet, maar niet bij de apparaten op je gewone netwerk. Je hoeft je eigen wachtwoord dus niet weg te geven. Het is als een aparte ingang met een eigen hal: bezoek kan naar binnen en weer naar buiten, maar de deur naar de rest van het huis zit op slot.", "A guest network is a second wifi with its own name, such as Home-guest, and its own password. Whoever is on it can reach the internet, but not the devices on your normal network. So you do not have to give away your own password. It is like a separate entrance with its own hall: visitors can come in and go out, but the door to the rest of the house is locked."],
      bouwer: ["De router houdt de twee netwerken gescheiden en laat tussen gastnetwerk en eigen netwerk niets door. Vaak kunnen gasten ook elkaar niet zien (client isolation). Je zet het aan in de instellingen van je router, meestal met één schuifje.", "The router keeps the two networks separate and lets nothing through between the guest network and your own. Often guests cannot see each other either (client isolation). You switch it on in your router’s settings, usually with one slider."],
      maker: ["Achter de schermen is een gastnetwerk vaak een eigen VLAN met een eigen adresreeks, bijvoorbeeld 192.168.2.x, en een regel in de firewall die verkeer naar 192.168.1.x weigert. Sommige routers laten een gastnetwerk ook alleen een paar uur aanstaan.", "Behind the scenes a guest network is often its own VLAN with its own address range, for example 192.168.2.x, and a firewall rule that refuses traffic to 192.168.1.x. Some routers also only let a guest network stay on for a few hours."]
    },
    {
      kop: ["Slimme apparaten apart zetten", "Putting smart devices apart"],
      tekst: ["Een goedkope slimme lamp of camera krijgt vaak weinig updates. Zit er een lek in, dan kan een aanvaller via die lamp in je netwerk komen. Zet zulke apparaten daarom op het gastnetwerk, of op een eigen netwerk voor slimme apparaten. Dan komt een inbreker niet verder dan de lampen. Dat is vervelend, maar je foto’s en je laptop blijven buiten bereik. Kijk ook eens hoelang de maker updates belooft.", "A cheap smart lamp or camera often gets few updates. If there is a hole in it, an attacker can get into your network through that lamp. So put such devices on the guest network, or on a network of their own for smart devices. Then an intruder gets no further than the lamps. That is annoying, but your photos and your laptop stay out of reach. Also check how long the maker promises updates."],
      bouwer: ["Het nadeel: je telefoon op het gewone netwerk kan de lamp dan niet meer rechtstreeks vinden. Veel slimme apparaten gaan via een server op internet, en werken dan gewoon. Apparaten die lokaal gevonden moeten worden, zoals een printer, houd je op je eigen netwerk.", "The drawback: your phone on the normal network can then no longer find the lamp directly. Many smart devices go through a server on the internet, and then simply work. Devices that must be found locally, such as a printer, you keep on your own network."],
      maker: ["Geavanceerde routers laten je regels maken: het netwerk voor slimme apparaten mag niet naar binnen, maar het eigen netwerk wel naar de slimme apparaten. Matter en Thread, de nieuwe standaarden voor slimme apparaten, zijn gemaakt om lokaal en versleuteld te werken.", "Advanced routers let you make rules: the smart device network may not reach inside, but your own network may reach the smart devices. Matter and Thread, the new standards for smart devices, are designed to work locally and encrypted."]
    },
    {
      kop: ["Een sterk wachtwoord voor beide", "A strong password for both"],
      tekst: ["Ook een gastnetwerk heeft een wachtwoord nodig. Zonder wachtwoord kan iedereen op straat je internet gebruiken, en ben jij misschien aanspreekbaar voor wat zij doen. Geef je gasten een makkelijk deelbaar, maar wel lang wachtwoord. Een paar losse woorden achter elkaar werken goed: die zijn makkelijk voor te lezen en toch lastig te raden. Schrijf het ergens op.", "A guest network needs a password too. Without a password anyone in the street can use your internet, and you may be held responsible for what they do. Give your guests an easily shared but long password. A few random words in a row work well: they are easy to read out and still hard to guess. Write it down somewhere."],
      bouwer: ["Veel routers en telefoons kunnen een QR-code maken met de naam en het wachtwoord van het gastnetwerk. Je gast scant hem en zit erop, zonder dat je het wachtwoord hoeft voor te lezen.", "Many routers and phones can make a QR code with the guest network’s name and password. Your guest scans it and is on, without you having to read the password out."],
      maker: ["Zet beide netwerken op WPA3, of WPA2/WPA3 als oudere apparaten anders niet mee kunnen. Verander het wachtwoord van je eigen netwerk als je het ooit aan veel mensen gaf; het gastwachtwoord kun je makkelijker vaker wisselen.", "Set both networks to WPA3, or WPA2/WPA3 if older devices could not join otherwise. Change your own network’s password if you ever gave it to many people; the guest password is easier to change more often."]
    },
    {
      kop: ["Een voorbeeld: een verjaardag", "An example: a birthday"],
      tekst: ["Op een verjaardag vragen tien mensen om het wifi-wachtwoord. Je laat de QR-code van het gastnetwerk zien. Iedereen heeft internet, maar niemand kan bij je laptop, je printer of de camera bij de voordeur. Na het feest zet je het gastnetwerk weer uit. Niemand hoefde iets over te typen, en jij hoeft morgen niets te veranderen. Dat is ook prettig voor je bezoek: dat hoeft niet te weten wat er allemaal op jouw netwerk staat.", "At a birthday ten people ask for the wifi password. You show the guest network’s QR code. Everyone has internet, but nobody can reach your laptop, your printer or the camera by the front door. After the party you switch the guest network off again. Nobody had to type anything, and you do not have to change anything tomorrow. It is nice for your visitors too: they need not know what is on your network."],
      bouwer: ["Had je je eigen wachtwoord gegeven, dan stond het nu op tien telefoons die automatisch weer verbinden als ze in de buurt komen. Om dat ongedaan te maken, zou je het wachtwoord moeten veranderen en al je eigen apparaten opnieuw moeten verbinden.", "If you had given your own password, it would now be on ten phones that reconnect automatically when they come near. To undo that, you would have to change the password and reconnect all your own devices."],
      maker: ["Kijk in de router naar de lijst met verbonden apparaten: staat er iets wat je niet kent, dan zie je het hardware-adres en vaak de fabrikant. Een onbekend apparaat op je eigen netwerk is een reden om het wachtwoord te wisselen.", "Look in the router at the list of connected devices: if there is something you do not recognise, you see the hardware address and often the manufacturer. An unknown device on your own network is a reason to change the password."]
    },
    {
      kop: ["Een wachtwoord in een plaatje", "A password in a picture"],
      tekst: ["De QR-code van een wifinetwerk is eigenlijk een korte tekst: de naam van het netwerk, het soort slot en het wachtwoord. Je camera leest die tekst en vraagt of je wilt verbinden. Zo hoeft niemand een lang wachtwoord over te typen, en kun je het wachtwoord heel lang en willekeurig maken. Je router maakt zo’n code vaak zelf voor je. Alleen de naam kiezen blijft over.", "The QR code of a wifi network is really a short text: the name of the network, the kind of lock and the password. Your camera reads that text and asks whether you want to connect. That way nobody has to type over a long password, and you can make the password very long and random. Your router often makes such a code for you. Only choosing the name is left."],
      bouwer: ["Wie de code ziet, kent dus ook het wachtwoord. Hang hem daarom niet voor het raam, en print voor je eigen netwerk liever geen code. Een telefoon die al verbonden is, kan zelf ook zo’n code laten zien om het netwerk te delen. Wissel het gastwachtwoord af en toe, dan houden oude gasten geen toegang.", "So whoever sees the code also knows the password. That is why you should not hang it in the window, and preferably not print a code for your own network. A phone that is already connected can show such a code itself to share the network. Change the guest password now and then, so that old guests do not keep access."],
      maker: ["Het formaat is WIFI:T:WPA;S:Thuis-gast;P:wachtwoord;; met T het soort beveiliging, S de SSID (netwerknaam) en P de sleutel. iOS en Android lezen het met de camera. Android en iOS kunnen een verbonden netwerk delen als QR-code of via een nabije telefoon. Het wachtwoord staat er onversleuteld in.", "The format is WIFI:T:WPA;S:Home-guest;P:password;; with T the type of security, S the SSID (network name) and P the key. iOS and Android read it with the camera. Android and iOS can share a connected network as a QR code or through a nearby phone. The password is in it unencrypted."]
    },
    {
      kop: ["Een slot dat raden lastig maakt", "A lock that makes guessing hard"],
      tekst: ["Bij het oudere wifislot kon iemand op straat één keer opnemen hoe jouw telefoon verbinding maakte. Daarna kon hij thuis op zijn gemak miljarden wachtwoorden proberen, zonder dat je router het merkte. Een kort wachtwoord was dan snel geraden. Alsof iemand een afdruk van je slot meeneemt en thuis rustig sleutels gaat vijlen. Daarom is een lang wachtwoord bij zo’n ouder slot extra belangrijk.", "With the older wifi lock someone in the street could record once how your phone connected. After that they could try billions of passwords at home at leisure, without your router noticing. A short password was then guessed quickly. As if someone takes an impression of your lock and calmly files keys at home. That is why a long password matters even more with such an older lock."],
      bouwer: ["Het nieuwere slot laat telefoon en router eerst samen een geheim uitrekenen, op een manier waarbij opnemen niets oplevert. Elke gok moet dan echt bij je router geprobeerd worden, en dat gaat traag. Ook als iemand later het wachtwoord leert, kan hij opgenomen gesprekken van vroeger niet openmaken. Zet het aan als al je apparaten het kennen.", "The newer lock has phone and router first work out a secret together, in a way where recording gives nothing away. Every guess then has to be tried at your router for real, and that is slow. Even if someone learns the password later, they cannot open recorded conversations from the past. Switch it on when all your devices support it."],
      maker: ["WPA2-Personal gebruikt een vierwegshanddruk die je offline kunt aanvallen met een woordenlijst. WPA3-Personal gebruikt SAE (Simultaneous Authentication of Equals), een wachtwoord-gebaseerde sleutelafspraak met voorwaartse geheimhouding. Een overgangsmodus laat WPA2 en WPA3 naast elkaar toe, met de zwakte van WPA2 voor oude apparaten.", "WPA2-Personal uses a four-way handshake that can be attacked offline with a word list. WPA3-Personal uses SAE (Simultaneous Authentication of Equals), a password-based key agreement with forward secrecy. A transition mode allows WPA2 and WPA3 side by side, with the weakness of WPA2 for old devices."]
    }
  ],
  proef: {
    w: "gasten",
    kop: ["Proefje: welk netwerk?", "Try it: which network?"],
    tekst: ["Zeg bij elk apparaat of het op het gastnetwerk hoort of op je eigen netwerk.", "Say for each device whether it belongs on the guest network or on your own network."],
    opdracht: ["Zeg bij elk apparaat op welk netwerk het hoort.", "Say for each device which network it belongs on."]
  },
  vragen: [
    {
      q: ["Wat kan iemand op het gastnetwerk niet?", "What can someone on the guest network not do?"],
      opts: [
        ["Bij de apparaten op je eigen netwerk komen", "Reach the devices on your own network"],
        ["Websites bekijken met de telefoon", "Look at websites with the phone"],
        ["Een filmpje kijken op een tablet", "Watch a video on a tablet"],
        ["Chatberichten naar vrienden sturen", "Send chat messages to friends"]
      ],
      a: 0,
      why: ["Het gastnetwerk mag alleen naar het internet.", "The guest network may only go to the internet."]
    },
    {
      q: ["Waarom zet je een goedkope slimme lamp liever op het gastnetwerk?", "Why would you rather put a cheap smart lamp on the guest network?"],
      opts: [
        ["Een lek in de lamp geeft dan geen toegang tot je laptop", "A hole in the lamp then gives no access to your laptop"],
        ["De lamp brandt dan feller en gaat langer mee", "The lamp then shines brighter and lasts longer"],
        ["Het gastnetwerk is sneller voor slimme lampen", "The guest network is faster for smart lamps"],
        ["De lamp verbruikt dan minder stroom", "The lamp then uses less power"]
      ],
      a: 0,
      why: ["Apparaten met weinig updates houd je apart.", "Devices with few updates you keep apart."]
    },
    {
      q: ["Wat hoort op je eigen netwerk?", "What belongs on your own network?"],
      opts: [
        ["Je eigen laptop", "Your own laptop"],
        ["Je printer", "Your printer"],
        ["De telefoon van de loodgieter", "The plumber’s phone"],
        ["Een onbekende slimme stekker", "An unknown smart plug"]
      ],
      a: [0, 1],
      why: ["Eigen apparaten die elkaar moeten vinden, horen bij elkaar.", "Your own devices that must find each other belong together."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een gastnetwerk is een tweede wifinetwerk uit dezelfde router dat alleen naar internet mag.", "A guest network is a second wifi network from the same router that may only go to the internet."],
    ["Zet bezoek en slimme apparaten die je niet vertrouwt op het gastnetwerk.", "Put visitors and smart devices you do not trust on the guest network."],
    ["Eigen apparaten die elkaar moeten vinden, zoals laptop en printer, horen samen op je eigen netwerk.", "Your own devices that must find each other, such as laptop and printer, belong together on your own network."]
  ]
});
