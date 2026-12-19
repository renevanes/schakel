import { les } from '../../les';

export default les({
  slug: "ai-reken-een-neuron-na",
  titel: ["Reken een neuron na", "Work out a neuron"],
  doel: ["Reken stap voor stap uit wat een neuron zegt: keer het gewicht, optellen en vergelijken met de drempel.", "Work out step by step what a neuron says: times the weight, add up and compare with the threshold."],
  leer: ["Een neuron doet altijd drie stappen: elke ingang keer zijn gewicht, alles optellen en vergelijken met de drempel.", "A neuron always does three steps: each input times its weight, add everything up and compare with the threshold."],
  kaarten: [
    {
      kop: ["Drie stappen, altijd dezelfde", "Three steps, always the same"],
      tekst: ["Een neuron lijkt ingewikkeld, maar het doet steeds dezelfde drie stappen. Eerst vermenigvuldigt het elke ingang met zijn gewicht. Dan telt het alle uitkomsten op. Tot slot kijkt het of die som minstens de drempel is. Is dat zo, dan zegt het ja (1). Anders zegt het nee (0).", "A neuron looks complicated, but it always does the same three steps. First it multiplies each input by its weight. Then it adds up all the results. Finally it checks whether that sum is at least the threshold. If so, it says yes (1). Otherwise it says no (0)."],
      bouwer: ["De drie stappen van een neuron: ingang × gewicht voor elke ingang, de gewogen som nemen, en de som vergelijken met de drempel. De uitkomst van die vergelijking is de uitgang van het neuron: 1 of 0.", "The three steps of a neuron: input × weight for each input, take the weighted sum, and compare the sum with the threshold. The result of that comparison is the output of the neuron: 1 or 0."],
      maker: ["y = [Σ wᵢ·xᵢ ≥ θ]. Vaak schrijft men de drempel als extraatje b = −θ: y = [w·x + b ≥ 0]. De stap van som naar uitgang heet de activatiefunctie; hier is dat een trapfunctie.", "y = [Σ wᵢ·xᵢ ≥ θ]. The threshold is often written as an extra b = −θ: y = [w·x + b ≥ 0]. The step from sum to output is called the activation function; here it is a step function."]
    },
    {
      kop: ["Stap 1: keer het gewicht", "Step 1: times the weight"],
      tekst: ["Een neuron kiest of een film goed is voor vanavond. Het heeft drie ingangen: is hij grappig, is hij lang en is hij eng? De gewichten zijn: grappig 3, lang −1 en eng −2. De film van vanavond is grappig en lang, maar niet eng. Stap 1 geeft: grappig 1 × 3 = 3, lang 1 × −1 = −1 en eng 0 × −2 = 0.", "A neuron decides whether a film is good for tonight. It has three inputs: is it funny, is it long and is it scary? The weights are: funny 3, long −1 and scary −2. Tonight’s film is funny and long, but not scary. Step 1 gives: funny 1 × 3 = 3, long 1 × −1 = −1 and scary 0 × −2 = 0."],
      bouwer: ["Invoer: grappig 1, lang 1, eng 0. Gewichten: 3, −1, −2. Per ingang: 1 × 3 = 3, 1 × −1 = −1, 0 × −2 = 0. Een ingang die 0 is, geeft altijd 0, wat het gewicht ook is.", "Input: funny 1, long 1, scary 0. Weights: 3, −1, −2. Per input: 1 × 3 = 3, 1 × −1 = −1, 0 × −2 = 0. An input of 0 always gives 0, whatever the weight."],
      maker: ["x = (1, 1, 0), w = (3, −1, −2). De producten wᵢ·xᵢ zijn (3, −1, 0). In een computer gebeurt dit voor alle ingangen tegelijk, als één vermenigvuldiging van twee rijen.", "x = (1, 1, 0), w = (3, −1, −2). The products wᵢ·xᵢ are (3, −1, 0). In a computer this happens for all inputs at once, as one multiplication of two rows."]
    },
    {
      kop: ["Stap 2: optellen", "Step 2: add up"],
      tekst: ["Nu telt het neuron de drie uitkomsten op: 3 + (−1) + 0 = 2. Een negatief gewicht trekt dus iets af. Zo kan een ingang het neuron afremmen: een lange film maakt de kans op ja kleiner. Een groot positief gewicht duwt juist hard richting ja.", "Now the neuron adds up the three results: 3 + (−1) + 0 = 2. So a negative weight takes something away. That is how an input can hold the neuron back: a long film makes yes less likely. A big positive weight pushes hard towards yes."],
      bouwer: ["De gewogen som is 3 − 1 + 0 = 2. Positieve gewichten werken als stimulans, negatieve als rem. Hoe groter het getal, hoe meer die ingang meetelt.", "The weighted sum is 3 − 1 + 0 = 2. Positive weights work as a push, negative ones as a brake. The bigger the number, the more that input counts."],
      maker: ["w·x = 2. In de biologie heten positieve verbindingen exciterend en negatieve inhiberend. Het teken van een gewicht zegt dus welke kant een ingang op duwt, de grootte hoe hard.", "w·x = 2. In biology positive connections are called excitatory and negative ones inhibitory. So the sign of a weight says which way an input pushes, the size how hard."]
    },
    {
      kop: ["Stap 3: vergelijk met de drempel", "Step 3: compare with the threshold"],
      tekst: ["De drempel is 2. De som is 2, en 2 is minstens 2. Het neuron zegt dus ja: kijk deze film. Was de film ook eng geweest, dan kwam er bij stap 1 nog −2 bij. De som wordt dan 3 − 1 − 2 = 0. Dat is minder dan 2, dus dan zegt het neuron nee.", "The threshold is 2. The sum is 2, and 2 is at least 2. So the neuron says yes: watch this film. If the film had also been scary, step 1 would have added −2. The sum then becomes 3 − 1 − 2 = 0. That is less than 2, so then the neuron says no."],
      bouwer: ["Som 2 ≥ drempel 2, dus de uitgang is 1. Met eng erbij: som 0 < 2, dus de uitgang is 0. Let op: precies gelijk aan de drempel telt hier als ja.", "Sum 2 ≥ threshold 2, so the output is 1. With scary added: sum 0 < 2, so the output is 0. Note: exactly equal to the threshold counts as yes here."],
      maker: ["Met x = (1, 1, 1) is w·x = 0 < θ = 2, dus y = 0. De grens w·x = θ is in de ruimte van invoeren een plat vlak. Aan de ene kant zegt het neuron ja, aan de andere kant nee. Een neuron is dus een lineaire scheiding.", "With x = (1, 1, 1), w·x = 0 < θ = 2, so y = 0. The border w·x = θ is a flat plane in the space of inputs. On one side the neuron says yes, on the other no. So a neuron is a linear separation."]
    },
    {
      kop: ["Een neuron in een groot netwerk", "A neuron in a big network"],
      tekst: ["In een echte AI krijgt een neuron niet drie ingangen, maar soms duizenden. Die ingangen zijn vaak getallen zoals 0,7 in plaats van alleen aan of uit. En in plaats van een harde grens geeft het neuron vaak een getal terug, zoals 0,9 voor bijna zeker ja. De drie stappen blijven hetzelfde. Daarom kan een computer het zo snel: het is alleen vermenigvuldigen, optellen en vergelijken.", "In a real AI a neuron gets not three inputs, but sometimes thousands. Those inputs are often numbers like 0.7 instead of just on or off. And instead of a hard limit the neuron often gives back a number, like 0.9 for almost certainly yes. The three steps stay the same. That is why a computer can do it so fast: it is only multiplying, adding and comparing."],
      bouwer: ["Echte neuronen in een netwerk werken met kommagetallen. In plaats van de harde drempel gebruiken ze een zachte bocht, zoals de sigmoïde (een S-vormige lijn van 0 naar 1). Zo kan een netwerk zeggen hoe zeker het is.", "Real neurons in a network work with decimal numbers. Instead of the hard threshold they use a soft bend, like the sigmoid (an S-shaped line from 0 to 1). That way a network can say how sure it is."],
      maker: ["In moderne netwerken is de activatie meestal ReLU (max(0, z)) of een variant daarvan. Een laag met n ingangen en m neuronen doet n × m vermenigvuldigingen; een videokaart voert er miljarden per seconde uit.", "In modern networks the activation is usually ReLU (max(0, z)) or a variant of it. A layer with n inputs and m neurons does n × m multiplications; a graphics card carries out billions of them per second."]
    }
  ],
  proef: {
    w: "narekenen",
    kop: ["Proefje: voorspel het neuron", "Try it: predict the neuron"],
    tekst: ["Je ziet de ingangen van een film en de gewichten. Reken in je hoofd of op papier, kies ja of nee, en kijk dan de drie stappen na.", "You see the inputs of a film and the weights. Work it out in your head or on paper, choose yes or no, then check the three steps."],
    opdracht: ["Voorspel het neuron drie keer goed.", "Predict the neuron correctly three times."]
  },
  vragen: [
    {
      q: ["Een ingang is 0 en zijn gewicht is 5. Hoeveel telt die ingang mee in de som?", "An input is 0 and its weight is 5. How much does that input add to the sum?"],
      opts: [
        ["0", "0"],
        ["5", "5"],
        ["1", "1"],
        ["50", "50"]
      ],
      a: 0,
      why: ["0 × 5 = 0. Een ingang die uit staat, telt nooit mee.", "0 × 5 = 0. An input that is off never counts."]
    },
    {
      q: ["Ingangen 1, 1, 1, gewichten 2, −1, 1 en drempel 3. Wat zegt het neuron?", "Inputs 1, 1, 1, weights 2, −1, 1 and threshold 3. What does the neuron say?"],
      opts: [
        ["Nee, want de som is 2", "No, because the sum is 2"],
        ["Ja, want de som is 4", "Yes, because the sum is 4"],
        ["Ja, want alle ingangen staan aan", "Yes, because all inputs are on"],
        ["Nee, want een negatief gewicht maakt altijd nee", "No, because a negative weight always means no"]
      ],
      a: 0,
      why: ["2 − 1 + 1 = 2, en dat is minder dan 3.", "2 − 1 + 1 = 2, and that is less than 3."]
    },
    {
      q: ["Zet de stappen van een neuron op volgorde.", "Put the steps of a neuron in order."],
      opts: [
        ["Elke ingang keer zijn gewicht", "Each input times its weight"],
        ["Alle uitkomsten optellen", "Add up all the results"],
        ["De som vergelijken met de drempel", "Compare the sum with the threshold"],
        ["Ja (1) of nee (0) zeggen", "Say yes (1) or no (0)"]
      ],
      why: ["Een neuron doet altijd dezelfde stappen: eerst keer het gewicht, dan optellen, dan vergelijken met de drempel. Pas daarna weet het of het ja of nee zegt.", "A neuron always does the same steps: first times the weight, then add up, then compare with the threshold. Only then does it know whether to say yes or no."],
      kind: "order"
    },
    {
      q: ["Wat doet een negatief gewicht?", "What does a negative weight do?"],
      opts: [
        ["Het trekt iets af als die ingang aan staat", "It takes something away when that input is on"],
        ["Het zet het hele neuron uit", "It switches the whole neuron off"],
        ["Het laat die ingang dubbel meetellen", "It makes that input count double"],
        ["Het verhoogt de drempel van het neuron", "It raises the threshold of the neuron"]
      ],
      a: 0,
      why: ["Zo kan een ingang het neuron afremmen, zoals een lange film.", "That way an input can hold the neuron back, like a long film."]
    }
  ],
  kern: [
    ["Stap 1: vermenigvuldig elke ingang met zijn gewicht.", "Step 1: multiply each input by its weight."],
    ["Stap 2: tel alle uitkomsten op; een negatief gewicht trekt iets af.", "Step 2: add all the results; a negative weight takes something away."],
    ["Stap 3: vergelijk de som met de drempel.", "Step 3: compare the sum with the threshold."]
  ]
});
