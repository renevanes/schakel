import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-geluid-als-plaatje",
  titel: ["Geluid als plaatje", "Sound as a picture"],
  doel: ["Kies hoe lang een stukje geluid is dat je doorrekent, en zie hoe een spraakmodel en een stemmaker met geluid werken.", "Choose how long a piece of sound is that you calculate, and see how a speech model and a voice maker work with sound."],
  leer: ["Een model maakt van geluid een plaatje van toonhoogtes in de tijd. Een kort stukje ziet snelle veranderingen, een lang stukje onderscheidt tonen beter; je kunt niet allebei tegelijk.", "A model turns sound into a picture of pitches over time. A short piece sees fast changes, a long piece distinguishes tones better; you cannot have both at once."],
  kaarten: [
    {
      kop: ["Geluid is een rij getallen", "Sound is a row of numbers"],
      tekst: ["Een microfoon meet de luchtdruk duizenden keren per seconde. Voor spraak is 16 000 keer per seconde genoeg. Dertig seconden spraak zijn dan 480 000 getallen achter elkaar. Dat is een lange, lastige rij: één klank beslaat duizenden getallen, en dezelfde klank ziet er elke keer anders uit. Een netwerk dat daar zo in moet duiken, verdrinkt in de getallen. Er moet dus eerst iets handigers van gemaakt worden.", "A microphone measures the air pressure thousands of times per second. For speech 16,000 times per second is enough. Thirty seconds of speech are then 480,000 numbers in a row. That is a long, difficult row: one sound covers thousands of numbers, and the same sound looks different every time. A network that has to dive straight into that drowns in numbers. So first something handier must be made of it."],
      bouwer: ["16 000 metingen per seconde vangen tonen tot 8000 hertz, en daar zit bijna alles van spraak in. Muziek neemt men op met 44 100 of 48 000 per seconde, om tot boven de 20 000 hertz te horen.", "16,000 measurements per second capture tones up to 8000 hertz, and almost everything of speech is in there. Music is recorded at 44,100 or 48,000 per second, to hear above 20,000 hertz."],
      maker: ["Er zijn ook modellen die direct op de ruwe golf rekenen, met filters die in grote stappen over de rij schuiven (zoals wav2vec 2.0). Ze leren dan zelf iets dat op een spectrogram lijkt in de eerste lagen.", "There are also models that calculate directly on the raw wave, with filters that slide over the row in big steps (such as wav2vec 2.0). They then learn by themselves something resembling a spectrogram in the first layers."]
    },
    {
      kop: ["Korte stukjes doorrekenen", "Calculating short pieces"],
      tekst: ["Knip het geluid in korte, overlappende stukjes, bijvoorbeeld 25 milliseconden, en schuif telkens 10 milliseconden op. Reken voor elk stukje uit hoe sterk elke toonhoogte klinkt. Zet die uitkomsten naast elkaar: van links naar rechts de tijd, van onder naar boven de toonhoogte. Dat is een spectrogram. Een fluitje wordt zo een dunne streep, een klap een hoge zuil.", "Cut the sound into short, overlapping pieces, for example 25 milliseconds, and move on 10 milliseconds each time. Calculate for every piece how strongly each pitch sounds. Put those results side by side: from left to right the time, from bottom to top the pitch. That is a spectrogram. A whistle becomes a thin line that way, a bang a tall column."],
      bouwer: ["Het uitrekenen per stukje is een fouriertransformatie. Elk stukje wordt eerst aan de randen zacht gemaakt, zodat het afknippen geen nep-tonen geeft. Dertig seconden in stappen van 10 milliseconden geeft 3000 kolommen.", "The calculation per piece is a Fourier transform. Every piece is first made soft at the edges, so that cutting does not produce fake tones. Thirty seconds in steps of 10 milliseconds gives 3000 columns."],
      maker: ["Dit heet de korte-tijd-fouriertransformatie (STFT), met een venster zoals Hann. Bij 16 000 per seconde is 25 ms 400 metingen; men vult aan tot 512 voor een snelle berekening. Men bewaart alleen de grootte, niet de fase.", "This is called the short-time Fourier transform (STFT), with a window such as Hann. At 16,000 per second 25 ms is 400 measurements; people pad to 512 for a fast calculation. Only the magnitude is kept, not the phase."]
    },
    {
      kop: ["Kort of lang stukje", "Short or long piece"],
      tekst: ["Hier zit een keuze. Om twee tonen uit elkaar te houden, moet de ene in het stukje minstens één trilling meer maken dan de andere. In 5 milliseconden, een tweehonderdste seconde, lukt dat pas als ze 200 hertz verschillen: 200 trillingen per seconde meer. Tonen die 100 hertz verschillen, vallen dan samen. In 100 milliseconden is 10 hertz verschil al genoeg. Maar een tik van 30 milliseconden smeert dan uit over het hele stukje. Alles tegelijk scherp zien kan dus niet, en 25 milliseconden is een goede middenweg voor spraak.", "Here there is a choice. To tell two tones apart, one must make at least one vibration more than the other within the piece. In 5 milliseconds, one two-hundredth of a second, that only works if they differ by 200 hertz: 200 more vibrations per second. Tones that differ by 100 hertz then merge. In 100 milliseconds a difference of 10 hertz is enough. But a click of 30 milliseconds then smears out over the whole piece. So you cannot see everything sharply at once, and 25 milliseconds is a good middle way for speech."],
      bouwer: ["Dit is een vaste grens: precies in de tijd en precies in toonhoogte tegelijk kan niet. 25 milliseconden is voor spraak een goed midden: 40 hertz scherp genoeg voor de toon van een stem, en kort genoeg voor de snelle overgangen tussen klanken.", "This is a fixed limit: precise in time and precise in pitch at the same time is impossible. 25 milliseconds is a good middle for speech: 40 hertz sharp enough for the pitch of a voice, and short enough for the fast transitions between sounds."],
      maker: ["Het is de onzekerheidsrelatie van Gabor: Δt × Δf ≥ 1 ÷ (4π). Muziekanalyse gebruikt daarom soms een constant-Q-transformatie, met lange vensters voor lage tonen en korte voor hoge.", "It is the Gabor uncertainty relation: Δt × Δf ≥ 1 ÷ (4π). Music analysis therefore sometimes uses a constant-Q transform, with long windows for low tones and short ones for high tones."]
    },
    {
      kop: ["Toonbanden zoals je oor", "Pitch bands like your ear"],
      tekst: ["Je oor hoort het verschil tussen 100 en 200 hertz veel beter dan tussen 7000 en 7100. Daarom voegt men de toonhoogtes samen in banden die bij lage tonen smal zijn en bij hoge breed. Vaak zijn het er 80. Ook de sterkte past men aan. Een geluid dat tien keer zo sterk is, klinkt voor je oor maar een stapje harder, en honderd keer zo sterk is twee stapjes. Zulke stapjes tellen heet de logaritme nemen. Het plaatje dat zo ontstaat, heet een melspectrogram.", "Your ear hears the difference between 100 and 200 hertz much better than between 7000 and 7100. That is why the pitches are grouped into bands that are narrow for low tones and wide for high ones. There are often 80 of them. The strength is adjusted too. A sound that is ten times as strong sounds only one step louder to your ear, and a hundred times as strong is two steps. Counting such steps is called taking the logarithm. The picture this gives is called a mel spectrogram."],
      bouwer: ["Die verdeling heet de melschaal, het plaatje een log-melspectrogram. Het is veel kleiner dan het hele spectrogram: 80 getallen per kolom in plaats van 257. En het bewaart wat voor spraak telt.", "That division is called the mel scale, the picture a log-mel spectrogram. It is much smaller than the full spectrogram: 80 numbers per column instead of 257. And it keeps what counts for speech."],
      maker: ["mel = 2595 × log₁₀(1 + f ÷ 700). De banden zijn driehoekige filters die elkaar half overlappen. Nieuwere spraakmodellen gebruiken 128 banden voor meer detail.", "mel = 2595 × log₁₀(1 + f ÷ 700). The bands are triangular filters that half overlap each other. Newer speech models use 128 bands for more detail."]
    },
    {
      kop: ["Van spraak naar tekst", "From speech to text"],
      tekst: ["Een spraakherkenner krijgt het melplaatje van 30 seconden: 3000 kolommen van 80 getallen. Een paar filterlagen halveren de kolommen, dan leest een transformer het geheel. Een tweede transformer schrijft daarna woord voor woord de tekst, en kijkt met aandacht naar het geluid, net als een vertaler. Daarom maakt hij van gemompel soms een keurige zin die niemand heeft gezegd.", "A speech recogniser gets the mel picture of 30 seconds: 3000 columns of 80 numbers. A few filter layers halve the columns, then a transformer reads the whole. A second transformer then writes the text word by word, looking at the sound with attention, just like a translator. That is why it sometimes turns mumbling into a neat sentence nobody said."],
      bouwer: ["Whisper werkt zo en oefende op 680 000 uur spraak met ondertitels van het internet, in bijna honderd talen. Speciale tokens vertellen welke taal het is en of het moet uitschrijven of vertalen. Bij stilte of ruis kan het wel zinnen verzinnen.", "Whisper works like this and practised on 680,000 hours of speech with subtitles from the internet, in almost a hundred languages. Special tokens say which language it is and whether it should transcribe or translate. With silence or noise it can make up sentences."],
      maker: ["De kwaliteit meet men als woordfoutpercentage (WER): vervangen, weggelaten en toegevoegde woorden gedeeld door het aantal echte woorden. Snelle, live versies gebruiken een encoder met een voorspeller per stukje (transducer) in plaats van wachten op het hele stuk.", "Quality is measured as word error rate (WER): substituted, deleted and inserted words divided by the number of real words. Fast, live versions use an encoder with a predictor per piece (transducer) instead of waiting for the whole piece."]
    },
    {
      kop: ["Geluid maken met tokens", "Making sound with tokens"],
      tekst: ["Om geluid te maken, gebruikt men een neurale codec: een netwerk dat geluid samenvat tot een paar honderd tokens per seconde, en die weer kan uitpakken. Een taalmodel leert dan die geluidstokens te voorspellen, zoals woorden. Zo maakt het spraak, muziek of een stem na van een paar seconden opname. Vraag dus altijd toestemming voor je een echte stem gebruikt.", "To make sound, people use a neural codec: a network that summarises sound into a few hundred tokens per second, and can unpack them again. A language model then learns to predict those sound tokens, like words. That way it makes speech, music or imitates a voice from a few seconds of recording. So always ask permission before you use a real voice."],
      bouwer: ["Zo’n codec maakt bijvoorbeeld 75 kolommen per seconde, elk met 8 tokens die de grove klank en de fijne details beschrijven: 600 tokens per seconde. Een stem nadoen van iemand die daar niet om vroeg, is misbruik; er bestaan watermerken die gemaakte stemmen herkenbaar maken.", "Such a codec makes for example 75 columns per second, each with 8 tokens describing the coarse sound and the fine details: 600 tokens per second. Imitating the voice of someone who did not ask for it is misuse; there are watermarks that make generated voices recognisable."],
      maker: ["De tokens komen uit gestapelde kwantisering (residual vector quantisation): de eerste codetabel vangt de grove klank, elke volgende het restje. Sommige spraakmodellen voorspellen in plaats van tokens een melspectrogram, dat een vocoder dan weer in een golf omzet.", "The tokens come from stacked quantisation (residual vector quantisation): the first codebook captures the coarse sound, each next one the remainder. Some speech models predict a mel spectrogram instead of tokens, which a vocoder then turns back into a wave."]
    },
    {
      kop: ["Reken het na: hoe klein een codec inpakt", "Work it out: how small a codec packs"],
      tekst: ["Gewoon geluid van 24.000 metingen per seconde, elk 16 bits, is 384.000 bits per seconde. Een neurale codec maakt er 75 stukjes per seconde van. Elk stukje is 8 nummers uit een lijst van 1024, en zo’n nummer is 10 bits. Dat is 75 × 8 × 10 = 6000 bits per seconde: 64 keer kleiner, en een stem klinkt nog goed. Dat scheelt ook bij het bellen.", "Ordinary sound of 24,000 measurements per second, each 16 bits, is 384,000 bits per second. A neural codec turns it into 75 pieces per second. Each piece is 8 numbers from a list of 1024, and such a number is 10 bits. That is 75 × 8 × 10 = 6000 bits per second: 64 times smaller, and a voice still sounds good. That helps with phone calls too."],
      bouwer: ["24.000 × 16 = 384.000 bits per seconde, tegenover 75 × 8 × 10 = 6000 voor de codec. De 8 nummers per stukje werken na elkaar: het eerste geeft de grove klank, elk volgend verbetert wat er nog mis was. Een taalmodel kan die nummers voorspellen zoals woorden.", "24,000 × 16 = 384,000 bits per second, against 75 × 8 × 10 = 6000 for the codec. The 8 numbers per piece work in sequence: the first gives the rough sound, each next one improves what was still wrong. A language model can predict those numbers like words."],
      maker: ["Residuele vectorkwantisatie met 8 codeboeken van 1024 bij een framesnelheid van 75 Hz geeft 6 kbit/s, zoals EnCodec op 24 kHz. Elk codeboek kwantiseert het residu van het vorige. Audiotaalmodellen voorspellen de tokens per codeboek, vaak het eerste codeboek eerst.", "Residual vector quantisation with 8 codebooks of 1024 at a frame rate of 75 Hz gives 6 kbit/s, as in EnCodec at 24 kHz. Each codebook quantises the residual of the previous one. Audio language models predict the tokens per codebook, often the first codebook first."]
    }
  ],
  proef: {
    w: "diepVenster",
    kop: ["Proefje: kies de lengte van een stukje", "Try it: choose the length of a piece"],
    tekst: ["Twee tonen die 100 hertz verschillen, en een tik van 30 milliseconden. Kies hoe lang elk doorgerekend stukje is, en zie wat je dan nog kunt onderscheiden.", "Two tones that differ by 100 hertz, and a click of 30 milliseconds. Choose how long each calculated piece is, and see what you can still distinguish."],
    opdracht: ["Kies een lengte waarbij je de twee tonen én de tik apart ziet.", "Choose a length at which you see the two tones and the click separately."]
  },
  vragen: [
    {
      q: ["Een stukje van 50 milliseconden. Hoeveel hertz moeten twee tonen minstens verschillen om ze apart te zien?", "A piece of 50 milliseconds. How many hertz must two tones differ at least to see them separately?"],
      opts: [
        ["20", "20"],
        ["50", "50"],
        ["200", "200"],
        ["5", "5"]
      ],
      a: 0,
      why: ["1 ÷ 0,05 seconde = 20 hertz.", "1 ÷ 0.05 seconds = 20 hertz."]
    },
    {
      q: ["Hoeveel kolommen heeft een melplaatje van 30 seconden met stappen van 10 milliseconden?", "How many columns does a mel picture of 30 seconds with steps of 10 milliseconds have?"],
      opts: [
        ["3000", "3000"],
        ["300", "300"],
        ["30 000", "30,000"],
        ["80", "80"]
      ],
      a: 0,
      why: ["30 000 milliseconden ÷ 10 = 3000 kolommen, elk met 80 banden.", "30,000 milliseconds ÷ 10 = 3000 columns, each with 80 bands."]
    },
    {
      q: ["Waarom zijn de toonbanden bij lage tonen smal en bij hoge breed?", "Why are the pitch bands narrow for low tones and wide for high ones?"],
      opts: [
        ["Zo hoort je oor toonhoogtes ook", "That is how your ear hears pitch too"],
        ["Hoge tonen bestaan niet in spraak", "High tones do not exist in speech"],
        ["Lage tonen zijn altijd harder", "Low tones are always louder"],
        ["Dan past het plaatje op één scherm", "Then the picture fits on one screen"]
      ],
      a: 0,
      why: ["Je oor onderscheidt lage tonen veel fijner. De melschaal volgt dat, en houdt zo wat voor spraak telt.", "Your ear distinguishes low tones much more finely. The mel scale follows that, and so keeps what counts for speech."]
    },
    {
      q: ["Zet de stappen van geluid naar tekst in de goede volgorde.", "Put the steps from sound to text in the right order."],
      opts: [
        ["Meet het geluid 16 000 keer per seconde", "Measure the sound 16,000 times per second"],
        ["Reken per stukje van 25 ms de toonhoogtes uit", "Calculate the pitches per piece of 25 ms"],
        ["Voeg ze samen in 80 toonbanden", "Group them into 80 pitch bands"],
        ["Laat een transformer het plaatje lezen en de tekst schrijven", "Let a transformer read the picture and write the text"]
      ],
      why: ["Eerst meten, dan per stukje doorrekenen, dan in banden samenvoegen, dan lezen en schrijven.", "First measure, then calculate per piece, then group into bands, then read and write."],
      kind: "order"
    }
  ],
  kern: [
    ["Een spraakmodel leest geluid als een plaatje van toonhoogtes in de tijd.", "A speech model reads sound as a picture of pitches over time."],
    ["Een kort stukje is scherp in de tijd, een lang stukje scherp in toonhoogte.", "A short piece is sharp in time, a long piece sharp in pitch."],
    ["Een neurale codec maakt van geluid tokens die een taalmodel kan voorspellen.", "A neural codec turns sound into tokens that a language model can predict."]
  ]
});
