import { les } from '../../les';

export default les({
  slug: "ai-een-chatbot-die-eerst-nadenkt",
  titel: ["Een chatbot die eerst nadenkt", "A chatbot that thinks first"],
  doel: ["Ontdek waarom sommige chatbots eerst even nadenken, en wanneer dat helpt.", "Discover why some chatbots think for a while first, and when that helps."],
  leer: ["Sommige chatbots schrijven eerst voor zichzelf op hoe ze een vraag aanpakken, en geven daarna pas antwoord. Zo’n chatbot heet een denkmodel. Bij sommen, puzzels en plannen helpt dat veel. Bij een simpele vraag niet, en nadenken maakt een antwoord ook niet vanzelf waar.", "Some chatbots first write down for themselves how they tackle a question, and only then answer. Such a chatbot is called a reasoning model. With sums, puzzles and plans that helps a lot. With a simple question it does not, and thinking does not automatically make an answer true."],
  kaarten: [
    {
      kop: ["Eerst denken, dan praten", "First think, then talk"],
      tekst: ["Sommige chatbots laten even zien dat ze nadenken voordat ze antwoorden. Ze schrijven dan eerst voor zichzelf op hoe ze de vraag aanpakken, net als jij op een kladblaadje, en geven daarna pas het antwoord. Zo’n chatbot heet een denkmodel.", "Some chatbots show for a moment that they are thinking before they answer. They first write down for themselves how they tackle the question, just like you on a piece of scrap paper, and only then give the answer. Such a chatbot is called a reasoning model."],
      bouwer: ["Een denkmodel schrijft eerst een gedachtegang: tussenstappen die in het contextvenster komen. Pas daarna schrijft het het antwoord dat jij te zien krijgt. Vaak zie je van het denken alleen een korte samenvatting.", "A reasoning model first writes a chain of thought: intermediate steps that go into the context window. Only after that does it write the answer you get to see. Often you only see a short summary of the thinking."],
      maker: ["De gedachtegang bestaat uit gewone tokens tussen een begin- en een eindteken. Hoeveel het model mag denken, stel je bij sommige aanbieders in met een denkbudget: het hoogste aantal tokens voor het denkwerk.", "The chain of thought consists of ordinary tokens between a start and an end token. How much the model may think, you set with some providers with a thinking budget: the highest number of tokens for the thinking."]
    },
    {
      kop: ["Waarom opschrijven helpt", "Why writing it down helps"],
      tekst: ["Een chatbot maakt zijn antwoord woord voor woord, en rekent voor elk woord ongeveer even lang. Een lastige som past niet in één keer. Door tussenstappen op te schrijven, doet hij de som in kleine stukjes en kan hij elk stukje teruglezen.", "A chatbot makes its answer word by word, and computes about equally long for every word. A hard sum does not fit in one go. By writing down intermediate steps, it does the sum in small pieces and can read back every piece."],
      bouwer: ["Elke tussenstap geeft extra rekenwerk én een plek om tussenuitkomsten te bewaren. Daardoor gaan sommen, puzzels en code veel beter dan wanneer het antwoord meteen moet komen.", "Every intermediate step gives extra computation and a place to keep intermediate results. That is why sums, puzzles and code go much better than when the answer has to come at once."],
      maker: ["Per token gaat de tekst één keer door alle lagen van het model. Meer tokens betekent meer rekenstappen na elkaar, en het kladblok in het venster werkt als werkgeheugen dat het model kan teruglezen.", "Per token the text goes once through all layers of the model. More tokens means more computation steps in a row, and the scratchpad in the window works as working memory the model can read back."]
    },
    {
      kop: ["Hoe het leert nadenken", "How it learns to think"],
      tekst: ["Een denkmodel oefent op heel veel sommen en puzzels waarvan de computer zelf kan nakijken of het antwoord klopt. Is het goed, dan krijgt het een beloning. Zo leert het vanzelf langer na te denken en zichzelf te controleren.", "A reasoning model practises on a great many sums and puzzles where the computer can check by itself whether the answer is right. If it is right, it gets a reward. That way it learns by itself to think longer and to check itself."],
      bouwer: ["Dat is versterkend leren met een beloning die je kunt nakijken. Niemand doet voor hoe het moet denken; alleen het eindantwoord telt. Woorden als ‘wacht, dat klopt niet’ ontstaan vanzelf, omdat ze helpen.", "That is reinforcement learning with a reward you can check. Nobody shows how it should think; only the final answer counts. Words like ‘wait, that is not right’ arise by themselves, because they help."],
      maker: ["Per opgave maakt het model meerdere pogingen. Pogingen die beter scoren dan het gemiddelde worden waarschijnlijker gemaakt. Het werkt alleen als het startmodel al een sterk taalmodel is, anders zitten er geen goede pogingen tussen.", "Per problem the model makes several attempts. Attempts that score better than the average are made more likely. It only works when the starting model is already a strong language model, otherwise there are no good attempts among them."]
    },
    {
      kop: ["Langer wachten, beter antwoord", "Waiting longer, better answer"],
      tekst: ["Bij een moeilijke vraag kan een denkmodel tientallen seconden nadenken. Dat geeft vaak een beter antwoord, maar het kost meer tijd en meer stroom. Bij een simpele vraag heb je daar niets aan: dan is een snel antwoord beter.", "With a hard question a reasoning model can think for tens of seconds. That often gives a better answer, but it costs more time and more power. With a simple question that does not help you: then a quick answer is better."],
      bouwer: ["Ook de gedachten tellen als tokens, dus je betaalt ervoor. Kies voor korte vragen een snel model en bewaar lang nadenken voor vragen met veel stappen.", "The thoughts count as tokens too, so you pay for them. Choose a fast model for short questions and save long thinking for questions with many steps."],
      maker: ["De score op moeilijke opgaven stijgt ongeveer bij elke verdubbeling van de denktijd, tot een punt waarna extra denken weinig oplevert of zelfs schaadt, doordat het model zichzelf van een goed antwoord af praat.", "The score on hard problems rises roughly with every doubling of the thinking time, up to a point after which extra thinking yields little or even harms, because the model talks itself out of a good answer."]
    },
    {
      kop: ["Nadenken is geen weten", "Thinking is not knowing"],
      tekst: ["Een chatbot die lang nadenkt, klinkt overtuigend. Maar feiten die hij nooit las, kent hij nog steeds niet. En zijn gedachten zeggen niet altijd eerlijk waarom hij iets antwoordt. Kijk belangrijke antwoorden dus zelf na.", "A chatbot that thinks long sounds convincing. But facts it never read, it still does not know. And its thoughts do not always say honestly why it answers something. So check important answers yourself."],
      bouwer: ["De gedachtegang is niet altijd de echte reden voor het antwoord. Een lange redenering op een verkeerd feit blijft fout, hoe netjes ze ook klinkt.", "The chain of thought is not always the real reason for the answer. A long line of reasoning on a wrong fact stays wrong, however tidy it sounds."],
      maker: ["Onderzoek laat zien dat modellen een gebruikte hint vaak niet noemen in hun gedachtegang. Meelezen helpt om fouten te vinden, maar bewijst niets over de juistheid van het antwoord.", "Research shows that models often do not mention a hint they used in their chain of thought. Reading along helps to find mistakes, but proves nothing about whether the answer is correct."]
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
