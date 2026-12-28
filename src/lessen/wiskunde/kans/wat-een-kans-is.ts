import { les } from '../../les.ts';

export default les({
  slug: "wis-wat-een-kans-is",
  titel: ["Wat een kans is", "What a chance is"],
  doel: ["Ontdek hoe je met een getal zegt hoe waarschijnlijk iets is, en waarom een dobbelsteen niets onthoudt.", "Discover how a number says how likely something is, and why a die remembers nothing."],
  leer: ["Een kans is een getal tussen 0 (nooit) en 1 (altijd). Je vindt hem door te tellen: hoeveel uitkomsten zijn goed, en hoeveel zijn er in totaal? Eén keer gooien zegt niets, heel vaak gooien komt dicht bij de kans. En wat eerder viel, telt niet mee.", "A chance is a number between 0 (never) and 1 (always). You find it by counting: how many outcomes are good, and how many are there in total? One throw says nothing, very many throws come close to the chance. And what fell before does not count."],
  kaarten: [
    {
      kop: ["Tussen nooit en altijd", "Between never and always"],
      tekst: ["Morgen komt de zon op: dat is zeker. Een dobbelsteen valt op zeven: dat kan niet. Bijna alles zit daartussen. Een kans zegt met een getal hoe waarschijnlijk iets is, van 0 voor nooit tot 1 voor altijd. Kop bij een munt zit precies in het midden. Een kans zegt niet wat er gaat gebeuren, wel hoe vaak je het mag verwachten. Een kans van 0,9 is dus bijna zeker, maar nog steeds gaat het 1 op de 10 keer anders.", "Tomorrow the sun will rise: that is certain. A die lands on seven: that is impossible. Almost everything is in between. A chance says with a number how likely something is, from 0 for never to 1 for always. Heads on a coin is exactly in the middle. A chance does not say what will happen, but how often you may expect it. So a chance of 0.9 is almost certain, but 1 time in 10 it still turns out differently."],
      bouwer: ["Je kunt een kans op drie manieren schrijven. Een half is hetzelfde als 0,5 en als 50 procent. In het nieuws hoor je meestal procenten, in een berekening gebruik je liever het getal tussen 0 en 1, omdat je daar zo mee kunt vermenigvuldigen.", "You can write a chance in three ways. A half is the same as 0.5 and as 50 percent. In the news you mostly hear percentages, in a calculation you would rather use the number between 0 and 1, because you can multiply with it directly."],
      maker: ["Wiskundigen schrijven P(A) voor de kans op gebeurtenis A, met 0 ≤ P(A) ≤ 1. Alle uitkomsten samen geven precies 1. Kom je bij een berekening op 1,2 of op een getal onder 0, dan zit er dus altijd een fout in.", "Mathematicians write P(A) for the chance of event A, with 0 ≤ P(A) ≤ 1. All outcomes together give exactly 1. So if a calculation gives you 1.2 or a number below 0, there is always a mistake in it."]
    },
    {
      kop: ["Tellen wat er kan", "Counting what is possible"],
      tekst: ["Hoe groot is de kans op een zes? Een dobbelsteen heeft zes kanten, en één ervan is een zes. De kans is dus 1 op 6. En de kans op een even getal? De twee, de vier en de zes zijn goed, dus 3 op 6. Dat is de helft. Tel dus eerst alles wat er kan gebeuren, en dan wat goed is voor jou. In een zak met 3 rode en 7 blauwe knikkers kan je hand er 10 pakken. Drie daarvan zijn rood, dus de kans op rood is 3 op 10.", "How big is the chance of a six? A die has six sides, and one of them is a six. So the chance is 1 in 6. And the chance of an even number? The two, the four and the six are good, so 3 in 6. That is half. So first count everything that can happen, and then what is good for you. In a bag with 3 red and 7 blue marbles your hand can pick any of 10. Three of those are red, so the chance of red is 3 in 10."],
      bouwer: ["De regel is: deel het aantal goede uitkomsten door het aantal mogelijke uitkomsten. Dat mag alleen als alle uitkomsten even waarschijnlijk zijn. Een punaise kan op zijn kop of op zijn zij vallen, maar daarom is de kans nog niet 1 op 2.", "The rule is: divide the number of good outcomes by the number of possible outcomes. That is only allowed if all outcomes are equally likely. A drawing pin can land on its head or on its side, but that does not make the chance 1 in 2."],
      maker: ["Kun je niet tellen, dan moet je meten. Laat je een punaise 200 keer vallen en ligt hij 124 keer op zijn kop, dan schat je de kans op 124 ÷ 200 = 0,62. Zo’n gemeten kans is een schatting: een nieuwe reeks van 200 geeft net iets anders.", "If you cannot count, you have to measure. If you drop a drawing pin 200 times and it lands on its head 124 times, you estimate the chance at 124 ÷ 200 = 0.62. Such a measured chance is an estimate: a new series of 200 gives something slightly different."]
    },
    {
      kop: ["Een dobbelsteen onthoudt niets", "A die remembers nothing"],
      tekst: ["Je hebt al vijf keer geen zes gegooid. Is een zes nu eindelijk aan de beurt? Nee. De dobbelsteen weet niet wat er eerder viel. De kans is bij elke worp weer 1 op 6. Toch voelt het anders, en daar trappen heel veel mensen in. Je hoofd zoekt graag patronen, ook waar ze niet zijn. Een rij van vijf keer geen zes lijkt bijzonder, maar komt best vaak voor: ongeveer 2 van de 5 keer dat je vijf keer gooit.", "You have thrown five times without a six. Is a six finally due now? No. The die does not know what fell before. The chance is 1 in 6 again at every throw. Yet it feels different, and a great many people fall for that. Your mind loves to look for patterns, even where there are none. A run of five throws without a six seems special, but it happens quite often: about 2 out of 5 times that you throw five times."],
      bouwer: ["In 1913 viel het balletje bij roulette in Monte Carlo 26 keer achter elkaar op zwart. Spelers zetten steeds meer geld op rood, want dat moest nu wel komen. Ze verloren een fortuin. Deze denkfout heet de gokkersdwaling (gambler’s fallacy).", "In 1913 the ball at roulette in Monte Carlo landed on black 26 times in a row. Players put more and more money on red, because that simply had to come now. They lost a fortune. This thinking error is called the gambler’s fallacy."],
      maker: ["Worpen heten onafhankelijk als de ene de kans op de andere niet verandert: P(zes | vijf keer geen zes) = P(zes) = 1/6. Kaarten trekken zonder terugleggen is wel afhankelijk. Is de eerste kaart een aas, dan is de kans op een tweede aas geen 4/52 meer, maar 3/51.", "Throws are called independent if one does not change the chance of the other: P(six | five times no six) = P(six) = 1/6. Drawing cards without putting them back is dependent. If the first card is an ace, the chance of a second ace is no longer 4/52, but 3/51."]
    },
    {
      kop: ["Vaak gooien helpt wel", "Throwing often does help"],
      tekst: ["Gooi je een munt tien keer, dan kan zeven keer kop best gebeuren. Gooi je hem duizend keer, dan kom je bijna altijd dicht bij de helft uit. Hoe vaker je gooit, hoe beter je de kans ziet. Dat heet de wet van de grote aantallen. Een casino leeft hiervan. Eén speler kan best veel winnen, maar over duizenden spelletjes komt de uitkomst altijd dicht bij de kans die van tevoren vaststond. Het casino hoeft geen geluk te hebben, alleen veel spelers.", "If you toss a coin ten times, seven heads can easily happen. If you toss it a thousand times, you almost always end up close to half. The more often you toss, the better you see the chance. That is called the law of large numbers. A casino lives off this. One player can well win a lot, but over thousands of games the result always comes close to the chance that was fixed beforehand. The casino needs no luck, only many players."],
      bouwer: ["Let op wat er precies kleiner wordt. Het deel kop komt dichter bij de helft, maar het verschil in aantal mag gerust groeien. Na duizend worpen is 520 keer kop heel gewoon: twintig te veel, en toch maar 2 procentpunt naast de helft.", "Mind what exactly gets smaller. The share of heads gets closer to half, but the difference in number may well grow. After a thousand tosses 520 heads is quite normal: twenty too many, and yet only 2 percentage points away from half."],
      maker: ["De gewone spreiding (standaardafwijking) bij n worpen met een munt is √n ÷ 2. Bij 100 worpen is dat 5, dus 5 procent van het totaal. Bij 10.000 worpen is het 50, en dat is nog maar 0,5 procent. Honderd keer zoveel gooien maakt het tien keer zo nauwkeurig.", "The usual spread (standard deviation) for n tosses of a coin is √n ÷ 2. For 100 tosses that is 5, so 5 percent of the total. For 10,000 tosses it is 50, and that is only 0.5 percent. Tossing a hundred times as often makes it ten times as precise."]
    },
    {
      kop: ["Dertig procent kans op regen", "Thirty percent chance of rain"],
      tekst: ["De weerapp zegt: 30 procent kans op regen. En dan regent het. Had de app het fout? Nee, want 30 procent is niet nul. Van tien dagen waarop de app dit zegt, horen er ongeveer drie nat te zijn. Je kunt een kans dus niet beoordelen op één dag. Of je een paraplu meeneemt, hangt ook af van wat je erbij verliest. Bij een wandelingetje is 30 procent prima. Trouw je buiten, dan zet je bij 30 procent toch maar een tent neer.", "The weather app says: 30 percent chance of rain. And then it rains. Was the app wrong? No, because 30 percent is not zero. Of ten days on which the app says this, about three should be wet. So you cannot judge a chance on one day. Whether you take an umbrella also depends on what you stand to lose. For a short walk 30 percent is fine. If you are getting married outdoors, at 30 percent you put up a tent after all."],
      bouwer: ["Weerdiensten rekenen hetzelfde weer tientallen keren door, steeds met een net iets ander begin. Regent het in 15 van de 50 berekeningen, dan is de kans 30 procent. Zo wordt onzekerheid over het begin een eerlijk getal over morgen.", "Weather services calculate the same weather dozens of times, each time with a slightly different start. If it rains in 15 of the 50 calculations, the chance is 30 percent. That is how uncertainty about the start becomes an honest number about tomorrow."],
      maker: ["Een voorspeller is goed geijkt (calibrated) als dat over veel dagen klopt: van alle dagen met 30 procent wordt ook ongeveer 30 procent nat. Dat controleer je achteraf per groep. Wie altijd het gemiddelde van het jaar noemt is ook geijkt, maar zegt niets nuttigs over morgen.", "A forecaster is well calibrated if this holds over many days: of all the days with 30 percent, about 30 percent turn out wet. You check that afterwards per group. Someone who always names the average of the year is calibrated too, but says nothing useful about tomorrow."]
    }
  ],
  proef: {
    w: "wis-wat-een-kans-is-p",
    kop: ["Proefje: hoe waarschijnlijk is het?", "Try it: how likely is it?"],
    tekst: ["Je gooit met een gewone dobbelsteen. Schat elke kans en vergelijk hem met de helft.", "You throw an ordinary die. Judge each chance and compare it with a half."],
    opdracht: ["Is de kans kleiner dan de helft, precies de helft of groter?", "Is the chance less than half, exactly half or more?"]
  },
  vragen: [
    {
      q: ["Je gooit vier keer achter elkaar kop met een eerlijke munt. Hoe groot is de kans op kop bij de vijfde worp?", "You toss heads four times in a row with a fair coin. How big is the chance of heads on the fifth toss?"],
      opts: [
        ["De helft", "A half"],
        ["Kleiner, want munt is aan de beurt", "Smaller, because tails is due"],
        ["Groter, want kop is op dreef", "Bigger, because heads is on a roll"],
        ["Dat hangt van de worpen ervoor af", "That depends on the throws before"]
      ],
      a: 0,
      why: ["De munt weet niet wat er eerder viel. Elke worp is weer half om half.", "The coin does not know what fell before. Every toss is half and half again."]
    },
    {
      q: ["In een zak zitten 3 rode en 7 witte knikkers. Je pakt er blind één. Hoe groot is de kans op rood?", "A bag holds 3 red and 7 white marbles. You pick one without looking. How big is the chance of red?"],
      opts: [
        ["3 op 10", "3 in 10"],
        ["3 op 7", "3 in 7"],
        ["1 op 3", "1 in 3"],
        ["1 op 2", "1 in 2"]
      ],
      a: 0,
      why: ["Er zijn 3 goede en 10 mogelijke knikkers. Tel de rode dus mee bij het totaal.", "There are 3 good marbles and 10 possible ones. So count the red ones in the total."]
    },
    {
      q: ["De app zei 20 procent kans op regen, en het regende. Wat weet je nu?", "The app said 20 percent chance of rain, and it rained. What do you know now?"],
      opts: [
        ["Nog niets: 1 op de 5 keer hoort dat zo", "Nothing yet: 1 in 5 times this should happen"],
        ["De app had het fout, want 20 procent betekent droog", "The app was wrong, because 20 percent means dry"],
        ["De volgende keer blijft het zeker droog", "Next time it will surely stay dry"],
        ["De echte kans was 100 procent", "The real chance was 100 percent"]
      ],
      a: 0,
      why: ["Of een voorspeller goed is, zie je pas over veel dagen samen.", "Whether a forecaster is good only shows over many days together."]
    },
    {
      q: ["Zet deze kansen op volgorde, van klein naar groot.", "Put these chances in order, from small to big."],
      opts: [
        ["Een zeven gooien met één dobbelsteen", "Throwing a seven with one die"],
        ["Een zes gooien met één dobbelsteen", "Throwing a six with one die"],
        ["Kop gooien met een munt", "Tossing heads with a coin"],
        ["Geen zes gooien met één dobbelsteen", "Not throwing a six with one die"],
        ["Morgen komt de zon op", "The sun rises tomorrow"]
      ],
      why: ["Van 0 via 1 op 6, de helft en 5 op 6 naar 1.", "From 0 through 1 in 6, a half and 5 in 6 to 1."],
      kind: "order"
    }
  ],
  kern: [
    ["Een kans is een getal tussen 0 (nooit) en 1 (altijd).", "A chance is a number between 0 (never) and 1 (always)."],
    ["Tel de goede uitkomsten en deel door alle mogelijke uitkomsten.", "Count the good outcomes and divide by all possible outcomes."],
    ["Toeval heeft geen geheugen, maar over heel veel keren zie je de kans terug.", "Chance has no memory, but over very many times you see the chance come back."]
  ]
});
