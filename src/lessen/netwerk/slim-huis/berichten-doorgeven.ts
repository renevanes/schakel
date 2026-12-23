import { les } from '../../les';

export default les({
  slug: "net-berichten-doorgeven",
  titel: ["Apparaten die berichten doorgeven", "Devices that pass messages on"],
  doel: ["Ontdek hoe een lamp op zolder een bericht krijgt dat de hub niet ver genoeg kan sturen.", "Discover how a lamp in the attic gets a message that the hub cannot send far enough."],
  leer: ["Een zuinige radio komt niet ver. Daarom geven apparaten met een stekker elkaars berichten door, van buur naar buur. Zo’n netwerk heet een mesh. Valt er één weg, dan zoekt het netwerk zelf een andere weg.", "A thrifty radio does not reach far. That is why devices with a plug pass on each other’s messages, from neighbour to neighbour. Such a network is called a mesh. If one drops out, the network finds another way by itself."],
  kaarten: [
    {
      kop: ["De zolder is te ver", "The attic is too far"],
      tekst: ["De hub staat in de woonkamer en de lamp hangt op zolder. Er zitten twee vloeren van beton tussen. Het zwakke signaal van de hub haalt dat niet. Harder roepen kost te veel stroom. Er is een slimmere oplossing: het laten doorgeven. Net als bij een rij mensen die emmers water doorgeven naar een brand: niemand hoeft ver te lopen, en toch komt het water aan. Elk apparaat hoeft alleen zijn buren te bereiken.", "The hub is in the living room and the lamp hangs in the attic. There are two concrete floors in between. The weak signal of the hub does not make it. Shouting louder takes too much power. There is a smarter solution: have it passed on. Just like a line of people passing buckets of water to a fire: nobody has to walk far, and yet the water arrives. Each device only has to reach its neighbours."],
      bouwer: ["Het gaat zoals een briefje doorgeven in een lange rij. Jij hoeft alleen je buur te bereiken, en die geeft het weer aan de volgende. Zo komt het briefje veel verder dan je arm lang is. Elke stap tussen twee apparaten heet een sprong (hop).", "It works like passing a note along a long row. You only have to reach your neighbour, who hands it to the next. That way the note gets much further than your arm is long. Each step between two devices is called a hop."],
      maker: ["Zenden met tien keer zoveel vermogen brengt je in huis maar ongeveer twee keer zo ver, want muren slokken veel op. Twee sprongen met weinig vermogen zijn dan goedkoper dan één sterke. Wel kost elke sprong tijd: reken op 10 tot 20 milliseconde per keer.", "Sending with ten times as much power gets you only about twice as far indoors, because walls swallow a lot. Two hops at low power are then cheaper than one strong one. Each hop does cost time: count on 10 to 20 milliseconds each."]
    },
    {
      kop: ["Wie mag doorgeven?", "Who may pass messages on?"],
      tekst: ["Niet elk apparaat helpt mee. Een lamp of slimme stekker zit aan het stroomnet en kan dus altijd luisteren. Die geeft berichten door. Een sensor op een batterij slaapt en doet niet mee. Meer lampen en stekkers maken je netwerk dus sterker. Let wel op met een lamp die je met de gewone schakelaar uitzet: zonder stroom geeft hij niets door, en zijn de apparaten erachter hun buurman kwijt.", "Not every device helps. A lamp or smart plug is connected to the mains and so can always listen. It passes messages on. A sensor on a battery sleeps and does not take part. So more lamps and plugs make your network stronger. Do watch out with a lamp you turn off at the ordinary switch: without power it passes nothing on, and the devices behind it lose their neighbour."],
      heel: ['bouwer'], bouwer: ["Zo’n netwerk waarin apparaten elkaars berichten doorgeven, heet een mesh, Engels voor net. Doe je een lamp uit met de schakelaar op de muur, dan is hij ook uit als doorgever. Laat slimme lampen dus aan de stroom en doe ze uit met de app of een draadloze knop.", "A network in which devices pass on each other’s messages is called a mesh, like a net. If you turn a lamp off at the wall switch, it is also off as a relay. So leave smart lamps on the power and turn them off with the app or a wireless button."],
      maker: ["In Zigbee en Thread heten doorgevers routers en slapers eindapparaten. Een eindapparaat heeft één ouder die zijn berichten bewaart tot hij wakker wordt. Thread kiest hooguit 32 routers en laat de rest gewoon meeluisteren; uit die routers komt er automatisch één die de leiding neemt.", "In Zigbee and Thread the relays are called routers and the sleepers end devices. An end device has one parent that keeps its messages until it wakes up. Thread picks at most 32 routers and lets the rest simply listen in; from those routers one automatically takes the lead."]
    },
    {
      kop: ["Een weg kiezen", "Choosing a route"],
      tekst: ["Van de hub naar de zolder zijn er vaak meer wegen. Het netwerk kiest niet de kortste, maar de beste. Twee sterke stappen zijn beter dan één zwakke stap, want bij een zwakke moet een bericht soms drie keer opnieuw. Je doet het zelf ook: liever twee keer oversteken bij een zebrapad dan één keer een drukke weg. De apparaten meten steeds hoe goed ze elkaar horen, dus de keuze kan morgen anders zijn.", "There are often several ways from the hub to the attic. The network does not choose the shortest one, but the best one. Two strong steps are better than one weak step, because on a weak one a message sometimes has to be sent three times. You do the same: better to cross twice at a zebra crossing than once on a busy road. The devices keep measuring how well they hear each other, so the choice can be different tomorrow."],
      bouwer: ["Elk apparaat houdt een lijstje bij van buren en hoe goed het die hoort. Die cijfers gaan rond, zodat iedereen weet welke weg het minst kost. Het lijkt op een navigatie-app, die ook niet de kortste route kiest maar de snelste.", "Each device keeps a list of neighbours and how well it hears them. Those figures are passed around, so everyone knows which route costs least. It is like a navigation app, which does not choose the shortest route either, but the fastest."],
      maker: ["De kosten van een pad zijn de som van de kosten per sprong. Bij Thread kost een goede verbinding 1, een matige 2 en een slechte 4. Een pad van drie goede sprongen (1 + 1 + 1 = 3) wint dan van één slechte (4). Elk bericht wordt per sprong bevestigd en zo nodig herhaald.", "The cost of a path is the sum of the costs per hop. In Thread a good link costs 1, a moderate one 2 and a bad one 4. A path of three good hops (1 + 1 + 1 = 3) then beats one bad hop (4). Each message is confirmed per hop and repeated if needed."]
    },
    {
      kop: ["Er valt er een uit", "One drops out"],
      tekst: ["Iemand trekt de stekker uit de muur waar de berichten doorheen gingen. Even werkt de zolderlamp niet. Maar de buren merken dat er geen antwoord komt en zoeken een andere weg. Na korte tijd doet alles het weer, zonder dat jij iets doet. Dat werkt alleen als er een andere weg ís. Hing alles aan die ene stekker, dan blijft de zolder stil. Twee doorgevers op verschillende plekken zijn dus een goede verzekering.", "Someone pulls the plug out of the wall that the messages went through. For a moment the attic lamp does not work. But the neighbours notice there is no answer and look for another way. After a short while everything works again, without you doing anything. That only works if there is another way. If everything depended on that one plug, the attic stays silent. So two devices in different places that pass things on are good insurance."],
      bouwer: ["Dat heet een zelfherstellend netwerk. Het werkt alleen als er een andere weg is. Hangt je zolder aan één enkele stekker, dan is dat de zwakke plek. Een tweede stekker in de buurt lost het op. Dat idee ken je ook van het grote internet.", "That is called a self-healing network. It only works if there is another way. If your attic depends on one single plug, that is the weak spot. A second plug nearby solves it. You know that idea from the big internet too."],
      maker: ["Hoe snel het herstel gaat, hangt af van hoe vaak buren elkaar iets laten horen. Doorgevers doen dat elke paar tientallen seconden. Een slapende sensor merkt pas bij zijn volgende bericht dat zijn ouder weg is, en zoekt dan een nieuwe. Dat kan minuten duren.", "How fast the repair goes depends on how often neighbours let each other know they are there. Relays do that every few dozen seconds. A sleeping sensor only notices at its next message that its parent is gone, and then looks for a new one. That can take minutes."]
    },
    {
      kop: ["Wat je er thuis aan hebt", "What it means at home"],
      tekst: ["Werkt een sensor achter in huis slecht? Zet dan een slimme stekker halverwege, niet naast de sensor. Zet de hub niet in een metalen kast en niet pal naast je router. En begin met de apparaten dichtbij; bouw dan naar buiten toe. Geef het daarna een dag de tijd: het netwerk zoekt vanzelf uit welke route nu de beste is. Meteen alles verhuizen maakt het alleen maar onrustig.", "Does a sensor at the back of the house work badly? Then put a smart plug halfway, not next to the sensor. Do not put the hub in a metal cupboard or right next to your router. And start with the devices close by; then build outwards. Then give it a day: the network works out for itself which route is now best. Moving everything at once only makes it restless."],
      bouwer: ["Wifi en de zuinige radio delen dezelfde lucht. Een meter afstand tussen router en hub scheelt al veel. Let ook op het soort: een lamp met Zigbee geeft geen berichten door van een sensor met Thread. Het zijn twee netten naast elkaar.", "Wifi and the thrifty radio share the same air. One metre between the router and the hub already helps a lot. Also mind the type: a lamp with Zigbee does not pass on messages from a sensor with Thread. They are two nets side by side."],
      maker: ["Wifi-kanaal 1 ligt over de 802.15.4-kanalen 11 tot en met 14, kanaal 6 over 16 tot en met 19 en kanaal 11 over 21 tot en met 24. De kanalen 15, 20, 25 en 26 vallen ertussen of erbuiten. Kies er zo een als je hub dat toelaat, en liefst voordat je alles koppelt.", "Wifi channel 1 lies over 802.15.4 channels 11 to 14, channel 6 over 16 to 19 and channel 11 over 21 to 24. Channels 15, 20, 25 and 26 fall in between or outside. Choose one of those if your hub allows it, and preferably before you connect everything."]
    }
  ],
  proef: {
    w: "net-berichten-doorgeven-p",
    kop: ["Proefje: wie helpt mee?", "Try it: who helps?"],
    tekst: ["Je wilt een sterk netwerk in huis. Welke apparaten geven berichten van anderen door?", "You want a strong network at home. Which devices pass on messages from others?"],
    opdracht: ["Kies bij elk apparaat of het doorgeeft of slaapt.", "For each device choose whether it passes on or sleeps."]
  },
  vragen: [
    {
      q: ["Waarom geeft een raamsensor geen berichten door?", "Why does a window sensor not pass on messages?"],
      opts: [
        ["Hij slaapt bijna altijd", "It is asleep almost all the time"],
        ["Hij hangt te laag bij de grond", "It hangs too low to the ground"],
        ["Hij kent maar één woord", "It only knows one word"],
        ["Zijn radio kan alleen zenden", "Its radio can only send"]
      ],
      a: 0,
      why: ["Wie doorgeeft, moet altijd luisteren. Dat houdt een knoopcel niet lang vol.", "Passing on means always listening. A coin cell cannot keep that up for long."]
    },
    {
      q: ["Welke twee dingen maken een mesh sterker?", "Which two things make a mesh stronger?"],
      opts: [
        ["Meer stekkers en lampen aan de stroom", "More plugs and lamps on the power"],
        ["Een tweede weg naar elke plek", "A second way to every place"],
        ["Meer sensoren op batterijen", "More sensors on batteries"],
        ["De hub in een metalen kast zetten", "Putting the hub in a metal cupboard"]
      ],
      a: [0, 1],
      why: ["Doorgevers aan het stroomnet maken extra wegen. Slapende sensoren helpen niet mee, en metaal houdt radiogolven tegen.", "Relays on mains power create extra ways. Sleeping sensors do not help, and metal blocks radio waves."],
      kind: "multiple"
    },
    {
      q: ["Je sensor achter in de schuur doet het soms niet. Waar zet je een slimme stekker?", "Your sensor at the back of the shed sometimes fails. Where do you put a smart plug?"],
      opts: [
        ["Halverwege tussen de hub en de sensor", "Halfway between the hub and the sensor"],
        ["Vlak naast de sensor in de schuur", "Right next to the sensor in the shed"],
        ["Vlak naast de hub in de kamer", "Right next to the hub in the room"],
        ["In de kamer boven de hub", "In the room above the hub"]
      ],
      a: 0,
      why: ["Zo zijn beide stappen kort. Naast de sensor heeft de stekker hetzelfde slechte signaal.", "That keeps both steps short. Next to the sensor the plug has the same bad signal."]
    }
  ],
  kern: [
    ["In een mesh geven apparaten elkaars berichten door, zodat ze verder komen.", "In a mesh devices pass on each other’s messages, so they get further."],
    ["Apparaten met een stekker helpen mee, apparaten op een batterij slapen.", "Devices with a plug help, devices on a battery sleep."],
    ["Valt er één uit, dan zoekt het netwerk zelf een andere weg.", "If one drops out, the network finds another way by itself."]
  ]
});
