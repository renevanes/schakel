import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-een-plaatje-in-stukjes",
  titel: ["Een plaatje in stukjes", "A picture in pieces"],
  doel: ["Knip een plaatje in vierkante stukjes voor een transformer en reken uit wat de maat van een stukje kost.", "Cut a picture into square pieces for a transformer and calculate what the size of a piece costs."],
  leer: ["Een transformer leest een plaatje als een rij stukjes, zoals woorden. Kleinere stukjes geven meer detail, maar het rekenwerk van aandacht groeit met het kwadraat van het aantal.", "A transformer reads a picture as a row of pieces, like words. Smaller pieces give more detail, but the computation of attention grows with the square of the number."],
  kaarten: [
    {
      kop: ["Een plaatje als rij woorden", "A picture as a row of words"],
      tekst: ["Een transformer verwerkt een rij: woorden in een zin. Om hem een plaatje te geven, knip je het in vierkante tegeltjes. Een plaatje van 224 bij 224 pixels in tegels van 16 bij 16 geeft 14 bij 14 = 196 tegels. Die leest de transformer als een zin van 196 woorden. Meer hoeft er aan de transformer niet te veranderen. Of een rij nu uit woorden komt of uit stukjes foto, het rekenwerk erna is precies hetzelfde.", "A transformer processes a row: words in a sentence. To give it a picture, you cut it into square tiles. A picture of 224 by 224 pixels in tiles of 16 by 16 gives 14 by 14 = 196 tiles. The transformer reads those as a sentence of 196 words. Nothing more has to change about the transformer. Whether a row comes from words or from pieces of a photo, the calculating afterwards is exactly the same."],
      bouwer: ["Dit heet een vision transformer (ViT), uit 2020, met de titel ‘een plaatje is 16 bij 16 woorden waard’. De tegels heten patches. Daarna werkt alles zoals bij een taalmodel: aandacht, voedingsblok, restverbindingen.", "This is called a vision transformer (ViT), from 2020, with the title ‘an image is worth 16 by 16 words’. The tiles are called patches. After that everything works as in a language model: attention, feed-forward block, residual connections."],
      maker: ["Er komt vaak een extra leeg token vooraan (het klassetoken), waarvan de laatste toestand het hele plaatje samenvat. Anders neemt men het gemiddelde over alle tegels. Het masker is er niet: elke tegel mag naar elke tegel kijken.", "There is often an extra empty token at the front (the class token), whose last state summarises the whole picture. Otherwise people take the average over all tiles. There is no mask: every tile may look at every tile."]
    },
    {
      kop: ["Elke tegel een rij getallen", "Every tile a row of numbers"],
      tekst: ["Een tegel van 16 bij 16 pixels met drie kleuren is 16 × 16 × 3 = 768 getallen. Die zet je achter elkaar en stuurt ze door één laag die er een rij van bijvoorbeeld 768 getallen van maakt: de embedding van die tegel. Daar tel je een plekrij bij op, zodat het model weet waar de tegel zat. Zonder die plekrij zou een gezicht met de mond boven de ogen er voor het model net zo uitzien.", "A tile of 16 by 16 pixels with three colours is 16 × 16 × 3 = 768 numbers. You put them in a row and send them through one layer that turns them into a row of, for example, 768 numbers: the embedding of that tile. You add a position row to it, so the model knows where the tile was. Without that position row a face with its mouth above its eyes would look just the same to the model."],
      bouwer: ["Die ene laag is hetzelfde als een filter van 16 bij 16 dat in stappen van 16 over het plaatje schuift. Een plaatje wordt zo in één klap een rij tokens, net zoals tekst door de tokenizer gaat.", "That one layer is the same as a filter of 16 by 16 that slides over the picture in steps of 16. A picture thus becomes a row of tokens in one go, just as text goes through the tokenizer."],
      maker: ["De plekrijen zijn meestal geleerd en tweedimensionaal te interpreteren: na het leren lijken rijen van buurtegels op elkaar. Bij een andere beeldmaat worden ze geïnterpoleerd, of men gebruikt een 2D-versie van roterende positiecodering.", "The position rows are usually learned and can be interpreted two-dimensionally: after learning, rows of neighbouring tiles resemble each other. At a different image size they are interpolated, or people use a 2D version of rotary position encoding."]
    },
    {
      kop: ["De maat van een tegel", "The size of a tile"],
      tekst: ["Kleinere tegels zien meer detail. Maar tegels van 8 geven 28 × 28 = 784 tegels, vier keer zo veel. Aandacht vergelijkt elke tegel met elke tegel, dus het rekenwerk wordt zestien keer zo groot. Tegels van 32 geven maar 49 tegels: snel, maar grof. 16 is een gangbaar midden. Kleine lettertjes op een foto gaan daarom vaak mis: ze zijn kleiner dan één tegel.", "Smaller tiles see more detail. But tiles of 8 give 28 × 28 = 784 tiles, four times as many. Attention compares every tile with every tile, so the computation becomes sixteen times as big. Tiles of 32 give only 49 tiles: fast, but coarse. 16 is a common middle. Small print in a photo therefore often goes wrong: it is smaller than one tile."],
      bouwer: ["Hetzelfde speelt bij een grotere foto: 448 bij 448 met tegels van 16 is weer 784 tegels. Daarom knippen modellen grote foto’s vaak in vakken die ze apart bekijken, met een kleine versie van het geheel erbij.", "The same applies to a bigger photo: 448 by 448 with tiles of 16 is again 784 tiles. That is why models often cut big photos into sections they look at separately, with a small version of the whole added."],
      maker: ["Aandacht in vensters (zoals bij de Swin-transformer) beperkt het vergelijken tot buurtegels en schuift de vensters per laag op; dan groeit het rekenwerk lineair. Tegels samenvoegen tussen lagen geeft een piramide zoals bij een filternetwerk.", "Attention in windows (as in the Swin transformer) limits comparing to neighbouring tiles and shifts the windows per layer; then the computation grows linearly. Merging tiles between layers gives a pyramid as in a filter network."]
    },
    {
      kop: ["Filters of aandacht", "Filters or attention"],
      tekst: ["Een filternetwerk kijkt eerst naar kleine stukjes en ziet pas diep in het netwerk het geheel. Het weet al dat buren bij elkaar horen. Een vision transformer kan vanaf laag één elke tegel met elke tegel vergelijken, maar moet zelf leren dat buren belangrijk zijn. Daarvoor heeft hij meer voorbeelden nodig. Met miljoenen foto’s haalt hij die achterstand in.", "A filter network first looks at small pieces and only sees the whole deep in the network. It already knows that neighbours belong together. A vision transformer can compare every tile with every tile from layer one, but has to learn by itself that neighbours matter. For that it needs more examples. With millions of photos it makes up that gap."],
      bouwer: ["Met een miljoen plaatjes wint het filternetwerk. Met honderden miljoenen wint de transformer: wat hij zelf leert, is dan beter dan wat het filternetwerk al wist. Dat ingebouwde weten heet een inductieve voorkeur.", "With a million pictures the filter network wins. With hundreds of millions the transformer wins: what it learns by itself is then better than what the filter network already knew. That built-in knowledge is called an inductive bias."],
      maker: ["Met sterke datavermeerdering en distillatie van een filternetwerk (DeiT) leert een ViT ook op een miljoen plaatjes goed. Moderne filternetwerken (ConvNeXt) halen met transformer-trucs weer vergelijkbare scores: het verschil zit vooral in schaal en recept.", "With strong data augmentation and distillation from a filter network (DeiT) a ViT also learns well on a million pictures. Modern filter networks (ConvNeXt) reach comparable scores again with transformer tricks: the difference lies mainly in scale and recipe."]
    },
    {
      kop: ["Ogen voor een taalmodel", "Eyes for a language model"],
      tekst: ["Een chatbot die foto’s kan lezen, gebruikt zo’n beeldtransformer. De tegels gaan door het beeldnetwerk en dan door een kleine vertaallaag naar de embeddings van het taalmodel. Daar staan ze tussen de woorden alsof het ook woorden zijn. Een foto kost zo honderden tot meer dan duizend tokens. Daarom kost een vraag met drie foto’s vaak meer dan een lang gesprek zonder.", "A chatbot that can read photos uses such an image transformer. The tiles go through the image network and then through a small translation layer to the embeddings of the language model. There they stand between the words as if they were words too. A photo costs hundreds to more than a thousand tokens this way. That is why a question with three photos often costs more than a long conversation without any."],
      bouwer: ["Eerst leert alleen de vertaallaag, met het beeld- en taalnetwerk vast, op plaatjes met onderschrift. Daarna leert alles samen op vragen over plaatjes. Kleine tekst op een foto lezen vraagt veel tegels, dus veel tokens.", "First only the translation layer learns, with the image and language networks fixed, on pictures with captions. After that everything learns together on questions about pictures. Reading small text in a photo needs many tiles, so many tokens."],
      maker: ["Sommige modellen voegen 2 × 2 tegels samen om tokens te besparen, of gebruiken een kleine set leerbare vragen die via aandacht een vast aantal tokens uit het beeld halen. Modellen die vanaf het begin met beeld en tekst samen leren, mengen alles in één netwerk.", "Some models merge 2 × 2 tiles to save tokens, or use a small set of learnable queries that extract a fixed number of tokens from the image via attention. Models that learn with image and text together from the start mix everything in one network."]
    },
    {
      kop: ["Leren zonder labels", "Learning without labels"],
      tekst: ["Je kunt een beeldtransformer ook laten oefenen zonder onderschriften. Verstop driekwart van de tegels en laat hem de verstopte tegels terugtekenen. Om dat goed te doen moet hij snappen wat er op het plaatje staat. Zo leert hij van plaatjes die niemand heeft beschreven. Probeer het zelf met een half bedekte foto van een hond: ook jij vult de rest in, omdat je weet hoe een hond eruitziet.", "You can also let an image transformer practise without captions. Hide three quarters of the tiles and let it draw the hidden tiles back. To do that well it has to understand what is in the picture. That way it learns from pictures nobody has described. Try it yourself with a half-covered photo of a dog: you fill in the rest too, because you know what a dog looks like."],
      bouwer: ["Dit heet een gemaskeerde autoencoder (MAE). Het lijkt op een taalmodel dat verstopte woorden raadt. Omdat beelden veel overbodige informatie hebben, moet je veel meer verstoppen dan bij tekst, anders is het te makkelijk.", "This is called a masked autoencoder (MAE). It resembles a language model that guesses hidden words. Because pictures contain a lot of redundant information, you have to hide much more than with text, otherwise it is too easy."],
      maker: ["Een andere aanpak (DINO) laat een leerling-netwerk hetzelfde zeggen als een leraar-netwerk over twee verschillend uitgeknipte stukken van hetzelfde plaatje. De leraar is een lopend gemiddelde van de leerling. De kenmerken die daaruit komen, scheiden voorwerpen opvallend goed.", "Another approach (DINO) lets a student network say the same as a teacher network about two differently cropped pieces of the same picture. The teacher is a running average of the student. The features that come out separate objects remarkably well."]
    },
    {
      kop: ["Grote foto’s in delen", "Large photos in parts"],
      tekst: ["Een beeldtransformer oefent vaak op kleine, vierkante plaatjes. Maar een foto van je telefoon is groot en langwerpig. Daarom knippen sommige chatbots zo’n foto eerst in een paar vierkante delen, en voegen ze er een kleine versie van de hele foto bij. Elk deel wordt tegels, en alle tegels gaan het taalmodel in. Een grote foto kost zo honderden tot duizenden stukjes.", "An image transformer often practises on small, square pictures. But a photo from your phone is large and oblong. That is why some chatbots first cut such a photo into a few square parts, and add a small version of the whole photo. Each part becomes tiles, and all the tiles go into the language model. A large photo can cost hundreds to thousands of pieces this way."],
      bouwer: ["Een foto wordt verdeeld in vakken op de maat die het beeldnetwerk kent, plus een verkleinde overzichtsversie. Zo blijven kleine letters leesbaar en weet het model toch hoe het geheel eruitziet. Meer vakken betekent meer detail, maar ook meer stukjes en dus meer rekenwerk.", "A photo is divided into blocks of the size the image network knows, plus a reduced overview version. That way small letters stay readable and the model still knows what the whole looks like. More blocks means more detail, but also more pieces and so more computation."],
      maker: ["Dynamische resolutie: het beeld wordt opgedeeld in tegels van bijvoorbeeld 336 × 336 met een miniatuur als globale context. Andere modellen werken met native resolutie en variabele aantallen patches. Het aantal visuele tokens schaalt met de oppervlakte en bepaalt kosten en latentie.", "Dynamic resolution: the image is split into tiles of, for example, 336 × 336 with a thumbnail as global context. Other models work at native resolution with variable numbers of patches. The number of visual tokens scales with the area and determines cost and latency."]
    }
  ],
  proef: {
    w: "diepTegels",
    kop: ["Proefje: kies de maat van een tegel", "Try it: choose the size of a tile"],
    tekst: ["Een plaatje van 224 bij 224. Kies hoe groot een tegel is en zie hoeveel tegels er komen, hoeveel getallen elke tegel heeft en hoeveel rekenwerk aandacht kost.", "A picture of 224 by 224. Choose how big a tile is and see how many tiles there are, how many numbers each tile has and how much computation attention costs."],
    opdracht: ["Kies de kleinste tegel die hooguit 200 tegels geeft.", "Choose the smallest tile that gives at most 200 tiles."]
  },
  vragen: [
    {
      q: ["Een plaatje van 224 × 224 in tegels van 32. Hoeveel tegels?", "A picture of 224 × 224 in tiles of 32. How many tiles?"],
      opts: [
        ["49", "49"],
        ["7", "7"],
        ["196", "196"],
        ["32", "32"]
      ],
      a: 0,
      why: ["224 ÷ 32 = 7, en 7 × 7 = 49.", "224 ÷ 32 = 7, and 7 × 7 = 49."]
    },
    {
      q: ["Je gaat van 196 naar 784 tegels. Hoeveel keer zo veel rekenwerk kost aandacht?", "You go from 196 to 784 tiles. How many times as much computation does attention cost?"],
      opts: [
        ["16 keer", "16 times"],
        ["4 keer", "4 times"],
        ["2 keer", "2 times"],
        ["784 keer", "784 times"]
      ],
      a: 0,
      why: ["Vier keer zo veel tegels, en elke tegel vergelijkt met elke: 4 × 4 = 16.", "Four times as many tiles, and every tile compares with every one: 4 × 4 = 16."]
    },
    {
      q: ["Waarom heeft een vision transformer meer voorbeelden nodig dan een filternetwerk?", "Why does a vision transformer need more examples than a filter network?"],
      opts: [
        ["Hij moet zelf leren dat buurtegels bij elkaar horen", "It must learn that neighbouring tiles belong together"],
        ["Hij kan maar één enkele kleur tegelijk zien", "It can only see one single colour at a time"],
        ["Hij gebruikt in zijn lagen geen gewichten", "It uses no weights at all in its layers"],
        ["Hij leest het hele plaatje van rechts naar links", "It reads the whole picture from right to left"]
      ],
      a: 0,
      why: ["Een filternetwerk heeft dat al ingebouwd. De transformer begint zonder die voorkennis.", "A filter network has that built in. The transformer starts without that prior knowledge."]
    },
    {
      q: ["Wat klopt er over plaatjes in een taalmodel?", "What is true about pictures in a language model?"],
      opts: [
        ["De tegels komen tussen de woorden te staan", "The tiles end up between the words"],
        ["Een kleine vertaallaag zet beeld om naar de embeddings van het taalmodel", "A small translation layer converts the image to the embeddings of the language model"],
        ["Kleine tekst lezen vraagt veel tegels", "Reading small text needs many tiles"],
        ["Een foto kost altijd precies één token", "A photo always costs exactly one token"],
        ["Het taalmodel leest de pixels één voor één", "The language model reads the pixels one by one"]
      ],
      a: [0, 1, 2],
      why: ["Beeldtokens staan tussen de woorden na een vertaallaag, en meer detail kost meer tegels. Een foto is honderden tokens, en pixels gaan per tegel, niet los.", "Image tokens stand between the words after a translation layer, and more detail costs more tiles. A photo is hundreds of tokens, and pixels go per tile, not separately."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een vision transformer leest een plaatje als een rij tegels, zoals woorden.", "A vision transformer reads a picture as a row of tiles, like words."],
    ["Half zo grote tegels geven vier keer zo veel tegels en zestien keer zo veel rekenwerk.", "Tiles half as big give four times as many tiles and sixteen times as much computation."],
    ["Beeldtokens kunnen tussen de woorden van een taalmodel staan.", "Image tokens can stand between the words of a language model."]
  ]
});
