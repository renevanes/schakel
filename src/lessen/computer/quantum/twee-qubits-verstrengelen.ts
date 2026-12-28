import { les } from '../../les.ts';

export default les({
  slug: "vak-quantum-twee-qubits-verstrengelen",
  titel: ["Twee qubits verstrengelen", "Entangling two qubits"],
  doel: ["Maak twee qubits die altijd hetzelfde antwoord geven, en ontdek waarom je daarmee toch geen bericht sneller dan licht stuurt.", "Make two qubits that always give the same answer, and discover why you still cannot send a message faster than light with them."],
  leer: ["Twee qubits hebben vier hoeveelheden, voor 00, 01, 10 en 11. Met de poort A stuurt B maak je een paar dat altijd hetzelfde antwoord geeft, terwijl elk apart puur toeval is. Dat heet verstrengeling. Je kunt er geen bericht mee sturen, maar wel een qubit naar een andere plek overbrengen.", "Two qubits have four amounts, for 00, 01, 10 and 11. With the gate A controls B you make a pair that always gives the same answer, while each on its own is pure chance. That is called entanglement. You cannot send a message with it, but you can move a qubit to another place."],
  kaarten: [
    {
      kop: ["Vier standen tegelijk", "Four states at once"],
      tekst: ["Eén qubit heeft twee hoeveelheden. Twee qubits hebben er vier: voor 00, 01, 10 en 11. Elke qubit erbij verdubbelt het aantal. Bij 300 qubits zijn het meer hoeveelheden dan er atomen in het hele heelal zijn. Zoveel getallen kan geen gewone computer bijhouden. Ter vergelijking: 300 gewone bits zijn nog geen 40 letters tekst. Daarom kun je een grote quantumcomputer niet zomaar nadoen op een gewone, en moet je hem echt bouwen.", "One qubit has two amounts. Two qubits have four: for 00, 01, 10 and 11. Every extra qubit doubles the number. With 300 qubits there are more amounts than there are atoms in the whole universe. No ordinary computer can keep track of that many numbers. By comparison: 300 ordinary bits are fewer than 40 letters of text. That is why you cannot simply imitate a large quantum computer on an ordinary one, and really have to build it."],
      bouwer: ["Bij n qubits zijn er 2ⁿ hoeveelheden. 2 tot de macht 300 is ongeveer een 1 met 90 nullen; het heelal heeft naar schatting een 1 met 80 nullen aan atomen.", "With n qubits there are 2ⁿ amounts. 2 to the power 300 is about a 1 with 90 zeros; the universe has an estimated 1 with 80 zeros of atoms."],
      maker: ["Het aantal qubits zegt niet alles. Elke qubit en elke poort maakt kleine fouten, en die stapelen zich op. Honderd nauwkeurige qubits kunnen daarom meer dan duizend slordige. Bouwers noemen daarom ook hoe lang een qubit zijn toestand vasthoudt en hoe vaak een poort misgaat.", "The number of qubits does not say everything. Every qubit and every gate makes small errors, and they add up. A hundred accurate qubits can therefore do more than a thousand sloppy ones. That is why builders also state how long a qubit holds its state and how often a gate goes wrong."]
    },
    {
      kop: ["A stuurt B", "A controls B"],
      tekst: ["Voor twee qubits is er een poort die de een de ander laat sturen: A stuurt B, ook wel CNOT. Is qubit A 1, dan draait qubit B om. Is A 0, dan blijft B zoals hij was. Met zekere bits is dat gewoon een NIET (NOT) met een voorwaarde. Is A een mengsel, dan gebeurt er iets bijzonders. B draait dan namelijk een beetje wel en een beetje niet om, en hangt vanaf dat moment aan A vast.", "For two qubits there is a gate that lets one control the other: A controls B, also called CNOT. If qubit A is 1, qubit B flips. If A is 0, B stays as it was. With certain bits that is just a NOT with a condition. If A is a mixture, something special happens. B is then partly flipped and partly not, and from that moment on it is tied to A."],
      bouwer: ["CNOT komt van controlled NOT: een gestuurde NIET. A heet de stuurqubit, B de doelqubit. Pas je CNOT twee keer achter elkaar toe, dan is alles weer zoals het was. Een NIET (NOT) twee keer doen heeft ook geen gevolg.", "CNOT is short for controlled NOT. A is called the control qubit, B the target qubit. If you apply CNOT twice in a row, everything is back as it was. Doing a NOT twice has no effect either."],
      maker: ["CNOT verwisselt de hoeveelheden bij 10 en 11 en laat 00 en 01 met rust. Met CNOT en poorten op één qubit kun je elke berekening op elk aantal qubits maken. Zo’n groepje poorten heet universeel.", "CNOT swaps the amounts at 10 and 11 and leaves 00 and 01 alone. With CNOT and gates on one qubit you can build any calculation on any number of qubits. Such a group of gates is called universal."]
    },
    {
      kop: ["Een verstrengeld paar", "An entangled pair"],
      tekst: ["Zet eerst H op A: A wordt een gelijk mengsel, B blijft 0. Laat dan A B sturen. Het deel waarin A 1 is, draait B om. Je houdt over: half 00 en half 11. Meet je A, dan is het toeval. Maar B geeft daarna altijd hetzelfde antwoord als A. Dat heet verstrengeling. Je kunt de twee dan niet meer los beschrijven: er is geen antwoord op de vraag hoe B er in zijn eentje bij staat. Alleen over het paar samen valt nog iets te zeggen.", "First apply H to A: A becomes an equal mixture, B stays 0. Then let A control B. The part in which A is 1 flips B. You are left with: half 00 and half 11. If you measure A, it is chance. But B then always gives the same answer as A. That is called entanglement. You can then no longer describe the two separately: there is no answer to the question of what B is like on its own. Only about the pair together can anything be said."],
      bouwer: ["Dit paar heet een Bell-toestand. De qubits hebben samen een vaste samenhang, maar geen van beide heeft zelf een vast antwoord.", "This pair is called a Bell state. The qubits together have a fixed link, but neither of them has a fixed answer of its own."],
      maker: ["Hoeveelheden 0,71 bij 00 en 0,71 bij 11 kun je niet schrijven als een stand van A keer een stand van B. Probeer het: dan zou er ook iets bij 01 of 10 moeten staan. Juist dat je het niet kunt splitsen, maakt het verstrengeld.", "Amounts of 0.71 at 00 and 0.71 at 11 cannot be written as a state of A times a state of B. Try it: then there would have to be something at 01 or 10 too. Precisely because you cannot split it, it is entangled."]
    },
    {
      kop: ["Geen bericht sneller dan licht", "No message faster than light"],
      tekst: ["Breng de twee qubits ver uit elkaar en meet ze allebei: ze geven hetzelfde antwoord. Toch kun je zo geen bericht sturen. Wie A meet, ziet alleen toeval, en wie B meet ook. Pas als je de uitkomsten op een gewone manier naast elkaar legt, zie je dat ze gelijk zijn. Een paar handschoenen lijkt erop: vind je de linker, dan weet je dat de rechter elders ligt. Toch is het bij qubits vreemder, want proeven laten zien dat het antwoord niet vooraf al vastlag.", "Take the two qubits far apart and measure them both: they give the same answer. Still you cannot send a message this way. Whoever measures A sees only chance, and so does whoever measures B. Only when you put the results side by side in an ordinary way do you see that they match. A pair of gloves is a bit like it: if you find the left one, you know the right one is elsewhere. Yet with qubits it is stranger, because tests show that the answer was not fixed beforehand."],
      bouwer: ["Dit heet de geen-signaal-regel. Verstrengeling geeft samenhang, geen verbinding om informatie over te sturen.", "This is called the no-signalling rule. Entanglement gives a link, not a connection to send information over."],
      maker: ["Zou het antwoord al vooraf vastliggen, als twee briefjes in een envelop? Proeven met de Bell-ongelijkheid zeggen nee. In 2015 deed een groep in Delft die proef met qubits 1,3 kilometer uit elkaar, zonder achterdeurtjes. In 2022 ging de Nobelprijs voor natuurkunde naar zulke proeven.", "Could the answer be fixed in advance, like two notes in an envelope? Tests with the Bell inequality say no. In 2015 a group in Delft did that test with qubits 1.3 kilometres apart, without loopholes. In 2022 the Nobel Prize in physics went to such experiments."]
    },
    {
      kop: ["Een qubit overbrengen", "Moving a qubit"],
      tekst: ["Een qubit kun je niet kopiëren, maar wel verhuizen (quantumteleportatie). Twee plekken delen eerst een verstrengeld paar. Op de eerste plek meet je de qubit die weg moet samen met je helft van het paar. Die uitkomst stuur je als twee gewone bits. Op de tweede plek draai je je helft daarmee bij, en dan is hij de oude qubit. Het origineel is daarna weg.", "You cannot copy a qubit, but you can move it (quantum teleportation). Two places first share an entangled pair. At the first place you measure the qubit that has to go together with your half of the pair. You send that result as two ordinary bits. At the second place you adjust your half with them, and then it is the old qubit. The original is then gone."],
      bouwer: ["Het origineel valt bij het meten uit elkaar, dus er is nooit een kopie. En zonder de twee gewone bits heb je aan de andere kant niets.", "The original falls apart when measured, so there is never a copy. And without the two ordinary bits you have nothing at the other end."],
      maker: ["De meting op de eerste plek heeft vier uitkomsten. Op de tweede plek zet je daarom niets, X, Z of X en Z op je qubit. QuTech in Delft teleporteerde in 2022 een qubit tussen twee knooppunten die niet direct met elkaar verbonden waren: een stap naar een quantuminternet.", "The measurement at the first place has four outcomes. So at the second place you apply nothing, X, Z or X and Z to your qubit. In 2022 QuTech in Delft teleported a qubit between two nodes that were not directly connected to each other: a step towards a quantum internet."]
    },
    {
      kop: ["Reken mee: vijftig qubits nadoen", "Work it out: imitating fifty qubits"],
      tekst: ["Elke qubit erbij verdubbelt het aantal hoeveelheden. Bij tien qubits zijn het er 1024. Bij twintig ruim een miljoen. Bij vijftig zijn het ruim een miljard maal een miljoen. Wil een gewone computer vijftig qubits nadoen, dan moet hij al die getallen bewaren. Dat vraagt meer geheugen dan in de grootste computers past. Daarom is een quantumcomputer met veel qubits niet gewoon na te doen.", "Every extra qubit doubles the number of amounts. With ten qubits there are 1024. With twenty over a million. With fifty there are over a billion times a million. If an ordinary computer wants to imitate fifty qubits, it has to store all those numbers. That needs more memory than fits in the biggest computers. That is why a quantum computer with many qubits cannot simply be imitated."],
      bouwer: ["n qubits hebben 2 tot de macht n hoeveelheden. Elke hoeveelheid is een getal met een gewoon en een tweede deel, samen 16 bytes. Bij 30 qubits is dat 16 gigabyte: past op een laptop. Bij 40 qubits 16 terabyte, bij 50 qubits ongeveer 18 petabyte. Elke qubit erbij verdubbelt het geheugen. Rond de vijftig qubits houdt de grootste supercomputer op.", "n qubits have 2 to the power n amounts. Each amount is a number with an ordinary and a second part, together 16 bytes. At 30 qubits that is 16 gigabytes: fits on a laptop. At 40 qubits 16 terabytes, at 50 qubits about 18 petabytes. Every extra qubit doubles the memory. Around fifty qubits the biggest supercomputer gives up."],
      maker: ["Een toestandsvector van n qubits heeft 2^n complexe amplitudes; bij complex128 is dat 2^(n+4) bytes: 2³⁴ B = 16 GiB voor n = 30, 2⁵⁴ B ≈ 18 PB voor n = 50. Tensornetwerkmethoden simuleren laag-verstrengelde circuits veel goedkoper, wat claims van quantumvoordeel meermaals heeft ingehaald. Het geheugen groeit exponentieel, de simulatietijd ook.", "A state vector of n qubits has 2^n complex amplitudes; at complex128 that is 2^(n+4) bytes: 2³⁴ B = 16 GiB for n = 30, 2⁵⁴ B ≈ 18 PB for n = 50. Tensor network methods simulate weakly entangled circuits much more cheaply, which has caught up with claims of quantum advantage several times. Memory grows exponentially, and so does simulation time."]
    }
  ],
  proef: {
    w: "verstrengel",
    kop: ["Maak een verstrengeld paar", "Make an entangled pair"],
    tekst: ["Je hebt twee qubits, A en B, allebei zeker 0. De balkjes tonen de vier hoeveelheden. Maak een stand waarin alleen 00 en 11 overblijven, en meet dan.", "You have two qubits, A and B, both certainly 0. The bars show the four amounts. Make a state in which only 00 and 11 are left, and then measure."],
    opdracht: ["Verstrengel de twee qubits en meet het paar.", "Entangle the two qubits and measure the pair."]
  },
  vragen: [
    {
      q: ["Hoeveel hoeveelheden heb je nodig om drie qubits te beschrijven?", "How many amounts do you need to describe three qubits?"],
      opts: [
        ["8", "8"],
        ["6", "6"],
        ["3", "3"],
        ["9", "9"]
      ],
      a: 0,
      why: ["Elke qubit erbij verdubbelt het aantal: 2 × 2 × 2 = 8, voor 000 tot en met 111.", "Every extra qubit doubles the number: 2 × 2 × 2 = 8, for 000 up to 111."]
    },
    {
      q: ["Je zet H op A en laat A dan B sturen. Je meet A en krijgt 1. Wat geeft B?", "You apply H to A and then let A control B. You measure A and get 1. What does B give?"],
      opts: [
        ["Zeker 1", "Certainly 1"],
        ["Zeker 0", "Certainly 0"],
        ["Half kans op 0, half op 1", "Half a chance of 0, half of 1"],
        ["Niets, B is weg", "Nothing, B is gone"]
      ],
      a: 0,
      why: ["Er bleven alleen 00 en 11 over. Is A 1, dan is het 11 geworden, dus B is ook 1.", "Only 00 and 11 were left. If A is 1, it has become 11, so B is 1 as well."]
    },
    {
      q: ["Waarom kun je met een verstrengeld paar geen bericht sneller dan licht sturen?", "Why can you not send a message faster than light with an entangled pair?"],
      opts: [
        ["Elke kant ziet alleen toeval, de samenhang zie je pas bij vergelijken", "Each side sees only chance, you only see the link when comparing"],
        ["Het paar valt uit elkaar zodra je het meer dan een meter verplaatst", "The pair falls apart as soon as you move it more than a metre"],
        ["Licht is altijd sneller dan een qubit die je meet", "Light is always faster than a qubit you measure"],
        ["Je mag een verstrengeld paar maar één keer per dag meten", "You may measure an entangled pair only once a day"]
      ],
      a: 0,
      why: ["Wie meet, kan niet kiezen wat eruit komt. Pas als je de uitkomsten op een gewone manier uitwisselt, zie je dat ze gelijk zijn.", "Whoever measures cannot choose what comes out. Only when you exchange the results in an ordinary way do you see that they match."]
    }
  ],
  kern: [
    ["Twee qubits hebben vier hoeveelheden; elke qubit erbij verdubbelt het aantal.", "Two qubits have four amounts; every extra qubit doubles the number."],
    ["H op A en dan A stuurt B geeft een verstrengeld paar: half 00, half 11.", "H on A and then A controls B gives an entangled pair: half 00, half 11."],
    ["Verstrengeling geeft samenhang, geen bericht; met twee gewone bits erbij kun je wel een qubit verhuizen.", "Entanglement gives a link, not a message; with two ordinary bits added you can move a qubit."]
  ]
});
