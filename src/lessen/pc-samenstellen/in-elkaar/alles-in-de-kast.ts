import { les } from '../../les.ts';

export default les({
  slug: "pcb-alles-in-de-kast",
  titel: ["Alles in de kast", "Everything into the case"],
  doel: ["Zet het moederbord, de voeding en de videokaart in de kast, en sluit elke kabel en het scherm op de goede plek aan.", "Put the motherboard, power supply and graphics card into the case, and connect each cable and the screen in the right place."],
  leer: ["Afstandhouders eerst, dan elke stekker op zijn eigen plek.", "Standoffs first, then every plug in its own place."],
  kaarten: [
    {
      kop: ["Afstandhouders", "Standoffs"],
      tekst: ["Het moederbord ligt nooit direct op het metaal van de kast. Kleine afstandhouders houden het een paar millimeter omhoog; anders maakt de achterkant kortsluiting. Zet eerst het plaatje voor de aansluitingen (I/O-plaatje) in de achterkant van de kast, als je moederbord dat los heeft. Tel de gaatjes in het bord en de afstandhouders in de kast, en kijk of ze op dezelfde plek zitten.", "The motherboard never lies directly on the metal of the case. Small standoffs keep it a few millimetres up; otherwise the back shorts out. First fit the plate for the connectors (I/O shield) into the back of the case, if your motherboard has a loose one. Count the holes in the board and the standoffs in the case, and check that they are in the same places."],
      bouwer: ["Afstandhouders zijn koperkleurige buisjes met schroefdraad. Vaak zitten er al een paar in de kast. Zet er alleen een waar je moederbord een gaatje heeft: een afstandhouder op een verkeerde plek kan net zo goed kortsluiting maken.", "Standoffs are copper-coloured tubes with a screw thread. Often a few are already in the case. Only put one where your motherboard has a hole: a standoff in the wrong place can cause a short circuit just as well."],
      maker: ["De achterkant van een moederbord zit vol soldeerpuntjes met spanning erop. Raakt het metaal van de kast er twee tegelijk, dan loopt de stroom buitenom. De voeding merkt dat en schakelt uit: de pc gaat dan niet aan, of meteen weer uit.", "The back of a motherboard is full of solder points with voltage on them. If the metal of the case touches two at once, the current takes a shortcut. The power supply notices and switches off: the PC then does not start, or switches off again at once."]
    },
    {
      kop: ["De stekkers", "The plugs"],
      tekst: ["De voeding heeft verschillende stekkers: de lange 24-pins voor het moederbord, een 8-pins voor de processor, en een stekker voor de videokaart. Ze passen maar op één plek en maar één kant op. Druk tot het klikt. Leg ze eerst allemaal naast elkaar en zoek bij elke stekker de goede plek, voordat je er één indrukt. Moet je hard duwen, stop dan en kijk nog eens: een goede stekker gaat stevig, maar niet met geweld.", "The power supply has different plugs: the long 24-pin for the motherboard, an 8-pin for the processor, and a plug for the graphics card. They fit in one place only and one way round. Press until it clicks. First lay them all side by side and find the right place for each plug before you press one in. If you have to push hard, stop and look again: the right plug goes in firmly, but not with violence."],
      bouwer: ["De 24-pins stekker brengt 12, 5 en 3,3 volt naar het moederbord. De 8-pins stekker brengt 12 volt naar de processor en zit linksboven, bij de voet. Een videokaart krijgt eigen 8-pins stekkers of één nieuwe 16-pins stekker.", "The 24-pin plug brings 12, 5 and 3.3 volts to the motherboard. The 8-pin plug brings 12 volts to the processor and sits top left, near the socket. A graphics card gets its own 8-pin plugs or one new 16-pin plug."],
      maker: ["Een processor kan meer dan 200 watt vragen, bij maar ongeveer 1 volt. Spanningsregelaars rond de voet maken van 12 volt die lage spanning, met meer dan honderd ampère. Door de kabel loopt bij 12 volt maar zo’n 17 ampère. Daarom komt de processorstroom als 12 volt binnen.", "A processor can ask for more than 200 watts, at only about 1 volt. Voltage regulators around the socket turn 12 volts into that low voltage, with more than a hundred amperes. Through the cable, at 12 volts, only about 17 amperes flow. That is why the processor power comes in as 12 volts."]
    },
    {
      kop: ["De kleine draadjes", "The small wires"],
      tekst: ["Van de aan-knop en de lampjes van de kast komen kleine draadjes. Ze gaan op een rijtje pinnetjes rechtsonder op het moederbord. Welk draadje waar gaat, staat in de handleiding: dit is het lastigste stukje. Neem er de tijd voor, met goed licht en eventueel een pincet. Gaat het mis, dan is er niets kapot: de pc doet dan alleen niets als je op de knop drukt. Dan zet je het draadje gewoon een plekje op.", "Small wires come from the case’s power button and lights. They go on a row of pins at the bottom right of the motherboard. Which wire goes where is in the manual: this is the fiddliest bit. Take your time, with good light and perhaps tweezers. If it goes wrong, nothing is broken: the PC simply does nothing when you press the button. Then you just move the wire one place along."],
      bouwer: ["Op de draadjes staat wat ze zijn, in het Engels: de aan-knop (power switch), de herstartknop (reset) en de lampjes voor aan en voor de schijf. Bij een lampje (LED) telt de kant, plus of min. Bij een knop maakt de kant niet uit.", "The wires are labelled in English: the power switch, the reset button and the lights for power and for the disk. With a light (LED) the side matters, plus or minus. With a button the side does not matter."],
      maker: ["De aan-knop is alleen een knopje dat twee pinnetjes even met elkaar verbindt. Het moederbord merkt die korte verbinding en vraagt de voeding om aan te gaan. Zonder kast kun je de pc dus ook aanzetten door die twee pinnetjes heel even met een schroevendraaier te raken.", "The power button is just a button that briefly connects two pins. The motherboard notices that short connection and asks the power supply to switch on. Without a case you can therefore also start the PC by touching those two pins very briefly with a screwdriver."]
    },
    {
      kop: ["Een voorbeeld: de volgorde in de kast", "An example: the order in the case"],
      tekst: ["Eerst het I/O-plaatje en de afstandhouders. Dan het moederbord, met processor, koeler en geheugen er al op, en de schroefjes erin. Daarna de voeding, en dan de stekkers en de kleine draadjes. De videokaart komt als laatste, want anders zit die in de weg. Het idee erachter: begin met wat diep zit en moeilijk te bereiken is, en eindig met wat groot is en in de weg zit.", "First the I/O shield and the standoffs. Then the motherboard, with processor, cooler and memory already on it, and the screws in. After that the power supply, and then the plugs and the small wires. The graphics card goes in last, because otherwise it is in the way. The idea behind it: start with what is deep inside and hard to reach, and end with what is big and in the way."],
      bouwer: ["Leg de kabels achter het plaatje waar het moederbord op zit, door de gaten met rubbertjes. Dan blijft er ruimte voor lucht en zie je beter wat waar zit.", "Run the cables behind the plate the motherboard sits on, through the holes with rubber edges. Then there is room for air and you can see better what goes where."],
      maker: ["Steek de 8-pins stekker voor de processor erin voordat je een grote koeler plaatst, of leg de kabel alvast klaar achter de plaat: de aansluiting zit in een hoek waar je later nauwelijks bij kunt. Kijk vooraf ook naar de maten van de kast. Een grote luchtkoeler is zo’n 160 millimeter hoog, een lange videokaart meer dan 300 millimeter.", "Plug in the 8-pin processor cable before you fit a big cooler, or lay it ready behind the plate: the connector sits in a corner you can hardly reach later. Also check the sizes of the case beforehand. A big air cooler is about 160 millimetres high, a long graphics card more than 300 millimetres."]
    },
    {
      kop: ["Een valkuil: de kleine draadjes", "A pitfall: the small wires"],
      tekst: ["Zit een draadje een pinnetje te ver, dan gaat er meestal niets stuk, maar doet de aan-knop niets. Werkt de knop niet, kijk dan eerst naar die twee pinnetjes. Het plaatje in de handleiding laat zien welk pinnetje plus is. Je kunt de knop zelfs even overslaan: raak de twee pinnetjes voor de aan-knop kort aan met een schroevendraaier. Start de pc dan, dan weet je zeker dat het alleen aan het draadje lag.", "If a wire is one pin off, usually nothing breaks, but the power button does nothing. If the button does not work, first look at those two pins. The picture in the manual shows which pin is plus. You can even skip the button: briefly touch the two pins for the power button with a screwdriver. If the PC then starts, you know for sure that only the wire was to blame."],
      bouwer: ["Bij sommige moederborden zit een klein blokje. Je steekt de draadjes eerst in het blokje, met het plaatje erbij, en zet dan het hele blokje in één keer op de pinnetjes.", "Some motherboards come with a small block. You first push the wires into the block, with the picture next to you, and then put the whole block onto the pins in one go."],
      maker: ["Een lampje dat verkeerd om zit, gaat niet stuk: het blijft gewoon uit. Draai het om en kijk opnieuw. Een knop werkt allebei de kanten op, want hij maakt alleen een verbinding.", "A light that is the wrong way round does not break: it simply stays off. Turn it round and look again. A button works both ways round, because it only makes a connection."]
    },
    {
      kop: ["Lucht erin, lucht eruit", "Air in, air out"],
      tekst: ["Warme lucht moet weg uit de kast, en koele lucht moet erin. Meestal zuigen de ventilatoren aan de voorkant koele lucht naar binnen, en blazen die aan de achterkant en bovenkant de warme lucht eruit. Zo stroomt de lucht in één richting langs alles wat warm wordt. Houd een velletje papier voor een ventilator als je twijfelt: wordt het aangezogen, dan gaat de lucht naar binnen.", "Warm air has to leave the case, and cool air has to come in. Usually the fans at the front suck cool air in, and the ones at the back and top blow the warm air out. That way the air flows in one direction past everything that gets warm. If in doubt, hold a sheet of paper in front of a fan: if it is sucked on, the air is going in."],
      bouwer: ["Op een ventilator staat een pijltje dat de richting van de lucht toont. Kijk daar goed naar, want een ventilator die verkeerd om zit, werkt de rest tegen. Laat er iets meer lucht in blazen dan eruit. Dan komt de lucht vooral door de filters aan de voorkant binnen, en niet door kiertjes. Zo blijft er minder stof in de kast.", "A fan has a small arrow showing the direction of the air. Look at it carefully, because a fan that is the wrong way round works against the rest. Let a bit more air blow in than out. Then the air comes in mainly through the filters at the front, and not through gaps. That way less dust stays in the case."],
      maker: ["Meer instroom dan uitstroom heet positieve druk; die houdt stof buiten omdat lucht alleen via de gefilterde inlaat binnenkomt. Ventilatoren worden aangesloten op 4-pins PWM-aansluitingen (pulsbreedtemodulatie) en geregeld met een temperatuurcurve in het BIOS. Grotere, tragere ventilatoren zijn stiller bij gelijke luchtstroom.", "More inflow than outflow is called positive pressure; it keeps dust out because air only enters through the filtered intake. Fans are connected to 4-pin PWM headers (pulse width modulation) and controlled with a temperature curve in the BIOS. Bigger, slower fans are quieter for the same airflow."]
    },
    {
      kop: ["Kabels wegwerken", "Tidying the cables"],
      tekst: ["Achter de plaat waar het moederbord op zit, is vaak een paar centimeter ruimte. Daar kun je de meeste kabels langs leiden, en ze door gaatjes met rubber randjes naar voren halen, precies waar ze nodig zijn. Zo hangt er geen bos draden voor de ventilatoren. Het hoeft niet in één keer mooi. Maak eerst alles werkend, en werk de kabels daarna pas netjes weg.", "Behind the plate the motherboard sits on, there are often a few centimetres of space. You can route most cables there, and bring them forward through holes with rubber edges, exactly where they are needed. That way there is no tangle of wires in front of the fans. It does not have to be neat in one go. First get everything working, and only then tidy the cables."],
      bouwer: ["Bind de kabels aan de achterkant losjes samen met klittenband of bindertjes, maar niet zo strak dat je ze knikt. Een voeding met losse kabels helpt: dan steek je alleen de kabels erin die je echt gebruikt. Netjes ziet het er mooi uit, maar vooral maakt het later een onderdeel vervangen of stof weghalen veel makkelijker.", "Tie the cables together loosely at the back with hook-and-loop straps or ties, but not so tight that you kink them. A power supply with detachable cables helps: then you plug in only the cables you actually use. Tidy looks nice, but above all it makes replacing a part or removing dust much easier later."],
      maker: ["Kasten hebben een moederbordplaat (tray) met doorvoeren met rubberen grommets en bevestigingspunten voor kabelbinders. Een modulaire voeding laat ongebruikte kabels weg. Voor de luchtstroom is het effect meestal klein, enkele graden, maar de toegankelijkheid voor onderhoud neemt duidelijk toe.", "Cases have a motherboard tray with pass-throughs with rubber grommets and tie-down points for cable ties. A modular power supply leaves out unused cables. For airflow the effect is usually small, a few degrees, but accessibility for maintenance clearly improves."]
    },
    {
      kop: ["De videokaart en het scherm", "The graphics card and the screen"],
      tekst: ["Heb je een losse videokaart, dan gaat die er nu in. Haal aan de achterkant van de kast de afdekplaatjes weg, zet de kaart recht boven de bovenste lange sleuf en druk tot het klikt. Schroef hem vast aan de kast en sluit zijn stroomstekker aan. De kabel van het scherm steek je in de videokaart, niet in het moederbord. Doe je dat verkeerd, dan blijft het scherm vaak zwart. Heb je geen videokaart, dan gebruik je wel de aansluiting op het moederbord.", "If you have a separate graphics card, it goes in now. Remove the cover plates at the back of the case, hold the card straight above the top long slot and press until it clicks. Screw it to the case and connect its power plug. The screen cable goes into the graphics card, not into the motherboard. If you get that wrong, the screen often stays black. If you have no graphics card, you do use the connector on the motherboard."],
      bouwer: ["De schroef draagt het gewicht, want een zware kaart trekt anders aan de sleuf. Wil je de kaart er later uit halen, druk dan eerst het lipje aan het eind van de sleuf in. Voor het beeld gebruik je een HDMI- of DisplayPort-kabel. Heeft je scherm allebei, dan kun je ze allebei proberen als er geen beeld komt.", "The screw carries the weight, because otherwise a heavy card pulls on the slot. If you want to take the card out later, first press the latch at the end of the slot. For the picture you use an HDMI or DisplayPort cable. If your screen has both, you can try either one if there is no picture."],
      maker: ["De bovenste lange sleuf heeft meestal zestien banen die rechtstreeks naar de processor lopen; een lagere sleuf heeft er vaak maar vier. De sleuf levert hooguit 75 watt, de rest komt via de eigen stekkers. De aansluitingen op het moederbord werken alleen als de processor zelf beeld kan maken.", "The top long slot usually has sixteen lanes that run straight to the processor; a lower slot often has only four. The slot supplies 75 watts at most, the rest comes through the card’s own plugs. The connectors on the motherboard only work if the processor can make a picture itself."]
    }
  ],
  proef: {
    w: "kabels",
    kop: ["Proefje: welke stekker waar?", "Try it: which plug where?"],
    tekst: ["Kies bij elke kabel de plek waar hij in gaat.", "For each cable, choose where it goes."],
    opdracht: ["Sluit alle vier de kabels goed aan.", "Connect all four cables correctly."]
  },
  vragen: [
    {
      q: ["Waarom ligt het moederbord op afstandhouders?", "Why does the motherboard sit on standoffs?"],
      opts: [
        ["Anders maakt de achterkant kortsluiting met de kast", "Otherwise the back shorts out against the case"],
        ["Voor de mooie lampjes", "For the nice lights"],
        ["Zodat hij sneller wordt", "So it gets faster"],
        ["Zodat de voedingsstekkers beter contact maken", "So the power connectors make better contact"]
      ],
      a: 0,
      why: ["Aan de achterkant zitten soldeerpunten die niet aan metaal mogen komen.", "The back has solder points that must not touch metal."]
    },
    {
      q: ["De pc gaat niet aan, alle lampjes blijven uit. Wat controleer je eerst?", "The PC does not turn on, all lights stay off. What do you check first?"],
      opts: [
        ["Stekker en schakelaar van de voeding, en de draadjes van de aan-knop", "Plug and switch of the power supply, and the power button wires"],
        ["Of de koelpasta goed verdeeld is tussen processor en koeler", "Whether the thermal paste is spread well between processor and cooler"],
        ["Of het besturingssysteem al goed op de SSD is gezet", "Whether the operating system has been put on the SSD properly"],
        ["Of de kabel van het scherm goed in de videokaart is gestoken", "Whether the screen cable is plugged into the graphics card properly"]
      ],
      a: 0,
      why: ["Zonder stroom of zonder aan-knop gebeurt er niets.", "Without power or without the power button nothing happens."]
    },
    {
      q: ["Welke stekker gaat naast de processor?", "Which plug goes next to the processor?"],
      opts: [
        ["De 8-pins processorstekker", "The 8-pin processor plug"],
        ["De 24-pins stekker", "The 24-pin plug"],
        ["Geen enkele", "None at all"],
        ["De stekker voor de stroom van de videokaart", "The graphics card power plug"]
      ],
      a: 0,
      why: ["De processor krijgt zijn eigen stroom via de 8-pins stekker linksboven.", "The processor gets its own power through the 8-pin plug at the top left."]
    },
    {
      q: ["Je pc heeft een losse videokaart. Waar steek je de kabel van het scherm in?", "Your PC has a separate graphics card. Where do you plug in the screen cable?"],
      opts: [
        ["In het moederbord, bij de USB-poorten", "Into the motherboard, by the USB ports"],
        ["In de videokaart", "Into the graphics card"],
        ["In de voeding, naast de stekker", "Into the power supply, next to the plug"],
        ["Dat maakt niet uit", "It makes no difference"]
      ],
      a: 1,
      why: ["De videokaart maakt het beeld, dus daar komt het ook uit. De aansluiting op het moederbord is voor een pc zonder losse videokaart.", "The graphics card makes the picture, so that is where it comes out. The connector on the motherboard is for a PC without a separate graphics card."]
    }
  ],
  kern: [
    ["Afstandhouders houden het moederbord los van het metaal van de kast.", "Standoffs keep the motherboard away from the metal of the case."],
    ["Elke stekker van de voeding past maar op één plek en maar één kant op.", "Each power supply plug fits only one place and one way round."],
    ["De kleine draadjes van de knoppen en lampjes gaan op een rijtje pinnetjes op het moederbord.", "The small wires of the buttons and lights go on a row of pins on the motherboard."]
  ]
});
