import { les } from '../../les';

export default les({
  slug: "bev-echt-toeval-maken",
  titel: ["Echt toeval maken", "Making real chance"],
  doel: ["Ontdek waarom een sleutel echt willekeurig moet zijn, en hoe een computer aan toeval komt.", "Discover why a key must be really random, and how a computer gets hold of chance."],
  leer: ["Een sleutel is zo sterk als hij onvoorspelbaar is. Een rekenregel die getallen maakt, is voorspelbaar zodra je de regel en één getal kent. Daarom meet een computer toeval in de natuur, zoals ruis in een chip, en husselt dat met een sterke rekenregel tot een sleutel.", "A key is as strong as it is unpredictable. A rule that makes numbers is predictable as soon as you know the rule and one number. That is why a computer measures chance in nature, like noise in a chip, and shuffles it with a strong rule into a key."],
  kaarten: [
    {
      kop: ["Een computer kan niet gokken", "A computer cannot guess"],
      tekst: ["Een computer doet precies wat zijn programma zegt. Geef je hem twee keer dezelfde opdracht, dan krijg je twee keer hetzelfde antwoord. Dat is fijn bij een som, maar lastig als je een geheime sleutel wilt die niemand kan raden.", "A computer does exactly what its program says. Give it the same instruction twice and you get the same answer twice. That is nice for a sum, but awkward if you want a secret key that nobody can guess."],
      bouwer: ["Programma’s gebruiken daarom een rekenregel die een rij getallen maakt die op toeval lijkt. Je geeft hem één startgetal (seed) en hij rekent de rest uit. Zo’n rij heet pseudotoeval: nep-toeval.", "Programs therefore use a rule that makes a row of numbers that looks like chance. You give it one starting number (seed) and it works out the rest. Such a row is called pseudo-random: fake chance."],
      maker: ["Voor een spel is dat goed genoeg. Voor een sleutel niet: wie de regel en het startgetal kent, kent ook elke sleutel die eruit komt. Het geheim zit dan niet meer in de sleutel, maar in het startgetal.", "For a game that is good enough. For a key it is not: whoever knows the rule and the starting number also knows every key that comes out. The secret then no longer sits in the key, but in the starting number."]
    },
    {
      kop: ["Een slechte toevalsmaker", "A bad random maker"],
      tekst: ["Een heel eenvoudige regel: neem het getal keer 5, tel er 3 bij op, en hou de rest na delen door 16. Uit 7 komt 6, uit 6 komt 1, uit 1 komt 8. Dat lijkt willekeurig, maar wie één getal ziet, weet alle volgende.", "A very simple rule: take the number times 5, add 3, and keep the remainder after dividing by 16. From 7 comes 6, from 6 comes 1, from 1 comes 8. It looks random, but whoever sees one number knows all the next ones."],
      bouwer: ["Zo’n regel heet een lineaire congruente generator. Veel oude programmeertalen gebruikten er een voor hun functie random. Met getallen van 32 bits in plaats van 16 is hij net zo voorspelbaar, alleen minder zichtbaar.", "Such a rule is called a linear congruential generator. Many old programming languages used one for their random function. With 32-bit numbers instead of 16 it is just as predictable, only less visible."],
      maker: ["Een cryptografisch veilige toevalsmaker (CSPRNG) gebruikt een sterke rekenregel, zoals AES of een vingerafdruk, en houdt een geheime toestand bij. Ook als je duizenden getallen ziet, kun je het volgende niet voorspellen en de toestand niet terugrekenen.", "A cryptographically secure random number generator (CSPRNG) uses a strong rule, such as AES or a fingerprint, and keeps a secret state. Even if you see thousands of numbers, you cannot predict the next one or work the state back."]
    },
    {
      kop: ["Toeval uit de natuur", "Chance from nature"],
      tekst: ["Echt toeval haal je uit dingen die niemand kan voorspellen: de precieze tijd tussen twee toetsaanslagen, hoe je muis beweegt, of het ruisen van elektronen in een chip. Je computer verzamelt zulke kleine verrassingen in een pot.", "You get real chance from things nobody can predict: the exact time between two keystrokes, how your mouse moves, or the hiss of electrons in a chip. Your computer collects such small surprises in a pot."],
      bouwer: ["Moderne processors hebben een eigen toevalsbron: een schakeling die thermische ruis meet, het trillen van elektronen door warmte. Het besturingssysteem mengt dat met andere bronnen en geeft programma’s alleen het resultaat.", "Modern processors have their own source of chance: a circuit that measures thermal noise, the jiggling of electrons through heat. The operating system mixes that with other sources and only gives programs the result."],
      maker: ["Hoeveel toeval een bron levert, heet entropie, in bits. Een sleutel van 256 bits heeft minstens 256 bits entropie nodig. Een internetbedrijf filmt zelfs een muur met lavalampen: de vormen in elk beeld zijn een extra bron van toeval.", "How much chance a source delivers is called entropy, in bits. A 256-bit key needs at least 256 bits of entropy. An internet company even films a wall of lava lamps: the shapes in each picture are an extra source of chance."]
    },
    {
      kop: ["Toen het misging", "When it went wrong"],
      tekst: ["In 2008 bleek dat een veelgebruikte versie van Linux twee jaar lang sleutels had gemaakt met bijna geen toeval. Iemand had een regel weggehaald die een waarschuwing gaf, maar die regel deed het mengen. Er waren nog maar 32 768 mogelijke sleutels.", "In 2008 it turned out that a widely used version of Linux had made keys with almost no chance for two years. Someone had removed a line that gave a warning, but that line did the mixing. There were only 32,768 possible keys left."],
      bouwer: ["Het enige toeval dat overbleef, was het nummer van het programma, en dat ligt tussen 1 en 32 768. Aanvallers maakten een lijst van alle sleutels en konden zo inloggen op duizenden servers. Iedereen moest nieuwe sleutels maken.", "The only chance left was the number of the program, and that lies between 1 and 32,768. Attackers made a list of all the keys and could log in to thousands of servers that way. Everyone had to make new keys."],
      maker: ["32 768 is 2¹⁵: vijftien bits entropie in plaats van 2048. Zo’n fout zie je niet aan de sleutel zelf, die ziet er gewoon willekeurig uit. Je ziet het pas als je alle sleutels naast elkaar legt en ontdekt dat ze vaker hetzelfde zijn dan kan.", "32,768 is 2¹⁵: fifteen bits of entropy instead of 2048. You cannot see such a mistake in the key itself, which looks perfectly random. You only see it when you lay all the keys side by side and discover they are the same more often than possible."]
    },
    {
      kop: ["Een voorbeeld: raad de volgende", "An example: guess the next one"],
      tekst: ["Een slechte toevalsmaker geeft 7, 6, 1, 8. Je kent de regel: keer 5, plus 3, rest na delen door 16. Uit 8 wordt 43. 43 gedeeld door 16 is 2 rest 11. Het volgende getal is dus 11, en daarna 10.", "A bad random maker gives 7, 6, 1, 8. You know the rule: times 5, plus 3, remainder after dividing by 16. From 8 you get 43. 43 divided by 16 is 2 remainder 11. So the next number is 11, and after that 10."],
      bouwer: ["Kent een aanvaller de regel niet, dan valt er na hooguit 16 getallen iets op: de rij herhaalt. Bij 16 mogelijke getallen moet hij na 16 stappen terug bij het begin zijn.", "If an attacker does not know the rule, something shows after at most 16 numbers: the row repeats. With 16 possible numbers it must be back at the start after 16 steps."],
      maker: ["Ook zonder de getallen a = 5 en c = 3 te kennen, kun je ze uit drie opeenvolgende getallen terugrekenen: twee vergelijkingen met twee onbekenden, met rest. Daarna is de hele rij bekend.", "Even without knowing the numbers a = 5 and c = 3, you can work them back from three numbers in a row: two equations with two unknowns, with remainders. After that the whole row is known."]
    }
  ],
  proef: {
    w: "toeval",
    kop: ["Proefje: raad de volgende", "Try it: guess the next one"],
    tekst: ["Deze toevalsmaker rekent zo: keer 5, plus 3, en de rest na delen door 16. Kies steeds welk getal er hierna komt.", "This random maker works like this: times 5, plus 3, and the remainder after dividing by 16. Each time, choose which number comes next."],
    opdracht: ["Voorspel drie keer het volgende getal.", "Predict the next number three times."]
  },
  vragen: [
    {
      q: ["Waarom is een rekenregel alleen geen goede bron voor een sleutel?", "Why is a rule alone not a good source for a key?"],
      opts: [
        ["Wie regel en start kent, kent elke sleutel", "Knowing rule and start gives every key"],
        ["Een rekenregel kan alleen even getallen maken", "A rule can only make even numbers"],
        ["Een computer vergeet de regel na elke herstart", "A computer forgets the rule after every restart"],
        ["Rekenregels zijn te traag voor sleutels van 256 bits", "Rules are too slow for 256-bit keys"]
      ],
      a: 0,
      why: ["Het geheim schuift dan naar het startgetal.", "The secret then shifts to the starting number."]
    },
    {
      q: ["Waar haalt een computer echt toeval vandaan?", "Where does a computer get real chance from?"],
      opts: [
        ["Ruis van elektronen in een chip", "Noise of electrons in a chip"],
        ["De precieze tijd tussen toetsaanslagen", "The exact time between keystrokes"],
        ["Hoe je muis beweegt", "How your mouse moves"],
        ["De datum en het uur van vandaag", "Today’s date and the current hour"]
      ],
      a: [0, 1, 2],
      why: ["De datum en het uur kent iedereen; ruis en tijdjes niet.", "Everyone knows the date and the hour; noise and timings they do not."],
      kind: "multiple"
    },
    {
      q: ["Wat ging er in 2008 mis met de sleutels van een versie van Linux?", "What went wrong in 2008 with the keys of a version of Linux?"],
      opts: [
        ["Er waren maar 32 768 mogelijke sleutels", "There were only 32,768 possible keys"],
        ["Alle sleutels stonden op een openbare website", "All keys were on a public website"],
        ["De sleutels waren korter dan acht letters", "The keys were shorter than eight letters"],
        ["De sleutels werkten alleen op zondag", "The keys only worked on Sundays"]
      ],
      a: 0,
      why: ["Het mengen van toeval was per ongeluk weggehaald.", "The mixing of chance had been removed by accident."]
    }
  ],
  kern: [
    ["Een computer doet precies wat zijn programma zegt, dus toeval moet ergens anders vandaan komen.", "A computer does exactly what its program says, so chance has to come from somewhere else."],
    ["Wie de regel van een slechte toevalsmaker kent, kan elk volgend getal voorspellen.", "Whoever knows the rule of a bad random maker can predict every next number."],
    ["Echt toeval komt uit dingen die niemand kan voorspellen, zoals ruis in een chip en tijd tussen toetsaanslagen.", "Real chance comes from things nobody can predict, like noise in a chip and the time between keystrokes."]
  ]
});
