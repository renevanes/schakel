import { les } from '../../les.ts';

export default les({
  slug: "net-wat-je-router-doet",
  titel: ["Wat je router doet", "What your router does"],
  doel: ["Ontdek welke vijf taken er in het ene kastje thuis zitten, en wat er bij de provider gebeurt.", "Discover which five jobs sit in that one box at home, and what happens at the provider."],
  leer: ["Het kastje dat je van je provider krijgt, doet vijf dingen tegelijk. Het zet het signaal van de lijn om in pakketjes, stuurt pakketjes van je apparaten naar internet en terug, geeft elk apparaat een adres, zendt wifi uit en houdt verbindingen van buiten tegen die jij niet begon. Wat daarachter gebeurt, zoals de kabels naar de wijk en de snelheid van je abonnement, regelt de provider.", "The box you get from your provider does five things at once. It turns the signal from the line into packets, sends packets from your devices to the internet and back, gives every device an address, sends out wifi and stops connections from outside that you did not start. What happens beyond that, such as the cables to the neighbourhood and the speed of your subscription, the provider arranges."],
  kaarten: [
    {
      kop: ["Vijf taken in één kastje", "Five jobs in one box"],
      tekst: ["Het kastje van je provider heet meestal de router, maar er zitten eigenlijk vijf apparaten in: een modem voor de lijn, een router voor de weg, een switch met stekkerbusjes, een wifi-zender en een portier. Daarom hoef je thuis maar één kastje neer te zetten. In een kantoor zijn het vaak wel vijf losse apparaten, omdat er veel meer mensen tegelijk op werken.", "The box from your provider is usually called the router, but it really contains five devices. There is a modem for the line, a router for the way, a switch with sockets, a wifi transmitter and a doorkeeper. That is why you only need to put one box down at home. In an office they often are five separate devices, because many more people work on them at once."],
      bouwer: ["Het modem zet het signaal van de glasvezel, de coaxkabel of de telefoonlijn om in pakketjes. De router beslist per pakketje: blijft het in huis of moet het naar buiten. De switch verbindt de apparaten met een kabel, de wifi-zender de rest.", "The modem turns the signal from the fibre, the coax cable or the phone line into packets. The router decides per packet: does it stay in the house or must it go out. The switch connects the devices with a cable, the wifi transmitter the rest."],
      maker: ["Bij glasvezel zit het modem vaak in een apart kastje aan de muur (de ONT). Je mag in Nederland sinds 2016 je eigen router gebruiken (vrije modemkeuze); de provider moet dan de instellingen geven, zoals het VLAN-nummer.", "With fibre, the modem is often in a separate box on the wall (the ONT). In the Netherlands you may use your own router since 2016 (free modem choice); the provider must then give the settings, such as the VLAN number."]
    },
    {
      kop: ["De weg naar buiten", "The way out"],
      tekst: ["Elk pakketje dat niet voor een apparaat in huis is, stuurt de router naar de provider. Antwoorden van buiten komen bij de router binnen, en hij weet welk apparaat in huis erom vroeg. Zo delen al je apparaten één verbinding naar het internet. Stuurt je telefoon iets naar de printer, dan blijft het juist binnen en merkt je provider er niets van. Dat werkt dus ook als het internet eruit ligt.", "The router sends every packet that is not for a device in the house to the provider. Answers from outside come in at the router, and it knows which device in the house asked for them. That way all your devices share one connection to the internet. If your phone sends something to the printer, it stays inside and your provider notices nothing. So that also works when the internet is down."],
      bouwer: ["De router houdt een lijst bij van elke verbinding die van binnen begon: welk apparaat, welke poort, met welke server. Komt er een antwoord binnen, dan zoekt hij in die lijst op voor wie het is.", "The router keeps a list of every connection that started from inside: which device, which port, with which server. When an answer comes in, it looks up in that list who it is for."],
      maker: ["Dat bijhouden en omzetten heet NAT; je hele huis heeft daardoor één openbaar IPv4-adres. Met IPv6 krijgt elk apparaat een eigen openbaar adres, en doet de portier het tegenhouden zonder adressen om te zetten.", "That keeping track and converting is called NAT; thanks to it your whole house has one public IPv4 address. With IPv6 every device gets its own public address, and the doorkeeper does the stopping without converting addresses."]
    },
    {
      kop: ["De portier", "The doorkeeper"],
      tekst: ["Komt er een verbinding van buiten die niemand in huis begon, dan houdt de router die tegen. Zo kan een onbekende op internet niet zomaar bij je laptop of slimme camera. Verbindingen die jij begint, zoals naar een website, mogen wel. Je kunt het vergelijken met een deur zonder klink aan de buitenkant: jij kunt er altijd uit en weer terug, maar een vreemde kan hem niet van buiten opendoen.", "If a connection comes from outside that nobody in the house started, the router stops it. That way a stranger on the internet cannot simply reach your laptop or smart camera. Connections you start, such as to a website, are allowed. You can compare it with a door without a handle on the outside: you can always go out and back in, but a stranger cannot open it from outside."],
      bouwer: ["Die portier is een firewall. Wil je toch iets van buiten bereikbaar maken, zoals een eigen spelserver, dan zet je in de router een poort open (port forwarding). Elke open poort is wel een deur die een ander ook kan proberen.", "That doorkeeper is a firewall. If you do want to make something reachable from outside, such as your own game server, you open a port in the router (port forwarding). Every open port is a door that someone else can try too."],
      maker: ["UPnP laat apparaten zelf poorten openzetten, handig voor spelcomputers maar riskant voor slechte slimme apparaten. Zet het uit als je het niet nodig hebt. Veel provider-routers hebben ook een gastnetwerk en een instelling voor de DNS-server.", "UPnP lets devices open ports themselves, handy for game consoles but risky for poor smart devices. Switch it off if you do not need it. Many provider routers also have a guest network and a setting for the DNS server."]
    },
    {
      kop: ["Wat de provider regelt", "What the provider arranges"],
      tekst: ["Achter je kastje gaat de lijn naar een verdeelpunt in de wijk, en dan naar het netwerk van de provider. Hoe snel je abonnement is, regelt de provider daar. Je router kan dus niet sneller dan je abonnement, hoe nieuw hij ook is. Een duurdere router kopen helpt daarom alleen als het probleem in huis zit, zoals een zwak signaal boven. Zit het in de lijn zelf, dan moet je bij je provider zijn.", "Behind your box the line goes to a distribution point in the neighbourhood, and then to the provider’s network. The provider sets the speed of your subscription there. So your router cannot go faster than your subscription, however new it is. Buying a more expensive router therefore only helps if the problem is inside the house, such as a weak signal upstairs. If it is in the line itself, you need your provider."],
      bouwer: ["De snelheid wordt bij de provider afgeknepen (shaping) tot wat je betaalt. In huis kan wifi wel trager zijn dan je abonnement, door afstand en muren. Een snelheidstest met een kabel aan de router laat zien wat er echt binnenkomt.", "The speed is throttled at the provider (shaping) to what you pay for. Inside the house wifi can be slower than your subscription, because of distance and walls. A speed test with a cable to the router shows what really comes in."],
      maker: ["Voor de wet moet je provider je minimaal de beloofde snelheid geven, en een normaal beschikbare snelheid. Haalt hij die structureel niet, dan mag je in de EU je contract ontbinden of korting vragen (Europese netneutraliteitsverordening).", "By law your provider must give you at least the promised speed, and a normally available speed. If it structurally fails to, in the EU you may end your contract or ask for a discount (European net neutrality regulation)."]
    },
    {
      kop: ["Een voorbeeld: een avond met het hele gezin", "An example: an evening with the whole family"],
      tekst: ["Eén kind kijkt een film, een ander speelt online, iemand belt met beeld en de wasmachine meldt dat hij klaar is. Al die pakketjes gaan door hetzelfde kastje. De router houdt ze uit elkaar en stuurt elk antwoord naar het goede apparaat. Al die gesprekken lopen door elkaar over één lijn, en toch krijgt niemand de film van een ander op zijn scherm.", "One child watches a film, another plays online, someone makes a video call and the washing machine reports it is done. All those packets go through the same box. The router keeps them apart and sends every answer to the right device. All those conversations run mixed together over one line, and yet nobody gets someone else’s film on their screen."],
      bouwer: ["Wordt het spel traag als de film loopt, dan zit de lijn vol. Een goede router kan voorrang geven aan bellen en spelen, die juist snelle kleine pakketjes nodig hebben, boven de film die even kan bufferen.", "If the game gets slow while the film runs, the line is full. A good router can give priority to calls and games, which need quick small packets, over the film that can buffer for a moment."],
      maker: ["Een film in 4K vraagt zo’n 25 megabit per seconde, een videogesprek 2 tot 4 en een spel vaak minder dan 1. Op een lijn van 100 megabit past dat samen makkelijk. Toch kan het haperen: een film komt in stoten binnen, en tijdens zo’n stoot is de lijn even helemaal vol.", "A film in 4K needs about 25 megabits per second, a video call 2 to 4 and a game often less than 1. On a line of 100 megabits that easily fits together. Still it can stutter: a film comes in bursts, and during such a burst the line is completely full for a moment."]
    },
    {
      kop: ["Updates voor het kastje", "Updates for the box"],
      tekst: ["In je router draait een klein programma, net als op een telefoon. Daar worden ook fouten in gevonden. Een router die nooit bijgewerkt wordt, kan na een paar jaar lekken hebben die iedereen kent. Omdat hij dag en nacht aan internet hangt, is hij dan een makkelijk doelwit. Kijk eens op de onderkant welk type het is, en zoek op of er nog updates voor komen.", "A small program runs inside your router, just like on a phone. Faults are found in it too. A router that is never updated can, after a few years, have holes that everyone knows about. Because it is on the internet day and night, it is then an easy target. Look underneath to see which model it is, and find out whether it still gets updates."],
      bouwer: ["Het kastje van je provider wordt meestal op afstand bijgewerkt. Een router die je zelf kocht, moet je soms zelf bijwerken, of je zet automatisch bijwerken aan. Let bij het kopen op hoe lang de fabrikant updates belooft. Krijgt een router geen updates meer, dan is vervangen verstandiger dan hopen dat het goed gaat.", "The box from your provider is usually updated remotely. A router you bought yourself sometimes has to be updated by you, or you switch on automatic updates. When buying, check how long the maker promises updates. If a router gets no more updates, replacing it is wiser than hoping it goes well."],
      maker: ["De software heet firmware, vaak een kleine Linux. Bekende aanvallen gebruiken oude lekken in routers om er botnetten van te maken, zoals Mirai in 2016. De Europese Cyber Resilience Act verplicht fabrikanten vanaf eind 2027 om beveiligingsupdates te leveren gedurende de verwachte gebruiksduur, meestal minstens vijf jaar.", "The software is called firmware, often a small Linux. Well-known attacks use old holes in routers to turn them into botnets, such as Mirai in 2016. The European Cyber Resilience Act obliges makers from late 2027 to deliver security updates for the expected lifetime, usually at least five years."]
    },
    {
      kop: ["Wie eerst mag", "Who goes first"],
      tekst: ["Als iemand in huis een groot bestand binnenhaalt, staan de pakketjes van iedereen in één rij bij de router. Een videogesprek moet dan wachten achter duizenden stukjes van dat bestand. Het beeld hapert, terwijl de lijn eigenlijk niet te traag is. De rij is gewoon te lang. Je kent het uit de supermarkt: met één pak melk sta je achter iemand met een volle kar.", "When someone in the house downloads a big file, everyone’s packets stand in one queue at the router. A video call then has to wait behind thousands of pieces of that file. The picture stutters, while the line is not actually too slow. The queue is just too long. You know it from the supermarket: with one carton of milk you stand behind someone with a full trolley."],
      bouwer: ["Een slimme router houdt per apparaat of per gesprek een eigen rijtje bij en laat ze om de beurt door. Kleine, haastige pakketjes, zoals van een spel of een gesprek, komen dan snel voorbij. De grote download gaat bijna even snel, maar hindert niemand meer. Soms heet die knop in de router voorrang of slimme wachtrij.", "A smart router keeps a separate little queue per device or per conversation and lets them through in turn. Small, hurried packets, such as from a game or a call, then get past quickly. The big download goes almost as fast, but no longer bothers anyone. Sometimes that router setting is called priority or smart queue."],
      maker: ["Voorrang geven heet QoS (quality of service), en te grote buffers heten bufferbloat. Oplossingen zijn actief wachtrijbeheer zoals FQ-CoDel en CAKE (flow queuing met gecontroleerde vertraging), die per stroom een rij houden en pakketjes weggooien als de wachttijd oploopt. Zo blijft de vertraging onder belasting tientallen milliseconden in plaats van honderden.", "Giving priority is called QoS (quality of service), and oversized buffers are called bufferbloat. Solutions are active queue management such as FQ-CoDel and CAKE (flow queuing with controlled delay), which keep a queue per flow and drop packets when the waiting time rises. That way the delay under load stays at tens of milliseconds instead of hundreds."]
    }
  ],
  proef: {
    w: "kastje",
    kop: ["Proefje: router of provider?", "Try it: router or provider?"],
    tekst: ["Zeg bij elke taak of je router thuis die doet of de provider.", "Say for each job whether your router at home does it or the provider."],
    opdracht: ["Zeg bij elke taak wie hem doet.", "Say for each job who does it."]
  },
  vragen: [
    {
      q: ["Waarom kan een nieuwe router niet sneller zijn dan je abonnement?", "Why can a new router not be faster than your subscription?"],
      opts: [
        ["De provider bepaalt de snelheid van de lijn", "The provider sets the speed of the line"],
        ["Routers hebben allemaal dezelfde snelheid", "All routers have the same speed"],
        ["Een nieuwe router moet eerst inlopen", "A new router has to run in first"],
        ["Wifi werkt alleen op de oude snelheid", "Wifi only works at the old speed"]
      ],
      a: 0,
      why: ["Je router kan niet meer doorgeven dan er binnenkomt.", "Your router cannot pass on more than comes in."]
    },
    {
      q: ["Wat doet de portier in je router met een verbinding van buiten die niemand in huis begon?", "What does the doorkeeper in your router do with a connection from outside that nobody in the house started?"],
      opts: [
        ["Hij houdt hem tegen", "It stops it"],
        ["Hij stuurt hem naar elk apparaat", "It sends it to every device"],
        ["Hij bewaart hem tot je thuiskomt", "It keeps it until you get home"],
        ["Hij stuurt hem terug naar de provider", "It sends it back to the provider"]
      ],
      a: 0,
      why: ["Alleen antwoorden op wat jij begon, mogen naar binnen.", "Only answers to what you started may come in."]
    },
    {
      q: ["Welke taken zitten in het kastje thuis?", "Which jobs are in the box at home?"],
      opts: [
        ["Wifi uitzenden", "Sending out wifi"],
        ["Apparaten een adres geven", "Giving devices an address"],
        ["De zeekabel onderhouden", "Maintaining the sea cable"],
        ["De prijs van je abonnement bepalen", "Setting the price of your subscription"]
      ],
      a: [0, 1],
      why: ["Kabels buiten en je abonnement regelt de provider.", "Cables outside and your subscription are arranged by the provider."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Het kastje thuis stuurt pakketjes door, geeft adressen uit, zendt wifi uit en houdt vreemde verbindingen tegen.", "The box at home forwards packets, hands out addresses, sends out wifi and stops strange connections."],
    ["Alles buiten je huis, zoals de kabels naar de wijk en je snelheid, regelt de provider.", "Everything outside your house, such as the cables to the neighbourhood and your speed, the provider runs."],
    ["Als portier laat de router antwoorden binnen op gesprekken die jij begon, en houdt hij de rest buiten.", "As doorkeeper the router lets in answers to conversations you started, and keeps the rest out."]
  ]
});
