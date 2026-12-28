import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-data-tekst-van-het-internet",
  titel: ["Tekst van het hele internet", "Text from the whole internet"],
  doel: ["Ontdek hoe makers van een taalmodel biljoenen woordstukjes verzamelen, en waarom ze het meeste weer weggooien.", "Discover how the makers of a language model collect trillions of tokens, and why they throw most of them away again."],
  leer: ["Een taalmodel leert van tekst, heel veel tekst. Een webcrawler bezoekt miljarden pagina’s en bewaart wat erop staat. Daarna gaat het grootste deel weer weg: dubbele pagina’s, reclame, onzin en persoonsgegevens. Wat overblijft, wordt aangevuld met boeken, code en Wikipedia, en in woordstukjes geknipt. Een groot model leest zo’n 15 biljoen stukjes: meer dan een mens in duizenden levens kan lezen.", "A language model learns from text, a great deal of text. A web crawler visits billions of pages and stores what is on them. After that most of it goes again: duplicate pages, adverts, nonsense and personal data. What is left is topped up with books, code and Wikipedia, and cut into tokens. A large model reads about 15 trillion tokens: more than a person could read in thousands of lifetimes."],
  kaarten: [
    {
      kop: ["Een programma dat het web afloopt", "A program that walks the web"],
      tekst: ["Een webcrawler is een programma dat een webpagina ophaalt, de tekst bewaart en alle links op die pagina in een lijst zet. Daarna haalt het de volgende pagina van de lijst op, en zo verder, dag en nacht. Zoekmachines doen dit al sinds de jaren negentig; makers van taalmodellen doen het nu ook. Waar geen link naartoe wijst, komt zo’n programma dus ook nooit, net als een wandelaar die alleen paden volgt.", "A web crawler is a program that fetches a web page, stores the text and puts all the links on that page in a list. Then it fetches the next page from the list, and so on, day and night. Search engines have done this since the nineties; makers of language models now do it too. So where no link points, such a program never comes, just like a walker who only follows paths."],
      bouwer: ["De stichting Common Crawl laat sinds 2008 ongeveer elke maand een crawler los en zet alles gratis online: inmiddels meer dan 250 miljard pagina’s. Bijna elk groot taalmodel begint met een deel daarvan, omdat zelf het hele web aflopen duur en traag is.", "Since 2008 the foundation Common Crawl has run a crawler about every month and puts everything online for free: by now more than 250 billion pages. Almost every large language model starts with part of it, because walking the whole web yourself is expensive and slow."],
      maker: ["Een website kan in een klein bestand, robots.txt, zeggen welke crawlers welke pagina’s niet mogen bezoeken. Veel nieuwssites weren sinds 2023 de crawlers van AI-bedrijven, maar laten die van zoekmachines toe. Het bestand is een afspraak, geen slot: een crawler die zich er niet aan houdt, komt er gewoon in.", "A website can say in a small file, robots.txt, which crawlers may not visit which pages. Since 2023 many news sites have blocked the crawlers of AI companies, while letting in those of search engines. The file is an agreement, not a lock: a crawler that ignores it simply gets in."]
    },
    {
      kop: ["Het meeste gaat weer weg", "Most of it goes again"],
      tekst: ["Ruwe webpagina’s zitten vol menu’s, reclame, lijstjes met prijzen, spam en precies dezelfde tekst op duizend plekken. Daar leert een model weinig van. Daarom halen makers eerst de echte tekst uit elke pagina, gooien ze dubbele pagina’s weg en houden ze alleen pagina’s in talen die ze willen. Van een hele emmer blijft vaak maar een kopje over, en dat kopje bepaalt hoe goed het model wordt.", "Raw web pages are full of menus, adverts, price lists, spam and exactly the same text in a thousand places. A model learns little from that. That is why makers first extract the real text from each page, throw away duplicate pages and keep only pages in the languages they want. Of a whole bucket often only a cupful remains, and that cupful decides how good the model becomes."],
      bouwer: ["Dubbele tekst is gevaarlijker dan je denkt. Leest een model hetzelfde stuk duizend keer, dan leert het dat stuk uit zijn hoofd in plaats van de taal erachter. Na het filteren blijft van de ruwe pagina’s vaak minder dan een tiende over.", "Duplicate text is more dangerous than you think. If a model reads the same piece a thousand times, it learns that piece by heart instead of the language behind it. After filtering, often less than a tenth of the raw pages is left."],
      maker: ["Ook persoonsgegevens halen makers eruit. Een programma zoekt naar stukjes die op een telefoonnummer, een e-mailadres of een rekeningnummer lijken, en vervangt ze door een vaste aanduiding. Dat lukt niet perfect: een naam in een gewone zin is lastig te herkennen.", "Makers also take personal data out. A program looks for bits that look like a phone number, an email address or a bank account number, and replaces them with a fixed placeholder. That does not work perfectly: a name in an ordinary sentence is hard to recognise."]
    },
    {
      kop: ["Een model dat kwaliteit beoordeelt", "A model that judges quality"],
      tekst: ["Ook na het weggooien van dubbelen blijft er veel rommel over. Makers laten daarom een klein model elke pagina een cijfer geven: lijkt dit op een goede uitleg, of op een spamsite? Zo’n klein model leerde eerst van een paar duizend pagina’s die mensen of een groter model al een cijfer gaven. Zo’n cijfer is ook een keuze: wat de beoordelaar saai vindt, leest het grote model nooit.", "Even after throwing away duplicates a lot of rubbish is left. That is why makers let a small model give each page a mark: does this look like a good explanation, or like a spam site? Such a small model first learned from a few thousand pages that people or a larger model had already marked. Such a mark is also a choice: what the judge finds dull, the large model never reads."],
      bouwer: ["Een open voorbeeld is FineWeb uit 2024: 15 biljoen woordstukjes uit 96 maandelijkse rondes van Common Crawl. Een versie die alleen pagina’s met een hoog cijfer voor uitleg houdt, was veel kleiner, maar modellen die ervan leerden scoorden beter op kennisvragen.", "An open example is FineWeb from 2024: 15 trillion tokens from 96 monthly rounds of Common Crawl. A version that keeps only pages with a high mark for explanation was much smaller, but models that learned from it scored better on knowledge questions."],
      maker: ["Een filter kiest ook wie er niet in komt. Een filter op nette taal kan teksten in dialect of van kleinere groepen wegdrukken, en een filter op grove woorden gooit soms ook uitleg over gezondheid weg. Makers kijken daarom steekproefsgewijs wat er wegvalt.", "A filter also chooses who does not get in. A filter for tidy language can push out texts in dialect or from smaller groups, and a filter for rude words sometimes throws away explanations about health too. That is why makers take samples to check what falls away."]
    },
    {
      kop: ["Meer dan alleen webpagina’s", "More than just web pages"],
      tekst: ["Webtekst alleen is niet genoeg. Makers voegen boeken toe voor lange verhalen, Wikipedia voor feiten, wetenschappelijke artikelen, wiskunde en heel veel programmacode. Ze bepalen ook hoe vaak het model elke bron leest: Wikipedia soms een paar keer, een gewone webpagina maar één keer. Het is als een menu samenstellen: niet alleen hoeveel er op tafel komt telt, maar ook waarvan.", "Web text alone is not enough. Makers add books for long stories, Wikipedia for facts, scientific articles, maths and a great deal of program code. They also decide how often the model reads each source: Wikipedia sometimes a few times, an ordinary web page only once. It is like putting together a menu: not only how much is served matters, but also of what."],
      bouwer: ["Code blijkt ook te helpen bij gewone vragen: wie leert van programma’s, leert stap voor stap redeneren. Daarom zit er in moderne trainingsdata vaak een groot deel code, ook als het model vooral voor gesprekken bedoeld is.", "Code turns out to help with ordinary questions as well: whoever learns from programs learns to reason step by step. That is why modern training data often contains a large share of code, even if the model is mainly meant for conversations."],
      maker: ["De verhouding tussen de bronnen heet de datamix. Makers proberen verschillende mixen uit op kleine modellen en kiezen de beste voor het grote model. Tegen het einde van de training geven ze vaak extra veel tekst van hoge kwaliteit, omdat het model het laatste het best onthoudt.", "The ratio between the sources is called the data mix. Makers try out different mixes on small models and pick the best for the large model. Towards the end of training they often give an extra lot of high-quality text, because the model remembers the last part best."]
    },
    {
      kop: ["Een voorbeeld: hoeveel is 15 biljoen?", "An example: how much is 15 trillion?"],
      tekst: ["Een groot open model uit 2024 las meer dan 15 biljoen woordstukjes: ongeveer 11 biljoen woorden. Lees je zelf 250 woorden per minuut, acht uur per dag, dan ben je daar ongeveer 250.000 jaar mee bezig. Een mens leert taal met veel minder tekst; een model heeft die berg nodig. Hoe jij met zo weinig zoveel leert, is nog steeds een van de grote vragen in dit vak.", "A large open model from 2024 read more than 15 trillion tokens: about 11 trillion words. If you read 250 words a minute yourself, eight hours a day, that would take you about 250,000 years. A person learns language with far less text; a model needs that mountain. How you learn so much from so little is still one of the big questions in this field."],
      bouwer: ["Een kind hoort tot zijn dertiende minder dan 100 miljoen woorden. Dat is meer dan honderdduizend keer minder dan zo’n model. Waarom mensen zoveel zuiniger leren, is een van de grote open vragen in het onderzoek.", "A child hears fewer than 100 million words by the age of thirteen. That is more than a hundred thousand times less than such a model. Why people learn so much more frugally is one of the big open questions in research."],
      maker: ["Reken het na: 11 biljoen woorden gedeeld door 250 per minuut is 44 miljard minuten. Dat is ruim 730 miljoen uur, en bij acht uur per dag ruim 91 miljoen dagen: ongeveer 250.000 jaar.", "Check it: 11 trillion words divided by 250 a minute is 44 billion minutes. That is over 730 million hours, and at eight hours a day over 91 million days: about 250,000 years."]
    },
    {
      kop: ["Bijna dezelfde pagina’s vinden", "Finding almost the same pages"],
      tekst: ["Op internet staan veel pagina’s die bijna hetzelfde zijn: hetzelfde nieuwsbericht op honderd sites, met telkens een ander menu. Alles met alles vergelijken duurt te lang. Daarom maak je van elke pagina een soort vingerafdruk uit stukjes van een paar woorden. Pagina’s met bijna dezelfde vingerafdruk zijn bijna dubbel, en je houdt er maar één van.", "On the internet there are many pages that are almost the same: the same news item on a hundred sites, each with a different menu. Comparing everything with everything takes too long. That is why you make a kind of fingerprint of each page from snippets of a few words. Pages with almost the same fingerprint are almost duplicates, and you keep only one."],
      bouwer: ["Je knipt elke pagina in overlappende reeksen van bijvoorbeeld vijf woorden. Twee pagina’s lijken op elkaar als ze veel reeksen delen. Een slimme vingerafdruk van een paar honderd getallen schat dat deel snel, zodat je miljarden pagina’s kunt vergelijken zonder ze allemaal naast elkaar te leggen.", "You cut each page into overlapping sequences of, say, five words. Two pages are alike if they share many sequences. A clever fingerprint of a few hundred numbers estimates that share quickly, so you can compare billions of pages without putting them all side by side."],
      maker: ["Near-deduplicatie gebruikt n-gram shingles en MinHash om de Jaccard-gelijkenis te schatten, met locality-sensitive hashing om kandidaatparen te vinden. Ontdubbelen verbetert de kwaliteit en verkleint het letterlijk onthouden van teksten; exacte dubbelen vind je met hashes per regel of per document.", "Near-deduplication uses n-gram shingles and MinHash to estimate the Jaccard similarity, with locality-sensitive hashing to find candidate pairs. Deduplication improves quality and reduces verbatim memorisation of texts; exact duplicates are found with hashes per line or per document."]
    }
  ],
  proef: {
    w: "dataPijplijn",
    kop: ["Proefje: van web tot woordstukjes", "Try it: from the web to tokens"],
    tekst: ["Voordat een model iets leest, gaat de tekst door een lange rij stappen.", "Before a model reads anything, the text goes through a long row of steps."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom gooien makers dubbele pagina’s weg?", "Why do makers throw away duplicate pages?"],
      opts: [
        ["Anders leert het model die tekst uit zijn hoofd", "Otherwise the model learns that text by heart"],
        ["Dubbele pagina’s zijn altijd nep", "Duplicate pages are always fake"],
        ["Dubbele pagina’s nemen te veel stroom", "Duplicate pages take too much power"],
        ["Een webcrawler kan ze niet lezen", "A web crawler cannot read them"]
      ],
      a: 0,
      why: ["Een stuk dat duizend keer voorkomt, prent het model in. Het leert dan dat stuk, niet de taal erachter.", "A piece that occurs a thousand times gets stamped into the model. It then learns that piece, not the language behind it."]
    },
    {
      q: ["Wat doet het bestand robots.txt?", "What does the file robots.txt do?"],
      opts: [
        ["Het vraagt crawlers om pagina’s over te slaan", "It asks crawlers to skip pages"],
        ["Het sluit een website af met een wachtwoord", "It locks a website with a password"],
        ["Het telt hoeveel crawlers langskomen", "It counts how many crawlers come by"],
        ["Het maakt pagina’s sneller", "It makes pages faster"]
      ],
      a: 0,
      why: ["Het is een afspraak: nette crawlers houden zich eraan, maar het houdt niemand echt tegen.", "It is an agreement: polite crawlers stick to it, but it does not really stop anyone."]
    },
    {
      q: ["Welke bronnen voegen makers vaak toe aan webtekst?", "Which sources do makers often add to web text?"],
      opts: [
        ["Boeken", "Books"],
        ["Programmacode", "Program code"],
        ["Wikipedia", "Wikipedia"],
        ["Wachtwoorden uit lekken", "Passwords from leaks"]
      ],
      a: [0, 1, 2],
      kind: "multiple",
      why: ["Boeken, code en Wikipedia vullen webtekst aan. Wachtwoorden en andere persoonsgegevens halen makers er juist uit.", "Books, code and Wikipedia top up web text. Passwords and other personal data are exactly what makers take out."]
    }
  ],
  kern: [
    ["Een webcrawler loopt het web af en bewaart miljarden pagina’s.", "A web crawler walks the web and stores billions of pages."],
    ["Het meeste gaat weer weg: dubbelen, rommel en persoonsgegevens; een klein model beoordeelt de rest.", "Most of it goes again: duplicates, rubbish and personal data; a small model judges the rest."],
    ["Een groot model leest zo’n 15 biljoen woordstukjes: meer dan een mens in 250.000 jaar leest.", "A large model reads about 15 trillion tokens: more than a person reads in 250,000 years."]
  ]
});
