import { les } from '../../les.ts';

export default les({
  slug: "verhaal-beveiliging-het-geheim-zit-in-de-sleutel",
  titel: ["Het geheim zit in de sleutel", "The secret sits in the key"],
  doel: ["Ontdek waarom de beste versleuteling openbaar is, en alleen de sleutel geheim.", "Discover why the best encryption is public, and only the key is secret."],
  leer: ["Een slot is pas goed als het veilig blijft terwijl iedereen weet hoe het werkt. Zo is het ook met versleuteling: de rekenregel is openbaar, zodat iedereen hem kan testen. Alleen de sleutel is geheim. Lekt de sleutel, dan maak je een nieuwe; lekt een geheime rekenregel, dan moet alles opnieuw.", "A lock is only good if it stays safe while everyone knows how it works. It is the same with encryption: the rule is public, so everyone can test it. Only the key is secret. If the key leaks, you make a new one; if a secret rule leaks, everything has to start again."],
  kaarten: [
    {
      kop: ["Een slot dat iedereen kent", "A lock everyone knows"],
      tekst: ["Van een goed fietsslot weet iedereen hoe het van binnen werkt. Toch kan niemand het openen zonder jouw sleutel. Een slot dat alleen veilig is zolang niemand weet hoe het werkt, is een slecht slot: één nieuwsgierige slotenmaker en het is voorbij. Met een goed slot mag de dief de tekening van de fabriek gerust bekijken: zonder de juiste inkepingen heeft hij er niets aan.", "With a good bike lock, everyone knows how it works inside. Still nobody can open it without your key. A lock that is only safe as long as nobody knows how it works is a bad lock: one curious locksmith and it is over. With a good lock the thief may happily look at the factory drawing: without the right notches it is no use to them."],
      bouwer: ["Voor versleuteling schreef Auguste Kerckhoffs dit in 1883 op: het systeem moet veilig blijven, ook als de vijand het in handen krijgt. Het enige geheim mag de sleutel zijn. Dat heet het principe van Kerckhoffs.", "For encryption Auguste Kerckhoffs wrote this down in 1883: the system must stay safe even if the enemy gets hold of it. The only secret may be the key. That is called Kerckhoffs’s principle."],
      maker: ["Claude Shannon zei het korter: de vijand kent het systeem. Ga er dus van uit dat elke rekenregel, elk programma en elk apparaat vroeg of laat uitlekt. De veiligheid moet in iets kleins zitten dat je makkelijk kunt vervangen.", "Claude Shannon put it more briefly: the enemy knows the system. So assume that every rule, every program and every device leaks sooner or later. The safety must sit in something small that you can easily replace."]
    },
    {
      kop: ["Openbaar is sterker", "Public is stronger"],
      tekst: ["AES, de versleuteling in je wifi en bankapp, is helemaal openbaar. Iedereen op de wereld mag proberen het te kraken. Al meer dan twintig jaar doen duizenden onderzoekers dat, zonder succes. Juist daardoor vertrouwen we het. Een maker die zegt dat zijn eigen geheime methode onkraakbaar is, vraagt je eigenlijk om hem op zijn woord te geloven. Bij een openbare methode hoeft dat niet: daar hebben anderen al naar fouten gezocht.", "AES, the encryption in your wifi and banking app, is completely public. Anyone in the world may try to crack it. For more than twenty years thousands of researchers have done so, without success. That is exactly why we trust it. A maker who says their own secret method cannot be cracked is really asking you to take their word for it. With a public method you need not: others have already searched it for mistakes."],
      bouwer: ["Een geheime rekenregel heeft alleen naar de eigen makers gekeken. Bedrijven die hun eigen geheimschrift bedachten, werden vaak binnen een paar weken gekraakt zodra iemand het apparaat uit elkaar haalde.", "A secret rule has only been looked at by its own makers. Companies that invented their own cipher were often cracked within a few weeks as soon as someone took the device apart."],
      maker: ["Een bekend voorbeeld is de chip in veel oude toegangspasjes en ov-kaarten (Mifare Classic). De rekenregel was geheim. In 2008 haalden onderzoekers in Nijmegen hem uit de chip en lieten zien dat de sleutel in seconden te vinden was.", "A well-known example is the chip in many old access cards and transport cards (Mifare Classic). The rule was secret. In 2008 researchers in Nijmegen extracted it from the chip and showed that the key could be found in seconds."]
    },
    {
      kop: ["Een sleutel is makkelijk te vervangen", "A key is easy to replace"],
      tekst: ["Lekt een sleutel, dan maak je in een seconde een nieuwe. Lekt een geheime rekenregel, dan moet elk apparaat, elk programma en elke pas vervangen worden. Daarom stop je het geheim liever in iets kleins. Raak je thuis je sleutel kwijt, dan vervang je ook het slot en niet het hele huis. En iets kleins is veel makkelijker goed te bewaren: een paar tekens passen in een chip, een heel programma niet.", "If a key leaks, you make a new one in a second. If a secret rule leaks, every device, every program and every card has to be replaced. That is why you would rather put the secret in something small. If you lose your key at home, you also replace the lock and not the whole house. And something small is much easier to keep safe: a few characters fit in a chip, a whole program does not."],
      bouwer: ["Daarom wisselen sleutels ook vaak. Het slotje in je browser maakt voor elk gesprek een nieuwe sleutel en gooit die daarna weg. Wie later een sleutel steelt, kan oude gesprekken niet meer lezen.", "That is why keys change often too. The padlock in your browser makes a new key for every conversation and throws it away afterwards. Whoever steals a key later cannot read old conversations any more."],
      maker: ["Ontwerpers bouwen het ook zo dat je de rekenregel zelf kunt wisselen. Als een regel ooit zwak blijkt, zoals DES, kun je overstappen zonder alles opnieuw te bouwen.", "Designers also build things so you can swap the rule itself. If a rule ever turns out weak, like DES, you can move on without rebuilding everything."]
    },
    {
      kop: ["Hoe groot moet een sleutel zijn?", "How big must a key be?"],
      tekst: ["Een sleutel is een getal. Hoe meer cijfers, hoe meer mogelijkheden. Elk bit erbij verdubbelt het aantal. Een sleutel van 128 bits heeft zoveel mogelijkheden dat alle computers op aarde samen langer bezig zijn dan het heelal oud is. Met 10 bits heb je er 1024, met 20 al ruim een miljoen. Zo loopt het zo hard op dat een dubbel zo lange sleutel niet twee keer, maar onvoorstelbaar veel sterker is.", "A key is a number. The more digits, the more possibilities. Every extra bit doubles the number. A 128-bit key has so many possibilities that all the computers on Earth together would take longer than the age of the universe. With 10 bits you have 1024, with 20 already over a million. It climbs so fast that a key twice as long is not twice, but unimaginably many times stronger."],
      bouwer: ["Voor gewone versleuteling (symmetrisch) is 128 bits genoeg, 256 bits geeft extra marge. Bij een sleutelpaar zijn veel langere getallen nodig, zoals 2048 bits, omdat daar slimmere aanvallen bestaan dan alles proberen.", "For ordinary encryption (symmetric) 128 bits is enough, 256 bits gives extra margin. A key pair needs much longer numbers, like 2048 bits, because cleverer attacks than trying everything exist there."],
      maker: ["De sterkte druk je uit in bits veiligheid: hoeveel stappen het kraken kost, als macht van 2. AES-128 geeft 128 bits, RSA-2048 ongeveer 112 bits, een kromme van 256 bits ongeveer 128. Zo kun je heel verschillende sleutels eerlijk vergelijken.", "You express strength in bits of security: how many steps cracking costs, as a power of 2. AES-128 gives 128 bits, RSA-2048 about 112 bits, a 256-bit curve about 128. That way you can compare very different keys fairly."]
    },
    {
      kop: ["Een voorbeeld: een cijferslot", "An example: a combination lock"],
      tekst: ["Een fietsslot met 3 cijferwieltjes heeft 1000 standen, van 000 tot 999. Iemand die één stand per seconde probeert, heeft het binnen zeventien minuten open. Met 4 wieltjes zijn het 10 000 standen: bijna drie uur proberen. Elk wieltje erbij maakt het tien keer zoveel werk. Bij sleutels in een computer gaat het net zo, maar dan met bits. Daar proberen ze er wel miljarden per seconde.", "A bike lock with 3 number wheels has 1000 settings, from 000 to 999. Someone trying one setting a second has it open within seventeen minutes. With 4 wheels there are 10,000 settings: almost three hours of trying. Every extra wheel makes it ten times as much work. Keys in a computer work the same way, only with bits. There they do try billions per second."],
      bouwer: ["Alle mogelijkheden een voor een proberen heet raden met geweld, of brute force. De tijd groeit met het aantal mogelijkheden: bij een cijferwiel vertienvoudigt elk wiel erbij het werk, bij bits verdubbelt elk bit erbij het.", "Trying every possibility one by one is called brute force. The time grows with the number of possibilities: with number wheels every extra wheel multiplies the work by ten, with bits every extra bit doubles it."],
      maker: ["Een computer probeert miljarden sleutels per seconde. Een sleutel van 56 bits bleek in 1998 binnen een paar dagen te kraken. 128 bits is 2⁷² keer zoveel werk: ruim vier triljard keer. Zwakke wachtwoorden zijn daarom het echte gevaar, niet de lengte van de sleutel in AES.", "A computer tries billions of keys a second. A 56-bit key turned out to be breakable within a few days in 1998. 128 bits is 2⁷² times as much work: more than four sextillion times. Weak passwords are therefore the real danger, not the length of the key in AES."]
    }
  ],
  proef: {
    w: "pv-bev-sleutel",
    kop: ["Openbaar of geheim?", "Public or secret?"],
    tekst: ["Hier zie je zes dingen. Kies bij elk of iedereen het mag weten, of dat het geheim moet blijven.", "Here you see six things. For each, choose whether everyone may know it, or whether it must stay secret."],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Wat moet bij goede versleuteling geheim blijven?", "What must stay secret with good encryption?"],
      opts: [
        ["Alleen de sleutel", "Only the key"],
        ["Alleen de rekenregel", "Only the rule"],
        ["De rekenregel en de lengte van het bericht", "The rule and the length of the message"],
        ["De naam van het programma dat versleutelt", "The name of the program that encrypts"]
      ],
      a: 0,
      why: ["Dat is het principe van Kerckhoffs.", "That is Kerckhoffs’s principle."]
    },
    {
      q: ["Waarom is een openbare rekenregel juist sterker?", "Why is a public rule actually stronger?"],
      opts: [
        ["Duizenden mensen hebben geprobeerd hem te kraken", "Thousands of people have tried to crack it"],
        ["Een aanvaller verwacht geen openbare rekenregel", "An attacker does not expect a public rule"],
        ["Openbare regels gebruiken altijd langere sleutels", "Public rules always use longer keys"],
        ["De overheid beschermt openbare regels tegen hackers", "The government protects public rules against hackers"]
      ],
      a: 0,
      why: ["Wat al jaren open getest is zonder zwakte, vertrouw je meer.", "What has been tested in the open for years without weakness, you trust more."]
    },
    {
      q: ["Wat doe je als een sleutel uitlekt?", "What do you do when a key leaks?"],
      opts: [
        ["Je maakt een nieuwe sleutel", "You make a new key"],
        ["Je bedenkt een nieuwe rekenregel", "You invent a new rule"],
        ["Je vervangt al je apparaten", "You replace all your devices"],
        ["Je zet de versleuteling uit", "You switch the encryption off"]
      ],
      a: 0,
      why: ["Een sleutel vervangen kost een seconde.", "Replacing a key takes a second."]
    }
  ],
  kern: [
    ["Een goed slot blijft veilig, ook als iedereen weet hoe het werkt.", "A good lock stays safe, even when everyone knows how it works."],
    ["Openbare versleuteling is sterker, omdat iedereen haar mag proberen te kraken.", "Public encryption is stronger, because everyone may try to crack it."],
    ["Elk extra bit in een sleutel verdubbelt het aantal sleutels dat een kraker moet proberen.", "Every extra bit in a key doubles the number of keys a cracker has to try."]
  ]
});
