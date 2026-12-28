import { les } from '../../les.ts';

export default les({
  slug: "vak-quantum-fouten-verbeteren",
  titel: ["Fouten verbeteren", "Correcting errors"],
  doel: ["Ontdek hoe je fouten in qubits vindt zonder ze te meten, en waarom een betrouwbare qubit uit honderden gewone bestaat.", "Discover how you find errors in qubits without measuring them, and why one reliable qubit is made of hundreds of ordinary ones."],
  leer: ["Qubits verliezen hun mengsel snel en elke poort maakt soms een fout. Je verdeelt daarom één qubit over meer qubits en vergelijkt steeds paren, zonder de waarden zelf te meten. Uit de vergelijkingen volgt welke qubit omviel. Zo worden honderden gewone qubits samen één betrouwbare.", "Qubits lose their mixture quickly and every gate sometimes makes an error. So you spread one qubit over more qubits and keep comparing pairs, without measuring the values themselves. From the comparisons follows which qubit flipped. That way hundreds of ordinary qubits together become one reliable one."],
  kaarten: [
    {
      kop: ["Qubits zijn lekke emmers", "Qubits are leaky buckets"],
      tekst: ["Een qubit is nooit helemaal alleen. Warmte, trillingen en straling uit de omgeving werken als een klein beetje meten. Daardoor lekt het mengsel langzaam weg, zoals water uit een lekke emmer. Dat heet decoherentie. Ook elke poort is niet perfect: ongeveer één op de honderd tot duizend poorten gaat een beetje mis. Een programma met een miljoen stappen haalt zo het einde nooit zonder hulp.", "A qubit is never completely alone. Heat, vibrations and radiation from the surroundings act like a little bit of measuring. That makes the mixture slowly leak away, like water from a leaky bucket. That is called decoherence. Every gate is not perfect either: about one in a hundred to a thousand gates goes slightly wrong. That way a program with a million steps never reaches the end without help."],
      bouwer: ["Hoe lang een qubit het volhoudt, meet je met twee tijden: hoe snel hij van 1 naar 0 terugvalt (T1) en hoe snel zijn fase zoekraakt (T2).", "How long a qubit lasts is measured with two times: how fast it falls back from 1 to 0 (T1) and how fast its phase gets lost (T2)."],
      maker: ["Supergeleidende qubits halen T1 en T2 van ongeveer honderd microseconden, ionen in een val seconden of langer. Wat telt is de verhouding: hoeveel poorten passen er in die tijd, en hoe groot is de foutkans per poort tussen twee qubits.", "Superconducting qubits reach T1 and T2 of about a hundred microseconds, ions in a trap seconds or longer. What counts is the ratio: how many gates fit in that time, and how big is the error chance per gate between two qubits."]
    },
    {
      kop: ["Drie keer opschrijven", "Writing it down three times"],
      tekst: ["Bij gewone bits is er een simpel trucje: schrijf elke bit drie keer op. Een 0 wordt 000. Valt er één om, bijvoorbeeld 010, dan wint de meerderheid en weet je dat het 0 was. Pas als er twee tegelijk omvallen gaat het mis. Bij een kleine foutkans is dat veel zeldzamer. Je doet het zelf ook: in een rumoerige kamer herhaal je een telefoonnummer. Wel kost het drie keer zoveel plek, en ook de herhaling moet je steeds opnieuw nakijken.", "With ordinary bits there is a simple trick: write each bit down three times. A 0 becomes 000. If one flips, for example 010, the majority wins and you know it was 0. Only if two flip at the same time does it go wrong. With a small error chance that is much rarer. You do it yourself too: in a noisy room you repeat a phone number. It does take three times as much space, though, and you have to keep checking the repeats as well."],
      bouwer: ["Dit heet een herhalingscode. Bij qubits mag je niet kopiëren, maar wel met A stuurt B een 0 tot 000 en een 1 tot 111 uitbreiden. Een mengsel van 0 en 1 wordt zo een mengsel van 000 en 111.", "This is called a repetition code. With qubits you may not copy, but you can use A controls B to extend a 0 to 000 and a 1 to 111. A mixture of 0 and 1 thus becomes a mixture of 000 and 111."],
      maker: ["Valt elke qubit om met kans p, dan gaat het mis als er twee of drie omvallen: 3p²(1 − p) + p³. Bij p = 0,01 is dat ongeveer 0,0003, dertig keer beter. Bij p = 0,6 wordt het juist slechter: de code helpt alleen onder een drempel.", "If each qubit flips with chance p, it goes wrong when two or three flip: 3p²(1 − p) + p³. With p = 0.01 that is about 0.0003, thirty times better. With p = 0.6 it actually gets worse: the code only helps below a threshold."]
    },
    {
      kop: ["Vergelijken zonder te kijken", "Comparing without looking"],
      tekst: ["Bij qubits mag je niet gewoon kijken welke waarde ze hebben: dan meet je het mengsel kapot. Je vraagt daarom alleen: zijn qubit 1 en 2 gelijk? En zijn 2 en 3 gelijk? Die vragen zeggen niets over 0 of 1, alleen over verschil. Uit de twee antwoorden volgt welke qubit omviel, en die draai je terug. Het is als vragen of twee mensen even oud zijn, zonder te vragen hoe oud: je leert iets, maar niet hun leeftijd.", "With qubits you may not simply look at which value they have: then you measure the mixture to pieces. So you only ask: are qubits 1 and 2 equal? And are 2 and 3 equal? Those questions say nothing about 0 or 1, only about difference. From the two answers follows which qubit flipped, and you flip it back. It is like asking whether two people are the same age, without asking how old: you learn something, but not their age."],
      bouwer: ["Zo’n vraag heet een pariteitscontrole. De antwoorden samen heten het syndroom. Anders bij de eerste en gelijk bij de tweede betekent: qubit 1 viel om.", "Such a question is called a parity check. The answers together are called the syndrome. Different at the first and equal at the second means: qubit 1 flipped."],
      maker: ["Voor elke controle gebruik je een hulpqubit. Twee CNOT-poorten zetten het verschil van twee dataqubits op de hulpqubit, en alleen die meet je. Een omvallende fase vang je zo niet; daarvoor controleer je ook paren na een H-poort. De code van Shor uit 1995 doet beide met 9 qubits.", "For each check you use a helper qubit. Two CNOT gates put the difference of two data qubits on the helper qubit, and you measure only that. A flipped phase is not caught this way; for that you also check pairs after an H gate. Shor’s code from 1995 does both with 9 qubits."]
    },
    {
      kop: ["Een raster van qubits", "A grid of qubits"],
      tekst: ["Echte quantumcomputers leggen hun qubits in een raster, als een schaakbord. Op de ene kleur staan de qubits met de gegevens, op de andere de hulpqubits die steeds hun buren vergelijken. Hoe groter het stuk raster, hoe meer fouten tegelijk je kunt opvangen. Samen gedraagt zo’n stuk zich als één betrouwbare qubit. Zo’n raster heet een oppervlaktecode.", "Real quantum computers lay out their qubits in a grid, like a chessboard. On one colour sit the qubits with the data, on the other the helper qubits that keep comparing their neighbours. The bigger the piece of grid, the more errors at once you can catch. Together such a piece behaves like one reliable qubit. Such a grid is called a surface code."],
      bouwer: ["De gewone qubits heten fysieke qubits, de betrouwbare die ze samen vormen een logische qubit. Dat vergelijken heet een syndroommeting: je leert of buren verschillen, niet wat ze zelf zijn. Zo blijft het mengsel heel.", "The ordinary qubits are called physical qubits, the reliable one they form together a logical qubit. That comparing is called a syndrome measurement: you learn whether neighbours differ, not what they are themselves. So the mixture stays intact."],
      maker: ["Een stuk van d bij d dataqubits heeft ongeveer 2d² fysieke qubits. Onder een drempel van ongeveer 1 procent fout per poort deelt elke stap d → d + 2 de foutkans door een vaste factor. Google liet eind 2024 met d = 3, 5 en 7 zien dat de fout telkens ruim halveerde.", "A piece of d by d data qubits has about 2d² physical qubits. Below a threshold of about 1 per cent error per gate each step d → d + 2 divides the error chance by a fixed factor. At the end of 2024 Google showed with d = 3, 5 and 7 that the error more than halved each time."]
    },
    {
      kop: ["Van duizend naar een miljoen", "From a thousand to a million"],
      tekst: ["Een nuttige berekening heeft honderden tot duizenden betrouwbare qubits nodig. Als elke betrouwbare qubit uit honderden tot duizend gewone bestaat, kom je op honderdduizenden tot een miljoen gewone qubits. De grootste machines hebben er nu een paar honderd tot een paar duizend. Daar zit het grote werk van de komende jaren. Het doel is bekend, de weg erheen nog niet.", "A useful calculation needs hundreds to thousands of reliable qubits. If each reliable qubit is made of hundreds to a thousand ordinary ones, you get to hundreds of thousands to a million ordinary qubits. The largest machines now have a few hundred to a few thousand. That is where the big work of the coming years lies. The goal is known, the way there is not yet."],
      bouwer: ["Het extra werk voor foutcorrectie heet de overhead. Ook de besturing groeit mee: elke qubit heeft draden, signalen en koeling nodig, en de foutcontrole moet sneller rekenen dan de fouten ontstaan.", "The extra work for error correction is called the overhead. The control grows along with it: every qubit needs wires, signals and cooling, and the error checking has to compute faster than the errors arise."],
      maker: ["Nieuwere codes met verbindingen over grotere afstand hebben minder qubits nodig. IBM werkt met een code die 12 logische qubits in 288 fysieke qubits stopt, ongeveer tien keer zuiniger dan de oppervlaktecode. Daarvoor moeten qubits ook met verre buren kunnen praten.", "Newer codes with connections over larger distances need fewer qubits. IBM works with a code that puts 12 logical qubits into 288 physical qubits, about ten times more economical than the surface code. For that, qubits must also be able to talk to distant neighbours."]
    },
    {
      kop: ["Reken mee: duizend stappen", "Work it out: a thousand steps"],
      tekst: ["Stel dat elke poort maar één keer op de duizend een foutje maakt. Dat klinkt weinig. Maar een programma met duizend poorten heeft dan bijna zeker ergens een fout: de kans dat alles goed gaat, is maar ongeveer 37 procent. Bij tienduizend poorten is dat vrijwel nul. Nuttige programma’s hebben miljoenen tot miljarden poorten. Zonder fouten verbeteren lukt het dus niet.", "Suppose every gate makes a small error only once in a thousand times. That sounds like little. But a program with a thousand gates then almost certainly has an error somewhere: the chance that everything goes right is only about 37 percent. At ten thousand gates that is practically zero. Useful programs have millions to billions of gates. So without error correction it does not work."],
      bouwer: ["De kans dat één poort goed gaat is 0,999. Voor duizend poorten achter elkaar vermenigvuldig je dat duizend keer: 0,999 tot de macht 1000 is ongeveer 0,37. Voor een programma met een miljard poorten, zoals Shor op een echte sleutel, moet elke poort minder dan één fout op een miljard maken. Echte qubits halen nu ongeveer één op de duizend. Foutverbetering moet die kloof van een miljoen dichten.", "The chance that one gate goes right is 0.999. For a thousand gates in a row you multiply that a thousand times: 0.999 to the power 1000 is about 0.37. For a program with a billion gates, like Shor on a real key, each gate must make fewer than one error in a billion. Real qubits now manage about one in a thousand. Error correction has to close that gap of a million."],
      maker: ["Met foutkans p per poort is de slagingskans van een circuit met G poorten (1 − p)^G ≈ e^(−pG): bij p = 10⁻³ en G = 10³ is dat e^(−1) ≈ 0,37. Voor G = 10⁹ (Shor op RSA-2048) is een logische foutkans rond 10⁻¹² nodig. Met een oppervlaktecode daalt de logische fout ruwweg als (p/p(th))^((d+1)/2), dus moet d rond 25 liggen.", "With error probability p per gate the success probability of a circuit with G gates is (1 − p)^G ≈ e^(−pG): at p = 10⁻³ and G = 10³ that is e^(−1) ≈ 0.37. For G = 10⁹ (Shor on RSA-2048) a logical error rate around 10⁻¹² is needed. With a surface code the logical error falls roughly as (p/p(th))^((d+1)/2), so d must be around 25."]
    }
  ],
  proef: {
    w: "foutZoeker",
    kop: ["Welke qubit viel om?", "Which qubit flipped?"],
    tekst: ["Een 0 staat opgeschreven als drie qubits. Je ziet alleen de twee vergelijkingen: zijn qubit 1 en 2 gelijk, en zijn 2 en 3 gelijk? Kies welke qubit omviel.", "A 0 is written as three qubits. You only see the two comparisons: are qubits 1 and 2 equal, and are 2 and 3 equal? Choose which qubit flipped."],
    opdracht: ["Vind de fout in alle vier de rondes.", "Find the error in all four rounds."]
  },
  vragen: [
    {
      q: ["Waarom vergelijkt een foutcode paren qubits in plaats van ze gewoon te meten?", "Why does an error code compare pairs of qubits instead of simply measuring them?"],
      opts: [
        ["Meten zou het mengsel kapotmaken", "Measuring would destroy the mixture"],
        ["Vergelijken kost minder stroom dan meten", "Comparing costs less power than measuring"],
        ["Meten kan alleen bij gewone bits, nooit bij qubits", "Measuring is only possible with ordinary bits, never with qubits"],
        ["Paren gaan minder vaak kapot dan losse qubits", "Pairs break less often than single qubits"]
      ],
      a: 0,
      why: ["Een vergelijking zegt alleen of twee qubits gelijk zijn, niet of ze 0 of 1 zijn. Daardoor blijft het mengsel heel.", "A comparison only says whether two qubits are equal, not whether they are 0 or 1. That way the mixture stays intact."]
    },
    {
      q: ["Qubit 1 en 2 zijn anders, en qubit 2 en 3 zijn ook anders. Welke viel om?", "Qubits 1 and 2 differ, and qubits 2 and 3 differ too. Which one flipped?"],
      opts: [
        ["Qubit 2, de middelste", "Qubit 2, the middle one"],
        ["Qubit 1, de eerste", "Qubit 1, the first one"],
        ["Qubit 3, de laatste", "Qubit 3, the last one"],
        ["Geen enkele", "None at all"]
      ],
      a: 0,
      why: ["Alleen de middelste zit in allebei de vergelijkingen. Valt hij om, dan zijn beide paren ongelijk.", "Only the middle one is in both comparisons. If it flips, both pairs are unequal."]
    },
    {
      q: ["Wat maakt een qubit minder betrouwbaar?", "What makes a qubit less reliable?"],
      opts: [
        ["Warmte uit de omgeving", "Heat from the surroundings"],
        ["Trillingen en straling", "Vibrations and radiation"],
        ["Lang wachten voordat je meet", "Waiting a long time before you measure"],
        ["Een goede, sterke koeling", "Good, strong cooling"]
      ],
      a: [0, 1, 2],
      why: ["Warmte, trillingen en straling werken als een beetje meten, en hoe langer je wacht, hoe meer het mengsel weglekt. Koeling helpt juist.", "Heat, vibrations and radiation act like a little bit of measuring, and the longer you wait, the more the mixture leaks away. Cooling actually helps."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Qubits verliezen hun mengsel door de omgeving, en poorten maken soms fouten.", "Qubits lose their mixture through the surroundings, and gates sometimes make errors."],
    ["Een foutcode vergelijkt paren zonder de waarden te meten; uit de vergelijkingen volgt de fout.", "An error code compares pairs without measuring the values; the error follows from the comparisons."],
    ["Eén betrouwbare qubit bestaat uit honderden gewone; dat werkt alleen onder een drempel van fouten.", "One reliable qubit is made of hundreds of ordinary ones; that only works below an error threshold."]
  ]
});
