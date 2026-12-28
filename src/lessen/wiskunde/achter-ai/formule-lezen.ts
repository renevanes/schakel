import { les } from '../../les.ts';

export default les({
  slug: "wis-ai-formule-lezen",
  titel: ["Een formule van AI lezen", "Reading a formula from AI"],
  doel: ["Ontdek hoe je een formule met letters, kleine cijfertjes en een grote Σ stap voor stap leest.", "Discover how to read a formula with letters, small numbers and a big Σ step by step."],
  leer: ["Een formule is een recept in het kort. Elke letter is een vakje met een getal erin, een klein cijfertje zegt welk vakje je bedoelt, en Σ betekent: tel ze allemaal op. Met die drie afspraken lees je de belangrijkste formule van AI, en reken je hem met de hand uit.", "A formula is a recipe in short. Every letter is a box with a number in it, a small number says which box you mean, and Σ means: add them all up. With those three agreements you can read the most important formula in AI, and work it out by hand."],
  kaarten: [
    {
      kop: ["Een recept in het kort", "A recipe in short"],
      tekst: ["Zoek je op hoe AI werkt, dan kom je vroeg of laat deze regel tegen: y = f(Σ wᵢxᵢ + b). Dat ziet er streng uit, maar het is gewoon een recept. Er staat welke getallen je nodig hebt en wat je ermee doet. Koks schrijven el en tl omdat ze niet steeds eetlepel willen schrijven. Wiskundigen doen hetzelfde met letters. Wie de afkortingen kent, leest de regel hardop voor als een gewone zin.", "If you look up how AI works, sooner or later you meet this line: y = f(Σ wᵢxᵢ + b). It looks strict, but it is just a recipe. It says which numbers you need and what you do with them. Cooks write tbsp and tsp because they do not want to write tablespoon every time. Mathematicians do the same with letters. If you know the abbreviations, you can read the line aloud as an ordinary sentence."],
      bouwer: ["Hardop klinkt hij zo: neem elke invoer keer zijn gewicht, tel alles op, doe er een vast getal bij, en haal de uitkomst door een laatste rekenregel. Dat is precies wat één neuron doet. Een groot model doet dit miljarden keren.", "Aloud it sounds like this: take every input times its weight, add everything up, add a fixed number, and pass the result through one last rule. That is exactly what one neuron does. A large model does this billions of times."],
      maker: ["Voor een hele laag tegelijk schrijf je y = f(Wx + b). De hoofdletter W is dan een tabel met gewichten, en x en b zijn rijen getallen. Het is dezelfde som, alleen staan alle neuronen van de laag er in één keer in.", "For a whole layer at once you write y = f(Wx + b). The capital W is then a table of weights, and x and b are rows of numbers. It is the same sum, only all the neurons of the layer are in it at once."]
    },
    {
      kop: ["Letters zijn vakjes", "Letters are boxes"],
      tekst: ["Een letter in een formule is een vakje waar een getal in past. De x is de invoer: wat je erin stopt, zoals de temperatuur van vandaag. De w is het gewicht: hoe zwaar die invoer meetelt. De b is een vast getal dat er altijd bij komt, en y is wat eruit komt. Staan twee letters tegen elkaar aan, zoals wx, dan betekent dat keer. Dus is w 2 en x 3, dan is wx gelijk aan 6. De letters zelf zijn maar een afspraak.", "A letter in a formula is a box that a number fits into. The x is the input: what you put in, like today’s temperature. The w is the weight: how heavily that input counts. The b is a fixed number that is always added, and y is what comes out. If two letters stand side by side, like wx, that means times. So if w is 2 and x is 3, then wx equals 6. The letters themselves are only an agreement."],
      bouwer: ["Het keerteken laat je weg omdat × te veel op de letter x lijkt. De w komt van weight, het Engelse woord voor gewicht, en de b van bias. Bij een andere maker kunnen de letters anders heten, dus een goede tekst zegt er altijd bij wat elke letter is.", "You leave out the times sign because × looks too much like the letter x. The w stands for weight and the b for bias. Another author may use other letters, so a good text always says what each letter is."],
      maker: ["Er is een verschil in wie de letter invult. De x komt van buiten en is elke keer anders. De w en b horen bij het model en veranderen alleen tijdens het trainen. Daarom schrijft men ook wel f(x; w, b): vóór de puntkomma de invoer, erachter de parameters.", "There is a difference in who fills in the letter. The x comes from outside and is different every time. The w and b belong to the model and only change during training. That is why people also write f(x; w, b): the input before the semicolon, the parameters after it."]
    },
    {
      kop: ["Een klein cijfer is een naamkaartje", "A small number is a name tag"],
      tekst: ["Een model heeft nooit maar één invoer. Je zou ze a, b en c kunnen noemen, maar na 26 letters ben je klaar. Daarom krijgt elke invoer dezelfde letter met een klein cijfer eronder: x₁, x₂, x₃. Dat cijfer is een naamkaartje, geen som. Je leest het als x één, x twee, x drie. Schrijf je xᵢ, dan bedoel je: een van de x’en, maakt niet uit welke. Net als stoel 1, stoel 2 en stoel 3 in een zaal.", "A model never has just one input. You could call them a, b and c, but after 26 letters you run out. That is why every input gets the same letter with a small number below it: x₁, x₂, x₃. That number is a name tag, not a sum. You read it as x one, x two, x three. If you write xᵢ, you mean: one of the x’s, no matter which. Just like seat 1, seat 2 and seat 3 in a hall."],
      bouwer: ["Let op waar het cijfertje staat. Laag, zoals x₂, is een nummer. Hoog, zoals x², betekent x keer zichzelf. Is x₂ gelijk aan 5, dan is er niets te rekenen. Is x gelijk aan 5, dan is x² gelijk aan 25.", "Watch where the small number stands. Low, as in x₂, is a number tag. High, as in x², means x times itself. If x₂ equals 5, there is nothing to calculate. If x equals 5, then x² equals 25."],
      maker: ["In een tabel heb je twee naamkaartjes nodig: w₂₃ is het gewicht in rij 2 en kolom 3. In een netwerk is dat het gewicht van ingang 3 naar neuron 2. Eerst de rij en dan de kolom is de gewone volgorde, maar niet iedereen houdt zich eraan.", "In a table you need two name tags: w₂₃ is the weight in row 2 and column 3. In a network that is the weight from input 3 to neuron 2. First the row and then the column is the usual order, but not everyone sticks to it."]
    },
    {
      kop: ["Σ betekent: tel op", "Σ means: add up"],
      tekst: ["De Σ is de Griekse hoofdletter S, van som. Hij zegt: doe dit voor elk nummer en tel alles op. Σ wᵢxᵢ betekent dus: neem w₁ keer x₁, doe er w₂ keer x₂ bij, dan w₃ keer x₃, en zo door tot je er geen meer hebt. Met drie invoeren kun je dat ook uitschrijven. Met duizend invoeren niet meer, en dan is één teken heel fijn. Denk aan de kassa: voor elk product aantal keer prijs, en alles bij elkaar.", "The Σ is the Greek capital S, for sum. It says: do this for every number and add it all up. So Σ wᵢxᵢ means: take w₁ times x₁, add w₂ times x₂, then w₃ times x₃, and so on until there are none left. With three inputs you can also write that out. With a thousand inputs you cannot, and then one sign is very handy. Think of the till: for every product quantity times price, and everything together."],
      bouwer: ["Vaak staat er onder de Σ i = 1 en erboven een n. Dat betekent: begin bij nummer 1 en stop bij nummer n. Voor een programmeur is het gewoon een lus: zet de som op 0, loop alle nummers langs en tel er steeds iets bij op.", "Often there is i = 1 below the Σ and an n above it. That means: start at number 1 and stop at number n. For a programmer it is simply a loop: set the sum to 0, go past all the numbers and keep adding something."],
      maker: ["Zo’n som van producten heet een inproduct, en je schrijft hem ook als w · x. Een netwerk is bijna helemaal uit deze ene bewerking opgebouwd. Daarom hebben chips voor AI duizenden rekenblokken die niets anders doen dan vermenigvuldigen en erbij optellen.", "Such a sum of products is called a dot product, and you also write it as w · x. A network is built almost entirely from this one operation. That is why chips for AI have thousands of blocks that do nothing but multiply and add."]
    },
    {
      kop: ["Reken hem helemaal uit", "Work it out completely"],
      tekst: ["Nu de hele formule met echte getallen. De invoer is 3, 4 en 2. De gewichten zijn 2, −1 en 0,5. De vaste b is 1. Eerst keer: 3 × 2 = 6, dan 4 × −1 = −4, en 2 × 0,5 = 1. Tel op: 6 − 4 + 1 = 3. Doe b erbij: 3 + 1 = 4. Blijft over de f, de laatste rekenregel. Neem als regel: is het getal onder nul, maak er dan 0 van, en laat het anders staan. Er komt dus 4 uit. Je hebt nu een neuron uitgerekend.", "Now the whole formula with real numbers. The input is 3, 4 and 2. The weights are 2, −1 and 0.5. The fixed b is 1. First times: 3 × 2 = 6, then 4 × −1 = −4, and 2 × 0.5 = 1. Add up: 6 − 4 + 1 = 3. Add b: 3 + 1 = 4. That leaves the f, the last rule. Take as the rule: if the number is below zero, turn it into 0, and otherwise leave it alone. So 4 comes out. You have now worked out a neuron."],
      bouwer: ["Werk altijd van binnen naar buiten: eerst wat tussen de haakjes staat, dan pas de f. Was b niet 1 maar −5, dan was de som 3 − 5 = −2, en maakte de laatste regel daar 0 van. Het neuron zwijgt dan.", "Always work from the inside out: first what is between the brackets, only then the f. If b had been −5 instead of 1, the sum would have been 3 − 5 = −2, and the last rule would have turned that into 0. The neuron then stays silent."],
      maker: ["Deze f heet ReLU: f(z) = max(0, z). Zonder zo’n knik zou stapelen geen zin hebben. Twee lagen achter elkaar, W₂(W₁x), zijn dan samen gewoon één tabel W₂W₁. Pas door de knik ertussen kan een netwerk met meer lagen ook meer.", "This f is called ReLU: f(z) = max(0, z). Without such a bend, stacking would be pointless. Two layers in a row, W₂(W₁x), are then together simply one table W₂W₁. Only because of the bend in between can a network with more layers also do more."]
    }
  ],
  proef: {
    w: "wis-ai-formule-lezen-p",
    kop: ["Proefje: van binnen naar buiten", "Try it: from the inside out"],
    tekst: ["De formule is y = f(Σ wᵢxᵢ + b). In welke volgorde reken je?", "The formula is y = f(Σ wᵢxᵢ + b). In what order do you calculate?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["De invoer is 5 en 2, de gewichten zijn 1 en 3. Hoeveel is Σ wᵢxᵢ?", "The input is 5 and 2, the weights are 1 and 3. How much is Σ wᵢxᵢ?"],
      opts: [
        ["11", "11"],
        ["7", "7"],
        ["13", "13"],
        ["30", "30"]
      ],
      a: 0,
      why: ["5 × 1 = 5 en 2 × 3 = 6. Samen is dat 11.", "5 × 1 = 5 and 2 × 3 = 6. Together that is 11."]
    },
    {
      q: ["Wat betekent het kleine cijfer in x₂?", "What does the small number in x₂ mean?"],
      opts: [
        ["Het is de tweede invoer", "It is the second input"],
        ["Je doet x keer zichzelf", "You multiply x by itself"],
        ["Je doet x keer twee", "You multiply x by two"],
        ["Je telt er twee bij op", "You add two to it"]
      ],
      a: 0,
      why: ["Laag is een nummer, zoals een stoelnummer. Hoog, zoals in x², betekent keer zichzelf.", "Low is a tag, like a seat number. High, as in x², means times itself."]
    },
    {
      q: ["Welke twee getallen horen bij het model en komen niet van buiten?", "Which two numbers belong to the model and do not come from outside?"],
      opts: [
        ["Het gewicht w", "The weight w"],
        ["Het vaste getal b", "The fixed number b"],
        ["De invoer x van vandaag", "Today’s input x"],
        ["Het nummer i van een invoer", "The number i of an input"]
      ],
      a: [0, 1],
      why: ["De w en de b liggen vast na het trainen. De x is elke keer anders.", "The w and the b are fixed after training. The x is different every time."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een letter is een vakje met een getal erin.", "A letter is a box with a number in it."],
    ["Een klein cijfer onderaan zegt welk vakje je bedoelt.", "A small number at the bottom says which box you mean."],
    ["Σ betekent: doe dit voor elk nummer en tel alles op.", "Σ means: do this for every number and add it all up."]
  ]
});
