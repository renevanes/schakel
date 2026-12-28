import { les } from '../../les.ts';

export default les({
  slug: "toekomst-de-quantumcomputer",
  titel: ["De quantumcomputer", "The quantum computer"],
  doel: ["Ontdek wat een qubit anders maakt dan een bit, en waarom een quantumcomputer sommige sommen veel sneller kan.", "Discover what makes a qubit different from a bit, and why a quantum computer can do some sums much faster."],
  leer: ["Een bit is 0 of 1. Een qubit kan tot je hem meet een mengsel van 0 en 1 zijn, en mengsels kunnen elkaar versterken of uitdoven, net als golven. Een quantumprogramma regelt het zo dat foute antwoorden uitdoven en het goede antwoord overblijft. Voor de meeste dingen blijft een gewone computer beter.", "A bit is 0 or 1. Until you measure it a qubit can be a mixture of 0 and 1, and mixtures can strengthen or cancel each other, just like waves. A quantum program arranges things so that wrong answers cancel out and the right answer is left. For most things an ordinary computer stays better."],
  kaarten: [
    {
      kop: ["Bits en qubits", "Bits and qubits"],
      tekst: ["Een gewone bit is altijd 0 of 1, zoals een lampje aan of uit. Een qubit is een quantumbit. Als je hem meet, krijg je ook 0 of 1. Maar daarvoor kan hij in een mengsel van allebei zijn, met voor elk een eigen kans. Denk aan een munt die draait op tafel: zolang hij draait is het geen kop en geen munt. Sla je er met je hand op, dan is het meteen een van de twee. Helemaal klopt het beeld niet, want een qubit kan ook dingen die een munt niet kan, zoals je op de volgende kaart ziet.", "An ordinary bit is always 0 or 1, like a light on or off. A qubit is a quantum bit. When you measure it, you also get 0 or 1. But before that it can be in a mixture of both, with its own chance for each. Think of a coin spinning on a table: as long as it spins it is neither heads nor tails. Slap your hand on it, and at once it is one of the two. The picture is not quite right, because a qubit can also do things a coin cannot, as you will see on the next card."],
      bouwer: ["Zo’n mengsel heet een superpositie. Elk deel heeft een hoeveelheid, en de kans dat je dat deel meet is die hoeveelheid in het kwadraat. Een qubit met gelijke delen geeft dus de helft van de keren 0 en de helft 1.", "Such a mixture is called a superposition. Every part has an amount, and the chance that you measure that part is that amount squared. So a qubit with equal parts gives 0 half of the time and 1 the other half."],
      maker: ["Met twee qubits zijn er vier standen tegelijk in het mengsel, met drie al acht. Bij vijftig qubits zijn het er meer dan een miljoen keer een miljard, te veel om met een gewone computer allemaal bij te houden.", "With two qubits there are four positions at once in the mixture, with three already eight. With fifty qubits there are more than a million times a billion, too many to keep track of with an ordinary computer."]
    },
    {
      kop: ["Versterken en uitdoven", "Strengthening and cancelling"],
      tekst: ["De hoeveelheden in een mengsel kunnen positief of negatief zijn, zoals golven omhoog of omlaag gaan. Komen twee delen samen, dan kunnen ze elkaar versterken of juist uitdoven. Daardoor kan een qubit na twee halve draaien weer zeker 0 zijn, terwijl hij ertussen een mengsel was. Je kent het van een vijver: twee golfjes die elkaar tegenkomen, worden samen hoger of vlakken elkaar juist af. Een quantumprogramma gebruikt dat om foute antwoorden tegen elkaar weg te strepen.", "The amounts in a mixture can be positive or negative, the way waves go up or down. When two parts come together, they can strengthen each other or cancel each other out. That is why a qubit can be certainly 0 again after two half turns, while it was a mixture in between. You know it from a pond: two ripples that meet become higher together or flatten each other out. A quantum program uses that to cancel out wrong answers against each other."],
      bouwer: ["Dat versterken en uitdoven heet interferentie. Het is hetzelfde als bij golven in water: twee toppen samen geven een hogere top, een top en een dal heffen elkaar op.", "That strengthening and cancelling is called interference. It is the same as with waves in water: two crests together give a higher crest, a crest and a trough cancel each other."],
      maker: ["De halve draai heet de Hadamard-poort. Hij maakt van 0 een gelijk mengsel met plus, en van 1 een gelijk mengsel met min. Doe je hem nog een keer, dan doven de delen uit die niet bij de begintoestand horen.", "The half turn is called the Hadamard gate. It turns 0 into an equal mixture with plus, and 1 into an equal mixture with minus. Do it once more, and the parts that do not belong to the starting state cancel out."]
    },
    {
      kop: ["Meten maakt een keuze", "Measuring makes a choice"],
      tekst: ["Zodra je een qubit meet, kiest hij 0 of 1, en daarna blijft hij dat. Je kunt dus niet alle standen van een mengsel tegelijk aflezen. Een quantumprogramma moet het zo regelen dat het goede antwoord een grote kans heeft voordat je meet. Vaak draai je hetzelfde programma daarom honderden keren en kijk je welk antwoord het meest voorkomt. Dat is de reden dat een quantumcomputer niet zomaar alles tegelijk kan uitproberen, ook al lees je dat vaak.", "As soon as you measure a qubit, it chooses 0 or 1, and after that it stays that way. So you cannot read all the positions of a mixture at once. A quantum program has to arrange things so that the right answer has a big chance before you measure. That is why you often run the same program hundreds of times and see which answer comes up most. It is also the reason that a quantum computer cannot simply try everything at once, even though you often read that."],
      bouwer: ["Daarom draai je een quantumprogramma vaak vele keren en kijk je welk antwoord het meest uitkomt. Elke keer begin je opnieuw, want het meten heeft het mengsel weggehaald.", "That is why you often run a quantum program many times and look at which answer comes out most. Every time you start again, because measuring has taken the mixture away."],
      maker: ["Ook warmte, trillingen en straling uit de omgeving werken als een klein beetje meten. Dan valt het mengsel langzaam uit elkaar. Een qubit van nu houdt zijn mengsel maar een fractie van een seconde vast.", "Heat, vibrations and radiation from the surroundings also act like a little bit of measuring. Then the mixture slowly falls apart. A qubit today holds its mixture for only a fraction of a second."]
    },
    {
      kop: ["Waar het goed voor is", "What it is good for"],
      tekst: ["Een quantumcomputer is niet sneller in mailen of spelletjes. Hij kan wel helpen bij sommen waar de natuur zelf quantum is, zoals hoe moleculen zich gedragen in nieuwe medicijnen en materialen. En hij kan heel grote getallen in factoren ontbinden, waarop een deel van de beveiliging van internet nu rust. Voor gewone klussen blijft je laptop dus gewoon nodig, en zijn de twee eerder collega’s dan rivalen.", "A quantum computer is not faster at e-mailing or games. It can help with sums where nature itself is quantum, such as how molecules behave in new medicines and materials. And it can break very large numbers into factors, which part of the security of the internet rests on today. So you will still need your laptop for ordinary jobs, and the two are colleagues rather than rivals."],
      bouwer: ["Ontbinden in factoren is een getal schrijven als vermenigvuldiging van kleinere getallen, zoals 15 is 3 keer 5. Bij getallen van honderden cijfers duurt dat met gewone computers langer dan het heelal oud is.", "Breaking into factors is writing a number as a multiplication of smaller numbers, such as 15 is 3 times 5. For numbers with hundreds of digits that takes longer than the age of the universe with ordinary computers."],
      maker: ["Peter Shor liet in 1994 zien hoe een quantumcomputer dat snel kan. Daarom worden er nu nieuwe manieren van versleutelen ingevoerd die ook tegen quantumcomputers bestand zijn, voordat zulke computers groot genoeg zijn.", "Peter Shor showed in 1994 how a quantum computer can do that quickly. That is why new ways of encrypting are being introduced now that are also safe against quantum computers, before such computers are big enough."]
    },
    {
      kop: ["Kouder dan de ruimte", "Colder than space"],
      tekst: ["Qubits zijn erg gevoelig. Veel quantumcomputers gebruiken piepkleine stroomkringetjes die pas werken als ze bijna zo koud zijn als het kan: een paar honderdste graad boven het absolute nulpunt. Dat is veel kouder dan de ruimte tussen de sterren. Daarvoor hangen ze in een grote koelkast van koperen schijven. Zelfs dan houden ze hun toestand maar heel even vast, vaak korter dan een duizendste seconde.", "Qubits are very sensitive. Many quantum computers use tiny current circuits that only work when they are almost as cold as possible: a few hundredths of a degree above absolute zero. That is much colder than the space between the stars. For that they hang in a big refrigerator of copper discs. Even then they hold their state only very briefly, often less than a thousandth of a second."],
      bouwer: ["Het absolute nulpunt is min 273 graden: kouder kan niet. De kringetjes zijn van een metaal dat dan zonder weerstand geleidt. Stuursignalen gaan er als korte radiogolven heen, door koperen draadjes.", "Absolute zero is minus 273 degrees: it cannot get colder. The circuits are made of a metal that then conducts without resistance. Control signals go to them as short radio waves, through copper wires."],
      maker: ["Omdat qubits fouten maken, verdeel je één betrouwbare qubit over vele gewone qubits die elkaar controleren. Voor een nuttige rekensom zijn daardoor misschien een miljoen qubits nodig, waar de grootste machines er nu ruim duizend hebben.", "Because qubits make errors, you spread one reliable qubit over many ordinary qubits that check each other. A useful calculation may therefore need a million qubits, where the largest machines now have just over a thousand."]
    },
    {
      kop: ["Onderzoek in Delft", "Research in Delft"],
      tekst: ["In Delft werkt het onderzoeksinstituut QuTech aan qubits en aan een quantuminternet. Ze maken qubits van stroomkringetjes en van losse elektronen in silicium, zoals in gewone chips. In 2020 zetten ze een van de eerste quantumcomputers van Europa online, zodat iedereen er via internet een programma op kon draaien. Een quantuminternet verbindt zulke computers, zodat iemand die meeluistert altijd sporen achterlaat.", "In Delft the research institute QuTech works on qubits and on a quantum internet. They make qubits from current circuits and from single electrons in silicon, as in ordinary chips. In 2020 they put one of the first quantum computers in Europe online, so that anyone could run a program on it over the internet. A quantum internet links such computers, so that anyone who eavesdrops always leaves traces."],
      bouwer: ["QuTech is van de Technische Universiteit Delft en het onderzoeksbureau TNO. Qubits van elektronen in silicium zijn interessant omdat chipfabrieken silicium al heel goed kunnen bewerken.", "QuTech belongs to Delft University of Technology and the research organisation TNO. Qubits made of electrons in silicon are interesting because chip factories can already work silicon very well."],
      maker: ["Een quantuminternet stuurt geen bits maar verstrengelde qubits tussen steden: twee qubits waarvan de metingen samenhangen, ook als ze ver uit elkaar zijn. Daarmee kun je berichten versturen waarvan je merkt als iemand meeluistert.", "A quantum internet sends not bits but entangled qubits between cities: two qubits whose measurements are linked, even when they are far apart. With them you can send messages where you notice if someone is listening in."]
    },
    {
      kop: ["Wanneer is hij er?", "When will it be here?"],
      tekst: ["Er bestaan al quantumcomputers met meer dan honderd qubits. Maar ze maken nog te veel fouten om iets nuttigs te doen wat een gewone computer niet kan. In 2024 liet Google zien dat fouten verbeteren echt werkt: meer qubits samen gaven minder fouten in plaats van meer. Dat was een belangrijke stap. Een quantumcomputer die echt nuttig rekent, verwachten de meeste onderzoekers pas over een aantal jaren.", "Quantum computers with more than a hundred qubits already exist. But they still make too many mistakes to do something useful that an ordinary computer cannot. In 2024 Google showed that error correction really works: more qubits together gave fewer errors instead of more. That was an important step. A quantum computer that does really useful calculations is something most researchers only expect in a number of years."],
      bouwer: ["Een quantumcomputer zonder foutverbetering kan maar een paar duizend poorten doen voordat de fouten winnen. Met foutverbetering maak je van veel echte qubits één betrouwbare. In 2024 toonde Google met de chip Willow aan dat een groter raster een lagere foutkans gaf: de grens waarboven foutverbetering helpt, was gehaald. Voor nuttig rekenen zijn duizenden betrouwbare qubits nodig.", "A quantum computer without error correction can only do a few thousand gates before the errors win. With error correction you make one reliable qubit from many real ones. In 2024 Google showed with the Willow chip that a larger grid gave a lower error rate: the threshold above which error correction helps had been reached. Useful computing needs thousands of reliable qubits."],
      maker: ["Willow (105 transmons) toonde in 2024 een oppervlaktecode van afstand 3, 5 en 7 met een logische foutreductie van circa een factor 2 per stap in d, onder de drempel. Schattingen voor RSA-2048 dalen naar circa een miljoen fysieke qubits en een week rekentijd (Gidney 2025). Roadmaps mikken op honderden logische qubits rond 2030; dat is een doel, geen zekerheid.", "Willow (105 transmons) showed in 2024 a surface code of distance 3, 5 and 7 with a logical error reduction of about a factor 2 per step in d, below threshold. Estimates for RSA-2048 are falling to about a million physical qubits and a week of computing time (Gidney 2025). Roadmaps aim for hundreds of logical qubits around 2030; that is a target, not a certainty."]
    }
  ],
  proef: {
    w: "qubit",
    kop: ["Draai een qubit", "Turn a qubit"],
    tekst: ["De qubit begint als zekere 0. Een halve draai maakt er een mengsel van. Meet je een mengsel, dan kiest hij 0 of 1. Kijk wat er gebeurt als je twee keer een halve draai doet.", "The qubit starts as a certain 0. A half turn makes it a mixture. If you measure a mixture, it chooses 0 or 1. Look at what happens when you do a half turn twice."],
    opdracht: ["Meet een mengsel een keer, en laat zien dat twee halve draaien van een zekere 0 weer een zekere 0 maken.", "Measure a mixture once, and show that two half turns turn a certain 0 into a certain 0 again."]
  },
  vragen: [
    {
      q: ["Wat is het verschil tussen een bit en een qubit?", "What is the difference between a bit and a qubit?"],
      opts: [
        ["Een qubit kan voor het meten een mengsel van 0 en 1 zijn", "Before measuring a qubit can be a mixture of 0 and 1"],
        ["Een qubit kan tot 10 tellen, een bit alleen tot 1", "A qubit can count to 10, a bit only to 1"],
        ["Een qubit is groter dan een bit, dus er past meer in", "A qubit is bigger than a bit, so more fits in it"],
        ["Er is geen verschil, het is alleen een nieuwe naam", "There is no difference, it is just a new name"]
      ],
      a: 0,
      why: ["Een bit is altijd 0 of 1. Een qubit kan een mengsel zijn, maar als je hem meet krijg je ook 0 of 1.", "A bit is always 0 or 1. A qubit can be a mixture, but when you measure it you also get 0 or 1."]
    },
    {
      q: ["Waarom kan een qubit na twee halve draaien weer zeker 0 zijn?", "Why can a qubit be certainly 0 again after two half turns?"],
      opts: [
        ["De delen van het mengsel versterken of doven elkaar uit, net als golven", "The parts of the mixture strengthen or cancel each other, just like waves"],
        ["Omdat de qubit vergeet wat er gebeurde en dan altijd terugvalt op 0", "Because the qubit forgets what happened and then always falls back to 0"],
        ["Omdat de qubit tussendoor stiekem gemeten wordt, en meten maakt hem 0", "Because the qubit is secretly measured in between, and measuring makes it 0"],
        ["Omdat een halve draai niets doet", "Because a half turn does nothing"]
      ],
      a: 0,
      why: ["Bij de tweede halve draai komen de delen van 1 met plus en met min samen en doven uit. Wat overblijft is 0.", "At the second half turn the parts of 1 come together with plus and with minus and cancel out. What is left is 0."]
    },
    {
      q: ["Waarvoor is een quantumcomputer waarschijnlijk wel nuttig?", "What is a quantum computer probably useful for?"],
      opts: [
        ["Uitrekenen hoe moleculen zich gedragen, voor nieuwe medicijnen en materialen", "Working out how molecules behave, for new medicines and materials"],
        ["Sneller mailen, omdat berichten dan in één keer overal tegelijk aankomen", "Mailing faster, because messages then arrive everywhere at once"],
        ["Spelletjes mooier maken, met meer kleuren en puntjes op het scherm", "Making games prettier, with more colours and dots on the screen"],
        ["Een tekstverwerker sneller laten starten, zodat je meteen kunt typen", "Making a word processor start faster, so you can type straight away"]
      ],
      a: 0,
      why: ["Moleculen gedragen zich zelf volgens de quantumregels. Daarom past een quantumcomputer daar goed bij, en voor gewoon werk niet.", "Molecules themselves behave by the quantum rules. That is why a quantum computer suits that well, and not ordinary work."]
    }
  ],
  kern: [
    ["Een qubit kan voor het meten een mengsel van 0 en 1 zijn.", "Before measuring a qubit can be a mixture of 0 and 1."],
    ["Delen van een mengsel kunnen elkaar versterken of uitdoven, net als golven.", "Parts of a mixture can strengthen or cancel each other, just like waves."],
    ["Een quantumcomputer helpt bij sommige sommen, zoals moleculen uitrekenen, en niet bij gewoon werk.", "A quantum computer helps with some sums, such as working out molecules, and not with ordinary work."]
  ],
  gebouwd: {
    slug: "het-geheugenvakje",
    wat: ["Bij Het geheugenvakje bouwde je een vakje dat één bit bewaart: 0 of 1, nooit iets ertussen. Een qubit is het quantumbroertje van zo’n bit.", "In The memory box you built a box that keeps one bit: 0 or 1, never anything in between. A qubit is the quantum sibling of such a bit."]
  }
});
