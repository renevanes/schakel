import { les } from '../../les';

export default les({
  slug: "ai-van-scores-naar-kansen",
  titel: ["Van scores naar kansen", "From scores to chances"],
  doel: ["Reken zelf uit hoe een taalmodel van scores voor elk woord naar kansen gaat die samen 100 procent zijn.", "Work out yourself how a language model goes from scores for each word to chances that add up to 100 percent."],
  leer: ["Aan het eind geeft een taalmodel elk mogelijk stukje een score. Die scores worden kansen, en samen zijn de kansen altijd 100 procent.", "At the end a language model gives every possible piece a score. Those scores become chances, and together the chances always make 100 percent."],
  kaarten: [
    {
      kop: ["Aan het eind: een score per stukje", "At the end: a score per piece"],
      tekst: ["Na al het rekenen geeft een taalmodel een score aan elk stukje dat het kent. Bij Morgen schijnt de … krijgt zon misschien 5, maan 2 en lamp 1. Alle andere stukjes krijgen ook een score, maar die is heel laag. Een hoge score betekent: dit past goed. Maar een score is nog geen kans.", "After all the calculating, a language model gives a score to every piece it knows. For Tomorrow the … will shine, sun might get 5, moon 2 and lamp 1. All other pieces also get a score, but a very low one. A high score means: this fits well. But a score is not yet a chance."],
      bouwer: ["De laatste laag van een taalmodel geeft voor elk token in de woordenschat één getal. Die getallen heten scores of logits. Bij 100.000 tokens zijn dat 100.000 scores, voor elk volgend stukje opnieuw.", "The last layer of a language model gives one number for every token in the vocabulary. Those numbers are called scores or logits. With 100,000 tokens that is 100,000 scores, again for every next piece."],
      maker: ["De logits z = W·h + b komen uit een lineaire laag op de laatste verborgen toestand h. Logits kunnen negatief zijn en hebben geen vaste som. Alleen de verschillen tussen logits doen ertoe voor de uiteindelijke kansen.", "The logits z = W·h + b come from a linear layer on the last hidden state h. Logits can be negative and have no fixed sum. Only the differences between logits matter for the final chances."]
    },
    {
      kop: ["Delen door het totaal", "Dividing by the total"],
      tekst: ["De makkelijkste manier om van scores kansen te maken: tel alle scores op en deel elke score door dat totaal. 5 + 2 + 1 = 8. Zon wordt 5 / 8 = 0,625, dat is 62,5 procent. Maan wordt 2 / 8 = 25 procent, lamp 1 / 8 = 12,5 procent. Samen precies 100 procent.", "The easiest way to turn scores into chances: add up all scores and divide each score by that total. 5 + 2 + 1 = 8. Sun becomes 5 / 8 = 0.625, which is 62.5 percent. Moon becomes 2 / 8 = 25 percent, lamp 1 / 8 = 12.5 percent. Together exactly 100 percent."],
      bouwer: ["Kans = score / som van alle scores. Na het delen zijn alle kansen samen 1, dus 100 procent. Dit heet normaliseren: getallen zo schalen dat ze samen precies 1 zijn.", "Chance = score / sum of all scores. After dividing, all chances together are 1, so 100 percent. This is called normalising: scaling numbers so that together they are exactly 1."],
      maker: ["pᵢ = zᵢ / (som van alle z) werkt alleen als alle scores positief zijn. Daarom gebruikt een echt model eerst e^z, dat is altijd positief. Dat is de softmax: pᵢ = e^zᵢ gedeeld door de som van alle e^z.", "pᵢ = zᵢ / (sum of all z) only works when all scores are positive. That is why a real model first takes e^z, which is always positive. That is the softmax: pᵢ = e^zᵢ divided by the sum of all e^z."]
    },
    {
      kop: ["Een groter verschil telt extra", "A bigger gap counts extra"],
      tekst: ["Echte taalmodellen doen nog één stap ervoor. Ze maken het verschil tussen scores eerst groter: een score die 1 hoger is, wordt ongeveer 2,7 keer zo zwaar. Bij zon 5 en maan 2 scheelt het 3 punten. Dan wordt zon ongeveer 20 keer zo waarschijnlijk als maan, in plaats van 2,5 keer. Zo zijn de beste woorden veel duidelijker de beste.", "Real language models do one more step first. They make the gap between scores bigger: a score that is 1 higher becomes about 2.7 times as heavy. With sun 5 and moon 2 the gap is 3 points. Then sun becomes about 20 times as likely as moon, instead of 2.5 times. That way the best words are much more clearly the best."],
      bouwer: ["Die rekenregel heet softmax. Hij neemt van elke score een macht van het getal e (ongeveer 2,718) en deelt dan door het totaal. Daardoor werken ook negatieve scores, en tellen grote verschillen zwaarder.", "That rule is called softmax. It takes a power of the number e (about 2.718) of each score and then divides by the total. That way negative scores work too, and big gaps count more."],
      maker: ["e tot de macht 3 is ongeveer 20,1. Softmax is invariant voor een constante: z + c geeft dezelfde p. Daarom trekt een implementatie eerst het maximum af, zodat e^z niet te groot wordt voor de computer (numerieke stabiliteit).", "e to the power 3 is about 20.1. Softmax is invariant to a constant: z + c gives the same p. That is why an implementation first subtracts the maximum, so that e^z does not get too big for the computer (numerical stability)."]
    },
    {
      kop: ["Kiezen uit de kansen", "Choosing from the chances"],
      tekst: ["Met de kansen kiest het model één stukje. Het kan altijd het stukje met de grootste kans nemen. Het kan ook loten, alsof je een dobbelsteen gooit waarvan zon de meeste kanten heeft. Dan komt er meestal zon uit, maar soms maan. In de les over temperatuur zie je hoe je die keuze vaster of losser maakt.", "With the chances the model picks one piece. It can always take the piece with the biggest chance. It can also draw lots, as if you throw a die where sun has the most sides. Then sun comes out most of the time, but sometimes moon. In the lesson about temperature you will see how to make that choice tighter or looser."],
      bouwer: ["Altijd de grootste kans kiezen heet greedy kiezen. Loten volgens de kansen heet bemonsteren (sampling). Met bemonsteren geeft dezelfde vraag niet steeds hetzelfde antwoord.", "Always picking the biggest chance is called greedy picking. Drawing lots by the chances is called sampling. With sampling the same question does not always give the same answer."],
      maker: ["Naast temperatuur gebruikt men vaak top-k (alleen de k beste tokens) of top-p (de kleinste groep tokens met samen minstens kans p). Zo voorkom je dat een heel onwaarschijnlijk token ooit gekozen wordt.", "Besides temperature people often use top-k (only the k best tokens) or top-p (the smallest group of tokens with together at least probability p). That way a very unlikely token is never chosen."]
    },
    {
      kop: ["Een kans is geen waarheid", "A chance is not the truth"],
      tekst: ["Zon kreeg 62,5 procent omdat het in de teksten van het model vaak na Morgen schijnt de staat. Dat zegt niets over het weer van morgen. Een hoge kans betekent: dit woord past goed in de zin. Het betekent niet: dit klopt. Daarom moet je een antwoord van een chatbot altijd zelf controleren als het ertoe doet.", "Sun got 62.5 percent because in the model’s texts it often comes after Tomorrow the … will shine. That says nothing about tomorrow’s weather. A high chance means: this word fits well in the sentence. It does not mean: this is true. That is why you always have to check a chatbot’s answer yourself when it matters."],
      bouwer: ["De kansen meten hoe waarschijnlijk een tekst is volgens de trainingsdata, niet of iets waar is. Een model kan heel zeker klinken en toch fout zijn. Dat heet verzinnen (hallucineren).", "The chances measure how likely a text is according to the training data, not whether something is true. A model can sound very sure and still be wrong. That is called making things up (hallucinating)."],
      maker: ["Een taalmodel modelleert P(tekst). Of het model goed gekalibreerd is (een kans van 70 procent ook 70 procent van de keren klopt), moet je meten. Na bijleren met menselijke voorkeuren zijn modellen vaak minder goed gekalibreerd dan daarvoor.", "A language model models P(text). Whether the model is well calibrated (a chance of 70 percent is also right 70 percent of the time) has to be measured. After tuning with human preferences models are often less well calibrated than before."]
    }
  ],
  proef: {
    w: "kansen",
    kop: ["Proefje: maak van scores kansen", "Try it: turn scores into chances"],
    tekst: ["Verander de score van elk woord. Je ziet het totaal en elke kans uitgerekend: score gedeeld door totaal.", "Change the score of each word. You see the total and every chance worked out: score divided by total."],
    opdracht: ["Maak de kans op zon precies 50 procent.", "Make the chance of sun exactly 50 percent."]
  },
  vragen: [
    {
      q: ["Scores: zon 6, maan 3, lamp 3. Hoe groot is de kans op zon als je deelt door het totaal?", "Scores: sun 6, moon 3, lamp 3. What is the chance of sun if you divide by the total?"],
      opts: [
        ["50 procent", "50 percent"],
        ["6 procent", "6 percent"],
        ["33 procent", "33 percent"],
        ["60 procent", "60 percent"]
      ],
      a: 0,
      why: ["Totaal 12. 6 / 12 = 0,5, dat is 50 procent.", "Total 12. 6 / 12 = 0.5, which is 50 percent."]
    },
    {
      q: ["Wat is altijd waar voor de kansen van alle stukjes samen?", "What is always true for the chances of all pieces together?"],
      opts: [
        ["Ze zijn samen 100 procent", "Together they make 100 percent"],
        ["Ze zijn allemaal even groot", "They are all equally big"],
        ["De grootste is altijd 50 procent", "The biggest is always 50 percent"],
        ["Ze zijn samen gelijk aan het aantal woorden", "Together they equal the number of words"]
      ],
      a: 0,
      why: ["Daarom deel je door het totaal: dan tellen ze precies op tot 1.", "That is why you divide by the total: then they add up to exactly 1."]
    },
    {
      q: ["Waarom maakt een echt model de verschillen tussen scores eerst groter?", "Why does a real model first make the gaps between scores bigger?"],
      opts: [
        ["Zo zijn de beste woorden duidelijker de beste", "That way the best words are more clearly the best"],
        ["Om sneller te kunnen rekenen", "To calculate faster"],
        ["Zodat elk woord evenveel kans krijgt", "So that every word gets the same chance"],
        ["Omdat scores anders boven 100 komen", "Because otherwise scores go above 100"]
      ],
      a: 0,
      why: ["Een score die 1 hoger is, wordt ongeveer 2,7 keer zo zwaar.", "A score that is 1 higher becomes about 2.7 times as heavy."]
    },
    {
      q: ["Een woord krijgt een kans van 90 procent. Wat weet je?", "A word gets a chance of 90 percent. What do you know?"],
      opts: [
        ["Dat het goed in de zin past, niet dat het klopt", "That it fits the sentence well, not that it is true"],
        ["Dat het zeker waar is", "That it is certainly true"],
        ["Dat het model het opgezocht heeft", "That the model looked it up"],
        ["Dat 90 procent van de mensen het zo zegt", "That 90 percent of people say it like that"]
      ],
      a: 0,
      why: ["De kans komt uit teksten, niet uit een controle van de feiten.", "The chance comes from texts, not from checking the facts."]
    }
  ],
  kern: [
    ["Aan het eind geeft een taalmodel elk mogelijk stukje een score.", "At the end a language model gives every possible piece a score."],
    ["Die scores worden kansen, en samen zijn de kansen altijd 100 procent.", "Those scores become probabilities, and together they always add up to 100 percent."],
    ["Een kans zegt hoe vaak iets in de teksten voorkwam, niet of het waar is.", "A probability says how often something appeared in the texts, not whether it is true."]
  ]
});
