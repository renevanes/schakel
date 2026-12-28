import { les } from '../../les.ts';

export default les({
  slug: "prog-taal-talen-met-een-taak",
  titel: ["Talen met één taak", "Languages with one job"],
  doel: ["Ontdek talen die maar één ding doen, zoals een webpagina opbouwen of gegevens opzoeken, en hoe ze samenwerken.", "Discover languages that do only one thing, like building a web page or looking up data, and how they work together."],
  leer: ["HTML zegt wat er op een pagina staat, CSS hoe het eruitziet en SQL haalt gegevens op. Achter bijna elke website werken een paar van deze talen samen met een gewone programmeertaal.", "HTML says what is on a page, CSS how it looks and SQL fetches data. Behind almost every website a few of these languages work together with an ordinary programming language."],
  kaarten: [
    {
      kop: ["HTML: wat er staat", "HTML: what is there"],
      tekst: ["Een webpagina is een tekstbestand met labels. Een label zegt: dit is een kop, dit is een knop, dit is een plaatje. Die labels heten samen HTML. De browser leest ze en bouwt er de pagina van. HTML kan niet rekenen of kiezen. Het beschrijft alleen wat er is. Je kunt het zelf bekijken: klik op een webpagina met de rechtermuisknop en kies voor de broncode. Tussen al die haakjes herken je gewoon de zinnen van de pagina.", "A web page is a text file with labels. A label says: this is a heading, this is a button, this is a picture. Together those labels are called HTML. The browser reads them and builds the page from them. HTML cannot calculate or choose. It only describes what is there. You can see it for yourself: right-click a web page and choose to view the source. Between all those brackets you will recognise the sentences of the page."],
      bouwer: ["HTML is een opmaaktaal en geen programmeertaal: er zit geen keuze of lus in. Goede labels zijn wel belangrijk. Wie niet kan zien, laat de pagina voorlezen, en de voorleessoftware weet door de labels wat een kop is en wat een knop.", "HTML is a markup language and not a programming language: there is no choice or loop in it. Good labels do matter. People who cannot see have the page read aloud, and thanks to the labels the reading software knows what is a heading and what is a button."],
      maker: ["De browser maakt van de labels een boom: de pagina is de stam, een lijst is een tak en elk punt uit de lijst is weer een tak daaraan. JavaScript kan die boom veranderen terwijl je kijkt. Zoekmachines en AI-agents lezen dezelfde boom, dus een pagina met goede labels is ook voor hen beter te begrijpen.", "The browser turns the labels into a tree: the page is the trunk, a list is a branch and every item in the list is another branch on that. JavaScript can change that tree while you watch. Search engines and AI agents read the same tree, so a page with good labels is easier for them to understand too."]
    },
    {
      kop: ["CSS: hoe het eruitziet", "CSS: how it looks"],
      tekst: ["Met alleen HTML ziet een pagina er kaal uit. CSS geeft hem kleur, lettertypes, ruimte en een indeling. Zo blijft de inhoud apart van het uiterlijk. Verander je één regel in de CSS, dan krijgen alle knoppen van een website in één keer een andere kleur. Vergelijk het met een kamer: de meubels zijn de HTML, en de verf en het behang zijn de CSS. Je kunt opnieuw verven zonder iets te verhuizen.", "With only HTML a page looks bare. CSS gives it colour, fonts, space and a layout. That keeps the content separate from the looks. Change one line in the CSS, and all buttons of a website get another colour in one go. Compare it with a room: the furniture is the HTML, and the paint and wallpaper are the CSS. You can repaint without moving anything."],
      bouwer: ["CSS (cascading style sheets) bestaat uit regels: voor welke labels geldt dit, en wat moet er dan gebeuren? Een regel kan ook afhangen van de breedte van het scherm. Zo staat dezelfde pagina op een telefoon onder elkaar en op een laptop naast elkaar.", "CSS (cascading style sheets) consists of rules: which labels does this apply to, and what should happen then? A rule can also depend on the width of the screen. That is how the same page is stacked on a phone and side by side on a laptop."],
      maker: ["Vaak gelden er voor één knop meerdere regels die elkaar tegenspreken. De browser kiest dan volgens een vaste volgorde: hoe preciezer een regel de knop aanwijst, hoe zwaarder hij telt, en bij gelijke stand wint de laatste. Daar komt het woord cascading vandaan: regels vallen als een waterval over elkaar heen.", "Often several rules that contradict each other apply to one button. The browser then chooses in a fixed order: the more precisely a rule points to the button, the heavier it counts, and in a tie the last one wins. That is where the word cascading comes from: rules fall over each other like a waterfall."]
    },
    {
      kop: ["SQL: gegevens opvragen", "SQL: asking for data"],
      tekst: ["Een webwinkel bewaart miljoenen bestellingen in een databank. Met SQL stel je daar een vraag aan: geef alle bestellingen van gisteren, met de duurste bovenaan. Je zegt wat je wilt weten, niet hoe de computer moet zoeken. Dat zoekt de databank zelf uit, vaak binnen een paar duizendsten van een seconde. Dezelfde vraag werkt bij tien rijen en bij tien miljoen.", "A web shop keeps millions of orders in a database. With SQL you ask it a question: give all orders from yesterday, with the most expensive on top. You say what you want to know, not how the computer should search. The database works that out itself, often within a few thousandths of a second. The same question works with ten rows and with ten million."],
      bouwer: ["SQL is een declaratieve taal: je beschrijft de uitkomst. Python en C zijn vooral imperatief: je beschrijft de stappen. SQL bestaat al sinds de jaren zeventig en is in enquêtes nog altijd een van de meest gebruikte talen.", "SQL is a declarative language: you describe the outcome. Python and C are mainly imperative: you describe the steps. SQL has existed since the seventies and in surveys it is still one of the most used languages."],
      maker: ["De databank maakt van je vraag een plan: gebruikt hij een index, of leest hij de hele tabel? Hij schat van elk plan hoeveel werk het is en kiest het goedkoopste. Is een vraag traag, dan kun je dat plan laten zien. Vaak ontbreekt er een index op de kolom waarop je zoekt.", "The database turns your question into a plan: does it use an index, or read the whole table? It estimates how much work each plan is and picks the cheapest. If a question is slow, you can have that plan shown. Often an index is missing on the column you search on."]
    },
    {
      kop: ["Opdrachten aan de computer zelf", "Instructions to the computer itself"],
      tekst: ["Je kunt een computer ook bedienen door opdrachten te typen in plaats van te klikken. Dat heet de opdrachtregel. Hernoem in één regel honderd foto’s, of start elke nacht een reservekopie. Zet je zulke opdrachten onder elkaar in een bestand, dan heb je een klein programma: een script. Let wel goed op wat je typt: de computer vraagt niet altijd of je het zeker weet.", "You can also operate a computer by typing instructions instead of clicking. That is called the command line. Rename a hundred photos in one line, or start a backup every night. If you put such instructions below each other in a file, you have a small program: a script. Do watch what you type: the computer does not always ask whether you are sure."],
      bouwer: ["Het programma dat je opdrachten uitvoert heet een shell. Op Linux en macOS is dat vaak Bash of Zsh, op Windows PowerShell. Een sterke kant is dat je programma’s aan elkaar knoopt: de uitvoer van het ene gaat zo het volgende in.", "The program that runs your instructions is called a shell. On Linux and macOS that is often Bash or Zsh, on Windows PowerShell. A strong point is that you tie programs together: the output of one goes straight into the next."],
      maker: ["De opdrachtregel is door AI weer belangrijker geworden. Een taalmodel werkt met tekst, en op de opdrachtregel is alles tekst: de opdracht, de uitkomst en de foutmelding. Een agent kan er dus zonder extra aansluiting programma’s starten en de uitkomst lezen. Daarom is het verstandig om goed te begrenzen wat hij daar mag.", "AI has made the command line more important again. A language model works with text, and on the command line everything is text: the instruction, the result and the error message. So an agent can start programs there and read the result without an extra connection. That is why it is wise to limit carefully what it may do there."]
    },
    {
      kop: ["Samen in één website", "Together in one website"],
      tekst: ["Je zoekt in een webwinkel naar rode schoenen. HTML zet het zoekvak op de pagina en CSS maakt het mooi. JavaScript merkt dat je op Zoek tikt en stuurt de vraag naar de server. Daar draait een programma in bijvoorbeeld Java of Python. Dat vraagt met SQL de schoenen op en stuurt ze terug. Vijf talen, en jij zag alleen schoenen. Voor jou duurde dat alles minder dan een seconde.", "You search a web shop for red shoes. HTML puts the search box on the page and CSS makes it look good. JavaScript notices that you tap Search and sends the question to the server. A program in, say, Java or Python runs there. It asks for the shoes with SQL and sends them back. Five languages, and all you saw was shoes. For you all of that took less than a second."],
      bouwer: ["Wat in je browser draait heet de voorkant (frontend), wat op de server draait de achterkant (backend). Ze praten met elkaar via een API: een afspraak over welke vragen je mag stellen en hoe het antwoord eruitziet. Daardoor mogen ze elk in een eigen taal gemaakt zijn.", "What runs in your browser is called the front end, what runs on the server the back end. They talk to each other through an API: an agreement about which questions you may ask and what the answer looks like. That is why each may be made in its own language."],
      maker: ["Alles wat in de browser draait, kan een bezoeker lezen en aanpassen. Een controle in JavaScript is dus alleen handig voor de gebruiker. De echte controle hoort op de server: mag deze persoon dit zien, en klopt het bedrag? Code van een AI zet die controle soms alleen aan de voorkant, dus let daarop bij het nakijken.", "Everything that runs in the browser can be read and changed by a visitor. So a check in JavaScript is only a convenience for the user. The real check belongs on the server: may this person see this, and is the amount right? Code from an AI sometimes puts that check only at the front, so watch for that when reviewing."]
    }
  ],
  proef: {
    w: "taal-taak",
    kop: ["Proefje: welke taal doet dit?", "Try it: which language does this?"],
    tekst: ["Een website heeft hulp nodig. Kies bij elk klusje de taal die ervoor bedoeld is.", "A website needs help. For each task choose the language that is meant for it."],
    opdracht: ["Geef elk klusje aan de goede taal.", "Give each task to the right language."]
  },
  vragen: [
    {
      q: ["Alle knoppen van een website moeten groen worden. Waar verander je dat?", "All buttons of a website have to turn green. Where do you change that?"],
      opts: [
        ["In de SQL", "In the SQL"],
        ["In de databank", "In the database"],
        ["In de CSS", "In the CSS"],
        ["In de foto’s", "In the photos"]
      ],
      a: 2,
      why: ["CSS regelt het uiterlijk. Eén regel geldt daar voor alle knoppen tegelijk.", "CSS handles the looks. One rule there applies to all buttons at once."]
    },
    {
      q: ["Wat is bijzonder aan een vraag in SQL?", "What is special about a question in SQL?"],
      opts: [
        ["Je zegt wat je wilt weten, niet hoe het moet", "You say what you want to know, not how"],
        ["Je moet elke zoekstap zelf uitschrijven", "You must write out every search step yourself"],
        ["Je kunt er alleen plaatjes mee opzoeken", "You can only look up pictures with it"],
        ["Je mag er maar één keer per dag een stellen", "You may only ask one question per day"]
      ],
      a: 0,
      why: ["De databank bedenkt zelf de snelste manier om te zoeken.", "The database itself works out the fastest way to search."]
    },
    {
      q: ["Een webpagina controleert alleen in de browser of je iets mag zien. Waarom is dat niet genoeg?", "A web page checks only in the browser whether you may see something. Why is that not enough?"],
      opts: [
        ["Een browser kan geen controles uitvoeren", "A browser cannot carry out checks"],
        ["Een bezoeker kan code in zijn browser aanpassen", "A visitor can change code in their own browser"],
        ["De pagina wordt er te kleurrijk van", "The page becomes too colourful because of it"],
        ["Alleen een telefoon mag iets controleren", "Only a phone is allowed to check something"]
      ],
      a: 1,
      why: ["Wat in de browser draait, is in handen van de bezoeker. De echte controle hoort op de server.", "What runs in the browser is in the hands of the visitor. The real check belongs on the server."]
    }
  ],
  kern: [
    ["HTML beschrijft wat er staat, CSS hoe het eruitziet.", "HTML describes what is there, CSS how it looks."],
    ["Met SQL vraag je gegevens op uit een databank.", "With SQL you ask a database for data."],
    ["Achter een website werken meestal vier of vijf talen samen.", "Behind a website usually four or five languages work together."]
  ]
});
