import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-denken-waar-denken-tekortschiet",
  titel: ["Waar nadenken tekortschiet", "Where thinking falls short"],
  doel: ["Ontdek waar ook een denkmodel nog vaak de mist in gaat, en hoe je het goed gebruikt.", "Discover where even a reasoning model still often goes wrong, and how you use it well."],
  leer: ["Nadenken maakt een model beter in sommen, code en puzzels. Toch blijven er zwakke plekken: het verzint feiten die het niet kent, telt letters slecht, loopt vast op echt nieuwe puzzels en stapelt fouten op bij lange plannen. Kies dus per vraag of lang nadenken nodig is, en geef het model alles wat het moet weten.", "Thinking makes a model better at sums, code and puzzles. Still weak spots remain: it makes up facts it does not know, counts letters badly, gets stuck on truly new puzzles and piles up mistakes in long plans. So choose per question whether long thinking is needed, and give the model everything it needs to know."],
  kaarten: [
    {
      kop: ["Feiten verzin je niet", "You cannot think up facts"],
      tekst: ["Een denkmodel kan beter redeneren, maar weet niet meer feiten dan het taalmodel waar het uit is gemaakt. Vraag je naar iets dat het nooit las, dan denkt het misschien lang en overtuigend na, en verzint het toch een antwoord. Denk aan de naam van de buurman van een onbekende: hoe lang je ook piekert, je komt er niet op. Laat het feiten daarom opzoeken, of geef ze zelf mee in je vraag.", "A reasoning model can reason better, but does not know more facts than the language model it was made from. If you ask about something it never read, it may think long and convincingly, and still make up an answer. Think of the name of a stranger’s neighbour: however long you puzzle, you will not get it. So have it look facts up, or give them yourself in your question."],
      bouwer: ["Soms maakt nadenken verzinnen zelfs erger: een lange redenering op een verkeerd feit klinkt extra betrouwbaar. Geef het model daarom de feiten mee of laat het opzoeken, en laat het een bron noemen.", "Sometimes thinking even makes making things up worse: a long line of reasoning on a wrong fact sounds extra reliable. So give the model the facts or let it look them up, and let it name a source."],
      maker: ["Metingen van verzinnen geven bij denkmodellen een gemengd beeld: bij sommige vragen minder fouten, bij andere juist meer, omdat het model vaker een antwoord waagt in plaats van te zeggen dat het iets niet weet. Belonen van eerlijk niet weten helpt daartegen.", "Measurements of making things up give a mixed picture with reasoning models: fewer mistakes on some questions, more on others, because the model ventures an answer more often instead of saying it does not know. Rewarding honest not-knowing helps against that."]
    },
    {
      kop: ["Letters tellen is lastig", "Counting letters is hard"],
      tekst: ["Vraag een model hoeveel keer de letter r in aardbeienrabarber staat, en het gaat vaak mis. Het ziet geen losse letters, maar woordstukjes van een paar letters tegelijk. Denkmodellen lossen dit op door het woord eerst letter voor letter uit te schrijven. Wil je zeker zijn, vraag dan of het er een klein programma voor schrijft. Dat telt letters zonder zich ooit te vergissen, en het model hoeft alleen de opdracht te geven.", "Ask a model how many times the letter r appears in a long word like strawberry, and it often goes wrong. It does not see separate letters, but tokens of a few letters at a time. Reasoning models solve this by first writing out the word letter by letter. If you want to be sure, ask it to write a small program for it. That counts letters without ever making a mistake, and the model only has to give the order."],
      bouwer: ["Hetzelfde speelt bij rijmen, woorden achterstevoren schrijven en lange getallen. Het model moet die eerst in losse stukjes uitschrijven voor het ermee kan werken. Met een kladblok lukt dat, zonder kladblok vaak niet.", "The same applies to rhyming, writing words backwards and long numbers. The model first has to write them out in separate pieces before it can work with them. With a scratchpad that works, without one often not."],
      maker: ["De tokenizer knipt tekst in stukjes die vaak voorkomen. Een woord als aardbei kan één of twee tokens zijn, en het model leert de spelling van zo’n token alleen indirect. Bij het uitschrijven maakt het van elk teken een eigen token, en dan wordt tellen gewoon rekenen.", "The tokenizer cuts text into pieces that occur often. A word like strawberry can be one or two tokens, and the model learns the spelling of such a token only indirectly. When writing it out it makes a separate token of every character, and then counting becomes plain arithmetic."]
    },
    {
      kop: ["Echt nieuwe puzzels", "Truly new puzzles"],
      tekst: ["Er bestaan puzzels met gekleurde vakjes die de meeste mensen in een minuut oplossen, maar waar modellen lang op vastliepen. Elke puzzel heeft een eigen regel die je uit drie voorbeelden moet halen. Uit je hoofd leren helpt niet, want elke puzzel is nieuw. Een model is sterk in alles wat lijkt op wat het al zag. Een regel die niemand ooit opschreef, moet je echt begrijpen, en juist dat laten deze puzzels zien.", "There are puzzles with coloured squares that most people solve in a minute, but on which models got stuck for a long time. Every puzzle has its own rule that you have to get from three examples. Memorising does not help, because every puzzle is new. A model is strong at everything that resembles what it has already seen. A rule nobody ever wrote down you really have to understand, and that is just what these puzzles show."],
      bouwer: ["Denkmodellen met een groot budget kwamen hier een flink stuk verder dan gewone taalmodellen. Bij nieuwe, moeilijkere reeksen van zulke puzzels zakte hun score weer sterk. Mensen blijven hier voorlopig beter in het snel vinden van een nieuwe regel.", "Reasoning models with a large budget got a good deal further here than ordinary language models. With new, harder series of such puzzles their score dropped sharply again. For now people stay better at quickly finding a new rule here."],
      maker: ["Zulke testsets meten generaliseren buiten de trainingsgegevens. Een hoge score kost bij denkmodellen soms duizenden dollars rekenwerk per puzzel, terwijl een mens het voor bijna niets doet. Wie scores vergelijkt, kijkt dus ook naar de kosten per opgave.", "Such test sets measure generalising beyond the training data. A high score sometimes costs reasoning models thousands of dollars of computation per puzzle, while a person does it for almost nothing. Whoever compares scores therefore also looks at the cost per problem."]
    },
    {
      kop: ["Fouten die zich opstapelen", "Mistakes that pile up"],
      tekst: ["Bij een lang plan met veel stappen heeft elke stap een kleine kans op een fout, en die kansen stapelen zich op. Stel, een model doet elke stap voor 99 procent goed. Twee stappen achter elkaar gaan dan goed met 0,99 × 0,99 = 0,98. Bij tien stappen doe je tien keer keer 0,99, en blijft er 0,90 over. Bij honderd stappen is het nog maar 0,37: ruim één op de drie keer foutloos. Knip een lange klus dus op en kijk tussendoor na, zodat een fout niet meereist naar het eind.", "In a long plan with many steps every step has a small chance of a mistake, and those chances pile up. Say a model does every step 99 percent right. Two steps in a row then go well with 0.99 × 0.99 = 0.98. With ten steps you multiply by 0.99 ten times, and 0.90 is left. With a hundred steps it is only 0.37: without mistakes just over one time in three. So cut a long job into parts and check along the way, so that a mistake does not travel on to the end."],
      bouwer: ["Daarom helpt het als het model onderweg nakijkt: na elke stap testen of het klopt, en bij een fout terug. Een fout die je vroeg vindt, kost één stap. Een fout die je pas aan het eind vindt, kost alles.", "That is why it helps when the model checks along the way: testing after every step whether it is right, and going back on a mistake. A mistake found early costs one step. A mistake found only at the end costs everything."],
      maker: ["Met een foutkans p per stap is de kans op n stappen foutloos (1 − p)ⁿ. Bij 0,99 en 100 stappen is dat ongeveer 0,37. Halveer je de foutkans, dan stijgt dat naar ongeveer 0,61. Nakijken tussendoor verandert de som: dan telt alleen de kans op een fout die niemand opmerkt.", "With an error chance p per step the chance of n steps without mistakes is (1 − p)ⁿ. At 0.99 and 100 steps that is about 0.37. Halve the error chance and it rises to about 0.61. Checking in between changes the sum: then only the chance of a mistake nobody notices counts."]
    },
    {
      kop: ["Zo gebruik je het goed", "How to use it well"],
      tekst: ["Kies lang nadenken voor moeilijke vragen met meerdere stappen: een berekening, een planning of een fout zoeken. Voor een korte vraag, een vertaling of een mail herschrijven is een snel model beter. Geef in beide gevallen alles mee wat het moet weten. Vergeet dus niet de datum, je budget of de regels van je werk erbij te zetten. Het model denkt anders heel goed na over een verkeerde vraag.", "Choose long thinking for hard questions with several steps: a calculation, a schedule or finding a bug. For a short question, a translation or rewriting an email a fast model is better. In both cases give everything it needs to know. So do not forget to add the date, your budget or the rules at your work. Otherwise the model thinks very hard about the wrong question."],
      bouwer: ["Zeg wat het doel is en waaraan een goed antwoord moet voldoen. Vraag het om aan het eind zelf te controleren of het antwoord aan die eisen voldoet. Bij een denkmodel hoef je niet meer voor te doen hoe het moet denken.", "Say what the goal is and what a good answer must meet. Ask it to check itself at the end whether the answer meets those requirements. With a reasoning model you no longer have to show how it should think."],
      maker: ["In een toepassing kies je per soort vraag een model en budget, en meet je met je testset of het verschil de kosten waard is. Een kleine verdeler die eerst inschat hoe moeilijk een vraag is, stuurt makkelijke vragen naar een snel model en moeilijke naar een denkmodel.", "In an application you choose a model and budget per kind of question, and measure with your test set whether the difference is worth the cost. A small dispatcher that first estimates how hard a question is sends easy questions to a fast model and hard ones to a reasoning model."]
    },
    {
      kop: ["Een bekende puzzel, net anders", "A famous puzzle, slightly different"],
      tekst: ["Neem een bekend raadsel: een boer moet een wolf, een geit en een kool overzetten in een bootje waar maar één ding bij kan. Verander je het raadsel zo dat de boot groot genoeg is voor alles, dan is het antwoord: alles in één keer. Toch geven modellen soms de lange oplossing van het bekende raadsel. Ze herkennen het patroon en lezen niet goed wat er nu staat.", "Take a famous riddle: a farmer has to take a wolf, a goat and a cabbage across in a little boat that holds only one thing. If you change the riddle so that the boat is big enough for everything, the answer is: everything in one go. Yet models sometimes give the long solution of the famous riddle. They recognise the pattern and do not read carefully what it says now."],
      bouwer: ["Een model heeft het bekende raadsel heel vaak gelezen, met de lange oplossing erbij. Een kleine verandering in de vraag weegt dan minder zwaar dan dat sterke patroon. Lang nadenken helpt soms, omdat het model de vraag dan opnieuw leest en de verschillen opmerkt.", "A model has read the famous riddle very often, with the long solution next to it. A small change in the question then weighs less than that strong pattern. Thinking longer sometimes helps, because the model then rereads the question and notices the differences."],
      maker: ["Dit is een vorm van overfitting op bekende benchmarks en raadsels: modellen falen op contrafeitelijke of licht gewijzigde varianten van bekende taken. Evaluaties met zulke perturbaties meten of een model redeneert of herinnert. Denkmodellen verkleinen het gat, maar heffen het niet op.", "This is a form of overfitting on well-known benchmarks and riddles: models fail on counterfactual or slightly changed variants of known tasks. Evaluations with such perturbations measure whether a model reasons or recalls. Thinking models narrow the gap, but do not close it."]
    }
  ],
  proef: {
    w: "denkenKiezen",
    kop: ["Lang nadenken of meteen?", "Think long or answer at once?"],
    tekst: ["Kies bij elke vraag of een denkmodel lang moet nadenken of beter meteen antwoordt.", "For each question, choose whether a reasoning model should think long or better answer at once."],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Waarom telt een taalmodel letters in een woord vaak verkeerd?", "Why does a language model often count letters in a word wrongly?"],
      opts: [
        ["Het ziet woordstukjes van een paar letters, geen losse letters", "It sees tokens of a few letters, not separate letters"],
        ["Het heeft tijdens de training het alfabet nooit gezien", "It never saw the alphabet during training"],
        ["Het mag van de aanbieder geen getallen gebruiken", "The provider does not allow it to use numbers"],
        ["Het leest elk woord altijd van achter naar voren", "It always reads every word from back to front"]
      ],
      a: 0,
      why: ["Uitschrijven letter voor letter lost het op.", "Writing out letter by letter solves it."]
    },
    {
      q: ["Een model doet elke stap voor 99 procent goed. Wat gebeurt er bij een plan van honderd stappen?", "A model does every step 99 percent right. What happens with a plan of a hundred steps?"],
      opts: [
        ["Het gaat meestal ergens mis, tenzij het onderweg nakijkt", "It usually goes wrong somewhere, unless it checks along the way"],
        ["Het gaat altijd goed, want 99 procent is bijna alles", "It always goes right, because 99 percent is almost everything"],
        ["Het model stopt na negenennegentig stappen", "The model stops after ninety-nine steps"],
        ["Het plan wordt vanzelf korter", "The plan gets shorter by itself"]
      ],
      a: 0,
      why: ["Kleine foutkansen stapelen zich op tot een grote.", "Small error chances pile up into a large one."]
    },
    {
      q: ["Waarom verzint een denkmodel soms toch een antwoord?", "Why does a reasoning model sometimes still make up an answer?"],
      opts: [
        ["Nadenken geeft geen feiten die het model nooit las", "Thinking gives no facts the model never read"],
        ["Omdat zijn denkbudget dan altijd op is", "Because its thinking budget has then always run out"],
        ["Omdat denkmodellen nooit iets mogen opzoeken", "Because reasoning models may never look anything up"],
        ["Omdat zijn kladblok daarvoor te kort is", "Because its scratchpad is too short for that"]
      ],
      a: 0,
      why: ["Ontbrekende kennis los je op door feiten mee te geven of op te zoeken.", "You solve missing knowledge by giving facts or looking them up."]
    }
  ],
  kern: [
    ["Nadenken geeft geen feiten die het model nooit las.", "Thinking gives no facts the model never read."],
    ["Woordstukjes maken letters tellen lastig; uitschrijven helpt.", "Tokens make counting letters hard; writing it out helps."],
    ["Kies lang nadenken alleen voor vragen met veel stappen.", "Choose long thinking only for questions with many steps."]
  ]
});
