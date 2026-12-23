import { les } from '../../les';

export default les({
  slug: "ai-fiets-trainen",
  titel: ["Laat het model zelf leren", "Let the model learn by itself"],
  doel: ["Zie hoe het model zijn twee getallen zelf vindt, door honderden kleine stapjes naar een kleinere fout.", "See how the model finds its two numbers by itself, through hundreds of small steps towards a smaller error."],
  leer: ["Trainen is steeds hetzelfde herhalen: voorspellen, kijken hoe ver je ernaast zit en de getallen een stapje verschuiven. Na honderden stappen zakt de fout bijna niet meer. Een te grote stap schiet door, en dan wordt het steeds erger.", "Training is repeating the same thing: predicting, seeing how far off you are and shifting the numbers a step. After hundreds of steps the error hardly drops any more. A step that is too big overshoots, and then it gets worse and worse."],
  kaarten: [
    {
      kop: ["Het model begint bij nul", "The model starts at zero"],
      tekst: ["In het begin weet het model niets. Allebei de getallen staan op 0, dus het zegt bij elke rit: 0 minuten. De lijn ligt plat op de bodem en de fout is enorm: ruim 282. Dat geeft niet. Het model hoeft alleen te ontdekken welke kant het op moet, en daar heeft het de ritten voor. Grote modellen beginnen met willekeurige getallen in plaats van nullen, maar het idee is gelijk: eerst onzin, dan steeds minder onzin.", "At first the model knows nothing. Both numbers are 0, so it says for every ride: 0 minutes. The line lies flat on the bottom and the error is huge: over 282. That does not matter. The model only has to find out which way to go, and it has the rides for that. Big models start with random numbers instead of zeros, but the idea is the same: first nonsense, then less and less nonsense."],
      heel: ['maker'], bouwer: ["Met 0 en 0 is het verschil bij elke rit gewoon de gemeten tijd: 6, 10, 13, 22 en 25. In het kwadraat is dat 36, 100, 169, 484 en 625, samen 1.414. Gedeeld door vijf ritten is de fout 282,8.", "With 0 and 0 the difference for every ride is simply the measured time: 6, 10, 13, 22 and 25. Squared that is 36, 100, 169, 484 and 625, together 1,414. Divided by five rides the error is 282.8."],
      maker: ["Startpunt: a₀ = 0, b₀ = 0, L = 282,8. Voor een rechte lijn maakt het startpunt niet uit, want de fout heeft de vorm van één kom met één bodem. Bij een netwerk maakt het wel uit: daar begin je met kleine toevallige getallen.", "Starting point: a₀ = 0, b₀ = 0, L = 282.8. For a straight line the starting point does not matter, because the error has the shape of one bowl with one bottom. For a network it does matter: there you start with small random numbers."]
    },
    {
      kop: ["Welke kant op?", "Which way?"],
      tekst: ["Het model zegt bij elke rit te weinig. Dan moeten de getallen omhoog, dat snap je zo. De computer rekent het precies uit: hoeveel verandert de fout als ik dit getal een heel klein beetje groter maak? Wordt de fout kleiner, dan gaat het getal omhoog. Wordt hij groter, dan gaat het omlaag. Het is als in de mist een berg af lopen: je ziet het dal niet, maar je voelt met je voet waar het naar beneden gaat.", "The model says too little for every ride. So the numbers have to go up, you can see that at once. The computer works it out precisely: how much does the error change if I make this number a tiny bit bigger? If the error gets smaller, the number goes up. If it gets bigger, the number goes down. It is like walking down a hill in fog: you cannot see the valley, but you feel with your foot which way is down."],
      bouwer: ["Het is als lopen in de mist op een berg: je ziet het dal niet, maar je voelt onder je voeten welke kant omlaag gaat. Elke stap zet je die kant op. Voor elk getal van het model rekent de computer zo’n richting uit, en ook hoe steil het daar is.", "It is like walking on a mountain in the mist: you cannot see the valley, but under your feet you feel which way goes down. You take each step that way. For each number of the model the computer works out such a direction, and also how steep it is there."],
      maker: ["De richting is de afgeleide van de fout: ∂L/∂a = (2/n)·Σeᵢxᵢ en ∂L/∂b = (2/n)·Σeᵢ. Bij de start is dat −130 en −30,4. Het minteken zegt: omhoog met het getal is omlaag met de fout. De twee samen heten de gradiënt.", "The direction is the derivative of the error: ∂L/∂a = (2/n)·Σeᵢxᵢ and ∂L/∂b = (2/n)·Σeᵢ. At the start that is −130 and −30.4. The minus sign says: up with the number is down with the error. The two together are called the gradient."]
    },
    {
      kop: ["Eén stap nagerekend", "One step worked out"],
      tekst: ["Na de eerste kleine stap staan de getallen op 1,3 minuut per kilometer en 0,3 vaste minuten. De rit van 5 kilometer duurt volgens het model nu 1,3 × 5 + 0,3 = 6,8 minuten. Nog lang geen 22, maar beter dan 0. De fout is meer dan gehalveerd: van 282,8 naar 132,7. Daarna begint alles opnieuw. Precies dat rondje, kijken hoe fout het is en dan bijstellen, is wat mensen trainen noemen.", "After the first small step the numbers are 1.3 minutes per kilometre and 0.3 fixed minutes. According to the model the ride of 5 kilometres now takes 1.3 × 5 + 0.3 = 6.8 minutes. Still far from 22, but better than 0. The error is more than halved: from 282.8 to 132.7. Then it all starts again. Exactly that loop, seeing how wrong it is and then adjusting, is what people call training."],
      bouwer: ["De stap is de richting keer een klein getal, de stapgrootte. Voor minuten per kilometer was de richting 130 en de stapgrootte 0,01. Dat geeft 130 × 0,01 = 1,3. Voor de vaste minuten was het 30,4 × 0,01 = 0,3.", "The step is the direction times a small number, the step size. For minutes per kilometre the direction was 130 and the step size 0.01. That gives 130 × 0.01 = 1.3. For the fixed minutes it was 30.4 × 0.01 = 0.3."],
      maker: ["a₁ = 0 − 0,01·(−130) = 1,30 en b₁ = 0 − 0,01·(−30,4) = 0,304. De volgende stappen geven a = 2,19 en 2,80, met een fout van 62,4 en 29,5. De stappen worden vanzelf kleiner, want bij een kleinere fout is de gradiënt ook kleiner.", "a₁ = 0 − 0.01·(−130) = 1.30 and b₁ = 0 − 0.01·(−30.4) = 0.304. The next steps give a = 2.19 and 2.80, with an error of 62.4 and 29.5. The steps get smaller by themselves, because with a smaller error the gradient is smaller too."]
    },
    {
      kop: ["En dan honderden keren", "And then hundreds of times"],
      tekst: ["Na 10 stappen past de lijn al aardig: de fout is nog maar 0,58. Daarna gaat het langzaam. Na 500 stappen staan de getallen op 3,9 minuten per kilometer en 1,9 vaste minuten, met een fout van 0,19. Kleiner dan 0,18 kan niet, want de ritten liggen niet precies op één lijn. Stoppen mag dus. Het is net als een radio afstemmen: eerst draai je flink, en op het laatst alleen nog een haartje.", "After 10 steps the line already fits nicely: the error is only 0.58. After that it goes slowly. After 500 steps the numbers are 3.9 minutes per kilometre and 1.9 fixed minutes, with an error of 0.19. Smaller than 0.18 is impossible, because the rides do not lie exactly on one line. So you may stop. It is like tuning a radio: first you turn a lot, and at the end only a hair."],
      bouwer: ["Eerst wordt vooral het getal per kilometer goed, want dat heeft de meeste invloed op de fout. De vaste minuten kruipen er langzaam achteraan. Je stopt als de fout bijna niet meer zakt, niet als hij nul is. Nul haal je alleen als elke meting perfect is.", "First mainly the number per kilometre gets right, because it has the most influence on the error. The fixed minutes slowly creep along behind. You stop when the error hardly drops any more, not when it is zero. You only reach zero if every measurement is perfect."],
      maker: ["De kom is langgerekt: steil in de ene richting, vlak in de andere. Daardoor leert a snel en b traag. Schaal je de afstand eerst, bijvoorbeeld door het gemiddelde eraf te halen, dan wordt de kom ronder en zijn veel minder stappen nodig.", "The bowl is stretched: steep in one direction, flat in the other. That is why a learns fast and b slowly. If you scale the distance first, for example by subtracting the average, the bowl becomes rounder and far fewer steps are needed."]
    },
    {
      kop: ["Een te grote stap", "A step that is too big"],
      tekst: ["Waarom geen grotere stappen, dan ben je toch eerder klaar? Tot een zekere grens klopt dat. Daarboven spring je over het dal heen, en land je aan de andere kant nog hoger. De volgende sprong is nog groter. De fout loopt dan op tot in de miljoenen. Zie je de fout stijgen, neem dan een kleinere stap. Te klein is ook niet goed: dan ben je na duizend stappen nog steeds onderweg.", "Why not take bigger steps, so you are done sooner? Up to a certain limit that is true. Above it you jump across the valley and land even higher on the other side. The next jump is bigger still. The error then rises into the millions. If you see the error rising, take a smaller step. Too small is no good either: then after a thousand steps you are still on your way."],
      bouwer: ["Bij onze ritten ligt de grens rond 0,06. Met 0,03 is het model na honderd stappen klaar, met 0,01 duurt het langer. Met 0,08 gaat de fout van 283 naar 657, dan 1.528, dan 3.554. Bij langere ritten ligt de grens lager, want grote getallen geven een steilere helling.", "With our rides the limit is around 0.06. With 0.03 the model is done after a hundred steps, with 0.01 it takes longer. With 0.08 the error goes from 283 to 657, then 1,528, then 3,554. With longer rides the limit is lower, because big numbers give a steeper slope."],
      maker: ["De grens is 2 gedeeld door de sterkste kromming van de fout, hier 2/31,6 = 0,063. Net daaronder schommelt het model heen en weer maar komt het er wel. Bij grote netwerken is die kromming niet vooraf bekend en verandert hij tijdens het trainen. Makers proberen daarom een paar stapgroottes uit.", "The limit is 2 divided by the strongest curvature of the error, here 2/31.6 = 0.063. Just below it the model swings back and forth but does get there. With big networks that curvature is not known beforehand and changes during training. That is why makers try out a few step sizes."]
    }
  ],
  proef: {
    w: "fietstrainen",
    kop: ["Proefje: laat het model oefenen", "Try it: let the model practise"],
    tekst: ["Zet eerst een paar losse stappen en kijk hoe de lijn beweegt. Laat het model daarna honderd stappen achter elkaar zetten. Probeer ook de grote stap.", "First take a few single steps and watch how the line moves. Then let the model take a hundred steps in a row. Try the big step too."],
    opdracht: ["Laat het model oefenen tot de fout bijna niet meer zakt.", "Let the model practise until the error hardly drops any more."]
  },
  vragen: [
    {
      q: ["Wat doet het model bij elke leerstap? Zet het op volgorde.", "What does the model do in each learning step? Put it in order."],
      opts: [
        ["Voor elke rit een tijd voorspellen", "Predict a time for every ride"],
        ["Kijken hoe ver het ernaast zit", "See how far off it is"],
        ["Uitrekenen welke kant elk getal op moet", "Work out which way each number must go"],
        ["De twee getallen een klein stukje verschuiven", "Shift the two numbers a little"]
      ],
      why: ["Daarna begint het opnieuw, met de nieuwe getallen.", "Then it starts again, with the new numbers."],
      kind: "order"
    },
    {
      q: ["De fout gaat van 283 naar 657 en dan naar 1.528. Wat is er aan de hand?", "The error goes from 283 to 657 and then to 1,528. What is going on?"],
      opts: [
        ["De stappen zijn te groot", "The steps are too big"],
        ["Het model is bijna klaar met leren", "The model has almost finished learning"],
        ["Er zijn te veel ritten gemeten", "Too many rides were measured"],
        ["De getallen begonnen allebei bij nul", "Both numbers started at zero"]
      ],
      a: 0,
      why: ["Het model springt over de beste plek heen en komt steeds verder weg.", "The model jumps over the best spot and ends up further and further away."]
    },
    {
      q: ["Waarom wordt de fout van dit model nooit precies nul?", "Why does the error of this model never become exactly zero?"],
      opts: [
        ["De ritten liggen niet precies op één lijn", "The rides do not lie exactly on one line"],
        ["De computer kan niet met kleine getallen rekenen", "The computer cannot calculate with small numbers"],
        ["Het model stopt altijd na tien stappen", "The model always stops after ten steps"],
        ["Er zijn drie getallen nodig om te rekenen", "Three numbers are needed to calculate"]
      ],
      a: 0,
      why: ["Een stoplicht of wat wind maakt elke rit net anders. Een rechte lijn kan dat niet allemaal volgen.", "A traffic light or a bit of wind makes every ride slightly different. A straight line cannot follow all of that."]
    }
  ],
  kern: [
    ["Trainen is voorspellen, de fout meten en een stapje bijstellen, honderden keren.", "Training is predicting, measuring the error and adjusting a little, hundreds of times."],
    ["Je stopt als de fout bijna niet meer zakt.", "You stop when the error hardly drops any more."],
    ["Een te grote stap schiet door en maakt de fout juist groter.", "A step that is too big overshoots and makes the error bigger instead."]
  ]
});
