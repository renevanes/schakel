import { les } from '../../les.ts';

export default les({
  slug: "ai-waarom-neuronen",
  titel: ["Waarom neuronen?", "Why neurons?"],
  doel: ["Ontdek waarom bijna alle moderne AI uit neuronen bestaat: kleine rekensommetjes die veel aanwijzingen samen wegen.", "Find out why almost all modern AI is made of neurons: small sums that weigh many clues together."],
  leer: ["Een neuron weegt veel kleine aanwijzingen samen tot één antwoord. Dat idee komt uit je hersenen, werkt op een computer razendsnel en kan zichzelf bijstellen.", "A neuron weighs many small clues together into one answer. The idea comes from your brain, runs lightning fast on a computer and can adjust itself."],
  kaarten: [
    {
      kop: ["Waar buur en boom vastlopen", "Where neighbour and tree get stuck"],
      tekst: ["De dichtstbijzijnde buur onthoudt alle voorbeelden en zoekt het meest gelijkende. Een beslisboom stelt ja-of-neevragen, één tegelijk. Dat werkt goed bij appels en peren. Maar een foto heeft een miljoen puntjes. Geen enkel puntje zegt in zijn eentje of er een kat op staat. Het antwoord zit in heel veel kleine aanwijzingen samen. Daar heb je iets anders voor nodig.", "The nearest neighbour remembers all examples and looks for the most similar one. A decision tree asks yes-or-no questions, one at a time. That works well with apples and pears. But a photo has a million dots. No single dot says on its own whether there is a cat in it. The answer lies in very many small clues together. That calls for something else."],
      bouwer: ["De buur moet bij elke vraag alle voorbeelden langs, en bij een miljoen puntjes lijken twee foto’s van dezelfde kat soms minder op elkaar dan een kat en een hond. Een boom splitst steeds op één kenmerk, terwijl een kat pas herkenbaar is aan een combinatie van kenmerken.", "The neighbour must go through all examples for every question, and with a million dots two photos of the same cat sometimes look less alike than a cat and a dog. A tree always splits on one feature, while a cat is only recognisable by a combination of features."],
      maker: ["Bij veel dimensies liggen alle punten ongeveer even ver van elkaar (de vloek van de dimensionaliteit), waardoor afstand weinig zegt. Bomen maken grenzen evenwijdig aan de assen. Een neuron maakt een schuine grens w·x = drempel, en lagen van neuronen kunnen samen elke vorm benaderen.", "With many dimensions all points lie roughly equally far apart (the curse of dimensionality), so distance says little. Trees make boundaries parallel to the axes. A neuron makes a slanted boundary w·x = threshold, and layers of neurons together can approximate any shape."]
    },
    {
      kop: ["Veel aanwijzingen samen wegen", "Weighing many clues together"],
      tekst: ["Hoe zie jij dat een dier een kat is? Je let op puntoren, snorharen en vacht. Blaft het, dan is het vast geen kat. Geen van die dingen beslist alleen, maar samen wel. Een neuron doet precies dat: het telt de aanwijzingen op, en laat elke aanwijzing zwaarder of lichter meetellen. Blaffen maakt de som juist lager, want een kat blaft niet. Eén ontbrekende aanwijzing is dan ook niet erg: een kat met één oor blijft een kat.", "How do you see that an animal is a cat? You look at pointy ears, whiskers and fur. If it barks, it is surely not a cat. None of these things decides alone, but together they do. A neuron does exactly that: it adds up the clues, and lets each clue count more or less. Barking makes the sum lower, because a cat does not bark. One missing clue is then not a problem either: a cat with one ear is still a cat."],
      bouwer: ["De aanwijzingen zijn de ingangen van het neuron. Hoe zwaar een aanwijzing meetelt, heet het gewicht. Een aanwijzing die het antwoord minder waarschijnlijk maakt, zoals blaffen bij een kat, krijgt een negatief gewicht: die gaat van de som af. Vanaf een bepaalde som, de drempel, zegt het neuron ja.", "The clues are the inputs of the neuron. How heavily a clue counts is called the weight. A clue that makes the answer less likely, such as barking for a cat, gets a negative weight: it is taken off the sum. From a certain sum, the threshold, the neuron says yes."],
      maker: ["Wiskundig: y = [Σ wᵢ·xᵢ ≥ θ]. Zo’n gewogen som is een lineaire functie van de kenmerken. Bij kenmerken die je zelf kiest, zoals puntoren, heet dit feature engineering. Het bijzondere van diepe netwerken is dat de eerste lagen zelf leren welke kenmerken nuttig zijn.", "Mathematically: y = [Σ wᵢ·xᵢ ≥ θ]. Such a weighted sum is a linear function of the features. With features you choose yourself, like pointy ears, this is called feature engineering. What is special about deep networks is that the first layers learn by themselves which features are useful."]
    },
    {
      kop: ["Het idee komt uit je hoofd", "The idea comes from your head"],
      tekst: ["In je hersenen zitten zo’n 86 miljard zenuwcellen. Elke cel krijgt via duizenden uitlopers signaaltjes van andere cellen. Sommige verbindingen zijn sterk, andere zwak, en sommige remmen juist af. Komt er samen genoeg binnen, dan geeft de cel zelf een signaal door. Onderzoekers maakten daar een rekenversie van: het kunstmatige neuron. Met het echte brein heeft die weinig meer gemeen.", "Your brain has about 86 billion nerve cells. Each cell receives small signals from other cells through thousands of branches. Some connections are strong, others weak, and some actually inhibit. If enough comes in together, the cell passes on a signal itself. Researchers made a calculating version of that: the artificial neuron. It has little in common with the real brain."],
      bouwer: ["Een zenuwcel heet neuron, de uitlopers heten dendrieten en de verbindingen synapsen. De sterkte van een synaps wordt in het rekenmodel het gewicht. Het kunstmatige neuron is wel veel eenvoudiger: een echte cel stuurt pulsjes in de tijd en heeft scheikunde die een computer niet nadoet.", "A nerve cell is called a neuron, the branches are called dendrites and the connections synapses. The strength of a synapse becomes the weight in the computing model. The artificial neuron is much simpler, though: a real cell sends pulses over time and has chemistry that a computer does not imitate."],
      maker: ["Hersenen leren onder andere doordat synapsen sterker worden als twee cellen vaak tegelijk actief zijn (de regel van Hebb). Kunstmatige netwerken leren meestal anders, met terugrekenen, en het is onzeker of hersenen iets vergelijkbaars doen. Neuromorfe chips proberen de pulsjes wél na te doen om stroom te besparen.", "Brains learn among other things because synapses get stronger when two cells are often active at the same time (Hebb’s rule). Artificial networks usually learn differently, with backpropagation, and it is uncertain whether brains do something similar. Neuromorphic chips do try to imitate the pulses, to save power."]
    },
    {
      kop: ["Een korte geschiedenis", "A short history"],
      tekst: ["In 1943 schreven twee onderzoekers op hoe je een zenuwcel als een rekensom kunt zien. In 1958 bouwde Frank Rosenblatt een machine met zulke neuronen die zelf leerde om vormen te herkennen. Daarna bleek dat één neuron sommige dingen niet kan, en lag het onderzoek jaren stil. Rond 2012 werkte het ineens heel goed: met veel lagen, veel voorbeelden en snelle videokaarten.", "In 1943 two researchers wrote down how you can see a nerve cell as a sum. In 1958 Frank Rosenblatt built a machine with such neurons that learned by itself to recognise shapes. After that it turned out that one neuron cannot do some things, and research stood still for years. Around 2012 it suddenly worked very well: with many layers, many examples and fast graphics cards."],
      bouwer: ["De twee uit 1943 waren McCulloch en Pitts. Rosenblatts lerende neuron heette de perceptron. In 1969 lieten Minsky en Papert zien dat één perceptron geen ANDERS (XOR) kan. In 1986 werd terugrekenen bekend, waarmee lagen van neuronen samen leren. In 2012 won het netwerk AlexNet met afstand een wedstrijd in foto’s herkennen.", "The two from 1943 were McCulloch and Pitts. Rosenblatt’s learning neuron was called the perceptron. In 1969 Minsky and Papert showed that a single perceptron cannot do XOR. In 1986 backpropagation became known, with which layers of neurons learn together. In 2012 the network AlexNet won a photo recognition contest by a wide margin."],
      maker: ["AlexNet had 60 miljoen gewichten en trainde op twee videokaarten met 1,2 miljoen foto’s uit ImageNet. De drie ingrediënten, rekenkracht, data en betere methoden (ReLU, dropout), maakten het verschil. Sindsdien groeit de rekenkracht voor de grootste modellen met ongeveer een factor 4 per jaar.", "AlexNet had 60 million weights and trained on two graphics cards with 1.2 million photos from ImageNet. The three ingredients, compute, data and better methods (ReLU, dropout), made the difference. Since then the compute for the largest models has grown by roughly a factor of 4 per year."]
    },
    {
      kop: ["Wat een neuron doet, in vier stappen", "What a neuron does, in four steps"],
      tekst: ["Een neuron krijgt een paar getallen binnen: de ingangen. Het vermenigvuldigt elke ingang met zijn gewicht. Dan telt het alles op. Tot slot kijkt het of de som hoog genoeg is, en geeft het een getal terug. Bij de kat: puntoren 1 × 1, snorharen 1 × 1, blaft 0 × −2. Samen 2, en dat is genoeg: kat. Blaft het dier wel, dan wordt het 1 + 1 − 2 = 0, en dan is het geen kat meer.", "A neuron receives a few numbers: the inputs. It multiplies each input by its weight. Then it adds everything up. Finally it checks whether the sum is high enough, and gives back a number. With the cat: pointy ears 1 × 1, whiskers 1 × 1, barks 0 × −2. Together 2, and that is enough: cat. If the animal does bark, it becomes 1 + 1 − 2 = 0, and then it is no longer a cat."],
      bouwer: ["Ingangen, gewichten, optellen, en dan een activatiefunctie die de som omzet in de uitgang. Bij een harde drempel is de uitgang 0 of 1. In moderne netwerken is het vaak een zachtere functie, zodat de uitgang ook 0,8 kan zijn.", "Inputs, weights, adding up, and then an activation function that turns the sum into the output. With a hard threshold the output is 0 or 1. In modern networks it is often a softer function, so the output can also be 0.8."],
      maker: ["y = φ(w·x + b), met b = −θ de bias. Gangbare φ: de stapfunctie (perceptron), de sigmoïde 1 ÷ (1 + e⁻ᶻ) en ReLU max(0, z). Zonder φ, of met een lineaire φ, zou een stapel lagen samen nog steeds één lineaire functie zijn.", "y = φ(w·x + b), with b = −θ the bias. Common φ: the step function (perceptron), the sigmoid 1 ÷ (1 + e⁻ᶻ) and ReLU max(0, z). Without φ, or with a linear φ, a stack of layers together would still be one linear function."]
    },
    {
      kop: ["Waar het antwoord heen gaat", "Where the answer goes"],
      tekst: ["De uitgang van een neuron kan een beslissing zijn: kat of geen kat. Maar meestal is hij de ingang van andere neuronen. Zo bouw je lagen. Bij foto’s ziet de eerste laag kleine randjes en kleurtjes. De volgende laag combineert die tot oren, ogen en snorharen. De laatste laag combineert die weer tot kat, hond of vogel. Van stipje naar streepje naar poes, steeds een stap hoger.", "The output of a neuron can be a decision: cat or not cat. But usually it is the input of other neurons. That is how you build layers. With photos the first layer sees small edges and colours. The next layer combines those into ears, eyes and whiskers. The last layer combines those again into cat, dog or bird. From dot to line to cat, one step higher each time."],
      bouwer: ["De lagen tussen ingang en uitgang heten verborgen lagen. Elke laag maakt van de vorige nieuwe, nuttigere aanwijzingen. Onderzoekers kunnen soms zien wat een neuron in zo’n laag herkent, bijvoorbeeld een neuron dat reageert op wielen of op gezichten.", "The layers between input and output are called hidden layers. Each layer turns the previous one into new, more useful clues. Researchers can sometimes see what a neuron in such a layer recognises, for example a neuron that responds to wheels or to faces."],
      maker: ["Elke laag berekent h = φ(W·x + b) voor al zijn neuronen tegelijk. De stelling van de universele benadering zegt dat één verborgen laag met genoeg neuronen elke nette functie kan benaderen; in de praktijk leren diepe, smallere netwerken veel efficiënter, omdat ze kenmerken hergebruiken.", "Every layer computes h = φ(W·x + b) for all its neurons at once. The universal approximation theorem says that one hidden layer with enough neurons can approximate any well-behaved function; in practice deep, narrower networks learn much more efficiently, because they reuse features."]
    },
    {
      kop: ["Waarom het zo goed werkt", "Why it works so well"],
      tekst: ["Neuronen hebben twee grote voordelen. Ten eerste is het steeds dezelfde simpele som. Een videokaart kan daardoor duizenden neuronen tegelijk uitrekenen. Ten tweede kun je de gewichten automatisch laten bijstellen: bij elke fout een klein stapje. Daardoor hoeft niemand op te schrijven wat een kat is. Het netwerk vindt het zelf, uit voorbeelden.", "Neurons have two big advantages. First, it is always the same simple sum. A graphics card can therefore calculate thousands of neurons at once. Second, you can let the weights adjust automatically: a small step at every mistake. That way nobody has to write down what a cat is. The network finds it by itself, from examples."],
      bouwer: ["Een laag neuronen uitrekenen is een tabel gewichten keer een rij ingangen. Dat heet een matrixvermenigvuldiging, en daar zijn videokaarten en AI-chips voor gemaakt. Het bijstellen gaat met de helling van de fout: elk gewicht schuift de kant op waar de fout kleiner wordt.", "Calculating a layer of neurons is a table of weights times a row of inputs. That is called a matrix multiplication, and graphics cards and AI chips are made for it. The adjusting happens with the slope of the error: every weight moves in the direction where the error gets smaller."],
      maker: ["Omdat elke stap differentieerbaar is (met een zachte φ), geeft de kettingregel voor elk gewicht ∂fout/∂w in één terugrit door het netwerk. Dat maakt optimalisatie met gradiëntafdaling op miljarden parameters haalbaar, iets wat bij beslisbomen of buren niet op die manier kan.", "Because every step is differentiable (with a soft φ), the chain rule gives ∂error/∂w for every weight in one backward pass through the network. That makes optimisation with gradient descent on billions of parameters feasible, something that cannot be done that way with decision trees or neighbours."]
    },
    {
      kop: ["Niet altijd neuronen", "Not always neurons"],
      tekst: ["Neuronen zijn sterk bij foto’s, geluid en tekst. Maar heb je een tabel met een paar kolommen, zoals leeftijd, inkomen en woonplaats, dan werkt een groep beslisbomen vaak net zo goed of beter. Die is sneller te trainen en makkelijker uit te leggen. Kies dus het gereedschap dat bij je gegevens past. Een vrachtwagen is sterk, maar voor een brood pak je de fiets.", "Neurons are strong at photos, sound and text. But if you have a table with a few columns, such as age, income and place of residence, a group of decision trees often works just as well or better. It is faster to train and easier to explain. So choose the tool that fits your data. A lorry is strong, but for a loaf of bread you take your bicycle."],
      bouwer: ["Bij een tabel heeft elke kolom al een betekenis. Bij een foto zegt een losse pixel niets; daar moet het netwerk zelf de nuttige kenmerken vinden, en daar blinken neuronen in uit.", "In a table every column already has a meaning. In a photo a single pixel says nothing; there the network has to find the useful features itself, and that is where neurons excel."],
      maker: ["Vergelijkende studies laten zien dat bomen met gradient boosting op middelgrote tabellen vaak nog winnen van netwerken. Netwerken halen in vanaf heel veel rijen, of als je tabel samengaat met tekst of beeld.", "Comparative studies show that trees with gradient boosting often still beat networks on medium-sized tables. Networks catch up from very many rows, or when your table goes together with text or images."]
    },
    {
      kop: ["Dezelfde bouwsteen, overal", "The same building block, everywhere"],
      tekst: ["Met dezelfde neuronen herken je katten, verstaan telefoons je stem en schrijven chatbots tekst. In 2020 voorspelde een netwerk zelfs hoe eiwitten in je lichaam zich opvouwen, een raadsel waar onderzoekers vijftig jaar op vastzaten. De bouwsteen blijft gewogen optellen; alleen de voorbeelden en de vorm van het netwerk verschillen. Vergelijk het met legoblokjes.", "With the same neurons you recognise cats, phones understand your voice and chatbots write text. In 2020 a network even predicted how proteins in your body fold up, a puzzle researchers had been stuck on for fifty years. The building block stays weighted adding; only the examples and the shape of the network differ. Compare it with toy bricks."],
      bouwer: ["Dat netwerk heette AlphaFold. Het voorspelde de vorm van zo’n 200 miljoen eiwitten, bijna alle die bekend zijn. Onderzoekers gebruiken die vormen nu om sneller medicijnen te zoeken.", "That network was called AlphaFold. It predicted the shape of about 200 million proteins, almost all that are known. Researchers now use those shapes to search for medicines faster."],
      maker: ["De makers van AlphaFold, Demis Hassabis en John Jumper, kregen er in 2024 de Nobelprijs voor scheikunde voor, samen met David Baker die eiwitten ontwerpt. Het netwerk gebruikt aandacht tussen alle paren aminozuren.", "The makers of AlphaFold, Demis Hassabis and John Jumper, received the Nobel Prize in Chemistry for it in 2024, together with David Baker who designs proteins. The network uses attention between all pairs of amino acids."]
    }
  ],
  proef: {
    w: "aanwijzingen",
    kop: ["Proefje: kat of geen kat?", "Try it: cat or not a cat?"],
    tekst: ["Het neuron zegt kat vanaf een som van 1. Tik op een aanwijzing om te kiezen hoe zwaar hij meetelt: 2, 1, 0, −1 of −2. Kijk dan of het neuron alle vier dieren goed heeft.", "The neuron says cat from a sum of 1. Tap a clue to choose how heavily it counts: 2, 1, 0, −1 or −2. Then see whether the neuron gets all four animals right."],
    opdracht: ["Laat het neuron alle vier dieren goed herkennen.", "Make the neuron recognise all four animals correctly."]
  },
  vragen: [
    {
      q: ["Waarom is één puntje van een foto niet genoeg om een kat te herkennen?", "Why is one dot of a photo not enough to recognise a cat?"],
      opts: [
        ["Het antwoord zit in veel aanwijzingen samen", "The answer lies in many clues together"],
        ["Omdat puntjes geen kleur hebben", "Because dots have no colour"],
        ["Omdat de computer maar één puntje kan zien", "Because the computer can only see one dot"],
        ["Omdat katten te klein zijn", "Because cats are too small"]
      ],
      a: 0,
      why: ["Eén puntje kan bij een kat, een hond of een kussen horen. Pas veel puntjes samen vormen oren, ogen en snorharen.", "One dot can belong to a cat, a dog or a cushion. Only many dots together form ears, eyes and whiskers."]
    },
    {
      q: ["Blaffen heeft gewicht −2 in een katneuron. Wat betekent dat?", "Barking has weight −2 in a cat neuron. What does that mean?"],
      opts: [
        ["Blaffen haalt 2 van de som af", "Barking takes 2 off the sum"],
        ["Blaffen telt dubbel voor kat", "Barking counts double for cat"],
        ["Blaffen telt niet mee", "Barking does not count"],
        ["Het dier blaft twee keer", "The animal barks twice"]
      ],
      a: 0,
      why: ["Een negatief gewicht haalt iets van de som af. Blaft het dier, dan wordt de som 2 lager, en is het antwoord kat dus minder waarschijnlijk.", "A negative weight takes something off the sum. If the animal barks, the sum drops by 2, so the answer cat becomes less likely."]
    },
    {
      q: ["Waar komt het idee van een kunstmatig neuron vandaan?", "Where does the idea of an artificial neuron come from?"],
      opts: [
        ["Van zenuwcellen in je hersenen", "From nerve cells in your brain"],
        ["Van een rekenmachine", "From a calculator"],
        ["Van een beslisboom", "From a decision tree"],
        ["Van de spelling van woorden", "From the spelling of words"]
      ],
      a: 0,
      why: ["Een zenuwcel krijgt signalen via sterke en zwakke verbindingen en geeft een signaal door als er genoeg binnenkomt. Het kunstmatige neuron is daar een eenvoudige rekenversie van.", "A nerve cell receives signals through strong and weak connections and passes on a signal when enough comes in. The artificial neuron is a simple calculating version of that."]
    },
    {
      q: ["Waarom kan een videokaart zo goed met neuronen rekenen?", "Why can a graphics card calculate so well with neurons?"],
      opts: [
        ["Alle neuronen doen dezelfde soort som, dus duizenden tegelijk", "All neurons do the same kind of sum, so thousands at once"],
        ["Omdat neuronen plaatjes zijn, en daar is hij voor gemaakt", "Because neurons are pictures, and that is what it is made for"],
        ["Omdat een videokaart zelf denkt, net als een brein", "Because a graphics card thinks for itself, like a brain"],
        ["Omdat neuronen geen getallen gebruiken, alleen ja en nee", "Because neurons use no numbers, only yes and no"]
      ],
      a: 0,
      why: ["Vermenigvuldigen en optellen, steeds opnieuw: precies waar een videokaart duizenden kleine rekenkernen voor heeft.", "Multiplying and adding, over and over: exactly what a graphics card has thousands of small cores for."]
    }
  ],
  kern: [
    ["Een neuron weegt veel kleine aanwijzingen samen tot één antwoord.", "A neuron weighs many small clues together into one answer."],
    ["Het idee komt van de zenuwcellen in je hersenen.", "The idea comes from the nerve cells in your brain."],
    ["Het is steeds dezelfde simpele som, en het kan zichzelf bijstellen.", "It is always the same simple sum, and it can adjust itself."]
  ]
});
