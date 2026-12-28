import { les } from '../../les.ts';

export default les({
  slug: "energie-vak-uit-de-maat",
  titel: ["Stroom en spanning uit de maat", "Current and voltage out of step"],
  doel: ["Reken uit waarom een kabel soms meer stroom draagt dan een apparaat echt gebruikt, en wat een condensator daaraan doet.", "Work out why a cable sometimes carries more current than a device really uses, and what a capacitor does about it."],
  leer: ["Bij wisselstroom gaan spanning en stroom steeds heen en weer. Een motor laat de stroom achterlopen, een condensator laat hem voorlopen. Loopt de stroom uit de maat, dan gaat een deel van de energie alleen heen en weer: blindvermogen.", "With alternating current, voltage and current keep going back and forth. A motor makes the current lag, a capacitor makes it lead. If the current is out of step, part of the energy only travels back and forth: reactive power."],
  kaarten: [
    {
      kop: ["Duwen op het goede moment", "Pushing at the right moment"],
      tekst: ["Denk aan iemand op een schommel. Duw je precies mee, dan gaat elke duw in de beweging zitten. Duw je te vroeg of te laat, dan werk je even hard maar helpt het minder. Bij wisselstroom is het net zo. De spanning duwt vijftig keer per seconde heen en weer. Alleen als de stroom in de maat meeloopt, telt elke duw volledig. Loopt hij uit de maat, dan is een deel van het duwen voor niets.", "Think of someone on a swing. If you push along at exactly the right moment, every push goes into the movement. If you push too early or too late, you work just as hard but it helps less. Alternating current is the same. The voltage pushes back and forth fifty times a second. Only if the current moves in step does every push count fully. If it is out of step, part of the pushing is for nothing."],
      bouwer: ["Vermogen is op elk moment spanning maal stroom. Zijn ze allebei positief of allebei negatief, dan gaat er energie naar het apparaat. Is de ene positief en de andere negatief, dan komt er juist energie terug. Bij een waterkoker lopen ze gelijk op en komt er niets terug.", "Power at any moment is voltage times current. If both are positive or both negative, energy goes to the device. If one is positive and the other negative, energy comes back instead. With a kettle they run in step and nothing comes back."],
      maker: ["Schrijf de spanning als een sinus en de stroom als dezelfde sinus, een hoek φ verschoven. Het gemiddelde vermogen is dan U × I × cos φ, met effectieve waarden. Bij φ = 0 is cos φ gelijk aan 1. Bij een verschuiving van 90 graden is cos φ gelijk aan 0: er loopt stroom, maar gemiddeld wordt er niets verbruikt.", "Write the voltage as a sine and the current as the same sine, shifted by an angle φ. The average power is then U × I × cos φ, with effective values. At φ = 0, cos φ equals 1. With a shift of 90 degrees, cos φ equals 0: current flows, but on average nothing is used."]
    },
    {
      kop: ["Een motor loopt achter", "A motor lags behind"],
      tekst: ["In een motor zitten spoelen: opgerolde draden die een magneet worden. Zo’n magneet opbouwen kost even tijd, en daarom komt de stroom later op gang dan de spanning. Even later verdwijnt de magneet weer en geeft hij zijn energie terug aan het net. Dat gebeurt honderd keer per seconde. Het lijkt op een veer die je indrukt en weer loslaat: het kost steeds moeite, maar je krijgt het ook weer terug.", "A motor contains coils: wound wires that become a magnet. Building up such a magnet takes a moment, and that is why the current gets going later than the voltage. A moment later the magnet disappears again and gives its energy back to the grid. That happens a hundred times a second. It is like a spring that you press and release: it takes effort each time, but you also get it back."],
      bouwer: ["De stroom loopt achter, zeggen technici. De energie die alleen heen en weer gaat, heet blindvermogen. Je betaalt er thuis niet voor, want er wordt niets van verbruikt. Maar de kabel moet die extra stroom wel dragen, en wordt er warmer van.", "Engineers say the current lags. The energy that only goes back and forth is called reactive power. You do not pay for it at home, because none of it is used up. But the cable does have to carry that extra current, and it gets warmer from it."],
      maker: ["Een spoel verzet zich tegen verandering van stroom: U = L × dI/dt. In een ideale spoel loopt de stroom 90 graden achter. Een echte motor zit daartussenin, want hij levert ook arbeid. Een motor op volle kracht heeft vaak een cos φ van 0,8 tot 0,9. Draait hij bijna leeg, dan zakt dat ver daaronder.", "A coil resists a change of current: U = L × dI/dt. In an ideal coil the current lags by 90 degrees. A real motor sits in between, because it also does work. A motor at full load often has a cos φ of 0.8 to 0.9. If it runs almost idle, that drops far below."]
    },
    {
      kop: ["Een voorbeeld met een motor", "An example with a motor"],
      tekst: ["Een motor gebruikt 800 watt om te draaien. Daarnaast gaat er 600 heen en weer voor zijn magneten. Toch draagt de kabel geen 1400, maar 1000. Dat komt doordat de twee niet tegelijk pieken. Je telt ze op als de zijden van een rechthoekige driehoek: 800 opzij, 600 omhoog, en de schuine zijde is 1000. Omdat ze op verschillende momenten komen, zitten ze elkaar dus maar half in de weg.", "A motor uses 800 watts to turn. Besides that, 600 goes back and forth for its magnets. Yet the cable does not carry 1400, but 1000. That is because the two do not peak at the same time. You add them like the sides of a right-angled triangle: 800 across, 600 up, and the slanted side is 1000. Because they come at different moments, they only half get in each other’s way."],
      bouwer: ["Elke zijde heeft een eigen eenheid. Het werkelijke vermogen is in watt, het blindvermogen in var en het geheel, het schijnbare vermogen, in voltampère. De arbeidsfactor is watt gedeeld door voltampère: hier 800 ÷ 1000 = 0,8.", "Each side has its own unit. The real power is in watts, the reactive power in var and the whole, the apparent power, in volt-amperes. The power factor is watts divided by volt-amperes: here 800 ÷ 1000 = 0.8."],
      maker: ["S² = P² + Q², dus S = √(800² + 600²) = √1 000 000 = 1000 VA. Bij 230 volt loopt er 1000 ÷ 230 ≈ 4,3 ampère, tegen 3,5 ampère als alles in de maat zou lopen. Het verlies in de kabel gaat met het kwadraat van de stroom: (1 ÷ 0,8)² ≈ 1,56, dus ruim de helft meer warmte.", "S² = P² + Q², so S = √(800² + 600²) = √1,000,000 = 1000 VA. At 230 volts 1000 ÷ 230 ≈ 4.3 amps flow, against 3.5 amps if everything ran in step. The loss in the cable goes with the square of the current: (1 ÷ 0.8)² ≈ 1.56, so over half as much heat again."]
    },
    {
      kop: ["Een emmertje als tegenwicht", "A bucket as a counterweight"],
      tekst: ["Een emmertje (condensator) doet het omgekeerde van een spoel. Het loopt vol als de spanning stijgt en loopt leeg als die zakt, precies op de momenten dat de magneet het andersom doet. Zet ze naast elkaar, en ze geven de energie aan elkaar door. Dan hoeft die niet meer door de lange kabel heen en weer. De kabel naar de motor wordt daardoor minder warm, en er past weer meer op.", "A bucket (capacitor) does the opposite of a coil. It fills up when the voltage rises and empties when it drops, exactly at the moments when the magnet does it the other way round. Put them side by side, and they pass the energy to each other. Then it no longer has to go back and forth through the long cable. The cable to the motor therefore gets less warm, and there is room for more on it again."],
      bouwer: ["Bij een condensator loopt de stroom juist voor op de spanning. Een fabriek met veel motoren zet er daarom een kast vol condensatoren naast. Dat heet compenseren. Voor de motor van 800 watt is een condensator van 600 var precies genoeg: dan draagt de kabel nog maar 800.", "With a capacitor the current runs ahead of the voltage instead. A factory with many motors therefore puts a cabinet full of capacitors next to them. That is called compensating. For the 800 watt motor a capacitor of 600 var is exactly enough: then the cable only carries 800."],
      maker: ["Een condensator levert Q = U² × 2 × π × f × C. Voor 600 var bij 230 volt en 50 hertz is C = 600 ÷ (230² × 314) ≈ 36 microfarad. Te veel compenseren is ook niet goed: dan loopt de stroom voor en kan de spanning te hoog worden. Daarom schakelen regelaars de condensatoren in stappen bij.", "A capacitor delivers Q = U² × 2 × π × f × C. For 600 var at 230 volts and 50 hertz, C = 600 ÷ (230² × 314) ≈ 36 microfarads. Compensating too much is not good either: then the current leads and the voltage can get too high. That is why controllers switch the capacitors in step by step."]
    },
    {
      kop: ["Knop voor de spanning op het net", "The voltage knob of the grid"],
      tekst: ["Voor het grote net is dit meer dan een rekensom. Met blindvermogen regelt de netbeheerder de spanning. Is er op een plek te weinig, dan zakt de spanning daar. Is er te veel, dan stijgt hij. Je kunt het niet ver vervoeren, dus het moet op veel plekken geregeld worden. Bij de grote stroomuitval in Spanje in 2025 lukte dat niet goed genoeg. Het hele land viel toen stil.", "For the big grid this is more than a sum. The grid operator uses reactive power to control the voltage. If there is too little in a place, the voltage drops there. If there is too much, it rises. You cannot carry it far, so it has to be controlled in many places. In the big power failure in Spain in 2025 that did not work well enough. The whole country came to a standstill."],
      bouwer: ["Een kabel met hoge spanning doet zelf ook mee. Loopt er weinig stroom, dan werkt hij als een condensator en stijgt de spanning. Loopt er veel, dan werkt hij als een spoel en zakt de spanning. Netbeheerders schakelen daarom spoelen en condensatoren in en uit.", "A high-voltage line plays a part itself too. If little current flows, it acts like a capacitor and the voltage rises. If a lot flows, it acts like a coil and the voltage drops. That is why grid operators switch coils and capacitors in and out."],
      maker: ["Vroeger leverden vooral grote centrales het blindvermogen. Nu die minder draaien, nemen anderen het over: omvormers van wind- en zonneparken, en synchrone compensatoren. Zo’n compensator is een grote motor die zonder last meedraait. Hij geeft blindvermogen of neemt het op en geeft het net ook extra draaiende massa.", "In the past mainly big power stations supplied the reactive power. Now that those run less, others take over: inverters of wind and solar parks, and synchronous condensers. Such a condenser is a big motor that spins along without a load. It supplies or absorbs reactive power and also gives the grid extra spinning mass."]
    }
  ],
  proef: {
    w: "schijnVermogen",
    kop: ["Hoeveel draagt de kabel?", "How much does the cable carry?"],
    tekst: ["Je krijgt het vermogen dat echt gebruikt wordt en het deel dat heen en weer gaat. Tel ze op als de zijden van een rechthoekige driehoek.", "You get the power that is really used and the part that goes back and forth. Add them like the sides of a right-angled triangle."],
    opdracht: ["Kies vier keer hoeveel de kabel draagt.", "Choose four times how much the cable carries."]
  },
  vragen: [
    {
      q: ["Wat doet een motor met wisselstroom?", "What does a motor do with alternating current?"],
      opts: [
        ["De stroom komt later op gang dan de spanning", "The current gets going later than the voltage"],
        ["De stroom loopt altijd precies gelijk met de spanning op", "The current always runs exactly in step with the voltage"],
        ["De stroom gaat nog maar één kant op", "The current only goes one way from then on"],
        ["De frequentie wordt twee keer zo hoog", "The frequency becomes twice as high"]
      ],
      a: 0,
      why: ["Een spoel moet eerst een magneet opbouwen. Daardoor loopt de stroom achter.", "A coil first has to build up a magnet. That is why the current lags."]
    },
    {
      q: ["Een apparaat gebruikt 400 watt en er gaat 300 var heen en weer. Hoeveel draagt de kabel?", "A device uses 400 watts and 300 var goes back and forth. How much does the cable carry?"],
      opts: [
        ["500 voltampère", "500 volt-amperes"],
        ["700 voltampère", "700 volt-amperes"],
        ["100 voltampère", "100 volt-amperes"],
        ["400 voltampère", "400 volt-amperes"]
      ],
      a: 0,
      why: ["Als zijden van een rechthoekige driehoek: 400² + 300² = 250 000, en de wortel daarvan is 500.", "As sides of a right-angled triangle: 400² + 300² = 250,000, and the square root of that is 500."]
    },
    {
      q: ["Waarom zet een fabriek condensatoren naast zijn motoren?", "Why does a factory put capacitors next to its motors?"],
      opts: [
        ["Dan hoeft er minder stroom door de kabel heen en weer", "Then less current has to go back and forth through the cable"],
        ["Dan draaien de motoren door als de stroom een dag uitvalt", "Then the motors keep turning when the power fails for a day"],
        ["Dan wordt de wisselstroom in de fabriek gelijkstroom", "Then the alternating current in the factory becomes direct current"],
        ["Dan gebruiken de motoren helemaal geen watt meer", "Then the motors no longer use any watts at all"]
      ],
      a: 0,
      why: ["Condensator en spoel geven de energie aan elkaar door, vlak bij de motor.", "Capacitor and coil pass the energy to each other, right next to the motor."]
    },
    {
      q: ["Zet op volgorde: van een rustige kabel naar een kabel met steeds meer stroom. Het echte vermogen is steeds 800 watt.", "Put in order: from a quiet cable to a cable with more and more current. The real power is always 800 watts."],
      opts: [
        ["Alles loopt in de maat", "Everything runs in step"],
        ["Er gaat 200 var heen en weer", "200 var goes back and forth"],
        ["Er gaat 600 var heen en weer", "600 var goes back and forth"],
        ["Er gaat 1500 var heen en weer", "1500 var goes back and forth"]
      ],
      kind: "order",
      why: ["Hoe meer blindvermogen, hoe langer de schuine zijde van de driehoek en hoe meer stroom de kabel draagt.", "The more reactive power, the longer the slanted side of the triangle and the more current the cable carries."]
    }
  ],
  kern: [
    ["Een spoel laat de stroom achterlopen, een condensator laat hem voorlopen.", "A coil makes the current lag, a capacitor makes it lead."],
    ["Blindvermogen gaat alleen heen en weer, maar de kabel moet het wel dragen.", "Reactive power only goes back and forth, but the cable does have to carry it."],
    ["Werkelijk vermogen en blindvermogen tel je op als de zijden van een rechthoekige driehoek.", "You add real power and reactive power like the sides of a right-angled triangle."]
  ]
});
