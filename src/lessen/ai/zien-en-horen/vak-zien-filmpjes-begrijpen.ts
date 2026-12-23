import { les } from '../../les';

export default les({
  slug: "ai-vak-zien-filmpjes-begrijpen",
  titel: ["Filmpjes begrijpen", "Understanding videos"],
  doel: ["Ontdek hoe een model een filmpje bekijkt, en waarom het niet elk beeld ziet.", "Discover how a model watches a video, and why it does not see every frame."],
  leer: ["Een filmpje is een rij foto’s. Een model kiest er bijvoorbeeld één per seconde uit, want elke foto kost honderden woordstukjes. Zo mist het snelle dingen. Met het geluid erbij kan het vertellen wie wat zei en wanneer, en lange video’s samenvatten. Modellen kunnen ook zelf filmpjes maken.", "A video is a row of photos. A model picks, for example, one per second, because every photo costs hundreds of tokens. That way it misses fast things. With the sound included it can tell who said what and when, and summarise long videos. Models can also make videos themselves."],
  kaarten: [
    {
      kop: ["Een film is een rij foto’s", "A film is a row of photos"],
      tekst: ["Een filmpje is een rij foto’s achter elkaar, vaak dertig per seconde. Een model dat kijkt, kan niet elke foto bekijken: dan wordt de rij veel te lang. Daarom pakt het er bijvoorbeeld één per seconde uit. Reken maar uit: een minuut film is zo’n 1800 foto’s, en elke foto kost al honderden woordstukjes. Met één per seconde blijven er zestig over, en dat past wel.", "A video is a row of photos one after another, often thirty per second. A model that looks cannot view every photo: then the row gets far too long. That is why it picks, for example, one per second. Just work it out: a minute of film is about 1800 photos, and each photo already costs hundreds of tokens. With one per second sixty are left, and that does fit."],
      bouwer: ["Elke uitgekozen foto kost honderden woordstukjes. Een filmpje van een minuut met één beeld per seconde is zo al tienduizenden woordstukjes.", "Every chosen photo costs hundreds of tokens. A one-minute video with one frame per second is so already tens of thousands of tokens."],
      maker: ["Bij 1 beeld per seconde en 258 tokens per beeld kost een minuut 60 × 258 ≈ 15.500 tokens, een uur bijna een miljoen. Daarom verkleinen modellen de beelden van een video en voegen ze naburige beelden samen.", "At 1 frame per second and 258 tokens per frame a minute costs 60 × 258 ≈ 15,500 tokens, an hour almost a million. That is why models shrink the frames of a video and merge neighbouring frames."]
    },
    {
      kop: ["Wat er tussen de beelden gebeurt", "What happens between the frames"],
      tekst: ["Door maar één beeld per seconde te nemen, mist het model wat er snel gebeurt: een bal die net de lijn raakt, een vinger die een knop indrukt. Voor zulke vragen moet je dichter op elkaar liggende beelden nemen, van een kort stuk. Het is als een film bekijken door steeds even je ogen open te doen: het verhaal snap je wel, de goocheltruc mis je. Zeg er daarom bij rond welke tijd het gebeurt.", "By taking only one frame per second, the model misses what happens fast: a ball that just touches the line, a finger that presses a button. For such questions you have to take frames that are closer together, from a short piece. It is like watching a film by opening your eyes only now and then: you follow the story, but you miss the magic trick. So mention around what time it happens."],
      bouwer: ["Het is een ruil tussen hoe lang en hoe precies. Lange filmpjes bekijk je met weinig beelden per seconde, korte momenten met veel.", "It is a trade between how long and how precise. Long videos you watch with few frames per second, short moments with many."],
      maker: ["Systemen zoeken eerst grof het juiste stuk, bijvoorbeeld via het geluid of de ondertitels, en bekijken dat stuk daarna met meer beelden per seconde. Zo blijft het aantal tokens beperkt.", "Systems first roughly look for the right piece, for example through the sound or the subtitles, and then view that piece with more frames per second. That way the number of tokens stays limited."]
    },
    {
      kop: ["Geluid en beeld samen", "Sound and picture together"],
      tekst: ["Bij een filmpje hoort geluid: wat mensen zeggen, muziek, een deur die dichtslaat. Een model dat ook hoort, kan vertellen wie wat zei en wat er toen te zien was. Zo kun je een lange video doorzoeken op een zin die iemand uitsprak. De twee helpen elkaar ook: zie je een hond en hoor je geblaf, dan is de vraag snel beantwoord. Alleen als iemand buiten beeld praat, raadt het model soms verkeerd wie het was.", "A video comes with sound: what people say, music, a door slamming. A model that also hears can tell who said what and what could be seen at that moment. That way you can search a long video for a sentence someone said. The two also help each other: if you see a dog and hear barking, the question is soon answered. Only when someone speaks out of view does the model sometimes guess wrongly who it was."],
      bouwer: ["Het gesproken deel wordt vaak omgezet in tekst met tijden erbij. Het model koppelt dan elk stuk tekst aan de beelden van dat moment.", "The spoken part is often converted into text with times added. The model then links every piece of text to the frames of that moment."],
      maker: ["Beeldtokens en geluids- of teksttokens staan op volgorde van tijd door elkaar in één rij, met tijdsaanduidingen ertussen. Zo kan het model antwoorden met een tijdstip, zoals: op 3:12 valt de vaas.", "Image tokens and sound or text tokens are mixed in one row in order of time, with time stamps in between. That way the model can answer with a moment, like: at 3:12 the vase falls."]
    },
    {
      kop: ["Een filmpje samengevat", "A video summarised"],
      tekst: ["Een veelgebruikte toepassing is samenvatten: wat gebeurt er in deze les van een uur, wat werd er besloten in de vergadering? Een model dat kijkt en hoort, maakt in een paar minuten een overzicht met tijden, zodat je meteen naar het goede stuk kunt. Klik wel even naar zo’n tijd toe voordat je iets doorvertelt. Een samenvatting laat altijd iets weg, en soms is dat net het zinnetje waar het om ging.", "A common application is summarising: what happens in this hour-long lesson, what was decided in the meeting? A model that looks and hears makes an overview with times in a few minutes, so you can go straight to the right part. Do click to such a time before you pass something on. A summary always leaves something out, and sometimes that is just the sentence that mattered."],
      bouwer: ["Controleer belangrijke dingen in het stuk zelf. Een samenvatting kan iets weglaten of net verkeerd verbinden, zoals een besluit aan de verkeerde persoon toeschrijven.", "Check important things in the part itself. A summary can leave something out or connect it slightly wrongly, like attributing a decision to the wrong person."],
      maker: ["Lange video’s worden vaak in stukken samengevat en daarna samengevoegd: eerst per stuk, dan het geheel. Tijdsaanduidingen in de samenvatting maken het nakijken snel.", "Long videos are often summarised in pieces and then combined: first per piece, then the whole. Time stamps in the summary make checking quick."]
    },
    {
      kop: ["Beelden maken die bewegen", "Making pictures that move"],
      tekst: ["Modellen kunnen ook zelf filmpjes maken uit een zin. Dat werkt met dezelfde aanpak als bij plaatjes, ruis weghalen, maar dan voor veel beelden tegelijk die bij elkaar moeten passen. Lastig is dat een voorwerp niet zomaar van vorm mag veranderen. Let bij zo’n filmpje eens op handen, op tekst op de achtergrond en op dingen die achter iemand langs gaan. Daar gaat het nog het vaakst mis.", "Models can also make videos themselves from a sentence. That works with the same approach as with pictures, removing noise, but for many frames at once that have to fit together. The hard part is that an object may not simply change shape. In such a film, watch the hands, the text in the background and things that pass behind someone. That is where it still goes wrong most often."],
      bouwer: ["Zo’n model haalt ruis weg uit een blok van beelden door de tijd heen. Het moet leren dat dingen blijven bestaan als ze achter iets verdwijnen, en dat dingen naar beneden vallen.", "Such a model removes noise from a block of frames over time. It has to learn that things keep existing when they disappear behind something, and that things fall downwards."],
      maker: ["Videomodellen werken op stukjes in ruimte én tijd, in een samengeperste vorm van het beeld. Natuurkundige fouten, zoals een glas dat door de tafel zakt, blijven een bekende zwakte; men meet ze met aparte testsets.", "Video models work on pieces in space and time, in a compressed form of the image. Physical mistakes, like a glass sinking through the table, remain a known weakness; they are measured with separate test sets."]
    },
    {
      kop: ["Reken mee: een uur film", "Work it out: an hour of film"],
      tekst: ["Stel dat een model één beeldje per seconde bekijkt, en elk beeldje kost 258 stukjes. Een filmpje van een minuut is dan 60 × 258: zo’n 15.000 stukjes. Een film van een uur is 3600 beeldjes, ruim 900.000 stukjes. Dat past alleen in de grootste vensters. Daarom kijken modellen bij lange video’s nog minder vaak, of maken ze de beeldjes kleiner.", "Suppose a model looks at one frame per second, and each frame costs 258 pieces. A one-minute video is then 60 × 258: about 15,000 pieces. A film of an hour is 3600 frames, over 900,000 pieces. That only fits in the largest windows. That is why models look even less often at long videos, or make the frames smaller."],
      heel: ['bouwer'], bouwer: ["60 × 258 = 15.480 stukjes per minuut, en 3600 × 258 = 928.800 per uur. Geluid komt er nog bij. Wie een lange video wil laten samenvatten, kan het model beter per stuk laten werken en daarna de samenvattingen samenvoegen.", "60 × 258 = 15,480 pieces per minute, and 3600 × 258 = 928,800 per hour. Sound comes on top. If you want a long video summarised, it is better to let the model work piece by piece and then merge the summaries."],
      maker: ["Bij bemonstering op 1 fps en 258 tokens per frame kost een uur video ongeveer 9,3 × 10⁵ tokens, plus audiotokens. Lange video vraagt contexten van een miljoen tokens, lagere framerates, token-compressie per frame of hiërarchische samenvatting.", "At sampling of 1 fps and 258 tokens per frame an hour of video costs about 9.3 × 10⁵ tokens, plus audio tokens. Long video requires contexts of a million tokens, lower frame rates, token compression per frame or hierarchical summarisation."]
    }
  ],
  proef: {
    w: "zienFilm",
    kop: ["Hoeveel beelden?", "How many frames?"],
    tekst: ["Reken uit hoeveel beelden het model uit een filmpje bekijkt.", "Work out how many frames the model looks at from a video."],
    opdracht: ["Reken vier keer goed.", "Calculate right four times."]
  },
  vragen: [
    {
      q: ["Waarom bekijkt een model niet alle dertig beelden per seconde?", "Why does a model not look at all thirty frames per second?"],
      opts: [
        ["Elk beeld kost honderden woordstukjes, te veel", "Every frame costs hundreds of tokens, too many"],
        ["Omdat de meeste beelden van een filmpje zwart zijn", "Because most frames of a video are black"],
        ["Omdat een model maar één kleur per beeld ziet", "Because a model only sees one colour per frame"],
        ["Omdat filmpjes zonder geluid niet te lezen zijn", "Because videos without sound cannot be read"]
      ],
      a: 0,
      why: ["Minder beelden houden het aantal tokens beperkt.", "Fewer frames keep the number of tokens limited."]
    },
    {
      q: ["Bij welke vraag mist een model met één beeld per seconde het snelst iets?", "With which question does a model with one frame per second miss something fastest?"],
      opts: [
        ["Raakte de bal net de lijn?", "Did the ball just touch the line?"],
        ["Welke kleur heeft de bank in de kamer?", "What colour is the sofa in the room?"],
        ["Hoeveel mensen zitten er aan tafel?", "How many people are sitting at the table?"],
        ["Speelt het filmpje zich buiten af?", "Does the video take place outside?"]
      ],
      a: 0,
      why: ["Snelle momenten vallen tussen de beelden.", "Fast moments fall between the frames."]
    },
    {
      q: ["Hoe kan een model antwoorden met een tijdstip in een filmpje?", "How can a model answer with a moment in a video?"],
      opts: [
        ["Er staan tijdsaanduidingen tussen de beeld- en teksttokens", "There are time stamps between the image and text tokens"],
        ["Het telt de seconden hardop mee", "It counts the seconds out loud"],
        ["Het kijkt op de klok in de hoek van het beeld", "It looks at the clock in the corner of the picture"],
        ["Het raadt een tijdstip dat logisch klinkt", "It guesses a moment that sounds logical"]
      ],
      a: 0,
      why: ["Beeld, geluid en tekst staan op volgorde van tijd in één rij.", "Image, sound and text are in one row in order of time."]
    }
  ],
  kern: [
    ["Een model bekijkt maar een paar beelden per seconde uit een film.", "A model only looks at a few frames per second from a film."],
    ["Wat snel gebeurt tussen twee beelden, mist het.", "What happens fast between two frames, it misses."],
    ["Met geluid erbij kan het een lange film samenvatten.", "With sound added it can summarise a long film."]
  ]
});
