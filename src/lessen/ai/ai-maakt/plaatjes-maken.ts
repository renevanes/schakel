import { les } from '../../les.ts';

export default les({
  slug: "ai-plaatjes-maken",
  titel: ["Hoe AI een plaatje maakt", "How AI makes a picture"],
  doel: ["Ontdek hoe een plaatjesmaker uit ruis stap voor stap een beeld maakt dat past bij jouw zin.", "Discover how a picture maker builds an image step by step out of noise that fits your sentence."],
  leer: ["Een plaatjesmaker begint met ruis en haalt die in veel kleine stappen weg. Bij elke stap stuurt jouw zin mee. Hij leerde dat van miljoenen plaatjes met een bijschrift, en daarom maakt hij soms rare fouten.", "A picture maker starts with noise and removes it in many small steps. At every step your sentence steers along. It learned that from millions of pictures with a caption, and that is why it sometimes makes strange mistakes."],
  kaarten: [
    {
      kop: ["Beginnen met sneeuw", "Starting with snow"],
      tekst: ["Een plaatjesmaker tekent niet zoals jij, met een potlood van links naar rechts. Hij begint met een vlak vol willekeurige puntjes, zoals sneeuw op een oude tv. Daarna haalt hij die ruis in een paar tientallen stappen weg. Na elke stap lijkt het beeld een beetje meer op iets: eerst vlekken, dan vormen, dan details. Het lijkt op vormen zien in de wolken.", "A picture maker does not draw like you, with a pencil from left to right. It starts with a surface full of random dots, like snow on an old television. Then it removes that noise in a few dozen steps. After every step the image looks a bit more like something: first blobs, then shapes, then details. It is like seeing shapes in the clouds."],
      bouwer: ["Elke stap is een kleine schatting: welk deel van dit beeld is ruis? Dat deel haalt het model weg, en dan schat het opnieuw. Het vakwoord voor zo’n model is diffusiemodel. Meer stappen geven vaak een netter beeld, maar je wacht ook langer.", "Every step is a small estimate: which part of this image is noise? The model removes that part, and then it estimates again. The technical name for such a model is a diffusion model. More steps often give a cleaner picture, but you also wait longer."],
      maker: ["Dit heet een diffusiemodel. Het netwerk voorspelt bij elke stap de ruis in het beeld en trekt een deel daarvan af. Omdat je met andere willekeurige ruis begint, krijg je bij dezelfde zin steeds een ander plaatje.", "This is called a diffusion model. At every step the network predicts the noise in the image and subtracts part of it. Because you start with different random noise, you get a different picture each time for the same sentence."]
    },
    {
      kop: ["Hoe het dat leerde", "How it learned that"],
      tekst: ["Om ruis te leren weghalen, deden de makers het omgekeerde. Ze namen miljoenen gewone plaatjes en voegden er steeds meer ruis aan toe. Het model kreeg dan een plaatje met ruis te zien en moest raden welke ruis erbij was gedaan. Na heel veel oefenen kan het dat zo goed, dat het uit pure ruis een nieuw plaatje kan maken. Kapotmaken was hier dus de les.", "To learn to remove noise, the makers did the opposite. They took millions of ordinary pictures and added more and more noise to them. The model was then shown a noisy picture and had to guess which noise had been added. After a great deal of practice it does that so well that it can make a new picture out of pure noise. So here the breaking was the lesson."],
      bouwer: ["Ruis toevoegen is makkelijk en kan een computer zelf. Zo heb je zonder mensen eindeloos veel oefenvoorbeelden. Bij elk voorbeeld is het goede antwoord bekend, want de computer weet precies welke ruis hij er zelf bij deed.", "Adding noise is easy and a computer can do it by itself. That gives you endless practice examples without people. For each example the right answer is known, because the computer knows exactly which noise it added itself."],
      maker: ["Het verlies is het verschil tussen de echte ruis en de geschatte ruis. Het netwerk wordt bijgesteld tot dat verschil klein is, voor alle hoeveelheden ruis tussen bijna schoon en helemaal ruis.", "The loss is the difference between the real noise and the estimated noise. The network is adjusted until that difference is small, for all amounts of noise between almost clean and pure noise."]
    },
    {
      kop: ["Jouw zin stuurt mee", "Your sentence steers along"],
      tekst: ["Hoe weet het model dat je een kat op een fiets wilt? Bij het leren hoorde bij elk plaatje een bijschrift. Het model leerde dus ruis weghalen terwijl het de zin erbij las. Als jij een zin typt, duwt die zin elke stap een beetje in de richting van beelden die bij zulke woorden passen. Eén ander woord, zoals ‘waterverf’ in plaats van ‘foto’, geeft daarom meteen een heel ander plaatje.", "How does the model know you want a cat on a bike? During learning every picture came with a caption. So the model learned to remove noise while reading the sentence alongside. When you type a sentence, that sentence pushes every step a little in the direction of images that fit such words. So one different word, such as ‘watercolour’ instead of ‘photo’, immediately gives a quite different picture."],
      bouwer: ["Een apart stuk van het model zet jouw zin om in getallen die de betekenis vangen. Die getallen gaan bij elke stap mee.", "A separate part of the model turns your sentence into numbers that capture the meaning. Those numbers go along at every step."],
      maker: ["De tekst wordt gecodeerd door een tekstmodel en via aandacht in het netwerk gestopt. Vaak rekent het model twee keer per stap, met en zonder zin, en versterkt het verschil, zodat het beeld beter bij de zin past.", "The text is encoded by a text model and fed into the network through attention. Often the model computes twice per step, with and without the sentence, and amplifies the difference, so that the image fits the sentence better."]
    },
    {
      kop: ["Waarom er soms zes vingers zijn", "Why there are sometimes six fingers"],
      tekst: ["Een plaatjesmaker weet niet wat een hand is. Hij weet alleen hoe plaatjes met handen er meestal uitzien. Handen staan op foto’s in duizend houdingen, vaak half verstopt. Daarom gingen vingers, tekst op borden en spiegelbeelden lang mis. Nieuwere modellen doen het beter, maar rare details blijven een aanwijzing dat iets gemaakt is. Tel dus gerust even mee.", "A picture maker does not know what a hand is. It only knows what pictures with hands usually look like. Hands appear in photos in a thousand poses, often half hidden. That is why fingers, text on signs and reflections went wrong for a long time. Newer models do better, but strange details remain a clue that something was made. So feel free to count along."],
      bouwer: ["Het model telt niet. Het maakt iets dat er handachtig uitziet, en daarbij kan een vinger te veel of te weinig ontstaan. Bij tekst in beeld speelt hetzelfde: het model tekent lettervormen, zonder het woord eerst te spellen.", "The model does not count. It makes something that looks hand-like, and in doing so a finger too many or too few can appear. The same goes for text in a picture: the model draws letter shapes, without spelling the word first."],
      maker: ["Kleine details beslaan maar een paar puntjes van het beeld en tellen bij het leren weinig mee. Grotere modellen, meer plaatjes en betere bijschriften verkleinen dit, maar een garantie is er niet.", "Small details cover only a few dots of the image and count for little during learning. Bigger models, more pictures and better captions reduce this, but there is no guarantee."]
    },
    {
      kop: ["Van wie zijn de plaatjes?", "Whose pictures are they?"],
      tekst: ["De miljoenen plaatjes om van te leren kwamen vaak van internet, ook werk van tekenaars en fotografen die nooit toestemming gaven. Daarover lopen rechtszaken. Een gemaakt plaatje kan ook op het werk van een bekende maker lijken. En een nepfoto van een echt persoon kan veel schade doen. Wie een plaatje maakt, vertelt eerlijk dat het met AI gemaakt is.", "The millions of pictures to learn from often came from the internet, including work by illustrators and photographers who never gave permission. There are lawsuits about that. A made picture can also resemble the work of a well-known maker. And a fake photo of a real person can do a lot of harm. Whoever makes a picture says honestly that it was made with AI."],
      bouwer: ["Sommige makers trainen alleen op plaatjes waarvoor ze betaald of toestemming gekregen hebben. Vraag je af welke dienst je kiest.", "Some makers train only on pictures they paid for or got permission for. Ask yourself which service you choose."],
      maker: ["Diensten zetten steeds vaker een onzichtbaar watermerk of een label met de herkomst in het bestand. De Europese AI-regels vragen dat gemaakte beelden als zodanig te herkennen zijn.", "Services increasingly put an invisible watermark or a label with the origin in the file. The European AI rules ask that made images can be recognised as such."]
    }
  ],
  proef: {
    w: "ai-kern-p-plaatje",
    kop: ["Van ruis naar plaatje", "From noise to picture"],
    tekst: ["Hoe gaat een plaatjesmaker te werk, van jouw zin tot het plaatje? Zet de stappen in de goede volgorde.", "How does a picture maker work, from your sentence to the picture? Put the steps in the right order."],
    opdracht: ["Zet alle stappen goed.", "Get all the steps right."]
  },
  vragen: [
    {
      q: ["Waarmee begint een plaatjesmaker?", "What does a picture maker start with?"],
      opts: [
        ["Een vlak vol ruis", "A surface full of noise"],
        ["Een schets met een potlood", "A sketch with a pencil"],
        ["Het bovenste rijtje puntjes, dan de rest", "The top row of dots, then the rest"],
        ["Een foto die hij op internet zoekt", "A photo it looks up on the internet"]
      ],
      a: 0,
      why: ["Hij haalt ruis in stappen weg tot er een plaatje staat.", "It removes noise in steps until there is a picture."]
    },
    {
      q: ["Hoe leerde het model ruis weghalen?", "How did the model learn to remove noise?"],
      opts: [
        ["Door te raden welke ruis erbij was gedaan", "By guessing which noise had been added"],
        ["Doordat mensen elk plaatje natekenden", "Because people redrew every picture"],
        ["Door regels over vormen en kleuren", "Through rules about shapes and colours"],
        ["Door alleen naar bijschriften zonder plaatje te kijken", "By looking only at captions without a picture"]
      ],
      a: 0,
      why: ["Makers voegden ruis toe aan echte plaatjes en het model leerde die ruis te schatten.", "Makers added noise to real pictures and the model learned to estimate that noise."]
    },
    {
      q: ["Waarom kan een gemaakt plaatje een hand met zes vingers hebben?", "Why can a made picture have a hand with six fingers?"],
      opts: [
        ["Het model weet niet wat een hand is", "The model does not know what a hand is"],
        ["De maker heeft het zo ingesteld", "The maker set it up that way"],
        ["Er staan zes vingers in de bijschriften", "There are six fingers in the captions"],
        ["Dat doet het om nep te laten herkennen", "It does that so fakes can be recognised"]
      ],
      a: 0,
      why: ["Het maakt iets dat er handachtig uitziet, zonder te tellen.", "It makes something that looks hand-like, without counting."]
    }
  ],
  kern: [
    ["Een plaatjesmaker haalt ruis in kleine stappen weg.", "A picture maker removes noise in small steps."],
    ["Je zin stuurt elke stap mee, dankzij plaatjes met bijschriften.", "Your sentence steers every step, thanks to pictures with captions."],
    ["Rare details en eerlijk vermelden helpen nep te herkennen.", "Strange details and honest labelling help recognise fakes."]
  ]
});
