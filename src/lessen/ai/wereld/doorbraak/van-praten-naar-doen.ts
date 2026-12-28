import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-van-praten-naar-doen",
  titel: ["Van praten naar doen", "From talking to doing"],
  doel: ["Ontdek wat er na de eerste chatbots kwam: beelden uit ruis, eiwitten, modellen die eerst nadenken en hulpjes die zelf werken.", "Discover what came after the first chatbots: images from noise, proteins, models that think first and helpers that work by themselves."],
  leer: ["Na 2020 ging AI van tekst naar beeld, wetenschap, nadenken en zelf handelen. Het tempo is nieuw, maar de vragen zijn oud. Wie de geschiedenis kent, herkent beloftes, meetlatten en teleurstellingen sneller.", "After 2020 AI went from text to images, science, reasoning and acting by itself. The pace is new, but the questions are old. If you know the history, you recognise promises, yardsticks and disappointments sooner."],
  kaarten: [
    {
      kop: ["Beelden uit ruis", "Images from noise"],
      tekst: ["In 2014 liet Ian Goodfellow twee netwerken tegen elkaar spelen. Het ene maakte neppe foto’s, het andere moest ze ontmaskeren, en zo werden ze allebei beter: een GAN. De eerste gezichten waren vage vlekken, vijf jaar later kon je ze niet meer van echt onderscheiden. Daarna kwam een andere methode: begin met ruis, zoals sneeuw op een oude tv, en haal die stap voor stap weg. In 2022 kon iedereen zo een plaatje maken door een zin te typen.", "In 2014 Ian Goodfellow had two networks play against each other. One made fake photos, the other had to expose them, and that made both of them better: a GAN. The first faces were vague blots, five years later you could no longer tell them from real ones. Then came another method: start with noise, like snow on an old tv, and remove it step by step. In 2022 anyone could make a picture that way by typing a sentence."],
      bouwer: ["De methode met ruis heet een diffusiemodel. Daarmee kwam ook de vraag wie de maker is. Kunstenaars zagen hun stijl terug in plaatjes, zonder dat iemand ze iets had gevraagd.", "The method with noise is called a diffusion model. With it came the question of who the maker is. Artists saw their style come back in pictures, without anyone having asked them."],
      maker: ["Een diffusiemodel krijgt een plaatje met ruis en voorspelt die ruis; trek je hem eraf, dan blijft een iets schoner beeld over. De tekst stuurt elke stap via aandacht, vaak met CLIP, dat beeld en taal naast elkaar legt.", "A diffusion model gets a picture with noise and predicts that noise; if you subtract it, a slightly cleaner image remains. The text steers every step through attention, often with CLIP, which puts images and language side by side."]
    },
    {
      kop: ["Een puzzel uit de biologie", "A puzzle from biology"],
      tekst: ["Je lichaam draait op eiwitten: lange kettingen die zich opvouwen tot een precieze vorm. Die vorm bepaalt wat ze doen, maar hem uitzoeken kostte vaak jaren in een lab. Vijftig jaar lang zochten onderzoekers een manier om hem te voorspellen. In 2020 deed AlphaFold dat bijna zo goed als een meting. Daarna kwamen de vormen van ongeveer 200 miljoen eiwitten gratis online. In 2024 kregen twee makers ervoor de Nobelprijs voor de Scheikunde.", "Your body runs on proteins: long chains that fold into a precise shape. That shape determines what they do, but finding it out often took years in a lab. For fifty years researchers looked for a way to predict it. In 2020 AlphaFold did that almost as well as a measurement. After that the shapes of about 200 million proteins went online for free. In 2024 two of the makers received the Nobel Prize in Chemistry for it."],
      bouwer: ["Ook hier was er een meetlat: een wedstrijd waarbij eiwitten met een nog geheime vorm werden voorspeld. En ook hier lag er een schat aan voorbeelden klaar, door duizenden onderzoekers in vijftig jaar verzameld.", "Here too there was a yardstick: a contest in which proteins with a shape that was still secret were predicted. And here too a treasure of examples lay ready, collected by thousands of researchers over fifty years."],
      maker: ["De wedstrijd heet CASP en is er sinds 1994. AlphaFold 2 haalde in 2020 een middenscore van 92 op 100. Het gebruikt aandacht tussen paren bouwstenen. David Baker kreeg de andere helft van de prijs, voor nieuwe eiwitten ontwerpen.", "The contest is called CASP and has existed since 1994. In 2020 AlphaFold 2 reached a median score of 92 out of 100. It uses attention between pairs of building blocks. David Baker received the other half of the prize, for designing new proteins."]
    },
    {
      kop: ["Eerst nadenken, dan antwoorden", "Think first, then answer"],
      tekst: ["Chatbots flapten er altijd meteen een antwoord uit. In september 2024 kwam OpenAI met een model dat eerst een lange kladversie schrijft, terugkijkt en fouten verbetert. In januari 2025 deed het Chinese DeepSeek iets vergelijkbaars, en gaf de gewichten vrij zodat iedereen ermee aan de slag kon. Een halfjaar later haalde een model van Google goudniveau op de moeilijkste wiskundewedstrijd voor scholieren: vijf van de zes opgaven goed.", "Chatbots always blurted out an answer at once. In September 2024 OpenAI came with a model that first writes a long rough draft, looks back and corrects mistakes. In January 2025 the Chinese DeepSeek did something similar, and released the weights so that anyone could get to work with them. Half a year later a model from Google reached gold level at the hardest maths contest for school pupils: five of the six problems right."],
      bouwer: ["Een jaar eerder haalde Google nog zilver, en toen moesten mensen de opgaven eerst vertalen naar computertaal en duurde het dagen. Nu las het model gewoon de tekst en was het klaar binnen de tijd van de leerlingen.", "A year earlier Google still got silver, and back then people first had to translate the problems into computer language and it took days. Now the model simply read the text and finished within the pupils’ time."],
      maker: ["Het ging om 35 van de 42 punten, tegen 28 een jaar eerder. Denkmodellen leren met beloning op opgaven die je kunt nakijken. Dat brengt twee oude lijnen bij elkaar: het taalmodel en het leren door te spelen.", "It was 35 of the 42 points, against 28 a year earlier. Reasoning models learn with rewards on problems that can be checked. That brings two old lines together: the language model and learning by playing."]
    },
    {
      kop: ["Van praten naar zelf werken", "From talking to working"],
      tekst: ["Een chatbot geeft een antwoord en stopt. Een agent krijgt een doel en werkt door: hij zoekt iets op, maakt een bestand, test het en probeert opnieuw als het misgaat. Vanaf 2025 schrijven zulke agents hele stukken software. Onderzoekers meten hoe lang een klus voor een mens duurt die een agent nog aankan. In 2019 was dat een paar seconden, begin 2025 ongeveer een uur, en het verdubbelde elke zeven maanden. Shakey deed in 1970 al hetzelfde: doel, plan, doen.", "A chatbot gives an answer and stops. An agent gets a goal and keeps working: it looks something up, makes a file, tests it and tries again if it goes wrong. Since 2025 such agents have been writing whole pieces of software. Researchers measure how long a job takes a person that an agent can still handle. In 2019 that was a few seconds, early in 2025 about an hour, and it doubled every seven months. Shakey already did the same in 1970: goal, plan, do."],
      bouwer: ["Zo’n meting gaat over klussen die je goed kunt nakijken, en over een kans van 50 procent dat het lukt. Voor echt werk is dat te weinig. Een mens die meekijkt blijft dus nodig, vooral bij stappen die je niet terug kunt draaien.", "Such a measurement is about jobs that are easy to check, and about a 50 percent chance of success. For real work that is too little. So a person watching along remains necessary, especially for steps you cannot undo."],
      maker: ["De meting van METR uit maart 2025 zet de tijdshorizon uit op een logaritmische as; tussen 2019 en 2025 is dat bijna een rechte lijn. Of die lijn doorloopt, weet niemand. In 1960 leek vooruitgang ook vanzelf te gaan.", "The measurement by METR from March 2025 plots the time horizon on a logarithmic axis; between 2019 and 2025 that is almost a straight line. Nobody knows whether that line continues. In 1960 progress also seemed to come by itself."]
    },
    {
      kop: ["Een patroon dat terugkomt", "A pattern that returns"],
      tekst: ["Wat zie je als je alles naast elkaar legt? Eerst komt er een nieuw idee, dan een groot succes op één meetlat, dan hoge verwachtingen, en dan blijkt de echte wereld lastiger. Soms volgt er een winter, soms niet. Ook nu steken bedrijven enorme bedragen in AI en vragen mensen zich af of dat goed gaat. Niemand weet het antwoord. Maar na elke golf bleef er iets over wat we nu heel gewoon vinden, zoals navigatie, spamfilters en vertalen.", "What do you see if you put everything side by side? First comes a new idea, then a big success on one yardstick, then high expectations, and then the real world turns out to be harder. Sometimes a winter follows, sometimes not. Now too companies are putting enormous amounts into AI and people wonder whether that will go well. Nobody knows the answer. But after every wave something remained that we now find quite ordinary, such as navigation, spam filters and translation."],
      bouwer: ["Zodra iets werkt, noemen we het geen AI meer. Dat heet het AI-effect. Een routeplanner was ooit toponderzoek en is nu een app. Misschien vindt iemand over twintig jaar een chatbot net zo gewoon.", "As soon as something works, we stop calling it AI. That is called the AI effect. A route planner was once top research and is now an app. Perhaps someone will find a chatbot just as ordinary in twenty years."],
      maker: ["Een verschil met 1974 en 1987: AI wordt nu door honderden miljoenen mensen gebruikt en levert geld op. Een overeenkomst: ook toen dachten kenners dat het deze keer anders was. Geschiedenis voorspelt niet, maar geeft je wel de goede vragen.", "One difference from 1974 and 1987: AI is now used by hundreds of millions of people and earns money. One similarity: back then experts also thought this time was different. History does not predict, but it does give you the right questions."]
    }
  ],
  proef: {
    w: "ai-hist-van-praten-naar-doen-p",
    kop: ["Proefje: oud idee, nieuwe vorm", "Try it: old idea, new form"],
    tekst: ["Iets van nu heeft vaak een voorganger. Hoort het bij nu of bij vroeger?", "Something from today often has a forerunner. Does it belong to now or to the past?"],
    opdracht: ["Leg elk voorbeeld bij voor 1990 of na 2010.", "Put each example with before 1990 or after 2010."]
  },
  vragen: [
    {
      q: ["Hoe werkt een diffusiemodel dat plaatjes maakt?", "How does a diffusion model that makes pictures work?"],
      opts: [
        ["Het begint met ruis en haalt die stap voor stap weg", "It starts with noise and removes it step by step"],
        ["Het zoekt op internet een plaatje dat er goed op lijkt en kopieert dat", "It looks for a picture on the internet that is similar and copies that"],
        ["Het plakt stukjes van twee foto’s aan elkaar", "It glues pieces of two photos together"],
        ["Het vraagt een kunstenaar om hulp", "It asks an artist for help"]
      ],
      a: 0,
      why: ["Elke stap maakt het beeld een beetje schoner, en de tekst stuurt welke kant het op gaat.", "Every step makes the image a little cleaner, and the text steers which way it goes."]
    },
    {
      q: ["Wat is het verschil tussen een chatbot en een agent?", "What is the difference between a chatbot and an agent?"],
      opts: [
        ["Een agent werkt met een doel door tot het af is", "An agent keeps working on a goal until it is done"],
        ["Een agent heeft geen model nodig, een chatbot juist altijd wel", "An agent does not need a model, whereas a chatbot always does"],
        ["Een chatbot kan alleen met plaatjes werken", "A chatbot can only work with pictures"],
        ["Een agent maakt nooit een fout", "An agent never makes a mistake"]
      ],
      a: 0,
      why: ["Hij kijkt zijn eigen werk na en probeert opnieuw als het misgaat. Fouten maakt hij ook, dus iemand moet meekijken.", "It checks its own work and tries again if it goes wrong. It makes mistakes too, so someone has to watch along."]
    },
    {
      q: ["Wat laat de geschiedenis van AI zien?", "What does the history of AI show?"],
      opts: [
        ["Een succes op één meetlat zegt nog weinig over de echte wereld", "A success on one yardstick says little about the real world"],
        ["Na een golf blijven er vaak nuttige dingen over", "After a wave useful things often remain"],
        ["Kenners voorspellen altijd precies wat er gaat gebeuren", "Experts always predict exactly what is going to happen"],
        ["Elke golf eindigt met het verdwijnen van alle AI", "Every wave ends with all AI disappearing"]
      ],
      a: [0, 1],
      why: ["Zoekmethodes, spamfilters en vertaalprogramma’s kwamen uit eerdere golven en zijn nu heel gewoon.", "Search methods, spam filters and translation programs came from earlier waves and are now quite ordinary."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Na 2020 ging AI van tekst ook naar beeld, wetenschap en zelf werken.", "After 2020 AI went from text to images, science and working by itself as well."],
    ["Nieuwe AI brengt vaak oude ideeën bij elkaar.", "New AI often brings old ideas together."],
    ["Beloftes en teleurstellingen wisselen elkaar af, maar elke golf laat iets na.", "Promises and disappointments alternate, but every wave leaves something behind."]
  ]
});
