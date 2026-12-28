import { les } from '../../les.ts';

export default les({
  slug: "net-verdelen-over-veel-servers",
  titel: ["Verdelen over veel servers", "Spreading over many servers"],
  doel: ["Ontdek hoe een website miljoenen mensen tegelijk aankan, door het werk over veel gewone servers te verdelen.", "Discover how a website can handle millions of people at once, by spreading the work over many ordinary servers."],
  leer: ["Een grote website krijgt miljoenen vragen per minuut, veel te veel voor één server. Een verdeler aan de voorkant stuurt elke vraag naar een server die tijd heeft. Wordt het drukker, dan zet je er servers bij. Zo groeit een dienst met meer gewone computers in plaats van met één reus.", "A big website gets millions of questions per minute, far too many for one server. A distributor at the front sends every question to a server that has time. If it gets busier, you add servers. That way a service grows with more ordinary computers instead of one giant."],
  kaarten: [
    {
      kop: ["De verdeler", "The distributor"],
      tekst: ["Aan de voorkant staat een verdeler. Elke vraag die binnenkomt, stuurt hij naar een van de servers erachter. Zo krijgt elke server een deel van het werk. Het werkt als iemand bij de ingang van een druk postkantoor die elke klant een loket wijst. Jij weet niet welke server je helpt, en dat maakt ook niet uit, want ze geven allemaal hetzelfde antwoord.", "At the front stands a distributor. Every question that comes in, it sends to one of the servers behind it. That way every server gets part of the work. It works like someone at the entrance of a busy post office pointing each customer to a counter. You do not know which server is helping you, and it does not matter, because they all give the same answer."],
      bouwer: ["Zo’n verdeler heet een load balancer. Hij kan om de beurt verdelen, of steeds de server kiezen die het minst te doen heeft. Hij vraagt elke server ook om de paar seconden of die nog werkt. Geeft er één geen antwoord, dan slaat hij die over.", "Such a distributor is called a load balancer. It can share out in turn, or always pick the server with the least to do. It also asks every server every few seconds whether it still works. If one does not answer, it skips that one."],
      maker: ["Er wordt op meer plekken verdeeld: al bij het opzoeken van het adres kun je mensen in Europa naar een ander datacenter sturen dan mensen in Amerika.", "Sharing happens in more places: already when looking up the address you can send people in Europe to a different data centre than people in America."]
    },
    {
      kop: ["Breed in plaats van groot", "Wide instead of big"],
      tekst: ["Een snellere server kopen helpt maar tot een grens: er bestaat geen server die duizend keer zo snel is. Tien gewone servers naast elkaar wel, en die kun je bijzetten wanneer het druk wordt. Verhuizen werkt net zo: tien mensen met elk een doos zijn eerder klaar dan één heel sterk iemand. En valt er één uit, dan gaat het werk met negen gewoon door.", "Buying a faster server only helps up to a limit: there is no server that is a thousand times as fast. But you can put ten ordinary servers side by side, and add more when it gets busy. Moving house works the same way: ten people with a box each are done sooner than one very strong person. And if one drops out, the work simply goes on with nine."],
      bouwer: ["Groter maken heet opschalen; meer naast elkaar zetten heet uitschalen. Datacenters zijn gebouwd om uit te schalen. Het werkt alleen als elke server elke vraag aankan. Daarom staan gegevens zoals je winkelmandje op een gedeelde plek, en niet in één server.", "Making bigger is called scaling up; putting more side by side is called scaling out. Data centres are built to scale out. It only works if every server can handle every question. That is why data such as your shopping basket sits in a shared place, and not in one server."],
      maker: ["Uitschalen werkt het best als elke server elke vraag kan beantwoorden, zonder iets te onthouden over de vorige vraag van dezelfde persoon. Die gegevens staan dan in een gedeelde database.", "Scaling out works best if every server can answer every question, without remembering anything about the same person’s previous question. That data then lives in a shared database."]
    },
    {
      kop: ["Groeien en krimpen", "Growing and shrinking"],
      tekst: ["’s Nachts zijn er minder vragen dan ’s avonds. Een slim systeem zet in drukke uren servers bij en zet ze ’s nachts weer uit. Dat scheelt stroom en geld. Net als in een supermarkt: wordt de rij te lang, dan gaat er een kassa open. Het lastige is op tijd zijn, want een nieuwe server heeft even nodig om te starten, en de drukte wacht daar niet op.", "At night there are fewer questions than in the evening. A smart system adds servers in busy hours and switches them off again at night. That saves power and money. Just as in a supermarket: if the queue gets too long, another till opens. The hard part is being on time, because a new server needs a while to start, and the rush does not wait for that."],
      bouwer: ["In de cloud gaat dat vanzelf: je stelt in dat er een server bij komt als de andere het te druk hebben. Dat heet autoscaling. Je stelt ook een bovengrens in, anders krijg je na een fout of een aanval een rekening voor honderden servers.", "In the cloud that happens by itself: you set it up so a server is added when the others are too busy. That is called autoscaling. You also set an upper limit, otherwise a mistake or an attack leaves you with a bill for hundreds of servers."],
      maker: ["Een nieuwe server opstarten duurt een paar seconden tot minuten. Daarom kijken systemen vooruit, bijvoorbeeld naar de drukte van dezelfde dag vorige week.", "Starting a new server takes a few seconds to minutes. That is why systems look ahead, for example at how busy the same day was last week."]
    },
    {
      kop: ["Ook de gegevens verdelen", "Sharing out the data too"],
      tekst: ["Ook een database kan te groot worden voor één server. Dan verdeel je de gegevens: namen van A tot M op de ene server, van N tot Z op de andere. Elke vraag gaat naar de server die het antwoord heeft. Zo deed een bibliotheek het ook al, met een aparte kast per letter. Wel moet je opletten: beginnen er veel meer namen met een letter uit de eerste helft, dan heeft die server het veel drukker.", "A database can also get too big for one server. Then you share out the data: names from A to M on one server, from N to Z on the other. Every question goes to the server that has the answer. Libraries already did it this way, with a separate cabinet per letter. You do have to watch out: if many more names start with a letter from the first half, that server is much busier."],
      bouwer: ["Elk stuk wordt daarnaast twee of drie keer bewaard, op verschillende servers, voor als er een uitvalt. Het opdelen heet sharding en het kopiëren repliceren. Vaak verdeelt men op een rekensom over de naam, zodat elk stuk vanzelf ongeveer even groot wordt.", "Each piece is also kept two or three times, on different servers, in case one fails. Splitting it up is called sharding, and copying is called replication. Often the split uses a sum over the name, so every part ends up about the same size."],
      maker: ["Dit heet sharding. Lastig wordt het als één vraag gegevens uit meerdere stukken nodig heeft: dan moeten servers samenwerken.", "This is called sharding. It gets tricky when one question needs data from several pieces: then servers have to work together."]
    },
    {
      kop: ["Reken het na: hoeveel servers bij de finale?", "Work it out: how many servers at the final?"],
      tekst: ["Een server kan 1000 vragen per seconde aan. Normaal komen er 4000 per seconde: 4 servers is genoeg, neem er 5 voor de zekerheid. Bij een grote finale komen er 50 000 per seconde. Dan zet het systeem er automatisch bij, tot 50 of 60 servers. Na de wedstrijd gaan ze weer uit. Zou het bedrijf ze zelf kopen, dan stonden er de rest van het jaar 45 stil in een kast.", "One server can handle 1,000 requests per second. Normally 4,000 per second come in: 4 servers is enough, take 5 to be safe. At a big final 50,000 per second come in. Then the system automatically adds more, up to 50 or 60 servers. After the match they switch off again. If the company bought them itself, 45 would stand idle in a cupboard for the rest of the year."],
      bouwer: ["Bijzetten duurt een paar minuten. Komt de drukte heel plotseling, dan zet je er vooraf alvast een paar extra klaar. Een deel van de pagina, zoals plaatjes, kun je ook klaarzetten in een cache dicht bij de bezoeker. Dan komen die vragen niet eens bij je servers aan.", "Adding servers takes a few minutes. If the rush comes very suddenly, you get a few extra ready in advance. Part of the page, such as pictures, can also be kept ready in a cache near the visitor. Then those questions never even reach your servers."],
      maker: ["De verdeler kiest bijvoorbeeld om de beurt (round robin) of de server met de minste open verbindingen (least connections). Een server die op het hartslagje niet antwoordt, slaat hij over.", "The balancer chooses, for example, in turn (round robin) or the server with the fewest open connections (least connections). A server that does not answer the heartbeat is skipped."]
    },
    {
      kop: ["Steeds dezelfde server", "The same server every time"],
      tekst: ["Soms moet een vraag steeds bij dezelfde server uitkomen, bijvoorbeeld omdat die je winkelmandje in zijn geheugen heeft. De verdeler rekent dan uit het adres van je apparaat een vast getal uit, en dat getal wijst de server aan. Zo kom je elke keer bij dezelfde, zonder dat de verdeler een lijst hoeft bij te houden. Vergelijk het met een garderobe waar je nummer meteen zegt aan welk rek je jas hangt.", "Sometimes a request must always end up at the same server, for example because that one has your shopping basket in its memory. The balancer then calculates a fixed number from your device’s address, and that number points to the server. That way you reach the same one every time, without the balancer having to keep a list. Compare it with a cloakroom where your number tells you at once which rack your coat is on."],
      bouwer: ["Maar wat als er een server bijkomt? Bij een simpele rekensom schuift dan bijna iedereen naar een andere server, en zijn alle mandjes kwijt. Een slimmere manier legt de servers als punten op een cirkel. Komt er een bij, dan verhuist alleen het stukje tussen de nieuwe en zijn buurman. De rest blijft waar het was.", "But what if a server is added? With a simple sum almost everyone moves to another server, and all the baskets are lost. A smarter way places the servers as points on a circle. If one is added, only the slice between the new one and its neighbour moves. The rest stays where it was."],
      maker: ["Simpel verdelen met hash modulo n verschuift bij n naar n+1 bijna alle sleutels. Consistent hashing zet servers en sleutels op een ring; een nieuwe server neemt gemiddeld 1/n van de sleutels over. Virtuele knooppunten (meerdere punten per server) maken de verdeling gelijkmatiger. Gebruikt in onder meer Cassandra en DynamoDB.", "Simple distribution with hash modulo n moves almost all keys when going from n to n+1. Consistent hashing places servers and keys on a ring; a new server takes over on average 1/n of the keys. Virtual nodes (several points per server) make the distribution more even. Used in, among others, Cassandra and DynamoDB."]
    },
    {
      kop: ["Iedereen tegelijk terug", "Everyone back at once"],
      tekst: ["Na een storing komt alles weer online, en dan proberen miljoenen telefoons het tegelijk opnieuw. Die golf is vaak groter dan wat er op een normale piek binnenkomt. De servers raken weer overbelast en vallen opnieuw om. Zo kan een korte storing zichzelf steeds herhalen. Goede apps wachten daarom elk een willekeurig aantal tellen voordat ze het weer proberen, en steeds wat langer.", "After an outage everything comes back online, and then millions of phones try again at the same time. That wave is often bigger than what comes in at a normal peak. The servers get overloaded again and fall over once more. That way a short outage can keep repeating itself. That is why good apps each wait a random number of seconds before trying again, and a bit longer every time."],
      bouwer: ["Daarom wachten apps een willekeurig stukje tijd voordat ze het opnieuw proberen, zodat ze verspreid terugkomen. En de servers laten bij drukte bewust een deel van de vragen weigeren, met het verzoek het later te proberen. Liever honderd mensen even laten wachten dan iedereen een fout geven.", "That is why apps wait a random amount of time before trying again, so that they come back spread out. And when busy, the servers deliberately refuse part of the requests, asking to try later. Better to make a hundred people wait a moment than to give everyone an error."],
      maker: ["Dit heet het thundering herd-probleem of retry storm. Oplossingen: exponentiële backoff met jitter aan de clientkant, en load shedding en rate limiting aan de serverkant (antwoord 429 Too Many Requests of 503 met Retry-After). Een circuit breaker stopt tijdelijk met aanroepen naar een falende dienst.", "This is called the thundering herd problem or retry storm. Solutions: exponential backoff with jitter on the client side, and load shedding and rate limiting on the server side (answer 429 Too Many Requests or 503 with Retry-After). A circuit breaker temporarily stops calls to a failing service."]
    }
  ],
  proef: {
    w: "verdelen",
    kop: ["Reken mee", "Work it out"],
    tekst: ["Elke server kan 300 vragen per seconde aan. Kies bij elke vraag hoeveel servers je nodig hebt.", "Each server can handle 300 questions per second. For each question, choose how many servers you need."],
    opdracht: ["Beantwoord alle drie de vragen goed.", "Answer all three questions correctly."]
  },
  vragen: [
    {
      q: ["Wat doet de verdeler aan de voorkant?", "What does the distributor at the front do?"],
      opts: [
        ["Hij stuurt elke vraag naar een server die tijd heeft", "It sends every question to a server that has time"],
        ["Hij beantwoordt alle vragen zelf, de servers wachten", "It answers every question itself; the servers wait"],
        ["Hij koelt de servers als het druk wordt", "It cools the servers when it gets busy"],
        ["Hij bewaart de reservekopieën van alle servers", "It keeps the backups of all the servers"]
      ],
      a: 0,
      why: ["Zo krijgt elke server een deel van het werk.", "That way every server gets part of the work."]
    },
    {
      q: ["Waarom zet een datacenter liever tien gewone servers neer dan één reuzenserver?", "Why does a data centre prefer ten ordinary servers to one giant server?"],
      opts: [
        ["Je kunt er makkelijk bij zetten, en de rest vangt een uitval op", "You can easily add more, and the rest covers a failure"],
        ["Gewone servers rekenen sneller dan één grote, want ze zijn nieuwer", "Ordinary servers calculate faster, as they are newer"],
        ["Een reuzenserver mag niet van de stroomleverancier", "The power company does not allow a giant server"],
        ["Tien gewone servers gebruiken samen geen extra stroom", "Ten ordinary servers use no extra power together"]
      ],
      a: 0,
      why: ["Breed groeit verder dan groot.", "Wide grows further than big."]
    },
    {
      q: ["Waarom zet een slim systeem ’s nachts servers uit?", "Why does a smart system switch servers off at night?"],
      opts: [
        ["Er zijn dan minder vragen, en dat scheelt stroom", "There are fewer questions then, and that saves power"],
        ["Servers moeten ’s nachts slapen om fit te blijven", "Servers need to sleep at night to stay fit"],
        ["’s Nachts gaat het internet een paar uur dicht", "At night the internet closes for a few hours"],
        ["Om ze te laten afkoelen voor de volgende dag", "To let them cool down before the next busy day"]
      ],
      a: 0,
      why: ["In drukke uren komen ze weer bij.", "In busy hours they are added again."]
    }
  ],
  kern: [
    ["Een verdeler stuurt elke vraag naar een server die tijd heeft.", "A distributor sends every question to a server that has time."],
    ["Een datacenter groeit met meer gewone servers, niet met één reus.", "A data centre grows with more ordinary servers, not with one giant."],
    ["Ook gegevens worden in stukken over servers verdeeld.", "Data is also split into pieces across servers."]
  ]
});
