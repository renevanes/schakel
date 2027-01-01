import { les } from '../../les.ts';

export default les({
  slug: "prog-taal-waarin-talen-verschillen",
  titel: ["Waarin talen verschillen", "How languages differ"],
  doel: ["Ontdek de vier grote verschillen: hoe een taal vertaalt, hoe streng hij is, wie het geheugen opruimt en wat er al klaarligt.", "Discover the four big differences: how a language translates, how strict it is, who tidies the memory and what is already available."],
  leer: ["Talen verschillen in wanneer ze vertaald worden, hoe streng ze zijn met soorten gegevens en wie het geheugen opruimt. Samen bepaalt dat hoe snel, veilig en makkelijk een taal is.", "Languages differ in when they are translated, how strict they are with kinds of data and who tidies the memory. Together that decides how fast, safe and easy a language is."],
  kaarten: [
    {
      kop: ["Vooraf vertalen of onderweg", "Translating beforehand or on the way"],
      tekst: ["Een boek kun je laten vertalen en daarna lezen. Je kunt ook een tolk naast je zetten die zin voor zin vertaalt. C, C++, Rust en Go worden vooraf vertaald. Python werkt meer met een tolk. Vooraf vertalen kost even wachten, maar daarna is het programma snel. Met een tolk kun je meteen beginnen. Voor het uitproberen van een idee is dat laatste fijn, voor een zwaar spel het eerste.", "You can have a book translated and read it afterwards. You can also put an interpreter next to you who translates sentence by sentence. C, C++, Rust and Go are translated beforehand. Python works more with an interpreter. Translating beforehand means a short wait, but then the program is fast. With an interpreter you can start straight away. For trying out an idea the latter is nice, for a heavy game the former."],
      bouwer: ["Een vooraf gecompileerd programma is één bestand dat zo op de processor draait. Voor een ander soort processor of besturingssysteem maak je een nieuw bestand. Bij een taal met een tolk deel je de code zelf, maar moet de ander die tolk ook op zijn computer hebben.", "A program compiled beforehand is one file that runs directly on the processor. For another kind of processor or operating system you make a new file. With an interpreted language you share the code itself, but the other person must have that interpreter on their computer too."],
      maker: ["Het is geen harde grens. Python vertaalt eerst naar een compacte tussenvorm en voert die uit. Browsers beginnen bij JavaScript met een tolk en compileren stukken die vaak draaien alsnog, tijdens het uitvoeren. Dat heet just-in-time. Vertalen hoort dus bij een uitvoering van een taal, niet bij de taal zelf.", "It is not a hard line. Python first translates into a compact intermediate form and runs that. Browsers start JavaScript with an interpreter and still compile pieces that run often, during execution. That is called just-in-time. So translating belongs to an implementation of a language, not to the language itself."]
    },
    {
      kop: ["Streng of soepel", "Strict or relaxed"],
      tekst: ["Wat is 5 plus 3 als die 5 geen getal is maar een stukje tekst? Python stopt met een foutmelding. JavaScript plakt ze aan elkaar en maakt er 53 van. Een strenge taal waarschuwt je vroeg. Een soepele taal laat je doorgaan, maar dan ontdek je de fout soms pas als een klant hem ziet. Bij een klein proefje is soepel prettig. Hoe groter het programma, hoe meer je aan streng hebt.", "What is 5 plus 3 if that 5 is not a number but a piece of text? Python stops with an error message. JavaScript sticks them together and makes 53. A strict language warns you early. A relaxed language lets you carry on, but then you sometimes only discover the mistake when a customer sees it. In a small trial, relaxed is pleasant. The bigger the program, the more you gain from strict."],
      bouwer: ["Het soort van een gegeven heet het datatype: een getal, een tekst, waar of onwaar. In Java, Rust en TypeScript controleert de vertaler de datatypes voordat het programma start. In Python en JavaScript blijkt het pas terwijl het draait.", "The kind of a piece of data is called the data type: a number, a text, true or false. In Java, Rust and TypeScript the translator checks the data types before the program starts. In Python and JavaScript it only shows while it is running."],
      maker: ["Er lopen hier twee verschillen door elkaar. Statisch of dynamisch zegt wanneer types gecontroleerd worden: vooraf of tijdens het draaien. Sterk of zwak zegt hoe makkelijk een taal soorten stilletjes omzet. Python is dynamisch maar sterk, JavaScript dynamisch en zwak, Rust statisch en sterk. Python kent ook hints voor types, die een los programma kan nakijken.", "Two differences are mixed up here. Static or dynamic says when types are checked: beforehand or while running. Strong or weak says how easily a language silently converts kinds. Python is dynamic but strong, JavaScript dynamic and weak, Rust static and strong. Python also has hints for types, which a separate program can check."]
    },
    {
      kop: ["Wie ruimt het geheugen op?", "Who tidies the memory?"],
      tekst: ["Een programma legt steeds dingen neer in het geheugen. Die moeten ook weer weg, anders loopt het vol. In Python, Java en JavaScript komt er vanzelf een opruimer langs. In C moet je het zelf doen. Vergeet je het, dan gebruikt het programma steeds meer geheugen. Ruim je te vroeg op, dan gaat het stuk. Rust zit er slim tussenin: die controleert al bij het vertalen of alles netjes wordt opgeruimd.", "A program keeps putting things down in memory. Those have to go again too, otherwise it fills up. In Python, Java and JavaScript a cleaner comes by automatically. In C you have to do it yourself. If you forget, the program uses more and more memory. If you tidy too early, it breaks. Rust sits cleverly in between: it already checks during translation whether everything is tidied up."],
      bouwer: ["Die automatische opruimer heet een garbage collector. Hij zoekt gegevens waar niets in het programma meer naar wijst en geeft die plek vrij. Dat is veilig en makkelijk, maar het kost af en toe rekentijd op een moment dat je niet zelf kiest.", "That automatic cleaner is called a garbage collector. It looks for data that nothing in the program points to any more and frees that place. That is safe and easy, but now and then it costs computing time at a moment you do not choose."],
      maker: ["Rust doet het op een derde manier: de compiler rekent zelf uit waar in de code een stuk geheugen niet meer nodig is en zet daar het opruimen neer. Er is dus geen opruimer die meedraait. Voor een airbag of een geluidskaart telt dat, want daar mag een programma nooit onverwacht een paar milliseconden stilstaan.", "Rust does it in a third way: the compiler works out where in the code a piece of memory is no longer needed and puts the tidying there. So there is no cleaner running along. For an airbag or a sound card that matters, because there a program must never unexpectedly stand still for a few milliseconds."]
    },
    {
      kop: ["Snel schrijven of snel draaien", "Fast to write or fast to run"],
      tekst: ["Moet je één keer een lijst van duizend namen sorteren, dan maakt het niet uit of dat een tel duurt of een honderdste tel. Dan kies je de taal die je snel schrijft. Draait een programma de hele dag op duizenden computers, dan scheelt een snelle taal veel tijd, stroom en geld. Je eigen tijd telt dus ook mee: een week extra schrijven voor één seconde winst is zelden slim.", "If you have to sort a list of a thousand names once, it does not matter whether that takes a second or a hundredth of a second. Then you choose the language you write quickly. If a program runs all day on thousands of computers, a fast language saves a lot of time, power and money. So your own time counts too: a week of extra writing for one second saved is rarely smart."],
      bouwer: ["Ervaren makers beginnen vaak in een makkelijke taal, meten waar het programma zijn tijd aan kwijt is, en herschrijven alleen dat stuk in een snelle taal. Meestal is dat een klein deel van de code. Meten gaat dus vóór versnellen.", "Experienced makers often start in an easy language, measure where the program spends its time, and rewrite only that piece in a fast language. Usually that is a small part of the code. So measuring comes before speeding up."],
      maker: ["Voor zo’n meting gebruik je een profiler: een programma dat bijhoudt hoeveel tijd elke functie kost. Vaak zit de vertraging niet in de taal, maar in wachten op het netwerk of in een onhandige aanpak. Een beter algoritme in Python wint bij veel gegevens makkelijk van een slecht algoritme in C.", "For such a measurement you use a profiler: a program that tracks how much time each function takes. Often the delay is not in the language, but in waiting for the network or in a clumsy approach. With a lot of data a better algorithm in Python easily beats a bad algorithm in C."]
    },
    {
      kop: ["Wat er al klaarligt", "What is already available"],
      tekst: ["Een taal kies je niet alleen om de taal. Het gaat ook om alles eromheen: kant-en-klare code van anderen, goede uitleg, hulpmiddelen en mensen die je kunnen helpen. Voor AI ligt er in Python zoveel klaar dat het gek zou zijn om helemaal opnieuw te beginnen in een andere taal. Het is als koken in een keuken waar de kruiden al klaarstaan, tegenover een lege keuken met een beter fornuis.", "You do not choose a language only for the language. It is also about everything around it: ready-made code from others, good explanations, tools and people who can help you. For AI there is so much available in Python that it would be odd to start completely from scratch in another language. It is like cooking in a kitchen where the spices are ready, versus an empty kitchen with a better stove."],
      bouwer: ["Alles rond een taal samen heet het ecosysteem: de bibliotheken, de hulpmiddelen en de mensen die het bijhouden. Een mooie nieuwe taal zonder bibliotheken wordt weinig gebruikt. Een taal met een paar lastige kanten en een groot ecosysteem blijft juist lang bestaan.", "Everything around a language together is called the ecosystem: the libraries, the tools and the people who maintain it. A beautiful new language without libraries is used little. A language with a few awkward sides and a large ecosystem lasts a long time."],
      maker: ["Nieuwe talen lossen dat op door aan te sluiten op wat er al is. Kotlin gebruikt gewoon de bibliotheken van Java, TypeScript die van JavaScript, en Rust kan functies in C aanroepen. Zo hoeft niemand op de eerste dag alles opnieuw te maken, en kan een bedrijf stukje voor stukje overstappen.", "New languages solve that by connecting to what already exists. Kotlin simply uses the libraries of Java, TypeScript those of JavaScript, and Rust can call functions in C. That way nobody has to remake everything on the first day, and a company can switch piece by piece."]
    }
  ],
  proef: {
    w: "taal-streng",
    kop: ["Proefje: wat doet deze taal?", "Try it: what does this language do?"],
    tekst: ["Drie keer bijna dezelfde fout, in drie talen. Voorspel wat er gebeurt.", "Three times almost the same mistake, in three languages. Predict what happens."],
    opdracht: ["Voorspel alle drie de uitkomsten.", "Predict all three results."]
  },
  vragen: [
    {
      q: ["Wat is een voordeel van een programma dat vooraf helemaal vertaald is?", "What is an advantage of a program translated completely beforehand?"],
      opts: [
        ["Het werkt op elke processor zonder aanpassing", "It works on every processor without changes"],
        ["Het draait daarna snel, zonder tolk erbij", "It then runs fast, without an interpreter"],
        ["Er kunnen geen fouten meer in zitten", "There can be no more mistakes in it"],
        ["Je hoeft de code nooit meer te bewaren", "You never need to keep the code any more"]
      ],
      a: 1,
      why: ["Het vertaalwerk is al gedaan. De processor kan de opdrachten meteen uitvoeren.", "The translating is already done. The processor can run the instructions straight away."]
    },
    {
      q: ["Een app wordt na een paar uur steeds trager en gebruikt steeds meer geheugen. Wat is er waarschijnlijk aan de hand?", "After a few hours an app gets slower and uses more and more memory. What is probably going on?"],
      opts: [
        ["Er staan te veel spaties in de code", "There are too many spaces in the code"],
        ["De app is in twee talen tegelijk gemaakt", "The app was made in two languages at once"],
        ["Oude gegevens worden niet opgeruimd", "Old data is not being tidied up"],
        ["De vertaler is nog bezig met vertalen", "The translator is still translating"]
      ],
      a: 2,
      why: ["Wat niet meer nodig is, moet weer weg uit het geheugen. Gebeurt dat niet, dan loopt het langzaam vol.", "What is no longer needed must leave memory again. If that does not happen, it slowly fills up."]
    },
    {
      q: ["Je programma is te traag. Zet de stappen in de slimste volgorde.", "Your program is too slow. Put the steps in the smartest order."],
      opts: [
        ["Meten welk stuk de meeste tijd kost", "Measure which piece takes most time"],
        ["Dat stuk slimmer of sneller maken", "Make that piece smarter or faster"],
        ["Controleren of de uitkomst nog klopt", "Check that the result is still right"],
        ["Opnieuw meten of het echt sneller is", "Measure again whether it is really faster"]
      ],
      kind: 'order',
      why: ["Zonder meten verbeter je vaak het verkeerde stuk. Daarna controleer je of het nog klopt en of het echt hielp.", "Without measuring you often improve the wrong piece. Then you check whether it is still right and whether it really helped."]
    }
  ],
  kern: [
    ["Een taal wordt vooraf vertaald, onderweg, of allebei een beetje.", "A language is translated beforehand, on the way, or a bit of both."],
    ["Een strenge taal vindt fouten met datatypes voordat het programma start.", "A strict language finds mistakes with data types before the program starts."],
    ["Bibliotheken en hulp rond een taal tellen net zo zwaar als de taal zelf.", "Libraries and help around a language count just as much as the language itself."]
  ]
});
