import { les } from '../../les.ts';

export default les({
  slug: "vak-quantum-soorten-qubits",
  titel: ["Soorten qubits", "Kinds of qubits"],
  doel: ["Leer vijf manieren kennen om een qubit te maken, met waar elk goed in is en waar het lastig wordt.", "Get to know five ways to make a qubit, with what each is good at and where it gets difficult."],
  leer: ["Een qubit kun je maken van een stroomkringetje, een atoom, een elektron of een lichtdeeltje. Stroomkringetjes zijn snel maar moeten extreem koud. Atomen zijn allemaal precies gelijk maar trager. Elektronen in silicium passen in chipfabrieken. Licht reist ver door glasvezel. Welke soort wint, weet nog niemand.", "You can make a qubit from a small current circuit, an atom, an electron or a particle of light. Current circuits are fast but have to be extremely cold. Atoms are all exactly alike but slower. Electrons in silicon fit in chip factories. Light travels far through fibre. Which kind will win, nobody knows yet."],
  kaarten: [
    {
      kop: ["Stroomkringetjes in de kou", "Current circuits in the cold"],
      tekst: ["De meeste quantumcomputers van nu gebruiken piepkleine kringetjes van metaal op een chip. Afgekoeld tot een honderdste graad boven het absolute nulpunt loopt de stroom erin zonder weerstand. Zo’n kringetje kan maar een paar vaste hoeveelheden energie hebben, en de laagste twee zijn 0 en 1. Ze rekenen snel en je maakt ze in een chipfabriek, maar elk kringetje valt net iets anders uit.", "Most quantum computers today use tiny metal circuits on a chip. Cooled to a hundredth of a degree above absolute zero, the current in them flows without resistance. Such a circuit can only have a few fixed amounts of energy, and the lowest two are 0 and 1. They calculate fast and you make them in a chip factory, but each ring turns out slightly different."],
      bouwer: ["Dit heten supergeleidende qubits. Ze hangen onderin een verdunningskoelkast, een toren van koperen schijven die steeds kouder worden. Google en IBM bouwen zo.", "These are called superconducting qubits. They hang at the bottom of a dilution refrigerator, a tower of copper discs that get colder and colder. Google and IBM build this way."],
      maker: ["Een josephsonjunctie, twee laagjes aluminium met een dun isolerend laagje ertussen, maakt de energietrappen ongelijk. Daardoor kun je alleen tussen de onderste twee schakelen. Besturen gaat met korte pulsen microgolven rond 5 gigahertz; een poort duurt tientallen nanoseconden.", "A Josephson junction, two layers of aluminium with a thin insulating layer between them, makes the energy steps unequal. That way you can switch only between the lowest two. Control is done with short pulses of microwaves around 5 gigahertz; a gate takes tens of nanoseconds."]
    },
    {
      kop: ["Losse atomen in een val", "Single atoms in a trap"],
      tekst: ["Je kunt ook losse atomen gebruiken die een elektron kwijt zijn, zodat ze geladen zijn. Elektrische velden houden ze zwevend in een rij, in een ruimte zonder lucht: een iongval. Lasers zetten ze in 0, 1 of een mengsel. Elk atoom van dezelfde soort is precies gelijk, dus er zijn geen fabricagefouten. Ze houden hun toestand lang vast, soms minuten, alleen gaat elke poort er een stuk trager.", "You can also use single atoms that have lost an electron, so they are charged. Electric fields keep them floating in a row, in a space without air: an ion trap. Lasers set them to 0, 1 or a mixture. Every atom of the same kind is exactly alike, so there are no manufacturing faults. They hold their state for a long time, sometimes minutes, only each gate is a good deal slower."],
      bouwer: ["Deze qubits houden hun mengsel seconden tot minuten vast, veel langer dan stroomkringetjes. Maar hun poorten zijn trager.", "These qubits hold their mixture for seconds to minutes, far longer than current circuits. But their gates are slower."],
      maker: ["De ionen in een rij trillen samen, en via die gedeelde trilling kan elk paar ionen een poort doen, niet alleen buren. De beste poorten tussen twee ionen gaan minder dan één op de duizend keer mis. Een poort duurt wel tientallen tot honderden microseconden.", "The ions in a row vibrate together, and through that shared vibration any pair of ions can do a gate, not just neighbours. The best gates between two ions go wrong less than once in a thousand. A gate does take tens to hundreds of microseconds."]
    },
    {
      kop: ["Atomen in een rooster van licht", "Atoms in a grid of light"],
      tekst: ["Een derde manier gebruikt atomen zonder lading. Strak gerichte laserbundels houden ze elk op een eigen plekje vast, als knikkers in een rooster van licht. Je kunt ze zelfs tijdens het rekenen verschuiven, zodat steeds andere atomen naast elkaar komen. Zo kun je duizenden qubits tegelijk vasthouden. Af en toe ontsnapt er een, en dan moet je zijn plek weer vullen. Ook hier gaat rekenen trager dan met stroomkringetjes.", "A third way uses atoms without charge. Tightly focused laser beams hold each of them in its own little spot, like marbles in a grid of light. You can even move them around during the calculation, so that different atoms keep coming next to each other. That way you can hold thousands of qubits at once. Now and then one escapes, and then you have to fill its place again. Here too calculating is slower than with current rings."],
      bouwer: ["Zo’n laserbundel die een atoom vasthoudt heet een optisch pincet. Om twee atomen een poort te laten doen, duw je een elektron met een laser ver naar buiten, zodat de atomen elkaar voelen.", "Such a laser beam that holds an atom is called optical tweezers. To let two atoms do a gate, you push an electron far outwards with a laser, so that the atoms feel each other."],
      maker: ["Die opgeblazen toestand heet een Rydberg-toestand: het buitenste elektron zit duizenden keren verder van de kern dan normaal. In 2025 hield een groep meer dan 6000 atomen tegelijk vast in zo’n rooster. Het meten en opnieuw laden van atomen is wel traag.", "That puffed-up state is called a Rydberg state: the outer electron sits thousands of times further from the nucleus than normal. In 2025 a group held more than 6000 atoms at once in such a grid. Measuring and reloading atoms is slow, though."]
    },
    {
      kop: ["Elektronen in silicium", "Electrons in silicon"],
      tekst: ["Je kunt ook één enkel elektron opsluiten in een chip van silicium, net als in een gewone processor. Het elektron draait als een tolletje linksom of rechtsom: dat is 0 of 1. Zulke qubits zijn heel klein, dus er passen er miljoenen op een chip. QuTech in Delft werkt hier veel aan. Het lastige is dat elk elektron apart bestuurd moet worden, en dat vraagt heel veel draadjes op een klein plekje.", "You can also lock up one single electron in a chip of silicon, just like in an ordinary processor. The electron spins like a little top to the left or to the right: that is 0 or 1. Such qubits are very small, so millions of them fit on a chip. QuTech in Delft works on this a lot. The hard part is that each electron has to be controlled separately, and that takes a great many wires in a tiny space."],
      bouwer: ["Die draairichting heet de spin, en het hokje waarin het elektron zit heet een quantumdot. Chipfabrieken kunnen silicium al heel precies bewerken, en dat maakt deze qubits interessant om groot te maken.", "That direction of spinning is called the spin, and the little box in which the electron sits is called a quantum dot. Chip factories can already work silicon very precisely, and that makes these qubits interesting to scale up."],
      maker: ["Spinqubits werken al rond 1 kelvin, en een koelkast heeft daar honderden keren meer koelvermogen dan bij een honderdste kelvin. Dan kan de besturingselektronica dichtbij zitten. Gezuiverd silicium-28 helpt, omdat het geen atoomkernen met een eigen spin heeft die het elektron storen.", "Spin qubits already work at around 1 kelvin, and a refrigerator has hundreds of times more cooling power there than at a hundredth of a kelvin. Then the control electronics can sit close by. Purified silicon-28 helps, because it has no atomic nuclei with a spin of their own that disturb the electron."]
    },
    {
      kop: ["Licht als qubit", "Light as a qubit"],
      tekst: ["Een lichtdeeltje kan ook een qubit zijn, bijvoorbeeld via de richting waarin het trilt. Licht heeft weinig last van warmte en reist ver door glasvezel. Daarom is het de beste keuze om qubits tussen plekken te sturen. Rekenen is lastiger, want lichtdeeltjes merken elkaar bijna niet op. Welke soort het wint, weet nog niemand. Misschien worden het er wel twee: één om te rekenen, en licht om te versturen.", "A particle of light can also be a qubit, for example through the direction in which it vibrates. Light is hardly bothered by heat and travels far through fibre. That is why it is the best choice for sending qubits between places. Computing is harder, because particles of light hardly notice each other. Nobody knows yet which kind will win. Perhaps it will be two: one for calculating, and light for sending."],
      bouwer: ["Een lichtdeeltje heet een foton. Een quantumnetwerk stuurt verstrengelde fotonen tussen steden. Daarmee kun je sleutels afspreken waarbij je merkt als iemand meeluistert.", "A particle of light is called a photon. A quantum network sends entangled photons between cities. With them you can agree keys where you notice if someone is listening in."],
      maker: ["Bij het oudste protocol hiervoor, BB84 uit 1984, kiest de zender voor elk foton toevallig een van twee meetrichtingen. Een afluisteraar die verkeerd raadt, verstoort het foton, en dat zie je terug als extra fouten. Welke soort qubit uiteindelijk wint, is nog open; veel bedrijven gaan uit van de jaren dertig voor de eerste echt nuttige machines.", "In the oldest protocol for this, BB84 from 1984, the sender chooses one of two measuring directions at random for each photon. An eavesdropper who guesses wrong disturbs the photon, and that shows up as extra errors. Which kind of qubit will win is still open; many companies expect the first truly useful machines in the 2030s."]
    },
    {
      kop: ["Hoe vergelijk je ze?", "How do you compare them?"],
      tekst: ["Welke soort qubit wint, is nog niet duidelijk. Je vergelijkt ze op een paar dingen. Hoe lang houdt een qubit zijn mengsel vast? Hoe vaak gaat een poort mis? Hoe snel is een poort? En hoeveel qubits kun je samen bouwen? Stroomkringetjes zijn snel maar houden het kort vol. Atomen in een val zijn langzamer, maar houden het veel langer vol en maken minder fouten.", "Which kind of qubit wins is not clear yet. You compare them on a few things. How long does a qubit keep its mixture? How often does a gate go wrong? How fast is a gate? And how many qubits can you build together? Circuits are fast but do not last long. Atoms in a trap are slower, but last much longer and make fewer mistakes."],
      bouwer: ["De belangrijkste maten zijn de levensduur van het mengsel (coherentietijd), de foutkans per poort, de duur van een poort en het aantal qubits. Bij supergeleidende stroomkringetjes duurt een poort tientallen nanoseconden en houdt het mengsel zo’n 100 microseconden. Bij ionen duurt een poort microseconden tot milliseconden, maar het mengsel houdt seconden of langer.", "The main measures are the lifetime of the mixture (coherence time), the error rate per gate, the duration of a gate and the number of qubits. With superconducting circuits a gate takes tens of nanoseconds and the mixture lasts about 100 microseconds. With ions a gate takes microseconds to milliseconds, but the mixture lasts seconds or longer."],
      maker: ["Relevante grootheden: T1 en T2, tweequbitpoortfidelity, poortduur, connectiviteit en schaalbaarheid. Transmons: T2 ~ 100 µs, CZ in 30 tot 60 ns, fidelity ~ 99,5 tot 99,9 procent, alleen naburige koppeling. Gevangen ionen: T2 > 1 s, poorten 10 tot 200 µs, fidelity > 99,9 procent, alles-met-alles-koppeling. Het aantal poorten binnen T2 is een betere maat dan T2 alleen.", "Relevant quantities: T1 and T2, two-qubit gate fidelity, gate duration, connectivity and scalability. Transmons: T2 ~ 100 µs, CZ in 30 to 60 ns, fidelity ~ 99.5 to 99.9 percent, nearest-neighbour coupling only. Trapped ions: T2 > 1 s, gates 10 to 200 µs, fidelity > 99.9 percent, all-to-all coupling. The number of gates within T2 is a better measure than T2 alone."]
    }
  ],
  proef: {
    w: "soortQubit",
    kop: ["Welke soort is het?", "Which kind is it?"],
    tekst: ["Lees bij elke regel hoe de qubit gemaakt is. Kies de soort die erbij hoort.", "Read on each line how the qubit is made. Choose the kind that goes with it."],
    opdracht: ["Koppel alle vijf de beschrijvingen aan de goede soort.", "Match all five descriptions to the right kind."]
  },
  vragen: [
    {
      q: ["Waarom moeten supergeleidende qubits zo koud zijn?", "Why do superconducting qubits have to be so cold?"],
      opts: [
        ["Warmte verstoort het mengsel, en zonder kou is er weerstand", "Heat disturbs the mixture, and without cold there is resistance"],
        ["Anders smelt het dunne laagje aluminium op de chip", "Otherwise the thin layer of aluminium on the chip melts"],
        ["Koude lucht maakt de signalen door de draadjes sneller", "Cold air makes the signals through the wires faster"],
        ["Zodat de chip minder stroom van het net haalt", "So that the chip draws less power from the grid"]
      ],
      a: 0,
      why: ["Het metaal geleidt alleen zonder weerstand als het extreem koud is, en elke beetje warmte werkt als meten.", "The metal only conducts without resistance when it is extremely cold, and every bit of heat acts like measuring."]
    },
    {
      q: ["Wat is een voordeel van qubits van elektronen in silicium?", "What is an advantage of qubits made of electrons in silicon?"],
      opts: [
        ["Chipfabrieken kunnen silicium al heel precies bewerken", "Chip factories can already work silicon very precisely"],
        ["Ze hoeven helemaal niet gekoeld te worden", "They do not need to be cooled at all"],
        ["Ze reizen het best door glasvezel", "They travel best through fibre"],
        ["Elk elektron houdt zijn mengsel jaren vast", "Every electron holds its mixture for years"]
      ],
      a: 0,
      why: ["Spinqubits zijn klein en lijken op gewone chips, zodat bestaande fabrieken ze in grote aantallen zouden kunnen maken.", "Spin qubits are small and resemble ordinary chips, so existing factories could make them in large numbers."]
    },
    {
      q: ["Waarvoor zijn fotonen vooral geschikt?", "What are photons especially suited for?"],
      opts: [
        ["Om qubits over een afstand te sturen, door glasvezel", "Sending qubits over a distance, through fibre"],
        ["Om duizenden qubits stil op één plek te houden", "Holding thousands of qubits still in one place"],
        ["Om poorten tussen twee qubits zo makkelijk mogelijk te maken", "Making gates between two qubits as easy as possible"],
        ["Om een qubit zonder stroom te bewaren in een koelkast", "Storing a qubit without power in a refrigerator"]
      ],
      a: 0,
      why: ["Licht heeft weinig last van de omgeving en reist ver. Maar fotonen merken elkaar nauwelijks op, dus poorten zijn juist lastig.", "Light is hardly bothered by its surroundings and travels far. But photons hardly notice each other, so gates are actually difficult."]
    }
  ],
  kern: [
    ["Supergeleidende qubits zijn snel maar moeten tot bijna het absolute nulpunt gekoeld worden.", "Superconducting qubits are fast but have to be cooled to nearly absolute zero."],
    ["Atomen, als ionen of in een rooster van licht, zijn allemaal gelijk en houden hun mengsel lang vast.", "Atoms, as ions or in a grid of light, are all alike and hold their mixture for a long time."],
    ["Elektronen in silicium passen in chipfabrieken; fotonen brengen qubits over afstand.", "Electrons in silicon fit in chip factories; photons carry qubits over distance."]
  ]
});
