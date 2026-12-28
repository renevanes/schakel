import { les } from '../../les.ts';

export default les({
  slug: "app-muziek-streamen",
  titel: ["Muziek streamen", "Streaming music"],
  doel: ["Ontdek hoe een liedje in stukjes over het internet komt en waarom je app een voorraadje vooruit ophaalt.", "Discover how a song comes over the internet in pieces and why your app fetches a little stock ahead."],
  leer: ["Een liedje komt in kleine pakketjes binnen. Je telefoon bewaart een voorraadje vooruit, zodat de muziek doorspeelt als het internet even hapert. Bij een trage verbinding kiest de app een kleinere versie.", "A song arrives in small packets. Your phone keeps a little stock ahead, so the music keeps playing when the internet stutters for a moment. With a slow connection the app chooses a smaller version."],
  kaarten: [
    {
      kop: ["Niet bewaren, maar ontvangen", "Not storing, but receiving"],
      tekst: ["Bij streamen staat het liedje niet op je telefoon. Het staat op een computer van de muziekdienst. Terwijl je luistert, komt het in kleine stukjes binnen. Is een stukje gespeeld, dan wordt het weer vergeten. Je huurt dus eigenlijk toegang. Zeg je het abonnement op, of haalt de dienst een album weg, dan is het ook bij jou verdwenen. Daar staat tegenover dat je uit miljoenen liedjes kunt kiezen zonder dat je telefoon volloopt.", "When streaming, the song is not on your phone. It is on a computer of the music service. While you listen, it comes in in small pieces. Once a piece has been played, it is forgotten again. So you are really renting access. If you cancel, or if the service removes an album, it is gone for you too. On the other hand you can choose from millions of songs without filling up your phone."],
      bouwer: ["De stukjes reizen als pakketjes over het internet, net als een bericht of een webpagina. Elk pakketje heeft een adres en een volgnummer, zodat de stukjes in de goede volgorde worden afgespeeld.", "The pieces travel as packets over the internet, just like a message or a web page. Each packet has an address and a sequence number, so the pieces are played in the right order."],
      maker: ["Een muziekdienst knipt elk liedje vooraf in stukjes van een paar seconden en bewaart elk stukje in meerdere versies, van klein tot groot. Je app vraagt ze één voor één op.", "A music service cuts every song into pieces of a few seconds in advance and stores each piece in several versions, from small to large. Your app requests them one by one."]
    },
    {
      kop: ["Een voorraadje vooruit", "A little stock ahead"],
      tekst: ["Het internet is niet altijd even snel. In de trein of in een lift valt het soms even weg. Daarom haalt je app de muziek een stukje vooruit op en bewaart die in een voorraadje. Valt het internet even weg, dan speelt de muziek verder uit de voorraad. Het is als een regenton: het regent met vlagen, maar uit het kraantje komt het water rustig. Pas als het heel lang droog blijft, wordt het stil.", "The internet is not always equally fast. On the train or in a lift it sometimes drops out for a moment. That is why your app fetches the music a little ahead and keeps it in a small stock. If the internet drops out for a moment, the music plays on from the stock. It is like a water butt: the rain comes in bursts, but the water runs calmly from the tap. Only when it stays dry for very long does it go quiet."],
      bouwer: ["Zo’n voorraadje heet een buffer. Hoe groter de buffer, hoe langer de muziek door kan spelen zonder internet, maar hoe langer je bij het begin moet wachten tot er genoeg binnen is.", "Such a reserve is called a buffer. The bigger the buffer, the longer the music can play on without internet, but the longer you wait at the start until enough has arrived."],
      maker: ["Een app begint vaak al te spelen met een paar seconden in de buffer en vult hem daarna sneller aan dan hij leegloopt, tot een minuut of meer. Bij video gaat het net zo.", "An app often starts playing with a few seconds in the buffer and then fills it faster than it empties, up to a minute or more. Video works the same way."]
    },
    {
      kop: ["Groot of klein, net wat past", "Big or small, whatever fits"],
      tekst: ["Bij een snelle verbinding krijg je de mooiste versie van het liedje. Wordt je verbinding trager, dan schakelt de app ongemerkt over op een kleinere versie, die iets minder mooi klinkt. Liever iets minder mooi dan stilte. Meestal hoor je het niet eens, zeker niet in een drukke trein. Betaal je per hoeveelheid data, zet de kwaliteit onderweg dan zelf lager: dat scheelt meer dan de helft, terwijl je met gewone oortjes weinig verschil hoort.", "With a fast connection you get the best version of the song. If your connection gets slower, the app switches unnoticed to a smaller version, which sounds a little less nice. Better a little less nice than silence. Usually you do not even hear it, certainly not in a busy train. If you pay for data, set the quality lower yourself when you are out: that saves more than half, while you hear little difference with ordinary earphones."],
      bouwer: ["De app meet hoe snel de stukjes binnenkomen en kiest voor het volgende stukje de bitsnelheid die past. Muziekdiensten bieden vaak versies van 96, 160 en 320 kilobit per seconde.", "The app measures how fast the pieces arrive and chooses the bitrate that fits for the next piece. Music services often offer versions of 96, 160 and 320 kilobits per second."],
      maker: ["Kiest de app te hoog, dan loopt de buffer leeg; kiest hij te laag, dan klinkt het slechter dan nodig. De app houdt daarom de buffer in de gaten: groeit hij, dan kan een grotere versie.", "If the app chooses too high, the buffer runs empty; if it chooses too low, it sounds worse than needed. So the app keeps an eye on the buffer: if it grows, a bigger version is possible."]
    },
    {
      kop: ["Hoeveel data kost luisteren?", "How much data does listening cost?"],
      tekst: ["Een uur muziek op gewone kwaliteit is ongeveer 70 miljoen bytes. Een uur video in hoge kwaliteit is tientallen keren zoveel. Daarom kun je met hetzelfde telefoonabonnement veel meer muziek luisteren dan video kijken. Reken maar: met een abonnement van 5 miljard bytes luister je ruim zeventig uur, maar kijk je nog geen twee uur video van hoge kwaliteit. Op wifi maakt het niet uit, dus haal dingen thuis alvast binnen.", "An hour of music at ordinary quality is about 70 million bytes. An hour of video in high quality is dozens of times as much. That is why the same phone plan lets you listen to much more music than you can watch video. Do the sum: with a plan of 5 billion bytes you can listen for over seventy hours, but watch less than two hours of high-quality video. On wifi it does not matter, so fetch things at home beforehand."],
      bouwer: ["Reken het zelf: 160 kilobit per seconde keer 3600 seconden is 576 miljoen bits. Gedeeld door 8 is dat 72 miljoen bytes.", "Work it out yourself: 160 kilobits per second times 3600 seconds is 576 million bits. Divided by 8 that is 72 million bytes."],
      maker: ["Daarom bieden muziekdiensten luisteren zonder internet aan: het liedje staat dan versleuteld op je telefoon, zodat alleen de app het kan afspelen en je geen data verbruikt.", "That is why music services offer listening without internet: the song is then stored encrypted on your phone, so only the app can play it and you use no data."]
    },
    {
      kop: ["Van zanger tot je oor", "From singer to your ear"],
      tekst: ["Zet alles achter elkaar. Een zanger zingt in een microfoon, een omzetter meet de golf en de computer laat weg wat je niet hoort. Het internet brengt de stukjes, je telefoon zet de getallen terug naar spanning en je oortje trilt. Je oor maakt er weer muziek van. Van trilling naar getal en weer naar trilling: alles ertussenin is alleen het vervoer.", "Put it all in a row. A singer sings into a microphone, a converter measures the wave and the computer leaves out what you cannot hear. The internet brings the pieces, your phone turns the numbers back into voltage and your earbud vibrates. Your ear turns it into music again. From vibration to number and back to vibration: everything in between is just transport."],
      bouwer: ["Bij elke stap wordt het signaal omgezet: lucht naar spanning, spanning naar getallen, getallen naar pakketjes en weer terug. Bij draadloze oortjes gaan de getallen via bluetooth naar het oortje, en zit de DAC in het oortje zelf.", "At every step the signal is converted: air to voltage, voltage to numbers, numbers to packets and back again. With wireless earbuds the numbers go to the earbud via Bluetooth, and the DAC sits in the earbud itself."],
      maker: ["Bluetooth heeft weinig ruimte, dus het geluid wordt onderweg naar je oortje nog een keer ingepakt, met een eigen codec van zo’n 250 tot 990 kilobit per seconde.", "Bluetooth has little room, so on the way to your earbud the sound is packed once more, with its own codec of about 250 to 990 kilobits per second."]
    },
    {
      kop: ["Even hard", "Equally loud"],
      tekst: ["Jarenlang maakten studio’s liedjes steeds harder, omdat een harder liedje op de radio meer opviel. Zachte en harde stukken werden daarvoor platgedrukt tot alles even hard was. Muziekdiensten doen daar nu iets aan: ze meten hoe hard elk liedje gemiddeld klinkt, en zetten luide liedjes zachter, zodat alles in je lijst ongeveer even hard speelt.", "For years studios made songs louder and louder, because a louder song stood out more on the radio. Soft and loud parts were squashed until everything was equally loud. Music services now do something about that: they measure how loud each song sounds on average, and turn loud songs down, so everything in your list plays at about the same volume."],
      bouwer: ["Daardoor heeft platdrukken geen zin meer: het liedje wordt toch zachter gezet, en klinkt dan vooral vlak. Een liedje met rust en uitschieters klinkt daarentegen levendig. Je kunt het gelijkmaken in de app uitzetten, maar dan moet je bij elk liedje zelf aan de volumeknop. Bij een album blijft het verschil tussen nummers vaak bewust staan.", "That means squashing no longer makes sense: the song is turned down anyway, and then mainly sounds flat. A song with calm parts and peaks, on the other hand, sounds lively. You can switch the levelling off in the app, but then you have to adjust the volume yourself for every song. With an album the difference between tracks is often kept on purpose."],
      maker: ["Loudness normalisation meet integrated loudness in LUFS volgens ITU-R BS.1770 (K-gewogen, met gating). Streamingdiensten normaliseren rond −14 LUFS (Spotify standaard), Apple Music rond −16 LUFS; album mode behoudt relatieve niveaus. De loudness war leverde masters rond −6 tot −8 LUFS met een kleine crestfactor en zichtbare clipping.", "Loudness normalisation measures integrated loudness in LUFS according to ITU-R BS.1770 (K-weighted, with gating). Streaming services normalise around −14 LUFS (Spotify default), Apple Music around −16 LUFS; album mode keeps relative levels. The loudness war produced masters around −6 to −8 LUFS with a small crest factor and visible clipping."]
    },
    {
      kop: ["Muziek in je zak zonder internet", "Music in your pocket without internet"],
      tekst: ["Je kunt liedjes van een muziekdienst downloaden om in het vliegtuig te luisteren. Ze staan dan echt op je telefoon, maar versleuteld, met een sleutel die alleen jouw app kent. Kopieer je het bestand naar een andere telefoon, dan kan die het niet afspelen. Zo blijft het liedje van de dienst, ook al staat het bij jou. Zeg je op, dan zijn ze niet meer af te spelen.", "You can download songs from a music service to listen on a plane. They are then really on your phone, but encrypted, with a key only your app knows. If you copy the file to another phone, it cannot play it. That way the song stays the service’s, even though it is on your phone. If you cancel, they can no longer be played."],
      bouwer: ["Af en toe moet je app wel even online, bijvoorbeeld eens per maand. Dan controleert hij of je abonnement nog loopt. Is dat gestopt, dan worden de sleutels ongeldig en speelt de muziek niet meer af. Wie muziek echt wil bezitten, koopt een bestand zonder slot, of een cd of plaat die je zelf in de kast zet.", "Now and then your app does have to go online, for example once a month. It then checks whether your subscription is still running. If it has stopped, the keys become invalid and the music no longer plays. Whoever really wants to own music buys a file without a lock, or a CD or record that you put on your own shelf."],
      maker: ["Offline-downloads zijn beschermd met DRM: de audio is versleuteld (bijvoorbeeld AES-CTR of CBCS in CMAF), en de licentie met de content key is gebonden aan apparaat en account, met een vervaldatum die periodiek online wordt verlengd. Sleutels worden bewaard in een beveiligde omgeving (Widevine of FairPlay).", "Offline downloads are protected with DRM: the audio is encrypted (for example AES-CTR or CBCS in CMAF), and the licence with the content key is bound to device and account, with an expiry date renewed periodically online. Keys are stored in a secure environment (Widevine or FairPlay)."]
    }
  ],
  proef: {
    w: "buffer",
    kop: ["Speel zonder haperen", "Play without stuttering"],
    tekst: ["Bovenin zie je hoeveel seconden muziek er elke seconde binnenkomt. In de tunnel komt er niets. Kies hoeveel seconden voorraad je app vooruit ophaalt.", "At the top you see how many seconds of music arrive each second. In the tunnel nothing arrives. Choose how many seconds of stock your app fetches ahead."],
    opdracht: ["Kies de kleinste voorraad waarmee de muziek nooit stilvalt.", "Choose the smallest stock with which the music never stops."]
  },
  vragen: [
    {
      q: ["Waarom haalt een muziekapp het liedje een stukje vooruit op?", "Why does a music app fetch the song a little ahead?"],
      opts: [
        ["Zodat de muziek doorspeelt als het internet even hapert", "So the music plays on when the internet stutters for a moment"],
        ["Zodat het liedje harder klinkt", "So the song sounds louder"],
        ["Om het liedje sneller af te spelen", "To play the song faster"],
        ["Omdat het liedje anders niet op de telefoon past", "Because otherwise the song does not fit on the phone"]
      ],
      a: 0,
      why: ["Het voorraadje, de buffer, overbrugt een korte stilte in de verbinding.", "The stock, the buffer, bridges a short gap in the connection."]
    },
    {
      q: ["Je verbinding wordt trager. Wat doet een slimme muziekapp?", "Your connection gets slower. What does a smart music app do?"],
      opts: [
        ["Hij schakelt over op een kleinere versie die iets minder mooi klinkt", "It switches to a smaller version that sounds a little less nice"],
        ["Hij speelt het liedje langzamer af, zodat de data het kan bijhouden", "It plays the song more slowly, so that the data can keep up with it"],
        ["Hij stopt meteen en wacht tot de hele rest binnen is", "It stops straight away and waits until all the rest has arrived"],
        ["Hij laat de zang weg, want die kost de meeste data", "It leaves out the vocals, because they cost the most data"]
      ],
      a: 0,
      why: ["Liever iets minder mooi dan stilte: de app kiest de bitsnelheid die past.", "Better a little less nice than silence: the app chooses the bitrate that fits."]
    },
    {
      q: ["Waarom kost een uur video veel meer data dan een uur muziek?", "Why does an hour of video cost much more data than an hour of music?"],
      opts: [
        ["Bewegend beeld bevat veel meer informatie per seconde dan geluid", "Moving pictures contain much more information per second than sound"],
        ["Een video heeft hogere tonen, en hoge tonen kosten meer data", "A video has higher tones, and high tones cost more data"],
        ["Bij video wordt het geluid twee keer verstuurd, voor elk oor apart", "With video the sound is sent twice, once for each ear"],
        ["Video wordt nooit ingepakt, muziek wel, en daarom is muziek kleiner", "Video is never packed, only music is, so music ends up smaller"]
      ],
      a: 0,
      why: ["Ook ingepakt is een uur video tientallen keren zoveel bytes.", "Even packed, an hour of video is dozens of times as many bytes."]
    }
  ],
  kern: [
    ["Bij streamen komt een liedje in kleine pakketjes binnen en wordt het daarna vergeten.", "When streaming, a song arrives in small packets and is forgotten afterwards."],
    ["Een voorraadje vooruit, de buffer, houdt de muziek gaande als het internet hapert.", "A little stock ahead, the buffer, keeps the music going when the internet stutters."],
    ["Bij een trage verbinding kiest de app een kleinere versie in plaats van stilte.", "With a slow connection the app picks a smaller version instead of silence."]
  ]
});
