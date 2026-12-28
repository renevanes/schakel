import { les } from '../../les.ts';

export default les({
  slug: "ai-duwtje-door-de-ketting",
  titel: ["Een duwtje door de ketting", "A nudge through the chain"],
  doel: ["Volg een klein duwtje aan een gewicht door een rij sommen heen, tot aan de fout.", "Follow a small nudge to a weight through a row of sums, all the way to the error."],
  leer: ["Elke som in de rij maakt een duwtje een vast aantal keer groter of kleiner. Die getallen vermenigvuldig je.", "Each sum in the row makes a nudge a fixed number of times bigger or smaller. You multiply those numbers."],
  kaarten: [
    {
      kop: ["Twee sommen achter elkaar", "Two sums in a row"],
      tekst: ["Een model voorspelt hoeveel energie een fietsrit kost. Dat gaat in twee sommen. Eerst: 2 kilometer keer gewicht a. Met a = 4 zijn dat 8 minuten. Dan: die minuten keer gewicht b. Met b = 5 zijn dat 40 kilocalorieën, de maat voor energie die ook op een pak koekjes staat. De uitkomst van de eerste som is dus de ingang van de tweede. Zo is elk groot netwerk gebouwd: laag na laag, elke laag rekent verder met wat de vorige gaf. Zo’n rij sommen is een ketting.", "A model predicts how much energy a bike ride takes. That goes in two sums. First: 2 kilometres times weight a. With a = 4 that is 8 minutes. Then: those minutes times weight b. With b = 5 that is 40 kilocalories, the measure for energy that is also on a packet of biscuits. So the result of the first sum is the input of the second. Every big network is built like this: layer after layer, each layer goes on with what the previous one gave. Such a row of sums is a chain."],
      bouwer: ["De 8 minuten zie je van buiten niet: ze zijn een uitkomst tussendoor. In een netwerk zitten die in de verborgen lagen. Bij het leren heb je ze straks weer nodig, dus het netwerk bewaart ze.", "You do not see the 8 minutes from outside: it is an intermediate result. In a network those are in the hidden layers. You need them again during learning, so the network keeps them."],
      maker: ["Als functies: m = 2a en k = m · b, dus k = 2ab. Hier kun je de tussenstap nog wegwerken. In een netwerk met bochten tussen de lagen kan dat niet, en moet je de ketting stap voor stap volgen.", "As functions: m = 2a and k = m · b, so k = 2ab. Here you can still remove the step in between. In a network with bends between the layers you cannot, and you have to follow the chain step by step."]
    },
    {
      kop: ["Een duwtje aan het begin", "A nudge at the start"],
      tekst: ["Wat gebeurt er met de energie als je gewicht a een beetje groter maakt? Duw a van 4 naar 4,1. De eerste som geeft dan 2 × 4,1 = 8,2 minuten. Het duwtje van 0,1 is dus 0,2 geworden: 2 keer zo groot. De tweede som geeft 8,2 × 5 = 41. De 0,2 is nu 1 geworden: 5 keer zo groot. Van begin tot eind werd 0,1 dus 1, en dat is 10 keer zo groot. Dat getal kun je ook vooraf weten: 2 × 5 = 10. Elke schakel vermenigvuldigt het duwtje met zijn eigen getal.", "What happens to the energy if you make weight a a little bigger? Nudge a from 4 to 4.1. The first sum then gives 2 × 4.1 = 8.2 minutes. So the nudge of 0.1 has become 0.2: 2 times as big. The second sum gives 8.2 × 5 = 41. The 0.2 has now become 1: 5 times as big. From start to end 0.1 became 1, and that is 10 times as big. You can also know that number in advance: 2 × 5 = 10. Each link multiplies the nudge by its own number."],
      bouwer: ["Dit heet de kettingregel. Het getal van een schakel is zijn helling: hoeveel de uitkomst verandert per 1 aan de ingang. Je vermenigvuldigt de hellingen omdat elke schakel verder werkt met een duwtje dat al vergroot is.", "This is called the chain rule. The number of a link is its slope: how much the result changes per 1 at the input. You multiply the slopes because each link goes on with a nudge that has already been enlarged."],
      maker: ["∂k/∂a = ∂k/∂m · ∂m/∂a = b · 2 = 10. Voor sommen zonder bocht klopt dit voor elk duwtje; met bochten klopt het alleen voor heel kleine, omdat de helling onderweg verandert.", "∂k/∂a = ∂k/∂m · ∂m/∂a = b · 2 = 10. For sums without a bend this holds for any nudge; with bends it only holds for very small ones, because the slope changes along the way."]
    },
    {
      kop: ["Een duwtje halverwege", "A nudge halfway"],
      tekst: ["Duw nu aan gewicht b, van 5 naar 5,1. De eerste som merkt daar niets van: het blijft 8 minuten. De tweede geeft 8 × 5,1 = 40,8. Het duwtje van 0,1 werd dus 0,8: 8 keer zo groot. Dat getal 8 is precies wat er bij b binnenkwam. Gewicht b zit dichter bij het eind, dus zijn duwtje gaat door minder schakels. Je hoeft voor elk gewicht alleen de schakels te tellen die erna komen. Wie later in de rij staat bij doorfluisteren, heeft ook minder oren tussen zich en het eind.", "Now nudge weight b, from 5 to 5.1. The first sum does not notice: it stays 8 minutes. The second gives 8 × 5.1 = 40.8. So the nudge of 0.1 became 0.8: 8 times as big. That number 8 is exactly what came in at b. Weight b is closer to the end, so its nudge goes through fewer links. For each weight you only need to count the links that come after it. Someone later in the line in a whispering game also has fewer ears between them and the end."],
      bouwer: ["Dat geldt altijd: de helling van een gewicht is wat er bij dat gewicht binnenkwam, keer alles wat erna komt. Komt er 0 binnen, dan maakt draaien aan dat gewicht niets uit.", "This always holds: the slope of a weight is what came in at that weight, times everything that comes after it. If 0 comes in, turning that weight makes no difference."],
      maker: ["∂k/∂b = m = 8. Hier zie je waarom de tussenuitkomsten bewaard moeten blijven: m zit in de helling van b. Bij een hele laag wordt dit een tabel van foutsignaal keer ingang.", "∂k/∂b = m = 8. Here you see why the intermediate results have to be kept: m is in the slope of b. For a whole layer this becomes a table of error signal times input."]
    },
    {
      kop: ["De fout is ook een schakel", "The error is a link too"],
      tekst: ["Het gaat uiteindelijk om de fout. Stel, de rit kostte echt 38 kilocalorieën. Het model zei 40, dus het zit er 2 naast en de fout is 2 × 2 = 4. Duw het antwoord van 40 naar 40,1. De fout wordt 2,1 × 2,1 = 4,41. Er komt 0,41 bij: ongeveer 4 keer het duwtje. De fout is dus gewoon de laatste schakel, met getal 4. Nu kun je de hele ketting af. Voor a: 2 × 5 × 4 = 40. Voor b: 8 × 4 = 32. Allebei boven nul: groter maken geeft meer fout, dus moeten ze kleiner.", "In the end it is about the error. Say the ride really took 38 kilocalories. The model said 40, so it is 2 off and the error is 2 × 2 = 4. Nudge the answer from 40 to 40.1. The error becomes 2.1 × 2.1 = 4.41. That adds 0.41: about 4 times the nudge. So the error is simply the last link, with number 4. Now you can finish the whole chain. For a: 2 × 5 × 4 = 40. For b: 8 × 4 = 32. Both above zero: making them bigger gives more error, so they must get smaller."],
      bouwer: ["De helling van het verschil keer zichzelf is 2 keer het verschil: 2 × 2 = 4. Met een duwtje van 0,1 kwam je op 4,1 uit. Neem je een kleiner duwtje, zoals 0,01, dan kom je dichter bij 4.", "The slope of the difference times itself is 2 times the difference: 2 × 2 = 4. With a nudge of 0.1 you got 4.1. If you take a smaller nudge, such as 0.01, you get closer to 4."],
      maker: ["Met L = (k − 38)² is ∂L/∂k = 2(k − 38) = 4, ∂L/∂b = 4 · 8 = 32 en ∂L/∂a = 4 · 5 · 2 = 40. Met η = 0,001 wordt a = 3,96 en b = 4,968, dus k ≈ 39,3 en L ≈ 1,8.", "With L = (k − 38)², ∂L/∂k = 2(k − 38) = 4, ∂L/∂b = 4 · 8 = 32 and ∂L/∂a = 4 · 5 · 2 = 40. With η = 0.001, a = 3.96 and b = 4.968, so k ≈ 39.3 and L ≈ 1.8."]
    },
    {
      kop: ["Begin achteraan, dan hoef je minder te doen", "Start at the back and you do less work"],
      tekst: ["Kijk nog eens naar die twee sommen: 2 × 5 × 4 en 8 × 4. De 4 van de fout zit in allebei. In een netwerk met honderd lagen zit het staartstuk van de ketting in bijna elk gewicht. Dat steeds opnieuw uitrekenen is zonde. Daarom begin je bij de fout en loop je terug. Je onthoudt wat je tot nu toe hebt, en doet dat bij elke schakel keer één getal. Zo krijgt elk gewicht zijn helling in één wandeling van achter naar voren. Dat heet terugrekenen (backpropagation).", "Look at those two sums again: 2 × 5 × 4 and 8 × 4. The 4 of the error is in both. In a network with a hundred layers the tail end of the chain is in almost every weight. Working that out again and again is a waste. So you start at the error and walk back. You remember what you have so far, and multiply it by one number at each link. That way every weight gets its slope in one walk from back to front. That is called backpropagation."],
      bouwer: ["Een wandeling terug kost ongeveer evenveel rekenwerk als één of twee keer vooruit rekenen, hoeveel gewichten er ook zijn. Zou je elk gewicht apart een duwtje geven, dan moest je bij een miljard gewichten een miljard keer vooruit.", "One walk back costs about as much calculation as going forward once or twice, however many weights there are. If you gave every weight its own nudge, with a billion weights you would have to go forward a billion times."],
      maker: ["Van achter naar voren vermenigvuldigen is gunstig omdat er aan het eind één getal staat, de fout. Je houdt dan steeds een vector bij in plaats van een matrix. Dit heet reverse-mode differentiatie.", "Multiplying from back to front is favourable because there is one number at the end, the error. You then always keep a vector instead of a matrix. This is called reverse-mode differentiation."]
    },
    {
      kop: ["Lange kettingen lopen uit de hand", "Long chains get out of hand"],
      tekst: ["Vermenigvuldigen gaat hard. Neem een ketting van twintig schakels. Maakt elke schakel een duwtje 2 keer zo groot, dan is het aan het eind ruim een miljoen keer zo groot. Maakt elke schakel het half zo groot, dan blijft er minder dan een miljoenste over. In het eerste geval schiet het netwerk alle kanten op. In het tweede geval merken de voorste gewichten niets van de fout en leren ze niet. Alleen als de schakels gemiddeld rond de 1 zitten, blijft een duwtje bruikbaar.", "Multiplying goes fast. Take a chain of twenty links. If every link makes a nudge 2 times as big, it is over a million times as big at the end. If every link halves it, less than a millionth is left. In the first case the network shoots in all directions. In the second case the front weights notice nothing of the error and do not learn. Only if the links are around 1 on average does a nudge stay useful."],
      bouwer: ["Dit heten ontploffende en uitdovende hellingen. Makers houden ze in toom met goede beginwaarden, met normaliseren na elke laag, en met omwegen, zodat het duwtje een laag kan overslaan.", "These are called exploding and vanishing gradients. Makers keep them in check with good start values, by normalising after every layer, and with bypasses along which the nudge can skip a layer."],
      maker: ["Een duwtje dat twintig keer verdubbelt, wordt ruim een miljoen keer zo groot. Een restverbinding y = x + f(x) heeft als helling 1 + f′(x). Door die 1 blijft er altijd een deel van het signaal over, ook als f′ bijna nul is.", "A nudge that doubles twenty times becomes over a million times as big. A residual connection y = x + f(x) has slope 1 + f′(x). Because of that 1 part of the signal is always left, even if f′ is almost zero."]
    }
  ],
  proef: {
    w: "kettingDuw",
    kop: ["Proefje: hoe groot komt het duwtje aan?", "Try it: how big does the nudge arrive?"],
    tekst: ["Bij elke ketting zie je het getal van elke schakel. Een duwtje van 1 gaat er links in. Kies hoe groot het rechts aankomt.", "For each chain you see the number of every link. A nudge of 1 goes in on the left. Choose how big it arrives on the right."],
    opdracht: ["Reken alle vijf de kettingen uit.", "Work out all five chains."]
  },
  vragen: [
    {
      q: ["Een duwtje gaat door drie schakels met de getallen 2, 3 en 4. Hoeveel keer zo groot komt het aan?", "A nudge goes through three links with the numbers 2, 3 and 4. How many times as big does it arrive?"],
      opts: [
        ["9 keer", "9 times"],
        ["24 keer", "24 times"],
        ["4 keer", "4 times"],
        ["Niet te zeggen zonder de fout te kennen", "Impossible to say without knowing the error"]
      ],
      a: 1,
      why: ["Je vermenigvuldigt de schakels: 2 × 3 × 4 = 24.", "You multiply the links: 2 × 3 × 4 = 24."]
    },
    {
      q: ["Een gewicht heeft helling 32. Wat betekent dat voor de fout?", "A weight has slope 32. What does that mean for the error?"],
      opts: [
        ["Een duwtje omhoog maakt de fout groter", "A nudge up makes the error bigger"],
        ["De fout is op dit moment precies 32", "The error is exactly 32 at this moment"],
        ["Een duwtje omhoog maakt de fout kleiner", "A nudge up makes the error smaller"],
        ["Het gewicht staat al goed", "The weight is already right"]
      ],
      a: 0,
      why: ["Een helling boven nul betekent: meer gewicht, meer fout. Dit gewicht moet dus kleiner.", "A slope above zero means: more weight, more error. So this weight has to get smaller."]
    },
    {
      q: ["Waarom begin je bij het leren achteraan in de ketting?", "Why do you start at the back of the chain during learning?"],
      opts: [
        ["De voorste gewichten zijn minder belangrijk", "The front weights are less important"],
        ["Achteraan zijn de getallen altijd kleiner dan vooraan", "At the back the numbers are always smaller than at the front"],
        ["Het staartstuk hoef je dan maar één keer uit te rekenen", "You only have to work out the tail end once"],
        ["Vooraan is het goede antwoord al bekend", "At the front the right answer is already known"]
      ],
      a: 2,
      why: ["Bijna alle gewichten delen het laatste stuk van de ketting. Loop je terug, dan neem je dat steeds mee.", "Almost all weights share the last part of the chain. If you walk back, you carry it along."]
    }
  ],
  kern: [
    ["In een netwerk is de uitkomst van de ene som de ingang van de volgende.", "In a network the result of one sum is the input of the next."],
    ["Een duwtje wordt bij elke schakel vermenigvuldigd met het getal van die schakel.", "At every link a nudge is multiplied by the number of that link."],
    ["Door achteraan te beginnen krijg je de helling van alle gewichten in één keer.", "By starting at the back you get the slope of all weights in one go."]
  ]
});
