import { les } from '../../les';

export default les({
  slug: "net-adressen",
  titel: ["Adressen en de router", "Addresses and the router"],
  doel: ["Ontdek hoe een pakketje bij het goede apparaat komt, thuis en op internet.", "Discover how a packet reaches the right device, at home and on the internet."],
  leer: ["Elk apparaat heeft een adres; de router stuurt alles wat niet thuis is naar internet.", "Every device has an address; the router sends everything that is not at home to the internet."],
  kaarten: [
    {
      kop: ["Een IP-adres", "An IP address"],
      tekst: ["Elk apparaat in een netwerk heeft een adres, zoals 192.168.1.23. Dat heet een IP-adres. Thuis beginnen ze vaak met 192.168. Een pakketje heeft zo’n adres nodig om aan te komen, net als een brief een huisadres.", "Every device on a network has an address, like 192.168.1.23. It is called an IP address. At home they often start with 192.168. A packet needs such an address to arrive, just as a letter needs a home address."],
      bouwer: ["Een IP-adres bestaat uit vier getallen van 0 tot 255: vier bytes, samen 32 bits. Dat geeft ruim vier miljard adressen. Thuis deelt de router de adressen uit zodra een apparaat verbinding maakt.", "An IP address consists of four numbers from 0 to 255: four bytes, 32 bits together. That gives over four billion addresses. At home the router hands out the addresses as soon as a device connects."],
      maker: ["Vier miljard adressen is te weinig voor alle apparaten op aarde. Daarom is er een nieuwere soort IP-adres met 128 bits (IPv6), geschreven als 2001:db8::23. Daarvan zijn er zoveel dat elk apparaat er een eigen kan krijgen.", "Four billion addresses is too few for all the devices on Earth. That is why there is a newer kind of IP address with 128 bits (IPv6), written like 2001:db8::23. There are so many of those that every device can get its own."]
    },
    {
      kop: ["De router", "The router"],
      tekst: ["Het kastje van je internet is de router. Hij kent de adressen in huis. Een pakketje voor een adres in huis stuurt hij naar dat apparaat; al het andere gaat naar internet.", "Your internet box is the router. It knows the addresses in the house. It sends a packet for a home address to that device; everything else goes to the internet."],
      bouwer: ["Alle apparaten in huis delen naar buiten één adres: dat van je router. De router onthoudt welk apparaat welke vraag stelde, en geeft het antwoord aan het goede apparaat terug. Een adres als 192.168.1.23 werkt daarom alleen in je eigen huis.", "All the devices at home share one address towards the outside: that of your router. The router remembers which device asked which question, and passes the answer back to the right device. That is why an address like 192.168.1.23 only works in your own home."],
      maker: ["Dat omzetten van adressen heet NAT. De router schrijft in elk pakketje naar buiten zijn eigen adres en een vrij poortnummer, en houdt een tabel bij. Komt er een antwoord op dat poortnummer, dan zoekt hij in de tabel op bij welk apparaat het hoort.", "Translating addresses like this is called NAT. In every outgoing packet the router writes its own address and a free port number, and keeps a table. When an answer arrives on that port number, it looks up in the table which device it belongs to."]
    },
    {
      kop: ["Namen in plaats van nummers", "Names instead of numbers"],
      tekst: ["Websites hebben ook een adres, maar dat onthoudt niemand. Daarom typ je een naam, zoals schakel.nl. Een soort telefoonboek op internet (DNS) zoekt het nummer erbij.", "Websites have an address too, but nobody remembers it. So you type a name, like schakel.nl. A kind of phone book on the internet (DNS) looks up the number."],
      bouwer: ["Een naam lees je van rechts naar links. Een server voor .nl weet welke server alles van schakel.nl weet, en die kent het nummer. Je computer onthoudt het antwoord een tijdje, zodat het de volgende keer sneller gaat.", "You read a name from right to left. A server for .nl knows which server knows everything about schakel.nl, and that one knows the number. Your computer remembers the answer for a while, so that next time it is faster."],
      maker: ["Bij elke naam hoort in DNS een regel met het nummer en een houdbaarheid in seconden. Verhuist een website naar een andere server, dan duurt het tot die tijd voorbij is voordat iedereen het nieuwe nummer gebruikt. Daarom zet een beheerder de houdbaarheid vóór een verhuizing even kort.", "Every name has a record in DNS with the number and a lifetime in seconds. If a website moves to another server, it takes until that time has passed before everyone uses the new number. That is why an administrator sets a short lifetime before a move."]
    },
    {
      kop: ["Een voorbeeld: een foto naar de printer", "An example: a photo to the printer"],
      tekst: ["Je laptop (192.168.1.10) stuurt een foto naar de printer (192.168.1.40). De router ziet dat de printer in huis woont, en geeft het pakketje aan de printer. Het komt nooit op internet. Vraag je daarna een website op, dan ziet de router dat dat adres niet in huis is, en stuurt hij het naar buiten.", "Your laptop (192.168.1.10) sends a photo to the printer (192.168.1.40). The router sees that the printer lives at home, and hands the packet to the printer. It never reaches the internet. If you then ask for a website, the router sees that that address is not at home, and sends it outside."],
      bouwer: ["Je laptop weet zelf al dat 192.168.1.40 in huis is: alle adressen die met 192.168.1 beginnen, horen bij hetzelfde netwerk. Alleen voor andere adressen stuurt hij het pakketje naar de router.", "Your laptop already knows by itself that 192.168.1.40 is at home: all addresses starting with 192.168.1 belong to the same network. Only for other addresses does it send the packet to the router."],
      maker: ["Dat zegt een instelling in je laptop: 255.255.255.0 betekent dat de eerste drie getallen gelijk moeten zijn. In huis vindt je laptop de printer met een rondvraag: wie heeft 192.168.1.40? De printer antwoordt met het vaste nummer van zijn netwerkchip (MAC-adres).", "A setting in your laptop says so: 255.255.255.0 means the first three numbers must be the same. At home your laptop finds the printer by asking around: who has 192.168.1.40? The printer answers with the fixed number of its network chip (MAC address)."]
    },
    {
      kop: ["Een voorbeeld: hoe je telefoon een adres krijgt", "An example: how your phone gets an address"],
      tekst: ["Kom je thuis, dan roept je telefoon in het netwerk: ik ben nieuw, wie geeft mij een adres? De router antwoordt: jij krijgt 192.168.1.23, en ik ben 192.168.1.1. Morgen kan je telefoon een ander adres krijgen. Daarom zoeken apparaten elkaar in huis vaak op naam.", "When you come home, your phone calls out in the network: I am new, who will give me an address? The router answers: you get 192.168.1.23, and I am 192.168.1.1. Tomorrow your phone may get a different address. That is why devices at home often find each other by name."],
      bouwer: ["De router houdt een lijst bij van welke adressen hij heeft uitgedeeld, en voor hoe lang, vaak een dag. Vraagt je telefoon op tijd opnieuw, dan houdt hij hetzelfde adres. Een printer geef je in de router vaak een vast adres, zodat je laptop hem altijd terugvindt.", "The router keeps a list of which addresses it has handed out, and for how long, often a day. If your phone asks again in time, it keeps the same address. You often give a printer a fixed address in the router, so that your laptop always finds it again."],
      maker: ["Dat uitdelen heet DHCP. Behalve het adres geeft de router nog drie dingen mee: welk deel van het adres het netwerk is (255.255.255.0), waar de weg naar buiten is (de router zelf) en welke DNS-server je moet vragen.", "Handing out addresses like this is called DHCP. Besides the address the router gives three more things: which part of the address is the network (255.255.255.0), where the way out is (the router itself) and which DNS server to ask."]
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
