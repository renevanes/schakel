import { les } from '../../les.ts';

export default les({
  slug: "ai-een-chatbot-die-eerst-nadenkt",
  titel: ["Een chatbot die eerst nadenkt", "A chatbot that thinks first"],
  doel: ["Ontdek waarom sommige chatbots eerst even nadenken, en wanneer dat helpt.", "Discover why some chatbots think for a while first, and when that helps."],
  leer: ["Sommige chatbots schrijven eerst voor zichzelf op hoe ze een vraag aanpakken, en geven daarna pas antwoord. Zo’n chatbot heet een denkmodel. Bij sommen, puzzels en plannen helpt dat veel. Bij een simpele vraag niet, en nadenken maakt een antwoord ook niet vanzelf waar.", "Some chatbots first write down for themselves how they tackle a question, and only then answer. Such a chatbot is called a reasoning model. With sums, puzzles and plans that helps a lot. With a simple question it does not, and thinking does not automatically make an answer true."],
  kaarten: [
    {
      kop: ["Eerst denken, dan praten", "First think, then talk"],
      tekst: ["Sommige chatbots laten even zien dat ze nadenken voordat ze antwoorden. Ze schrijven dan eerst voor zichzelf op hoe ze de vraag aanpakken, net als jij op een kladblaadje, en geven daarna pas het antwoord. Zo’n chatbot heet een denkmodel. Vaak kun je die gedachten openklappen. Je ziet dan zinnen als ‘wacht, dat klopt niet’ voorbijkomen. Het is wel gewoon tekst die het model schrijft: er zit niemand te piekeren.", "Some chatbots show for a moment that they are thinking before they answer. They first write down for themselves how they tackle the question, just like you on a piece of scrap paper, and only then give the answer. Such a chatbot is called a reasoning model. You can often open up those thoughts. You then see sentences like ‘wait, that is not right’ go by. It is just text the model writes, though: nobody is sitting there worrying."],
      bouwer: ["Een denkmodel schrijft eerst een gedachtegang: tussenstappen die in het contextvenster komen. Pas daarna schrijft het het antwoord dat jij te zien krijgt. Vaak zie je van het denken alleen een korte samenvatting.", "A reasoning model first writes a chain of thought: intermediate steps that go into the context window. Only after that does it write the answer you get to see. Often you only see a short summary of the thinking."],
      maker: ["De gedachtegang bestaat uit gewone tokens tussen een begin- en een eindteken. Hoeveel het model mag denken, stel je bij sommige aanbieders in met een denkbudget: het hoogste aantal tokens voor het denkwerk.", "The chain of thought consists of ordinary tokens between a start and an end token. How much the model may think, you set with some providers with a thinking budget: the highest number of tokens for the thinking."]
    },
    {
      kop: ["Waarom opschrijven helpt", "Why writing it down helps"],
      tekst: ["Een chatbot maakt zijn antwoord woord voor woord, en rekent voor elk woord ongeveer even lang. Een lastige som past niet in één keer. Door tussenstappen op te schrijven, doet hij de som in kleine stukjes en kan hij elk stukje teruglezen. Zijn kladblaadje is dus zijn enige geheugen onder het rekenen. Probeer zelf maar eens 48 × 27 uit je hoofd, en daarna met pen en papier: het verschil is precies hetzelfde.", "A chatbot makes its answer word by word, and computes about equally long for every word. A hard sum does not fit in one go. By writing down intermediate steps, it does the sum in small pieces and can read back every piece. So its scrap paper is its only memory while calculating. Just try 48 × 27 in your head yourself, and then with pen and paper: the difference is exactly the same."],
      bouwer: ["Elke tussenstap geeft extra rekenwerk én een plek om tussenuitkomsten te bewaren. Daardoor gaan sommen, puzzels en code veel beter dan wanneer het antwoord meteen moet komen.", "Every intermediate step gives extra computation and a place to keep intermediate results. That is why sums, puzzles and code go much better than when the answer has to come at once."],
      maker: ["Per token gaat de tekst één keer door alle lagen van het model. Meer tokens betekent meer rekenstappen na elkaar, en het kladblok in het venster werkt als werkgeheugen dat het model kan teruglezen.", "Per token the text goes once through all layers of the model. More tokens means more computation steps in a row, and the scratchpad in the window works as working memory the model can read back."]
    },
    {
      kop: ["Hoe het leert nadenken", "How it learns to think"],
      tekst: ["Een denkmodel oefent op heel veel sommen en puzzels waarvan de computer zelf kan nakijken of het antwoord klopt. Is het goed, dan krijgt het een beloning. Zo leert het vanzelf langer na te denken en zichzelf te controleren. Niemand legt daarbij uit hoe je een som aanpakt. Wat vaak tot een goed antwoord leidt, blijft over: opsplitsen, narekenen, opnieuw beginnen. Bij vragen zonder duidelijk goed antwoord, zoals een gedicht, werkt deze manier een stuk minder.", "A reasoning model practises on a great many sums and puzzles where the computer can check by itself whether the answer is right. If it is right, it gets a reward. That way it learns by itself to think longer and to check itself. Nobody explains how to tackle a sum. What often leads to a right answer remains: splitting up, checking, starting again. For questions without a clear right answer, such as a poem, this way works a good deal less well."],
      bouwer: ["Dat is versterkend leren met een beloning die je kunt nakijken. Niemand doet voor hoe het moet denken; alleen het eindantwoord telt. Woorden als ‘wacht, dat klopt niet’ ontstaan vanzelf, omdat ze helpen.", "That is reinforcement learning with a reward you can check. Nobody shows how it should think; only the final answer counts. Words like ‘wait, that is not right’ arise by themselves, because they help."],
      maker: ["Per opgave maakt het model meerdere pogingen. Pogingen die beter scoren dan het gemiddelde worden waarschijnlijker gemaakt. Het werkt alleen als het startmodel al een sterk taalmodel is, anders zitten er geen goede pogingen tussen.", "Per problem the model makes several attempts. Attempts that score better than the average are made more likely. It only works when the starting model is already a strong language model, otherwise there are no good attempts among them."]
    },
    {
      kop: ["Langer wachten, beter antwoord", "Waiting longer, better answer"],
      tekst: ["Bij een moeilijke vraag kan een denkmodel tientallen seconden nadenken. Dat geeft vaak een beter antwoord, maar het kost meer tijd en meer stroom. Bij een simpele vraag heb je daar niets aan: dan is een snel antwoord beter. Goede klussen ervoor zijn een puzzel met veel regels, een planning of een fout in een programma. Voor de hoofdstad van Peru hoef je niet te wachten. In sommige apps kiest het model zelf hoe lang het nodig heeft.", "With a hard question a reasoning model can think for tens of seconds. That often gives a better answer, but it costs more time and more power. With a simple question that does not help you: then a quick answer is better. Good jobs for it are a puzzle with many rules, a schedule or a fault in a program. For the capital of Peru you need not wait. In some apps the model itself chooses how long it needs."],
      bouwer: ["Ook de gedachten tellen als tokens, dus je betaalt ervoor. Kies voor korte vragen een snel model en bewaar lang nadenken voor vragen met veel stappen.", "The thoughts count as tokens too, so you pay for them. Choose a fast model for short questions and save long thinking for questions with many steps."],
      maker: ["De score op moeilijke opgaven stijgt ongeveer bij elke verdubbeling van de denktijd, tot een punt waarna extra denken weinig oplevert of zelfs schaadt, doordat het model zichzelf van een goed antwoord af praat.", "The score on hard problems rises roughly with every doubling of the thinking time, up to a point after which extra thinking yields little or even harms, because the model talks itself out of a good answer."]
    },
    {
      kop: ["Nadenken is geen weten", "Thinking is not knowing"],
      tekst: ["Een chatbot die lang nadenkt, klinkt overtuigend. Maar feiten die hij nooit las, kent hij nog steeds niet. En zijn gedachten zeggen niet altijd eerlijk waarom hij iets antwoordt. Kijk belangrijke antwoorden dus zelf na. Lang piekeren over iets wat je niet weet, levert bij mensen ook zelden de waarheid op, wel een steeds mooier verhaal. Is het een feit, laat het dan opzoeken; is het een som, reken dan één stap na.", "A chatbot that thinks long sounds convincing. But facts it never read, it still does not know. And its thoughts do not always say honestly why it answers something. So check important answers yourself. Thinking long about something you do not know rarely gives people the truth either, only an ever nicer story. If it is a fact, have it looked up; if it is a sum, check one step."],
      bouwer: ["De gedachtegang is niet altijd de echte reden voor het antwoord. Een lange redenering op een verkeerd feit blijft fout, hoe netjes ze ook klinkt.", "The chain of thought is not always the real reason for the answer. A long line of reasoning on a wrong fact stays wrong, however tidy it sounds."],
      maker: ["Onderzoek laat zien dat modellen een gebruikte hint vaak niet noemen in hun gedachtegang. Meelezen helpt om fouten te vinden, maar bewijst niets over de juistheid van het antwoord.", "Research shows that models often do not mention a hint they used in their chain of thought. Reading along helps to find mistakes, but proves nothing about whether the answer is correct."]
    },
    {
      kop: ["Reken mee: een som in stukjes", "Work it out: a sum in pieces"],
      tekst: ["Vraag je een chatbot meteen hoeveel 48 keer 27 is, dan moet hij het antwoord in één keer raden. Een denkmodel schrijft eerst: 48 keer 20 is 960. 48 keer 7 is 336. 960 plus 336 is 1296. Elke tussenstap is makkelijk en komt op papier. Het laatste woord hoeft dan alleen twee getallen op te tellen die er al staan. Zo kun je ook zien in welke stap het misging, als het toch fout is.", "If you ask a chatbot straight away what 48 times 27 is, it has to guess the answer in one go. A thinking model first writes: 48 times 20 is 960. 48 times 7 is 336. 960 plus 336 is 1296. Each intermediate step is easy and ends up on paper. The last word then only has to add two numbers that are already there. That way you can also see in which step it went wrong, if it is wrong after all."],
      bouwer: ["Bij elk nieuw stukje tekst kan het model alles teruglezen wat er al staat. De tussenuitkomsten 960 en 336 staan dus klaar. Zo verdeelt het model een moeilijke som over veel kleine rekenrondes in plaats van één.", "With every new piece of text the model can read back everything already there. The intermediate results 960 and 336 are therefore ready. That way the model spreads a hard sum over many small calculation rounds instead of one."],
      maker: ["Elk gegenereerd token krijgt één forward pass met een vaste hoeveelheid rekenwerk. Tussenstappen als tokens maken het totale rekenwerk groter en zetten tussenresultaten in de context, waar de aandacht ze terugvindt. Dat heet chain of thought.", "Each generated token gets one forward pass with a fixed amount of computation. Intermediate steps as tokens increase the total computation and put intermediate results in the context, where attention finds them again. That is called chain of thought."]
    },
    {
      kop: ["Denken kost stukjes", "Thinking costs pieces"],
      tekst: ["Het nadenken is gewone tekst die het model schrijft, ook als je die niet ziet. Een denkmodel kan duizenden stukjes tekst denken voor een antwoord van honderd stukjes. Elk stukje kost rekenwerk en stroom. Daarom kun je bij sommige chatbots kiezen hoe lang hij mag nadenken: kort voor een simpele vraag, lang voor een lastige puzzel. Lang is dus niet altijd beter.", "The thinking is ordinary text the model writes, even when you do not see it. A thinking model can think thousands of pieces of text for an answer of a hundred pieces. Each piece costs calculation and power. That is why some chatbots let you choose how long they may think: briefly for a simple question, long for a hard puzzle. So long is not always better."],
      bouwer: ["Denkstukjes tellen net zo mee als antwoordstukjes: ze kosten rekentijd en geld. Denkt een model 5000 stukjes voor een antwoord van 100, dan rekent het vijftig keer zoveel. Een instelling voor de denktijd zet daar een grens aan.", "Thinking pieces count just like answer pieces: they cost calculation time and money. If a model thinks 5000 pieces for an answer of 100, it calculates fifty times as much. A setting for the thinking time puts a limit on that."],
      maker: ["Redeneertokens worden net als uitvoertokens gegenereerd en afgerekend. Een denkbudget begrenst hun aantal. Meer rekenwerk tijdens het antwoorden (test-time compute) geeft op moeilijke taken betere scores, met afnemende winst per extra token.", "Reasoning tokens are generated and billed just like output tokens. A thinking budget limits their number. More computation while answering (test-time compute) gives better scores on hard tasks, with diminishing gains per extra token."]
    }
  ],
  proef: {
    w: "kernNadenken",
    kop: ["Helpt nadenken hier?", "Does thinking help here?"],
    tekst: ["Kies bij elke vraag of eerst nadenken helpt, of dat meteen antwoorden net zo goed is.", "For each question, choose whether thinking first helps, or whether answering at once is just as good."],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Wat doet een denkmodel voordat het antwoordt?", "What does a reasoning model do before it answers?"],
      opts: [
        ["Het schrijft eerst tussenstappen voor zichzelf op", "It first writes down intermediate steps for itself"],
        ["Het zoekt altijd het antwoord op internet op", "It always looks the answer up on the internet"],
        ["Het wacht tot een mens het antwoord nakijkt", "It waits until a person checks the answer"],
        ["Het leert de vraag eerst uit zijn hoofd", "It first learns the question by heart"]
      ],
      a: 0,
      why: ["Die tussenstappen heten een gedachtegang.", "Those intermediate steps are called a chain of thought."]
    },
    {
      q: ["Bij welke vraag helpt eerst nadenken het meest?", "With which question does thinking first help most?"],
      opts: [
        ["Een puzzel met vijf aanwijzingen", "A puzzle with five clues"],
        ["De hoofdstad van Spanje noemen", "Naming the capital of Spain"],
        ["Goedemorgen zeggen in het Frans", "Saying good morning in French"],
        ["Je naam in hoofdletters zetten", "Putting your name in capitals"]
      ],
      a: 0,
      why: ["Nadenken helpt bij vragen met veel stappen.", "Thinking helps with questions with many steps."]
    },
    {
      q: ["Een chatbot denkt lang en klinkt heel zeker. Wat doe je bij een belangrijk antwoord?", "A chatbot thinks long and sounds very sure. What do you do with an important answer?"],
      opts: [
        ["Zelf nakijken, want nadenken maakt het niet vanzelf waar", "Check it yourself, because thinking does not make it true"],
        ["Meteen geloven, want hij heeft lang nagedacht", "Believe it at once, because it thought long"],
        ["De vraag nog tien keer stellen tot hij twijfelt", "Ask the question ten more times until it doubts"],
        ["Niets, want chatbots maken nooit rekenfouten", "Nothing, because chatbots never make calculation mistakes"]
      ],
      a: 0,
      why: ["Feiten die het model niet kent, haalt het niet uit nadenken.", "Facts the model does not know, it does not get from thinking."]
    }
  ],
  kern: [
    ["Een denkmodel schrijft eerst tussenstappen op voordat het antwoordt.", "A reasoning model first writes down intermediate steps before it answers."],
    ["Het leert dat door te oefenen op opgaven die een computer kan nakijken.", "It learns this by practising on problems a computer can check."],
    ["Nadenken helpt bij sommen en puzzels, niet bij feiten die het nooit las.", "Thinking helps with sums and puzzles, not with facts it never read."]
  ]
});
