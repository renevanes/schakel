import { les } from '../../les.ts';

export default les({
  slug: "app-beeld-over-een-draad",
  titel: ["Beeld over een draad", "Pictures over a wire"],
  doel: ["Ontdek hoeveel bits er per seconde door een beeldkabel gaan, en waarom 4K veel meer vraagt dan Full HD.", "Discover how many bits per second go through a video cable, and why 4K needs much more than Full HD."],
  leer: ["Tussen een computer en een scherm gaan de pixels niet ingepakt, maar allemaal: elk pixel, elk beeld. Dat zijn miljarden bits per seconde, verdeeld over een paar draadparen. Een kabel heeft een grens, en die bepaalt welk beeld er door kan.", "Between a computer and a screen the pixels do not go packed, but all of them: every pixel, every picture. That is billions of bits per second, spread over a few pairs of wires. A cable has a limit, and that decides which picture can get through."],
  kaarten: [
    {
      kop: ["Alle pixels, elk beeld", "All pixels, every picture"],
      tekst: ["Een video op internet is ingepakt. Maar tussen je laptop en het scherm gaat het beeld uitgepakt: elk pixel, zestig keer per seconde. Zo hoeft het scherm niets uit te rekenen en is er geen vertraging. Dat vraagt wel een snelle kabel. Reken maar mee: een gewoon scherm heeft ruim twee miljoen pixels, en die gaan er dus zestig keer per seconde allemaal doorheen. Ook als er niets op je scherm beweegt, stuurt de laptop steeds hetzelfde beeld opnieuw.", "A video on the internet is packed. But between your laptop and the screen the picture goes unpacked: every pixel, sixty times per second. That way the screen does not have to work anything out and there is no delay. It does take a fast cable. Do the sum: an ordinary screen has over two million pixels, and all of them go through sixty times per second. Even if nothing moves on your screen, the laptop keeps sending the same picture again."],
      bouwer: ["Full HD met 60 beelden per seconde en 24 bits per pixel is 1920 keer 1080 keer 24 keer 60: bijna 3 miljard bits per seconde, 3 gigabit per seconde.", "Full HD at 60 pictures per second and 24 bits per pixel is 1920 times 1080 times 24 times 60: almost 3 billion bits per second, 3 gigabits per second."],
      maker: ["Een kabel stuurt ook de lege tijd tussen de lijnen en de beelden mee, en extra bits om fouten te herkennen. Daardoor ligt wat er echt door de kabel gaat zo’n de helft hoger dan wat de pixels alleen vragen.", "A cable also sends the empty time between the lines and the pictures, and extra bits to recognise errors. That makes what really goes through the cable about half as much again than what the pixels alone need."]
    },
    {
      kop: ["Een paar draadparen", "A few pairs of wires"],
      tekst: ["In een beeldkabel zitten een paar paren dunne draadjes. Elk paar draagt een eigen stroom bits, ruim een miljard per seconde. Rood, groen en blauw gaan elk over een eigen paar, en een vierde paar geeft de maat aan. De twee draadjes van een paar dragen steeds het omgekeerde van elkaar. Komt er onderweg storing bij, dan raakt die ze allebei even hard, en valt hij weg als je het verschil neemt. Zo blijft een snel signaal toch schoon.", "A video cable contains a few pairs of thin wires. Each pair carries its own stream of bits, over a billion per second. Red, green and blue each go over their own pair, and a fourth pair gives the beat. The two wires of a pair always carry the opposite of each other. If interference comes in on the way, it hits both equally hard, and it disappears when you take the difference. That way a fast signal still stays clean."],
      bouwer: ["De bekendste beeldkabel heet HDMI. Elk draadpaar stuurt het signaal als verschil tussen twee draden: de ene omhoog als de andere omlaag gaat. Storing raakt beide draden gelijk en valt zo weg.", "The best-known video cable is called HDMI. Each wire pair sends the signal as the difference between two wires: one goes up when the other goes down. Interference hits both wires equally and so cancels out."],
      maker: ["Om de draden niet te laten opladen, worden de bits eerst omgezet: elke 8 bits worden 10 bits, gekozen zo dat er ongeveer evenveel enen als nullen gaan. Ook zitten er geen lange rijen gelijke bits in, zodat de ontvanger de maat niet kwijtraakt.", "To keep the wires from charging up, the bits are first converted: every 8 bits become 10 bits, chosen so that roughly as many ones as zeros go. There are also no long runs of equal bits, so the receiver does not lose the beat."]
    },
    {
      kop: ["4K vraagt vier keer zoveel", "4K needs four times as much"],
      tekst: ["Een 4K-beeld heeft vier keer zoveel pixels als Full HD. Met zestig beelden per seconde is dat bijna twaalf miljard bits per seconde. Wil je ook nog 120 beelden per seconde, dan verdubbelt het weer. Een oudere kabel kan dat niet bijhouden. Zwart beeld of af en toe een flits? Dan is het vaak de kabel, en niet het scherm. Zet je hem op dertig beelden per seconde en werkt het wel, dan weet je het bijna zeker.", "A 4K picture has four times as many pixels as Full HD. At sixty pictures per second that is almost twelve billion bits per second. If you also want 120 pictures per second, it doubles again. An older cable cannot keep up. A black picture or a flash now and then? Then it is often the cable, not the screen. If it does work at thirty pictures per second, you can be almost certain."],
      bouwer: ["Een beeldkabel heeft een maximum aantal bits per seconde. Past het beeld er niet door, dan kiest de computer een lagere resolutie of minder beelden per seconde.", "A video cable has a maximum number of bits per second. If the picture does not fit, the computer chooses a lower resolution or fewer pictures per second."],
      maker: ["Nieuwere kabels halen meer door de bits sneller te sturen en slimmer te coderen: 16 van de 18 bits zijn dan echte gegevens in plaats van 8 van de 10. Soms wordt het beeld ook licht ingepakt, met een codec die je niet ziet.", "Newer cables achieve more by sending the bits faster and coding them more cleverly: 16 out of 18 bits are then real data instead of 8 out of 10. Sometimes the picture is also lightly packed, with a codec you cannot see."]
    },
    {
      kop: ["Geluid en afspraken mee", "Sound and agreements too"],
      tekst: ["Door dezelfde kabel gaat ook het geluid, verstopt in de lege tijd tussen de lijnen. En de apparaten praten met elkaar: het scherm vertelt welke beelden het aankan, en de tv kan met één afstandsbediening ook de versterker aanzetten. Zo weet je laptop meteen na het insteken hoe groot het scherm is, zonder dat jij iets instelt. Gaat dat gesprek mis, dan krijg je een vreemd klein beeld of helemaal niets.", "The sound also goes through the same cable, hidden in the empty time between the lines. And the devices talk to each other: the screen tells which pictures it can handle, and the TV can switch the amplifier on with one remote control too. That is how your laptop knows the size of the screen as soon as you plug it in, without you setting anything. If that conversation goes wrong, you get an oddly small picture or nothing at all."],
      bouwer: ["Bij het aansluiten leest de computer een klein lijstje uit het scherm: merk, resolutie, beelden per seconde. Daarom staat een nieuw scherm meteen goed ingesteld.", "When connecting, the computer reads a small list from the screen: make, resolution, pictures per second. That is why a new screen is immediately set up correctly."],
      maker: ["Films worden vaak versleuteld door de kabel gestuurd, zodat niemand ze onderweg kan opnemen. Werkt die afspraak niet, dan blijft het scherm zwart, ook al is de kabel in orde.", "Films are often sent encrypted through the cable, so nobody can record them on the way. If that agreement fails, the screen stays black, even though the cable is fine."]
    },
    {
      kop: ["Lang of draadloos", "Long or wireless"],
      tekst: ["Een dunne koperen beeldkabel werkt tot zo’n vijf meter. Daarna vervormen de snelle bits te veel. Voor langere afstanden gebruik je glasvezel in de kabel, of een kastje dat het beeld inpakt en via een netwerkkabel of wifi verstuurt. Bij draadloos merk je soms dat de muis iets achterloopt: het inpakken en uitpakken kost tijd. Voor een film is dat geen probleem, voor een spel wel.", "A thin copper video cable works up to about five metres. After that the fast bits get too distorted. For longer distances you use fibre in the cable, or a box that packs the picture and sends it via a network cable or wifi. With wireless you sometimes notice that the mouse lags a little: packing and unpacking takes time. For a film that is no problem, for a game it is."],
      bouwer: ["Hoe sneller de bits, hoe meer de koperen draad ze uitsmeert. Actieve kabels hebben een chipje in de stekker dat het signaal oppept, zodat ze verder komen.", "The faster the bits, the more the copper wire smears them. Active cables have a chip in the plug that boosts the signal, so they reach further."],
      maker: ["Draadloos beeld delen naar een tv pakt het beeld in met een videocodec. Dat geeft een kleine vertraging: prima voor een film, maar bij een snel spel merk je het.", "Sharing a picture wirelessly to a TV packs the picture with a video codec. That gives a small delay: fine for a film, but with a fast game you notice it."]
    },
    {
      kop: ["Een slot op de kabel", "A lock on the cable"],
      tekst: ["Tussen een streamingkastje en je tv gaat het beeld onversleuteld en perfect over de kabel. Wie daar een opnameapparaat tussen zet, zou een volmaakte kopie van elke film kunnen maken. Daarom versleutelen veel apparaten het beeld op de kabel. Kastje en tv laten elkaar eerst bewijzen dat ze erkende apparaten zijn. Lukt dat niet, dan blijft het scherm zwart, ook al is de kabel prima.", "Between a streaming box and your TV the picture travels perfect and unencrypted over the cable. Anyone who puts a recorder in between could make a flawless copy of every film. That is why many devices encrypt the picture on the cable. Box and TV first make each other prove that they are approved devices. If that fails, the screen stays black, even though the cable is fine."],
      bouwer: ["Lukt dat bewijzen niet, bijvoorbeeld door een oude kabelverdeler of een goedkoop schakelkastje, dan blijft je scherm zwart of krijg je een melding. Dat is vaak de oorzaak als een film wel geluid geeft maar geen beeld. Een andere kabel, een andere ingang of het kastje even uit en aan lost het meestal op.", "If that proof fails, for example because of an old cable splitter or a cheap switch box, your screen stays black or you get a message. That is often the cause when a film gives sound but no picture. A different cable, a different input or switching the box off and on again usually solves it."],
      maker: ["HDCP (High-bandwidth Digital Content Protection) doet een authenticatie met device keys en een uitwisseling van sessiesleutels; HDCP 2.x gebruikt RSA en AES-128 in counter mode, met een locality check (round trip onder 20 ms) en revocation lists. Repeaters moeten de keten doorgeven. Streamingdiensten eisen HDCP 2.2 voor 4K.", "HDCP (High-bandwidth Digital Content Protection) performs authentication with device keys and an exchange of session keys; HDCP 2.x uses RSA and AES-128 in counter mode, with a locality check (round trip under 20 ms) and revocation lists. Repeaters must pass the chain on. Streaming services require HDCP 2.2 for 4K."]
    },
    {
      kop: ["Eén stekker voor alles", "One plug for everything"],
      tekst: ["Op nieuwe laptops zit vaak één soort ronde-hoekige stekker die alles doet: opladen, bestanden overzetten en beeld naar een scherm sturen. In die stekker zitten meerdere paren draadjes. Steek je er een scherm in, dan spreken laptop en scherm af dat een paar van die paren voortaan beeld dragen in plaats van bestanden. De stekker past dus altijd, maar niet elke kabel kan alles.", "New laptops often have one kind of rounded plug that does everything: charging, transferring files and sending a picture to a screen. That plug contains several pairs of wires. If you plug in a screen, laptop and screen agree that a few of those pairs carry picture from then on instead of files. So the plug always fits, but not every cable can do everything."],
      bouwer: ["Zo kan één kabel tegelijk je laptop opladen, een beeldscherm aansturen en een toetsenbord en muis aan het scherm doorgeven. Niet elke kabel kan alles, ook al past hij: een goedkope oplaadkabel heeft soms maar één paar draadjes. Dan laadt hij wel, maar geeft hij geen beeld. Op de verpakking staat wat een kabel kan.", "That way one cable can charge your laptop, drive a monitor and pass a keyboard and mouse on via the screen at the same time. Not every cable can do everything, even though it fits: a cheap charging cable sometimes has only one pair of wires. Then it charges, but gives no picture. The packaging says what a cable can do."],
      maker: ["USB-C heeft vier hoge-snelheidsparen; via DisplayPort Alternate Mode (onderhandeld met USB PD Vendor Defined Messages) worden twee of vier paren DisplayPort-lanes. USB4 en Thunderbolt tunnelen DisplayPort en PCIe over hetzelfde fysieke kanaal. E-marker-chips in de kabel melden stroom- en snelheidscapaciteit; een USB 2.0-kabel heeft alleen D+ en D−.", "USB-C has four high-speed pairs; via DisplayPort Alternate Mode (negotiated with USB PD Vendor Defined Messages) two or four pairs become DisplayPort lanes. USB4 and Thunderbolt tunnel DisplayPort and PCIe over the same physical channel. E-marker chips in the cable report current and speed capability; a USB 2.0 cable only has D+ and D−."]
    }
  ],
  proef: {
    w: "kabel",
    kop: ["Past het door de kabel?", "Does it fit through the cable?"],
    tekst: ["De kabel haalt 18 gigabit per seconde. Kies de resolutie en het aantal beelden per seconde, en kijk of het past.", "The cable manages 18 gigabits per second. Choose the resolution and the number of pictures per second, and see whether it fits."],
    opdracht: ["Kies het mooiste beeld dat nog door de kabel past.", "Choose the best picture that still fits through the cable."]
  },
  vragen: [
    {
      q: ["Waarom gaat het beeld tussen laptop en scherm uitgepakt?", "Why does the picture go unpacked between laptop and screen?"],
      opts: [
        ["Dan hoeft het scherm niets uit te pakken: geen vertraging", "Then the screen need not unpack it, so there is no delay"],
        ["Ingepakt beeld gaat niet door koper, alleen door wifi", "Packed pictures cannot travel through copper, only over wifi"],
        ["Uitgepakt beeld is kleiner en past beter door de kabel", "Unpacked pictures are smaller and fit through the cable better"],
        ["Een scherm heeft geen chip en kan dus niets rekenen", "A screen has no chip, so it cannot work anything out"]
      ],
      a: 0,
      why: ["Een snelle kabel is goedkoper dan vertraging bij elk beeld.", "A fast cable is cheaper than a delay with every picture."]
    },
    {
      q: ["Hoeveel meer bits per seconde vraagt 4K dan Full HD, bij hetzelfde aantal beelden?", "How many more bits per second does 4K need than Full HD, at the same number of pictures?"],
      opts: [
        ["Vier keer zoveel", "Four times as many"],
        ["Twee keer zoveel", "Twice as many"],
        ["Evenveel", "The same"],
        ["Zestien keer zoveel", "Sixteen times as many"]
      ],
      a: 0,
      why: ["Twee keer zo breed en twee keer zo hoog is vier keer zoveel pixels.", "Twice as wide and twice as high is four times as many pixels."]
    },
    {
      q: ["Waarom stuurt een draadpaar het signaal als verschil tussen twee draden?", "Why does a wire pair send the signal as the difference between two wires?"],
      opts: [
        ["Storing raakt beide draden gelijk en valt zo weg", "Interference hits both wires equally and so cancels out"],
        ["Zo is er maar half zoveel koper nodig in de kabel", "That way only half as much copper is needed in the cable"],
        ["De tweede draad stuurt het geluid naast het beeld mee", "The second wire carries the sound alongside the picture"],
        ["Zo kan de stroom heen en terug zonder dat de kabel warm wordt", "That way current can go there and back without the cable warming up"]
      ],
      a: 0,
      why: ["Wat beide draden even hard raakt, zit niet in het verschil.", "What hits both wires equally is not in the difference."]
    }
  ],
  kern: [
    ["Naar een scherm gaat elk pixel van elk beeld, niet ingepakt.", "Every pixel of every picture goes to a screen, unpacked."],
    ["Dat zijn miljarden bits per seconde over een paar draadparen.", "That is billions of bits per second over a few pairs of wires."],
    ["Wat de kabel haalt, bepaalt welke resolutie en hoeveel beelden per seconde passen.", "What the cable manages decides which resolution and how many pictures per second fit."]
  ]
});
