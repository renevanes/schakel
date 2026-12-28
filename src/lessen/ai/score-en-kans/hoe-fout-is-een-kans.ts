import { les } from '../../les.ts';

export default les({
  slug: "ai-hoe-fout-is-een-kans",
  titel: ["Hoe fout is een kans?", "How wrong is a chance?"],
  doel: ["Reken uit hoe fout een model zit als het geen getal maar een kans geeft.", "Work out how wrong a model is when it gives a chance instead of a number."],
  leer: ["De fout van een kans is hoe vaak je 1 door 2,7 moet delen om bij de kans op het goede antwoord te komen.", "The error of a chance is how many times you must divide 1 by 2.7 to reach the chance of the right answer."],
  kaarten: [
    {
      kop: ["Bijna goed of helemaal mis", "Almost right or completely wrong"],
      tekst: ["Bij een fietsrit is de fout duidelijk: het model zei 10 minuten en het waren er 8. Bij kiezen ligt dat anders. Een mail is spam of niet, een beetje spam bestaat niet. Toch kan het ene model beter zijn dan het andere. Model A gaf spam 90 procent, model B gaf 60 procent, en het was echt spam. Allebei goed, maar A was zekerder. Zei model C maar 1 procent, dan zat het er helemaal naast. Je wilt dus een fout die kijkt naar één getal: hoeveel kans kreeg het goede antwoord?", "With a bike ride the error is clear: the model said 10 minutes and it took 8. With choosing it is different. An email is spam or not, a little bit of spam does not exist. Still, one model can be better than another. Model A gave spam 90 per cent, model B gave 60 per cent, and it really was spam. Both right, but A was surer. If model C said only 1 per cent, it was completely off. So you want an error that looks at one number: how much chance did the right answer get?"],
      bouwer: ["Alleen tellen hoe vaak het model goed kiest, is te grof om van te leren. Bij een klein duwtje aan een gewicht blijft de keuze meestal gelijk, en dan zie je niet of het beter of slechter werd. De kans beweegt wel mee.", "Just counting how often the model chooses right is too rough to learn from. With a small nudge to a weight the choice usually stays the same, and then you do not see whether it got better or worse. The chance does move along."],
      maker: ["De nauwkeurigheid (accuracy) blijft bij kleine veranderingen van de gewichten gelijk en verspringt dan ineens: de helling is bijna overal nul. Daarom train je op een gladde maat en rapporteer je de nauwkeurigheid er apart bij.", "Accuracy stays the same for small changes of the weights and then suddenly jumps: the slope is zero almost everywhere. That is why you train on a smooth measure and report the accuracy separately."]
    },
    {
      kop: ["Tel hoe vaak je deelt", "Count how often you divide"],
      tekst: ["Begin bij 1, dus helemaal zeker. Deel door 2,7 en je hebt 0,37. Deel nog eens en je hebt 0,14. Nog eens: 0,05. De fout is het aantal keer dat je deelt tot je bij de kans op het goede antwoord bent. Gaf het model het goede antwoord 37 procent, dan is de fout 1. Bij 14 procent is hij 2 en bij 5 procent 3. Zat het op 100 procent, dan hoef je niet te delen: fout 0. Het is net een trap naar beneden: hoe lager de kans, hoe meer treden je hebt gehad.", "Start at 1, so completely sure. Divide by 2.7 and you have 0.37. Divide again and you have 0.14. Again: 0.05. The error is the number of times you divide until you reach the chance of the right answer. If the model gave the right answer 37 per cent, the error is 1. At 14 per cent it is 2 and at 5 per cent 3. If it was at 100 per cent, you do not need to divide: error 0. It is like stairs going down: the lower the chance, the more steps you have taken."],
      bouwer: ["Tellen hoe vaak je door e deelt, heet de natuurlijke logaritme, op een rekenmachine de knop ln. Voor kansen onder 1 geeft die knop een getal onder nul. Daarom zet je er een min voor: de fout is −ln(kans).", "Counting how many times you divide by e is called the natural logarithm, the ln key on a calculator. For chances below 1 that key gives a number below zero. So you put a minus in front: the error is −ln(chance)."],
      maker: ["ln is de omgekeerde functie van eˣ: ln(eˣ) = x. Met 2 in plaats van e tel je hoe vaak je halveert, en meet je de fout in bits. Dat scheelt een vaste factor ln 2 ≈ 0,69.", "ln is the inverse function of eˣ: ln(eˣ) = x. With 2 instead of e you count how often you halve, and you measure the error in bits. That differs by a fixed factor ln 2 ≈ 0.69."]
    },
    {
      kop: ["Ook een halve trede telt", "Half a step counts too"],
      tekst: ["Meestal komt een kans niet precies op een trede uit. Neem 0,67. Eén keer delen door 2,7 geeft 0,37, en dat is al te ver. Je hebt dus minder dan één trede nodig: ongeveer 0,4. Bij 0,9 is het nog maar een klein stukje: 0,1. En bij 0,99 is het 0,01, bijna niets. Een computer rekent zulke stukjes precies uit, jij doet het met de knop ln op een rekenmachine. Onthoud vooral de volgorde: 99 procent geeft bijna geen fout, 67 procent een kleine en 1 procent een fout van 4,6.", "Usually a chance does not land exactly on a step. Take 0.67. Dividing once by 2.7 gives 0.37, and that is already too far. So you need less than one step: about 0.4. At 0.9 it is only a small piece: 0.1. And at 0.99 it is 0.01, almost nothing. A computer works out such pieces exactly, you do it with the ln key on a calculator. Above all remember the order: 99 per cent gives almost no error, 67 per cent a small one and 1 per cent an error of 4.6."],
      bouwer: ["Vlak bij 1 is de fout ongeveer gelijk aan wat er aan de kans ontbreekt. Bij 0,99 ontbreekt 0,01 en is de fout 0,01. Bij 0,9 ontbreekt 0,1 en is de fout 0,105. Verder weg klopt dat ezelsbruggetje niet meer.", "Close to 1 the error is about equal to what is missing from the chance. At 0.99, 0.01 is missing and the error is 0.01. At 0.9, 0.1 is missing and the error is 0.105. Further away that rule of thumb no longer holds."],
      maker: ["De reeks −ln(1 − q) = q + q²/2 + q³/3 + … verklaart dat: voor kleine q blijft alleen q over. Bij q = 0,33 geven de eerste drie termen 0,396, en precies is het 0,400.", "The series −ln(1 − q) = q + q²/2 + q³/3 + … explains this: for small q only q is left. At q = 0.33 the first three terms give 0.396, and exactly it is 0.400."]
    },
    {
      kop: ["Zeker en fout is het ergst", "Sure and wrong is worst"],
      tekst: ["Vergelijk twee modellen die er allebei naast zitten. Het ene twijfelde en gaf het goede antwoord nog 40 procent: fout 0,9. Het andere wist het zeker en gaf het goede antwoord maar 1 procent: fout 4,6. Dat is vijf keer zo veel. Gaf het 0,1 procent, dan was het al 6,9. Zo leert een model om alleen zeker te doen als het daar reden voor heeft. Het lijkt op een weervrouw: wie 60 procent kans op zon gaf, mag zich vergissen, maar wie droog weer garandeert, hoort het wekenlang.", "Compare two models that are both wrong. One was in doubt and still gave the right answer 40 per cent: error 0.9. The other was sure and gave the right answer only 1 per cent: error 4.6. That is five times as much. If it gave 0.1 per cent, it would already be 6.9. That way a model learns to act sure only when it has reason to. It is like a weather presenter: someone who gave 60 per cent chance of sun may be mistaken, but someone who guarantees dry weather will hear about it for weeks."],
      bouwer: ["Bij een kans van precies 0 zou je eindeloos moeten delen: de fout is dan oneindig. Een softmax geeft gelukkig nooit precies 0. Toch zetten makers er in de code vaak een klein randje onder, voor de zekerheid.", "At a chance of exactly 0 you would have to divide forever: the error is then infinite. Luckily a softmax never gives exactly 0. Still, makers often put a small floor under it in the code, just to be safe."],
      maker: ["Deze straf zorgt ervoor dat eerlijke kansen gemiddeld het beste scoren: is iets in 70 procent van de gevallen waar, dan is 0,7 zeggen optimaal. Te hoog en te laag inschatten geven allebei een hogere gemiddelde fout.", "This penalty makes honest chances score best on average: if something is true in 70 per cent of cases, saying 0.7 is optimal. Estimating too high and too low both give a higher average error."]
    },
    {
      kop: ["Het gemiddelde over veel voorbeelden", "The average over many examples"],
      tekst: ["Eén mail zegt weinig. Daarom neem je de fout van veel mails en reken je het gemiddelde uit. Stel, het goede bakje kreeg bij drie mails 0,9, 0,67 en 0,05. De fouten zijn 0,1, 0,4 en 3,0. Samen 3,5, dus gemiddeld ongeveer 1,2. Die ene zekere misser telt zwaarder dan de twee goede samen, en daar valt dus ook het meest te leren. Bij een taalmodel gaat het net zo, maar dan met miljarden woorden: hoeveel kans gaf het aan het woord dat er echt stond?", "One email says little. So you take the error of many emails and work out the average. Say the right tray got 0.9, 0.67 and 0.05 for three emails. The errors are 0.1, 0.4 and 3.0. Together 3.5, so about 1.2 on average. That one confident miss counts more than the two good ones together, and so there is also the most to learn there. With a language model it is the same, but with billions of words: how much chance did it give to the word that was really there?"],
      bouwer: ["Dit gemiddelde heet kruisentropie (cross-entropy). In een grafiek van een training is het de lijn die daalt. Een model dat uit drie bakjes blind gokt, zit op −ln(1/3), ongeveer 1,1. Daar moet je dus onder komen.", "This average is called cross-entropy. In a graph of a training run it is the line that goes down. A model that guesses blindly from three trays is at −ln(1/3), about 1.1. So you have to get below that."],
      maker: ["Optellen van fouten komt overeen met vermenigvuldigen van kansen: −Σ ln pᵢ = −ln Π pᵢ. Een lagere kruisentropie betekent dus dat het model de hele dataset waarschijnlijker maakt (maximum likelihood).", "Adding errors corresponds to multiplying chances: −Σ ln pᵢ = −ln Π pᵢ. So a lower cross-entropy means the model makes the whole dataset more likely (maximum likelihood)."]
    }
  ],
  proef: {
    w: "kansFout",
    kop: ["Proefje: van kans naar fout", "Try it: from chance to error"],
    tekst: ["Kies hoeveel kans het model aan het goede antwoord gaf. Je ziet hoe groot de fout is, en er komt een punt in de grafiek.", "Choose how much chance the model gave to the right answer. You see how big the error is, and a point appears in the graph."],
    opdracht: ["Bekijk alle zeven kansen, dan verschijnt de hele kromme.", "Look at all seven chances, then the whole curve appears."]
  },
  vragen: [
    {
      q: ["Het model gaf het goede antwoord 14 procent kans. Wat is de fout?", "The model gave the right answer a 14 per cent chance. What is the error?"],
      opts: [
        ["Ongeveer 0,14", "About 0.14"],
        ["Ongeveer 14", "About 14"],
        ["Ongeveer 2", "About 2"],
        ["Ongeveer 0,86", "About 0.86"]
      ],
      a: 2,
      why: ["1 ÷ 2,7 ÷ 2,7 is ongeveer 0,14. Je deelt twee keer, dus de fout is 2.", "1 ÷ 2.7 ÷ 2.7 is about 0.14. You divide twice, so the error is 2."]
    },
    {
      q: ["Welk model krijgt de grootste fout?", "Which model gets the biggest error?"],
      opts: [
        ["Het goede antwoord kreeg 2 procent", "The right answer got 2 per cent"],
        ["Het goede antwoord kreeg 30 procent", "The right answer got 30 per cent"],
        ["Het goede antwoord kreeg 50 procent", "The right answer got 50 per cent"],
        ["Het goede antwoord kreeg 98 procent", "The right answer got 98 per cent"]
      ],
      a: 0,
      why: ["Hoe kleiner de kans op het goede antwoord, hoe vaker je moet delen. Bij 2 procent is de fout 3,9.", "The smaller the chance of the right answer, the more often you have to divide. At 2 per cent the error is 3.9."]
    },
    {
      q: ["Waarom kijk je bij het leren naar de kans, en niet alleen of de keuze goed was?", "Why do you look at the chance during learning, and not only at whether the choice was right?"],
      opts: [
        ["Een kans is makkelijker te onthouden voor een computer", "A chance is easier for a computer to remember"],
        ["De kans beweegt bij elk duwtje mee", "The chance moves with every nudge"],
        ["Goed of fout is bij de meeste mails niet bekend", "Right or wrong is not known for most emails"],
        ["Een kans kan nooit fout zijn", "A chance can never be wrong"]
      ],
      a: 1,
      why: ["De keuze blijft bij een klein duwtje meestal gelijk. Aan de kans zie je wel of het iets beter of slechter ging.", "The choice usually stays the same with a small nudge. The chance does show whether it went slightly better or worse."]
    }
  ],
  kern: [
    ["De fout kijkt alleen naar de kans die het goede antwoord kreeg.", "The error only looks at the chance the right answer got."],
    ["Je telt hoe vaak je 1 door 2,7 deelt tot je bij die kans bent.", "You count how many times you divide 1 by 2.7 until you reach that chance."],
    ["Zeker zijn van iets verkeerds geeft de grootste fout.", "Being sure of something wrong gives the biggest error."]
  ]
});
