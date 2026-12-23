import { les } from '../../les';

export default les({
  slug: "app-weglaten-wat-je-niet-hoort",
  titel: ["Weglaten wat je niet hoort", "Leaving out what you cannot hear"],
  doel: ["Ontdek hoe een muziekbestand tien keer kleiner wordt door weg te laten wat je oor toch niet hoort.", "Discover how a music file gets ten times smaller by leaving out what your ear cannot hear anyway."],
  leer: ["Je oor hoort niet alles: geen tonen boven 20 000 hertz en geen zachte toon vlak naast een harde. Een MP3 laat die stukken weg en bewaart de rest met zo min mogelijk bits.", "Your ear does not hear everything: no tones above 20,000 hertz and no soft tone right next to a loud one. An MP3 leaves those parts out and stores the rest with as few bits as possible."],
  kaarten: [
    {
      kop: ["Te veel getallen", "Too many numbers"],
      tekst: ["Een minuut cd-geluid is ruim tien miljoen bytes. Met duizenden liedjes op je telefoon zou je geheugen snel vol zijn, en streamen zou veel te veel data kosten. Daarom worden liedjes kleiner gemaakt voordat ze worden bewaard of verstuurd. Er zijn twee manieren: alleen slimmer opschrijven, zodat er niets verloren gaat, of ook echt iets weglaten. De eerste scheelt ongeveer de helft, de tweede veel meer.", "A minute of CD sound is over ten million bytes. With thousands of songs on your phone your memory would quickly be full, and streaming would cost far too much data. That is why songs are made smaller before they are stored or sent. There are two ways: only write it down more cleverly, so that nothing is lost, or really leave something out. The first saves about half, the second much more."],
      bouwer: ["Kleiner maken heet compressie. Er zijn twee soorten: zonder verlies, waarbij je alles precies terugkrijgt, en met verlies, waarbij je weglaat wat je niet mist.", "Making smaller is called compression. There are two kinds: lossless, where you get everything back exactly, and lossy, where you leave out what you will not miss."],
      maker: ["Zonder verlies haal je bij muziek ongeveer de helft, net als bij een ingepakt bestand. Met verlies, zoals een MP3, haal je een tiende of minder, omdat je ook echt informatie weggooit.", "Lossless gets you about half with music, just like a packed file. Lossy, like an MP3, gets you a tenth or less, because you really throw information away."]
    },
    {
      kop: ["Wat je oor niet hoort", "What your ear does not hear"],
      tekst: ["Je oor hoort geen tonen boven ongeveer 20 000 hertz. Heel zachte tonen hoor je ook niet, vooral heel lage en heel hoge. Wat je toch niet hoort, hoeft niet in het bestand. De computer rekent voor elk stukje uit welke tonen erin zitten, en welke daarvan je kunt horen. Een oudere luisteraar mist vaak nog meer, maar daar houdt het bestand geen rekening mee: het gaat uit van een jong, goed oor.", "Your ear does not hear tones above about 20,000 hertz. Very soft tones you do not hear either, especially very low and very high ones. What you cannot hear anyway does not need to be in the file. The computer works out for each piece which tones are in it, and which of those you can hear. An older listener often misses even more, but the file does not take that into account: it assumes a young, good ear."],
      bouwer: ["Het geluid wordt in stukjes van een paar honderdste seconde gedeeld. Van elk stukje maakt de computer een spectrum: een staafje per toon. Staafjes die te zacht zijn om te horen, gaan weg.", "The sound is divided into pieces of a few hundredths of a second. Of each piece the computer makes a spectrum: a bar per tone. Bars too soft to hear are removed."],
      maker: ["Hoe zacht een toon mag zijn voor je hem nog hoort, hangt af van de toonhoogte. Rond 3000 hertz is je oor het gevoeligst; bij 50 hertz moet een toon zo’n 40 decibel harder zijn voor je hem hoort.", "How soft a tone can be for you to still hear it depends on the pitch. Around 3000 hertz your ear is most sensitive; at 50 hertz a tone must be about 40 decibels louder before you hear it."]
    },
    {
      kop: ["Een harde toon verbergt een zachte", "A loud tone hides a soft one"],
      tekst: ["Praat iemand zachtjes naast een fluitende trein, dan hoor je de stem niet. De harde toon verbergt zachte tonen die er vlak naast liggen. Een MP3 gebruikt dat: zachte tonen naast een harde toon worden niet bewaard. Je mist ze toch niet. Zelfs vlak na een harde klap hoor je even niets zachts, en ook die paar honderdste seconden tellen mee. Zo wordt een druk rocknummer soms makkelijker kleiner dan één stille piano.", "If someone talks softly next to a whistling train, you do not hear the voice. The loud tone hides soft tones lying right next to it. An MP3 uses that: soft tones next to a loud tone are not stored. You do not miss them anyway. Even right after a loud bang you hear nothing soft for a moment, and those few hundredths of a second count too. That is why a busy rock song is sometimes easier to shrink than a single quiet piano."],
      heel: ['bouwer'], bouwer: ["Dit heet maskeren. Een harde toon verbergt zachte tonen in de buurt, vooral die net iets hoger liggen. Ook vlak na een harde klap hoor je heel even minder.", "This is called masking. A loud tone hides soft tones nearby, especially those just a little higher. Right after a loud bang you also hear a little less for a moment."],
      maker: ["Het programma dat de MP3 maakt, rekent per stukje uit hoe hard een toon moet zijn om boven de harde tonen uit te komen. Alles daaronder mag weg of met veel minder bits.", "The program that makes the MP3 works out for each piece how loud a tone must be to rise above the loud tones. Everything below that can go or be stored with far fewer bits."]
    },
    {
      kop: ["Minder bits waar het kan", "Fewer bits where possible"],
      tekst: ["Wat overblijft, wordt ook zuinig bewaard. Tonen die je goed hoort, krijgen veel bits. Tonen die bijna verborgen zijn, krijgen weinig bits: het gesis dat daardoor ontstaat, valt weg onder de harde toon. Zo wordt een liedje tien keer kleiner. Pak je hem nóg kleiner in, dan gaat het mis: bekkens gaan dan borrelen alsof ze onder water staan. Daaraan herken je een te klein bestand.", "What remains is also stored sparingly. Tones you hear well get many bits. Tones that are almost hidden get few bits: the hiss that this causes disappears under the loud tone. That way a song gets ten times smaller. If you pack it even smaller, it goes wrong: cymbals start to bubble as if they were under water. That is how you recognise a file that is too small."],
      bouwer: ["De ruis door het afronden wordt zo verdeeld dat hij steeds net onder wat je kunt horen blijft. Zo is een liedje 128 tot 320 kilobit per seconde in plaats van 1411.", "The noise from rounding is spread so that it always stays just below what you can hear. That way a song is 128 to 320 kilobits per second instead of 1411."],
      maker: ["Bij 128 kilobit per seconde hoor je bij sommige muziek een licht gesis of een galmpje vlak voor een klap. Bij 256 kilobit per seconde horen de meeste mensen in een blinde proef geen verschil meer met de cd.", "At 128 kilobits per second you hear a slight hiss or a little smear just before a bang in some music. At 256 kilobits per second most people hear no difference with the CD in a blind test."]
    },
    {
      kop: ["Ook voor beeld en spraak", "Also for pictures and speech"],
      tekst: ["Hetzelfde idee werkt voor foto’s en video: laat weg wat je oog niet ziet. En bij bellen wordt je stem nog veel kleiner gemaakt, omdat een stem minder tonen heeft dan muziek. Zo past een videogesprek door een gewone internetverbinding. Voor tekst en programma’s kan dat nooit: laat daar één letter weg en het klopt niet meer. Die worden dus wel kleiner gemaakt, maar zonder iets weg te laten.", "The same idea works for photos and video: leave out what your eye does not see. And when you call, your voice is made much smaller still, because a voice has fewer tones than music. That is how a video call fits through an ordinary internet connection. For text and programs that can never be done: leave out one letter there and it is no longer right. So those are made smaller, but without leaving anything out."],
      bouwer: ["Een programma dat geluid of beeld inpakt en weer uitpakt, heet een codec. Videobellen gebruikt codecs die je stem en je gezicht in korte stukjes opknippen en elk stukje apart inpakken.", "A program that packs sound or pictures and unpacks them again is called a codec. Video calling uses codecs that cut your voice and your face into short pieces and pack each piece separately."],
      maker: ["Een spraakcodec voor bellen gebruikt zo’n 12 tot 32 kilobit per seconde, ongeveer een vijftigste van een cd. Hij werkt met een model van hoe je keel en mond geluid maken.", "A speech codec for calls uses about 12 to 32 kilobits per second, about a fiftieth of a CD. It works with a model of how your throat and mouth make sound."]
    },
    {
      kop: ["Wat je hoort als het te ver gaat", "What you hear when it goes too far"],
      tekst: ["Pak je muziek te zuinig in, dan hoor je het wel. Bekkens en de s-klank van een stem gaan dan sissen en borrelen, alsof ze onder water klinken. En vlak voor een harde klap, zoals een drumslag, hoor je soms een zacht ruisje, een voorecho. Het inpakprogramma werkt in stukjes van een fractie van een seconde, en de klap besmeurt het hele stukje.", "If you pack music too sparingly, you do hear it. Cymbals and the s-sound of a voice start hissing and bubbling, as if they sound under water. And just before a loud hit, such as a drum beat, you sometimes hear a soft noise, a pre-echo. The packing program works in pieces of a fraction of a second, and the hit smears the whole piece."],
      bouwer: ["Goede inpakprogramma’s letten daarop. Komt er een klap aan, dan schakelen ze over op kortere stukjes, zodat het ruisje te kort is om op te vallen. En bij heel weinig bits laten ze liever de hoogste tonen helemaal weg dan dat ze gaan borrelen. Daarom klinkt een slechte stream vaak dof, in plaats van krakerig.", "Good packing programs watch for that. If a hit is coming, they switch to shorter pieces, so the noise is too short to notice. And with very few bits they would rather drop the highest tones completely than start bubbling. That is why a poor stream often sounds dull rather than crackly."],
      maker: ["Pre-echo ontstaat doordat kwantisatieruis over het hele MDCT-blok (bijvoorbeeld 2048 samples) wordt verspreid, ook vóór een transient. Codecs gebruiken block switching naar korte vensters (256 samples) en temporal noise shaping (TNS). Bij lage bitrates beperken ze de bandbreedte of gebruiken ze spectral band replication (SBR) om hoge tonen na te bootsen.", "Pre-echo arises because quantisation noise is spread over the whole MDCT block (for example 2048 samples), including before a transient. Codecs use block switching to short windows (256 samples) and temporal noise shaping (TNS). At low bit rates they limit the bandwidth or use spectral band replication (SBR) to imitate high tones."]
    },
    {
      kop: ["Spraak extra klein maken", "Making speech extra small"],
      tekst: ["Voor een gesprek is het nog makkelijker om te besparen, want een stem is maar één soort geluid. Een telefoon weet hoe een keel en mond klinken. Hij stuurt niet de golf zelf, maar een korte beschrijving: zo hoog, zo hard, deze klinker. De andere telefoon bouwt daar met een nagemaakte stem weer geluid van. Daarom klinkt wachtmuziek aan de telefoon zo raar.", "For a conversation it is even easier to save, because a voice is only one kind of sound. A phone knows how a throat and mouth sound. It sends not the wave itself, but a short description: this high, this loud, this vowel. The other phone builds sound from it again with an imitated voice. That is why hold music on the phone sounds so odd."],
      bouwer: ["Nieuwere programma’s gebruiken een AI-model dat heel veel stemmen heeft gehoord. Daarmee kan een gesprek met zo weinig bits dat het zelfs over een slechte verbinding in de trein nog verstaanbaar blijft. Speel je muziek af in een telefoongesprek, dan klinkt die vaak raar: het programma probeert er een stem van te maken.", "Newer programs use an AI model that has heard a great many voices. With that a conversation needs so few bits that it stays understandable even over a poor connection on a train. If you play music during a phone call, it often sounds strange: the program tries to turn it into a voice."],
      maker: ["Spraakcodecs gebruiken een bron-filtermodel: linear prediction (LPC) beschrijft het vocale kanaal, een excitatiesignaal (CELP, codebooks) de stembanden. AMR-WB werkt op 6,6 tot 23,85 kbit/s, EVS en Opus schakelen tussen spraak- en muziekmodi. Neurale codecs (bijvoorbeeld Lyra, EnCodec) halen bruikbare spraak onder 3 kbit/s.", "Speech codecs use a source-filter model: linear prediction (LPC) describes the vocal tract, an excitation signal (CELP, codebooks) the vocal cords. AMR-WB works at 6.6 to 23.85 kbit/s, EVS and Opus switch between speech and music modes. Neural codecs (for example Lyra, EnCodec) achieve usable speech below 3 kbit/s."]
    }
  ],
  proef: {
    w: "mp3",
    kop: ["Wat kan weg?", "What can go?"],
    tekst: ["Een MP3 bewaart alleen wat je kunt horen. Kies bij elk stukje of het weg kan of moet blijven.", "An MP3 only keeps what you can hear. For each piece, choose whether it can go or must stay."],
    opdracht: ["Sorteer alle zes de stukjes goed.", "Sort all six pieces correctly."]
  },
  vragen: [
    {
      q: ["Waarom kan een MP3 zoveel kleiner zijn dan een cd?", "Why can an MP3 be so much smaller than a CD?"],
      opts: [
        ["Hij laat weg wat je oor toch niet hoort", "It leaves out what your ear cannot hear anyway"],
        ["Hij speelt het liedje sneller af, dus het duurt korter", "It plays the song faster, so it lasts less time"],
        ["Hij bewaart alleen de hoge tonen, de rest maakt hij erbij", "It only stores the high tones and adds the rest back"],
        ["Hij bewaart het refrein maar één keer", "It stores the chorus only once"]
      ],
      a: 0,
      why: ["Tonen die je niet hoort of die verborgen zijn, hoeven niet in het bestand.", "Tones you cannot hear or that are hidden do not need to be in the file."]
    },
    {
      q: ["Waarom hoor je iemand niet fluisteren naast een fluitende trein?", "Why can you not hear someone whisper next to a whistling train?"],
      opts: [
        ["De harde toon verbergt zachte tonen vlak ernaast", "The loud tone hides soft tones right next to it"],
        ["Fluisteren maakt geen trillingen", "Whispering makes no vibrations"],
        ["De trein duwt alle lucht weg", "The train pushes all the air away"],
        ["Je oor kan maar één geluid tegelijk horen", "Your ear can only hear one sound at a time"]
      ],
      a: 0,
      why: ["Dat heet maskeren, en een MP3 maakt er gebruik van.", "That is called masking, and an MP3 makes use of it."]
    },
    {
      q: ["Wat is het verschil tussen compressie zonder en met verlies?", "What is the difference between lossless and lossy compression?"],
      opts: [
        ["Zonder verlies krijg je alles terug, met verlies laat je iets weg", "Lossless gives everything back, lossy leaves something out"],
        ["Met verlies klinkt altijd beter, want er is ruis weggehaald", "Lossy always sounds better, because noise has been removed"],
        ["Zonder verlies is altijd kleiner, want er gaat niets mis bij het inpakken", "Lossless is always smaller, because nothing goes wrong when packing"],
        ["Er is geen verschil, het zijn twee namen voor hetzelfde", "There is no difference, they are two names for the same thing"]
      ],
      a: 0,
      why: ["Met verlies is kleiner, maar wat weg is komt niet terug.", "Lossy is smaller, but what is gone does not come back."]
    }
  ],
  kern: [
    ["Een MP3 laat weg wat je oor toch niet hoort.", "An MP3 leaves out what your ear cannot hear anyway."],
    ["Een harde toon verbergt zachte tonen vlak ernaast: dat heet maskeren.", "A loud tone hides soft tones right next to it: that is called masking."],
    ["Compressie met verlies maakt een liedje tien keer kleiner, maar wat weg is komt niet terug.", "Lossy compression makes a song ten times smaller, but what is gone does not come back."]
  ]
});
