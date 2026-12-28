import { les } from '../../les.ts';

export default les({
  slug: "prog-een-naam-voor-een-geheugenvakje",
  titel: ["Een naam voor een geheugenvakje", "A name for a memory box"],
  doel: ["Ontdek hoe een programma iets onthoudt, zoals je punten in een spel.", "Discover how a program remembers something, like your points in a game."],
  leer: ["Een variabele is een geheugenvakje met een naam; een programma leest wat erin zit en zet er iets nieuws in.", "A variable is a memory box with a name; a program reads what is in it and puts something new in it."],
  kaarten: [
    {
      kop: ["Vakjes met een nummer", "Boxes with a number"],
      tekst: ["Het geheugen van een computer is een lange rij vakjes, elk met een nummer. Een programmeur wil niet onthouden dat de punten in vakje 4182 staan. Daarom geeft een programmeertaal een vakje een naam, zoals punten. Dat is net zoiets als een telefoonboek: jij zoekt op de naam van iemand, en het nummer erachter hoef je niet te kennen. Verhuist het vakje bij de volgende start, dan klopt jouw programma nog steeds.", "A computer’s memory is a long row of boxes, each with a number. A programmer does not want to remember that the points are in box 4182. That is why a programming language gives a box a name, such as points. It is a bit like a phone book: you look for someone’s name, and need not know the number behind it. If the box moves the next time you start, your program is still right."],
      bouwer: ["Het nummer van een vakje heet een geheugenadres. Een vakje bevat één byte, acht bits. Een getal dat groter is dan 255 neemt een paar vakjes naast elkaar in.", "The number of a box is called a memory address. A box holds one byte, eight bits. A number bigger than 255 takes up a few boxes side by side."],
      maker: ["Een pc met 16 gigabyte werkgeheugen heeft zo’n 17 miljard vakjes. Elk programma krijgt van het besturingssysteem een eigen stuk, met eigen nummers. Zo kan een programma niet per ongeluk in de vakjes van een ander schrijven.", "A PC with 16 gigabytes of working memory has about 17 billion boxes. The operating system gives every program its own part, with its own numbers. That way a program cannot write into another program’s boxes by accident."]
    },
    {
      kop: ["Een vakje met een naam", "A box with a name"],
      tekst: ["Zo’n geheugenvakje met een naam heet een variabele. Met punten = 0 maak je het vakje en zet je er 0 in. De computer zoekt zelf een vrij vakje en onthoudt welk nummer bij de naam hoort. De naam mag je zelf bedenken, zolang je hem overal precies hetzelfde schrijft. Met een hoofdletter ergens is het voor de computer meteen een ander vakje, en dat is een bekende bron van fouten.", "Such a memory box with a name is called a variable. With points = 0 you make the box and put 0 in it. The computer finds a free box itself and remembers which number goes with the name. You can make up the name yourself, as long as you write it exactly the same everywhere. With a capital letter somewhere it is a different box to the computer, and that is a well-known source of mistakes."],
      bouwer: ["Een variabele heeft ook een soort: een heel getal, een kommagetal, een stuk tekst of ja en nee. De soort bepaalt hoeveel vakjes nodig zijn en wat je ermee kunt doen. Een heel getal neemt vaak vier of acht vakjes.", "A variable also has a type: a whole number, a decimal number, a piece of text or yes and no. The type decides how many boxes are needed and what you can do with it. A whole number often takes four or eight boxes."],
      maker: ["Bij het vertalen naar machinecode wordt de naam weer een nummer: de processor kent alleen geheugenadressen. Een variabele die maar even nodig is, zet de vertaler vaak in een register in de processor zelf, want dat is veel sneller dan het geheugen.", "When translating to machine code the name becomes a number again: the processor only knows memory addresses. A variable that is needed only briefly is often put by the translator in a register inside the processor itself, because that is much faster than memory."]
    },
    {
      kop: ["Het is geen som", "It is not a sum"],
      tekst: ["punten = punten + 10 lijkt een rare som, want iets kan niet tien meer zijn dan zichzelf. Maar het is een opdracht: pak wat in punten zit, tel er 10 bij en zet het terug in hetzelfde vakje. Het = teken betekent hier: zet in. Lees hem daarom van rechts naar links: eerst uitrekenen wat er rechts staat, dan pas opbergen onder de naam links. Zo klopt hij ineens wel.", "points = points + 10 looks like a strange sum, because nothing can be ten more than itself. But it is an instruction: take what is in points, add 10 and put it back in the same box. The = sign here means: put in. So read it from right to left: first work out what is on the right, then store it under the name on the left. Suddenly it does make sense."],
      bouwer: ["Het = teken heet hier toewijzen: de rechterkant wordt eerst uitgerekend, daarna gaat de uitkomst in het vakje links. Om te vergelijken of twee dingen gelijk zijn, gebruiken veel talen daarom ==.", "The = sign here is called assignment: the right side is worked out first, then the result goes into the box on the left. To compare whether two things are equal, many languages therefore use ==."],
      maker: ["Voor de processor zijn het drie stappen: lees het vakje in een register, tel er 10 bij op, en schrijf het register terug naar het vakje. Doen twee delen van een programma dat tegelijk, dan kan er een optelling verloren gaan. Dat heet een wedloop.", "For the processor these are three steps: read the box into a register, add 10, and write the register back to the box. If two parts of a program do that at the same time, an addition can get lost. That is called a race."]
    },
    {
      kop: ["Overal vakjes", "Boxes everywhere"],
      tekst: ["Je score in een spel, de inhoud van je winkelmandje en de tekst die je typt staan allemaal in variabelen. Een goede naam zegt wat erin zit. Zo kan een ander, of een AI, het programma later nog begrijpen. Vergelijk het met potjes in de keuken: staat er suiker op, dan vindt iedereen het. Een potje met een x erop moet je elke keer openmaken om te kijken.", "Your score in a game, the contents of your shopping basket and the text you type all sit in variables. A good name says what is in it. That way someone else, or an AI, can still understand the program later. Compare it with jars in the kitchen: if it says sugar, everyone can find it. A jar with an x on it has to be opened every time to see."],
      bouwer: ["Een rij vakjes onder één naam heet een lijst. Je winkelmandje is zo’n lijst: mandje[0] is het eerste ding, mandje[1] het tweede. Programmeurs beginnen meestal bij nul te tellen.", "A row of boxes under one name is called a list. Your shopping basket is such a list: basket[0] is the first thing, basket[1] the second. Programmers usually start counting at zero."],
      maker: ["Bij nul beginnen komt van de adressen: mandje[3] staat op het adres van het begin plus drie keer de grootte van één ding. Schrijft een programma voorbij het eind van de lijst, dan overschrijft het andere vakjes. Zo’n fout is een bekende manier om in te breken.", "Starting at zero comes from the addresses: basket[3] is at the start address plus three times the size of one item. If a program writes past the end of the list, it overwrites other boxes. Such a mistake is a well-known way to break in."]
    },
    {
      kop: ["Een voorbeeld: een spel met punten", "An example: a game with points"],
      tekst: ["Het spel begint met punten = 0. Je pakt een munt: punten = punten + 10, dus 10. Nog een munt: 20. Je raakt een spin: punten = punten - 5, dus 15. Op het scherm staat steeds wat er op dat moment in het vakje zit. Het vakje onthoudt alleen het laatste getal. Wil je ook weten hoeveel munten je pakte, dan maak je er een tweede vakje bij, zoals munten.", "The game starts with points = 0. You grab a coin: points = points + 10, so 10. Another coin: 20. You hit a spider: points = points - 5, so 15. The screen always shows what is in the box at that moment. The box only remembers the last number. If you also want to know how many coins you collected, you make a second box, such as coins."],
      bouwer: ["Het scherm leest het vakje vele keren per seconde opnieuw. Daarom verandert het getal meteen als het vakje verandert. Gaat het spel uit, dan is het vakje weg; een hoogste score bewaar je daarom in een bestand.", "The screen reads the box again many times per second. That is why the number changes as soon as the box changes. When the game ends, the box is gone; so you keep a high score in a file."],
      maker: ["Een heel getal van 32 bits kan tot ruim 2 miljard. Telt een spel daar voorbij, dan springt het getal naar een groot negatief getal. Dat gebeurde echt in oude spellen. Daarom kies je een soort die groot genoeg is.", "A 32-bit whole number goes up to just over 2 billion. If a game counts past that, the number jumps to a large negative number. That really happened in old games. That is why you choose a type that is big enough."]
    },
    {
      kop: ["Soorten vakjes", "Kinds of boxes"],
      tekst: ["Niet elk vakje bewaart hetzelfde. In het ene staat een heel getal, zoals 15 punten. In een ander staat een getal met een komma, zoals 21,5 graden. Weer een ander bewaart tekst, zoals je naam, of alleen ja of nee. De computer moet weten welke soort erin zit, want met tekst kun je niet rekenen. Tel je de tekst 5 op bij het getal 5, dan krijg je een fout of een raar antwoord.", "Not every box stores the same thing. One holds a whole number, like 15 points. Another holds a number with a decimal point, like 21.5 degrees. Yet another stores text, like your name, or just yes or no. The computer has to know which kind is inside, because you cannot calculate with text. Add the text 5 to the number 5 and you get an error or a strange answer."],
      bouwer: ["Zo’n soort heet een type. In Python kiest de taal het type zelf als je iets in een vakje zet. In andere talen schrijf je het type erbij, zodat de computer al vóór het draaien ziet dat je tekst en getallen door elkaar haalt. Lees je iets van het toetsenbord, dan is het eerst altijd tekst: je moet het zelf omzetten naar een getal.", "Such a kind is called a type. In Python the language picks the type itself when you put something in a box. In other languages you write the type next to it, so the computer sees before running that you are mixing up text and numbers. When you read something from the keyboard it is always text first: you have to turn it into a number yourself."],
      maker: ["In Python geeft '5' + 5 een TypeError, terwijl JavaScript er stilletjes de tekst 55 van maakt. Talen met vaste typen, zoals C en Rust, vangen zulke fouten bij het vertalen al af. Python kent typehints, zoals punten: int, die een los controleprogramma kan nakijken; tijdens het draaien doet Python er zelf niets mee.", "In Python '5' + 5 gives a TypeError, while JavaScript quietly turns it into the text 55. Languages with fixed types, like C and Rust, catch such errors while translating. Python has type hints, like points: int, which a separate checking program can verify; while running, Python itself ignores them."]
    }
  ],
  proef: {
    w: "vakjes",
    kop: ["Proefje: volg de vakjes", "Try it: follow the boxes"],
    tekst: ["Voer het programma regel voor regel uit en kijk wat er in de vakjes komt.", "Run the program line by line and watch what goes into the boxes."],
    opdracht: ["Voer alle regels uit.", "Run all the lines."]
  },
  vragen: [
    {
      q: ["Wat is een variabele?", "What is a variable?"],
      opts: [
        ["Een geheugenvakje met een naam", "A memory box with a name"],
        ["Een fout in een programma", "A mistake in a program"],
        ["Een soort scherm", "A kind of screen"],
        ["Een getal dat nooit verandert", "A number that never changes"]
      ],
      a: 0,
      why: ["De naam wijst naar een vakje in het geheugen.", "The name points to a box in memory."]
    },
    {
      q: ["In punten zit 5. Wat zit erin na punten = punten + 10?", "Points holds 5. What does it hold after points = points + 10?"],
      opts: [
        ["15", "15"],
        ["10", "10"],
        ["5", "5"],
        ["510", "510"]
      ],
      a: 0,
      why: ["Pak 5, tel er 10 bij en zet 15 terug.", "Take 5, add 10 and put 15 back."]
    },
    {
      q: ["Waarom geef je een variabele een duidelijke naam?", "Why give a variable a clear name?"],
      opts: [
        ["Zodat anderen en een AI het programma later begrijpen", "So others and an AI understand the program later"],
        ["Dan rekent de computer sneller, want hij zoekt minder", "Then the computer calculates faster, because it searches less"],
        ["Anders vindt de computer het vakje niet meer terug", "Otherwise the computer cannot find the box again"],
        ["Dan kost het programma minder geheugen", "Then the program takes up less memory"]
      ],
      a: 0,
      why: ["De computer maakt de naam niets uit, mensen wel.", "The computer does not care about the name, people do."]
    }
  ],
  kern: [
    ["Een variabele is een geheugenvakje met een naam.", "A variable is a memory box with a name."],
    ["punten = punten + 10 is een opdracht: pak wat erin zit, tel 10 erbij en zet het terug.", "points = points + 10 is an instruction: take what is in it, add 10 and put it back."],
    ["Een duidelijke naam helpt mensen en AI het programma later te begrijpen.", "A clear name helps people and AI understand the program later."]
  ]
});
