import { les } from '../../les';

export default les({
  slug: "ai-hoe-je-telefoon-je-verstaat",
  titel: ["Hoe je telefoon je verstaat", "How your phone understands you"],
  doel: ["Volg hoe je stem een rij getallen wordt, dan een klankplaatje, en uiteindelijk een woord.", "Follow how your voice becomes a row of numbers, then a sound picture, and finally a word."],
  leer: ["Spraakherkenning maakt van geluid een plaatje van toonhoogtes in de tijd, en herkent daarin klanken en woorden, net als bij beeldherkenning.", "Speech recognition turns sound into a picture of pitches over time, and recognises sounds and words in it, just like image recognition."],
  kaarten: [
    {
      kop: ["Geluid is een golf van getallen", "Sound is a wave of numbers"],
      tekst: ["Als je praat, trilt de lucht. De microfoon meet die trilling heel vaak per seconde, wel zestienduizend keer. Elke meting is een getal. Een zin van twee seconden is zo een rij van tienduizenden getallen. Hard praten geeft grotere uitslagen, hoog praten snellere. Ook de afwasmachine op de achtergrond zit in diezelfde rij: voor de microfoon is alles gewoon trillende lucht. De computer moet dus zelf uitzoeken wat jouw stem is.", "When you talk, the air vibrates. The microphone measures that vibration very often per second, as many as sixteen thousand times. Every measurement is a number. A two-second sentence becomes a row of tens of thousands of numbers. Speaking loudly gives bigger swings, speaking high gives faster ones. The dishwasher in the background is in that same row too: to the microphone everything is just vibrating air. So the computer has to work out for itself what your voice is."],
      bouwer: ["Een microfoon zet luchtdruk om in spanning. Een omzetter van golf naar getallen (ADC) meet die spanning met een vaste frequentie, voor spraak vaak 16.000 keer per seconde (16 kHz). Elke meting heet een sample.", "A microphone turns air pressure into voltage. A converter from wave to numbers (ADC) measures that voltage at a fixed frequency, for speech often 16,000 times per second (16 kHz). Each measurement is called a sample."],
      maker: ["Bemonsteren met 16 kHz vangt tonen tot 8 kHz (de helft, Nyquist), genoeg voor spraak. Met 16 bits per sample kost één seconde 32 kilobyte. De golfvorm zelf is lastig te lezen; daarom rekent men hem om.", "Sampling at 16 kHz captures tones up to 8 kHz (half, Nyquist), enough for speech. At 16 bits per sample one second costs 32 kilobytes. The waveform itself is hard to read; that is why it is converted."]
    },
    {
      kop: ["Van golf naar klankplaatje", "From wave to sound picture"],
      tekst: ["Een computer rekent uit hoeveel hoge en lage tonen er op elk moment klinken. Dat geeft een plaatje: van links naar rechts de tijd, van onder naar boven de toonhoogte, en hoe lichter hoe harder. Elke klank, zoals een a of een s, heeft een eigen vorm in dat plaatje. Een s is een wazige vlek bovenin, een a een paar strepen onderin. Vanaf hier werkt een netwerk ermee zoals met een foto: het zoekt vormen die het eerder zag.", "A computer works out how many high and low tones sound at every moment. That gives a picture: time from left to right, pitch from bottom to top, and the lighter the louder. Every sound, like an a or an s, has its own shape in that picture. An s is a hazy patch near the top, an a a few stripes near the bottom. From here a network works with it as with a photo: it looks for shapes it has seen before."],
      bouwer: ["Dat plaatje heet een spectrogram: per kort tijdvakje (zo’n 25 milliseconden) de sterkte van elke toonhoogte (frequentie). Klinkers geven brede banden, een s geeft ruis hoog in het plaatje.", "That picture is called a spectrogram: for each short time slot (about 25 milliseconds) the strength of every pitch (frequency). Vowels give broad bands, an s gives noise high up in the picture."],
      maker: ["Een kortetijd-fouriertransformatie zet elk venster van 25 ms om in frequenties; vaak schaalt men die naar de mel-schaal, die lijkt op hoe het oor hoort. Het resultaat is een matrix van bijvoorbeeld 80 frequentiebanden bij 100 vensters per seconde.", "A short-time Fourier transform turns each 25 ms window into frequencies; often they are scaled to the mel scale, which resembles how the ear hears. The result is a matrix of, for example, 80 frequency bands by 100 windows per second."]
    },
    {
      kop: ["Herkennen, dan raden", "Recognise, then guess"],
      tekst: ["Een netwerk kijkt naar het klankplaatje, net als naar een foto, en herkent klanken. Daarna kiest een taalmodel welke woorden het best passen. Zei je “twee” of “thee”? De zin eromheen beslist. Daarom maakt ondertiteling soms grappige fouten. Een spraakassistent in een slimme speaker doet het eerste stuk zelf: hij luistert alleen naar zijn wekwoord en stuurt pas daarna je vraag naar een server.", "A network looks at the sound picture, just like at a photo, and recognises sounds. Then a language model chooses which words fit best. Did you say “two” or “too”? The sentence around it decides. That is why subtitles sometimes make funny mistakes. A voice assistant in a smart speaker does the first step itself: it only listens for its wake word and only then sends your question to a server."],
      bouwer: ["Een neuraal netwerk zet het spectrogram om in kansen voor klanken of tokens. Een taalmodel kiest daaruit de meest waarschijnlijke zin. Woorden die hetzelfde klinken, onderscheidt alleen de context.", "A neural network turns the spectrogram into probabilities for sounds or tokens. A language model picks the most likely sentence from those. Words that sound the same are only told apart by context."],
      maker: ["Moderne spraakherkenners zijn transformers: een encoder leest het spectrogram, een decoder schrijft tokens, met aandacht van tekst naar geluid. Ze zijn getraind op honderdduizenden uren gesproken tekst met ondertitels erbij.", "Modern speech recognisers are transformers: an encoder reads the spectrogram, a decoder writes tokens, with attention from text to sound. They are trained on hundreds of thousands of hours of speech with transcripts."]
    },
    {
      kop: ["Een voorbeeld: twee of thee", "An example: two or tea"],
      tekst: ["Je zegt: ik wil graag twee kopjes. Het klankdeel hoort iets tussen twee en thee in: 55 procent twee en 45 procent thee. Dan kijkt het taaldeel naar de zin. Na ik wil graag en voor kopjes past twee veel beter dan thee. Samen wordt het twee. Zou je zeggen: een kopje …, dan wint juist thee. Jij doet dat ook in een lawaaiig café: je hoort de helft, en je weet toch wat er gezegd werd.", "You say: I would like two cups. The sound part hears something between two and tea: 55 percent two and 45 percent tea. Then the language part looks at the sentence. After I would like and before cups, two fits much better than tea. Together it becomes two. If you said: a cup of …, tea would win instead. You do that too in a noisy café: you hear half, and yet you know what was said."],
      bouwer: ["Spraakherkenning combineert een akoestisch model (hoe klinkt elk woord) met een taalmodel (welk woord past in de zin). De uitkomst is het woord met de hoogste gecombineerde kans.", "Speech recognition combines an acoustic model (what each word sounds like) with a language model (which word fits in the sentence). The result is the word with the highest combined chance."],
      maker: ["Klassiek: argmax over P(klank | woorden) × P(woorden). Moderne systemen zoals Whisper doen beide in één transformer die van het klankplaatje direct tekst maakt, getraind op honderdduizenden uren spraak met ondertitels.", "Classically: argmax over P(sound | words) × P(words). Modern systems such as Whisper do both in one transformer that turns the sound picture straight into text, trained on hundreds of thousands of hours of speech with subtitles."]
    },
    {
      kop: ["Op je telefoon of in de cloud", "On your phone or in the cloud"],
      tekst: ["Het wekwoord, zoals hé telefoon, herkent je telefoon zelf, met een heel klein model dat altijd luistert maar niets doorstuurt. Pas na het wekwoord gaat de rest van je zin naar het model, op je telefoon of op de computers van het bedrijf. Daarom kun je soms dicteren zonder internet. Een groter model in de cloud verstaat moeilijke zinnen vaak beter.", "The wake word, like hey phone, your phone recognises itself, with a very small model that always listens but sends nothing on. Only after the wake word does the rest of your sentence go to the model, on your phone or on the company’s computers. That is why you can sometimes dictate without internet. A bigger model in the cloud often understands difficult sentences better."],
      bouwer: ["Wekwoorddetectie draait op een zuinige chip die continu luistert. Het model is zo klein dat het in een paar honderd kilobyte past. De eigenlijke spraakherkenning gebeurt daarna op het apparaat of op een server.", "Wake word detection runs on a frugal chip that listens continuously. The model is so small it fits in a few hundred kilobytes. The actual speech recognition happens afterwards on the device or on a server."],
      maker: ["Wekwoordmodellen gebruiken kleine convolutienetwerken op korte stukjes klankplaatje, met een drempel die vals alarm tegen gemiste woorden afweegt. Spraak op het apparaat gebruikt gekwantiseerde modellen op de NPU van de telefoon.", "Wake word models use small convolutional networks on short pieces of the sound picture, with a threshold that trades false alarms against missed words. On-device speech uses quantised models on the phone’s NPU."]
    },
    {
      kop: ["Reken mee: van golf naar plaatje", "Work it out: from wave to picture"],
      tekst: ["Zestienduizend metingen per seconde is veel. Eén minuut praten is al 960.000 getallen. Het klankplaatje maakt dat kleiner. Elke honderdste seconde meet de computer hoe hard 80 verschillende toonhoogtes klinken. Dat zijn 100 rijtjes van 80 getallen per seconde: 8000 getallen. Twee keer zo weinig, en de belangrijke informatie over de klanken zit er nog in.", "Sixteen thousand measurements per second is a lot. One minute of talking is already 960,000 numbers. The sound picture makes that smaller. Every hundredth of a second the computer measures how loud 80 different pitches sound. That is 100 rows of 80 numbers per second: 8000 numbers. Half as many, and the important information about the sounds is still in it."],
      heel: ['bouwer'], bouwer: ["16.000 keer 60 is 960.000 metingen per minuut. Met 100 kolommen per seconde en 80 toonhoogtes per kolom houd je 8000 getallen per seconde over. Het model hoeft dan niet elke trilling te bekijken, alleen de verdeling van de tonen.", "16,000 times 60 is 960,000 measurements per minute. With 100 columns per second and 80 pitches per column you are left with 8000 numbers per second. The model then does not have to look at every vibration, only the spread of the tones."],
      maker: ["Een spectrogram met 80 melbanden en een stap van 10 milliseconden geeft 100 frames per seconde. De melschaal volgt het menselijk gehoor: fijn bij lage tonen, grof bij hoge. Modellen als Whisper nemen zo’n spectrogram als invoer.", "A spectrogram with 80 mel bands and a step of 10 milliseconds gives 100 frames per second. The mel scale follows human hearing: fine at low tones, coarse at high ones. Models such as Whisper take such a spectrogram as input."]
    },
    {
      kop: ["Lawaai, dialect en vakwoorden", "Noise, dialect and jargon"],
      tekst: ["Op een stil kantoor verstaat je telefoon je goed. In een drukke trein of met een sterk dialect gaat het vaker mis. Het model herkent wat het tijdens het leren vaak hoorde. Daarom leren makers met honderdduizenden uren spraak, met lawaai, accenten en veel verschillende stemmen. Vakwoorden en namen blijven lastig: die kwamen in de voorbeelden weinig voor.", "In a quiet office your phone understands you well. In a busy train or with a strong dialect it goes wrong more often. The model recognises what it often heard while learning. That is why makers train with hundreds of thousands of hours of speech, with noise, accents and many different voices. Jargon and names stay hard: they appeared rarely in the examples."],
      bouwer: ["Hoe meer variatie in de trainingsdata, hoe beter het model met nieuwe stemmen en lawaai omgaat. Zeldzame woorden blijven foutgevoelig, omdat het taaldeel ze weinig kansen geeft. Sommige apps laten je daarom eigen woorden toevoegen.", "The more variation in the training data, the better the model deals with new voices and noise. Rare words remain error-prone, because the language part gives them low chances. Some apps therefore let you add your own words."],
      maker: ["Robuustheid komt uit data-augmentatie (ruis en galm toevoegen) en uit grote, gevarieerde datasets. De woordfoutkans (word error rate) verschilt sterk per accent en omgeving. Met contextual biasing krijgt een lijst met namen of vaktermen een hogere kans tijdens het decoderen.", "Robustness comes from data augmentation (adding noise and echo) and from large, varied datasets. The word error rate differs strongly per accent and environment. With contextual biasing a list of names or jargon gets a higher chance during decoding."]
    }
  ],
  proef: {
    w: "klank",
    kop: ["Welk woord hoor je?", "Which word do you hear?"],
    tekst: ["Bovenaan staat wat de microfoon hoorde, als klankplaatje. Vergelijk het met de drie woorden die het model kent. Tel de vakjes die anders zijn.", "At the top is what the microphone heard, as a sound picture. Compare it with the three words the model knows. Count the squares that differ."],
    opdracht: ["Kies het woord dat het best past.", "Choose the word that fits best."]
  },
  vragen: [
    {
      q: ["Wat meet een microfoon?", "What does a microphone measure?"],
      opts: [
        ["De trilling van de lucht, heel vaak per seconde", "The vibration of the air, very many times per second"],
        ["De woorden die je zegt, als letters na elkaar", "The words you say, as letters one after another"],
        ["Hoe hard je denkt", "How hard you think"],
        ["Alleen of er geluid is of niet, aan of uit", "Only whether there is sound or not, on or off"]
      ],
      a: 0,
      why: ["Elke meting is een getal. Woorden komen pas veel later.", "Each measurement is a number. Words only come much later."]
    },
    {
      q: ["Je zegt iets tegen je telefoon. Zet op volgorde hoe hij er tekst van maakt.", "You say something to your phone. Put in order how it turns it into text."],
      opts: [
        ["De microfoon meet de trilling, heel vaak per seconde", "The microphone measures the vibration, very often per second"],
        ["De computer maakt er een klankplaatje van", "The computer turns it into a sound picture"],
        ["Een netwerk herkent de klanken in het plaatje", "A network recognises the sounds in the picture"],
        ["Een taalmodel kiest de woorden die in de zin passen", "A language model picks the words that fit the sentence"]
      ],
      why: ["Eerst wordt geluid getallen, dan een plaatje van toonhoogtes door de tijd. Een netwerk herkent daarin klanken, en de zin eromheen beslist tussen woorden die op elkaar lijken.", "First sound becomes numbers, then a picture of pitches over time. A network recognises sounds in it, and the sentence around them decides between words that sound alike."],
      kind: "order"
    },
    {
      q: ["Waarom schrijft ondertiteling soms het verkeerde woord?", "Why do subtitles sometimes write the wrong word?"],
      opts: [
        ["Woorden die hetzelfde klinken, raadt het uit de zin eromheen", "It guesses words that sound alike from the sentence around them"],
        ["Omdat de microfoon letters opneemt en er soms een mist", "Because the microphone records letters and sometimes misses one"],
        ["Omdat het netwerk alleen de eerste letter van elk woord hoort", "Because the network only hears the first letter of each word"],
        ["Omdat het alleen Engels kent en de rest vertaalt", "Because it only knows English and translates the rest"]
      ],
      a: 0,
      why: ["Het is raden met kansen, net als bij een taalmodel.", "It is guessing with probabilities, just like a language model."]
    }
  ],
  kern: [
    ["Een microfoon meet de trilling van de lucht duizenden keren per seconde.", "A microphone measures the vibration of the air thousands of times a second."],
    ["Van dat geluid wordt een klankplaatje gemaakt: toonhoogtes in de tijd.", "That sound becomes a sound picture: pitches over time."],
    ["Een netwerk herkent daarin klanken, en een taalmodel kiest welke woorden het best passen.", "A network recognises sounds in it, and a language model picks which words fit best."]
  ]
});
