import { les } from '../../les.ts';

export default les({
  slug: "ai-hoe-groot-zijn-je-stapjes",
  titel: ["Hoe groot zijn je stapjes?", "How big are your steps?"],
  doel: ["Ontdek wat er gebeurt als een netwerk te grote of te kleine stapjes zet.", "Discover what happens when a network takes steps that are too big or too small."],
  leer: ["De leersnelheid bepaalt de stapgrootte: te klein is traag, te groot schiet voorbij.", "The learning rate sets the step size: too small is slow, too big overshoots."],
  kaarten: [
    {
      kop: ["De leersnelheid", "The learning rate"],
      tekst: ["Het netwerk weet welke kant het op moet, maar hoe ver? Dat kiezen de makers met één getal: de leersnelheid. De stap is leersnelheid keer helling. Het netwerk leert dit getal niet zelf. Zo’n instelling die de makers kiezen, heet een hyperparameter. Het is misschien wel het belangrijkste knopje van allemaal. Op een te hoge stand leert een netwerk niets, hoe goed je voorbeelden ook zijn, en op een te lage stand betaal je voor weken rekenen.", "The network knows which way to go, but how far? The makers choose that with one number: the learning rate. The step is learning rate times slope. The network does not learn this number itself. A setting like that, chosen by the makers, is called a hyperparameter. It may well be the most important knob of all. Set too high, a network learns nothing, however good your examples are, and set too low, you pay for weeks of computing."],
      bouwer: ["In het Engels heet hij de learning rate. Gebruikelijke waarden liggen tussen 0,1 en 0,00001. Met helling 4 is de stap bij 0,1 dus 0,4, en bij 0,001 maar 0,004. Andere hyperparameters zijn het aantal lagen, het aantal neuronen per laag en het aantal rondes.", "Usual values of the learning rate lie between 0.1 and 0.00001. So with slope 4 the step is 0.4 at 0.1, and only 0.004 at 0.001. Other hyperparameters are the number of layers, the number of neurons per layer and the number of rounds."],
      maker: ["De leersnelheid η is een hyperparameter: een instelling van de training, geen gewicht van het netwerk. Gebruikelijke waarden liggen tussen 0,1 en 0,00001, afhankelijk van het netwerk en de methode.", "The learning rate η is a hyperparameter: a setting of the training, not a weight of the network. Typical values lie between 0.1 and 0.00001, depending on the network and the method."]
    },
    {
      kop: ["Te klein, te groot", "Too small, too big"],
      tekst: ["Met piepkleine stapjes kom je er wel, maar het duurt eindeloos. Met te grote stappen spring je over de bodem heen naar de andere kant. Dan weer terug, en weer verder: het netwerk schommelt, of schiet steeds verder weg. Je kent het van een douche met een trage kraan: draai je steeds een flink stuk, dan is het om de beurt ijskoud en gloeiend heet. Rustig bijdraaien werkt, maar niet zó rustig dat je er een uur staat.", "With tiny steps you get there, but it takes forever. With steps that are too big you jump over the bottom to the other side. Then back again, and further: the network swings back and forth, or shoots further and further away. You know it from a shower with a slow tap: if you turn it a lot each time, it is freezing and scalding by turns. Turning gently works, but not so gently that you stand there for an hour."],
      bouwer: ["Reken het na met de fout (w − 3)², begonnen bij w = 5. Met leersnelheid 1 is de stap 1 × 4 = 4: je springt van 5 naar 1, en daarna weer terug naar 5, voor altijd. Met 1,1 schiet je steeds verder weg. Dat laatste heet divergeren. Met 0,25 kom je er rustig.", "Check it with the error (w − 3)², starting at w = 5. With learning rate 1 the step is 1 × 4 = 4: you jump from 5 to 1, and then back to 5, forever. With 1.1 you shoot further away each time. That last case is called diverging. With 0.25 you get there calmly."],
      maker: ["Bij L = (w − 3)² wordt de afstand tot het minimum elke stap vermenigvuldigd met (1 − 2η). Tussen 0 en 1 krimpt hij; onder 0 wisselt hij van kant (schommelen); groter dan 1 in grootte groeit hij (divergentie). Zo’n analyse geldt rond elk dal ongeveer.", "With L = (w − 3)² the distance to the minimum is multiplied by (1 − 2η) each step. Between 0 and 1 it shrinks; below 0 it switches sides (oscillation); above 1 in size it grows (divergence). Near any valley the same analysis roughly holds."]
    },
    {
      kop: ["Hoe makers het doen", "How makers do it"],
      tekst: ["Makers proberen een paar leersnelheden kort uit en kiezen de beste. Vaak beginnen ze met grotere stappen en maken ze die later kleiner, als het netwerk dicht bij een goede plek is. Dat kort proberen is belangrijk, want een groot model traint maanden en kost miljoenen. Ook het allereerste begin gaat voorzichtig: de eerste stappen zijn klein, omdat alle getallen dan nog door elkaar staan en een grote sprong alles kan laten ontsporen.", "Makers briefly try a few learning rates and pick the best one. Often they start with bigger steps and make them smaller later, when the network is close to a good spot. That short trial matters, because a large model trains for months and costs millions. The very start is careful too: the first steps are small, because all the numbers are still jumbled then and one big jump can send everything off the rails."],
      bouwer: ["Zo’n plan voor de leersnelheid heet een schema (learning rate schedule). Vaak ziet het er zo uit: de eerste paar procent van de stappen loopt hij op vanaf bijna nul, de warmup. Daarna daalt hij langzaam, vaak in de vorm van een halve golf. Aan het eind is hij weer bijna nul.", "Such a plan for the learning rate is called a schedule. It often looks like this: for the first few per cent of the steps it climbs from almost zero, the warmup. After that it falls slowly, often in the shape of half a wave. At the end it is almost zero again."],
      maker: ["In de praktijk gebruikt men een schema (learning rate schedule): eerst opwarmen, dan langzaam afbouwen. Methoden zoals Adam passen de stap per gewicht aan op basis van eerdere hellingen.", "In practice people use a schedule (learning rate schedule): warm up first, then slowly decrease. Methods such as Adam adapt the step per weight based on earlier slopes."]
    },
    {
      kop: ["Reken het na: drie leersnelheden", "Work it out: three learning rates"],
      tekst: ["Neem de fietsrit van 3 minuten: de fout is (w − 3)², met w het gewicht. Start bij w = 5. De helling is 2 keer de afstand tot de bodem: 2 × 2 = 4. Met leersnelheid 0,1 is de stap 0,4: w wordt 4,6, netjes dichterbij. Met 0,5 is de stap 2: precies de hele afstand, dus w landt in één keer op 3. Dat klopt altijd in dit dal, want de helft van 2 keer de afstand is de afstand zelf. Met 1,2 is de stap 4,8: w wordt 0,2, aan de andere kant en verder weg dan eerst. Bij een echt netwerk is de goede waarde voor elk gewicht anders.", "Take the ride of 3 minutes: the error is (w − 3)², with w the weight. Start at w = 5. The slope is 2 times the distance to the bottom: 2 × 2 = 4. With learning rate 0.1 the step is 0.4: w becomes 4.6, nicely closer. With 0.5 the step is 2: exactly the whole distance, so w lands on 3 in one go. In this valley that always works, because half of 2 times the distance is the distance itself. With 1.2 the step is 4.8: w becomes 0.2, on the other side and further away than before. In a real network the right value differs for every weight."],
      bouwer: ["De nieuwe w is w min leersnelheid keer helling. Is de leersnelheid groter dan een bepaalde grens, dan wordt de afstand tot de bodem bij elke stap groter in plaats van kleiner: het leren ontspoort.", "The new w is w minus learning rate times slope. If the learning rate is above a certain limit, the distance to the bottom grows with every step instead of shrinking: learning goes off the rails."],
      maker: ["Voor de fout a × (w − c)² wordt w steeds beter als de leersnelheid tussen 0 en 1/a ligt. Bij precies 1/(2a) land je in één stap op de bodem. In een netwerk bepaalt de steilste kromming die grens, en die weet je vooraf niet. Daarom kiest men de leersnelheid met proeven.", "For the error a × (w − c)², w keeps improving if the learning rate is between 0 and 1/a. At exactly 1/(2a) you land on the bottom in one step. In a network the steepest curvature sets that limit, and you do not know it beforehand. That is why the learning rate is chosen by experiment."]
    },
    {
      kop: ["Vaart meenemen", "Keeping your speed"],
      tekst: ["Een bal die bergaf rolt, neemt vaart mee. Daardoor rolt hij over kleine hobbels heen en gaat hij sneller door lange, vlakke stukken. Netwerken doen hetzelfde: elke stap neemt een deel van de vorige stap mee. Bovendien krijgt elk gewicht vaak zijn eigen stapgrootte. Een gewicht dat zelden een duwtje krijgt, mag dan grotere stappen zetten dan een dat bij elk voorbeeld heen en weer schudt. Zo hoeft de maker niet miljoenen knopjes zelf te kiezen.", "A ball rolling downhill keeps its speed. That lets it roll over small bumps and go faster through long, flat stretches. Networks do the same: every step takes along part of the previous step. On top of that, every weight often gets its own step size. A weight that rarely gets a nudge may then take bigger steps than one that shakes back and forth with every example. That way the maker does not have to choose millions of settings."],
      bouwer: ["Vaart meenemen heet momentum: de stap is een mengsel van de nieuwe helling en de vorige stap, bijvoorbeeld 90 procent oud en 10 procent nieuw. Een eigen stapgrootte per gewicht helpt als sommige gewichten veel en andere weinig bijleren.", "Keeping speed is called momentum: the step is a mix of the new slope and the previous step, for example 90 per cent old and 10 per cent new. A separate step size per weight helps when some weights learn a lot and others little."],
      maker: ["Adam, de meest gebruikte methode, houdt per gewicht een lopend gemiddelde bij van de helling en van de helling in het kwadraat, en deelt het eerste door de wortel van het tweede. Zo zet een gewicht met steeds grote hellingen voorzichtiger stappen.", "Adam, the most widely used method, keeps a running average per weight of the slope and of the slope squared, and divides the first by the square root of the second. That way a weight with consistently large slopes takes more careful steps."]
    },
    {
      kop: ["Opwarmen en afkoelen", "Warming up and cooling down"],
      tekst: ["Grote netwerken beginnen niet met grote stappen. In het begin zijn alle gewichten nog willekeurig, en kan een grote stap alles in de war gooien. Daarom wordt de leersnelheid de eerste paar duizend stappen langzaam opgevoerd: opwarmen. Daarna zakt hij heel geleidelijk tot bijna nul aan het eind. Zo zet het netwerk op het laatst alleen nog fijne stapjes.", "Large networks do not start with big steps. At the beginning all the weights are still random, and a big step can throw everything into confusion. That is why the learning rate is slowly raised over the first few thousand steps: warming up. After that it drops very gradually to almost zero at the end. That way the network only takes fine steps at the end."],
      bouwer: ["Een leersnelheidsschema verandert de stapgrootte tijdens het trainen. Eerst stijgt hij lineair van bijna 0 naar het maximum. Daarna daalt hij langzaam, vaak volgens een golfvorm die vlak begint en vlak eindigt. Aan het eind blijft maar een tiende of minder over.", "A learning rate schedule changes the step size during training. First it rises linearly from almost 0 to the maximum. Then it falls slowly, often following a wave shape that starts flat and ends flat. At the end only a tenth or less remains."],
      maker: ["Linear warmup gevolgd door cosine decay is standaard bij transformers. Warmup voorkomt instabiliteit zolang de schattingen van Adam nog ruisig zijn. Alternatieven zijn een constant plateau met een korte afkoeling aan het eind (warmup-stable-decay).", "Linear warmup followed by cosine decay is standard for transformers. Warmup prevents instability while Adam’s estimates are still noisy. Alternatives are a constant plateau with a short cooldown at the end (warmup-stable-decay)."]
    },
    {
      kop: ["Reken het na: hoeveel vaart?", "Work it out: how much speed?"],
      tekst: ["Stel, de helling geeft elke keer een stap van 1. Met vaart neem je daarbij 9 tiende van de vorige stap mee. De eerste stap is 1. De tweede is 1 + 0,9 × 1 = 1,9. De derde is 1 + 0,9 × 1,9 = 2,71. Zo groeit hij steeds langzamer door, tot 10. Daar stopt het, want 1 + 0,9 × 10 is weer 10. Op een lange, vlakke helling ga je dus 10 keer zo snel als zonder vaart. Draait de helling om, dan remt de vaart eerst af voordat hij de andere kant op gaat.", "Suppose the slope gives a step of 1 every time. With speed you carry along 9 tenths of the previous step as well. The first step is 1. The second is 1 + 0.9 × 1 = 1.9. The third is 1 + 0.9 × 1.9 = 2.71. It keeps growing, more and more slowly, up to 10. There it stops, because 1 + 0.9 × 10 is 10 again. On a long, gentle slope you therefore go 10 times as fast as without speed. If the slope turns around, the speed first brakes before it goes the other way."],
      bouwer: ["Met momentum 0,9 is de stap de nieuwe helling plus 0,9 keer de vorige stap. Bij een vaste helling groeit dat naar 1 gedeeld door 1 − 0,9 = 10 keer de gewone stap. Wisselt de helling steeds van teken, dan heffen de stappen elkaar grotendeels op.", "With momentum 0.9 the step is the new slope plus 0.9 times the previous step. With a fixed slope that grows towards 1 divided by 1 − 0.9 = 10 times the normal step. If the slope keeps changing sign, the steps largely cancel each other out."],
      maker: ["Momentum: v ← βv + g, w ← w − ηv. Bij constante g convergeert v naar g/(1 − β); met β = 0,9 is dat 10g. Het dempt oscillaties dwars op een dal. Adam combineert dit met een schaal per parameter uit het lopend gemiddelde van g².", "Momentum: v ← βv + g, w ← w − ηv. With constant g, v converges to g/(1 − β); with β = 0.9 that is 10g. It damps oscillations across a valley. Adam combines this with a per-parameter scale from the running average of g²."]
    }
  ],
  proef: {
    w: "stapjes",
    kop: ["Proefje: kies de leersnelheid", "Try it: choose the learning rate"],
    tekst: ["Hetzelfde dal, steeds acht stapjes vanaf dezelfde plek. Kies een leersnelheid en kijk waar het balletje heen gaat.", "The same valley, always eight steps from the same spot. Choose a learning rate and watch where the ball goes."],
    opdracht: ["Vind de leersnelheid die het snelst bij de bodem is.", "Find the learning rate that reaches the bottom fastest."]
  },
  vragen: [
    {
      q: ["De fout springt steeds van links naar rechts over de bodem. Wat is er aan de hand?", "The mistake keeps jumping from left to right over the bottom. What is going on?"],
      opts: [
        ["De stapjes zijn te groot", "The steps are too big"],
        ["De stapjes zijn te klein", "The steps are too small"],
        ["Het netwerk is klaar", "The network is done"],
        ["De fout wordt helemaal niet gemeten", "The error is not being measured at all"]
      ],
      a: 0,
      why: ["Te grote stappen schieten voorbij de bodem.", "Steps that are too big shoot past the bottom."]
    },
    {
      q: ["Na duizend stapjes is de fout nog maar een beetje gezakt. Wat helpt?", "After a thousand steps the mistake has only dropped a little. What helps?"],
      opts: [
        ["Een grotere leersnelheid", "A bigger learning rate"],
        ["Een kleinere leersnelheid", "A smaller learning rate"],
        ["Minder voorbeelden", "Fewer examples"],
        ["Stop meteen: de fout kan niet verder dalen", "Stop immediately: the error cannot fall any further"]
      ],
      a: 0,
      why: ["De stapjes zijn te klein: groter maakt het sneller, zolang het niet gaat schommelen.", "The steps are too small: bigger makes it faster, as long as it does not start to swing."]
    },
    {
      q: ["Wie kiest de leersnelheid?", "Who chooses the learning rate?"],
      opts: [
        ["De makers, voordat het leren begint", "The makers, before learning starts"],
        ["Het netwerk leert hem zelf", "The network learns it itself"],
        ["De gebruiker van de chatbot", "The user of the chatbot"],
        ["Elke voorspelling kiest de snelheid opnieuw om beter te klinken", "Each prediction chooses the rate again to sound better"]
      ],
      a: 0,
      why: ["Het is een instelling van de training, geen gewicht.", "It is a setting of the training, not a weight."]
    }
  ],
  kern: [
    ["De leersnelheid bepaalt hoe groot elk stapje is.", "The learning rate decides how big each step is."],
    ["Te klein is traag, te groot schiet over de bodem heen.", "Too small is slow, too big overshoots the bottom."],
    ["Makers beginnen vaak met grotere stappen en maken ze later kleiner.", "Makers often start with bigger steps and make them smaller later."]
  ]
});
