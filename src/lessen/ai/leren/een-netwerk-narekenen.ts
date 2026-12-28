import { les } from '../../les.ts';

export default les({
  slug: "ai-een-netwerk-narekenen",
  titel: ["Een klein netwerk narekenen", "Work out a small network"],
  doel: ["Reken een netwerk van drie neuronen door, laag voor laag, en zie hoe twee lagen iets kunnen wat één neuron niet kan.", "Work through a network of three neurons, layer by layer, and see how two layers can do something one neuron cannot."],
  leer: ["In een netwerk wordt de uitgang van de ene laag de ingang van de volgende. Zo kunnen samen simpele neuronen lastige vragen beantwoorden.", "In a network the output of one layer becomes the input of the next. That way simple neurons together can answer hard questions."],
  kaarten: [
    {
      kop: ["De vraag: precies één", "The question: exactly one"],
      tekst: ["Twee vrienden, A en B, kunnen je komen helpen. Je wilt precies één helper: met twee is het te druk, met nul lukt het niet. Dus: als precies één van de twee komt, zeg je ja. Komen ze allebei of geen van beiden, dan zeg je nee. Dit heet een ANDERS-vraag, net als de ANDERS-poort (XOR) bij Computer bouwen. Het lijkt een simpele vraag, maar neuronen hadden er jarenlang moeite mee.", "Two friends, A and B, can come and help you. You want exactly one helper: with two it is too crowded, with none it does not work. So: if exactly one of the two comes, you say yes. If both come or neither, you say no. This is called an XOR question, just like the XOR gatekeeper in Building a computer. It looks like a simple question, but neurons struggled with it for years."],
      bouwer: ["De gevraagde uitgang is ANDERS (XOR): 1 bij (0, 1) en (1, 0), en 0 bij (0, 0) en (1, 1). In een waarheidstabel staan de vier standen onder elkaar.", "The required output is XOR: 1 for (0, 1) and (1, 0), and 0 for (0, 0) and (1, 1). In a truth table the four combinations sit below each other."],
      maker: ["XOR is het klassieke voorbeeld van een functie die niet lineair te scheiden is. Zet de vier punten in een vlak: de twee ja-punten liggen schuin tegenover elkaar, en geen rechte lijn zet ze aan één kant.", "XOR is the classic example of a function that is not linearly separable. Put the four points in a plane: the two yes points sit diagonally opposite each other, and no straight line puts them on one side."]
    },
    {
      kop: ["Eén neuron lukt het niet", "One neuron cannot do it"],
      tekst: ["Probeer het met één neuron. Om ja te zeggen bij alleen A, moet het gewicht van A groot genoeg zijn. Om ja te zeggen bij alleen B, ook het gewicht van B. Maar staan ze dan allebei aan, dan is de som nog groter, en zegt het neuron zeker ja. Precies één kan één neuron dus niet herkennen. Meer meetellen kan alleen meer ja geven, nooit weer nee. Er is dus nog een neuron nodig dat op de rem trapt.", "Try it with one neuron. To say yes with only A, the weight of A must be big enough. To say yes with only B, the weight of B too. But if both are on, the sum is even bigger, and the neuron certainly says yes. So one neuron cannot recognise exactly one. More inputs can only give more yes, never no again. So another neuron is needed to step on the brake."],
      bouwer: ["Voor (1, 0) moet w₁ ≥ drempel zijn, voor (0, 1) ook w₂ ≥ drempel. Bij (0, 0) moet de som 0 onder de drempel blijven, dus de drempel is positief. Dan is w₁ + w₂ zeker groter dan de drempel, en (1, 1) geeft ja.", "For (1, 0) w₁ ≥ threshold, for (0, 1) also w₂ ≥ threshold. For (0, 0) the sum 0 must stay below the threshold, so the threshold is positive. Then w₁ + w₂ is certainly above the threshold, and (1, 1) gives yes."],
      maker: ["Uit w₁ ≥ θ, w₂ ≥ θ en 0 < θ volgt w₁ + w₂ ≥ 2θ > θ: tegenspraak met y(1, 1) = 0. Minsky en Papert lieten dit in 1969 zien. Het remde het onderzoek naar neurale netwerken jarenlang af.", "From w₁ ≥ θ, w₂ ≥ θ and 0 < θ it follows that w₁ + w₂ ≥ 2θ > θ: a contradiction with y(1, 1) = 0. Minsky and Papert showed this in 1969. It slowed research into neural networks down for years."]
    },
    {
      kop: ["Laag 1: twee hulpneuronen", "Layer 1: two helper neurons"],
      tekst: ["Daarom zetten we eerst twee neuronen naast elkaar. Neuron 1 vraagt: komt er minstens één? Gewichten 1 en 1, drempel 1. Neuron 2 vraagt: komen ze niet allebei? Gewichten −1 en −1, drempel −1. Komen ze allebei, dan is de som −2, en dat is onder de drempel. Neuron 2 zegt dan nee, anders ja. Geen van tweeën beantwoordt de echte vraag, maar samen hebben ze alles wat ervoor nodig is.", "So first we put two neurons side by side. Neuron 1 asks: does at least one come? Weights 1 and 1, threshold 1. Neuron 2 asks: do they not both come? Weights −1 and −1, threshold −1. If both come, the sum is −2, which is below the threshold. Neuron 2 then says no, otherwise yes. Neither answers the real question, but together they have everything that is needed for it."],
      bouwer: ["De verborgen laag heeft twee neuronen. Neuron 1 werkt als OF-poort (OR): drempel 1. Neuron 2 werkt als NEN-poort (NAND): gewichten −1, drempel −1. Ze heten verborgen omdat je hun uitgang niet ziet als gebruiker.", "The hidden layer has two neurons. Neuron 1 works as an OR gatekeeper: threshold 1. Neuron 2 works as a NAND gatekeeper: weights −1, threshold −1. They are called hidden because as a user you do not see their output."],
      maker: ["h₁ = [x₁ + x₂ ≥ 1] (OR), h₂ = [−x₁ − x₂ ≥ −1] (NAND). De verborgen laag zet de vier invoerpunten om naar nieuwe plekken: (0, 1), (1, 1), (1, 1) en (1, 0). In die nieuwe ruimte is het probleem wel met één lijn te scheiden.", "h₁ = [x₁ + x₂ ≥ 1] (OR), h₂ = [−x₁ − x₂ ≥ −1] (NAND). The hidden layer maps the four input points to new places: (0, 1), (1, 1), (1, 1) and (1, 0). In that new space the problem can be separated with one line."]
    },
    {
      kop: ["Laag 2: de uitgang", "Layer 2: the output"],
      tekst: ["Het laatste neuron krijgt niet A en B, maar de antwoorden van neuron 1 en 2. Het vraagt: zeggen ze allebei ja? Gewichten 1 en 1, drempel 2. Reken het na voor alleen A: neuron 1 zegt ja (som 1), neuron 2 zegt ja (som −1). De uitgang krijgt 1 + 1 = 2, dat is de drempel, dus ja. Bij A en B samen zegt neuron 2 nee, en wordt het nee. Zo lossen drie simpele neuronen samen op wat één niet kon.", "The last neuron does not get A and B, but the answers of neurons 1 and 2. It asks: do they both say yes? Weights 1 and 1, threshold 2. Work it out for only A: neuron 1 says yes (sum 1), neuron 2 says yes (sum −1). The output gets 1 + 1 = 2, which is the threshold, so yes. With A and B together neuron 2 says no, and the answer is no. So three simple neurons together solve what one could not."],
      bouwer: ["De uitgangslaag is een EN-poort (AND) op de twee verborgen neuronen: OF en NEN samen geeft ANDERS. Alle vier standen: (0, 0) → 0 en 1 → 0; (1, 0) → 1 en 1 → 1; (0, 1) → 1 en 1 → 1; (1, 1) → 1 en 0 → 0.", "The output layer is an AND gatekeeper on the two hidden neurons: OR and NAND together give XOR. All four combinations: (0, 0) → 0 and 1 → 0; (1, 0) → 1 and 1 → 1; (0, 1) → 1 and 1 → 1; (1, 1) → 1 and 0 → 0."],
      maker: ["y = [h₁ + h₂ ≥ 2] = AND(OR(x), NAND(x)) = XOR(x). Het netwerk heeft 2 × 2 + 2 = 6 gewichten en 3 drempels, dus 9 parameters. Elk netwerk van drempelneuronen is zo een schakeling van poorten.", "y = [h₁ + h₂ ≥ 2] = AND(OR(x), NAND(x)) = XOR(x). The network has 2 × 2 + 2 = 6 weights and 3 thresholds, so 9 parameters. Every network of threshold neurons is a circuit of gatekeepers like this."]
    },
    {
      kop: ["Waarom lagen zo sterk zijn", "Why layers are so strong"],
      tekst: ["Elke laag maakt van de ingangen nieuwe, handigere vragen. Hier maakte laag 1 van A en B de vragen minstens één en niet allebei. Daarmee was het laatste neuron makkelijk. In een netwerk dat foto’s herkent, maakt de eerste laag vragen als zit hier een streepje? De volgende laag maakt daar zit hier een oog? van. Zo bouwt elke laag voort op de vorige.", "Each layer turns the inputs into new, more useful questions. Here layer 1 turned A and B into the questions at least one and not both. With those the last neuron had an easy job. In a network that recognises photos, the first layer makes questions like is there a little line here? The next layer turns those into is there an eye here? That way each layer builds on the one before."],
      bouwer: ["Een verborgen laag leert zelf nuttige kenmerken. Bij XOR kozen wij de gewichten met de hand; in een echt netwerk leert terugrekenen (backpropagation) ze uit voorbeelden. Meer lagen geeft meer stappen van eenvoudig naar ingewikkeld.", "A hidden layer learns useful features by itself. For XOR we chose the weights by hand; in a real network backpropagation learns them from examples. More layers give more steps from simple to complicated."],
      maker: ["Met één verborgen laag en genoeg neuronen kan een netwerk elke redelijke functie benaderen (de universele benaderingsstelling). Diepe netwerken doen het in de praktijk met veel minder neuronen, omdat ze kenmerken hergebruiken: randen worden vormen, vormen worden onderdelen.", "With one hidden layer and enough neurons a network can approximate any reasonable function (the universal approximation theorem). Deep networks do it in practice with far fewer neurons, because they reuse features: edges become shapes, shapes become parts."]
    },
    {
      kop: ["Reken mee: de hele tabel", "Work it out: the whole table"],
      tekst: ["Reken nu de andere twee gevallen na. Geen van beiden komt: neuron 1 heeft som 0, onder drempel 1, dus nee. Neuron 2 heeft som 0, boven drempel −1, dus ja. De uitgang krijgt 0 + 1 = 1, onder drempel 2: nee. Alleen B komt: precies zoals alleen A, dus ja. Alle vier de gevallen kloppen. Je hebt nu met de hand gedaan wat een groot netwerk miljarden keren per seconde doet.", "Now check the other two cases. Neither comes: neuron 1 has sum 0, below threshold 1, so no. Neuron 2 has sum 0, above threshold −1, so yes. The output gets 0 + 1 = 1, below threshold 2: no. Only B comes: exactly like only A, so yes. All four cases are right. You have now done by hand what a large network does billions of times per second."],
      bouwer: ["De tabel: (0, 0) geeft nee, (1, 0) ja, (0, 1) ja en (1, 1) nee. Het netwerk doet precies wat een ANDERS-poort (XOR) doet, met drie neuronen in twee lagen.", "The table: (0, 0) gives no, (1, 0) yes, (0, 1) yes and (1, 1) no. The network does exactly what a XOR gate does, with three neurons in two layers."],
      maker: ["Verborgen laag per invoer: (0,0) → (0,1), (1,0) → (1,1), (0,1) → (1,1), (1,1) → (1,0). Alleen (1,1) in de verborgen ruimte haalt de drempel 2 van de uitgang. De twee ja-punten vallen samen, daarom werkt één lijn.", "Hidden layer per input: (0,0) → (0,1), (1,0) → (1,1), (0,1) → (1,1), (1,1) → (1,0). Only (1,1) in the hidden space reaches the output threshold 2. The two yes points coincide, which is why one line works."]
    },
    {
      kop: ["Kan het met twee?", "Can it be done with two?"],
      tekst: ["Het kan ook met twee neuronen, als het laatste neuron A en B zelf ook mag zien. Neuron 1 vraagt: komen ze allebei? Het laatste neuron telt A + B, en trekt daar twee keer het antwoord van neuron 1 vanaf. Drempel 1. Allebei: 1 + 1 − 2 = 0, nee. Eén van de twee: 1, ja. Geen: 0, nee. Er zijn dus vaak meer bouwplannen die hetzelfde antwoord geven, en het netwerk vindt er zelf een.", "It can also be done with two neurons, if the last neuron may also see A and B itself. Neuron 1 asks: are they both coming? The last neuron adds A + B, and subtracts twice the answer of neuron 1. Threshold 1. Both: 1 + 1 − 2 = 0, no. One of the two: 1, yes. Neither: 0, no. So there are often several designs that give the same answer, and the network finds one by itself."],
      bouwer: ["Hier gaan de ingangen langs de verborgen laag heen rechtstreeks naar de uitgang. Er zijn dus meer manieren om een netwerk te bouwen dan alleen laag achter laag.", "Here the inputs go past the hidden layer straight to the output. So there are more ways to build a network than just layer after layer."],
      maker: ["h = [x₁ + x₂ ≥ 2] (EN), y = [x₁ + x₂ − 2h ≥ 1]. Zulke verbindingen die een laag overslaan, zijn het idee achter restverbindingen in diepe netwerken: de uitgang krijgt zowel de ruwe als de bewerkte invoer.", "h = [x₁ + x₂ ≥ 2] (AND), y = [x₁ + x₂ − 2h ≥ 1]. Such connections that skip a layer are the idea behind residual connections in deep networks: the output gets both the raw and the processed input."]
    }
  ],
  proef: {
    w: "netwerk2",
    kop: ["Proefje: reken het netwerk door", "Try it: work through the network"],
    tekst: ["Zet A en B aan of uit. Je ziet bij elk neuron de som en de drempel, eerst in laag 1 en dan bij de uitgang.", "Switch A and B on or off. For each neuron you see the sum and the threshold, first in layer 1 and then at the output."],
    opdracht: ["Probeer alle vier de standen en reken ze na.", "Try all four combinations and check them."]
  },
  vragen: [
    {
      q: ["Waarom kan één neuron niet precies één herkennen?", "Why can one neuron not recognise exactly one?"],
      opts: [
        ["Als A en B elk genoeg zijn, is A en B samen zeker genoeg", "If A and B are each enough, A and B together are certainly enough"],
        ["Omdat een neuron maar één ingang tegelijk kan bekijken", "Because a neuron can only look at one input at a time"],
        ["Omdat gewichten niet negatief mogen zijn, en dat is nodig", "Because weights may not be negative, and that is needed"],
        ["Omdat de drempel altijd 0 is en dus alles ja geeft", "Because the threshold is always 0, so everything gives yes"]
      ],
      a: 0,
      why: ["De som van twee kan alleen groter worden. Daarom heb je een tweede laag nodig.", "The sum of two can only get bigger. That is why you need a second layer."]
    },
    {
      q: ["Wat krijgt het uitgangsneuron als ingang?", "What does the output neuron get as input?"],
      opts: [
        ["De antwoorden van neuron 1 en 2", "The answers of neurons 1 and 2"],
        ["Alleen A, want B gaat naar neuron 2", "Only A, because B goes to neuron 2"],
        ["A en B, net als de neuronen in laag 1", "A and B, just like the neurons in layer 1"],
        ["De drempels van neuron 1 en 2", "The thresholds of neurons 1 and 2"]
      ],
      a: 0,
      why: ["De uitgang van de ene laag is de ingang van de volgende.", "The output of one layer is the input of the next."]
    },
    {
      q: ["A en B staan allebei aan. Wat zegt neuron 2 (gewichten −1, −1, drempel −1)?", "A and B are both on. What does neuron 2 say (weights −1, −1, threshold −1)?"],
      opts: [
        ["Nee: −2 is minder dan −1", "No: −2 is less than −1"],
        ["Ja: −2 is meer dan −1", "Yes: −2 is more than −1"],
        ["Ja: twee ingangen staan aan", "Yes: two inputs are on"],
        ["Nee: neuron 2 zegt altijd nee", "No: neuron 2 always says no"]
      ],
      a: 0,
      why: ["−1 − 1 = −2, en dat ligt onder de drempel −1.", "−1 − 1 = −2, which is below the threshold −1."]
    },
    {
      q: ["Wat doet een verborgen laag?", "What does a hidden layer do?"],
      opts: [
        ["Hij maakt van de ingangen nieuwe, handigere vragen", "It turns the inputs into new, more useful questions"],
        ["Hij verbergt het antwoord voor de gebruiker", "It hides the answer from the user"],
        ["Hij bewaart de voorbeelden", "It stores the examples"],
        ["Hij maakt het netwerk langzamer zonder nut", "It makes the network slower without any use"]
      ],
      a: 0,
      why: ["Met die nieuwe vragen wordt het werk voor de volgende laag makkelijk.", "With those new questions the job of the next layer becomes easy."]
    }
  ],
  kern: [
    ["In een netwerk wordt de uitgang van de ene laag de ingang van de volgende.", "In a network the output of one layer becomes the input of the next."],
    ["De eerste laag maakt van de ingangen nieuwe, handigere vragen.", "The first layer turns the inputs into new, more useful questions."],
    ["Zo beantwoorden simpele neuronen samen een vraag die één neuron niet kan.", "That way simple neurons together answer a question one neuron cannot."]
  ]
});
