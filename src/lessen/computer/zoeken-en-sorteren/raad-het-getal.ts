import { les } from '../../les.ts';

export default les({
  slug: "idee-raad-het-getal",
  titel: ["Slim zoeken: raad het getal", "Clever searching: guess the number"],
  doel: ["Ontdek hoe je in een gesorteerde lijst van een miljoen dingen in twintig stappen vindt wat je zoekt.", "Discover how you find what you are looking for in a sorted list of a million things in twenty steps."],
  leer: ["Door steeds in het midden te kijken en de helft weg te gooien, vind je alles in een gesorteerde lijst heel snel terug.", "By always looking in the middle and throwing half away, you find anything in a sorted list very quickly."],
  kaarten: [
    {
      kop: ["Eén voor één", "One by one"],
      tekst: ["Zoek je een naam in een ongesorteerde lijst, dan moet je ze één voor één bekijken. Bij een miljoen namen kan dat een miljoen keer kijken kosten. Met een computer die een miljoen namen per seconde bekijkt, gaat dat nog wel. Maar doe je dat voor elke vraag van elke gebruiker, dan loopt het snel vast. Gemiddeld vind je hem pas halverwege, en staat hij er niet in, dan keek je alles voor niets na.", "If you look for a name in an unsorted list, you have to check them one by one. With a million names that can take a million looks. With a computer that checks a million names per second that is still fine. But do that for every request from every user and it soon grinds to a halt. On average you only find it halfway, and if it is not there, you looked through everything for nothing."],
      bouwer: ["Lineair zoeken bekijkt elk element tot het gevonden is. Gemiddeld kost dat de helft van de lijst. Voor één keer zoeken in een korte lijst is het prima, en je hoeft niets voor te bereiden. Pas bij veel vragen of veel namen wordt het een probleem.", "Linear search looks at every element until it is found. On average that takes half the list. For a single search in a short list it is fine, and there is nothing to prepare. It only becomes a problem with many questions or many names."],
      maker: ["Lineair zoeken is O(n). Zonder ordening of index kan het niet beter: elk element dat je overslaat, kan het gezochte zijn.", "Linear search is O(n). Without order or an index it cannot be better: every element you skip could be the one you want."]
    },
    {
      kop: ["Kijk in het midden", "Look in the middle"],
      tekst: ["Is de lijst gesorteerd, dan kan het veel slimmer. Kijk in het midden. Staat jouw naam verder in het alfabet? Dan gooi je de hele eerste helft weg. Daarna kijk je weer in het midden van wat over is. Zo halveer je bij elke stap. Dit heet binair zoeken (binary search). Zo zoek je ook een woord in een woordenboek: niemand begint bij de eerste bladzijde.", "If the list is sorted, you can be much cleverer. Look in the middle. Is your name further on in the alphabet? Then you throw away the whole first half. Then you look in the middle of what is left again. So you halve with every step. This is called binary search. You look up a word in a dictionary the same way: nobody starts at the first page."],
      bouwer: ["Binair zoeken vergelijkt met het middelste element en zoekt alleen verder in de helft waar het kan liggen. Je houdt twee grenzen bij, een onderste en een bovenste. Schuiven die langs elkaar, dan staat het gezochte er niet in.", "Binary search compares with the middle element and only searches on in the half where it can be. You keep two bounds, a lower and an upper one. When they pass each other, the item is not in the list."],
      maker: ["Je houdt twee grenzen lo en hi bij en neemt mid = (lo + hi) / 2. Een beroemde fout: bij heel grote lijsten kan lo + hi overlopen; daarom schrijf je lo + (hi − lo) / 2.", "You keep two bounds lo and hi and take mid = (lo + hi) / 2. A famous bug: for very large lists lo + hi can overflow; that is why you write lo + (hi − lo) / 2."]
    },
    {
      kop: ["Twintig keer halveren", "Halving twenty times"],
      tekst: ["Honderd wordt na zeven keer halveren één. Een miljoen na twintig keer. Een miljard na dertig keer. Wordt de lijst duizend keer zo lang, dan heb je maar tien stappen meer nodig. Probeer het met papier: vouw een strook steeds dubbel, en na zeven keer is er bijna niets meer over. Voor alle mensen op aarde samen zijn 33 vragen genoeg om er precies één aan te wijzen, als je maar steeds de helft kunt wegstrepen.", "A hundred becomes one after halving seven times. A million after twenty times. A billion after thirty times. If the list gets a thousand times longer, you only need ten more steps. Try it with paper: keep folding a strip in half, and after seven times there is hardly anything left. For all people on earth together, 33 questions are enough to point out exactly one, as long as you can cross off half each time."],
      bouwer: ["Het aantal stappen is de logaritme met grondtal 2 van de lengte, naar boven afgerond. Omgekeerd: met 20 stappen haal je 2²⁰, ruim een miljoen dingen uit elkaar. Eén stap erbij, en het zijn er ruim twee miljoen.", "The number of steps is the base-2 logarithm of the length, rounded up. The other way round: with 20 steps you tell apart 2²⁰, over a million things. One more step, and it is over two million."],
      maker: ["Binair zoeken is O(log n): ⌈log₂(n + 1)⌉ vergelijkingen in het slechtste geval. Elke gok levert één bit informatie, en 100 mogelijkheden vragen 7 bits.", "Binary search is O(log n): ⌈log₂(n + 1)⌉ comparisons in the worst case. Every guess yields one bit of information, and 100 possibilities need 7 bits."]
    },
    {
      kop: ["Waar je het tegenkomt", "Where you meet it"],
      tekst: ["Een databank zoekt zo je klantnummer op, je telefoon zoekt zo een contact en een programmeur zoekt zo de versie waarin een fout erin kwam. Het werkt alleen als de lijst gesorteerd is: daarom is sorteren zo belangrijk. Moet je maar één keer iets zoeken, dan is eerst sorteren zonde van de tijd. Zoek je er duizenden keren in, dan heb je dat werk er zo uit.", "A database looks up your customer number like this, your phone finds a contact like this and a programmer finds the version where a bug came in like this. It only works if the list is sorted: that is why sorting matters so much. If you only have to search once, sorting first is a waste of time. If you search it thousands of times, that work soon pays off."],
      bouwer: ["Databanken, woordenlijsten en versiebeheer gebruiken binair zoeken. Git heeft er zelfs een opdracht voor: git bisect. Bij die opdracht zeg je steeds alleen goed of fout. Uit duizend versies vind je zo in tien keer proberen de versie die het stukmaakte.", "Databases, word lists and version control use binary search. Git even has a command for it: git bisect. With that command you only keep saying good or bad. Out of a thousand versions you find the one that broke it in ten tries."],
      maker: ["Indexen in databanken gebruiken B-bomen: een veralgemening waarin elke knoop honderden sleutels heeft, zodat je met drie of vier keer van schijf lezen tussen miljarden rijen zit.", "Database indexes use B-trees: a generalisation in which every node has hundreds of keys, so three or four disk reads get you among billions of rows."]
    },
    {
      kop: ["Reken het na: raad een getal onder de 100", "Work it out: guess a number under 100"],
      tekst: ["Ik denk aan 37. Jij raadt 50: lager. Dan 25: hoger. Het getal ligt nu tussen 26 en 49, dus je raadt het midden: 37. Goed! Dat waren drie keer raden. Met halveren heb je bij een getal tot 100 nooit meer dan zeven keer nodig. Raad je steeds zomaar iets, dan heb je soms geluk, maar gemiddeld ben je veel langer bezig. Laat een vriend eens een getal kiezen en win met wedden.", "I am thinking of 37. You guess 50: lower. Then 25: higher. The number now lies between 26 and 49, so you guess the middle: 37. Correct! That was three guesses. With halving you never need more than seven guesses for a number up to 100. If you just guess anything, you are sometimes lucky, but on average it takes you much longer. Let a friend pick a number and win the bet."],
      bouwer: ["Waarom zeven? Na één keer raden blijven er hooguit 50 over, dan 25, dan 12, 6, 3 en 1. Na zes keer is er nog maar één getal mogelijk, en de zevende keer noem je het.", "Why seven? After one guess at most 50 remain, then 25, then 12, 6, 3 and 1. After six guesses only one number is possible, and with the seventh you name it."],
      maker: ["Het aantal stappen is log₂(n), naar boven afgerond. Voor 100 is dat 7, omdat 2⁷ = 128 de eerste macht van 2 boven 100 is. Voor een miljoen is het 20, want 2²⁰ is ruim een miljoen.", "The number of steps is log₂(n), rounded up. For 100 that is 7, because 2⁷ = 128 is the first power of two above 100. For a million it is 20, because 2²⁰ is just over a million."]
    },
    {
      kop: ["Meteen de goede la", "Straight to the right drawer"],
      tekst: ["Het kan nog sneller dan halveren. Stel je een kast voor met 26 laatjes, één per beginletter. Zoek je Sanne, dan trek je meteen la S open en kijk je alleen daarin. Een computer doet hetzelfde, maar maakt van elke naam met een vaste rekensom een lanummer. Zo’n kast heet een verdeeltabel (hash table). Bijna elke app gebruikt er een om dingen in één stap terug te vinden.", "It can be even faster than halving. Imagine a cabinet with 26 drawers, one per first letter. Looking for Sanne, you open drawer S straight away and only look inside it. A computer does the same, but turns each name into a drawer number with a fixed sum. Such a cabinet is called a hash table. Almost every app uses one to find things again in one step."],
      bouwer: ["De rekensom heet de verdeelsom (hashfunctie). Een goede verdeelsom verspreidt de namen eerlijk over alle laatjes, zodat er in elk laatje maar een paar zitten. Komen twee namen in hetzelfde laatje, dan heet dat een botsing; die namen staan dan als lijstje achter elkaar. Worden de laatjes te vol, dan maakt de computer een grotere kast en verdeelt alles opnieuw.", "The sum is called the hash function. A good hash function spreads the names fairly over all the drawers, so each drawer holds only a few. If two names land in the same drawer, that is called a collision; those names are then kept as a short list. If the drawers get too full, the computer makes a bigger cabinet and spreads everything again."],
      maker: ["Een hashtabel rekent met h(sleutel) mod m een vaknummer uit. Bij een vullingsgraad onder ongeveer 0,75 kost opzoeken gemiddeld een vast aantal stappen, onafhankelijk van n; in het slechtste geval, als alles botst, wordt het een lineaire zoektocht. Botsingen los je op met ketens per vak of door naar een volgend vrij vak te gaan. Bij te hoge vulling verdubbelt de tabel en wordt alles opnieuw verdeeld.", "A hash table computes a slot number with h(key) mod m. At a load factor below about 0.75 a lookup takes a constant number of steps on average, independent of n; in the worst case, when everything collides, it becomes a linear search. Collisions are handled with chains per slot or by moving on to the next free slot. When the load gets too high, the table doubles and everything is spread again."]
    }
  ],
  proef: {
    w: "raden",
    kop: ["Proefje: raad het getal", "Try it: guess the number"],
    tekst: ["De computer denkt aan een getal van 1 tot en met 100. Na elke gok hoor je of het hoger of lager is.", "The computer is thinking of a number from 1 to 100. After every guess you hear whether it is higher or lower."],
    opdracht: ["Vind het getal. Lukt het in zeven gokken?", "Find the number. Can you do it in seven guesses?"]
  },
  vragen: [
    {
      q: ["Waarom moet de lijst gesorteerd zijn voor binair zoeken?", "Why must the list be sorted for binary search?"],
      opts: [
        ["Anders weet je niet welke helft je mag weggooien", "Otherwise you do not know which half you may throw away"],
        ["Anders is de lijst te lang om in één keer door te kijken", "Otherwise the list is too long to look through in one go"],
        ["Anders kan de computer niet tellen hoeveel getallen er zijn", "Otherwise the computer cannot count how many numbers there are"],
        ["Dat hoeft niet, binair zoeken werkt in elke lijst", "It does not have to be, binary search works in any list"]
      ],
      a: 0,
      why: ["Alleen in een gesorteerde lijst zegt het midden iets over de rest.", "Only in a sorted list does the middle tell you something about the rest."]
    },
    {
      q: ["Hoeveel keer halveren heb je ongeveer nodig bij een miljoen namen?", "About how many halvings do you need for a million names?"],
      opts: [
        ["Twintig", "Twenty"],
        ["Duizend", "A thousand"],
        ["Een miljoen", "A million"],
        ["Twee", "Two"]
      ],
      a: 0,
      why: ["Twintig keer halveren maakt van een miljoen één.", "Halving twenty times turns a million into one."]
    },
    {
      q: ["Je gok is 50 en het antwoord is “lager”. Wat is een goede volgende gok?", "Your guess is 50 and the answer is “lower”. What is a good next guess?"],
      opts: [
        ["25", "25"],
        ["49", "49"],
        ["75", "75"],
        ["1", "1"]
      ],
      a: 0,
      why: ["Het midden van 1 tot 49 halveert weer wat er over is.", "The middle of 1 to 49 halves what is left again."]
    }
  ],
  kern: [
    ["In een gesorteerde lijst kijk je in het midden en gooi je de helft weg.", "In a sorted list you look in the middle and throw half away."],
    ["Een miljoen is na twintig keer halveren één.", "A million becomes one after halving twenty times."],
    ["Binair zoeken werkt alleen als de lijst gesorteerd is.", "Binary search only works if the list is sorted."]
  ]
});
