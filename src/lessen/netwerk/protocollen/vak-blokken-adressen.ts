import { les } from '../../les.ts';

export default les({
  slug: "net-vak-blokken-adressen",
  titel: ["Blokken adressen uitrekenen", "Working out blocks of addresses"],
  doel: ["Reken uit hoeveel adressen er in een blok passen, en hoe een computer weet of een ander apparaat in hetzelfde blok zit.", "Work out how many addresses fit in a block, and how a computer knows whether another device is in the same block."],
  leer: ["Een IP-adres bestaat uit een deel voor het netwerk en een deel voor het apparaat; het getal achter de schuine streep zegt hoeveel bits er voor het netwerk zijn.", "An IP address consists of a part for the network and a part for the device; the number after the slash says how many bits are for the network."],
  kaarten: [
    {
      kop: ["Een adres van 32 bits", "An address of 32 bits"],
      tekst: ["Een adres als 192.168.1.23 ziet eruit als vier getallen, maar voor de computer is het één rij van 32 bits. Elk van de vier getallen is 8 bits, van 0 tot 255. Het begin van de rij zegt in welk netwerk een apparaat zit, het eind welk apparaat het is. Net als bij een straat en een huisnummer. Wie in dezelfde straat woont, kun je zo iets aangeven; voor een andere straat heb je de post nodig.", "An address like 192.168.1.23 looks like four numbers, but for the computer it is one row of 32 bits. Each of the four numbers is 8 bits, from 0 to 255. The start of the row says which network a device is in, the end which device it is. Just like a street and a house number. You can hand something to a person in the same street; for another street you need the post."],
      bouwer: ["Zo’n IPv4-adres heeft 32 bits, dus er zijn 2³² ≈ 4,3 miljard adressen. 192 is in bits 11000000, 168 is 10101000. Het netwerkdeel heet het prefix, het apparaatdeel het hostdeel.", "Such an IPv4 address has 32 bits, so there are 2³² ≈ 4.3 billion addresses. 192 in bits is 11000000, 168 is 10101000. The network part is called the prefix, the device part the host part."],
      maker: ["Omdat 4,3 miljard adressen te weinig zijn, delen thuisnetwerken één openbaar adres: de router vertaalt alle huisadressen naar zijn eigen adres en houdt bij welk antwoord bij wie hoort. Dat heet NAT. IPv6 lost het tekort echt op met adressen van 128 bits.", "Because 4.3 billion addresses are too few, home networks share one public address: the router translates all home addresses to its own address and keeps track of which answer belongs to whom. That is called NAT. IPv6 really solves the shortage with 128-bit addresses."]
    },
    {
      kop: ["Het getal achter de streep", "The number after the slash"],
      tekst: ["Je schrijft een blok adressen als 192.168.1.0/24. Het getal 24 zegt: de eerste 24 bits zijn het netwerk. Dan blijven er 32 − 24 = 8 bits over voor de apparaten. Met 8 bits maak je 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256 verschillende adressen. Eén bit meer voor het netwerk betekent dus half zoveel apparaten: /25 geeft er 128, en /26 nog maar 64. Een groter getal achter de streep is dus een kleiner blok.", "You write a block of addresses as 192.168.1.0/24. The number 24 says: the first 24 bits are the network. That leaves 32 − 24 = 8 bits for the devices. With 8 bits you make 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256 different addresses. So one more bit for the network means half as many devices: /25 gives 128, and /26 only 64. So a larger number after the slash is a smaller block."],
      bouwer: ["Dit heet de CIDR-schrijfwijze. Het aantal adressen in een blok /n is 2 tot de macht (32 − n). Een /26 heeft dus 2⁶ = 64 adressen, een /16 heeft er 2¹⁶ = 65 536. Elke bit extra voor het netwerk halveert het blok.", "This is called CIDR notation. The number of addresses in a block /n is 2 to the power (32 − n). A /26 therefore has 2⁶ = 64 addresses, a /16 has 2¹⁶ = 65,536. Every extra bit for the network halves the block."],
      maker: ["Blokken passen precies in elkaar: een /24 bestaat uit twee blokken /25, vier blokken /26 of zestien blokken /28. Internetproviders krijgen grote blokken en delen die op. Routers op het internet onthouden daardoor niet elk adres, maar alleen blokken, en kiezen bij twee passende blokken altijd het kleinste (langste prefix).", "Blocks fit exactly inside each other: a /24 consists of two /25 blocks, four /26 blocks or sixteen /28 blocks. Internet providers get large blocks and divide them up. That is why routers on the internet do not remember every address, only blocks, and with two matching blocks always choose the smallest (longest prefix)."]
    },
    {
      kop: ["Twee adressen gaan af", "Two addresses are taken off"],
      tekst: ["Niet elk adres in een blok krijgt een apparaat. Het eerste adres is de naam van het blok zelf, zoals 192.168.1.0. Het laatste, 192.168.1.255, is het adres om iedereen in het blok tegelijk te bereiken. In een blok van 256 blijven dus 254 adressen over voor laptops, telefoons en printers. Zo’n eerste en laatste adres kun je zelf niet kiezen; probeer je het toch, dan weigert je apparaat het meestal.", "Not every address in a block gets a device. The first address is the name of the block itself, such as 192.168.1.0. The last one, 192.168.1.255, is the address to reach everyone in the block at once. So in a block of 256, 254 addresses are left for laptops, phones and printers. You cannot choose such a first or last address yourself; if you try, your device usually refuses."],
      bouwer: ["Het eerste adres heet het netwerkadres, het laatste het broadcastadres. Bruikbaar is dus 2^(32 − n) − 2. Een /28 heeft 16 adressen en 14 bruikbare, een /30 heeft er 4 en 2 bruikbare: precies genoeg voor een verbinding tussen twee routers.", "The first address is called the network address, the last the broadcast address. Usable is therefore 2^(32 − n) − 2. A /28 has 16 addresses and 14 usable, a /30 has 4 and 2 usable: exactly enough for a link between two routers."],
      maker: ["Bij een verbinding tussen precies twee routers mag je tegenwoordig ook een /31 gebruiken, zonder netwerk- en broadcastadres. Thuis gebruikt de router meestal ook één adres zelf, vaak het eerste bruikbare, zoals 192.168.1.1. De rest deelt hij uit aan apparaten die zich melden.", "For a link between exactly two routers you may nowadays also use a /31, without network and broadcast address. At home the router usually takes one address itself as well, often the first usable one, such as 192.168.1.1. It hands the rest out to devices that show up."]
    },
    {
      kop: ["Zit het apparaat in mijn blok?", "Is the device in my block?"],
      tekst: ["Voordat je computer iets stuurt, kijkt hij of het andere apparaat in hetzelfde blok zit. Hij legt een sjabloon over beide adressen dat alleen het netwerkdeel laat staan. Komen ze daarna gelijk uit, dan stuurt hij het pakketje rechtstreeks. Zo niet, dan gaat het naar de router. Is dat sjabloon verkeerd ingesteld, dan zoekt hij apparaten op de verkeerde plek. Je ziet dan wel internet, maar niet je eigen printer.", "Before your computer sends anything, it checks whether the other device is in the same block. It lays a template over both addresses that only leaves the network part. If they then come out the same, it sends the packet directly. If not, it goes to the router. If that template is set wrong, it looks for devices in the wrong place. You then do have internet, but cannot see your own printer."],
      bouwer: ["Dat sjabloon heet het subnetmasker: voor een /24 is dat 255.255.255.0, in bits 24 enen en 8 nullen. De computer neemt adres EN (AND) masker. 192.168.1.23 EN 255.255.255.0 geeft 192.168.1.0, en 192.168.1.80 ook: zelfde blok.", "That template is called the subnet mask: for a /24 it is 255.255.255.0, in bits 24 ones and 8 zeros. The computer takes address AND mask. 192.168.1.23 AND 255.255.255.0 gives 192.168.1.0, and so does 192.168.1.80: same block."],
      maker: ["Bij een /26 is het masker 255.255.255.192, want het laatste getal is 11000000. Dan horen 192.168.1.23 en 192.168.1.80 niet bij hetzelfde blok: 23 EN 192 = 0, maar 80 EN 192 = 64. Je computer stuurt het pakketje dan naar de router, ook al staat het andere apparaat naast hem.", "With a /26 the mask is 255.255.255.192, because the last number is 11000000. Then 192.168.1.23 and 192.168.1.80 are not in the same block: 23 AND 192 = 0, but 80 AND 192 = 64. Your computer then sends the packet to the router, even though the other device stands right next to it."]
    },
    {
      kop: ["Een netwerk in stukken delen", "Dividing a network into pieces"],
      tekst: ["Een bedrijf deelt zijn netwerk vaak op in kleinere blokken: een voor de medewerkers, een voor de gasten, een voor de camera’s. Apparaten in verschillende blokken kunnen dan alleen via de router met elkaar praten. Daar kun je regels zetten, zodat een camera nooit bij de bestanden van de medewerkers kan. Gaat er in één blok iets mis, dan merken de andere er ook weinig van.", "A company often divides its network into smaller blocks: one for the staff, one for the guests, one for the cameras. Devices in different blocks can then only talk to each other through the router. There you can set rules, so a camera can never reach the staff’s files. If something goes wrong in one block, the others hardly notice either."],
      bouwer: ["Opdelen heet subnetten. Wil je vier blokken uit een /24, dan neem je 2 bits extra voor het netwerk: vier blokken /26 van elk 64 adressen, met 62 bruikbare. De regels op de router zijn een portier (firewall) tussen de blokken.", "Dividing is called subnetting. If you want four blocks from a /24, you take 2 extra bits for the network: four /26 blocks of 64 addresses each, with 62 usable. The rules on the router are a doorkeeper (firewall) between the blocks."],
      maker: ["Groepen ook gescheiden houden als ze aan dezelfde switch hangen gaat met een virtueel netwerk (VLAN): elk kabelkopje krijgt een nummer van 12 bits, en de switch houdt de nummers uit elkaar. Zo kan een aanvaller die één camera overneemt niet zomaar verder het netwerk in.", "Keeping groups apart even when they hang on the same switch works with a virtual network (VLAN): every cable header gets a 12-bit number, and the switch keeps the numbers apart. That way an attacker who takes over one camera cannot simply move further into the network."]
    },
    {
      kop: ["Blokken samenvoegen", "Joining blocks"],
      tekst: ["Een provider heeft vier blokken naast elkaar: 10.1.0.0/24 tot en met 10.1.3.0/24. Hij kan aan de rest van het internet vier aparte wegwijzers geven. Maar omdat ze precies naast elkaar liggen, kan hij ook één bredere wegwijzer geven: 10.1.0.0/22. Die zegt: alles wat met deze 22 bits begint, gaat naar mij. Zo blijven de lijsten van routers kort, en dat zoekt sneller.", "A provider has four blocks side by side: 10.1.0.0/24 up to 10.1.3.0/24. It can give the rest of the internet four separate signposts. But because they lie exactly side by side, it can also give one wider signpost: 10.1.0.0/22. That says: everything that starts with these 22 bits goes to me. That keeps the routers’ lists short, and searching is faster."],
      bouwer: ["Reken het na: van 0 tot en met 3 verschillen alleen de laatste twee bits van het derde getal. Die twee bits laat je dus los, en dan hou je er 24 min 2 is 22 vast. Zo blijven de tabellen in routers op internet kleiner. Toch bevat zo’n tabel nu ruim een miljoen regels, omdat lang niet alles netjes samen te voegen is.", "Check it: from 0 to 3 only the last two bits of the third number differ. So you let go of those two bits, and then you keep 24 minus 2 is 22. That keeps the tables in internet routers smaller. Even so, such a table now has over a million lines, because far from everything can be neatly joined."],
      maker: ["Dit heet route-aggregatie of supernetting, mogelijk sinds CIDR (classless inter-domain routing, 1993). Aaneengesloten blokken op een grens van 2 tot de macht n kun je tot een korter prefix samenvoegen. De wereldwijde IPv4-routetabel telt ruim 1 miljoen prefixen; routers kiezen altijd het langste passende prefix.", "This is called route aggregation or supernetting, possible since CIDR (classless inter-domain routing, 1993). Contiguous blocks on a boundary of 2 to the power n can be merged into a shorter prefix. The global IPv4 routing table has over 1 million prefixes; routers always choose the longest matching prefix."]
    }
  ],
  proef: {
    w: "subnet",
    kop: ["Proefje: tel de adressen", "Try it: count the addresses"],
    tekst: ["Bij elk blok kies je hoeveel adressen erin passen, of hoeveel apparaten er een adres kunnen krijgen.", "For each block you choose how many addresses fit in it, or how many devices can get an address."],
    opdracht: ["Reken alle vier de blokken goed uit.", "Work out all four blocks correctly."]
  },
  vragen: [
    {
      q: ["Hoeveel adressen zitten er in een blok /26?", "How many addresses are in a /26 block?"],
      opts: [
        ["64", "64"],
        ["26", "26"],
        ["256", "256"],
        ["6", "6"]
      ],
      a: 0,
      why: ["32 − 26 = 6 bits voor de apparaten, en 2⁶ = 64.", "32 − 26 = 6 bits for the devices, and 2⁶ = 64."]
    },
    {
      q: ["Waarom kunnen er in een blok van 256 adressen maar 254 apparaten?", "Why can only 254 devices fit in a block of 256 addresses?"],
      opts: [
        ["Het eerste en het laatste adres hebben een eigen taak", "The first and the last address have their own job"],
        ["De router neemt er twee voor zichzelf, voor in en uit", "The router takes two for itself, one in and one out"],
        ["Twee adressen gaan stuk als er te veel verkeer is", "Two addresses break when there is too much traffic"],
        ["In 8 bits passen maar 254 verschillende getallen", "Only 254 different numbers fit in 8 bits"]
      ],
      a: 0,
      why: ["Het eerste is de naam van het blok, het laatste bereikt iedereen tegelijk.", "The first is the name of the block, the last reaches everyone at once."]
    },
    {
      q: ["Wat doet je computer als het andere apparaat niet in zijn blok zit?", "What does your computer do when the other device is not in its block?"],
      opts: [
        ["Hij stuurt het pakketje naar de router", "It sends the packet to the router"],
        ["Hij gooit het pakketje weg", "It throws the packet away"],
        ["Hij vraagt een nieuw adres", "It asks for a new address"],
        ["Hij stuurt het naar iedereen in huis", "It sends it to everyone in the house"]
      ],
      a: 0,
      why: ["Alleen de router kan het pakketje naar een ander blok brengen.", "Only the router can take the packet to another block."]
    },
    {
      q: ["Een /24 wordt in blokken /26 gedeeld. Hoeveel blokken krijg je?", "A /24 is divided into /26 blocks. How many blocks do you get?"],
      opts: [
        ["4", "4"],
        ["2", "2"],
        ["26", "26"],
        ["64", "64"]
      ],
      a: 0,
      why: ["2 bits extra voor het netwerk geven 2 × 2 = 4 blokken.", "2 extra bits for the network give 2 × 2 = 4 blocks."]
    }
  ],
  kern: [
    ["Het getal achter de schuine streep zegt hoeveel bits er voor het netwerk zijn.", "The number after the slash says how many bits are for the network."],
    ["Met de bits die overblijven reken je uit hoeveel adressen er in het blok passen; twee daarvan hebben een eigen taak.", "With the bits that are left you work out how many addresses fit in the block; two of them have their own job."],
    ["Zit een apparaat niet in je blok, dan gaat het pakketje naar de router.", "If a device is not in your block, the packet goes to the router."]
  ]
});
