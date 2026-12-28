import { les } from '../../les.ts';

export default les({
  slug: "idee-hoe-snel-groeit-het-werk",
  titel: ["Hoe snel groeit het werk?", "How fast does the work grow?"],
  doel: ["Ontdek waarom het ene algoritme een miljoen dingen in een tel afhandelt en het andere nooit klaar komt.", "Discover why one algorithm handles a million things in a moment and another never finishes."],
  leer: ["Hoe snel het werk groeit als de invoer groter wordt, zegt meer over een algoritme dan hoe snel de computer is.", "How fast the work grows as the input gets bigger says more about an algorithm than how fast the computer is."],
  kaarten: [
    {
      kop: ["Niet de tijd, maar de groei", "Not the time, but the growth"],
      tekst: ["Bij tien dingen is bijna elk algoritme snel. Het verschil komt bij een miljoen. Daarom kijken informatici niet naar seconden, maar naar hoe het aantal stappen groeit als de lijst langer wordt. De handige vraag is dus: als de lijst tien keer zo lang wordt, wat gebeurt er dan met het werk? Wordt het ook tien keer zoveel, dan is dat prima. Wordt het honderd keer zoveel, dan loop je vroeg of laat vast. Dat antwoord geldt voor elke computer, oud of nieuw.", "With ten things almost every algorithm is fast. The difference comes at a million. That is why computer scientists look not at seconds but at how the number of steps grows as the list gets longer. So the useful question is: if the list gets ten times as long, what happens to the work? If it also gets ten times as much, that is fine. If it gets a hundred times as much, sooner or later you get stuck. That answer holds for every computer, old or new."],
      bouwer: ["Dit heet de complexiteit van een algoritme: hoe het aantal stappen meegroeit met de grootte n van de invoer.", "This is called the complexity of an algorithm: how the number of steps grows with the size n of the input."],
      maker: ["Met de grote-O-notatie noteer je de groei zonder constanten: 3n² + 5n is O(n²). Constanten tellen in de praktijk wel, maar bij groeiende n wint de orde altijd.", "With big-O notation you write the growth without constants: 3n² + 5n is O(n²). Constants do matter in practice, but as n grows the order always wins."]
    },
    {
      kop: ["Vier soorten groei", "Four kinds of growth"],
      tekst: ["Halveren (raad het getal): een miljoen kost twintig stappen. Eén voor één: een miljoen kost een miljoen stappen. Iedereen met iedereen vergelijken (buren wisselen): een miljoen kost een biljoen stappen. Alle volgordes proberen: al bij twintig dingen meer stappen dan er seconden in duizend jaar zitten. Een halvering merk je dus nooit, de laatste maakt een programma onbruikbaar.", "Halving (guess the number): a million takes twenty steps. One by one: a million takes a million steps. Comparing everyone with everyone (swapping neighbours): a million takes a trillion steps. Trying every order: already with twenty things more steps than there are seconds in a thousand years. So you never notice a halving, while the last one makes a program unusable."],
      bouwer: ["Logaritmisch (log n), lineair (n), kwadratisch (n²) en faculteit (n!) zijn vier bekende groeiklassen. Je schrijft ze op met een grote O, zoals O(n²). Vaste factoren laat je weg, want bij een grote n bepaalt alleen de soort groei wie er wint.", "Logarithmic (log n), linear (n), quadratic (n²) and factorial (n!) are four well-known growth classes. You write them with a capital O, as in O(n²). You leave out fixed factors, because for a large n only the kind of growth decides who wins."],
      maker: ["O(log n) ⊂ O(n) ⊂ O(n log n) ⊂ O(n²) ⊂ O(2ⁿ) ⊂ O(n!). Alles tot en met een macht van n heet polynomiaal en geldt als haalbaar; exponentieel en faculteit niet.", "O(log n) ⊂ O(n) ⊂ O(n log n) ⊂ O(n²) ⊂ O(2ⁿ) ⊂ O(n!). Everything up to a power of n is called polynomial and counts as feasible; exponential and factorial do not."]
    },
    {
      kop: ["Een snellere computer helpt weinig", "A faster computer helps little"],
      tekst: ["Een computer die duizend keer sneller is, helpt bij alle volgordes proberen nauwelijks: je kunt dan maar een paar dingen meer aan. Een beter algoritme helpt wel. Daarom is het bedenken van algoritmes een vak op zich. Je kent het van opruimen: harder rennen helpt een beetje, maar slim sorteren scheelt een middag. Heel wat apps worden dan ook sneller door een beter idee, niet door een duurdere chip.", "A computer a thousand times faster hardly helps with trying every order: you can then only handle a few more things. A better algorithm does help. That is why inventing algorithms is a profession in itself. You know it from tidying up: running faster helps a little, but sorting cleverly saves an afternoon. Many apps, too, get faster through a better idea, not through a more expensive chip."],
      bouwer: ["Bij n! groeit het werk zo hard dat een duizend keer snellere computer je maar een paar elementen extra oplevert.", "With n! the work grows so fast that a computer a thousand times faster gains you only a few extra elements."],
      maker: ["De handelsreizigersvraag (TSP) heeft met brute force (n − 1)!/2 routes. Of er een polynomiaal algoritme voor bestaat, is de open P = NP-vraag, met een miljoen dollar prijzengeld.", "The travelling salesman problem (TSP) has (n − 1)!/2 routes by brute force. Whether a polynomial algorithm exists for it is the open P = NP question, with a million dollars in prize money."]
    },
    {
      kop: ["Soms is moeilijk handig", "Sometimes hard is handy"],
      tekst: ["Voor sommige vragen kent niemand een snel algoritme, zoals een groot getal terugrekenen naar de twee priemgetallen waar het uit bestaat. Daar bouwt versleuteling juist op: wat voor een aanvaller te veel werk is, houdt jouw bericht geheim. Vermenigvuldigen gaat snel, terugzoeken niet, zoals verf mengen makkelijker is dan weer scheiden. Bewezen dat het nooit sneller kan, heeft trouwens nog niemand.", "For some questions nobody knows a fast algorithm, such as working a big number back to the two prime numbers it is made of. Encryption relies on exactly that: what is too much work for an attacker keeps your message secret. Multiplying is fast, searching back is not, just as mixing paint is easier than separating it. By the way, nobody has yet proved that it can never be faster."],
      bouwer: ["RSA-versleuteling rust erop dat het ontbinden van een groot getal in priemfactoren te veel werk is. Een grote quantumcomputer zou het wél snel kunnen, met het algoritme van Shor. Daarom stappen diensten nu al over op nieuwe versleuteling.", "RSA encryption relies on factoring a big number into primes being too much work. A large quantum computer could do it fast, with Shor’s algorithm. That is why services are already moving to new encryption."],
      maker: ["De beste bekende methode (het getallenlichaamzeef) is sub-exponentieel maar onhaalbaar voor 2048-bitsleutels. Een grote quantumcomputer zou het met het algoritme van Shor wel kunnen, daarom komen er nu nieuwe, quantumveilige methodes.", "The best known method (the number field sieve) is sub-exponential but infeasible for 2048-bit keys. A large quantum computer could do it with Shor’s algorithm, which is why new, quantum-safe methods are coming now."]
    },
    {
      kop: ["Reken het na: een spelletje met twintig kaarten", "Work it out: a game with twenty cards"],
      tekst: ["Twintig kaarten kun je op 20 × 19 × 18 × … × 1 manieren neerleggen: ruim 2 miljoen miljoen miljoen manieren. Probeert een computer er een miljard per seconde, dan is hij na 77 jaar klaar. Met eenentwintig kaarten duurt het eenentwintig keer zo lang: ruim 1600 jaar. Zo snel loopt dit soort werk uit de hand. Geen snellere computer lost dat op; je moet iets slimmers bedenken, of genoegen nemen met een antwoord dat goed genoeg is.", "You can lay out twenty cards in 20 × 19 × 18 × … × 1 ways: over 2 million million million ways. If a computer tries a billion a second, it is done after 77 years. With twenty-one cards it takes twenty-one times as long: over 1,600 years. That is how fast this kind of work gets out of hand. No faster computer solves that; you have to think of something cleverer, or settle for an answer that is good enough."],
      bouwer: ["Zoeken door te halveren in diezelfde twintig kaarten kost vijf stappen. Hetzelfde aantal kaarten, een totaal ander soort werk.", "Searching by halving in those same twenty cards takes five steps. The same number of cards, a completely different kind of work."],
      maker: ["Informatici schrijven dit met de grote O: O(log n) voor halveren, O(n) voor één voor één, O(n²) voor iedereen met iedereen en O(n!) voor alle volgordes. 20! is ongeveer 2,4 × 10¹⁸.", "Computer scientists write this with big O: O(log n) for halving, O(n) for one by one, O(n²) for everyone with everyone and O(n!) for all orders. 20! is about 2.4 × 10¹⁸."]
    },
    {
      kop: ["Makkelijk na te kijken, moeilijk te vinden", "Easy to check, hard to find"],
      tekst: ["Bij een sudoku zie je het verschil. Een ingevulde sudoku nakijken gaat snel: elke rij, kolom en blok een keer langs. Maar de oplossing vinden kan, bij een groot bord, ontzettend lang duren. Bij veel vragen is dat zo: een antwoord controleren is snel, het antwoord vinden lijkt traag. Of dat echt zo moet zijn, weet niemand. Op het bewijs staat een prijs van een miljoen dollar.", "A sudoku shows the difference. Checking a filled-in sudoku is quick: go along each row, column and block once. But finding the solution can, on a big board, take an enormously long time. Many questions are like that: checking an answer is fast, finding the answer seems slow. Whether it really has to be that way, nobody knows. There is a prize of a million dollars for the proof."],
      bouwer: ["Informatici noemen de vragen die snel op te lossen zijn P, en de vragen waarvan je een antwoord snel kunt nakijken NP. De grote open vraag is of die twee groepen eigenlijk hetzelfde zijn. Bijna iedereen denkt van niet, maar niemand heeft het bewezen. Wie het wel bewijst, krijgt een prijs van een miljoen dollar.", "Computer scientists call the questions that can be solved quickly P, and the questions whose answer can be checked quickly NP. The big open question is whether those two groups are actually the same. Almost everyone thinks not, but nobody has proved it. Whoever does prove it gets a prize of a million dollars."],
      maker: ["P bevat beslisproblemen die in polynomiale tijd op te lossen zijn, NP waarvan een voorgestelde oplossing in polynomiale tijd te controleren is. Cook (1971) liet zien dat SAT NP-volledig is: lukt SAT snel, dan lukt heel NP snel. Sudoku op n² × n²-borden, roosteren en de handelsreiziger als beslisvraag zijn ook NP-volledig. P tegen NP is sinds 2000 een van de zeven Millenniumproblemen van het Clay-instituut.", "P contains decision problems solvable in polynomial time, NP those where a proposed solution can be checked in polynomial time. Cook (1971) showed that SAT is NP-complete: if SAT is fast, all of NP is fast. Sudoku on n² × n² boards, scheduling and the travelling salesman as a decision question are NP-complete too. P versus NP has been one of the seven Millennium Problems of the Clay Institute since 2000."]
    }
  ],
  proef: {
    w: "groei",
    kop: ["Proefje: maak de lijst langer", "Try it: make the list longer"],
    tekst: ["Kies hoe lang de lijst is. Je ziet hoeveel stappen elke soort algoritme nodig heeft, en hoe lang dat duurt op een computer die een miljard stappen per seconde zet.", "Choose how long the list is. You see how many steps each kind of algorithm needs, and how long that takes on a computer doing a billion steps per second."],
    opdracht: ["Zet de lijst op een miljoen en vergelijk.", "Set the list to a million and compare."]
  },
  vragen: [
    {
      q: ["Waarom kijken informatici naar de groei van het werk, en niet naar seconden?", "Why do computer scientists look at the growth of the work, not at seconds?"],
      opts: [
        ["Het verschil tussen algoritmes komt pas bij grote invoer", "The difference between algorithms only shows with big input"],
        ["Seconden zijn te kort om goed te meten met een computer", "Seconds are too short to measure properly on a computer"],
        ["Alle computers zijn even snel, dus seconden zeggen niets", "All computers are equally fast, so seconds tell you nothing"],
        ["Groei is makkelijker uit te spreken dan een getal", "Growth is easier to say out loud than a number"]
      ],
      a: 0,
      why: ["Bij tien dingen is bijna alles snel; bij een miljoen niet meer.", "With ten things almost everything is fast; with a million no longer."]
    },
    {
      q: ["Wat helpt het meest bij een algoritme dat alle volgordes probeert?", "What helps most with an algorithm that tries every order?"],
      opts: [
        ["Een beter algoritme", "A better algorithm"],
        ["Een computer die twee keer zo snel is", "A computer twice as fast"],
        ["Meer geheugen", "More memory"],
        ["Een groter scherm", "A bigger screen"]
      ],
      a: 0,
      why: ["Het werk groeit zo hard dat snellere hardware bijna niets uitmaakt.", "The work grows so fast that faster hardware hardly makes a difference."]
    },
    {
      q: ["Waarom is het handig dat sommige vragen veel werk zijn?", "Why is it handy that some questions take a lot of work?"],
      opts: [
        ["Versleuteling bouwt erop: een aanvaller komt nooit klaar", "Encryption relies on it: an attacker never finishes"],
        ["Dan blijven computers koel, want ze rekenen minder", "Then computers stay cool, because they calculate less"],
        ["Dan hoef je niet te programmeren, de computer zoekt het zelf uit", "Then you do not need to program, the computer works it out itself"],
        ["Dan gaan batterijen langer mee, want je stopt eerder", "Then batteries last longer, because you stop sooner"]
      ],
      a: 0,
      why: ["Te veel werk voor de aanvaller betekent een veilig geheim.", "Too much work for the attacker means a safe secret."]
    }
  ],
  kern: [
    ["Hoe het werk groeit bij grotere invoer zegt meer dan de snelheid van de computer.", "How the work grows with bigger input says more than the speed of the computer."],
    ["Halveren groeit heel langzaam, alle volgordes proberen onvoorstelbaar snel.", "Halving grows very slowly, trying every order unimaginably fast."],
    ["Versleuteling bouwt op vragen waarvoor niemand een snel algoritme kent.", "Encryption relies on questions for which nobody knows a fast algorithm."]
  ]
});
