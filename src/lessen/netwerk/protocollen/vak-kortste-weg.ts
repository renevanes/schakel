import { les } from '../../les.ts';

export default les({
  slug: "net-vak-kortste-weg",
  titel: ["Routers zoeken de kortste weg", "Routers find the shortest route"],
  doel: ["Reken zelf uit welke weg een pakketje langs de routers neemt, zoals routers dat samen doen.", "Work out yourself which route a packet takes past the routers, the way routers do it together."],
  leer: ["Routers vertellen elkaar welke verbindingen ze hebben en hoe snel die zijn; daaruit rekent elke router de snelste weg naar elk ander netwerk uit.", "Routers tell each other which links they have and how fast they are; from that every router works out the fastest route to every other network."],
  kaarten: [
    {
      kop: ["Een tabel met wegwijzers", "A table of signposts"],
      tekst: ["Een router kent niet de hele weg naar elk adres. Hij heeft een tabel met wegwijzers: voor dit blok adressen ga je naar die buurman. Komt er een pakketje binnen, dan zoekt hij het adres op en stuurt het één stap verder. De volgende router doet hetzelfde, tot het pakketje er is. Het lijkt op fietsen langs genummerde paaltjes: je hoeft alleen te weten welk paaltje hierna komt.", "A router does not know the whole route to every address. It has a table of signposts: for this block of addresses you go to that neighbour. When a packet comes in, it looks up the address and sends it one step further. The next router does the same, until the packet has arrived. It is like cycling along numbered posts: you only need to know which post comes next."],
      bouwer: ["Die tabel heet de routeringstabel. Elke regel heeft een blok adressen (zoals 10.2.0.0/16), de volgende router (next hop) en de kosten. Een regel 0.0.0.0/0 past bij alles: de standaardroute, bij jou thuis naar je internetprovider.", "That table is called the routing table. Every line has a block of addresses (such as 10.2.0.0/16), the next router (next hop) and the cost. A line 0.0.0.0/0 matches everything: the default route, at home to your internet provider."],
      maker: ["Grote routers op het internet hebben meer dan een miljoen regels en moeten per pakketje binnen nanoseconden de passende regel met het langste prefix vinden. Daarvoor gebruiken ze speciale chips (TCAM) die alle regels in één klokslag tegelijk vergelijken.", "Large routers on the internet have more than a million lines and must find the matching line with the longest prefix within nanoseconds per packet. For that they use special chips (TCAM) that compare all lines at once in one clock tick."]
    },
    {
      kop: ["Routers vertellen elkaar wat ze zien", "Routers tell each other what they see"],
      tekst: ["Hoe weet een router welke buurman de goede kant op is? Routers sturen elkaar steeds berichtjes: ik ben verbonden met die en die, en zo snel gaat dat. Elke router stuurt die berichtjes door. Na een tijdje heeft elke router een kaart van het hele netwerk. Zo gaat nieuws in een dorp ook rond: iedereen vertelt het door, en aan het eind van de dag weet het hele dorp dat de brug dicht is.", "How does a router know which neighbour is the right way? Routers keep sending each other messages: I am connected to this one and that one, and this is how fast it goes. Every router passes those messages on. After a while every router has a map of the whole network. News travels around a village the same way: everyone passes it on, and by the end of the day the whole village knows that the bridge is closed."],
      bouwer: ["Zo’n afspraak heet een routeringsprotocol. Bij OSPF stuurt elke router zijn eigen verbindingen met hun kosten naar iedereen in het netwerk. Uit die kaart rekent elke router zelf de beste wegen uit. De kosten zijn vaak gebaseerd op hoe snel een verbinding is.", "Such an agreement is called a routing protocol. With OSPF every router sends its own links with their costs to everyone in the network. From that map every router works out the best routes itself. The costs are often based on how fast a link is."],
      maker: ["OSPF is een link-state-protocol: iedereen heeft dezelfde kaart en rekent met hetzelfde recept, dus iedereen komt op dezelfde wegen uit en er ontstaan geen rondjes. Tussen de netwerken van verschillende bedrijven gebruikt het internet BGP, waar niet de snelste weg wint maar de afspraken tussen bedrijven.", "OSPF is a link-state protocol: everyone has the same map and calculates with the same recipe, so everyone arrives at the same routes and no loops appear. Between the networks of different companies the internet uses BGP, where not the fastest route wins but the agreements between companies."]
    },
    {
      kop: ["Het recept voor de kortste weg", "The recipe for the shortest route"],
      tekst: ["Met de kaart zoekt de router de kortste weg zo. Begin bij jezelf, met afstand 0. Kijk naar al je buren en schrijf op hoe ver ze zijn. Kies dan de dichtstbijzijnde die je nog niet hebt afgemaakt, en kijk of je via die router sneller bij zijn buren komt. Herhaal dat tot je iedereen hebt gehad. Een navigatiesysteem in de auto werkt bijna net zo, maar dan met kruispunten en minuten.", "With the map the router finds the shortest route like this. Start with yourself, at distance 0. Look at all your neighbours and write down how far they are. Then pick the nearest one you have not finished yet, and check whether you reach its neighbours faster through that router. Repeat until you have had everyone. A car navigation system works in almost the same way, but with junctions and minutes."],
      bouwer: ["Dit is het algoritme van Dijkstra uit 1956. In het proefje: van A naar B kost rechtstreeks 4, maar via C kost het 1 + 2 = 3. Daarom past de router de afstand van B aan naar 3 en onthoudt hij: naar B ga je via C.", "This is Dijkstra’s algorithm from 1956. In the experiment: from A to B costs 4 directly, but via C it costs 1 + 2 = 3. That is why the router changes the distance of B to 3 and remembers: to B you go via C."],
      maker: ["Met een slimme lijst (een prioriteitswachtrij) kost Dijkstra ongeveer (V + E) · log V stappen, voor V routers en E verbindingen. Het werkt alleen als geen enkele verbinding negatieve kosten heeft. Het resultaat is een boom vanaf de router zelf, en daaruit volgt de routeringstabel.", "With a clever list (a priority queue) Dijkstra takes about (V + E) · log V steps, for V routers and E links. It only works if no link has negative cost. The result is a tree from the router itself, and the routing table follows from it."]
    },
    {
      kop: ["Als er een kabel breekt", "When a cable breaks"],
      tekst: ["Breekt er ergens een kabel, dan merken de twee routers aan de uiteinden dat binnen een paar seconden. Ze vertellen het aan iedereen. Elke router rekent opnieuw en kiest een andere weg. Een paar tellen later lopen de pakketjes om. Zo blijft het internet werken, ook als er elke dag ergens iets kapotgaat. Je merkt er hooguit een korte hapering van in een gesprek.", "If a cable breaks somewhere, the two routers at the ends notice within a few seconds. They tell everyone. Every router recalculates and picks another route. A few seconds later the packets take the detour. That is how the internet keeps working, even though something breaks somewhere every day. At most you notice a brief stutter in a call."],
      bouwer: ["De routers sturen elkaar elke paar seconden een groetje (hello). Blijft dat een paar keer uit, dan geldt de verbinding als kapot. De tijd tot alle routers weer dezelfde kaart hebben heet de convergentietijd.", "The routers send each other a greeting (hello) every few seconds. If it fails to arrive a few times, the link counts as broken. The time until all routers have the same map again is called the convergence time."],
      maker: ["Snelle netwerken rekenen vooraf al een reserveweg uit, zodat een router binnen 50 milliseconden kan omschakelen, nog voordat de nieuwe kaart rond is. Tijdens het omrekenen kunnen er kort rondjes ontstaan; de teller in het IP-kopje (TTL) zorgt dat zulke pakketjes niet eeuwig rondgaan.", "Fast networks already work out a backup route in advance, so a router can switch over within 50 milliseconds, even before the new map has spread. While recalculating, loops can briefly appear; the counter in the IP header (TTL) makes sure such packets do not go round forever."]
    },
    {
      kop: ["Dezelfde kosten, twee wegen", "The same cost, two routes"],
      tekst: ["Soms zijn twee wegen precies even kort. Dan hoeft de router niet te kiezen: hij verdeelt het werk over allebei. Elk gesprek blijft wel op één weg, zodat de pakketjes niet door elkaar aankomen. Zo gebruikt een datacenter al zijn kabels tegelijk. Het is als twee kassa’s in een winkel: iedereen kiest er één en blijft in die rij, en samen gaat het twee keer zo vlot. Valt een van de twee weg, dan neemt de andere het over.", "Sometimes two routes are exactly as short. Then the router does not have to choose: it spreads the work over both. Each conversation does stay on one route, so the packets do not arrive jumbled. That way a data centre uses all its cables at once. It is like two tills in a shop: everyone picks one and stays in that queue, and together it goes twice as fast. If one of the two drops out, the other takes over."],
      bouwer: ["Dit heet verdelen over gelijke wegen (ECMP). De router kiest de weg met een hashfunctie (vingerafdruk) van de adressen en poorten van een verbinding: dezelfde verbinding geeft altijd dezelfde uitkomst, dus dezelfde weg.", "This is called spreading over equal routes (ECMP). The router picks the route with a hash function (fingerprint) of the addresses and ports of a connection: the same connection always gives the same result, so the same route."],
      maker: ["In een datacenter met een spine-leaf-opbouw is elke switch onderaan met elke switch bovenaan verbonden. Tussen twee servers zijn dan bijvoorbeeld 8 even korte wegen, en ECMP verdeelt de verbindingen erover. Valt er een weg weg, dan gaan alleen de verbindingen op die weg om.", "In a data centre with a spine-leaf layout every switch at the bottom is connected to every switch at the top. Between two servers there are then, for example, 8 equally short routes, and ECMP spreads the connections over them. If one route drops out, only the connections on that route take a detour."]
    },
    {
      kop: ["Tussen netwerken telt geld", "Between networks money counts"],
      tekst: ["Binnen één netwerk zoeken routers de kortste weg. Maar het internet bestaat uit tienduizenden netwerken van verschillende bedrijven. Tussen die netwerken telt niet alleen de afstand, maar ook geld en afspraken. Een provider stuurt verkeer liever over een gratis verbinding dan over een betaalde, ook als die iets langer is. Daarom reist een pakketje soms via een land waar je het niet verwacht.", "Within one network, routers look for the shortest way. But the internet consists of tens of thousands of networks of different companies. Between those networks it is not only distance that counts, but also money and agreements. A provider prefers to send traffic over a free link than over a paid one, even if it is a little longer. That is why a packet sometimes travels through a country you would not expect."],
      bouwer: ["Grote netwerken wisselen daarom verkeer uit op knooppunten, zoals de internetbeurs in Amsterdam. Daar sluiten honderden netwerken aan, en twee die veel verkeer met elkaar hebben, verbinden zich vaak gratis. Voor de rest betaalt een kleine provider een grotere om hem overal heen te brengen. Elk netwerk vertelt de buren welke adressen het kan bereiken.", "That is why big networks exchange traffic at hubs, such as the internet exchange in Amsterdam. Hundreds of networks connect there, and two that have a lot of traffic between them often connect for free. For the rest, a small provider pays a bigger one to take it everywhere. Every network tells its neighbours which addresses it can reach."],
      maker: ["Tussen autonome systemen (AS) draait BGP (Border Gateway Protocol). Het kiest een route op beleid: eerst local preference (klant boven peer boven transit), dan het kortste AS-pad. Peering is kosteloze uitwisseling, transit is betaald. AMS-IX is een van de grootste internet exchanges, met pieken van meer dan 10 Tbit/s.", "Between autonomous systems (AS) BGP (Border Gateway Protocol) runs. It chooses a route by policy: first local preference (customer over peer over transit), then the shortest AS path. Peering is free exchange, transit is paid. AMS-IX is one of the largest internet exchanges, with peaks of more than 10 Tbit/s."]
    }
  ],
  proef: {
    w: "kortsteweg",
    kop: ["Proefje: zoek de kortste weg", "Try it: find the shortest route"],
    tekst: ["Vijf routers met de tijd van elke verbinding in milliseconden. Reken uit hoe snel router A bij elke andere router kan komen.", "Five routers with the time of each link in milliseconds. Work out how fast router A can reach every other router."],
    opdracht: ["Vind de kortste weg naar alle vier de routers.", "Find the shortest route to all four routers."]
  },
  vragen: [
    {
      q: ["Van A naar B kost rechtstreeks 4. Van A naar C kost 1 en van C naar B kost 2. Hoe kort is de kortste weg naar B?", "From A to B costs 4 directly. From A to C costs 1 and from C to B costs 2. How short is the shortest route to B?"],
      opts: [
        ["3", "3"],
        ["4", "4"],
        ["7", "7"],
        ["2", "2"]
      ],
      a: 0,
      why: ["Via C: 1 + 2 = 3, en dat is minder dan 4.", "Via C: 1 + 2 = 3, which is less than 4."]
    },
    {
      q: ["Wat staat er in een regel van de routeringstabel?", "What is in a line of the routing table?"],
      opts: [
        ["Een blok adressen en de volgende router", "A block of addresses and the next router"],
        ["De hele weg tot aan het einde", "The whole route all the way to the end"],
        ["Het wachtwoord van de volgende router", "The password of the next router"],
        ["Wat er in het pakketje zit", "What is inside the packet"]
      ],
      a: 0,
      why: ["Een router stuurt een pakketje alleen één stap verder.", "A router only sends a packet one step further."]
    },
    {
      q: ["Er breekt een kabel tussen twee routers. Wat gebeurt er?", "A cable breaks between two routers. What happens?"],
      opts: [
        ["De routers vertellen het en rekenen een andere weg uit", "The routers tell each other and work out another route"],
        ["Het hele internet valt uit tot de kabel weer werkt", "The whole internet goes down until the cable works again"],
        ["De pakketjes wachten bij de kabel tot hij gemaakt is", "The packets wait at the cable until it is fixed"],
        ["Een mens kiest een nieuwe weg", "A person picks a new route"]
      ],
      a: 0,
      why: ["Elke router heeft een kaart en rekent zelf opnieuw.", "Every router has a map and recalculates itself."]
    },
    {
      q: ["Twee wegen zijn even kort. Waarom blijft één gesprek toch op één weg?", "Two routes are equally short. Why does one conversation still stay on one route?"],
      opts: [
        ["Zodat de pakketjes niet door elkaar aankomen", "So the packets do not arrive jumbled"],
        ["Omdat de tweede weg altijd verboden is", "Because the second route is always forbidden"],
        ["Omdat een router maar één weg kent", "Because a router only knows one route"],
        ["Zo hoeft maar één router te rekenen", "Then only one router has to do sums"]
      ],
      a: 0,
      why: ["Over twee wegen zou een later pakketje soms eerder aankomen.", "Over two routes a later packet would sometimes arrive earlier."]
    }
  ],
  kern: [
    ["Een router heeft een tabel met wegwijzers: voor dit blok adressen ga je naar die buurman.", "A router has a table of signposts: for this block of addresses you go to that neighbour."],
    ["Routers vertellen elkaar hun verbindingen en rekenen daaruit de kortste weg uit.", "Routers tell each other their links and work out the shortest route from that."],
    ["Breekt er een kabel, dan rekenen ze binnen seconden een andere weg uit.", "If a cable breaks, they work out another route within seconds."]
  ]
});
