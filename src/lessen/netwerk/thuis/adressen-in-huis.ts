import { les } from '../../les.ts';

export default les({
  slug: "net-adressen-in-huis",
  titel: ["Adressen in huis", "Addresses at home"],
  doel: ["Ontdek hoe een nieuw apparaat thuis vanzelf een adres krijgt, en waarom die adressen in elk huis hetzelfde kunnen zijn.", "Discover how a new device at home gets an address by itself, and why those addresses can be the same in every house."],
  leer: ["Komt er een nieuw apparaat op je wifi, dan vraagt het de router om een adres, en de router geeft er een uit een vaste reeks, zoals 192.168.1.23. Zulke thuisadressen zijn alleen binnen je huis geldig; de buren gebruiken dezelfde reeks. Naar buiten toe heeft je hele huis één openbaar adres, en de router houdt bij welk apparaat binnen bij welk gesprek hoort.", "When a new device joins your wifi, it asks the router for an address, and the router hands out one from a fixed range, such as 192.168.1.23. Such home addresses are only valid inside your house; the neighbours use the same range. To the outside your whole house has one public address, and the router keeps track of which device inside belongs to which conversation."],
  kaarten: [
    {
      kop: ["Een adres vragen", "Asking for an address"],
      tekst: ["Een nieuwe telefoon op je wifi weet nog niet welk adres hij moet gebruiken. Hij roept in het netwerk: is hier iemand die adressen uitdeelt? De router antwoordt met een vrij adres, en vertelt erbij waar de uitgang naar internet is. Dat gaat in een paar tellen en je merkt er niets van. Het is als inchecken in een hotel: je krijgt een kamernummer dat vrij is, en bij vertrek mag een ander het weer hebben.", "A new phone on your wifi does not yet know which address to use. It calls out in the network: is anyone here handing out addresses? The router answers with a free address, and also says where the way out to the internet is. It takes a few seconds and you notice nothing. It is like checking in at a hotel: you get a room number that is free, and when you leave someone else can have it."],
      bouwer: ["Dat uitdelen heet DHCP. De router geeft het adres voor een tijd, bijvoorbeeld een dag, en houdt een lijst bij welk apparaat welk adres heeft. Komt het apparaat terug, dan krijgt het meestal hetzelfde adres.", "That handing out is called DHCP. The router gives the address for a time, for example a day, and keeps a list of which device has which address. When the device comes back, it usually gets the same address."],
      maker: ["DHCP gaat in vier berichten: discover, offer, request en acknowledge (DORA). Het antwoord bevat ook het masker, de gateway en de DNS-server. Telefoons gebruiken per wifi-netwerk een willekeurig hardware-adres, zodat ze niet overal herkenbaar zijn.", "DHCP goes in four messages: discover, offer, request and acknowledge (DORA). The answer also contains the mask, the gateway and the DNS server. Phones use a random hardware address per wifi network, so they are not recognisable everywhere."]
    },
    {
      kop: ["Thuisadressen zijn overal hetzelfde", "Home addresses are the same everywhere"],
      tekst: ["Bijna elk huis gebruikt adressen die beginnen met 192.168 of 10. Dat kan omdat die adressen nooit op het internet zelf voorkomen. Ze gelden alleen achter je eigen router, zoals huisnummer 3 in elke straat kan bestaan. Zegt iemand dat zijn laptop adres 192.168.1.5 heeft, dan weet je dus nog niets: miljoenen andere apparaten heten op dit moment precies zo, elk in hun eigen huis.", "Almost every house uses addresses starting with 192.168 or 10. That is possible because those addresses never occur on the internet itself. They only apply behind your own router, just as house number 3 can exist in every street. So if someone says their laptop has address 192.168.1.5, you know nothing yet: millions of other devices are called exactly that at this moment, each in its own home."],
      bouwer: ["Er zijn drie vaste reeksen voor thuis en op het werk: 10.x.x.x, 172.16 tot 172.31, en 192.168.x.x. Routers op internet sturen pakketjes met zulke adressen nooit door. De router zelf heeft thuis vaak adres .1, zoals 192.168.1.1.", "There are three fixed ranges for home and work: 10.x.x.x, 172.16 to 172.31, and 192.168.x.x. Routers on the internet never forward packets with such addresses. The router itself often has address .1 at home, such as 192.168.1.1."],
      maker: ["Die reeksen staan in RFC 1918 (1996). Ze ontstonden omdat de ruim vier miljard IPv4-adressen te weinig waren. Providers delen soms zelfs één openbaar adres tussen veel klanten (carrier-grade NAT, uit de reeks 100.64), en dan kun je thuis geen poort meer openzetten.", "Those ranges are in RFC 1918 (1996). They arose because the just over four billion IPv4 addresses were too few. Providers sometimes even share one public address between many customers (carrier-grade NAT, from the 100.64 range), and then you can no longer open a port at home."]
    },
    {
      kop: ["Eén adres naar buiten", "One address to the outside"],
      tekst: ["Naar buiten heeft je hele huis één adres, dat je provider aan je router geeft. Zoekt je laptop een website op, dan zet de router het thuisadres van de laptop om in dat ene buitenadres, en onthoudt hij dat het antwoord naar de laptop moet. Zo werkt de receptie van een groot kantoor ook: naar buiten is er één telefoonnummer, en binnen verbindt iemand je door met het juiste bureau.", "To the outside your whole house has one address, which your provider gives to your router. When your laptop looks up a website, the router swaps the laptop’s home address for that one outside address, and remembers that the answer must go to the laptop. The reception of a large office works like this too: there is one phone number to the outside, and inside someone connects you to the right desk."],
      bouwer: ["Om antwoorden uit elkaar te houden geeft de router elk gesprek een eigen poortnummer op het buitenadres. Zo kunnen tien apparaten tegelijk met dezelfde website praten zonder dat de antwoorden door elkaar gaan.", "To keep answers apart the router gives each conversation its own port number on the outside address. That way ten devices can talk to the same website at the same time without the answers getting mixed up."],
      maker: ["Een tabel in de router koppelt binnenadres en binnenpoort aan buitenpoort. Een website ziet dus alleen je buitenadres, nooit 192.168.1.23. Met IPv6 heeft elk apparaat een eigen wereldwijd adres; telefoons wisselen dat daarom regelmatig (privacy-adressen).", "A table in the router links inside address and inside port to outside port. So a website only sees your outside address, never 192.168.1.23. With IPv6 every device has its own worldwide address; that is why phones change it regularly (privacy addresses)."]
    },
    {
      kop: ["Een vast adres voor de printer", "A fixed address for the printer"],
      tekst: ["Je printer krijgt soms een ander adres na een herstart, en dan vindt je laptop hem niet meer. Daarom kun je in de router zeggen: dit apparaat krijgt altijd hetzelfde adres. Dan weet iedereen in huis waar de printer staat. Het is als een vaste plek aan tafel: je hoeft niet meer te zoeken waar iemand zit. Voor je telefoon of tablet is het niet nodig, want naar die apparaten zoekt bijna niemand.", "Your printer sometimes gets a different address after a restart, and then your laptop can no longer find it. That is why you can tell the router: this device always gets the same address. Then everyone in the house knows where the printer is. It is like a fixed seat at the table: you no longer have to look for where someone sits. For your phone or tablet it is not needed, because hardly anyone looks for those devices."],
      bouwer: ["Dat heet een vaste toewijzing (DHCP-reservering), gekoppeld aan het hardware-adres van het apparaat. Veel apparaten vinden elkaar ook zonder vast adres, doordat ze in het netwerk roepen wie ze zijn (mDNS, Bonjour).", "That is called a fixed assignment (DHCP reservation), linked to the device’s hardware address. Many devices also find each other without a fixed address, because they call out in the network who they are (mDNS, Bonjour)."],
      maker: ["Met mDNS kun je een apparaat bereiken via een naam als printer.local, zonder DNS-server. Bij twee routers in één huis kunnen er twee DHCP-uitdelers zijn; dan krijgen apparaten adressen uit twee reeksen en vinden ze elkaar niet meer. Eén uitdeler is de regel.", "With mDNS you can reach a device by a name such as printer.local, without a DNS server. With two routers in one house there may be two DHCP handers-out; then devices get addresses from two ranges and no longer find each other. One hander-out is the rule."]
    },
    {
      kop: ["Een voorbeeld: drie apparaten, één buitenadres", "An example: three devices, one outside address"],
      tekst: ["Laptop 192.168.1.10, telefoon 192.168.1.23 en tv 192.168.1.40 kijken alle drie tegelijk iets. De videodienst ziet drie keer hetzelfde buitenadres, met drie verschillende poorten. De router stuurt elk antwoord naar het goede apparaat terug. Voor de videodienst lijkt het dus één druk huis, en hoeveel mensen er op de bank zitten kan hij alleen raden.", "Laptop 192.168.1.10, phone 192.168.1.23 and TV 192.168.1.40 all watch something at the same time. The video service sees the same outside address three times, with three different ports. The router sends every answer back to the right device. So to the video service it looks like one busy home, and it can only guess how many people are on the sofa."],
      bouwer: ["Zoek je je buitenadres op met een zoekmachine (wat is mijn ip), dan zie je een ander adres dan in de instellingen van je laptop. Het ene is je huisnummer in de wereld, het andere je kamer in huis.", "If you look up your outside address with a search engine (what is my ip), you see a different address from the one in your laptop’s settings. One is your house number in the world, the other your room in the house."],
      maker: ["Een buitenadres kan na een herstart van de router veranderen (dynamisch). Wie thuis een server draait, gebruikt dan een naam die automatisch wordt bijgewerkt (dynamische DNS), of vraagt de provider om een vast adres.", "An outside address can change after the router restarts (dynamic). Whoever runs a server at home then uses a name that is updated automatically (dynamic DNS), or asks the provider for a fixed address."]
    },
    {
      kop: ["Elkaar vinden op naam", "Finding each other by name"],
      tekst: ["Je telefoon vindt de printer of de speaker in huis zonder dat je een nummer intypt. Hij roept in het netwerk: is hier een printer? De printer roept terug: ja, ik heet Kantoorprinter en ik woon op dit adres. Zo verschijnt hij vanzelf in je lijstje. Het is alsof je in een volle kamer roept wie er een pen heeft: je hoeft niet te weten hoe iedereen heet om antwoord te krijgen.", "Your phone finds the printer or speaker in the house without you typing a number. It calls out in the network: is there a printer here? The printer calls back: yes, I am called Office printer and I live at this address. That way it appears in your list by itself. It is like calling out in a full room who has a pen: you do not need to know everyone’s name to get an answer."],
      bouwer: ["Dat roepen gaat alleen binnen je eigen netwerk, nooit naar internet. Daarom zie je de printer niet meer als je telefoon op het gastnetwerk zit. En daarom kunnen anderen op dezelfde openbare wifi soms de naam van jouw laptop zien. Geef je apparaten dus geen naam die meer verraadt dan nodig.", "That calling out only happens within your own network, never towards the internet. That is why you no longer see the printer when your phone is on the guest network. And that is why others on the same public wifi can sometimes see your laptop’s name. So do not give your devices a name that reveals more than needed."],
      maker: ["Dit is multicast DNS (mDNS) met DNS-SD, DNS Service Discovery, bij Apple bekend als Bonjour. Namen eindigen op .local en vragen gaan naar groepsadres 224.0.0.251 op poort 5353. Routers sturen deze groepsberichten niet door tussen netwerken; daarvoor is een aparte doorgever nodig.", "This is multicast DNS (mDNS) with DNS-SD, DNS Service Discovery, known at Apple as Bonjour. Names end in .local and questions go to group address 224.0.0.251 on port 5353. Routers do not forward these group messages between networks; that needs a separate relay."]
    },
    {
      kop: ["Een adres dat zichzelf maakt", "An address that makes itself"],
      tekst: ["Met de nieuwe, lange adressen hoeft de router geen adres uit te delen. Hij roept alleen: dit huis heeft dit eerste stuk. Elk apparaat maakt dan zelf het tweede stuk erbij. Omdat er zo veel mogelijkheden zijn, kiest bijna nooit iemand per ongeluk hetzelfde. Zo houdt de router minder bij en kan er minder misgaan. Voor de zekerheid vraagt een apparaat eerst rond of het gekozen adres nog vrij is.", "With the new, long addresses the router does not need to hand out addresses. It only announces: this house has this first part. Each device then makes the second part itself. Because there are so many possibilities, almost nobody ever picks the same one by accident. That way the router keeps track of less and less can go wrong. To be sure, a device first asks around whether the chosen address is still free."],
      bouwer: ["Vroeger maakte een apparaat dat tweede stuk uit zijn eigen vaste serienummer. Dan kon een website je laptop overal herkennen, thuis en op je werk. Nu kiest je apparaat een willekeurig stuk en wisselt het regelmatig. Zo zegt je adres wel in welk huis je zit, maar niet welk apparaat je bent.", "In the past a device made that second part from its own fixed serial number. Then a website could recognise your laptop everywhere, at home and at work. Now your device picks a random part and changes it regularly. That way your address does say which house you are in, but not which device you are."],
      maker: ["Dit heet SLAAC (stateless address autoconfiguration): de router stuurt een router advertisement met een /64-prefix, de host vult de laatste 64 bits in. Het oude EUI-64 bouwde die uit het MAC-adres; privacy-extensies (RFC 8981) maken tijdelijke willekeurige adressen. Wifi-chips doen hetzelfde met willekeurige MAC-adressen per netwerk.", "This is called SLAAC (stateless address autoconfiguration): the router sends a router advertisement with a /64 prefix, the host fills in the last 64 bits. The old EUI-64 built those from the MAC address; privacy extensions (RFC 8981) make temporary random addresses. Wifi chips do the same with random MAC addresses per network."]
    }
  ],
  proef: {
    w: "thuisadres",
    kop: ["Proefje: thuis of op internet?", "Try it: home or on the internet?"],
    tekst: ["Zeg bij elk adres of het een thuisadres is of een openbaar adres op internet.", "Say for each address whether it is a home address or a public address on the internet."],
    opdracht: ["Zeg bij elk adres of het een thuisadres is.", "Say for each address whether it is a home address."]
  },
  vragen: [
    {
      q: ["Waarom kunnen jij en je buren allebei het adres 192.168.1.10 gebruiken?", "Why can you and your neighbours both use the address 192.168.1.10?"],
      opts: [
        ["Thuisadressen gelden alleen achter je eigen router", "Home addresses only apply behind your own router"],
        ["De router van de buren slaapt ’s nachts", "The neighbours’ router sleeps at night"],
        ["Het internet gebruikt geen adressen", "The internet does not use addresses"],
        ["Het tweede apparaat krijgt dan automatisch voorrang", "The second device then gets priority automatically"]
      ],
      a: 0,
      why: ["Zulke adressen komen op het internet zelf nooit voor.", "Such addresses never occur on the internet itself."]
    },
    {
      q: ["Wat ziet een website van je laptop thuis?", "What does a website see of your laptop at home?"],
      opts: [
        ["Het ene buitenadres van je hele huis", "The one outside address of your whole house"],
        ["Het thuisadres 192.168.1.10", "The home address 192.168.1.10"],
        ["De naam van je laptop", "Your laptop’s name"],
        ["Alle adressen van alle apparaten in huis", "All addresses of all devices in the house"]
      ],
      a: 0,
      why: ["De router zet het thuisadres om in het buitenadres.", "The router swaps the home address for the outside address."]
    },
    {
      q: ["Welke adressen zijn thuisadressen?", "Which addresses are home addresses?"],
      opts: [
        ["192.168.0.5", "192.168.0.5"],
        ["10.1.2.3", "10.1.2.3"],
        ["8.8.4.4", "8.8.4.4"],
        ["93.184.216.34", "93.184.216.34"]
      ],
      a: [0, 1],
      why: ["192.168 en 10 zijn vaste reeksen voor thuis en op het werk.", "192.168 and 10 are fixed ranges for home and work."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De router geeft elk nieuw apparaat een thuisadres uit een vaste reeks, zoals 192.168.1.23.", "The router gives every new device a home address from a fixed range, such as 192.168.1.23."],
    ["Thuisadressen gelden alleen binnenshuis; de buren gebruiken dezelfde reeks.", "Home addresses are only valid indoors; the neighbours use the same range."],
    ["Naar buiten heeft je hele huis één openbaar adres, en de router houdt bij welk gesprek bij welk apparaat hoort.", "To the outside your whole house has one public address, and the router keeps track of which conversation belongs to which device."]
  ]
});
