import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-computers-gaan-praten",
  titel: ["Computers gaan praten", "Computers start talking"],
  doel: ["Ontdek hoe computers met elkaar gingen praten, waarom een bericht in pakketjes reist en hoe daar het web uit groeide.", "Discover how computers started talking to each other, why a message travels in packets and how the web grew out of that."],
  leer: ["Een bericht over het internet wordt in kleine pakketjes geknipt. Elk pakketje heeft een adres en een nummer, zoekt zelf zijn weg en wordt aan de andere kant weer op volgorde gelegd. Daarbovenop bouwde Tim Berners-Lee in 1989 het web: pagina’s met links.", "A message over the internet is cut into small packets. Every packet has an address and a number, finds its own way and is put back in order at the other end. On top of that Tim Berners-Lee built the web in 1989: pages with links."],
  kaarten: [
    {
      kop: ["Een netwerk zonder midden", "A network without a middle"],
      tekst: ["In 1969 werden in Amerika vier computers op verschillende universiteiten met elkaar verbonden: het ARPANET. Het idee was een netwerk zonder midden. Als één verbinding stukgaat, zoeken de berichten een andere weg. Bij een telefoonlijn was dat anders: brak de draad, dan was het gesprek weg. Het eerste bericht had LOGIN moeten zijn, maar na de L en de O liep de computer vast. Lo is dus het eerste woord dat ooit over het net ging.", "In 1969 four computers at different universities in America were connected to each other: the ARPANET. The idea was a network without a middle. If one connection breaks, the messages find another way. With a telephone line it was different: if the wire broke, the call was gone. The first message should have been LOGIN, but after the L and the O the computer crashed. So lo is the first word that ever crossed the net."],
      bouwer: ["Tussen de computers stonden kleine computers die alleen berichten doorgaven, een soort wisselposten. Elke wisselpost keek naar het adres op een bericht en stuurde het naar de buur die er het dichtst bij lag.", "Between the computers stood small computers that only passed messages on, a kind of switching post. Every switching post looked at the address on a message and sent it to the neighbour that was closest to it."],
      maker: ["Die wisselposten heten nu routers. Ze houden een tabel bij met welke kant ze op moeten voor welk adres, en passen die aan als een verbinding wegvalt. Zo vindt een pakketje zijn weg zonder dat één computer het hele netwerk hoeft te kennen.", "Those switching posts are now called routers. They keep a table of which way to go for which address, and update it when a connection drops out. That way a packet finds its way without one computer having to know the whole network."]
    },
    {
      kop: ["Geknipt in pakketjes", "Cut into packets"],
      tekst: ["Een lang bericht wordt in kleine stukjes geknipt: pakketjes. Op elk pakketje staat het adres van de ontvanger en een volgnummer. De pakketjes kunnen elk een andere weg nemen en in een andere volgorde aankomen. De ontvanger legt ze weer op nummer. Is er eentje kwijt, dan vraagt hij alleen die opnieuw. Zo kunnen duizenden berichten dezelfde kabel delen zonder op elkaar te wachten.", "A long message is cut into small pieces: packets. Every packet carries the address of the receiver and a sequence number. The packets can each take a different way and arrive in a different order. The receiver puts them back in order by number. If one is missing, it only asks for that one again. That way thousands of messages can share the same cable without waiting for each other."],
      bouwer: ["Ontbreekt er een pakketje, dan vraagt de ontvanger het opnieuw aan. Zo komt een bericht altijd heel aan, ook als er onderweg iets kwijtraakt. Een pakketje is meestal hooguit 1500 bytes groot.", "If a packet is missing, the receiver asks for it again. That way a message always arrives whole, even if something gets lost on the way. A packet is usually at most 1500 bytes."],
      maker: ["In 1974 beschreven Vint Cerf en Bob Kahn de afspraken die dit regelen: TCP voor het op volgorde leggen en opnieuw vragen, en IP voor het adres en de weg. Die twee afspraken samen, TCP/IP, gebruikt het internet nog steeds.", "In 1974 Vint Cerf and Bob Kahn described the agreements that arrange this: TCP for putting things in order and asking again, and IP for the address and the way. Those two agreements together, TCP/IP, are still used by the internet."]
    },
    {
      kop: ["Het eerste mailtje", "The first e-mail"],
      tekst: ["In 1971 stuurde Ray Tomlinson een bericht van de ene computer naar de andere, met een apenstaartje tussen de naam en de computer. Dat werd e-mail. Het apenstaartje staat nog steeds in elk mailadres. Hij koos dat teken omdat het in geen enkele naam voorkwam. Wat er in dat eerste mailtje stond, wist hij later niet meer: waarschijnlijk gewoon een rij toetsen achter elkaar. Niemand had hem erom gevraagd; het leek hem gewoon handig.", "In 1971 Ray Tomlinson sent a message from one computer to another, with an at sign between the name and the computer. That became e-mail. The at sign is still in every email address. He chose that sign because it occurred in no name at all. He later no longer knew what that first email said: probably just a row of keys. Nobody had asked him for it; it simply seemed handy to him."],
      bouwer: ["Voor het apenstaartje staat wie het bericht moet krijgen, en erachter op welke computer die persoon post ontvangt. Een mailbericht reist ook als pakketjes, net als een webpagina of een filmpje.", "Before the at sign is who must get the message, and after it on which computer that person receives post. An email message also travels as packets, just like a web page or a video."],
      maker: ["Mail gaat van postkantoor naar postkantoor: je eigen mailcomputer geeft het bericht door aan die van de ontvanger, die het bewaart tot hij het ophaalt. Daarom komt mail ook aan als de ontvanger zijn computer uit heeft staan.", "Mail goes from post office to post office: your own mail computer passes the message to the receiver’s, which keeps it until they fetch it. That is why mail also arrives when the receiver has their computer switched off."]
    },
    {
      kop: ["Het internet komt naar Amsterdam", "The internet comes to Amsterdam"],
      tekst: ["Lang waren de netwerken in Europa los van die in Amerika. In 1988 kreeg het Centrum Wiskunde & Informatica in Amsterdam als een van de eersten in Europa een vaste verbinding met het Amerikaanse internet. Vanuit Amsterdam groeide het net verder over Europa. Nog steeds is het daar een van de drukste kruispunten van internet ter wereld. Nieuwe kabels komen er nog elk jaar bij.", "For a long time the networks in Europe were separate from those in America. In 1988 the Centre for Mathematics and Computer Science in Amsterdam was among the first in Europe to get a permanent connection to the American internet. From Amsterdam the net grew further across Europe. It is still one of the busiest internet junctions in the world. New cables are still added every year."],
      bouwer: ["Het Centrum Wiskunde & Informatica is hetzelfde Mathematisch Centrum dat in 1952 de ARRA bouwde. Amsterdam is nog steeds een van de grootste kruispunten van het internet, waar netwerken van veel landen aan elkaar zitten.", "The Centre for Mathematics and Computer Science is the same Mathematical Centre that built the ARRA in 1952. Amsterdam is still one of the largest junctions of the internet, where networks of many countries are joined together."],
      maker: ["Op zo’n kruispunt zetten netwerken hun routers naast elkaar in één gebouw en verbinden ze met korte kabels. Pakketjes tussen twee Nederlandse netwerken hoeven dan niet eerst naar het buitenland en terug.", "At such a junction networks place their routers side by side in one building and connect them with short cables. Packets between two Dutch networks then do not have to go abroad and back first."]
    },
    {
      kop: ["Pagina’s met links", "Pages with links"],
      tekst: ["In 1989 bedacht Tim Berners-Lee bij het onderzoekslab CERN in Zwitserland het web: pagina’s die naar elkaar wijzen met links. Elke pagina kreeg een eigen adres, en een programma om pagina’s te bekijken, een browser, haalde ze op. Hij gaf het idee gratis weg. Daardoor kon iedereen meedoen, en binnen tien jaar stonden er miljoenen pagina’s op.", "In 1989 Tim Berners-Lee came up with the web at the research lab CERN in Switzerland: pages that point to each other with links. Every page got its own address, and a program for viewing pages, a browser, fetched them. He gave the idea away for free. That meant everyone could join in, and within ten years there were millions of pages."],
      bouwer: ["Het adres van een pagina heet een URL, zoals een straat en huisnummer voor een pagina. De pagina zelf is geschreven in HTML: gewone tekst met labeltjes erin die zeggen wat een kop is, wat een link is en waar een plaatje staat.", "The address of a page is called a URL, like a street and house number for a page. The page itself is written in HTML: ordinary text with little labels in it that say what a heading is, what a link is and where a picture goes."],
      maker: ["De browser vraagt de pagina op met de afspraak HTTP: een kort tekstbericht met wat je wilt hebben, waarop de computer aan de andere kant de pagina terugstuurt. Al die tekst reist weer als pakketjes over TCP/IP.", "The browser requests the page with the HTTP agreement: a short text message saying what you want, to which the computer at the other end sends the page back. All that text travels as packets over TCP/IP again."]
    },
    {
      kop: ["Hoe een bericht nu reist", "How a message travels now"],
      tekst: ["Een bericht van jouw telefoon gaat via wifi naar een kastje in huis, dan via kabels door de straat, en soms door een glasvezelkabel op de bodem van de zee. Een pakketje is in een paar tiende van een seconde aan de andere kant van de wereld. In 1969 was het idee hetzelfde: in stukjes knippen, en elk stukje zelf de weg laten zoeken. Alleen zijn het nu miljarden apparaten in plaats van vier.", "A message from your phone goes over wifi to a box at home, then through cables in the street, and sometimes through a fibre-optic cable on the bottom of the sea. A packet reaches the other side of the world in a few tenths of a second. In 1969 the idea was the same: cut it into pieces, and let each piece find its own way. Only now there are billions of devices instead of four."],
      bouwer: ["In een glasvezel reizen de bits als lichtflitsjes door een draad van glas, dunner dan een haar. Door één vezel kunnen tegelijk vele kleuren licht, en elke kleur draagt zijn eigen stroom bits.", "In a glass fibre the bits travel as tiny flashes of light through a thread of glass, thinner than a hair. Many colours of light can go through one fibre at the same time, and every colour carries its own stream of bits."],
      maker: ["Licht in glas gaat ongeveer twee derde van zijn snelheid in lucht. Van Amsterdam naar New York en terug is dan al zo’n zestig duizendste van een seconde. Snellere chips helpen daar niet: de afstand bepaalt hoe lang je wacht.", "Light in glass travels at about two thirds of its speed in air. From Amsterdam to New York and back is then already some sixty thousandths of a second. Faster chips do not help there: the distance decides how long you wait."]
    },
    {
      kop: ["Eén taal voor alle netwerken", "One language for all networks"],
      tekst: ["In de jaren zeventig ontstonden er veel netwerken, maar elk sprak zijn eigen taal. Twee Amerikanen, Vint Cerf en Bob Kahn, bedachten één afspraak waarmee alle netwerken met elkaar konden praten. Op 1 januari 1983 schakelde het hele ARPANET in één keer over op die afspraak. Die dag zien veel mensen als de verjaardag van het internet: een netwerk van netwerken.", "In the 1970s many networks appeared, but each spoke its own language. Two Americans, Vint Cerf and Bob Kahn, came up with one agreement with which all networks could talk to each other. On 1 January 1983 the whole ARPANET switched to that agreement in one go. Many people see that day as the birthday of the internet: a network of networks."],
      bouwer: ["Die afspraak heet TCP/IP. IP zorgt dat elk pakketje een adres heeft en van netwerk naar netwerk wordt doorgegeven. TCP zorgt dat alle pakketjes aankomen, in de goede volgorde, en vraagt opnieuw om wat zoek is. Cerf en Kahn beschreven het in 1974. Je telefoon gebruikt nog steeds dezelfde twee afspraken.", "That agreement is called TCP/IP. IP makes sure every packet has an address and is passed from network to network. TCP makes sure all packets arrive, in the right order, and asks again for what is missing. Cerf and Kahn described it in 1974. Your phone still uses the same two agreements."],
      maker: ["Cerf en Kahn publiceerden hun protocol voor het koppelen van pakketnetwerken in 1974; later splitste men het in TCP voor betrouwbaar transport en IP voor adressering en routering. Op de flag day van 1 januari 1983 werd NCP uitgeschakeld. IPv4 had 32-bit adressen; IPv6 met 128 bits werd in 1998 vastgelegd.", "Cerf and Kahn published their protocol for interconnecting packet networks in 1974; it was later split into TCP for reliable transport and IP for addressing and routing. On flag day, 1 January 1983, NCP was switched off. IPv4 had 32-bit addresses; IPv6 with 128 bits was specified in 1998."]
    }
  ],
  proef: {
    w: "pakketjes",
    kop: ["Leg de pakketjes op volgorde", "Put the packets in order"],
    tekst: ["Een bericht is in vier pakketjes geknipt en ze komen door elkaar binnen. Tik ze aan op volgorde van hun nummer. Mist er een, vraag hem dan opnieuw.", "A message was cut into four packets and they come in mixed up. Tap them in order of their number. If one is missing, ask for it again."],
    opdracht: ["Maak het bericht heel: alle vier pakketjes op volgorde.", "Make the message whole: all four packets in order."]
  },
  vragen: [
    {
      q: ["Waarom wordt een bericht over het internet in pakketjes geknipt?", "Why is a message over the internet cut into packets?"],
      opts: [
        ["Elk pakketje kan zijn eigen weg zoeken, en een kwijt pakketje kun je opnieuw vragen", "Every packet can find its own way, and a lost packet can be asked for again"],
        ["Zodat niemand het bericht kan lezen, want elk stukje alleen is onleesbaar", "So that nobody can read the message, because each piece alone makes no sense"],
        ["Omdat een kabel maar één letter tegelijk kan dragen, en een pakketje is één letter", "Because a cable can only carry one letter at a time, and a packet is one letter"],
        ["Zodat het bericht korter wordt", "So that the message gets shorter"]
      ],
      a: 0,
      why: ["Gaat er een verbinding stuk, dan nemen de volgende pakketjes een andere weg. De ontvanger legt ze op nummer en vraagt wat ontbreekt opnieuw.", "If a connection breaks, the next packets take another way. The receiver puts them in order by number and asks again for what is missing."]
    },
    {
      q: ["Waar is het volgnummer op een pakketje voor?", "What is the sequence number on a packet for?"],
      opts: [
        ["Om de pakketjes aan de andere kant weer op volgorde te leggen", "To put the packets back in order at the other end"],
        ["Om te tellen hoeveel geld het versturen van het bericht kost", "To count how much money sending the message costs"],
        ["Om de snelste kabel te kiezen voor elk pakketje", "To choose the fastest cable for each packet"],
        ["Om het bericht geheim te maken", "To make the message secret"]
      ],
      a: 0,
      why: ["Pakketjes kunnen in een andere volgorde aankomen dan ze vertrokken. Met het nummer weet de ontvanger waar elk stukje hoort en welk stukje mist.", "Packets can arrive in a different order than they left. With the number the receiver knows where every piece belongs and which piece is missing."]
    },
    {
      q: ["Wat voegde het web toe aan het internet?", "What did the web add to the internet?"],
      opts: [
        ["Pagina’s met een eigen adres die met links naar elkaar wijzen", "Pages with their own address that point to each other with links"],
        ["De eerste kabels tussen computers in verschillende landen", "The first cables between computers in different countries"],
        ["Het knippen van berichten in pakketjes met een volgnummer", "Cutting messages into packets with a sequence number"],
        ["E-mail met een apenstaartje in elk adres", "E-mail with an at sign in every address"]
      ],
      a: 0,
      why: ["Het internet bestond al, met pakketjes en e-mail. Het web uit 1989 legde daar pagina’s met links bovenop, en een browser om ze te bekijken.", "The internet already existed, with packets and e-mail. The web of 1989 put pages with links on top of it, and a browser to view them."]
    }
  ],
  kern: [
    ["Een bericht over het internet reist in pakketjes met een adres en een volgnummer.", "A message over the internet travels in packets with an address and a sequence number."],
    ["De ontvanger legt de pakketjes op nummer en vraagt een ontbrekend pakketje opnieuw.", "The receiver puts the packets in order by number and asks again for a missing packet."],
    ["Het web uit 1989 legde pagina’s met links bovenop het internet.", "The web of 1989 put pages with links on top of the internet."]
  ],
  gebouwd: {
    slug: "het-berichtje-over-de-draad",
    wat: ["Bij Het berichtje over de draad stuurde je bits één voor één over een draad, en zag je ze aan de andere kant weer naast elkaar staan. Zo begint elk netwerk: bits na elkaar over één verbinding.", "In The message over the wire you sent bits one by one over a wire, and saw them side by side again at the other end. That is how every network begins: bits one after another over one connection."]
  }
});
