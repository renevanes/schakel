import { les } from '../../les.ts';

export default les({
  slug: "net-een-adres-opzoeken",
  titel: ["Een adres opzoeken", "Looking up an address"],
  doel: ["Volg hoe je computer bij een naam als schakel.nl het nummer van de server vindt, en waarom dat meestal in een fractie van een seconde gaat.", "Follow how your computer finds the server’s number for a name like schakel.nl, and why that usually takes a fraction of a second."],
  leer: ["Computers praten met nummers, mensen met namen. DNS vertaalt de naam van een website naar het IP-adres van de server. Je computer vraagt het aan een opzoekserver, die het stap voor stap uitzoekt: eerst bij een wortelserver, dan bij de server van .nl, dan bij de server van het domein zelf. Het antwoord wordt een tijdje onthouden, zodat de volgende keer meteen goed gaat.", "Computers talk in numbers, people in names. DNS translates a website’s name into the IP address of the server. Your computer asks a lookup server, which works it out step by step: first at a root server, then at the .nl server, then at the domain’s own server. The answer is remembered for a while, so next time it goes straight away."],
  kaarten: [
    {
      kop: ["Namen voor mensen, nummers voor computers", "Names for people, numbers for computers"],
      tekst: ["Je typt schakel.nl, maar een pakketje heeft een IP-adres nodig, zoals 185.199.108.153. Iets moet die naam dus omzetten in een nummer. Dat doet DNS, een soort telefoonboek van het internet dat over duizenden servers verspreid is. Zo hoef jij alleen de naam te onthouden, en mag de eigenaar zijn site verhuizen naar een ander nummer zonder dat jij er iets van merkt.", "You type schakel.nl, but a packet needs an IP address, such as 185.199.108.153. So something has to turn that name into a number. DNS does that, a sort of phone book of the internet spread over thousands of servers. That way you only have to remember the name, and the owner can move the site to another number without you noticing."],
      bouwer: ["DNS staat voor Domain Name System. Een naam bestaat uit stukjes, van rechts naar links steeds specifieker: .nl is het topdomein, schakel.nl het domein, www.schakel.nl een naam binnen dat domein. Elk stuk heeft zijn eigen beheerder.", "DNS stands for Domain Name System. A name consists of pieces, more specific from right to left: .nl is the top-level domain, schakel.nl the domain, www.schakel.nl a name within that domain. Each piece has its own manager."],
      maker: ["In de DNS staan verschillende soorten regels (records): A voor een IPv4-adres, AAAA voor een IPv6-adres, CNAME voor een andere naam en MX voor de mailserver. Een opzoekvraag gaat meestal over UDP op poort 53, steeds vaker versleuteld (DNS over HTTPS).", "DNS holds different kinds of entries (records): A for an IPv4 address, AAAA for an IPv6 address, CNAME for another name and MX for the mail server. A lookup usually goes over UDP on port 53, increasingly encrypted (DNS over HTTPS)."]
    },
    {
      kop: ["De opzoekserver doet het werk", "The lookup server does the work"],
      tekst: ["Je computer zoekt het niet zelf uit. Hij vraagt het aan een opzoekserver, meestal van je provider. Die kent het antwoord vaak al, omdat iemand anders het net vroeg. Zo niet, dan gaat hij het uitzoeken. Het is als vragen aan iemand bij de balie: die weet de meeste antwoorden uit het hoofd, en belt alleen rond als het iets bijzonders is. Jij krijgt aan het eind gewoon één nummer terug.", "Your computer does not work it out itself. It asks a lookup server, usually your provider’s. That server often already knows the answer, because someone else just asked. If not, it goes and finds out. It is like asking someone at a front desk: they know most answers by heart, and only phone around when it is something unusual. In the end you simply get one number back."],
      bouwer: ["De opzoekserver heet een resolver. Je kunt ook een andere kiezen, zoals 1.1.1.1 van Cloudflare of 9.9.9.9 van Quad9. Wie de resolver beheert, ziet wel welke sites je opzoekt; daarom maakt die keuze uit voor je privacy.", "The lookup server is called a resolver. You can also choose another one, such as Cloudflare’s 1.1.1.1 or Quad9’s 9.9.9.9. Whoever runs the resolver does see which sites you look up; that is why the choice matters for your privacy."],
      maker: ["Een resolver die alles zelf uitzoekt heet recursief. Hij begint bij een van de dertien namen van wortelservers (a tot en met m), die met anycast op meer dan duizend plekken tegelijk staan. Zo vraagt hij stap voor stap door tot het antwoord.", "A resolver that works everything out itself is called recursive. It starts at one of the thirteen root server names (a to m), which with anycast stand in more than a thousand places at once. That way it asks on step by step until the answer."]
    },
    {
      kop: ["Stap voor stap van rechts naar links", "Step by step from right to left"],
      tekst: ["De opzoekserver vraagt eerst een wortelserver: wie weet iets over .nl? Die wijst de servers van .nl aan. Die weten wie schakel.nl beheert. En die server van het domein geeft het nummer zelf. Zo vraag je op straat ook de weg: eerst naar de goede stad, dan naar de wijk, en pas in de straat zelf weet iemand het huisnummer. Niemand hoeft dus de hele wereld uit het hoofd te kennen.", "The lookup server first asks a root server: who knows about .nl? That one points to the .nl servers. Those know who manages schakel.nl. And that domain server gives the number itself. That is also how you ask the way: first to the right town, then to the district, and only in the street itself does someone know the house number. So nobody has to know the whole world by heart."],
      bouwer: ["Elke server geeft dus alleen een verwijzing, tot de laatste die het echte antwoord heeft. De servers van .nl worden beheerd door SIDN in Arnhem. Het hele zoeken duurt zelden langer dan een tiende seconde.", "So each server only gives a pointer, until the last one that has the real answer. The .nl servers are run by SIDN in Arnhem. The whole search rarely takes longer than a tenth of a second."],
      maker: ["De server met het echte antwoord heet gezaghebbend (authoritative). Met DNSSEC tekent elk niveau het niveau eronder, zodat de opzoekserver kan nagaan dat niemand onderweg een vals adres heeft ingevoegd.", "The server with the real answer is called authoritative. With DNSSEC each level signs the level below, so the lookup server can check that nobody slipped in a false address on the way."]
    },
    {
      kop: ["Onthouden voor even", "Remembering for a while"],
      tekst: ["Bij elk antwoord staat hoe lang je het mag onthouden, bijvoorbeeld een uur. Dat heet de TTL (time to live). Zolang hoeft niemand het opnieuw te vragen. Je browser, je computer en de opzoekserver onthouden het allemaal, en daarom gaat de tweede keer meteen. Zonder dat onthouden zouden die servers bij elke klik van elk mens opnieuw antwoord moeten geven. Dat konden ze nooit bijhouden.", "Every answer says how long you may remember it, for example an hour. This is called the TTL (time to live). For that long nobody needs to ask again. Your browser, your computer and the lookup server all remember it, and that is why the second time is instant. Without that remembering, those servers would have to answer again for every click of every person. They could never keep up."],
      bouwer: ["Een korte TTL betekent vaker vragen, een lange betekent dat een oud antwoord langer blijft hangen. Verhuist een website naar een andere server, dan duurt het dus tot de TTL voorbij is voordat iedereen het nieuwe adres gebruikt. Beheerders zetten de TTL daarom vóór een verhuizing even laag.", "A short TTL means asking more often, a long one means an old answer lingers longer. If a website moves to another server, it therefore takes until the TTL has passed before everyone uses the new address. That is why administrators set the TTL low for a while before a move."],
      maker: ["Ook een antwoord als ‘die naam bestaat niet’ wordt onthouden. Vraag je een nieuwe naam op vlak voordat hij bestaat, dan kan je opzoekserver nog een tijd zeggen dat hij er niet is. Hoelang dat duurt, bepaalt de beheerder van het domein. Vraag je twee keer achter elkaar met dig, dan zie je de TTL aftellen.", "An answer such as ‘that name does not exist’ is remembered too. If you ask for a new name just before it exists, your lookup server may keep saying for a while that it is not there. How long that lasts is up to the manager of the domain. If you ask twice in a row with dig, you see the TTL counting down."]
    },
    {
      kop: ["Een voorbeeld: de eerste keer en de tweede keer", "An example: the first time and the second time"],
      tekst: ["De eerste keer dat iemand in jouw wijk schakel.nl opzoekt, vraagt de opzoekserver drie servers af: de wortel, .nl en schakel.nl. Dat kost misschien 80 milliseconden. Daarna kent hij het antwoord, en krijgt de volgende in een paar milliseconden antwoord. Het verschil merk je bijna niet, maar bij miljoenen bezoekers scheelt het enorm veel werk.", "The first time someone in your area looks up schakel.nl, the lookup server asks three servers: the root, .nl and schakel.nl. That takes maybe 80 milliseconds. After that it knows the answer, and the next person gets an answer in a few milliseconds. You hardly notice the difference, but with millions of visitors it saves an enormous amount of work."],
      bouwer: ["Werkt het internet wel, maar opent geen enkele site met een naam, dan is vaak het opzoeken stuk. Een ping naar een vast nummer, zoals 1.1.1.1, krijgt dan nog wel antwoord. Zo kun je zelf zien of het aan DNS ligt.", "If the internet works, but no site opens by name, the lookup is often broken. A ping to a fixed number, such as 1.1.1.1, then still gets an answer. That way you can see for yourself whether DNS is to blame."],
      maker: ["Met het commando nslookup schakel.nl of dig schakel.nl zie je het antwoord en de TTL zelf. Grote storingen gingen vaak over DNS: in 2021 was Facebook uren onbereikbaar doordat de eigen DNS-servers van het internet verdwenen.", "With the command nslookup schakel.nl or dig schakel.nl you see the answer and the TTL yourself. Big outages were often about DNS: in 2021 Facebook was unreachable for hours because its own DNS servers disappeared from the internet."]
    },
    {
      kop: ["Een vals antwoord", "A false answer"],
      tekst: ["Een opzoekserver gelooft wat hij terughoort. Wie snel genoeg een vals antwoord stuurt, kan hem laten denken dat de site van je bank op een ander nummer woont. De opzoekserver onthoudt dat dan voor iedereen die het vraagt, tot de tijd om is. Zo kun je op een namaaksite komen terwijl je het goede adres typte. Controleer dus bij twijfel ook het slotje.", "A lookup server believes what it hears back. Whoever sends a false answer fast enough can make it think that your bank’s site lives at another number. The lookup server then remembers that for everyone who asks, until the time is up. That way you can land on a fake site even though you typed the right address. So if in doubt, check the padlock too."],
      bouwer: ["Daar zijn twee verdedigingen tegen. De opzoekserver vraagt met een willekeurig volgnummer, zodat een vals antwoord moeilijk te raden is. En steeds meer domeinen zetten een handtekening onder hun antwoorden. De opzoekserver kan dan nakijken of het antwoord echt van de beheerder komt. Het slotje van de site helpt ook: een namaaksite heeft het goede bewijs niet.", "There are two defences against that. The lookup server asks with a random sequence number, so a false answer is hard to guess. And more and more domains sign their answers. The lookup server can then check whether the answer really comes from the owner. The site’s padlock helps too: a fake site lacks the right proof."],
      maker: ["Dit heet DNS-cachevergiftiging; in 2008 liet Dan Kaminsky zien hoe het grootschalig kon. Tegenmaatregelen: willekeurige query-ID’s en bronpoorten, en DNSSEC (DNS Security Extensions), waarbij elke zone zijn antwoorden ondertekent en de ouderzone de sleutel bevestigt, tot aan de wortel. Nederland heeft een van de hoogste aandelen ondertekende domeinen ter wereld.", "This is called DNS cache poisoning; in 2008 Dan Kaminsky showed how it could be done at scale. Countermeasures: random query IDs and source ports, and DNSSEC (DNS Security Extensions), where every zone signs its answers and the parent zone vouches for the key, all the way to the root. The Netherlands has one of the highest shares of signed domains in the world."]
    },
    {
      kop: ["Wie je vraag ziet", "Who sees your question"],
      tekst: ["Een gewone opzoekvraag gaat open over de lijn. Je provider, of wie er op een openbaar wifinetwerk meekijkt, ziet dus welke namen je opzoekt, ook als de site zelf een slotje heeft. Aan een lijstje namen zie je al veel: een ziekenhuis, een webwinkel, een datingsite. De inhoud van je bezoek is dus dicht, maar het adres op de envelop staat er nog gewoon op.", "An ordinary lookup question goes over the line in the open. So your provider, or whoever is watching on a public wifi network, sees which names you look up, even when the site itself has a padlock. A list of names already reveals a lot: a hospital, a web shop, a dating site. So the content of your visit is sealed, but the address on the envelope is still there to read."],
      bouwer: ["Daarom kunnen browsers en telefoons de opzoekvraag nu ook versleuteld stellen, net als een webpagina met slotje. Dan ziet alleen de gekozen opzoekdienst je vragen. Dat verschuift het vertrouwen: je provider ziet minder, maar die ene dienst ziet alles. Kies dus een dienst die je vertrouwt.", "That is why browsers and phones can now also ask the lookup question encrypted, just like a web page with a padlock. Then only the chosen lookup service sees your questions. That shifts the trust: your provider sees less, but that one service sees everything. So choose a service you trust."],
      maker: ["Varianten zijn DoH (DNS over HTTPS, poort 443, niet te onderscheiden van webverkeer) en DoT (DNS over TLS, eigen poort 853). Firefox en Chrome bieden DoH aan; Android heeft Privé-DNS met DoT. De naam van de site lekt nog via het veld SNI (Server Name Indication) in de TLS-begroeting, tenzij Encrypted Client Hello dat ook versleutelt.", "Variants are DoH (DNS over HTTPS, port 443, indistinguishable from web traffic) and DoT (DNS over TLS, its own port 853). Firefox and Chrome offer DoH; Android has Private DNS with DoT. The site’s name still leaks through the SNI field (Server Name Indication) in the TLS greeting, unless Encrypted Client Hello encrypts that too."]
    }
  ],
  proef: {
    w: "dnsweg",
    kop: ["Proefje: een naam opzoeken", "Try it: looking up a name"],
    tekst: ["Zet de stappen in de goede volgorde, van je browser tot het antwoord.", "Put the steps in the right order, from your browser to the answer."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom is DNS nodig?", "Why is DNS needed?"],
      opts: [
        ["Pakketjes hebben een nummer nodig, mensen onthouden namen", "Packets need a number, people remember names"],
        ["Zonder DNS zou elke website Engels moeten zijn", "Without DNS every website would have to be English"],
        ["DNS maakt pagina’s kleiner voor het versturen", "DNS makes pages smaller for sending"],
        ["DNS houdt virussen buiten je computer", "DNS keeps viruses out of your computer"]
      ],
      a: 0,
      why: ["DNS zet een naam om in een IP-adres.", "DNS turns a name into an IP address."]
    },
    {
      q: ["Waarom gaat het opzoeken de tweede keer veel sneller?", "Why is the lookup much faster the second time?"],
      opts: [
        ["Het antwoord wordt een tijdje onthouden", "The answer is remembered for a while"],
        ["De wortelserver staat dan dichterbij", "The root server is then closer by"],
        ["De website wordt dan kleiner gemaakt", "The website is then made smaller"],
        ["Je computer raadt het adres dan", "Your computer then guesses the address"]
      ],
      a: 0,
      why: ["Zolang de bewaartijd loopt, hoeft niemand het opnieuw te vragen.", "While the keeping time lasts, nobody needs to ask again."]
    },
    {
      q: ["Zet de servers in de volgorde waarin ze aan de beurt komen.", "Put the servers in the order in which they get their turn."],
      opts: [
        ["De opzoekserver van je provider", "Your provider’s lookup server"],
        ["Een wortelserver", "A root server"],
        ["De server van .nl", "The .nl server"],
        ["De server van schakel.nl", "The schakel.nl server"]
      ],
      why: ["Je computer vraagt de opzoekserver, en die gaat van rechts naar links in de naam: eerst de wortel, dan .nl, dan het domein.", "Your computer asks the lookup server, which goes from right to left in the name: first the root, then .nl, then the domain."],
      kind: "order"
    }
  ],
  kern: [
    ["DNS vertaalt de naam van een website naar het IP-adres van de server.", "DNS translates a website’s name into the IP address of the server."],
    ["Een opzoekserver zoekt het stap voor stap uit: wortelserver, de server van .nl, dan de server van het domein.", "A lookup server works it out step by step: root server, the .nl server, then the domain’s own server."],
    ["Het antwoord wordt een tijdje onthouden, zodat de volgende keer meteen goed gaat.", "The answer is remembered for a while, so the next time is instant."]
  ]
});
