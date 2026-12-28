import { les } from '../../les.ts';

export default les({
  slug: "app-stroom-uit-het-stopcontact",
  titel: ["Stroom uit het stopcontact", "Power from the socket"],
  doel: ["Ontdek waarom de stroom uit het stopcontact vijftig keer per seconde heen en weer gaat.", "Discover why the current from the socket goes back and forth fifty times per second."],
  leer: ["Een batterij duwt altijd dezelfde kant op. Het stopcontact niet: de spanning gaat vijftig keer per seconde van plus naar min en terug. Dat heet wisselstroom. Hij is makkelijk te maken met draaiende magneten en makkelijk om te zetten naar een andere spanning.", "A battery always pushes the same way. The socket does not: the voltage goes from plus to minus and back fifty times per second. That is called alternating current. It is easy to make with rotating magnets and easy to convert to another voltage."],
  kaarten: [
    {
      kop: ["Heen en weer", "Back and forth"],
      tekst: ["Uit een batterij komt stroom die steeds dezelfde kant op loopt. Uit het stopcontact komt stroom die heen en weer gaat: vijftig keer per seconde de ene kant op, en vijftig keer de andere. De elektronen schudden alleen een beetje heen en weer. Ze reizen dus niet van de centrale naar jouw lamp. Het is meer als een zaag: die gaat ook alleen maar heen en weer, en toch doet hij werk. Zo brengt ook schudden energie over.", "From a battery comes current that always flows the same way. From the socket comes current that goes back and forth: fifty times per second one way, and fifty times the other. The electrons only shake back and forth a little. So they do not travel from the power station to your lamp. It is more like a saw: it too only goes back and forth, and yet it does work. In that way shaking also passes on energy."],
      bouwer: ["Stroom die één kant op gaat heet gelijkstroom. Stroom die steeds omkeert heet wisselstroom. In Europa wisselt hij 50 keer per seconde: 50 hertz.", "Current that goes one way is called direct current. Current that keeps reversing is called alternating current. In Europe it alternates 50 times per second: 50 hertz."],
      maker: ["In Amerika is het 60 hertz en 120 volt. Een lader die op beide werkt, staat er met 100 tot 240 volt en 50 of 60 hertz op.", "In America it is 60 hertz and 120 volts. A charger that works on both says 100 to 240 volts and 50 or 60 hertz."]
    },
    {
      kop: ["230 volt", "230 volts"],
      tekst: ["Het stopcontact geeft 230 volt, veel meer dan een batterij. Daarom kan het gevaarlijk zijn: genoeg stroom door je lichaam laat je hart van slag raken. Stekkers en snoeren zijn zo gemaakt dat je nooit bij het metaal kunt. Steek daarom nooit iets anders dan een stekker in een stopcontact, en kom er niet aan met natte handen. In nieuwe stopcontacten zitten klepjes die pas opengaan als er een echte stekker in gaat.", "The socket gives 230 volts, much more than a battery. That is why it can be dangerous: enough current through your body throws your heart out of rhythm. Plugs and cords are made so that you can never reach the metal. So never put anything but a plug in a socket, and do not touch it with wet hands. New sockets have little shutters that only open when a real plug goes in."],
      bouwer: ["De spanning gaat als een golf op en neer. 230 volt is een soort gemiddelde: de toppen komen tot 325 volt. Een lamp brandt op 230 volt wisselspanning even fel als op 230 volt gelijkspanning.", "The voltage goes up and down like a wave. 230 volts is a kind of average: the peaks reach 325 volts. A lamp burns on 230 volts alternating voltage as brightly as on 230 volts direct voltage."],
      maker: ["Die 230 volt heet de effectieve waarde: de wortel uit het gemiddelde van het kwadraat. Voor een sinus is dat de top gedeeld door wortel twee, 325 gedeeld door 1,41.", "That 230 volts is called the effective value: the square root of the average of the square. For a sine that is the peak divided by the square root of two, 325 divided by 1.41."]
    },
    {
      kop: ["Waarom wisselen", "Why alternate"],
      tekst: ["Wisselstroom komt vanzelf uit een draaiende generator: een magneet die rondgaat langs een spoel duwt de stroom om en om de ene en de andere kant op. En wisselstroom is makkelijk om te zetten naar een hogere of lagere spanning. Dat laatste is belangrijk: over een lange afstand wil je een hoge spanning, en thuis een lage. Met gelijkstroom was dat ruim honderd jaar geleden nog bijna niet te doen.", "Alternating current comes naturally from a rotating generator: a magnet going round past a coil pushes the current alternately one way and the other. And alternating current is easy to convert to a higher or lower voltage. That last point matters: over a long distance you want a high voltage, and at home a low one. With direct current, that was almost impossible just over a hundred years ago."],
      bouwer: ["Rond 1890 streden twee kampen erom: Edison wilde gelijkstroom, Tesla en Westinghouse wisselstroom. Wisselstroom won, omdat je hem met een transformator kunt omzetten en dus ver kunt sturen.", "Around 1890 two camps fought over it: Edison wanted direct current, Tesla and Westinghouse alternating current. Alternating current won, because you can convert it with a power transformer and therefore send it far."],
      maker: ["Nu kan elektronica ook gelijkstroom goed omzetten. Daarom gaan sommige heel lange kabels, zoals die van windparken op zee, met hoge gelijkspanning: dat verliest minder op grote afstand.", "Today electronics can also convert direct current well. That is why some very long cables, such as those from wind farms at sea, use high direct voltage: it loses less over long distances."]
    },
    {
      kop: ["Fase, nul en aarde", "Live, neutral and earth"],
      tekst: ["In een stopcontact zitten twee gaatjes en vaak twee metalen lipjes aan de zijkant. Door de gaatjes gaat de stroom heen en terug. De lipjes zijn de aarde: een extra draad die stroom veilig wegvoert als er iets kapot is. Zolang alles heel is, doet die derde draad niets. Hij is er alleen voor de dag dat het misgaat, net als een reddingsvest. Een lampje van kunststof heeft hem niet nodig, een wasmachine wel.", "A socket has two holes and often two metal clips on the side. Through the holes the current goes there and back. The clips are the earth: an extra wire that carries current away safely if something is broken. As long as everything is intact, that third wire does nothing. It is only there for the day things go wrong, like a life jacket. A plastic lamp does not need it, a washing machine does."],
      bouwer: ["De ene draad heet de fase, daar zit de spanning op. De andere heet de nul, die gaat terug. Raakt de fase per ongeluk de metalen kast van een apparaat, dan loopt de stroom via de aarde weg in plaats van door jou.", "One wire is called the live, that is where the voltage is. The other is called the neutral, that goes back. If the live accidentally touches the metal case of a device, the current flows away through the earth instead of through you."],
      maker: ["In de meterkast zit een aardlekschakelaar. Die vergelijkt de stroom heen met de stroom terug; is het verschil meer dan 30 milliampère, dan lekt er stroom weg en schakelt hij binnen een fractie van een seconde alles uit.", "In the fuse box there is a residual current device. It compares the current going out with the current coming back; if the difference is more than 30 milliamps, current is leaking away and it switches everything off within a fraction of a second."]
    },
    {
      kop: ["Van wissel naar gelijk", "From alternating to direct"],
      tekst: ["Bijna alle elektronica werkt op gelijkstroom: je telefoon, je laptop, je tv. Daarom zit er in elke lader en elk apparaat iets dat de wisselstroom omzet naar gelijkstroom, met een veel lagere spanning. Soms zit het in het blokje aan het snoer, soms in het apparaat zelf. Voel maar eens aan zo’n blokje dat aan het werk is: het wordt lauw, omdat er bij het omzetten altijd iets verloren gaat.", "Almost all electronics work on direct current: your phone, your laptop, your TV. That is why every charger and every device has something that converts the alternating current to direct current, with a much lower voltage. Sometimes it is in the block on the cord, sometimes in the device itself. Just feel such a block while it is working: it gets lukewarm, because something is always lost in converting."],
      bouwer: ["Een gelijkrichter laat de stroom maar één kant op door: diodes zetten de onderste helft van de golf om naar boven. Een condensator vult de dalen op, zodat er een bijna vlakke spanning overblijft.", "A rectifier lets the current through only one way: diodes flip the bottom half of the wave upwards. A capacitor fills the dips, so an almost flat voltage remains."],
      maker: ["Vier diodes in een vierkant heten een bruggelijkrichter. Ze maken van de golf een rij bulten van 100 per seconde. Een grote condensator erachter houdt de spanning hoog tussen de bulten.", "Four diodes in a square are called a bridge rectifier. They turn the wave into a row of humps, 100 per second. A big capacitor behind them keeps the voltage high between the humps."]
    },
    {
      kop: ["Drie draden die om de beurt duwen", "Three wires that take turns pushing"],
      tekst: ["De stroom komt via drie draden je straat in, die elk om de beurt het hardst duwen, als drie fietsers die om en om trappen. Een gewoon stopcontact krijgt er één van, met 230 volt. Een kookplaat of een laadpaal voor de auto gebruikt er vaak twee of drie tegelijk. Tussen twee van die draden staat 400 volt, en zo kun je veel meer vermogen leveren met dezelfde dikte draad.", "Power comes into your street through three wires that each take turns pushing hardest, like three cyclists pedalling in turn. An ordinary socket gets one of them, at 230 volts. An induction hob or an electric car charger often uses two or three at once. Between two of those wires there is 400 volts, so you can deliver much more power with the same thickness of wire."],
      bouwer: ["Dit heet draaistroom of krachtstroom. Grote motoren in fabrieken draaien er vanzelf mee, omdat de drie draden samen een draaiend magnetisch veld maken. In je meterkast zie je het aan drie zekeringen naast elkaar bij de hoofdschakelaar.", "This is called three-phase power. Large motors in factories turn with it by themselves, because the three wires together make a rotating magnetic field. In your fuse box you can see it from three fuses side by side at the main switch."],
      maker: ["Drie fasen liggen 120 graden uit elkaar; de lijnspanning is √3 × 230 ≈ 400 volt. Bij een evenwichtige belasting is de stroom in de nul vrijwel nul, wat koper bespaart. Een aansluiting van 3 × 25 ampère levert maximaal ongeveer 3 × 230 × 25 ≈ 17 kilowatt, tegen 5,75 kilowatt bij 1 × 25 ampère.", "Three phases are 120 degrees apart; the line voltage is √3 × 230 ≈ 400 volts. With a balanced load the current in the neutral is almost zero, which saves copper. A 3 × 25 ampere connection delivers at most about 3 × 230 × 25 ≈ 17 kilowatts, against 5.75 kilowatts at 1 × 25 amperes."]
    },
    {
      kop: ["Waarom 230 een gemiddelde is", "Why 230 is an average"],
      tekst: ["Omdat wisselstroom steeds heen en weer gaat, is de spanning niet steeds 230 volt. Hij gaat van nul omhoog tot ruim 320 volt, terug naar nul, dan naar min 320, en weer terug. Die 230 is een soort gemiddelde: zoveel volt zou je nodig hebben met gelijkstroom om een kachel even warm te krijgen. De toppen zijn dus flink hoger dan het getal op het stopcontact.", "Because alternating current keeps going back and forth, the voltage is not always 230 volts. It goes from zero up to over 320 volts, back to zero, then to minus 320, and back again. That 230 is a kind of average: that many volts of direct current would make a heater equally warm. So the peaks are a lot higher than the number on the socket."],
      bouwer: ["Een lader moet dus tegen ruim 320 volt kunnen, niet alleen tegen 230. Een gewoon gemiddelde van de spanning over een hele golf zou nul zijn, want plus en min heffen elkaar op. Daarom gebruik je een speciaal gemiddelde.", "A charger therefore has to withstand over 320 volts, not just 230. An ordinary average of the voltage over a whole wave would be zero, because plus and minus cancel out. That is why a special average is used."],
      maker: ["Dit heet de effectieve waarde of RMS (root mean square): de wortel uit het gemiddelde van het kwadraat. Voor een sinus is de top √2 maal de RMS-waarde, dus 230 × 1,414 ≈ 325 volt. Goedkope multimeters rekenen alleen voor een zuivere sinus goed; bij vervormde stroom heb je een true RMS-meter nodig.", "This is called the effective value or RMS (root mean square): the square root of the mean of the square. For a sine wave the peak is √2 times the RMS value, so 230 × 1.414 ≈ 325 volts. Cheap multimeters only calculate correctly for a pure sine wave; with distorted current you need a true RMS meter."]
    }
  ],
  proef: {
    w: "wisselspanning",
    kop: ["Volg de golf", "Follow the wave"],
    tekst: ["Schuif door één golf van 20 milliseconde. Zoek de top, het nulpunt in het midden en het dal.", "Slide through one wave of 20 milliseconds. Find the peak, the zero point in the middle and the trough."],
    opdracht: ["Vind de top, het nulpunt en het dal.", "Find the peak, the zero point and the trough."]
  },
  vragen: [
    {
      q: ["Wat is wisselstroom?", "What is alternating current?"],
      opts: [
        ["Stroom die steeds van richting omkeert", "Current that keeps reversing direction"],
        ["Stroom die je kunt wisselen voor geld", "Current you can exchange for money"],
        ["Stroom uit een batterij", "Current from a battery"],
        ["Stroom die alleen ’s nachts loopt", "Current that only flows at night"]
      ],
      a: 0,
      why: ["In Europa gaat hij 50 keer per seconde heen en weer.", "In Europe it goes back and forth 50 times per second."]
    },
    {
      q: ["Waarom won wisselstroom het van gelijkstroom?", "Why did alternating current win over direct current?"],
      opts: [
        ["Je kunt hem met een transformator omzetten en ver sturen", "You can convert it with a power transformer and send it far"],
        ["Hij is minder gevaarlijk als je hem per ongeluk aanraakt", "It is less dangerous if you touch it by accident"],
        ["Lampen branden er feller op dan op gelijkstroom", "Lamps burn brighter on it than on direct current"],
        ["Batterijen kunnen er direct mee worden opgeladen", "Batteries can be charged with it directly"]
      ],
      a: 0,
      why: ["Hoge spanning verliest onderweg minder, en die maak je met een transformator.", "High voltage loses less on the way, and you make it with a power transformer."]
    },
    {
      q: ["Waarvoor dient de aarde in een stopcontact?", "What is the earth in a socket for?"],
      opts: [
        ["Stroom veilig wegvoeren als er iets kapot is", "Carrying current away safely if something is broken"],
        ["De stroom vijftig keer per seconde laten omkeren", "Making the current reverse fifty times per second"],
        ["De stroom terugvoeren nadat hij door het apparaat ging", "Bringing the current back after it went through the device"],
        ["Extra spanning geven aan zware apparaten", "Giving extra voltage to heavy devices"]
      ],
      a: 0,
      why: ["Dan loopt de stroom via de aarde weg in plaats van door jou.", "Then the current flows away through the earth instead of through you."]
    }
  ],
  kern: [
    ["Het stopcontact geeft wisselstroom: 50 keer per seconde heen en weer.", "The socket gives alternating current: back and forth 50 times per second."],
    ["Wisselstroom komt vanzelf uit een generator en is makkelijk om te zetten.", "Alternating current comes naturally from a generator and is easy to convert."],
    ["De aarde voert stroom veilig weg als er iets kapot is.", "The earth carries current away safely if something is broken."]
  ]
});
