import { les } from '../../les';

export default les({
  slug: "ai-fiets-raden",
  titel: ["Raad de twee getallen", "Guess the two numbers"],
  doel: ["Bouw een model van maar twee getallen, stel ze met de hand in en meet hoe ver je ernaast zit.", "Build a model of just two numbers, set them by hand and measure how far off you are."],
  leer: ["Het fietsmodel is een lijn met twee getallen: minuten per kilometer en vaste minuten. Je ziet hoe goed de lijn past aan de fout, één getal dat kleiner wordt als het model beter bij de ritten past.", "The cycling model is a line with two numbers: minutes per kilometre and fixed minutes. You see how well the line fits by the error, one number that gets smaller as the model fits the rides better."],
  kaarten: [
    {
      kop: ["De punten liggen bijna op een lijn", "The dots lie almost on a line"],
      tekst: ["Kijk nog eens naar de vijf ritten. Hoe verder je fietst, hoe langer het duurt, en dat gaat heel gelijkmatig. Je zou er bijna een liniaal langs kunnen leggen. Dat is precies ons model: een rechte lijn die zo dicht mogelijk langs alle punten loopt. Voor elke afstand lees je dan op de lijn de tijd af. Teken ze maar eens op ruitjespapier, met de kilometers onderaan en de minuten opzij.", "Look at the five rides again. The further you cycle, the longer it takes, and it goes up very evenly. You could almost lay a ruler along them. That is exactly our model: a straight line that runs as close as possible to all the dots. For any distance you then read the time off the line. Just draw them on squared paper, with the kilometres along the bottom and the minutes up the side."],
      bouwer: ["We kiezen zelf de vorm van het model: een rechte lijn. Het model kan daarna alleen nog bepalen waar de lijn loopt. Bij punten die in een bocht liggen, past een rechte lijn nooit goed, hoe lang je ook oefent.", "We choose the shape of the model ourselves: a straight line. After that the model can only decide where the line runs. With dots that lie in a curve, a straight line never fits well, however long you practise."],
      maker: ["De keuze voor een rechte lijn is een aanname: elke extra kilometer kost evenveel tijd. Voor korte ritten klopt dat aardig. De vorm kiezen doet de maker, de getallen kiezen doet het trainen. Bij een netwerk is de opbouw in lagen net zo’n keuze vooraf.", "Choosing a straight line is an assumption: every extra kilometre costs the same amount of time. For short rides that is fairly true. The maker chooses the shape, training chooses the numbers. With a network the build in layers is the same kind of choice made beforehand."]
    },
    {
      kop: ["Twee getallen, meer niet", "Two numbers, nothing more"],
      tekst: ["Zo’n lijn leg je vast met twee getallen. Het eerste zegt hoeveel minuten elke kilometer kost. Het tweede zegt hoeveel minuten er altijd bij komen, ook als je maar een klein stukje fietst: fiets pakken, wegzetten, op slot. De tijd is dus: minuten per kilometer keer de afstand, plus de vaste minuten. Bij een taxi werkt het net zo: een vast bedrag om in te stappen, en daarna een bedrag per kilometer.", "You fix such a line with two numbers. The first says how many minutes each kilometre costs. The second says how many minutes are always added, even if you only cycle a short way: getting the bike, parking it, locking it. So the time is: minutes per kilometre times the distance, plus the fixed minutes. A taxi works the same way: a fixed amount to get in, and then an amount per kilometre."],
      bouwer: ["Deze twee getallen zijn de parameters van het model. Het eerste bepaalt hoe steil de lijn loopt, het tweede waar hij begint bij 0 kilometer. Meer zit er niet in: wie de twee getallen weet, heeft het hele model.", "These two numbers are the parameters of the model. The first decides how steep the line is, the second where it starts at 0 kilometres. There is nothing more in it: whoever knows the two numbers has the whole model."],
      maker: ["ŷ = a·x + b, met a in minuten per kilometer en b in minuten. Dit is een neuron met één ingang, gewicht a en verschuiving b (bias), zonder drempel erachter. Een groot taalmodel bestaat uit miljarden van zulke getallen, met bochten ertussen.", "ŷ = a·x + b, with a in minutes per kilometre and b in minutes. This is a neuron with one input, weight a and offset b (bias), without a threshold after it. A big language model consists of billions of such numbers, with bends in between."]
    },
    {
      kop: ["Reken één rit na", "Work out one ride"],
      tekst: ["Stel, je raadt 4 minuten per kilometer en 1 vaste minuut. Voor de rit van 5 kilometer zegt het model dan 4 × 5 + 1 = 21 minuten. In het echt duurde hij 22 minuten, dus het model zit er 1 minuut naast. Voor de rit van 3 kilometer zegt het 13, en dat klopt precies. Doe het zelf ook voor de rit van 1 kilometer: dan komt er 5 uit, en in het echt was het 6. Eén ernaast is niet erg; je zoekt een lijn die overal ongeveer klopt.", "Say you guess 4 minutes per kilometre and 1 fixed minute. For the ride of 5 kilometres the model then says 4 × 5 + 1 = 21 minutes. In reality it took 22 minutes, so the model is off by 1 minute. For the ride of 3 kilometres it says 13, and that is exactly right. Do it yourself for the ride of 1 kilometre too: that gives 5, and in reality it was 6. One off is not bad; you are looking for a line that is about right everywhere."],
      heel: ['bouwer'], bouwer: ["Met 4 en 1 voorspelt het model 5, 9, 13, 21 en 25 minuten. Gemeten is 6, 10, 13, 22 en 25. Drie keer zit het er 1 minuut naast en twee keer klopt het. Steeds aan dezelfde kant: het model zegt te weinig. Dat is een aanwijzing dat het vaste getal omhoog mag.", "With 4 and 1 the model predicts 5, 9, 13, 21 and 25 minutes. Measured were 6, 10, 13, 22 and 25. Three times it is off by 1 minute and twice it is right. Always on the same side: the model says too little. That is a hint that the fixed number may go up."],
      maker: ["Het verschil e = ŷ − y heet het residu. Voor a = 4 en b = 1 zijn de residuen −1, −1, 0, −1 en 0. Hun gemiddelde is −0,6 en dus niet nul. Bij de beste lijn is het gemiddelde residu altijd precies 0.", "The difference e = ŷ − y is called the residual. For a = 4 and b = 1 the residuals are −1, −1, 0, −1 and 0. Their average is −0.6, so not zero. With the best line the average residual is always exactly 0."]
    },
    {
      kop: ["Eén getal voor alle ritten", "One number for all rides"],
      tekst: ["Een lijn die voor één rit klopt, kan bij een andere ver mis zitten. Daarom kijk je naar alle ritten samen. Neem van elke rit het verschil, doe dat keer zichzelf en neem het gemiddelde. Dat getal heet de fout. Bij 4 en 1 is dat 1 + 1 + 0 + 1 + 0 = 3, gedeeld door 5 ritten is 0,6. Door het verschil met zichzelf te vermenigvuldigen telt te veel even zwaar als te weinig, en een grote misser extra.", "A line that is right for one ride can be far off for another. That is why you look at all rides together. Take the difference for each ride, multiply it by itself and take the average. That number is called the error. With 4 and 1 that is 1 + 1 + 0 + 1 + 0 = 3, divided by 5 rides is 0.6. By multiplying the difference by itself, too much counts as heavily as too little, and a big miss counts extra."],
      bouwer: ["Keer zichzelf heeft twee voordelen. Te veel en te weinig tellen allebei als fout, want min keer min wordt plus. En één grote misser weegt zwaarder dan veel kleine: 5 minuten ernaast telt voor 25, vijf keer 1 minuut maar voor 5.", "Multiplying by itself has two advantages. Too much and too little both count as error, because minus times minus becomes plus. And one big miss weighs more than many small ones: 5 minutes off counts as 25, five times 1 minute only as 5."],
      maker: ["Dit is de gemiddelde kwadratische fout: L = (1/n)·Σ(a·xᵢ + b − yᵢ)². De eenheid is minuten in het kwadraat. Neem de wortel voor een getal in minuten: √0,6 is ongeveer 0,8. Een maker kiest de foutmaat zelf, en daarmee kiest hij wat het model belangrijk vindt.", "This is the mean squared error: L = (1/n)·Σ(a·xᵢ + b − yᵢ)². The unit is minutes squared. Take the root for a number in minutes: √0.6 is about 0.8. A maker chooses the error measure, and with that chooses what the model finds important."]
    },
    {
      kop: ["Draaien tot het past", "Turning until it fits"],
      tekst: ["Nu kun je zoeken. Verander één getal, kijk of de fout kleiner wordt, en ga door zolang het helpt. Wordt hij groter, dan draai je terug. Dat gaat goed met twee getallen. Bij een model met miljoenen getallen lukt het zo nooit. Daarom laat je in de volgende les het model zelf zoeken. Probeer het eerst met de hand: 4 en 2 in plaats van 4 en 1 maakt de fout meteen een stuk kleiner.", "Now you can search. Change one number, see whether the error gets smaller, and carry on as long as it helps. If it gets bigger, you turn back. That works with two numbers. With a model of millions of numbers it never would. That is why in the next lesson you let the model search by itself. Try it by hand first: 4 and 2 instead of 4 and 1 makes the error a good deal smaller at once."],
      bouwer: ["De twee getallen hangen samen. Maak je de lijn steiler, dan moet het vaste getal vaak omlaag om weer te passen. Eén getal helemaal goed zetten en dan pas het andere, werkt daarom niet: je moet ze om de beurt een beetje bijstellen.", "The two numbers are linked. If you make the line steeper, the fixed number often has to go down to fit again. So setting one number perfectly and only then the other does not work: you have to adjust them a little in turn."],
      maker: ["Voor een rechte lijn bestaat een formule die de beste a en b meteen geeft, de kleinste-kwadratenmethode: hier a = 3,87 en b = 2,03, met een fout van 0,18. Voor netwerken bestaat zo’n formule niet. Daar moet je stap voor stap zoeken.", "For a straight line there is a formula that gives the best a and b at once, the method of least squares: here a = 3.87 and b = 2.03, with an error of 0.18. For networks no such formula exists. There you have to search step by step."]
    }
  ],
  proef: {
    w: "fietsraden",
    kop: ["Proefje: leg de lijn goed", "Try it: put the line in place"],
    tekst: ["Draai aan de twee getallen van het model. De stippellijnen laten zien hoeveel het model er bij elke rit naast zit.", "Turn the two numbers of the model. The dotted lines show how far off the model is for each ride."],
    opdracht: ["Maak de fout zo klein dat de lijn vlak langs alle ritten loopt.", "Make the error so small that the line runs right along all the rides."]
  },
  vragen: [
    {
      q: ["Een model zegt 4 minuten per kilometer en 2 vaste minuten. Hoe lang duurt een rit van 6 kilometer volgens het model?", "A model says 4 minutes per kilometre and 2 fixed minutes. How long does a ride of 6 kilometres take according to the model?"],
      opts: [
        ["26 minuten", "26 minutes"],
        ["24 minuten", "24 minutes"],
        ["12 minuten", "12 minutes"],
        ["36 minuten", "36 minutes"]
      ],
      a: 0,
      why: ["4 × 6 = 24, en daar komen de 2 vaste minuten bij.", "4 × 6 = 24, and the 2 fixed minutes are added."]
    },
    {
      q: ["Waar staan de vaste minuten voor?", "What do the fixed minutes stand for?"],
      opts: [
        ["Tijd die elke rit kost, zoals de fiets op slot zetten", "Time every ride costs, such as locking the bike"],
        ["De tijd die je per kilometer nodig hebt als het waait", "The time you need per kilometre when it is windy"],
        ["Het aantal minuten dat het model mag oefenen", "The number of minutes the model may practise"],
        ["De langste rit die je gemeten hebt", "The longest ride you have measured"]
      ],
      a: 0,
      why: ["Ook bij een heel korte rit pak je je fiets en zet je hem weg.", "Even on a very short ride you get your bike and put it away."]
    },
    {
      q: ["Waarom doe je elk verschil keer zichzelf?", "Why do you multiply each difference by itself?"],
      opts: [
        ["Te veel en te weinig tellen zo allebei mee", "Too much and too little both count that way"],
        ["Dan komt er altijd precies nul uit", "Then the result is always exactly zero"],
        ["Dan hoef je veel minder ritten te meten voor een goed model", "Then you need to measure far fewer rides for a good model"],
        ["Dan loopt de lijn vanzelf steiler", "Then the line gets steeper by itself"]
      ],
      a: 0,
      why: ["Zonder die stap kan een model met twee grote missers aan verschillende kanten foutloos lijken.", "Without that step a model with two big misses on different sides can look flawless."]
    }
  ],
  kern: [
    ["Dit model is een lijn met twee getallen: per kilometer en vast.", "This model is a line with two numbers: per kilometre and fixed."],
    ["De fout is het gemiddelde van elk verschil keer zichzelf.", "The error is the average of each difference times itself."],
    ["Hoe kleiner de fout, hoe beter de lijn bij de ritten past.", "The smaller the error, the better the line fits the rides."]
  ]
});
