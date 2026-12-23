import { les } from '../../les';

export default les({
  slug: "ai-maat-tijdens-trainen",
  titel: ["Wat er verandert als een netwerk leert", "What changes when a network learns"],
  doel: ["Kijk naar alle dertien getallen van een klein netwerk terwijl het traint, en zie wat gelijk blijft.", "Watch all thirteen numbers of a small network while it trains, and see what stays the same."],
  leer: ["Tijdens het trainen veranderen alle waarden, maar nooit het aantal. Er komt geen neuron en geen laag bij. Wordt een model groter, dan heeft een mens een nieuwe bouw gemaakt.", "During training all values change, but never how many there are. No neuron and no layer is added. If a model gets bigger, a person has made a new build."],
  kaarten: [
    {
      kop: ["Voor het trainen", "Before training"],
      tekst: ["Neem het netwerk dat voorspelt of een plant goed groeit. Het heeft twee ingangen, drie neuronen in het midden en één uitgang. Dat zijn dertien getallen: negen gewichten en vier drempels. In het begin zijn de gewichten toevallig, zoals 0,27 en −1,05. Het netwerk is dan al helemaal af. Het geeft ook antwoord, alleen is dat antwoord gokwerk.", "Take the network that predicts whether a plant grows well. It has two inputs, three neurons in the middle and one output. That is thirteen numbers: nine weights and four thresholds. At the start the weights are random, such as 0.27 and −1.05. The network is already completely finished then. It also gives answers, only those answers are guesswork."],
      bouwer: ["Waarom toevallig en niet allemaal nul? Dan zouden de drie neuronen precies hetzelfde doen en ook precies dezelfde verbetering krijgen. Ze blijven dan voor altijd gelijk, en je hebt eigenlijk maar één neuron.", "Why random and not all zero? Then the three neurons would do exactly the same and also get exactly the same improvement. They would stay equal forever, and you would really have just one neuron."],
      maker: ["Dit heet symmetrie breken. De schaal van de begingewichten doet er ook toe: hier uit [−1,5; 1,5]/√n, met n het aantal ingangen. Te groot en de sigmoïde zit vast in zijn vlakke stuk, te klein en alle neuronen lijken te veel op elkaar.", "This is called breaking symmetry. The scale of the starting weights matters too: here from [−1.5, 1.5]/√n, with n the number of inputs. Too large and the sigmoid is stuck in its flat part, too small and all neurons are too much alike."]
    },
    {
      kop: ["Tijdens het trainen", "During training"],
      tekst: ["Nu laten we het netwerk duizend stappen leren van zestig planten. Bij elke stap schuiven alle dertien getallen een beetje. Het gewicht dat op 0,27 begon, staat daarna op 2,87. Dat van −1,05 staat op −7,64. Geen enkel getal is nog hetzelfde. Maar tel je de lijntjes, dan zijn het er nog steeds negen. De vorm is niet veranderd. Alleen de waarden zijn anders.", "Now we let the network learn from sixty plants for a thousand steps. With every step all thirteen numbers shift a little. The weight that started at 0.27 is at 2.87 afterwards. The one at −1.05 is at −7.64. Not a single number is still the same. But if you count the lines, there are still nine. The shape has not changed. Only the values are different."],
      bouwer: ["Sommige gewichten worden groot, andere blijven klein. Een groot gewicht betekent: dit telt zwaar. Een gewicht bij nul betekent: dit lijntje doet bijna niets. Het lijntje bestaat dan nog wel en kost ook nog rekenwerk.", "Some weights become large, others stay small. A large weight means: this counts heavily. A weight near zero means: this line does almost nothing. The line still exists then and still costs computing work."],
      maker: ["θ₀ ∈ ℝ¹³ → θ₁₀₀₀ ∈ ℝ¹³. Trainen is een wandeling door een ruimte met dertien richtingen. Een neuron erbij zou een andere ruimte zijn, met zeventien richtingen: twee gewichten erin, één eruit en een drempel.", "θ₀ ∈ ℝ¹³ → θ₁₀₀₀ ∈ ℝ¹³. Training is a walk through a space with thirteen directions. An extra neuron would be a different space, with seventeen directions: two weights in, one out and a threshold."]
    },
    {
      kop: ["Meer voorbeelden, evenveel getallen", "More examples, just as many numbers"],
      tekst: ["Je hebt nu zestig planten. Morgen meet je er nog duizend. Wordt het netwerk daar groter van? Nee. De voorbeelden worden niet in het netwerk opgeslagen. Ze duwen alleen tegen de dertien getallen en gaan daarna weer weg. Daarom kan een klein bestand iets leren van een enorme berg voorbeelden. Zo word jij ook niet langer van een boek lezen, maar je denkt er daarna wel anders door.", "You have sixty plants now. Tomorrow you measure another thousand. Does that make the network bigger? No. The examples are not stored in the network. They only push against the thirteen numbers and then go away again. That is why a small file can learn something from a huge pile of examples. You do not grow taller from reading a book either, but you do think differently afterwards."],
      heel: ['bouwer'], bouwer: ["Meer voorbeelden maken het wél mogelijk om een groter netwerk te kiezen. Met dertien getallen en zestig planten is er genoeg om van te leren. Met dertienduizend getallen zou het netwerk die zestig planten uit het hoofd kunnen leren.", "More examples do make it possible to choose a bigger network. With thirteen numbers and sixty plants there is enough to learn from. With thirteen thousand numbers the network could learn those sixty plants by heart."],
      maker: ["Er zijn modellen die wel met de data meegroeien: de dichtstbijzijnde buur bewaart alle voorbeelden, een beslisboom krijgt meer takken. Die heten niet-parametrisch. Een neuraal netwerk met vaste bouw is parametrisch.", "There are models that do grow with the data: nearest neighbour keeps all examples, a decision tree gets more branches. Those are called non-parametric. A neural network with a fixed build is parametric."]
    },
    {
      kop: ["Onthouden is geen parameter erbij", "Remembering adds no parameter"],
      tekst: ["Een chatbot weet halverwege een gesprek nog hoe je kat heet. Heeft hij er dan iets bij geleerd? Niet in zijn gewichten. Het hele gesprek gaat bij elke vraag gewoon opnieuw mee naar binnen, als tekst. Begin je een nieuw gesprek, dan is dat weg, tenzij het programma eromheen een notitie bewaarde. De miljarden getallen zijn al die tijd niet veranderd.", "A chatbot still knows your cat’s name halfway through a conversation. Has it learned something then? Not in its weights. The whole conversation simply goes in again as text with every question. If you start a new conversation, it is gone, unless the program around it kept a note. The billions of numbers have not changed all that time."],
      bouwer: ["Er zijn dus twee soorten weten. Wat in de gewichten zit, komt uit het trainen en verandert daarna niet meer. Wat in de tekst van dit gesprek staat, is alleen nu beschikbaar. Vragen beantwoorden is rekenen met vaste getallen.", "So there are two kinds of knowing. What is in the weights comes from training and does not change after that. What is in the text of this conversation is only available now. Answering questions is calculating with fixed numbers."],
      maker: ["Dit heet leren in de context (in-context learning): de activaties hangen af van de tekst, θ blijft gelijk. Gebruikt de maker gesprekken later om bij te trainen, dan is dat een aparte trainingsronde met een nieuwe versie van θ.", "This is called in-context learning: the activations depend on the text, θ stays the same. If the maker later uses conversations for further training, that is a separate training round with a new version of θ."]
    },
    {
      kop: ["Wanneer komt er dan wél iets bij?", "So when is something added?"],
      tekst: ["Er komt alleen iets bij als een mens daarvoor kiest. Dat kan op drie manieren. De maker tekent een nieuw, groter netwerk en begint opnieuw. Of de vraag verandert, zodat er een uitgang bij moet. Of de maker plakt extra neuronen aan een getraind netwerk en traint verder. In de volgende lessen zie je wanneer dat slim is en hoe het gaat. Vanzelf gebeurt het nooit.", "Something is only added if a person chooses it. That can happen in three ways. The maker draws a new, bigger network and starts again. Or the question changes, so that an output must be added. Or the maker attaches extra neurons to a trained network and trains on. In the next lessons you will see when that is smart and how it works. It never happens by itself."],
      bouwer: ["Een nieuwe versie van een chatbot is meestal het eerste: een nieuw netwerk dat helemaal opnieuw is getraind. Daarom duurt het maanden en kost het zoveel. De oude versie groeide niet stiekem door.", "A new version of a chatbot is usually the first: a new network that was trained all over again. That is why it takes months and costs so much. The old version did not secretly keep growing."],
      maker: ["Er bestaan methoden die de bouw automatisch aanpassen, zoals groeiende netwerken en automatisch architectuur zoeken. Ook daar staat een regel van een mens boven: wanneer er iets bij mag, hoeveel, en waarop je beoordeelt.", "There are methods that adapt the build automatically, such as growing networks and automatic architecture search. There too a rule made by a person sits on top: when something may be added, how much, and what you judge by."]
    }
  ],
  proef: {
    w: "maatdertien",
    kop: ["Proefje: tel mee tijdens het trainen", "Try it: count along during training"],
    tekst: ["Hieronder staat het hele netwerk met al zijn getallen. Train het en kijk welke getallen veranderen, en welk aantal niet.", "Below is the whole network with all its numbers. Train it and see which numbers change, and which count does not."],
    opdracht: ["Train duizend stappen. Hoeveel parameters zijn er daarna?", "Train a thousand steps. How many parameters are there afterwards?"]
  },
  vragen: [
    {
      q: ["Wat verandert er in een netwerk tijdens het trainen?", "What changes in a network during training?"],
      opts: [
        ["De waarden van gewichten en drempels", "The values of weights and thresholds"],
        ["Het aantal neuronen in elke verborgen laag", "The number of neurons in each hidden layer"],
        ["Het aantal lagen, maar alleen bij veel fouten", "The number of layers, but only with many errors"],
        ["Het aantal ingangen, één per nieuw voorbeeld", "The number of inputs, one per new example"]
      ],
      a: 0,
      why: ["De bouw ligt vast voordat het trainen begint. Alleen de getallen erin schuiven.", "The build is fixed before training starts. Only the numbers in it shift."]
    },
    {
      q: ["Een chatbot onthoudt je naam tijdens een gesprek. Waar zit die naam?", "A chatbot remembers your name during a conversation. Where is that name?"],
      opts: [
        ["In de tekst van het gesprek", "In the text of the conversation"],
        ["In een nieuw neuron dat erbij kwam", "In a new neuron that was added"],
        ["In een gewicht dat net is aangepast", "In a weight that was just changed"],
        ["In de drempel van de laatste laag", "In the threshold of the last layer"]
      ],
      a: 0,
      why: ["De gewichten blijven gelijk terwijl je praat. Het gesprek gaat elke keer opnieuw mee als tekst.", "The weights stay the same while you talk. The conversation goes in again as text every time."]
    },
    {
      q: ["Waarom beginnen de gewichten met toevallige getallen en niet allemaal op nul?", "Why do the weights start with random numbers and not all at zero?"],
      opts: [
        ["Anders blijven alle neuronen hetzelfde doen", "Otherwise all neurons keep doing the same"],
        ["Een computer kan niet met het getal nul rekenen", "A computer cannot calculate with the number zero"],
        ["Dan is het netwerk al bijna goed voor het begint", "Then the network is almost right before it starts"],
        ["Zo komen er tijdens het leren meer lagen bij", "That way more layers are added while learning"]
      ],
      a: 0,
      why: ["Gelijke neuronen krijgen gelijke verbeteringen. Door toeval kan elk neuron een eigen taak vinden.", "Equal neurons get equal improvements. Through chance each neuron can find its own task."]
    }
  ],
  kern: [
    ["Trainen verandert waarden, geen aantallen.", "Training changes values, not counts."],
    ["Meer voorbeelden maken een netwerk niet groter.", "More examples do not make a network bigger."],
    ["Er komt pas iets bij als een mens dat kiest.", "Something is only added when a person chooses it."]
  ]
});
