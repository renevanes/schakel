import { les } from '../../les';

export default les({
  slug: "prog-ai-lezen-wat-de-ai-schreef",
  titel: ["Lezen wat de AI schreef", "Reading what the AI wrote"],
  doel: ["Ontdek hoe je code van een AI leest en begrijpt, ook als je hem zelf niet had kunnen schrijven.", "Discover how you read and understand code from an AI, even if you could not have written it yourself."],
  leer: ["Je hoeft code niet zelf te kunnen schrijven om hem te lezen; laat de AI elke regel uitleggen en vraag door tot je het snapt.", "You do not need to be able to write code to read it; let the AI explain each line and keep asking until you understand."],
  kaarten: [
    {
      kop: ["Lezen is makkelijker dan schrijven", "Reading is easier than writing"],
      tekst: ["Een boek lezen is makkelijker dan er een schrijven. Met code is het net zo. De meeste regels zijn kleine opdrachten: maak een vakje, zet er iets in, kies, herhaal. Als je die herkent, kun je volgen wat een programma doet. Lees de eerste keer niet elk teken, maar zoek de grote lijn: wat komt erin, wat gaat eruit en wat gebeurt er daartussen. De details komen bij de tweede keer.", "Reading a book is easier than writing one. Code is just the same. Most lines are small instructions: make a box, put something in it, choose, repeat. If you recognise those, you can follow what a program does. On the first reading do not look at every character, but find the main line: what goes in, what comes out and what happens in between. The details come the second time."],
      bouwer: ["De meeste code bestaat uit vier bouwstenen: variabelen (vakjes), keuzes (if), herhalingen (for en while) en functies. Herken je die, dan kun je bijna elk programma op hoofdlijnen volgen.", "Most code consists of four building blocks: variables (boxes), choices (if), repetitions (for and while) and functions. Recognise those, and you can follow almost any program in outline."],
      maker: ["Begin bij de naam van de functie en wat eruit komt (return). Kijk dan welke vakjes er veranderen en onder welke voorwaarden. Details zoals hoe een lijst gesorteerd wordt, kun je overslaan zolang de naam van de functie zegt wat hij doet en de test het bevestigt.", "Start with the name of the function and what comes out (return). Then look at which boxes change and under which conditions. Details like how a list is sorted you can skip, as long as the function’s name says what it does and the test confirms it."]
    },
    {
      kop: ["Vraag uitleg per regel", "Ask for an explanation per line"],
      tekst: ["Vraag de AI: leg elke regel in gewone woorden uit. Dan zie je naast elke regel wat hij doet. Snap je een woord niet, zoals append of len, vraag dan wat het betekent. Een AI vindt dat nooit een domme vraag. Je kunt ook vragen om een vergelijking of om een voorbeeld met echte getallen. Ga pas verder als je het zelf kunt navertellen, want dan weet je dat je het echt snapt.", "Ask the AI: explain each line in plain words. Then you see next to each line what it does. If you do not understand a word, such as append or len, ask what it means. An AI never finds that a silly question. You can also ask for a comparison or an example with real numbers. Only go on when you can retell it yourself, because then you know that you really understand it."],
      bouwer: ["append zet iets achteraan een lijst, len geeft de lengte. Zulke woorden komen uit de taal zelf of uit een bibliotheek. Hun betekenis staat in de handleiding, dus je kunt elke uitleg van de AI controleren.", "append puts something at the end of a list, len gives the length. Such words come from the language itself or from a library. Their meaning is in the manual, so you can check every explanation from the AI."],
      maker: ["Vraag de AI niet alleen wat een regel doet, maar ook waarom hij daar staat en wat er gebeurt als je hem weghaalt. Dat laatste antwoord kun je zelf nagaan: haal de regel weg en draai de test. Zo leer je de code kennen, niet alleen de uitleg.", "Do not only ask the AI what a line does, but also why it is there and what happens if you remove it. You can check that last answer yourself: remove the line and run the test. That way you get to know the code, not just the explanation."]
    },
    {
      kop: ["Klopt de uitleg met de code?", "Does the explanation match the code?"],
      tekst: ["Ook de uitleg kan fout zijn. Lees daarom zelf mee: zegt de uitleg vanaf 50 euro, kijk dan of er ook >= 50 staat. Waar uitleg en code verschillen, zit vaak een fout. Juist daar vraag je door. Het is als een vertaling naast het origineel leggen: samen zeggen ze meer dan apart. Kies een regel uit het midden en reken die met een echt getal na, dan heb je hem zo gevonden.", "The explanation can be wrong too. So read along yourself: if the explanation says from 50 euros, check whether it says >= 50 too. Where the explanation and the code differ, there is often a bug. That is exactly where you keep asking. It is like putting a translation next to the original: together they say more than apart. Pick a line from the middle and work it out with a real number, and you will soon find it."],
      bouwer: [">= betekent groter dan of gelijk aan. Zulke tekens heten vergelijkingen. Eén teken verschil verandert de grens, en daar zitten veel fouten.", ">= means greater than or equal to. Such signs are called comparisons. One sign different changes the limit, and that is where many mistakes are."],
      maker: ["Uitleg en code komen uit hetzelfde model, maar los van elkaar: het schrijft de uitleg als waarschijnlijke tekst bij de code. Ze kunnen dus allebei zeker klinken en toch verschillen. Een verschil is een sterk spoor; de computer beslist welke van de twee klopt.", "Explanation and code come from the same model, but separately: it writes the explanation as probable text next to the code. So both can sound sure and still differ. A difference is a strong lead; the computer decides which of the two is right."]
    },
    {
      kop: ["Kort is beter", "Short is better"],
      tekst: ["Vraag de AI om korte stukjes met duidelijke namen. Een functie van tien regels met de naam gemiddelde lees je in een minuut. Een blok van tweehonderd regels zonder uitleg leest niemand echt, en daar verstoppen fouten zich. Is iets te lang, vraag dan: knip dit in stukken die elk één ding doen. Zo blijft het leesbaar, ook als er later nog iets bij komt.", "Ask the AI for short pieces with clear names. A function of ten lines called average takes a minute to read. A block of two hundred lines without explanation nobody really reads, and that is where bugs hide. If something is too long, ask: cut this into pieces that each do one thing. That way it stays readable, even if something is added later."],
      heel: ['bouwer'], bouwer: ["Korte functies met een duidelijke naam heten leesbare code. Een naam als gemiddelde zegt wat er gebeurt, een naam als x of doeDing niet.", "Short functions with a clear name are called readable code. A name like average says what happens, a name like x or doThing does not."],
      maker: ["Een lange functie doet meestal meer dingen tegelijk. Vraag de AI hem op te splitsen in functies die elk één ding doen, met een test per functie. Daarna lees je per stuk, en zit een fout in een stuk van tien regels in plaats van tweehonderd.", "A long function usually does several things at once. Ask the AI to split it into functions that each do one thing, with a test per function. Then you read piece by piece, and a mistake sits in a piece of ten lines instead of two hundred."]
    },
    {
      kop: ["Een voorbeeld: drie regels lezen", "An example: reading three lines"],
      tekst: ["De AI schreef: totaal = 0, dan voor elk getal in cijfers: totaal = totaal + getal, en daarna return totaal / len(cijfers). Je leest: begin met een leeg vakje, tel elk cijfer erbij op, en deel door het aantal. Dat is het gemiddelde. Maar wat als de lijst leeg is? Dan deelt het door nul. Dat vond je alleen door mee te lezen, want de code zag er prima uit.", "The AI wrote: total = 0, then for each number in grades: total = total + number, and then return total / len(grades). You read: start with an empty box, add every grade, and divide by the count. That is the average. But what if the list is empty? Then it divides by zero. You only found that by reading along, because the code looked fine."],
      bouwer: ["Vraag de AI: wat gebeurt er bij een lege lijst? Hij zal zeggen dat het programma stopt met een fout. Vraag hem dan een controle toe te voegen, en een test voor de lege lijst.", "Ask the AI: what happens with an empty list? It will say the program stops with an error. Then ask it to add a check, and a test for the empty list."],
      maker: ["Je hoeft deze regels niet zelf te kunnen schrijven om de vraag te stellen. Je las de vier bouwstenen: een vakje, een herhaling, een berekening en wat eruit komt. Bij elke deling hoort dezelfde vraag: kan wat eronder staat nul zijn?", "You do not need to be able to write these lines yourself to ask the question. You read the four building blocks: a box, a repetition, a calculation and what comes out. Every division comes with the same question: can what is below it be zero?"]
    },
    {
      kop: ["Wat zou er mis kunnen gaan?", "What could go wrong?"],
      tekst: ["Na het lezen stel je drie vragen. Wat als het rijtje leeg is? Wat als er iets geks binnenkomt, zoals tekst waar een getal hoort? En wat als het heel veel is, zoals een miljoen regels? De AI denkt vaak alleen aan het gewone geval. Bij een gemiddelde van nul getallen moet je door nul delen, en dan stopt het programma met een fout. Beter dat jij het vindt dan een gebruiker.", "After reading you ask three questions. What if the list is empty? What if something odd comes in, like text where a number belongs? And what if there is a lot of it, like a million lines? The AI often only thinks of the ordinary case. For an average of zero numbers you would have to divide by zero, and then the program stops with an error. Better that you find it than a user."],
      bouwer: ["Zulke gevallen heten randgevallen. Vraag de AI gerust: welke randgevallen mis je hier? Zet het antwoord daarna als test vast, zodat het later niet ongemerkt weer stukgaat. Het lege rijtje is de bekendste valkuil in code die iets uitrekent.", "Such cases are called edge cases. Feel free to ask the AI: which edge cases are you missing here? Then fix the answer as a test, so it does not break again unnoticed later. The empty list is the best-known trap in code that calculates something."],
      maker: ["Een handig rijtje om langs te lopen: leeg, één, veel; nul en negatief; ontbrekend (None); verkeerd type; heel groot; tegelijk door twee gebruikers. Bij code die met geld of tijd rekent komen daar afronding en tijdzones bij. Je hoeft niet elke regel te snappen om zo’n rijtje langs te lopen: je kijkt naar wat erin gaat en wat eruit komt.", "A handy list to go through: empty, one, many; zero and negative; missing (None); wrong type; very large; at the same time by two users. In code that calculates with money or time, rounding and time zones are added. You do not need to understand every line to go through such a list: you look at what goes in and what comes out."]
    }
  ],
  proef: {
    w: "uitleg",
    kop: ["Proefje: wat doet deze regel?", "Try it: what does this line do?"],
    tekst: ["De AI schreef een boodschappenlijstje. Kies bij elke regel wat hij doet.", "The AI wrote a shopping list. Choose for each line what it does."],
    opdracht: ["Lees alle vier de regels goed.", "Read all four lines correctly."]
  },
  vragen: [
    {
      q: ["Wat doe je met een woord in de code dat je niet kent?", "What do you do with a word in the code that you do not know?"],
      opts: [
        ["Vragen wat het betekent", "Ask what it means"],
        ["Overslaan, het doet er niet toe", "Skip it, it does not matter"],
        ["De regel weghalen", "Remove the line"],
        ["Het hele programma opnieuw laten schrijven", "Have the whole program written again"]
      ],
      a: 0,
      why: ["Zo leer je de code lezen, woord voor woord.", "That way you learn to read the code, word by word."]
    },
    {
      q: ["De uitleg zegt vanaf 50 euro, de code zegt > 50. Wat betekent dat?", "The explanation says from 50 euros, the code says > 50. What does that mean?"],
      opts: [
        ["Daar zit waarschijnlijk een fout", "There is probably a bug there"],
        ["Niets, > 50 betekent ook vanaf 50", "Nothing, > 50 also means from 50"],
        ["De uitleg is altijd goed, dus de code ook", "The explanation is always right, so the code is too"],
        ["De uitleg is fout, de code klopt altijd", "The explanation is wrong, the code is always right"]
      ],
      a: 0,
      why: ["Waar uitleg en code verschillen, vraag je door.", "Where explanation and code differ, you keep asking."]
    },
    {
      q: ["Waarom vraag je om korte stukjes code?", "Why ask for short pieces of code?"],
      opts: [
        ["Die kun je echt lezen en controleren", "You can really read and check them"],
        ["Korte code is altijd sneller", "Short code is always faster"],
        ["Een AI kan geen lange code schrijven", "An AI cannot write long code"],
        ["Korte code heeft nooit fouten", "Short code never has bugs"]
      ],
      a: 0,
      why: ["In een lang blok zonder uitleg verstoppen fouten zich.", "Bugs hide in a long block without explanation."]
    }
  ],
  kern: [
    ["Code lezen is makkelijker dan code schrijven.", "Reading code is easier than writing it."],
    ["Laat de AI elke regel uitleggen en vraag door bij woorden die je niet kent.", "Let the AI explain each line and keep asking about words you do not know."],
    ["Waar de uitleg en de code verschillen, zit vaak een fout.", "Where the explanation and the code differ, there is often a bug."]
  ]
});
