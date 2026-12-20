import { les } from '../../les';

export default les({
  slug: "app-transformator-en-oplader",
  titel: ["Transformator en oplader", "Power transformer and charger"],
  doel: ["Ontdek hoe een transformator spanning omhoog of omlaag zet met twee spoelen, en hoe een lader dat slim doet.", "Discover how a power transformer steps voltage up or down with two coils, and how a charger does it cleverly."],
  leer: ["Een transformator heeft twee spoelen om één ijzeren kern. Wisselstroom in de eerste spoel maakt een wisselend magneetveld, en dat duwt stroom in de tweede. Heeft de tweede minder wikkelingen, dan komt er minder spanning uit.", "A power transformer has two coils around one iron core. Alternating current in the first coil makes a changing magnetic field, and that pushes current in the second. If the second has fewer turns, less voltage comes out."],
  kaarten: [
    {
      kop: ["Twee spoelen, één kern", "Two coils, one core"],
      tekst: ["Wikkel draad om een ijzeren ring: dat is een spoel. Wikkel er nog een draad omheen, los van de eerste. Stuur wisselstroom door de eerste, en er komt ook spanning uit de tweede, terwijl de draden elkaar niet raken.", "Wind wire around an iron ring: that is a coil. Wind another wire around it, separate from the first. Send alternating current through the first, and voltage also comes out of the second, while the wires do not touch."],
      bouwer: ["De stroom in de eerste spoel maakt een magneetveld in het ijzer. Omdat de stroom steeds omkeert, keert het veld ook om. Een veranderend magneetveld duwt stroom in elke draad eromheen: zo krijgt de tweede spoel spanning.", "The current in the first coil makes a magnetic field in the iron. Because the current keeps reversing, the field reverses too. A changing magnetic field pushes current in every wire around it: that is how the second coil gets voltage."],
      maker: ["Dat duwen heet inductie, ontdekt door Faraday in 1831. Met gelijkstroom werkt het niet: een veld dat niet verandert, duwt niets. Daarom kan een transformator alleen wisselstroom omzetten.", "That pushing is called induction, discovered by Faraday in 1831. With direct current it does not work: a field that does not change pushes nothing. That is why a power transformer can only convert alternating current."]
    },
    {
      kop: ["Wikkelingen tellen", "Counting turns"],
      tekst: ["Hoeveel spanning eruit komt, hangt af van het aantal wikkelingen. Heeft de tweede spoel half zoveel wikkelingen, dan komt er half zoveel spanning uit. Twee keer zoveel wikkelingen geeft twee keer zoveel spanning.", "How much voltage comes out depends on the number of turns. If the second coil has half as many turns, half as much voltage comes out. Twice as many turns gives twice as much voltage."],
      bouwer: ["Spanning uit gedeeld door spanning in is gelijk aan wikkelingen uit gedeeld door wikkelingen in. Van 230 naar 12 volt vraagt dus ongeveer twintig keer minder wikkelingen aan de uitgang.", "Voltage out divided by voltage in equals turns out divided by turns in. From 230 to 12 volts therefore needs about twenty times fewer turns at the output."],
      maker: ["Wat je aan spanning wint, verlies je aan stroom: het vermogen blijft bijna gelijk. Een transformator die 230 volt naar 23 volt zet, geeft aan de uitgang tien keer zoveel stroom als hij aan de ingang trekt.", "What you gain in voltage you lose in current: the power stays almost the same. A power transformer that turns 230 volts into 23 volts gives ten times as much current at the output as it draws at the input."]
    },
    {
      kop: ["De zware oude lader", "The heavy old charger"],
      tekst: ["Vroeger was een lader een zwaar blok met een transformator erin, gevolgd door een gelijkrichter. Hij werd warm en zoemde zachtjes, omdat het ijzer vijftig keer per seconde meetrilde.", "In the past a charger was a heavy block with a power transformer inside, followed by a rectifier. It got warm and hummed softly, because the iron vibrated along fifty times per second."],
      bouwer: ["Bij 50 hertz is veel ijzer nodig om het magneetveld te dragen. Daarom waren die laders zo zwaar. Ze gebruikten ook stroom als er niets aan hing.", "At 50 hertz a lot of iron is needed to carry the magnetic field. That is why those chargers were so heavy. They also used power when nothing was connected."],
      maker: ["Het zoemen van 100 hertz komt van het ijzer dat bij elke top van het veld een heel klein beetje krimpt, twee keer per golf. Dat heet magnetostrictie.", "The 100-hertz hum comes from the iron shrinking a tiny bit at every peak of the field, twice per wave. That is called magnetostriction."]
    },
    {
      kop: ["De slimme lichte lader", "The clever light charger"],
      tekst: ["Een lader van nu is klein en licht. Hij maakt eerst gelijkspanning van het stopcontact, hakt die dan heel snel aan en uit, en stuurt dat door een piepklein transformatortje. Daarna maakt hij er weer gelijkspanning van.", "A charger today is small and light. It first makes direct voltage from the socket, then chops it on and off very fast, and sends that through a tiny power transformer. After that it makes direct voltage from it again."],
      bouwer: ["Hoe sneller de stroom wisselt, hoe kleiner de transformator mag zijn. Een moderne lader hakt honderdduizenden keren per seconde. Een chip meet de uitgang en past aan hoe lang hij steeds aanzet.", "The faster the current changes, the smaller the power transformer may be. A modern charger chops hundreds of thousands of times per second. A chip measures the output and adjusts how long it switches on each time."],
      maker: ["Zo’n lader heet een schakelende voeding. Nieuwe laders gebruiken stroomdeurtjes van galliumnitride, die nog sneller kunnen schakelen met minder warmte; daardoor past 65 watt in een stekker.", "Such a charger is called a switch-mode power supply. New chargers use valves made of gallium nitride, which can switch even faster with less heat; that is how 65 watts fits in a plug."]
    },
    {
      kop: ["Praten met je telefoon", "Talking to your phone"],
      tekst: ["Een snellader geeft niet zomaar veel stroom. Eerst praat hij via de kabel met je telefoon: wat kun je aan? Pas daarna gaat hij naar een hogere spanning, zodat er meer vermogen door dezelfde dunne kabel past.", "A fast charger does not just give a lot of current. First it talks to your phone through the cable: what can you handle? Only then does it go to a higher voltage, so more power fits through the same thin cable."],
      bouwer: ["Bij usb-c begint elke lader op 5 volt. Telefoon en lader spreken af of het 9, 15 of 20 volt mag worden. Hogere spanning bij dezelfde stroom geeft meer watt zonder dat de kabel heet wordt.", "With USB-C every charger starts at 5 volts. Phone and charger agree whether it may become 9, 15 or 20 volts. Higher voltage at the same current gives more watts without the cable getting hot."],
      maker: ["Die afspraak heet USB Power Delivery. Een chipje in de stekker van een goede kabel vertelt ook hoeveel stroom de kabel zelf aankan, tot 5 ampère.", "That agreement is called USB Power Delivery. A chip in the plug of a good cable also tells how much current the cable itself can handle, up to 5 amps."]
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
