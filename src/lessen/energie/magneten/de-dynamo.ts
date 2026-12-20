import { les } from '../../les';

export default les({
  slug: "app-de-dynamo",
  titel: ["De dynamo", "The dynamo"],
  doel: ["Ontdek hoe beweging stroom maakt: een magneet die langs een spoel draait.", "Discover how movement makes electricity: a magnet turning past a coil."],
  leer: ["Beweeg je een magneet langs een spoel, dan duwt het veranderende veld stroom door de draad. Draait de magneet rond, dan gaat de stroom heen en weer: wisselstroom. Hoe sneller hij draait, hoe hoger de spanning en hoe vaker hij wisselt.", "Move a magnet past a coil, and the changing field pushes current through the wire. If the magnet turns round, the current goes back and forth: alternating current. The faster it turns, the higher the voltage and the more often it alternates."],
  kaarten: [
    {
      kop: ["Een motor andersom", "A motor in reverse"],
      tekst: ["Een motor maakt van stroom beweging. Een dynamo doet het omgekeerde: van beweging stroom. Draai je met de hand aan de as van een klein motortje, dan komt er een beetje spanning uit de draadjes. Het is hetzelfde apparaat.", "A motor turns current into movement. A dynamo does the reverse: movement into current. Turn the shaft of a small motor by hand, and a little voltage comes out of the wires. It is the same device."],
      bouwer: ["Het werkt doordat een veranderend magneetveld stroom door een draad duwt. Of de magneet beweegt of de spoel, maakt niet uit: het gaat om de verandering.", "It works because a changing magnetic field pushes current through a wire. Whether the magnet moves or the coil makes no difference: it is about the change."],
      maker: ["Dit is de inductie van Faraday. De spanning is evenredig met hoe snel het veld door de spoel verandert, maal het aantal wikkelingen.", "This is Faraday’s induction. The voltage is proportional to how fast the field through the coil changes, times the number of turns."]
    },
    {
      kop: ["De fietsdynamo", "The bicycle dynamo"],
      tekst: ["Een fietsdynamo heeft een wieltje tegen de band. Het wieltje draait een magneet rond in een spoel. Hoe harder je fietst, hoe feller de lamp. Sta je stil, dan gaat het licht uit; daarom heeft een fietslamp vaak een condensator, zodat hij nog even nabrandt.", "A bicycle dynamo has a little wheel against the tyre. The wheel turns a magnet round in a coil. The faster you cycle, the brighter the lamp. When you stop, the light goes out; that is why a bike light often has a capacitor that keeps it glowing a little longer."],
      bouwer: ["Een naafdynamo zit in het midden van het voorwiel en draait met het wiel mee. Hij heeft veel magneetjes in een ring, zodat langzaam draaien al genoeg spanning geeft.", "A hub dynamo sits in the middle of the front wheel and turns with the wheel. It has many little magnets in a ring, so turning slowly already gives enough voltage."],
      maker: ["Een fietsdynamo levert zo’n 3 watt bij 6 volt. Door de spoel zelf wordt de stroom begrensd, zodat de lamp bij hoge snelheid niet doorbrandt.", "A bicycle dynamo delivers about 3 watts at 6 volts. The coil itself limits the current, so the lamp does not burn out at high speed."]
    },
    {
      kop: ["Rond is wisselstroom", "Round is alternating current"],
      tekst: ["Draait een magneet rond in een spoel, dan komt eerst de noordkant langs en dan de zuidkant. De stroom gaat daardoor de ene kant op en dan de andere. Eén rondje is één golf wisselstroom.", "If a magnet turns round in a coil, first the north side passes and then the south side. The current therefore goes one way and then the other. One turn is one wave of alternating current."],
      bouwer: ["Een generator in een centrale die 50 keer per seconde rondgaat, geeft precies 50 hertz. Met meer magneetparen mag hij langzamer draaien voor dezelfde frequentie.", "A generator in a power station that goes round 50 times per second gives exactly 50 hertz. With more magnet pairs it may turn more slowly for the same frequency."],
      maker: ["Een generator met één paar polen draait 3000 toeren per minuut voor 50 hertz. Een waterkrachtcentrale met veertig paar polen doet het met 75 toeren per minuut.", "A generator with one pair of poles turns at 3000 revolutions per minute for 50 hertz. A hydroelectric station with forty pairs of poles does it at 75 revolutions per minute."]
    },
    {
      kop: ["Zwaarder trappen", "Pedalling harder"],
      tekst: ["Met de lamp aan trapt een fiets met dynamo iets zwaarder dan met de lamp uit. Dat is geen toeval: de stroom die je maakt, moet ergens vandaan komen. Hoe meer stroom je afneemt, hoe harder de dynamo terugduwt.", "With the lamp on, pedalling a bike with a dynamo is a little harder than with the lamp off. That is no coincidence: the electricity you make has to come from somewhere. The more current you draw, the harder the dynamo pushes back."],
      bouwer: ["De stroom in de spoel maakt zelf ook een magneetveld, en dat remt de draaiende magneet. Zonder lamp loopt er geen stroom en remt er niets.", "The current in the coil also makes a magnetic field of its own, and that brakes the turning magnet. Without a lamp no current flows and nothing brakes."],
      maker: ["Zo wordt energie nooit gratis gemaakt: elke joule stroom kost een joule beweging, plus wat verlies aan warmte.", "That way energy is never made for free: every joule of electricity costs a joule of movement, plus some loss as heat."]
    },
    {
      kop: ["Overal dynamo’s", "Dynamos everywhere"],
      tekst: ["Bijna alle stroom van de wereld komt uit een draaiende generator: in een gascentrale, een kerncentrale, een waterkrachtcentrale of een windmolen. Alleen zonnepanelen en batterijen maken stroom zonder iets dat draait.", "Almost all the world’s electricity comes from a turning generator: in a gas power station, a nuclear power station, a hydroelectric station or a wind turbine. Only solar panels and batteries make electricity without anything turning."],
      bouwer: ["Er zijn ook kleine dynamo’s: een opwindzaklamp, een schudlamp met een magneet die heen en weer schuift, of een noodradio met een slinger.", "There are small dynamos too: a wind-up torch, a shake torch with a magnet that slides back and forth, or an emergency radio with a crank."],
      maker: ["Een draadloze lader werkt met hetzelfde idee: een spoel in de lader maakt een wisselend veld, en een spoel in je telefoon vangt het op en maakt er stroom van.", "A wireless charger works with the same idea: a coil in the charger makes an alternating field, and a coil in your phone catches it and turns it into current."]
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
