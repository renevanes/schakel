import { les } from '../../les.ts';

export default les({
  slug: "ai-vorm-andere-vormen",
  titel: ["Een vorm die bij de vraag past", "A shape that suits the question"],
  doel: ["Zie waarom een netwerk voor foto’s er anders uitziet dan een netwerk voor taal of voor een tabel.", "See why a network for photos looks different from a network for language or for a table."],
  leer: ["In een gewoon netwerk is alles met alles verbonden. Voor foto’s, geluid en tekst is dat te duur en te dom. Daar gebruikt het netwerk dezelfde gewichten op veel plekken opnieuw. Zo heb je veel minder parameters nodig en leert het sneller.", "In an ordinary network everything is connected to everything. For photos, sound and text that is too expensive and too clumsy. There the network reuses the same weights in many places. That way you need far fewer parameters and it learns faster."],
  kaarten: [
    {
      kop: ["Alles met alles wordt te duur", "Everything with everything gets too expensive"],
      tekst: ["Een kleurenfoto van 200 bij 200 puntjes heeft 120.000 getallen. Zet daar één laag van duizend neuronen achter, elk verbonden met alles. Dan heeft die ene laag al 120 miljoen gewichten. Dat past nog wel, maar je hebt enorm veel foto’s nodig om ze allemaal goed te zetten. En schuift de kat drie puntjes op, dan moet het netwerk opnieuw leren hoe een kat eruitziet.", "A colour photo of 200 by 200 dots has 120,000 numbers. Put one layer of a thousand neurons behind it, each connected to everything. Then that one layer already has 120 million weights. That still fits, but you need a huge number of photos to set them all right. And if the cat moves three dots, the network has to learn all over again what a cat looks like."],
      bouwer: ["De bouw kan dus meer zijn dan lagen en neuronen tellen. Je kunt ook kiezen wélke verbindingen er zijn, en welke verbindingen hetzelfde gewicht delen. Dat heet de architectuur van het netwerk.", "So the build can be more than counting layers and neurons. You can also choose which connections exist, and which connections share the same weight. That is called the architecture of the network."],
      maker: ["Een architectuur legt aannamen vast (inductive bias). Voor beeld: buren horen bij elkaar en een patroon mag overal liggen. Klopt de aanname, dan heb je minder data nodig. Klopt ze niet, dan zit ze in de weg.", "An architecture fixes assumptions (inductive bias). For images: neighbours belong together and a pattern may lie anywhere. If the assumption is right, you need less data. If it is wrong, it gets in the way."]
    },
    {
      kop: ["Foto’s: een venstertje dat schuift", "Photos: a small window that slides"],
      tekst: ["Voor foto’s gebruik je een klein venster van 3 bij 3 puntjes. Dat schuift over de hele foto en zoekt overal naar hetzelfde streepje. Op elke plek gebruikt het dezelfde gewichten. Zo’n venster heet een filter. Voor een kleurenfoto heeft het maar 28 getallen: 27 gewichten en een drempel. Hoe groot de foto is, maakt niet uit. Zo vindt het een oog links én rechts.", "For photos you use a small window of 3 by 3 dots. It slides over the whole photo and looks for the same stroke everywhere. It uses the same weights in every place. Such a window is called a filter. For a colour photo it has only 28 numbers: 27 weights and a threshold. How big the photo is does not matter. So it finds an eye on the left and on the right."],
      bouwer: ["Met 32 filters naast elkaar zoek je 32 verschillende dingen. Dat kost 32 × 28 = 896 parameters. Vergelijk dat met de 120 miljoen van daarnet. Wat je als maker nu kiest, is het aantal filters, hoe groot het venster is en hoeveel van zulke lagen je stapelt.", "With 32 filters side by side you look for 32 different things. That costs 32 × 28 = 896 parameters. Compare that with the 120 million from before. What you choose as a maker is now the number of filters, how big the window is and how many of such layers you stack."],
      maker: ["Parameters van een convolutielaag: c_uit·(k²·c_in + 1), los van H en B. Het rekenwerk hangt daar wél van af: ongeveer H·B·k²·c_in·c_uit. Weinig parameters betekent dus niet vanzelf weinig rekenwerk.", "Parameters of a convolution layer: c_out·(k²·c_in + 1), independent of H and W. The computing work does depend on those: about H·W·k²·c_in·c_out. So few parameters does not automatically mean little computing work."]
    },
    {
      kop: ["Tekst: ieder woord kijkt rond", "Text: every word looks around"],
      tekst: ["Een zin is geen foto. Een woord kan horen bij een ander woord dat tien plekken terug staat. Daarom laat een taalmodel elk woord naar alle eerdere woorden kijken en zelf bepalen welke belangrijk zijn. Dat heet aandacht. Ook hier zijn de gewichten gedeeld: het eerste woord en het duizendste woord gaan door dezelfde tabellen. Zo past dezelfde bouw op een korte én op een lange zin.", "A sentence is not a photo. A word can belong to another word that is ten places back. That is why a language model lets every word look at all earlier words and decide for itself which ones matter. That is called attention. Here too the weights are shared: the first word and the thousandth word go through the same tables. That way the same build fits a short sentence and a long one."],
      bouwer: ["Deze architectuur heet transformer. Als maker kies je hoeveel blokken je stapelt, hoe lang het rijtje getallen per woord is en hoeveel aandachtskoppen er per blok zijn. Een langere tekst kost meer rekenwerk, maar geen extra gewichten in de blokken.", "This architecture is called a transformer. As a maker you choose how many blocks you stack, how long the row of numbers per word is and how many attention heads there are per block. A longer text costs more computing work, but no extra weights in the blocks."],
      maker: ["Per blok: vier tabellen van d × d voor vraag, sleutel, waarde en uitgang. Het aantal koppen deelt d op, dus het verandert het aantal parameters niet: h koppen van d/h samen blijven d. Het rekenwerk van aandacht groeit met n² bij n stukjes tekst.", "Per block: four tables of d × d for query, key, value and output. The number of heads divides d, so it does not change the number of parameters: h heads of d/h together remain d. The computing work of attention grows with n² for n pieces of text."]
    },
    {
      kop: ["Een tabel: gewoon houden", "A table: keep it simple"],
      tekst: ["Heb je een lijst met metingen, zoals water, licht en warmte? Dan bestaat er geen links of rechts en geen vroeger of later. Een gewoon netwerk waarin alles met alles verbonden is, past dan prima. Vaak hoeft het niet eens een netwerk te zijn. Beslisbomen doen het bij zulke tabellen vaak net zo goed, met minder werk. Begin dus klein en maak het pas groter als meten laat zien dat het nodig is.", "Do you have a list of measurements, such as water, light and heat? Then there is no left or right and no earlier or later. An ordinary network in which everything is connected to everything suits that fine. Often it does not even have to be a network. Decision trees often do just as well on such tables, with less work. So start small and only make it bigger when measuring shows that it is needed."],
      bouwer: ["Vraag je altijd eerst af: hangt de volgorde of de plek ertoe? Schud in gedachten de kolommen van je gegevens door elkaar. Blijft de vraag dan even goed te beantwoorden, dan heb je geen venster of aandacht nodig.", "Always ask yourself first: does the order or the place matter? Shuffle the columns of your data in your mind. If the question can still be answered just as well, you need no window or attention."],
      maker: ["Een volledig verbonden laag is ongevoelig voor de volgorde van de kenmerken: een andere volgorde is alleen een andere volgorde van de kolommen van W. Een convolutie is dat juist niet.", "A fully connected layer is insensitive to the order of the features: a different order is just a different order of the columns of W. A convolution is not."]
    },
    {
      kop: ["Beginnen bij wat al bestaat", "Starting from what exists"],
      tekst: ["Bijna niemand verzint een vorm vanaf nul. Voor een nieuwe vraag kijk je eerst wat anderen bij zo’n soort vraag gebruikten. Voor foto’s een netwerk met filters, voor tekst een transformer, voor een tabel iets kleins. Dan pas ga je aan de grootte draaien. Vaak kun je zelfs de geleerde gewichten van een ander als begin gebruiken. Dat scheelt weken.", "Hardly anyone invents a shape from scratch. For a new question you first look at what others used for that kind of question. For photos a network with filters, for text a transformer, for a table something small. Only then do you start turning the size. Often you can even use the learned weights of someone else as a start. That saves weeks."],
      bouwer: ["De grenzen schuiven wel. Foto’s knipt men tegenwoordig ook in vakjes die als woorden door een transformer gaan. Dat werkt vooral goed als er heel veel voorbeelden zijn. Met weinig voorbeelden houden filters vaak hun voorsprong.", "The borders do shift. Photos are nowadays also cut into squares that go through a transformer like words. That works especially well when there are very many examples. With few examples, filters often keep their lead."],
      maker: ["De maker kiest dan bijvoorbeeld uit een familie: ResNet-18, 34 of 50 heeft dezelfde opzet met meer lagen. Zo verander je één knop, de grootte, terwijl de rest bewezen werkt.", "The maker then chooses from a family, for example: ResNet-18, 34 or 50 has the same set-up with more layers. That way you turn one knob, the size, while the rest is proven to work."]
    }
  ],
  proef: {
    w: "ai-vorm-andere-vormen-p",
    kop: ["Proefje: welke vorm past?", "Try it: which shape fits?"],
    tekst: ["Kies bij elke vraag de vorm waarmee een maker zou beginnen.", "For every question choose the shape a maker would start with."],
    opdracht: ["Let op één ding: doet de plek of de volgorde ertoe?", "Watch one thing: does the place or the order matter?"]
  },
  vragen: [
    {
      q: ["Waarom heeft een filter zo weinig parameters?", "Why does a filter have so few parameters?"],
      opts: [
        ["Het gebruikt overal dezelfde gewichten", "It uses the same weights everywhere"],
        ["Het bekijkt maar één hoek van de hele foto", "It looks at only one corner of the whole photo"],
        ["Het gooit de kleuren eerst helemaal weg", "It throws the colours away completely first"],
        ["Het slaat elke tweede foto over bij het oefenen", "It skips every second photo during practice"]
      ],
      a: 0,
      why: ["Een venster van 3 bij 3 heeft per kleur 9 gewichten. Die gaan de hele foto over.", "A window of 3 by 3 has 9 weights per colour. Those go across the whole photo."]
    },
    {
      q: ["Een filter kijkt naar kleurenfoto’s van 100 bij 100. Nu komen er foto’s van 200 bij 200. Hoeveel gewichten komen erbij?", "A filter looks at colour photos of 100 by 100. Now there are photos of 200 by 200. How many weights are added?"],
      opts: [
        ["Geen enkel", "None at all"],
        ["Vier keer zoveel", "Four times as many"],
        ["Twee keer zoveel", "Twice as many"],
        ["Eén per nieuw puntje", "One per new dot"]
      ],
      a: 0,
      why: ["Het venster blijft even groot en schuift alleen vaker. Dat kost meer rekenwerk, geen gewichten.", "The window stays the same size and just slides more often. That costs more computing work, not weights."]
    },
    {
      q: ["Zet in volgorde hoe een maker een netwerk voor een nieuwe vraag kiest.", "Put in order how a maker chooses a network for a new question."],
      opts: [
        ["Kijken wat voor gegevens het zijn", "Look at what kind of data it is"],
        ["Een vorm kiezen die daarbij past", "Choose a shape that suits it"],
        ["De grootte schatten en trainen", "Estimate the size and train"],
        ["Meten en de grootte bijstellen", "Measure and adjust the size"]
      ],
      why: ["De gegevens wijzen de vorm aan. Daarna pas zoek je de grootte, door te meten.", "The data points to the shape. Only then do you look for the size, by measuring."],
      kind: "order"
    }
  ],
  kern: [
    ["Bij foto’s schuift één klein venster over het hele beeld.", "With photos one small window slides across the whole image."],
    ["Bij tekst kijkt elk woord naar de eerdere woorden.", "With text every word looks at the earlier words."],
    ["Gedeelde gewichten schelen heel veel parameters.", "Shared weights save very many parameters."]
  ]
});
