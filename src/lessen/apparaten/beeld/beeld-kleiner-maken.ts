import { les } from '../../les';

export default les({
  slug: "app-beeld-kleiner-maken",
  titel: ["Beeld kleiner maken", "Making pictures smaller"],
  doel: ["Ontdek hoe een foto tien keer kleiner wordt en hoe een video alleen verstuurt wat verandert.", "Discover how a photo gets ten times smaller and how a video only sends what changes."],
  leer: ["Een foto wordt kleiner door fijne details en kleurverschillen weg te laten die je oog toch niet ziet. Een video stuurt af en toe een heel beeld en daartussen alleen wat er verandert.", "A photo gets smaller by leaving out fine detail and colour differences your eye does not see anyway. A video sends a whole picture now and then and in between only what changes."],
  kaarten: [
    {
      kop: ["Te veel getallen", "Too many numbers"],
      tekst: ["Een foto van twaalf miljoen pixels met drie bytes per pixel is 36 miljoen bytes. Een minuut video met 25 van zulke beelden per seconde zou tientallen miljarden bytes zijn. Dat past niet in een telefoon en niet door een gewone internetverbinding. Toch kijk je onderweg gewoon een film. Dat kan alleen omdat er heel slim wordt ingepakt: van honderd delen blijft er soms maar één over, en je merkt het nauwelijks.", "A photo of twelve million pixels with three bytes per pixel is 36 million bytes. A minute of video with 25 such pictures per second would be tens of billions of bytes. That does not fit in a phone or through an ordinary internet connection. Yet you simply watch a film on the way. That is only possible because it is packed very cleverly: of a hundred parts sometimes only one is left, and you hardly notice."],
      heel: ['maker'], bouwer: ["Net als bij geluid gebruikt beeld compressie met verlies: weglaten wat je toch niet ziet. Een foto als JPEG is zo’n tien keer kleiner, een video vaak honderd keer of meer.", "Just as with sound, pictures use lossy compression: leaving out what you do not see anyway. A photo as JPEG is about ten times smaller, a video often a hundred times or more."],
      maker: ["Een minuut video in Full HD met 25 beeldjes per seconde is ongerekend 9,3 miljard bytes. Ingepakt is dat rond de 40 miljoen bytes: meer dan tweehonderd keer kleiner.", "A minute of Full HD video at 25 frames per second is 9.3 billion bytes unpacked. Packed it is around 40 million bytes: more than two hundred times smaller."]
    },
    {
      kop: ["Helderheid telt meer dan kleur", "Brightness counts more than colour"],
      tekst: ["Je oog ziet verschillen in licht en donker veel scherper dan verschillen in kleur. Daarom bewaart een foto de helderheid van elk pixel, maar de kleur maar voor elk blokje van vier pixels. Dat scheelt de helft, en je ziet het niet. Je ziet het pas bij een felle rode letter op een blauwe achtergrond: de rand ziet er dan wat rafelig uit. Bij een gezicht of een landschap valt het nooit op.", "Your eye sees differences in light and dark much more sharply than differences in colour. That is why a photo stores the brightness of every pixel, but the colour only for each block of four pixels. That saves half, and you do not see it. You only see it with a bright red letter on a blue background: the edge then looks a bit ragged. With a face or a landscape you never notice."],
      bouwer: ["Hiervoor zet de computer rood, groen en blauw eerst om in één getal voor helderheid en twee voor kleur. Die twee kleurgetallen worden daarna maar voor elk vierde pixel bewaard.", "For this the computer first converts red, green and blue into one number for brightness and two for colour. Those two colour numbers are then only stored for every fourth pixel."],
      maker: ["Dit heet kleursubsampling. Het komt nog uit de kleurentelevisie, die op dezelfde manier kleur toevoegde aan het zwart-witsignaal zonder dat de zwart-wittoestellen het merkten.", "This is called chroma subsampling. It dates back to colour television, which added colour to the black-and-white signal in the same way without the black-and-white sets noticing."]
    },
    {
      kop: ["Blokjes van acht bij acht", "Blocks of eight by eight"],
      tekst: ["Een JPEG knipt de foto in blokjes van acht bij acht pixels. Van elk blokje bewaart hij eerst het gemiddelde en de grove patronen, en pas daarna de fijne details. Fijne details die je bijna niet ziet, worden afgerond of weggelaten. Jij kiest zelf hoe streng dat gaat: de kwaliteit bij het opslaan is niets anders dan hoeveel details je weggooit. Zet je hem te laag, dan zie je de blokjes zelf.", "A JPEG cuts the photo into blocks of eight by eight pixels. Of each block it first stores the average and the coarse patterns, and only then the fine details. Fine details you hardly see are rounded off or left out. You choose how strictly that is done: the quality when saving is nothing but how many details you throw away. If you set it too low, you see the blocks themselves."],
      bouwer: ["Elk blokje wordt uitgedrukt als een som van 64 vaste patronen, van egaal tot heel fijn geblokt, net zoals een klank een som is van tonen. De fijnste patronen krijgen weinig bits.", "Each block is expressed as a sum of 64 fixed patterns, from plain to very finely chequered, just as a sound is a sum of tones. The finest patterns get few bits."],
      maker: ["Die omrekening heet de discrete cosinustransformatie. Bij een lage kwaliteit zie je de blokjes ervan: randjes om scherpe letters en vlakken die uit tegeltjes lijken te bestaan.", "That conversion is called the discrete cosine transform. At a low quality you see the blocks it makes: fringes around sharp letters and areas that seem to consist of tiles."]
    },
    {
      kop: ["Video: alleen wat verandert", "Video: only what changes"],
      tekst: ["In een video lijkt het ene beeldje bijna op het volgende. Bij iemand die het nieuws leest, beweegt de mond, maar de achtergrond blijft gelijk. Daarom stuurt een video af en toe een heel beeld, en daartussen alleen de stukjes die veranderen. Vaak zegt hij zelfs alleen: dit stukje is een beetje naar links geschoven. Raakt er iets kwijt, dan blijft er een vlek hangen tot het volgende hele beeld komt.", "In a video one frame looks almost like the next. With someone reading the news, the mouth moves, but the background stays the same. That is why a video sends a whole picture now and then, and in between only the pieces that change. Often it even just says: this piece has moved a little to the left. If something gets lost, a smudge stays until the next full picture arrives."],
      bouwer: ["Het hele beeld heet een sleutelbeeld. Daartussen staan beeldjes met alleen de verschillen. Ook beweging wordt slim opgeslagen: dit blokje is hetzelfde als dat blokje uit het vorige beeld, maar drie pixels naar rechts.", "The whole picture is called a key frame. In between are frames with only the differences. Movement is also stored cleverly: this block is the same as that block from the previous picture, but three pixels to the right."],
      maker: ["Sleutelbeelden komen meestal elke paar seconden. Begin je midden in een video te kijken of spoel je door, dan moet de speler wachten tot het volgende sleutelbeeld. Gaat er een stukje mis, dan zie je blokken tot het volgende sleutelbeeld alles herstelt.", "Key frames usually come every few seconds. If you start watching in the middle of a video or skip ahead, the player has to wait for the next key frame. If a piece goes wrong, you see blocks until the next key frame repairs everything."]
    },
    {
      kop: ["Waarom confetti lastig is", "Why confetti is hard"],
      tekst: ["Bij een rustig beeld verandert weinig, en is de video klein. Bij confetti, regen of een zwerm vogels verandert bijna elk pixel in elk beeldje. Dan moet de video veel meer versturen, of hij wordt blokkerig. Dat zie je soms bij vuurwerk op tv. Een praatprogramma heeft daarom veel minder nodig dan een voetbalwedstrijd, ook al ziet het er even scherp uit. Een goede dienst geeft moeilijke stukken vanzelf meer ruimte.", "With a calm picture little changes, and the video is small. With confetti, rain or a flock of birds almost every pixel changes in every frame. Then the video has to send much more, or it gets blocky. You sometimes see that with fireworks on TV. That is why a talk show needs much less than a football match, even if it looks just as sharp. A good service gives difficult parts more room by itself."],
      bouwer: ["Een video heeft vaak een vaste bitsnelheid. Bij veel beweging is die te klein voor alle verschillen, dus rondt de codec grover af en worden blokjes zichtbaar.", "A video often has a fixed bitrate. With a lot of movement that is too small for all differences, so the codec rounds more coarsely and blocks become visible."],
      maker: ["Moderne codecs zoals AV1 kunnen ook korrel en ruis weglaten en de ontvanger zelf nieuwe korrel laten verzinnen die erop lijkt. Dat bespaart veel bits, want echte ruis is het lastigst in te pakken.", "Modern codecs such as AV1 can also leave out grain and noise and let the receiver invent new grain that looks similar. That saves a lot of bits, because real noise is the hardest to pack."]
    },
    {
      kop: ["Nieuwere manieren van inpakken", "Newer ways of packing"],
      tekst: ["Het bekende fotoformaat bestaat al sinds 1992. Inmiddels zijn er nieuwere manieren die hetzelfde beeld met ongeveer de helft van de bytes bewaren. Ze gebruiken blokjes van verschillende maten: grote blokken voor een egale lucht, kleine voor een gezicht vol details. En ze voorspellen een blokje uit de buren, zodat alleen het verschil bewaard hoeft te worden.", "The well-known photo format has existed since 1992. By now there are newer ways that store the same picture with about half the bytes. They use blocks of different sizes: big blocks for an even sky, small ones for a face full of detail. And they predict a block from its neighbours, so only the difference needs to be stored."],
      bouwer: ["Je telefoon bewaart foto’s vaak al in zo’n nieuwer formaat. Stuur je er een naar een oude computer, dan kan die hem soms niet openen. Daarom zet de telefoon de foto bij het delen vaak om naar het oude formaat. Websites doen het andersom: die gebruiken steeds vaker nieuwe formaten, omdat kleinere plaatjes sneller laden.", "Your phone often already stores photos in such a newer format. If you send one to an old computer, it sometimes cannot open it. So the phone often converts the photo to the old format when sharing. Websites do the opposite: they use new formats more and more, because smaller pictures load faster."],
      maker: ["JPEG (1992) gebruikt een vaste 8×8-DCT met huffmancodering. HEIC (HEVC intra) en AVIF (AV1 intra) gebruiken variabele blokgroottes tot 64×64, intrapredictie in vele richtingen, in-loop-filters en arithmetische codering, met circa 50 procent kleinere bestanden bij gelijke kwaliteit. JPEG XL biedt bovendien verliesvrije hercompressie van bestaande JPEG’s.", "JPEG (1992) uses a fixed 8×8 DCT with Huffman coding. HEIC (HEVC intra) and AVIF (AV1 intra) use variable block sizes up to 64×64, intra prediction in many directions, in-loop filters and arithmetic coding, giving about 50 percent smaller files at equal quality. JPEG XL also offers lossless recompression of existing JPEGs."]
    },
    {
      kop: ["Steeds opnieuw opslaan", "Saving again and again"],
      tekst: ["Elke keer dat een foto in het oude formaat wordt ingepakt, gaat er een beetje informatie verloren. Bewerk je een foto, sla je hem op, en doe je dat nog eens en nog eens, dan wordt hij steeds slechter. Rond scherpe randen zoals letters verschijnen dan vlekjes en kringeltjes. En in een egale lucht zie je de blokjes van acht bij acht verschijnen. Zo simpel is dat.", "Every time a photo is packed in the old format, a little information is lost. If you edit a photo, save it, and do that again and again, it gets worse each time. Around sharp edges, such as letters, little smudges and ripples appear. And in an even sky you see the eight-by-eight blocks show up. It is that simple."],
      bouwer: ["Dat zie je ook bij plaatjes die heel vaak gedeeld zijn: elke app pakt ze opnieuw in, en na tientallen keren is een plaatje vaag en blokkerig. Wie foto’s bewerkt, werkt daarom liever met een versie die niets weggooit, en maakt pas aan het eind één keer een kleiner bestand om te delen.", "You also see this in pictures that have been shared very often: every app packs them again, and after dozens of times a picture is blurry and blocky. That is why people who edit photos prefer to work with a version that throws nothing away, and only make a smaller file once at the end for sharing."],
      maker: ["Generatieverlies ontstaat doordat elke JPEG-cyclus kleuromzetting, chroma-subsampling en kwantisatie van DCT-coëfficiënten opnieuw toepast, met afrondingsfouten die zich opstapelen, vooral bij afwijkende kwaliteitsinstellingen of verschoven 8×8-rasters. Typische artefacten: ringing (Gibbs) rond randen en blocking. Werk in een verliesvrij formaat (PNG, TIFF, RAW).", "Generation loss arises because each JPEG cycle reapplies colour conversion, chroma subsampling and quantisation of DCT coefficients, with rounding errors that pile up, especially with different quality settings or shifted 8×8 grids. Typical artefacts: ringing (Gibbs) around edges and blocking. Work in a lossless format (PNG, TIFF, RAW)."]
    }
  ],
  proef: {
    w: "videoVerschil",
    kop: ["Wat moet er opnieuw?", "What needs sending again?"],
    tekst: ["Je ziet twee beeldjes van een video van 8 bij 8 vakjes. Hoeveel vakjes zijn veranderd en moeten opnieuw verstuurd worden?", "You see two frames of a video of 8 by 8 squares. How many squares have changed and need to be sent again?"],
    opdracht: ["Tel de verschillen bij alle vier de paren.", "Count the differences for all four pairs."]
  },
  vragen: [
    {
      q: ["Waarom bewaart een foto de kleur minder fijn dan de helderheid?", "Why does a photo store colour less finely than brightness?"],
      opts: [
        ["Je oog ziet verschillen in licht veel scherper dan in kleur", "Your eye sees differences in light much more sharply than in colour"],
        ["Kleur verbleekt met de tijd, dus fijne kleur zou toch verdwijnen", "Colour fades over time, so fine colour would disappear anyway"],
        ["Een scherm kan maar weinig kleuren laten zien, dus meer heeft geen zin", "A screen can only show a few colours, so more would be of no use"],
        ["Helderheid is minder belangrijk", "Brightness is less important"]
      ],
      a: 0,
      why: ["Wat je oog minder fijn ziet, hoeft ook minder fijn bewaard.", "What your eye sees less finely need not be stored as finely."]
    },
    {
      q: ["Hoe maakt een video zich zo klein?", "How does a video make itself so small?"],
      opts: [
        ["Hij stuurt af en toe een heel beeld en daartussen alleen wat verandert", "It sends a whole picture now and then and in between only what changes"],
        ["Hij laat de helft van de beeldjes weg, en je oog merkt dat niet", "It leaves out half of the frames, and your eye does not notice"],
        ["Hij speelt alles in zwart-wit af en kleurt het pas op het scherm in", "It plays everything in black and white and colours it in on the screen"],
        ["Hij gebruikt minder pixels dan een foto en vergroot ze bij het afspelen", "It uses fewer pixels than a photo and enlarges them when playing"]
      ],
      a: 0,
      why: ["Opeenvolgende beeldjes lijken sterk op elkaar, dus de verschillen zijn klein.", "Consecutive frames look very much alike, so the differences are small."]
    },
    {
      q: ["Waarom wordt vuurwerk op tv soms blokkerig?", "Why do fireworks on TV sometimes get blocky?"],
      opts: [
        ["Bijna elk pixel verandert, en er zijn niet genoeg bits voor alle verschillen", "Almost every pixel changes, and there are too few bits for all the changes"],
        ["Vuurwerk is te fel voor de camera, en fel licht maakt altijd blokjes", "Fireworks are too bright for the camera, and bright light always makes blocks"],
        ["De tv kan geen rood laten zien en vult dat op met blokjes", "The TV cannot show red and fills it in with blocks"],
        ["De zender stuurt bij vuurwerk expres minder pixels om je ogen te sparen", "The station sends fewer pixels on purpose during fireworks to spare your eyes"]
      ],
      a: 0,
      why: ["Bij veel beweging rondt de codec grover af, en dan zie je blokjes.", "With a lot of movement the codec rounds more coarsely, and then you see blocks."]
    }
  ],
  kern: [
    ["Een foto wordt kleiner door weg te laten wat je oog toch niet ziet.", "A photo gets smaller by leaving out what your eye does not see anyway."],
    ["Kleur wordt minder fijn bewaard dan helderheid.", "Colour is stored less finely than brightness."],
    ["Een video stuurt af en toe een heel beeld en daartussen alleen wat verandert.", "A video sends a whole picture now and then and in between only what changes."]
  ]
});
