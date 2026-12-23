import { les } from '../../les';

export default les({
  slug: "vak-printplaten",
  titel: ["Een printplaat ontwerpen", "Designing a circuit board"],
  doel: ["Reken uit hoe breed een koperspoor moet zijn, en volg de stappen van schema tot printplaat uit de fabriek.", "Work out how wide a copper track must be, and follow the steps from schematic to circuit board from the factory."],
  leer: ["Een koperspoor is ook een stroomrem; breedte, lengte, een massavlak en de plek van onderdelen bepalen of je schakeling goed werkt.", "A copper track is also a brake; width, length, a ground plane and where parts sit decide whether your circuit works well."],
  kaarten: [
    {
      kop: ["Van proefbord naar printplaat", "From board to circuit board"],
      tekst: ["Op een proefbord prik je draadjes, maar die kunnen loszitten en storing opvangen. In elk apparaat zit daarom een printplaat: een plaat van glasvezel met dunne banen koper erop. De onderdelen worden erop gesoldeerd. Het koper is meestal 0,035 millimeter dik, dunner dan een haar. De groene kleur is maar een laklaag, die voorkomt dat soldeer op de verkeerde plek komt. Er bestaan net zo goed rode, blauwe en zwarte platen.", "On a board you plug in wires, but they can come loose and pick up interference. That is why every device has a circuit board: a sheet of fibreglass with thin copper tracks on it. The parts are soldered onto it. The copper is usually 0.035 millimetres thick, thinner than a hair. The green colour is only a coat of varnish that stops solder from ending up in the wrong place. Red, blue and black boards exist just as well."],
      bouwer: ["De printplaat heet PCB (printed circuit board). De plaat is meestal FR-4, glasvezel met epoxy, 1,6 mm dik. Een groene laklaag (soldeermasker) beschermt het koper, en witte letters (de opdruk) tonen waar elk onderdeel hoort.", "The circuit board is called a PCB (printed circuit board). The sheet is usually FR-4, fibreglass with epoxy, 1.6 mm thick. A green coating (solder mask) protects the copper, and white letters (the silkscreen) show where each part goes."],
      maker: ["Koperdikte wordt in ons per vierkante voet opgegeven: 1 oz is ongeveer 35 µm. Onderdelen zijn doorsteekmontage (pootjes door gaten) of oppervlaktemontage (SMD, op pads). SMD is kleiner en machinaal te plaatsen; de meeste moderne chips bestaan alleen nog zo.", "Copper thickness is given in ounces per square foot: 1 oz is about 35 µm. Parts are through-hole (legs through holes) or surface mount (SMD, on pads). SMD is smaller and can be placed by machine; most modern chips only exist that way."]
    },
    {
      kop: ["Een spoor is ook een stroomrem", "A track is also a brake"],
      tekst: ["Koper geleidt goed, maar niet perfect. Een spoor van 1 millimeter breed en 20 centimeter lang heeft ongeveer 0,1 ohm. Bij 1 ampère valt er dan 0,1 volt weg. Maak je het spoor vijf keer zo smal, 0,2 millimeter, dan is het 0,5 ohm en valt er een halve volt weg. Dat merkt een chip van 3,3 volt al. Vergelijk het met een smalle deur: dezelfde menigte komt er wel door, maar met meer gedrang.", "Copper conducts well, but not perfectly. A track 1 millimetre wide and 20 centimetres long has about 0.1 ohms. At 1 ampere 0.1 volts is then lost. Make the track five times narrower, 0.2 millimetres, and it is 0.5 ohms and half a volt is lost. A 3.3-volt chip already notices that. Compare it with a narrow door: the same crowd gets through, but with more pushing."],
      heel: ['maker'], bouwer: ["De weerstand is R = ρ × lengte ÷ (breedte × dikte), met ρ = 1,7 × 10⁻⁸ Ωm voor koper. Twee keer zo lang is twee keer zoveel weerstand; twee keer zo breed is de helft. Het spanningsverlies is U = I × R, de wet van Ohm.", "The resistance is R = ρ × length ÷ (width × thickness), with ρ = 1.7 × 10⁻⁸ Ωm for copper. Twice as long is twice the resistance; twice as wide is half. The voltage loss is U = I × R, Ohm’s law."],
      maker: ["Met 1 oz koper is de vlakweerstand ongeveer 0,5 mΩ per vierkant: een spoor van 1 mm breed en 200 mm lang is 200 vierkanten, dus 0,1 Ω. Koper wordt warmer en dan ook slechter geleidend: ongeveer 0,4 procent meer weerstand per graad.", "With 1 oz copper the sheet resistance is about 0.5 mΩ per square: a track 1 mm wide and 200 mm long is 200 squares, so 0.1 Ω. Copper gets warmer and then conducts worse too: about 0.4 percent more resistance per degree."]
    },
    {
      kop: ["Breed genoeg voor de stroom", "Wide enough for the current"],
      tekst: ["Wat wegvalt, wordt warmte: stroom keer stroom keer weerstand. Een spoor van 0,5 ohm met 1 ampère maakt een halve watt warmte. Daarom maak je sporen voor de voeding breed en sporen voor signalen smal. Voor 1 ampère neem je buitenop ongeveer 0,3 tot 0,5 millimeter, voor signalen is 0,2 genoeg. Verdubbel je de stroom, dan wordt het vier keer zo warm, want de stroom telt twee keer mee.", "What is lost becomes heat: current times current times resistance. A track of 0.5 ohms with 1 ampere makes half a watt of heat. That is why you make power tracks wide and signal tracks narrow. For 1 ampere you take about 0.3 to 0.5 millimetres on the outside, for signals 0.2 is enough. Double the current, and it gets four times as warm, because the current counts twice."],
      bouwer: ["Warmte is P = I² × R. Ontwerpers gebruiken tabellen uit de norm IPC-2152 die per stroom en toegestane opwarming, bijvoorbeeld 10 graden, de breedte geven. Binnenlagen koelen slechter dan buitenlagen en moeten breder.", "Heat is P = I² × R. Designers use tables from the IPC-2152 standard that give the width per current and allowed temperature rise, for example 10 degrees. Inner layers cool worse than outer layers and must be wider."],
      maker: ["Naast warmte telt het spanningsverlies op een lange voedingslijn; bij stromen van tientallen ampère, zoals bij een processor, gebruik je hele koperen vlakken en veel parallelle via’s. Een via van 0,3 mm boorgat kan ongeveer 1 A aan.", "Besides heat, the voltage loss on a long power line counts; with currents of tens of amperes, as with a processor, you use whole copper planes and many parallel vias. A via with a 0.3 mm drill hole can handle about 1 A."]
    },
    {
      kop: ["Een hele laag als min", "A whole layer as minus"],
      tekst: ["Stroom loopt altijd in een rondje: heen door het spoor en terug via de min. Als die terugweg ver omloopt, vormt hij een grote lus die als antenne werkt en storing opvangt en uitzendt. Daarom maak je vaak een hele laag koper tot min. Elke stroom vindt dan vlak onder zijn spoor de kortste weg terug. Knip je die laag ergens doormidden, dan moet de stroom omlopen en begint de storing opnieuw.", "Current always runs in a loop: there through the track and back through the minus. If that return path takes a long way round, it forms a big loop that works as an antenna and picks up and sends out interference. That is why you often make a whole copper layer the minus. Every current then finds the shortest way back right under its track. If you cut that layer in half somewhere, the current has to go round and the interference starts again."],
      bouwer: ["Zo’n laag heet massavlak (ground plane). Zet de ontkoppelcondensator van 100 nF binnen een paar millimeter van de voedingspin van elke chip, met korte verbindingen naar het massavlak. Snelle signalen mogen niet over een gat of spleet in het massavlak lopen.", "Such a layer is called a ground plane. Put the 100 nF decoupling capacitor within a few millimetres of the supply pin of every chip, with short connections to the ground plane. Fast signals must not run over a hole or slot in the ground plane."],
      maker: ["Bij hoge frequenties volgt de terugstroom het pad met de laagste inductie: precies onder het spoor. Een spoor boven een massavlak is een transmissielijn met een karakteristieke impedantie, vaak 50 Ω, die je met breedte en afstand tot het vlak instelt. Snelle bussen eisen die impedantie en gelijke lengtes.", "At high frequencies the return current follows the path with the lowest inductance: right under the track. A track above a ground plane is a transmission line with a characteristic impedance, often 50 Ω, which you set with the width and distance to the plane. Fast buses demand that impedance and equal lengths."]
    },
    {
      kop: ["Lagen en gaatjes", "Layers and holes"],
      tekst: ["Een eenvoudige printplaat heeft koper aan twee kanten. Voor meer sporen stapel je lagen: vier, zes of in een telefoon wel tien of meer. Kleine verkoperde gaatjes verbinden de lagen. Een veelgebruikte opbouw met vier lagen is: signalen, massa, voeding, signalen. Het koperen vlak in het midden werkt meteen als scherm tussen de signalen boven en onder. Meer lagen maakt een plaat duurder, dus je begint altijd met zo weinig als het kan.", "A simple circuit board has copper on two sides. For more tracks you stack layers: four, six, or in a phone even ten or more. Small copper-plated holes connect the layers. A common four-layer stack is: signals, ground, power, signals. The copper plane in the middle also acts as a screen between the signals above and below. More layers make a board more expensive, so you always start with as few as possible."],
      bouwer: ["Die gaatjes heten via’s. Een doorlopende via gaat door alle lagen; blinde en begraven via’s alleen door een paar lagen, wat duurder is. Een laag extra kost meer, maar geeft een massavlak en kortere sporen, en dat is vaak goedkoper dan storing zoeken.", "Those holes are called vias. A through via goes through all layers; blind and buried vias only through some layers, which is more expensive. An extra layer costs more, but gives a ground plane and shorter tracks, and that is often cheaper than hunting for interference."],
      maker: ["De opbouw (stack-up) bepaalt de afstand tussen lagen en daarmee de impedantie en de koppeling tussen voedings- en massavlak. Een voedings- en massavlak dicht op elkaar vormen samen een kleine condensator die zeer snelle stroomstoten levert, voorbij waar losse condensatoren nog helpen.", "The stack-up sets the distance between layers and so the impedance and the coupling between power and ground plane. A power and ground plane close together form a small capacitor that delivers very fast current bursts, beyond where separate capacitors still help."]
    },
    {
      kop: ["Van schema tot printplaat", "From schematic to circuit board"],
      tekst: ["Eerst teken je het schema: welke pootjes met elkaar verbonden zijn. Dan kies je per onderdeel de vorm van zijn voetafdruk op de plaat. Je plaatst de onderdelen, trekt de sporen en laat het programma controleren of niets te dicht bij elkaar ligt. Daarna stuur je de bestanden naar een fabriek, en een paar dagen later heb je je printplaat. Meet hem eerst na voordat er stroom op gaat.", "First you draw the schematic: which legs are connected to each other. Then for each part you choose the shape of its footprint on the board. You place the parts, draw the tracks and let the program check that nothing is too close together. Then you send the files to a factory, and a few days later you have your circuit board. Test it before you put power on it."],
      bouwer: ["De stappen: schema, footprints, plaatsen, routeren, ontwerpregelcontrole (DRC, design rule check), en dan Gerber-bestanden en een boorbestand naar de fabriek. KiCad is een gratis programma dat dit allemaal kan. Leg eerst de onderdelen goed neer: plaatsen bepaalt het grootste deel van het resultaat.", "The steps: schematic, footprints, placement, routing, design rule check (DRC), and then Gerber files and a drill file to the factory. KiCad is a free program that can do all of this. Lay out the parts well first: placement decides most of the result."],
      maker: ["De fabriek geeft regels op, zoals minimaal 0,15 mm spoor en 0,15 mm tussenruimte; die zet je vooraf in de DRC. Voor machinaal monteren lever je ook een stuklijst (BOM) en een plaatsingsbestand. Controleer ten slotte met een 3D-weergave of behuizing en connectoren passen.", "The factory sets rules, such as at least 0.15 mm track and 0.15 mm spacing; you put those into the DRC beforehand. For machine assembly you also supply a bill of materials (BOM) and a placement file. Finally check with a 3D view whether the case and connectors fit."]
    },
    {
      kop: ["Een printplaat laten maken", "Having a circuit board made"],
      tekst: ["Een printplaat hoef je niet zelf te etsen. Je ontwerpprogramma maakt een paar bestanden: per laag een tekening van het koper, en een lijst met waar de gaatjes komen. Die stuur je naar een fabriek. Voor een paar euro krijg je een week later vijf printplaten thuis. Sommige fabrieken solderen er voor wat extra geld ook meteen de kleine onderdelen op.", "You do not have to etch a circuit board yourself. Your design program makes a few files: per layer a drawing of the copper, and a list of where the holes go. You send them to a factory. For a few euros you get five circuit boards at home a week later. Some factories also solder the small parts on straight away for a bit of extra money."],
      bouwer: ["De fabriek krijgt per laag een bestand met de vormen van koper, soldeerstoplak en opdruk, en een boorbestand met de gaatjes. Ze controleert eerst of je ontwerp binnen haar regels valt: hoe dun een spoor mag zijn, hoe dicht twee sporen bij elkaar mogen, hoe klein een gaatje. Een eenvoudige plaat van twee lagen kost daardoor bijna niets.", "The factory gets a file per layer with the shapes of copper, solder mask and silkscreen, and a drill file with the holes. It first checks whether your design is within its rules: how thin a trace may be, how close two traces may be, how small a hole. A simple two-layer board therefore costs almost nothing."],
      maker: ["De productiebestanden zijn Gerber RS-274X per laag plus een Excellon-boorbestand, of één IPC-2581-pakket. Typische goedkope ontwerpregels: spoor en afstand 0,127 mm (5 mil), kleinste gat 0,3 mm, ring 0,13 mm. Voor assemblage komen er een stuklijst (BOM) en een plaatsingsbestand met XY-coördinaten en rotaties bij. Draai altijd eerst een DRC.", "The production files are Gerber RS-274X per layer plus an Excellon drill file, or one IPC-2581 package. Typical cheap design rules: trace and spacing 0.127 mm (5 mil), smallest hole 0.3 mm, annular ring 0.13 mm. For assembly a bill of materials (BOM) and a placement file with XY coordinates and rotations are added. Always run a DRC first."]
    }
  ],
  proef: {
    w: "spoor",
    kop: ["Proefje: maak een voedingsspoor", "Try it: make a power track"],
    tekst: ["Er loopt 1 ampère door het spoor. Kies de breedte en schuif de lengte. Schakel rekent uit hoeveel volt er wegvalt en hoeveel warmte het spoor maakt.", "There is 1 ampere flowing through the track. Choose the width and slide the length. Schakel works out how many volts are lost and how much heat the track makes."],
    opdracht: ["Maak een spoor van minstens 20 cm waarover minder dan 0,1 volt wegvalt.", "Make a track of at least 20 cm over which less than 0.1 volts is lost."]
  },
  vragen: [
    {
      q: ["Een koperspoor wordt twee keer zo lang. Wat gebeurt er met zijn weerstand?", "A copper track becomes twice as long. What happens to its resistance?"],
      opts: [
        ["Twee keer zo groot", "Twice as big"],
        ["De helft", "Half"],
        ["Blijft gelijk", "Stays the same"],
        ["Vier keer zo groot", "Four times as big"]
      ],
      a: 0,
      why: ["De weerstand groeit gewoon mee met de lengte.", "The resistance simply grows with the length."]
    },
    {
      q: ["Een spoor heeft 0,5 ohm en er loopt 2 ampère door. Hoeveel volt valt er weg?", "A track has 0.5 ohms and 2 amperes flow through it. How many volts are lost?"],
      opts: [
        ["1 volt", "1 volt"],
        ["0,25 volt", "0.25 volts"],
        ["2,5 volt", "2.5 volts"],
        ["4 volt", "4 volts"]
      ],
      a: 0,
      why: ["U = I × R = 2 × 0,5 = 1 volt.", "U = I × R = 2 × 0.5 = 1 volt."]
    },
    {
      q: ["Waarom maak je een hele laag koper tot min?", "Why do you make a whole copper layer the minus?"],
      opts: [
        ["Elke stroom vindt dan een korte weg terug, met minder storing", "Every current then finds a short way back, with less interference"],
        ["Dan is de printplaat steviger en breekt hij minder snel", "Then the board is sturdier and breaks less easily"],
        ["Dan heb je geen condensatoren meer nodig vlak bij de chips", "Then you no longer need capacitors close to the chips"],
        ["Omdat koper goedkoper is dan de lak die er anders zit", "Because copper is cheaper than the coating that would be there otherwise"]
      ],
      a: 0,
      why: ["Een korte terugweg vlak onder het spoor geeft een kleine lus, die nauwelijks als antenne werkt.", "A short return path right under the track gives a small loop, which hardly works as an antenna."]
    },
    {
      q: ["Een spoor maakt van 1 ampère 0,5 volt verlies. Hoeveel warmte is dat?", "A track loses 0.5 volts at 1 ampere. How much heat is that?"],
      opts: [
        ["0,5 watt", "0.5 watts"],
        ["2 watt", "2 watts"],
        ["0,25 watt", "0.25 watts"],
        ["5 watt", "5 watts"]
      ],
      a: 0,
      why: ["Vermogen is spanning keer stroom: 0,5 × 1 = 0,5 watt.", "Power is voltage times current: 0.5 × 1 = 0.5 watts."]
    }
  ],
  kern: [
    ["Een printplaat heeft koperen sporen in plaats van losse draadjes.", "A circuit board has copper tracks instead of loose wires."],
    ["Een spoor is ook een stroomrem: hoe breder en korter, hoe minder warmte.", "A track is also a brake: the wider and shorter, the less heat."],
    ["Een hele laag als min houdt de terugweg kort en vangt minder storing op.", "A whole layer as minus keeps the return path short and picks up less interference."]
  ],
  gebouwd: {
    slug: "je-eerste-lampje",
    wat: ["Bij je eerste lampje prikte je draadjes in een proefbord. Op een printplaat worden die draadjes vaste koperbanen.", "With your first light you plugged wires into a board. On a circuit board those wires become fixed copper tracks."]
  }
});
