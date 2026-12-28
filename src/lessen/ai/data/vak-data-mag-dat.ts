import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-data-mag-dat",
  titel: ["Mag dat, leren van andermans werk?", "Is that allowed, learning from other people’s work?"],
  doel: ["Ontdek wat het auteursrecht zegt over AI die leert van boeken, nieuws en kunst, en wat makers en schrijvers daaraan kunnen doen.", "Discover what copyright says about AI that learns from books, news and art, and what makers and writers can do about it."],
  leer: ["Wie iets maakt, heeft er vanzelf het auteursrecht op: anderen mogen het niet zomaar kopiëren. In Europa mag tekst wel automatisch doorzocht worden om er patronen uit te halen, behalve als de maker daar in machineleesbare vorm bezwaar tegen maakt. Sinds 2025 moeten makers van grote AI-modellen in Europa vertellen waar hun trainingsdata vandaan komt. Rechters beslissen nu zaak voor zaak waar de grens ligt.", "Whoever makes something automatically holds the copyright: others may not simply copy it. In Europe text may be searched automatically to extract patterns, unless the maker objects to that in a machine-readable form. Since 2025 the makers of large AI models in Europe must say where their training data comes from. Judges are now deciding case by case where the line lies."],
  kaarten: [
    {
      kop: ["Wat je maakt, is van jou", "What you make is yours"],
      tekst: ["Schrijf je een verhaal, maak je een foto of een liedje, dan heb je daar vanzelf het auteursrecht op. Je hoeft niets aan te vragen. Anderen mogen je werk dan niet zomaar kopiëren, verspreiden of verkopen zonder jouw toestemming. In Europa duurt dat tot 70 jaar na de dood van de maker. Een idee zelf is niet beschermd: iedereen mag over een tovenaar schrijven, maar niet jouw hoofdstuk overnemen.", "If you write a story, take a photo or make a song, you automatically hold the copyright on it. You do not have to apply for anything. Others may then not simply copy, spread or sell your work without your permission. In Europe that lasts until 70 years after the maker’s death. An idea itself is not protected: anyone may write about a wizard, but not copy your chapter."],
      bouwer: ["Het auteursrecht beschermt de vorm, niet het idee. Een verhaal over een tovenaarsschool mag iedereen schrijven, maar de zinnen van een bestaand boek overnemen niet. Bij AI is precies dat de vraag: leert een model ideeën, of bewaart het ook de zinnen?", "Copyright protects the form, not the idea. Anyone may write a story about a school for wizards, but copying the sentences of an existing book is not allowed. With AI that is exactly the question: does a model learn ideas, or does it also keep the sentences?"],
      maker: ["Voor training wordt het werk wel gekopieerd: een crawler slaat de pagina op, en de tekst staat tijdelijk op de schijven van het bedrijf. Daarom gaat het juridisch niet alleen om wat het model onthoudt, maar ook om die kopieën onderweg.", "For training the work is copied, though: a crawler stores the page, and the text sits temporarily on the company’s disks. That is why legally it is not only about what the model remembers, but also about those copies along the way."]
    },
    {
      kop: ["Europa: mag, tenzij je nee zegt", "Europe: allowed, unless you say no"],
      tekst: ["Sinds 2019 heeft Europa een regel voor tekst- en datamining: het automatisch doorzoeken van teksten om er patronen uit te halen. Dat mag met alles wat openbaar te lezen is, ook voor bedrijven. Maar de maker mag nee zeggen, en dan moet dat in een vorm die een computer kan lezen, zoals in robots.txt. Zo’n nee werkt alleen vooruit: wat al eerder is opgehaald, haal je er niet meer uit.", "Since 2019 Europe has had a rule for text and data mining: automatically searching texts to extract patterns. That is allowed with everything that can be read publicly, also for companies. But the maker may say no, and then it must be in a form a computer can read, such as in robots.txt. Such a no only works from then on: what was collected earlier you cannot take out again."],
      bouwer: ["In Nederland staat die regel sinds 2021 in de Auteurswet. Voor wetenschappelijk onderzoek mag nog meer: daar telt het nee van de maker niet. Een Duitse rechter vond in 2024 dat een stichting die een verzameling plaatjes voor onderzoek maakte, zich daarop mocht beroepen.", "In the Netherlands that rule has been in the Copyright Act since 2021. Even more is allowed for scientific research: there the maker’s no does not count. A German court found in 2024 that a foundation that made a collection of images for research could rely on that."],
      maker: ["Het lastige is het woord machineleesbaar. Is een zin in de gebruiksvoorwaarden genoeg, of moet het in robots.txt? En geldt een nee ook voor pagina’s die al voor het nee gekopieerd waren? Daarover lopen nog zaken bij rechters.", "The tricky part is the word machine-readable. Is a sentence in the terms of use enough, or must it be in robots.txt? And does a no also apply to pages that were copied before the no? Cases about that are still before the courts."]
    },
    {
      kop: ["Vertellen waar het vandaan komt", "Telling where it comes from"],
      tekst: ["Sinds augustus 2025 geldt in Europa de AI-verordening ook voor makers van grote AI-modellen. Ze moeten een samenvatting publiceren van waar hun trainingsdata vandaan komt, en laten zien hoe ze een nee van makers respecteren. Zo kunnen schrijvers tenminste nagaan of hun werk erin kan zitten. Het is wel een samenvatting: een losse titel vind je er meestal niet in terug, hooguit de soort bron.", "Since August 2025 the European AI Act has also applied to makers of large AI models. They must publish a summary of where their training data comes from, and show how they respect a no from makers. That way writers can at least check whether their work may be in it. It is a summary, though: you will usually not find a single title in it, at most the type of source."],
      bouwer: ["De samenvatting noemt de grote bronnen, zoals welke openbare verzamelingen en welke soorten websites, maar geen lijst van elk boek of elke pagina. Dat zou miljarden regels zijn, en bedrijven zien hun datamix als bedrijfsgeheim.", "The summary names the big sources, such as which public collections and which kinds of websites, but not a list of every book or page. That would be billions of lines, and companies see their data mix as a trade secret."],
      maker: ["De Europese Commissie gaf een vast formulier voor die samenvatting, en een gedragscode die bedrijven kunnen tekenen. Wie tekent, belooft onder meer robots.txt te volgen en geen sites te crawlen die bekendstaan om illegale kopieën.", "The European Commission provided a fixed form for that summary, and a code of practice that companies can sign. Whoever signs promises among other things to follow robots.txt and not to crawl sites known for illegal copies."]
    },
    {
      kop: ["Als het model de tekst terugzegt", "When the model says the text back"],
      tekst: ["Meestal leert een model patronen en geen hele teksten. Maar een tekst die heel vaak op internet staat, zoals een bekend liedje, kan het model woord voor woord onthouden. Vraagt iemand erom, dan zegt het model die tekst terug. Dan is er wel een kopie, en dat mag niet zomaar. Makers bouwen daarom vaak een controle in, die een te letterlijk antwoord tegenhoudt voordat jij het ziet.", "Usually a model learns patterns and not whole texts. But a text that appears very often on the internet, such as a well-known song, the model can remember word for word. If someone asks for it, the model says that text back. Then there is a copy after all, and that is not simply allowed. That is why makers often build in a check that stops an answer that is too literal before you see it."],
      bouwer: ["In 2025 oordeelde een Duitse rechter in een zaak van muziekmakers dat een chatbot die liedteksten letterlijk teruggaf, het auteursrecht schond. Het onthouden in het model zelf telde volgens de rechter al als kopie.", "In 2025 a German court ruled in a case brought by music makers that a chatbot that gave back song lyrics word for word infringed copyright. According to the court, remembering it in the model itself already counted as a copy."],
      maker: ["Makers proberen dat te voorkomen door dubbele teksten weg te halen, want wat vaak voorkomt wordt onthouden. Daarnaast controleert een filter wat het model zegt, en stopt het een antwoord dat te veel lijkt op een bekende beschermde tekst.", "Makers try to prevent this by removing duplicate texts, because what occurs often gets remembered. In addition a filter checks what the model says, and stops an answer that looks too much like a well-known protected text."]
    },
    {
      kop: ["Een voorbeeld: boeken van een illegale site", "An example: books from an illegal site"],
      tekst: ["In de Verenigde Staten klaagden schrijvers een AI-bedrijf aan dat hun boeken had gebruikt. De rechter vond leren van gekochte boeken toegestaan, maar boeken van illegale downloadsites niet. In 2025 betaalde het bedrijf 1,5 miljard dollar om de zaak te schikken: ongeveer 3000 dollar per boek. Andere zaken lopen nog, dus de regels kunnen nog verschuiven.", "In the United States writers sued an AI company that had used their books. The judge found learning from bought books allowed, but books from illegal download sites not. In 2025 the company paid 1.5 billion dollars to settle the case: about 3000 dollars per book. Other cases are still running, so the rules may yet shift."],
      bouwer: ["Wat de AI zelf maakt, is meestal van niemand. Auteursrecht vraagt om eigen creatieve keuzes van een mens. Een plaatje dat je met één korte opdracht laat maken, is daarom volgens de meeste juristen niet beschermd; wat je er zelf aan verandert wel.", "What the AI makes itself usually belongs to nobody. Copyright requires a person’s own creative choices. An image you have made with one short instruction is therefore not protected according to most lawyers; what you change in it yourself is."],
      maker: ["Steeds meer AI-bedrijven sluiten daarom afspraken met uitgevers, nieuwssites en fotobanken: geld in ruil voor toegang tot hun archief. Daarmee kopen ze zekerheid, en vaak ook tekst van betere kwaliteit dan het gemiddelde web.", "That is why more and more AI companies make deals with publishers, news sites and photo libraries: money in exchange for access to their archive. That way they buy certainty, and often also text of better quality than the average web."]
    },
    {
      kop: ["Nee zeggen tegen een crawler", "Saying no to a crawler"],
      tekst: ["Een website kan in een klein bestand zetten welke programma’s er niet mogen komen. Dat bestand heeft een vaste naam en staat altijd op dezelfde plek. Veel grote nieuwssites zetten er nu de crawlers van AI-bedrijven in, zodat die hun artikelen niet ophalen. Een nette crawler houdt zich daaraan. Maar het is een afspraak, geen slot: een slordige crawler kan het negeren.", "A website can put in a small file which programs may not come. That file has a fixed name and is always in the same place. Many large news sites now list the crawlers of AI companies in it, so they do not fetch their articles. A well-behaved crawler sticks to it. But it is an agreement, not a lock: a careless crawler can ignore it."],
      bouwer: ["In dat bestand staat per crawlernaam welke delen van een site verboden zijn. AI-bedrijven geven hun crawlers een eigen naam, zodat sites ze apart kunnen weren. In Europa kan zo’n machineleesbaar nee ook juridisch tellen als bezwaar tegen tekst- en datamining.", "That file lists per crawler name which parts of a site are off limits. AI companies give their crawlers their own name, so sites can block them separately. In Europe such a machine-readable no can also count legally as an objection to text and data mining."],
      maker: ["Het uitsluitingsprotocol voor crawlers (RFC 9309, bestand robots.txt) werkt met User-agent- en Disallow-regels. Onder artikel 4 van de DSM-richtlijn kan een machineleesbaar voorbehoud de TDM-uitzondering uitsluiten; de AI-verordening verplicht aanbieders van algemene modellen zo’n voorbehoud te respecteren.", "The exclusion protocol for crawlers (RFC 9309, file robots.txt) works with User-agent and Disallow rules. Under article 4 of the DSM directive a machine-readable reservation can exclude the TDM exception; the AI Act requires providers of general-purpose models to respect such a reservation."]
    }
  ],
  proef: {
    w: "dataMagHet",
    kop: ["Proefje: mag het, of niet zomaar?", "Try it: allowed, or not just like that?"],
    tekst: ["Een bedrijf in Europa wil een taalmodel trainen. Welke tekst mag het gebruiken?", "A company in Europe wants to train a language model. Which text may it use?"],
    opdracht: ["Kies bij elk geval of het mag of niet zomaar mag.", "Choose for each case whether it is allowed or not just like that."]
  },
  vragen: [
    {
      q: ["Wanneer mag een bedrijf in Europa een openbare webpagina niet gebruiken om een model te trainen?", "When may a company in Europe not use a public web page to train a model?"],
      opts: [
        ["Als de maker in robots.txt nee zegt", "If the maker says no in robots.txt"],
        ["Als de pagina in het Nederlands is", "If the page is in Dutch"],
        ["Als de pagina ouder is dan een jaar", "If the page is older than a year"],
        ["Als de pagina plaatjes bevat", "If the page contains images"]
      ],
      a: 0,
      why: ["Tekst- en datamining mag met openbare tekst, behalve als de maker in een machineleesbare vorm bezwaar maakt.", "Text and data mining is allowed with public text, unless the maker objects in a machine-readable form."]
    },
    {
      q: ["Waarom kan een model een bekend liedje woord voor woord terugzeggen?", "Why can a model say a well-known song back word for word?"],
      opts: [
        ["Die tekst kwam heel vaak voor in de data", "That text occurred very often in the data"],
        ["Het model zoekt het liedje op internet op", "The model looks the song up on the internet"],
        ["Liedjes zijn korter dan andere teksten", "Songs are shorter than other texts"],
        ["Het model kent alleen liedjes uit zijn hoofd", "The model only knows songs by heart"]
      ],
      a: 0,
      why: ["Wat heel vaak voorkomt, prent het model in. Daarom halen makers dubbele teksten weg.", "What occurs very often gets stamped into the model. That is why makers remove duplicate texts."]
    },
    {
      q: ["Wat moeten makers van grote AI-modellen in Europa sinds augustus 2025 doen?", "What must makers of large AI models in Europe do since August 2025?"],
      opts: [
        ["Een samenvatting geven van hun trainingsdata", "Give a summary of their training data"],
        ["Elke schrijver per boek betalen", "Pay every writer per book"],
        ["Alleen nog Europese teksten gebruiken", "Use only European texts from now on"],
        ["Hun model gratis weggeven", "Give their model away for free"]
      ],
      a: 0,
      why: ["De AI-verordening vraagt een samenvatting van de bronnen en een beleid dat een nee van makers respecteert.", "The AI Act asks for a summary of the sources and a policy that respects a no from makers."]
    }
  ],
  kern: [
    ["Wat je maakt is vanzelf beschermd door het auteursrecht, in Europa tot 70 jaar na je dood.", "What you make is automatically protected by copyright, in Europe until 70 years after your death."],
    ["In Europa mag een model leren van openbare tekst, tenzij de maker machineleesbaar nee zegt.", "In Europe a model may learn from public text, unless the maker says no in a machine-readable way."],
    ["Zegt een model een beschermde tekst letterlijk terug, dan is dat een kopie, en dat mag niet zomaar.", "If a model says a protected text back word for word, that is a copy, and that is not simply allowed."]
  ]
});
