import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-licht-meer-begrippen-dan-neuronen",
  titel: ["Meer begrippen dan neuronen", "More concepts than neurons"],
  doel: ["Ontdek waarom één neuron in een groot model vaak bij heel verschillende dingen tegelijk aangaat.", "Discover why one neuron in a large model often switches on for very different things at once."],
  leer: ["Een model moet veel meer begrippen kwijt dan het neuronen heeft. Daarom deelt het neuronen: een begrip is een mengsel van veel neuronen, en één neuron doet mee aan veel begrippen. Dat maakt losse neuronen moeilijk te lezen.", "A model has to store many more concepts than it has neurons. So it shares neurons: a concept is a mixture of many neurons, and one neuron takes part in many concepts. That makes single neurons hard to read."],
  kaarten: [
    {
      kop: ["Een neuron met tien banen", "A neuron with ten jobs"],
      tekst: ["Als je in een plaatjesherkenner naar één neuron kijkt, vind je soms een mooi neuron dat alleen bij hondenkoppen aangaat. Maar in een taalmodel gaat een neuron vaak aan bij een rare mix: Koreaanse tekst, citaten uit de Bijbel en programmacode tegelijk. Zo’n neuron vertelt je weinig over wat het model denkt. Je moet dus naar groepjes kijken, niet naar losse neuronen.", "If you look at one neuron in a picture recogniser, you sometimes find a nice neuron that only switches on for dog heads. But in a language model a neuron often switches on for a strange mix: Korean text, quotes from the Bible and program code at once. Such a neuron tells you little about what the model is thinking. So you have to look at groups, not at single neurons."],
      bouwer: ["Onderzoekers noemen zo’n neuron veelzijdig (polysemantic). Een neuron dat bij één ding hoort, heet eenduidig (monosemantic).", "Researchers call such a neuron polysemantic. A neuron that belongs to one thing is called monosemantic."],
      maker: ["Als je de activatie van een neuron over miljoenen stukjes tekst bekijkt en de hoogste uitschieters sorteert, vind je bij veelzijdige neuronen meerdere groepen die niets met elkaar te maken hebben. Hoe groter het model, hoe vaker dat zo is.", "If you look at a neuron’s activation over millions of pieces of text and sort the highest peaks, you find for polysemantic neurons several groups that have nothing to do with each other. The larger the model, the more often that is the case."]
    },
    {
      kop: ["Te weinig plek", "Too little room"],
      tekst: ["Waarom deelt een model zijn neuronen? Omdat het meer wil weten dan het neuronen heeft. Een laag met een paar duizend neuronen moet miljoenen dingen kunnen herkennen: namen, talen, onderwerpen, stijlen, grammatica. Als elk begrip een eigen neuron zou krijgen, was het model na een paar duizend begrippen vol. Het doet wat jij met een te kleine kast doet: meer spullen per plank.", "Why does a model share its neurons? Because it wants to know more than it has neurons for. A layer with a few thousand neurons must be able to recognise millions of things: names, languages, topics, styles, grammar. If every concept got its own neuron, the model would be full after a few thousand concepts. It does what you do with a cupboard that is too small: more things per shelf."],
      bouwer: ["De oplossing van het model: een begrip is geen enkel neuron, maar een richting, een bepaald mengsel van veel neuronen tegelijk.", "The model’s solution: a concept is not a single neuron, but a direction, a particular mixture of many neurons at once."],
      maker: ["In een ruimte met n getallen passen maar n richtingen die precies loodrecht op elkaar staan. Maar richtingen die bijna loodrecht staan, passen er exponentieel veel meer in. Bij 4096 getallen kun je miljoenen richtingen kiezen die elkaar nauwelijks storen.", "In a space with n numbers only n directions fit that are exactly at right angles to each other. But directions that are almost at right angles fit in exponentially more. With 4096 numbers you can choose millions of directions that hardly disturb each other."]
    },
    {
      kop: ["Opeenstapelen werkt door zeldzaamheid", "Stacking works through rarity"],
      tekst: ["Dit trucje heet superpositie: begrippen liggen over elkaar heen. Het werkt omdat de meeste begrippen zelden tegelijk voorkomen. In een tekst over voetbal komt bijna nooit ook scheikunde en Japanse grammatica voor. Dus als het model die begrippen een klein beetje laat overlappen, gaat het bijna nooit mis. Zo delen avondploeg en ochtendploeg ook dezelfde kleedkamer.", "This trick is called superposition: concepts lie on top of each other. It works because most concepts rarely occur at the same time. In a text about football there is hardly ever also chemistry and Japanese grammar. So if the model lets those concepts overlap a little, it almost never goes wrong. That is also how the evening shift and the morning shift share a changing room."],
      bouwer: ["Een klein beetje storing is de prijs. Het model betaalt die liever dan begrippen helemaal weg te laten. Voor wie het model wil begrijpen is het wel lastig: één neuron hoort dan niet bij één begrip, maar doet mee aan tientallen.", "A little interference is the price. The model would rather pay that than leave concepts out altogether. It does make things hard for anyone who wants to understand the model: one neuron then does not belong to one concept, but takes part in dozens."],
      maker: ["In kleine speelgoedmodellen uit 2022 zagen onderzoekers precies wanneer superpositie ontstaat: hoe zeldzamer de kenmerken, hoe meer het model er in dezelfde ruimte propt. Bij vaak voorkomende kenmerken krijgt elk weer een eigen richting.", "In small toy models from 2022 researchers saw exactly when superposition arises: the rarer the features, the more the model crams into the same space. With frequently occurring features each gets its own direction again."]
    },
    {
      kop: ["Waarom dit lastig is", "Why this is tricky"],
      tekst: ["Voor wie wil begrijpen wat een model doet, is superpositie vervelend. Je kunt niet zomaar per neuron een etiket plakken. En als je één neuron uitzet om te kijken wat er gebeurt, raak je meteen tientallen begrippen tegelijk. Het is alsof je in een kamer met fluisterende mensen één stem wilt volgen. Eerst moet je dus de stemmen uit elkaar halen, en dat is precies waar het woordenboek van kenmerken voor is.", "For anyone who wants to understand what a model does, superposition is annoying. You cannot just put a label on each neuron. And if you switch off one neuron to see what happens, you immediately hit dozens of concepts at once. It is like wanting to follow one voice in a room of whispering people. So first you have to separate the voices, and that is exactly what the dictionary of features is for."],
      bouwer: ["Daarom zoeken onderzoekers niet naar neuronen, maar naar de richtingen: de begrippen zelf. Daarvoor is een apart hulpmiddel nodig.", "That is why researchers do not look for neurons, but for the directions: the concepts themselves. That needs a separate tool."],
      maker: ["Het doel heet een kenmerk (feature): een richting in de binnentoestand die bij één begrijpelijk ding hoort. Het lastige is dat het model die richtingen niet netjes klaarzet; je moet ze terugvinden uit de metingen.", "The goal is called a feature: a direction in the inner state that belongs to one understandable thing. The tricky part is that the model does not lay those directions out neatly; you have to recover them from the measurements."]
    },
    {
      kop: ["Hetzelfde in je hersenen?", "The same in your brain?"],
      tekst: ["Ook in hersenen zijn er cellen die bij heel verschillende dingen vuren, en cellen die heel precies op één ding reageren, zoals op een bekend gezicht. Hersenonderzoekers en AI-onderzoekers leren daarom van elkaar. Het verschil: in een model kun je elk getal meten en veranderen, zonder iemand pijn te doen. Dat maakt modellen een prachtig proefdier voor het onderzoek naar denken.", "In brains too there are cells that fire for very different things, and cells that react very precisely to one thing, such as a familiar face. Brain researchers and AI researchers therefore learn from each other. The difference: in a model you can measure and change every number, without hurting anyone. That makes models a wonderful test subject for research into thinking."],
      bouwer: ["Een model kun je duizend keer precies hetzelfde laten doen en elke keer alles meten. Bij een brein kan dat niet.", "You can make a model do exactly the same a thousand times and measure everything each time. With a brain that is not possible."],
      maker: ["Een bekend voorbeeld uit de hersenen is een neuron dat vuurde bij foto’s, tekeningen en de geschreven naam van één beroemdheid. In beeld-tekstmodellen vonden onderzoekers vergelijkbare neuronen die op een begrip reageren, in welke vorm het ook verschijnt.", "A well-known example from the brain is a neuron that fired for photos, drawings and the written name of one celebrity. In image-text models researchers found similar neurons that react to a concept, in whatever form it appears."]
    }
  ],
  proef: {
    w: "ai-binnen-p-neuron",
    kop: ["Neuron of begrip?", "Neuron or concept?"],
    tekst: ["Welke uitspraken passen bij een losse neuron in een groot model, en welke bij een begrip (een richting)?", "Which statements fit a single neuron in a large model, and which a concept (a direction)?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Waarom deelt een model zijn neuronen tussen begrippen?", "Why does a model share its neurons between concepts?"],
      opts: [
        ["Het moet meer begrippen kwijt dan het neuronen heeft", "It must store more concepts than it has neurons"],
        ["Neuronen zijn duur in stroom", "Neurons are expensive in electricity"],
        ["De makers hebben dat zo ingesteld", "The makers set it up that way"],
        ["Elk neuron hoort precies bij één woord uit de woordenlijst van het model", "Every neuron belongs to exactly one word from the model’s word list"]
      ],
      a: 0,
      why: ["Miljoenen begrippen moeten in een paar duizend neuronen passen.", "Millions of concepts must fit into a few thousand neurons."]
    },
    {
      q: ["Waarom gaat superpositie meestal goed?", "Why does superposition usually go well?"],
      opts: [
        ["De meeste begrippen komen zelden tegelijk voor", "Most concepts rarely occur together"],
        ["Het model controleert elk antwoord twee keer", "The model checks every answer twice"],
        ["Elk begrip heeft toch een eigen neuron", "Every concept has its own neuron after all"],
        ["Taal heeft maar een paar honderd begrippen", "Language has only a few hundred concepts"]
      ],
      a: 0,
      why: ["Een beetje overlap stoort nauwelijks als de begrippen zelden samen opduiken.", "A little overlap hardly disturbs if the concepts rarely show up together."]
    },
    {
      q: ["Wat klopt er over een veelzijdig neuron?", "What is true about a polysemantic neuron?"],
      opts: [
        ["Het gaat aan bij dingen die niets met elkaar te maken hebben", "It switches on for things unrelated to each other"],
        ["Als je het uitzet, raak je meerdere begrippen", "If you switch it off, you hit several concepts"],
        ["Het vertelt je precies wat het model denkt", "It tells you exactly what the model thinks"],
        ["Het komt alleen in kleine modellen voor", "It only occurs in small models"]
      ],
      a: [0, 1],
      why: ["Het doet mee aan veel begrippen, dus het is moeilijk te lezen en te veranderen.", "It takes part in many concepts, so it is hard to read and to change."],
      kind: "multiple"
    }
  ],
  kern: [
    ["In een groot model doet één neuron mee aan veel begrippen.", "In a large model one neuron takes part in many concepts."],
    ["Een begrip is een richting: een mengsel van veel neuronen.", "A concept is a direction: a mixture of many neurons."],
    ["Superpositie werkt omdat de meeste begrippen zelden samen voorkomen.", "Superposition works because most concepts rarely occur together."]
  ]
});
