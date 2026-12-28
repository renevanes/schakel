import { les } from '../../les.ts';

export default les({
  slug: "ai-bochten-in-een-neuron",
  titel: ["Bochten in een neuron", "Bends in a neuron"],
  doel: ["Zie waarom een neuron niet alleen ja of nee zegt, maar een getal met een bocht.", "See why a neuron does not just say yes or no, but a number with a bend."],
  leer: ["Een bocht na de som (activatiefunctie) maakt leren mogelijk en laat lagen meer doen dan één laag.", "A bend after the sum (activation function) makes learning possible and lets layers do more than one layer."],
  kaarten: [
    {
      kop: ["Een drempel heeft geen helling", "A threshold has no slope"],
      tekst: ["Een neuron is een klein rekenaartje. Het doet elke ingang keer een gewicht en telt alles op: dat is de som. Bij een drempel zegt het neuron nee zolang de som te laag is, en daarboven ineens ja. Daar valt weinig te leren: draai je iets aan een gewicht, dan blijft het nee, en je weet niet of het beter ging. Om bergaf te lopen heb je een helling nodig. Daarom gebruiken echte netwerken een zachte bocht in plaats van een trap. Net als een kraan die je een beetje kunt bijdraaien: dan merk je bij elk duwtje al verschil.", "A neuron is a tiny calculator. It multiplies each input by a weight and adds everything up: that is the sum. With a threshold the neuron says no as long as the sum is too low, and above that suddenly yes. There is little to learn from: if you turn a weight a bit, it still says no, and you do not know whether things got better. To walk downhill you need a slope. That is why real networks use a soft bend instead of a step. Like a tap you can turn a little: then every nudge already makes a difference."],
      bouwer: ["Zo’n bocht heet een activatiefunctie. Bij de harde trap is de helling overal nul, behalve precies op de drempel, en daar bestaat hij niet. De stap leersnelheid keer helling is dan dus ook altijd nul: het netwerk staat stil. Bij een zachte bocht is er op veel plekken wel een helling.", "Such a curve is called an activation function. With the hard step the slope is zero everywhere, except exactly at the threshold, where it does not exist. So the step, learning rate times slope, is always zero too: the network stands still. With a soft curve there is a slope in many places."],
      maker: ["De trapfunctie heeft afgeleide 0 bijna overal (en is niet afleidbaar in de sprong). Gradiëntafdaling krijgt dan geen signaal. Een afleidbare activatiefunctie σ(s) geeft wel een helling dσ/ds.", "The step function has derivative 0 almost everywhere (and is not differentiable at the jump). Gradient descent then gets no signal. A differentiable activation function σ(s) does give a slope dσ/ds."]
    },
    {
      kop: ["Twee bekende bochten", "Two well-known bends"],
      tekst: ["De sigmoid is een zachte S: van bijna 0 via een half naar bijna 1. De ReLU is nog simpeler: onder nul zegt hij 0, boven nul geeft hij de som gewoon door. Bijna alle grote netwerken van nu gebruiken iets als de ReLU. Dat de simpelste het vaakst wint, is geen toeval: hij is razendsnel uit te rekenen, en boven nul blijft de helling altijd 1. Bij de sigmoid wordt die aan de uiteinden juist bijna plat, en dan leert een netwerk traag.", "The sigmoid is a soft S: from almost 0 through a half to almost 1. The ReLU is even simpler: below zero it says 0, above zero it just passes the sum on. Almost all big networks today use something like the ReLU. That the simplest one wins most often is no accident: it is extremely fast to compute, and above zero its slope is always 1. The sigmoid gets almost flat at its ends, and then a network learns slowly."],
      bouwer: ["Een paar waarden: de sigmoid geeft bij 0 precies 0,5, bij 2 ongeveer 0,88 en bij −2 ongeveer 0,12. De ReLU geeft bij 2 gewoon 2 en bij −2 gewoon 0. Bij een taalmodel staat er vaak een gladde variant, zoals GELU, die vlak bij nul iets ronder loopt.", "A few values: the sigmoid gives exactly 0.5 at 0, about 0.88 at 2 and about 0.12 at −2. The ReLU simply gives 2 at 2 and 0 at −2. A language model often uses a smooth variant, such as GELU, which is a little rounder close to zero."],
      maker: ["Sigmoid: σ(s) = 1 / (1 + e⁻ˢ), afgeleide σ(s)·(1 − σ(s)). ReLU: max(0, s), afgeleide 0 of 1. Taalmodellen gebruiken vaak varianten zoals GELU of SwiGLU.", "Sigmoid: σ(s) = 1 / (1 + e⁻ˢ), derivative σ(s)·(1 − σ(s)). ReLU: max(0, s), derivative 0 or 1. Language models often use variants such as GELU or SwiGLU."]
    },
    {
      kop: ["Zonder bocht geen lagen", "No layers without a bend"],
      tekst: ["Zonder bocht is elke laag een rechte lijn. Twee rechte lijnen na elkaar zijn samen weer één rechte lijn. Honderd lagen zouden dan niets meer kunnen dan één laag. De bocht maakt dat elke laag iets nieuws toevoegt. Teken het maar: met één rechte streep scheid je twee groepen punten, maar geen kring van punten met een stip in het midden. Met een paar bochten bouw je uit rechte stukjes wel iets dat eromheen loopt.", "Without a bend every layer is a straight line. Two straight lines one after another are together again one straight line. A hundred layers could then do no more than one layer. The bend makes each layer add something new. Just draw it: with one straight line you can separate two groups of points, but not a ring of points with a dot in the middle. With a few bends you can build something from straight pieces that goes round it."],
      bouwer: ["Reken het na: laag één doet keer 2, laag twee doet keer 3. Samen is dat gewoon keer 6, en dat kan één laag ook. Zet je er een activatiefunctie zoals ReLU tussen, dan kan dat niet meer in één keer. Zo’n netwerk heet niet-lineair, en het kan bijna elke vorm benaderen.", "Check it: layer one does times 2, layer two does times 3. Together that is simply times 6, and one layer can do that too. Put an activation function such as ReLU in between, and it no longer fits in one go. Such a network is called non-linear, and it can approximate almost any shape."],
      maker: ["Zonder niet-lineaire activatie is W₂(W₁x) = (W₂W₁)x: één lineaire afbeelding. Met een niet-lineaire bocht kan een netwerk met genoeg neuronen elke redelijke functie benaderen (universele benaderingsstelling).", "Without a non-linear activation W₂(W₁x) = (W₂W₁)x: a single linear map. With a non-linear bend a network with enough neurons can approximate any reasonable function (universal approximation theorem)."]
    },
    {
      kop: ["Reken het na: een neuron met ReLU", "Work it out: a neuron with ReLU"],
      tekst: ["Een neuron krijgt de ingangen 2 en 3, met gewichten 0,5 en −1. De som is 2 × 0,5 + 3 × −1 = −2. De ReLU maakt van −2 een 0: het neuron zwijgt. Met ingangen 4 en 1 is de som 4 × 0,5 + 1 × −1 = 1. Dat is boven nul, dus de ReLU geeft 1 door. Dat zwijgen is geen fout, maar hoort erbij. In een groot netwerk staat op elk moment een flink deel van de neuronen op nul, en vertelt juist wélke er zwijgen iets over het plaatje.", "A neuron gets inputs 2 and 3, with weights 0.5 and −1. The sum is 2 × 0.5 + 3 × −1 = −2. The ReLU turns −2 into 0: the neuron stays silent. With inputs 4 and 1 the sum is 4 × 0.5 + 1 × −1 = 1. That is above zero, so the ReLU passes 1 on. That silence is not a fault but part of the design. In a large network a good share of the neurons is at zero at any moment, and which ones are silent says something about the picture."],
      bouwer: ["De helling van de ReLU is 0 als de som onder nul is, en 1 erboven. Een neuron dat zwijgt, leert bij dit voorbeeld dus niets bij: er gaat geen helling doorheen.", "The slope of the ReLU is 0 when the sum is below zero, and 1 above it. A neuron that stays silent learns nothing from this example: no slope passes through it."],
      maker: ["Blijft de som van een neuron voor alle voorbeelden onder nul, dan krijgt het nooit meer een helling en is het voorgoed uitgeschakeld. Varianten met een kleine helling onder nul, of een zachte versie van de bocht, voorkomen dat; taalmodellen gebruiken vaak zo’n zachte bocht.", "If a neuron’s sum stays below zero for all examples, it never gets a slope again and is switched off for good. Variants with a small slope below zero, or a soft version of the bend, prevent that; language models often use such a soft bend."]
    },
    {
      kop: ["De S als kans", "The S as a chance"],
      tekst: ["De sigmoid maakt van elk getal iets tussen 0 en 1. Een heel negatieve som wordt bijna 0, nul wordt precies een half, een heel positieve som wordt bijna 1. Daarom zet je hem vaak aan het eind van een netwerk dat ja of nee moet zeggen: de uitkomst lees je als een kans. Een spamfilter zegt zo niet alleen ja, maar ook hoe zeker. Je kunt dan zelf kiezen waar je de grens legt: pas weggooien vanaf 0,99, bijvoorbeeld, en daaronder alleen waarschuwen.", "The sigmoid turns any number into something between 0 and 1. A very negative sum becomes almost 0, zero becomes exactly a half, a very positive sum becomes almost 1. That is why you often put it at the end of a network that has to say yes or no: you read the result as a chance. That way a spam filter does not just say yes, but also how sure. You can then choose the limit yourself: only throw away from 0.99, for example, and below that just warn."],
      bouwer: ["De sigmoid is 1 gedeeld door 1 plus e tot de macht min de som. Bij som 2 geeft hij ongeveer 0,88, bij som −2 ongeveer 0,12. Voor veel uitgangen tegelijk gebruik je softmax, die alle uitkomsten samen 1 laat zijn.", "The sigmoid is 1 divided by 1 plus e to the power of minus the sum. At sum 2 it gives about 0.88, at sum −2 about 0.12. For many outputs at once you use softmax, which makes all the outcomes add up to 1."],
      maker: ["De afgeleide van de sigmoid is σ × (1 − σ), hooguit 0,25. In diepe netwerken vermenigvuldig je zulke kleine getallen laag na laag, zodat de helling vooraan bijna nul wordt. Daarom gebruikt men de sigmoid nog aan de uitgang, maar binnenin bochten zoals de ReLU.", "The derivative of the sigmoid is σ × (1 − σ), at most 0.25. In deep networks you multiply such small numbers layer after layer, so the slope at the front becomes almost zero. That is why the sigmoid is still used at the output, but inside bends like the ReLU."]
    },
    {
      kop: ["Reken het na: de S-bocht", "Work it out: the S-bend"],
      tekst: ["Hoe maakt de sigmoid van een som een kans? Hij gebruikt een vast getal dat e heet, ongeveer 2,7. Bij som 2 doe je dat 2 keer met zichzelf: 2,7 × 2,7 is ongeveer 7,4. Deel dat door hetzelfde getal plus 1: 7,4 ÷ 8,4 = 0,88. Bij som 0 heb je 1 ÷ 2, precies een half. Bij −2 krijg je het spiegelbeeld: 0,12. En bij 4 is het al 0,98. Kijk nu naar de helling: tussen −2 en 2 loopt de S steil, daarbuiten wordt hij bijna plat. Waar hij plat is, merkt een duwtje aan een gewicht bijna niets, en leert het neuron heel langzaam.", "How does the sigmoid turn a sum into a chance? It uses a fixed number called e, about 2.7. For sum 2 you multiply 2 of them: 2.7 × 2.7 is about 7.4. Divide that by the same number plus 1: 7.4 ÷ 8.4 = 0.88. For sum 0 you get 1 ÷ 2, exactly a half. For −2 you get the mirror image: 0.12. And at 4 it is already 0.98. Now look at the slope: between −2 and 2 the S is steep, outside that it becomes almost flat. Where it is flat, a nudge to a weight does almost nothing, and the neuron learns very slowly."],
      bouwer: ["De sigmoid is 1 gedeeld door 1 + e tot de macht −som. Zijn helling is uitkomst keer 1 min uitkomst: bij 0 is dat 0,25, bij een som van 4 nog maar 0,018. Lagen achter elkaar vermenigvuldigen die kleine hellingen, en dan leren de eerste lagen bijna niets.", "The sigmoid is 1 divided by 1 + e to the power −sum. Its slope is output times 1 minus output: at 0 that is 0.25, at a sum of 4 only 0.018. Layers in a row multiply those small slopes, and then the first layers learn almost nothing."],
      maker: ["σ(x) = 1/(1 + e⁻ˣ), σ′(x) = σ(x)(1 − σ(x)) ≤ 0,25. Door de kettingregel krimpt het signaal bij veel sigmoïde lagen exponentieel: het verdwijnende-gradiëntprobleem. ReLU heeft helling 1 voor positieve invoer en lost dat grotendeels op.", "σ(x) = 1/(1 + e⁻ˣ), σ′(x) = σ(x)(1 − σ(x)) ≤ 0.25. Through the chain rule the signal shrinks exponentially over many sigmoid layers: the vanishing gradient problem. ReLU has slope 1 for positive input and largely solves this."]
    },
    {
      kop: ["Een neuron dat niet meer leert", "A neuron that stops learning"],
      tekst: ["De ReLU heeft een zwakke plek. Is de som van een neuron bij elk voorbeeld negatief, dan zegt hij altijd 0. Onder nul is de ReLU helemaal plat, dus er is geen helling. Het neuron krijgt dan nooit meer een duwtje en doet voorgoed niets. Daarom laten sommige netwerken onder nul toch een piepklein beetje door, zodat er altijd een helling is. Dan kan het nog bijkomen.", "The ReLU has a weak spot. If a neuron’s sum is negative for every example, it always says 0. Below zero the ReLU is completely flat, so there is no slope. The neuron then never gets a push again and does nothing for good. That is why some networks let a tiny bit through below zero, so there is always a slope. Then it can still recover."],
      bouwer: ["Onder nul is de helling van de ReLU 0. Een neuron dat voor alle voorbeelden onder nul zit, krijgt bij het terugrekenen niets mee en verandert niet meer. Een variant geeft onder nul de som keer 0,01 door, zodat het neuron kan terugkomen.", "Below zero the slope of the ReLU is 0. A neuron that sits below zero for all examples gets nothing during backpropagation and stops changing. A variant passes the sum times 0.01 below zero, so the neuron can come back."],
      maker: ["Dit heet het dying ReLU-probleem, vaak veroorzaakt door een te hoge leersnelheid of een grote negatieve bias. Leaky ReLU (0,01x voor x < 0), GELU en SiLU hebben overal een helling die niet nul is. GELU en SiLU zijn gebruikelijk in transformers.", "This is called the dying ReLU problem, often caused by too high a learning rate or a large negative bias. Leaky ReLU (0.01x for x < 0), GELU and SiLU have a non-zero slope everywhere. GELU and SiLU are common in transformers."]
    }
  ],
  proef: {
    w: "bochten",
    kop: ["Proefje: drie bochten", "Try it: three bends"],
    tekst: ["Schuif de som van het neuron. Kijk wat de drempel, de sigmoid en de ReLU ervan maken.", "Slide the neuron’s sum. See what the threshold, the sigmoid and the ReLU make of it."],
    opdracht: ["Bekijk een negatieve som, een som van nul en een positieve som.", "Look at a negative sum, a sum of zero and a positive sum."]
  },
  vragen: [
    {
      q: ["Waarom gebruiken netwerken geen harde drempel?", "Why do networks not use a hard threshold?"],
      opts: [
        ["Een trap heeft geen helling om bergaf te lopen", "A step has no slope to walk downhill"],
        ["Een drempel is te langzaam", "A threshold is too slow"],
        ["Een drempel kan alleen bij één ingang", "A threshold only works with one input"],
        ["Een harde drempel maakt negatieve ingangen onmogelijk", "A hard threshold makes negative inputs impossible"]
      ],
      a: 0,
      why: ["Leren met de helling werkt alleen als er een helling is.", "Learning with the slope only works if there is a slope."]
    },
    {
      q: ["De som is −3. Wat zegt de ReLU?", "The sum is −3. What does the ReLU say?"],
      opts: [
        ["0", "0"],
        ["−3", "−3"],
        ["3", "3"],
        ["1", "1"]
      ],
      a: 0,
      why: ["Onder nul geeft de ReLU altijd 0.", "Below zero the ReLU always gives 0."]
    },
    {
      q: ["Wat gebeurt er met tien lagen zonder bocht?", "What happens with ten layers without a bend?"],
      opts: [
        ["Ze kunnen samen niet meer dan één laag", "Together they can do no more than one layer"],
        ["Ze zijn tien keer zo slim", "They are ten times as smart"],
        ["Ze werken niet meer", "They stop working"],
        ["Elke volgende laag bewaart alle vorige trainingsvoorbeelden", "Each next layer stores all previous training examples"]
      ],
      a: 0,
      why: ["Rechte lijnen na elkaar blijven één rechte lijn.", "Straight lines one after another stay one straight line."]
    }
  ],
  kern: [
    ["Een harde drempel heeft geen helling, dus daar valt niets te leren.", "A hard threshold has no slope, so there is nothing to learn from."],
    ["Een bocht na de som, zoals sigmoid of ReLU, heet de activatiefunctie.", "A bend after the sum, such as sigmoid or ReLU, is called the activation function."],
    ["Zonder bocht zijn twee lagen samen weer één rechte lijn.", "Without a bend two layers together are again one straight line."]
  ]
});
