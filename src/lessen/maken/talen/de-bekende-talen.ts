import { les } from '../../les.ts';

export default les({
  slug: "prog-taal-de-bekende-talen",
  titel: ["De bekende talen op een rij", "The well-known languages"],
  doel: ["Maak kennis met de talen die je het vaakst tegenkomt, en waar ze voor gebruikt worden.", "Meet the languages you come across most often, and what they are used for."],
  leer: ["Python is sterk in data en AI, JavaScript en TypeScript in websites, Java en C# in grote bedrijfssystemen, en C, C++ en Rust in snelle software dicht bij de chip.", "Python is strong in data and AI, JavaScript and TypeScript in websites, Java and C# in large business systems, and C, C++ and Rust in fast software close to the chip."],
  kaarten: [
    {
      kop: ["Python: data en AI", "Python: data and AI"],
      tekst: ["Python leest bijna als Engels. Onderzoekers rekenen ermee, bedrijven verwerken er lijsten mee en bijna alle AI-modellen worden ermee gemaakt. Het is ook een fijne eerste taal, omdat je met weinig regels al iets werkends hebt. Voor een spel met zware beelden of een app op je telefoon kies je meestal iets anders. Daar is hij te traag voor, of past hij niet goed op het toestel.", "Python reads almost like English. Researchers calculate with it, companies process lists with it and nearly all AI models are made with it. It is also a pleasant first language, because with few lines you already have something that works. For a game with heavy graphics or an app on your phone you usually choose something else. It is too slow for that, or does not fit the device well."],
      bouwer: ["De kracht van Python zit in de bibliotheken: kant-en-klare code voor rekenen, grafieken en AI. Die zijn van binnen vaak in C of C++ geschreven. Je stuurt dus vanuit een makkelijke taal code aan die heel snel is.", "The strength of Python is in its libraries: ready-made code for calculating, graphs and AI. Inside, those are often written in C or C++. So from an easy language you control code that is very fast."],
      maker: ["Zelf is Python traag: een lus in gewone Python kan tientallen keren langzamer zijn dan dezelfde lus in C. Daarom geef je een hele rij getallen in één keer aan een bibliotheek als NumPy of PyTorch. Die rekent in gecompileerde code, vaak op de videokaart, en Python regelt alleen wat er moet gebeuren.", "Python itself is slow: a loop in plain Python can be dozens of times slower than the same loop in C. So you hand a whole row of numbers to a library like NumPy or PyTorch at once. That calculates in compiled code, often on the graphics card, and Python only arranges what has to happen."]
    },
    {
      kop: ["JavaScript en TypeScript: het web", "JavaScript and TypeScript: the web"],
      tekst: ["Alles wat op een webpagina beweegt of reageert, is bijna altijd JavaScript. Elke browser kan het uitvoeren. TypeScript is JavaScript met extra controle: je schrijft erbij wat voor soort gegeven ergens in hoort, en krijgt een waarschuwing als dat niet klopt. Ook Schakel is in TypeScript gemaakt. Wil je iets maken dat iedereen met één link kan openen, begin dan hier.", "Everything on a web page that moves or responds is almost always JavaScript. Every browser can run it. TypeScript is JavaScript with extra checking: you add what kind of data belongs somewhere, and get a warning if that is not right. Schakel is made in TypeScript too. If you want to make something that anyone can open with one link, start here."],
      bouwer: ["TypeScript wordt voor gebruik omgezet in gewone JavaScript: de browser krijgt de extra controle nooit te zien. JavaScript draait ook buiten de browser, op een server, met een programma als Node.js. Zo maak je een hele website in één taal.", "TypeScript is turned into ordinary JavaScript before use: the browser never sees the extra checks. JavaScript also runs outside the browser, on a server, with a program like Node.js. That way you make a whole website in one language."],
      maker: ["De types van TypeScript bestaan alleen tijdens het ontwikkelen en worden daarna weggehaald. Gegevens die van buiten komen, zoals het antwoord van een server, worden dus niet vanzelf gecontroleerd terwijl het programma draait. Dat moet je er zelf bij schrijven, bijvoorbeeld met een bibliotheek die de vorm van de gegevens nakijkt.", "TypeScript’s types only exist during development and are removed afterwards. Data coming from outside, such as the answer of a server, is therefore not checked by itself while the program runs. You have to add that yourself, for example with a library that checks the shape of the data."]
    },
    {
      kop: ["Java en C#: grote systemen", "Java and C#: large systems"],
      tekst: ["Java en C# (spreek uit: sie sjarp) zie je veel bij banken, verzekeraars, webwinkels en de overheid. Het zijn strenge talen: je schrijft veel precies op. Dat is wat meer werk, maar met honderd mensen aan hetzelfde programma is dat juist prettig. C# wordt ook veel gebruikt om spellen te maken. Duidelijke regels voorkomen dat iedereen het op zijn eigen manier doet.", "You see Java and C# (say: see sharp) a lot at banks, insurers, web shops and the government. They are strict languages: you write many things down precisely. That is a bit more work, but with a hundred people on the same program it is actually pleasant. C# is also used a lot to make games. Clear rules stop everyone from doing it their own way."],
      bouwer: ["Java en C# worden eerst vertaald naar een tussentaal. Een virtuele machine op je computer zet die tijdens het draaien om in opdrachten voor de processor. Daardoor werkt hetzelfde programma op Windows, Linux en macOS.", "Java and C# are first translated into an intermediate language. A virtual machine on your computer turns that into instructions for the processor while it runs. That is why the same program works on Windows, Linux and macOS."],
      maker: ["Die virtuele machine houdt bij welke stukken code vaak draaien en compileert juist die extra goed. Een Java-server wordt daardoor na het starten nog een tijdje sneller. Voor programma’s die maar kort draaien is dat nadelig, dus kun je Java en C# tegenwoordig ook helemaal vooraf compileren.", "That virtual machine keeps track of which pieces of code run often and compiles exactly those extra well. A Java server therefore keeps getting faster for a while after starting. For programs that run only briefly that is a disadvantage, so nowadays you can also compile Java and C# completely beforehand."]
    },
    {
      kop: ["C, C++ en Rust: dicht bij de chip", "C, C++ and Rust: close to the chip"],
      tekst: ["C, C++ en Rust maken heel snelle programma’s en laten je precies bepalen wat er in het geheugen gebeurt. Daarom zitten ze in besturingssystemen, browsers, zware spellen en in de kleine computers in auto’s en wasmachines. Je moet er wel meer voor weten, want de taal regelt minder voor je. Als eerste taal zijn ze daarom taai, maar je leert er wel precies van hoe een computer werkt.", "C, C++ and Rust make very fast programs and let you decide exactly what happens in memory. That is why they are in operating systems, browsers, heavy games and in the small computers in cars and washing machines. You do need to know more for them, because the language arranges less for you. That makes them tough as a first language, but they do teach you exactly how a computer works."],
      bouwer: ["In C en C++ kan een programma per ongeluk buiten zijn eigen stukje geheugen schrijven. Inbrekers maken daar graag gebruik van. Rust controleert bij het compileren of dat niet kan gebeuren. Daarom schrijven makers van besturingssystemen nieuwe onderdelen steeds vaker in Rust.", "In C and C++ a program can accidentally write outside its own piece of memory. Intruders like to make use of that. Rust checks while compiling that this cannot happen. That is why makers of operating systems write new parts in Rust more and more often."],
      maker: ["Microsoft en Google meldden allebei dat ongeveer 70 procent van de ernstige lekken in hun grote C- en C++-programma’s met geheugenfouten te maken had. Rust voorkomt de meeste daarvan met regels over eigendom: elk stukje geheugen heeft precies één eigenaar, en verdwijnt zodra die eigenaar klaar is.", "Microsoft and Google both reported that about 70 per cent of the serious holes in their large C and C++ programs had to do with memory errors. Rust prevents most of those with rules about ownership: every piece of memory has exactly one owner, and disappears as soon as that owner is done."]
    },
    {
      kop: ["Swift, Kotlin, Go en PHP", "Swift, Kotlin, Go and PHP"],
      tekst: ["Sommige talen hebben een duidelijke thuisbasis. Apps voor de iPhone maak je meestal in Swift, apps voor Android in Kotlin. Go is bedacht bij Google en draait veel op servers die duizenden vragen tegelijk krijgen. PHP is al wat ouder, maar draait achter een groot deel van alle websites. Je kiest ze dus zelden omdat ze mooi zijn, maar omdat ze op die plek gewoon horen.", "Some languages have a clear home. You usually make apps for the iPhone in Swift, and apps for Android in Kotlin. Go was invented at Google and runs a lot on servers that get thousands of questions at once. PHP is somewhat older, but runs behind a large share of all websites. So you rarely choose them for their beauty, but because they simply belong in that place."],
      bouwer: ["Wil je één app voor iPhone en Android, dan hoef je niet alles twee keer te maken. Er zijn hulpmiddelen waarmee je de app één keer schrijft, bijvoorbeeld in TypeScript, en die er twee versies van maken. Dat scheelt werk, maar soms loopt de app wat minder soepel.", "If you want one app for iPhone and Android, you do not have to make everything twice. There are tools with which you write the app once, for example in TypeScript, and which make two versions of it. That saves work, but sometimes the app runs a little less smoothly."],
      maker: ["Go heeft een eigen manier om veel dingen tegelijk te doen: je start een functie als los taakje, en de taal verdeelt duizenden van die taakjes over een paar processorkernen. Swift en Kotlin kunnen iets vergelijkbaars met functies die onderweg mogen wachten, bijvoorbeeld op een antwoord uit het netwerk.", "Go has its own way of doing many things at once: you start a function as a separate small task, and the language spreads thousands of those tasks over a few processor cores. Swift and Kotlin can do something similar with functions that may wait along the way, for example for an answer from the network."]
    },
    {
      kop: ["Welke is het populairst?", "Which is the most popular?"],
      tekst: ["Dat hangt af van hoe je telt. Eind 2026 staat Python bovenaan een lijst die kijkt hoeveel zoekmachines over een taal vinden. Op GitHub, waar programmeurs hun code bewaren, staat TypeScript bovenaan. En vraag je programmeurs wat ze gebruiken, dan noemen de meesten JavaScript. Alle drie de lijsten kloppen, maar ze meten iets anders. Kijk dus eerst wat er geteld is voor je iets gelooft.", "That depends on how you count. At the end of 2026 Python tops a list that looks at how much search engines find about a language. On GitHub, where programmers keep their code, TypeScript is on top. And if you ask programmers what they use, most mention JavaScript. All three lists are right, but they measure something different. So check what was counted before you believe it."],
      bouwer: ["De drie lijsten heten de TIOBE-index (zoekmachines), Octoverse (activiteit op GitHub) en de enquête van Stack Overflow (wat programmeurs zelf zeggen). Kijk bij zo’n lijst dus altijd eerst wat er geteld is, voordat je er een keuze op baseert.", "The three lists are called the TIOBE index (search engines), Octoverse (activity on GitHub) and the Stack Overflow survey (what programmers say themselves). So with such a list always look first at what was counted, before you base a choice on it."],
      maker: ["Stand eind 2026: TIOBE zet Python op 1 met ruim 22 procent, gevolgd door C, Java en C++. Octoverse zet TypeScript op 1, Python op 2 en JavaScript op 3. Bij Stack Overflow noemt 62 procent JavaScript. Talen voor kleine apparaten blijven op GitHub vaak onzichtbaar, omdat die code meestal niet openbaar is.", "Status at the end of 2026: TIOBE puts Python at 1 with over 22 per cent, followed by C, Java and C++. Octoverse puts TypeScript at 1, Python at 2 and JavaScript at 3. At Stack Overflow 62 per cent mention JavaScript. Languages for small devices often stay invisible on GitHub, because that code is usually not public."]
    }
  ],
  proef: {
    w: "taal-thuis",
    kop: ["Proefje: waar hoort deze taal thuis?", "Try it: where is this language at home?"],
    tekst: ["Elke taal wordt voor van alles gebruikt, maar heeft vaak één plek waar je hem het meest ziet. Zoek die plek.", "Every language is used for all sorts of things, but often has one place where you see it most. Find that place."],
    opdracht: ["Zet elke taal op de plek waar je hem het meest ziet.", "Put each language in the place where you see it most."]
  },
  vragen: [
    {
      q: ["Je wilt een iPhone-app maken met de taal die daar vooral voor bedoeld is. Welke is dat?", "You want to make an iPhone app with the language mainly meant for that. Which one is it?"],
      opts: [
        ["PHP", "PHP"],
        ["Swift", "Swift"],
        ["Python", "Python"],
        ["COBOL", "COBOL"]
      ],
      a: 1,
      why: ["Swift is de taal van Apple voor apps op de iPhone. Voor Android is dat Kotlin.", "Swift is Apple’s language for apps on the iPhone. For Android it is Kotlin."]
    },
    {
      q: ["Python is zelf niet zo snel. Hoe kan het dan toch zo veel voor AI gebruikt worden?", "Python itself is not that fast. How can it still be used so much for AI?"],
      opts: [
        ["AI-modellen hoeven bijna niet te rekenen", "AI models hardly need to calculate"],
        ["Snelle bibliotheken doen het zware rekenwerk", "Fast libraries do the heavy calculating"],
        ["Python wordt in de browser vanzelf sneller", "Python becomes faster in the browser by itself"],
        ["Alle andere talen zijn nog een stuk langzamer", "All other languages are a good deal slower"]
      ],
      a: 1,
      why: ["Python zegt wat er moet gebeuren. Het rekenen zelf gebeurt in bibliotheken die in een snelle taal zijn gemaakt.", "Python says what has to happen. The calculating itself is done in libraries made in a fast language."]
    },
    {
      q: ["De ene lijst zet Python op 1, de andere TypeScript. Hoe kan dat?", "One list puts Python at 1, another TypeScript. How can that be?"],
      opts: [
        ["Een van de twee lijsten is dan vervalst", "One of the two lists must be fake"],
        ["Het is eigenlijk dezelfde programmeertaal", "They are really the same language"],
        ["De ene lijst telt iets anders dan de andere", "One list counts something other than the other"],
        ["De volgorde verandert elke dag volledig", "The order changes completely every day"]
      ],
      a: 2,
      why: ["De een telt wat zoekmachines vinden, de ander activiteit op GitHub. Kijk dus altijd wat er gemeten is.", "One counts what search engines find, the other activity on GitHub. So always look at what was measured."]
    }
  ],
  kern: [
    ["Python zie je vooral bij data en AI, JavaScript en TypeScript op het web.", "You see Python mainly in data and AI, JavaScript and TypeScript on the web."],
    ["C, C++ en Rust zijn snel en werken dicht bij de chip.", "C, C++ and Rust are fast and work close to the chip."],
    ["Lijsten met populaire talen verschillen omdat ze iets anders tellen.", "Lists of popular languages differ because they count different things."]
  ]
});
