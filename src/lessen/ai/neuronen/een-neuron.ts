import { les } from '../../les.ts';

export default les({
  slug: "ai-een-neuron",
  titel: ["Een neuron", "A neuron"],
  doel: ["Ontdek het bouwsteentje van AI: een neuron dat telt hoeveel ingangen aan staan, met een gewicht per ingang.", "Discover the building block of AI: a neuron that counts how many inputs are on, with a weight per input."],
  leer: ["Een neuron telt zijn ingangen op met gewichten en zegt ja boven een drempel.", "A neuron adds up its inputs with weights and says yes above a threshold."],
  kaarten: [
    {
      kop: ["Een poortwachter die telt", "A gatekeeper that counts"],
      tekst: ["Een EN-poort (AND) zegt ja als alle ingangen aan zijn. Een neuron is losser: hij telt hoeveel ingangen aan staan en zegt ja als het genoeg is. Dat genoeg heet de drempel. Een EN-poort is dus een neuron met de drempel op het hoogst. Zet je die drempel lager, dan is ‘bijna alles’ ook goed genoeg. Zo beslis jij zelf ook: je gaat naar het strand als er genoeg goede redenen zijn, niet pas als alles klopt.", "An AND gatekeeper says yes when all inputs are on. A neuron is looser: it counts how many inputs are on and says yes when it is enough. That enough is called the threshold. So an AND gate is a neuron with its threshold at the highest. If you set the threshold lower, ‘nearly everything’ is good enough too. You decide that way yourself: you go to the beach when there are enough good reasons, not only when everything is perfect."],
      bouwer: ["In plaats van ja en nee schrijf je 1 en 0. Met drie ingangen en drempel 3 heb je een EN-poort (AND). Met drempel 1 is het een OF-poort (OR). Met drempel 2 zegt het neuron ja als de meerderheid aan staat, en daar heb je met gewone poorten er meer dan één voor nodig.", "Instead of yes and no you write 1 and 0. With three inputs and threshold 3 you have an AND gate. With threshold 1 it is an OR gate. With threshold 2 the neuron says yes when the majority is on, and with ordinary gates you need more than one for that."],
      maker: ["Een neuron met drempel: y = 1 als Σ xᵢ ≥ θ, anders 0. Met θ gelijk aan het aantal ingangen is het een EN-poort (AND), met θ = 1 een OF-poort (OR). Een poort is dus een neuron met een vaste drempel.", "A neuron with a threshold: y = 1 if Σ xᵢ ≥ θ, otherwise 0. With θ equal to the number of inputs it is an AND gate, with θ = 1 an OR gate. So a gate is a neuron with a fixed threshold."]
    },
    {
      kop: ["Gewichten", "Weights"],
      tekst: ["Niet elke ingang telt even zwaar. Elke ingang heeft een gewicht: 2 telt dubbel, 0 telt niet, −1 trekt eraf. Het neuron telt ingang × gewicht bij elkaar op. Denk aan een vriendengroep die een film kiest: wie de vorige keer al koos, telt nu half, en wie bang is voor griezelfilms mag er punten af trekken. De uitkomst hangt dan niet af van hoeveel mensen ja zeggen, maar van wie.", "Not every input counts equally. Every input has a weight: 2 counts double, 0 does not count, −1 subtracts. The neuron adds up input × weight. Think of friends choosing a film: whoever chose last time now counts for half, and whoever is afraid of horror films may take points off. The result then depends not on how many people say yes, but on who says it. That is what weights do for a neuron."],
      bouwer: ["Dat optellen heet de gewogen som. Een voorbeeld: ingangen 1, 1 en 0 met gewichten 2, −1 en 3 geven 2 − 1 + 0 = 1. Is de drempel 2, dan zegt het neuron nee. De derde ingang had met zijn gewicht 3 de doorslag kunnen geven, maar die stond uit.", "That adding up is called the weighted sum. An example: inputs 1, 1 and 0 with weights 2, −1 and 3 give 2 − 1 + 0 = 1. If the threshold is 2, the neuron says no. The third input, with its weight of 3, could have tipped the balance, but it was off."],
      maker: ["s = Σ wᵢ · xᵢ + b, met b = −θ (de bias). Uitvoer y = 1 als s ≥ 0. Dit is de perceptron van Rosenblatt (1958). De gewichten en de bias zijn de parameters die het neuron later leert.", "s = Σ wᵢ · xᵢ + b, with b = −θ (the bias). Output y = 1 if s ≥ 0. This is the perceptron of Rosenblatt (1958). The weights and the bias are the parameters the neuron learns later."]
    },
    {
      kop: ["Miljarden neuronen", "Billions of neurons"],
      tekst: ["Moderne chatbots gebruiken lagen waarin miljarden getallen bij elkaar worden opgeteld en vermenigvuldigd. Elk neuron is simpel; samen herkennen ze een kat, een stem of een zin. Dat is het verrassende: er zit nergens één slim onderdeel in. Vergelijk het met een mierennest, waar geen enkele mier het plan kent en er toch een hele stad ontstaat. Ook hier zit het knappe in het samenspel.", "Modern chatbots use layers that add and multiply billions of numbers. Each neuron is simple; together they recognise a cat, a voice or a sentence. That is the surprising part: there is no single clever component anywhere. Compare it with an ants’ nest, where no ant knows the plan and yet a whole city appears. Here too the cleverness lies in how they work together."],
      bouwer: ["Neuronen die naast elkaar werken vormen een laag, en de uitkomsten van de ene laag zijn de ingangen van de volgende. Alle gewichten samen heten de parameters van het model. Heeft een laag 1000 neuronen met elk 1000 ingangen, dan zijn dat al een miljoen gewichten.", "Neurons that work side by side form a layer, and the results of one layer are the inputs of the next. All the weights together are called the parameters of the model. If a layer has 1000 neurons with 1000 inputs each, that is already a million weights."],
      maker: ["Een laag rekent voor al zijn neuronen tegelijk W·x + b. Grote taalmodellen hebben honderden miljarden parameters, verdeeld over tientallen lagen. De bouwsteen blijft: vermenigvuldigen, optellen en een niet-lineaire functie.", "A layer calculates W·x + b for all its neurons at once. Large language models have hundreds of billions of parameters, spread over dozens of layers. The building block stays the same: multiply, add and a non-linear function."]
    },
    {
      kop: ["Een voorbeeld: de drempel kiezen", "An example: choosing the threshold"],
      tekst: ["Een neuron met drie ingangen die elk 1 tellen, kan drie dingen zijn, alleen door de drempel te kiezen. Drempel 1: ja als er minstens één aan staat, net als een OF-poort (OR). Drempel 3: ja als ze alle drie aan staan, net als een EN-poort (AND). Drempel 2: ja als de meerderheid aan staat. Dat laatste kan geen gewone poort in één keer. Eén getal verandert dus het hele gedrag.", "A neuron with three inputs that each count 1 can be three things, just by choosing the threshold. Threshold 1: yes if at least one is on, just like an OR gatekeeper. Threshold 3: yes if all three are on, just like an AND gatekeeper. Threshold 2: yes if the majority is on. No ordinary gatekeeper can do that last one in one go. So one number changes the whole behaviour."],
      bouwer: ["Met gewichten (1, 1, 1) bepaalt de drempel de functie: 1 is OF, 2 is meerderheid, 3 is EN. Een drempel van 0 zegt altijd ja, een drempel van 4 nooit. Door gewichten te veranderen krijg je nog veel meer functies.", "With weights (1, 1, 1) the threshold decides the function: 1 is OR, 2 is majority, 3 is AND. A threshold of 0 always says yes, a threshold of 4 never. By changing weights you get many more functions."],
      maker: ["Een drempelneuron berekent een lineaire drempelfunctie. Van de 256 mogelijke functies van drie bits kan één neuron er 104 maken. De rest, zoals ANDERS (XOR) van drie bits, vraagt meer neuronen.", "A threshold neuron computes a linear threshold function. Of the 256 possible functions of three bits, one neuron can make 104. The rest, like XOR of three bits, need more neurons."]
    },
    {
      kop: ["Het echte neuron in je hoofd", "The real neuron in your head"],
      tekst: ["De naam komt uit je hersenen. Een zenuwcel krijgt via veel uitlopers signalen van andere cellen. Sommige verbindingen (synapsen) zijn sterk, andere zwak, en sommige remmen juist af. Komt er genoeg binnen, dan stuurt de cel zelf een signaal door. Een neuron in een computer is een heel eenvoudige rekenversie van dat idee. Je hersenen hebben er zo’n 86 miljard.", "The name comes from your brain. A nerve cell receives signals from other cells through many branches. Some connections (synapses) are strong, others weak, and some actually hold back. If enough comes in, the cell sends a signal on by itself. A neuron in a computer is a very simple calculating version of that idea. Your brain has about 86 billion of them."],
      bouwer: ["Een biologisch neuron ontvangt signalen via dendrieten en geeft een puls door via het axon als de spanning in de cel boven een drempel komt. De verbindingen (synapsen) kunnen sterker of zwakker worden: dat is leren in de hersenen.", "A biological neuron receives signals through dendrites and passes a pulse on through the axon when the voltage in the cell goes above a threshold. The connections (synapses) can get stronger or weaker: that is learning in the brain."],
      maker: ["McCulloch en Pitts beschreven het drempelneuron in 1943. Echte neuronen zijn veel ingewikkelder: ze werken met tijd en pulsen, en één cel kan zelf al rekenen als een klein netwerk. Neurale netwerken zijn geïnspireerd door de hersenen, maar geen kopie ervan.", "McCulloch and Pitts described the threshold neuron in 1943. Real neurons are much more complicated: they work with time and pulses, and a single cell can already calculate like a small network. Neural networks are inspired by the brain, but not a copy of it."]
    },
    {
      kop: ["Een voorbeeld: het brandalarm", "An example: the fire alarm"],
      tekst: ["Een neuron beslist of het brandalarm afgaat. Ingangen: rook telt 3, hitte telt 2 en de knop die je zelf indrukt telt 4. De drempel is 4. Alleen rook: 3, net niet. Rook en hitte samen: 5, alarm. De knop alleen: 4, alarm. Zo kun je met gewichten precies regelen wat genoeg is. Wil je dat rook alleen ook genoeg is, dan zet je de drempel op 3. Je krijgt dan wel eerder alarm van een aangebrande boterham.", "A neuron decides whether the fire alarm goes off. Inputs: smoke counts 3, heat counts 2 and the button you press yourself counts 4. The threshold is 4. Only smoke: 3, just not enough. Smoke and heat together: 5, alarm. The button alone: 4, alarm. That way you can set exactly what is enough with weights. If you want smoke alone to be enough, you set the threshold to 3. You will then get an alarm sooner from a burnt sandwich, though."],
      bouwer: ["Met gewichten (3, 2, 4) en drempel 4 zijn er acht combinaties. Alleen geen ingang, alleen rook en alleen hitte blijven onder 4. De andere vijf geven alarm. Wil je dat rook alleen ook alarm geeft, dan verlaag je de drempel naar 3.", "With weights (3, 2, 4) and threshold 4 there are eight combinations. Only no input, only smoke and only heat stay below 4. The other five give an alarm. If you want smoke alone to give an alarm too, you lower the threshold to 3."],
      maker: ["Hetzelfde gedrag kan met veel verschillende gewichten: (2, 1, 3) met drempel 3 geeft dezelfde acht uitkomsten. Een neuron heeft dus geen unieke beste set getallen; training vindt er één van de vele.", "The same behaviour is possible with many different weights: (2, 1, 3) with threshold 3 gives the same eight outcomes. So a neuron has no unique best set of numbers; training finds one of the many."]
    },
    {
      kop: ["Een neuron van onderdelen", "A neuron from parts"],
      tekst: ["Een neuron hoeft niet in een computer te zitten. Je kunt er een maken met stroom. Elke ingang stuurt stroom door een stroomrem: een kleine rem laat veel stroom door en telt zwaar, een grote rem telt licht. Alle stroompjes komen samen. Een chip vergelijkt het totaal met een drempel die je met een draaiknop instelt. Draai je aan de knop, dan wordt het neuron strenger of soepeler.", "A neuron does not have to be inside a computer. You can make one with electricity. Every input sends current through a brake: a small brake lets a lot through and counts heavily, a big brake counts lightly. All the little currents come together. A chip compares the total with a threshold you set with a turning knob. Turn the knob, and the neuron becomes stricter or more relaxed."],
      bouwer: ["Zo’n neuron kun je in Computer bouwen zelf op je prikbord zetten, met stroomremmen, een draaiknop en een vergelijkerchip. Het lampje aan de uitgang laat zien of het neuron ja zegt.", "In the path about building a computer you can put such a neuron on your board yourself, with brakes, a turning knob and a comparator chip. The light at the output shows whether the neuron says yes."],
      maker: ["De bouwles gebruikt de LM393 · twee spanningsvergelijkers. De stroomremmen vormen samen een gewogen spanning, de potmeter levert de drempelspanning. Chips die zo analoog rekenen, worden onderzocht om AI met veel minder stroom te draaien.", "The building lesson uses the LM393 · two voltage comparators. The brakes together form a weighted voltage, the potentiometer supplies the threshold voltage. Chips that calculate like this in analogue are being researched to run AI with much less power."]
    },
    {
      kop: ["De perceptron: een neuron dat zelf leert", "The perceptron: a neuron that learns by itself"],
      tekst: ["In 1958 liet de Amerikaan Frank Rosenblatt de perceptron zien: één neuron dat zijn eigen gewichten zoekt. Het krijgt een voorbeeld en zegt ja of nee. Is dat goed, dan verandert er niets. Is het fout, dan schuiven de gewichten van de ingangen die aan stonden een stapje. Na genoeg voorbeelden klopt het bijna altijd. Niemand vertelt dus welke gewichten goed zijn. Zo leren de grote netwerken van nu nog steeds: proberen, fout, stapje.", "In 1958 the American Frank Rosenblatt showed the perceptron: one neuron that finds its own weights. It gets an example and says yes or no. If that is right, nothing changes. If it is wrong, the weights of the inputs that were on move a step. After enough examples it is almost always right. So nobody tells it which weights are good. The big networks of today still learn that way: try, mistake, small step."],
      bouwer: ["Een perceptron trekt één rechte grens tussen ja en nee. Liggen de voorbeelden zo dat zo’n lijn bestaat, dan vindt hij die altijd. Een ANDERS-poort (XOR) lukt niet: ja bij precies één ingang aan past niet aan één kant van een lijn. Daarvoor heb je een laag neuronen meer nodig.", "A perceptron draws one straight border between yes and no. If the examples lie so that such a line exists, it always finds it. An XOR gate does not work: yes when exactly one input is on does not fit on one side of a line. For that you need one more layer of neurons."],
      maker: ["De perceptronregel: wᵢ ← wᵢ + η · (t − y) · xᵢ, met t het goede antwoord, y de uitvoer en η de leersnelheid. Een netwerk met verborgen lagen heet nog steeds een meerlaagse perceptron (multilayer perceptron, MLP), al gebruikt het geen harde drempel meer maar een functie zonder sprong.", "The perceptron rule: wᵢ ← wᵢ + η · (t − y) · xᵢ, with t the right answer, y the output and η the learning rate. A network with hidden layers is still called a multilayer perceptron (MLP), although it no longer uses a hard threshold but a function without a jump."]
    }
  ],
  proef: {
    w: "neuron",
    kop: ["Proefje: stel het neuron af", "Try it: tune the neuron"],
    tekst: ["Drie ingangen, drie gewichten en een drempel. Het neuron zegt ja als de som minstens de drempel is. De tabel laat alle acht standen zien.", "Three inputs, three weights and a threshold. The neuron says yes when the sum is at least the threshold. The table shows all eight combinations."],
    opdracht: ["Laat het neuron ja zeggen als minstens twee van de drie ingangen aan staan.", "Make the neuron say yes when at least two of the three inputs are on."]
  },
  vragen: [
    {
      q: ["Ingangen 1, 1, 0 met gewichten 2, 1, 3 en drempel 3. Zegt het neuron ja?", "Inputs 1, 1, 0 with weights 2, 1, 3 and threshold 3. Does the neuron say yes?"],
      opts: [
        ["Ja: 2 + 1 = 3", "Yes: 2 + 1 = 3"],
        ["Nee: 3 is niet meer dan 3", "No: 3 is not more than 3"],
        ["Nee: de derde ingang staat uit", "No: the third input is off"],
        ["Ja: de uitgeschakelde derde ingang telt zijn gewicht ook mee", "Yes: the switched-off third input still contributes its weight"]
      ],
      a: 0,
      why: ["De som is precies de drempel, en minstens de drempel is ja.", "The sum is exactly the threshold, and at least the threshold is yes."]
    },
    {
      q: ["Wat betekent een gewicht van 0?", "What does a weight of 0 mean?"],
      opts: [
        ["Die ingang telt niet mee", "That input does not count"],
        ["Die ingang telt dubbel", "That input counts double"],
        ["Het neuron staat uit", "The neuron is off"],
        ["Die ingang haalt altijd 1 van de som af", "That input always subtracts 1 from the total"]
      ],
      a: 0,
      why: ["Ingang × 0 is altijd 0.", "Input × 0 is always 0."]
    },
    {
      q: ["Met welke drempel gedraagt een neuron met gewichten 1, 1, 1 zich als een EN-poort (AND)?", "With which threshold does a neuron with weights 1, 1, 1 behave like an AND gatekeeper?"],
      opts: [
        ["3", "3"],
        ["1", "1"],
        ["2", "2"],
        ["4", "4"]
      ],
      a: 0,
      why: ["Alleen als alle drie aan staan is de som 3.", "Only when all three are on is the sum 3."]
    },
    {
      q: ["Wat doet een perceptron na een fout antwoord?", "What does a perceptron do after a wrong answer?"],
      opts: [
        ["Hij schuift de gewichten een stapje", "It moves the weights a small step"],
        ["Hij gooit het voorbeeld weg", "It throws the example away"],
        ["Hij vraagt een mens om nieuwe gewichten", "It asks a person for new weights"],
        ["Hij zet er vanzelf een extra neuron bij", "It adds an extra neuron by itself"]
      ],
      a: 0,
      why: ["Elke fout geeft een kleine bijstelling. Zo vindt het neuron zelf gewichten die passen bij de voorbeelden.", "Every mistake gives a small adjustment. That way the neuron finds weights that fit the examples by itself."]
    }
  ],
  kern: [
    ["Een neuron telt zijn ingangen op, elk met een gewicht.", "A neuron adds up its inputs, each with a weight."],
    ["Komt de som boven de drempel, dan zegt het ja.", "If the sum reaches the threshold, it says yes."],
    ["Met een andere drempel gedraagt hetzelfde neuron zich als een OF-poort (OR) of een EN-poort (AND).", "With a different threshold the same neuron behaves like an OR gate or an AND gate."]
  ],
  bouw: "het-neuron"
});
