import { les } from '../../les.ts';

export default les({
  slug: "app-klankkleur",
  titel: ["Klankkleur en boventonen", "Tone colour and overtones"],
  doel: ["Ontdek waarom een piano en een fluit op dezelfde noot toch anders klinken.", "Discover why a piano and a flute on the same note still sound different."],
  leer: ["Bijna elk geluid is een grondtoon met boventonen erbovenop. Welke boventonen en hoe sterk, bepaalt de klankkleur. Je oor en een computer kunnen een geluid uit elkaar halen in losse tonen.", "Almost every sound is a fundamental with overtones on top. Which overtones and how strong decides the tone colour. Your ear and a computer can split a sound into separate tones."],
  kaarten: [
    {
      kop: ["Dezelfde toon, ander geluid", "Same tone, different sound"],
      tekst: ["Speel dezelfde noot op een piano, een gitaar en een fluit. De toonhoogte is gelijk, en toch hoor je meteen welk instrument het is. Dat verschil heet de klankkleur. Je hersenen zijn daar heel goed in: aan één woord door de telefoon hoor je al wie er belt. Ook het begin telt mee. Knip je de eerste tik van een pianotoon weg, dan herkennen veel mensen de piano ineens niet meer.", "Play the same note on a piano, a guitar and a flute. The pitch is the same, and yet you hear straight away which instrument it is. That difference is called the tone colour. Your brain is very good at this: from one word on the phone you can tell who is calling. The beginning counts too. If you cut off the first tick of a piano tone, many people suddenly no longer recognise the piano."],
      bouwer: ["Klankkleur hangt af van de vorm van de golf. Twee geluiden met dezelfde frequentie en dezelfde amplitude kunnen toch een heel andere golfvorm hebben.", "Tone colour depends on the shape of the wave. Two sounds with the same frequency and the same amplitude can still have a very different wave shape."],
      maker: ["Naast de golfvorm telt ook hoe een toon begint en wegsterft. De aanzet van een piano is een korte klap, een orgeltoon begint zacht en blijft gelijk. Elektronische instrumenten bootsen dat na met een eigen verloop voor het begin, het midden en het eind.", "Besides the wave shape, how a tone starts and fades also counts. The attack of a piano is a short strike, an organ tone starts softly and stays level. Electronic instruments imitate that with their own curve for the start, the middle and the end."]
    },
    {
      kop: ["Boventonen", "Overtones"],
      tekst: ["Een snaar trilt niet alleen als geheel, maar ook in twee helften, in drie stukken, in vier. Elk stuk geeft een eigen, hogere toon. Die extra tonen heten boventonen. Samen met de grondtoon maken ze de klank. Ze liggen niet zomaar ergens: bij een grondtoon van 100 keer per seconde horen 200, 300, 400 en zo verder. Bij een bel passen ze minder netjes, en daarom klinkt een bel wat vreemd en zweverig.", "A guitar string does not only vibrate as a whole, but also in two halves, in three parts, in four. Each part gives its own, higher tone. Those extra tones are called overtones. Together with the fundamental they make the sound. They are not just anywhere: with a lowest tone of 100 times per second come 200, 300, 400 and so on. With a bell they fit less neatly, and that is why a bell sounds a bit strange and floating."],
      bouwer: ["Boventonen liggen op 2, 3, 4 keer de grondfrequentie. Bij een a van 440 Hz zijn dat 880, 1320 en 1760 Hz. Welke boventonen er zijn en hoe sterk, bepaalt de klankkleur.", "Overtones lie at 2, 3, 4 times the base frequency. For an A of 440 Hz that is 880, 1320 and 1760 Hz. Which overtones there are and how strong decides the tone colour."],
      maker: ["Een snaar met vaste uiteinden kan alleen trillen als er een heel aantal halve golflengtes op past, dus op n keer de grondfrequentie. Een klarinet, een buis die aan één kant dicht is, heeft vooral de oneven boventonen; daardoor klinkt hij hol.", "A guitar string with fixed ends can only vibrate if a whole number of half wavelengths fits on it, so at n times the base frequency. A clarinet, a tube closed at one end, has mostly the odd overtones; that is why it sounds hollow."]
    },
    {
      kop: ["Geluid uit elkaar halen", "Taking sound apart"],
      tekst: ["Je kunt elk geluid uit elkaar halen in losse tonen, zoals een prisma licht uit elkaar haalt in een regenboog. Een computer doet dat tientallen keren per seconde. Dan zie je een staafje per toonhoogte: hoe hoger het staafje, hoe sterker die toon. Zo’n rij staafjes heet een spectrum. Een fluit geeft maar een paar staafjes, een bekken een heel woud.", "You can take every sound apart into separate tones, just as a prism splits light into a rainbow. A computer does that dozens of times per second. Then you see a bar for each pitch: the taller the bar, the stronger that tone. Such a row of bars is called a spectrum. A flute gives only a few bars, a cymbal a whole forest."],
      bouwer: ["Zo’n overzicht van tonen en hun sterkte heet een spectrum. Een muziekapp met dansende staafjes laat een spectrum zien. Een spectrogram zet de spectra in de tijd achter elkaar: zo ziet een spraakherkenner je woorden.", "Such an overview of tones and their strength is called a spectrum. A music app with dancing bars shows a spectrum. A spectrogram puts the spectra one after another in time: that is how a speech recogniser sees your words."],
      maker: ["De wiskunde hierachter is van Joseph Fourier: elke golf die zich herhaalt, is een som van sinussen. Een computer rekent het spectrum uit op blokjes van bijvoorbeeld 1024 metingen, met een slimme snelle methode.", "The mathematics behind this is by Joseph Fourier: every wave that repeats is a sum of sines. A computer works out the spectrum on blocks of for example 1024 measurements, with a clever fast method."]
    },
    {
      kop: ["Klinkers zijn boventonen", "Vowels are overtones"],
      tekst: ["Zeg aaa en daarna ooo, op dezelfde toonhoogte. De grondtoon blijft gelijk, maar je mond verandert van vorm. Daardoor worden andere boventonen sterker. Zo maak je met één stem alle klinkers. Je mond en keel werken als een ruimte die sommige tonen laat meezingen en andere dempt. Dat gebeurt ook als je fluistert: dan is er geen grondtoon, en toch versta je welke klinker het is.", "Say aaa and then ooo, at the same pitch. The fundamental stays the same, but your mouth changes shape. That makes other overtones stronger. That is how you make all the vowels with one voice. Your mouth and throat work like a room that lets some tones sing along and dampens others. This also happens when you whisper: there is no main tone, and yet you can tell which vowel it is."],
      bouwer: ["Je mond en keel werken als een klankkast die sommige boventonen versterkt. Voor elke klinker liggen die versterkte stukken op een eigen plek in het spectrum.", "Your mouth and throat work as a sound box that strengthens some overtones. For every vowel those strengthened parts lie at their own place in the spectrum."],
      maker: ["Voor een a liggen de eerste twee versterkte gebieden rond 800 en 1200 Hz, voor een i rond 300 en 2300 Hz. Spraakherkenners en stemvervormers werken met precies die plekken.", "For an A the first two strengthened regions lie around 800 and 1200 Hz, for an I around 300 and 2300 Hz. Speech recognisers and voice changers work with exactly those places."]
    },
    {
      kop: ["Bouwen met boventonen", "Building with overtones"],
      tekst: ["Een elektronisch instrument kan klankkleur maken door tonen op te tellen: een grondtoon, een beetje van de tweede, wat meer van de derde. Een kerkorgel doet dat al eeuwen met pijpen en schuiven. Zo maak je met een paar knoppen een fluit, een trompet of iets nieuws. Het is als mengen met verf: met een paar potjes krijg je heel veel tinten, als je maar weet hoeveel van elk.", "An electronic instrument can make tone colour by adding tones: a fundamental, a little of the second, a bit more of the third. A church organ has done that for centuries with pipes and stops. That way a few knobs make a flute, a trumpet or something new. It is like mixing paint: a few pots give you very many shades, as long as you know how much of each."],
      bouwer: ["Tonen optellen heet optellende klankopbouw. De meeste synthesizers doen het andersom: ze beginnen met een rijke golf, zoals een blokgolf, en filteren de boventonen weg die ze niet willen.", "Adding tones is called additive synthesis. Most synthesizers do it the other way round: they start with a rich wave, such as a square wave, and filter away the overtones they do not want."],
      maker: ["Een filter dat de hoge tonen langzaam laat wegzakken, maakt een geluid warmer. Een filter met een smalle piek maakt een klank die op een klinker lijkt. Door de piek te laten schuiven, praat het instrument bijna.", "A filter that slowly lets the high tones fade makes a sound warmer. A filter with a narrow peak makes a sound that resembles a vowel. By sliding the peak, the instrument almost talks."]
    },
    {
      kop: ["Geluid als plaatje", "Sound as a picture"],
      tekst: ["Je kunt geluid tekenen als een plaatje met tijd van links naar rechts en toonhoogte van onder naar boven. Hoe harder een toon, hoe feller het vlekje. Zo’n plaatje heet een klankbeeld. Je ziet een fluitende vogel als dunne krulletjes, een zingende stem als een stapel strepen boven elkaar, en een klap als een streep van boven naar onder. Zo herkent een app een vogel aan zijn lied.", "You can draw sound as a picture with time from left to right and pitch from bottom to top. The louder a tone, the brighter the spot. Such a picture is called a spectrogram. You see a whistling bird as thin curls, a singing voice as a stack of lines above each other, and a clap as a line from top to bottom. This is how an app recognises a bird by its song."],
      bouwer: ["Wie veel klankbeelden ziet, leert ze lezen. Vogelaars herkennen soorten aan hun vorm. Spraakprogramma’s werken met zulke plaatjes: een AI-model kijkt er eigenlijk naar zoals naar een foto, en herkent er klanken in. Ook als iemand een liedje laat herkennen door een app, vergelijkt de app een vingerafdruk van het klankbeeld.", "Whoever sees many spectrograms learns to read them. Birdwatchers recognise species by their shape. Speech programs work with such pictures: an AI model actually looks at them like a photo, and recognises sounds in them. Also when someone lets an app recognise a song, the app compares a fingerprint of the spectrogram."],
      maker: ["Een spectrogram is de magnitude van de short-time Fourier transform (STFT) over overlappende vensters (bijvoorbeeld 25 ms, hop 10 ms), vaak op een mel-schaal en logaritmisch. Spraakherkenning gebruikt log-mel-features als invoer voor neurale netwerken. Muziekherkenning hasht paren van spectrale pieken (constellation map) als fingerprint.", "A spectrogram is the magnitude of the short-time Fourier transform (STFT) over overlapping windows (for example 25 ms, hop 10 ms), often on a mel scale and logarithmic. Speech recognition uses log-mel features as input for neural networks. Music recognition hashes pairs of spectral peaks (constellation map) as a fingerprint."]
    },
    {
      kop: ["Een stem die zuiver zingt", "A voice that sings in tune"],
      tekst: ["In veel popliedjes klinkt de zang perfect zuiver. Vaak heeft een computer daarbij geholpen. Hij meet bij elke noot de grondtoon, kijkt welke noot er bedoeld was, en schuift de toon zachtjes de goede kant op. Schuift hij heel snel en hard, dan krijg je een robotachtig geluid, dat sommige zangers juist expres gebruiken. Je hoort dat het best als een toon opeens springt.", "In many pop songs the singing sounds perfectly in tune. Often a computer has helped. For every note it measures the fundamental, looks at which note was meant, and gently pushes the tone in the right direction. If it pushes very fast and hard, you get a robotic sound, which some singers use on purpose. You hear it best when a tone suddenly jumps."],
      bouwer: ["Het lastige is dat de stem niet als een gitaar moet gaan klinken. Schuif je alleen de grondtoon en de boventonen hoger, dan schuiven ook de klanken mee die je mond maakt, en klinkt het als een stemmetje van een stripfiguur. Goede programma’s laten de klinkerkleur daarom staan en schuiven alleen de toonhoogte.", "The tricky part is that the voice must not start to sound like a guitar. If you just shift the fundamental and the overtones higher, the sounds your mouth makes shift too, and it sounds like a cartoon character’s little voice. So good programs leave the vowel colour alone and only shift the pitch."],
      maker: ["Pitchcorrectie detecteert f0 (autocorrelatie, YIN) en quantiseert naar een toonladder met instelbare retune speed; retune 0 ms geeft het bekende hard-tune-effect. Formantbehoud scheidt bron en filter (LPC of cepstrum, of PSOLA in het tijddomein), verschuift de excitatie en laat de spectrale envelope staan. Antares Auto-Tune verscheen in 1997.", "Pitch correction detects f0 (autocorrelation, YIN) and quantises to a scale with adjustable retune speed; retune 0 ms gives the familiar hard-tune effect. Formant preservation separates source and filter (LPC or cepstrum, or PSOLA in the time domain), shifts the excitation and keeps the spectral envelope. Antares Auto-Tune appeared in 1997."]
    }
  ],
  proef: {
    w: "klankkleur",
    kop: ["Bouw een klank", "Build a sound"],
    tekst: ["Schuif aan de grondtoon en de tweede en derde boventoon tot jouw golf over de gestippelde golf valt. Tik op Speel om de klank te horen.", "Slide the fundamental and the second and third overtone until your wave lies on top of the dotted wave. Tap Play to hear the sound."],
    opdracht: ["Bouw beide klanken na.", "Rebuild both sounds."]
  },
  vragen: [
    {
      q: ["Wat maakt dat een piano en een fluit op dezelfde noot anders klinken?", "What makes a piano and a flute sound different on the same note?"],
      opts: [
        ["Ze hebben andere boventonen, dus een andere golfvorm", "They have different overtones, so a different wave shape"],
        ["Ze spelen op een iets andere frequentie, ook al lijkt de noot gelijk", "They play at a slightly different frequency, even if the note seems the same"],
        ["Het geluid van een piano gaat sneller door de lucht", "The sound of a piano travels faster through the air"],
        ["Een fluit heeft geen grondtoon, alleen boventonen", "A flute has no fundamental, only overtones"]
      ],
      a: 0,
      why: ["De grondtoon is gelijk. De boventonen erbovenop geven elk instrument zijn eigen klankkleur.", "The fundamental is the same. The overtones on top give each instrument its own tone colour."]
    },
    {
      q: ["Een snaar speelt 200 hertz. Waar liggen de eerste boventonen?", "A guitar string plays 200 hertz. Where are the first overtones?"],
      opts: [
        ["400, 600 en 800 hertz", "400, 600 and 800 hertz"],
        ["210, 220 en 230 hertz", "210, 220 and 230 hertz"],
        ["100, 50 en 25 hertz", "100, 50 and 25 hertz"],
        ["2000, 20 000 en 200 000 hertz", "2000, 20,000 and 200,000 hertz"]
      ],
      a: 0,
      why: ["Boventonen liggen op 2, 3 en 4 keer de grondtoon.", "Overtones lie at 2, 3 and 4 times the fundamental."]
    },
    {
      q: ["Hoe maak je met dezelfde stem een a of een o?", "How do you make an A or an O with the same voice?"],
      opts: [
        ["Je mond verandert van vorm en versterkt andere boventonen", "Your mouth changes shape and strengthens other overtones"],
        ["Je zingt een andere grondtoon: een a ligt hoger dan een o", "You sing a different fundamental: an A is higher than an O"],
        ["Je duwt bij een a meer lucht naar buiten, dus hij is harder", "You push more air out for an A, so it is louder"],
        ["Je ademt bij een o in en bij een a uit", "You breathe in for an O and out for an A"]
      ],
      a: 0,
      why: ["De grondtoon blijft gelijk. De klankkast van je mond kiest welke boventonen sterk zijn.", "The fundamental stays the same. The sound box of your mouth chooses which overtones are strong."]
    }
  ],
  kern: [
    ["Bijna elk geluid is een grondtoon met boventonen op 2, 3 en 4 keer de frequentie.", "Almost every sound is a fundamental with overtones at 2, 3 and 4 times the frequency."],
    ["Welke boventonen er zijn en hoe sterk, bepaalt de klankkleur.", "Which overtones there are and how strong decides the tone colour."],
    ["Een spectrum laat zien welke tonen in een geluid zitten.", "A spectrum shows which tones are in a sound."]
  ]
});
