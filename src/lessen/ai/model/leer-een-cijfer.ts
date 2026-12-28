import { les } from '../../les.ts';

export default les({
  slug: "ai-leer-een-cijfer",
  titel: ["Leer een model 0 en 1 herkennen", "Teach a model to recognise 0 and 1"],
  doel: ["Voorspel het cijfer, laat een model oefenen en toets of het ook nieuwe tekeningen herkent.", "Predict the digit, train a model and test whether it recognises new drawings."],
  leer: ["Een model leert uit voorbeelden, maar pas met nieuwe voorbeelden zie je hoe goed het werkt.", "A model learns from examples, but new examples show how well it works."],
  kaarten: [
    {
      kop: ["Wat zie jij?", "What do you see?"],
      tekst: ["Ook als iemand een 1 scheef schrijft, zie jij vaak nog een 1. Een computer ziet alleen lichte en donkere vakjes. Geef hem tekeningen met het antwoord erbij: dit is een 0, dat een 1. Niemand legt uit wat een rondje of een streepje is. De computer moet het doen met wat er in de vakjes staat, en met het antwoord dat jij erbij schreef. Zet je daar per ongeluk een verkeerd antwoord bij, dan leert hij dat net zo braaf.", "Even when someone writes a crooked 1, you can often still recognise it. A computer sees only light and dark squares. Give it drawings with the answer attached: this is a 0, that is a 1. Nobody explains what a circle or a stroke is. The computer has to make do with what is in the squares, and with the answer you wrote beside it. If you write a wrong answer by accident, it learns that just as obediently."],
      bouwer: ["De vakjes heten pixels, en elk pixel is voor de computer een getal: hoe licht of donker het is. Het antwoord dat je erbij schrijft heet een label. Leren met voorbeelden plus labels heet begeleid leren (supervised learning).", "The boxes are called pixels, and for the computer each pixel is a number: how light or dark it is. The answer you write with it is called a label. Learning from examples plus labels is called supervised learning."],
      maker: ["Een tekening van 5 bij 5 pixels is een vector van 25 getallen. Samen met een label vormt elk voorbeeld een paar (x, y). Een verzameling van zulke paren heet een dataset; het model zoekt een functie die x op y afbeeldt.", "A drawing of 5 by 5 pixels is a vector of 25 numbers. Together with a label, each example forms a pair (x, y). A collection of such pairs is called a dataset; the model looks for a function that maps x to y."]
    },
    {
      kop: ["Leren en gebruiken zijn twee dingen", "Training and using are different"],
      tekst: ["Ons model bewaart tekeningen met het juiste cijfer. Bij een nieuwe tekening kiest het het voorbeeld dat er het meest op lijkt. Een vraag aan een chatbot is ook een nieuwe invoer, maar die vraag is op zichzelf geen training. Het is als het verschil tussen oefenen voor je rijbewijs en daarna naar je werk rijden. Bij het tweede gebruik je wat je kunt, maar niemand past je lessen er nog op aan.", "Our model keeps drawings with the right digit. Given a new drawing, it picks the most similar example. A question to a chatbot is also new input, but the question itself is not training. It is like the difference between practising for your driving licence and then driving to work. In the second you use what you can do, but nobody adjusts your lessons any more."],
      bouwer: ["Wij gebruiken de dichtstbijzijnde buur: het model telt hoeveel vakjes per voorbeeld anders zijn. Het label van de kleinste afstand wordt de voorspelling. Een vraag aan een getraind model gebruikt wat het al heeft geleerd.", "We use the nearest neighbour: the model counts differing squares for each example. The prediction is the label of the example with the smallest distance. A question to a trained model uses what it has already learned."],
      maker: ["De tekening is een rij van 25 bits. De afstand is het aantal plekken waar de bits verschillen (Hammingafstand). Dit model bewaart voorbeelden; bij een neuraal netwerk verandert training juist gewichten. Met een getraind model kun je daarna voorspellen.", "The drawing is a sequence of 25 bits. The distance is how many bits differ (Hamming distance). This model keeps examples; training a neural network instead changes its weights. You can then use the trained model to make predictions."]
    },
    {
      kop: ["Toets met andere tekeningen", "Test with different drawings"],
      tekst: ["Houd een paar tekeningen apart. Het model mag ze niet gebruiken om te oefenen. Controleer daarna pas zijn antwoorden. Twee goede antwoorden zijn een begin, geen garantie. In dit proefje worden alleen verzonnen tekeningen gebruikt: deel geen namen, foto’s of andere privégegevens. Schrijf vooraf op welke tekeningen apart liggen, dan haal je ze niet door elkaar.", "Set some drawings aside. The model cannot practise on them. Only then check its answers. Two correct answers are a start, not a guarantee. This exercise uses only made-up drawings: do not share names, photos or other private information. Write down beforehand which drawings are set aside, so that you do not mix them up."],
      bouwer: ["De tekeningen die je apart houdt heten testdata, en de tekeningen om mee te oefenen trainingsdata. Het deel dat het model goed heeft op de testdata is de nauwkeurigheid (accuracy). Bij twee tekeningen kan die alleen 0, 50 of 100 procent zijn: veel te grof om iets te bewijzen.", "The drawings you set aside are called test data, and the drawings to practise with training data. The share the model gets right on the test data is the accuracy. With two drawings it can only be 0, 50 or 100 per cent: far too rough to prove anything."],
      maker: ["De testset moet los staan van de trainingsset, anders meet je geheugen in plaats van generalisatie. Met maar twee testvoorbeelden is de score erg onzeker: één fout meer of minder verandert hem met 50 procentpunten.", "The test set must be separate from the training set, or you measure memory instead of generalisation. With only two test examples the score is very uncertain: one mistake more or less changes it by 50 percentage points."]
    },
    {
      kop: ["Hoe het model vergelijkt", "How the model compares"],
      tekst: ["Elke tekening is 25 vakjes: aan of uit. Om twee tekeningen te vergelijken, telt het model hoeveel vakjes anders zijn. Verschillen ze op 2 vakjes, dan lijken ze veel op elkaar. Verschillen ze op 12, dan niet. Bij een nieuwe tekening zoekt het model het voorbeeld met de minste verschillen, en neemt het antwoord van dat voorbeeld over. Tellen is alles wat het doet.", "Every drawing is 25 squares: on or off. To compare two drawings, the model counts how many squares differ. If they differ in 2 squares, they are very alike. If they differ in 12, they are not. For a new drawing the model looks for the example with the fewest differences, and takes over the answer of that example. Counting is all it does."],
      bouwer: ["De afstand tussen twee tekeningen is het aantal pixels dat verschilt. Het model zoekt het trainingsvoorbeeld met de kleinste afstand: de dichtstbijzijnde buur. Het label van die buur wordt de voorspelling.", "The distance between two drawings is the number of pixels that differ. The model looks for the training example with the smallest distance: the nearest neighbour. The label of that neighbour becomes the prediction."],
      maker: ["Dit is k-naaste-buren met k = 1 en de Hammingafstand. Er wordt niets geleerd behalve het bewaren van de voorbeelden; alle rekenwerk gebeurt bij het voorspellen. Met meer voorbeelden wordt het beter, maar ook trager, omdat het elk voorbeeld moet vergelijken.", "This is k-nearest neighbours with k = 1 and the Hamming distance. Nothing is learned except storing the examples; all calculation happens when predicting. With more examples it gets better, but also slower, because it has to compare every example."]
    },
    {
      kop: ["Waarom het zich vergist", "Why it gets things wrong"],
      tekst: ["Teken je een 1 schuin, terwijl alle voorbeelden rechtop staan? Dan zijn er misschien meer vakjes anders dan bij een 0, en zegt het model 0. Het model weet niet wat een 1 is; het weet alleen welke voorbeelden het heeft. De oplossing is meer en gevarieerdere voorbeelden: ook schuine enen en dikke nullen. Laat ook eens iemand anders tekenen, want ieder schrijft weer anders.", "Do you draw a 1 at a slant, while all examples stand upright? Then perhaps more squares differ than with a 0, and the model says 0. The model does not know what a 1 is; it only knows which examples it has. The solution is more and more varied examples: slanted ones and fat zeros too. Let someone else draw too, because everyone writes differently."],
      bouwer: ["Het model is zo goed als de variatie in zijn trainingsdata. Een vorm die het nooit zag, wordt vergeleken op losse pixels, niet op vorm. Meer verschillende voorbeelden geven een betere dekking.", "The model is as good as the variation in its training data. A shape it never saw is compared on separate pixels, not on shape. More different examples give better coverage."],
      maker: ["Pixelafstand is gevoelig voor verschuiving en draaiing. Netwerken met filters zijn daar beter tegen bestand, en met data-augmentatie maak je extra voorbeelden door bestaande tekeningen een beetje te verschuiven of te draaien.", "Pixel distance is sensitive to shifting and rotation. Networks with filters are more robust to that, and with data augmentation you make extra examples by shifting or rotating existing drawings a little."]
    },
    {
      kop: ["Van twee naar tien cijfers", "From two to ten digits"],
      tekst: ["Ons model kent alleen 0 en 1. Met dezelfde manier kun je alle tien cijfers leren: geef voorbeelden van elk cijfer, en zoek bij een nieuwe tekening het voorbeeld dat er het meest op lijkt. Een bekende verzameling heeft 70.000 met de hand geschreven cijfers, van duizenden verschillende mensen. Zoeken tussen zoveel voorbeelden kost wel tijd, en daarom gebruikt men daar liever een netwerk voor.", "Our model only knows 0 and 1. With the same method you can learn all ten digits: give examples of each digit, and for a new drawing find the example that resembles it most. A well-known collection has 70,000 handwritten digits, from thousands of different people. Searching through so many examples does take time, so people prefer to use a network for that."],
      bouwer: ["Die tekeningen zijn 28 bij 28 vakjes: 784 getallen. Elk vakje is niet alleen aan of uit, maar een grijswaarde van 0 tot 255. De afstand tel je dan als het verschil per vakje, bij elkaar opgeteld.", "Those drawings are 28 by 28 squares: 784 numbers. Every square is not just on or off, but a grey value from 0 to 255. You then count the distance as the difference per square, added up."],
      maker: ["Op deze verzameling (MNIST) haalt het naaste-buurmodel ongeveer 97 procent goed. Een netwerk met filters haalt meer dan 99,5 procent, en is bij het voorspellen veel sneller, omdat het niet alle 60.000 oefentekeningen hoeft langs te lopen.", "On this collection (MNIST) the nearest-neighbour model gets about 97 per cent right. A network with filters gets more than 99.5 per cent, and is much faster when predicting, because it does not have to go through all 60,000 practice drawings."]
    },
    {
      kop: ["Een voorbeeld: cheques en postcodes", "An example: cheques and postcodes"],
      tekst: ["Cijfers lezen was een van de eerste dingen die AI echt goed kon. In de jaren negentig las een netwerk bij banken in Amerika de bedragen op cheques. Sorteermachines van de post lezen met de hand geschreven postcodes. Zo hoeft niemand meer elke envelop zelf te lezen. Alleen de paar die te slordig geschreven zijn, gaan nog naar een mens. Dat is een mooi voorbeeld van samenwerken: de machine doet het saaie werk, de mens de twijfelgevallen.", "Reading digits was one of the first things AI could really do well. In the 1990s a network at banks in America read the amounts on cheques. Postal sorting machines read handwritten postcodes. That way nobody has to read every envelope themselves anymore. Only the few that are too sloppily written still go to a person. That is a fine example of working together: the machine does the dull work, the person the doubtful cases."],
      bouwer: ["Het netwerk voor cheques kwam van Yann LeCun en zijn team. Eind jaren negentig las het een flink deel van alle cheques in Amerika. Twijfelde het, dan ging de cheque alsnog naar een mens.", "The network for cheques came from Yann LeCun and his team. In the late 1990s it read a large share of all cheques in America. If it was in doubt, the cheque still went to a person."],
      maker: ["Dat netwerk heette LeNet en gebruikte al filters die over het plaatje schuiven, zoals moderne beeldnetwerken. Het systeem gaf bij elk cijfer ook een zekerheid; onder een grens werd het antwoord niet vertrouwd.", "That network was called LeNet and already used filters that slide over the picture, like modern image networks. The system also gave a certainty for each digit; below a limit the answer was not trusted."]
    },
    {
      kop: ["Een tekening die geen cijfer is", "A drawing that is not a digit"],
      tekst: ["Teken je een huisje, dan zegt ons model toch 0 of 1. Het kent alleen die twee, en kiest het voorbeeld dat er het minst ver vanaf ligt, ook als dat nog steeds ver weg is. Het kan niet zeggen: dit ken ik niet. Dat moet je het apart leren. Een simpele oplossing is een grens: verschillen er meer dan tien vakjes met het beste voorbeeld, zeg dan ‘weet ik niet’. Dat antwoord is vaak nuttiger dan een gok.", "Draw a little house, and our model still says 0 or 1. It only knows those two, and picks the example that is least far away, even if that is still far off. It cannot say: I do not know this. You have to teach it that separately. A simple solution is a limit: if more than ten squares differ from the best example, say ‘I do not know’. That answer is often more useful than a guess."],
      bouwer: ["Een eenvoudige oplossing: stel een grens in. Verschilt de nieuwe tekening op meer dan bijvoorbeeld 8 vakjes van elk voorbeeld, dan zegt het model: weet ik niet. Zo voorkom je zekere antwoorden op onzin.", "A simple solution: set a limit. If the new drawing differs from every example on more than, say, 8 squares, the model says: I do not know. That way you avoid confident answers to nonsense."],
      maker: ["Herkennen dat iets buiten de trainingsdata valt heet detectie van onbekende invoer. Bij naaste buren is de afstand zelf een bruikbaar signaal. Netwerken geven vaak hoge zekerheid op onzin, dus daar zijn aparte trucs voor nodig.", "Recognising that something falls outside the training data is called detecting unknown input. With nearest neighbours the distance itself is a useful signal. Networks often give high certainty on nonsense, so they need separate tricks."]
    }
  ],
  proef: {
    w: "cijferstart",
    kop: ["Proefje: leer twee cijfers", "Try it: learn two digits"],
    tekst: ["Jij en het model krijgen dezelfde opdracht: is dit een 0 of een 1?", "You and the model get the same task: is this a 0 or a 1?"],
    opdracht: ["Voorspel, train en vergelijk de score op dezelfde twee aparte toetskaarten.", "Predict, train and compare scores on the same two held-out test cards."]
  },
  vragen: [
    {
      q: ["Welke tekeningen gebruik je om eerlijk te toetsen?", "Which drawings make for a fair test?"],
      opts: [
        ["Nieuwe tekeningen die het model nog niet zag", "New drawings the model has not seen"],
        ["Dezelfde tekeningen als bij het trainen", "The same drawings used for training"],
        ["Alleen tekeningen die het model al goed had", "Only drawings it already got right"],
        ["Nieuwe tekeningen, maar zonder de twijfelgevallen", "New drawings, but with uncertain cases removed"]
      ],
      a: 0,
      why: ["Je wilt weten of het ook andere tekeningen herkent.", "You want to know whether it recognises different drawings too."]
    },
    {
      q: ["Verandert een vraag aan een al getrainde chatbot meteen het model?", "Does a question immediately change a trained chatbot?"],
      opts: [
        ["Nee, het model maakt er alleen een antwoord op", "No, the model only produces an answer to it"],
        ["Ja, elke vraag traint het model meteen een beetje bij", "Yes, every question trains the model a little straight away"],
        ["Ja, maar alleen als je dezelfde vraag twee keer stelt", "Yes, but only if you ask the same question twice"],
        ["Ja, zodra de chatbot om feedback vraagt", "Yes, as soon as the chatbot asks for feedback"]
      ],
      a: 0,
      why: ["Een model gebruiken is wat anders dan trainen. Een dienst kan invoer later wel bewaren of gebruiken. Deel daarom geen privégegevens.", "Using a model is not training. A service may store or use the input later. Do not share private information."]
    },
    {
      q: ["Een model heeft twee toetskaarten goed. Wat weet je nu?", "A model got two test cards right. What do you know now?"],
      opts: [
        ["Deze twee zijn goed. Met meer verschillende voorbeelden weet je meer.", "These two are right. More varied examples tell you more."],
        ["Het kent voortaan alle cijfers", "It now knows all digits"],
        ["Je hoeft de voorspelling nooit meer te controleren", "You never need to check its predictions again"],
        ["Je weet nu dat het model ook werkt bij andere handschriften", "You now know it also works with other handwriting styles"]
      ],
      a: 0,
      why: ["Een kleine toets zegt alleen iets over de voorbeelden die je toetste.", "A small test tells you only about the examples you tested."]
    }
  ],
  kern: [
    ["Een computer ziet een tekening als lichte en donkere vakjes.", "A computer sees a drawing as light and dark squares."],
    ["Het model kiest het opgeslagen voorbeeld dat het meest op de nieuwe tekening lijkt.", "The model picks the stored example that looks most like the new drawing."],
    ["Pas met nieuwe tekeningen die het model niet kende, zie je hoe goed het werkt.", "Only with new drawings the model has not seen do you find out how well it works."]
  ]
});
