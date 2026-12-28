import { les } from '../../les.ts';

export default les({
  slug: "wis-steekproef",
  titel: ["Een steekproef: weinig vragen, veel weten", "A sample: ask a few, know a lot"],
  doel: ["Ontdek hoe duizend mensen iets kunnen zeggen over een heel land, en wanneer dat misgaat.", "Discover how a thousand people can tell you something about a whole country, and when that goes wrong."],
  leer: ["Je hoeft niet iedereen te vragen om iets over iedereen te weten. Een steekproef werkt als die door loting is gekozen. Dan is duizend mensen vaak genoeg, met een foutmarge van zo’n 3 procentpunt. Kies je de verkeerde mensen, dan helpt ook een miljoen antwoorden niet.", "You do not have to ask everyone to know something about everyone. A sample works if it is chosen by drawing lots. Then a thousand people is often enough, with a margin of error of about 3 percentage points. If you choose the wrong people, even a million answers do not help."],
  kaarten: [
    {
      kop: ["Eén lepel soep", "One spoonful of soup"],
      tekst: ["Is de soep zout genoeg? Je proeft één lepel, niet de hele pan. Dat werkt, als je eerst goed roert. Bij mensen gaat het net zo. Je vraagt het aan een klein deel, en dat zegt iets over de hele groep. Dat kleine deel heet een steekproef. Roer je niet, dan proef je misschien net het hapje onderin waar al het zout ligt. Zo gaat het ook als je alleen je eigen vrienden iets vraagt: die lijken op jou, en niet op het hele land.", "Is the soup salty enough? You taste one spoonful, not the whole pan. That works, if you stir well first. With people it is the same. You ask a small part, and that says something about the whole group. That small part is called a sample. If you do not stir, you may taste just the bit at the bottom where all the salt is. It goes the same way when you only ask your own friends: they are like you, not like the whole country."],
      bouwer: ["Roeren betekent bij mensen: loten. Iedereen moet evenveel kans hebben om gevraagd te worden. Dan lijken de gekozen mensen vanzelf op de rest: ongeveer evenveel jong en oud, stad en dorp. Je hoeft daar niet eens op te letten.", "With people, stirring means drawing lots. Everyone must have the same chance of being asked. Then the chosen people automatically resemble the rest: about as many young and old, city and village. You do not even have to watch for that."],
      maker: ["De hele groep heet de populatie. Bij een aselecte steekproef (random sample) heeft elk lid een bekende kans om mee te doen. Vaak wordt per groep geloot (gestratificeerd) of achteraf gewogen: is 40 procent van de antwoorden van mannen, dan telt elke man 50 ÷ 40 = 1,25 keer.", "The whole group is called the population. In a random sample every member has a known chance of taking part. Often lots are drawn per group (stratified) or the answers are weighted afterwards: if 40 percent of the answers come from men, each man counts 50 ÷ 40 = 1.25 times."]
    },
    {
      kop: ["Twee miljoen antwoorden, en toch fout", "Two million answers, and still wrong"],
      tekst: ["In 1936 vroeg een Amerikaans tijdschrift wie de verkiezingen zou winnen. Ruim twee miljoen mensen stuurden een antwoord. De uitkomst: Landon wint. Het werd Roosevelt, en met heel veel verschil. Hoe kan dat, met zoveel antwoorden? Meer antwoorden maken een scheve vraagronde niet recht. Vraag je een miljoen voetbalfans naar de leukste sport, dan weet je heel precies wat voetbalfans vinden, en nog steeds niets over de rest.", "In 1936 an American magazine asked who would win the election. Over two million people sent an answer. The result: Landon wins. It was Roosevelt, and by a very wide margin. How is that possible, with so many answers? More answers do not straighten out a skewed survey. If you ask a million football fans about the best sport, you know very precisely what football fans think, and still nothing about everyone else."],
      bouwer: ["Het blad stuurde zo’n tien miljoen kaarten rond, en maar een kwart kwam terug. Fans van Landon stuurden hun kaart veel vaker terug dan fans van Roosevelt. De adressen kwamen ook nog uit telefoonboeken en lijsten van autobezitters, maar het grootste probleem was wie er antwoordde.", "The magazine sent out about ten million cards, and only a quarter came back. Fans of Landon returned their card much more often than fans of Roosevelt. The addresses also came from telephone books and lists of car owners, but the biggest problem was who answered."],
      maker: ["George Gallup vroeg zo’n 50.000 mensen en voorspelde de goede winnaar. The Literary Digest gaf Landon 57 procent, het werd ruim 60 procent voor Roosevelt. Een scheve steekproef (sampling bias, hier vooral door wie niet antwoordt) wordt niet beter van meer antwoorden: de toevallige fout krimpt, de scheve fout blijft even groot.", "George Gallup asked about 50,000 people and predicted the right winner. The Literary Digest gave Landon 57 percent, it became over 60 percent for Roosevelt. A skewed sample (sampling bias, here mostly through who does not answer) does not improve with more answers: the random error shrinks, the skewed error stays just as large."]
    },
    {
      kop: ["Hoeveel mensen heb je nodig?", "How many people do you need?"],
      tekst: ["Voor een heel land zijn duizend mensen meestal al genoeg. Dat klinkt weinig. Maar een lepel soep zegt evenveel over een kleine pan als over een grote. Het gaat om hoe groot de lepel is, niet om hoe groot de pan is. Voorwaarde is wel dat er goed geroerd is. Duizend mensen die door loting zijn gekozen, zeggen meer dan honderdduizend mensen die zelf op een poll in een app hebben geklikt.", "For a whole country a thousand people is usually enough. That sounds like very few. But a spoonful of soup says as much about a small pan as about a big one. What matters is how big the spoon is, not how big the pan is. The condition is that the stirring was done well. A thousand people chosen by lot tell you more than a hundred thousand people who clicked on a poll in an app themselves."],
      bouwer: ["Meer vragen helpt, maar steeds minder. Wil je twee keer zo precies zijn, dan moet je vier keer zoveel mensen vragen. Daarom stoppen de meeste onderzoeken bij één- of tweeduizend. Daarna wordt het vooral duur.", "Asking more people helps, but less and less. If you want to be twice as precise, you must ask four times as many people. That is why most surveys stop at one or two thousand. After that it mostly gets expensive."],
      maker: ["De marge bij 95 procent zekerheid is ongeveer 1,96 × √(p × (1 − p) ÷ n). Met p = 0,5 en n = 1.000 is dat 0,031, dus 3,1 procentpunt. Bij n = 4.000 is het 1,5. De grootte van het land staat niet in de formule, zolang je maar een klein deel vraagt.", "The margin at 95 percent certainty is about 1.96 × √(p × (1 − p) ÷ n). With p = 0.5 and n = 1,000 that is 0.031, so 3.1 percentage points. With n = 4,000 it is 1.5. The size of the country is not in the formula, as long as you ask only a small part."]
    },
    {
      kop: ["De foutmarge lezen", "Reading the margin of error"],
      tekst: ["In de krant staat: partij A heeft 24 procent en partij B 22 procent. Is A groter? Dat weet je niet zeker. Bij duizend mensen kan elk getal er zo’n 3 naast zitten. Dat heet de foutmarge. Het verschil kan dus ook toeval zijn. A kan in het echt 21 procent hebben en B 25. Pas als het verschil veel groter is dan de marge, bijvoorbeeld 30 tegen 20 procent, kun je er rustig van uitgaan dat A voorop ligt.", "The newspaper says: party A has 24 percent and party B 22 percent. Is A bigger? You do not know for sure. With a thousand people each number can be about 3 off. That is called the margin of error. So the difference can also be chance. In reality A could have 21 percent and B 25. Only when the gap is much bigger than the margin, for example 30 against 20 percent, can you safely assume that A is ahead."],
      bouwer: ["Teken rond elk getal een balkje zo groot als de marge. Overlappen de balkjes flink, zeg dan niet dat de een wint. Kijk liever of hetzelfde verschil in de volgende peiling terugkomt. Eén peiling is een foto, een rij peilingen is een film.", "Draw a bar around each number as big as the margin. If the bars overlap a lot, do not say that one is winning. Look instead whether the same difference comes back in the next poll. One poll is a photo, a series of polls is a film."],
      maker: ["Met 95 procent zekerheid betekent: zou je het onderzoek heel vaak herhalen, dan bevat het berekende gebied in 95 van de 100 keer de echte waarde. Bij 24 procent en n = 1.000 loopt het van 21,4 tot 26,6. De marge telt alleen toeval, niet scheef kiezen of een sturende vraag.", "With 95 percent certainty means: if you repeated the survey very often, the calculated range would contain the true value 95 out of 100 times. At 24 percent and n = 1,000 it runs from 21.4 to 26.6. The margin counts only chance, not skewed choosing or a leading question."]
    },
    {
      kop: ["Steekproeven in de fabriek", "Samples in the factory"],
      tekst: ["Een fabriek van zekeringen kan ze niet allemaal testen, want een zekering die je test, is daarna kapot. Dus pakt een machine er af en toe willekeurig een paar uit. Zijn die goed, dan gaat de hele doos door. Zitten er kapotte bij, dan wordt alles nagekeken. Helemaal zeker weet de fabriek het nooit. Maar alles testen kan niet, en niets testen is gokken. Met een goed gekozen steekproef weet je voor weinig geld bijna alles wat je weten wilt.", "A factory of fuses cannot test them all, because a fuse that you test is broken afterwards. So a machine takes out a few at random now and then. If those are good, the whole box passes. If there are broken ones among them, everything is checked. The factory never knows for certain. But testing everything is impossible, and testing nothing is gambling. With a well-chosen sample you learn almost everything you want to know for little money."],
      bouwer: ["Hetzelfde idee zit in software. Een grote site laat een nieuwe knop eerst aan een klein deel van de bezoekers zien. Een model wordt getest op voorbeelden die het nooit zag. Steeds geldt: het kleine deel moet op het geheel lijken.", "The same idea is used in software. A big site first shows a new button to a small share of its visitors. A model is tested on examples it has never seen. The rule is always: the small part must resemble the whole."],
      maker: ["Vind je geen enkele fout in n stuks, dan is de kans op een fout met 95 procent zekerheid kleiner dan ongeveer 3 ÷ n: de regel van drie. Na 300 goede zekeringen mag je dus zeggen: hooguit 1 procent is kapot. Niet: ze zijn allemaal goed.", "If you find no fault at all in n items, the chance of a fault is, with 95 percent certainty, smaller than about 3 ÷ n: the rule of three. So after 300 good fuses you may say: at most 1 percent is broken. Not: they are all good."]
    }
  ],
  proef: {
    w: "wis-steekproef-p",
    kop: ["Proefje: goed geroerd of scheef?", "Try it: well stirred or skewed?"],
    tekst: ["Je wilt weten hoeveel mensen in een stad fietsen naar hun werk. Wie vraag je?", "You want to know how many people in a city cycle to work. Who do you ask?"],
    opdracht: ["Kies bij elke manier of de steekproef eerlijk of scheef is.", "For each method choose whether the sample is fair or skewed."]
  },
  vragen: [
    {
      q: ["Waarom had het tijdschrift het in 1936 mis, met ruim twee miljoen antwoorden?", "Why was the magazine wrong in 1936, with over two million answers?"],
      opts: [
        ["De mensen die antwoordden leken niet op alle kiezers", "The people who answered did not resemble all voters"],
        ["Twee miljoen antwoorden is voor een land te weinig", "Two million answers is too few for a country"],
        ["De antwoorden waren niet goed bij elkaar opgeteld", "The answers were not added up properly"],
        ["De verkiezingen werden op een andere dag gehouden", "The election was held on another day"]
      ],
      a: 0,
      why: ["Meer antwoorden helpen niet als je steeds dezelfde soort mensen vraagt.", "More answers do not help if you keep asking the same kind of people."]
    },
    {
      q: ["Je vroeg 500 mensen en wilt twee keer zo precies zijn. Hoeveel mensen moet je vragen?", "You asked 500 people and want to be twice as precise. How many people must you ask?"],
      opts: [
        ["2.000", "2,000"],
        ["1.000", "1,000"],
        ["750", "750"],
        ["5.000", "5,000"]
      ],
      a: 0,
      why: ["Twee keer zo precies kost vier keer zoveel mensen: 4 × 500.", "Twice as precise takes four times as many people: 4 × 500."]
    },
    {
      q: ["Welke twee dingen maken een steekproef betrouwbaarder?", "Which two things make a sample more reliable?"],
      opts: [
        ["Loten wie je vraagt", "Drawing lots for whom you ask"],
        ["Meer mensen vragen, ook door loting gekozen", "Asking more people, also chosen by lot"],
        ["Alleen mensen vragen die zelf graag meedoen", "Only asking people who are keen to take part"],
        ["Doorvragen tot het antwoord je bevalt", "Asking on until you like the answer"]
      ],
      a: [0, 1],
      why: ["Loten maakt de groep eerlijk, en meer mensen maken de foutmarge kleiner.", "Drawing lots makes the group fair, and more people make the margin of error smaller."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een steekproef is een klein deel dat iets zegt over het geheel.", "A sample is a small part that says something about the whole."],
    ["Loten is belangrijker dan heel veel antwoorden.", "Drawing lots matters more than very many answers."],
    ["Bij duizend mensen is de foutmarge ongeveer 3 procentpunt.", "With a thousand people the margin of error is about 3 percentage points."]
  ]
});
