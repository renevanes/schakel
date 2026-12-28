import { les } from '../../les.ts';

export default les({
  slug: "app-van-tekening-naar-laagjes",
  titel: ["Van tekening naar laagjes", "From drawing to layers"],
  doel: ["Ontdek hoe een tekening op je scherm verandert in duizenden kleine opdrachten voor de printer.", "Discover how a drawing on your screen turns into thousands of small commands for the printer."],
  leer: ["Een 3D-tekening bestaat uit platte driehoekjes. Een snijprogramma (slicer) deelt die op in lagen en bedenkt de route van de punt. Het resultaat is een lange lijst opdrachten: ga hierheen en duw zoveel plastic. Jij kiest hoe dik, hoe vol en hoe het voorwerp ligt.", "A 3D drawing consists of flat triangles. A slicing program (slicer) divides it into layers and works out the route of the tip. The result is a long list of commands: go here and push this much plastic. You choose how thick, how full and how the object lies."],
  kaarten: [
    {
      kop: ["Een vorm van driehoekjes", "A shape of triangles"],
      tekst: ["Je begint met een tekening op het scherm. Je maakt hem zelf, of je haalt er een op die iemand deelt. De buitenkant bestaat uit platte driehoekjes, net als in een spel. Een kubus heeft er 12 nodig, een ronde bal wel duizenden. Hoe meer driehoekjes, hoe ronder hij lijkt. Boven een bepaald aantal zie je het verschil niet meer, en wordt alleen het bestand nog groter.", "You start with a drawing on the screen. You make it yourself, or you fetch one that someone shares. The outside consists of flat triangles, just like in a game. A cube needs 12, a round ball needs thousands. The more triangles, the rounder it looks. Above a certain number you no longer see the difference, and only the file gets bigger."],
      bouwer: ["Zelf tekenen gaat met blokken: je voegt vormen samen en haalt er andere vormen vanaf. Een beker is een cilinder met een kleinere cilinder eruit. In zo’n programma verander je later één maat en past de rest zich aan. Dat heet ontwerpen met maten (parametrisch).", "Drawing it yourself works with blocks: you join shapes and take other shapes away. A mug is a cylinder with a smaller cylinder removed. In such a program you change one size later and the rest adapts. That is called designing with sizes (parametric)."],
      maker: ["Een veelgebruikt bestand is STL: per driehoek drie hoekpunten en een richting, samen 50 bytes. Een model met 100.000 driehoekjes is dus 5 megabyte. In STL staat geen eenheid. Tekende iemand in duimen en leest jouw programma millimeters, dan is het model 25,4 keer te klein. Het nieuwere 3MF bewaart de eenheid wel.", "A common file is STL: three corner points and a direction per triangle, 50 bytes together. A model with 100,000 triangles is therefore 5 megabytes. STL contains no unit. If someone drew in inches and your program reads millimetres, the model is 25.4 times too small. The newer 3MF does store the unit."]
    },
    {
      kop: ["Het programma snijdt plakjes", "The program cuts slices"],
      tekst: ["De printer snapt niets van een vorm. Hij kan alleen lijntjes trekken. Daarom gaat de tekening eerst door een snijprogramma. Dat snijdt het voorwerp in plakjes, zoals een brood. Op elk plakje tekent het de lijnen die de printer moet volgen. Dan pas begint het printen. Vergeet je dat het onderste plakje genoeg houvast moet hebben, dan valt je werk halverwege om. Je kunt de plakjes eerst op het scherm bekijken, en dat scheelt veel plastic.", "The printer understands nothing of a shape. It can only draw lines. That is why the drawing first goes through a slicing program. It cuts the object into slices, like a loaf. On every slice it draws the lines the printer has to follow. Only then does printing begin. If you forget that the bottom slice needs enough grip, your work falls over halfway. You can look at the slices on the screen first, and that saves a lot of plastic."],
      bouwer: ["Zo’n programma heet een slicer. Het laat vooraf elke laag zien en schat hoe lang het duurt. Kijk altijd even door de lagen heen: een wand die te dun is of een stuk dat zweeft, zie je daar meteen. Dat kost een minuut en scheelt een mislukte nacht.", "Such a program is called a slicer. It shows every layer beforehand and estimates how long it takes. Always look through the layers for a moment: you spot a wall that is too thin or a piece that floats right away. That takes a minute and saves a failed night."],
      maker: ["Per laag snijdt de slicer een vlak met alle driehoeken. Elke geraakte driehoek geeft een lijnstukje, en samen vormen die gesloten omtrekken. Zit er een gat in het model, dan sluit de omtrek niet en weet het programma niet wat binnen is. Een model zonder gaten heet waterdicht.", "For every layer the slicer intersects a plane with all triangles. Every triangle hit gives a piece of line, and together these form closed outlines. If there is a hole in the model, the outline does not close and the program does not know what is inside. A model without holes is called watertight."]
    },
    {
      kop: ["Dik of dun, vol of hol", "Thick or thin, full or hollow"],
      tekst: ["Jij kiest hoe dik een laag is. Dunne lagen geven een gladde wand, maar het duurt langer. Maak je de lagen twee keer zo dun, dan zijn er twee keer zoveel nodig. Van binnen is een print bijna nooit vol. Er zit een raster in, zoals in een honingraat. Dat scheelt plastic en tijd. Voor een sleutelhanger is een beetje vulling genoeg; een beugel die iets moet dragen krijgt juist dikkere wanden.", "You choose how thick a layer is. Thin layers give a smooth wall, but it takes longer. If you make the layers twice as thin, you need twice as many. Inside, a print is almost never solid. There is a grid in it, as in a honeycomb. That saves plastic and time. For a key ring a little filling is enough; a bracket that has to carry something gets thicker walls instead."],
      bouwer: ["Hoe vol de binnenkant is, geef je op als percentage (infill). Voor een gewoon voorwerp is 10 tot 20 procent genoeg. Moet het sterker, maak dan eerst de wand dikker. Bij buigen krijgt de buitenkant namelijk de grootste kracht te verduren, het midden bijna niets.", "How full the inside is, you give as a percentage (infill). For an ordinary object 10 to 20 percent is enough. If it must be stronger, make the wall thicker first. When bending, the outside takes the greatest force and the middle almost none."],
      maker: ["Een kubus van 20 millimeter heeft bij 0,2 millimeter 100 lagen. Massief is hij 8 kubieke centimeter, bijna 10 gram PLA. Maak je hem twee keer zo groot in alle richtingen, dan wordt het 8 keer zoveel plastic. Een goede laaghoogte ligt tussen 20 en 80 procent van de spuitmond: bij 0,4 millimeter dus 0,08 tot 0,32.", "A cube of 20 millimetres has 100 layers at 0.2 millimetres. Solid it is 8 cubic centimetres, almost 10 grams of PLA. If you make it twice as big in all directions, it becomes 8 times as much plastic. A good layer height is between 20 and 80 percent of the nozzle: at 0.4 millimetres that is 0.08 to 0.32."]
    },
    {
      kop: ["Een lijst met opdrachten", "A list of commands"],
      tekst: ["Het snijprogramma maakt een lijst met opdrachten. Elke regel zegt: ga naar dit punt en duw onderweg zoveel draad door. Een klein voorwerp heeft al tienduizenden regels. De printer leest ze één voor één en doet precies wat er staat. Hij weet niet dat hij een kikker maakt. Klopt er één regel niet, dan merkt hij dat ook niet: hij print rustig verder in de lucht. Daarom kijk je af en toe even.", "The slicing program makes a list of commands. Every line says: go to this point and push this much wire through on the way. A small object already has tens of thousands of lines. The printer reads them one by one and does exactly what they say. It does not know that it is making a frog. If one line is wrong, it does not notice that either: it calmly prints on in mid-air. That is why you take a look now and then."],
      bouwer: ["Die taal heet G-code. Een regel begint met een letter en een getal, daarna komt de plek. X is links en rechts, Y is voor en achter, Z is de hoogte. Dezelfde taal stuurt ook machines aan die hout en metaal frezen. Je kunt het bestand gewoon openen en lezen.", "That language is called G-code. A line starts with a letter and a number, followed by the position. X is left and right, Y is front and back, Z is height. The same language also drives machines that mill wood and metal. You can simply open the file and read it."],
      maker: ["Een regel als G1 X50 Y20 E1.5 F1800 betekent: ga recht naar 50 en 20, duw 1,5 millimeter draad door, met 1.800 millimeter per minuut. Dat is 30 millimeter per seconde. M104 S210 zet de spuitmond op 210 graden. De printer kijkt nooit of de draad echt op zijn plek lag, tenzij er een sensor of camera op zit.", "A line such as G1 X50 Y20 E1.5 F1800 means: go straight to 50 and 20, push 1.5 millimetres of wire through, at 1,800 millimetres per minute. That is 30 millimetres per second. M104 S210 sets the nozzle to 210 degrees. The printer never checks whether the wire really landed in place, unless it has a sensor or camera."]
    },
    {
      kop: ["Van idee tot ding in je hand", "From idea to thing in your hand"],
      tekst: ["Print eerst een klein stukje om te testen, zoals alleen het gat waar een schroef in moet. Past dat, dan print je de rest. Meet, verbeter en print nog eens. Bijna niemand heeft het de eerste keer goed. Dat snel kunnen proberen is het mooie van een 3D-printer. Schrijf bij elke poging op wat je veranderd hebt, anders weet je bij nummer vijf niet meer waarom nummer drie zo goed paste.", "First print a small piece to test, such as only the hole a screw must fit in. If that fits, print the rest. Measure, improve and print again. Hardly anyone gets it right the first time. Being able to try quickly is the beauty of a 3D printer. Write down what you changed at every attempt, or at number five you no longer know why number three fitted so well."],
      bouwer: ["Daarom gebruiken ontwerpers hem voor een proefmodel (prototype). Voor één kapot knopje van een oude wasmachine is hij ook handig: dat ligt in geen winkel meer. Voor duizend dezelfde doosjes is een mal in een fabriek veel sneller. Kijk bij een model van een ander wat je ermee mag.", "That is why designers use it for a trial model (prototype). It is also handy for one broken knob of an old washing machine: no shop has that any more. For a thousand identical boxes a mould in a factory is much faster. With someone else’s model, check what you may do with it."],
      maker: ["De tijd volgt uit de hoeveelheid. Een lijn van 0,45 bij 0,2 millimeter met 60 millimeter per seconde geeft 5,4 kubieke millimeter per seconde. Voor 50 gram PLA, ruim 40 kubieke centimeter, is dat ruim 2 uur. In de praktijk komt er bij door afremmen in de bochten. Een spuitgietmachine perst zo’n doosje in een halve minuut.", "The time follows from the amount. A line of 0.45 by 0.2 millimetres at 60 millimetres per second gives 5.4 cubic millimetres per second. For 50 grams of PLA, just over 40 cubic centimetres, that is just over 2 hours. In practice slowing down in the corners adds to it. An injection moulding machine presses such a box in half a minute."]
    }
  ],
  proef: {
    w: "app-van-tekening-naar-laagjes-p",
    kop: ["Proefje: van idee naar voorwerp", "Try it: from idea to object"],
    tekst: ["Je wilt een nieuw knopje voor een oude radio. Wat doe je na elkaar?", "You want a new knob for an old radio. What do you do one after the other?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Je maakt de lagen twee keer zo dun. Wat verandert er?", "You make the layers twice as thin. What changes?"],
      opts: [
        ["De wand wordt gladder en het duurt langer", "The wall gets smoother and it takes longer"],
        ["De print wordt twee keer zo groot en ook zwaarder", "The print gets twice as big and heavier too"],
        ["De printer gebruikt twee keer zoveel plastic per ding", "The printer uses twice as much plastic per object"],
        ["Het printen gaat sneller en de wand wordt ruwer", "Printing goes faster and the wall gets rougher"]
      ],
      a: 0,
      why: ["Er zijn twee keer zoveel lagen nodig voor dezelfde hoogte. De hoeveelheid plastic blijft ongeveer gelijk.", "Twice as many layers are needed for the same height. The amount of plastic stays about the same."]
    },
    {
      q: ["Wat doet een slicer?", "What does a slicer do?"],
      opts: [
        ["Hij maakt van een vorm een route per laag", "It turns a shape into a route per layer"],
        ["Hij snijdt het voorwerp los van de bodem", "It cuts the object loose from the bed"],
        ["Hij knipt de plastic draad op maat", "It cuts the plastic wire to size"],
        ["Hij schuurt de wand achteraf glad", "It sands the wall smooth afterwards"]
      ],
      a: 0,
      why: ["Het is een programma op je computer of telefoon. Er komt geen mes aan te pas.", "It is a program on your computer or phone. No knife is involved."]
    },
    {
      q: ["Waarom is de binnenkant van een print meestal niet vol?", "Why is the inside of a print usually not solid?"],
      opts: [
        ["De wand draagt het meest, dus vol is verspilling", "The wall carries most, so solid is wasteful"],
        ["Een volle print past niet meer op de bodem", "A solid print no longer fits on the bed"],
        ["Het raster is nodig om de draad af te koelen", "The grid is needed to cool the wire"],
        ["Een printer kan geen twee lijnen naast elkaar leggen", "A printer cannot lay two lines side by side"]
      ],
      a: 0,
      why: ["Een raster van 10 tot 20 procent is voor de meeste dingen sterk genoeg.", "A grid of 10 to 20 percent is strong enough for most things."]
    }
  ],
  kern: [
    ["Een slicer snijdt een 3D-tekening in lagen en bedenkt de route.", "A slicer cuts a 3D drawing into layers and works out the route."],
    ["De printer voert een lange lijst eenvoudige opdrachten uit.", "The printer carries out a long list of simple commands."],
    ["Dunne lagen zijn gladder, maar kosten meer tijd.", "Thin layers are smoother, but take more time."]
  ]
});
