import { les } from '../../les.ts';

export default les({
  slug: "app-de-slimme-meter",
  titel: ["De slimme meter en je stroom thuis", "The smart meter and your power at home"],
  doel: ["Ontdek hoe de slimme meter stroom in twee richtingen meet, waarom pieken het net belasten en hoe slimme apparaten thuis helpen.", "Discover how the smart meter measures power in two directions, why peaks strain the grid and how smart devices at home help."],
  leer: ["Een slimme meter meet zowel gebruik als teruglevering; door apparaten te laten draaien als er zon of ruimte is, blijft het stroomnet in balans.", "A smart meter measures both use and feed-in; running appliances when there is sun or spare capacity keeps the power grid balanced."],
  kaarten: [
    {
      kop: ["Een teller die twee kanten op telt", "A meter that counts both ways"],
      tekst: ["Vroeger liep stroom maar één kant op: van de centrale naar jouw meterkast, waar een schijfje ronddraaide. Met zonnepanelen op het dak gaat stroom op zonnige dagen ook de andere kant op, terug de straat in. Een slimme meter meet precies hoeveel stroom er binnenkomt én hoeveel er teruggaat. Op een zonnige middag kun je het getal voor teruglevering zelf zien oplopen.", "In the past electricity flowed only one way: from the power station to your meter cupboard, where a little disc spun round. With solar panels on the roof, on sunny days power also flows the other way, back into the street. A smart meter measures exactly how much power comes in and how much goes back. On a sunny afternoon you can watch the number for power sent back go up yourself."],
      bouwer: ["De meter meet voortdurend spanning en stroomsterkte, rekent het vermogen in watt uit en telt de energie op in kilowattuur (kWh). Hij houdt aparte tellers bij voor afname en teruglevering, vaak ook voor dag- en nachttarief.", "The meter continuously measures voltage and current, calculates power in watts and adds up energy in kilowatt-hours (kWh). It keeps separate counters for import and export, often for day and night rates too."],
      maker: ["Een kleine microcontroller in de meter bemonstert spanning en stroom duizenden keren per seconde en rekent zo ook bij apparaten met schakelende voedingen het werkelijke vermogen nauwkeurig uit: op elk moment spanning keer stroom, en daarvan het gemiddelde.", "A tiny microcontroller in the meter samples voltage and current thousands of times per second and so accurately calculates real power even for devices with switched-mode power supplies: voltage times current at every moment, then the average of that."]
    },
    {
      kop: ["Wat de meter doorgeeft — en wat jij zelf uitleest", "What the meter sends — and what you read yourself"],
      tekst: ["De slimme meter kan je meterstanden automatisch doorgeven aan de netbeheerder en je leverancier, meestal via het mobiele netwerk. Daarnaast zit er een eigen stekkerpoortje op de meter waarop je zelf een klein apparaatje kunt aansluiten. Zo zie je direct op je telefoon hoeveel stroom je huis op dit moment verbruikt, helemaal zonder cloud als je dat wilt.", "The smart meter can send your readings automatically to the grid operator and supplier, usually over the mobile network. It also has a dedicated plug-in port where you can attach a small device yourself. That lets you see live on your phone how much power your home is using right now, completely without a cloud if you want."],
      bouwer: ["Die lokale aansluiting heet de P1-poort: elke seconde stuurt de meter daar een korte tekstregel met het actuele vermogen over een eenvoudige seriële verbinding. Een klein bordje zoals een ESP32 kan die regel lezen.", "That local socket is called the P1 port: every second the meter sends a short text line with current power over a simple serial connection. A small board such as an ESP32 can read that line."],
      maker: ["De netbeheerder krijgt geen lijst van welke apparaten je gebruikt, maar kwartierwaarden kunnen wel patronen verraden (wanneer je thuis bent). Daarom kun je automatisch uitlezen op afstand laten uitzetten en zelf lokaal via P1 meten.", "The grid operator gets no list of which appliances you run, yet quarter-hour readings can reveal patterns (when you are home). That is why you can switch off automatic remote reading and measure locally via P1 instead."]
    },
    {
      kop: ["Spitsuur op de kabel in de straat", "Rush hour on the street cable"],
      tekst: ["De kabel in je straat kan maar een beperkte hoeveelheid stroom aan. Zetten heel veel buren om zes uur ’s avonds tegelijk hun inductieplaat, warmtepomp en autolader aan, dan ontstaat er een piek. En op een stralende zondagmiddag leveren alle zonnepanelen tegelijk stroom terug, waardoor de spanning in de straat te hoog kan oplopen. Vergelijk het met de weg naar het strand: breed genoeg, tot iedereen tegelijk gaat.", "The cable in your street can only carry a limited amount of power. If lots of neighbours switch on their induction hob, heat pump and car charger all at six in the evening, a peak builds up. And on a bright Sunday afternoon all solar panels feed power back at once, which can push street voltage too high. Compare it with the road to the beach: wide enough, until everyone goes at once."],
      bouwer: ["Als de spanning in de straat boven ongeveer 253 volt uitkomt, schakelt de omvormer van je zonnepanelen zichzelf uit veiligheid even uit. Dan gaat zonnestroom verloren omdat de wijkkabel vol zit.", "When street voltage rises above roughly 253 volts, your solar inverter switches itself off briefly for safety. Solar power is then wasted because the neighbourhood cable is full."],
      maker: ["Dat heet netcongestie: opwek en gebruik vallen steeds vaker niet samen in de tijd. Dikkere kabels en transformatorhuisjes helpen, maar kosten jaren werk; slim spreiden van grote verbruikers helpt vandaag al.", "That is called grid congestion: generation and use increasingly miss each other in time. Thicker cables and substations help, yet take years to build; smartly spreading large loads helps today already."]
    },
    {
      kop: ["Slim sturen: gebruiken wanneer er ruimte is", "Smart steering: using power when there is room"],
      tekst: ["Door grote apparaten te laten draaien als je eigen panelen stroom maken of ’s nachts als het rustig is op het net, ontlast je de kabel en bespaar je vaak geld. Een autolader of thuisbatterij die naar je slimme meter luistert, kan het vermogen automatisch omlaag draaien zodra de oven aangaat. Jij merkt er niets van: de auto is de volgende ochtend gewoon vol.", "Running big appliances while your own panels generate power or at night when the grid is quiet eases pressure on the cable and often saves money. A car charger or home battery that listens to your smart meter can automatically lower its power as soon as the oven turns on. You notice nothing: the car is simply full the next morning."],
      bouwer: ["Dat automatisch aanpassen van het laadvermogen heet load balancing (lastverdeling). De hoofdzekering in je meterkast klapt er dan niet uit, ook al heb je veel elektrische apparaten in huis.", "Automatically adjusting charging power is called load balancing. Your main fuse in the meter cupboard will not trip, even with many electric appliances at home."],
      maker: ["Met een lokaal regelprogramma (bijvoorbeeld op een klein bordje aan de P1-poort) werkt zo’n sturing precies als een regellus uit Zelf apparaten maken: meten, vergelijken met een grens en bijsturen.", "With a local control program (for example on a small board attached to the P1 port) this works just like a control loop from Make your own devices: measure, compare with a limit and adjust."]
    },
    {
      kop: ["Een voorbeeld: een zonnige dag", "An example: a sunny day"],
      tekst: ["’s Ochtends om zeven uur gebruik je stroom voor ontbijt en douche: de meter telt naar binnen. Om twaalf uur maken de panelen meer dan je gebruikt: de meter telt naar buiten. Om zes uur ’s avonds kook je en laad je de auto: hij telt weer naar binnen, en flink. Aan het eind van de dag heeft de meter twee tellers: wat erin kwam en wat eruit ging.", "At seven in the morning you use power for breakfast and the shower: the meter counts inwards. At twelve o’clock the panels make more than you use: the meter counts outwards. At six in the evening you cook and charge the car: it counts inwards again, and a lot. At the end of the day the meter has two counters: what came in and what went out."],
      bouwer: ["Zet je de wasmachine om twaalf uur aan in plaats van om zes uur, dan gebruik je je eigen zonnestroom. Dat scheelt geld en het helpt de kabel in de straat.", "If you start the washing machine at twelve instead of six, you use your own solar power. That saves money and helps the cable in the street."],
      maker: ["De meter geeft elke seconde of elke paar seconden een bericht via het stekkerpoortje (P1-poort): stroom erin, stroom eruit, en per fase het vermogen. Een thuisbatterij of slimme lader kan daar direct op sturen.", "The meter sends a message every second or every few seconds through its port (P1 port): power in, power out, and the power per phase. A home battery or smart charger can steer on that directly."]
    },
    {
      kop: ["Een prijs per uur", "A price per hour"],
      tekst: ["Met een gewoon contract betaal je voor elke kilowattuur dezelfde prijs, de hele dag. Er zijn ook contracten waarbij de prijs elk uur anders is, net als op de markt waar stroom wordt verhandeld. Op een zonnige middag of een winderige nacht is stroom dan goedkoop, op een koude windstille avond duur. Wie de vaatwasser en de auto op de goedkope uren laat draaien, betaalt minder.", "With an ordinary contract you pay the same price for every kilowatt-hour, all day. There are also contracts where the price is different every hour, just like on the market where electricity is traded. On a sunny afternoon or a windy night electricity is then cheap, on a cold windless evening expensive. Whoever runs the dishwasher and the car on the cheap hours pays less."],
      bouwer: ["Zo’n contract heet een dynamisch contract. De slimme meter is nodig, omdat hij per kwartier meet hoeveel je gebruikt. Apps en sommige apparaten kunnen zelf de goedkoopste uren kiezen.", "Such a contract is called a dynamic contract. The smart meter is needed, because it measures per quarter of an hour how much you use. Apps and some devices can choose the cheapest hours themselves."],
      maker: ["De prijzen volgen de day-aheadmarkt, waar een dag vooraf per uur (sinds 2025 per kwartier) de prijs voor de volgende dag wordt bepaald. Daarbovenop komen energiebelasting, btw en een opslag van de leverancier, die per kilowattuur gelijk blijven. Het voordeel hangt dus af van hoeveel je verschuift.", "Prices follow the day-ahead market, where a day ahead the price per hour (since 2025 per quarter hour) for the next day is set. On top come energy tax, VAT and a supplier markup, which stay the same per kilowatt-hour. So the benefit depends on how much you shift."]
    },
    {
      kop: ["Wie mag je meterstanden zien?", "Who may see your meter readings?"],
      tekst: ["Uit je stroomgebruik per kwartier valt veel af te lezen: wanneer je opstaat, wanneer je weg bent en wanneer je kookt. Daarom mag de netbeheerder zulke gedetailleerde gegevens niet zomaar opvragen. Zonder jouw toestemming krijgt hij alleen een paar standen per jaar. Een leverancier of app die meer wil zien, moet het je eerst vragen, en die toestemming kun je weer intrekken.", "A lot can be read from your electricity use per quarter hour: when you get up, when you are away and when you cook. That is why the grid operator may not simply request such detailed data. Without your permission it only gets a few readings a year. A supplier or app that wants to see more has to ask you first, and you can withdraw that permission again."],
      bouwer: ["Je kunt de meter ook zelf uitlezen via een poortje aan de voorkant. Dan blijven de gegevens in huis. Dat poortje geeft geen opdrachten terug: je kunt de meter er alleen mee lezen, niet mee veranderen.", "You can also read the meter yourself through a small port on the front. Then the data stays at home. That port takes no commands: you can only read the meter with it, not change it."],
      maker: ["De P1-poort geeft elke seconde (bij DSMR 5) een telegram met standen en actueel vermogen, en is optisch gescheiden en eenrichtingsverkeer. Netbeheerders mogen zonder toestemming dagstanden alleen voor beperkte doelen gebruiken; kwartierwaarden vragen expliciete toestemming, zoals de AVG en de Energiewet voorschrijven.", "The P1 port gives a telegram with readings and current power every second (with DSMR 5), and is optically isolated and one-way. Without consent grid operators may only use daily readings for limited purposes; quarter-hour values require explicit consent, as the GDPR and the Energy Act prescribe."]
    }
  ],
  proef: {
    w: "slimmemeter",
    kop: ["Proefje: het stroomnet thuis in balans", "Try it: keeping your home grid balanced"],
    tekst: ["Kies bij elke gewoonte of hij het stroomnet helpt in balans te blijven of juist een piek veroorzaakt.", "For each habit choose whether it helps keep the power grid balanced or causes a peak."],
    opdracht: ["Beoordeel alle vijf gewoonten goed.", "Judge all five habits correctly."]
  },
  vragen: [
    {
      q: ["Waarom schakelt een zonnepaneel-omvormer zich op een hele zonnige middag soms even uit?", "Why does a solar inverter sometimes switch itself off briefly on a very sunny afternoon?"],
      opts: [
        ["De spanning op de kabel in de straat loopt te hoog op", "The voltage on the street cable rises too high"],
        ["De zonnepanelen zijn dan helemaal vol met opgeslagen stroom", "The solar panels are then completely full of stored power"],
        ["De slimme meter mag overdag geen stroom terugtellen", "The smart meter is not allowed to count exported power by day"],
        ["Een omvormer werkt alleen als er wolken voor de zon zitten", "An inverter works only when clouds cover the sun"]
      ],
      a: 0,
      why: ["Als veel huizen tegelijk terugleveren op een volle kabel stijgt de spanning; boven de veilige grens stopt de omvormer tijdelijk.", "When many homes export at once into a full cable the voltage rises; above the safe limit the inverter pauses."]
    },
    {
      q: ["Hoe kun je het actuele stroomverbruik van je huis zien zonder gegevens naar een cloud te sturen?", "How can you see your home’s live electricity use without sending data to a cloud?"],
      opts: [
        ["Via een eigen apparaatje op het lokale poortje (P1) van de meter", "Through your own small device on the meter’s local port (P1)"],
        ["Door de hoofdschakelaar in de meterkast steeds aan en uit te zetten", "By switching the main breaker in the meter cupboard on and off"],
        ["Alleen door elke week de energieleverancier op te bellen", "Only by phoning the energy supplier every single week"],
        ["Dat kan niet: een slimme meter werkt alleen via een cloudaccount", "That is not possible: a smart meter works only through a cloud account"]
      ],
      a: 0,
      why: ["De lokale P1-poort geeft elke seconde het verbruik en de teruglevering direct in je eigen huis door.", "The local P1 port outputs live import and export every second right inside your own home."]
    },
    {
      q: ["Welke twee keuzes helpen om pieken op het stroomnet in de straat te verkleinen?", "Which two choices help reduce peaks on the street power grid?"],
      opts: [
        ["De wasmachine laten draaien wanneer je eigen zonnepanelen stroom leveren", "Running the washing machine while your own solar panels produce power"],
        ["De elektrische auto ’s nachts rustig opladen in plaats van om zes uur", "Charging an electric car calmly at night instead of at six in the evening"],
        ["Kookplaat, oven, droger en autolader allemaal tegelijk aanzetten", "Turning on the hob, oven, dryer and car charger all at once"],
        ["Op zonnige middagen alle apparaten uitlaten tot het avondspitsuur", "Leaving every appliance off on sunny afternoons until the evening peak"]
      ],
      a: [0, 1],
      why: ["Stroom gebruiken wanneer er zon is of ’s nachts wanneer het net rustig is, vlakt de pieken af.", "Using power when there is sun or at night when the grid is quiet flattens out the peaks."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een slimme meter meet zowel de stroom die je afneemt als de zonnestroom die je teruglevert.", "A smart meter measures both the electricity you draw and the solar power you export."],
    ["Via het lokale P1-poortje lees je je actuele verbruik direct in huis uit, ook zonder cloud.", "Through the local P1 port you read your live electricity use directly at home, even without a cloud."],
    ["Grote verbruikers laten draaien bij zon of ’s nachts voorkomt spitsuur op de kabel in de straat.", "Running heavy appliances in sunshine or at night prevents rush hour on the street cable."]
  ]
});
