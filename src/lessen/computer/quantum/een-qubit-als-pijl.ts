import { les } from '../../les.ts';

export default les({
  slug: "vak-quantum-een-qubit-als-pijl",
  titel: ["Een qubit als pijl", "A qubit as an arrow"],
  doel: ["Reken uit hoe groot de kans op 0 of 1 is, en zie een qubit als een pijl in een bol.", "Work out how big the chance of 0 or 1 is, and see a qubit as an arrow in a ball."],
  leer: ["Een qubit is een quantumbit. Hij heeft twee hoeveelheden, één voor 0 en één voor 1. De kans dat je iets meet is de hoeveelheid in het kwadraat. Je kunt een qubit tekenen als een pijl in een bol: bovenaan is 0, onderaan is 1, en meten laat de pijl naar een van de twee springen.", "A qubit is a quantum bit. It has two amounts, one for 0 and one for 1. The chance of measuring something is the amount squared. You can draw a qubit as an arrow in a ball: at the top is 0, at the bottom is 1, and measuring makes the arrow jump to one of the two."],
  kaarten: [
    {
      kop: ["Twee hoeveelheden", "Two amounts"],
      tekst: ["Een gewone bit is 0 of 1. Een qubit, een quantumbit, beschrijf je met twee getallen, twee hoeveelheden (amplitudes): één bij 0 en één bij 1. Meet je hem, dan krijg je toch 0 of 1. De kans daarop is de hoeveelheid in het kwadraat. Bij 0,6 en 0,8 is de kans op 0 dus 36 procent en op 1 64 procent. Samen is dat altijd honderd procent, want er komt altijd iets uit. Een hoeveelheid zelf kun je nooit aflezen, alleen de kans.", "An ordinary bit is 0 or 1. A qubit, a quantum bit, is described with two numbers, two amounts (amplitudes): one at 0 and one at 1. When you measure it, you still get 0 or 1. The chance of each is the amount squared. With 0.6 and 0.8 the chance of 0 is therefore 36 per cent and of 1 64 per cent. Together that is always a hundred per cent, because something always comes out. You can never read an amount itself, only the chance."],
      bouwer: ["De kansen samen moeten altijd precies 1 zijn: 0,36 plus 0,64 is 1. Een qubit met amplitudes 1 en 0 is zeker 0, net als een gewone bit.", "The chances together must always be exactly 1: 0.36 plus 0.64 is 1. A qubit with amplitudes 1 and 0 is certainly 0, just like an ordinary bit."],
      maker: ["In het echt zijn amplitudes complexe getallen: ze hebben een grootte en een richting. De kans is de grootte in het kwadraat. Die richting zie je niet als je meet, maar ze bepaalt wel wat er gebeurt als delen van een mengsel samenkomen.", "In reality amplitudes are complex numbers: they have a size and a direction. The chance is the size squared. You do not see that direction when you measure, but it does decide what happens when parts of a mixture come together."]
    },
    {
      kop: ["Een pijl in een bol", "An arrow in a ball"],
      tekst: ["Een handige tekening van een qubit is een pijl vanuit het midden van een bol, de Blochbol. Wijst de pijl naar de noordpool, dan is de qubit zeker 0. Naar de zuidpool is zeker 1. Op de evenaar is het een gelijk mengsel: de helft kans op 0 en de helft op 1. Hoe lager de pijl, hoe groter de kans op 1. Draaien om de as, zoals de aarde doet, verandert die kans niet, maar is later wel belangrijk.", "A handy picture of a qubit is an arrow from the centre of a ball, the Bloch sphere. If the arrow points to the north pole, the qubit is certainly 0. To the south pole is certainly 1. On the equator it is an equal mixture: half a chance of 0 and half of 1. The lower the arrow, the bigger the chance of 1. Turning round the axis, as the earth does, does not change that chance, but it does matter later."],
      bouwer: ["De bol is genoemd naar de natuurkundige Felix Bloch. Elke stand van één qubit is een punt op het oppervlak. Hoe hoog de pijl staat, bepaalt de kansen. Waar hij langs de evenaar wijst heet de fase.", "The sphere is named after the physicist Felix Bloch. Every state of one qubit is a point on the surface. How high the arrow stands decides the chances. Where it points along the equator is called the phase."],
      maker: ["Staat de pijl onder een hoek θ van de noordpool, dan is de kans op 0 gelijk aan cos²(θ/2). Bij θ = 90 graden, op de evenaar, is dat cos² van 45 graden: 0,5. De fase is de draaiing om de as van noord naar zuid.", "If the arrow stands at an angle θ from the north pole, the chance of 0 equals cos²(θ/2). At θ = 90 degrees, on the equator, that is cos² of 45 degrees: 0.5. The phase is the turn around the axis from north to south."]
    },
    {
      kop: ["Meten is een vraag stellen", "Measuring is asking a question"],
      tekst: ["Meten is aan de qubit vragen: noord of zuid? Het antwoord is 0 of 1, met de kansen van zijn hoeveelheden. Daarna springt de pijl naar die pool en blijft daar. Meet je meteen nog een keer, dan krijg je hetzelfde antwoord. Het mengsel van daarvoor is weg. Bij een gewone bit is kijken onschuldig: hij wordt er niet anders van. Bij een qubit hoort kijken bij het rekenen, en kies je dus met zorg het moment waarop je het doet, meestal helemaal aan het eind.", "Measuring is asking the qubit: north or south? The answer is 0 or 1, with the chances of its amounts. After that the arrow jumps to that pole and stays there. If you measure again straight away, you get the same answer. The mixture from before is gone. With an ordinary bit looking is harmless: it does not change. With a qubit looking is part of the calculation, so you choose the moment with care, usually right at the end."],
      bouwer: ["Dat wegvallen van het mengsel bij meten heet ineenstorting (collapse). Je kunt ook een andere vraag stellen, zoals oost of west, door de pijl eerst te draaien en dan te meten.", "That loss of the mixture when measuring is called collapse. You can also ask another question, such as east or west, by first turning the arrow and then measuring."],
      maker: ["Meten langs de as van noord naar zuid heet meten in de standaardbasis. Een quantumcomputer meet bijna altijd zo. Wil je langs een andere as meten, dan zet je eerst een poort die die as naar noord en zuid draait.", "Measuring along the axis from north to south is called measuring in the standard basis. A quantum computer nearly always measures this way. If you want to measure along another axis, you first apply a gate that turns that axis to north and south."]
    },
    {
      kop: ["Vaak herhalen", "Repeating often"],
      tekst: ["Eén meting zegt weinig: je krijgt alleen 0 of 1. Wil je de kansen weten, dan maak je de qubit duizend keer opnieuw en meet je elke keer. Bij hoeveelheden 0,6 en 0,8 krijg je dan ongeveer 360 keer een 0. Precies 360 is het bijna nooit, want toeval speelt mee. Het is als een dobbelsteen die misschien niet eerlijk is: aan één worp zie je niets, aan duizend worpen wel. Hoe vaker je meet, hoe dichter je bij de echte kans komt.", "One measurement says little: you only get 0 or 1. If you want to know the chances, you make the qubit again a thousand times and measure each time. With amounts 0.6 and 0.8 you then get about 360 zeros. It is almost never exactly 360, because chance plays a part. It is like a die that may not be fair: from one throw you see nothing, from a thousand throws you do. The more often you measure, the closer you get to the real chance."],
      bouwer: ["Zo’n herhaling heet een shot. Een quantumprogramma draait daarom altijd honderden tot duizenden shots, en het antwoord is een telling van hoe vaak elke uitkomst voorkwam.", "Such a repeat is called a shot. That is why a quantum program always runs hundreds to thousands of shots, and the answer is a count of how often each outcome came up."],
      maker: ["De spreiding is ongeveer de wortel uit n × p × (1 − p). Bij 1000 shots en p = 0,36 is dat de wortel uit 230, ongeveer 15. Je meet dus 360 plus of min 15. Voor een cijfer extra nauwkeurigheid heb je honderd keer zoveel shots nodig.", "The spread is about the square root of n × p × (1 − p). With 1000 shots and p = 0.36 that is the square root of 230, about 15. So you measure 360 plus or minus 15. For one extra digit of accuracy you need a hundred times as many shots."]
    },
    {
      kop: ["Geen kopieën", "No copies"],
      tekst: ["Een gewone bit kun je zo vaak kopiëren als je wilt. Een onbekende qubit niet. Je kunt dus niet stiekem duizend kopieën maken en die meten om zijn hoeveelheden te weten. Dat is lastig voor rekenen, maar handig voor geheimhouden: wie een qubit onderweg wil afluisteren, moet hem meten en verandert hem daarmee. Een reservekopie maken, zoals bij een foto, kan hier dus niet.", "You can copy an ordinary bit as often as you like. An unknown qubit you cannot. So you cannot secretly make a thousand copies and measure them to learn its amounts. That is awkward for computing, but handy for keeping secrets: anyone who wants to eavesdrop on a qubit on the way has to measure it and changes it by doing so. So making a backup copy, as with a photo, is not possible here."],
      bouwer: ["Dit heet de geen-kopie-regel (no-cloning). Hij volgt uit de regels van de quantumwereld zelf, niet uit slechte apparaten. Ook een perfecte machine kan het niet.", "This is called the no-cloning rule. It follows from the rules of the quantum world itself, not from poor equipment. Even a perfect machine cannot do it."],
      maker: ["Het bewijs: een kopieermachine die 0 en 1 goed kopieert, werkt op een mengsel van 0 en 1 ook op elk deel apart, omdat quantumpoorten lineair zijn. Wat eruit komt is een mengsel van ‘twee nullen’ en ‘twee enen’, en dat is niet hetzelfde als twee losse kopieën van het mengsel.", "The proof: a copying machine that copies 0 and 1 correctly also acts on each part of a mixture of 0 and 1 separately, because quantum gates are linear. What comes out is a mixture of ‘two zeros’ and ‘two ones’, and that is not the same as two separate copies of the mixture."]
    },
    {
      kop: ["Rond de evenaar", "Around the equator"],
      tekst: ["Op de evenaar van de bol zijn heel veel plekken: voor, achter, links, rechts en alles daartussen. Overal is de kans op 0 en 1 even groot. Meet je noord of zuid, dan zie je dus geen verschil. Toch zijn het echt andere qubits. Draai je ze eerst een kwartslag, dan komt het ene mengsel uit bij zeker 0 en het andere bij zeker 1. Die richting rond de bol heet de fase.", "On the equator of the sphere there are lots of places: front, back, left, right and everything in between. Everywhere the chance of 0 and 1 is equally big. If you measure north or south, you see no difference. Yet they really are different qubits. If you first turn them a quarter, one mixture ends up at a certain 0 and the other at a certain 1. That direction around the sphere is called the phase."],
      bouwer: ["De hoogte van de pijl bepaalt de kansen, de richting rond de as bepaalt de fase. Twee qubits met dezelfde kansen kunnen een andere fase hebben, bijvoorbeeld 0,71 en 0,71 tegen 0,71 en min 0,71. Meten op de noord-zuidas ziet het verschil niet. Een poort die de bol kantelt zet de fase om in kansen, en dan wordt het wel zichtbaar. Quantumrekenen draait om die fases.", "The height of the arrow sets the probabilities, the direction around the axis sets the phase. Two qubits with the same probabilities can have a different phase, for example 0.71 and 0.71 against 0.71 and minus 0.71. Measuring on the north-south axis does not see the difference. A gate that tilts the sphere turns the phase into probabilities, and then it does become visible. Quantum computing revolves around those phases."],
      maker: ["Een zuivere toestand is |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, met poolhoek θ en azimut φ op de Blochbol. Meting in de Z-basis geeft P(0) = cos²(θ/2), onafhankelijk van φ. |+⟩ en |−⟩ hebben φ = 0 en φ = π; een Hadamard beeldt ze af op |0⟩ en |1⟩. Een globale fase is onmeetbaar, een relatieve fase niet.", "A pure state is |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩, with polar angle θ and azimuth φ on the Bloch sphere. Measurement in the Z basis gives P(0) = cos²(θ/2), independent of φ. |+⟩ and |−⟩ have φ = 0 and φ = π; a Hadamard maps them to |0⟩ and |1⟩. A global phase is unmeasurable, a relative phase is not."]
    }
  ],
  proef: {
    w: "qubitKans",
    kop: ["Kansen uitrekenen", "Working out chances"],
    tekst: ["Je ziet de hoeveelheden bij 0 en bij 1. Reken uit hoe groot de kans is dat je 1 meet: de hoeveelheid bij 1 in het kwadraat.", "You see the amounts at 0 and at 1. Work out how big the chance is that you measure 1: the amount at 1 squared."],
    opdracht: ["Reken alle vier de kansen goed uit.", "Work out all four chances correctly."]
  },
  vragen: [
    {
      q: ["Een qubit heeft hoeveelheid 0,6 bij 0 en 0,8 bij 1. Hoe groot is de kans dat je 1 meet?", "A qubit has amount 0.6 at 0 and 0.8 at 1. How big is the chance that you measure 1?"],
      opts: [
        ["64 procent", "64 per cent"],
        ["80 procent", "80 per cent"],
        ["50 procent", "50 per cent"],
        ["36 procent", "36 per cent"]
      ],
      a: 0,
      why: ["De kans is de hoeveelheid in het kwadraat: 0,8 × 0,8 = 0,64.", "The chance is the amount squared: 0.8 × 0.8 = 0.64."]
    },
    {
      q: ["Waar wijst de pijl van een qubit die een gelijk mengsel van 0 en 1 is?", "Where does the arrow of a qubit that is an equal mixture of 0 and 1 point?"],
      opts: [
        ["Naar een punt op de evenaar", "To a point on the equator"],
        ["Recht naar de noordpool", "Straight to the north pole"],
        ["Recht naar de zuidpool", "Straight to the south pole"],
        ["Nergens, de pijl is dan weg", "Nowhere, the arrow is gone then"]
      ],
      a: 0,
      why: ["Bovenaan is zeker 0, onderaan zeker 1. Precies daartussen, op de evenaar, is de kans op allebei de helft.", "At the top is certainly 0, at the bottom certainly 1. Exactly in between, on the equator, the chance of each is a half."]
    },
    {
      q: ["Wat klopt er over het meten van een qubit?", "What is true about measuring a qubit?"],
      opts: [
        ["Na het meten is de qubit zeker 0 of zeker 1", "After measuring the qubit is certainly 0 or certainly 1"],
        ["Meteen nog een keer meten geeft hetzelfde antwoord", "Measuring again straight away gives the same answer"],
        ["Meten laat het mengsel van daarvoor gewoon staan", "Measuring leaves the mixture from before as it was"],
        ["Je kunt een onbekende qubit eerst kopiëren en dan meten", "You can first copy an unknown qubit and then measure it"]
      ],
      a: [0, 1],
      why: ["Meten laat de pijl naar een pool springen en daar blijft hij. Het mengsel is daarna weg, en kopiëren kan niet.", "Measuring makes the arrow jump to a pole and it stays there. After that the mixture is gone, and copying is not possible."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De kans op 0 of 1 is de hoeveelheid in het kwadraat; samen is dat altijd 1.", "The chance of 0 or 1 is the amount squared; together that is always 1."],
    ["Een qubit is een pijl in een bol: noord is 0, zuid is 1, de evenaar is een gelijk mengsel.", "A qubit is an arrow in a ball: north is 0, south is 1, the equator is an equal mixture."],
    ["Meten kiest 0 of 1 en haalt het mengsel weg; een onbekende qubit kopiëren kan niet.", "Measuring chooses 0 or 1 and removes the mixture; copying an unknown qubit is impossible."]
  ]
});
