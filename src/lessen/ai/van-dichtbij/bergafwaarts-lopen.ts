import { les } from '../../les.ts';

export default les({
  slug: "ai-bergafwaarts-lopen",
  titel: ["Bergafwaarts lopen", "Walking downhill"],
  doel: ["Ontdek hoe de fout verandert als je aan een gewicht draait, en hoe een netwerk weet welke kant op die fout kleiner wordt.", "Discover how turning a weight changes the error, and how a network knows which way that error gets smaller."],
  leer: ["De helling wijst bergop; een stapje de andere kant op maakt de fout kleiner.", "The slope points uphill; a step the other way makes the error smaller."],
  kaarten: [
    {
      kop: ["Eerst: wat is een gewicht, en wat is de fout?", "First: what is a weight, and what is the error?"],
      tekst: ["Neem een heel klein model dat je fietstijd voorspelt. Het rekent: kilometers keer een getal. Dat getal is het gewicht. Staat het gewicht op 5, dan zegt het model bij 1 kilometer: 5 minuten. Je reed het echt, en het duurde 3 minuten. Het model zit er dus 2 naast. De fout is dat verschil keer zichzelf: 2 × 2 = 4. Het gewicht is de knop waar je aan draait. De fout is het cijfer dat zegt hoe slecht het antwoord was.", "Take a tiny model that predicts your cycling time. It calculates: kilometres times a number. That number is the weight. If the weight is 5, the model says for 1 kilometre: 5 minutes. You really rode it, and it took 3 minutes. So the model is 2 off. The error is that difference times itself: 2 × 2 = 4. The weight is the knob you turn. The error is the score that says how bad the answer was."],
      bouwer: ["Het verschil gaat keer zichzelf, dus in het kwadraat, omdat 2 te veel dan even erg is als 2 te weinig: allebei 4. De ritten waar het model van leert, veranderen niet. Alleen het gewicht kan veranderen, dus alleen daarmee kan de fout kleiner worden.", "The difference is multiplied by itself, so squared, because then 2 too many is just as bad as 2 too few: both give 4. The rides the model learns from do not change. Only the weight can change, so that is the only way to make the error smaller."],
      maker: ["De voorspelling is ŷ = w · x, met x de kilometers en w het gewicht. Met x = 1 en het goede antwoord y = 3 is de fout L(w) = (w · 1 − 3)² = (w − 3)². De invoer en het antwoord liggen vast, dus L hangt alleen nog af van w.", "The prediction is ŷ = w · x, with x the kilometres and w the weight. With x = 1 and the right answer y = 3 the error is L(w) = (w · 1 − 3)² = (w − 3)². The input and the answer are fixed, so L depends only on w."]
    },
    {
      kop: ["Ander gewicht, andere fout", "Different weight, different error"],
      tekst: ["Houd dezelfde rit, en draai alleen aan het gewicht. Bij gewicht 1 zegt het model 1 minuut: 2 ernaast, fout 4. Bij gewicht 2 is de fout 1. Bij gewicht 3 klopt het precies: fout 0. Bij gewicht 4 is de fout weer 1, en bij gewicht 5 is hij 4. Zet die punten naast elkaar, met het gewicht onderaan en de fout als hoogte. Je krijgt een dal. Op de bodem staat het beste gewicht. Leren is dus: de bodem van dat dal zoeken.", "Keep the same ride, and turn only the weight. With weight 1 the model says 1 minute: 2 off, error 4. With weight 2 the error is 1. With weight 3 it is exactly right: error 0. With weight 4 the error is 1 again, and with weight 5 it is 4. Put those points side by side, with the weight along the bottom and the error as the height. You get a valley. At the bottom is the best weight. So learning is: searching for the bottom of that valley."],
      bouwer: ["Zo’n tekening van de fout bij elk gewicht heet het verlieslandschap (loss landscape). Met één gewicht kun je alle standen nog uitproberen. Met duizend gewichten van elk tien standen zijn er meer mogelijkheden dan atomen in het heelal.", "Such a drawing of the error at every weight is called the loss landscape. With one weight you can still try out every setting. With a thousand weights of ten settings each there are more options than atoms in the universe."],
      maker: ["De verliesfunctie L(w) is een kromme als er één gewicht is. Bij meer ritten neem je het gemiddelde van de fouten. Het blijft bij dit model een dal met één bodem, alleen ligt die bodem dan meestal niet precies op 0.", "The loss function L(w) is a curve when there is one weight. With more rides you take the average of the errors. For this model it stays a valley with one bottom, but that bottom is then usually not exactly at 0."]
    },
    {
      kop: ["Voel de helling", "Feel the slope"],
      tekst: ["Het netwerk ziet dat dal niet. Het kent alleen het gewicht van nu en de fout van nu. Het is alsof je in de mist op een berg staat. Je ziet niets, maar je voelt onder je voeten welke kant het omlaag gaat. Zet een stapje die kant op, en voel opnieuw. Zo kom je steeds lager. Voelen is hier rekenen: maak het gewicht een heel klein beetje groter en kijk of de fout stijgt of daalt. Hoe hard hij verandert, heet de helling, of de afgeleide.", "The network does not see that valley. It only knows the weight it has now and the error it has now. It is like standing on a mountain in the fog. You see nothing, but you feel under your feet which way goes down. Take a step that way, and feel again. That way you keep getting lower. Feeling is calculating here: make the weight a tiny bit bigger and see whether the error rises or falls. How fast it changes is called the slope, or the derivative."],
      bouwer: ["Stap voor stap de helling omlaag volgen heet gradiëntafdaling (gradient descent). Is de helling +4, dan stijgt de fout als het gewicht groter wordt, dus maak je het gewicht kleiner. Is hij −4, dan maak je het gewicht juist groter.", "Following the slope down step by step is called gradient descent. If the slope is +4, the error rises as the weight gets bigger, so you make the weight smaller. If it is −4, you make the weight bigger instead."],
      maker: ["De helling is de afgeleide dL/dw. Is die positief, dan stijgt de fout als w groter wordt, dus moet w omlaag. De regel is w ← w − η · dL/dw, met η de leersnelheid. Het minteken in die regel zorgt dat je altijd bergaf gaat.", "The slope is the derivative dL/dw. If it is positive, the error rises as w grows, so w must go down. The rule is w ← w − η · dL/dw, with η the learning rate. The minus sign in that rule makes sure you always go downhill."]
    },
    {
      kop: ["Reken het na: hoe steil is het bij 5?", "Work it out: how steep is it at 5?"],
      tekst: ["Terug naar de rit van 1 kilometer in 3 minuten. Bij gewicht 5 is de fout 2 × 2 = 4. Maak het gewicht een heel klein beetje groter: 5,01. Nu zit het model er 2,01 naast, en 2,01 × 2,01 is ongeveer 4,04. Het gewicht ging 0,01 omhoog en de fout 0,04: vier keer zoveel. Dat is de helling: +4. De plus zegt dat groter maken de fout laat stijgen, dus moet het gewicht omlaag. Bij gewicht 1 is de helling −4, en dan moet het gewicht juist omhoog.", "Back to the ride of 1 kilometre in 3 minutes. At weight 5 the error is 2 × 2 = 4. Make the weight a tiny bit bigger: 5.01. Now the model is 2.01 off, and 2.01 × 2.01 is about 4.04. The weight went up 0.01 and the error 0.04: four times as much. That is the slope: +4. The plus says that making it bigger makes the error rise, so the weight must go down. At weight 1 the slope is −4, and then the weight must go up instead."],
      bouwer: ["Voor deze rit is er een korte regel: helling = 2 × (gewicht − 3). Bij gewicht 5 is dat 2 × 2 = 4, bij gewicht 1 is het 2 × −2 = −4. Bij gewicht 3 komt er 0 uit: daar is het vlak, en dat is de bodem.", "For this ride there is a short rule: slope = 2 × (weight − 3). At weight 5 that is 2 × 2 = 4, at weight 1 it is 2 × −2 = −4. At weight 3 it gives 0: there it is flat, and that is the bottom."],
      maker: ["Een netwerk rekent de afgeleide niet uit met proefstapjes, want dat kost per gewicht een extra rekenslag. Het rekent hem precies uit met de kettingregel, laag voor laag. Proefstapjes gebruikt men alleen om te controleren of de code klopt.", "A network does not work out the derivative with trial steps, because that costs an extra round of calculation per weight. It works it out exactly with the chain rule, layer by layer. Trial steps are only used to check that the code is right."]
    },
    {
      kop: ["Steil is ver weg", "Steep is far away"],
      tekst: ["De helling zegt niet alleen welke kant je op moet, maar ook ongeveer hoe ver. Bij gewicht 5 is hij 4, bij gewicht 4 nog 2, en bij gewicht 3 is hij 0. Hoe steiler het is, hoe verder je hier van de bodem bent. Daarom zet het netwerk grote stappen waar het steil is en kleine stapjes vlak bij de bodem. Vergelijk het met een knikker in een kom: hoog aan de rand rolt hij hard, onderin bijna niet meer. Is de helling 0, dan verandert het gewicht niet meer.", "The slope does not only say which way to go, but also roughly how far. At weight 5 it is 4, at weight 4 it is 2, and at weight 3 it is 0. The steeper it is, the further you are from the bottom here. That is why the network takes big steps where it is steep and small steps near the bottom. Compare it with a marble in a bowl: high on the rim it rolls fast, at the bottom hardly any more. If the slope is 0, the weight no longer changes."],
      bouwer: ["De regel is: stap = leersnelheid × helling. De leersnelheid is een getal dat de makers kiezen. Met leersnelheid 0,1 geeft helling 4 een stap van 0,4, en helling 0,5 een stap van maar 0,05.", "The rule is: step = learning rate × slope. The learning rate is a number the makers choose. With learning rate 0.1, slope 4 gives a step of 0.4, and slope 0.5 a step of only 0.05."],
      maker: ["De stap is evenredig met de helling, dus vanzelf kleiner bij het minimum, waar dL/dw = 0. Bij een kwadratische fout is de helling zelf evenredig met de afstand tot het minimum. In een echt netwerk klopt dat alleen vlak bij een bodem.", "The step is proportional to the slope, so it automatically shrinks near the minimum, where dL/dw = 0. With a squared error the slope itself is proportional to the distance to the minimum. In a real network that only holds close to a bottom."]
    },
    {
      kop: ["Reken het na: drie stapjes", "Work it out: three small steps"],
      tekst: ["Begin bij gewicht 5 en zet steeds een stap van een kwart van de helling. De helling is 4, dus het gewicht gaat 1 omlaag, naar 4. Daar is de helling 2, dus het gaat een half omlaag, naar 3,5. Daar is de helling 1, dus het wordt 3,25. Het model zegt nu 3,25 minuten in plaats van 5, en de rit duurde er 3. De fout zakte van 4 naar 1, naar 0,25 en naar 0,0625. Precies op 3 kom je zo nooit, maar dichtbij is goed genoeg.", "Start at weight 5 and each time take a step of a quarter of the slope. The slope is 4, so the weight goes down by 1, to 4. There the slope is 2, so it goes down by a half, to 3.5. There the slope is 1, so it becomes 3.25. The model now says 3.25 minutes instead of 5, and the ride took 3. The error dropped from 4 to 1, to 0.25 and to 0.0625. You never reach exactly 3 this way, but close is good enough."],
      bouwer: ["Dat kwart is de leersnelheid: 0,25. Hier wordt de afstand tot de bodem bij elke stap de helft: 2, dan 1, dan 0,5, dan 0,25. De fout is die afstand in het kwadraat, en wordt dus elke stap vier keer zo klein.", "That quarter is the learning rate: 0.25. Here the distance to the bottom halves with every step: 2, then 1, then 0.5, then 0.25. The error is that distance squared, so it gets four times smaller with every step."],
      maker: ["Gradiëntafdaling: w ← w − η · f′(w) met f′(w) = 2(w − 3) en η = 0,25. Dat geeft w − 3 ← 0,5 · (w − 3): de afstand tot het minimum halveert per stap, de fout wordt per stap vier keer kleiner. Dat heet lineaire convergentie.", "Gradient descent: w ← w − η · f′(w) with f′(w) = 2(w − 3) and η = 0.25. That gives w − 3 ← 0.5 · (w − 3): the distance to the minimum halves per step, and the error gets four times smaller per step. That is called linear convergence."]
    },
    {
      kop: ["Twee gewichten: een landschap", "Two weights: a landscape"],
      tekst: ["Geef het fietsmodel een tweede gewicht: een vast aantal minuten voor opstappen en je fiets wegzetten. Nu zijn er twee knoppen, maar nog steeds één fout. Met één gewicht was de fout een lijn met een dal. Met twee wordt het een landschap, zoals een kaart met heuvels. Je voelt voor elk gewicht apart hoe steil het is, en draait daarna aan allebei tegelijk. Een netwerk met miljarden gewichten doet hetzelfde, met een helling voor elk gewicht. Al die hellingen samen heten de gradiënt.", "Give the cycling model a second weight: a fixed number of minutes for getting on and putting your bike away. Now there are two knobs, but still one error. With one weight the error was a line with a valley. With two it becomes a landscape, like a map with hills. You feel for each weight separately how steep it is, and then turn both at the same time. A network with billions of weights does the same, with a slope for every weight. All those slopes together are called the gradient."],
      bouwer: ["De gradiënt wijst de steilste weg bergop, en het netwerk stapt precies de andere kant op. Bij twee gewichten kun je dat tekenen als een pijl op een kaart.", "The gradient points the steepest way uphill, and the network steps exactly the other way. With two weights you can draw that as an arrow on a map."],
      maker: ["De gradiënt ∇f = (∂f/∂w₁, ∂f/∂w₂, …) is de richting van de sterkste stijging. De stap −η∇f is de steilste daling. Op een langgerekt dal zigzagt gewone gradiëntafdaling; daarom helpen momentum en een eigen stapgrootte per gewicht.", "The gradient ∇f = (∂f/∂w₁, ∂f/∂w₂, …) is the direction of steepest increase. The step −η∇f is the steepest descent. In an elongated valley plain gradient descent zigzags; that is why momentum and a separate step size per weight help."]
    },
    {
      kop: ["Een dal met meer bodems", "A valley with several bottoms"],
      tekst: ["Het fietsmodel heeft een mooi dal met één bodem. Een groot netwerk heeft een landschap met kuilen, vlakke stukken en richels. Wie daar bergaf loopt, kan in een kuil blijven steken die niet de laagste is. Bij grote netwerken blijkt dat minder erg dan het klinkt: de meeste kuilen zijn ongeveer even diep. Het helpt ook dat er zoveel gewichten zijn. Helpt draaien aan het ene gewicht niet meer, dan is er bijna altijd nog een ander waarmee de fout wel zakt.", "The cycling model has a neat valley with one bottom. A big network has a landscape with hollows, flat stretches and ridges. Walking downhill there, you can get stuck in a hollow that is not the lowest. With big networks that turns out to be less bad than it sounds: most hollows are about equally deep. It also helps that there are so many weights. If turning one weight no longer helps, there is almost always another one that does lower the error."],
      bouwer: ["Een kuil die niet de laagste is, heet een lokaal minimum. De allerlaagste plek heet het globale minimum. Een vlakke plek waar het de ene kant op omlaag gaat en de andere kant op omhoog, heet een zadelpunt.", "A hollow that is not the lowest is called a local minimum. The very lowest place is called the global minimum. A flat spot where it goes down in one direction and up in another is called a saddle point."],
      maker: ["Met heel veel gewichten zijn zadelpunten, omlaag in de ene richting en omhoog in de andere, veel vaker dan echte lokale minima. Ruis van kleine, willekeurige groepjes voorbeelden helpt om daar weg te komen. Brede, vlakke kuilen werken vaak beter op nieuwe voorbeelden dan smalle.", "With very many weights, saddle points, down in one direction and up in another, are far more common than real local minima. Noise from small, random groups of examples helps to get away from them. Wide, flat hollows often work better on new examples than narrow ones."]
    }
  ],
  proef: {
    w: "bergaf",
    kop: ["Proefje: loop naar de bodem", "Try it: walk to the bottom"],
    tekst: ["Het balletje staat bij het gewicht van nu, en zijn hoogte is de fout. De rit van 1 kilometer duurde 3 minuten. Onder de tekening zie je wat het model met dit gewicht zegt. Kies elke keer: gewicht kleiner of gewicht groter. Hoe steiler de helling, hoe groter de stap.", "The ball sits at the current weight, and its height is the error. The ride of 1 kilometre took 3 minutes. Below the drawing you see what the model says with this weight. Choose each time: smaller weight or bigger weight. The steeper the slope, the bigger the step."],
    opdracht: ["Breng het balletje naar de bodem van het dal.", "Bring the ball to the bottom of the valley."]
  },
  vragen: [
    {
      q: ["Een rit van 1 kilometer duurde 3 minuten. Het model rekent kilometers keer gewicht, en het gewicht is 6. Hoe groot is de fout?", "A ride of 1 kilometre took 3 minutes. The model calculates kilometres times weight, and the weight is 6. How big is the error?"],
      opts: [
        ["9", "9"],
        ["3", "3"],
        ["6", "6"],
        ["18", "18"]
      ],
      a: 0,
      why: ["Het model zegt 6 minuten, dus het zit er 3 naast. De fout is 3 × 3 = 9.", "The model says 6 minutes, so it is 3 off. The error is 3 × 3 = 9."]
    },
    {
      q: ["De helling is +4. Wat doe je met het gewicht?", "The slope is +4. What do you do with the weight?"],
      opts: [
        ["Iets kleiner maken", "Make it a little smaller"],
        ["Iets groter maken", "Make it a little bigger"],
        ["Zo laten staan", "Leave it as it is"],
        ["Weer op nul zetten", "Set it back to zero"]
      ],
      a: 0,
      why: ["Positief betekent: maak je het gewicht groter, dan stijgt de fout. Dus moet het gewicht kleiner.", "Positive means: make the weight bigger and the error rises. So the weight must get smaller."]
    },
    {
      q: ["De helling is 0. Waar ben je?", "The slope is 0. Where are you?"],
      opts: [
        ["Op een vlakke plek, zoals de bodem", "On a flat spot, like the bottom"],
        ["Op de top van de steilste helling", "At the top of the steepest slope"],
        ["Buiten het dal", "Outside the valley"],
        ["Op een plek die altijd steiler wordt", "At a point that always gets steeper"]
      ],
      a: 0,
      why: ["Vlak betekent: geen kant gaat omlaag, dus de stap is nul.", "Flat means: no way goes down, so the step is zero."]
    },
    {
      q: ["Waarom kan een netwerk de bodem niet gewoon opzoeken?", "Why can a network not just look up the bottom?"],
      opts: [
        ["Het ziet alleen waar het nu staat, niet het hele dal", "It only sees where it is now, not the whole valley"],
        ["De bodem verandert steeds", "The bottom keeps moving"],
        ["Het mag niet van de makers", "The makers do not allow it"],
        ["Het gebruikt alleen de eerste gemeten fout en meet daarna niets meer", "It uses only the first measured error and never measures again"]
      ],
      a: 0,
      why: ["Met miljarden gewichten kun je het dal niet tekenen. Alleen de helling hier is uit te rekenen.", "With billions of weights you cannot draw the valley. Only the slope here can be calculated."]
    }
  ],
  kern: [
    ["Draai je aan een gewicht, dan verandert de fout. Teken je dat voor elk gewicht, dan krijg je een dal.", "Turn a weight and the error changes. Draw that for every weight and you get a valley."],
    ["De helling wijst bergop; een stapje de andere kant op maakt de fout kleiner.", "The slope points uphill; a step the other way makes the error smaller."],
    ["Na elk stapje voel je opnieuw: bij de bodem wordt de helling bijna nul.", "After every step you feel again: near the bottom the slope becomes almost zero."]
  ]
});
