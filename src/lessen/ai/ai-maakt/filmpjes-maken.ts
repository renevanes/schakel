import { les } from '../../les.ts';

export default les({
  slug: "ai-filmpjes-maken",
  titel: ["Hoe AI een filmpje maakt", "How AI makes a video"],
  doel: ["Ontdek hoe AI bewegende beelden maakt die van beeld tot beeld kloppen, en waar dat nog misgaat.", "Discover how AI makes moving images that fit together from frame to frame, and where that still goes wrong."],
  leer: ["Een filmpjesmaker werkt als een plaatjesmaker, maar met veel beelden tegelijk die samen moeten kloppen. Dat kost enorm veel rekenwerk. Soms gaat natuurkunde mis: dingen verdwijnen of lopen door elkaar.", "A video maker works like a picture maker, but with many frames at once that must fit together. That costs an enormous amount of computing. Sometimes physics goes wrong: things disappear or run through each other."],
  kaarten: [
    {
      kop: ["Een filmpje is veel plaatjes", "A video is many pictures"],
      tekst: ["Een filmpje bestaat uit losse beelden die snel na elkaar komen, vaak 24 of 30 per seconde. Tien seconden film zijn dus honderden plaatjes. Die moeten niet alleen elk mooi zijn, ze moeten ook bij elkaar passen: dezelfde persoon, hetzelfde licht, een bal die netjes verder rolt. Dat maakt filmpjes veel moeilijker dan één plaatje. Je oog ziet elke hapering.", "A video consists of separate frames that come quickly one after the other, often 24 or 30 per second. Ten seconds of film are therefore hundreds of pictures. They must not only each look good, they must also fit together: the same person, the same light, a ball that rolls on neatly. That makes videos much harder than one picture. Your eye sees every hiccup."],
      bouwer: ["Als je elk plaatje los zou maken, zou alles flikkeren en steeds een beetje anders zijn. Dat een beeld klopt met de beelden ervoor en erna, heet samenhang in de tijd. Hoe langer het filmpje, hoe moeilijker dat wordt.", "If you made every picture separately, everything would flicker and be a bit different each time. When a frame matches the frames before and after it, that is called consistency over time. The longer the video, the harder that gets."],
      maker: ["Daarom behandelt het model het hele filmpje als één blok: breedte, hoogte en tijd. Het haalt de ruis uit alle beelden tegelijk weg, zodat ze op elkaar afgestemd blijven.", "That is why the model treats the whole video as one block: width, height and time. It removes the noise from all frames at once, so that they stay matched to each other."]
    },
    {
      kop: ["Blokjes in ruimte en tijd", "Blocks in space and time"],
      tekst: ["Om dat te kunnen, knipt het model het filmpje in kleine blokjes: een stukje beeld van een paar beelden lang. Elk blokje kan via aandacht naar alle andere blokjes kijken, ook naar blokjes van een seconde eerder of later. Zo weet een blokje met een hand dat die hand een moment geleden nog een kopje vasthield. Zo blijft het kopje een kopje, ook als er iemand voorlangs loopt.", "To do that, the model cuts the video into small blocks: a piece of image a few frames long. Every block can look at all other blocks through attention, including blocks from a second earlier or later. That way a block with a hand knows that this hand was holding a cup a moment ago. That way the cup stays a cup, even if someone walks past it."],
      bouwer: ["Het is dezelfde aandacht als in een taalmodel, alleen kijken de stukjes nu door ruimte en tijd. Het rekenwerk groeit wel hard: twee keer zoveel blokjes betekent vier keer zoveel vergelijkingen. Daarom zijn gemaakte filmpjes vaak kort.", "It is the same attention as in a language model, only now the pieces look through space and time. The work does grow fast: twice as many blocks means four times as many comparisons. That is why generated videos are often short."],
      maker: ["Eerst comprimeert een apart netwerk het filmpje tot een veel kleiner blok getallen. De ruis-stappen gebeuren in dat kleine blok, en pas aan het eind wordt het weer een filmpje op volle grootte. Anders zou het rekenwerk niet te betalen zijn.", "First a separate network compresses the video into a much smaller block of numbers. The noise steps happen in that small block, and only at the end does it become a full-size video again. Otherwise the computing would be unaffordable."]
    },
    {
      kop: ["Waar natuurkunde misgaat", "Where physics goes wrong"],
      tekst: ["Een filmpjesmaker heeft geen natuurkunde geleerd. Hij heeft gezien hoe dingen er in filmpjes meestal uitzien. Daarom zie je soms een glas dat door een tafel zakt, een hond met een vijfde poot, of iemand die een hap neemt terwijl het koekje heel blijft. Hoe langer het filmpje, hoe groter de kans op zulke fouten. Let maar eens op water, handen en dingen die achter elkaar verdwijnen.", "A video maker has not learned physics. It has seen how things usually look in videos. That is why you sometimes see a glass sinking through a table, a dog with a fifth leg, or someone taking a bite while the biscuit stays whole. The longer the video, the greater the chance of such mistakes. Just watch water, hands and things that disappear behind each other."],
      bouwer: ["Zulke fouten zijn handig om nep te herkennen. Kijk naar handen, tekst, spiegels en dingen die achter iets langs gaan.", "Such mistakes are handy for recognising fakes. Look at hands, text, mirrors and things that pass behind something."],
      maker: ["Makers noemen zo’n model soms een wereld in de computer, omdat het iets van de echte wereld moet snappen. Of het echt oorzaak en gevolg leert of alleen patronen, is een open vraag onder onderzoekers.", "Makers sometimes call such a model a world simulator, because it must understand something about the world. Whether it really learns cause and effect or only patterns is an open question among researchers."]
    },
    {
      kop: ["Duur en traag", "Expensive and slow"],
      tekst: ["Een filmpje van een paar seconden maken kost veel meer rekenwerk dan een plaatje of een tekst. Daarom zijn filmpjesmakers vaak beperkt tot korte stukjes, moet je soms even wachten, en betaal je er meer voor. Ook het stroomverbruik is flink hoger. Een lange film met een verhaal maak je nog niet met één zin. Wie toch iets langers wil, plakt losse stukjes achter elkaar.", "Making a video of a few seconds costs much more computing than a picture or a text. That is why video makers are often limited to short pieces, you sometimes have to wait a while, and you pay more for it. The electricity use is also much higher. You do not yet make a long film with a story from one sentence. Anyone who wants something longer sticks separate clips together."],
      bouwer: ["Makers van films gebruiken AI vooral voor losse stukjes: een achtergrond, een effect, een eerste schets van een scène.", "Film makers use AI mainly for separate bits: a background, an effect, a first sketch of a scene."],
      maker: ["Het rekenwerk groeit met het aantal blokjes, en aandacht tussen alle blokjes groeit nog sneller. Twee keer zo lang is dus meer dan twee keer zo duur, tenzij het model slim alleen naar de buurt kijkt.", "The computing grows with the number of blocks, and attention between all blocks grows even faster. Twice as long is therefore more than twice as expensive, unless the model cleverly looks only at the neighbourhood."]
    },
    {
      kop: ["Zien is geen geloven", "Seeing is not believing"],
      tekst: ["Gemaakte filmpjes zien er steeds echter uit. Een filmpje van een politicus die iets zegt, of van een ramp die nooit gebeurde, gaat snel rond. Vraag je bij een opvallend filmpje af: wie heeft het als eerste gedeeld, staat het ook bij een betrouwbare nieuwsbron, en klopt de plek? Grote diensten zetten een label op gemaakte filmpjes, maar dat label verdwijnt soms bij doorsturen.", "Made videos look more and more real. A video of a politician saying something, or of a disaster that never happened, spreads quickly. With a striking video ask yourself: who shared it first, is it also at a reliable news source, and does the place match? Big services put a label on made videos, but that label sometimes disappears when forwarded."],
      bouwer: ["Andersom kan iemand een echt filmpje ook nep noemen om er zelf vanaf te komen. Ook daarom tellen meerdere bronnen.", "The other way round, someone can also call a real video fake to get off the hook. That is another reason why several sources count."],
      maker: ["Een label in het bestand legt vast met welk apparaat of welke dienst een beeld is gemaakt en bewerkt. Het werkt alleen als camera’s, apps en sites het allemaal bewaren.", "A label in the file records with which device or which service an image was made and edited. It only works if cameras, apps and sites all keep it."]
    }
  ],
  proef: {
    w: "ai-kern-p-filmpje",
    kop: ["Waar kijk je naar?", "What do you look at?"],
    tekst: ["Je ziet een opvallend filmpje voorbijkomen. Welke aanwijzingen zeggen iets over echt of gemaakt, en welke niet?", "You see a striking video go by. Which clues say something about real or made, and which do not?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Waarom is een filmpje maken moeilijker dan een plaatje?", "Why is making a video harder than a picture?"],
      opts: [
        ["De beelden moeten bij elkaar passen", "The frames must fit together"],
        ["Filmpjes hebben altijd geluid nodig", "Videos always need sound"],
        ["Er bestaan geen filmpjes om van te leren", "There are no videos to learn from"],
        ["Een filmpje is maar één klein plaatje", "A video is just one small picture"]
      ],
      a: 0,
      why: ["Honderden beelden moeten dezelfde persoon, hetzelfde licht en vloeiende beweging tonen.", "Hundreds of frames must show the same person, the same light and smooth movement."]
    },
    {
      q: ["Waarom zakt in een gemaakt filmpje soms een glas door de tafel?", "Why does a glass sometimes sink through the table in a made video?"],
      opts: [
        ["Het model kent geen natuurkunde, alleen patronen", "The model knows no physics, only patterns"],
        ["De tafel was in het echt ook kapot", "The table was really broken too"],
        ["Het filmpje is te kort", "The video is too short"],
        ["Dat is expres om het grappig te maken", "That is on purpose to make it funny"]
      ],
      a: 0,
      why: ["Het heeft gezien hoe dingen er meestal uitzien, niet hoe ze werken.", "It has seen how things usually look, not how they work."]
    },
    {
      q: ["Zet de stappen van een filmpjesmaker in de goede volgorde.", "Put the steps of a video maker in the right order."],
      opts: [
        ["Je beschrijft de scène", "You describe the scene"],
        ["Het model begint met een blok ruis", "The model starts with a block of noise"],
        ["Het haalt in stappen ruis weg uit alle beelden tegelijk", "It removes noise in steps from all frames at once"],
        ["Het kleine blok wordt een filmpje op volle grootte", "The small block becomes a full-size video"]
      ],
      why: ["Van zin naar ruis, ruis weghalen, en pas aan het eind op volle grootte.", "From sentence to noise, removing noise, and only at the end at full size."],
      kind: "order"
    }
  ],
  kern: [
    ["Een filmpjesmaker haalt ruis weg uit alle beelden tegelijk.", "A video maker removes noise from all frames at once."],
    ["Het kent patronen, geen natuurkunde, dus soms gaat het mis.", "It knows patterns, not physics, so sometimes it goes wrong."],
    ["Bij een opvallend filmpje kijk je naar bron en plek, niet alleen naar het beeld.", "With a striking video you look at source and place, not only at the image."]
  ]
});
