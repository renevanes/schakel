import { les } from '../../les.ts';

export default les({
  slug: "ai-reken-een-neuron-na",
  titel: ["Reken een neuron na", "Work out a neuron"],
  doel: ["Reken stap voor stap uit wat een neuron zegt: keer het gewicht, optellen en vergelijken met de drempel.", "Work out step by step what a neuron says: times the weight, add up and compare with the threshold."],
  leer: ["Een neuron doet altijd drie stappen: elke ingang keer zijn gewicht, alles optellen en vergelijken met de drempel.", "A neuron always does three steps: each input times its weight, add everything up and compare with the threshold."],
  kaarten: [
    {
      kop: ["Drie stappen, altijd dezelfde", "Three steps, always the same"],
      tekst: ["Een neuron lijkt ingewikkeld, maar het doet steeds dezelfde drie stappen. Eerst vermenigvuldigt het elke ingang met zijn gewicht. Dan telt het alle uitkomsten op. Tot slot kijkt het of die som minstens de drempel is. Is dat zo, dan zegt het ja (1). Anders zegt het nee (0). Meer kan een neuron echt niet. Je hebt er alleen de tafels en wat optellen voor nodig, dus je kunt het gewoon op een kladblaadje narekenen.", "A neuron looks complicated, but it always does the same three steps. First it multiplies each input by its weight. Then it adds up all the results. Finally it checks whether that sum is at least the threshold. If so, it says yes (1). Otherwise it says no (0). A neuron really cannot do more than that. You only need your times tables and a little adding, so you can simply check it on a piece of scrap paper."],
      bouwer: ["In één regel: uitgang = 1 als x₁ × w₁ + x₂ × w₂ + … minstens de drempel is, en anders 0. De x’en zijn de ingangen en de w’s de gewichten (weights). Die laatste stap, van een som naar een antwoord, heet de activatie. Bij grote netwerken is dat vaak een vloeiende stap in plaats van alleen 0 of 1.", "In one line: output = 1 if x₁ × w₁ + x₂ × w₂ + … is at least the threshold, and otherwise 0. The x’s are the inputs and the w’s the weights. That last step, from a sum to an answer, is called the activation. In large networks it is often a smooth step instead of only 0 or 1."],
      maker: ["y = [Σ wᵢ·xᵢ ≥ θ]. Vaak schrijft men de drempel als extraatje b = −θ: y = [w·x + b ≥ 0]. De stap van som naar uitgang heet de activatiefunctie; hier is dat een trapfunctie.", "y = [Σ wᵢ·xᵢ ≥ θ]. The threshold is often written as an extra b = −θ: y = [w·x + b ≥ 0]. The step from sum to output is called the activation function; here it is a step function."]
    },
    {
      kop: ["Stap 1: keer het gewicht", "Step 1: times the weight"],
      tekst: ["Een neuron kiest of een film goed is voor vanavond. Het heeft drie ingangen: is hij grappig, is hij lang en is hij eng? De gewichten zijn: grappig 3, lang −1 en eng −2. De film van vanavond is grappig en lang, maar niet eng. Stap 1 geeft: grappig 1 × 3 = 3, lang 1 × −1 = −1 en eng 0 × −2 = 0. Een ingang die uit staat levert dus altijd 0 op, hoe groot zijn gewicht ook is.", "A neuron decides whether a film is good for tonight. It has three inputs: is it funny, is it long and is it scary? The weights are: funny 3, long −1 and scary −2. Tonight’s film is funny and long, but not scary. Step 1 gives: funny 1 × 3 = 3, long 1 × −1 = −1 and scary 0 × −2 = 0. So an input that is off always gives 0, however large its weight is."],
      bouwer: ["Invoer: grappig 1, lang 1, eng 0. Gewichten: 3, −1, −2. Per ingang: 1 × 3 = 3, 1 × −1 = −1, 0 × −2 = 0. Een ingang die 0 is, geeft altijd 0, wat het gewicht ook is.", "Input: funny 1, long 1, scary 0. Weights: 3, −1, −2. Per input: 1 × 3 = 3, 1 × −1 = −1, 0 × −2 = 0. An input of 0 always gives 0, whatever the weight."],
      maker: ["x = (1, 1, 0), w = (3, −1, −2). De producten wᵢ·xᵢ zijn (3, −1, 0). In een computer gebeurt dit voor alle ingangen tegelijk, als één vermenigvuldiging van twee rijen.", "x = (1, 1, 0), w = (3, −1, −2). The products wᵢ·xᵢ are (3, −1, 0). In a computer this happens for all inputs at once, as one multiplication of two rows."]
    },
    {
      kop: ["Stap 2: optellen", "Step 2: add up"],
      tekst: ["Nu telt het neuron de drie uitkomsten op: 3 + (−1) + 0 = 2. Een negatief gewicht trekt dus iets af. Zo kan een ingang het neuron afremmen: een lange film maakt de kans op ja kleiner. Een groot positief gewicht duwt juist hard richting ja. Je kunt het zien als touwtrekken: positieve gewichten trekken naar ja, negatieve naar nee, en de som laat zien welke kant wint en met hoeveel verschil.", "Now the neuron adds up the three results: 3 + (−1) + 0 = 2. So a negative weight takes something away. That is how an input can hold the neuron back: a long film makes yes less likely. A big positive weight pushes hard towards yes. You can see it as a tug of war: positive weights pull towards yes, negative ones towards no, and the sum shows which side wins and by how much."],
      bouwer: ["Dit heet de gewogen som. Bij hersencellen zie je iets dat erop lijkt: sommige verbindingen stimuleren een cel, andere remmen hem af. Let bij het rekenen op de tekens: een ingang van 1 met gewicht −1 geeft −1, maar een ingang van 0 geeft altijd 0, hoe groot het gewicht ook is.", "This is called the weighted sum. Brain cells show something similar: some connections stimulate a cell, others slow it down. Watch the signs when calculating: an input of 1 with weight −1 gives −1, but an input of 0 always gives 0, however large the weight is."],
      maker: ["w·x = 2. In de biologie heten positieve verbindingen exciterend en negatieve inhiberend. Het teken van een gewicht zegt dus welke kant een ingang op duwt, de grootte hoe hard.", "w·x = 2. In biology positive connections are called excitatory and negative ones inhibitory. So the sign of a weight says which way an input pushes, the size how hard."]
    },
    {
      kop: ["Stap 3: vergelijk met de drempel", "Step 3: compare with the threshold"],
      tekst: ["De drempel is 2. De som is 2, en 2 is minstens 2. Het neuron zegt dus ja: kijk deze film. Was de film ook eng geweest, dan kwam er bij stap 1 nog −2 bij. De som wordt dan 3 − 1 − 2 = 0. Dat is minder dan 2, dus dan zegt het neuron nee. Er zit dus maar één ingang tussen ja en nee. Zo zie je ook waarom je bij een uitkomst vlak bij de drempel voorzichtig moet zijn: een klein verschil draait het antwoord om.", "The threshold is 2. The sum is 2, and 2 is at least 2. So the neuron says yes: watch this film. If the film had also been scary, step 1 would have added −2. The sum then becomes 3 − 1 − 2 = 0. That is less than 2, so then the neuron says no. So there is only one input between yes and no. It also shows why you should be careful with a result close to the threshold: a small difference turns the answer around."],
      bouwer: ["Kort geschreven: 2 ≥ 2, dus de uitgang is 1. Met eng erbij: 0 < 2, dus 0. Het teken ≥ betekent groter dan of gelijk aan, en dat gelijk aan maakt hier het verschil. Hoe ver de som boven of onder de drempel ligt, heet de marge. Hier is die 0.", "Written briefly: 2 ≥ 2, so the output is 1. With scary added: 0 < 2, so 0. The sign ≥ means greater than or equal to, and that equal to makes the difference here. How far the sum is above or below the threshold is called the margin. Here it is 0."],
      maker: ["Met x = (1, 1, 1) is w·x = 0 < θ = 2, dus y = 0. De grens w·x = θ is in de ruimte van invoeren een plat vlak. Aan de ene kant zegt het neuron ja, aan de andere kant nee. Een neuron is dus een lineaire scheiding.", "With x = (1, 1, 1), w·x = 0 < θ = 2, so y = 0. The border w·x = θ is a flat plane in the space of inputs. On one side the neuron says yes, on the other no. So a neuron is a linear separation."]
    },
    {
      kop: ["Een neuron in een groot netwerk", "A neuron in a big network"],
      tekst: ["In een echte AI krijgt een neuron niet drie ingangen, maar soms duizenden. Die ingangen zijn vaak getallen zoals 0,7 in plaats van alleen aan of uit. En in plaats van een harde grens geeft het neuron vaak een getal terug, zoals 0,9 voor bijna zeker ja. De drie stappen blijven hetzelfde. Daarom kan een computer het zo snel: het is alleen vermenigvuldigen, optellen en vergelijken.", "In a real AI a neuron gets not three inputs, but sometimes thousands. Those inputs are often numbers like 0.7 instead of just on or off. And instead of a hard limit the neuron often gives back a number, like 0.9 for almost certainly yes. The three steps stay the same. That is why a computer can do it so fast: it is only multiplying, adding and comparing."],
      bouwer: ["Echte neuronen in een netwerk werken met kommagetallen. In plaats van de harde drempel gebruiken ze een zachte bocht, zoals de sigmoïde (een S-vormige lijn van 0 naar 1). Zo kan een netwerk zeggen hoe zeker het is.", "Real neurons in a network work with decimal numbers. Instead of the hard threshold they use a soft bend, like the sigmoid (an S-shaped line from 0 to 1). That way a network can say how sure it is."],
      maker: ["In moderne netwerken is de activatie meestal ReLU (max(0, z)) of een variant daarvan. Een laag met n ingangen en m neuronen doet n × m vermenigvuldigingen; een videokaart voert er miljarden per seconde uit.", "In modern networks the activation is usually ReLU (max(0, z)) or a variant of it. A layer with n inputs and m neurons does n × m multiplications; a graphics card carries out billions of them per second."]
    },
    {
      kop: ["Reken mee: met kommagetallen", "Work it out: with decimals"],
      tekst: ["Niet elke film is helemaal grappig of helemaal niet. Stel: deze film is 0,8 grappig, 0,5 lang en 0,2 eng. Met dezelfde gewichten 3, −1 en −2 wordt dat 0,8 × 3 = 2,4, dan 0,5 × −1 = −0,5 en 0,2 × −2 = −0,4. Samen is dat 1,5. Dat is minder dan de drempel 2, dus nee. Zo kan een neuron ook met twijfel werken: iets hoeft niet waar of onwaar te zijn, het kan er ook ergens tussenin zitten.", "Not every film is completely funny or not at all. Suppose this film is 0.8 funny, 0.5 long and 0.2 scary. With the same weights 3, −1 and −2 that becomes 0.8 × 3 = 2.4, then 0.5 × −1 = −0.5 and 0.2 × −2 = −0.4. Together that is 1.5. That is less than the threshold 2, so no. That way a neuron can also work with doubt: something need not be true or false, it can be somewhere in between."],
      bouwer: ["Met kommagetallen als ingang zie je meer dan aan of uit: hoeveel van iets. De som zegt nu ook hoe ver je van de drempel zit. 1,5 tegen drempel 2 is net nee, 0,2 zou ver weg zijn.", "With decimals as input you see more than on or off: how much of something. The sum now also says how far you are from the threshold. 1.5 against threshold 2 is just no, 0.2 would be far away."],
      maker: ["w·x = 2,4 − 0,5 − 0,4 = 1,5; met b = −2 is z = −0,5. Een sigmoïde maakt daar σ(−0,5) ≈ 0,38 van: eerder nee dan ja, maar niet zeker. Die zachte uitgang geeft bij het leren een bruikbare helling.", "w·x = 2.4 − 0.5 − 0.4 = 1.5; with b = −2, z = −0.5. A sigmoid turns that into σ(−0.5) ≈ 0.38: more no than yes, but not certain. That soft output gives a useful slope when learning."]
    },
    {
      kop: ["De drempel als extra ingang", "The threshold as an extra input"],
      tekst: ["Een handige truc: geef het neuron een vierde ingang die altijd aan staat, met gewicht −2. Dan zit de drempel in de som. Het neuron hoeft alleen nog te kijken of de som minstens 0 is. Voor de film van vanavond: 3 − 1 + 0 − 2 = 0, dus ja. Zelfde antwoord, maar nu is alles gewoon een gewicht. Dat rekent makkelijker, en bij het leren mag dat ene getal gewoon meeschuiven met de rest.", "A handy trick: give the neuron a fourth input that is always on, with weight −2. Then the threshold is in the sum. The neuron only has to check whether the sum is at least 0. For tonight’s film: 3 − 1 + 0 − 2 = 0, so yes. Same answer, but now everything is just a weight. That makes the sums easier, and when learning, that one number can simply shift along with the rest."],
      bouwer: ["Dat vaste gewicht heet de bias. Voordeel: bij het leren schuift de drempel nu op precies dezelfde manier als de andere gewichten. Je hebt maar één regel nodig.", "That fixed weight is called the bias. Advantage: when learning, the threshold now shifts in exactly the same way as the other weights. You only need one rule."],
      maker: ["Met x₀ = 1 en w₀ = b wordt y = [w·x ≥ 0] voor de uitgebreide vectoren. In een laag is b een vector die bij W·x wordt opgeteld; op een videokaart zit die optelling vaak in dezelfde rekenstap.", "With x₀ = 1 and w₀ = b, y = [w·x ≥ 0] for the extended vectors. In a layer b is a vector added to W·x; on a graphics card that addition is often part of the same calculation step."]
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
