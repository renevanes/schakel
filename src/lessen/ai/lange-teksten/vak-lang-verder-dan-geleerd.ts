import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-lang-verder-dan-geleerd",
  titel: ["Verder dan geleerd", "Further than learned"],
  doel: ["Ontdek hoe een model weet waar een woordstukje staat, hoe makers het venster oprekken en waarom informatie in het midden soms verdwijnt.", "Discover how a model knows where a token is, how makers stretch the window and why information in the middle sometimes disappears."],
  leer: ["Een model weet waar een woordstukje staat door het een beetje te draaien, meer naarmate het verder staat. Makers rekken die draaiing op zodat het model langere teksten aankan dan het leerde. Toch let een model het best op het begin en eind, en minder op het midden.", "A model knows where a token is by rotating it a little, more the further along it is. Makers stretch that rotation so the model can handle longer texts than it learned. Still, a model pays best attention to the beginning and end, and less to the middle."],
  kaarten: [
    {
      kop: ["Plek als een draaiing", "Position as a rotation"],
      tekst: ["Aandacht weet uit zichzelf niet welk woordstukje eerst komt. Daarom geven makers elk stukje een plek mee. In de meeste modellen gebeurt dat door de getallen van vraag en sleutel een beetje te draaien, zoals de wijzer van een klok, en hoe verder in de tekst, hoe verder de draai. Twee stukjes vergelijken dan vanzelf ook hoe ver ze uit elkaar staan.", "Attention does not know by itself which token comes first. That is why makers give each piece a position. In most models this is done by rotating the numbers of query and key a little, like the hand of a clock, and the further into the text, the further the turn. Two pieces then automatically also compare how far apart they are."],
      bouwer: ["Het mooie: het model kijkt naar de afstand tussen twee stukjes, niet naar hun plek in de tekst. Dichtbij en ver weg voelen overal hetzelfde.", "The nice thing: the model looks at the distance between two pieces, not at their place in the text. Near and far feel the same everywhere."],
      maker: ["Dit heet draaiende plekcodering (rotary position embedding). Paren getallen worden gedraaid met een hoek die per paar een andere snelheid heeft: snelle paren voor korte afstanden, trage paren voor lange. Het inproduct van vraag en sleutel hangt dan alleen af van het verschil in plek.", "This is called rotary position embedding. Pairs of numbers are rotated by an angle that has a different speed per pair: fast pairs for short distances, slow pairs for long ones. The dot product of query and key then depends only on the difference in position."]
    },
    {
      kop: ["Verder dan je hebt geoefend", "Further than you practised"],
      tekst: ["Een model dat op teksten van 8.000 woordstukjes oefende, heeft nooit gezien hoe ver de wijzers bij 100.000 staan. Geef je het toch zo’n lange tekst, dan raakt het in de war. Makers lossen dat op door de draaiing op te rekken: alles draait langzamer, zodat 100.000 stukjes eruitzien als een afstand die het model kent. Daarna oefent het nog even op lange teksten.", "A model that practised on texts of 8,000 tokens has never seen how far the hands point at 100,000. If you still give it such a long text, it gets confused. Makers solve that by stretching the rotation: everything turns more slowly, so that 100,000 pieces look like a distance the model knows. Then it practises a little more on long texts."],
      bouwer: ["Zo kan een model met een kleine extra training een venster krijgen dat vele malen groter is dan waarmee het begon. Dat het venster zo groot is, zegt nog niet dat het model alles erin even goed gebruikt. Details uit het midden worden vaker gemist.", "That way a model can get a window many times larger than what it started with, with a little extra training. A window that large does not mean the model uses everything in it equally well. Details from the middle are missed more often."],
      maker: ["Methoden heten positie-interpolatie en uitbreidingen die de snelle en trage paren verschillend oprekken. Snelle paren laat je met rust, zodat het model korte afstanden scherp blijft zien; alleen de trage paren worden uitgerekt.", "Methods are called position interpolation and extensions that stretch the fast and slow pairs differently. You leave the fast pairs alone, so that the model keeps seeing short distances sharply; only the slow pairs are stretched."]
    },
    {
      kop: ["Een naald in een hooiberg", "A needle in a haystack"],
      tekst: ["Hoe test je of een model echt een lange tekst gebruikt? Een bekende proef: verstop één zin, de naald, ergens in een enorme tekst, het hooi, en vraag het model ernaar. Moderne modellen vinden zo’n zin bijna altijd, op welke plek ook. Dat klinkt geweldig, maar het is een makkelijke proef: de naald valt op en er hoeft niets mee gedaan te worden.", "How do you test whether a model really uses a long text? A well-known test: hide one sentence, the needle, somewhere in a huge text, the haystack, and ask the model about it. Modern models find such a sentence almost always, in whatever place. That sounds great, but it is an easy test: the needle stands out and nothing has to be done with it."],
      bouwer: ["Moeilijkere proeven vragen om meerdere stukjes te combineren of te redeneren over de hele tekst. Daar zakken scores bij lange teksten vaak duidelijk.", "Harder tests ask to combine several pieces or reason about the whole text. There scores often drop clearly with long texts."],
      maker: ["Proeven met meerdere naalden, met vragen die een verband tussen verre stukken vereisen, of met naalden die op het hooi lijken, laten zien dat het werkzame venster vaak kleiner is dan het venster op papier.", "Tests with several needles, with questions that require a link between distant pieces, or with needles that resemble the hay, show that the effective window is often smaller than the window on paper."]
    },
    {
      kop: ["Verloren in het midden", "Lost in the middle"],
      tekst: ["Onderzoek uit 2023 liet iets opvallends zien: als het goede antwoord ergens in het midden van een lange tekst staat, vinden modellen het slechter dan aan het begin of het eind. Net als mensen die een lange lijst lezen, onthouden ze het begin en het slot het best. Nieuwere modellen hebben hier minder last van, maar het speelt nog steeds. Zet het belangrijkste dus vooraan.", "Research from 2023 showed something striking: if the right answer is somewhere in the middle of a long text, models find it worse than at the beginning or the end. Like people reading a long list, they remember the beginning and the end best. Newer models suffer less from this, but it still plays a part. So put what matters first."],
      bouwer: ["Praktisch: zet je vraag aan het eind, na het lange document, en zet het belangrijkste niet diep in het midden.", "In practice: put your question at the end, after the long document, and do not put the most important thing deep in the middle."],
      maker: ["Mogelijke oorzaken: in trainingsteksten staat de belangrijkste informatie vaak vooraan of achteraan, en het masker geeft vroege woordstukjes extra veel aandacht. Gericht oefenen op lange teksten met antwoorden overal vermindert het effect.", "Possible causes: in training texts the most important information is often at the front or the back, and the mask gives early tokens extra attention. Targeted practice on long texts with answers everywhere reduces the effect."]
    },
    {
      kop: ["Hoe groot is groot?", "How big is big?"],
      tekst: ["In een paar jaar groeide het venster van modellen van een paar duizend woordstukjes naar honderdduizenden, en bij sommige tot meer dan een miljoen. Een miljoen woordstukjes zijn een paar dikke boeken. Dat maakt nieuwe dingen mogelijk, zoals een hele codebasis of een uur video in één keer bekijken. Maar groter venster betekent niet vanzelf beter begrip van alles wat erin staat.", "In a few years the window of models grew from a few thousand tokens to hundreds of thousands, and for some to more than a million. A million tokens are a few thick books. That makes new things possible, such as looking at a whole codebase or an hour of video at once. But a bigger window does not automatically mean better understanding of everything in it."],
      bouwer: ["Vergelijk het met een bureau: een groter bureau past meer papier op, maar je leest daardoor niet sneller.", "Compare it with a desk: a bigger desk fits more paper, but you do not read faster because of it."],
      maker: ["Een venster van een miljoen woordstukjes vraagt naast oprekken van de plekcodering ook trucs voor geheugen en rekenwerk, zoals aandacht verdelen over meerdere kaarten in een ring. De kosten per vraag lopen dan flink op.", "A window of a million tokens requires, besides stretching the position encoding, tricks for memory and computing too, such as spreading attention over several cards in a ring. The cost per question then rises considerably."]
    }
  ],
  proef: {
    w: "ai-binnen-p-midden",
    kop: ["Waar zet je het?", "Where do you put it?"],
    tekst: ["Je geeft een model een lang rapport en een vraag. Welke keuzes helpen om een goed antwoord te krijgen, en welke niet?", "You give a model a long report and a question. Which choices help to get a good answer, and which do not?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Hoe weet een model waar een woordstukje in de tekst staat?", "How does a model know where a token is in the text?"],
      opts: [
        ["De getallen worden gedraaid, verder naarmate het later staat", "The numbers are rotated, further the later it is"],
        ["Elk woordstukje krijgt een paginanummer erbij geplakt", "Every token gets a page number stuck to it"],
        ["Het telt alle woorden opnieuw bij elke stap", "It counts all words again at every step"],
        ["Dat weet het niet", "It does not know that"]
      ],
      a: 0,
      why: ["Draaiende plekcodering laat het model afstanden tussen stukjes vergelijken.", "Rotary position encoding lets the model compare distances between pieces."]
    },
    {
      q: ["Waarom is de naald-in-een-hooiberg-proef makkelijk?", "Why is the needle-in-a-haystack test easy?"],
      opts: [
        ["De naald valt op", "The needle stands out"],
        ["Het hooi is heel kort en makkelijk te lezen", "The haystack is very short and easy to read"],
        ["De naald staat altijd vooraan", "The needle is always at the front"],
        ["Het model mag zoeken op internet", "The model may search the internet"]
      ],
      a: 0,
      why: ["Combineren en redeneren over de hele tekst is veel moeilijker.", "Combining and reasoning about the whole text is much harder."]
    },
    {
      q: ["Waar vindt een model informatie in een lange tekst het minst goed?", "Where does a model find information in a long text least well?"],
      opts: [
        ["In het midden", "In the middle"],
        ["Aan het begin", "At the beginning"],
        ["Aan het eind", "At the end"],
        ["Overal even goed, voor elk model", "Everywhere equally well, for every model"]
      ],
      a: 0,
      why: ["Begin en eind krijgen de meeste aandacht, net als bij mensen met een lange lijst.", "Beginning and end get the most attention, as with people and a long list."]
    }
  ],
  kern: [
    ["Een model kent de plek van een woordstukje via een draaiing.", "A model knows a token’s position through a rotation."],
    ["Door die draaiing op te rekken, kan het langere teksten aan dan het leerde.", "By stretching that rotation, it can handle longer texts than it learned."],
    ["Informatie in het midden van een lange tekst raakt soms verloren.", "Information in the middle of a long text sometimes gets lost."]
  ]
});
