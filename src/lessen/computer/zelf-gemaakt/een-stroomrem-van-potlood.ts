import { les } from '../../les.ts';

export default les({
  slug: "diep-een-stroomrem-van-potlood",
  titel: ["Een stroomrem van potlood", "A brake made of pencil"],
  doel: ["Maak zelf een stroomrem (weerstand): een dikke potloodstreep op papier, met je lampje erachter.", "Make your own brake (resistor): a thick pencil line on paper, with your light behind it."],
  leer: ["Hoe langer en dunner de weg, hoe meer de stroom wordt afgeremd.", "The longer and thinner the path, the more the current is slowed down."],
  kaarten: [
    {
      kop: ["Potlood geleidt", "Pencil conducts"],
      tekst: ["De punt van een potlood is geen lood, maar grafiet: een soort koolstof. Grafiet geleidt stroom, maar niet zo goed als koper. Het remt de stroom dus af. Je kunt het zien: trek een dikke streep op papier, zet er twee draadjes op en het lampje brandt zwak. Schuif je ze naar elkaar toe, dan wordt het feller. Vroeger dacht men echt dat het lood was, en die naam is blijven hangen.", "The tip of a pencil is not lead but graphite: a kind of carbon. Graphite conducts current, but not as well as copper. So it slows the current down. You can see it: draw a thick line on paper, put two wires on it and the light glows weakly. Slide them closer together, and it gets brighter. People once really thought it was lead metal, and the name stuck."],
      bouwer: ["In vaktaal is de streep een weerstand. Hoeveel ohm hij heeft, hangt af van drie dingen: hoe lang, hoe breed en hoe dik de streep is. Twee keer zo lang is twee keer zoveel ohm, twee keer zo breed is de helft. Een zacht potlood (B) heeft meer grafiet en geleidt beter dan een hard (H).", "In technical terms the line is a resistor. How many ohms it has depends on three things: how long, how wide and how thick the line is. Twice as long is twice as many ohms, twice as wide is half. A soft pencil (B) has more graphite and conducts better than a hard one (H)."],
      maker: ["Grafiet heeft een soortelijke weerstand die duizenden keren hoger is dan die van koper. Een potloodstreep van een paar centimeter heeft daardoor al gauw tientallen kΩ, afhankelijk van hoe dik je kleurt.", "Graphite has a resistivity thousands of times higher than copper. A pencil line a few centimetres long therefore easily has tens of kΩ, depending on how thickly you colour."]
    },
    {
      kop: ["Lang en dun remt meer", "Long and thin slows more"],
      tekst: ["Een lange streep is een lange weg: meer rem. Een dikke streep, waar je vaak overheen kleurt, is een brede weg: minder rem. Net als water door een lange dunne slang. Jij kunt dus zelf een waarde maken: gum een stukje weg en de rem wordt groter, kleur er iets bij en hij wordt kleiner. Met een meter erop zie je het getal meelopen terwijl je tekent.", "A long line is a long path: more braking. A thick line that you colour over many times is a wide path: less braking. Just like water through a long thin hose. So you can make a value yourself: rub out a bit and the brake gets bigger, colour in some more and it gets smaller. With a meter on it you see the number move while you draw."],
      bouwer: ["De weerstand groeit met de lengte en wordt kleiner als de streep breder of dikker is. Twee keer zo lang is twee keer zoveel ohm; twee keer zo breed is de helft.", "Resistance grows with length and gets smaller when the line is wider or thicker. Twice as long is twice as many ohms; twice as wide is half."],
      maker: ["R = ρ × L ÷ A: weerstand is soortelijke weerstand (ρ) keer lengte, gedeeld door doorsnede. Verdubbel L en R verdubbelt; verdubbel de doorsnede en R halveert. Zo ontwerp je ook de lijntjes op een printplaat.", "R = ρ × L ÷ A: resistance is resistivity (ρ) times length, divided by cross-section. Double L and R doubles; double the cross-section and R halves. That is also how you design the lines on a circuit board."]
    },
    {
      kop: ["Zo zit een echte stroomrem in elkaar", "This is what a real brake is like inside"],
      tekst: ["Veel stroomremmen zijn een staafje met een laagje koolstof of metaal, met een spiraal erin gesneden. Hoe langer de spiraal, hoe meer ohm. De kleurringen vertellen hoeveel. Zonder die spiraal zou zo’n staafje te kort zijn om veel te remmen. Het is als een wandelpad dat een berg op slingert: hetzelfde stukje berg, maar een veel langere weg. De laatste ring zegt hoe precies de waarde klopt.", "Many brakes are a little rod with a layer of carbon or metal, with a spiral cut into it. The longer the spiral, the more ohms. The colour rings tell you how many. Without that spiral such a rod would be too short to brake much. It is like a footpath winding up a mountain: the same bit of mountain, but a much longer way. The last ring says how exact the value is."],
      bouwer: ["Het staafje is van keramiek, een soort porselein dat geen stroom doorlaat en goed tegen warmte kan. Een voorbeeld van de ringen: rood, rood, bruin is 2, 2 en één nul, dus 220 ohm. Een gouden ring erachter betekent: hooguit 5 procent ernaast. Het zit dan tussen 209 en 231 ohm.", "The rod is made of ceramic, a kind of porcelain that does not conduct and stands up well to heat. An example of the rings: red, red, brown is 2, 2 and one zero, so 220 ohms. A gold ring after it means: at most 5 per cent off. It is then between 209 and 231 ohms."],
      maker: ["Metaalfilmweerstanden hebben een spiraal die met een laser wordt gesneden tot de gemeten waarde klopt, meestal op 1 % nauwkeurig. Vier of vijf ringen geven cijfers, vermenigvuldiger en tolerantie: bruin-zwart-rood = 10 × 100 = 1 kΩ.", "Metal film resistors have a spiral cut by a laser until the measured value is right, usually to 1 %. Four or five rings give digits, multiplier and tolerance: brown-black-red = 10 × 100 = 1 kΩ."]
    },
    {
      kop: ["Reken het na: twee keer zo lang", "Work it out: twice as long"],
      tekst: ["Een potloodstreep van 5 centimeter remt bijvoorbeeld 20 000 ohm. Maak je hem twee keer zo lang, 10 centimeter, dan wordt het 40 000 ohm: twee keer zoveel rem. Kleur je hem twee keer zo breed, dan wordt het de helft: 10 000 ohm. Lengte en breedte werken dus tegen elkaar in. Maak je hem allebei twee keer zo groot, dan verandert er niets: probeer dat maar eens na te meten.", "A pencil line of 5 centimetres brakes, for example, 20,000 ohms. Make it twice as long, 10 centimetres, and it becomes 40,000 ohms: twice as much braking. Colour it twice as wide and it becomes half: 10,000 ohms. So length and width work against each other. If you double both, nothing changes: just try measuring that."],
      bouwer: ["De stroomrem (weerstand) groeit evenredig met de lengte en wordt kleiner met de breedte. Meet het zelf met een multimeter op de stand voor ohm, met de punten op de twee uiteinden van de streep.", "The brake (resistor) grows in proportion to the length and gets smaller with the width. Measure it yourself with a multimeter on the ohms setting, with the probes on the two ends of the line."],
      maker: ["R = ρ × L ÷ A, met ρ hoe goed het materiaal remt, L de lengte en A de doorsnede. Grafiet remt ongeveer 600 keer zo sterk als koper. Een potloodlaagje is maar een paar duizendste millimeter dik; daardoor komt je streep op duizenden ohm.", "R = ρ × L ÷ A, with ρ how strongly the material brakes, L the length and A the cross-section. Graphite brakes about 600 times as strongly as copper. A pencil layer is only a few thousandths of a millimetre thick; that is why your line ends up at thousands of ohms."]
    },
    {
      kop: ["Zacht of hard potlood", "Soft or hard pencil"],
      tekst: ["Een zacht potlood, zoals 6B, bevat veel grafiet en tekent donker. Een hard potlood, zoals 2H, bevat meer klei en tekent licht. Een streep van een zacht potlood laat dus meer stroom door. Probeer het: met 6B brandt je lampje feller dan met een gewoon HB-potlood. Het papier doet ook mee: op ruw papier blijft meer grafiet zitten dan op glad papier. Veeg na afloop je vingers af, want ook daarop geleidt het.", "A soft pencil, like 6B, contains a lot of graphite and draws dark. A hard pencil, like 2H, contains more clay and draws light. So a line from a soft pencil lets more current through. Try it: with 6B your light shines brighter than with an ordinary HB pencil. The paper matters too: more graphite stays on rough paper than on smooth. Wipe your fingers afterwards, because it conducts on them too."],
      bouwer: ["De kern van een potlood is een mengsel van grafiet en klei. Klei geleidt geen stroom. Hoe meer klei, hoe meer rem. B staat voor zwart (black), H voor hard.", "The core of a pencil is a mixture of graphite and clay. Clay does not conduct current. The more clay, the more braking. B stands for black, H for hard."],
      maker: ["Grafiet bestaat uit laagjes koolstofatomen waarin elektronen vrij kunnen bewegen, maar alleen binnen een laagje. Tussen de losse korreltjes in de streep moet de stroom steeds overspringen. Daardoor remt een streep veel meer dan een massief staafje grafiet.", "Graphite consists of layers of carbon atoms in which electrons can move freely, but only within a layer. Between the loose grains in the line, the current has to keep jumping across. That is why a line brakes much more than a solid stick of graphite."]
    },
    {
      kop: ["Een draaiknop van potlood", "A knob made of pencil"],
      tekst: ["Teken een lange, dikke streep. Zet één draadje aan het begin en schuif het andere draadje over de streep. Hoe verder je schuift, hoe langer de weg en hoe zwakker het lampje brandt. Zo heb je een knop die de stroom regelt. Een volumeknop of een dimmer werkt ook zo: van binnen schuift een contactje over een baantje dat de stroom remt. Dat baantje is vaak ook van koolstof.", "Draw a long, thick line. Put one wire at the start and slide the other wire along the line. The further you slide, the longer the path and the dimmer the light. That way you have a knob that controls the current. A volume knob or a dimmer works the same way: inside, a little contact slides over a track that slows the current. That track is often made of carbon too."],
      bouwer: ["Zo’n regelbare stroomrem heet een draaiknop (potmeter). Er zit een baantje koolstof in met aan beide uiteinden een pootje, en een sleepcontact in het midden. Gebruik je het begin en het sleepcontact, dan verandert de rem als je draait. Gebruik je alle drie de pootjes, dan deelt de knop de spanning in twee stukken.", "Such an adjustable resistor is called a potentiometer. Inside there is a carbon track with a pin at both ends, and a sliding contact in the middle. If you use the start and the sliding contact, the resistance changes as you turn. If you use all three pins, the knob divides the voltage into two parts."],
      maker: ["Als variabele weerstand (twee aansluitingen) of als spanningsdeler (drie aansluitingen): U(uit) = U(in) · R2 / (R1 + R2). Volumeknoppen hebben vaak een logaritmisch verloop, omdat het oor luidheid logaritmisch waarneemt. Grafietsporen zijn temperatuurgevoelig en slijten; precisiepotmeters gebruiken cermet of draadgewonden banen.", "As a variable resistor (two terminals) or as a voltage divider (three terminals): U(out) = U(in) · R2 / (R1 + R2). Volume knobs often have a logarithmic taper, because the ear perceives loudness logarithmically. Graphite tracks are temperature-sensitive and wear; precision potentiometers use cermet or wire-wound tracks."]
    }
  ],
  proef: {
    w: "pencil",
    kop: ["Proefje: teken je stroomrem", "Try it: draw your brake"],
    tekst: ["Kies hoe lang de streep is en hoe vaak je eroverheen kleurt. Kijk hoeveel ohm dat geeft en hoe fel het lampje brandt.", "Choose how long the line is and how often you colour over it. See how many ohms that gives and how bright the light glows."],
    opdracht: ["Laat het lampje goed branden: minstens 1 milliampère.", "Make the light glow well: at least 1 milliampere."]
  },
  vragen: [
    {
      q: ["Je maakt de streep twee keer zo lang. Wat doet de stroomrem?", "You make the line twice as long. What does the brake do?"],
      opts: [
        ["Hij remt twee keer zo veel", "It brakes twice as much"],
        ["Hij remt half zo veel", "It brakes half as much"],
        ["Er verandert niets", "Nothing changes"],
        ["Hij remt vier keer zo veel", "It brakes four times as much"]
      ],
      a: 0,
      why: ["Een twee keer zo lange weg heeft twee keer zoveel ohm.", "A path twice as long has twice as many ohms."]
    },
    {
      q: ["Waarom kleur je vaak over dezelfde streep?", "Why do you colour over the same line many times?"],
      opts: [
        ["Dan wordt de weg dikker en remt hij minder", "Then the path gets thicker and brakes less"],
        ["Dan gaat het lampje uit", "Then the light goes out"],
        ["Dan wordt het papier sterker", "Then the paper gets stronger"],
        ["Dan maak je de weg langer zonder hem breder te maken", "It makes the path longer without making it wider"]
      ],
      a: 0,
      why: ["Meer grafiet is een bredere weg voor de stroom.", "More graphite is a wider path for the current."]
    },
    {
      q: ["Waar is de punt van een potlood van gemaakt?", "What is the tip of a pencil made of?"],
      opts: [
        ["Grafiet, een soort koolstof", "Graphite, a kind of carbon"],
        ["Lood, een zacht en grijs metaal", "Lead, a soft and grey metal"],
        ["Koper, net als in een draad", "Copper, just like in a wire"],
        ["Een staafje ijzer, net als een spijker", "A rod of iron, just like a nail"]
      ],
      a: 0,
      why: ["Het heet potlood, maar er zit geen lood in.", "It is called a lead pencil, but there is no lead in it."]
    }
  ],
  kern: [
    ["Grafiet uit een potlood geleidt stroom, maar minder goed dan koper.", "Graphite from a pencil conducts current, but less well than copper."],
    ["Hoe langer en dunner de weg, hoe meer de stroom wordt afgeremd.", "The longer and thinner the path, the more the current is braked."],
    ["Een echte stroomrem is een staafje met een laagje koolstof of metaal en een spiraal erin.", "A real brake is a little rod with a layer of carbon or metal and a spiral cut into it."]
  ],
  gebouwd: {
    slug: "je-eerste-lampje",
    wat: ["Bij je eerste lampje zat er een stroomrem van 220 Ω voor het lampje. Nu maak je er zelf een.", "With your first light there was a 220 Ω brake in front of the light. Now you make one yourself."]
  },
  maak: {
    nodig: [
      ["Wit papier", "White paper"],
      ["Een zacht potlood: 6B of 8B", "A soft pencil: 6B or 8B"],
      ["Je prikbord met voeding, een lampje en twee draadjes", "Your board with power supply, a light and two wires"]
    ],
    stappen: [
      ["Kleur een streep van 1 cm breed en 5 cm lang. Ga er vijf keer stevig overheen, tot hij glanst.", "Colour a line 1 cm wide and 5 cm long. Go over it firmly five times, until it shines."],
      ["Zet het lampje op het prikbord: de lange poot in een rij met een draadje naar het papier, de korte poot naar min.", "Put the light on the board: the long leg in a row with a wire to the paper, the short leg to minus."],
      ["Druk het eind van een draadje van plus op het ene eind van de streep, en het draadje van het lampje op het andere eind.", "Press the end of a wire from plus onto one end of the line, and the wire from the light onto the other end."],
      ["Schuif een draadje over de streep naar het andere toe. Wordt het lampje feller? Doe het in het donker: het licht is zwak.", "Slide one wire along the line towards the other. Does the light get brighter? Do it in the dark: the light is faint."]
    ],
    veilig: ["Werk met de 5 volt van je prikbord. Je potloodstreep is meteen de stroomrem, dus het lampje gaat niet stuk. Laat de twee draadjes elkaar niet raken: dan is er geen stroomrem meer.", "Work with the 5 volts of your board. Your pencil line is the brake itself, so the light does not break. Do not let the two wires touch: then there is no brake any more."]
  }
});
