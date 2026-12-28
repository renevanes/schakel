import { les } from '../../les.ts';

export default les({
  slug: "app-de-dynamo",
  titel: ["De dynamo", "The dynamo"],
  doel: ["Ontdek hoe beweging stroom maakt: een magneet die langs een spoel draait.", "Discover how movement makes electricity: a magnet turning past a coil."],
  leer: ["Beweeg je een magneet langs een spoel, dan duwt het veranderende veld stroom door de draad. Draait de magneet rond, dan gaat de stroom heen en weer: wisselstroom. Hoe sneller hij draait, hoe hoger de spanning en hoe vaker hij wisselt.", "Move a magnet past a coil, and the changing field pushes current through the wire. If the magnet turns round, the current goes back and forth: alternating current. The faster it turns, the higher the voltage and the more often it alternates."],
  kaarten: [
    {
      kop: ["Een motor andersom", "A motor in reverse"],
      tekst: ["Een motor maakt van stroom beweging. Een dynamo doet het omgekeerde: van beweging stroom. Draai je met de hand aan de as van een klein motortje, dan komt er een beetje spanning uit de draadjes. Het is hetzelfde apparaat. Probeer het met een oud speelgoedmotortje en een ledje: draai er flink aan en het lampje flitst even op. Zo zie je dat beweging en stroom twee kanten van hetzelfde verhaal zijn.", "A motor turns current into movement. A dynamo does the reverse: movement into current. Turn the shaft of a small motor by hand, and a little voltage comes out of the wires. It is the same device. Try it with an old toy motor and an LED: give it a good spin and the light flashes for a moment. It shows that motion and electricity are two sides of the same story."],
      bouwer: ["Het werkt doordat een veranderend magneetveld stroom door een draad duwt. Of de magneet beweegt of de spoel, maakt niet uit: het gaat om de verandering.", "It works because a changing magnetic field pushes current through a wire. Whether the magnet moves or the coil makes no difference: it is about the change."],
      maker: ["Dit is de inductie van Faraday. De spanning is evenredig met hoe snel het veld door de spoel verandert, maal het aantal wikkelingen.", "This is Faraday’s induction. The voltage is proportional to how fast the field through the coil changes, times the number of turns."]
    },
    {
      kop: ["De fietsdynamo", "The bicycle dynamo"],
      tekst: ["Een fietsdynamo heeft een wieltje tegen de band. Het wieltje draait een magneet rond in een spoel. Hoe harder je fietst, hoe feller de lamp. Sta je stil, dan gaat het licht uit; daarom heeft een fietslamp vaak een condensator, zodat hij nog even nabrandt. Je hebt dus nooit een lege batterij, want jij bent zelf de centrale. In regen of sneeuw kan zo’n wieltje wel wegslippen over de natte band.", "A bicycle dynamo has a little wheel against the tyre. The wheel turns a magnet round in a coil. The faster you cycle, the brighter the lamp. When you stop, the light goes out; that is why a bike light often has a capacitor that keeps it glowing a little longer. So you never have a flat battery, because you are the power station yourself. In rain or snow, though, such a little wheel can slip on the wet tyre."],
      bouwer: ["Een naafdynamo zit in het midden van het voorwiel en draait met het wiel mee. Hij heeft veel magneetjes in een ring, zodat langzaam draaien al genoeg spanning geeft.", "A hub dynamo sits in the middle of the front wheel and turns with the wheel. It has many little magnets in a ring, so turning slowly already gives enough voltage."],
      maker: ["Een fietsdynamo levert zo’n 3 watt bij 6 volt. Door de spoel zelf wordt de stroom begrensd, zodat de lamp bij hoge snelheid niet doorbrandt.", "A bicycle dynamo delivers about 3 watts at 6 volts. The coil itself limits the current, so the lamp does not burn out at high speed."]
    },
    {
      kop: ["Rond is wisselstroom", "Round is alternating current"],
      tekst: ["Draait een magneet rond in een spoel, dan komt eerst de noordkant langs en dan de zuidkant. De stroom gaat daardoor de ene kant op en dan de andere. Eén rondje is één golf wisselstroom. Draai je sneller, dan volgen de golven elkaar sneller op. Bij een fiets zie je dat soms: bij langzaam rijden knippert een lampje op een dynamo, en bij gewone snelheid lijkt het rustig te branden.", "If a magnet turns round in a coil, first the north side passes and then the south side. The current therefore goes one way and then the other. One turn is one wave of alternating current. If you turn faster, the waves follow each other faster. You can sometimes see that on a bike: at low speed a dynamo light flickers, and at normal speed it seems to burn steadily."],
      bouwer: ["Een generator in een centrale die 50 keer per seconde rondgaat, geeft precies 50 hertz. Met meer magneetparen mag hij langzamer draaien voor dezelfde frequentie.", "A generator in a power station that goes round 50 times per second gives exactly 50 hertz. With more magnet pairs it may turn more slowly for the same frequency."],
      maker: ["Een generator met één paar polen draait 3000 toeren per minuut voor 50 hertz. Een waterkrachtcentrale met veertig paar polen doet het met 75 toeren per minuut.", "A generator with one pair of poles turns at 3000 revolutions per minute for 50 hertz. A hydroelectric station with forty pairs of poles does it at 75 revolutions per minute."]
    },
    {
      kop: ["Zwaarder trappen", "Pedalling harder"],
      tekst: ["Met de lamp aan trapt een fiets met dynamo iets zwaarder dan met de lamp uit. Dat is geen toeval: de stroom die je maakt, moet ergens vandaan komen. Hoe meer stroom je afneemt, hoe harder de dynamo terugduwt. Voor een ledlamp is dat maar een paar watt, dus je merkt het nauwelijks. Zou je een waterkoker willen laten werken op een fiets, dan houd je dat niet vol: daar heb je tien sterke fietsers voor nodig.", "With the lamp on, pedalling a bike with a dynamo is a little harder than with the lamp off. That is no coincidence: the electricity you make has to come from somewhere. The more current you draw, the harder the dynamo pushes back. For an LED light that is only a few watts, so you hardly notice. If you wanted to run a kettle from a bike, you could not keep it up: you would need ten strong cyclists."],
      bouwer: ["De stroom in de spoel maakt zelf ook een magneetveld, en dat remt de draaiende magneet. Zonder lamp loopt er geen stroom en remt er niets.", "The current in the coil also makes a magnetic field of its own, and that brakes the turning magnet. Without a lamp no current flows and nothing brakes."],
      maker: ["Zo wordt energie nooit gratis gemaakt: elke joule stroom kost een joule beweging, plus wat verlies aan warmte.", "That way energy is never made for free: every joule of electricity costs a joule of movement, plus some loss as heat."]
    },
    {
      kop: ["Overal dynamo’s", "Dynamos everywhere"],
      tekst: ["Bijna alle stroom van de wereld komt uit een draaiende generator: in een gascentrale, een kerncentrale, een waterkrachtcentrale of een windmolen. Alleen zonnepanelen en batterijen maken stroom zonder iets dat draait. Het verschil zit alleen in wat er duwt: stoom, water of wind. De machine die er stroom van maakt, is steeds familie van dat ding op je fiets, maar dan zo groot als een vrachtwagen.", "Almost all the world’s electricity comes from a turning generator: in a gas power station, a nuclear power station, a hydroelectric station or a wind turbine. Only solar panels and batteries make electricity without anything turning. The only difference is what does the pushing: steam, water or wind. The machine that turns it into electricity is always related to that thing on your bike, only as big as a lorry."],
      bouwer: ["Er zijn ook kleine dynamo’s: een opwindzaklamp, een schudlamp met een magneet die heen en weer schuift, of een noodradio met een slinger.", "There are small dynamos too: a wind-up torch, a shake torch with a magnet that slides back and forth, or an emergency radio with a crank."],
      maker: ["Een draadloze lader werkt met hetzelfde idee: een spoel in de lader maakt een wisselend veld, en een spoel in je telefoon vangt het op en maakt er stroom van.", "A wireless charger works with the same idea: a coil in the charger makes an alternating field, and a coil in your phone catches it and turns it into current."]
    },
    {
      kop: ["Een generator zo groot als een huis", "A generator as big as a house"],
      tekst: ["In een centrale draait een generator die zo groot is als een klein huis. Een turbine laat hem ronddraaien, en die turbine wordt aangedreven door stoom, gas of water. Hij draait precies in de maat met het net: vijftig keer per seconde komt een noordpool langs. Alle grote generatoren in Europa draaien zo samen in de pas, alsof ze met elkaar verbonden zijn door een onzichtbare as.", "In a power station a generator as big as a small house turns. A turbine makes it rotate, and that turbine is driven by steam, gas or water. It turns exactly in step with the grid: fifty times per second a north pole passes. All large generators in Europe turn in step together like that, as if they were connected by an invisible shaft."],
      bouwer: ["Een generator met twee polen draait 3000 keer per minuut. Een waterkrachtcentrale heeft een langzamere turbine en daarom veel meer polen, zodat er toch vijftig keer per seconde een pool langskomt. De zware draaiende massa’s helpen het net stabiel te houden.", "A generator with two poles turns 3000 times per minute. A hydroelectric plant has a slower turbine and therefore many more poles, so that a pole still passes fifty times per second. The heavy rotating masses help keep the grid stable."],
      maker: ["Dit zijn synchrone generatoren: het toerental is 60 × f gedeeld door het aantal poolparen, dus 3000 toeren bij één poolpaar op 50 hertz. Hun rotor heeft een elektromagneet waarvan de stroom de spanning regelt. De opgeslagen bewegingsenergie heet de inertie van het net; zon en wind leveren die niet vanzelf, omdat ze via omvormers aangesloten zijn.", "These are synchronous generators: the speed is 60 × f divided by the number of pole pairs, so 3000 revolutions with one pole pair at 50 hertz. Their rotor has an electromagnet whose current controls the voltage. The stored kinetic energy is called the grid’s inertia; solar and wind do not provide it by themselves, because they are connected through inverters."]
    },
    {
      kop: ["Een dynamo in de naaf", "A dynamo in the hub"],
      tekst: ["De meeste fietsen met een vaste lamp hebben geen wieltje tegen de band meer. De dynamo zit in het midden van het voorwiel, in de naaf. Daar draaien magneten rond om een vaste spoel. Je hoort en voelt hem bijna niet, hij slipt niet als het regent, en hij geeft genoeg stroom voor een felle ledlamp. Veel lampen hebben ook een kleine opslag, zodat ze bij stoplichten nog even blijven branden.", "Most bikes with a fixed light no longer have a little wheel against the tyre. The dynamo sits in the middle of the front wheel, in the hub. There magnets turn around a fixed coil. You hardly hear or feel it, it does not slip in the rain, and it gives enough power for a bright LED lamp. Many lamps also have a small store, so they stay on for a while at traffic lights."],
      bouwer: ["Een naafdynamo heeft veel kleine polen rond de as, zodat hij ook bij lage snelheid genoeg stroom maakt. Die kleine opslag is een condensator die tijdens het rijden wordt opgeladen.", "A hub dynamo has many small poles around the axle, so that it makes enough current even at low speed. That small store is a capacitor that is charged while riding."],
      maker: ["Een naafdynamo levert volgens de norm 6 volt en 3 watt, met zo’n 26 tot 28 polen. Zijn rendement ligt rond 60 tot 70 procent, tegen 20 tot 40 bij een flesdynamo. De stroom is door de spoelinductantie bij hogere snelheid min of meer begrensd, wat de lamp vanzelf beschermt.", "By the standard a hub dynamo delivers 6 volts and 3 watts, with about 26 to 28 poles. Its efficiency is around 60 to 70 percent, against 20 to 40 for a bottle dynamo. The current is more or less limited at higher speed by the coil’s inductance, which protects the lamp by itself."]
    }
  ],
  proef: {
    w: "dynamo",
    kop: ["Draai de dynamo", "Turn the dynamo"],
    tekst: ["Schuif hoe vaak per seconde de magneet rondgaat, en kijk naar de golf en de lamp.", "Slide how many times per second the magnet goes round, and watch the wave and the lamp."],
    opdracht: ["Maak precies de 50 hertz van het stopcontact.", "Make exactly the 50 hertz of the socket."]
  },
  vragen: [
    {
      q: ["Hoe maakt een dynamo stroom?", "How does a dynamo make electricity?"],
      opts: [
        ["Een magneet die langs een spoel beweegt duwt stroom door de draad", "A magnet moving past a coil pushes current through the wire"],
        ["Hij haalt stroom uit de lucht die langs het wieltje waait", "It takes electricity from the air blowing past the little wheel"],
        ["De band wrijft tegen het wieltje en dat maakt lading", "The tyre rubs against the wheel and that makes charge"],
        ["Twee metalen in de dynamo ruilen elektronen, net als in een batterij", "Two metals in the dynamo swap electrons, just like in a battery"]
      ],
      a: 0,
      why: ["Het gaat om een veranderend magneetveld.", "It is about a changing magnetic field."]
    },
    {
      q: ["Waarom geeft een ronddraaiende magneet wisselstroom?", "Why does a turning magnet give alternating current?"],
      opts: [
        ["Om de beurt komen noord en zuid langs de spoel", "North and south pass the coil in turn"],
        ["Omdat de draad bij elk rondje heen en weer schuift", "Because the wire slides back and forth with every turn"],
        ["Omdat de lamp knippert en de stroom zo omkeert", "Because the lamp flickers and so reverses the current"],
        ["Dat doet hij niet: de stroom gaat steeds één kant op", "It does not: the current always flows one way"]
      ],
      a: 0,
      why: ["Eén rondje is één golf.", "One turn is one wave."]
    },
    {
      q: ["Waarom trapt een fiets zwaarder met de lamp aan?", "Why is pedalling harder with the lamp on?"],
      opts: [
        ["De stroom die je maakt kost beweging", "The electricity you make costs movement"],
        ["De lamp en de draden maken de fiets zwaarder", "The lamp and wires make the bike heavier"],
        ["Het wieltje drukt de band plat en die loopt leeg", "The little wheel squeezes the tyre and it goes flat"],
        ["Dat is maar verbeelding: je merkt er niets van", "That is just imagination: you cannot feel it"]
      ],
      a: 0,
      why: ["De stroom in de spoel remt de draaiende magneet.", "The current in the coil brakes the turning magnet."]
    }
  ],
  kern: [
    ["Een magneet die langs een spoel beweegt, duwt stroom door de draad.", "A magnet moving past a coil pushes current through the wire."],
    ["Een ronddraaiende magneet geeft wisselstroom: één rondje is één golf.", "A turning magnet gives alternating current: one turn is one wave."],
    ["De stroom die je maakt, kost beweging.", "The electricity you make costs movement."]
  ]
});
