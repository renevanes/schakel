import { les } from '../../les';

export default les({
  slug: "ai-terugrekenen",
  titel: ["Terugrekenen stap voor stap", "Working backwards step by step"],
  doel: ["Reken zelf één leerstap mee: van de fout aan de uitgang terug naar elk gewicht.", "Calculate one learning step yourself: from the mistake at the output back to every weight."],
  leer: ["Terugrekenen geeft elk gewicht zijn deel van de schuld, laag voor laag, met vermenigvuldigen.", "Working backwards gives each weight its share of the blame, layer by layer, by multiplying."],
  kaarten: [
    {
      kop: ["Wie had de schuld?", "Who was to blame?"],
      tekst: ["Een netwerk met twee gewichten achter elkaar zegt 1, maar het moest 3 zijn. Welk gewicht moet omhoog, en hoeveel? Je wilt voor elk gewicht de helling weten: hoeveel verandert de fout als dit gewicht een heel klein beetje verandert? Je kunt het één voor één uitproberen: een beetje draaien en kijken wat er gebeurt. Bij twee gewichten gaat dat nog, bij een miljard ben je na het eerste rondje al jaren verder. Er moet dus een slimmere manier zijn.", "A network with two weights in a row says 1, but it should have been 3. Which weight must go up, and by how much? For every weight you want to know the slope: how much does the mistake change if this weight changes a tiny bit? You could try them one by one: turn a little and see what happens. With two weights that still works, with a billion you are years further after the first round. So there must be a cleverer way."],
      bouwer: ["De helling van één gewicht heet de partiële afgeleide: je houdt alle andere gewichten stil. In dit voorbeeld is de fout (1 − 3)² = 4. Maak je een gewicht 1,01 in plaats van 1, dan zegt het netwerk 1,01 en is de fout ongeveer 3,96. Hij daalde 0,04 op 0,01, dus de helling is −4.", "The slope of one weight is called the partial derivative: you keep all other weights still. In this example the error is (1 − 3)² = 4. If you make a weight 1.01 instead of 1, the network says 1.01 and the error is about 3.96. It fell 0.04 for 0.01, so the slope is −4."],
      maker: ["Voor y = w₂ · (w₁ · x) en L = (y − t)² wil je ∂L/∂w₁ en ∂L/∂w₂. Je kunt elk gewicht apart een beetje veranderen en meten, maar met miljarden gewichten is dat veel te traag. Terugrekenen doet het in één keer.", "For y = w₂ · (w₁ · x) and L = (y − t)² you want ∂L/∂w₁ and ∂L/∂w₂. You could nudge each weight separately and measure, but with billions of weights that is far too slow. Backpropagation does it in one pass."]
    },
    {
      kop: ["Achteruit door het netwerk", "Backwards through the network"],
      tekst: ["Begin bij de uitgang: hoe hard verandert de fout als de uitgang verandert? Geef dat door aan de laag ervoor, vermenigvuldigd met het gewicht ertussen. Zo loop je terug, laag voor laag, en weet elk gewicht hoeveel het meetelde. In het Engels heet dat backpropagation. Het lijkt op een klacht die in een bedrijf van het loket naar achteren gaat: elke afdeling neemt zijn eigen deel van de schuld en geeft de rest door.", "Start at the output: how much does the mistake change when the output changes? Pass that on to the layer before, multiplied by the weight in between. That way you walk back, layer by layer, and every weight knows how much it counted. This is called backpropagation. It is like a complaint travelling back through a company from the front desk: each department takes its own share of the blame and passes on the rest."],
      bouwer: ["De wiskunde erachter heet de kettingregel: hellingen achter elkaar vermenigvuldig je. Verandert de fout 4 keer zo hard als de uitgang, en de uitgang 2 keer zo hard als een gewicht, dan verandert de fout 8 keer zo hard als dat gewicht. Zo werkt het door elke laag heen.", "The maths behind it is called the chain rule: you multiply slopes that follow each other. If the error changes 4 times as fast as the output, and the output 2 times as fast as a weight, then the error changes 8 times as fast as that weight. It works like that through every layer."],
      maker: ["De kettingregel: ∂L/∂w₁ = ∂L/∂y · ∂y/∂h · ∂h/∂w₁ = 2(y − t) · w₂ · x. Elke laag vermenigvuldigt het binnenkomende signaal met zijn eigen afgeleide. Dat heet backpropagation (Rumelhart, Hinton en Williams, 1986).", "The chain rule: ∂L/∂w₁ = ∂L/∂y · ∂y/∂h · ∂h/∂w₁ = 2(y − t) · w₂ · x. Each layer multiplies the incoming signal by its own derivative. That is called backpropagation (Rumelhart, Hinton and Williams, 1986)."]
    },
    {
      kop: ["Dan een stapje", "Then a step"],
      tekst: ["Nu weet elk gewicht zijn helling, en zet het een stapje bergaf. Het netwerk rekent opnieuw vooruit, ziet een kleinere fout, en rekent weer terug. Een taalmodel doet dit miljoenen keren, voor miljarden gewichten tegelijk. Het bijzondere is dat terugrekenen ongeveer even duur is als vooruit rekenen, hoeveel gewichten er ook zijn. Zonder die vondst had geen van de AI van nu bestaan, want losse duwtjes uitproberen had veel te lang geduurd.", "Now every weight knows its slope, and takes a step downhill. The network calculates forward again, sees a smaller mistake, and calculates back again. A language model does this millions of times, for billions of weights at once. What is special is that calculating back costs about as much as calculating forward, however many weights there are. Without that discovery none of today’s AI would exist, because trying out separate nudges would have taken far too long."],
      bouwer: ["Vooruit rekenen heet de forward pass en terugrekenen de backward pass. Samen met de stap van de gewichten is dat één trainingsstap. Meestal gaat er een groepje voorbeelden tegelijk door, een batch, en neem je het gemiddelde van hun hellingen. Bij 1000 voorbeelden in batches van 50 zijn dat 20 stappen per ronde.", "Calculating forwards is called the forward pass and calculating back the backward pass. Together with moving the weights that is one training step. Usually a group of examples goes through at once, a batch, and you take the average of their slopes. With 1000 examples in batches of 50, that is 20 steps per round."],
      maker: ["Eén trainingsstap is: vooruit (forward pass), fout berekenen, terug (backward pass), en w ← w − η · ∂L/∂w voor alle gewichten. Terugrekenen kost ongeveer twee keer zoveel rekenwerk als vooruit rekenen.", "One training step is: forward pass, compute the loss, backward pass, and w ← w − η · ∂L/∂w for all weights. The backward pass costs roughly twice as much computation as the forward pass."]
    },
    {
      kop: ["Reken het na: twee gewichten", "Work it out: two weights"],
      tekst: ["Ingang 1, eerste gewicht a = 1, tweede gewicht b = 1. Het netwerk zegt 1 × a × b = 1, maar het moest 3 zijn. De fout is (1 − 3)² = 4. Hoe hard verandert de fout als de uitgang verandert? 2 × (1 − 3) = −4. Voor b vermenigvuldig je dat met wat er bij b binnenkwam: 1, dus −4. Voor a met b en de ingang: ook −4. Beide moeten dus omhoog. Kijk maar: 3 is meer dan 1.", "Input 1, first weight a = 1, second weight b = 1. The network says 1 × a × b = 1, but it should have been 3. The error is (1 − 3)² = 4. How hard does the error change when the output changes? 2 × (1 − 3) = −4. For b you multiply that by what came into b: 1, so −4. For a by b and the input: also −4. So both have to go up. Just look: 3 is more than 1."],
      bouwer: ["Met leersnelheid 0,1 gaat elk gewicht 0,1 × 4 = 0,4 omhoog: a en b worden 1,4. De uitgang wordt 1,4 × 1,4 = 1,96, de fout (1,96 − 3)² ≈ 1,08. Van 4 naar 1,08 in één stap.", "With learning rate 0.1 every weight goes up by 0.1 × 4 = 0.4: a and b become 1.4. The output becomes 1.4 × 1.4 = 1.96, the error (1.96 − 3)² ≈ 1.08. From 4 to 1.08 in one step."],
      maker: ["Dit is de kettingregel: de helling voor a is de helling van de fout naar de uitgang, keer die van de uitgang naar de tussenwaarde, keer die van de tussenwaarde naar a. Terugrekenen hergebruikt elk tussenresultaat, zodat alle hellingen samen maar ongeveer twee keer zoveel werk kosten als één keer vooruit rekenen.", "This is the chain rule: the slope for a is the slope of the error with respect to the output, times that of the output with respect to the intermediate value, times that of the intermediate value with respect to a. Backpropagation reuses every intermediate result, so all the slopes together cost only about twice as much work as one forward pass."]
    },
    {
      kop: ["Waarom trainen veel geheugen kost", "Why training takes a lot of memory"],
      tekst: ["Om terug te kunnen rekenen, moet het netwerk onthouden wat er bij het vooruit rekenen in elke laag uitkwam. Bij een groot model zijn dat enorm veel tussengetallen. Daarom kost trainen veel meer geheugen dan alleen een antwoord geven. Een model dat op één kaart prima antwoord geeft, heeft om te leren er soms wel tien nodig. Makers bewaren daarom soms maar een deel, en rekenen de rest op de terugweg gewoon nog een keer uit.", "To be able to calculate backwards, the network has to remember what came out of every layer during the forward pass. For a big model those are enormous numbers of intermediate values. That is why training takes far more memory than just giving an answer. A model that answers fine on one card sometimes needs ten of them to learn. So makers sometimes store only part, and simply calculate the rest again on the way back."],
      bouwer: ["Bij trainen bewaar je per laag de tussenuitkomsten, de hellingen en extra getallen voor de stapmethode. Dat is al gauw acht keer zoveel geheugen als de gewichten alleen, plus de tussenuitkomsten.", "During training you keep the intermediate results for every layer, the slopes and extra numbers for the step method. That is easily eight times as much memory as the weights alone, plus the intermediate results."],
      maker: ["Met Adam en gewichten van 2 bytes kost trainen ruwweg 16 bytes per gewicht: het gewicht, de helling, twee lopende gemiddelden en een nauwkeurige kopie. Wie minder geheugen heeft, bewaart maar een deel van de tussenuitkomsten en rekent de rest opnieuw uit: minder geheugen, meer rekenwerk.", "With Adam and 2-byte weights, training costs roughly 16 bytes per weight: the weight, the slope, two running averages and a precise copy. With less memory you keep only part of the intermediate results and recompute the rest: less memory, more calculation."]
    },
    {
      kop: ["Reken het na: één leerstap", "Work it out: one learning step"],
      tekst: ["Pak het netwerk met a = 1 en b = 1 weer. Beide gewichten hebben helling −4: omhoog maakt de fout kleiner. Met leersnelheid 0,1 gaan ze er allebei 0,4 bij en worden ze 1,4. Het netwerk zegt nu 1 × 1,4 × 1,4 = 1,96. Dat is dichter bij 3. De fout zakt van 4 naar (1,96 − 3)², ongeveer 1,08. Na nog een paar rondes is het bijna goed. Zo gaat het steeds.", "Take the network with a = 1 and b = 1 again. Both weights have slope −4: going up makes the error smaller. With learning rate 0.1 both go up by 0.4 and become 1.4. The network now says 1 × 1.4 × 1.4 = 1.96. That is closer to 3. The error drops from 4 to (1.96 − 3)², about 1.08. After a few more rounds it is almost right. It keeps going like that."],
      bouwer: ["De stap is min leersnelheid keer helling: −0,1 × −4 = +0,4 voor a en voor b. Vooruit rekenen geeft dan 1,96 en een fout van 1,08 in plaats van 4. Daarna reken je de hellingen opnieuw uit, want ze hangen af van de nieuwe gewichten.", "The step is minus the learning rate times the slope: −0.1 × −4 = +0.4 for a and for b. Calculating forward then gives 1.96 and an error of 1.08 instead of 4. After that you calculate the slopes again, because they depend on the new weights."],
      maker: ["Eén iteratie: forward y = xab, L = (y − t)², backward ∂L/∂a = 2(y − t)·xb en ∂L/∂b = 2(y − t)·xa, update met η = 0,1. Van L = 4 naar L ≈ 1,08. Omdat ∂L/∂a van b afhangt, moeten alle gradiënten bij dezelfde oude waarden berekend worden voordat je bijwerkt.", "One iteration: forward y = xab, L = (y − t)², backward ∂L/∂a = 2(y − t)·xb and ∂L/∂b = 2(y − t)·xa, update with η = 0.1. From L = 4 to L ≈ 1.08. Because ∂L/∂a depends on b, all gradients must be computed at the same old values before you update."]
    },
    {
      kop: ["De computer houdt het zelf bij", "The computer keeps track itself"],
      tekst: ["Niemand schrijft het terugrekenen met de hand uit voor een groot netwerk. De makers schrijven alleen hoe het netwerk vooruit rekent. Het programma onthoudt onderweg elke som die het deed. Daarna loopt het die lijst achterstevoren af en rekent het voor elke som de helling uit. Zo werkt het voor elk netwerk dat je bedenkt, hoe groot ook. Dat scheelt veel fouten.", "Nobody writes out backpropagation by hand for a big network. The makers only write how the network calculates forward. The program remembers every sum it did along the way. Then it walks that list backwards and calculates the slope for each sum. That way it works for any network you can think of, however big. That saves many mistakes."],
      bouwer: ["Het programma bouwt tijdens het vooruit rekenen een lijst van alle bewerkingen. Elke bewerking weet zelf hoe haar helling eruitziet. Achteruit door die lijst vermenigvuldigt het programma de hellingen, precies zoals je met a en b deed.", "During the forward calculation the program builds a list of all operations. Every operation knows what its own slope looks like. Going backwards through that list, the program multiplies the slopes, exactly as you did with a and b."],
      maker: ["Dit heet automatische differentiatie in omgekeerde modus. Bibliotheken als PyTorch en JAX leggen een rekengraaf vast en passen de kettingregel toe met lokale afgeleiden per bewerking. De kosten zijn een kleine constante keer die van de voorwaartse berekening.", "This is called reverse-mode automatic differentiation. Libraries such as PyTorch and JAX record a computation graph and apply the chain rule with local derivatives per operation. The cost is a small constant times that of the forward calculation."]
    }
  ],
  proef: {
    w: "terug",
    kop: ["Proefje: reken mee", "Try it: calculate along"],
    tekst: ["Ingang 1, gewicht 1 is 0,5, gewicht 2 is 2. Het doel is 3. Loop met Volgende rekenstap door de leerstap heen, en leer daarna verder tot de fout bijna nul is.", "Input 1, weight 1 is 0.5, weight 2 is 2. The target is 3. Walk through the learning step with Next calculation step, then keep learning until the mistake is almost zero."],
    opdracht: ["Maak de fout kleiner dan 0,01.", "Make the mistake smaller than 0.01."]
  },
  vragen: [
    {
      q: ["Zet één leerstap van een netwerk met terugrekenen op volgorde.", "Put one learning step of a network with working backwards in order."],
      opts: [
        ["Vooruit rekenen: het netwerk geeft een antwoord", "Calculate forwards: the network gives an answer"],
        ["De fout aan de uitgang bepalen", "Find the mistake at the output"],
        ["Terug door het netwerk: elk gewicht krijgt zijn helling", "Back through the network: each weight gets its slope"],
        ["Elk gewicht zet een stapje bergaf", "Each weight takes a small step downhill"]
      ],
      why: ["Terugrekenen begint bij de fout aan de uitgang; vandaar loop je laag voor laag terug. Pas als elk gewicht zijn helling weet, zetten ze allemaal een stapje bergaf, en dan rekent het netwerk opnieuw vooruit.", "Working backwards starts at the mistake at the output and goes back layer by layer. Only when every weight knows its slope do they all take a small step downhill, and then the network calculates forwards again."],
      kind: "order"
    },
    {
      q: ["Het signaal gaat terug langs een gewicht van 2. Wat gebeurt ermee?", "The signal goes back past a weight of 2. What happens to it?"],
      opts: [
        ["Het wordt keer 2 gedaan", "It is multiplied by 2"],
        ["Er gaat 2 vanaf", "2 is subtracted from it"],
        ["Het blijft hetzelfde", "It stays the same"],
        ["Het wordt door 2 gedeeld", "It is divided by 2"]
      ],
      a: 0,
      why: ["Terugrekenen is vermenigvuldigen met wat ertussen zit.", "Working backwards is multiplying by what is in between."]
    },
    {
      q: ["Waarom niet elk gewicht apart uitproberen?", "Why not try each weight separately?"],
      opts: [
        ["Met miljarden gewichten duurt dat veel te lang", "With billions of weights that takes far too long"],
        ["Dat geeft een verkeerd antwoord", "That gives a wrong answer"],
        ["Gewichten mogen niet veranderen", "Weights may not change"],
        ["Eén gewicht veranderen heeft altijd precies hetzelfde effect als alle gewichten veranderen", "Changing one weight always has exactly the same effect as changing all weights"]
      ],
      a: 0,
      why: ["Terugrekenen vindt alle hellingen in één keer terug.", "Working backwards finds all slopes in one pass back."]
    }
  ],
  kern: [
    ["Terugrekenen geeft elk gewicht zijn deel van de schuld.", "Backpropagation gives each weight its share of the blame."],
    ["Je begint bij de uitgang en geeft de fout door naar achteren, vermenigvuldigd met de gewichten.", "You start at the output and pass the error backwards, multiplied by the weights."],
    ["Daarna zet elk gewicht een stapje bergaf, en het netwerk rekent opnieuw.", "Then every weight takes a step downhill, and the network calculates again."]
  ]
});
