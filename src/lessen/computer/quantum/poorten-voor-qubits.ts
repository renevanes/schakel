import { les } from '../../les.ts';

export default les({
  slug: "vak-quantum-poorten-voor-qubits",
  titel: ["Poorten voor qubits", "Gates for qubits"],
  doel: ["Zie hoe quantumpoorten de pijl van een qubit draaien, en maak zelf een stand met de poorten X, Z en H.", "See how quantum gates turn the arrow of a qubit, and make a state yourself with the gates X, Z and H."],
  leer: ["Een quantumpoort draait de pijl van een qubit. X draait hem om, net als NIET. Z draait het teken van het deel bij 1 om. H maakt van een zekere 0 een gelijk mengsel en weer terug. Elke quantumpoort kun je terugdraaien, en een quantumprogramma is een rij van zulke poorten.", "A quantum gate turns the arrow of a qubit. X flips it over, just like NOT. Z flips the sign of the part at 1. H turns a certain 0 into an equal mixture and back again. Every quantum gate can be undone, and a quantum program is a row of such gates."],
  kaarten: [
    {
      kop: ["Draaien in plaats van schakelen", "Turning instead of switching"],
      tekst: ["Een gewone poort, zoals EN (AND), maakt van twee bits één bit. Daarna weet je niet meer wat erin ging: bij een 0 eruit kan het 00, 01 of 10 geweest zijn. Een quantumpoort mag niets weggooien. Hij draait de pijl van een qubit, en elke draai kun je terugdraaien. Vergelijk het met een deeg en een draaischijf: deeg dat gemengd is, krijg je nooit meer uit elkaar, maar een schijf zet je zo weer terug. Daarom gaan er bij een quantumpoort ook altijd evenveel qubits in als eruit.", "An ordinary gate, such as AND, turns two bits into one bit. After that you no longer know what went in: with a 0 out it may have been 00, 01 or 10. A quantum gate must not throw anything away. It turns the arrow of a qubit, and every turn can be turned back. Compare it with dough and a turntable: mixed dough can never be separated again, but a turntable you simply turn back. That is why a quantum gate always has as many qubits going in as coming out."],
      bouwer: ["Zo’n poort heet een quantumpoort. Omdat hij niets weggooit is hij omkeerbaar: na de poort kun je altijd terugrekenen naar wat erin ging. Daarom heeft een quantumpoort evenveel uitgangen als ingangen.", "Such a gate is called a quantum gate. Because it throws nothing away it is reversible: after the gate you can always work back to what went in. That is why a quantum gate has as many outputs as inputs."],
      maker: ["Een poort op één qubit is een tabel van 2 × 2 getallen (een matrix) die de twee hoeveelheden omrekent. Die matrix houdt de kansen samen op 1: hij heet unitair. Een EN-poort maakt van vier standen er twee en kan dus nooit unitair zijn.", "A gate on one qubit is a table of 2 × 2 numbers (a matrix) that converts the two amounts. That matrix keeps the chances adding up to 1: it is called unitary. An AND gate turns four states into two and can therefore never be unitary."]
    },
    {
      kop: ["Omdraaien met X", "Flipping with X"],
      tekst: ["De X-poort is het quantumbroertje van NIET (NOT). Hij verwisselt de hoeveelheden bij 0 en bij 1. Een zekere 0 wordt een zekere 1, en een mengsel met 0,6 en 0,8 wordt een mengsel met 0,8 en 0,6. In de bol draait de pijl een halve slag om een liggende as. Doe je X twee keer, dan staat alles weer zoals het was. Meet je na één keer, dan is de kans op 1 dus niet meer 64 maar 36 procent: de kansen zijn gewoon van plaats gewisseld.", "The X gate is the quantum sibling of NOT. It swaps the amounts at 0 and at 1. A certain 0 becomes a certain 1, and a mixture with 0.6 and 0.8 becomes a mixture with 0.8 and 0.6. In the ball the arrow turns half a round around a horizontal axis. If you do X twice, everything is back as it was. If you measure after one time, the chance of a 1 is no longer 64 but 36 per cent: the chances have simply changed places."],
      bouwer: ["X hoort bij een groepje van drie halve draaien om de drie assen van de bol: X, Y en Z. Ze heten de Pauli-poorten, naar de natuurkundige Wolfgang Pauli.", "X belongs to a little group of three half turns around the three axes of the ball: X, Y and Z. They are called the Pauli gates, after the physicist Wolfgang Pauli."],
      maker: ["Als matrix is X de tabel met 0 en 1 op de rij en 1 en 0 op de rij eronder. Met hoeveelheden a en b uitgeschreven: (a, b) wordt (b, a). Twee keer X geeft dus weer precies wat je had.", "As a matrix X is the table with 0 and 1 in the first row and 1 and 0 in the row below. Written out with amounts a and b: (a, b) becomes (b, a). So two X gates give exactly what you had again."]
    },
    {
      kop: ["Het teken omdraaien met Z", "Flipping the sign with Z"],
      tekst: ["De Z-poort laat de kansen met rust. Hij maakt alleen het deel bij 1 negatief: 0,6 en 0,8 wordt 0,6 en min 0,8. Meet je meteen, dan zie je geen verschil. Toch doet hij ertoe, want bij de volgende poort kunnen een plus en een min elkaar uitdoven. Kwadrateer je min 0,8, dan is dat gewoon weer 0,64. In de bol draait de pijl een halve slag om de staande as: hij blijft even hoog, maar wijst nu de andere kant op.", "The Z gate leaves the chances alone. It only makes the part at 1 negative: 0.6 and 0.8 becomes 0.6 and minus 0.8. If you measure straight away, you see no difference. Still it matters, because at the next gate a plus and a minus can cancel each other out. If you square minus 0.8, it is simply 0.64 again. In the ball the arrow makes a half turn round the upright axis: it stays at the same height, but now points the other way."],
      bouwer: ["Z verandert de fase: in de bol draait de pijl een halve slag om de as van noord naar zuid. Een zekere 0 of zekere 1 blijft daardoor wat hij was.", "Z changes the phase: in the ball the arrow turns half a round around the axis from north to south. A certain 0 or certain 1 therefore stays what it was."],
      maker: ["Er zijn ook kleinere fasedraaiingen: S draait een kwart slag, T een achtste. Met H en T samen kun je elke poort op één qubit zo dicht benaderen als je wilt. Daarom bouwen foutvrije quantumcomputers alles uit een paar vaste poorten.", "There are also smaller phase turns: S turns a quarter round, T an eighth. With H and T together you can approach any gate on one qubit as closely as you like. That is why error-free quantum computers build everything from a few fixed gates."]
    },
    {
      kop: ["De halve draai H", "The half turn H"],
      tekst: ["De H-poort maakt van een zekere 0 een gelijk mengsel waarin beide delen plus zijn. Van een zekere 1 maakt hij een gelijk mengsel waarin het deel bij 1 min is. Doe je H twee keer, dan ben je weer terug. In de bol brengt H de pijl van de pool naar de evenaar en weer terug. Bijna elk quantumprogramma begint met een rij H-poorten, want zo maak je van allemaal nullen het startmengsel. Zet je er een Z tussen, dan kom je juist op 1 uit.", "The H gate turns a certain 0 into an equal mixture in which both parts are plus. From a certain 1 it makes an equal mixture in which the part at 1 is minus. Do H twice, and you are back again. In the ball H brings the arrow from the pole to the equator and back. Almost every quantum program starts with a row of H gates, because that is how you turn all zeros into the starting mixture. Put a Z in between, and you end up at 1 instead."],
      bouwer: ["Dit is de Hadamard-poort. Hij is het begin van bijna elk quantumprogramma, omdat hij van een zekere stand een mengsel van alle standen maakt.", "This is the Hadamard gate. It is the start of nearly every quantum program, because it turns a certain state into a mixture of all states."],
      maker: ["H rekent (a, b) om naar ((a + b) ÷ √2, (a − b) ÷ √2). Zet je H voor en na Z, dan krijg je X: H Z H = X. Met H wissel je dus tussen de as van noord naar zuid en een as op de evenaar.", "H converts (a, b) into ((a + b) ÷ √2, (a − b) ÷ √2). Put H before and after Z, and you get X: H Z H = X. So with H you switch between the axis from north to south and an axis on the equator."]
    },
    {
      kop: ["Een programma als schema", "A program as a diagram"],
      tekst: ["Een quantumprogramma teken je als een schema. Elke qubit is een lijn van links naar rechts. De poorten staan als blokjes op de lijnen, in de volgorde waarin ze gebeuren. Helemaal rechts staat een meter. Zo’n schema kun je via internet naar een echte quantumcomputer sturen. Het lijkt op bladmuziek: je leest van links naar rechts, en wat onder elkaar staat gebeurt tegelijk. Kort is goed, want hoe langer het duurt, hoe meer er onderweg misgaat.", "You draw a quantum program as a diagram. Each qubit is a line from left to right. The gates sit as blocks on the lines, in the order in which they happen. At the far right is a meter. You can send such a diagram over the internet to a real quantum computer. It is like sheet music: you read from left to right, and what is written one above the other happens at the same time. Short is good, because the longer it takes, the more goes wrong along the way."],
      bouwer: ["Zo’n schema heet een quantumcircuit. Het aantal lagen poorten na elkaar heet de diepte. Hoe dieper het circuit, hoe langer de qubits hun mengsel moeten vasthouden.", "Such a diagram is called a quantum circuit. The number of layers of gates one after another is called the depth. The deeper the circuit, the longer the qubits have to hold their mixture."],
      maker: ["Een poort op een supergeleidende qubit duurt tientallen nanoseconden. De qubit houdt zijn mengsel ongeveer honderd microseconden vast. Daar passen dus een paar duizend lagen in, en door fouten bij elke poort in de praktijk veel minder.", "A gate on a superconducting qubit takes tens of nanoseconds. The qubit holds its mixture for about a hundred microseconds. So a few thousand layers fit in that time, and because of errors at every gate far fewer in practice."]
    },
    {
      kop: ["Twee keer H is niets", "Two H gates do nothing"],
      tekst: ["Begin met een zekere 0 en zet er een H-poort op: je krijgt een gelijk mengsel. Meet je nu, dan is het half 0 en half 1. Zet je er in plaats daarvan nóg een H-poort achter, dan is het weer een zekere 0. De twee delen die bij 1 uitkomen, zijn het ene keer plus en het andere keer min, en doven elkaar uit. Zo rekent een quantumcomputer: delen versterken en uitdoven.", "Start with a certain 0 and put an H gate on it: you get an even mixture. If you measure now, it is half 0 and half 1. If instead you put another H gate after it, it is a certain 0 again. The two parts that end up at 1 are once plus and once minus, and cancel each other out. That is how a quantum computer calculates: parts reinforce and cancel."],
      bouwer: ["H maakt van 0 het mengsel 0,71 bij 0 en 0,71 bij 1. Een tweede H stuurt het deel bij 0 naar 0,5 bij 0 en 0,5 bij 1, en het deel bij 1 naar 0,5 bij 0 en min 0,5 bij 1. Tel je op: bij 0 staat 1, bij 1 staat 0. Elke quantumpoort is omkeerbaar, en H is zijn eigen omgekeerde.", "H turns 0 into the mixture 0.71 at 0 and 0.71 at 1. A second H sends the part at 0 to 0.5 at 0 and 0.5 at 1, and the part at 1 to 0.5 at 0 and minus 0.5 at 1. Add them up: at 0 there is 1, at 1 there is 0. Every quantum gate is reversible, and H is its own inverse."],
      maker: ["H = (1/√2)[[1, 1], [1, −1]] en H keer H = I. Toegepast op |0⟩: H|0⟩ = |+⟩ en H|+⟩ = (1/2)(|0⟩ + |1⟩ + |0⟩ − |1⟩) = |0⟩. De amplitudes voor |1⟩ interfereren destructief. Quantumpoorten zijn unitair (U†U = I) en dus omkeerbaar; H, X, Y en Z zijn bovendien hermitisch en hun eigen inverse.", "H = (1/√2)[[1, 1], [1, −1]] and H times H = I. Applied to |0⟩: H|0⟩ = |+⟩ and H|+⟩ = (1/2)(|0⟩ + |1⟩ + |0⟩ − |1⟩) = |0⟩. The amplitudes for |1⟩ interfere destructively. Quantum gates are unitary (U†U = I) and therefore reversible; H, X, Y and Z are also Hermitian and their own inverse."]
    }
  ],
  proef: {
    w: "poortPuzzel",
    kop: ["Maak de stand", "Make the state"],
    tekst: ["De qubit begint als zekere 0. Zet poorten na elkaar tot de hoeveelheden gelijk zijn aan het doel. Let op het teken: een min telt mee.", "The qubit starts as a certain 0. Put gates one after another until the amounts match the target. Watch the sign: a minus counts."],
    opdracht: ["Maak alle drie de doelen.", "Make all three targets."]
  },
  vragen: [
    {
      q: ["Waarom kan een EN-poort geen quantumpoort zijn?", "Why can an AND gate not be a quantum gate?"],
      opts: [
        ["Je kunt uit de uitgang niet terugrekenen wat erin ging", "You cannot work back from the output to what went in"],
        ["Een EN-poort is te langzaam voor een qubit", "An AND gate is too slow for a qubit"],
        ["Een EN-poort heeft geen stroom nodig om te werken", "An AND gate needs no current to work"],
        ["Een EN-poort werkt alleen met lampjes erbij", "An AND gate only works with lights attached"]
      ],
      a: 0,
      why: ["Een quantumpoort moet omkeerbaar zijn. Bij EN kan een 0 uit drie verschillende ingangen komen, dus daar gaat iets verloren.", "A quantum gate must be reversible. With AND a 0 can come from three different inputs, so something gets lost there."]
    },
    {
      q: ["Wat doet de Z-poort met een qubit die zeker 0 is?", "What does the Z gate do to a qubit that is certainly 0?"],
      opts: [
        ["Niets, hij blijft zeker 0", "Nothing, it stays certainly 0"],
        ["Hij wordt een zekere 1", "It becomes a certain 1"],
        ["Hij wordt een gelijk mengsel", "It becomes an equal mixture"],
        ["Hij wordt meteen gemeten", "It is measured straight away"]
      ],
      a: 0,
      why: ["Z maakt alleen het deel bij 1 negatief. Bij een zekere 0 is dat deel nul, en min nul is nog steeds nul.", "Z only makes the part at 1 negative. With a certain 0 that part is zero, and minus zero is still zero."]
    },
    {
      q: ["Je zet H, dan Z, dan H op een zekere 0. Zet de standen in de goede volgorde.", "You apply H, then Z, then H to a certain 0. Put the states in the right order."],
      opts: [
        ["Zeker 0", "Certainly 0"],
        ["Gelijk mengsel, beide delen plus", "Equal mixture, both parts plus"],
        ["Gelijk mengsel, het deel bij 1 min", "Equal mixture, the part at 1 minus"],
        ["Zeker 1", "Certainly 1"]
      ],
      why: ["H maakt een mengsel met twee keer plus. Z maakt het deel bij 1 min. De tweede H laat de delen bij 0 uitdoven, zodat zeker 1 overblijft: H Z H werkt als X.", "H makes a mixture with plus twice. Z makes the part at 1 minus. The second H makes the parts at 0 cancel, so a certain 1 is left: H Z H works like X."],
      kind: "order"
    }
  ],
  kern: [
    ["Een quantumpoort draait de pijl van een qubit en kan altijd teruggedraaid worden.", "A quantum gate turns the arrow of a qubit and can always be turned back."],
    ["X verwisselt 0 en 1, Z maakt het deel bij 1 min, H maakt van een zekere stand een gelijk mengsel.", "X swaps 0 and 1, Z makes the part at 1 minus, H turns a certain state into an equal mixture."],
    ["Een quantumprogramma is een schema van poorten op lijnen, met meters aan het eind.", "A quantum program is a diagram of gates on lines, with meters at the end."]
  ]
});
