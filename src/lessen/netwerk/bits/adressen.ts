import { les } from '../../les';

export default les({
  slug: "net-adressen",
  titel: ["Adressen en de router", "Addresses and the router"],
  doel: ["Ontdek hoe een pakketje bij het goede apparaat komt, thuis en op internet.", "Discover how a packet reaches the right device, at home and on the internet."],
  leer: ["Elk apparaat heeft een adres; de router stuurt alles wat niet thuis is naar internet.", "Every device has an address; the router sends everything that is not at home to the internet."],
  kaarten: [
    {
      kop: ["Een IP-adres", "An IP address"],
      tekst: ["Elk apparaat in een netwerk heeft een adres, zoals 192.168.1.23. Dat heet een IP-adres. Thuis beginnen ze vaak met 192.168. Een pakketje heeft zo’n adres nodig om aan te komen, net als een brief een huisadres. Zonder dat adres zou niemand weten voor wie het bedoeld is, en kwam het nergens aan. Je kunt het zelf opzoeken in de instellingen van je telefoon, bij de gegevens van je wifinetwerk.", "Every device on a network has an address, like 192.168.1.23. It is called an IP address. At home they often start with 192.168. A packet needs such an address to arrive, just as a letter needs a home address. Without that address nobody would know who it is meant for, and it would arrive nowhere. You can look it up yourself in your phone’s settings, under the details of your wifi network."],
      bouwer: ["Een IP-adres bestaat uit vier getallen van 0 tot 255: vier bytes, samen 32 bits. Dat geeft ruim vier miljard adressen. Thuis deelt de router de adressen uit zodra een apparaat verbinding maakt.", "An IP address consists of four numbers from 0 to 255: four bytes, 32 bits together. That gives over four billion addresses. At home the router hands out the addresses as soon as a device connects."],
      maker: ["Vier miljard adressen is te weinig voor alle apparaten op aarde. Daarom is er een nieuwere soort IP-adres met 128 bits (IPv6), geschreven als 2001:db8::23. Daarvan zijn er zoveel dat elk apparaat er een eigen kan krijgen.", "Four billion addresses is too few for all the devices on Earth. That is why there is a newer kind of IP address with 128 bits (IPv6), written like 2001:db8::23. There are so many of those that every device can get its own."]
    },
    {
      kop: ["De router", "The router"],
      tekst: ["Het kastje van je internet is de router. Hij kent de adressen in huis. Een pakketje voor een adres in huis stuurt hij naar dat apparaat; al het andere gaat naar internet. Hij werkt dus als een postkamer in een groot gebouw: post voor de derde verdieping gaat naar boven, en post voor een andere stad gaat in de zak bij de deur. Dat doet hij voor elk pakketje opnieuw, duizenden keren per seconde.", "Your internet box is the router. It knows the addresses in the house. It sends a packet for a home address to that device; everything else goes to the internet. So it works like the post room of a large building: post for the third floor goes upstairs, and post for another town goes in the bag by the door. It does so for each packet anew, thousands of times per second."],
      heel: ['maker'], bouwer: ["Alle apparaten in huis delen naar buiten één adres: dat van je router. De router onthoudt welk apparaat welke vraag stelde, en geeft het antwoord aan het goede apparaat terug. Een adres als 192.168.1.23 werkt daarom alleen in je eigen huis.", "All the devices at home share one address towards the outside: that of your router. The router remembers which device asked which question, and passes the answer back to the right device. That is why an address like 192.168.1.23 only works in your own home."],
      maker: ["Dat omzetten van adressen heet NAT. De router schrijft in elk pakketje naar buiten zijn eigen adres en een vrij poortnummer, en houdt een tabel bij. Komt er een antwoord op dat poortnummer, dan zoekt hij in de tabel op bij welk apparaat het hoort.", "Translating addresses like this is called NAT. In every outgoing packet the router writes its own address and a free port number, and keeps a table. When an answer arrives on that port number, it looks up in the table which device it belongs to."]
    },
    {
      kop: ["Namen in plaats van nummers", "Names instead of numbers"],
      tekst: ["Websites hebben ook een adres, maar dat onthoudt niemand. Daarom typ je een naam, zoals schakel.nl. Een soort telefoonboek op internet (DNS) zoekt het nummer erbij. Zo werkt het ook in je eigen telefoon: je tikt op de naam van een vriend, en niet op een nummer van tien cijfers. Dat opzoeken gaat vanzelf en duurt meestal korter dan een knipoog.", "Websites have an address too, but nobody remembers it. So you type a name, like schakel.nl. A kind of phone book on the internet (DNS) looks up the number. Your own phone works the same way: you tap a friend’s name, not a number of ten digits. That lookup happens by itself and usually takes less than a blink."],
      bouwer: ["Een naam lees je van rechts naar links. Een server voor .nl weet welke server alles van schakel.nl weet, en die kent het nummer. Je computer onthoudt het antwoord een tijdje, zodat het de volgende keer sneller gaat.", "You read a name from right to left. A server for .nl knows which server knows everything about schakel.nl, and that one knows the number. Your computer remembers the answer for a while, so that next time it is faster."],
      maker: ["Bij elke naam hoort in DNS een regel met het nummer en een houdbaarheid in seconden. Verhuist een website naar een andere server, dan duurt het tot die tijd voorbij is voordat iedereen het nieuwe nummer gebruikt. Daarom zet een beheerder de houdbaarheid vóór een verhuizing even kort.", "Every name has a record in DNS with the number and a lifetime in seconds. If a website moves to another server, it takes until that time has passed before everyone uses the new number. That is why an administrator sets a short lifetime before a move."]
    },
    {
      kop: ["Een voorbeeld: een foto naar de printer", "An example: a photo to the printer"],
      tekst: ["Je laptop (192.168.1.10) stuurt een foto naar de printer (192.168.1.40). De router ziet dat de printer in huis woont, en geeft het pakketje aan de printer. Het komt nooit op internet. Vraag je daarna een website op, dan ziet de router dat dat adres niet in huis is, en stuurt hij het naar buiten. Zo hoeft jouw foto de straat dus niet eens op.", "Your laptop (192.168.1.10) sends a photo to the printer (192.168.1.40). The router sees that the printer lives at home, and hands the packet to the printer. It never reaches the internet. If you then ask for a website, the router sees that that address is not at home, and sends it outside. So your photo does not even have to leave the house."],
      heel: ['bouwer'], bouwer: ["Je laptop weet zelf al dat 192.168.1.40 in huis is: alle adressen die met 192.168.1 beginnen, horen bij hetzelfde netwerk. Alleen voor andere adressen stuurt hij het pakketje naar de router.", "Your laptop already knows by itself that 192.168.1.40 is at home: all addresses starting with 192.168.1 belong to the same network. Only for other addresses does it send the packet to the router."],
      maker: ["Dat zegt een instelling in je laptop: 255.255.255.0 betekent dat de eerste drie getallen gelijk moeten zijn. In huis vindt je laptop de printer met een rondvraag: wie heeft 192.168.1.40? De printer antwoordt met het vaste nummer van zijn netwerkchip (MAC-adres).", "A setting in your laptop says so: 255.255.255.0 means the first three numbers must be the same. At home your laptop finds the printer by asking around: who has 192.168.1.40? The printer answers with the fixed number of its network chip (MAC address)."]
    },
    {
      kop: ["Een voorbeeld: hoe je telefoon een adres krijgt", "An example: how your phone gets an address"],
      tekst: ["Kom je thuis, dan roept je telefoon in het netwerk: ik ben nieuw, wie geeft mij een adres? De router antwoordt: jij krijgt 192.168.1.23, en ik ben 192.168.1.1. Morgen kan je telefoon een ander adres krijgen. Daarom zoeken apparaten elkaar in huis vaak op naam. Het is als een garderobe: je krijgt een vrij nummer en levert het weer in als je weggaat.", "When you come home, your phone calls out in the network: I am new, who will give me an address? The router answers: you get 192.168.1.23, and I am 192.168.1.1. Tomorrow your phone may get a different address. That is why devices at home often find each other by name. It is like a cloakroom: you get a free number and hand it back when you leave."],
      bouwer: ["De router houdt een lijst bij van welke adressen hij heeft uitgedeeld, en voor hoe lang, vaak een dag. Vraagt je telefoon op tijd opnieuw, dan houdt hij hetzelfde adres. Een printer geef je in de router vaak een vast adres, zodat je laptop hem altijd terugvindt.", "The router keeps a list of which addresses it has handed out, and for how long, often a day. If your phone asks again in time, it keeps the same address. You often give a printer a fixed address in the router, so that your laptop always finds it again."],
      maker: ["Dat uitdelen heet DHCP. Behalve het adres geeft de router nog drie dingen mee: welk deel van het adres het netwerk is (255.255.255.0), waar de weg naar buiten is (de router zelf) en welke DNS-server je moet vragen.", "Handing out addresses like this is called DHCP. Besides the address the router gives three more things: which part of the address is the network (255.255.255.0), where the way out is (the router itself) and which DNS server to ask."]
    },
    {
      kop: ["Eén adres voor het hele huis", "One address for the whole house"],
      tekst: ["Op internet heeft je hele huis meestal maar één adres. Toch kunnen je telefoon, laptop en tv tegelijk iets opvragen. De router regelt dat. Gaat er een vraag naar buiten, dan zet hij zijn eigen adres erop en schrijft in een lijstje op wie het vroeg. Komt het antwoord terug, dan kijkt hij in dat lijstje. Dat gaat zo snel dat iedereen denkt een eigen lijn te hebben.", "On the internet your whole house usually has just one address. Still your phone, laptop and TV can all ask for something at the same time. The router arranges that. When a request goes out, it puts its own address on it and writes in a little list who asked. When the answer comes back, it looks in that list. It goes so fast that everyone thinks they have their own line."],
      bouwer: ["Elke vraag krijgt een eigen volgnummertje, een poortnummer. Aan dat nummer ziet de router welk antwoord bij welk apparaat hoort. Een bijeffect: iemand van buiten kan niet zomaar een apparaat in huis aanspreken, want in het lijstje staat niets voor hem. Daarom moet je voor een spelserver thuis iets in je router instellen.", "Every request gets its own little number, a port number. From that number the router sees which answer belongs to which device. A side effect: someone outside cannot simply reach a device in the house, because the list has nothing for them. That is why you have to set something in your router for a game server at home."],
      maker: ["Dit is NAT (network address translation), om precies te zijn poortvertaling. De router houdt per verbinding een vertaaltabel bij: binnenadres en binnenpoort tegenover buitenpoort. Inkomend verkeer zonder regel in die tabel wordt weggegooid. Port forwarding zet zo’n regel vast. Veel providers zetten er nog een NAT-laag achter (carrier-grade NAT).", "This is NAT (network address translation), to be precise port translation. The router keeps a translation table per connection: inside address and inside port against outside port. Incoming traffic with no rule in that table is dropped. Port forwarding fixes such a rule in place. Many providers put another NAT layer behind it (carrier-grade NAT)."]
    },
    {
      kop: ["Te weinig nummers", "Too few numbers"],
      tekst: ["Een gewoon internetadres bestaat uit vier getallen tot 255, zoals 185.199.108.153. Dat geeft ruim vier miljard adressen. Toen het internet begon, leek dat genoeg. Nu zijn er veel meer telefoons, laptops en slimme lampen dan dat. De nieuwe adressen zijn al jaren op, en oude adressen worden doorverkocht. Daarom bestaat er ook een nieuwe soort, met veel langere adressen.", "An ordinary internet address consists of four numbers up to 255, such as 185.199.108.153. That gives just over four billion addresses. When the internet began, that seemed enough. Now there are far more phones, laptops and smart lamps than that. The new addresses ran out years ago, and old addresses are resold. That is why there is also a new kind, with much longer addresses."],
      bouwer: ["Daarom bestaat er een nieuwe soort adres, veel langer: acht groepjes van vier tekens, zoals 2001:db8::1. Daarvan zijn er zo veel dat elk apparaat op aarde er miljarden kan krijgen. Je router en telefoon gebruiken vaak allebei soorten tegelijk. Ruim de helft van het verkeer naar grote sites gaat al over de nieuwe.", "That is why there is a new kind of address, much longer: eight groups of four characters, such as 2001:db8::1. There are so many of them that every device on earth could get billions. Your router and phone often use both kinds at the same time. Over half of the traffic to big sites already goes over the new one."],
      maker: ["IPv4 heeft 32 bits, dus 2 tot de macht 32 adressen, ongeveer 4,3 miljard. IPv6 heeft 128 bits; een huis krijgt meestal een blok van 2 tot de macht 64 of meer. Naast elkaar draaien heet dual stack. In 2025 kwam bij Google ongeveer 45 tot 50 procent van de bezoekers binnen via IPv6, met grote verschillen per land.", "IPv4 has 32 bits, so 2 to the power 32 addresses, about 4.3 billion. IPv6 has 128 bits; a home usually gets a block of 2 to the power 64 or more. Running both side by side is called dual stack. In 2025 about 45 to 50 percent of visitors reached Google over IPv6, with big differences per country."]
    }
  ],
  proef: {
    w: "router",
    kop: ["Proefje: jij bent de router", "Try it: you are the router"],
    tekst: ["Vier pakketjes komen binnen. Kies bij elk het apparaat waar het heen moet.", "Four packets come in. For each, choose the device it must go to."],
    opdracht: ["Stuur alle vier de pakketjes goed.", "Route all four packets correctly."]
  },
  vragen: [
    {
      q: ["Een pakketje is voor een adres dat niet in huis is. Waar stuurt de router het heen?", "A packet is for an address outside the house. Where does the router send it?"],
      opts: [
        ["Naar internet", "To the internet"],
        ["Naar de printer", "To the printer"],
        ["Nergens", "Nowhere"],
        ["Terug naar de zender in huis", "Back to the sender in the house"]
      ],
      a: 0,
      why: ["Alles wat niet thuis is, gaat naar buiten.", "Everything not at home goes out."]
    },
    {
      q: ["Wat doet DNS?", "What does DNS do?"],
      opts: [
        ["Het zoekt het nummer bij een naam", "It looks up the number for a name"],
        ["Het versleutelt je wachtwoord", "It encrypts your password"],
        ["Het maakt wifi sneller", "It makes wifi faster"],
        ["Het deelt bestanden op in pakketjes", "It divides files into packets"]
      ],
      a: 0,
      why: ["Mensen onthouden namen, computers gebruiken nummers.", "People remember names, computers use numbers."]
    },
    {
      q: ["Hoe lijkt een IP-adres op je geheugenchip?", "How is an IP address like your memory chip?"],
      opts: [
        ["Allebei zijn het nummers die een plek aanwijzen", "Both are numbers that point to a place"],
        ["Allebei onthouden ze getallen", "Both remember numbers"],
        ["Ze lijken er niet op", "They are not alike"],
        ["Allebei vertellen ze wat er in een ontvangen bericht staat", "They both tell you what is inside a received message"]
      ],
      a: 0,
      why: ["Een adres wijst aan waar iets heen moet.", "An address points to where something must go."]
    }
  ],
  kern: [
    ["Elk apparaat in een netwerk heeft een IP-adres.", "Every device on a network has an IP address."],
    ["De router kent de adressen in huis en stuurt de rest naar internet.", "The router knows the addresses at home and sends the rest to the internet."],
    ["DNS zoekt bij een naam als schakel.nl het nummer op.", "DNS looks up the number for a name like schakel.nl."]
  ]
});
