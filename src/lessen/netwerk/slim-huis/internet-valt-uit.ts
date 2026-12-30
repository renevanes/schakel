import { les } from '../../les.ts';

export default les({
  slug: "net-internet-valt-uit",
  titel: ["Als het internet uitvalt", "When the internet goes down"],
  doel: ["Ontdek welke slimme apparaten blijven werken zonder internet, en welke vraag je stelt voor je iets koopt.", "Discover which smart devices keep working without internet, and which question to ask before you buy."],
  leer: ["Een tik op je telefoon gaat soms eerst naar een datacenter ver weg, en dan pas naar de lamp naast je. Valt dat weg, dan doet de lamp niets. Apparaten die binnen je huis praten, werken door. Vraag dus vóór je koopt: werkt het ook zonder internet?", "A tap on your phone sometimes first goes to a data centre far away, and only then to the lamp beside you. If that drops out, the lamp does nothing. Devices that talk within your home keep working. So before you buy, ask: does it also work without the internet?"],
  kaarten: [
    {
      kop: ["Een omweg van duizend kilometer", "A detour of a thousand kilometres"],
      tekst: ["Je zit op de bank en tikt op je telefoon: lamp aan. Bij veel apparaten gaat die opdracht eerst je huis uit, naar een computer in een ander land. Die stuurt hem terug naar jouw huis. De lamp hangt twee meter verderop. Meestal merk je daar niets van, want het gaat in een fractie van een seconde. Maar gaat er ergens op die lange weg iets stuk, dan blijft de lamp uit, terwijl jij er vlak naast zit.", "You are on the sofa and tap your phone: lamp on. With many devices that command first leaves your house, to a computer in another country. That sends it back to your home. The lamp hangs two metres away. Usually you notice nothing, because it takes a fraction of a second. But if something breaks somewhere on that long way, the lamp stays off, while you are sitting right next to it."],
      bouwer: ["Voor de maker is dat handig: zijn computer in het datacenter (de cloud) weet altijd waar elk apparaat is, en de app werkt ook als je op vakantie bent. Voor jou is er een nadeel. Er zitten nu wel tien schakels tussen jou en je lamp, en ze moeten het allemaal doen.", "For the maker that is handy: its computer in the data centre (the cloud) always knows where each device is, and the app also works when you are on holiday. For you there is a drawback. There are now ten or so links between you and your lamp, and they all have to work."],
      maker: ["Schakels in een rij vermenigvuldigen hun kans op werken. Tien schakels die elk 99,9 procent van de tijd werken, geven samen 0,999¹⁰, ofwel 99 procent. Dat is ruim 3 dagen per jaar uitval. Lokaal blijven er twee of drie schakels over en gaat het ook sneller.", "Links in a row multiply their chance of working. Ten links that each work 99.9 percent of the time together give 0.999¹⁰, or 99 percent. That is over 3 days of failure per year. Locally two or three links are left and it is faster too."]
    },
    {
      kop: ["De dag dat bedden bleven staan", "The day beds got stuck"],
      tekst: ["Op 20 oktober 2025 ging het mis bij een groot datacenter in Amerika. Over de hele wereld deden slimme deurbellen, lampen en luidsprekers het niet meer. Er waren zelfs slimme bedden die te warm werden of rechtop bleven staan. Aan die apparaten zelf mankeerde niets. Ze wachtten op een antwoord dat niet kwam. Zo merkten mensen pas die dag hoeveel dingen in huis eigenlijk van één plek ver weg afhingen.", "On 20 October 2025 things went wrong at a large data centre in America. All over the world smart doorbells, lamps and speakers stopped working. There were even smart beds that got too warm or stayed upright. There was nothing wrong with the devices themselves. They were waiting for an answer that did not come. Only that day did people notice how many things at home really depended on one place far away."],
      bouwer: ["De storing zat bij Amazon Web Services, waar heel veel bedrijven hun computers huren. Met de apparaten zelf was niets mis. Ze konden alleen hun baas niet bereiken. Huizen waar lampen en sensoren rechtstreeks met een hub praatten, merkten er weinig van.", "The outage was at Amazon Web Services, where very many companies rent their computers. There was nothing wrong with the devices themselves. They just could not reach their boss. Homes where lamps and sensors talked directly to a hub noticed little of it."],
      maker: ["De oorzaak was een fout met DNS: namen werden niet meer in adressen vertaald, dus ook gezonde computers waren onvindbaar. De storing duurde ongeveer 15 uur. Eén afhankelijkheid die niemand op de doos zette, raakte zo tientallen merken tegelijk.", "The cause was a fault with DNS: names were no longer translated into addresses, so even healthy computers could not be found. The outage lasted about 15 hours. One dependency that nobody put on the box hit dozens of brands at once."]
    },
    {
      kop: ["Binnen blijven", "Staying inside"],
      tekst: ["Het kan ook anders. Praat je telefoon rechtstreeks met de lamp of met een hub in huis, dan is er geen internet nodig. Trek de internetkabel eruit, en het licht gaat nog steeds aan. Dat heet lokaal: alles gebeurt binnen je eigen muren. Het gaat vaak ook sneller, en niemand buiten je huis ziet wanneer jij het licht aandoet. Je kunt het zelf testen: zet wifi aan, maar trek de internetkabel los, en kijk wat er nog werkt.", "It can also be done differently. If your phone talks directly to the lamp or to a hub at home, no internet is needed. Pull out the internet cable, and the light still comes on. That is called local: everything happens within your own walls. It is often faster too, and nobody outside your home sees when you turn on the light. You can test it yourself: leave the wifi on, but unplug the internet cable, and see what still works."],
      bouwer: ["Ook de regels staan dan op de hub, zoals: gaat het raam open, dan de verwarming uit. Matter, Zigbee en Thread werken in huis zonder internet. Je wifi zelf werkt ook door als alleen de verbinding naar buiten weg is.", "The rules are then on the hub too, such as: if the window opens, turn off the heating. Matter, Zigbee and Thread work at home without the internet. Your wifi itself also keeps working if only the connection to the outside is gone."],
      maker: ["In het thuisnetwerk vinden apparaten elkaar met mDNS: een vraag aan iedereen, zonder server van buiten. De opdracht gaat dan rechtstreeks naar het lokale adres, meestal binnen 50 milliseconde. Een wekker of schema blijft lopen zolang de hub een eigen klok heeft.", "On the home network devices find each other with mDNS: a question to everyone, without an outside server. The command then goes straight to the local address, usually within 50 milliseconds. A timer or schedule keeps running as long as the hub has its own clock."]
    },
    {
      kop: ["Wat altijd moet werken", "What must always work"],
      tekst: ["Sommige dingen mogen nooit van internet afhangen: het licht op de trap, de voordeur, de rookmelder en de verwarming. Zorg dat je die ook met de hand kunt bedienen. Een sleutel, een knop aan de muur, een gewone schakelaar. Slim is dan een extraatje bovenop iets wat al werkt, en geen vervanging. Stel je voor dat het midden in de nacht is en alle schermen zwart zijn: kun je dan nog naar binnen en naar buiten?", "Some things must never depend on the internet: the light on the stairs, the front door, the smoke alarm and the heating. Make sure you can also operate those by hand. A key, a button on the wall, an ordinary switch. Smart is then an extra on top of something that already works, not a replacement. Imagine it is the middle of the night and all the screens are black: can you still get in and out?"],
      bouwer: ["Vraag je steeds af wat er gebeurt als het ding zijn baas kwijt is. Een goed slot blijft dan dicht en gaat open met een sleutel. Een goede thermostaat houdt de laatste temperatuur vast. Een goed ontwerp valt terug op iets eenvoudigs.", "Always ask yourself what happens when the thing loses its boss. A good lock then stays shut and opens with a key. A good thermostat keeps the last temperature. A good design falls back on something simple."],
      maker: ["Ontwerpers noemen dat fail-safe (bij uitval veilig) of graceful degradation (minder kunnen, maar blijven werken). Test het zelf: zet de router een kwartier uit en loop door je huis. Noteer wat het niet meer doet. Doe daarna hetzelfde met alleen de internetkabel eruit.", "Designers call that fail-safe or graceful degradation (able to do less, but still working). Test it yourself: switch the router off for a quarter of an hour and walk through your home. Note what no longer works. Then do the same with only the internet cable out."]
    },
    {
      kop: ["Vragen voor je iets koopt", "Questions before you buy"],
      tekst: ["Stel jezelf in de winkel vier vragen. Werkt het ook zonder internet? Moet ik een account maken? Hoelang komen er updates? En wat doet het nog als het bedrijf stopt? Kun je het antwoord nergens vinden, dan zegt dat ook iets. Een goedkope camera die na twee jaar niets meer doet, kost per jaar vaak meer dan een duurdere die tien jaar meegaat. Vraag het gerust aan de verkoper, of zoek op wat anderen erover schrijven.", "Ask yourself four questions in the shop. Does it also work without the internet? Do I have to make an account? How long will there be updates? And what does it still do if the company stops? If you cannot find the answer anywhere, that says something too. A cheap camera that stops working after two years often costs more per year than a dearer one that lasts ten. Feel free to ask the seller, or look up what others write about it."],
      bouwer: ["Er zijn echt bedrijven gestopt, en dan deden hun lampen of hubs van de ene op de andere dag niets meer. In Europa komt er een wet waardoor makers van apparaten met software moeten vertellen hoelang ze veiligheidsupdates geven. Kijk naar die datum zoals naar een houdbaarheidsdatum.", "Companies really have stopped, and then their lamps or hubs did nothing any more from one day to the next. In Europe a law is coming that makes makers of devices with software say how long they provide security updates. Look at that date as you would at a best-before date."],
      maker: ["Die wet is de Cyber Resilience Act. De meeste plichten gelden vanaf 11 december 2027; het melden van misbruikte lekken moest al vanaf 11 september 2026. Zet apparaten die geen updates meer krijgen in een apart netwerk, zoals het gastnetwerk, zodat een lek daar blijft.", "That law is the Cyber Resilience Act. Most duties apply from 11 December 2027; reporting exploited holes was already required from 11 September 2026. Put devices that no longer get updates in a separate network, such as the guest network, so a hole stays contained there."]
    }
  ],
  proef: {
    w: "net-internet-valt-uit-p",
    kop: ["Proefje: de kabel eruit", "Try it: unplug the cable"],
    tekst: ["Je internet valt uit, maar je wifi thuis staat nog aan. Wat werkt er nog?", "Your internet goes down, but your wifi at home is still on. What still works?"],
    opdracht: ["Kies wat blijft werken en wat niet.", "Choose what keeps working and what does not."]
  },
  vragen: [
    {
      q: ["Waarom deden veel slimme apparaten het op 20 oktober 2025 niet?", "Why did many smart devices stop working on 20 October 2025?"],
      opts: [
        ["Hun computers in het datacenter waren onbereikbaar", "Their computers in the data centre were unreachable"],
        ["Hun batterijen waren op dezelfde dag leeg", "Their batteries ran out on the same day"],
        ["De wifi in alle huizen viel tegelijk uit", "The wifi in all homes failed at the same time"],
        ["Er was een nieuwe wet die ze verbood", "There was a new law that banned them"]
      ],
      a: 0,
      why: ["De apparaten zelf waren heel. Ze wachtten op opdrachten van een computer die niemand kon vinden.", "The devices themselves were fine. They were waiting for commands from a computer nobody could find."]
    },
    {
      q: ["Wat betekent het als een lamp lokaal werkt?", "What does it mean if a lamp works locally?"],
      opts: [
        ["De opdracht blijft binnen je huis", "The command stays within your home"],
        ["De lamp is in de buurt gemaakt", "The lamp was made nearby"],
        ["De lamp werkt alleen overdag", "The lamp only works in daytime"],
        ["De opdracht gaat via een satelliet", "The command goes through a satellite"]
      ],
      a: 0,
      why: ["Er is dan geen datacenter nodig, dus ook geen internet.", "Then no data centre is needed, and so no internet either."]
    },
    {
      q: ["Welke drie vragen stel je voordat je een slim apparaat koopt?", "Which three questions do you ask before you buy a smart device?"],
      opts: [
        ["Werkt het ook zonder internet?", "Does it also work without the internet?"],
        ["Hoelang krijgt het updates?", "How long will it get updates?"],
        ["Wat doet het nog als de maker stopt?", "What does it still do if the maker stops?"],
        ["Welke kleur heeft de doos?", "What colour is the box?"]
      ],
      a: [0, 1, 2],
      why: ["Zo weet je of het ding over een paar jaar nog werkt en veilig is.", "That tells you whether the thing will still work and be safe in a few years."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Bij veel slimme apparaten gaat elke opdracht via een datacenter ver weg.", "With many smart devices every command goes through a data centre far away."],
    ["Apparaten die lokaal werken, doen het ook zonder internet.", "Devices that work locally also do so without the internet."],
    ["Zorg dat licht, deur en verwarming ook met de hand werken.", "Make sure light, door and heating also work by hand."]
  ]
});
