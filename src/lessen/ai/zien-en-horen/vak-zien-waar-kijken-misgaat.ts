import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-zien-waar-kijken-misgaat",
  titel: ["Waar kijken misgaat", "Where looking goes wrong"],
  doel: ["Ontdek welke vragen over plaatjes modellen nog vaak fout doen, en hoe je dat opvangt.", "Discover which questions about pictures models still often get wrong, and how you catch that."],
  leer: ["Modellen die kijken, zien veel, maar tellen slecht, verwarren links en rechts, zien soms dingen die er niet zijn en missen kleine details. Laat een model aanwijzen waar het iets ziet, maak scherpe foto’s, stel geen sturende vragen en kijk belangrijke dingen zelf na.", "Models that look see a lot, but count badly, confuse left and right, sometimes see things that are not there and miss small details. Let a model point out where it sees something, take sharp photos, do not ask leading questions and check important things yourself."],
  kaarten: [
    {
      kop: ["Tellen is lastig", "Counting is hard"],
      tekst: ["Vraag een model hoeveel appels er op een foto liggen, en bij meer dan een stuk of zes gaat het vaak mis. Het ziet de appels wel, maar houdt slecht bij welke het al geteld heeft. Mensen wijzen daarbij aan, en modellen leren dat nu ook. Je kunt het helpen door te vragen om elke appel eerst te noemen met zijn plek: linksboven, midden, enzovoort. Dan telt het een lijstje, en dat gaat beter dan in één keer een getal noemen.", "Ask a model how many apples are in a photo, and with more than about six it often goes wrong. It does see the apples, but keeps poor track of which it has already counted. People point while doing that, and models are now learning that too. You can help by asking it to first name each apple with its place: top left, middle, and so on. Then it counts a list, and that goes better than naming a number at once."],
      bouwer: ["Modellen die eerst elk voorwerp aanwijzen met een punt en dan tellen, doen het veel beter. Het aanwijzen werkt als kladblok voor het tellen.", "Models that first point at every object with a dot and then count do much better. The pointing works as a scratchpad for the counting."],
      maker: ["Beeldtokens zijn grover dan losse voorwerpen; voorwerpen die klein zijn of elkaar overlappen, vallen in dezelfde tegel. Aanwijzen met plekken in pixels of tellen per uitsnede maakt het tellen expliciet.", "Image tokens are coarser than separate objects; objects that are small or overlap fall in the same tile. Pointing with spots in pixels or counting per crop makes counting explicit."]
    },
    {
      kop: ["Links, rechts, voor en achter", "Left, right, in front and behind"],
      tekst: ["Een model zegt soms dat de kat links van de stoel zit, terwijl hij rechts zit. Hoe dingen ten opzichte van elkaar staan, is lastiger dan wat er te zien is. Vooral bij vragen over diepte en richting gaan modellen nog vaak de mist in. Er zit ook een valstrik in de vraag: links voor jou, of links voor de persoon op de foto? Zeg er dus bij van wie je uitgaat, bijvoorbeeld: links in beeld.", "A model sometimes says the cat sits left of the chair, while it sits on the right. How things stand relative to each other is harder than what can be seen. Especially with questions about depth and direction models still often go wrong. There is a trap in the question too: left for you, or left for the person in the photo? So say whose side you mean, for example: on the left of the picture."],
      bouwer: ["In de bijschriften waarmee modellen leren, staat zelden aan welke kant iets staat. Daarom wordt dit apart getraind, met voorbeelden waarin de plaats er echt toe doet.", "The captions models learn from rarely say on which side something is. That is why this is trained separately, with examples where the position really matters."],
      maker: ["Beeldencoders die getraind zijn door beeld en tekst te koppelen, letten vooral op wat er is, niet waar. Testsets met gespiegelde paren, zoals de kat links of rechts, laten zien dat modellen daar vaak bijna gokken.", "Image encoders trained by linking image and text mainly pay attention to what is there, not where. Test sets with mirrored pairs, like the cat left or right, show that models often almost guess there."]
    },
    {
      kop: ["Zien wat er niet is", "Seeing what is not there"],
      tekst: ["Een model kan dingen beschrijven die er niet op staan. Op een foto van een keuken noemt het soms een koelkast, omdat die er meestal staat. Het vult aan wat het verwacht, net zoals een taalmodel soms een feit verzint. De vraag ‘welke kleur heeft de koelkast?’ maakt het nog erger, want die doet alsof er een staat. Vraag dus liever eerst: staat er een koelkast op de foto?", "A model can describe things that are not in the picture. In a photo of a kitchen it sometimes mentions a fridge, because there usually is one. It fills in what it expects, just like a language model sometimes makes up a fact. The question ‘what colour is the fridge?’ makes it even worse, because it pretends there is one. So rather ask first: is there a fridge in the photo?"],
      bouwer: ["Vraag daarom niet welke koelkast er staat, maar of er een koelkast staat. Een sturende vraag maakt de kans op verzinnen groter.", "So do not ask which fridge is there, but whether there is a fridge. A leading question makes the chance of making things up larger."],
      maker: ["Men meet dit door te vragen naar voorwerpen die wel of niet in het beeld staan, en te tellen hoe vaak het model ja zegt op wat er niet is. Training met zulke nee-voorbeelden verlaagt dat.", "This is measured by asking about objects that are or are not in the image, and counting how often the model says yes to what is not there. Training with such no-examples lowers that."]
    },
    {
      kop: ["Kleine details en vage foto’s", "Small details and blurry photos"],
      tekst: ["Een klein bordje in de verte, een getal op een display of een vage foto in het donker: hier haakt een model sneller af dan jij. Het gokt dan liever dan te zeggen dat het niet te lezen is. Maak voor zulke vragen een scherpe foto van dichtbij. Het komt doordat de foto voor het rekenen kleiner gemaakt wordt: wat bij jou nog net leesbaar is, is er dan al uit verdwenen.", "A small sign in the distance, a number on a display or a blurry photo in the dark: here a model gives up sooner than you. It then prefers to guess rather than say it cannot be read. For such questions take a sharp photo from close by. It happens because the photo is made smaller for the calculations: what is just readable to you has then already disappeared."],
      bouwer: ["Inzoomen helpt het model ook: een uitsnede van het bordje geeft veel meer tegels per letter. Sommige assistenten zoomen zelf in met een hulpmiddel.", "Zooming in helps the model too: a crop of the sign gives many more tiles per letter. Some assistants zoom in themselves with a tool."],
      maker: ["Bij een vaste invoermaat valt een klein detail binnen één tegel. Een agent die uitsneden mag maken en opnieuw kijkt, beantwoordt detailvragen veel beter. Dat heet ook wel denken met beelden.", "With a fixed input size a small detail falls within one tile. An agent that may make crops and look again answers detail questions much better. That is also called thinking with images."]
    },
    {
      kop: ["Nakijken wat het ziet", "Checking what it sees"],
      tekst: ["Gebruik een model dat kijkt als snelle hulp, niet als getuige. Laat het bij belangrijke dingen aanwijzen waar het iets ziet, en kijk zelf of dat klopt. Voor medische foto’s, schade aan een auto of bewijs blijft een mens met verstand van zaken nodig. Een goede proef: stel dezelfde vraag nog eens in andere woorden. Krijg je twee verschillende antwoorden, dan zag het model het eigenlijk niet.", "Use a model that looks as a quick helper, not as a witness. For important things let it point out where it sees something, and check yourself whether that is right. For medical images, damage to a car or evidence a person with expertise remains necessary. A good test: ask the same question again in other words. If you get two different answers, the model did not really see it."],
      bouwer: ["Een aanwijzing met een kader is makkelijk te controleren: staat het kader echt om de appel? Een antwoord met alleen tekst kun je veel moeilijker nakijken.", "A pointer with a box is easy to check: is the box really around the apple? An answer with only text is much harder to check."],
      maker: ["In toepassingen vraagt men uitvoer in een vaste vorm, met kaders en een zekerheid, en legt men twijfelgevallen aan een mens voor. Meet de prestaties op je eigen beelden, niet alleen op openbare testsets.", "In applications people ask for output in a fixed form, with boxes and a certainty, and put doubtful cases before a person. Measure the performance on your own images, not only on public test sets."]
    },
    {
      kop: ["Een simpele test met lijnen", "A simple test with lines"],
      tekst: ["Onderzoekers tekenden twee lijnen en vroegen modellen hoe vaak ze elkaar kruisen. Ook: raken deze twee rondjes elkaar? Een kind ziet het in een tel. Toch zaten sterke modellen er vaak naast. Ze kunnen een foto heel goed beschrijven, maar precies kijken naar eenvoudige vormen is iets anders. Beschrijven en nauwkeurig meten zijn dus twee verschillende vaardigheden.", "Researchers drew two lines and asked models how often they cross. Also: do these two circles touch? A child sees it in a moment. Yet strong models were often wrong. They can describe a photo very well, but looking precisely at simple shapes is something else. So describing and measuring precisely are two different skills."],
      bouwer: ["Het beeldnetwerk maakt van het plaatje een samenvatting in tegels, gericht op wat er te zien is. Precieze plaatsen en kleine overlappingen gaan daarbij deels verloren. Het taalmodel moet dan raden, en kiest vaak een antwoord dat bij plaatjes in het algemeen past.", "The image network turns the picture into a summary in tiles, aimed at what can be seen. Exact positions and small overlaps are partly lost in the process. The language model then has to guess, and often picks an answer that fits pictures in general."],
      maker: ["Het onderzoek ‘Vision language models are blind’ (2024) toonde lage scores op taken als lijnkruisingen tellen, overlappende cirkels en omcirkelde letters. Late fusie via een beeld-encoder verliest fijne geometrie. Hogere resolutie en tools zoals inzoomen of code verbeteren dit.", "The study ‘Vision language models are blind’ (2024) showed low scores on tasks such as counting line crossings, overlapping circles and circled letters. Late fusion via an image encoder loses fine geometry. Higher resolution and tools such as zooming in or code improve this."]
    }
  ],
  proef: {
    w: "zienMis",
    kop: ["Gaat dit vaak mis?", "Does this often go wrong?"],
    tekst: ["Kies bij elke vraag over een foto of een model het vaak fout doet, of meestal goed.", "For each question about a photo, choose whether a model often gets it wrong, or usually right."],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Wat helpt een model het meest bij het tellen van veel voorwerpen?", "What helps a model most when counting many objects?"],
      opts: [
        ["Eerst elk voorwerp aanwijzen en dan tellen", "First pointing at every object and then counting"],
        ["De foto in zwart-wit omzetten", "Converting the photo to black and white"],
        ["Het antwoord zo snel mogelijk geven", "Giving the answer as fast as possible"],
        ["De foto kleiner maken zodat alles erop past", "Making the photo smaller so everything fits"]
      ],
      a: 0,
      why: ["Aanwijzen werkt als kladblok voor het tellen.", "Pointing works as a scratchpad for counting."]
    },
    {
      q: ["Welke vraag maakt de kans op verzinnen het grootst?", "Which question makes the chance of making things up largest?"],
      opts: [
        ["Welke koelkast staat er in deze keuken?", "Which fridge is in this kitchen?"],
        ["Staat er een koelkast in deze keuken?", "Is there a fridge in this kitchen?"],
        ["Wat zie je allemaal in deze keuken?", "What do you see in this kitchen?"],
        ["Welke kleur hebben de muren hier?", "What colour are the walls here?"]
      ],
      a: 0,
      why: ["Een sturende vraag gaat ervan uit dat er een koelkast is.", "A leading question assumes there is a fridge."]
    },
    {
      q: ["Hoe controleer je makkelijk wat een model op een foto aanwijst?", "How do you easily check what a model points out in a photo?"],
      opts: [
        ["Laat het een kader tekenen en kijk of dat klopt", "Let it draw a box and see whether it is right"],
        ["Vraag het model hoe zeker het is", "Ask the model how sure it is"],
        ["Stel dezelfde vraag aan een ander model", "Ask the same question to another model"],
        ["Lees alleen het antwoord heel goed", "Only read the answer very carefully"]
      ],
      a: 0,
      why: ["Een kader kun je zelf met je ogen nakijken.", "A box you can check yourself with your own eyes."]
    }
  ],
  kern: [
    ["Tellen, links en rechts en kleine details gaan vaak mis.", "Counting, left and right and small details often go wrong."],
    ["Een model vult soms aan wat er meestal staat.", "A model sometimes fills in what is usually there."],
    ["Laat het aanwijzen waar het iets ziet en kijk zelf na.", "Let it point out where it sees something and check it yourself."]
  ]
});
