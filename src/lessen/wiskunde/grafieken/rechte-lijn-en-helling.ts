import { les } from '../../les.ts';

export default les({
  slug: "wis-rechte-lijn-en-helling",
  titel: ["Rechte lijn en helling", "Straight line and slope"],
  doel: ["Ontdek wat een rechte lijn in een grafiek betekent, hoe je de helling uitrekent en wat het beginpunt zegt.", "Discover what a straight line in a graph means, how you work out the slope and what the starting point tells you."],
  leer: ["Een rechte lijn groeit bij elke gelijke stap evenveel. De helling zegt hoeveel er per stap bijkomt, zoals kilometer per uur of euro per kilowattuur. Waar de lijn de staande as raakt, staat wat je al had voordat je begon.", "A straight line grows by the same amount with every equal step. The slope says how much is added per step, like kilometres per hour or euros per kilowatt-hour. Where the line meets the vertical axis shows what you already had before you started."],
  kaarten: [
    {
      kop: ["Elke stap evenveel", "The same every step"],
      tekst: ["Een fietser die steeds 15 kilometer per uur rijdt, is na één uur 15 kilometer ver, na twee uur 30 en na drie uur 45. Teken je dat in een grafiek met de tijd liggend en de afstand staand, dan liggen de punten op een rechte lijn. Omdat je weet dat de lijn recht is, kun je ook verder kijken. Na vier uur is hij 60 kilometer ver, en na een half uur 7,5. Je hoeft dat niet te meten, zolang hij maar even hard blijft fietsen.", "A cyclist who keeps riding at 15 kilometres per hour is 15 kilometres away after one hour, 30 after two hours and 45 after three hours. If you draw that in a graph with time horizontal and distance vertical, the points lie on a straight line. Because you know the line is straight, you can also look ahead. After four hours the cyclist is 60 kilometres away, and after half an hour 7.5. You do not have to measure that, as long as they keep cycling at the same speed."],
      bouwer: ["Een lijn is recht als er bij elke gelijke stap naar rechts evenveel bijkomt. Hier is dat elk uur 15 kilometer.", "A line is straight if the same amount is added with every equal step to the right. Here that is 15 kilometres every hour."],
      maker: ["Een rechte lijn schrijf je als y = a × x + b. Voor de fietser is a = 15 en b = 0, dus y = 15 × x. De helling a vind je uit twee punten: a = Δy/Δx = (45 − 15)/(3 − 1) = 15. De eenheid is y per x, hier kilometer per uur.", "You write a straight line as y = a × x + b. For the cyclist a = 15 and b = 0, so y = 15 × x. You find the slope a from two points: a = Δy/Δx = (45 − 15)/(3 − 1) = 15. The unit is y per x, here kilometres per hour."]
    },
    {
      kop: ["Hoe steil: de helling", "How steep: the slope"],
      tekst: ["Hoe steil de lijn loopt, heet de helling. Je vindt hem door te kijken hoeveel de lijn stijgt als je één stap naar rechts gaat. Bij de fietser is de helling 15 kilometer per uur. Een snellere fietser geeft een steilere lijn. Stopt de fietser voor een boterham, dan komt er geen afstand bij en loopt de lijn vlak: de helling is dan nul. Zo zie je aan de lijn alleen al wanneer iemand hard reed, rustig reed of stilstond.", "How steeply the line runs is called the slope. You find it by looking at how much the line rises when you go one step to the right. For the cyclist the slope is 15 kilometres per hour. A faster cyclist gives a steeper line. If the cyclist stops for a sandwich, no distance is added and the line runs flat: the slope is then zero. So from the line alone you can see when someone rode hard, rode gently or stood still."],
      bouwer: ["Helling is hoeveel omhoog gedeeld door hoeveel opzij. Stijgt de lijn 45 kilometer over 3 uur, dan is de helling 45 ÷ 3 = 15 kilometer per uur. De eenheid is die van omhoog per die van opzij.", "Slope is how much up divided by how much across. If the line rises 45 kilometres over 3 hours, the slope is 45 ÷ 3 = 15 kilometres per hour. The unit is that of up per that of across."],
      maker: ["Een helling kan ook negatief zijn: dan daalt de lijn. Een accu die elk uur 8 procent leegloopt, heeft een helling van min 8 procent per uur.", "A slope can also be negative: then the line falls. A battery that runs down 8 percent every hour has a slope of minus 8 percent per hour."]
    },
    {
      kop: ["Waar de lijn begint", "Where the line starts"],
      tekst: ["Niet elke lijn begint bij nul. Je energierekening heeft vaste kosten van bijvoorbeeld 10 euro per maand, ook als je niets gebruikt. Daarna komt er per kilowattuur een bedrag bij. De lijn is recht, maar begint bij 10 euro in plaats van bij nul. Je ziet het ook bij een regenton waar al water in staat als de bui begint. Het water stijgt elk uur evenveel, maar de lijn begint niet onderaan. Kijk dus altijd eerst wat er op tijdstip nul al is.", "Not every line starts at zero. Your energy bill has fixed costs of, say, 10 euros a month, even if you use nothing. After that an amount is added per kilowatt-hour. The line is straight, but starts at 10 euros instead of at zero. You also see it with a rain barrel that already has water in it when the shower starts. The water rises by the same amount every hour, but the line does not start at the bottom. So always look first at what is already there at time zero."],
      bouwer: ["Het punt waar de lijn de staande as raakt, heet het beginpunt. In y = a × x + b is dat b. Bij de energierekening is b de vaste kosten en a de prijs per kilowattuur.", "The point where the line meets the vertical axis is called the starting point. In y = a × x + b that is b. For the energy bill, b is the fixed costs and a the price per kilowatt-hour."],
      maker: ["Twee contracten vergelijk je door hun lijnen te tekenen. Waar ze elkaar snijden, kosten ze evenveel; aan de ene kant is het ene goedkoper, aan de andere kant het andere.", "You compare two contracts by drawing their lines. Where they cross, they cost the same; on one side one is cheaper, on the other side the other."]
    },
    {
      kop: ["Helling als prijs", "Slope as a price"],
      tekst: ["Bij kosten is de helling een prijs. Kost een kilowattuur 0,30 euro, dan stijgt de lijn 30 cent voor elk kilowattuur naar rechts. Bij 0,40 euro is de lijn steiler. Een steilere lijn betekent: elk extra kilowattuur kost meer. Zo kun je twee aanbiedingen vergelijken door alleen naar de lijnen te kijken. De steilste is de duurste per stuk. Een vlakke lijn betekent dat extra gebruik niets kost, zoals bij een abonnement met onbeperkt bellen.", "With costs, the slope is a price. If a kilowatt-hour costs 0.30 euros, the line rises 30 cents for every kilowatt-hour to the right. At 0.40 euros the line is steeper. A steeper line means: every extra kilowatt-hour costs more. This lets you compare two offers just by looking at the lines. The steepest is the most expensive per unit. A flat line means extra use costs nothing, as with a subscription with unlimited calls."],
      bouwer: ["Kijk naar 100 kilowattuur: bij 0,30 euro kost dat 30 euro, bij 0,40 euro 40 euro. Het verschil wordt groter naarmate je meer gebruikt, omdat de lijnen uit elkaar lopen.", "Look at 100 kilowatt-hours: at 0.30 euros that costs 30 euros, at 0.40 euros 40 euros. The difference grows the more you use, because the lines spread apart."],
      maker: ["Bij een contract waarbij de prijs elk uur verandert, is de lijn van je kosten niet meer recht. Hij is steil op dure uren en vlak op goedkope uren.", "With a contract where the price changes every hour, the line of your costs is no longer straight. It is steep during expensive hours and flat during cheap hours."]
    },
    {
      kop: ["De helling uit een grafiek halen", "Getting the slope from a graph"],
      tekst: ["Heb je alleen de grafiek, dan haal je de helling er zelf uit. Kies twee punten ver uit elkaar op de lijn. Kijk hoeveel ze in hoogte verschillen en hoeveel opzij, en deel die twee door elkaar. Hoe verder de punten uit elkaar, hoe preciezer. Dat komt doordat je bij aflezen altijd een beetje misgaat. Zit je er één streepje naast op een stuk van twee streepjes, dan is dat veel. Op een stuk van honderd streepjes merk je er bijna niets van.", "If you only have the graph, you get the slope from it yourself. Choose two points far apart on the line. Look at how much they differ in height and how much across, and divide one by the other. The further apart the points, the more precise. That is because you are always slightly off when reading a graph. If you are one mark out over a stretch of two marks, that is a lot. Over a stretch of a hundred marks you hardly notice."],
      bouwer: ["Een auto staat na een kwartier op 20 kilometer en na een uur en een kwartier op 50 kilometer. De helling is 30 kilometer in één uur, dus 30 kilometer per uur.", "A car is at 20 kilometres after a quarter of an hour and at 50 kilometres after an hour and a quarter. The slope is 30 kilometres in one hour, so 30 kilometres per hour."],
      maker: ["Bij een kromme lijn heeft elk punt zijn eigen helling. Die vind je door een rechte lijn te tekenen die de kromme daar net raakt. Dat is het idee achter de afgeleide.", "On a curved line every point has its own slope. You find it by drawing a straight line that just touches the curve there. That is the idea behind the derivative."]
    },
    {
      kop: ["Een lijn die daalt", "A line that falls"],
      tekst: ["Niet elke lijn gaat omhoog. Een telefoon die per uur 8 procent accu verbruikt, begint bij 100 en zakt elk uur 8 lager: 92, 84, 76. Dat is ook een rechte lijn, maar hij loopt naar beneden. De helling is dan negatief: min 8 per uur. Waar de lijn de nul raakt, is de accu leeg. Hier is dat na 12,5 uur. Loopt de telefoon ineens sneller leeg, dan knikt de lijn en wordt hij steiler.", "Not every line goes up. A phone that uses 8 percent battery per hour starts at 100 and drops 8 lower every hour: 92, 84, 76. That is also a straight line, but it goes down. The slope is then negative: minus 8 per hour. Where the line touches zero, the battery is empty. Here that is after 12.5 hours. If the phone suddenly drains faster, the line bends and becomes steeper."],
      bouwer: ["Het punt waar de lijn de liggende as raakt, vind je door het begingetal te delen door de helling: 100 gedeeld door 8 is 12,5. Zo reken je uit wanneer een tank leeg is of een voorraad op raakt, zolang het verbruik gelijk blijft.", "You find the point where the line touches the horizontal axis by dividing the starting number by the slope: 100 divided by 8 is 12.5. That is how you work out when a tank is empty or a supply runs out, as long as the use stays the same."],
      maker: ["De lijn is y = 100 − 8x; het nulpunt ligt bij x = 100/8 = 12,5. Een accu ontlaadt in werkelijkheid niet helemaal lineair: de spanning zakt aan het eind sneller, en de telefoon schat het percentage met een model. De rechte lijn is een benadering die bij gelijk gebruik goed werkt.", "The line is y = 100 − 8x; the zero point is at x = 100/8 = 12.5. In reality a battery does not discharge quite linearly: the voltage drops faster at the end, and the phone estimates the percentage with a model. The straight line is an approximation that works well with even use."]
    },
    {
      kop: ["Waar twee lijnen elkaar kruisen", "Where two lines cross"],
      tekst: ["Een ledlamp kost meer in de winkel dan een gloeilamp, maar gebruikt veel minder stroom. Teken je de totale kosten van allebei tegen het aantal branduren, dan krijg je twee rechte lijnen. De gloeilamp begint lager maar stijgt steiler. Ergens kruisen de lijnen: vanaf dat punt is de ledlamp goedkoper. Daar heb je de extra prijs terugverdiend. Zo’n kruispunt zoek je ook bij zonnepanelen of een zuinige koelkast.", "An LED lamp costs more in the shop than an incandescent bulb, but uses much less power. If you draw the total costs of both against the number of hours burned, you get two straight lines. The bulb starts lower but rises more steeply. Somewhere the lines cross: from that point the LED lamp is cheaper. There you have earned back the extra price. You look for such a crossing point with solar panels or an efficient fridge too."],
      bouwer: ["Het kruispunt reken je uit door het verschil in beginprijs te delen door het verschil in helling. Kost de ledlamp 4 euro meer en scheelt hij 1,5 cent per uur, dan is dat na zo’n 270 uur: een paar maanden.", "You calculate the crossing point by dividing the difference in starting price by the difference in slope. If the LED lamp costs 4 euros more and saves 1.5 cents per hour, that is after about 270 hours: a few months."],
      maker: ["Twee lijnen y = a₁ × x + b₁ en y = a₂ × x + b₂ kruisen bij x = (b₂ − b₁) / (a₁ − a₂). In bedrijfskunde heet dit het break-evenpunt en de x de terugverdientijd. Bij gelijke hellingen lopen de lijnen evenwijdig en is er geen kruispunt: dan wint altijd de lijn die lager begint.", "Two lines y = a₁ × x + b₁ and y = a₂ × x + b₂ cross at x = (b₂ − b₁) / (a₁ − a₂). In business this is called the break-even point and x the payback time. With equal slopes the lines run parallel and there is no crossing point: then the line that starts lower always wins."]
    }
  ],
  proef: {
    w: "wisHelling",
    kop: ["Leg de lijn over de stippellijn", "Lay the line over the dotted line"],
    tekst: ["De grafiek laat de kosten van stroom zien, met kilowattuur liggend en euro staand. Schuif de vaste kosten en de prijs per kilowattuur tot jouw lijn precies over de stippellijn ligt.", "The graph shows the cost of electricity, with kilowatt-hours horizontal and euros vertical. Slide the fixed costs and the price per kilowatt-hour until your line lies exactly over the dotted line."],
    opdracht: ["Leg je lijn bij alle drie de rondes precies goed.", "Get your line exactly right in all three rounds."]
  },
  vragen: [
    {
      q: ["Een lijn stijgt 60 kilometer in 4 uur. Wat is de helling?", "A line rises 60 kilometres in 4 hours. What is the slope?"],
      opts: [["4 kilometer per uur", "4 kilometres per hour"], ["15 kilometer per uur", "15 kilometres per hour"], ["60 kilometer per uur", "60 kilometres per hour"], ["240 kilometer per uur", "240 kilometres per hour"]],
      a: 1,
      why: ["Helling is omhoog gedeeld door opzij: 60 ÷ 4 = 15 kilometer per uur.", "Slope is up divided by across: 60 ÷ 4 = 15 kilometres per hour."]
    },
    {
      q: ["Contract A kost 5 euro vast per maand plus 0,40 euro per kilowattuur. Contract B kost 15 euro vast plus 0,30 euro per kilowattuur. Bij hoeveel kilowattuur per maand kosten ze evenveel?", "Contract A costs 5 euros fixed per month plus 0.40 euros per kilowatt-hour. Contract B costs 15 euros fixed plus 0.30 euros per kilowatt-hour. At how many kilowatt-hours a month do they cost the same?"],
      opts: [["10", "10"], ["50", "50"], ["100", "100"], ["150", "150"]],
      a: 2,
      why: ["B begint 10 euro hoger, maar elk kilowattuur kost bij B 0,10 euro minder. Na 100 kilowattuur is dat ingehaald: allebei 45 euro.", "B starts 10 euros higher, but every kilowatt-hour costs 0.10 euros less with B. After 100 kilowatt-hours that has been made up: both 45 euros."]
    },
    {
      q: ["Welke zinnen over een rechte lijn kloppen?", "Which sentences about a straight line are true?"],
      opts: [
        ["Bij elke stap opzij komt er evenveel bij", "Every step across adds the same amount"],
        ["Een steilere lijn heeft een grotere helling", "A steeper line has a bigger slope"],
        ["Een rechte lijn begint altijd bij nul", "A straight line always starts at zero"],
        ["Een rechte lijn wordt steeds steiler", "A straight line keeps getting steeper"]
      ],
      a: [0, 1],
      why: ["Een rechte lijn heeft overal dezelfde helling. Waar hij begint, hangt af van het vaste deel, zoals vaste kosten.", "A straight line has the same slope everywhere. Where it starts depends on the fixed part, like fixed costs."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een rechte lijn groeit bij elke gelijke stap opzij evenveel.", "A straight line grows by the same amount with every equal step across."],
    ["De helling is hoeveel omhoog gedeeld door hoeveel opzij, zoals kilometer per uur of euro per kilowattuur.", "The slope is how much up divided by how much across, like kilometres per hour or euros per kilowatt-hour."],
    ["Waar de lijn de staande as raakt, staat wat je al had, zoals vaste kosten.", "Where the line meets the vertical axis shows what you already had, like fixed costs."]
  ]
});
