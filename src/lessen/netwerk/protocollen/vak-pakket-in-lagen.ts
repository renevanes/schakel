import { les } from '../../les.ts';

export default les({
  slug: "net-vak-pakket-in-lagen",
  titel: ["Een pakketje in lagen", "A packet in layers"],
  doel: ["Ontdek hoe elk pakketje laag om laag verpakt zit, en wat elk kopje regelt.", "Discover how every packet is wrapped layer by layer, and what each header takes care of."],
  leer: ["Elke laag zet een eigen kopje voor het bericht: TCP het poortnummer, IP het adres van de computer, en wifi of de kabel het adres van het volgende apparaat.", "Every layer puts its own header in front of the message: TCP the port number, IP the address of the computer, and wifi or the cable the address of the next device."],
  kaarten: [
    {
      kop: ["Een envelop in een envelop", "An envelope in an envelope"],
      tekst: ["Een bericht gaat niet kaal over het internet. Je app geeft het aan de computer, die er een kopje voor zet met het nummer van de app. Daarna komt er een kopje met het adres van de computer waar het heen moet. Als laatste komt er een kopje voor het stukje kabel of wifi tot het volgende apparaat. Zo zit je bericht in een envelop in een envelop in een envelop.", "A message does not travel bare across the internet. Your app hands it to the computer, which puts a header in front with the number of the app. Then comes a header with the address of the computer it must go to. Last comes a header for the piece of cable or wifi to the next device. So your message sits in an envelope in an envelope in an envelope."],
      bouwer: ["Dit heet inpakken in lagen. Van binnen naar buiten: de gegevens van de app, het TCP-kopje met poortnummers, het IP-kopje met de IP-adressen en het wifi- of kabelkopje met de MAC-adressen. Aan de andere kant haalt elke laag zijn eigen kopje er weer af.", "This is called wrapping in layers (encapsulation). From inside to outside: the data of the app, the TCP header with port numbers, the IP header with the IP addresses and the wifi or cable header with the MAC addresses. On the other side every layer takes its own header off again."],
      maker: ["Het internetmodel heeft vier lagen: de verbinding (kabel of wifi), het internet (IP), het transport (TCP of UDP) en de toepassing (zoals HTTP). Een switch kijkt alleen naar de onderste laag, een router ook naar het IP-kopje. Zo hoeft geen enkel apparaat onderweg het bericht zelf te begrijpen.", "The internet model has four layers: the link (cable or wifi), the internet (IP), the transport (TCP or UDP) and the application (such as HTTP). A switch only looks at the bottom layer, a router also at the IP header. That way no device along the way needs to understand the message itself."]
    },
    {
      kop: ["Twee soorten adressen", "Two kinds of addresses"],
      tekst: ["Een pakketje heeft twee adressen tegelijk. Het IP-adres zegt waar het uiteindelijk heen moet, en dat blijft de hele reis hetzelfde. Het adres in het buitenste kopje zegt alleen wie het volgende apparaat is. Bij elke router gaat dat buitenste kopje eraf en komt er een nieuw kopje op, voor het volgende stukje. Zo staat op een brief het adres van je oma, terwijl op de postzak alleen de volgende stad staat.", "A packet has two addresses at once. The IP address says where it must finally go, and that stays the same for the whole journey. The address in the outer header only says who the next device is. At every router that outer header comes off and a new header goes on, for the next stretch. In the same way, a letter carries your grandmother’s address, while the mailbag only shows the next town."],
      bouwer: ["Het adres in het buitenste kopje heet het MAC-adres: een vast nummer van 48 bits in elke netwerkchip, zoals 3c:22:fb:01:9a:4e. Het IP-adres zegt waar het heen moet, het MAC-adres alleen wie de volgende stap is. Je computer vindt het MAC-adres van de router met een korte vraag aan iedereen in huis.", "The address in the outer header is called the MAC address: a fixed 48-bit number in every network chip, such as 3c:22:fb:01:9a:4e. The IP address says where it must go, the MAC address only who the next step is. Your computer finds the router’s MAC address with a short question to everyone in the house."],
      maker: ["Die vraag aan iedereen heet ARP: wie heeft 192.168.1.1? De router antwoordt met zijn MAC-adres, en je computer onthoudt dat een paar minuten. Bij elke router telt het IP-kopje ook één omlaag in een teller (TTL); staat die op 0, dan gooit de router het pakketje weg. Zo blijft een verdwaald pakketje nooit eeuwig rondgaan.", "That question to everyone is called ARP: who has 192.168.1.1? The router answers with its MAC address, and your computer remembers it for a few minutes. At every router the IP header also counts one down in a counter (TTL); when it reaches 0, the router throws the packet away. That way a lost packet never goes round forever."]
    },
    {
      kop: ["Het nummer van de app", "The number of the app"],
      tekst: ["Op één computer draaien veel programma’s tegelijk: een browser, een spel, een chatprogramma. Het adres van de computer is voor allemaal hetzelfde. Daarom staat er in het binnenste kopje nog een nummer, dat zegt voor welk programma het bericht is. Een webpagina met een slotje gebruikt bijvoorbeeld altijd nummer 443. Het adres is dus het flatgebouw, en dit nummer is de deurbel.", "Many programs run on one computer at once: a browser, a game, a chat program. The address of the computer is the same for all of them. That is why the inner header has one more number, saying which program the message is for. A web page with a padlock always uses number 443, for example. So the address is the block of flats, and this number is the doorbell."],
      bouwer: ["Dat nummer heet de poort: een getal van 0 tot 65 535. De server luistert op een vaste poort, zoals 443 voor HTTPS. Jouw kant kiest zelf een willekeurige poort, zoals 52 113, zodat het antwoord bij het goede tabblad terechtkomt.", "That number is called the port: a number from 0 to 65,535. The server listens on a fixed port, such as 443 for HTTPS. Your side picks a random port itself, such as 52,113, so the answer ends up at the right tab."],
      maker: ["Een verbinding is uniek door vier getallen samen: jouw IP-adres en poort, en het IP-adres en de poort van de server. Er zijn twee soorten transport. TCP spreekt eerst af en zorgt dat alles aankomt. UDP stuurt gewoon, zonder afspraak en zonder opnieuw sturen; dat gebruiken bellen en spellen, waar te laat net zo erg is als kwijt.", "A connection is unique by four numbers together: your IP address and port, and the server’s IP address and port. There are two kinds of transport. TCP agrees first and makes sure everything arrives. UDP just sends, without agreeing and without sending again; calls and games use it, where too late is as bad as lost."]
    },
    {
      kop: ["Hoeveel past er in één pakketje?", "How much fits in one packet?"],
      tekst: ["Een pakketje mag niet te groot zijn: over een gewone kabel gaat hooguit 1500 bytes per keer. De kopjes tellen mee. Het IP-kopje is 20 bytes en het TCP-kopje ook 20. Dan blijft er 1460 bytes over voor je bericht. Een foto van 2 miljoen bytes gaat dus in zo’n 1400 pakketjes. Een kort berichtje van tien letters krijgt dezelfde kopjes mee, en bestaat dus voor het grootste deel uit verpakking.", "A packet must not be too big: over an ordinary cable at most 1500 bytes go at a time. The headers count too. The IP header is 20 bytes and the TCP header also 20. That leaves 1460 bytes for your message. A photo of 2 million bytes therefore goes in about 1400 packets. A short message of ten letters gets the same headers, so it consists mostly of packaging."],
      bouwer: ["De grootste maat heet de MTU: 1500 bytes bij Ethernet. Daarvan gaat 20 naar IP en 20 naar TCP, dus 1500 − 40 = 1460 bytes nuttige lading. Het kabelkopje van 14 bytes komt er nog omheen, maar telt niet mee in de MTU.", "The largest size is called the MTU: 1500 bytes on Ethernet. Of that, 20 goes to IP and 20 to TCP, so 1500 − 40 = 1460 bytes of useful load. The cable header of 14 bytes goes around it as well, but does not count in the MTU."],
      maker: ["De kopjes kosten dus 40 ÷ 1500, bijna 3 procent. Bij IPv6 is het IP-kopje 40 bytes, en bij een versleutelde tunnel komen er nog kopjes bij. Is een pakketje te groot voor een stukje onderweg, dan meldt een router dat terug, zodat de zender kleinere pakketjes maakt.", "So the headers cost 40 ÷ 1500, almost 3 percent. With IPv6 the IP header is 40 bytes, and an encrypted tunnel adds more headers. If a packet is too big for a stretch along the way, a router reports that back, so the sender makes smaller packets."]
    },
    {
      kop: ["Waarom lagen zo handig zijn", "Why layers are so handy"],
      tekst: ["Door de lagen kan elk stuk apart veranderen. Je laptop kan van wifi naar een kabel gaan, en je browser merkt er niets van. Een nieuw soort app kan gewoon over het bestaande internet. Elke laag doet één ding en vertrouwt erop dat de laag eronder zijn werk doet. Vergelijk het met de post: of de brief per fiets, trein of vliegtuig gaat, jij schrijft hem op dezelfde manier. De postbode hoeft ook niet te kunnen lezen wat erin staat.", "Thanks to the layers every part can change separately. Your laptop can switch from wifi to a cable, and your browser notices nothing. A new kind of app can just run over the existing internet. Every layer does one thing and trusts that the layer below does its job. Compare it with the post: whether the letter goes by bike, train or plane, you write it the same way. The postal worker does not need to be able to read it either."],
      bouwer: ["Dit is het idee van een protocolstapel: elke laag heeft een vaste afspraak (protocol) met dezelfde laag aan de andere kant, en gebruikt alleen de laag eronder. Daarom kon hetzelfde IP draaien over telefoonlijnen, glasvezel, wifi en 5G.", "This is the idea of a protocol stack: every layer has a fixed agreement (protocol) with the same layer on the other side, and only uses the layer below. That is why the same IP could run over phone lines, fibre, wifi and 5G."],
      maker: ["Het nadeel is dat elke laag zijn eigen kopje en zijn eigen controle toevoegt. Nieuwere afspraken voegen daarom soms lagen samen: QUIC, waar HTTP/3 op draait, doet het werk van TCP en de versleuteling in één laag bovenop UDP. Zo kost een nieuwe verbinding één heen-en-weer minder.", "The downside is that every layer adds its own header and its own check. Newer agreements therefore sometimes merge layers: QUIC, which HTTP/3 runs on, does the work of TCP and the encryption in one layer on top of UDP. That way a new connection costs one round trip less."]
    },
    {
      kop: ["Wie heeft dit adres?", "Who has this address?"],
      tekst: ["Je laptop wil iets naar de router sturen op 192.168.1.1. Maar op de kabel of de wifi heeft elk apparaat ook nog een eigen vast nummer, ingebakken in zijn netwerkchip. Je laptop weet dat nummer van de router nog niet. Dus roept hij in het netwerk: wie heeft 192.168.1.1? Vertel me je vaste nummer. De router antwoordt, en je laptop onthoudt dat een tijdje.", "Your laptop wants to send something to the router at 192.168.1.1. But on the cable or the wifi every device also has its own fixed number, baked into its network chip. Your laptop does not know the router’s number yet. So it calls out in the network: who has 192.168.1.1? Tell me your fixed number. The router answers, and your laptop remembers that for a while."],
      bouwer: ["De router antwoordt, en je laptop onthoudt het paar een tijdje. Iedereen hoort die vraag, en iedereen kan antwoorden. Daar zit een zwakke plek: een kwaadwillend apparaat kan roepen dat hij de router is. Dan gaat het verkeer via hem. Goede netwerken in bedrijven kijken daarom of de antwoorden kloppen.", "The router answers, and your laptop remembers the pair for a while. Everyone hears that question, and anyone can answer. That is a weak spot: a malicious device can claim to be the router. Then the traffic goes through it. Good company networks therefore check whether the answers are right."],
      maker: ["Dit is ARP (Address Resolution Protocol) voor IPv4; IPv6 gebruikt neighbor discovery. Het vaste nummer is het MAC-adres (media access control) van 48 bits. De ARP-cache bewaart koppelingen enkele minuten. ARP-spoofing wordt tegengegaan met dynamic ARP inspection op switches.", "This is ARP (Address Resolution Protocol) for IPv4; IPv6 uses neighbor discovery. The fixed number is the 48-bit MAC address (media access control). The ARP cache keeps pairs for a few minutes. ARP spoofing is countered with dynamic ARP inspection on switches."]
    }
  ],
  proef: {
    w: "lagen",
    kop: ["Proefje: pak een pakketje in", "Try it: wrap a packet"],
    tekst: ["Zet de stappen in de goede volgorde, van het bericht in je app tot de bits in de lucht.", "Put the steps in the right order, from the message in your app to the bits in the air."],
    opdracht: ["Pak het bericht in de goede volgorde in.", "Wrap the message in the right order."]
  },
  vragen: [
    {
      q: ["Welk adres blijft de hele reis van een pakketje hetzelfde?", "Which address stays the same for a packet’s whole journey?"],
      opts: [
        ["Het IP-adres van de computer waar het heen moet", "The IP address of the computer it must go to"],
        ["Het MAC-adres van de volgende router", "The MAC address of the next router"],
        ["Het adres van het wifi-kastje waar je mee praat", "The address of the wifi box you talk to"],
        ["Geen enkel adres, elke router schrijft alles opnieuw", "None, every router rewrites all of them"]
      ],
      a: 0,
      why: ["Het buitenste kopje verandert bij elke router, het IP-adres niet.", "The outer header changes at every router, the IP address does not."]
    },
    {
      q: ["Een kabel laat 1500 bytes per pakketje toe. Het IP- en het TCP-kopje zijn elk 20 bytes. Hoeveel bytes van je bericht passen erin?", "A cable allows 1500 bytes per packet. The IP and TCP headers are 20 bytes each. How many bytes of your message fit?"],
      opts: [
        ["1460", "1460"],
        ["1500", "1500"],
        ["1480", "1480"],
        ["1540", "1540"]
      ],
      a: 0,
      why: ["1500 − 20 − 20 = 1460.", "1500 − 20 − 20 = 1460."]
    },
    {
      q: ["Waarom staat er een poortnummer in het binnenste kopje?", "Why is there a port number in the inner header?"],
      opts: [
        ["Zodat het bericht bij het goede programma komt", "So the message reaches the right program"],
        ["Zodat de router weet welk land het is", "So the router knows which country it is"],
        ["Om het bericht te versleutelen", "To encrypt the message"],
        ["Omdat het IP-adres te kort is", "Because the IP address is too short"]
      ],
      a: 0,
      why: ["Alle programma’s op één computer delen hetzelfde IP-adres.", "All programs on one computer share the same IP address."]
    },
    {
      q: ["Je laptop gaat van wifi naar een kabel. Waarom merkt je browser daar niets van?", "Your laptop switches from wifi to a cable. Why does your browser notice nothing?"],
      opts: [
        ["Alleen de onderste laag verandert", "Only the bottom layer changes"],
        ["De browser gebruikt geen internet", "The browser does not use the internet"],
        ["Wifi en kabel zijn precies hetzelfde", "Wifi and cable are exactly the same"],
        ["De browser start opnieuw op", "The browser restarts"]
      ],
      a: 0,
      why: ["Elke laag gebruikt alleen de laag eronder, dus een andere onderste laag maakt bovenin niets uit.", "Every layer only uses the layer below, so a different bottom layer makes no difference at the top."]
    }
  ],
  kern: [
    ["Elke laag zet een eigen kopje voor het bericht: poortnummer, IP-adres en het adres van het volgende apparaat.", "Every layer puts its own header in front of the message: port number, IP address and the address of the next device."],
    ["Het IP-adres blijft de hele reis gelijk, het buitenste kopje verandert bij elke router.", "The IP address stays the same for the whole journey, the outer header changes at every router."],
    ["Door de lagen kan elk stuk apart veranderen, zoals van wifi naar een kabel.", "Thanks to the layers every part can change separately, such as from wifi to a cable."]
  ]
});
