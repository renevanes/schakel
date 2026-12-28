import { les } from '../../les.ts';

export default les({
  slug: "ai-een-leerstap-van-dichtbij",
  titel: ["Eén leerstap van dichtbij", "One learning step up close"],
  doel: ["Volg één leerstap met echte getallen: gokken, de fout uitrekenen en de gewichten een stapje schuiven.", "Follow one learning step with real numbers: guess, work out the mistake and shift the weights a step."],
  leer: ["Bij een fout schuiven de gewichten van de ingangen die aan stonden een stapje de goede kant op. Zo wordt de volgende gok beter.", "After a mistake the weights of the inputs that were on shift a step in the right direction. That way the next guess gets better."],
  kaarten: [
    {
      kop: ["Beginnen met nullen", "Starting with zeros"],
      tekst: ["Een neuron dat nog niets geleerd heeft, begint met gewichten van 0. We nemen het fietsneuron met drie ingangen: zon, warm en regen. Alle gewichten zijn 0 en de drempel is 1. Het neuron weet dus nog niets: welke dag je ook invult, de som is altijd 0. Het is een leeg blaadje. Je kunt ook met kleine toevalsgetallen beginnen, zoals bij grotere netwerken moet, maar voor één neuron werkt nul prima en rekent het makkelijker.", "A neuron that has not learned anything yet starts with weights of 0. We take the cycling neuron with three inputs: sun, warm and rain. All weights are 0 and the threshold is 1. So the neuron knows nothing yet: whatever day you fill in, the sum is always 0. It is a blank sheet. You can also start with small random numbers, as larger networks must, but for one neuron zero works fine and makes the sums easier."],
      bouwer: ["De beginwaarden vóór het trainen heten de initialisatie. Kort geschreven: gewichten (0, 0, 0) en drempel 1. Voor elke dag geldt dan: som = 0, en 0 is kleiner dan 1, dus de uitgang is 0. Op de dagen dat je niet ging, heeft het neuron het dus toch al goed.", "The starting values before training are called the initialisation. Written briefly: weights (0, 0, 0) and threshold 1. For every day it then holds: sum = 0, and 0 is less than 1, so the output is 0. So on the days you did not go, the neuron is already right."],
      maker: ["w₀ = (0, 0, 0), θ₀ = 1. Grote netwerken beginnen niet met nullen maar met kleine willekeurige getallen. Anders leren alle neuronen in een laag precies hetzelfde en heb je er maar één.", "w₀ = (0, 0, 0), θ₀ = 1. Big networks do not start with zeros but with small random numbers. Otherwise all neurons in a layer learn exactly the same thing and you only really have one."]
    },
    {
      kop: ["Stap 1: de gok", "Step 1: the guess"],
      tekst: ["Het eerste voorbeeld is een dag met zon, warm en geen regen. Die dag ging je fietsen, dus het goede antwoord is ja. Het neuron rekent: 1 × 0 + 1 × 0 + 0 × 0 = 0. Dat is minder dan de drempel 1. Het neuron gokt dus nee, en dat is fout. Dat is niet erg, het is juist nodig: van een goede gok leert het neuron niets. Zonder fout weet het niet welke kant de gewichten op moeten.", "The first example is a day with sun, warm and no rain. That day you went cycling, so the right answer is yes. The neuron calculates: 1 × 0 + 1 × 0 + 0 × 0 = 0. That is less than the threshold 1. So the neuron guesses no, and that is wrong. That is not bad, it is needed: from a right guess the neuron learns nothing. Without an error it does not know which way the weights should go."],
      bouwer: ["Voorbeeld 1: invoer (1, 1, 0), label 1. Gewogen som: 0. Onder de drempel 1, dus de voorspelling is 0. Voorspelling en label verschillen.", "Example 1: input (1, 1, 0), label 1. Weighted sum: 0. Below the threshold 1, so the prediction is 0. Prediction and label differ."],
      maker: ["x = (1, 1, 0), y = 1. ŷ = [w·x ≥ θ] = [0 ≥ 1] = 0. Dit heet de voorwaartse stap (forward pass): invoer erin, voorspelling eruit, nog zonder iets te veranderen.", "x = (1, 1, 0), y = 1. ŷ = [w·x ≥ θ] = [0 ≥ 1] = 0. This is called the forward pass: input in, prediction out, without changing anything yet."]
    },
    {
      kop: ["Stap 2: de fout", "Step 2: the mistake"],
      tekst: ["De fout is het goede antwoord min de gok. Hier is dat 1 − 0 = 1. Een fout van +1 betekent: je had hoger moeten uitkomen. Een fout van −1 betekent: je had lager moeten uitkomen. Een fout van 0 betekent: goed gegokt, er hoeft niets te veranderen. Met zo’n plus of min heb je dus twee dingen in één getal: of het fout ging, en welke kant je op moet bijsturen. Net als ‘warm’ en ‘koud’ bij een zoekspelletje.", "The mistake is the right answer minus the guess. Here that is 1 − 0 = 1. A mistake of +1 means: you should have come out higher. A mistake of −1 means: you should have come out lower. A mistake of 0 means: guessed right, nothing needs to change. So with a plus or minus you have two things in one number: whether it went wrong, and which way to steer. Just like ‘warm’ and ‘cold’ in a hunting game."],
      bouwer: ["Fout = label − voorspelling = 1 − 0 = +1. Het teken van de fout geeft de richting: plus betekent dat de som omhoog moet, min dat hij omlaag moet.", "Error = label − prediction = 1 − 0 = +1. The sign of the error gives the direction: plus means the sum has to go up, minus that it has to go down."],
      maker: ["e = y − ŷ = 1. Bij de perceptronregel is e altijd −1, 0 of +1. Grote netwerken gebruiken een foutmaat met kommagetallen, zodat ook bijna goed nog een klein beetje bijleert.", "e = y − ŷ = 1. With the perceptron rule e is always −1, 0 or +1. Big networks use an error measure with decimals, so that almost right still learns a little."]
    },
    {
      kop: ["Stap 3: schuif de gewichten", "Step 3: shift the weights"],
      tekst: ["Elk gewicht krijgt er fout keer ingang bij. Zon stond aan: 0 + 1 × 1 = 1. Warm stond aan: 0 + 1 × 1 = 1. Regen stond uit: 0 + 1 × 0 = 0, dus dat gewicht blijft gelijk. Alleen ingangen die meededen, worden aangepast. De drempel gaat de andere kant op: 1 − 1 = 0. Dat past ook bij je gevoel: over regen heeft deze dag niets verteld, dus leer je er niets over. Een lagere drempel maakt ja bovendien wat makkelijker.", "Each weight gets the mistake times the input added. Sun was on: 0 + 1 × 1 = 1. Warm was on: 0 + 1 × 1 = 1. Rain was off: 0 + 1 × 0 = 0, so that weight stays the same. Only inputs that took part are changed. The threshold goes the other way: 1 − 1 = 0. That also matches your intuition: this day said nothing about rain, so you learn nothing about it. A lower threshold also makes yes a little easier."],
      bouwer: ["Als regel: nieuw gewicht = oud gewicht + fout × ingang, en nieuwe drempel = oude drempel − fout. Controleer het meteen met dezelfde dag: de som is nu 1 + 1 + 0 = 2, en dat is meer dan de drempel 0. Het neuron zegt ja, dus deze fout is in één stap weg.", "As a rule: new weight = old weight + error × input, and new threshold = old threshold − error. Check it at once with the same day: the sum is now 1 + 1 + 0 = 2, and that is more than the threshold 0. The neuron says yes, so this error is gone in one step."],
      maker: ["wᵢ ← wᵢ + η·e·xᵢ en θ ← θ − η·e, met leersnelheid η = 1. Dit is de leerregel van het perceptron uit 1958. Als de voorbeelden met één rechte grens te scheiden zijn, vindt hij die grens gegarandeerd.", "wᵢ ← wᵢ + η·e·xᵢ and θ ← θ − η·e, with learning rate η = 1. This is the perceptron learning rule from 1958. If the examples can be separated by one straight border, it is guaranteed to find that border."]
    },
    {
      kop: ["Stap 4: probeer opnieuw", "Step 4: try again"],
      tekst: ["Met de nieuwe gewichten rekent het neuron opnieuw: 1 + 1 + 0 = 2. Dat is meer dan de drempel 0, dus nu zegt het ja. Goed! Daarna komt het volgende voorbeeld, een regendag waarop je niet ging. Dan begint alles weer bij stap 1. Na veel voorbeelden en een paar rondes passen de gewichten bij alle voorbeelden. Dat is leren. Meer zit er niet achter.", "With the new weights the neuron calculates again: 1 + 1 + 0 = 2. That is more than the threshold 0, so now it says yes. Right! Then comes the next example, a rainy day when you did not go. Everything starts again at step 1. After many examples and a few rounds the weights fit all examples. That is learning. There is no more to it."],
      bouwer: ["Na de stap: som 2 ≥ drempel 0, voorspelling 1, goed. Eén keer alle voorbeelden langslopen heet een ronde (epoch). Je herhaalt rondes tot er geen fouten meer zijn, of tot het niet meer beter wordt.", "After the step: sum 2 ≥ threshold 0, prediction 1, right. Going through all examples once is called a round (epoch). You repeat rounds until there are no more mistakes, or until it stops getting better."],
      maker: ["Elke update verbetert dit ene voorbeeld, maar kan een ander voorbeeld slechter maken. Daarom loop je meerdere epochs. Grote netwerken passen hetzelfde idee toe met gradiëntafdaling: elk gewicht schuift in de richting die de fout het snelst kleiner maakt.", "Each update improves this one example, but can make another one worse. That is why you run several epochs. Big networks apply the same idea with gradient descent: every weight shifts in the direction that makes the error smaller fastest."]
    },
    {
      kop: ["Stap 5: het tweede voorbeeld", "Step 5: the second example"],
      tekst: ["Nu de regendag: geen zon, wel warm, wel regen, en je ging niet. Gewichten zon 1, warm 1, regen 0, drempel 0. Som: 0 + 1 + 0 = 1, dat is meer dan 0, dus het neuron zegt ja. Fout: 0 − 1 = −1. Warm en regen stonden aan, dus die gaan een omlaag: warm 0, regen −1. De drempel gaat omhoog naar 1. Reken het na: 0 + 0 − 1 = −1, onder de 1, dus nu zegt het nee.", "Now the rainy day: no sun, warm, rain, and you did not go. Weights sun 1, warm 1, rain 0, threshold 0. Sum: 0 + 1 + 0 = 1, that is more than 0, so the neuron says yes. Mistake: 0 − 1 = −1. Warm and rain were on, so they go down by one: warm 0, rain −1. The threshold goes up to 1. Check it: 0 + 0 − 1 = −1, below 1, so now it says no."],
      bouwer: ["Kijk het na met de nieuwe getallen. De zonnedag: 1 + 0 + 0 = 1, minstens 1, dus ja. Goed. De regendag: 0 + 0 − 1 = −1, onder 1, dus nee. Ook goed. Na twee voorbeelden kloppen ze allebei.", "Check with the new numbers. The sunny day: 1 + 0 + 0 = 1, at least 1, so yes. Right. The rainy day: 0 + 0 − 1 = −1, below 1, so no. Also right. After two examples both are correct."],
      maker: ["Na deze stap is w = (1, 0, −1) en θ = 1. Regen kreeg zijn negatieve gewicht door één fout. Met meer voorbeelden kan warm later weer stijgen; de uiteindelijke gewichten hangen af van de volgorde van de voorbeelden.", "After this step w = (1, 0, −1) and θ = 1. Rain got its negative weight from one mistake. With more examples warm can rise again later; the final weights depend on the order of the examples."]
    },
    {
      kop: ["In het groot gaat het anders", "At scale it works differently"],
      tekst: ["Een groot netwerk past zijn gewichten niet aan na elk voorbeeld apart. Het kijkt naar een groepje voorbeelden tegelijk, bijvoorbeeld 32, en schuift de gewichten in de richting die gemiddeld het best is. Zo’n gemiddelde is rustiger dan één voorbeeld, en een videokaart rekent een groepje net zo snel uit als één. Eén rare dag telt dan minder zwaar.", "A big network does not adjust its weights after each example separately. It looks at a small group of examples at once, for example 32, and shifts the weights in the direction that is best on average. Such an average is calmer than one example, and a graphics card calculates a group just as fast as one. One odd day then counts less."],
      bouwer: ["Ook de fout is anders: niet alleen goed of fout, maar hoe ver ernaast. Zei het netwerk 0,6 voor een ja, dan schuift het minder dan wanneer het 0,1 zei.", "The mistake is different too: not just right or wrong, but how far off. If the network said 0.6 for a yes, it shifts less than if it said 0.1."],
      maker: ["Dit is stochastische gradiëntafdaling met groepjes van tientallen tot miljoenen tokens. Optimalisatoren als Adam houden per gewicht een lopend gemiddelde van de helling bij en passen de stapgrootte per gewicht aan.", "This is stochastic gradient descent with groups of dozens up to millions of tokens. Optimisers like Adam keep a running average of the slope for each weight and adjust the step size per weight."]
    }
  ],
  proef: {
    w: "leerstap",
    kop: ["Proefje: één leerstap, stap voor stap", "Try it: one learning step, step by step"],
    tekst: ["Twee voorbeelden: eerst een zonnige warme dag (ja), dan een regendag (nee). Druk op Volgende stap en volg de getallen.", "Two examples: first a sunny warm day (yes), then a rainy day (no). Press Next step and follow the numbers."],
    opdracht: ["Volg beide voorbeelden tot het einde. Kijk welke kant de gewichten op gaan.", "Follow both examples to the end. Watch which way the weights go."]
  },
  vragen: [
    {
      q: ["Het goede antwoord is 0 en het neuron gokt 1. Wat is de fout?", "The right answer is 0 and the neuron guesses 1. What is the mistake?"],
      opts: [
        ["−1", "−1"],
        ["+1", "+1"],
        ["0", "0"],
        ["2", "2"]
      ],
      a: 0,
      why: ["Fout = goed antwoord min gok = 0 − 1 = −1. De som moet omlaag.", "Mistake = right answer minus guess = 0 − 1 = −1. The sum has to go down."]
    },
    {
      q: ["De fout is +1. Regen stond uit. Wat gebeurt er met het gewicht van regen?", "The mistake is +1. Rain was off. What happens to the weight of rain?"],
      opts: [
        ["Het blijft gelijk", "It stays the same"],
        ["Het gaat 1 omhoog", "It goes up by 1"],
        ["Het gaat 1 omlaag", "It goes down by 1"],
        ["Het wordt 0", "It becomes 0"]
      ],
      a: 0,
      why: ["Fout × ingang = 1 × 0 = 0. Een ingang die uit stond, deed niet mee.", "Mistake × input = 1 × 0 = 0. An input that was off did not take part."]
    },
    {
      q: ["Waarom gaat de drempel de andere kant op dan de gewichten?", "Why does the threshold go the other way from the weights?"],
      opts: [
        ["Een lagere drempel maakt ja makkelijker, net als hogere gewichten", "A lower threshold makes yes easier, just like higher weights"],
        ["Omdat de drempel en de gewichten elkaar moeten opheffen", "Because the threshold and the weights must cancel each other out"],
        ["Omdat de drempel altijd gelijk moet blijven aan de som", "Because the threshold must always stay equal to the sum"],
        ["Om het neuron trager te laten leren, zodat het niet doorschiet", "To make the neuron learn more slowly, so it does not overshoot"]
      ],
      a: 0,
      why: ["De som moet boven de drempel komen. Dat lukt door de som te verhogen of de drempel te verlagen.", "The sum has to get above the threshold. You do that by raising the sum or lowering the threshold."]
    },
    {
      q: ["Zet één leerstap van het neuron op volgorde.", "Put one learning step of the neuron in order."],
      opts: [
        ["Het neuron gokt met de gewichten die het nu heeft", "The neuron guesses with the weights it has now"],
        ["De fout uitrekenen: het goede antwoord min de gok", "Work out the mistake: the right answer minus the guess"],
        ["Elk gewicht krijgt er fout keer ingang bij", "Each weight gets mistake times input added"],
        ["Opnieuw rekenen met de nieuwe gewichten", "Calculate again with the new weights"]
      ],
      why: ["Eerst gokken, dan de fout bepalen, dan de gewichten schuiven en opnieuw proberen. Is de fout 0, dan verandert er bij de derde stap niets.", "First guess, then find the mistake, then shift the weights and try again. If the mistake is 0, nothing changes in the third step."],
      kind: "order"
    }
  ],
  kern: [
    ["De fout is het goede antwoord min de gok.", "The error is the right answer minus the guess."],
    ["Elk gewicht krijgt er fout keer ingang bij, dus alleen ingangen die aan stonden veranderen.", "Each weight gets error times input added, so only inputs that were on change."],
    ["Met de nieuwe gewichten wordt de volgende gok beter.", "With the new weights the next guess gets better."]
  ]
});
