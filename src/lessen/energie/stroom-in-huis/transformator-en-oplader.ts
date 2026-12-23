import { les } from '../../les';

export default les({
  slug: "app-transformator-en-oplader",
  titel: ["Transformator en oplader", "Power transformer and charger"],
  doel: ["Ontdek hoe een transformator spanning omhoog of omlaag zet met twee spoelen, en hoe een lader dat slim doet.", "Discover how a power transformer steps voltage up or down with two coils, and how a charger does it cleverly."],
  leer: ["Een transformator heeft twee spoelen om één ijzeren kern. Wisselstroom in de eerste spoel maakt een wisselend magneetveld, en dat duwt stroom in de tweede. Heeft de tweede minder wikkelingen, dan komt er minder spanning uit.", "A power transformer has two coils around one iron core. Alternating current in the first coil makes a changing magnetic field, and that pushes current in the second. If the second has fewer turns, less voltage comes out."],
  kaarten: [
    {
      kop: ["Twee spoelen, één kern", "Two coils, one core"],
      tekst: ["Wikkel draad om een ijzeren ring: dat is een spoel. Wikkel er nog een draad omheen, los van de eerste. Stuur wisselstroom door de eerste, en er komt ook spanning uit de tweede, terwijl de draden elkaar niet raken. Het ijzer in het midden geeft de energie dus door, zonder dat er een draad aan te pas komt. Zo werkt ook een elektrische tandenborstel die oplaadt in een plastic houder: daar zit alleen lucht en kunststof tussen.", "Wind wire around an iron ring: that is a coil. Wind another wire around it, separate from the first. Send alternating current through the first, and voltage also comes out of the second, while the wires do not touch. So the iron in the middle passes on the energy, without any wire between them. An electric toothbrush charging in a plastic holder works the same way: there is only air and plastic in between."],
      bouwer: ["De stroom in de eerste spoel maakt een magneetveld in het ijzer. Omdat de stroom steeds omkeert, keert het veld ook om. Een veranderend magneetveld duwt stroom in elke draad eromheen: zo krijgt de tweede spoel spanning.", "The current in the first coil makes a magnetic field in the iron. Because the current keeps reversing, the field reverses too. A changing magnetic field pushes current in every wire around it: that is how the second coil gets voltage."],
      maker: ["Dat duwen heet inductie, ontdekt door Faraday in 1831. Met gelijkstroom werkt het niet: een veld dat niet verandert, duwt niets. Daarom kan een transformator alleen wisselstroom omzetten.", "That pushing is called induction, discovered by Faraday in 1831. With direct current it does not work: a field that does not change pushes nothing. That is why a power transformer can only convert alternating current."]
    },
    {
      kop: ["Wikkelingen tellen", "Counting turns"],
      tekst: ["Hoeveel spanning eruit komt, hangt af van het aantal wikkelingen. Heeft de tweede spoel half zoveel wikkelingen, dan komt er half zoveel spanning uit. Twee keer zoveel wikkelingen geeft twee keer zoveel spanning. Gratis is het niet: gaat de spanning omhoog, dan gaat de stroom die je eruit kunt halen omlaag. Het lijkt op de versnellingen van een fiets: lichter trappen of sneller gaan, maar niet allebei tegelijk.", "How much voltage comes out depends on the number of turns. If the second coil has half as many turns, half as much voltage comes out. Twice as many turns gives twice as much voltage. It is not free: if the voltage goes up, the current you can draw goes down. It is like the gears of a bike: easier pedalling or going faster, but not both at once."],
      bouwer: ["Spanning uit gedeeld door spanning in is gelijk aan wikkelingen uit gedeeld door wikkelingen in. Van 230 naar 12 volt vraagt dus ongeveer twintig keer minder wikkelingen aan de uitgang.", "Voltage out divided by voltage in equals turns out divided by turns in. From 230 to 12 volts therefore needs about twenty times fewer turns at the output."],
      maker: ["Wat je aan spanning wint, verlies je aan stroom: het vermogen blijft bijna gelijk. Een transformator die 230 volt naar 23 volt zet, geeft aan de uitgang tien keer zoveel stroom als hij aan de ingang trekt.", "What you gain in voltage you lose in current: the power stays almost the same. A power transformer that turns 230 volts into 23 volts gives ten times as much current at the output as it draws at the input."]
    },
    {
      kop: ["De zware oude lader", "The heavy old charger"],
      tekst: ["Vroeger was een lader een zwaar blok met een transformator erin, gevolgd door een gelijkrichter. Hij werd warm en zoemde zachtjes, omdat het ijzer vijftig keer per seconde meetrilde. Voelde zo’n blok warm aan terwijl er niets aan hing, dan was dat verspilde stroom. Een oud radiootje of een kerstverlichting heeft er soms nog een. Aan het gewicht herken je hem meteen: ze zijn verrassend zwaar voor hun grootte.", "In the past a charger was a heavy block with a power transformer inside, followed by a rectifier. It got warm and hummed softly, because the iron vibrated along fifty times per second. If such a block felt warm with nothing attached, that was wasted power. An old radio or a set of Christmas lights sometimes still has one. You recognise it at once by the weight: they are surprisingly heavy for their size."],
      bouwer: ["Bij 50 hertz is veel ijzer nodig om het magneetveld te dragen. Daarom waren die laders zo zwaar. Ze gebruikten ook stroom als er niets aan hing.", "At 50 hertz a lot of iron is needed to carry the magnetic field. That is why those chargers were so heavy. They also used power when nothing was connected."],
      maker: ["Het zoemen van 100 hertz komt van het ijzer dat bij elke top van het veld een heel klein beetje krimpt, twee keer per golf. Dat heet magnetostrictie.", "The 100-hertz hum comes from the iron shrinking a tiny bit at every peak of the field, twice per wave. That is called magnetostriction."]
    },
    {
      kop: ["De slimme lichte lader", "The clever light charger"],
      tekst: ["Een lader van nu is klein en licht. Hij maakt eerst gelijkspanning van het stopcontact, hakt die dan heel snel aan en uit, en stuurt dat door een piepklein transformatortje. Daarna maakt hij er weer gelijkspanning van. Dat klinkt als een omweg, maar hij wordt er veel zuiniger van en past in je broekzak. Bovendien werkt dezelfde lader in bijna elk land, ook als het stopcontact daar een andere spanning heeft.", "A charger today is small and light. It first makes direct voltage from the socket, then chops it on and off very fast, and sends that through a tiny power transformer. After that it makes direct voltage from it again. It sounds like a detour, but it makes the charger much more economical and it fits in your pocket. The same charger also works in almost every country, even if the socket there has a different voltage."],
      bouwer: ["Hoe sneller de stroom wisselt, hoe kleiner de transformator mag zijn. Een moderne lader hakt honderdduizenden keren per seconde. Een chip meet de uitgang en past aan hoe lang hij steeds aanzet.", "The faster the current changes, the smaller the power transformer may be. A modern charger chops hundreds of thousands of times per second. A chip measures the output and adjusts how long it switches on each time."],
      maker: ["Zo’n lader heet een schakelende voeding. Nieuwe laders gebruiken stroomdeurtjes van galliumnitride, die nog sneller kunnen schakelen met minder warmte; daardoor past 65 watt in een stekker.", "Such a charger is called a switch-mode power supply. New chargers use valves made of gallium nitride, which can switch even faster with less heat; that is how 65 watts fits in a plug."]
    },
    {
      kop: ["Praten met je telefoon", "Talking to your phone"],
      tekst: ["Een snellader geeft niet zomaar veel stroom. Eerst praat hij via de kabel met je telefoon: wat kun je aan? Pas daarna gaat hij naar een hogere spanning, zodat er meer vermogen door dezelfde dunne kabel past. Geeft een van de twee geen antwoord, dan blijft het bij de gewone, langzame stand. Daarom kan een snelle lader geen kwaad voor een oude telefoon: die krijgt nooit meer dan hij vraagt.", "A fast charger does not just give a lot of current. First it talks to your phone through the cable: what can you handle? Only then does it go to a higher voltage, so more power fits through the same thin cable. If one of the two does not answer, it stays at the normal, slow setting. That is why a fast charger does no harm to an old phone: it never gets more than it asks for."],
      heel: ['bouwer'], bouwer: ["Bij usb-c begint elke lader op 5 volt. Telefoon en lader spreken af of het 9, 15 of 20 volt mag worden. Hogere spanning bij dezelfde stroom geeft meer watt zonder dat de kabel heet wordt.", "With USB-C every charger starts at 5 volts. Phone and charger agree whether it may become 9, 15 or 20 volts. Higher voltage at the same current gives more watts without the cable getting hot."],
      maker: ["Die afspraak heet USB Power Delivery. Een chipje in de stekker van een goede kabel vertelt ook hoeveel stroom de kabel zelf aankan, tot 5 ampère.", "That agreement is called USB Power Delivery. A chip in the plug of a good cable also tells how much current the cable itself can handle, up to 5 amps."]
    },
    {
      kop: ["Eén kabel voor bijna alles", "One cable for almost everything"],
      tekst: ["Met één soort stekker kun je nu een telefoon, een koptelefoon en een laptop laden. Dat komt doordat lader en apparaat eerst afspreken hoeveel spanning het mag zijn. Een koptelefoon krijgt 5 volt, een telefoon misschien 9 volt, een laptop 20 volt of meer. Daardoor kan dezelfde kabel een klein beetje of heel veel vermogen dragen, tot wel 240 watt.", "With one kind of plug you can now charge a phone, headphones and a laptop. That is because the charger and the device first agree how much voltage it may be. Headphones get 5 volts, a phone perhaps 9 volts, a laptop 20 volts or more. That way the same cable can carry a little or a lot of power, up to 240 watts."],
      bouwer: ["Die stekker heet USB-C, en sinds 2024 moeten nieuwe telefoons en veel andere apparaten in Europa hem hebben. Voor de hoogste vermogens moet ook de kabel goed genoeg zijn: daarin zit dan een klein chipje dat zegt wat hij aankan.", "That plug is called USB-C, and since 2024 new phones and many other devices in Europe have to have it. For the highest power the cable also has to be good enough: then it contains a small chip that says what it can handle."],
      maker: ["USB Power Delivery spreekt via de CC-draad vaste spanningen af (5, 9, 15, 20 volt) en sinds versie 3.1 ook 28, 36 en 48 volt, tot 5 ampère: 240 watt. Kabels voor meer dan 3 ampère hebben een e-marker-chip. PPS laat de telefoon de spanning in stapjes van 20 millivolt kiezen, zodat hij minder warmte zelf hoeft om te zetten.", "USB Power Delivery agrees fixed voltages over the CC wire (5, 9, 15, 20 volts) and since version 3.1 also 28, 36 and 48 volts, up to 5 amperes: 240 watts. Cables for more than 3 amperes have an e-marker chip. PPS lets the phone choose the voltage in steps of 20 millivolts, so it has to convert less heat itself."]
    },
    {
      kop: ["Laden zonder draad", "Charging without a wire"],
      tekst: ["Op een laadplaatje laadt je telefoon zonder stekker. In het plaatje zit een spoel waar wisselstroom door gaat, en in de telefoon zit ook een spoel. Net als bij een transformator ontstaat er in de tweede spoel stroom, alleen zit er nu lucht tussen in plaats van ijzer. Daardoor gaat er meer verloren en wordt het geheel warmer dan laden met een kabel.", "On a charging pad your phone charges without a plug. The pad contains a coil with alternating current running through it, and the phone has a coil too. Just like with a power transformer, current appears in the second coil, only now there is air between them instead of iron. That is why more is lost and the whole thing gets warmer than charging with a cable."],
      bouwer: ["De spoelen moeten goed boven elkaar liggen. Daarom hebben nieuwere telefoons magneetjes die ze op de goede plek trekken. Komt er een munt of sleutel tussen, dan wordt die heet; het plaatje merkt dat en stopt.", "The coils have to lie neatly on top of each other. That is why newer phones have small magnets that pull them into the right place. If a coin or key gets between them, it gets hot; the pad notices and stops."],
      maker: ["De Qi-standaard werkt rond 100 tot 200 kilohertz. Het rendement van stopcontact tot accu ligt op 60 tot 75 procent, tegen zo’n 85 tot 90 met een kabel. Qi2 voegt magnetische uitlijning toe. Vreemde metalen voorwerpen detecteert de lader door het verwachte en gemeten vermogensverlies te vergelijken (foreign object detection).", "The Qi standard works around 100 to 200 kilohertz. Efficiency from socket to battery is 60 to 75 percent, against about 85 to 90 with a cable. Qi2 adds magnetic alignment. The charger detects foreign metal objects by comparing expected and measured power loss (foreign object detection)."]
    }
  ],
  proef: {
    w: "trafo",
    kop: ["Wikkel de tweede spoel", "Wind the second coil"],
    tekst: ["De eerste spoel heeft 460 wikkelingen op 230 volt. Kies hoeveel wikkelingen de tweede spoel krijgt.", "The first coil has 460 turns on 230 volts. Choose how many turns the second coil gets."],
    opdracht: ["Maak 12 volt en daarna 5 volt.", "Make 12 volts and then 5 volts."]
  },
  vragen: [
    {
      q: ["Waarom werkt een transformator niet op gelijkstroom?", "Why does a power transformer not work on direct current?"],
      opts: [
        ["Alleen een veranderend magneetveld duwt stroom in de tweede spoel", "Only a changing magnetic field pushes current in the second coil"],
        ["Gelijkstroom is te zwak om door zo’n lange draad te komen", "Direct current is too weak to get through such a long wire"],
        ["Het ijzer wordt dan zo heet dat de spoel doorbrandt", "The iron then gets so hot that the coil burns through"],
        ["Gelijkstroom kan maar één kant op, en de tweede spoel ligt andersom", "Direct current only goes one way, and the second coil is wound the other way round"]
      ],
      a: 0,
      why: ["Een veld dat niet verandert, duwt niets.", "A field that does not change pushes nothing."]
    },
    {
      q: ["De tweede spoel heeft half zoveel wikkelingen als de eerste. Wat komt eruit?", "The second coil has half as many turns as the first. What comes out?"],
      opts: [
        ["Half zoveel spanning", "Half as much voltage"],
        ["Twee keer zoveel spanning", "Twice as much voltage"],
        ["Gelijkstroom", "Direct current"],
        ["Niets", "Nothing"]
      ],
      a: 0,
      why: ["De spanning volgt het aantal wikkelingen.", "The voltage follows the number of turns."]
    },
    {
      q: ["Waarom is een lader van nu zo licht?", "Why is a charger today so light?"],
      opts: [
        ["Hij hakt de stroom heel snel, zodat een piepkleine transformator genoeg is", "It chops the current very fast, so a tiny power transformer is enough"],
        ["Hij heeft geen transformator nodig omdat telefoons 230 volt aankunnen", "It needs no power transformer because phones can handle 230 volts"],
        ["Hij is van plastic in plaats van ijzer", "It is made of plastic instead of iron"],
        ["Hij geeft minder vermogen", "It gives less power"]
      ],
      a: 0,
      why: ["Hoe sneller het wisselt, hoe kleiner de transformator mag zijn.", "The faster it changes, the smaller the power transformer may be."]
    }
  ],
  kern: [
    ["Een transformator heeft twee spoelen om één ijzeren kern.", "A power transformer has two coils around one iron core."],
    ["De spanning volgt het aantal wikkelingen.", "The voltage follows the number of turns."],
    ["Een lader van nu hakt de stroom heel snel, zodat hij klein en licht kan zijn.", "A charger today chops the current very fast, so it can be small and light."]
  ]
});
