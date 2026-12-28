import { les } from '../../les.ts';

export default les({
  slug: "wis-kromme-en-piek",
  titel: ["Kromme en piek", "Curve and peak"],
  doel: ["Ontdek hoe je een kromme leest, zoals de zonnestroom over een dag, wat de piek zegt en wat het oppervlak eronder betekent.", "Discover how you read a curve, like solar power over a day, what the peak tells you and what the area under it means."],
  leer: ["Veel grafieken zijn krom. Zonnestroom over een dag stijgt in de ochtend, piekt rond het middaguur en daalt weer. De piek zegt hoe hoog het even wordt, het oppervlak onder de kromme hoeveel energie er in totaal is.", "Many graphs are curved. Solar power over a day rises in the morning, peaks around midday and falls again. The peak says how high it gets for a moment, the area under the curve how much energy there is in total."],
  kaarten: [
    {
      kop: ["Niet elke lijn is recht", "Not every line is straight"],
      tekst: ["Zet de stroom van zonnepanelen op een zonnige dag in een grafiek, en je krijgt een bergje. ’s Ochtends begint het bij nul, rond het middaguur is het het hoogst, en ’s avonds is het weer nul. Zo’n gebogen lijn heet een kromme. Krommen zie je overal: de baan van een bal die je gooit, de temperatuur over een dag, het geluid van een stem. Echte dingen veranderen zelden met steeds dezelfde stap, dus een kromme is eigenlijk gewoner dan een rechte lijn.", "Put the power from solar panels on a sunny day in a graph, and you get a little hill. In the morning it starts at zero, around midday it is highest, and in the evening it is zero again. Such a bent line is called a curve. You see curves everywhere: the path of a ball you throw, the temperature over a day, the sound of a voice. Real things rarely change by the same step each time, so a curve is actually more common than a straight line."],
      bouwer: ["Een kromme heeft op elk punt een andere helling. ’s Ochtends stijgt hij steil, rond de top is hij bijna vlak en ’s middags daalt hij weer.", "A curve has a different slope at every point. In the morning it rises steeply, around the top it is almost flat and in the afternoon it falls again."],
      maker: ["Een zonnekromme lijkt op de bovenste helft van een golf, omdat de zon zo over de lucht gaat. Wolken geven er deuken in.", "A solar curve looks like the top half of a wave, because that is how the Sun moves across the sky. Clouds put dents in it."]
    },
    {
      kop: ["De piek", "The peak"],
      tekst: ["Het hoogste punt van de kromme heet de piek. Bij een dak met zonnepanelen in Nederland ligt die rond een uur of half twee, als de zon het hoogst staat. De piek zegt hoeveel vermogen de panelen op hun best geven, bijvoorbeeld 4 kilowatt. Je leest er twee dingen af: hoe hoog hij is en wanneer hij komt. Dat tweede is net zo nuttig. Wil je je eigen zonnestroom gebruiken, dan zet je de wasmachine aan rond de piek en niet ’s avonds.", "The highest point of the curve is called the peak. For a roof with solar panels in the Netherlands it is around one or half past one, when the Sun is highest. The peak says how much power the panels give at their best, for example 4 kilowatts. You read off two things: how high it is and when it comes. The second is just as useful. If you want to use your own solar power, you run the washing machine around the peak and not in the evening."],
      bouwer: ["De piek is belangrijk voor het net: de kabels in de straat moeten de hoogste stroom aankunnen, ook al duurt die maar even. Ook de omvormer kies je op de piek.", "The peak matters for the grid: the cables in the street must be able to handle the highest current, even if it only lasts a moment. You also choose the inverter by the peak."],
      maker: ["Het laagste punt heet een dal. Bij het stroomverbruik van een huis ligt het dal ’s nachts en de piek rond etenstijd, als de zon al bijna onder is.", "The lowest point is called a trough. For the electricity use of a house the trough is at night and the peak around dinner time, when the Sun has almost set."]
    },
    {
      kop: ["Het oppervlak onder de kromme", "The area under the curve"],
      tekst: ["De piek zegt hoe hoog het wordt, maar niet hoeveel energie je op een dag krijgt. Dat is het oppervlak onder de kromme: alle uren samen. Een dag met een lage piek maar veel uren zon kan meer opleveren dan een korte dag met een hoge piek. Vergelijk het met een wandeling. De piek is hoe hard je op je snelst liep, het oppervlak is hoe ver je gekomen bent. Wie de hele dag rustig doorstapt, komt verder dan wie één minuut sprint.", "The peak says how high it gets, but not how much energy you get in a day. That is the area under the curve: all the hours together. A day with a low peak but many hours of sun can yield more than a short day with a high peak. Compare it with a walk. The peak is how fast you went at your fastest, the area is how far you got. Someone who walks calmly all day gets further than someone who sprints for one minute."],
      bouwer: ["Kilowatt maal uur is kilowattuur. Een uur lang 2 kilowatt is 2 kilowattuur: een rechthoekje van 2 hoog en 1 breed. Tel je alle rechthoekjes onder de kromme op, dan heb je de energie van de dag.", "Kilowatts times hours is kilowatt-hours. 2 kilowatts for an hour is 2 kilowatt-hours: a little rectangle 2 high and 1 wide. Add up all the rectangles under the curve, and you have the energy of the day."],
      maker: ["Een kromme met een piek van 4 kilowatt die 14 uur duurt en op een halve golf lijkt, geeft ongeveer 4 × 14 × 0,64, zo’n 36 kilowattuur.", "A curve with a peak of 4 kilowatts that lasts 14 hours and looks like half a wave gives about 4 × 14 × 0.64, roughly 36 kilowatt-hours."]
    },
    {
      kop: ["Lezen wat er gebeurt", "Reading what happens"],
      tekst: ["Een kromme vertelt een verhaal. Waar hij steil omhoog gaat, verandert er snel veel. Waar hij vlak is, blijft het gelijk. Een plotselinge deuk midden op de dag is een wolk. Een kromme die ’s winters maar half zo hoog en veel korter is, laat zien dat de zon laag staat. Lees zo’n lijn van links naar rechts, als een zin. Eerst gebeurt er niets, dan komt de zon op, dan schuift er een wolk voor, dan klaart het op. Na een paar keer oefenen zie je het weer van die dag voor je.", "A curve tells a story. Where it goes up steeply, a lot changes quickly. Where it is flat, things stay the same. A sudden dent in the middle of the day is a cloud. A curve that is only half as high and much shorter in winter shows that the Sun is low. Read such a line from left to right, like a sentence. First nothing happens, then the sun rises, then a cloud drifts in front, then it clears up. After a bit of practice you can picture that day’s weather."],
      bouwer: ["Vergelijk twee dagen door hun krommen over elkaar te leggen. Zo zie je in één keer of het verschil in de piek zit, in de lengte van de dag of in de wolken.", "Compare two days by laying their curves over each other. That way you see at once whether the difference is in the peak, in the length of the day or in the clouds."],
      maker: ["Veel krommen in de techniek hebben een vorm die steeds terugkomt, zoals een bergje, een golf of een lijn die afvlakt. Wie de vorm herkent, kan uit een paar punten de rest schatten.", "Many curves in technology have a shape that keeps coming back, like a little hill, a wave or a line that flattens out. Anyone who recognises the shape can estimate the rest from a few points."]
    },
    {
      kop: ["Spiegelen", "Mirroring"],
      tekst: ["Een zonnekromme is bijna symmetrisch: de ochtend is het spiegelbeeld van de middag. Ligt de piek om één uur en geeft het paneel om tien uur ’s ochtends 3,9 kilowatt, dan geeft het om vier uur ’s middags ongeveer hetzelfde. Hoe de kromme door het jaar verandert, zie je in Zonnestroom over de dag en het jaar. Klopt het spiegelbeeld een keer niet, dan is dat juist interessant: misschien staat er een boom die alleen in de middag schaduw geeft.", "A solar curve is almost symmetrical: the morning is the mirror image of the afternoon. If the peak is at one o’clock and the panel gives 3.9 kilowatts at ten in the morning, it gives about the same at four in the afternoon. How the curve changes through the year you see in Solar power over the day and the year. If the mirror image is off for once, that is interesting: perhaps there is a tree that only casts shade in the afternoon."],
      bouwer: ["Symmetrie scheelt rekenwerk: ken je de ochtend, dan ken je de middag. Maar een dak op het oosten of het westen verschuift de piek, en dan klopt de spiegel niet meer.", "Symmetry saves calculating: if you know the morning, you know the afternoon. But a roof facing east or west shifts the peak, and then the mirror no longer works."],
      maker: ["Om tien uur zit je drie uur voor de piek, om vier uur drie uur erna. Bij een symmetrische kromme hoort bij dezelfde afstand tot de piek dezelfde hoogte.", "At ten o’clock you are three hours before the peak, at four o’clock three hours after it. On a symmetrical curve the same distance from the peak goes with the same height."]
    },
    {
      kop: ["Twee bulten op een dag", "Two bumps in a day"],
      tekst: ["Het stroomverbruik van een land heeft niet één piek, maar meestal twee: een in de ochtend als iedereen opstaat, en een grotere rond etenstijd. Trek je daar de zonnestroom van af, dan blijft er voor de centrales een kromme over die midden op de dag diep wegzakt en ’s avonds steil omhoog schiet. Die steile klim is lastig: centrales moeten dan snel bijspringen.", "A country’s electricity use does not have one peak, but usually two: one in the morning when everyone gets up, and a bigger one around dinner time. If you subtract solar power from that, the power stations are left with a curve that sinks deep in the middle of the day and shoots up steeply in the evening. That steep climb is tricky: power stations then have to step in quickly."],
      bouwer: ["Die kromme heet de eendenkromme, omdat hij lijkt op het silhouet van een eend: een bolle rug, een diepe buik en een opgeheven kop. Hoe meer zonnepanelen, hoe dieper de buik en hoe steiler de nek.", "That curve is called the duck curve, because it looks like the outline of a duck: a round back, a deep belly and a raised head. The more solar panels, the deeper the belly and the steeper the neck."],
      maker: ["De term duck curve komt uit een analyse van de netbeheerder van Californië uit 2013. De steilheid van de avondklim (de ramp, in megawatt per uur) bepaalt hoeveel snel regelbaar vermogen nodig is. Accu’s die middagstroom bewaren voor de avond, vlakken zowel de buik als de nek af.", "The term duck curve comes from a 2013 analysis by the grid operator of California. The steepness of the evening climb (the ramp, in megawatts per hour) determines how much quickly controllable power is needed. Batteries that store midday power for the evening flatten both the belly and the neck."]
    },
    {
      kop: ["Tussen de punten schatten", "Estimating between the points"],
      tekst: ["Een thermometer meet elk uur. Om 13 uur was het 18 graden, om 14 uur 22 graden. Hoe warm was het om half twee? Waarschijnlijk ongeveer halverwege: 20 graden. Zo schat je een waarde tussen twee gemeten punten, door te doen alsof de lijn ertussen recht loopt. Dat is meestal goed genoeg, zolang de punten dicht bij elkaar liggen. Wil je het preciezer weten, dan moet je vaker meten.", "A thermometer measures every hour. At 13:00 it was 18 degrees, at 14:00 22 degrees. How warm was it at half past one? Probably about halfway: 20 degrees. That is how you estimate a value between two measured points, by pretending the line between them is straight. That is usually good enough, as long as the points are close together. If you want to know more precisely, you have to measure more often."],
      bouwer: ["Dat schatten tussen punten heet interpoleren. Schatten voorbij het laatste punt heet extrapoleren, en dat is veel gevaarlijker: niemand weet of de lijn zo doorloopt. Een warme middag gaat niet eindeloos zo verder.", "Estimating between points is called interpolating. Estimating beyond the last point is called extrapolating, and that is much more dangerous: nobody knows whether the line continues like that. A warm afternoon does not go on like that forever."],
      maker: ["Lineaire interpolatie: y = y₁ + (x − x₁) · (y₂ − y₁) / (x₂ − x₁). Voor gladdere krommen gebruikt men splines, die stukjes derdegraadskrommen vloeiend aan elkaar zetten. Bij een piek tussen twee metingen onderschat lineaire interpolatie de top; daarom meet je bij snelle veranderingen vaker.", "Linear interpolation: y = y₁ + (x − x₁) · (y₂ − y₁) / (x₂ − x₁). For smoother curves people use splines, which join pieces of cubic curves smoothly. With a peak between two measurements linear interpolation underestimates the top; that is why you measure more often with fast changes."]
    }
  ],
  proef: {
    w: "wisPiek",
    kop: ["Zonnestroom over de dag", "Solar power over the day"],
    tekst: ["De kromme laat zien hoeveel kilowatt de panelen op een zonnige dag geven, van 6 uur ’s ochtends tot 8 uur ’s avonds. Schuif de tijd en lees af wat de panelen op dat moment geven.", "The curve shows how many kilowatts the panels give on a sunny day, from 6 in the morning to 8 in the evening. Slide the time and read what the panels give at that moment."],
    opdracht: ["Zoek bij alle drie de vragen het goede uur.", "Find the right hour for all three questions."]
  },
  vragen: [
    {
      q: ["Wat zegt het oppervlak onder een kromme van zonnestroom in kilowatt over de dag?", "What does the area under a curve of solar power in kilowatts over the day tell you?"],
      opts: [
        ["Hoe hoog de zon om twaalf uur stond", "How high the Sun was at twelve o’clock"],
        ["Hoeveel panelen er op het dak liggen", "How many panels are on the roof"],
        ["Hoeveel energie de panelen die dag gaven", "How much energy the panels gave that day"],
        ["Wanneer de panelen het meest gaven", "When the panels gave the most"]
      ],
      a: 2,
      why: ["Kilowatt maal uur is kilowattuur. Het oppervlak telt alle uren samen en is dus de energie van die dag.", "Kilowatts times hours is kilowatt-hours. The area adds up all the hours and is therefore the energy of that day."]
    },
    {
      q: ["Een paneel geeft 2 kilowatt, drie uur lang. Hoeveel energie is dat?", "A panel gives 2 kilowatts for three hours. How much energy is that?"],
      opts: [["2 kilowattuur", "2 kilowatt-hours"], ["5 kilowattuur", "5 kilowatt-hours"], ["6 kilowattuur", "6 kilowatt-hours"], ["6 kilowatt", "6 kilowatts"]],
      a: 2,
      why: ["2 kilowatt maal 3 uur is 6 kilowattuur. Kilowatt zonder uur is vermogen, geen energie.", "2 kilowatts times 3 hours is 6 kilowatt-hours. Kilowatts without hours is power, not energy."]
    },
    {
      q: ["Welke zinnen over een zonnekromme kloppen?", "Which sentences about a solar curve are true?"],
      opts: [
        ["Rond de piek is de kromme bijna vlak", "Around the peak the curve is almost flat"],
        ["Een wolk geeft een deuk in de kromme", "A cloud puts a dent in the curve"],
        ["De piek zegt hoeveel energie je die dag kreeg", "The peak says how much energy you got that day"],
        ["Een kromme heeft overal dezelfde helling", "A curve has the same slope everywhere"]
      ],
      a: [0, 1],
      why: ["Bij de top verandert het vermogen even nauwelijks, en een wolk haalt er tijdelijk een stuk af. De energie van de dag is het oppervlak, niet de piek.", "At the top the power hardly changes for a while, and a cloud temporarily takes a piece off. The energy of the day is the area, not the peak."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een kromme heeft op elk punt een andere helling: steil waar veel verandert, vlak bij de piek.", "A curve has a different slope at every point: steep where a lot changes, flat near the peak."],
    ["De piek is het hoogste punt: het meeste vermogen op één moment.", "The peak is the highest point: the most power at one moment."],
    ["Het oppervlak onder een kromme van vermogen is de energie: kilowatt maal uur is kilowattuur.", "The area under a curve of power is the energy: kilowatts times hours is kilowatt-hours."]
  ]
});
