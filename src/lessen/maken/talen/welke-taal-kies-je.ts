import { les } from '../../les.ts';

export default les({
  slug: "prog-taal-welke-taal-kies-je",
  titel: ["Welke taal kies je wanneer?", "Which language do you choose when?"],
  doel: ["Kies bij een klus een taal die past, en leg uit waarom.", "Choose a language that fits a job, and explain why."],
  leer: ["Begin bij de klus: waar moet het draaien, hoe snel moet het zijn, wat is er al en wie gaat het onderhouden? Vaak blijven er dan maar een of twee talen over.", "Start with the job: where must it run, how fast must it be, what already exists and who will maintain it? Often only one or two languages remain then."],
  kaarten: [
    {
      kop: ["Begin bij de klus", "Start with the job"],
      tekst: ["‘Wat is de beste programmeertaal?’ is een vraag zonder antwoord. Vraag liever wat er gemaakt moet worden. Een website, een app, een spel, een slimme thermostaat en een berekening voor onderzoek stellen elk andere eisen. Schrijf eerst op wat het moet kunnen, en kies daarna pas een taal. Vaak vallen er dan vanzelf een paar af, en blijft er een kort lijstje over.", "‘What is the best programming language?’ is a question without an answer. Rather ask what has to be made. A website, an app, a game, a smart thermostat and a calculation for research each make different demands. First write down what it must be able to do, and only then choose a language. Often a few then drop out by themselves, and a short list is left."],
      bouwer: ["Makers splitsen dat in twee lijstjes. Wat moet het programma doen, zoals een bestelling opslaan? En hoe goed moet het dat doen: hoe snel, hoe veilig, voor hoeveel mensen tegelijk? Vooral het tweede lijstje bepaalt welke taal past.", "Makers split that into two lists. What must the program do, such as saving an order? And how well must it do that: how fast, how safely, for how many people at once? The second list in particular decides which language fits."],
      maker: ["Die twee lijstjes heten functionele en niet-functionele eisen. Maak de tweede soort meetbaar: antwoord binnen 200 milliseconden bij duizend gebruikers tegelijk is een eis, ‘snel genoeg’ is een mening. Dan kun je met een klein proefprogramma meten of een taal het haalt, in plaats van erover te discussiëren.", "Those two lists are called functional and non-functional requirements. Make the second kind measurable: an answer within 200 milliseconds with a thousand users at once is a requirement, ‘fast enough’ is an opinion. Then you can measure with a small trial program whether a language makes it, instead of arguing about it."]
    },
    {
      kop: ["Waar moet het draaien?", "Where must it run?"],
      tekst: ["De plek beslist vaak al half. In een browser kom je bijna altijd uit op JavaScript of TypeScript. Op een iPhone is Swift logisch, op Android Kotlin. In een klein apparaat met weinig geheugen kies je C, C++ of Rust. Op een server mag bijna alles, dus daar kijk je verder. Begin dus met de vraag wie het gaat gebruiken, en op welk apparaat die persoon dan zit.", "The place often already decides half of it. In a browser you almost always end up with JavaScript or TypeScript. On an iPhone Swift makes sense, on Android Kotlin. In a small device with little memory you choose C, C++ or Rust. On a server almost anything goes, so there you look further. So start with the question who is going to use it, and what device that person is on."],
      bouwer: ["In een browser kunnen ook andere talen draaien, via WebAssembly: een compacte vorm die elke browser snel uitvoert. Zo werkt zware software, zoals een tekenprogramma in C++, gewoon op een webpagina. Voor knoppen en tekst blijft JavaScript handiger.", "Other languages can run in a browser too, through WebAssembly: a compact form that every browser runs quickly. That is how heavy software, like a drawing program in C++, simply works on a web page. For buttons and text JavaScript remains handier."],
      maker: ["Bij kleine apparaten telt elke byte. Een kleine microcontroller heeft soms maar 2 kilobyte werkgeheugen, en een tolk voor Python past daar niet in. Op een Pico of ESP32 past MicroPython wel, zolang het niet op microseconden aankomt. Voor strakke timing schrijf je dat ene stuk dan alsnog in C.", "In small devices every byte counts. A small microcontroller sometimes has only 2 kilobytes of working memory, and an interpreter for Python does not fit in there. On a Pico or ESP32 MicroPython does fit, as long as microseconds do not matter. For tight timing you still write that one piece in C."]
    },
    {
      kop: ["Wie moet ermee verder?", "Who has to carry on with it?"],
      tekst: ["Een programma maak je één keer, maar het moet jaren mee. Dus telt ook wie het later moet begrijpen en verbeteren. Kent je hele team Java, dan is Java vaak een betere keuze dan een nieuwe taal die maar één persoon snapt. Wat als die persoon weggaat? Dan zit de rest met iets dat niemand durft aan te raken. Voor een proefje van één middag maakt het juist niets uit, en kun je rustig iets nieuws proberen.", "You make a program once, but it has to last for years. So it also counts who must understand and improve it later. If your whole team knows Java, Java is often a better choice than a new language only one person understands. What if that person leaves? Then the rest are left with something nobody dares touch. For a trial of one afternoon it does not matter at all, and you can happily try something new."],
      bouwer: ["Aan onderhoud gaat over de jaren meestal meer tijd op dan aan de eerste versie. Kijk daarom ook of de taal nog bijgewerkt wordt, of er genoeg mensen zijn die hem kennen, en of beveiligingsfouten snel worden hersteld.", "Over the years maintenance usually takes more time than the first version. So also look at whether the language is still being updated, whether enough people know it, and whether security mistakes are fixed quickly."],
      maker: ["Teams gebruiken vaak een vuistregel: kies saaie techniek, tenzij je een goede reden hebt. Bekende techniek heeft bekende problemen, en daar is al een oplossing voor. Elke nieuwe taal kost extra kennis, extra hulpmiddelen en extra updates. Dat mag, maar dan moet de winst groter zijn dan die kosten.", "Teams often use a rule of thumb: choose boring technology, unless you have a good reason. Well-known technology has well-known problems, and those already have a solution. Every new language costs extra knowledge, extra tools and extra updates. That is allowed, but then the gain must be greater than those costs."]
    },
    {
      kop: ["Meestal is het een mengsel", "Usually it is a mix"],
      tekst: ["Een echt product bestaat bijna nooit uit één taal. Neem een app met een slimme zoekfunctie. De app op Android is in Kotlin, de server in Go, het AI-deel in Python en de gegevens haal je op met SQL. Elk stuk gebruikt de taal die daar het beste past. Ze praten met elkaar via afgesproken berichten, dus de een hoeft de taal van de ander niet te kennen. Elke extra taal is wel iets meer dat iemand moet bijhouden.", "A real product almost never consists of one language. Take an app with a smart search function. The app on Android is in Kotlin, the server in Go, the AI part in Python and you fetch the data with SQL. Each piece uses the language that fits best there. They talk to each other through agreed messages, so one need not know the other’s language. But every extra language is one more thing that someone has to maintain."],
      bouwer: ["De stukken praten met elkaar via afspraken, zoals een API. Zolang de afspraak gelijk blijft, kun je één stuk vervangen of in een andere taal herschrijven zonder dat de rest er iets van merkt. Meer talen geeft wel meer werk om alles bij te houden.", "The pieces talk to each other through agreements, such as an API. As long as the agreement stays the same, you can replace one piece or rewrite it in another language without the rest noticing. More languages does mean more work to keep everything up to date."],
      maker: ["Talen kunnen ook binnen één programma samenwerken. Python roept dan een functie aan in een bibliotheek die in C of Rust is geschreven. Zo’n overgang kost bij elke aanroep een beetje tijd, omdat gegevens omgezet worden. Je geeft daarom liever één keer een miljoen getallen door dan een miljoen keer één getal.", "Languages can also work together inside one program. Python then calls a function in a library written in C or Rust. Such a crossing costs a little time at every call, because data is converted. So you would rather pass on a million numbers once than one number a million times."]
    },
    {
      kop: ["Wat AI aan die keuze verandert", "What AI changes about that choice"],
      tekst: ["Een AI schrijft in bijna elke bekende taal. Een taal die je niet kent is dus minder een drempel dan vroeger. Toch blijft de keuze belangrijk. Een AI heeft van veelgebruikte talen meer voorbeelden gezien en maakt daar meestal minder fouten in. En jij moet kunnen nagaan of het klopt. Een goede vraag aan jezelf is dus: als dit morgen stukgaat, wie snapt het dan?", "An AI writes in almost every well-known language. So a language you do not know is less of a hurdle than it used to be. Still, the choice remains important. An AI has seen more examples of widely used languages and usually makes fewer mistakes in them. And you must be able to check whether it is right. So a good question to ask yourself is: if this breaks tomorrow, who will understand it?"],
      bouwer: ["Strenge talen passen goed bij AI: de vertaler vindt een deel van de fouten meteen, en een agent kan ze lezen en herstellen. GitHub denkt dat dit een van de redenen is dat TypeScript en Rust in 2026 zo hard groeien.", "Strict languages suit AI well: the translator finds part of the mistakes at once, and an agent can read and fix them. GitHub thinks this is one of the reasons why TypeScript and Rust are growing so fast in 2026."],
      maker: ["Een foutmelding van de compiler is voor een agent gratis en precies: bestand, regel en wat er niet klopt. Zonder die controle moet hij het van tests hebben. Maar een compiler vindt alleen fouten in de vorm. Dat de korting bij 50 euro ontbreekt, ziet geen enkele taal. Daar heb je tests en een mens voor nodig.", "A compiler’s error message is free and precise for an agent: file, line and what is wrong. Without that check it has to rely on tests. But a compiler only finds mistakes in form. No language sees that the discount at 50 euros is missing. For that you need tests and a person."]
    }
  ],
  proef: {
    w: "taal-kiezen",
    kop: ["Proefje: kies een taal bij de klus", "Try it: choose a language for the job"],
    tekst: ["Zeven klussen, vier keuzes. Let op waar het moet draaien en wat er al klaarligt.", "Seven jobs, four choices. Pay attention to where it must run and what is already available."],
    opdracht: ["Kies bij elke klus de taal die het beste past.", "For every job choose the language that fits best."]
  },
  vragen: [
    {
      q: ["Een team van tien mensen kent Java goed. Eén collega wil het nieuwe systeem in een taal die alleen hij kent. Wat is het grootste risico?", "A team of ten people knows Java well. One colleague wants the new system in a language only he knows. What is the biggest risk?"],
      opts: [
        ["De computers van het team worden warmer", "The team’s computers will get warmer"],
        ["Niemand kan het onderhouden als hij weggaat", "Nobody can maintain it if he leaves"],
        ["Een nieuwe taal werkt nooit op een server", "A new language never works on a server"],
        ["Het systeem mag dan niet op internet", "The system is then not allowed online"]
      ],
      a: 1,
      why: ["Een programma moet jaren mee. Dan moeten meer mensen het kunnen lezen en verbeteren.", "A program has to last for years. Then more people must be able to read and improve it."]
    },
    {
      q: ["Je maakt iets dat in de browser reageert als iemand tikt. Welke taal ligt het meest voor de hand?", "You make something in the browser that responds when someone taps. Which language is most obvious?"],
      opts: [
        ["SQL", "SQL"],
        ["PowerShell", "PowerShell"],
        ["Swift", "Swift"],
        ["TypeScript", "TypeScript"]
      ],
      a: 3,
      why: ["Een browser voert JavaScript uit, en TypeScript wordt daarin omgezet.", "A browser runs JavaScript, and TypeScript is turned into that."]
    },
    {
      q: ["Waarom passen strenge talen vaak goed bij een AI die code schrijft?", "Why do strict languages often suit an AI that writes code?"],
      opts: [
        ["De vertaler wijst een deel van de fouten aan", "The translator points out part of the mistakes"],
        ["Een AI kan alleen strenge talen lezen", "An AI can only read strict languages"],
        ["Er hoeft dan niemand meer iets te testen", "Then nobody needs to test anything any more"],
        ["Strenge talen hebben minder woorden nodig", "Strict languages need fewer words"]
      ],
      a: 0,
      why: ["De AI krijgt meteen te horen wat er in de vorm niet klopt en kan het herstellen. Testen blijft wel nodig.", "The AI hears at once what is wrong in the form and can fix it. Testing does remain necessary."]
    }
  ],
  kern: [
    ["Kies eerst wat het moet kunnen en waar het draait, en dan pas de taal.", "First choose what it must do and where it runs, and only then the language."],
    ["Een taal die je team kent is vaak beter dan de nieuwste.", "A language your team knows is often better than the newest one."],
    ["AI schrijft in elke bekende taal, maar jij moet het kunnen controleren.", "AI writes in every well-known language, but you must be able to check it."]
  ]
});
