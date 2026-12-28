import { les } from '../../les.ts';

export default les({
  slug: "net-vak-wat-een-chip-verraadt",
  titel: ["Wat een chip verraadt", "What a chip gives away"],
  doel: ["Ontdek hoe tijd en stroom iets over een geheim kunnen verraden, en hoe een chip dat voorkomt.", "Discover how time and current can give away something about a secret, and how a chip prevents that."],
  leer: ["Een chip kan een geheim lekken via hoe lang hij rekent of hoeveel stroom hij gebruikt; daarom rekenen goede chips altijd even lang.", "A chip can leak a secret through how long it calculates or how much current it uses; that is why good chips always take the same time."],
  kaarten: [
    {
      kop: ["Een slot dat te snel nee zegt", "A lock that says no too quickly"],
      tekst: ["Stel je een codeslot voor dat de code cijfer voor cijfer nakijkt en bij het eerste foute cijfer meteen nee zegt. Is het eerste cijfer goed, dan duurt het nee een heel klein beetje langer. Wie dat verschil meet, vindt de code cijfer voor cijfer. Bij vier cijfers zijn dat hooguit 40 pogingen in plaats van 10 000. De code zelf hoeft daarvoor niet zwak te zijn.", "Imagine a code lock that checks the code digit by digit and says no straight away at the first wrong digit. If the first digit is right, the no takes a tiny bit longer. Whoever measures that difference finds the code digit by digit. With four digits that is at most 40 tries instead of 10,000. The code itself need not be weak for this."],
      bouwer: ["Dit heet een tijdaanval (timing attack). Het is een zijkanaalaanval: je breekt de versleuteling niet, je meet een bijwerking van het rekenen. Per cijfer zijn er hooguit 10 pogingen nodig, dus 4 × 10 = 40 in plaats van 10⁴ = 10 000.", "This is called a timing attack. It is a side-channel attack: you do not break the encryption, you measure a side effect of the calculation. Each digit needs at most 10 tries, so 4 × 10 = 40 instead of 10⁴ = 10,000."],
      maker: ["Het verschil is vaak maar een paar nanoseconden, kleiner dan de ruis van het netwerk. Toch werkt het: wie elke poging duizenden keren meet en het gemiddelde neemt, middelt de ruis weg. In 2003 lieten Brumley en Boneh zien dat zo zelfs een geheime sleutel van een webserver over het netwerk te achterhalen was.", "The difference is often only a few nanoseconds, smaller than the noise of the network. It still works: whoever measures each try thousands of times and takes the average, averages the noise away. In 2003 Brumley and Boneh showed that even a secret key of a web server could be recovered this way over the network."]
    },
    {
      kop: ["Ook de stroom praat mee", "The current talks too"],
      tekst: ["Elke schakelaar in een chip die omklapt, kost een beetje stroom. Rekent een chip met een sleutel, dan hangt de stroom af van de bits van die sleutel. Zet je een kleine stroomrem in de voedingsdraad en meet je de spanning erover, dan zie je het rekenen als een golvende lijn. Uit die lijn kun je soms de sleutel aflezen. Zo hoor je bij een oude kluis soms ook de klik.", "Every switch in a chip that flips costs a little current. When a chip calculates with a key, the current depends on the bits of that key. Put a small brake in the supply wire and measure the voltage across it, and you see the calculation as a wavy line. From that line you can sometimes read off the key. In the same way you can sometimes hear the click of an old safe."],
      bouwer: ["Dit heet vermogensanalyse (power analysis). Met een stroomrem van 10 Ω geeft 5 mA extra stroom 10 × 0,005 = 0,05 V extra spanning: goed te zien op een oscilloscoop. Bij eenvoudige vermogensanalyse lees je de stappen direct uit één meting af.", "This is called power analysis. With a 10 Ω brake, 5 mA extra current gives 10 × 0.005 = 0.05 V extra voltage: easy to see on an oscilloscope. With simple power analysis you read the steps straight from one measurement."],
      maker: ["Bij differentiële vermogensanalyse (Kocher, Jaffe en Jun, 1999) neem je duizenden metingen en gok je de sleutel per byte. Voor elke gok voorspel je hoeveel bits er omklappen (de Hamming-afstand) en kijk je welke gok het best past bij de gemeten stroom. De juiste gok springt er statistisch uit.", "With differential power analysis (Kocher, Jaffe and Jun, 1999) you take thousands of measurements and guess the key byte by byte. For each guess you predict how many bits flip (the Hamming distance) and see which guess fits the measured current best. The right guess stands out statistically."]
    },
    {
      kop: ["Straling en geheugen lekken ook", "Radiation and memory leak too"],
      tekst: ["Tijd en stroom zijn niet de enige lekken. Een chip zendt zwakke radiogolven uit terwijl hij rekent. En een processor haalt iets sneller uit zijn tussengeheugen dan uit het grote werkgeheugen. Een ander programma op dezelfde computer kan dat verschil meten. In 2018 bleek dat bijna alle processoren op die manier geheimen konden lekken. Updates maakten ze daarna iets trager.", "Time and current are not the only leaks. A chip sends out weak radio waves while it calculates. And a processor fetches something faster from its in-between memory than from the big working memory. Another program on the same computer can measure that difference. In 2018 it turned out that almost all processors could leak secrets that way. Updates then made them slightly slower."],
      bouwer: ["Het tussengeheugen heet cache. De lekken van 2018 heten Spectre en Meltdown. Een processor rekent alvast vooruit (speculatief) en gooit het resultaat weg als hij verkeerd gokte, maar in de cache blijft een spoor achter dat een ander programma kan meten.", "The in-between memory is called the cache. The leaks of 2018 are called Spectre and Meltdown. A processor calculates ahead (speculatively) and throws the result away if it guessed wrong, but a trace stays behind in the cache that another program can measure."],
      maker: ["Bij Flush+Reload gooit de aanvaller een geheugenregel uit de cache, laat het slachtoffer rekenen en meet daarna hoe snel die regel terugkomt: tientallen nanoseconden betekent dat het slachtoffer hem gebruikte, honderden betekent van niet. Daarom delen clouddiensten soms geen processorkernen tussen klanten.", "With Flush+Reload the attacker flushes a memory line from the cache, lets the victim calculate and then measures how fast that line comes back: tens of nanoseconds means the victim used it, hundreds means it did not. That is why cloud services sometimes do not share processor cores between customers."]
    },
    {
      kop: ["Altijd even lang", "Always the same time"],
      tekst: ["De verdediging tegen de tijdaanval is eenvoudig: kijk altijd alle cijfers na, ook als het eerste al fout is, en zeg pas daarna ja of nee. Dan duurt elke poging even lang en verraadt de tijd niets meer. Wie zo programmeert, laat het rekenen nooit afhangen van het geheim. Het voelt verkeerd om door te rekenen als je het antwoord al weet, maar hier is die verspilling precies de bedoeling.", "The defence against the timing attack is simple: always check all digits, even if the first is already wrong, and only then say yes or no. Then every try takes the same time and the time gives nothing away. Whoever programs like this never lets the calculation depend on the secret. It feels wrong to keep calculating when you already know the answer, but here that waste is exactly the idea."],
      bouwer: ["Dit heet vergelijken in constante tijd. Een handige manier: neem per cijfer het ANDERS (XOR) van de twee cijfers, voeg alle uitkomsten samen met OF (OR) en kijk aan het eind of er 0 uitkomt. Er is geen sprong halverwege, dus de tijd is altijd gelijk.", "This is called constant-time comparison. A handy way: take the XOR of the two digits for each position, combine all results with OR and check at the end whether the result is 0. There is no jump halfway, so the time is always the same."],
      maker: ["Constante tijd betekent: geen sprong en geen geheugenadres dat van het geheim afhangt. Bibliotheken hebben er een vaste functie voor, zoals hmac.compare_digest in Python. Let op dat een slimme vertaler (compiler) je zorgvuldige code soms weer omzet in een snelle sprong; daarom gebruik je de bibliotheek.", "Constant time means: no jump and no memory address that depends on the secret. Libraries have a fixed function for it, such as hmac.compare_digest in Python. Mind that a clever translator (compiler) sometimes turns your careful code back into a fast jump; that is why you use the library."]
    },
    {
      kop: ["Chips die zich verstoppen", "Chips that hide themselves"],
      tekst: ["Tegen meten aan de stroom helpt een ander trucje. De chip in je bankpas rekent met de sleutel in stukjes die elke keer anders zijn, in een willekeurige volgorde, en maakt er expres ruis bij. Wie meet, ziet dan elke keer iets anders. Zulke chips worden door keurders aangevallen voordat ze in een bankpas of paspoort mogen. Dat maakt meten niet onmogelijk, maar wel heel duur.", "Against measuring the current another trick helps. The chip in your bank card calculates with the key in pieces that are different every time, in a random order, and adds noise on purpose. Whoever measures then sees something different every time. Such chips are attacked by testers before they are allowed into a bank card or passport. That does not make measuring impossible, but very expensive."],
      bouwer: ["Het opdelen heet maskeren (masking): de sleutel k wordt k₁ ANDERS k₂, met k₁ elke keer willekeurig. Geen van beide stukjes zegt iets over k. Daarnaast schudt de chip de volgorde (shuffling) en voegt hij nepstappen toe.", "Splitting is called masking: the key k becomes k₁ XOR k₂, with k₁ random every time. Neither piece says anything about k. On top of that the chip shuffles the order and adds fake steps."],
      maker: ["Bij maskeren van orde d heeft de sleutel d + 1 delen; een aanvaller moet dan d + 1 punten van één meting combineren, en het aantal benodigde metingen groeit sterk met d. Beveiligingschips worden gekeurd volgens Common Criteria, waarbij een lab ook zijkanaal- en foutaanvallen uitprobeert.", "With masking of order d the key has d + 1 shares; an attacker then has to combine d + 1 points of one measurement, and the number of measurements needed grows sharply with d. Security chips are evaluated under Common Criteria, where a lab also tries side-channel and fault attacks."]
    },
    {
      kop: ["Een chip laten struikelen", "Making a chip stumble"],
      tekst: ["Je kunt een chip niet alleen afluisteren, je kunt hem ook laten struikelen. Laat je de stroom heel even, een miljardste seconde, wegzakken, dan kan de chip één opdracht overslaan. Is dat net de opdracht die controleert of je code goed is, dan gaat de deur open. Onderzoekers doen dit ook met een flits van een laser op precies de goede plek.", "You can not only listen in on a chip, you can also make it stumble. If you let the power dip very briefly, a billionth of a second, the chip may skip one instruction. If that is just the instruction that checks whether your code is right, the door opens. Researchers also do this with a laser flash on exactly the right spot."],
      bouwer: ["Chips voor bankpassen en paspoorten verdedigen zich daartegen. Ze meten zelf hun stroom en hun temperatuur en stoppen bij iets vreemds. Ze doen belangrijke controles twee keer, op verschillende manieren. En ze hebben een laagje metaal erover dat merkt als het wordt beschadigd. Zo kost een aanval niet minuten, maar maanden en veel dure apparatuur.", "Chips for bank cards and passports defend against this. They measure their own power and temperature and stop at anything strange. They do important checks twice, in different ways. And they have a metal layer on top that notices when it is damaged. So an attack takes not minutes but months and a lot of expensive equipment."],
      maker: ["Fault injection omvat voltage glitching, clock glitching, elektromagnetische pulsen (EMFI) en laser fault injection. Doel: een vergelijking of branch overslaan, of een fout in een RSA-CRT-berekening veroorzaken (Bellcore-aanval) die de sleutel prijsgeeft. Tegenmaatregelen: glitch- en lichtsensoren, redundante berekening, active shields en Common Criteria EAL5+-evaluatie.", "Fault injection covers voltage glitching, clock glitching, electromagnetic pulses (EMFI) and laser fault injection. Goal: skip a comparison or branch, or cause an error in an RSA-CRT calculation (Bellcore attack) that reveals the key. Countermeasures: glitch and light sensors, redundant calculation, active shields and Common Criteria EAL5+ evaluation."]
    }
  ],
  proef: {
    w: "zijkanaal",
    kop: ["Proefje: luister naar de tijd", "Try it: listen to the time"],
    tekst: ["Het slot vergelijkt de code cijfer voor cijfer en stopt bij het eerste foute. Bij elk cijfer staat hoe lang het slot over nee deed. Kies steeds het cijfer waarbij het langer duurde.", "The lock compares the code digit by digit and stops at the first wrong one. Each digit shows how long the lock took to say no. Each time, pick the digit where it took longer."],
    opdracht: ["Vind de code van drie cijfers, en kijk wat vergelijken in constante tijd verandert.", "Find the three-digit code, and see what constant-time comparison changes."]
  },
  vragen: [
    {
      q: ["Een slot met vier cijfers stopt bij het eerste foute cijfer. Hoeveel pogingen heb je hooguit nodig als je de tijd meet?", "A lock with four digits stops at the first wrong digit. How many tries do you need at most if you measure the time?"],
      opts: [
        ["40", "40"],
        ["10 000", "10,000"],
        ["4", "4"],
        ["400", "400"]
      ],
      a: 0,
      why: ["Per cijfer hooguit 10 pogingen, en de tijd zegt wanneer je het goede cijfer hebt: 4 × 10 = 40.", "At most 10 tries per digit, and the time tells you when you have the right one: 4 × 10 = 40."]
    },
    {
      q: ["Waarom meet een aanvaller elke poging duizenden keren?", "Why does an attacker measure each try thousands of times?"],
      opts: [
        ["Om de ruis weg te middelen", "To average the noise away"],
        ["Om de chip warm te maken", "To warm up the chip"],
        ["Omdat de code dan verandert", "Because the code then changes"],
        ["Om het slot te laten vastlopen", "To make the lock jam"]
      ],
      a: 0,
      why: ["Het verschil is kleiner dan de ruis; het gemiddelde van veel metingen laat het toch zien.", "The difference is smaller than the noise; the average of many measurements still shows it."]
    },
    {
      q: ["Wat doet vergelijken in constante tijd?", "What does constant-time comparison do?"],
      opts: [
        ["Het kijkt altijd alle cijfers na voordat het antwoordt", "It always checks all digits before answering"],
        ["Het stopt nog sneller bij het eerste foute cijfer", "It stops even faster at the first wrong digit"],
        ["Het versleutelt de code twee keer achter elkaar", "It encrypts the code twice in a row"],
        ["Het verbergt de code ook voor de eigenaar van het slot", "It hides the code from the lock’s owner too"]
      ],
      a: 0,
      why: ["Dan duurt elke poging even lang en verraadt de tijd niets.", "Then every try takes the same time and the time gives nothing away."]
    },
    {
      q: ["Waarom zegt de stroom van een chip iets over de sleutel?", "Why does a chip’s current say something about the key?"],
      opts: [
        ["Hoe meer bits er omklappen, hoe meer stroom", "The more bits flip, the more current"],
        ["De sleutel staat op de voedingsdraad", "The key is on the supply wire"],
        ["Een chip zonder sleutel gebruikt geen stroom", "A chip without a key uses no current"],
        ["De stroom is altijd precies gelijk", "The current is always exactly the same"]
      ],
      a: 0,
      why: ["Elke schakelaar die omklapt kost stroom, en welke er omklappen hangt af van de bits van de sleutel.", "Every switch that flips costs current, and which ones flip depends on the bits of the key."]
    }
  ],
  kern: [
    ["Hoe lang een chip rekent, kan iets over een geheim verraden.", "How long a chip calculates can give away something about a secret."],
    ["Ook de stroom van een chip hangt af van de bits van de sleutel.", "A chip’s current also depends on the bits of the key."],
    ["Goede chips rekenen altijd even lang en verstoppen hun sleutel in wisselende stukjes.", "Good chips always take the same time and hide their key in changing pieces."]
  ]
});
