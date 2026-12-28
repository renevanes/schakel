import { les } from '../../les.ts';

export default les({
  slug: "maak-wat-een-knop-van-binnen-doet",
  titel: ["Wat een knop van binnen doet", "What a button does inside"],
  doel: ["Ontdek hoe het bordje voelt dat je op een knop drukt, en waarom één druk soms als tien drukken telt.", "Discover how the board feels that you press a button, and why one press sometimes counts as ten."],
  leer: ["Een knop is een schakelaar die twee stukjes metaal laat raken. Het bordje leest dan op een pin een 0 of een 1. Een stroomrem houdt de pin op 1 zolang je niet drukt. Het metaal stuitert even bij elke druk; daarom wacht het programma heel even.", "A button is a switch that makes two pieces of metal touch. The board then reads a 0 or a 1 on a pin. A brake keeps the pin at 1 as long as you are not pressing. The metal bounces briefly with each press; that is why the program waits a tiny moment."],
  kaarten: [
    {
      kop: ["Twee stukjes metaal", "Two pieces of metal"],
      tekst: ["Onder een drukknop zit een veertje met twee stukjes metaal. Druk je, dan raken ze elkaar en kan er stroom lopen. Laat je los, dan duwt het veertje ze weer uit elkaar. Meer is een knop niet. Of je nu zacht of hard drukt, maakt dus niets uit: contact is contact. Slijt het metaal of komt er vuil tussen, dan moet je steeds harder drukken. Dat merk je bij een oude afstandsbediening.", "Under a push button there is a small spring with two pieces of metal. When you press, they touch and current can flow. When you let go, the spring pushes them apart again. That is all a button is. So it makes no difference whether you press softly or hard: contact is contact. If the metal wears or dirt gets in, you have to press harder and harder. You notice that with an old remote control."],
      bouwer: ["De knop zit tussen een pin van de processor en de min (GND). Druk je, dan verbindt de knop de pin met de min en wordt de spanning op de pin 0 volt. De processor leest dat als een 0.", "The button sits between a pin of the processor and the minus (GND). When you press, the button connects the pin to the minus and the voltage on the pin becomes 0 volts. The processor reads that as a 0."],
      maker: ["Een digitale ingang leest alles onder ongeveer 30 procent van de voeding als 0 en alles boven ongeveer 70 procent als 1. Daartussen is het onzeker. Op de micro:bit is de voeding 3,3 V, dus onder 1 V is 0 en boven 2,3 V is 1.", "A digital input reads everything below about 30 percent of the supply as 0 and everything above about 70 percent as 1. In between it is uncertain. On the micro:bit the supply is 3.3 V, so below 1 V is 0 and above 2.3 V is 1."]
    },
    {
      kop: ["Een pin die zweeft", "A pin that floats"],
      tekst: ["Als je niet drukt, hangt de pin nergens aan. Dan kan hij alles lezen: een 0, een 1, of steeds iets anders, alleen omdat je hand in de buurt komt. Daarom zit er een stroomrem tussen de pin en de plus. Die trekt de pin zachtjes naar 1 zolang je niet drukt. Vergelijk het met een deur met een dranger: niemand houdt hem vast, en toch gaat hij steeds vanzelf dicht. Druk je, dan win je makkelijk van dat zachte duwtje.", "When you are not pressing, the pin is not connected to anything. Then it can read anything: a 0, a 1, or something different all the time, just because your hand comes near. That is why there is a brake between the pin and the plus. It gently pulls the pin to 1 as long as you are not pressing. Compare it with a door with a door closer: nobody holds it, and yet it always shuts by itself. If you press, you easily beat that gentle pull."],
      bouwer: ["Die stroomrem heet een pull-up weerstand. Drukt de knop, dan wint de knop: de pin gaat naar 0. Omdat de stroomrem groot is, rond 10 kΩ, loopt er dan maar heel weinig stroom.", "That brake is called a pull-up resistor. When the button is pressed, the button wins: the pin goes to 0. Because the brake is large, around 10 kΩ, very little current flows then."],
      maker: ["Een losse ingang (zwevend, floating) heeft zo’n hoge weerstand dat een beetje lading van je vinger of van een naastgelegen draad al genoeg is om hem om te laten slaan. Processors hebben vaak een ingebouwde pull-up van 10 tot 50 kΩ die je in het programma aanzet.", "A loose input (floating) has such a high resistance that a bit of charge from your finger or a nearby wire is already enough to make it flip. Processors often have a built-in pull-up of 10 to 50 kΩ that you switch on in the program."]
    },
    {
      kop: ["Stuiterend metaal", "Bouncing metal"],
      tekst: ["Als de twee stukjes metaal elkaar raken, stuiteren ze een paar keer heel snel, zoals een bal op de grond. Voor jou is het één druk, maar de processor is zo snel dat hij tien keer aan en uit kan zien. Een teller springt dan ineens een stuk verder. De oplossing is geduld: ziet het bordje een druk, dan negeert het alles wat er in de eerste paar honderdste seconde daarna gebeurt.", "When the two pieces of metal touch, they bounce a few times very fast, like a ball on the ground. For you it is one press, but the processor is so fast that it can see on and off ten times. A counter then suddenly jumps a long way. The solution is patience: when the board sees a press, it ignores everything that happens in the first few hundredths of a second after it."],
      bouwer: ["Dat stuiteren heet denderen. De oplossing heet ontdenderen: na een verandering wacht het programma even, zo’n 20 milliseconden, en kijkt dan pas of de knop echt ingedrukt is. Op de micro:bit doet de software dat al voor je.", "That bouncing is called contact bounce. The solution is called debouncing: after a change the program waits a moment, about 20 milliseconds, and only then checks whether the button is really pressed. On the micro:bit the software already does that for you."],
      maker: ["Het denderen duurt meestal 1 tot 10 ms. Je kunt ontdenderen in software (wachten of een paar keer achter elkaar hetzelfde lezen) of met een condensator en een Schmitt-trigger, die alleen omslaat bij een duidelijke hoge of lage spanning.", "The bouncing usually lasts 1 to 10 ms. You can debounce in software (waiting or reading the same thing a few times in a row) or with a capacitor and a Schmitt trigger, which only flips at a clearly high or low voltage."]
    },
    {
      kop: ["Meer dan een knop", "More than a button"],
      tekst: ["Het logo op de voorkant van de micro:bit is ook een knop, maar dan zonder bewegende delen. Het voelt je vinger aan een heel klein beetje lading. Zo werken ook de knoppen op een inductiekookplaat en het scherm van je telefoon. Het voordeel is dat er niets kan slijten en dat je hem makkelijk schoonhoudt. Het nadeel: met dikke handschoenen aan voelt hij niets, en je merkt zelf ook niet of je echt gedrukt hebt.", "The logo on the front of the micro:bit is also a button, but without moving parts. It feels your finger by a tiny bit of charge. The buttons on an induction hob and the screen of your phone work this way too. The advantage is that nothing can wear out and it is easy to keep clean. The drawback: with thick gloves on it feels nothing, and you cannot feel whether you really pressed either."],
      bouwer: ["Dat heet een aanraakknop die op lading werkt (capacitief). Je vinger vormt met het metaal een klein beetje opslag voor lading. Het bordje meet hoe lang het duurt om dat op te laden; met een vinger erop duurt het langer.", "That is called a touch button that works on charge (capacitive). Your finger forms a little storage for charge with the metal. The board measures how long it takes to charge it; with a finger on it, it takes longer."],
      maker: ["De capaciteit van het logo is een paar picofarad; een vinger voegt er een paar picofarad aan toe. Telefoonschermen hebben een raster van zulke meetpunten, en meten honderden keren per seconde op welke kruisingen de lading verandert, zo vinden ze meer vingers tegelijk.", "The capacitance of the logo is a few picofarads; a finger adds a few picofarads. Phone screens have a grid of such measuring points, and measure hundreds of times per second at which crossings the charge changes, which is how they find several fingers at once."]
    },
    {
      kop: ["Kort, lang of dubbel", "Short, long or double"],
      tekst: ["Met één knop kun je meer dan één ding zeggen. Kort drukken, lang vasthouden of twee keer snel achter elkaar: het bordje kan dat uit elkaar houden door te meten hoe lang je drukt en hoe lang er tussen twee drukken zit. Zo bedien je een oortje met één plekje: één tik is pauze, twee tikken is het volgende liedje. Kies niet te veel soorten, want niemand onthoudt er meer dan drie.", "With one button you can say more than one thing. Pressing briefly, holding long or twice quickly in a row: the board can tell these apart by measuring how long you press and how long there is between two presses. That is how you control an earbud with one spot: one tap is pause, two taps is the next song. Do not choose too many kinds, because nobody remembers more than three."],
      bouwer: ["Het programma onthoudt het moment waarop je drukte en waarop je losliet. Langer dan een halve seconde is lang. Komt er binnen een kwart seconde een tweede druk, dan is het dubbel. Ook A en B tegelijk is een eigen gebeurtenis.", "The program remembers the moment you pressed and the moment you let go. Longer than half a second is long. If a second press comes within a quarter of a second, it is double. A and B together is also an event of its own."],
      maker: ["Zoiets bouw je als een rijtje toestanden: wachten, ingedrukt, losgelaten-wacht-op-tweede. Elke gebeurtenis (druk, los, tijd om) brengt het programma naar een volgende toestand. Zo voorkomt het dat een dubbele druk ook nog als twee korte telt.", "You build something like that as a series of states: waiting, pressed, released-waiting-for-second. Each event (press, release, time up) brings the program to a next state. That way a double press is not also counted as two short ones."]
    },
    {
      kop: ["Honderd toetsen, weinig draden", "A hundred keys, few wires"],
      tekst: ["Een toetsenbord heeft meer dan honderd toetsen, maar de chip erin heeft er niet voor elke toets een eigen pin. De toetsen liggen in een rooster, net als de lampjes op je bordje. De chip zet steeds één rij onder spanning en kijkt welke kolommen dan stroom krijgen. Zo vindt hij welke toets je indrukt. Dat doet hij honderden keren per seconde, dus sneller dan jij kunt typen.", "A keyboard has more than a hundred keys, but the chip inside does not have its own pin for every key. The keys lie in a grid, just like the lights on your board. The chip powers one row at a time and looks which columns then get current. That is how it finds which key you press. It does so hundreds of times per second, so faster than you can type."],
      bouwer: ["Druk je drie toetsen tegelijk in, dan kan de stroom een omweg nemen, en denkt de chip dat er een vierde ingedrukt is. Goede toetsenborden hebben daarom bij elke toets een klein eenrichtingsonderdeeltje. Dan kun je zoveel toetsen tegelijk indrukken als je wilt, wat handig is bij spellen.", "If you press three keys at once, the current can take a detour, and the chip thinks a fourth one is pressed. That is why good keyboards have a small one-way part at every key. Then you can press as many keys at once as you like, which is handy in games."],
      maker: ["Dit heet een toetsenmatrix; het scannen gebeurt meestal elke milliseconde. Zonder diodes geeft een rechthoek van drie ingedrukte toetsen een spooktoets (ghosting); fabrikanten blokkeren dan liever (jamming). Met een diode per schakelaar krijg je n-key rollover (NKRO). Over USB beperkt het standaardprotocol tot 6 toetsen plus modifiers.", "This is called a key matrix; scanning usually happens every millisecond. Without diodes, a rectangle of three pressed keys gives a ghost key (ghosting); makers prefer to block it then (jamming). With a diode per switch you get n-key rollover (NKRO). Over USB the standard boot protocol limits it to 6 keys plus modifiers."]
    },
    {
      kop: ["Een schakelaar die blijft staan", "A switch that stays put"],
      tekst: ["Een drukknop springt terug als je loslaat. Een lichtknop in huis blijft staan waar je hem zet. Dat is een ander soort schakelaar. Er zijn er nog meer. Een kantelschakelaar heeft een balletje erin dat contact maakt als je hem scheef houdt. Een glazen buisje heeft twee stripjes die naar elkaar toe gaan bij een magneet. Dat zit vaak in een raamsensor.", "A push button springs back when you let go. A light switch in the house stays where you put it. That is another kind of switch. There are more. A tilt switch has a little ball inside that makes contact when you hold it at an angle. A glass tube has two strips that move towards each other near a magnet. That is often inside a window sensor."],
      bouwer: ["Dat magneetschakelaartje zit bijvoorbeeld in een alarm op een deur: in de deur zit een magneet, in de deurpost het buisje. Gaat de deur open, dan gaat de magneet weg en springt het contact open. Voor je bordje werken al die schakelaars hetzelfde: de pin leest een 0 of een 1.", "That little magnetic switch sits in a door alarm, for example: there is a magnet in the door and the tube in the door frame. When the door opens, the magnet moves away and the contact springs open. For your board all those switches work the same: the pin reads a 0 or a 1."],
      maker: ["Momentary (tijdelijk) tegenover latching of toggle (blijvend). Een tiltswitch is een kogelschakelaar; een reed-relais (reed switch) heeft ferromagnetische lamellen in een glazen buis, normaal open of gesloten. Een hall-sensor doet hetzelfde zonder bewegende delen. Ook deze contacten dender en vragen ontdendering.", "Momentary versus latching or toggle. A tilt switch is a ball switch; a reed switch has ferromagnetic blades in a glass tube, normally open or closed. A Hall sensor does the same without moving parts. These contacts also bounce and need debouncing."]
    }
  ],
  proef: {
    w: "maak-knop",
    kop: ["Klopt het?", "Is it right?"],
    tekst: ["Lees wat er over een knop gezegd wordt. Klopt het of niet?", "Read what is said about a button. Is it right or not?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Waarom zit er een stroomrem tussen de pin en de plus?", "Why is there a brake between the pin and the plus?"],
      opts: [
        ["Zodat de pin netjes 1 leest als je niet drukt", "So the pin reads a neat 1 when you are not pressing"],
        ["Zodat de knop harder klikt als je drukt", "So the button clicks louder when you press"],
        ["Zodat de batterij sneller weer vol is", "So the battery is full again faster"],
        ["Zodat de lampjes op de voorkant feller branden", "So the lights on the front burn brighter"]
      ],
      a: 0,
      why: ["Zonder die stroomrem zweeft de pin en leest hij van alles.", "Without that brake the pin floats and reads all sorts of things."]
    },
    {
      q: ["Je drukt één keer, maar de teller gaat 5 omhoog. Wat is er gebeurd?", "You press once, but the counter goes up by 5. What happened?"],
      opts: [
        ["Het metaal in de knop stuiterde en de chip zag meer drukken", "The metal in the button bounced and the chip saw more presses"],
        ["De knop is kapot en moet eruit gesoldeerd worden", "The button is broken and has to be desoldered and replaced"],
        ["Je hebt zonder het te merken vijf keer gedrukt", "You pressed five times in a row without noticing it"],
        ["De batterij was bijna leeg en gaf schokjes", "The battery was almost empty and gave jolts"]
      ],
      a: 0,
      why: ["Dat heet denderen. Even wachten na een druk lost het op.", "That is called contact bounce. Waiting a moment after a press solves it."]
    },
    {
      q: ["Hoe voelt het logo van de micro:bit je vinger?", "How does the logo of the micro:bit feel your finger?"],
      opts: [
        ["Aan een klein beetje lading dat je vinger toevoegt", "By a tiny bit of charge your finger adds"],
        ["Aan de warmte van je vinger op het metaal", "By the warmth of your finger on the metal"],
        ["Doordat het logo een heel klein beetje indrukt", "Because the logo presses in a tiny bit"],
        ["Met een kleine camera die onder het logo zit", "With a small camera that sits under the logo"]
      ],
      a: 0,
      why: ["Met een vinger erop duurt het opladen langer.", "With a finger on it, charging takes longer."]
    }
  ],
  kern: [
    ["Een knop laat twee stukjes metaal raken; de pin leest dan een 0 of een 1.", "A button makes two pieces of metal touch; the pin then reads a 0 or a 1."],
    ["Een stroomrem naar de plus houdt een losse pin netjes op 1 zolang je niet drukt.", "A brake to the plus keeps a loose pin neatly at 1 as long as you are not pressing."],
    ["Het metaal stuitert bij elke druk; even wachten voorkomt dat één druk als tien telt.", "The metal bounces with every press; waiting a moment stops one press counting as ten."]
  ]
});
