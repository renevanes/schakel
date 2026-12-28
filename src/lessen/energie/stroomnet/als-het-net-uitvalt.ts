import { les } from '../../les.ts';

export default les({
  slug: "energie-als-het-net-uitvalt",
  titel: ["Als het stroomnet uitvalt", "When the power grid fails"],
  doel: ["Ontdek hoe een storing een heel land zonder stroom zet, en hoe je zo’n net weer aan krijgt.", "Discover how a fault leaves a whole country without power, and how you get such a grid running again."],
  leer: ["Bij een grote storing schakelen beveiligingen na elkaar af, en elke stap maakt de volgende waarschijnlijker. Weer aanzetten gaat langzaam: eerst een centrale die zonder net kan starten, dan stukje voor stukje de rest, steeds in balans.", "In a big failure protections switch off one after another, and each step makes the next more likely. Switching back on goes slowly: first a power station that can start without the grid, then the rest piece by piece, always in balance."],
  kaarten: [
    {
      kop: ["Een heel land zonder stroom", "A whole country without power"],
      tekst: ["Op 28 april 2025, even na half één ’s middags, viel in Spanje en Portugal overal tegelijk de stroom uit. Treinen stonden stil, verkeerslichten gingen uit en pinnen kon niet meer. Er was geen kabel stukgetrokken en het stormde niet. Het net zelf raakte in de war, en dat ging zo snel dat niemand nog kon ingrijpen. Miljoenen mensen moesten ineens zonder licht, lift en telefoon verder.", "On 28 April 2025, shortly after half past twelve in the afternoon, the power failed everywhere at once in Spain and Portugal. Trains stood still, traffic lights went out and card payments stopped working. No cable had been torn apart and there was no storm. The grid itself got into trouble, and it went so fast that nobody could step in. Millions of people suddenly had to go on without light, lifts and phones."],
      bouwer: ["Om 12.33 uur viel het hele vasteland van Spanje en Portugal uit. In Frankrijk merkte alleen een klein gebied vlak bij de grens er kort iets van. Een storing waarbij een heel net uitvalt, heet een black-out.", "At 12:33 the whole mainland of Spain and Portugal went down. In France only a small area near the border briefly noticed anything. A failure in which an entire grid goes down is called a blackout."],
      maker: ["Het laatste rapport van de Europese netbeheerders verscheen in maart 2026. Het wijst niet één schuldige aan, maar meer oorzaken tegelijk: schommelingen in het net, te weinig middelen om de spanning laag te houden, verschillen in hoe installaties de spanning regelden en centrales die na elkaar afschakelden.", "The final report of the European grid operators appeared in March 2026. It does not name a single cause but several at once: swings in the grid, too few means to keep the voltage down, differences in how installations controlled the voltage, and power stations switching off one after another."]
    },
    {
      kop: ["Zoals een rij dominostenen", "Like a row of dominoes"],
      tekst: ["Elke centrale en elk zonnepark heeft een beveiliging. Wordt de spanning te hoog of te laag, dan koppelt hij zichzelf los, anders gaat hij stuk. Dat is verstandig, maar het heeft een nadeel. Wie loslaat, helpt ook niet meer mee om het net rustig te houden. Dan krijgt de volgende het moeilijker, en die laat ook los. Zo valt de ene steen de andere om, terwijl elke steen op zich precies deed wat hij moest doen.", "Every power station and every solar park has a protection. If the voltage gets too high or too low, it disconnects itself, otherwise it breaks. That is sensible, but it has a drawback. Whoever lets go no longer helps to keep the grid calm either. Then the next one has a harder time, and lets go too. So one domino topples the next, while each one did exactly what it was meant to do."],
      bouwer: ["Zo’n reeks heet een kettingreactie (cascade). In Spanje liep de spanning snel op. Installaties schakelden daarom af, waardoor de spanning nog verder opliep en er weer andere afschakelden. Doordat er zo veel stroom tegelijk wegviel, zakte daarna ook de frequentie.", "Such a series is called a cascade. In Spain the voltage rose quickly. Installations therefore switched off, which made the voltage rise even further, and others switched off again. Because so much power disappeared at once, the frequency then dropped as well."],
      maker: ["Netbeheerders rekenen daarom met de n-1-regel: het net moet blijven werken als één willekeurig onderdeel uitvalt. Een cascade begint als er in korte tijd meer wegvalt dan waar die regel rekening mee houdt. Zware draaiende generatoren geven tijd, want hun draaivaart vertraagt de val van de frequentie.", "Grid operators therefore work with the n-1 rule: the grid must keep working if any single part fails. A cascade starts when more drops out in a short time than that rule allows for. Heavy turning generators buy time, because their spin slows down the fall of the frequency."]
    },
    {
      kop: ["Loslaten om te redden", "Letting go to save the rest"],
      tekst: ["Gaat het in één gebied mis, dan maakt het net zich in stukken los. Dat klinkt streng, maar het redt de rest. Zo bleef in 2025 het licht in bijna heel Frankrijk aan, omdat de verbinding met Spanje zichzelf uitschakelde. Ook kan het net een deel van de wijken even afschakelen, zodat een ander deel stroom houdt. Je kent het van een schip met schotten: loopt er één ruimte vol water, dan blijft de rest droog.", "If things go wrong in one area, the grid splits itself into pieces. That sounds harsh, but it saves the rest. That is how the lights stayed on in almost all of France in 2025, because the link with Spain switched itself off. The grid can also briefly cut off some neighbourhoods, so that others keep their power. You know it from a ship with bulkheads: if one compartment floods, the rest stays dry."],
      bouwer: ["Een stuk net dat alleen verder draait, heet een eiland. Een eiland blijft alleen werken als er binnen dat stuk precies genoeg stroom gemaakt wordt. Wijken afschakelen om de balans te redden heet belasting afschakelen.", "A piece of grid that carries on alone is called an island. An island only keeps working if exactly enough electricity is made inside that piece. Cutting off neighbourhoods to save the balance is called load shedding."],
      maker: ["In Europa begint het automatisch afschakelen van gebruikers bij 49,0 hertz en gaat het in stappen door tot 48,0 hertz. Helpt dat niet, dan koppelen centrales zich rond 47,5 hertz los om hun machines te beschermen. Vanaf dat punt is een volledige uitval bijna niet meer te stoppen.", "In Europe the automatic cutting off of users starts at 49.0 hertz and continues in steps down to 48.0 hertz. If that does not help, power stations disconnect around 47.5 hertz to protect their machines. From that point a complete failure can hardly be stopped any more."]
    },
    {
      kop: ["Starten zonder stroom", "Starting without power"],
      tekst: ["Een grote centrale heeft zelf ook stroom nodig om te starten: voor pompen, kleppen en computers. Maar het net is leeg. Daarom begin je bij een centrale die het alleen kan. Bij een stuwmeer hoeft er maar een klep open: het water valt en de turbine draait. Of je leent stroom van een buurland waar het net nog werkt. Die eerste centrale helpt dan de volgende op gang, en die weer de volgende.", "A big power station needs electricity itself to start: for pumps, valves and computers. But the grid is dead. That is why you begin with a power station that can do it alone. At a reservoir only a valve has to open: the water falls and the turbine turns. Or you borrow power from a neighbouring country where the grid still works. That first power station then helps the next one get going, and that one the next."],
      bouwer: ["Starten zonder hulp van het net heet een zwarte start (black start). Behalve een stuwmeer kunnen ook sommige centrales op gas het, met een dieselmotor of een accu als aanzet. Spanje kreeg de eerste stroom al na tien minuten terug, via de verbinding met Frankrijk.", "Starting without help from the grid is called a black start. Besides a reservoir, some gas power stations can do it too, with a diesel engine or a battery to get going. Spain got its first power back after just ten minutes, through the link with France."],
      maker: ["Gewone omvormers van zonneparken volgen de golf van het net en kunnen dus niet beginnen als die er niet is. Netvormende omvormers (grid-forming) maken zelf een golf van 50 hertz. Samen met een grote accu kunnen ze een stuk net opstarten en helpen ze de spanning en de frequentie rustig te houden.", "Ordinary inverters of solar parks follow the wave of the grid, so they cannot begin when there is none. Grid-forming inverters make a 50 hertz wave themselves. Together with a big battery they can start up a piece of grid and help keep the voltage and the frequency calm."]
    },
    {
      kop: ["Stukje voor stukje weer aan", "Back on, piece by piece"],
      tekst: ["Zet je alles tegelijk aan, dan valt het net meteen weer uit. Elke wijk die je aansluit, vraagt in één klap veel stroom: alle koelkasten en pompen starten tegelijk. Dus gaat het om en om: een beetje meer stroom maken, een wijk erbij, wachten tot het rustig is. Daarna knoop je de stukken net aan elkaar. Haast helpt hier niet: valt het weer uit, dan moet je helemaal van voren af aan beginnen.", "If you switch on everything at once, the grid fails again straight away. Every neighbourhood you connect asks for a lot of power in one go: all fridges and pumps start at the same moment. So it goes in turns: make a little more power, add a neighbourhood, wait until it is calm. Then you tie the pieces of grid together. Haste does not help here: if it fails again, you have to start all over."],
      bouwer: ["In Spanje stonden rond vier uur ’s nachts alle grote stations van het net weer onder spanning. Om zeven uur ’s ochtends had bijna iedereen weer stroom. Twee stukken net mag je pas verbinden als hun golven precies gelijk op gaan.", "In Spain all high-voltage substations were live again around four in the morning. At seven almost everyone had power again. You may only connect two pieces of grid when their waves go up and down exactly together."],
      maker: ["Voor het koppelen moeten spanning, frequentie en fase aan beide kanten bijna gelijk zijn. Een apparaat wacht op dat moment. Koppel je te vroeg, dan loopt er een enorme stroom tussen de twee stukken en slaan de beveiligingen meteen weer af. Om zeven uur was in Spanje 99,95 procent van de vraag weer geregeld.", "Before connecting, voltage, frequency and phase on both sides must be almost equal. A device waits for that moment. If you connect too early, a huge current flows between the two pieces and the protections trip again at once. At seven o’clock 99.95 per cent of demand in Spain was covered again."]
    },
    {
      kop: ["Wat je er thuis van merkt", "What you notice at home"],
      tekst: ["Bij een grote storing valt thuis meer uit dan je denkt. Wifi is meteen weg. Mobiel bellen werkt vaak nog een paar uur, zolang de accu’s van de zendmasten meegaan. Ook je zonnepanelen stoppen, zelfs als de zon schijnt. Handig om in huis te hebben: een zaklamp, een radio op batterijen, water, wat contant geld en een volle powerbank. Leg ze op een vaste plek.", "In a big failure more stops working at home than you think. Wi-Fi is gone at once. Mobile calls often keep working for a few hours, as long as the batteries of the masts last. Your solar panels stop too, even when the sun shines. Handy to have at home: a torch, a battery radio, water, some cash and a full power bank. Keep them in one fixed place."],
      bouwer: ["Zonnepanelen stoppen omdat hun omvormer het net volgt en zichzelf uitschakelt als het wegvalt. Dat beschermt monteurs die aan de draden werken. Met een speciale omvormer en een thuisaccu kan een huis wel los van het net verder draaien. Dat heet noodstroom.", "Solar panels stop because their inverter follows the grid and switches itself off when it disappears. That protects engineers working on the wires. With a special inverter and a home battery a house can carry on separately from the grid. That is called backup power."],
      maker: ["Een omvormer moet merken dat het net weg is, ook als er toevallig evenveel wordt opgewekt als verbruikt. Dat heet eilanddetectie: hij duwt de frequentie steeds een klein beetje opzij. Trekt een groot net die niet terug, dan is het er niet meer en schakelt hij af. Bij noodstroom maakt een schakelaar het huis eerst los van de straat.", "An inverter must notice that the grid is gone, even if by chance as much is generated as is used. That is called islanding detection: it keeps nudging the frequency a little to one side. If no large grid pulls it back, the grid is gone and it switches off. With backup power a switch first separates the house from the street."]
    }
  ],
  proef: {
    w: "netHerstart",
    kop: ["Zet het net weer aan", "Get the grid running again"],
    tekst: ["Het hele net is uitgevallen. Zet de stappen op volgorde om het weer op te starten.", "The whole grid is down. Put the steps in order to start it up again."],
    opdracht: ["Zet alle vijf de stappen op de goede plek.", "Put all five steps in the right place."]
  },
  vragen: [
    {
      q: ["Waarom kan een storing zich over een heel land verspreiden?", "Why can a fault spread across a whole country?"],
      opts: [
        ["Wie zichzelf loskoppelt, maakt het voor de volgende moeilijker", "Whoever disconnects makes it harder for the next one"],
        ["De stroom loopt achter elkaar door alle huizen, van deur tot deur", "The current runs through all the houses in turn, from door to door"],
        ["Monteurs zetten uit voorzorg alle centrales in het land uit", "Engineers switch off all power stations in the country as a precaution"],
        ["Een kapotte kabel trekt de kabels ernaast ook kapot", "A broken cable breaks the cables next to it as well"]
      ],
      a: 0,
      why: ["Elke centrale die wegvalt, helpt niet meer om het net rustig te houden. Zo ontstaat een kettingreactie.", "Every power station that drops out no longer helps to keep the grid calm. That creates a cascade."]
    },
    {
      q: ["Waarom is een stuwmeer handig om een leeg net op te starten?", "Why is a reservoir handy for starting up a dead grid?"],
      opts: [
        ["Het water valt vanzelf, daar is bijna geen stroom voor nodig", "The water falls by itself, which needs almost no power"],
        ["Een stuwmeer geeft altijd meer stroom dan het hele land nodig heeft", "A reservoir always gives more power than the whole country needs"],
        ["Water geleidt de stroom beter dan de kabels van het net dat kunnen", "Water conducts current better than the cables of the grid can"],
        ["De turbines van een stuwmeer draaien ook door als er geen water is", "The turbines of a reservoir keep turning even without water"]
      ],
      a: 0,
      why: ["De meeste centrales hebben zelf stroom nodig om te starten. Bij een stuwmeer hoeft er maar een klep open.", "Most power stations need electricity themselves to start. At a reservoir only a valve has to open."]
    },
    {
      q: ["Zet op volgorde: hoe ontstaat een kettingreactie in het net?", "Put in order: how does a cascade in the grid come about?"],
      opts: [
        ["De spanning in het net loopt te hoog op", "The voltage in the grid rises too high"],
        ["De beveiliging van één centrale koppelt hem los", "The protection of one power station disconnects it"],
        ["Het net wordt nog onrustiger", "The grid becomes even less stable"],
        ["Steeds meer centrales koppelen zich los", "More and more power stations disconnect"],
        ["Het hele net valt uit", "The whole grid goes down"]
      ],
      kind: "order",
      why: ["Elke stap maakt de volgende waarschijnlijker, en het gaat sneller dan mensen kunnen ingrijpen.", "Each step makes the next more likely, and it goes faster than people can step in."]
    }
  ],
  kern: [
    ["Beveiligingen die na elkaar afschakelen, kunnen een heel net laten uitvallen.", "Protections that switch off one after another can bring down a whole grid."],
    ["Weer opstarten begint bij een centrale die zonder net kan starten, zoals een stuwmeer.", "Starting up again begins with a power station that can start without the grid, such as a reservoir."],
    ["Je sluit het net stukje voor stukje aan, zodat vraag en aanbod steeds gelijk blijven.", "You connect the grid piece by piece, so that supply and demand stay equal all the time."]
  ]
});
