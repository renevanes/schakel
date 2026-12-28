import { les } from '../../les.ts';

export default les({
  slug: "vak-quantum-zoeken-door-versterken",
  titel: ["Zoeken door versterken", "Searching by amplifying"],
  doel: ["Zie hoe een quantumcomputer het goede vakje laat groeien door te markeren en te spiegelen, en reken uit hoeveel rondes dat kost.", "See how a quantum computer makes the right box grow by marking and mirroring, and work out how many rounds that takes."],
  leer: ["Zoek je één vakje tussen een miljoen, dan probeert een gewone computer er gemiddeld een half miljoen. Een quantumcomputer zet alle vakjes in een mengsel, geeft het goede vakje een min en spiegelt alles om het gemiddelde. Dat herhaal je ongeveer 800 keer, en dan is het goede vakje bijna zeker.", "If you look for one box among a million, an ordinary computer tries half a million on average. A quantum computer puts all boxes in a mixture, gives the right box a minus and mirrors everything around the average. You repeat that about 800 times, and then the right box is almost certain."],
  kaarten: [
    {
      kop: ["Zoeken zonder register", "Searching without an index"],
      tekst: ["Stel: je hebt een miljoen vakjes zonder volgorde, en in één ervan zit wat je zoekt. Een gewone computer moet ze een voor een openen, gemiddeld een half miljoen keer. Een quantumcomputer kan het in ongeveer 800 rondes. Niet omdat hij alle vakjes tegelijk opent, maar omdat hij het goede vakje steeds groter maakt. De winst is de wortel: hoe groter de zoektocht, hoe groter het verschil. Dit plan heet het algoritme van Grover.", "Say you have a million boxes in no order, and one of them holds what you are looking for. An ordinary computer has to open them one by one, half a million times on average. A quantum computer can do it in about 800 rounds. Not because it opens all the boxes at once, but because it keeps making the right box bigger. The gain is the square root: the bigger the search, the bigger the difference. This plan is called Grover’s algorithm."],
      bouwer: ["Dit heet het algoritme van Grover, naar Lov Grover die het in 1996 bedacht. Het aantal rondes groeit met de wortel uit het aantal vakjes.", "This is called Grover’s algorithm, after Lov Grover who thought of it in 1996. The number of rounds grows with the square root of the number of boxes."],
      maker: ["Precies is het ongeveer π ÷ 4 × √N rondes. Bij een miljoen vakjes is √N = 1000, dus ongeveer 785 rondes. Dat is een kwadratische versnelling: flink, maar veel minder dan de exponentiële versnelling van Shor.", "Precisely it is about π ÷ 4 × √N rounds. With a million boxes, √N = 1000, so about 785 rounds. That is a quadratic speed-up: considerable, but far less than the exponential speed-up of Shor."]
    },
    {
      kop: ["Markeren", "Marking"],
      tekst: ["Eerst maak je met H-poorten een gelijk mengsel van alle vakjes: elk heeft dezelfde kleine hoeveelheid. Dan komt een stukje schakeling, het orakel, dat het goede vakje herkent en zijn hoeveelheid negatief maakt. De kansen veranderen daar niet van. Meet je nu, dan heb je nog niets gewonnen. Het orakel hoeft het antwoord niet te kennen; het hoeft alleen te kunnen zeggen of iets klopt, zoals een slot dat bij een sleutel past.", "First you use H gates to make an equal mixture of all boxes: each has the same small amount. Then comes a piece of circuit, the oracle, that recognises the right box and makes its amount negative. The chances do not change because of that. If you measure now, you have gained nothing yet. The oracle does not have to know the answer; it only has to be able to say whether something is right, like a lock that fits a key."],
      bouwer: ["Het orakel weet niet waar het antwoord zit, het kan alleen controleren of een vakje het goede is, zoals je een wachtwoord kunt controleren zonder het te kennen.", "The oracle does not know where the answer is, it can only check whether a box is the right one, the way you can check a password without knowing it."],
      maker: ["Het orakel rekent f(x) uit op een hulpqubit die in de stand H van 1 staat. Is f(x) = 1, dan draait de hulpqubit om, en omdat zijn deel bij 1 min is, komt die min terecht bij vakje x. Dit heet terugslag van de fase (phase kickback).", "The oracle computes f(x) on a helper qubit that is in the state H of 1. If f(x) = 1, the helper qubit flips, and because its part at 1 is minus, that minus ends up at box x. This is called phase kickback."]
    },
    {
      kop: ["Spiegelen om het gemiddelde", "Mirroring around the average"],
      tekst: ["Nu spiegel je alle hoeveelheden om hun gemiddelde. Wat onder het gemiddelde zit, komt er net zo ver boven. Het gemarkeerde vakje zat ver onder het gemiddelde, want het was negatief. Na het spiegelen staat het ver boven de rest. Bij 8 vakjes gaat de kans op het goede vakje in één ronde van 13 naar 78 procent. De andere zeven worden daar kleiner van, want samen blijft het honderd procent.", "Now you mirror all amounts around their average. Whatever is below the average ends up just as far above it. The marked box was far below the average, because it was negative. After mirroring it stands far above the rest. With 8 boxes the chance of the right box goes from 13 to 78 per cent in one round. The other seven get smaller, because together it stays a hundred per cent."],
      bouwer: ["Het spiegelen heet de diffusiestap. Het markeren en spiegelen samen vormen één ronde van Grover. Stop op tijd: na twee rondes is de kans het hoogst, bijna 95 procent, en bij een derde ronde zakt ze weer.", "The mirroring is called the diffusion step. Marking and mirroring together make one round of Grover. Stop in time: after two rounds the chance is highest, almost 95 percent, and with a third round it drops again."],
      maker: ["Bij 8 vakjes begint elk op 0,354. Na markeren is het gemiddelde (7 × 0,354 − 0,354) ÷ 8 = 0,265. Het goede vakje wordt 2 × 0,265 + 0,354 = 0,884, de andere 2 × 0,265 − 0,354 = 0,177. Kans: 0,884² = 0,78. Na een tweede ronde is het 94,5 procent.", "With 8 boxes each starts at 0.354. After marking the average is (7 × 0.354 − 0.354) ÷ 8 = 0.265. The right box becomes 2 × 0.265 + 0.354 = 0.884, the others 2 × 0.265 − 0.354 = 0.177. Chance: 0.884² = 0.78. After a second round it is 94.5 per cent."]
    },
    {
      kop: ["Niet te vaak", "Not too often"],
      tekst: ["Je zou denken: hoe meer rondes, hoe beter. Maar het werkt als een draai. Bij 8 vakjes is na twee rondes de kans 94,5 procent. Doe je een derde ronde, dan schiet je voorbij en zakt de kans naar 33 procent. Je moet dus vooraf uitrekenen hoeveel rondes je doet. Vergelijk het met een schommel: duw je steeds op het goede moment, dan ga je hoger, maar te lang doorduwen werkt je tegen. Bij een miljoen vakjes is dat goede moment na ongeveer 785 rondes.", "You would think: the more rounds, the better. But it works like a turn. With 8 boxes the chance after two rounds is 94.5 per cent. Do a third round, and you overshoot and the chance drops to 33 per cent. So you have to work out in advance how many rounds you do. Compare it with a swing: push at the right moment each time and you go higher, but pushing on too long works against you. With a million boxes that right moment comes after about 785 rounds."],
      bouwer: ["Daarom moet je ongeveer weten hoeveel goede vakjes er zijn. Weet je dat niet, dan zijn er slimme varianten die het aantal eerst schatten.", "That is why you need to know roughly how many right boxes there are. If you do not know that, there are clever variants that estimate the number first."],
      maker: ["Teken twee assen: het goede vakje en de rest. De toestand is een pijl daartussen, met hoek θ vanaf de rest, waarbij sin θ = 1 ÷ √N. Elke ronde draait de pijl 2θ verder. Na ongeveer π ÷ (4θ) rondes wijst hij naar het goede vakje; daarna draait hij er weer van weg.", "Draw two axes: the right box and the rest. The state is an arrow between them, at angle θ from the rest, where sin θ = 1 ÷ √N. Each round turns the arrow 2θ further. After about π ÷ (4θ) rounds it points at the right box; after that it turns away again."]
    },
    {
      kop: ["Waar het helpt", "Where it helps"],
      tekst: ["Grover helpt bij elk probleem waarbij je een antwoord makkelijk kunt controleren, maar alleen door proberen kunt vinden. Zoals de sleutel van een geheimschrift raden. Toch is de winst kleiner dan het lijkt. Een quantumcomputer is per ronde veel trager dan een gewone, en de wortel helpt pas bij enorm grote zoektochten. Een langere sleutel is dan al genoeg om weer veilig te zijn.", "Grover helps with every problem where you can easily check an answer, but can only find it by trying. Like guessing the key of a cipher. Still the gain is smaller than it seems. A quantum computer is much slower per round than an ordinary one, and the square root only helps with enormously large searches. A longer key is then already enough to be safe again."],
      bouwer: ["Grover helpt bij puzzels waarbij nakijken makkelijk is en vinden moeilijk, zoals een sudoku of de kortste route langs veel plaatsen. Hij maakt het zoeken sneller, maar niet makkelijk. Een puzzel die een gewone computer miljarden jaren kost, blijft ook met Grover veel te lang duren.", "Grover helps with puzzles where checking is easy and finding is hard, like a sudoku or the shortest route past many places. It makes the search faster, but not easy. A puzzle that costs an ordinary computer billions of years still takes far too long with Grover."],
      maker: ["Grover laat zich slecht verdelen. Met k quantumcomputers naast elkaar ga je maar √k keer zo snel, niet k keer. En de rondes moeten na elkaar, zonder dat de qubits hun mengsel verliezen. Voor 2⁶⁴ rondes is dat met foutcorrectie nog vele jaren rekenen.", "Grover splits poorly. With k quantum computers side by side you only go √k times as fast, not k times. And the rounds have to come one after another, without the qubits losing their mixture. For 2⁶⁴ rounds that is still many years of computing even with error correction."]
    },
    {
      kop: ["Sleutels twee keer zo lang", "Keys twice as long"],
      tekst: ["Voor het raden van een geheime sleutel betekent Grover: in plaats van alle sleutels proberen, heb je maar ongeveer de wortel ervan nodig. Een sleutel van 128 bits voelt dan als een sleutel van 64 bits. De oplossing is simpel: maak de sleutels twee keer zo lang. Een sleutel van 256 bits blijft dan net zo veilig als 128 bits nu. Veel diensten gebruiken al zulke lange sleutels.", "For guessing a secret key Grover means: instead of trying all keys, you only need about the square root of them. A 128-bit key then feels like a 64-bit key. The solution is simple: make the keys twice as long. A 256-bit key then stays just as safe as 128 bits now. Many services already use such long keys."],
      bouwer: ["Bij een sleutel van n bits zijn er 2 tot de macht n mogelijkheden. Gewoon zoeken kost gemiddeld de helft daarvan, Grover ongeveer de wortel: 2 tot de macht de helft van n. Voor 128 bits is dat 2 tot de macht 64 rondes, nog steeds heel veel, maar minder dan gehoopt. Met AES-256 blijft er na Grover 2 tot de macht 128 over: ruim genoeg.", "With an n-bit key there are 2 to the power n possibilities. Ordinary searching costs half of that on average, Grover about the square root: 2 to the power half of n. For 128 bits that is 2 to the power 64 rounds, still a great many, but fewer than hoped. With AES-256, 2 to the power 128 remains after Grover: plenty."],
      maker: ["Grover vindt een sleutel in circa (π/4)·2^(n/2) oracle-aanroepen; elke aanroep is een volledige AES-schakeling met duizenden logische qubits en grote diepte. NIST beschouwt AES-128 daarom als voorlopig voldoende en AES-256 als ruim; symmetrische crypto wordt door quantum veel minder geraakt dan RSA.", "Grover finds a key in about (π/4)·2^(n/2) oracle calls; each call is a full AES circuit with thousands of logical qubits and great depth. NIST therefore considers AES-128 adequate for now and AES-256 ample; symmetric crypto is hit much less by quantum than RSA."]
    }
  ],
  proef: {
    w: "grover",
    kop: ["Laat het goede vakje groeien", "Make the right box grow"],
    tekst: ["Er zijn 8 vakjes in een gelijk mengsel. Eén ervan is het goede, maar je weet niet welk. Markeer en spiegel, en kijk hoe de balkjes veranderen. Op een echte quantumcomputer zie je deze balkjes niet; je ziet alleen wat je meet.", "There are 8 boxes in an equal mixture. One of them is the right one, but you do not know which. Mark and mirror, and watch how the bars change. On a real quantum computer you do not see these bars; you only see what you measure."],
    opdracht: ["Maak de kans op het goede vakje groter dan 90 procent.", "Make the chance of the right box bigger than 90 per cent."]
  },
  vragen: [
    {
      q: ["Ongeveer hoeveel rondes heeft Grover nodig om één vakje tussen een miljoen te vinden?", "About how many rounds does Grover need to find one box among a million?"],
      opts: [
        ["Ongeveer 800", "About 800"],
        ["Ongeveer een half miljoen", "About half a million"],
        ["Precies 1", "Exactly 1"],
        ["Ongeveer 20", "About 20"]
      ],
      a: 0,
      why: ["Het aantal rondes is ongeveer π ÷ 4 keer de wortel uit een miljoen: 0,785 × 1000, dus zo’n 800.", "The number of rounds is about π ÷ 4 times the square root of a million: 0.785 × 1000, so some 800."]
    },
    {
      q: ["Wat doet het markeren met het goede vakje?", "What does marking do to the right box?"],
      opts: [
        ["Het maakt zijn hoeveelheid negatief, de kans blijft gelijk", "It makes its amount negative, the chance stays the same"],
        ["Het meet het vakje en zegt meteen waar het zit", "It measures the box and says straight away where it is"],
        ["Het maakt de kans op dat vakje meteen 100 procent", "It makes the chance of that box 100 per cent straight away"],
        ["Het haalt alle andere vakjes uit het mengsel", "It removes all the other boxes from the mixture"]
      ],
      a: 0,
      why: ["Een min verandert het kwadraat niet. Pas het spiegelen maakt van die min een grotere kans.", "A minus does not change the square. Only the mirroring turns that minus into a bigger chance."]
    },
    {
      q: ["Wat gebeurt er als je bij 8 vakjes een derde ronde doet?", "What happens if you do a third round with 8 boxes?"],
      opts: [
        ["De kans op het goede vakje zakt weer", "The chance of the right box drops again"],
        ["De kans wordt precies 100 procent", "The chance becomes exactly 100 per cent"],
        ["Er gebeurt niets meer, de kans blijft zo", "Nothing happens any more, the chance stays"],
        ["Alle vakjes krijgen dezelfde kans", "All boxes get the same chance"]
      ],
      a: 0,
      why: ["Elke ronde draait de toestand een stukje verder. Na twee rondes wijst hij bijna naar het goede vakje; de derde draait er voorbij, naar 33 procent.", "Each round turns the state a little further. After two rounds it points almost at the right box; the third turns past it, to 33 per cent."]
    }
  ],
  kern: [
    ["Grover vindt één vakje tussen N in ongeveer π ÷ 4 × √N rondes in plaats van N ÷ 2 pogingen.", "Grover finds one box among N in about π ÷ 4 × √N rounds instead of N ÷ 2 tries."],
    ["Elke ronde markeert het goede vakje met een min en spiegelt alles om het gemiddelde.", "Each round marks the right box with a minus and mirrors everything around the average."],
    ["Te veel rondes laat de kans weer zakken; de winst is kwadratisch, niet onbeperkt.", "Too many rounds make the chance drop again; the gain is quadratic, not unlimited."]
  ]
});
