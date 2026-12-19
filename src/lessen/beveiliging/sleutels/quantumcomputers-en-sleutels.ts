import { les } from '../../les';

export default les({
  slug: "bev-quantumcomputers-en-sleutels",
  titel: ["Quantumcomputers en sleutels", "Quantum computers and keys"],
  doel: ["Ontdek welke versleuteling een quantumcomputer zou kunnen breken, welke niet, en wat er nu al verandert.", "Discover which encryption a quantum computer could break, which not, and what is already changing now."],
  leer: ["Een grote quantumcomputer zou met het algoritme van Shor RSA, Diffie-Hellman en krommen in korte tijd breken. AES en vingerafdrukken blijven veilig, met een langere sleutel. Omdat iemand vandaag berichten kan bewaren om ze later te ontsleutelen, worden nu al nieuwe sleutelparen ingevoerd die tegen quantumcomputers bestand zijn, zoals ML-KEM.", "A big quantum computer could break RSA, Diffie-Hellman and curves quickly with Shor’s algorithm. AES and fingerprints stay safe, with a longer key. Because someone can store messages today to decrypt them later, new key pairs that resist quantum computers, like ML-KEM, are already being introduced now."],
  kaarten: [
    {
      kop: ["Shor breekt de sleutelparen", "Shor breaks the key pairs"],
      tekst: ["In 1994 bedacht Peter Shor een rekenregel voor een quantumcomputer die een getal snel in priemgetallen splitst. Met een groot genoeg apparaat zou dat RSA breken, en ook Diffie-Hellman en krommen. Een gewone computer kan dit niet.", "In 1994 Peter Shor came up with a rule for a quantum computer that splits a number into primes quickly. With a big enough machine that would break RSA, and also Diffie-Hellman and curves. An ordinary computer cannot do this."],
      bouwer: ["Shor zoekt geen priemgetallen door te proberen. Hij zoekt de periode van een reeks machten: hoe vaak je moet vermenigvuldigen tot je weer bij 1 bent. Een quantumcomputer vindt zo’n periode met een quantum-Fouriertransformatie.", "Shor does not look for primes by trying. He looks for the period of a row of powers: how often you have to multiply until you are back at 1. A quantum computer finds such a period with a quantum Fourier transform."],
      maker: ["Voor RSA-2048 schatte Craig Gidney in 2025 dat minder dan een miljoen qubits met de huidige foutkansen genoeg zijn, in minder dan een week. De grootste machines hebben nu ongeveer duizend qubits, met veel meer fouten. Niemand weet precies wanneer het zover is.", "For RSA-2048 Craig Gidney estimated in 2025 that fewer than a million qubits with today’s error rates would be enough, in less than a week. The biggest machines now have about a thousand qubits, with many more errors. Nobody knows exactly when it will happen."]
    },
    {
      kop: ["AES blijft staan", "AES stays standing"],
      tekst: ["Voor AES heeft een quantumcomputer alleen het algoritme van Grover. Dat zoekt sneller tussen alle sleutels, maar niet heel veel sneller: het halveert als het ware het aantal bits. AES met 256 bits houdt dan nog 128 bits over, en dat is genoeg.", "For AES a quantum computer only has Grover’s algorithm. It searches faster among all keys, but not very much faster: it halves the number of bits, as it were. AES with 256 bits then keeps 128 bits, and that is enough."],
      bouwer: ["Ook vingerafdrukken zoals SHA-256 blijven bruikbaar. Grover maakt het terugrekenen sneller, maar 2 tot de macht 128 stappen is nog steeds te veel. Daarom zeggen de richtlijnen: gebruik AES-256 en SHA-256 of SHA-384.", "Fingerprints like SHA-256 stay usable too. Grover makes working back faster, but 2 to the power 128 steps is still too many. That is why the guidelines say: use AES-256 and SHA-256 or SHA-384."],
      maker: ["Grover geeft een kwadratische versnelling: de wortel van N stappen in plaats van N. Die stappen moeten na elkaar, en een quantumcomputer is per stap trager dan een gewone. In de praktijk is AES-128 daardoor waarschijnlijk ook nog lang veilig.", "Grover gives a quadratic speed-up: the square root of N steps instead of N. Those steps must happen one after another, and a quantum computer is slower per step than an ordinary one. In practice AES-128 is therefore probably safe for a long time too."]
    },
    {
      kop: ["Nu bewaren, later lezen", "Store now, read later"],
      tekst: ["Een spion kan vandaag versleuteld verkeer opslaan en wachten tot er een quantumcomputer is. Voor de meeste berichten maakt dat niet uit. Maar medische gegevens of staatsgeheimen moeten misschien over dertig jaar ook nog geheim zijn.", "A spy can store encrypted traffic today and wait until there is a quantum computer. For most messages that does not matter. But medical data or state secrets may still need to be secret in thirty years."],
      bouwer: ["Dit heet harvest now, decrypt later. Het raakt vooral het afspreken van sleutels: wie de afspraak later kan breken, leest alles erachter. Handtekeningen zijn minder dringend: een vervalste handtekening van later helpt niet bij een betaling van nu.", "This is called harvest now, decrypt later. It mainly affects agreeing keys: whoever can break the agreement later reads everything behind it. Signatures are less urgent: a forged signature later does not help with a payment now."],
      maker: ["De regel van Mosca: tel op hoe lang gegevens geheim moeten blijven en hoe lang het overstappen duurt. Is die som groter dan de tijd tot er een quantumcomputer is, dan ben je te laat. Daarom begint het overstappen nu.", "Mosca’s rule: add up how long data must stay secret and how long switching over takes. If that sum is greater than the time until there is a quantum computer, you are too late. That is why switching over starts now."]
    },
    {
      kop: ["Nieuwe sleutelparen", "New key pairs"],
      tekst: ["In 2024 koos NIST na een open wedstrijd van acht jaar nieuwe sleutelparen die ook tegen quantumcomputers bestand zijn. ML-KEM is voor het afspreken van sleutels, ML-DSA voor handtekeningen. Ze rusten op rekenwerk met roosters van punten.", "In 2024 NIST chose new key pairs after an open contest of eight years, which also resist quantum computers. ML-KEM is for agreeing keys, ML-DSA for signatures. They rest on calculations with lattices of points."],
      bouwer: ["Bij een rooster is de moeilijke vraag: welk roosterpunt ligt het dichtst bij een punt dat er net een beetje naast ligt? In twee dimensies zie je het meteen, in honderden dimensies niet. Voor zover bekend helpt ook een quantumcomputer daar niet bij.", "With a lattice the hard question is: which lattice point is closest to a point that lies just a little beside it? In two dimensions you see it at once, in hundreds of dimensions you do not. As far as is known, a quantum computer does not help there either."],
      maker: ["ML-KEM rust op het leren-met-fouten-probleem over moduulroosters (Module-LWE). De sleutels zijn groter: een openbare sleutel van ML-KEM-768 is 1184 bytes, tegen 32 bytes bij Curve25519. Eén van de kandidaten, SIKE, werd in 2022 in een uur gekraakt op een gewone laptop.", "ML-KEM rests on the learning-with-errors problem over module lattices (Module-LWE). The keys are bigger: a public key of ML-KEM-768 is 1184 bytes, against 32 bytes for Curve25519. One of the candidates, SIKE, was cracked in an hour on an ordinary laptop in 2022."]
    },
    {
      kop: ["Een voorbeeld: dubbel slot", "An example: a double lock"],
      tekst: ["Omdat de nieuwe sleutelparen nog jong zijn, gebruiken browsers en berichtenapps ze samen met de oude. Ze spreken een sleutel af op een kromme én met ML-KEM, en mengen de twee. Wie het verkeer wil lezen, moet allebei breken.", "Because the new key pairs are still young, browsers and messaging apps use them together with the old ones. They agree a key on a curve and with ML-KEM, and mix the two. Whoever wants to read the traffic has to break both."],
      bouwer: ["Signal deed dat in 2023, Apple voor iMessage in 2024, en Chrome en Firefox gebruiken het sinds 2024 bij veel websites. Je merkt er niets van, behalve dat de eerste handdruk een paar kilobyte groter is.", "Signal did this in 2023, Apple for iMessage in 2024, and Chrome and Firefox have used it with many websites since 2024. You notice nothing, except that the first handshake is a few kilobytes bigger."],
      maker: ["Zo’n hybride afspraak heet X25519MLKEM768 in TLS. De twee gedeelde geheimen gaan samen door de sleutelafleiding. Lijkt ML-KEM later toch zwak, dan beschermt Curve25519 nog tegen gewone computers; komt de quantumcomputer, dan beschermt ML-KEM.", "Such a hybrid agreement is called X25519MLKEM768 in TLS. The two shared secrets go through the key derivation together. If ML-KEM turns out weak after all, Curve25519 still protects against ordinary computers; if the quantum computer arrives, ML-KEM protects."]
    }
  ],
  proef: {
    w: "quantum",
    kop: ["Proefje: wat breekt er?", "Try it: what breaks?"],
    tekst: ["Stel dat er morgen een grote quantumcomputer is. Zeg bij elke versleuteling of hij dan gebroken is.", "Suppose there is a big quantum computer tomorrow. Say for each kind of encryption whether it is broken then."],
    opdracht: ["Beoordeel alle versleutelingen goed.", "Judge every kind of encryption correctly."]
  },
  vragen: [
    {
      q: ["Welke versleuteling breekt een grote quantumcomputer met het algoritme van Shor?", "Which encryption does a big quantum computer break with Shor’s algorithm?"],
      opts: [
        ["RSA", "RSA"],
        ["Sleutel afspreken op een kromme", "Agreeing a key on a curve"],
        ["AES met 256 bits", "AES with 256 bits"],
        ["ML-KEM", "ML-KEM"]
      ],
      a: [0, 1],
      why: ["AES en ML-KEM blijven staan.", "AES and ML-KEM stay standing."],
      kind: "multiple"
    },
    {
      q: ["Waarom stappen bedrijven nu al over, terwijl er nog geen grote quantumcomputer is?", "Why are companies switching now, while there is no big quantum computer yet?"],
      opts: [
        ["Wat nu wordt opgeslagen, kan later worden ontsleuteld", "What is stored now can be decrypted later"],
        ["Oude sleutels werken na 2025 niet meer in browsers", "Old keys no longer work in browsers after 2025"],
        ["Quantumcomputers kunnen al elk bericht lezen", "Quantum computers can already read every message"],
        ["De nieuwe sleutels zijn kleiner en dus goedkoper", "The new keys are smaller and so cheaper"]
      ],
      a: 0,
      why: ["Geheimen die lang geheim moeten blijven, lopen nu al risico.", "Secrets that must stay secret for a long time are already at risk."]
    },
    {
      q: ["Waarom gebruiken browsers ML-KEM samen met een kromme?", "Why do browsers use ML-KEM together with a curve?"],
      opts: [
        ["Zo moet een aanvaller allebei breken", "That way an attacker has to break both"],
        ["ML-KEM werkt alleen als er een kromme naast staat", "ML-KEM only works when there is a curve beside it"],
        ["Twee sleutels maken de pagina sneller", "Two keys make the page faster"],
        ["Een kromme maakt de sleutel van ML-KEM kleiner", "A curve makes the ML-KEM key smaller"]
      ],
      a: 0,
      why: ["Een dubbel slot blijft dicht zolang één van de twee houdt.", "A double lock stays shut as long as one of the two holds."]
    }
  ],
  kern: [
    ["Een grote quantumcomputer zou RSA en krommen breken met het algoritme van Shor.", "A big quantum computer would break RSA and curves with Shor’s algorithm."],
    ["AES en vingerafdrukken blijven staan; een langere sleutel is genoeg.", "AES and fingerprints stay standing; a longer key is enough."],
    ["Nieuwe sleutelparen zoals ML-KEM worden nu al samen met de oude gebruikt.", "New key pairs such as ML-KEM are already used now together with the old ones."]
  ]
});
