import { les } from '../../les.ts';

export default les({
  slug: "ai-groei-een-kans",
  titel: ["Appel of citroen, met een kans", "Apple or lemon, with a probability"],
  doel: ["Train een model dat kiest tussen twee soorten en erbij zegt hoe zeker het is.", "Train a model that chooses between two kinds and says how sure it is."],
  leer: ["Een model dat kiest, rekent eerst een score uit en maakt daar een kans van. Vlak bij de grens tussen de soorten is de kans ongeveer half om half. De fout telt zwaar als het model heel zeker is en toch verkeerd zit.", "A model that chooses first works out a score and turns it into a probability. Near the border between the kinds the probability is about half and half. The error counts heavily if the model is very sure and still wrong."],
  kaarten: [
    {
      kop: ["Twee dingen meten", "Measuring two things"],
      tekst: ["Je hebt zestien vruchten, acht appels en acht citroenen. Van elke vrucht meet je twee dingen. Hoe langwerpig is hij? Een ronde appel is 1, een citroen is vaak 1,3 keer zo lang als breed. En hoe geel is hij, van 0 tot 10? Eén ding is niet genoeg, want er bestaan ook gele appels. Samen lukt het wel. Twee zwakke aanwijzingen die elkaar aanvullen, zijn vaak meer waard dan één sterke.", "You have sixteen fruits, eight apples and eight lemons. Of each fruit you measure two things. How elongated is it? A round apple is 1, a lemon is often 1.3 times as long as it is wide. And how yellow is it, from 0 to 10? One thing is not enough, because yellow apples exist too. Together it works. Two weak clues that complement each other are often worth more than one strong one."],
      bouwer: ["Zet je de vruchten in een vlak, met langwerpig naar rechts en geel omhoog, dan komen de appels linksonder en de citroenen rechtsboven. Het model hoeft alleen de grens ertussen te vinden.", "If you put the fruits in a plane, with elongated to the right and yellow upwards, the apples end up bottom left and the lemons top right. The model only has to find the border in between."],
      maker: ["De kenmerken krijgen eerst dezelfde schaal: x₁ = (lengte/breedte − 1,2)/0,3 en x₂ = (geel − 5)/5. Zonder die stap loopt geel van 0 tot 10 en langwerpig van 0,9 tot 1,5, en dan leert het ene gewicht veel sneller dan het andere.", "The features first get the same scale: x₁ = (length/width − 1.2)/0.3 and x₂ = (yellow − 5)/5. Without that step yellow runs from 0 to 10 and elongated from 0.9 to 1.5, and then one weight learns much faster than the other."]
    },
    {
      kop: ["Van score naar kans", "From score to probability"],
      tekst: ["Net als bij de fietstocht krijgt elk ding een getal, en het model telt alles op. Dat geeft een score. Een score van 0 betekent: ik weet het niet. Ver boven nul is citroen, ver onder nul is appel. Daarna maakt een vaste rekenregel van de score een kans tussen 0 en 100 procent. Zo zegt het model ook hoe zeker het is. Dat is eerlijker dan alleen een naam roepen.", "Just as with the bike ride each thing gets a number, and the model adds everything up. That gives a score. A score of 0 means: I do not know. Far above zero is lemon, far below zero is apple. Then a fixed rule turns the score into a probability between 0 and 100 percent. That way the model also says how sure it is. That is more honest than just calling out a name."],
      bouwer: ["Na honderd stappen is de regel: 5,14 × langwerpig + 2,84 × geel − 0,28, met beide op een schaal van ongeveer −1 tot 1. Een vrucht van 1,3 en geel 8 krijgt score 3,14, en dat is 96 procent citroen.", "After a hundred steps the rule is: 5.14 × elongated + 2.84 × yellow − 0.28, with both on a scale of about −1 to 1. A fruit of 1.3 and yellow 8 gets score 3.14, and that is 96 percent lemon."],
      maker: ["De regel is de sigmoïde: p = 1/(1 + e⁻ˢ). Bij s = 0 is p = 0,5, bij s = 2 is p = 0,88 en bij s = −2 is p = 0,12. Dit model heet logistische regressie. Voor meer dan twee soorten gebruik je softmax, dezelfde gedachte met een score per soort.", "The rule is the sigmoid: p = 1/(1 + e⁻ˢ). At s = 0, p = 0.5, at s = 2, p = 0.88 and at s = −2, p = 0.12. This model is called logistic regression. For more than two kinds you use softmax, the same idea with a score per kind."]
    },
    {
      kop: ["Zeker en toch fout", "Sure and still wrong"],
      tekst: ["Hoe meet je de fout bij een kans? Je kijkt hoeveel procent het model aan het goede antwoord gaf. Was het 90 procent, dan is de fout klein. Was het 50 procent, dan is hij groter. En gaf het de goede soort maar 1 procent, dan is de fout enorm. Zo leert een model om alleen zeker te doen als het daar reden voor heeft. Bluffen wordt zo flink afgestraft.", "How do you measure the error with a probability? You look at how many percent the model gave to the right answer. If it was 90 percent, the error is small. If it was 50 percent, it is bigger. And if it gave the right kind only 1 percent, the error is huge. That way a model learns to act sure only when it has reason to. That way bluffing is punished hard."],
      bouwer: ["Met getallen: 90 procent geeft fout 0,11, 50 procent geeft 0,69 en 1 procent geeft 4,6. Voor het trainen geeft het model alles 50 procent, dus de fout begint op 0,69. Na honderd stappen is hij 0,11.", "In numbers: 90 percent gives error 0.11, 50 percent gives 0.69 and 1 percent gives 4.6. Before training the model gives everything 50 percent, so the error starts at 0.69. After a hundred steps it is 0.11."],
      maker: ["Dit is het logverlies (cross-entropy): L = −ln(p van het goede antwoord), gemiddeld over de voorbeelden. De afgeleide naar de score is heel eenvoudig: p − y. De leerstap is daardoor dezelfde als bij de rechte lijn: verschil keer invoer.", "This is the log loss (cross-entropy): L = −ln(p of the right answer), averaged over the examples. The derivative with respect to the score is very simple: p − y. So the learning step is the same as for the straight line: difference times input."]
    },
    {
      kop: ["De grens tussen de soorten", "The border between the kinds"],
      tekst: ["Er is een lijn waar het model precies 50 procent zegt. Aan de ene kant kiest het appel, aan de andere kant citroen. Vlak bij die lijn twijfelt het, ver ervandaan is het zeker. Een langwerpige, gele appel ligt er precies op. Een goed gebruik van het model is dan: bij twijfel laat je een mens kijken. In een fabriek heet dat een uitvalbak: het meeste gaat vanzelf, de lastige gevallen komen apart te liggen.", "There is a line where the model says exactly 50 percent. On one side it chooses apple, on the other lemon. Close to that line it doubts, far away it is sure. An elongated, yellow apple lies right on it. A good way to use the model then is: when in doubt, let a person look. In a factory that is called a reject bin: most goes by itself, the difficult cases are put aside."],
      bouwer: ["Waar je de grens legt, mag je zelf kiezen. Is een gemiste citroen erg, dan zeg je al bij 30 procent citroen. Je vangt er meer, maar hebt ook vaker een appel in de verkeerde bak. Bij een medische test is die keuze heel belangrijk.", "You may choose where to put the limit. If missing a lemon is bad, you say lemon already at 30 percent. You catch more of them, but you also more often get an apple in the wrong bin. In a medical test that choice matters a lot."],
      maker: ["De grens is de verzameling punten met w·x + b = 0, in twee dimensies een rechte lijn. Traint het model door op voorbeelden die netjes te scheiden zijn, dan blijven de gewichten groeien: na duizend stappen 11,7 en 6,7. De lijn verandert weinig, maar het model wordt steeds stelliger, ook waar dat niet terecht is.", "The border is the set of points with w·x + b = 0, in two dimensions a straight line. If the model trains on with examples that can be separated neatly, the weights keep growing: after a thousand steps 11.7 and 6.7. The line changes little, but the model becomes ever more certain, even where that is not justified."]
    },
    {
      kop: ["Een banaan is geen citroen", "A banana is not a lemon"],
      tekst: ["Leg een banaan neer. Die is heel langwerpig en heel geel, dus het model roept: bijna 100 procent citroen. Het kent alleen appels en citroenen en moet een van de twee kiezen. Een hoge kans betekent dus niet dat het klopt. Het betekent alleen: van wat ik ken, lijkt dit er het meest op. Wil je dat het bananen kent, dan moet je er voorbeelden van geven, met een derde antwoord om uit te kiezen.", "Put down a banana. It is very elongated and very yellow, so the model calls out: almost 100 percent lemon. It knows only apples and lemons and must choose one of the two. So a high probability does not mean it is right. It only means: of what I know, this looks most like it. If you want it to know bananas, you have to give it examples of them, with a third answer to choose from."],
      bouwer: ["Je kunt een derde soort toevoegen, met voorbeelden van bananen. Of je laat het model eerst nagaan of een vrucht lijkt op iets uit het oefenen. Beide moet je zelf bedenken; het model komt er niet uit zichzelf mee.", "You can add a third kind, with examples of bananas. Or you let the model first check whether a fruit looks like anything from practice. You have to think of both yourself; the model will not come up with them."],
      maker: ["Een banaan van 4 keer zo lang als breed heeft x₁ = 9,3 en krijgt een score van rond de 50. De sigmoïde maakt daar 100 procent van. Ver buiten de trainingsdata is een lineair model dus juist het meest zeker. Zulke invoer opsporen heet out-of-distribution-detectie.", "A banana 4 times as long as wide has x₁ = 9.3 and gets a score of around 50. The sigmoid makes that 100 percent. So far outside the training data a linear model is at its most certain. Spotting such input is called out-of-distribution detection."]
    }
  ],
  proef: {
    w: "groeikans",
    kop: ["Proefje: laat het model twijfelen", "Try it: make the model doubt"],
    tekst: ["Rondjes zijn appels en ovalen zijn citroenen. Blauw betekent dat het model appel zegt, geel dat het citroen zegt. Hoe feller de kleur, hoe zekerder het is.", "Circles are apples and ovals are lemons. Blue means the model says apple, yellow that it says lemon. The brighter the colour, the surer it is."],
    opdracht: ["Train minstens honderd stappen en zoek dan een vrucht waarbij het model tussen 40 en 60 procent uitkomt.", "Train at least a hundred steps and then find a fruit for which the model ends up between 40 and 60 percent."]
  },
  vragen: [
    {
      q: ["Het model zegt 50 procent citroen. Wat betekent dat?", "The model says 50 percent lemon. What does that mean?"],
      opts: [
        ["De vrucht ligt op de grens tussen de soorten", "The fruit lies on the border between the kinds"],
        ["De vrucht is voor de helft een citroen", "Half of the fruit is a lemon"],
        ["Het model heeft nog helemaal niets geleerd", "The model has not learned anything at all yet"],
        ["De helft van alle vruchten is een citroen", "Half of all fruits are lemons"]
      ],
      a: 0,
      why: ["Voor wat het model gemeten heeft, passen beide soorten even goed.", "For what the model measured, both kinds fit equally well."]
    },
    {
      q: ["Welk antwoord krijgt de grootste fout?", "Which answer gets the biggest error?"],
      opts: [
        ["1 procent voor de goede soort", "1 percent for the right kind"],
        ["50 procent voor de goede soort", "50 percent for the right kind"],
        ["90 procent voor de goede soort", "90 percent for the right kind"],
        ["60 procent voor de goede soort", "60 percent for the right kind"]
      ],
      a: 0,
      why: ["Zeker weten en toch verkeerd zitten wordt het zwaarst bestraft.", "Being certain and still wrong is punished most heavily."]
    },
    {
      q: ["Hoe komt het model aan zijn antwoord? Zet het op volgorde.", "How does the model reach its answer? Put it in order."],
      opts: [
        ["De vrucht meten", "Measure the fruit"],
        ["Elke meting keer haar eigen getal doen", "Multiply each measurement by its own number"],
        ["Alles optellen tot een score", "Add everything up to a score"],
        ["Van de score een kans maken", "Turn the score into a probability"],
        ["De soort met de grootste kans kiezen", "Choose the kind with the highest probability"]
      ],
      why: ["De keuze is pas de laatste stap. Daarvoor is alles rekenen met getallen.", "The choice is only the last step. Before that everything is calculating with numbers."],
      kind: "order"
    }
  ],
  kern: [
    ["Een model dat kiest, geeft een kans en geen zekerheid.", "A model that chooses gives a probability, not a certainty."],
    ["Zeker en toch fout telt het zwaarst mee in de fout.", "Sure and still wrong counts most heavily in the error."],
    ["Een hoge kans zegt niets als de vrucht niet bij de soorten hoort.", "A high probability means nothing if the fruit belongs to neither kind."]
  ]
});
