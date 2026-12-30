import { les } from '../../les.ts';

export default les({
  slug: "prog-ai-als-de-ai-iets-verzint",
  titel: ["Als de AI iets verzint", "When the AI makes something up"],
  doel: ["Ontdek waarom een AI soms een functie gebruikt die niet bestaat, en hoe je dat merkt.", "Discover why an AI sometimes uses a function that does not exist, and how you notice."],
  leer: ["Een AI kan functies en pakketten verzinnen die logisch klinken; kijk in de handleiding of ze echt bestaan.", "An AI can make up functions and packages that sound logical; check in the documentation that they really exist."],
  kaarten: [
    {
      kop: ["Een naam die logisch klinkt", "A name that sounds logical"],
      tekst: ["Een AI kiest woorden die waarschijnlijk volgen. Bestaat er een functie voor de oppervlakte van een cirkel, dan lijkt een functie voor een vierkant ook logisch. De AI schrijft hem op, ook als hij niet bestaat. Dat heet verzinnen. Hij liegt niet, want hij weet niet dat het niet klopt. Het is als iemand die in een vreemde stad vol vertrouwen de weg wijst, op basis van hoe steden meestal in elkaar zitten.", "An AI picks words that probably come next. If there is a function for the area of a circle, a function for a square seems logical too. The AI writes it down, even if it does not exist. That is called making things up. It is not lying, because it does not know that it is wrong. It is like someone confidently giving directions in a strange town, based on how towns are usually laid out."],
      bouwer: ["Een verzonnen functie of pakket is een vorm van hallucinatie. Het model kent het patroon van namen in een taal, en maakt er een die erbij past.", "A made-up function or package is a form of hallucination. The model knows the pattern of names in a language, and makes one that fits."],
      maker: ["Het model bewaart geen lijst van alle functies die bestaan. Het onthoudt hoe namen er vaak uitzien. Een naam als oppervlakte_vierkant volgt dat patroon perfect, dus krijgt hij een hoge kans, ook als niemand hem ooit heeft gemaakt.", "The model keeps no list of all functions that exist. It remembers what names often look like. A name like square_area fits that pattern perfectly, so it gets a high probability, even if nobody ever made it."]
    },
    {
      kop: ["Oude kennis", "Old knowledge"],
      tekst: ["Een AI heeft geleerd van code tot een bepaalde datum. Programma’s en pakketten veranderen daarna nog: een functie krijgt een nieuwe naam of verdwijnt. Dan schrijft de AI code die vroeger werkte, maar nu niet meer. Zet er dus bij welke versie je gebruikt, of geef de nieuwe uitleg mee in je vraag. Een oude reisgids is ook niet fout, alleen is het hotel intussen gesloten.", "An AI learned from code up to a certain date. Programs and packages keep changing after that: a function gets a new name or disappears. Then the AI writes code that used to work, but no longer does. So say which version you use, or include the new instructions in your question. An old travel guide is not wrong either, only the hotel has closed in the meantime."],
      bouwer: ["Die datum heet de kennisgrens. Wat daarna veranderde, weet het model niet, tenzij een assistent het voor hem opzoekt en in de context zet.", "That date is called the knowledge cutoff. What changed after it the model does not know, unless an assistant looks it up for it and puts it in the context."],
      maker: ["Pakketten hebben versienummers. Verandert een functie zo dat oude code niet meer werkt, dan gaat vaak het eerste getal omhoog, van 2 naar 3. Zeg de AI welke versie je gebruikt, of laat hem het bestand zien waarin die staat.", "Packages have version numbers. If a function changes so that old code no longer works, the first number often goes up, from 2 to 3. Tell the AI which version you use, or show it the file where it is listed."]
    },
    {
      kop: ["De computer merkt het meteen", "The computer notices straight away"],
      tekst: ["Een verzonnen functie valt vaak snel op: het programma stopt met een foutmelding dat de naam niet bestaat. Lees die melding goed, of geef hem aan de AI. Erger is een verzonnen pakket, want soms bestaat er een pakket met die naam, van iemand anders. Dan haal je iets binnen wat je helemaal niet wilde. Kijk daarom eerst wie het gemaakt heeft en hoeveel mensen het gebruiken.", "A made-up function often shows up quickly: the program stops with an error message that the name does not exist. Read that message carefully, or give it to the AI. A made-up package is worse, because sometimes a package with that name does exist, from someone else. You then bring in something you did not want at all. So first check who made it and how many people use it."],
      bouwer: ["Een pakket installeer je met één opdracht uit een openbare verzameling, zoals npm of PyPI. Iedereen mag daar pakketten neerzetten, ook met een naam die op een echte lijkt.", "You install a package with one command from a public collection, like npm or PyPI. Anyone may put packages there, even with a name that looks like a real one."],
      maker: ["Niet elke taal merkt het op hetzelfde moment. Python en JavaScript ontdekken een onbekende naam pas als die regel echt aan de beurt is. Staat hij in een stuk dat zelden draait, dan merk je het misschien pas maanden later. Een taal als Rust of Go keurt de naam al af voordat het programma start.", "Not every language notices at the same moment. Python and JavaScript only discover an unknown name when that line really gets its turn. If it is in a piece that rarely runs, you may only notice months later. A language like Rust or Go rejects the name before the program even starts."]
    },
    {
      kop: ["Kijk in de handleiding", "Check the documentation"],
      tekst: ["Elke programmeertaal en elk pakket heeft een handleiding (documentatie) met alle functies die er echt zijn. Twijfel je, zoek de naam daar op. Je kunt de AI ook vragen waar in de handleiding het staat, en dat dan zelf bekijken. Dat klinkt als extra werk, maar het is meestal één minuut. Je ziet er vaak ook meteen een kort voorbeeld bij, en dat is minstens zo handig als het antwoord zelf.", "Every programming language and every package has a manual (documentation) listing all the functions that really exist. If you doubt, look the name up there. You can also ask the AI where in the documentation it is, and then check that yourself. That sounds like extra work, but it is usually one minute. You often see a short example there as well, and that is at least as useful as the answer itself."],
      bouwer: ["Documentatie is de officiële handleiding van een taal of pakket. Daarin staat bij elke functie wat je erin stopt, wat eruit komt en een voorbeeld.", "Documentation is the official manual of a language or package. It lists for every function what you put in, what comes out and an example."],
      maker: ["Een snelle controle zonder te zoeken: laat de computer het zeggen. In veel talen geeft help(naam) de echte uitleg uit het pakket zelf, en een editor kleurt een naam rood als hij niet bestaat. Een assistent die zelf code draait, merkt het ook meteen.", "A quick check without searching: let the computer tell you. In many languages help(name) gives the real explanation from the package itself, and an editor colours a name red if it does not exist. An assistant that runs code itself notices it straight away too."]
    },
    {
      kop: ["Een voorbeeld: een functie die niet bestaat", "An example: a function that does not exist"],
      tekst: ["Je vraagt een functie die de oppervlakte van een vierkant uitrekent. De AI schrijft: return math.square_area(zijde). Je draait het: AttributeError, math heeft geen square_area. Die functie bestaat niet. In de handleiding van math staat wel pow. Het echte antwoord is gewoon zijde * zijde. Dat reken je zo na: een zijde van 4 geeft 4 * 4, dus 16.", "You ask for a function that works out the area of a square. The AI writes: return math.square_area(side). You run it: AttributeError, math has no square_area. That function does not exist. The manual of math does have pow. The real answer is simply side * side. You can easily check that: a side of 4 gives 4 * 4, so 16."],
      bouwer: ["De foutmelding zegt precies wat er mis is: de naam bestaat niet in dat pakket. Plak hem letterlijk terug naar de AI, dan herstelt hij het meestal meteen.", "The error message says exactly what is wrong: the name does not exist in that package. Paste it back to the AI word for word, and it usually fixes it at once."],
      maker: ["Let ook op fouten zonder melding. Schrijft de AI math.pow(zijde, 3), dan bestaat alles en draait het gewoon, maar je krijgt de inhoud van een kubus. De computer vindt alleen namen die niet bestaan, geen namen die het verkeerde doen. Daar heb je een test voor nodig: bij zijde 4 hoort er 16 uit te komen.", "Also watch for mistakes without a message. If the AI writes math.pow(side, 3), everything exists and it simply runs, but you get the volume of a cube. The computer only finds names that do not exist, not names that do the wrong thing. For that you need a test: with side 4 the result should be 16."]
    },
    {
      kop: ["Een pakket dat niet bestaat", "A package that does not exist"],
      tekst: ["Soms verzint een AI niet alleen een functie, maar een heel pakket: een bouwsteen met een naam die logisch klinkt maar nergens bestaat. Dat lijkt onschuldig, want installeren lukt dan gewoon niet. Maar kwaadwillende mensen zoeken naar zulke verzonnen namen en zetten er zelf een pakket onder, met schadelijke code erin. Wie dan blind installeert, haalt die binnen.", "Sometimes an AI invents not just a function but a whole package: a building block with a name that sounds logical but exists nowhere. That seems harmless, because installing simply fails. But people with bad intentions look for such invented names and publish a package under them, with harmful code inside. Whoever then installs blindly brings that in."],
      bouwer: ["Kijk daarom voor je iets installeert of het pakket echt bekend is: hoe lang bestaat het, wie maakt het, gebruiken veel anderen het? Een pakket dat gisteren verscheen en precies heet zoals de AI voorstelde, is verdacht. Twijfel je, zoek een bekend alternatief.", "So before installing anything, check whether the package is really known: how long has it existed, who makes it, do many others use it? A package that appeared yesterday and is named exactly as the AI suggested is suspicious. If in doubt, look for a well-known alternative."],
      maker: ["Deze aanval heet slopsquatting, een variant van typosquatting. Onderzoekers vonden dat taalmodellen een flink deel van de pakketnamen die ze noemen verzinnen, en dat dezelfde verzonnen namen vaak terugkomen, wat ze voorspelbaar maakt voor aanvallers. Bescherming: een vaste lijst met toegestane pakketten, een lockbestand met exacte versies en controle van nieuwe afhankelijkheden voordat ze erin komen.", "This attack is called slopsquatting, a variant of typosquatting. Researchers found that language models invent a sizeable share of the package names they mention, and that the same invented names often come back, which makes them predictable for attackers. Protection: a fixed list of allowed packages, a lock file with exact versions and a check of new dependencies before they get in."]
    }
  ],
  proef: {
    w: "verzint",
    kop: ["Proefje: wat bestaat er niet?", "Try it: what does not exist?"],
    tekst: ["De AI schreef een programma dat de oppervlakte van een vierkant uitrekent. Het stopt met een foutmelding. Tik op de regel die iets gebruikt dat niet bestaat.", "The AI wrote a program that works out the area of a square. It stops with an error message. Tap the line that uses something that does not exist."],
    opdracht: ["Vind de verzonnen functie.", "Find the made-up function."]
  },
  vragen: [
    {
      q: ["Waarom verzint een AI soms een functie?", "Why does an AI sometimes make up a function?"],
      opts: [
        ["De naam klinkt logisch, dus lijkt hij waarschijnlijk", "The name sounds logical, so it seems likely"],
        ["Hij wil je voor de gek houden en kijken of je het merkt", "It wants to fool you and see if you notice"],
        ["De functie bestaat, maar de maker houdt hem geheim", "The function exists, but its maker keeps it secret"],
        ["Hij is vergeten om het op internet op te zoeken", "It forgot to look it up on the internet"]
      ],
      a: 0,
      why: ["Een taalmodel kiest wat waarschijnlijk klinkt, niet wat bestaat.", "A language model picks what sounds likely, not what exists."]
    },
    {
      q: ["Waar kijk je of een functie echt bestaat?", "Where do you check whether a function really exists?"],
      opts: [
        ["In de handleiding van de taal of het pakket", "In the documentation of the language or package"],
        ["Je vraagt het nog een keer aan dezelfde AI", "You ask the same AI once more whether it exists"],
        ["Aan de kleur die de functie in de code krijgt", "From the colour the function gets in the code"],
        ["Aan of de naam logisch klinkt bij wat hij doet", "From whether the name sounds logical for what it does"]
      ],
      a: 0,
      why: ["De handleiding noemt alle functies die er echt zijn.", "The documentation lists all the functions that really exist."]
    },
    {
      q: ["Waarom is een verzonnen pakket gevaarlijker dan een verzonnen functie?", "Why is a made-up package more dangerous than a made-up function?"],
      opts: [
        ["Er kan een pakket met die naam van iemand anders bestaan", "A package with that name may exist, from someone else"],
        ["Pakketten kosten geld, functies zijn altijd gratis", "Packages cost money, functions are always free"],
        ["Een verzonnen pakket wist altijd je hele computer", "A made-up package always wipes your whole computer"],
        ["Het is niet gevaarlijker, het programma stopt gewoon", "It is no more dangerous, the program just stops"]
      ],
      a: 0,
      why: ["Dan installeer je code van een onbekende maker.", "Then you install code from an unknown maker."]
    }
  ],
  kern: [
    ["Een AI kan functies en pakketten verzinnen die logisch klinken.", "An AI can make up functions and packages that sound logical."],
    ["Een AI leerde tot een bepaalde datum, dus zijn kennis kan verouderd zijn.", "An AI learned up to a certain date, so its knowledge can be out of date."],
    ["In de handleiding kijk je of iets echt bestaat.", "In the documentation you check whether something really exists."]
  ]
});
