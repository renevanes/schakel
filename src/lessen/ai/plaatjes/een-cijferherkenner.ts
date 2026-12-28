import { les } from '../../les.ts';

export default les({
  slug: "ai-een-cijferherkenner",
  titel: ["Een cijferherkenner", "A digit recogniser"],
  doel: ["Gebruik alles wat je weet in één echt netwerk dat getekende cijfers herkent.", "Use everything you know in one real network that recognises drawn digits."],
  leer: ["Een netwerk met 25 ingangen, 12 verborgen neuronen en 10 uitgangen leert cijfers door te oefenen en terug te rekenen.", "A network with 25 inputs, 12 hidden neurons and 10 outputs learns digits by practising and calculating back."],
  kaarten: [
    {
      kop: ["Van tekening naar getallen", "From drawing to numbers"],
      tekst: ["Een tekening van 5 bij 5 puntjes zijn 25 getallen: 1 voor aan, 0 voor uit. Die gaan het netwerk in. Er komen 10 getallen uit, één per cijfer van 0 tot en met 9. Het grootste getal wint: dat cijfer denkt het netwerk te zien. Voor het netwerk is het geen plaatje meer: dat twee puntjes naast elkaar liggen, moet het zelf ontdekken. Teken je een 7 één vakje opgeschoven, dan zijn het heel andere getallen, ook al zie jij gewoon weer een 7.", "A drawing of 5 by 5 dots is 25 numbers: 1 for on, 0 for off. They go into the network. Out come 10 numbers, one per digit from 0 to 9. The biggest number wins: that is the digit the network thinks it sees. To the network it is no longer a picture: that two dots lie side by side it has to discover itself. If you draw a 7 one square over, the numbers are quite different, even though you simply see a 7 again."],
      bouwer: ["De 25 getallen gaan de invoerlaag in, en de uitvoerlaag heeft 10 neuronen: één per cijfer. Elk pixel heeft een vaste plek in de rij. Het pixel op rij 2, kolom 3 is bijvoorbeeld altijd getal 8. Schuift een 7 één vakje op, dan staan de enen dus op andere plekken in de rij.", "The 25 numbers go into the input layer, and the output layer has 10 neurons: one per digit. Each pixel has a fixed place in the row. The pixel in row 2, column 3, for example, is always number 8. If a 7 moves over one box, the ones are in different places in the row."],
      maker: ["Het netwerk is 25 → 12 → 10 met sigmoïde neuronen. Dat zijn 25 × 12 + 12 + 12 × 10 + 10 = 442 parameters. Zo’n uitgang per soort heet one-hot: het doel voor een 3 is (0,0,0,1,0,0,0,0,0,0).", "The network is 25 → 12 → 10 with sigmoid neurons. That is 25 × 12 + 12 + 12 × 10 + 10 = 442 parameters. Such an output per kind is called one-hot: the target for a 3 is (0,0,0,1,0,0,0,0,0,0)."]
    },
    {
      kop: ["Oefenen met rommelige voorbeelden", "Practising with messy examples"],
      tekst: ["Het netwerk oefent op vijftig voorbeelden: elk cijfer netjes, en vier keer met een puntje verkeerd. Zo leert het dat een 3 met een vlekje nog steeds een 3 is. Elke ronde rekent het terug hoe elk gewicht een beetje beter kan, vierhonderd rondes lang. In het begin raadt het en heeft het er ongeveer één op de tien goed. Na honderd rondes gaat het al hard, en aan het eind valt er bijna niets meer te verbeteren.", "The network practises on fifty examples: each digit neatly, and four times with one dot wrong. That way it learns that a 3 with a smudge is still a 3. Each round it calculates back how each weight can be a bit better, for four hundred rounds. At first it guesses and gets about one in ten right. After a hundred rounds it is improving fast, and at the end there is hardly anything left to improve."],
      bouwer: ["De vijftig voorbeelden zijn de trainingsdata, en de rondes heten epochs. Vierhonderd rondes van vijftig voorbeelden zijn 20 000 kleine lesjes. Na elke ronde meet het netwerk hoe ver het ernaast zat, het verlies (loss). Terugrekenen (backpropagation) wijst dan aan welke gewichten moeten schuiven.", "The fifty examples are the training data, and the rounds are called epochs. Four hundred rounds of fifty examples are 20,000 small lessons. After each round the network measures how far off it was, the loss. Backpropagation then points out which weights must shift."],
      maker: ["Elke ronde: vooruit rekenen, kwadratische fout L = ½ Σ (y − t)², gradiënten met terugrekenen, en w ← w − η · ∂L/∂w met leertempo η = 1,5. Dit is precies wat je in Terugrekenen met de hand deed, alleen 442 keer tegelijk.", "Each round: forward pass, squared error L = ½ Σ (y − t)², gradients with backpropagation, and w ← w − η · ∂L/∂w with learning rate η = 1.5. This is exactly what you did by hand in Working backwards, only 442 times at once."]
    },
    {
      kop: ["Bijleren van jouw tekening", "Learning more from your drawing"],
      tekst: ["Teken jij een 7 heel anders, dan kan het netwerk zich vergissen. Geef het dan je tekening met het goede antwoord en laat het nog even oefenen, samen met de oude voorbeelden. Zo leren echte apps ook bij van nieuwe voorbeelden. Eén voorbeeld telt maar een beetje mee. Teken je jouw 7 een paar keer, steeds net anders, dan leert het je handschrift in plaats van dat ene plaatje.", "If you draw a 7 very differently, the network may get it wrong. Then give it your drawing with the right answer and let it practise a little more, together with the old examples. Real apps learn more from new examples this way too. One example only counts a little. Draw your 7 a few times, slightly differently each time, and it learns your handwriting instead of that one picture."],
      bouwer: ["Een getraind model nog wat verder trainen heet fijnafstemmen (fine-tuning). De oude voorbeelden doen mee om een bekende reden: oefent het netwerk alleen op jouw 7, dan schuiven de gewichten zo ver dat het de andere cijfers verleert. Dat heet catastrofaal vergeten.", "Training a trained model a little further is called fine-tuning. The old examples take part for a well-known reason: if the network practises only on your 7, the weights shift so far that it unlearns the other digits. That is called catastrophic forgetting."],
      maker: ["Alleen op het nieuwe voorbeeld doortrainen laat het netwerk oude dingen vergeten (catastrofaal vergeten). Daarom meng je oude en nieuwe voorbeelden. Bijtrainen van een getraind model heet fijnafstemmen (fine-tuning).", "Training only on the new example makes the network forget old things (catastrophic forgetting). That is why you mix old and new examples. Further training of a trained model is called fine-tuning."]
    },
    {
      kop: ["Van tien getallen naar een antwoord", "From ten numbers to an answer"],
      tekst: ["Uit het netwerk komen tien getallen, bijvoorbeeld 0,1 voor de 0, 0,8 voor de 3 en 0,3 voor de 8. Het grootste getal is 0,8, dus het netwerk zegt: 3. Maar de 8 kreeg ook 0,3: het netwerk twijfelde een beetje, want een 3 en een 8 lijken op elkaar. Deel je elk getal door het totaal, dan krijg je een kans per cijfer. Zo weet je niet alleen wat het denkt, maar ook hoe zeker.", "Ten numbers come out of the network, for example 0.1 for the 0, 0.8 for the 3 and 0.3 for the 8. The biggest number is 0.8, so the network says: 3. But the 8 also got 0.3: the network doubted a little, because a 3 and an 8 look alike. Divide each number by the total, and you get a chance per digit. That way you know not only what it thinks, but also how sure it is."],
      bouwer: ["Elke uitgang hoort bij één klasse. De klasse met de hoogste uitgang is de voorspelling. Door te normaliseren worden de uitgangen kansen. Een tweede hoge uitgang laat zien met welk cijfer het netwerk het verwart.", "Each output belongs to one class. The class with the highest output is the prediction. By normalising, the outputs become chances. A second high output shows which digit the network confuses it with."],
      maker: ["Bij classificatie gebruikt men softmax op de laatste laag en de kruisentropie als foutmaat: −log(p van het goede cijfer). Een verwarringsmatrix telt per echt cijfer hoe vaak elk ander cijfer gekozen werd.", "For classification people use softmax on the last layer and cross-entropy as the error measure: −log(p of the right digit). A confusion matrix counts, for each real digit, how often each other digit was chosen."]
    },
    {
      kop: ["Echte cijferherkenning", "Real digit recognition"],
      tekst: ["Postsorteermachines lezen al sinds de jaren negentig handgeschreven postcodes met een netwerk. Die oefenden op tienduizenden cijfers van 28 bij 28 puntjes, met grijstinten. Ze hadden meer lagen dan het onze, en filters die over het plaatje schuiven. Zo’n netwerk heeft meer dan 99 van de 100 cijfers goed: vaak beter dan een haastige mens. De rest gaat langs een mens.", "Mail sorting machines have read handwritten postcodes with a network since the nineties. They practised on tens of thousands of digits of 28 by 28 dots, with shades of grey. They had more layers than ours, and filters that slide over the picture. Such a network gets more than 99 out of 100 digits right: often better than a hurried person. The rest goes past a person."],
      bouwer: ["De bekende verzameling MNIST heeft 60.000 oefencijfers en 10.000 toetscijfers van 28 × 28 pixels. Een convolutienetwerk haalt daar meer dan 99 procent. Ons netwerk van 25 ingangen is een klein broertje.", "The well-known collection MNIST has 60,000 practice digits and 10,000 test digits of 28 × 28 pixels. A convolutional network scores more than 99 percent on it. Our network of 25 inputs is a little brother."],
      maker: ["LeNet-5 (1998) haalde 99,05 procent op MNIST met twee convolutielagen. Moderne netwerken halen 99,8 procent; de laatste fouten zijn cijfers die ook mensen niet zeker kunnen lezen.", "LeNet-5 (1998) reached 99.05 percent on MNIST with two convolution layers. Modern networks reach 99.8 percent; the last mistakes are digits that people cannot read for sure either."]
    },
    {
      kop: ["Welke cijfers verwarren?", "Which digits get confused?"],
      tekst: ["Een score als 90 procent goed zegt niet welke fouten het netwerk maakt. Daarom maken makers een tabel: welk cijfer het was, en welk cijfer het netwerk zei. Vaak zie je dan dat het vooral een 3 voor een 8 houdt, of een 1 voor een 7. Dan weet je precies welke voorbeelden je moet toevoegen. Soms is de fout ook heel begrijpelijk: kijk je zelf naar zo’n vergiste 7, dan twijfel jij ook. Dan valt er weinig te leren.", "A score like 90 per cent right does not say which mistakes the network makes. That is why makers make a table: which digit it was, and which digit the network said. Often you then see that it mostly takes a 3 for an 8, or a 1 for a 7. Then you know exactly which examples to add. Sometimes the mistake is quite understandable too: if you look at such a misread 7 yourself, you also hesitate. Then there is little to learn."],
      bouwer: ["Zo’n tabel heet een verwarringstabel. Op de schuine lijn staan de goede antwoorden. Elk getal ernaast is een soort fout. Een paar grote getallen buiten de lijn zeggen meer dan het totaal.", "Such a table is called a confusion matrix. On the diagonal are the right answers. Every number next to it is a kind of mistake. A few big numbers off the diagonal say more than the total."],
      maker: ["Uit de verwarringstabel reken je per klasse precisie en recall uit. Bij ongelijke klassen, zoals veel enen en weinig vieren, kan de totale nauwkeurigheid hoog zijn terwijl één klasse bijna altijd mis gaat.", "From the confusion matrix you calculate precision and recall per class. With unequal classes, such as many ones and few fours, the total accuracy can be high while one class almost always goes wrong."]
    },
    {
      kop: ["Waarom de oude voorbeelden meedoen", "Why the old examples join in"],
      tekst: ["Laat je het netwerk alleen oefenen op jouw nieuwe 7, dan wordt het heel goed in die ene 7. Maar het schuift zijn gewichten zo ver, dat het andere cijfers juist slechter herkent. Het vergeet wat het kon. Daarom oefent het steeds met jouw tekening én de oude voorbeelden door elkaar. Dat vergeten is een bekend probleem bij alle netwerken, ook bij de grote. Jij leert een nieuwe taal erbij; een netwerk schrijft er zo een oude mee over.", "If you let the network practise only on your new 7, it becomes very good at that one 7. But it shifts its weights so far that it recognises other digits worse. It forgets what it could do. That is why it always practises with your drawing and the old examples mixed together. That forgetting is a known problem with all networks, the big ones too. You learn a new language on top; a network easily overwrites an old one with it."],
      bouwer: ["Dit vergeten is een bekend probleem bij bijleren. Makers houden daarom een stapel oude voorbeelden bij en mengen die door elk nieuw stukje oefenstof.", "This forgetting is a well-known problem with extra training. That is why makers keep a pile of old examples and mix them into every new piece of practice material."],
      maker: ["Het heet catastrofaal vergeten. Oplossingen zijn herhalen van oude data (replay), een kleine leersnelheid, of maar een klein deel van de gewichten bijstellen. Grote taalmodellen worden zo bijgetraind zonder hun algemene kennis te verliezen.", "It is called catastrophic forgetting. Solutions are replaying old data, a small learning rate, or adjusting only a small part of the weights. Big language models are fine-tuned like that without losing their general knowledge."]
    }
  ],
  proef: {
    w: "cijfers",
    kop: ["Proefje: teken een cijfer", "Try it: draw a digit"],
    tekst: ["Het netwerk oefent eerst even. Tik puntjes aan of uit en kijk wat het denkt. Raadt het fout? Kies het goede cijfer en druk op Leer bij.", "The network practises for a moment first. Tap dots on or off and see what it thinks. Does it guess wrong? Pick the right digit and press Learn more."],
    opdracht: ["Leer het netwerk jouw eigen tekening van een cijfer.", "Teach the network your own drawing of a digit."]
  },
  vragen: [
    {
      q: ["Hoeveel getallen komen er uit het netwerk?", "How many numbers come out of the network?"],
      opts: [
        ["10, één per cijfer", "10, one per digit"],
        ["1, het cijfer zelf", "1, the digit itself"],
        ["25, één per puntje", "25, one per dot"],
        ["2, één voor ja en één voor nee", "2, one for yes and one for no"]
      ],
      a: 0,
      why: ["Het grootste van de tien wint.", "The biggest of the ten wins."]
    },
    {
      q: ["Waarom oefent het ook met cijfers met een puntje verkeerd?", "Why does it also practise with digits with a dot wrong?"],
      opts: [
        ["Zodat het rommelige tekeningen ook herkent", "So it also recognises messy drawings"],
        ["Om sneller klaar te zijn", "To be finished faster"],
        ["Omdat het de nette vergeten is", "Because it forgot the neat ones"],
        ["Om de positie van het verkeerde puntje in het cijfer te onthouden", "To memorise where the misplaced dot is in the digit"]
      ],
      a: 0,
      why: ["Echte tekeningen zijn nooit precies hetzelfde.", "Real drawings are never exactly the same."]
    },
    {
      q: ["Waarom oefent het bij Leer bij ook met de oude voorbeelden?", "Why does it also practise with the old examples in Learn more?"],
      opts: [
        ["Anders vergeet het wat het al kon", "Otherwise it forgets what it could already do"],
        ["Om de tekening te verbeteren", "To improve the drawing"],
        ["Dat hoeft eigenlijk niet", "That is not really needed"],
        ["Omdat nieuwe voorbeelden pas tellen nadat de oude zijn gewist", "Because new examples only count after the old ones are erased"]
      ],
      a: 0,
      why: ["Alleen het nieuwe oefenen duwt de gewichten weg van het oude.", "Practising only the new pushes the weights away from the old."]
    }
  ],
  kern: [
    ["Een tekening van 5 bij 5 puntjes zijn 25 getallen die het netwerk in gaan.", "A drawing of 5 by 5 dots is 25 numbers that go into the network."],
    ["Het netwerk geeft tien getallen; het grootste wijst het cijfer aan.", "The network gives ten numbers; the largest points to the digit."],
    ["Oefenen met rommelige voorbeelden maakt het netwerk sterker tegen vlekjes.", "Training with messy examples makes the network more robust to smudges."]
  ]
});
