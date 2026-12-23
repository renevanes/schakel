import { les } from '../../les';

export default les({
  slug: "net-pakketjes",
  titel: ["Pakketjes", "Packets"],
  doel: ["Zie hoe een bericht in pakketjes uit elkaar gaat en aan de andere kant weer in elkaar wordt gezet.", "See how a message is split into packets and put back together at the other end."],
  leer: ["Elk pakketje heeft een nummer, zodat de ontvanger de volgorde weet.", "Every packet has a number, so the receiver knows the order."],
  kaarten: [
    {
      kop: ["In stukjes", "In pieces"],
      tekst: ["Een bericht of foto gaat niet in één keer over internet. Hij wordt in kleine pakketjes geknipt. Elk pakketje krijgt een adres en een volgnummer. De vaste afspraak over hoe je dat doet, heet een protocol. Je kunt het zien als een puzzel die je per post verstuurt, met op elk stukje een nummer achterop. Omdat ieder land en elk bedrijf dezelfde afspraak volgt, kan jouw telefoon met elke computer ter wereld praten.", "A message or photo does not cross the internet in one go. It is cut into small packets. Every packet gets an address and a sequence number. The fixed agreement on how to do that is called a protocol. You can see it as a jigsaw you send by post, with a number on the back of each piece. Because every country and company follows the same agreement, your phone can talk to any computer in the world."],
      bouwer: ["Zo’n stukje heet een pakket (packet). Op internet is een pakketje meestal hooguit 1500 bytes. Vooraan staan het adres van de afzender, het adres van de ontvanger en het volgnummer. Daarachter komen de gegevens zelf.", "Such a piece is called a packet. On the internet a packet is usually at most 1500 bytes. At the front are the sender’s address, the receiver’s address and the sequence number. Behind that comes the data itself."],
      maker: ["Het IP-deel vooraan zegt waar het pakketje heen moet. Het TCP-deel zegt bij welk gesprek het hoort, met een poortnummer, en welk stuk het is, met een volgnummer dat in bytes telt. Zo houdt je laptop tientallen gesprekken tegelijk uit elkaar.", "The IP part at the front says where the packet must go. The TCP part says which conversation it belongs to, with a port number, and which piece it is, with a sequence number that counts in bytes. That way your laptop keeps dozens of conversations apart at once."]
    },
    {
      kop: ["Elk zijn eigen weg", "Each its own way"],
      tekst: ["De pakketjes kunnen verschillende wegen nemen en in een andere volgorde aankomen. De ontvanger zet ze op volgnummer weer goed. Zo hoeft niet alles achter elkaar over één drukke weg. Raakt een weg vol, dan nemen de volgende pakketjes een andere. Zo rijden vrienden soms met drie auto’s naar hetzelfde feest: wie eerst vertrok, is niet altijd het eerst binnen, maar uiteindelijk is iedereen er.", "The packets can take different routes and arrive in a different order. The receiver puts them back in order by number. That way not everything has to go one after another along one busy road. If a road fills up, the next packets take another. Friends sometimes drive to the same party in three cars: whoever left first is not always there first, but in the end everyone arrives."],
      bouwer: ["Onderweg komt een pakketje langs tientallen routers. Elke router kijkt alleen naar het adres en kiest aan welke buur hij het doorgeeft, zonder de hele weg te kennen. Druk op één weg? Dan gaat het volgende pakketje misschien anders.", "On the way a packet passes dozens of routers. Every router only looks at the address and chooses which neighbour to pass it to, without knowing the whole route. Busy on one road? Then the next packet may go another way."],
      maker: ["Routers vertellen elkaar voortdurend welke adressen ze kunnen bereiken en hoe ver dat is. Valt er een kabel uit, dan rekenen ze binnen seconden een nieuwe weg uit, en de pakketjes gaan om. Daarom heeft internet geen middelpunt dat alles platlegt als het uitvalt.", "Routers constantly tell each other which addresses they can reach and how far away they are. If a cable fails, they work out a new route within seconds, and the packets go round. That is why the internet has no centre that brings everything down if it fails."]
    },
    {
      kop: ["Kwijt? Opnieuw", "Lost? Again"],
      tekst: ["Mist er een nummer, dan vraagt de ontvanger dat pakketje opnieuw. Daarom komt een foto altijd heel aan, ook als er onderweg iets misgaat. Dat kost wel even tijd. Daarom hapert een videogesprek soms: daar wacht de app niet op een verloren pakketje, maar gaat hij gewoon door. Een beeldje van net is toch al te laat, en verder praten is dan belangrijker.", "If a number is missing, the receiver asks for that packet again. That is why a photo always arrives whole, even if something goes wrong on the way. That does take a little time. That is why a video call sometimes stutters: there the app does not wait for a lost packet, it just carries on. An image from a moment ago is too late anyway, and carrying on talking matters more."],
      bouwer: ["De ontvanger stuurt steeds een kort bericht terug: tot en met dit nummer heb ik alles. Komt dat bericht niet op tijd, dan stuurt de zender het pakketje gewoon nog een keer.", "The receiver keeps sending a short message back: I have everything up to this number. If that message does not come in time, the sender simply sends the packet once more."],
      maker: ["De zender wacht niet na elk pakketje, maar stuurt een hele rij tegelijk: het venster. Gaat alles goed, dan maakt hij het venster groter. Raakt er iets kwijt, dan maakt hij het venster half zo groot. Zo past de snelheid zich vanzelf aan een drukke weg aan.", "The sender does not wait after every packet, but sends a whole row at once: the window. If all goes well, it makes the window bigger. If something gets lost, it halves the window. That way the speed adapts by itself to a busy road."]
    },
    {
      kop: ["Een voorbeeld: een bericht in vier pakketjes", "An example: a message in four packets"],
      tekst: ["Je stuurt: Kom je morgen? Het bericht wordt vier pakketjes, met daarin Kom, je, mor en gen. Ze komen aan als 2, 1 en 4. Nummer 3 mist. De ontvanger zet 1 en 2 vooraan, houdt 4 even vast en vraagt om 3. Als 3 binnen is, staat er weer: Kom je morgen? Zonder die nummers had er misschien Kom gen je gestaan. Je ziet dus nooit een half bericht: de app wacht met laten zien tot alles er is.", "You send: Coming tomorrow? The message becomes four packets, holding Com, ing, tomor and row. They arrive as 2, 1 and 4. Number 3 is missing. The receiver puts 1 and 2 at the front, holds on to 4 for a moment and asks for 3. Once 3 is in, it reads again: Coming tomorrow? Without those numbers it might have said Kom gen je. So you never see half a message: the app waits to show it until everything is there."],
      heel: ['maker'], bouwer: ["De ontvanger bewaart pakketje 4 in een wachtrij tot het gat gevuld is. Pas als alles op volgorde staat, geeft hij het bericht door aan je app. Daarom zie je een bericht nooit half of door elkaar.", "The receiver keeps packet 4 in a queue until the gap is filled. Only when everything is in order does it pass the message on to your app. That is why you never see a message half done or mixed up."],
      maker: ["Met alleen het bericht tot en met nummer 2 weet de zender niet dat 4 al binnen is. Daarom meldt de ontvanger ook welke stukken hij verderop al heeft. Dan stuurt de zender alleen nummer 3 opnieuw, en niet 3 en 4 allebei.", "With only the message up to number 2, the sender does not know that 4 has already arrived. So the receiver also reports which pieces further on it already has. Then the sender only sends number 3 again, not both 3 and 4."]
    },
    {
      kop: ["Reken mee: een foto in pakketjes", "Work it out: a photo in packets"],
      tekst: ["Een foto van 3 megabyte is 3 miljoen bytes. In pakketjes van ongeveer 1500 bytes zijn dat 2000 pakketjes. Raakt er 1 op de 100 kwijt, dan stuurt de zender er ongeveer 20 opnieuw. Jij merkt daar niets van. Stel je voor dat de foto in één stuk ging: dan moest bij één foutje alles opnieuw, alle 3 miljoen bytes. Nu gaat het om een paar stukjes, en die zijn er in een oogwenk.", "A 3 megabyte photo is 3 million bytes. In packets of about 1500 bytes that is 2000 packets. If 1 in 100 gets lost, the sender sends about 20 of them again. You notice nothing. Imagine the photo went in one piece: then one small error would mean sending everything again, all 3 million bytes. Now it is just a few pieces, and they arrive in the blink of an eye."],
      bouwer: ["Elk pakketje van 1500 bytes heeft ongeveer 40 bytes aan adressen, nummers en een controlegetal. Dat is bijna 3 procent extra. Heel kleine pakketjes zijn daardoor duur: bij 100 bytes is het al bijna de helft.", "Every packet of 1500 bytes has about 40 bytes of addresses, numbers and a check number. That is almost 3 percent extra. Very small packets are therefore expensive: at 100 bytes it is almost half."],
      maker: ["Het controlegetal telt de bytes van het pakketje op een vaste manier op. Komt de ontvanger op een ander getal uit, dan gooit hij het pakketje weg, alsof het nooit aankwam. Een kapot pakketje wordt dus gewoon een kwijt pakketje, en dat stuurt de zender opnieuw.", "The check number adds up the bytes of the packet in a fixed way. If the receiver gets a different number, it throws the packet away, as if it never arrived. So a broken packet simply becomes a lost packet, and the sender sends that again."]
    },
    {
      kop: ["Een teller tegen rondzwerven", "A counter against wandering forever"],
      tekst: ["Stel dat twee routers elkaar per ongeluk naar elkaar wijzen. Een pakketje zou dan eindeloos heen en weer gaan en de weg verstoppen. Daarom krijgt elk pakketje een teller mee, bijvoorbeeld 64. Elke router die het doorstuurt, haalt er één af. Staat de teller op nul, dan gooit de router het pakketje weg. Zo ruimt het internet zijn eigen verdwaalde post op.", "Suppose two routers accidentally point at each other. A packet would then go back and forth forever and clog the road. That is why every packet carries a counter, for example 64. Every router that passes it on takes one off. When the counter reaches zero, the router throws the packet away. That is how the internet clears up its own lost post."],
      bouwer: ["De router stuurt dan een kort berichtje terug: je pakketje is hier gestorven. Daar maakt een handig hulpmiddel gebruik van. Het stuurt eerst een pakketje met teller 1, dan met 2, dan met 3. Elke keer meldt een router verderop zich. Zo zie je stap voor stap welke weg je pakketjes nemen.", "The router then sends a short message back: your packet died here. A handy tool makes use of that. It first sends a packet with counter 1, then 2, then 3. Each time a router further along reports itself. That way you see step by step which road your packets take."],
      maker: ["Het veld heet TTL (time to live) in IPv4 en hop limit in IPv6. Bij nul stuurt de router een ICMP-melding (Internet Control Message Protocol) van het type time exceeded terug. Het programma traceroute (tracert op Windows) verhoogt de teller steeds met één en noteert per stap het adres en de reistijd heen en terug.", "The field is called TTL (time to live) in IPv4 and hop limit in IPv6. At zero the router sends back an ICMP message (Internet Control Message Protocol) of the type time exceeded. The program traceroute (tracert on Windows) raises the counter by one each time and notes the address and round-trip time for every step."]
    },
    {
      kop: ["Te groot voor de weg", "Too big for the road"],
      tekst: ["Niet elke weg neemt even grote pakketjes. Op de meeste netwerken past er ongeveer 1500 bytes in één pakketje. Sommige verbindingen, zoals een beveiligde tunnel, plakken er nog een eigen laagje omheen. Dan is er minder plek over, en past een pakketje van 1500 bytes er net niet meer in. Het wordt dan in tweeën geknipt, of de zender krijgt te horen dat het kleiner moet.", "Not every road takes packets of the same size. On most networks about 1500 bytes fit in one packet. Some links, such as a secure tunnel, wrap their own extra layer around it. Then there is less room left, and a packet of 1500 bytes just no longer fits. It is then cut in two, or the sender is told to make it smaller."],
      bouwer: ["Vroeger knipte een router zo’n pakketje dan zelf in stukken. Dat kost werk en gaat makkelijk mis. Nu zegt de router liever: te groot, stuur kleiner. De zender onthoudt dat en maakt de volgende pakketjes kleiner. Komt dat berichtje nooit aan, dan laden sommige sites half en blijven andere hangen.", "In the past a router then cut such a packet into pieces itself. That costs work and easily goes wrong. Now the router prefers to say: too big, send smaller. The sender remembers that and makes the next packets smaller. If that message never arrives, some sites load halfway and others hang."],
      maker: ["De grootste pakketgrootte heet MTU (maximum transmission unit). Het opknippen heet fragmentatie; IPv6-routers doen dat niet meer. Path MTU discovery stuurt pakketjes met de vlag niet opknippen en luistert naar ICMP-meldingen packet too big. Een firewall die die meldingen weggooit, veroorzaakt een zwart gat: kleine pakketjes komen aan, grote niet.", "The largest packet size is called MTU (maximum transmission unit). Cutting up is called fragmentation; IPv6 routers no longer do it. Path MTU discovery sends packets with the do-not-fragment flag and listens for ICMP packet too big messages. A firewall that drops those messages causes a black hole: small packets arrive, big ones do not."]
    }
  ],
  proef: {
    w: "pakketjes",
    kop: ["Proefje: zet het bericht in elkaar", "Try it: put the message together"],
    tekst: ["De pakketjes kwamen door elkaar binnen. Schuif ze op volgnummer.", "The packets arrived jumbled. Move them into number order."],
    opdracht: ["Maak het bericht weer leesbaar.", "Make the message readable again."]
  },
  vragen: [
    {
      q: ["Waarom heeft elk pakketje een volgnummer?", "Why does every packet have a sequence number?"],
      opts: [
        ["Zodat de ontvanger de volgorde weet", "So the receiver knows the order"],
        ["Om ze te tellen voor de rekening", "To count them for the bill"],
        ["Dat heeft het niet", "It does not"],
        ["Zodat de router zonder adres de bestemming kan raden", "So the router can guess the destination without an address"]
      ],
      a: 0,
      why: ["Pakketjes kunnen in een andere volgorde aankomen.", "Packets can arrive in a different order."]
    },
    {
      q: ["Er mist één pakketje. Wat gebeurt er?", "One packet is missing. What happens?"],
      opts: [
        ["De ontvanger vraagt het opnieuw", "The receiver asks for it again"],
        ["De hele foto is weg", "The whole photo is gone"],
        ["Er komt een gat in de foto", "A hole appears in the photo"],
        ["Alleen de router kiest een ander nummer voor het pakketje", "Only the router changes the packet’s number"]
      ],
      a: 0,
      why: ["Aan het ontbrekende nummer ziet de ontvanger wat er mist.", "From the missing number the receiver sees what is missing."]
    },
    {
      q: ["Wat staat er op elk pakketje, naast een stukje van het bericht?", "What is on every packet, next to a piece of the message?"],
      opts: [
        ["Een adres", "An address"],
        ["Een volgnummer", "A sequence number"],
        ["De weg die het moet nemen", "The route it has to take"],
        ["Het wachtwoord van de zender", "The sender’s password"]
      ],
      a: [0, 1],
      why: ["Met het adres weten de routers waarheen, met het volgnummer zet de ontvanger alles weer op volgorde. De weg staat er niet op: elk pakketje kan onderweg een andere weg nemen.", "With the address the routers know where to go, and with the sequence number the receiver puts everything back in order. The route is not on it: each packet can take a different route on the way."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een bericht wordt in kleine pakketjes geknipt.", "A message is cut into small packets."],
    ["Elk pakketje heeft een volgnummer, zodat de ontvanger de volgorde weet.", "Each packet has a sequence number, so the receiver knows the order."],
    ["Mist er een pakketje, dan vraagt de ontvanger het opnieuw.", "If a packet is missing, the receiver asks for it again."]
  ]
});
