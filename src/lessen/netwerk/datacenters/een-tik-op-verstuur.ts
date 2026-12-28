import { les } from '../../les.ts';

export default les({
  slug: "net-een-tik-op-verstuur",
  titel: ["Eén tik op Verstuur", "One tap on Send"],
  doel: ["Volg één chatbericht door alle lagen van de techniek: van aanraakscherm en versleuteling tot wifi, glasvezel en het scherm van de ander.", "Follow one chat message through every layer of technology: from touchscreen and encryption to wifi, fibre and the other screen."],
  leer: ["Eén enkel bericht verbindt apparaten, tekens, versleuteling, radio en glasvezel in een fractie van een seconde.", "A single message connects devices, characters, encryption, radio and fibre in a fraction of a second."],
  kaarten: [
    {
      kop: ["Van vinger op glas naar getallen", "From finger on glass to numbers"],
      tekst: ["Je typt “Tot zo!” en tikt op Verstuur. Onder het glas van je telefoon merkt een fijn raster van draadjes precies waar je vinger de lading verandert. Het besturingssysteem geeft die tik door aan je chatapp, en elke letter wordt een vast getal volgens Unicode. Ook het uitroepteken en de spatie zijn dan getallen geworden. Dat hele stuk duurt korter dan het optillen van je vinger.", "You type “See you!” and tap Send. Beneath your phone’s glass a fine grid of wires senses exactly where your finger changes the charge. The operating system hands that tap to your chat app, and every letter becomes a fixed number under Unicode. Even the exclamation mark and the space have then become numbers. That whole part takes less time than lifting your finger."],
      bouwer: ["Het capacitieve aanraakscherm vertaalt je aanraking in coördinaten (x, y). De app zet je tekst om in UTF-8-bytes: gewone letters kosten één byte, een emoji vier bytes.", "The capacitive touchscreen turns your touch into coordinates (x, y). The app turns your text into UTF-8 bytes: ordinary letters take one byte, an emoji four bytes."],
      maker: ["De aanraakcontroller vuurt een interrupt af naar de processor, die de invoer doorgeeft aan het actieve venster. De resulterende byte-reeks vormt de ruwe lading (payload) van het bericht.", "The touch controller fires an interrupt to the processor, which passes the input to the active window. The resulting byte sequence forms the raw payload of the message."]
    },
    {
      kop: ["Op slot en in pakketjes", "Locked up and into packets"],
      tekst: ["Voordat het bericht je telefoon verlaat, zet de chatapp het op slot met versleuteling van begin tot eind. Alleen de telefoon van de ontvanger heeft de sleutel om het weer leesbaar te maken. Daarna wordt het versleutelde bericht in kleine pakketjes geknipt met een afzender- en bestemmingsadres erop. Wie een pakketje onderweg opvangt, heeft dus alleen een stukje onzin in handen.", "Before the message leaves your phone, the chat app locks it with end-to-end encryption. Only the receiver’s phone holds the key to make it readable again. Then the encrypted message is cut into small packets carrying sender and destination addresses. So anyone who catches a packet on the way only holds a scrap of nonsense."],
      bouwer: ["Zelfs de server van het chatbedrijf ziet alleen onleesbare bytes, al ziet hij wel wanneer je iets stuurt en naar welk account. Elke laag zet zijn eigen etiket om het pakketje heen.", "Even the chat company’s server sees only unreadable bytes, though it still sees when you send something and to which account. Each layer wraps its own label around the packet."],
      maker: ["De app versleutelt eerst de inhoud met een sessiesleutel, waarna TLS ook de verbinding met de server beschermt. TCP nummert de stukjes zodat niets onderweg spoorloos verdwijnt.", "The app first encrypts the content with a session key, after which TLS also protects the link to the server. TCP numbers the pieces so nothing vanishes without a trace along the way."]
    },
    {
      kop: ["Door de lucht en door glas", "Through the air and through glass"],
      tekst: ["De radiochip in je telefoon zet de bits om in snelle radiogolven (wifi of 5G) naar je router of de dichtstbijzijnde zendmast. Van daar schieten lichtflitsjes door dunne glasvezelkabels naar het datacenter van de chatdienst, en meteen weer door naar het netwerk van de ontvanger. Dat datacenter kan in een ander land staan, ook als jullie op dezelfde bank zitten. De weg is dan duizenden kilometers lang.", "The radio chip in your phone turns the bits into rapid radio waves (wifi or 5G) to your router or nearest phone mast. From there flashes of light race through thin fibre cables to the chat service’s data centre, and straight on to the receiver’s network. That data centre may be in another country, even if you are both on the same sofa. The way is then thousands of kilometres long."],
      bouwer: ["Elke router onderweg kijkt alleen naar het bestemmingsadres op de buitenkant en kiest de snelste volgende schakel. Binnen tienden van een seconde overbrugt het bericht honderden kilometers.", "Each router along the way looks only at the destination address on the outside and picks the fastest next hop. Within tenths of a second the message crosses hundreds of kilometres."],
      maker: ["Op elk traject verandert de fysieke drager — radiogolf in huis, lichtpulsen in glasvezel, spanning op een printplaat — terwijl het pakketje met zijn bits onveranderd blijft.", "On every leg the physical medium changes — radio wave at home, light pulses in fibre, voltage on a circuit board — while the packet and its bits stay unchanged."]
    },
    {
      kop: ["Van bits terug naar licht op het scherm", "From bits back to light on screen"],
      tekst: ["De telefoon van de ander vangt de pakketjes op, zet ze in volgorde en ontsleutelt ze met zijn geheime sleutel. De getallen worden weer letters uit het lettertype, en het scherm laat precies de juiste rode, groene en blauwe puntjes oplichten. Voor jullie allebei voelt het als één oogwenk. Alles wat onderweg veranderd is, van tik naar getal, van getal naar golf en licht, is dan weer netjes teruggedraaid.", "The other person’s phone catches the packets, puts them in order and decrypts them with its secret key. The numbers become letters again from the font, and the screen lights up the exact red, green and blue dots. To both of you it feels like a blink of an eye. Everything that was changed along the way, from tap to number, from number to wave and light, has then been neatly turned back."],
      bouwer: ["Elke schakel — scherm, software, versleuteling, radio, netwerk en weer scherm — werkt volgens eigen afspraken, zodat één onderdeel verbeterd kan worden zonder de hele keten te herschrijven.", "Every link — screen, software, encryption, radio, network and screen again — works to its own agreements, so one part can improve without rewriting the whole chain."],
      maker: ["Die opdeling in onafhankelijke lagen is de reden dat de hele digitale wereld schaalt: een chatapp hoeft niets te weten van glasvezel, en een glasvezelkabel niets van Unicode of chatberichten.", "That split into independent layers is why the digital world scales: a chat app needs to know nothing about fibre, and a fibre cable nothing about Unicode or chat messages."]
    },
    {
      kop: ["Reken het na: hoe lang duurt het?", "Work it out: how long does it take?"],
      tekst: ["Van tik tot scherm gaat zo. De tik herkennen kost een paar milliseconden, versleutelen ook een paar, en door de lucht naar de router nog een paar. Door glas naar het datacenter kost zo’n tien, en weer terug naar de ander nog eens tien tot twintig. Samen is het meestal minder dan een tiende seconde. Met je ogen knipperen duurt langer. De meeste tijd zit dus niet in het rekenen, maar in de afstand.", "From tap to screen goes like this. Recognising the tap takes a few milliseconds, encrypting a few more, and through the air to the router a few more. Through glass to the data centre takes about ten, and back to the other person another ten to twenty. Together it is usually less than a tenth of a second. Blinking your eyes takes longer. So most of the time is not in the calculating, but in the distance."],
      bouwer: ["Staat de telefoon van de ander uit, dan bewaart de server het versleutelde bericht tot hij weer aangaat. Dan zie je één vinkje in plaats van twee.", "If the other person’s phone is off, the server keeps the encrypted message until it comes back on. Then you see one tick instead of two."],
      maker: ["De telefoon van de ontvanger hoeft niet steeds te vragen of er iets is. Het besturingssysteem houdt één verbinding open met een meldingsdienst (push), die de app wakker maakt als er een bericht is. Dat scheelt veel stroom.", "The recipient’s phone does not have to keep asking whether there is something. The operating system keeps one connection open to a notification service (push), which wakes the app when a message arrives. That saves a lot of power."]
    },
    {
      kop: ["Zonder bereik", "Without signal"],
      tekst: ["Tik je op Verstuur in de trein door een tunnel, dan gaat het bericht nergens heen. De app bewaart het dan op je telefoon en zet er een klokje bij. Zodra er weer bereik is, probeert hij het opnieuw, eerst snel en daarna met steeds langere pauzes, zodat hij je accu niet leegtrekt. Bij jou lijkt het bericht al verstuurd, maar het ligt dus nog in je eigen broekzak te wachten.", "If you tap Send on a train in a tunnel, the message goes nowhere. The app then keeps it on your phone and puts a little clock next to it. As soon as there is signal again, it tries again, quickly at first and then with longer and longer pauses, so that it does not drain your battery. To you the message seems sent, but it is still waiting in your own pocket."],
      bouwer: ["Omdat hij het misschien twee keer verstuurt, geeft de app elk bericht een eigen nummer. Komt hetzelfde nummer twee keer bij de server aan, dan gooit die het tweede weg. Zo krijgt je vriend het bericht nooit dubbel, ook al ging het onderweg een paar keer mis.", "Because it might send it twice, the app gives every message its own number. If the same number arrives at the server twice, it throws the second one away. That way your friend never gets the message twice, even if it went wrong a few times along the way."],
      maker: ["Opnieuw proberen gebeurt met exponential backoff plus willekeurige spreiding (jitter), zodat niet alle telefoons na een storing tegelijk terugkomen. Een idempotentiesleutel per bericht maakt dubbele aflevering onschadelijk: de server voert hetzelfde verzoek hooguit één keer uit.", "Retrying happens with exponential backoff plus random spread (jitter), so that not all phones come back at the same moment after an outage. An idempotency key per message makes double delivery harmless: the server carries out the same request at most once."]
    },
    {
      kop: ["Wie was eerst?", "Who was first?"],
      tekst: ["Jij en je vriend sturen tegelijk een bericht in dezelfde groep. Op welke volgorde moeten ze staan? Op de klok van je telefoon kun je niet vertrouwen, want die kan een paar seconden afwijken. Daarom bepaalt de server de volgorde: wie het eerst bij hem binnenkomt, staat eerst. Zo ziet iedereen hetzelfde gesprek, ook al voelde jij je net iets sneller. Een scheidsrechter bij de eindstreep doet hetzelfde.", "You and your friend send a message in the same group at the same time. In what order should they appear? You cannot trust the clock on your phone, because it may be off by a few seconds. That is why the server decides the order: whoever reaches it first comes first. That way everyone sees the same conversation, even if you felt slightly faster. A referee at the finish line does the same."],
      bouwer: ["Soms zie je daardoor een bericht eerst onderaan, en schuift het even later een plekje omhoog als de server de volgorde doorgeeft. De tijd die bij een bericht staat, is vaak de tijd van de server. Je telefoon zet zijn eigen klok trouwens ook steeds gelijk met een tijdserver op internet.", "That is why you sometimes see a message at the bottom first, and it moves up a place a moment later when the server passes on the order. The time shown with a message is often the server’s time. Your phone also keeps setting its own clock to a time server on the internet."],
      maker: ["Gedistribueerde systemen gebruiken een centrale volgorde (sequencer), of logische klokken zoals Lamport-tijdstempels en vector clocks die causaliteit vastleggen zonder gelijke klokken. Klokken worden gelijkgezet met NTP (Network Time Protocol), met een nauwkeurigheid van enkele milliseconden over internet.", "Distributed systems use a central order (sequencer), or logical clocks such as Lamport timestamps and vector clocks that record causality without matching clocks. Clocks are set with NTP (Network Time Protocol), accurate to a few milliseconds over the internet."]
    }
  ],
  proef: {
    w: "ketenverstuur",
    kop: ["Proefje: volg het bericht van begin tot eind", "Try it: follow the message from start to finish"],
    tekst: ["Zet de zes schakels van één chatbericht in de goede volgorde, van jouw vinger tot het scherm van de ander.", "Put the six links of one chat message in the right order, from your finger to the other person’s screen."],
    opdracht: ["Zet alle zes schakels in de juiste volgorde.", "Put all six links in the right order."]
  },
  vragen: [
    {
      q: ["Zet deze vier schakels van een chatbericht op de juiste volgorde.", "Put these four links of a chat message in the right order."],
      opts: [
        ["Letters worden getallen in Unicode", "Letters become numbers in Unicode"],
        ["De app versleutelt het bericht", "The app encrypts the message"],
        ["Pakketjes reizen via wifi en glasvezel", "Packets travel over wifi and fibre"],
        ["Het andere toestel ontsleutelt en tekent het op het scherm", "The other device decrypts and draws it on screen"]
      ],
      why: ["Eerst worden letters getallen, daarna gaan ze op slot, reizen ze als pakketjes en worden ze aan de andere kant weer leesbaar.", "First letters become numbers, then they are locked, travel as packets and become readable again at the other end."],
      kind: "order"
    },
    {
      q: ["Waarom hoeft een glasvezelkabel niet te weten of er een chatbericht of een foto doorheen gaat?", "Why does a fibre cable not need to know whether a chat message or a photo is passing through it?"],
      opts: [
        ["De kabel verstuurt alleen lichtpulsen voor nullen en enen", "The cable only sends light pulses for zeros and ones"],
        ["Een glasvezelkabel mag alleen korte tekstberichten vervoeren", "A fibre cable is allowed to carry only short text messages"],
        ["Foto’s reizen altijd via satellieten en nooit door glasvezel", "Photos always travel by satellite and never through fibre"],
        ["De kabel vertaalt elk bericht eerst terug naar gewone letters", "The cable first translates every message back into plain letters"]
      ],
      a: 0,
      why: ["Elke laag doet zijn eigen taak: glasvezel vervoert bits, de app geeft er betekenis aan.", "Every layer does its own job: fibre carries bits, the app gives them meaning."]
    },
    {
      q: ["Wat kan de server van de chatdienst nog wél zien bij versleuteling van begin tot eind?", "What can the chat service’s server still see with end-to-end encryption?"],
      opts: [
        ["Wie wanneer een bericht stuurt, maar niet de inhoud zelf", "Who sends a message and when, but not the content itself"],
        ["De volledige tekst van elk bericht, maar niet de afzender", "The full text of every message, but not the sender"],
        ["Alleen de emoji’s in het bericht en niet de gewone letters", "Only the emojis in the message and not the ordinary letters"],
        ["Helemaal niets, zelfs niet naar welk toestel het pakketje moet", "Nothing at all, not even which device the packet must go to"]
      ],
      a: 0,
      why: ["Om het bericht te bezorgen moet de server het adres en tijdstip kennen; de inhoud blijft op slot.", "To deliver the message the server must know the address and time; the content stays locked."]
    }
  ],
  kern: [
    ["Eén chatbericht verbindt aanraakscherm, Unicode, versleuteling, wifi, routers, glasvezel en het andere scherm.", "One chat message connects touchscreen, Unicode, encryption, wifi, routers, fibre and the other screen."],
    ["De fysieke drager wisselt onderweg tussen spanning, radiogolf en lichtflits terwijl de bits hetzelfde blijven.", "The physical carrier changes between voltage, radio wave and light flash while the bits stay the same."],
    ["Door onafhankelijke lagen kan elke schakel vernieuwen zonder de hele keten opnieuw te bouwen.", "Independent layers let each link improve without rebuilding the entire chain."]
  ]
});
