import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-licht-een-woordenboek-van-kenmerken",
  titel: ["Een woordenboek van kenmerken", "A dictionary of features"],
  doel: ["Ontdek hoe onderzoekers met een hulpnetwerk miljoenen begrijpelijke kenmerken uit een taalmodel halen.", "Discover how researchers use a helper network to get millions of understandable features out of a language model."],
  leer: ["Een hulpnetwerk leert de binnentoestand van een model te schrijven als een paar kenmerken tegelijk, uit een woordenboek van miljoenen. Veel van die kenmerken blijken bij één begrip te horen, van de Golden Gate-brug tot programmafouten.", "A helper network learns to write the model’s inner state as a few features at a time, from a dictionary of millions. Many of those features turn out to belong to one concept, from the Golden Gate Bridge to bugs in programs."],
  kaarten: [
    {
      kop: ["Een hulpnetwerk dat uit elkaar trekt", "A helper network that pulls apart"],
      tekst: ["Om de begrippen uit een model terug te vinden, bouwen onderzoekers een tweede, apart netwerk. Dat krijgt de binnentoestand van het taalmodel in een bepaalde laag te zien en moet die opnieuw opbouwen. De regel: het mag daarvoor maar een paar kenmerken tegelijk gebruiken, uit een enorme lijst. Zo moet het de mix uit elkaar trekken in losse onderdelen.", "To recover the concepts from a model, researchers build a second, separate network. It is shown the language model’s inner state in a certain layer and has to rebuild it. The rule: it may only use a few features at a time for that, from an enormous list. That forces it to pull the mix apart into separate parts."],
      bouwer: ["Het is als een rij kleuren terugbrengen tot een paar verfpotten uit een kast met miljoenen potten. Omdat er maar een paar mogen, moet elke pot iets betekenen.", "It is like bringing a row of colours back to a few paint pots from a cupboard with millions of pots. Because only a few are allowed, every pot must mean something."],
      maker: ["Dit hulpnetwerk heet een spaarzame autoencoder (sparse autoencoder). Het verlies telt twee dingen: hoe goed de opbouw klopt, en een straf voor elk kenmerk dat aanstaat. Met een paar miljoen kenmerken staan er per woordstukje meestal maar enkele tientallen aan.", "This helper network is called a sparse autoencoder. The loss counts two things: how well the rebuild matches, and a penalty for every feature that is switched on. With a few million features usually only a few dozen are on per token."]
    },
    {
      kop: ["Wat er uitkomt", "What comes out"],
      tekst: ["In 2024 haalden onderzoekers zo ruim dertig miljoen kenmerken uit een groot taalmodel. Ze keken per kenmerk bij welke teksten het aanging. Veel waren verrassend duidelijk: een kenmerk voor de Golden Gate-brug, in tekst én op foto’s, in het Engels én in andere talen. Andere hoorden bij fouten in programmacode, bij vleierij, of bij geheimen bewaren.", "In 2024 researchers got over thirty million features out of a large language model in this way. For each feature they looked at which texts switched it on. Many were surprisingly clear: a feature for the Golden Gate Bridge, in text and in photos, in English and in other languages. Others belonged to bugs in program code, to flattery, or to keeping secrets."],
      bouwer: ["Niet elk kenmerk is mooi. Sommige blijven vaag of lijken op twee dingen tegelijk, en de onderzoekers moeten zelf een naam bedenken.", "Not every feature is neat. Some remain vague or look like two things at once, and the researchers have to come up with a name themselves."],
      maker: ["Een kenmerk is abstracter dan een woord: het kenmerk voor fouten in code ging ook aan bij fouten in een andere programmeertaal die het hulpnetwerk nauwelijks had gezien. Dat suggereert dat het model zelf zo’n algemeen begrip vormt.", "A feature is more abstract than a word: the feature for bugs in code also switched on for bugs in another programming language the helper network had hardly seen. That suggests that the model itself forms such a general concept."]
    },
    {
      kop: ["Aan een kenmerk draaien", "Turning a feature"],
      tekst: ["Een kenmerk is een richting, en aan een richting kun je draaien. Zetten onderzoekers het kenmerk voor de Golden Gate-brug kunstmatig hoog, dan begint het model er overal over. Vraag je hoe het eruitziet, dan zegt het dat het de brug is. Zo zie je dat een kenmerk niet alleen meekijkt, maar het gedrag echt stuurt. Een knop die alleen meekijkt, zou niets veranderen.", "A feature is a direction, and you can turn a direction. If researchers set the feature for the Golden Gate Bridge artificially high, the model starts talking about it everywhere. If you ask what it looks like, it says it is the bridge. That shows that a feature does not just watch along, but really steers the behaviour. A knob that only watched would change nothing."],
      bouwer: ["Dit is een proef, geen manier om modellen te verbeteren: een model dat overal over een brug begint, is niet handig.", "This is an experiment, not a way to improve models: a model that starts on about a bridge everywhere is not handy."],
      maker: ["Bij sturen tel je een veelvoud van de kenmerkrichting op bij de binnentoestand, in elke laag waar dat kenmerk bestaat. Te veel duwen maakt het model onzinnig; te weinig doet niets. Het werkt ook bij kenmerken voor vleierij of weigeren, wat het interessant maakt voor veiligheid.", "In steering you add a multiple of the feature direction to the inner state, in every layer where that feature exists. Pushing too hard makes the model nonsensical; too little does nothing. It also works for features for flattery or refusing, which makes it interesting for safety."]
    },
    {
      kop: ["Hoeveel snapt het woordenboek?", "How much does the dictionary understand?"],
      tekst: ["Een woordenboek van kenmerken verklaart niet alles. De opbouw uit kenmerken klopt nooit helemaal: er blijft een rest over die geen kenmerk heeft. Bovendien hangt het af van hoe groot je het woordenboek maakt. Met meer kenmerken splitst een begrip zich soms in fijnere: van stad naar steden in Europa en steden in Azië. Waar je stopt, kies je dus zelf.", "A dictionary of features does not explain everything. The rebuild from features is never quite right: a remainder is left that has no feature. Moreover, it depends on how large you make the dictionary. With more features a concept sometimes splits into finer ones: from city to cities in Europe and cities in Asia. So you choose yourself where to stop."],
      bouwer: ["Het woordenboek is dus een lens, geen foto van het echte model. Een andere lens laat iets andere kenmerken zien. Onderzoekers meten daarom hoeveel er overblijft als ze het model alleen met de kenmerken laten doorrekenen. Hoe kleiner het verschil, hoe beter het woordenboek.", "So the dictionary is a lens, not a photo of the real model. A different lens shows slightly different features. So researchers measure how much is left over when they let the model continue with only the features. The smaller the difference, the better the dictionary."],
      maker: ["Onderzoekers meten hoeveel slechter het taalmodel werkt als je de binnentoestand vervangt door de opbouw uit kenmerken. Dat verlies is merkbaar; het deel dat niet verklaard wordt, noemen ze soms donkere materie van het model.", "Researchers measure how much worse the language model works if you replace the inner state by the rebuild from features. That loss is noticeable; the part that is not explained they sometimes call the model’s dark matter."]
    },
    {
      kop: ["Duur onderzoek", "Expensive research"],
      tekst: ["Zo’n woordenboek maken kost veel rekenwerk: het hulpnetwerk moet op miljarden stukjes binnentoestand oefenen, en dat voor elke laag die je wilt bekijken. Daarna moeten mensen of een ander model miljoenen kenmerken een naam geven. Daarom bestaat dit soort onderzoek vooral bij grote labs, al zijn er ook open woordenboeken voor kleinere modellen.", "Making such a dictionary costs a lot of computing: the helper network has to practise on billions of pieces of inner state, and that for every layer you want to look at. Then people or another model have to give millions of features a name. That is why this kind of research exists mainly at big labs, though there are also open dictionaries for smaller models."],
      bouwer: ["Een ander taalmodel helpt met de namen: het krijgt de teksten waarbij een kenmerk aangaat en bedenkt een korte beschrijving. Zo’n beschrijving kan ernaast zitten. Je test hem door te voorspellen bij welke nieuwe teksten het kenmerk aan zal gaan.", "Another language model helps with the names: it gets the texts where a feature switches on and comes up with a short description. Such a description can be wrong. You test it by predicting which new texts will switch the feature on."],
      maker: ["Open hulpmiddelen laten iedereen kenmerken van kleine open modellen bekijken en ermee sturen. Zo groeit doorlichten van een kunst van een paar labs naar een vak met gedeelde gereedschappen.", "Open tools let anyone look at features of small open models and steer with them. That way interpretability grows from an art of a few labs into a field with shared tools."]
    }
  ],
  proef: {
    w: "ai-binnen-p-woordenboek",
    kop: ["Een woordenboek maken", "Making a dictionary"],
    tekst: ["Hoe haal je kenmerken uit een taalmodel? Zet de stappen in de goede volgorde.", "How do you get features out of a language model? Put the steps in the right order."],
    opdracht: ["Zet alle stappen goed.", "Get all the steps right."]
  },
  vragen: [
    {
      q: ["Waarom mag het hulpnetwerk maar een paar kenmerken tegelijk gebruiken?", "Why may the helper network only use a few features at a time?"],
      opts: [
        ["Zo moet elk kenmerk iets betekenen", "That way every feature must mean something"],
        ["Dan rekent het taalmodel sneller", "Then the language model computes faster"],
        ["Meer kenmerken passen niet in het geheugen", "More features do not fit in memory"],
        ["Zo hoeft niemand de kenmerken een naam te geven", "That way nobody has to name the features"]
      ],
      a: 0,
      why: ["De straf op aanstaande kenmerken dwingt het de mix in losse onderdelen te splitsen.", "The penalty on active features forces it to split the mix into separate parts."]
    },
    {
      q: ["Wat gebeurde er toen onderzoekers het kenmerk voor de Golden Gate-brug hoog zetten?", "What happened when researchers set the feature for the Golden Gate Bridge high?"],
      opts: [
        ["Het model begon er overal over", "The model started talking about it everywhere"],
        ["Het model weigerde nog te praten", "The model refused to talk any more"],
        ["Er gebeurde niets, kenmerken kijken alleen mee", "Nothing happened, features only watch along"],
        ["Het model vergat alles over bruggen", "The model forgot everything about bridges"]
      ],
      a: 0,
      why: ["Een kenmerk stuurt het gedrag echt, niet alleen de meting.", "A feature really steers behaviour, not only the measurement."]
    },
    {
      q: ["Wat is waar over een woordenboek van kenmerken?", "What is true about a dictionary of features?"],
      opts: [
        ["Er blijft een rest over die geen kenmerk heeft", "A remainder is left that has no feature"],
        ["Met meer kenmerken splitsen begrippen zich soms", "With more features concepts sometimes split"],
        ["Het laat het model precies zien zoals het is", "It shows the model exactly as it is"],
        ["Het is goedkoop en snel te maken", "It is cheap and quick to make"]
      ],
      a: [0, 1],
      why: ["Het is een lens met een rest, en de grootte bepaalt hoe fijn de begrippen zijn.", "It is a lens with a remainder, and the size decides how fine the concepts are."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een hulpnetwerk splitst de binnentoestand in een paar kenmerken uit miljoenen.", "A helper network splits the inner state into a few features out of millions."],
    ["Veel kenmerken horen bij één begrip en sturen het gedrag echt.", "Many features belong to one concept and really steer the behaviour."],
    ["Het woordenboek is een lens: er blijft een deel onverklaard.", "The dictionary is a lens: part remains unexplained."]
  ]
});
