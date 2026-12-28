import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-verkennen-of-benutten",
  titel: ["Verkennen of benutten", "Explore or exploit"],
  doel: ["Speel 200 beurten op drie gokkasten en ontdek hoeveel je moet gokken om de beste te vinden.", "Play 200 turns on three slot machines and find out how much you have to gamble to find the best one."],
  leer: ["Wie alleen kiest wat nu het best lijkt, vindt het echte beste misschien nooit. Een beetje verkennen levert op den duur het meest op.", "Whoever only chooses what looks best now may never find the real best. A little exploring pays off most in the long run."],
  kaarten: [
    {
      kop: ["Drie gokkasten", "Three slot machines"],
      tekst: ["Er staan drie gokkasten. Elke kast geeft bij winst 1 punt, maar je weet niet hoe vaak. Stiekem wint kast 1 in 30 % van de beurten, kast 2 in 50 % en kast 3 in 70 %. Je mag 200 keer spelen. Als je het wist, speelde je altijd kast 3 en won je ongeveer 140 keer. Elke keer dat je een andere kast probeert, leer je iets, maar loop je misschien winst mis. Dat dilemma ken je ook van uit eten gaan: weer naar je vaste plek, of toch dat nieuwe tentje?", "There are three slot machines. Each machine gives 1 point when you win, but you do not know how often. Secretly machine 1 wins in 30 % of turns, machine 2 in 50 % and machine 3 in 70 %. You may play 200 times. If you knew, you would always play machine 3 and win about 140 times. Each time you try another machine you learn something, but may miss a win. You also know that dilemma from eating out: your usual place again, or that new spot after all?"],
      bouwer: ["Dit heet het meerarmige-bandietprobleem (multi-armed bandit). Er is geen gang en geen toestand, alleen een keuze die je steeds opnieuw maakt. Daardoor zie je het dilemma zuiver: blijf je bij wat werkt, of probeer je iets anders?", "This is called the multi-armed bandit problem. There is no corridor and no state, only a choice you make again and again. That way you see the dilemma purely: do you stick with what works, or try something else?"],
      maker: ["Elke arm a heeft een onbekende verwachting μₐ. Het doel is de totale opbrengst over T beurten zo groot mogelijk maken, of gelijkwaardig: de spijt (regret) T × μ* − Σ r zo klein mogelijk.", "Every arm a has an unknown expectation μₐ. The goal is to make the total return over T turns as large as possible, or equivalently: to make the regret T × μ* − Σ r as small as possible."]
    },
    {
      kop: ["Een gemiddelde bijhouden", "Keeping an average"],
      tekst: ["Per kast houd je bij hoe vaak hij won. Je hoeft niet alle uitslagen te bewaren: na elke beurt schuif je de schatting een stukje naar de nieuwe uitslag. Na winst, verlies en weer winst wordt de schatting 1, dan 0,5, dan 0,67. Hoe vaker je speelt, hoe kleiner het stukje. Dat stukje is 1 gedeeld door het aantal beurten: na 100 beurten verandert één uitslag nog maar een honderdste. Eén keer geluk maakt dan geen verschil meer, en zo hoort het ook.", "For each machine you keep track of how often it won. You do not have to keep all results: after every turn you move the estimate a little towards the new result. After a win, a loss and another win the estimate becomes 1, then 0.5, then 0.67. The more often you play, the smaller the step. That piece is 1 divided by the number of turns: after 100 turns one result only changes it by a hundredth. One lucky win then makes no difference any more, as it should be."],
      bouwer: ["De regel is Q ← Q + (r − Q) ÷ N, met N het aantal keer dat je deze kast speelde. Dat geeft precies het gemiddelde. Het stuk r − Q is weer het verschil tussen wat je verwachtte en wat je kreeg.", "The rule is Q ← Q + (r − Q) ÷ N, with N the number of times you played this machine. That gives exactly the average. The part r − Q is again the difference between what you expected and what you got."],
      maker: ["Verandert de wereld langzaam, dan gebruik je een vast stapje α in plaats van 1 ÷ N. Dan tellen recente uitslagen zwaarder (een exponentieel gemiddelde) en volgt de schatting de verandering.", "If the world changes slowly, you use a fixed step α instead of 1 ÷ N. Then recent results count more heavily (an exponential average) and the estimate follows the change."]
    },
    {
      kop: ["Altijd de beste kiezen", "Always choosing the best"],
      tekst: ["Kies steeds de kast met de hoogste schatting. In het begin is die overal 0, dus je kiest kast 1. Win je daar, dan is kast 1 meteen de beste en kom je nooit meer bij de andere. In ons voorbeeld speel je zo alle 200 beurten op kast 1 en win je 61 keer: 79 minder dan mogelijk. Het gekke is dat de computer niets fout deed: hij koos steeds het beste dat hij kende. Alleen kende hij te weinig. Zo blijven mensen ook jaren in een restaurant komen dat maar gewoon oké is.", "Always choose the machine with the highest estimate. At the start it is 0 everywhere, so you choose machine 1. If you win there, machine 1 is immediately the best and you never get to the others. In our example you play all 200 turns on machine 1 this way and win 61 times: 79 less than possible. The odd thing is that the computer did nothing wrong: it always chose the best it knew. It just knew too little. People also keep going for years to a restaurant that is merely okay."],
      bouwer: ["Alleen benutten zit vast aan het eerste geluk. De schatting van kast 1 klopt wel ongeveer, maar die van kast 2 en 3 blijft 0 omdat je ze nooit probeert. Een verkeerde schatting die je nooit test, wordt nooit verbeterd.", "Only exploiting is stuck with the first luck. The estimate of machine 1 is about right, but that of machines 2 and 3 stays 0 because you never try them. A wrong estimate you never test is never improved."],
      maker: ["Gretig kiezen heeft lineaire spijt: de spijt groeit evenredig met T. Een trucje is optimistisch beginnen, bijvoorbeeld alle schattingen op 1. Dan valt elke geprobeerde kast tegen en probeer je vanzelf de rest.", "Greedy choosing has linear regret: the regret grows in proportion to T. A trick is to start optimistically, for example with all estimates at 1. Then every machine you try disappoints and you try the rest automatically."]
    },
    {
      kop: ["Af en toe gokken", "Gambling now and then"],
      tekst: ["Kies nu in 1 op de 10 beurten een willekeurige kast, en anders de beste. Dan vind je kast 3 en win je 134 keer. Gok je in de helft van de beurten, dan win je 107 keer: je weet al lang welke kast het best is, maar blijft proberen. Alleen gokken geeft 97: gemiddeld 50 %. Wat het beste aantal is, hangt af van hoe lang je speelt. Heb je maar vijf beurten, dan loont zoeken nauwelijks; heb je er duizenden, dan wel.", "Now choose a random machine in 1 out of 10 turns, and otherwise the best one. Then you find machine 3 and win 134 times. If you gamble in half of the turns, you win 107 times: you have long known which machine is best, but keep trying. Only gambling gives 97: 50 % on average. What the best amount is depends on how long you play. With only five turns searching hardly pays; with thousands it does."],
      bouwer: ["Dit is ε-gretig met ε = 0,1. Te weinig gokken mist de beste kast, te veel gokken verspilt beurten aan kasten waarvan je al weet dat ze slechter zijn. Vaak laat men ε in de loop van de tijd zakken.", "This is ε-greedy with ε = 0.1. Gambling too little misses the best machine, gambling too much wastes turns on machines you already know are worse. Often ε is lowered over time."],
      maker: ["Met vaste ε blijft de spijt lineair groeien: je blijft altijd ε × T beurten gokken. Met ε die daalt als 1 ÷ t kan de spijt logaritmisch worden, maar dan moet je de schaal goed kiezen.", "With a fixed ε the regret keeps growing linearly: you always keep gambling ε × T turns. With ε decreasing like 1 ÷ t the regret can become logarithmic, but then you have to choose the scale well."]
    },
    {
      kop: ["Slimmer twijfelen", "Doubting more cleverly"],
      tekst: ["Willekeurig gokken probeert ook kasten waarvan je al zeker weet dat ze slecht zijn. Slimmer: geef een kast een bonus als je hem nog weinig hebt geprobeerd. Of loot per kast een kans uit hoe onzeker je erover bent, en speel de kast met het hoogste lot. Zo probeer je vooral wat nog de beste kán zijn. Websites doen dit ook, als ze twee versies van een knop uitproberen en de winnaar steeds vaker laten zien.", "Random gambling also tries machines you already know for sure are bad. Smarter: give a machine a bonus if you have tried it only a little. Or draw a probability for each machine from how uncertain you are about it, and play the machine with the highest draw. That way you mainly try what can still be the best. Websites do this too, when they try two versions of a button and show the winner more and more often."],
      bouwer: ["De bonus heet UCB (upper confidence bound): kies de kast met de hoogste Q + c × √(ln t ÷ N). Het loten heet Thompson-sampling. Websites gebruiken dit om te testen welke versie van een knop of advertentie het beter doet, terwijl ze al meer naar de betere sturen.", "The bonus is called UCB (upper confidence bound): choose the machine with the highest Q + c × √(ln t ÷ N). The drawing is called Thompson sampling. Websites use this to test which version of a button or advert does better, while already sending more people to the better one."],
      maker: ["UCB en Thompson-sampling halen logaritmische spijt, en dat is de best mogelijke orde (de grens van Lai en Robbins). Bij Thompson-sampling houd je per kast een bètaverdeling bij met parameters wins + 1 en verliezen + 1.", "UCB and Thompson sampling achieve logarithmic regret, and that is the best possible order (the Lai and Robbins bound). In Thompson sampling you keep a beta distribution for each machine with parameters wins + 1 and losses + 1."]
    },
    {
      kop: ["Verkennen in een grote wereld", "Exploring in a big world"],
      tekst: ["In een spel met duizenden plekken helpt willekeurig gokken weinig: je komt zelden ver genoeg om iets nieuws te vinden. Daarom beloont men soms nieuwsgierigheid: een extra puntje voor een plek die de robot nog niet kent, of die hij slecht kan voorspellen. Dan zoekt hij zelf het onbekende op. Ook dat kan ontsporen: een robot bleef eens gefascineerd voor een scherm met ruis staan, want daar was altijd iets nieuws te zien.", "In a game with thousands of places random gambling helps little: you rarely get far enough to find something new. That is why people sometimes reward curiosity: an extra point for a place the robot does not know yet, or that it predicts badly. Then it seeks out the unknown by itself. That can go off the rails too: a robot once stood fascinated in front of a screen of static, because there was always something new to see."],
      bouwer: ["Zo’n nieuwsgierigheidsbonus maakte spellen met heel spaarzame beloning oplosbaar, zoals een doolhofspel waarin je pas na tientallen goede stappen een eerste punt krijgt. Gewoon gokken kwam daar nooit verder dan de eerste kamer.", "Such a curiosity bonus made games with very sparse reward solvable, like a maze game in which you only get a first point after dozens of good steps. Plain gambling never got further than the first room there."],
      maker: ["Varianten zijn een telbonus β ÷ √N(s), een bonus voor de voorspelfout van een hulpnetwerk (random network distillation) en een entropiebonus die het beleid breed houdt. Valkuil: een televisie met ruis blijft altijd onvoorspelbaar en kan de robot eeuwig boeien.", "Variants are a count bonus β ÷ √N(s), a bonus for the prediction error of a helper network (random network distillation) and an entropy bonus that keeps the policy broad. Pitfall: a television with noise always stays unpredictable and can fascinate the robot forever."]
    },
    {
      kop: ["Reken het na: wat gokken kost", "Work it out: what gambling costs"],
      tekst: ["Stel dat de kasten in 20, 40 en 60 van de 100 beurten winnen, en je weet al welke de beste is. In 1000 beurten haal je dan 600 punten. Gok je in 1 op de 10 beurten willekeurig, dan speel je 900 keer de beste (540 punten) en 100 keer een willekeurige kast (gemiddeld 40 punten). Samen 580: gokken kost je 20 punten. Dat is de prijs van zeker weten dat er niets beters is.", "Suppose the machines win in 20, 40 and 60 out of 100 turns, and you already know which one is best. In 1000 turns you then get 600 points. If you gamble randomly in 1 of 10 turns, you play the best 900 times (540 points) and a random machine 100 times (40 points on average). Together 580: gambling costs you 20 points. That is the price of being sure there is nothing better."],
      bouwer: ["Met 10 procent gokken verlies je per beurt 0,1 × (0,6 − 0,4) = 0,02 punt, dus 20 punten op 1000 beurten. Dat is de prijs voor blijven verkennen. Daarom laten veel methoden het gokken langzaam afnemen als de schattingen zeker worden.", "With 10 per cent gambling you lose 0.1 × (0.6 − 0.4) = 0.02 points per turn, so 20 points over 1000 turns. That is the price of continuing to explore. That is why many methods let the gambling decrease slowly as the estimates become certain."],
      maker: ["Spijt (regret) bij vaste ε is lineair in T: ε · (μ* − μ̄) · T = 0,1 · 0,2 · 1000 = 20. Afnemende ε of UCB geeft logaritmische spijt, O(log T), wat asymptotisch optimaal is (Lai en Robbins).", "Regret at fixed ε is linear in T: ε · (μ* − μ̄) · T = 0.1 · 0.2 · 1000 = 20. Decreasing ε or UCB gives logarithmic regret, O(log T), which is asymptotically optimal (Lai and Robbins)."]
    }
  ],
  proef: {
    w: "diepGokkast",
    kop: ["Proefje: hoeveel durf je te gokken?", "Try it: how much do you dare to gamble?"],
    tekst: ["Drie kasten, 200 beurten. Kies hoe vaak je een willekeurige kast probeert, en zie hoe vaak je wint en welke kast je het meest speelde.", "Three machines, 200 turns. Choose how often you try a random machine, and see how often you win and which machine you played most."],
    opdracht: ["Win minstens 130 van de 200 beurten.", "Win at least 130 of the 200 turns."]
  },
  vragen: [
    {
      q: ["Een kast won 2 keer in 4 beurten, schatting 0,5. De vijfde beurt wint hij. Wat wordt de schatting?", "A machine won 2 times in 4 turns, estimate 0.5. The fifth turn it wins. What does the estimate become?"],
      opts: [
        ["0,6", "0.6"],
        ["1", "1"],
        ["0,75", "0.75"],
        ["0,5", "0.5"]
      ],
      a: 0,
      why: ["0,5 + (1 − 0,5) ÷ 5 = 0,6. Dat is ook gewoon 3 winsten in 5 beurten.", "0.5 + (1 − 0.5) ÷ 5 = 0.6. That is also simply 3 wins in 5 turns."]
    },
    {
      q: ["Waarom blijft wie nooit gokt soms bij de slechtste kast hangen?", "Why does someone who never gambles sometimes get stuck on the worst machine?"],
      opts: [
        ["De andere kasten blijven op 0 omdat hij ze nooit probeert", "The other machines stay at 0 because he never tries them"],
        ["De slechtste kast wint altijd in de eerste beurt", "The worst machine always wins in the first turn"],
        ["Zijn schatting van die kast is helemaal verkeerd", "His estimate of that machine is completely wrong"],
        ["Hij telt verliezen niet mee in het gemiddelde", "He does not count losses in the average"]
      ],
      a: 0,
      why: ["Wat je nooit probeert, kun je niet verbeteren. De schatting van de gespeelde kast klopt wel ongeveer.", "What you never try, you cannot improve. The estimate of the machine he played is about right."]
    },
    {
      q: ["Met de helft gokken win je 107 keer, terwijl 140 kan. Hoe groot is de spijt?", "Gambling half the time you win 107 times, while 140 is possible. How big is the regret?"],
      opts: [
        ["33", "33"],
        ["107", "107"],
        ["247", "247"],
        ["70", "70"]
      ],
      a: 0,
      why: ["Spijt is wat je met de beste kast had kunnen halen min wat je haalde: 140 − 107 = 33.", "Regret is what you could have got with the best machine minus what you got: 140 − 107 = 33."]
    },
    {
      q: ["Wat klopt er over slimmer verkennen?", "What is true about exploring more cleverly?"],
      opts: [
        ["Een bonus voor weinig geprobeerde kasten stuurt het proberen", "A bonus for rarely tried machines steers the trying"],
        ["Loten uit je twijfel probeert vooral wat nog de beste kan zijn", "Drawing from your doubt mainly tries what can still be the best"],
        ["Een extra puntje voor iets nieuws helpt in grote spellen", "An extra point for something new helps in big games"],
        ["Zo veel mogelijk gokken levert altijd het meest op", "Gambling as much as possible always yields the most"],
        ["Met een bonus hoef je nooit meer te verkennen", "With a bonus you never need to explore any more"]
      ],
      a: [0, 1, 2],
      why: ["UCB, Thompson-sampling en een nieuwsgierigheidsbonus richten het verkennen. Alleen gokken gaf 97 van de 140, en een bonus is juist een manier van verkennen.", "UCB, Thompson sampling and a curiosity bonus aim the exploring. Only gambling gave 97 of 140, and a bonus is itself a way of exploring."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Wie nooit iets anders probeert, blijft hangen bij het eerste geluk.", "Whoever never tries anything else gets stuck with the first luck."],
    ["Een beetje gokken vindt de beste keuze; te veel gokken verspilt beurten.", "A little gambling finds the best choice; too much gambling wastes turns."],
    ["Slimmer verkennen probeert vooral wat nog de beste kan zijn.", "Smarter exploring mainly tries what can still be the best."]
  ]
});
