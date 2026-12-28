import { les } from '../../les.ts';

export default les({
  slug: "app-van-uitzending-tot-stream",
  titel: ["Van uitzending tot stream", "From broadcast to stream"],
  doel: ["Volg een tv-programma van de camera tot je scherm, door de lucht, door een kabel of via internet.", "Follow a TV programme from the camera to your screen, through the air, through a cable or via the internet."],
  leer: ["Een programma wordt opgenomen, ingepakt en verspreid: via een zendmast, een satelliet, een kabel of internet. Uitzenden stuurt één signaal naar iedereen; streamen stuurt iedereen een eigen stroom.", "A programme is recorded, packed and distributed: via a mast, a satellite, a cable or the internet. Broadcasting sends one signal to everyone; streaming sends everyone their own stream."],
  kaarten: [
    {
      kop: ["In de studio", "In the studio"],
      tekst: ["In een studio staan meerdere camera’s. Een regisseur kiest steeds welke camera je ziet, en voegt namen, de klok of een filmpje toe. Al die beelden komen samen in een regiekamer en worden één signaal: het programma. Bij een grote wedstrijd staan er wel twintig of meer, en heeft iemand anders de taak om binnen een paar tellen een herhaling klaar te zetten. Pas daarna gaat het programma de deur uit.", "A studio has several cameras. A director keeps choosing which camera you see, and adds names, the clock or a clip. All those pictures come together in a control room and become one signal: the programme. At a big match there are twenty or more, and someone else has the job of getting a replay ready within a few seconds. Only then does the programme go out the door."],
      bouwer: ["Alle camera’s lopen in dezelfde maat, zodat de regisseur zonder schok kan wisselen. Een centrale klok stuurt die maat naar elke camera en elk apparaat in het gebouw.", "All cameras run in the same beat, so the director can switch without a jolt. A central clock sends that beat to every camera and every device in the building."],
      maker: ["In de studio gaat het beeld nog uitgepakt over speciale kabels of over een netwerk, met miljarden bits per seconde. Pas als het programma het gebouw uit gaat, wordt het ingepakt.", "In the studio the picture still goes unpacked over special cables or over a network, with billions of bits per second. Only when the programme leaves the building is it packed."]
    },
    {
      kop: ["Door de lucht", "Through the air"],
      tekst: ["Het oudste pad is door de lucht: een hoge zendmast zendt het programma uit en een antenne op het dak vangt het op. Iedereen in de buurt kan het tegelijk ontvangen, of het nu tien of een miljoen kijkers zijn. Er raakt niets overbelast, want een antenne neemt niets weg van een ander. Alleen moet de zender wel in zicht zijn: achter een heuvel of een hoog gebouw wordt het zwak.", "The oldest route is through the air: a tall mast broadcasts the programme and an antenna on the roof catches it. Everyone nearby can receive it at the same time, whether there are ten or a million viewers. Nothing gets overloaded, because one aerial takes nothing away from another. The transmitter does have to be in sight, though: behind a hill or a tall building the signal gets weak."],
      bouwer: ["Tv door de lucht is nu digitaal: meerdere zenders zitten samen in één band, net als bij digitale radio. In Nederland gaat zo’n tiental zenders via de lucht.", "TV through the air is now digital: several stations sit together in one band, just like digital radio. In the Netherlands about ten stations go through the air."],
      maker: ["Een digitale tv-zender zendt per band zo’n 20 tot 40 megabit per seconde uit, genoeg voor een paar zenders in hoge kwaliteit. De bits worden net als bij wifi over duizenden smalle draaggolfjes verdeeld.", "A digital TV transmitter sends about 20 to 40 megabits per second per band, enough for a few stations in high quality. Just as with wifi, the bits are spread over thousands of narrow carriers."]
    },
    {
      kop: ["Via een satelliet", "Via a satellite"],
      tekst: ["Een satelliet hangt 36 000 kilometer boven de evenaar en draait precies zo snel als de aarde. Voor jou staat hij dus stil. Hij ontvangt het programma van de aarde en zendt het terug naar een heel werelddeel. Een schotel op je huis wijst er vast naartoe. Heen en terug is het zo’n kwart seconde. Bij een zware regenbui kan het beeld haperen, want dikke druppels houden het signaal deels tegen.", "A satellite hangs 36,000 kilometres above the equator and turns exactly as fast as the Earth. So for you it stands still. It receives the programme from Earth and sends it back to a whole continent. A dish on your house points at it permanently. Up and down takes about a quarter of a second. In heavy rain the picture can stutter, because thick drops partly block the signal."],
      bouwer: ["Zo’n baan heet een geostationaire baan. Het signaal is erg zwak als het aankomt, daarom vangt een schotel het op en bundelt het naar één punt, waar een kastje het versterkt.", "Such an orbit is called a geostationary orbit. The signal is very weak when it arrives, which is why a dish catches it and focuses it onto one point, where a small box amplifies it."],
      maker: ["Heen en terug is 72 000 kilometer: het signaal doet er een kwart seconde over. Voor tv maakt dat niet uit, maar een telefoongesprek via zo’n satelliet heeft een merkbare pauze.", "There and back is 72,000 kilometres: the signal takes a quarter of a second. For TV that does not matter, but a phone call via such a satellite has a noticeable pause."]
    },
    {
      kop: ["Uitzenden of streamen", "Broadcasting or streaming"],
      tekst: ["Bij uitzenden gaat één signaal naar iedereen tegelijk. Bij streamen krijgt elke kijker een eigen stroom uit een computer van de dienst, wanneer hij maar wil. Dat is handig, maar bij een finale waar miljoenen tegelijk kijken, moet die computer miljoenen stromen tegelijk sturen. Daar staat tegenover dat jij kunt pauzeren, terugspoelen en ’s nachts kijken. Bij uitzenden is iedereen op hetzelfde moment aan dezelfde minuut.", "With broadcasting one signal goes to everyone at once. With streaming each viewer gets their own stream from a computer of the service, whenever they like. That is handy, but with a final where millions watch at once, that computer has to send millions of streams at once. On the other hand you can pause, rewind and watch at night. With broadcasting everyone is at the same minute at the same moment."],
      bouwer: ["Daarom zetten streamdiensten kopieën van hun video’s op computers dicht bij de kijkers, in elke stad. Zo hoeft niet elke stroom de hele wereld over.", "That is why streaming services put copies of their videos on computers close to the viewers, in every city. That way not every stream has to cross the whole world."],
      maker: ["Zo’n verspreid netwerk van kopieën heet een netwerk voor inhoudslevering. Een populaire serie staat dan al bij je internetaanbieder in de buurt voordat je op afspelen drukt.", "Such a spread-out network of copies is called a content delivery network. A popular series is then already at your internet provider nearby before you press play."]
    },
    {
      kop: ["Waarom live later is", "Why live is later"],
      tekst: ["Kijk je een wedstrijd via internet, dan hoor je de buren soms juichen voordat jij het doelpunt ziet. Elke stap kost tijd: inpakken, verspreiden, een voorraadje opbouwen, uitpakken. Via internet loop je vaak een halve minuut achter. Dat voorraadje is expres: hapert je verbinding even, dan speelt je tv gewoon door uit wat er al binnen is. Hoe groter het is, hoe rustiger het beeld, maar hoe later je juicht.", "Watch a match via the internet, and you sometimes hear the neighbours cheer before you see the goal. Every step takes time: packing, distributing, building up a stock, unpacking. Via the internet you are often half a minute behind. That stock is on purpose: if your connection stutters, your TV simply plays on from what is already in. The bigger it is, the calmer the picture, but the later you cheer."],
      bouwer: ["De grootste vertraging zit in de buffer: je app wacht tot er een paar stukjes van een paar seconden binnen zijn, om haperen te voorkomen. Kortere stukjes geven minder vertraging, maar meer kans op haperen.", "The biggest delay is in the buffer: your app waits until a few pieces of a few seconds have arrived, to prevent stuttering. Shorter pieces give less delay, but more chance of stuttering."],
      maker: ["Tv door de lucht loopt een paar seconden achter, satelliet iets meer, internet vaak 20 tot 40 seconden. Speciale manieren van streamen halen dat terug tot onder de paar seconden, met kleine stukjes en een kleine buffer.", "TV through the air is a few seconds behind, satellite a bit more, internet often 20 to 40 seconds. Special ways of streaming bring that back to under a few seconds, with small pieces and a small buffer."]
    },
    {
      kop: ["Een kopie bij jou in de buurt", "A copy near you"],
      tekst: ["Als miljoenen mensen tegelijk dezelfde serie kijken, kan één computer dat niet aan. Daarom staan er kopieën van populaire films en series op computers verspreid over de wereld, soms zelfs in het gebouw van je internetprovider. Druk je op afspelen, dan haalt je tv de beelden van de dichtstbijzijnde kopie. Dat gaat sneller en scheelt een hoop verkeer.", "When millions of people watch the same series at once, one computer cannot handle it. That is why copies of popular films and series sit on computers spread across the world, sometimes even in the building of your internet provider. When you press play, your TV fetches the pictures from the nearest copy. That is faster and saves a lot of traffic."],
      bouwer: ["Dat is sneller, want de beelden hoeven minder ver te reizen, en het ontlast de rest van het internet. ’s Nachts, als weinig mensen kijken, zetten diensten alvast de nieuwe afleveringen van morgen klaar op al die computers. Zo kan een nieuwe serie om negen uur ’s ochtends bij iedereen tegelijk soepel starten.", "That is faster, because the pictures have less far to travel, and it relieves the rest of the internet. At night, when few people are watching, services already put tomorrow’s new episodes ready on all those computers. That way a new series can start smoothly for everyone at nine in the morning."],
      maker: ["Een content delivery network (CDN) plaatst edge-caches in internet exchanges en bij ISP’s (bijvoorbeeld Netflix Open Connect-appliances). DNS of anycast stuurt clients naar een nabije node; populaire content wordt buiten de piekuren proactief ingeladen (pre-positioning). Het merendeel van het videoverkeer komt zo uit de cache van de eigen provider.", "A content delivery network (CDN) places edge caches in internet exchanges and at ISPs (for example Netflix Open Connect appliances). DNS or anycast directs clients to a nearby node; popular content is loaded proactively outside peak hours (pre-positioning). Most video traffic thus comes from the provider’s own cache."]
    },
    {
      kop: ["Hoe weten ze wat je kijkt?", "How do they know what you watch?"],
      tekst: ["Bij een stream weet de dienst precies wie wat kijkt, en hoe lang. Bij gewone tv door de lucht weet de zender dat niet. Daarom hebben een paar duizend huishoudens een meetkastje bij de tv. Dat houdt bij welke zender aan staat en wie er kijkt. Uit die groep wordt geschat hoe het hele land kijkt. Dat werkt als de groep goed gekozen is, met oud en jong, stad en dorp.", "With a stream the service knows exactly who watches what, and for how long. With ordinary TV through the air the station does not know. That is why a few thousand households have a measuring box by the TV. It keeps track of which channel is on and who is watching. From that group it is estimated how the whole country watches. That works if the group is well chosen, with old and young, town and village."],
      bouwer: ["Het kastje herkent de zender vaak aan een onhoorbaar codetje dat in het geluid van elk programma verstopt zit. Ook programma’s die je later terugkijkt, worden zo herkend. De kijkers in de groep zijn met zorg gekozen, zodat ze samen op het hele land lijken: allerlei mensen, in stad en dorp. Zo zegt een kleine groep toch iets over miljoenen.", "The box often recognises the channel by an inaudible code hidden in the sound of every programme. Programmes you watch back later are recognised this way too. The viewers in the group are carefully chosen, so that together they resemble the whole country: all kinds of people, town and village. That way a small group still says something about millions."],
      maker: ["Kijkcijferonderzoek gebruikt een representatief panel (in Nederland circa 1200 huishoudens) met people meters; identificatie gaat via audio-watermerken of audio-fingerprinting, aangevuld met census-data uit streamingplatforms. Weging en ophoging naar de populatie gebeuren op basis van een vastgesteld onderzoeksontwerp.", "Audience measurement uses a representative panel (in the Netherlands about 1200 households) with people meters; identification goes via audio watermarks or audio fingerprinting, supplemented with census data from streaming platforms. Weighting and projection to the population follow an established research design."]
    }
  ],
  proef: {
    w: "tvKeten",
    kop: ["Volg het programma", "Follow the programme"],
    tekst: ["Zet de stappen in de volgorde waarin een programma van de camera naar je scherm gaat.", "Put the steps in the order in which a programme goes from the camera to your screen."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat is het verschil tussen uitzenden en streamen?", "What is the difference between broadcasting and streaming?"],
      opts: [
        ["Uitzenden is één signaal voor allen, streamen een stroom per kijker", "Broadcasting is one signal for all, streaming one stream per viewer"],
        ["Streamen gaat altijd via een satelliet, uitzenden via een mast", "Streaming always goes via a satellite, broadcasting via a mast"],
        ["Uitzenden is alleen voor radio, streamen is voor beeld en geluid", "Broadcasting is only for radio, streaming is for pictures and sound"],
        ["Uitzenden is altijd live, streamen is altijd opgenomen", "Broadcasting is always live, streaming is always recorded"]
      ],
      a: 0,
      why: ["Daarom is een finale voor een streamdienst zwaarder dan voor een zendmast.", "That is why a final is heavier for a streaming service than for a mast."]
    },
    {
      q: ["Waarom staat een tv-satelliet voor jou stil?", "Why does a TV satellite stand still for you?"],
      opts: [
        ["Hij draait precies zo snel rond als de aarde", "It goes round exactly as fast as the Earth turns"],
        ["Hij hangt aan een lange kabel boven de evenaar", "It hangs from a long cable above the equator"],
        ["Hij is zo ver weg dat je zijn beweging niet ziet", "It is so far away that you cannot see it move"],
        ["Satellieten bewegen niet, ze zweven stil in de ruimte", "Satellites do not move, they float still in space"]
      ],
      a: 0,
      why: ["36 000 kilometer boven de evenaar duurt één rondje precies een dag.", "36,000 kilometres above the equator one round takes exactly a day."]
    },
    {
      q: ["Waarom zie je een doelpunt via internet later dan je buren via de antenne?", "Why do you see a goal via the internet later than your neighbours via the antenna?"],
      opts: [
        ["Je app wacht op een voorraadje, en inpakken kost tijd", "Your app waits for a stock, and packing takes time"],
        ["Internet stuurt het beeld via een satelliet, en die is ver", "The internet sends the picture via a satellite, which is far"],
        ["De camera voor internet staat verder van het veld af", "The camera for the internet stands further from the pitch"],
        ["Je scherm is trager dan de tv van de buren", "Your screen is slower than the TV next door"]
      ],
      a: 0,
      why: ["De buffer die haperen voorkomt, zorgt ook voor de vertraging.", "The buffer that prevents stuttering also causes the delay."]
    }
  ],
  kern: [
    ["Een programma wordt opgenomen, ingepakt en verspreid.", "A programme is recorded, packed and distributed."],
    ["Uitzenden stuurt één signaal naar iedereen; streamen stuurt ieder een eigen stroom.", "Broadcasting sends one signal to everyone; streaming sends everyone their own stream."],
    ["Inpakken en bufferen maken live een paar seconden later.", "Packing and buffering make live a few seconds later."]
  ]
});
