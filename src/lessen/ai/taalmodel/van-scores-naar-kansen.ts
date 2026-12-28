import { les } from '../../les.ts';

export default les({
  slug: "ai-van-scores-naar-kansen",
  titel: ["Van scores naar kansen", "From scores to chances"],
  doel: ["Reken zelf uit hoe een taalmodel van scores voor elk woord naar kansen gaat die samen 100 procent zijn.", "Work out yourself how a language model goes from scores for each word to chances that add up to 100 percent."],
  leer: ["Aan het eind geeft een taalmodel elk mogelijk stukje een score. Die scores worden kansen, en samen zijn de kansen altijd 100 procent.", "At the end a language model gives every possible piece a score. Those scores become chances, and together the chances always make 100 percent."],
  kaarten: [
    {
      kop: ["Aan het eind: een score per stukje", "At the end: a score per piece"],
      tekst: ["Na al het rekenen geeft een taalmodel een score aan elk stukje dat het kent. Bij Morgen schijnt de … krijgt zon misschien 5, maan 2 en lamp 1. Alle andere stukjes krijgen ook een score, maar die is heel laag. Een hoge score betekent: dit past goed. Maar een score is nog geen kans. Je kunt er ook nog niet mee loten, want samen zijn ze niet precies honderd procent. Daarvoor is nog één rekenstapje nodig.", "After all the calculating, a language model gives a score to every piece it knows. For Tomorrow the … will shine, sun might get 5, moon 2 and lamp 1. All other pieces also get a score, but a very low one. A high score means: this fits well. But a score is not yet a chance. You cannot draw lots with them yet either, because together they are not exactly a hundred per cent. That takes one more small step."],
      bouwer: ["De laatste laag van een taalmodel geeft voor elk token in de woordenschat één getal. Die getallen heten scores of logits. Bij 100.000 tokens zijn dat 100.000 scores, voor elk volgend stukje opnieuw.", "The last layer of a language model gives one number for every token in the vocabulary. Those numbers are called scores or logits. With 100,000 tokens that is 100,000 scores, again for every next piece."],
      maker: ["De logits z = W·h + b komen uit een lineaire laag op de laatste verborgen toestand h. Logits kunnen negatief zijn en hebben geen vaste som. Alleen de verschillen tussen logits doen ertoe voor de uiteindelijke kansen.", "The logits z = W·h + b come from a linear layer on the last hidden state h. Logits can be negative and have no fixed sum. Only the differences between logits matter for the final chances."]
    },
    {
      kop: ["Delen door het totaal", "Dividing by the total"],
      tekst: ["De makkelijkste manier om van scores kansen te maken: tel alle scores op en deel elke score door dat totaal. 5 + 2 + 1 = 8. Zon wordt 5 / 8 = 0,625, dat is 62,5 procent. Maan wordt 2 / 8 = 25 procent, lamp 1 / 8 = 12,5 procent. Samen precies 100 procent. Zo verdeel je ook een taart naar wie hoeveel betaalde. Er is wel een probleem: een echte score kan ook onder nul liggen, en een kans van min tien procent bestaat niet.", "The easiest way to turn scores into chances: add up all scores and divide each score by that total. 5 + 2 + 1 = 8. Sun becomes 5 / 8 = 0.625, which is 62.5 percent. Moon becomes 2 / 8 = 25 percent, lamp 1 / 8 = 12.5 percent. Together exactly 100 percent. That is also how you share a cake according to who paid what. There is one problem: a real score can be below zero, and a chance of minus ten per cent does not exist."],
      bouwer: ["Getallen zo schalen dat ze samen precies 1 zijn heet normaliseren. Als regel: kans = score ÷ som van alle scores. Met scores 5, 2 en −1 gaat het mis: de som is 6, en de laatste kans wordt −1 ÷ 6. Daarom maakt een echt model elke score eerst positief.", "Scaling numbers so that together they are exactly 1 is called normalising. As a rule: chance = score ÷ sum of all scores. With scores 5, 2 and −1 it goes wrong: the sum is 6, and the last chance becomes −1 ÷ 6. That is why a real model first makes every score positive."],
      maker: ["pᵢ = zᵢ / (som van alle z) werkt alleen als alle scores positief zijn. Daarom gebruikt een echt model eerst e^z, dat is altijd positief. Dat is de softmax: pᵢ = e^zᵢ gedeeld door de som van alle e^z.", "pᵢ = zᵢ / (sum of all z) only works when all scores are positive. That is why a real model first takes e^z, which is always positive. That is the softmax: pᵢ = e^zᵢ divided by the sum of all e^z."]
    },
    {
      kop: ["Een groter verschil telt extra", "A bigger gap counts extra"],
      tekst: ["Echte taalmodellen doen nog één stap ervoor. Ze maken het verschil tussen scores eerst groter: een score die 1 hoger is, wordt ongeveer 2,7 keer zo zwaar. Bij zon 5 en maan 2 scheelt het 3 punten. Dan wordt zon ongeveer 20 keer zo waarschijnlijk als maan, in plaats van 2,5 keer. Zo zijn de beste woorden veel duidelijker de beste. Die stap heet softmax.", "Real language models do one more step first. They make the gap between scores bigger: a score that is 1 higher becomes about 2.7 times as heavy. With sun 5 and moon 2 the gap is 3 points. Then sun becomes about 20 times as likely as moon, instead of 2.5 times. That way the best words are much more clearly the best. That step is called softmax."],
      bouwer: ["Die rekenregel heet softmax. Hij neemt van elke score een macht van het getal e (ongeveer 2,718) en deelt dan door het totaal. Daardoor werken ook negatieve scores, en tellen grote verschillen zwaarder.", "That rule is called softmax. It takes a power of the number e (about 2.718) of each score and then divides by the total. That way negative scores work too, and big gaps count more."],
      maker: ["e tot de macht 3 is ongeveer 20,1. Softmax is invariant voor een constante: z + c geeft dezelfde p. Daarom trekt een implementatie eerst het maximum af, zodat e^z niet te groot wordt voor de computer (numerieke stabiliteit).", "e to the power 3 is about 20.1. Softmax is invariant to a constant: z + c gives the same p. That is why an implementation first subtracts the maximum, so that e^z does not get too big for the computer (numerical stability)."]
    },
    {
      kop: ["Kiezen uit de kansen", "Choosing from the chances"],
      tekst: ["Met de kansen kiest het model één stukje. Het kan altijd het stukje met de grootste kans nemen. Het kan ook loten, alsof je een dobbelsteen gooit waarvan zon de meeste kanten heeft. Dan komt er meestal zon uit, maar soms maan. In de les over temperatuur zie je hoe je die keuze vaster of losser maakt. Bij allebei krijg je een zin die loopt; alleen verrast de tweede je vaker.", "With the chances the model picks one piece. It can always take the piece with the biggest chance. It can also draw lots, as if you throw a die where sun has the most sides. Then sun comes out most of the time, but sometimes moon. In the lesson about temperature you will see how to make that choice tighter or looser. Both give you a sentence that flows; only the second surprises you more often."],
      bouwer: ["Altijd de grootste kans kiezen heet greedy kiezen. Loten volgens de kansen heet bemonsteren (sampling). Met bemonsteren geeft dezelfde vraag niet steeds hetzelfde antwoord.", "Always picking the biggest chance is called greedy picking. Drawing lots by the chances is called sampling. With sampling the same question does not always give the same answer."],
      maker: ["Naast temperatuur gebruikt men vaak top-k (alleen de k beste tokens) of top-p (de kleinste groep tokens met samen minstens kans p). Zo voorkom je dat een heel onwaarschijnlijk token ooit gekozen wordt.", "Besides temperature people often use top-k (only the k best tokens) or top-p (the smallest group of tokens with together at least probability p). That way a very unlikely token is never chosen."]
    },
    {
      kop: ["Een kans is geen waarheid", "A chance is not the truth"],
      tekst: ["Zon kreeg 62,5 procent omdat het in de teksten van het model vaak na Morgen schijnt de staat. Dat zegt niets over het weer van morgen. Een hoge kans betekent: dit woord past goed in de zin. Het betekent niet: dit klopt. Daarom moet je een antwoord van een chatbot altijd zelf controleren als het ertoe doet. Het regent er dus niet minder om.", "Sun got 62.5 percent because in the model’s texts it often comes after Tomorrow the … will shine. That says nothing about tomorrow’s weather. A high chance means: this word fits well in the sentence. It does not mean: this is true. That is why you always have to check a chatbot’s answer yourself when it matters. It does not rain any less because of it."],
      bouwer: ["De kansen meten hoe waarschijnlijk een tekst is volgens de trainingsdata, niet of iets waar is. Een model kan heel zeker klinken en toch fout zijn. Dat heet verzinnen (hallucineren).", "The chances measure how likely a text is according to the training data, not whether something is true. A model can sound very sure and still be wrong. That is called making things up (hallucinating)."],
      maker: ["Een taalmodel modelleert P(tekst). Of het model goed gekalibreerd is (een kans van 70 procent ook 70 procent van de keren klopt), moet je meten. Na bijleren met menselijke voorkeuren zijn modellen vaak minder goed gekalibreerd dan daarvoor.", "A language model models P(text). Whether the model is well calibrated (a chance of 70 percent is also right 70 percent of the time) has to be measured. After tuning with human preferences models are often less well calibrated than before."]
    },
    {
      kop: ["Reken mee: de echte manier", "Work it out: the real way"],
      tekst: ["Elk punt extra maakt een score ongeveer 2,7 keer zo zwaar. Zon heeft 5 punten: 2,7 vijf keer met zichzelf vermenigvuldigd is ongeveer 148. Maan met 2 punten wordt ongeveer 7, lamp met 1 punt ongeveer 3. Samen 158. Zon is dan 148 / 158, ongeveer 94 procent. Maan 4 en lamp 2 procent. Vergelijk dat met de 62,5 procent van daarnet: dezelfde scores, maar nu is er een duidelijke winnaar. Onder nul gaat ook goed, want de uitkomst blijft altijd groter dan 0.", "Every extra point makes a score about 2.7 times as heavy. Sun has 5 points: 2.7 multiplied by itself five times is about 148. Moon with 2 points becomes about 7, lamp with 1 point about 3. Together 158. Sun is then 148 / 158, about 94 per cent. Moon 4 and lamp 2 per cent. Compare that with the 62.5 per cent from before: the same scores, but now there is a clear winner. Below zero works too, because the result always stays above 0."],
      bouwer: ["Dat getal 2,7 is het getal e uit de wiskunde. De kans van een stukje is e tot de macht zijn score, gedeeld door de som van al die machten. Vergelijk: met gewoon delen kreeg zon maar 62,5 procent.", "That number 2.7 is the number e from maths. The probability of a piece is e to the power of its score, divided by the sum of all those powers. Compare: with plain dividing sun got only 62.5 per cent."],
      maker: ["Softmax: pᵢ = e^zᵢ / Σₖ e^zₖ. Voor z = (5, 2, 1) geeft dat (0,936; 0,047; 0,017). Omdat alleen verschillen tellen, trek je in de computer eerst de hoogste score af, zodat er geen enorme getallen ontstaan.", "Softmax: pᵢ = e^zᵢ / Σₖ e^zₖ. For z = (5, 2, 1) that gives (0.936; 0.047; 0.017). Because only differences matter, the computer first subtracts the highest score, so no enormous numbers appear."]
    },
    {
      kop: ["Hoe het model leert van kansen", "How the model learns from probabilities"],
      tekst: ["Tijdens het trainen weet het model welk woord echt kwam. Gaf het zon 94 procent en kwam er zon, dan was het bijna goed en verandert er weinig. Gaf het zon maar 2 procent, dan was het erg verrast, en schuiven de gewichten flink. Hoe kleiner de kans op het goede woord, hoe groter de duw. Het is net als bij jou: van iets wat je al wist leer je weinig, van een verrassing onthoud je het meest.", "During training the model knows which word really came. If it gave sun 94 per cent and sun came, it was almost right and little changes. If it gave sun only 2 per cent, it was very surprised, and the weights shift a lot. The smaller the probability of the right word, the bigger the push. It is just like you: you learn little from what you already knew, and remember most from a surprise."],
      bouwer: ["Die verrassing is een getal: het verlies (loss). Het is de min-logaritme van de kans op het goede woord. Bij 94 procent is dat ongeveer 0,06, bij 50 procent 0,69 en bij 2 procent 3,9. Trainen betekent dat getal gemiddeld over alle woorden zo laag mogelijk maken.", "That surprise is a number: the loss. It is the negative logarithm of the chance of the right word. At 94 per cent it is about 0.06, at 50 per cent 0.69 and at 2 per cent 3.9. Training means making that number as low as possible, averaged over all words."],
      maker: ["De foutmaat is de kruisentropie −log p(juist token). Voor p = 0,94 is dat 0,06, voor p = 0,02 is dat 3,9. De helling naar de scores is p − 1 voor het juiste token en p voor alle andere: een eenvoudige regel voor het terugrekenen.", "The error measure is the cross-entropy −log p(correct token). For p = 0.94 that is 0.06, for p = 0.02 it is 3.9. The slope towards the scores is p − 1 for the correct token and p for all others: a simple rule for backpropagation."]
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
