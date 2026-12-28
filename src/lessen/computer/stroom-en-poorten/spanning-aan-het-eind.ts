import { les } from '../../les.ts';

export default les({
  slug: "vak-spanning-aan-het-eind",
  titel: ["Spanning aan het eind van een kabel", "Voltage at the end of a cable"],
  doel: ["Verklaar waarom een apparaat soms uitvalt zodra het harder werkt.", "Explain why a device can shut off when it works harder."],
  leer: ["In een echte kabel gaat spanning verloren zodra er stroom door loopt.", "In a real cable, voltage drops when current flows through it."],
  kaarten: [
    {
      kop: ["De heen- en terugweg", "The way there and back"],
      tekst: ["Stroom gaat via de ene draad naar het apparaat en via de andere terug. Beide draden remmen de stroom een klein beetje. Een draad is geen perfecte geleider: hoe langer en dunner, hoe meer hij remt. Een deel van de spanning blijft zo onderweg hangen. Vergelijk het met een lange tuinslang: aan het eind komt het water er minder hard uit dan bij de kraan. Omdat er twee draden zijn, telt de lengte dubbel: een kabel van 3 meter is 6 meter draad.", "Current travels to the device on one wire and returns on the other. Both wires resist it a little. A wire is not a perfect conductor: the longer and thinner, the more it resists. Part of the voltage is lost on the way. Compare it with a long garden hose: at the end the water comes out less hard than at the tap. Because there are two wires, the length counts double: a cable of 3 metres is 6 metres of wire."],
      bouwer: ["Tel de weerstand van beide draden mee. Contacten in stekkers kunnen daar nog weerstand aan toevoegen. Meet daarom de spanning aan het eind van de kabel, terwijl het apparaat aanstaat. Zonder stroom lijkt elke kabel in orde.", "Count resistance in both wires. Plug contacts can add resistance too. So measure the voltage at the end of the cable, while the device is on. Without current every cable looks fine."],
      maker: ["Voor hetzelfde soort draad geldt: weerstand wordt groter bij meer lengte en kleiner bij een grotere doorsnede. Laat de voeding dicht.", "With the same wire material, resistance increases with length and gets smaller for thicker wires. Leave the power supply closed."]
    },
    {
      kop: ["Meer stroom, grotere val", "More current, bigger drop"],
      tekst: ["Is het apparaat uit, dan verliest de kabel in ons model niets. Vraagt het apparaat ineens veel stroom, dan zakt de spanning aan zijn kant. Het verlies is de stroom maal de weerstand van de draden. Twee keer zoveel stroom geeft twee keer zoveel val. Je ziet het soms aan een ledstrip: aan het begin brandt hij fel en aan het eind zwakker of geler. Daar komt gewoon minder spanning aan, omdat alle lampjes ervoor al stroom door dezelfde draad trekken.", "When the device is off, the cable loses nothing in our model. If the device suddenly draws a lot of current, the voltage at its end drops. The loss is the current times the resistance of the wires. Twice the current gives twice the drop. You sometimes see it with an LED strip: at the start it is bright and at the end weaker or yellower. Less voltage arrives there, because all the lights before it already draw current through the same wire."],
      bouwer: ["Spanningsval is stroom × weerstand. Bij 2 ampère door samen 0,5 ohm valt 1 volt over de kabel. Dat volt gaat als warmte in de kabel zitten: 2 ampère maal 1 volt is 2 watt. Bij 5 volt hou je dan maar 4 volt over.", "Voltage drop is current × resistance. At 2 amps through 0.5 ohms in total, the cable drops 1 volt. That volt ends up as heat in the cable: 2 amps times 1 volt is 2 watts. Starting from 5 volts, you then have only 4 volts left."],
      maker: ["De warmte in de kabel in watt is stroom × stroom × weerstand. Bij twee keer zoveel stroom geeft de kabel vier keer zoveel warmte af.", "Heat in the cable in watts is current × current × resistance. With twice the current, the cable gives off four times as much heat."]
    },
    {
      kop: ["Onder belasting meten", "Measure under load"],
      tekst: ["Een goede waarde zonder apparaat zegt niet alles. Vergelijk op het scherm de spanning bij rust en bij een piek. Een kabel die in rust prima lijkt, kan bij een piek zoveel spanning verliezen dat het apparaat opnieuw opstart. Zo’n piek is er bijvoorbeeld als een motor aanloopt of wifi begint te zenden. Meet daarom aan de kant van het apparaat, niet bij de voeding, en doe dat terwijl het apparaat hard werkt.", "A good reading without a device does not tell the whole story. Compare the voltage at idle and at peak on the screen. A cable that looks fine at rest can lose so much voltage at a peak that the device restarts. There is such a peak, for example, when a motor starts or wifi begins to send. So measure at the device end, not at the supply, and do it while the device is working hard."],
      bouwer: ["Meet aan de kant van het apparaat terwijl het werkt. Een kortere kabel met lagere weerstand kan de spanningsval verkleinen.", "Measure at the device while it is working. A shorter cable with lower resistance can reduce voltage drop."],
      maker: ["In dit model blijft de bron op 5 V en verandert alleen de val over de kabel. In het echt kan ook de spanning van de voeding zakken; vergelijk daarom beide uiteinden.", "In this model the source stays at 5 V and only the cable drop changes. A real supply can drop too, so compare both ends."]
    },
    {
      kop: ["Een kortere kabel kiezen", "Choose a shorter cable"],
      tekst: ["Stel dat de kabel nu nog maar half zoveel weerstand heeft. Voorspel wat er bij dezelfde stroom overblijft aan de kant van het apparaat. Een dikkere of kortere draad is de gewone oplossing als een apparaat te weinig spanning krijgt. Een andere uitweg is een hogere spanning: hetzelfde vermogen vraagt dan minder stroom, en dus gaat er minder verloren. Daarom staan er op hoogspanningsmasten honderdduizenden volts.", "Suppose the cable now has half as much resistance. Predict how much voltage is left at the device with the same current. A thicker or shorter wire is the usual fix when a device gets too little voltage. Another way out is a higher voltage: the same power then needs less current, and so less is lost. That is why high-voltage pylons carry hundreds of thousands of volts."],
      bouwer: ["In het voorbeeld halveert de val van 1 V naar 0,5 V. Dan haalt het apparaat bij 2 A precies zijn grens van 4,5 V.", "In the example, the drop halves from 1 V to 0.5 V. At 2 A the device then just meets its 4.5 V limit."],
      maker: ["Ontwerp met een marge: weerstand en stroom zijn niet altijd exact gelijk. Een uitkomst precies op de grens is in een echt ontwerp geen garantie.", "Design with a margin: resistance and current are not always exact. A result right at the limit is no guarantee in a real design."]
    },
    {
      kop: ["Hoe dik moet de kabel zijn?", "How thick must the cable be?"],
      tekst: ["Het apparaat werkt vanaf 4,5 volt en vraagt hooguit 2 ampère. Van de 5 volt mag de kabel dus 0,5 volt kosten. Hoeveel weerstand mag de kabel dan hebben, heen en terug samen? Gebruik de wet van Ohm: weerstand is spanning gedeeld door stroom. Vergeet daarna niet dat je de uitkomst over twee draden moet verdelen. Neem in het echt nog iets ruimer, want een stekker en een oud contact kosten ook wat.", "The device works from 4.5 volts and draws at most 2 amps. So the cable may cost 0.5 volts of the 5 volts. How much resistance may the cable have, there and back together? Use Ohm’s law: resistance is voltage divided by current. After that, do not forget to split the result over two wires. In real life allow a little more, because a plug and an old contact cost something too."],
      bouwer: ["Deel de toegestane val door de grootste stroom: 0,5 V ÷ 2 A = 0,25 ohm. Meer weerstand mag de kabel samen niet hebben, anders valt het apparaat bij de piek uit.", "Divide the allowed drop by the largest current: 0.5 V ÷ 2 A = 0.25 ohms. The cable may not have more resistance in total, or the device shuts off at the peak."],
      maker: ["Een koperdraad van 1 meter en 0,5 vierkante millimeter dik heeft ongeveer 0,035 ohm. Heen en terug is dat 0,07 ohm. Bij 2 A valt er dan 0,14 V over en wordt de kabel 2 × 2 × 0,07 = 0,28 W warm.", "A copper wire 1 metre long and 0.5 square millimetres thick has about 0.035 ohms. There and back that is 0.07 ohms. At 2 A it then drops 0.14 V and the cable gets 2 × 2 × 0.07 = 0.28 W warm."]
    },
    {
      kop: ["Een voorbeeld: een lange laadkabel", "An example: a long charging cable"],
      tekst: ["Een goedkope laadkabel van twee meter heeft vaak heel dunne draadjes. Laadt je telefoon met 2 ampère, dan kost zo’n kabel heen en terug samen soms meer dan een halve volt. Van de 5 volt komt er dan minder dan 4,5 aan. De telefoon merkt dat en laadt langzamer. Een korte of dikkere kabel laadt dezelfde telefoon gewoon sneller. Voel maar: soms wordt hij warm.", "A cheap two-metre charging cable often has very thin wires. If your phone charges at 2 amperes, such a cable sometimes costs more than half a volt there and back together. Of the 5 volts less than 4.5 then arrives. The phone notices and charges more slowly. A short or thicker cable simply charges the same phone faster. Feel it: sometimes it gets warm."],
      bouwer: ["Een dun draadje in een kabel heeft per meter zo’n 0,15 ohm. Twee meter heen en twee terug is 4 meter: 0,6 ohm. Bij 2 ampère valt er 0,6 × 2 = 1,2 volt weg, en blijft er 3,8 over. Een telefoon die de spanning ziet zakken, vraagt minder stroom. Snelladers verhogen daarom de spanning, zodat dezelfde energie met minder stroom door de kabel gaat.", "A thin wire in a cable has about 0.15 ohms per metre. Two metres there and two back is 4 metres: 0.6 ohms. At 2 amperes 0.6 × 2 = 1.2 volts are lost, leaving 3.8. A phone that sees the voltage drop asks for less current. Fast chargers therefore raise the voltage, so the same energy goes through the cable with less current."],
      maker: ["Een AWG 28-ader heeft circa 0,21 Ω/m; dikkere voedingsaders (AWG 24) circa 0,084 Ω/m. USB-laadprotocollen meten de spanning aan de apparaatkant en beperken de stroom als die onder circa 4,5 V zakt. USB Power Delivery verplaatst vermogen naar 9, 15 of 20 V: bij 20 V en 3 A is het verlies I²R zestien keer kleiner dan bij 5 V en dezelfde 60 W.", "An AWG 28 conductor has about 0.21 Ω/m; thicker power conductors (AWG 24) about 0.084 Ω/m. USB charging protocols measure the voltage at the device side and limit the current when it drops below about 4.5 V. USB Power Delivery shifts power to 9, 15 or 20 V: at 20 V and 3 A the loss I²R is sixteen times smaller than at 5 V for the same 60 W."]
    }
  ],
  proef: {
    w: "spanningsval",
    kop: ["Laat de spanning zakken", "Make the voltage fall"],
    tekst: ["De bron is 5 V. De kabel is samen 0,5 ohm. Het apparaat werkt vanaf 4,5 V. Kies de belasting waarbij het uitvalt.", "The supply is 5 V. Total cable resistance is 0.5 ohms. The device works from 4.5 V upwards. Select the load that makes it shut off."],
    opdracht: ["Vind de stand onder 4,5 V.", "Find the setting below 4.5 V."]
  },
  vragen: [
    {
      q: ["Waar meet je of het apparaat bij een stroompiek nog genoeg spanning krijgt?", "Where do you check that the device still gets enough voltage at peak current?"],
      opts: [
        ["Op de aansluiting van het werkende apparaat", "At the connection on the running device"],
        ["Alleen aan de bron, zonder apparaat", "Only at the source, without the device"],
        ["In het midden van één losse draad", "In the middle of one disconnected wire"],
        ["Op het label van de kabel", "On the cable label"]
      ],
      a: 0,
      why: ["Meet waar de spanning telt, terwijl er echt stroom loopt.", "Measure where voltage matters while current is flowing."]
    },
    {
      q: ["Hoe verandert de spanningsval als de stroom verdubbelt bij dezelfde weerstand?", "How does the voltage drop change if current doubles at the same resistance?"],
      opts: [
        ["Hij verdubbelt", "It doubles"],
        ["Hij halveert", "It halves"],
        ["Hij stijgt met 2 V", "It rises by 2 V"],
        ["Hij blijft gelijk", "It stays the same"]
      ],
      a: 0,
      why: ["Stroom × weerstand geeft de spanningsval.", "Current × resistance gives voltage drop."]
    },
    {
      q: ["Wat is de spanningsval over 0,5 ohm bij 1 A?", "What is the voltage drop across 0.5 ohms at 1 A?"],
      opts: [
        ["0,5 V", "0.5 V"],
        ["1 V", "1 V"],
        ["2 V", "2 V"],
        ["4,5 V", "4.5 V"]
      ],
      a: 0,
      why: ["4,5 V is de spanning die bij de bron van 5 V overblijft, niet de val.", "4.5 V is the voltage remaining from a 5 V source, not the drop."]
    }
  ],
  kern: [
    ["De weerstand van de heen- en terugdraad telt mee.", "Resistance in both the outbound and return wires matters."],
    ["Bij meer stroom valt er meer spanning over dezelfde kabel.", "With more current, more voltage drops across the same cable."],
    ["Meet spanning bij het apparaat terwijl het werkt.", "Measure voltage at the device while it operates."]
  ],
  gebouwd: {
    slug: "je-eerste-lampje",
    wat: ["Bij je eerste lampje kwam de stroom over draadjes van de voeding naar het lampje. Nu reken je uit hoeveel spanning zulke draden kosten.", "With your first light the current came over wires from the supply to the light. Now you work out how much voltage such wires cost."]
  }
});
