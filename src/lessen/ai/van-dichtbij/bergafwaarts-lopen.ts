import { les } from '../../les';

export default les({
  slug: "ai-bergafwaarts-lopen",
  titel: ["Bergafwaarts lopen", "Walking downhill"],
  doel: ["Ontdek hoe een netwerk weet welke kant op zijn fout kleiner wordt: de helling.", "Discover how a network knows which way its mistake gets smaller: the slope."],
  leer: ["De helling wijst bergop; een stapje de andere kant op maakt de fout kleiner.", "The slope points uphill; a step the other way makes the mistake smaller."],
  kaarten: [
    {
      kop: ["Een dal van fouten", "A valley of mistakes"],
      tekst: ["Kies een gewicht, en reken de fout uit. Doe dat voor alle gewichten, en teken het: je krijgt een dal. Ergens is de bodem, daar is de fout het kleinst. Het netwerk wil daarheen, maar het ziet het dal niet. Het weet alleen waar het nu staat. Alles proberen kan ook niet: bij duizend gewichten met elk tien standen zijn er meer mogelijkheden dan atomen in het heelal. Je hebt dus een manier nodig om te zoeken terwijl je maar een klein stukje om je heen ziet.", "Pick a weight and calculate the mistake. Do that for every weight and draw it: you get a valley. Somewhere is the bottom, where the mistake is smallest. The network wants to go there, but it cannot see the valley. It only knows where it is standing now. Trying everything is not possible either: with a thousand weights of ten settings each there are more options than atoms in the universe. So you need a way to search while seeing only a small area around you."],
      bouwer: ["Eén gewicht geeft een kromme lijn met een dal, twee gewichten een landschap met heuvels. Dat heet het verlieslandschap (loss landscape). Bij een miljard gewichten kun je het niet meer tekenen, maar het rekenen blijft hetzelfde. Waar het netwerk begint, hangt af van de willekeurige begingewichten.", "One weight gives a curved line with a valley, two weights a landscape with hills. That is called the loss landscape. With a billion weights you can no longer draw it, but the calculating stays the same. Where the network starts depends on the random starting weights."],
      maker: ["De verliesfunctie L(w) is een landschap boven de ruimte van alle gewichten. Met één gewicht is het een kromme, met twee een berglandschap, met miljarden een ruimte die niemand kan tekenen. Het doel is een laag punt (minimum).", "The loss function L(w) is a landscape over the space of all weights. With one weight it is a curve, with two a mountain landscape, with billions a space nobody can draw. The goal is a low point (a minimum)."]
    },
    {
      kop: ["Voel de helling", "Feel the slope"],
      tekst: ["Stel je voor dat je in de mist op een berg staat. Je ziet niets, maar je voelt onder je voeten welke kant het omlaag gaat. Zet een stapje die kant op, en voel opnieuw. Zo kom je vanzelf beneden. Een netwerk rekent die helling uit: dat heet de afgeleide. Alle hellingen samen, één per gewicht, heten de gradiënt. Eén berekening geeft dus de beste richting voor allemaal tegelijk.", "Imagine standing on a mountain in the fog. You see nothing, but you feel under your feet which way goes down. Take a step that way, and feel again. That way you get down by yourself. A network calculates that slope: that is called the derivative. All slopes together, one per weight, are called the gradient. So one calculation gives the best direction for all of them at once."],
      bouwer: ["Stap voor stap de helling omlaag volgen heet gradiëntafdaling (gradient descent). De gradiënt wijst naar de steilste weg omhoog, dus het netwerk stapt precies de andere kant op. Is de helling van een gewicht +4, dan wordt dat gewicht kleiner. Is hij −4, dan wordt het groter.", "Following the slope down step by step is called gradient descent. The gradient points to the steepest way up, so the network steps in exactly the opposite direction. If the slope of a weight is +4, that weight gets smaller. If it is −4, it gets larger."],
      maker: ["De helling is de afgeleide dL/dw. Is die positief, dan stijgt de fout als w groter wordt, dus moet w omlaag. De regel is w ← w − η · dL/dw, met η de leersnelheid. Met veel gewichten heet de rij afgeleiden de gradiënt, en het lopen gradiëntafdaling (gradient descent).", "The slope is the derivative dL/dw. If it is positive, the loss rises as w grows, so w must go down. The rule is w ← w − η · dL/dw, with η the learning rate. With many weights the row of derivatives is called the gradient, and walking down it is called gradient descent."]
    },
    {
      kop: ["Steil is ver weg", "Steep is far away"],
      tekst: ["Hoe steiler het is, hoe verder je meestal nog van de bodem bent. Daarom zet het netwerk grote stappen waar het steil is en kleine stapjes vlak bij de bodem. Bij de bodem is het vlak, en blijft het staan. Vergelijk het met een knikker in een kom: hoog aan de rand rolt hij hard, onderin bijna niet meer. Let wel op: ook een vlak stuk halverwege voelt als een bodem. Het netwerk kan alleen voelen, niet zien, en kan daar dus een hele tijd blijven hangen.", "The steeper it is, the further you usually are from the bottom. That is why the network takes big steps where it is steep and small steps near the bottom. At the bottom it is flat, and it stays put. Compare it with a marble in a bowl: high on the rim it rolls fast, at the bottom hardly any more. Do watch out: a flat part halfway also feels like the bottom. The network can only feel, not see, and so can linger there for a long time."],
      bouwer: ["De regel is: stap = leersnelheid × helling. Met leersnelheid 0,1 geeft helling 4 een stap van 0,4, en helling 0,5 maar 0,05. Een bodem die niet de diepste is, heet een lokaal minimum. Een vlak stuk waar de ene richting omlaag gaat en de andere omhoog, heet een zadelpunt.", "The rule is: step = learning rate × slope. With learning rate 0.1, slope 4 gives a step of 0.4, and slope 0.5 only 0.05. A bottom that is not the deepest is called a local minimum. A flat spot where one direction goes down and the other up is called a saddle point."],
      maker: ["De stap is evenredig met de helling, dus vanzelf kleiner bij het minimum, waar dL/dw = 0. Een echt landschap heeft ook lokale dalletjes en zadels; met heel veel gewichten blijkt dat in de praktijk minder erg dan je zou denken.", "The step is proportional to the slope, so it automatically shrinks near the minimum, where dL/dw = 0. A real landscape also has local dips and saddles; with very many weights that turns out to matter less in practice than you might think."]
    },
    {
      kop: ["Reken het na: één gewicht", "Work it out: one weight"],
      tekst: ["Stel dat de fout gelijk is aan (w − 3)², met w het gewicht. Bij w = 5 is de fout 4. Maak je w een heel klein beetje groter, zeg 5,01, dan is de fout 4,04: de fout stijgt. Dus moet w omlaag. De helling is hier 4: zoveel stijgt de fout per stapje van w. Links van de bodem werkt het net zo: bij w = 1 is de helling −4, en dan moet w juist omhoog. Het minteken vertelt je dus meteen welke kant je op moet.", "Suppose the error equals (w − 3)², with w the weight. At w = 5 the error is 4. Make w a tiny bit bigger, say 5.01, and the error is 4.04: the error rises. So w has to go down. The slope here is 4: that is how much the error rises per step of w. Left of the bottom it works the same: at w = 1 the slope is −4, and then w has to go up. So the minus sign tells you at once which way to go."],
      bouwer: ["De helling vind je door een heel klein stapje te proberen en te kijken hoeveel de fout verandert. Voor deze formule geldt precies: helling = 2 × (w − 3). Bij w = 3 is de helling 0: daar is de bodem.", "You find the slope by trying a tiny step and seeing how much the error changes. For this formula it is exactly: slope = 2 × (w − 3). At w = 3 the slope is 0: that is the bottom."],
      maker: ["Een netwerk rekent de afgeleide niet uit met proefstapjes, want dat kost per gewicht een extra rekenslag. Het rekent hem precies uit met de kettingregel, laag voor laag. Proefstapjes gebruikt men alleen om te controleren of de code voor de afgeleiden klopt.", "A network does not work out the derivative with trial steps, because that costs an extra round of calculation per weight. It works it out exactly with the chain rule, layer by layer. Trial steps are only used to check that the code for the derivatives is right."]
    },
    {
      kop: ["Een dal met meer bodems", "A valley with several bottoms"],
      tekst: ["Een echt dal van fouten heeft niet één bodem. Er zijn kuilen, vlakke stukken en richels. Wie bergaf loopt, kan in een kleine kuil blijven steken die niet de laagste is. Bij grote netwerken blijkt dat minder erg dan het klinkt: de meeste kuilen zijn ongeveer even diep. Het helpt ook dat er zoveel richtingen zijn. Zit je in de ene richting vast, dan loopt het in een van de miljoenen andere vaak nog wel een beetje af.", "A real valley of errors does not have one bottom. There are hollows, flat stretches and ridges. Walking downhill, you can get stuck in a small hollow that is not the lowest. With big networks that turns out to be less bad than it sounds: most hollows are about equally deep. It also helps that there are so many directions. If you are stuck in one, it often still slopes down a little in one of the millions of others."],
      bouwer: ["Een kuil die niet de laagste is, heet een lokaal minimum. De allerlaagste plek heet het globale minimum. Netwerken met miljoenen gewichten hebben zoveel richtingen dat er bijna altijd nog een weg naar beneden is.", "A hollow that is not the lowest is called a local minimum. The very lowest place is called the global minimum. Networks with millions of weights have so many directions that there is almost always still a way down."],
      maker: ["Met heel veel gewichten zijn zadelpunten, omlaag in de ene richting en omhoog in de andere, veel vaker dan echte lokale minima. Ruis van kleine, willekeurige groepjes voorbeelden helpt om daar weg te komen. Brede, vlakke kuilen werken vaak beter op nieuwe voorbeelden dan smalle.", "With very many weights, saddle points, down in one direction and up in another, are far more common than real local minima. Noise from small, random groups of examples helps to get away from them. Wide, flat hollows often work better on new examples than narrow ones."]
    },
    {
      kop: ["Reken het na: drie stapjes", "Work it out: three small steps"],
      tekst: ["Neem weer de fout (w − 3)², start bij w = 5, en zet steeds een stap van een kwart keer de helling. De helling is 4, dus w wordt 4. Nu is de helling 2, dus w wordt 3,5. Dan is de helling 1, en w wordt 3,25. De fout zakt van 4 naar 1, naar 0,25 en naar 0,0625. Elke stap wordt kleiner, omdat het steeds minder steil is. Precies op 3 kom je nooit, maar dichtbij is goed genoeg.", "Take the error (w − 3)² again, start at w = 5, and each time take a step of a quarter times the slope. The slope is 4, so w becomes 4. Now the slope is 2, so w becomes 3.5. Then the slope is 1, and w becomes 3.25. The error drops from 4 to 1, to 0.25 and to 0.0625. Each step gets smaller, because it is less and less steep. You never reach exactly 3, but close is good enough."],
      bouwer: ["De helling van (w − 3)² is 2 × (w − 3). Met leersnelheid 0,25 is de stap een kwart daarvan. Van w = 5 ga je naar 4, 3,5 en 3,25, en de fout gaat van 4 naar 1, 0,25 en 0,0625. Dichter bij de bodem is de helling kleiner, dus de stap ook.", "The slope of (w − 3)² is 2 × (w − 3). With learning rate 0.25 the step is a quarter of that. From w = 5 you go to 4, 3.5 and 3.25, and the error goes from 4 to 1, 0.25 and 0.0625. Closer to the bottom the slope is smaller, so the step is too."],
      maker: ["Gradiëntafdaling: w ← w − η · f′(w) met f′(w) = 2(w − 3) en η = 0,25. Dat geeft w − 3 ← 0,5 · (w − 3): de afstand tot het minimum halveert per stap, de fout wordt per stap vier keer kleiner. Dat heet lineaire convergentie.", "Gradient descent: w ← w − η · f′(w) with f′(w) = 2(w − 3) and η = 0.25. That gives w − 3 ← 0.5 · (w − 3): the distance to the minimum halves per step, and the error gets four times smaller per step. That is called linear convergence."]
    },
    {
      kop: ["Twee gewichten: een landschap", "Two weights: a landscape"],
      tekst: ["Met één gewicht is de fout een lijn met een dal. Met twee gewichten wordt het een heel landschap, zoals een kaart met heuvels. Je kunt nu in veel richtingen lopen. Je voelt de helling in de ene richting en in de andere, en zet je stap schuin, precies de steilste kant naar beneden. Een netwerk met miljarden gewichten doet hetzelfde, in miljarden richtingen.", "With one weight the error is a line with a valley. With two weights it becomes a whole landscape, like a map with hills. You can now walk in many directions. You feel the slope in one direction and in the other, and take your step at an angle, exactly the steepest way down. A network with billions of weights does the same, in billions of directions."],
      bouwer: ["Per gewicht reken je een helling uit. Samen wijzen die hellingen de steilste weg bergop. Het netwerk zet zijn stap precies de andere kant op. Bij twee gewichten is dat een pijl op een kaart, bij miljarden gewichten een pijl in miljarden richtingen.", "For each weight you calculate a slope. Together those slopes point the steepest way uphill. The network takes its step exactly the other way. With two weights that is an arrow on a map, with billions of weights an arrow in billions of directions."],
      maker: ["De gradiënt ∇f = (∂f/∂w₁, ∂f/∂w₂, …) is de richting van de sterkste stijging. De stap −η∇f is de steilste daling. Op een langgerekt dal zigzagt gewone gradiëntafdaling; daarom helpen momentum en een eigen stapgrootte per gewicht.", "The gradient ∇f = (∂f/∂w₁, ∂f/∂w₂, …) is the direction of steepest increase. The step −η∇f is the steepest descent. In an elongated valley plain gradient descent zigzags; that is why momentum and a separate step size per weight help."]
    }
  ],
  proef: {
    w: "bergaf",
    kop: ["Proefje: loop naar de bodem", "Try it: walk to the bottom"],
    tekst: ["Het balletje is het gewicht. De helling staat erbij: positief betekent dat het rechts omhoog gaat. Kies elke keer links of rechts. Hoe steiler de helling, hoe groter de stap.", "The ball is the weight. The slope is shown: positive means it goes up to the right. Choose left or right each time. The steeper the slope, the bigger the step."],
    opdracht: ["Breng het balletje naar de bodem van het dal.", "Bring the ball to the bottom of the valley."]
  },
  vragen: [
    {
      q: ["De helling is +4. Welke kant ga je op?", "The slope is +4. Which way do you go?"],
      opts: [
        ["Naar links: de andere kant dan bergop", "Left: the other way from uphill"],
        ["Naar rechts", "Right"],
        ["Blijven staan", "Stay put"],
        ["Naar rechts en daarna terug, zonder de helling te meten", "Right and then back, without measuring the slope"]
      ],
      a: 0,
      why: ["Positief betekent: rechts gaat omhoog. Dus omlaag is links.", "Positive means: right goes up. So down is left."]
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
    ["Teken de fout voor elk gewicht, en je krijgt een dal.", "Draw the error for every weight and you get a valley."],
    ["De helling wijst bergop; een stapje de andere kant op maakt de fout kleiner.", "The slope points uphill; a step the other way makes the error smaller."],
    ["Waar het steil is, ben je meestal nog ver van de bodem.", "Where it is steep, you are usually still far from the bottom."]
  ]
});
