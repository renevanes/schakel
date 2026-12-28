import { les } from '../../les.ts';

export default les({
  slug: "idee-wat-een-algoritme-is",
  titel: ["Wat een algoritme is", "What an algorithm is"],
  doel: ["Ontdek waarom een computer alleen iets kan als iemand het opschrijft als een stappenplan zonder twijfel.", "Discover why a computer can only do something if someone writes it down as a step-by-step plan that leaves no room for doubt."],
  leer: ["Een algoritme is een stappenplan dat altijd stopt met een antwoord, en waarin elke stap precies vastligt.", "An algorithm is a step-by-step plan that always stops with an answer, and in which every step is fixed exactly."],
  kaarten: [
    {
      kop: ["Een recept voor een computer", "A recipe for a computer"],
      tekst: ["Een computer kan niets bedenken. Hij volgt alleen stappen. Een stappenplan dat precies zegt wat je moet doen, en dat altijd stopt met een antwoord, heet een algoritme. Een recept is bijna een algoritme, maar “een snufje peper” is voor een computer niet precies genoeg. Het woord komt van een geleerde uit Bagdad, Al-Chwarizmi, die twaalfhonderd jaar geleden schreef hoe je rekent.", "A computer cannot think anything up. It only follows steps. A step-by-step plan that says exactly what to do, and that always stops with an answer, is called an algorithm. A recipe is almost an algorithm, but “a pinch of pepper” is not exact enough for a computer. The word comes from a scholar in Baghdad, Al-Khwarizmi, who wrote about how to calculate twelve hundred years ago."],
      bouwer: ["Een algoritme is een eindig stappenplan: elke stap is ondubbelzinnig en na een eindig aantal stappen komt er een uitvoer. Een programma is een algoritme opgeschreven in een programmeertaal.", "An algorithm is a finite step-by-step plan: every step is unambiguous and after a finite number of steps there is an output. A program is an algorithm written down in a programming language."],
      maker: ["Formeel: een algoritme beeldt elke geldige invoer af op een uitvoer in eindig veel elementaire stappen. Een programma dat eeuwig doorloopt, zoals een webserver, valt daar strikt genomen buiten. Elk verzoek dat het afhandelt is wel een algoritme: dat stopt met een antwoord.", "Formally: an algorithm maps every valid input to an output in finitely many elementary steps. A program that runs forever, such as a web server, strictly falls outside this. Each request it handles is an algorithm, though: that stops with an answer."]
    },
    {
      kop: ["Drie bouwstenen", "Three building blocks"],
      tekst: ["Elk algoritme is gemaakt van drie dingen: stappen na elkaar, een keuze (als dit, doe dan dat) en herhalen (doe dit opnieuw zolang…). Met alleen die drie kun je alles opschrijven wat een computer kan. Een spel, een weerbericht en een chatbot zijn dus van dezelfde drie blokjes gebouwd, alleen heel veel ervan. Het is net als met muziek: een handvol noten, en toch oneindig veel liedjes.", "Every algorithm is made of three things: steps one after another, a choice (if this, then do that) and repeating (do this again while…). With just those three you can write down everything a computer can do. So a game, a weather forecast and a chatbot are built from the same three blocks, only very many of them. It is just like music: a handful of notes, and yet endless songs."],
      bouwer: ["Programmeurs noemen ze opeenvolging (sequence), keuze (if) en herhaling (loop). Elk programma, hoe groot ook, is daaruit opgebouwd.", "Programmers call them sequence, selection (if) and iteration (loop). Every program, however big, is built from them."],
      maker: ["Böhm en Jacopini bewezen in 1966 dat sequence, selection en iteration genoeg zijn voor elke berekenbare functie. Daarom kun je zonder goto toch alles programmeren (gestructureerd programmeren).", "Böhm and Jacopini proved in 1966 that sequence, selection and iteration are enough for every computable function. That is why you can program everything without goto (structured programming)."]
    },
    {
      kop: ["De grootste kaart", "The biggest card"],
      tekst: ["Stel: je krijgt een stapel kaarten met getallen en moet de grootste vinden. Je kijkt één kaart tegelijk en onthoudt steeds het grootste getal tot nu toe. Na de laatste kaart weet je het antwoord. Het werkt voor tien kaarten en voor een miljoen. Je hoeft de rest van de stapel dus nooit te onthouden. Vergeet je dat ene getal bij te houden, dan moet je steeds weer van voren af aan beginnen.", "Say you get a pile of cards with numbers and must find the biggest. You look at one card at a time and always remember the biggest number so far. After the last card you know the answer. It works for ten cards and for a million. So you never have to remember the rest of the pile. If you forget to keep track of that one number, you have to start over again and again."],
      bouwer: ["Je houdt één variabele bij, het maximum tot nu toe, en loopt de lijst één keer door. Het aantal stappen groeit even hard als de lijst.", "You keep one variable, the maximum so far, and walk through the list once. The number of steps grows as fast as the list."],
      maker: ["Dit lineaire maximum-zoeken kost n − 1 vergelijkingen, en dat is ook het minimum: elk element behalve de winnaar moet minstens één keer verliezen. De invariant is: na stap k is max het grootste van de eerste k elementen.", "This linear maximum search takes n − 1 comparisons, which is also the minimum: every element except the winner must lose at least once. The invariant is: after step k, max is the largest of the first k elements."]
    },
    {
      kop: ["Overal om je heen", "All around you"],
      tekst: ["Je navigatie zoekt een route met een algoritme, je telefoon zet je foto’s op datum met een algoritme en een zoekmachine kiest de beste pagina’s met algoritmes. Wie een goed algoritme bedenkt, kan iets wat eerst onmogelijk leek ineens snel uitrekenen. Er zit geen geheim in, maar wel een keuze: iemand bepaalde wat ‘beste’ betekent. Een ander had iets anders kunnen kiezen.", "Your navigation finds a route with an algorithm, your phone puts your photos in date order with an algorithm and a search engine picks the best pages with algorithms. Whoever thinks up a good algorithm can suddenly quickly work out something that seemed impossible. There is no secret in it, but there is a choice: someone decided what ‘best’ means. Someone else could have chosen differently."],
      bouwer: ["Routeplanners, sorteren en zoekmachines zijn klassieke algoritmes. Moderne AI is ook een algoritme, maar zijn regels zijn uit voorbeelden geleerd in plaats van met de hand geschreven.", "Route planners, sorting and search engines are classic algorithms. Modern AI is an algorithm too, but its rules are learned from examples instead of written by hand."],
      maker: ["Een goed algoritme verandert de orde van grootte van het werk, zoals de snelle fouriertransformatie (FFT) uit 1965 die geluid en beeld rekenen van n² naar n log n bracht. Zulke sprongen tellen meer dan snellere hardware.", "A good algorithm changes the order of magnitude of the work, like the fast Fourier transform (FFT) from 1965 that brought sound and image calculations from n² to n log n. Such leaps count for more than faster hardware."]
    },
    {
      kop: ["Een voorbeeld: tanden poetsen als algoritme", "An example: brushing your teeth as an algorithm"],
      tekst: ["Pak de borstel. Zet er tandpasta op. Herhaal voor elk van de vier hoeken van je mond: poets 30 seconden. Is er nog tandpasta in je mond, spoel dan. Leg de borstel terug. Je ziet alle drie de bouwstenen: stappen na elkaar, herhalen (vier hoeken) en een keuze (nog tandpasta?). Vergeet je één stap, dan doet de computer precies dat: poetsen zonder tandpasta, zonder iets te zeggen.", "Pick up the brush. Put toothpaste on it. Repeat for each of the four corners of your mouth: brush for 30 seconds. If there is still toothpaste in your mouth, rinse. Put the brush back. You see all three building blocks: steps one after another, repeating (four corners) and a choice (still toothpaste?). If you forget one step, the computer does exactly that: it brushes without toothpaste, without saying a word."],
      bouwer: ["Een computer zou nog vragen: hoeveel tandpasta? Wat is een hoek? Hoe weet ik dat er nog tandpasta is? Daarom is een echt algoritme veel preciezer dan een recept.", "A computer would still ask: how much toothpaste? What is a corner? How do I know there is still toothpaste? That is why a real algorithm is much more precise than a recipe."],
      maker: ["Een algoritme moet eindig zijn (het stopt), eenduidig (elke stap betekent één ding), en invoer en uitvoer hebben.", "An algorithm must be finite (it stops), unambiguous (each step means one thing), and have input and output."]
    },
    {
      kop: ["Waar het woord vandaan komt", "Where the word comes from"],
      tekst: ["Het woord algoritme komt van een naam. Rond het jaar 820 schreef de Perzische wiskundige al-Chwarizmi in Bagdad een boek over rekenen met de cijfers 0 tot en met 9. Toen dat boek in het Latijn werd vertaald, werd zijn naam Algoritmi. Rekenen volgens zijn vaste stappen ging zo heten. Het oudste stappenplan dat we nog steeds gebruiken is nog ouder: van Euclides, rond 300 voor Christus.", "The word algorithm comes from a name. Around the year 820 the Persian mathematician al-Khwarizmi wrote a book in Baghdad about calculating with the digits 0 to 9. When that book was translated into Latin, his name became Algoritmi. Calculating by his fixed steps came to be called that. The oldest step-by-step plan we still use is even older: from Euclid, around 300 BC."],
      bouwer: ["Euclides zocht het grootste getal waardoor twee getallen allebei deelbaar zijn. Zijn stappen: deel het grote getal door het kleine en houd de rest over. Is de rest nul, dan is het kleine getal het antwoord. Anders herhaal je met het kleine getal en de rest. Voor 48 en 18: rest 12, dan rest 6, dan rest 0. Het antwoord is 6. Er zitten een keuze en herhalen in, en het stopt altijd.", "Euclid looked for the largest number that divides two numbers. His steps: divide the big number by the small one and keep the remainder. If the remainder is zero, the small number is the answer. Otherwise repeat with the small number and the remainder. For 48 and 18: remainder 12, then remainder 6, then remainder 0. The answer is 6. It contains a choice and repetition, and it always stops."],
      maker: ["Het algoritme van Euclides berekent de grootste gemene deler met herhaald delen met rest: (a, b) wordt (b, a mod b) tot b nul is. De rest wordt elke twee stappen minstens gehalveerd, dus het aantal stappen groeit met het aantal cijfers, niet met de grootte van het getal. Het wordt nog dagelijks gebruikt, onder meer bij het maken van sleutels voor versleuteling.", "Euclid’s algorithm computes the greatest common divisor by repeated division with remainder: (a, b) becomes (b, a mod b) until b is zero. The remainder at least halves every two steps, so the number of steps grows with the number of digits, not with the size of the number. It is still used every day, for example when making keys for encryption."]
    }
  ],
  proef: {
    w: "algoritme",
    kop: ["Proefje: zet het stappenplan op volgorde", "Try it: put the plan in order"],
    tekst: ["Dit stappenplan vindt de grootste kaart in een stapel, maar de stappen zijn gehusseld.", "This plan finds the biggest card in a pile, but the steps are shuffled."],
    opdracht: ["Zet alle vijf de stappen in de goede volgorde.", "Put all five steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat maakt een stappenplan een algoritme?", "What makes a step-by-step plan an algorithm?"],
      opts: [
        ["Elke stap ligt precies vast en het stopt altijd met een antwoord", "Every step is fixed exactly and it always stops with an answer"],
        ["Het is in het Engels geschreven, zodat elke computer het kan lezen", "It is written in English, so that every computer can read it"],
        ["Het werkt alleen op een computer, niet als een mens het uitvoert", "It only works on a computer, not when a person carries it out"],
        ["Het heeft minstens honderd stappen, anders is het te simpel", "It has at least a hundred steps, otherwise it is too simple"]
      ],
      a: 0,
      why: ["Een computer kan niet raden wat je bedoelt, dus alles moet vastliggen.", "A computer cannot guess what you mean, so everything must be fixed."]
    },
    {
      q: ["Welke bouwstenen heeft een algoritme?", "Which building blocks does an algorithm have?"],
      opts: [
        ["Stappen na elkaar", "Steps one after another"],
        ["Een keuze", "A choice"],
        ["Herhalen", "Repeating"],
        ["Een scherm en een toetsenbord", "A screen and a keyboard"],
        ["Minstens honderd stappen", "At least a hundred steps"]
      ],
      a: [0, 1, 2],
      why: ["Met stappen na elkaar, keuzes en herhalen schrijf je elk algoritme op. Een scherm is niet nodig: ook een mens kan een algoritme uitvoeren, en kort mag ook.", "With steps one after another, choices and repeating you can write down any algorithm. A screen is not needed: a person can carry out an algorithm too, and short is fine."],
      kind: "multiple"
    },
    {
      q: ["Je zoekt de grootste kaart in een stapel van een miljoen. Wat moet je steeds onthouden?", "You look for the biggest card in a pile of a million. What must you keep remembering?"],
      opts: [
        ["Het grootste getal tot nu toe", "The biggest number so far"],
        ["Alle kaarten die je zag", "All the cards you saw"],
        ["Hoeveel kaarten er nog liggen", "How many cards are left"],
        ["Het kleinste getal tot nu toe", "The smallest number so far"]
      ],
      a: 0,
      why: ["Eén getal onthouden is genoeg, hoe groot de stapel ook is.", "Remembering one number is enough, however big the pile is."]
    }
  ],
  kern: [
    ["Een algoritme is een stappenplan waarin elke stap vastligt en dat altijd stopt met een antwoord.", "An algorithm is a step-by-step plan in which every step is fixed and that always stops with an answer."],
    ["Elk algoritme bestaat uit stappen na elkaar, keuzes en herhalen.", "Every algorithm consists of steps one after another, choices and repeating."],
    ["Om de grootste te vinden, hoef je alleen het grootste tot nu toe te onthouden.", "To find the biggest, you only need to remember the biggest so far."]
  ]
});
