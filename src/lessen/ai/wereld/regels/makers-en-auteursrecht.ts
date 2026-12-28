import { les } from '../../../les.ts';

export default les({
  slug: "ai-wereld-makers-en-auteursrecht",
  titel: ["Makers en auteursrecht", "Makers and copyright"],
  doel: ["Ontdek waarom schrijvers, muzikanten en tekenaars boos zijn over AI, en wat de wet en de rechters ervan zeggen.", "Discover why writers, musicians and illustrators are angry about AI, and what the law and the courts say about it."],
  leer: ["Modellen leren van werk van makers, vaak zonder te vragen of te betalen. In Europa mogen makers bezwaar maken, rechters zoeken nog de grens en steeds vaker wordt er betaald voor een licentie.", "Models learn from the work of makers, often without asking or paying. In Europe makers may object, courts are still looking for the line and more and more often a licence is paid for."],
  kaarten: [
    {
      kop: ["Geleerd van andermans werk", "Learned from other people’s work"],
      tekst: ["Een taalmodel leert van miljarden teksten, een beeldmodel van miljarden plaatjes. Veel daarvan is gemaakt door echte mensen: boeken, nieuwsartikelen, foto’s, tekeningen en liedjes. Die makers is meestal niets gevraagd en ze kregen er niets voor. Nu maakt AI werk dat lijkt op het hunne, en soms concurreert het er rechtstreeks mee. Is dat leren, of is het kopiëren? Daar gaat de hele ruzie over.", "A language model learns from billions of texts, an image model from billions of pictures. Much of that was made by real people: books, news articles, photos, drawings and songs. Those makers were usually not asked and got nothing for it. Now AI makes work that resembles theirs, and sometimes competes with it directly. Is that learning, or is it copying? That is what the whole quarrel is about."],
      bouwer: ["Auteursrecht beschermt een gemaakt werk: zonder toestemming mag je het niet kopiëren of verspreiden. De vraag is of leren van een werk ook kopiëren is.", "Copyright protects a created work: without permission you may not copy or spread it. The question is whether learning from a work is also copying."],
      maker: ["Tijdens het trainen worden kopieën gemaakt en verwerkt tot gewichten. Makers zien dat als kopiëren op grote schaal; AI-bedrijven zien het als leren, zoals een mens leert door veel te lezen.", "During training copies are made and processed into weights. Makers see that as copying on a large scale; AI companies see it as learning, the way a person learns by reading a lot."]
    },
    {
      kop: ["Wat de Europese wet zegt", "What European law says"],
      tekst: ["In Europa mag je teksten en beelden die openlijk online staan automatisch doorzoeken en analyseren. Dat heet tekst- en datamining. Maar een maker mag daar bezwaar tegen maken, bijvoorbeeld met een regel op zijn website die zegt: ‘niet gebruiken voor AI’. Wie een model traint, moet zich daaraan houden. In de praktijk is het lastig na te gaan of iedereen dat ook echt doet.", "In Europe you may automatically search and analyse texts and images that are openly online. That is called text and data mining. But a maker may object to it, for example with a line on their website that says: ‘do not use for AI’. Whoever trains a model must respect that. In practice it is hard to check whether everyone really does so."],
      bouwer: ["De AI-verordening verplicht makers van grote modellen om zo’n bezwaar te respecteren en een samenvatting te geven van hun trainingsdata.", "The AI Act obliges makers of large models to respect such an objection and to give a summary of their training data."],
      maker: ["De regel staat in artikel 4 van de Europese auteursrechtrichtlijn uit 2019. Het bezwaar moet machineleesbaar zijn, bijvoorbeeld in robots.txt of in de metadata. Of een bezwaar in gewone woorden in de voorwaarden ook telt, is nog niet zeker.", "The rule is in Article 4 of the European Copyright Directive of 2019. The objection must be machine-readable, for example in robots.txt or in the metadata. Whether an objection in plain words in the terms also counts is not yet certain."]
    },
    {
      kop: ["Rechters zoeken de grens", "Courts look for the line"],
      tekst: ["Overal lopen rechtszaken. De New York Times klaagde OpenAI aan, schrijvers klaagden Anthropic en Meta aan, en fotobureau Getty klaagde de maker van een beeldmodel aan. De uitspraken verschillen. Soms vindt een rechter het trainen toegestaan, maar niet als het werk illegaal gedownload is of als het model stukken letterlijk kan opzeggen. Vaste regels zijn er dus nog niet.", "Lawsuits are under way everywhere. The New York Times sued OpenAI, writers sued Anthropic and Meta, and photo agency Getty sued the maker of an image model. The rulings differ. Sometimes a judge finds the training allowed, but not if the work was downloaded illegally or if the model can recite parts word for word. So there are no fixed rules yet."],
      bouwer: ["In Duitsland oordeelde een rechter in 2025 dat OpenAI liedteksten niet zomaar mocht gebruiken, omdat het model ze letterlijk kon teruggeven.", "In Germany a court ruled in 2025 that OpenAI could not simply use song lyrics, because the model could reproduce them word for word."],
      maker: ["In de Verenigde Staten vond een rechter in 2025 trainen op gekochte boeken eerlijk gebruik (fair use), maar niet het bewaren van miljoenen illegaal gedownloade boeken. Anthropic schikte daarna voor 1,5 miljard dollar, zo’n 3000 dollar per boek.", "In the United States a judge found in 2025 that training on bought books was fair use, but not keeping millions of illegally downloaded books. Anthropic then settled for 1.5 billion dollars, about 3,000 dollars per book."]
    },
    {
      kop: ["Betalen voor toestemming", "Paying for permission"],
      tekst: ["Steeds meer AI-bedrijven sluiten afspraken met uitgevers, nieuwssites, fotobureaus en muziekmaatschappijen. Ze betalen dan om het werk te mogen gebruiken, of om actuele artikelen in hun antwoorden te tonen met een link. Zo’n afspraak heet een licentie. Grote uitgevers kunnen zo onderhandelen; voor een losse tekenaar is dat veel lastiger. Samen in een vereniging sta je sterker.", "More and more AI companies make deals with publishers, news sites, photo agencies and music companies. They then pay to be allowed to use the work, or to show current articles in their answers with a link. Such a deal is called a licence. Large publishers can negotiate like this; for a single illustrator that is much harder. Together in an association you are stronger."],
      bouwer: ["Collectieve organisaties, zoals die voor muziekrechten, onderhandelen namens veel makers tegelijk. Dat helpt kleine makers.", "Collective organisations, like those for music rights, negotiate on behalf of many makers at once. That helps small makers."],
      maker: ["Er wordt gewerkt aan collectieve licenties voor AI-training en aan technieken om bij te houden welk werk in een model zit. Dat is lastig: een model bewaart geen lijst van wat het leerde, alleen gewichten.", "Work is going on on collective licences for AI training and on techniques to track which work is in a model. That is hard: a model keeps no list of what it learned, only weights."]
    },
    {
      kop: ["Van wie is wat AI maakt?", "Who owns what AI makes?"],
      tekst: ["Als je een plaatje laat maken door AI, is het dan van jou? Volgens de meeste rechters niet zomaar. Auteursrecht is er voor werk waar een mens eigen keuzes in heeft gemaakt. Een korte opdracht intikken is meestal niet genoeg. Bewerk je het resultaat flink, of combineer je het creatief, dan kan het wel jouw werk worden. Bewaar dan je tussenstappen, zodat je dat kunt laten zien.", "If you have a picture made by AI, is it yours? According to most courts not just like that. Copyright exists for work in which a person made their own choices. Typing a short instruction is usually not enough. If you edit the result a lot, or combine it creatively, it can become your work. Keep your steps along the way, so that you can show it."],
      bouwer: ["Let ook op stijl en stem. Een stijl zelf is niet beschermd, maar iemands naam, gezicht en stem gebruiken zonder toestemming mag vaak niet.", "Also watch out for style and voice. A style itself is not protected, but using someone’s name, face and voice without permission is often not allowed."],
      maker: ["In de Verenigde Staten bevestigde een hof in 2025 dat een werk zonder menselijke maker geen auteursrecht krijgt. In Europa geldt dat een werk een eigen intellectuele schepping van een mens moet zijn.", "In the United States a court confirmed in 2025 that a work without a human maker gets no copyright. In Europe a work must be a person’s own intellectual creation."]
    }
  ],
  proef: {
    w: "ai-wereld-p-makers",
    kop: ["Mag dat?", "Is that allowed?"],
    tekst: ["Zeven situaties met AI en werk van anderen. Mag het meestal wel, of meestal niet?", "Seven situations with AI and other people’s work. Is it usually allowed, or usually not?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom zijn veel makers boos over AI?", "Why are many makers angry about AI?"],
      opts: [
        ["Hun werk is gebruikt zonder vragen of betalen", "Their work was used without asking or paying"],
        ["AI kan helemaal niet tekenen", "AI cannot draw at all"],
        ["Ze mogen zelf geen AI gebruiken", "They may not use AI themselves"],
        ["AI maakt hun werk onzichtbaar op internet", "AI makes their work invisible on the internet"]
      ],
      a: 0,
      why: ["Modellen leerden van hun werk, en maken nu werk dat ermee concurreert.", "Models learned from their work, and now make work that competes with it."]
    },
    {
      q: ["Wat mag een maker in Europa doen als hij niet wil dat AI van zijn werk leert?", "What may a maker in Europe do if they do not want AI to learn from their work?"],
      opts: [
        ["Bezwaar maken, bijvoorbeeld met een regel op de website", "Object, for example with a line on the website"],
        ["Niets, alles online mag gebruikt worden", "Nothing, everything online may be used"],
        ["Alleen de politie bellen", "Only call the police"],
        ["Het werk van internet halen is de enige manier", "Taking the work offline is the only way"]
      ],
      a: 0,
      why: ["Tekst- en datamining mag, tenzij de maker bezwaar maakt. Grote modellen moeten dat bezwaar respecteren.", "Text and data mining is allowed, unless the maker objects. Large models must respect that objection."]
    },
    {
      q: ["Wanneer kan iets dat je met AI maakte jouw werk worden?", "When can something you made with AI become your work?"],
      opts: [
        ["Als je het flink bewerkt met eigen keuzes", "If you edit it a lot with your own choices"],
        ["Als je het creatief combineert tot iets nieuws", "If you combine it creatively into something new"],
        ["Als je één korte opdracht intikt", "If you type one short instruction"],
        ["Als je ervoor betaald hebt", "If you paid for it"]
      ],
      a: [0, 1],
      why: ["Auteursrecht vraagt eigen keuzes van een mens. Alleen een korte opdracht of betalen is niet genoeg.", "Copyright requires a person’s own choices. Just a short instruction or paying is not enough."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Modellen leren van werk van makers, die daar meestal niets voor kregen.", "Models learn from makers’ work, who usually got nothing for it."],
    ["In Europa mogen makers bezwaar maken; rechters en licenties bepalen verder de grens.", "In Europe makers may object; courts and licences further set the line."],
    ["Wat AI maakt is niet zomaar van jou: daarvoor zijn eigen keuzes nodig.", "What AI makes is not simply yours: that requires your own choices."]
  ]
});
