import { les } from '../../les.ts';

export default les({
  slug: "reken-schakelaar-en-lampje",
  titel: ["Een schakelaar en een lampje", "A switch and a light"],
  doel: ["Zie hoe een schakelaar een lampje aan en uit zet, en wat er gebeurt met twee schakelaars.", "See how a switch turns a light on and off, and what happens with two switches."],
  leer: ["Een lampje is aan (1) of uit (0). Met twee schakelaars kun je al kiezen: allebei, of één is genoeg.", "A light is on (1) or off (0). With two switches you can already choose: both, or one is enough."],
  kaarten: [
    {
      kop: ["Stroom loopt in een rondje", "Current flows in a loop"],
      tekst: ["Stroom gaat van de plus van de batterij, door het lampje, terug naar de min. Is het rondje ergens open, dan stopt de stroom en is het lampje uit. Een schakelaar maakt dat rondje open of dicht, zodat je het lampje aan en uit kunt zetten zonder draadjes los te halen. De stroom is dus niet op als hij door het lampje is geweest: hij komt gewoon terug. Volg het rondje eens met je vinger, van plus naar min, en kijk of je nergens hoeft te springen.", "Current goes from the plus of the battery, through the light, back to the minus. If the loop is open anywhere, the current stops and the light is off. A switch opens or closes that loop, so you can turn the light on and off without pulling wires loose. So the current is not used up after passing through the light: it simply comes back. Follow the circle with your finger, from plus to minus, and check that you never have to jump."],
      bouwer: ["Een stroomkring (circuit) is een gesloten rondje: van de pluspool van de batterij, door de LED en de stroomrem (weerstand), terug naar de minpool. Is de kring open, dan loopt er geen stroom (0 mA) en geeft de LED geen licht.", "A circuit is a closed loop: from the plus terminal of the battery, through the LED and the brake (resistor), back to the minus terminal. If the circuit is open, no current flows (0 mA) and the LED gives no light."],
      maker: ["Stroom vloeit alleen in een gesloten kring. Met 5 V, een rode LED (circa 2 V) en 330 Ω loopt er I = (5 − 2) / 330 ≈ 9 mA. Open de kring en I = 0.", "Current only flows in a closed circuit. With 5 V, a red LED (about 2 V) and 330 Ω, I = (5 − 2) / 330 ≈ 9 mA flows. Open the circuit and I = 0."]
    },
    {
      kop: ["Een schakelaar is een brug", "A switch is a bridge"],
      tekst: ["Een schakelaar maakt het rondje dicht of open. Is hij dicht, dan brandt het lampje. Is hij open, dan is het lampje uit. Een computer noemt aan 1 en uit 0. Meer heeft hij niet. Denk aan een ophaalbrug: is hij neer, dan kan alles erover, en anders staat het verkeer stil. Een half open brug bestaat niet, en dat is juist handig: je hoeft nooit te twijfelen wat er bedoeld wordt. Met één schakelaar kun je dus precies één vraag beantwoorden: ja of nee.", "A switch closes or opens the loop. When it is closed, the light is on. When it is open, the light is off. A computer calls on 1 and off 0. That is all it has. Think of a drawbridge: when it is down, everything can cross, and otherwise traffic stands still. A half-open bridge does not exist, and that is handy: you never have to doubt what is meant. So with one switch you can answer exactly one question: yes or no."],
      bouwer: ["Een schakelaar (switch) sluit of opent de kring. Is hij gesloten, dan loopt er stroom en brandt de LED. Is hij open, dan loopt er geen stroom en is de LED uit. In de digitale techniek heet aan logisch 1 en uit logisch 0. Eén zo’n waarde heet een bit.", "A switch closes or opens the circuit. When it is closed, current flows and the LED is on. When it is open, no current flows and the LED is off. In digital electronics on is called logic 1 and off logic 0. One such value is called a bit."],
      maker: ["Een schakelaar is een binair element: twee toestanden, gesloten of open. In 5 V-logica (74HC) geldt een spanning boven circa 3,5 V als 1 en onder circa 1,5 V als 0. Eén toestand is één bit.", "A switch is a binary element: two states, closed or open. In 5 V logic (74HC) a voltage above about 3.5 V counts as 1 and below about 1.5 V as 0. One state is one bit."]
    },
    {
      kop: ["Twee schakelaars", "Two switches"],
      tekst: ["Zet je twee schakelaars na elkaar, dan moeten ze allebei dicht: dat heet EN (AND). Zet je ze naast elkaar, dan is één genoeg: dat heet OF (OR). Met zulke keuzes gaat een computer straks rekenen. Een voorbeeld van EN: een magnetron draait alleen als de deur dicht is én je op start drukt. Een voorbeeld van OF: een bel met een knop bij de voordeur en een bij de achterdeur. Op wie je ook drukt, hij gaat.", "Put two switches one after the other and both must be closed: that is called AND. Put them side by side and one is enough: that is called OR. With choices like these a computer will soon calculate. An example of AND: a microwave only runs if the door is closed and you press start. An example of OR: a bell with a button at the front door and one at the back door. Whichever you press, it rings."],
      bouwer: ["Na elkaar heet in serie, naast elkaar heet parallel. In een tabel zie je het verschil meteen. Bij EN geeft alleen 1 en 1 een 1; de andere drie standen geven 0. Bij OF is het andersom: alleen 0 en 0 geeft een 0. Zo’n rijtje met alle standen heet een waarheidstabel.", "One after the other is called in series, side by side is called in parallel. In a table you see the difference at once. With AND only 1 and 1 gives a 1; the other three settings give 0. With OR it is the other way round: only 0 and 0 gives a 0. Such a list of all settings is called a truth table."],
      maker: ["Serie geeft Y = A · B (AND), parallel Y = A + B (OR). Met een omkeerder (NOT) erbij kun je elke logische functie maken. Een chip als de 74HC08 doet AND met transistors in plaats van schakelaars.", "Series gives Y = A · B (AND), parallel Y = A + B (OR). Add an inverter (NOT) and you can build any logic function. A chip like the 74HC08 does AND with transistors instead of switches."]
    },
    {
      kop: ["Een voorbeeld: de lamp in je kamer", "An example: the light in your room"],
      tekst: ["Het lichtknopje in je kamer werkt net zo. Zet je hem aan, dan is het rondje dicht en loopt er stroom door de lamp. Zet je hem uit, dan zit er een gat in het rondje. De draden lopen door de muur, maar het idee is hetzelfde als bij je batterij en je lampje. Alleen is de stroom uit het stopcontact veel sterker, en gevaarlijk om aan te raken. Oefenen doe je daarom altijd met een batterij, nooit met een stopcontact.", "The light switch in your room works the same way. Switch it on and the loop is closed and current flows through the lamp. Switch it off and there is a gap in the loop. The wires run through the wall, but the idea is the same as with your battery and your light. But mains current is much stronger, and dangerous to touch. So always practise with a battery, never with a wall socket."],
      bouwer: ["De schakelaar onderbreekt de stroomkring. In huis is de spanning 230 volt in plaats van een paar volt. Daarom zitten de draden veilig weggewerkt in de muur, en raak je ze nooit aan.", "The switch breaks the circuit. At home the voltage is 230 volts instead of a few volts. That is why the wires are safely hidden in the wall, and you never touch them."],
      maker: ["Een lichtschakelaar onderbreekt de draad die spanning draagt, zodat de lamp spanningsloos is als hij uit staat. Stroom uit een batterij en stroom uit het stopcontact gedragen zich bij aan en uit hetzelfde: rondje dicht is stroom, rondje open is geen stroom.", "A light switch breaks the wire that carries the voltage, so the lamp has no voltage when it is off. Current from a battery and current from the wall socket behave the same for on and off: loop closed is current, loop open is no current."]
    },
    {
      kop: ["Een trap met twee knoppen", "Stairs with two switches"],
      tekst: ["Op een trap kun je het licht beneden aanzetten en boven weer uit. Dat lukt met twee schakelaars die elk twee kanten op kunnen. Zet je één van de twee om, dan verandert het licht, hoe de andere ook staat. Dat is weer een andere keuze dan EN of OF. Het licht is aan als de twee verschillend staan, en uit als ze gelijk staan. Die keuze heet ANDERS, en je hebt hem straks nodig om te kunnen optellen.", "On the stairs you can switch the light on downstairs and off again upstairs. That works with two switches that can each go two ways. Flip either of the two and the light changes, however the other one is set. That is yet another choice than AND or OR. The light is on when the two are set differently, and off when they are the same. That choice is called XOR, and you will soon need it to be able to add."],
      bouwer: ["Elke schakelaar kiest tussen twee draden. Het lampje brandt als beide schakelaars dezelfde draad kiezen. Zet je er één om, dan kiezen ze verschillende draden en is het rondje open. Zet je de andere ook om, dan kiezen ze weer dezelfde.", "Every switch chooses between two wires. The light shines when both switches choose the same wire. Flip one and they choose different wires and the loop is open. Flip the other one too and they choose the same wire again."],
      maker: ["Het lampje brandt als A en B gelijk staan. Dat is het omgekeerde van ANDERS (XOR), dat 1 zegt als A en B verschillen. Met ANDERS ga je straks optellen: het is de poortwachter die het cijfer van een kolom maakt.", "The light shines when A and B are the same. That is the opposite of XOR, which says 1 when A and B differ. You will soon add with XOR: it is the gatekeeper that makes the digit of a column."]
    },
    {
      kop: ["Zonder lampje: kortsluiting", "Without a light: short circuit"],
      tekst: ["Verbind je de plus en de min van een batterij met alleen een draadje, zonder lampje ertussen, dan remt er niets. Er gaat in één keer heel veel stroom lopen. Het draadje en de batterij worden heet, en een grote batterij kan zelfs gaan branden. Dat heet kortsluiting. Zet daarom altijd iets in het rondje dat de stroom remt, zoals een lampje.", "If you connect the plus and minus of a battery with just a wire, without a light in between, nothing slows it down. A huge amount of current starts flowing at once. The wire and the battery get hot, and a big battery can even catch fire. That is called a short circuit. So always put something in the loop that slows the current, such as a light."],
      bouwer: ["Stroom is spanning gedeeld door hoeveel er geremd wordt. Een lampje remt flink, een draadje bijna niet. Zonder rem loopt er dus zoveel stroom als de batterij kan geven: bij een AA-batterij een paar ampère, bij een accu honderden. Daarom heeft een lampje (LED) altijd een stroomrem (weerstand) nodig, en zit er in huis een zekering die afslaat.", "Current is voltage divided by how much is being slowed down. A light slows it a lot, a wire hardly at all. So without a brake as much current flows as the battery can give: a few amperes for an AA battery, hundreds for a car battery. That is why a light (LED) always needs a resistor, and why a house has a fuse that trips."],
      maker: ["I = U / R met R ≈ 0 begrensd door de inwendige weerstand van de bron: een alkaline AA-cel van circa 0,1 tot 0,2 ohm levert kortstondig 5 tot 10 A, een lithium-ion-cel tientallen ampères. Het vermogen I²R in draad en cel geeft snelle opwarming; lithium-ioncellen kunnen in thermische ontsporing raken. Zekeringen en PTC-elementen begrenzen dat.", "I = U / R with R ≈ 0 is limited by the internal resistance of the source: an alkaline AA cell of about 0.1 to 0.2 ohms briefly delivers 5 to 10 A, a lithium-ion cell tens of amperes. The power I²R in wire and cell causes rapid heating; lithium-ion cells can go into thermal runaway. Fuses and PTC elements limit that."]
    }
  ],
  proef: {
    w: "kring",
    kop: ["Zet de schakelaars om", "Flip the switches"],
    tekst: ["Tik op A en B. Wissel tussen na elkaar en naast elkaar.", "Tap A and B. Switch between one after the other and side by side."],
    opdracht: ["Laat het lampje branden met de schakelaars na elkaar, en daarna naast elkaar met maar één schakelaar dicht.", "Light the lamp with the switches one after the other, and then side by side with only one switch closed."]
  },
  vragen: [
    {
      q: ["Wat doet een schakelaar die dicht is?", "What does a closed switch do?"],
      opts: [
        ["Hij maakt het rondje dicht, dus het lampje brandt", "It closes the loop, so the light is on"],
        ["Hij houdt de stroom tegen", "It blocks the current"],
        ["Hij maakt het lampje feller", "It makes the light brighter"],
        ["Hij stuurt de stroom altijd om het lampje heen", "It always diverts the current around the light"]
      ],
      a: 0,
      why: ["Dicht betekent: de brug ligt erover. De stroom kan rond en het lampje gaat aan.", "Closed means: the bridge is in place. The current can flow round and the light comes on."]
    },
    {
      q: ["Twee schakelaars staan na elkaar. A is dicht, B is open. Brandt het lampje?", "Two switches are one after the other. A is closed, B is open. Is the light on?"],
      opts: [
        ["Nee, B houdt het rondje open", "No, B keeps the loop open"],
        ["Ja, A is dicht", "Yes, A is closed"],
        ["Een beetje", "A little"],
        ["Ja, want B maakt een tweede route", "Yes, because B creates a second route"]
      ],
      a: 0,
      why: ["Na elkaar moeten ze allebei dicht zijn. Dat is EN (AND).", "One after the other, both must be closed. That is AND."]
    },
    {
      q: ["Hoe noemt een computer een lampje dat brandt?", "What does a computer call a light that is on?"],
      opts: [
        ["1", "1"],
        ["0", "0"],
        ["2", "2"],
        ["Aan zonder getal: alleen uit krijgt een code", "On without a number: only off is given a code"]
      ],
      a: 0,
      why: ["Aan is 1 en uit is 0. Met alleen die twee kan een computer alles.", "On is 1 and off is 0. With only those two a computer can do everything."]
    }
  ],
  kern: [
    ["Een lampje is aan (1) of uit (0).", "A light is on (1) or off (0)."],
    ["Twee schakelaars na elkaar moeten allebei dicht: dat is EN (AND).", "Two switches one after the other must both be closed: that is AND."],
    ["Twee schakelaars naast elkaar: één is genoeg, dat is OF (OR).", "Two switches side by side: one is enough, that is OR."]
  ],
  bouw: "de-seinlamp"
});
