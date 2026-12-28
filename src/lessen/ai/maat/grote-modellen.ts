import { les } from '../../les.ts';

export default les({
  slug: "ai-maat-grote-modellen",
  titel: ["Zo kiezen makers van taalmodellen", "How makers of language models choose"],
  doel: ["Verdeel een vast rekenbudget over een groter model of meer tekst.", "Divide a fixed computing budget over a bigger model or more text."],
  leer: ["Een groot model train je maar één keer, dus proberen kan niet. Makers trainen eerst kleine modellen en trekken de lijn door. Bij een vast budget moeten het model en de hoeveelheid tekst samen groeien. Wordt het model veel gebruikt, dan kiezen ze het vaak kleiner.", "You train a big model only once, so trying things out is impossible. Makers first train small models and extend the line. With a fixed budget the model and the amount of text must grow together. If the model is used a lot, they often choose it smaller."],
  kaarten: [
    {
      kop: ["Eén kans", "One chance"],
      tekst: ["Bij een klein netwerk probeer je tien bouwplannen op een middag. Bij een groot taalmodel duurt één training weken tot maanden, op duizenden videokaarten. Dan kun je niet zeggen: ach, we doen het nog een keer met een laag meer. De grootte moet vooraf goed zijn. Hoe weet je dat, als er geen formule is en je niet mag proberen? Eén foute keuze kost dan miljoenen.", "With a small network you try ten builds in an afternoon. With a big language model one training takes weeks to months, on thousands of graphics cards. Then you cannot say: oh well, we will do it again with one more layer. The size has to be right beforehand. How do you know that, if there is no formula and you may not try? One wrong choice then costs millions."],
      bouwer: ["Het budget staat meestal als eerste vast: zoveel videokaarten, zoveel weken. Daaruit volgt hoeveel sommen er in totaal kunnen. De vraag is dan hoe je die sommen verdeelt over het model en de tekst.", "The budget is usually fixed first: so many graphics cards, so many weeks. From that follows how many sums can be done in total. The question is then how to divide those sums over the model and the text."],
      maker: ["Rekenwerk C ≈ 6·N·D, met N parameters en D woordstukjes. Bij C = 1,2·10²² kun je N = 10 miljard kiezen met D = 200 miljard, of N = 1 miljard met D = 2 biljoen.", "Compute C ≈ 6·N·D, with N parameters and D word pieces. With C = 1.2·10²² you can choose N = 10 billion with D = 200 billion, or N = 1 billion with D = 2 trillion."]
    },
    {
      kop: ["Kleine modellen voorspellen het grote", "Small models predict the big one"],
      tekst: ["Makers trainen eerst een rij kleine modellen, elk iets groter dan het vorige. Ze schrijven de fout op en zetten de punten in een grafiek. Die punten blijken op een heel nette lijn te liggen. Trek je de lijn door, dan weet je ongeveer hoe goed een model wordt dat honderd keer zo groot is. Zo’n lijn heet een schaalwet. Zo klein proberen is bijna gratis.", "Makers first train a row of small models, each a little bigger than the one before. They write down the error and put the points in a graph. Those points turn out to lie on a very neat line. If you extend the line, you know roughly how good a model will be that is a hundred times as big. Such a line is called a scaling law. Trying that small is nearly free."],
      bouwer: ["De lijn wordt steeds vlakker. Elke keer dat je tien keer zoveel rekenwerk doet, zakt de fout een stukje, maar je hebt voor het volgende stukje weer tien keer zoveel nodig. Daarom worden de laatste verbeteringen zo duur.", "The line gets flatter and flatter. Each time you do ten times as much computing, the error drops a bit, but for the next bit you again need ten times as much. That is why the last improvements become so expensive."],
      maker: ["L(C) ≈ L∞ + a·C^(−β), op logaritmische assen bijna recht als je L∞ eraf haalt. L∞ is wat zelfs een perfect model niet kan voorspellen, want taal is deels toeval.", "L(C) ≈ L∞ + a·C^(−β), almost straight on logarithmic axes once you subtract L∞. L∞ is what even a perfect model cannot predict, because language is partly chance."]
    },
    {
      kop: ["Groter, of meer lezen?", "Bigger, or more reading?"],
      tekst: ["In 2022 deden onderzoekers van DeepMind een grote proef. Ze trainden meer dan vierhonderd modellen en zochten de beste verdeling. De uitkomst verraste veel mensen: de modellen van toen waren te groot voor de tekst die ze lazen. Hun eigen model Chinchilla had 70 miljard parameters, vier keer zo weinig als hun oudere model Gopher. Maar het las ruim vier keer zoveel. En het won.", "In 2022 researchers at DeepMind did a big experiment. They trained more than four hundred models and looked for the best division. The outcome surprised many people: the models of that time were too big for the text they read. Their own model Chinchilla had 70 billion parameters, four times fewer than their older model Gopher. But it read more than four times as much. And it won."],
      bouwer: ["De vuistregel die eruit kwam: verdubbel je het model, verdubbel dan ook de tekst. Dat komt neer op zo’n twintig woordstukjes per parameter. GPT-3 las er 300 miljard bij 175 miljard parameters: nog geen twee per parameter.", "The rule of thumb that came out: if you double the model, double the text too. That comes down to about twenty word pieces per parameter. GPT-3 read 300 billion with 175 billion parameters: not even two per parameter."],
      maker: ["Kaplan e.a. (2020) kwamen uit op vooral grotere modellen, Hoffmann e.a. (2022) op N en D die allebei met ongeveer √C groeien. Met C = 6·N·D en D = 20·N volgt N = √(C/120).", "Kaplan et al. (2020) arrived at mostly bigger models, Hoffmann et al. (2022) at N and D both growing with roughly √C. With C = 6·N·D and D = 20·N it follows that N = √(C/120)."]
    },
    {
      kop: ["Trainen doe je één keer, gebruiken elke dag", "You train once, you use it every day"],
      tekst: ["Er is nog iets dat meetelt. Een populair model beantwoordt elke dag miljoenen vragen. Elk antwoord kost rekenwerk, en een groot model kost per antwoord meer. Daarom kiezen makers vaak een kleiner model en laten ze dat veel langer lezen dan de vuistregel zegt. Het trainen wordt duurder, maar elk antwoord daarna goedkoper. Voor jou betekent dat ook een sneller antwoord.", "There is something else that counts. A popular model answers millions of questions every day. Every answer costs computing work, and a big model costs more per answer. That is why makers often choose a smaller model and let it read much longer than the rule of thumb says. Training gets more expensive, but every answer after that cheaper. For you that also means a faster answer."],
      bouwer: ["Daarom zie je hele families: een klein model voor je telefoon, een middelgroot voor gewone vragen en een groot voor lastig werk. Vaak helpt het grote mee om de kleintjes te leren.", "That is why you see whole families: a small model for your phone, a medium one for ordinary questions and a big one for difficult work. Often the big one helps to teach the small ones."],
      maker: ["Totale kosten ≈ 6·N·D + 2·N·(gelezen en geschreven stukjes tijdens het gebruik). Wordt de tweede term groot, dan schuift het beste N omlaag en D omhoog, voorbij twintig per parameter.", "Total cost ≈ 6·N·D + 2·N·(pieces read and written during use). If the second term becomes large, the best N shifts down and D up, beyond twenty per parameter."]
    },
    {
      kop: ["Wat je niet kunt uitrekenen", "What you cannot calculate"],
      tekst: ["Een schaalwet voorspelt hoe goed het model het volgende woordstukje raadt. Hij zegt niet of het model daarna goed kan rekenen, grappig is of eerlijk antwoordt. Hij zegt ook niets over slechte tekst: van rommel lezen wordt geen enkel model wijs. En de vraag of zo’n training zijn stroom en geld waard is, moeten mensen zelf beantwoorden. Een grafiek kan dat niet.", "A scaling law predicts how well the model guesses the next word piece. It does not say whether the model can then do sums well, is funny or answers honestly. It also says nothing about bad text: reading rubbish makes no model wise. And whether such a training is worth its power and money is a question people have to answer themselves. A graph cannot do that."],
      bouwer: ["Ook bij de allergrootste modellen is de bouw dus geen toverformule. Het blijft: een redelijke keuze maken, klein testen, meten en opnieuw kiezen. Precies wat jij met drie neuronen deed.", "So even with the very biggest models the build is not a magic formula. It remains: make a reasonable choice, test small, measure and choose again. Exactly what you did with three neurons."],
      maker: ["Vaardigheden kunnen in een grafiek plotseling lijken op te duiken terwijl het verlies gelijkmatig daalt. Vaak ligt dat aan de meetlat: alles of niets tellen verbergt langzame vooruitgang. Vergelijk daarom ook maten die geleidelijk oplopen.", "Skills can seem to appear suddenly in a graph while the loss drops evenly. Often that is due to the yardstick: counting all or nothing hides slow progress. So also compare measures that rise gradually."]
    }
  ],
  proef: {
    w: "maatbudget",
    kop: ["Proefje: verdeel het budget", "Try it: divide the budget"],
    tekst: ["Je hebt een vast rekenbudget. Kies hoe groot het model wordt. Hoe groter het model, hoe minder tekst het nog kan lezen.", "You have a fixed computing budget. Choose how big the model gets. The bigger the model, the less text it can still read."],
    opdracht: ["Zoek de grootte waarbij het model ongeveer twintig woordstukjes per parameter leest.", "Find the size at which the model reads about twenty word pieces per parameter."]
  },
  vragen: [
    {
      q: ["Hoe weten makers vooraf ongeveer hoe goed een groot model wordt?", "How do makers know beforehand roughly how good a big model will be?"],
      opts: [
        ["Ze trainen kleine en trekken de lijn door", "They train small ones and extend the line"],
        ["Ze tellen hoeveel mensen het straks gebruiken", "They count how many people will use it later"],
        ["Ze trainen het grote model eerst tien keer", "They train the big model ten times first"],
        ["Ze vragen het aan een model dat al bestaat", "They ask a model that already exists"]
      ],
      a: 0,
      why: ["De fout van steeds grotere modellen volgt een nette lijn. Die geeft een redelijke verwachting.", "The error of ever bigger models follows a neat line. That gives a reasonable expectation."]
    },
    {
      q: ["Waarom won Chinchilla van het grotere Gopher?", "Why did Chinchilla beat the bigger Gopher?"],
      opts: [
        ["Het las veel meer tekst", "It read much more text"],
        ["Het had veel meer lagen en parameters", "It had many more layers and parameters"],
        ["Het kreeg een veel groter rekenbudget", "It got a much bigger computing budget"],
        ["Het werd tijdens het trainen steeds groter", "It kept growing during training"]
      ],
      a: 0,
      why: ["Met ongeveer hetzelfde rekenwerk was een kleiner model met meer tekst beter.", "With about the same computing work a smaller model with more text was better."]
    },
    {
      q: ["Welke twee redenen zijn er om een kleiner model te kiezen?", "Which two reasons are there to choose a smaller model?"],
      opts: [
        ["Elk antwoord kost dan minder", "Every answer then costs less"],
        ["Er blijft budget over voor meer tekst", "Budget is left for more text"],
        ["Kleine modellen hebben geen gewichten", "Small models have no weights"],
        ["Een klein model groeit tijdens het gebruik", "A small model grows while being used"]
      ],
      a: [0, 1],
      why: ["Bij een vast budget kan een kleiner model meer lezen, en het gebruik blijft goedkoper.", "With a fixed budget a smaller model can read more, and using it stays cheaper."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Kleine modellen voorspellen hoe goed een groot wordt.", "Small models predict how good a big one will be."],
    ["Model en tekst moeten samen groeien.", "Model and text must grow together."],
    ["Veel gebruikt? Dan loont een kleiner model.", "Used a lot? Then a smaller model pays off."]
  ]
});
