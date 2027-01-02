import { les } from '../../les.ts';

export default les({
  slug: "vak-quantum-ontbinden-met-een-ritme",
  titel: ["Ontbinden met een ritme", "Factoring with a rhythm"],
  doel: ["Vind zelf de delers van 15 via het ritme van vermenigvuldigen, en zie welk deel daarvan een quantumcomputer zoveel sneller doet.", "Find the divisors of 15 yourself through the rhythm of multiplying, and see which part of it a quantum computer does so much faster."],
  leer: ["Vermenigvuldig je steeds met hetzelfde getal en houd je alleen de rest na delen over, dan ontstaat een ritme dat zich herhaalt. Uit de lengte van dat ritme volgen de delers van een getal. Voor grote getallen is dat ritme met een gewone computer niet te vinden, maar met een quantumcomputer wel. Daarom bedreigt hij de sleutelparen van nu.", "If you keep multiplying by the same number and keep only the remainder after dividing, a rhythm appears that repeats. From the length of that rhythm follow the divisors of a number. For large numbers that rhythm cannot be found with an ordinary computer, but it can with a quantum computer. That is why it threatens today’s key pairs."],
  kaarten: [
    {
      kop: ["Het ritme van vermenigvuldigen", "The rhythm of multiplying"],
      tekst: ["Neem het getal 7 en vermenigvuldig steeds met 7. Houd na elke stap alleen de rest over na delen door 15. Je krijgt 7, dan 49 met rest 4, dan 28 met rest 13, dan 91 met rest 1. Daarna begint het opnieuw: 7, 4, 13, 1. Het ritme is 4 stappen lang. Zo’n ritme is er altijd als de getallen geen deler delen, want er zijn maar een paar resten mogelijk en vroeg of laat kom je er weer een tegen. Een week werkt net zo: na zeven dagen is het weer maandag.", "Take the number 7 and keep multiplying by 7. After each step keep only the remainder after dividing by 15. You get 7, then 49 with remainder 4, then 28 with remainder 13, then 91 with remainder 1. After that it starts again: 7, 4, 13, 1. The rhythm is 4 steps long. There is always such a rhythm if the numbers share no divisor, because only a few remainders are possible and sooner or later you meet one again. A week works the same: after seven days it is Monday again."],
      bouwer: ["Rekenen met alleen de rest heet rekenen modulo 15. De lengte van het ritme heet de periode. Bij 7 modulo 15 is de periode 4, omdat 7⁴ modulo 15 weer 1 is.", "Calculating with only the remainder is called calculating modulo 15. The length of the rhythm is called the period. For 7 modulo 15 the period is 4, because 7⁴ modulo 15 is 1 again."],
      maker: ["De periode r is het kleinste getal waarvoor a tot de macht r, modulo N, gelijk is aan 1. Hij deelt altijd het aantal getallen onder N die geen deler met N delen. Bij 15 zijn dat er 8, en 4 deelt 8.", "The period r is the smallest number for which a to the power r, modulo N, equals 1. It always divides the count of numbers below N that share no divisor with N. For 15 there are 8 of those, and 4 divides 8."]
    },
    {
      kop: ["Van ritme naar delers", "From rhythm to divisors"],
      tekst: ["Het ritme van 7 was 4 lang. Neem de helft, 2, en reken 7 × 7 = 49 uit. Kijk nu naar één eronder en één erboven: 48 en 50. Welk getal deelt zowel 48 als 15? Dat is 3. En 50 en 15? Dat is 5. Zo vind je 15 = 3 × 5. Dit rekentrucje was al eeuwen bekend, lang voor er computers waren. Het lukt niet altijd: is het ritme een oneven getal, dan is er geen helft, en begin je opnieuw met een ander getal dan 7. Meestal heb je na een paar pogingen beet.", "The rhythm of 7 was 4 long. Take half of it, 2, and work out 7 × 7 = 49. Now look at one below and one above: 48 and 50. Which number divides both 48 and 15? That is 3. And 50 and 15? That is 5. That is how you find 15 = 3 × 5. This trick has been known for centuries, long before there were computers. It does not always work: if the rhythm is an odd number, there is no half, and you start again with a number other than 7. Usually you succeed after a few tries."],
      bouwer: ["Het grootste getal dat twee getallen allebei deelt heet hun grootste gemene deler (ggd). Die reken je snel uit met het algoritme van Euclides, ook voor getallen van honderden cijfers.", "The largest number that divides two numbers is called their greatest common divisor (gcd). You work it out quickly with Euclid’s algorithm, even for numbers with hundreds of digits."],
      maker: ["Noem x = a tot de macht r ÷ 2. Dan is x² − 1 = (x − 1)(x + 1) een veelvoud van N, want x² geeft rest 1. Is r oneven of geeft het een deler 1 of N, dan kies je een ander getal a. Minstens de helft van de keuzes werkt meteen.", "Call x = a to the power r ÷ 2. Then x² − 1 = (x − 1)(x + 1) is a multiple of N, because x² leaves remainder 1. If r is odd or it gives a divisor 1 or N, you choose another number a. At least half of the choices work straight away."]
    },
    {
      kop: ["Waar de quantumcomputer helpt", "Where the quantum computer helps"],
      tekst: ["Alle stappen zijn snel, behalve één: het ritme vinden. Bij een getal van 600 cijfers kan het ritme langer zijn dan er seconden in het heelal waren. Een quantumcomputer zet alle stappen tegelijk in een mengsel en rekent de rest uit voor allemaal. Daarna laat hij de delen zo samenkomen dat alleen het ritme overblijft. Het is als een lied horen in een druk café: de maat hoor je, de losse woorden niet.", "All the steps are quick, except one: finding the rhythm. For a number of 600 digits the rhythm can be longer than there have been seconds in the universe. A quantum computer puts all the steps in a mixture at once and works out the remainder for all of them. Then it makes the parts come together so that only the rhythm is left. It is like hearing a song in a noisy café: you hear the beat, not the separate words."],
      bouwer: ["Dit is het algoritme van Shor, uit 1994. Het samenkomen gebeurt met de quantum-fouriertransformatie: een rij poorten die een herhalend patroon omzet in een uitkomst waaruit je de periode afleest.", "This is Shor’s algorithm, from 1994. The coming together happens with the quantum Fourier transform: a row of gates that turns a repeating pattern into an outcome from which you read the period."],
      maker: ["Je gebruikt een register van 2n qubits voor de stappen, bij een getal van n bits. De meting geeft ongeveer een veelvoud van 2²ⁿ ÷ r; met een kettingbreuk vind je r. Het aantal poorten groeit ongeveer met n tot de derde, niet met 2 tot de macht n.", "You use a register of 2n qubits for the steps, for a number of n bits. The measurement gives roughly a multiple of 2²ⁿ ÷ r; with a continued fraction you find r. The number of gates grows roughly with n cubed, not with 2 to the power n."]
    },
    {
      kop: ["Hoeveel qubits", "How many qubits"],
      tekst: ["De getallen die echt met Shor ontbonden zijn, zijn nog heel klein, zoals 15 en 21. Om een sleutel van internet te breken heb je duizenden foutvrije qubits nodig, die elk uit vele gewone qubits bestaan. Dat bestaat nog niet. Maar de schattingen worden steeds kleiner. Dat 15 = 3 × 5 is, wist je natuurlijk zelf ook wel. Zulke proeven laten alleen zien dat de methode klopt, zoals een modelbootje laat zien dat een vorm blijft drijven.", "The numbers really factored with Shor are still very small, such as 15 and 21. To break a key from the internet you need thousands of error-free qubits, each made of many ordinary qubits. That does not exist yet. But the estimates keep getting smaller. Of course you already knew that 15 = 3 × 5. Such tests only show that the method is right, as a model boat shows that a shape stays afloat."],
      bouwer: ["Een RSA-sleutel van 2048 bits is een getal van 617 cijfers. In 2019 was de schatting 20 miljoen gewone qubits en acht uur rekenen. In 2025 kwam een nieuwe schatting uit op minder dan een miljoen qubits en minder dan een week, in 2026 een op honderdduizend qubits en ongeveer een maand.", "An RSA key of 2048 bits is a number of 617 digits. In 2019 the estimate was 20 million ordinary qubits and eight hours of computing. In 2025 a new estimate came out at fewer than a million qubits and less than a week, in 2026 one at a hundred thousand qubits and about a month."],
      maker: ["De schattingen uit 2019 en 2025 gaan uit van qubits met een foutkans van 1 op 1000 per poort en oppervlaktecodes voor foutcorrectie. Slimmere rekentrucs, zoals vermenigvuldigen bij benadering, maakten het aantal elke paar jaar kleiner. De schatting uit 2026 gebruikt andere codes (LDPC), die lastiger te bouwen zijn.", "The estimates from 2019 and 2025 assume qubits with an error chance of 1 in 1000 per gate and surface codes for error correction. Smarter calculation tricks, such as approximate multiplying, made the number smaller every few years. The estimate from 2026 uses other codes (LDPC), which are harder to build."]
    },
    {
      kop: ["Wat dit betekent voor sleutels", "What this means for keys"],
      tekst: ["Veel van de beveiliging van internet rust op sleutelparen waarbij het breken neerkomt op ontbinden of op een verwant ritme. Shor breekt ze allebei. Daarom komen er nu nieuwe sleutelparen die op een ander soort rekenwerk rusten. Wie nu geheimen verstuurt die over twintig jaar nog geheim moeten zijn, stapt nu al over. Een bericht kan nu immers al worden bewaard om het later te openen.", "Much of the security of the internet rests on key pairs where breaking them comes down to factoring or to a related rhythm. Shor breaks both. That is why new key pairs are now arriving that rest on a different kind of calculation. Anyone who sends secrets today that must still be secret in twenty years is switching over already. After all, a message can be stored now to be opened later."],
      bouwer: ["De nieuwe sleutelparen heten ML-KEM en ML-DSA. Ze zijn in 2024 vastgesteld als standaard. Ze rusten op rekenwerk met roosters van punten, waarvoor geen snelle quantumaanpak bekend is.", "The new key pairs are called ML-KEM and ML-DSA. They were set as a standard in 2024. They rest on calculations with lattices of points, for which no fast quantum approach is known."],
      maker: ["Sleutelparen op elliptische krommen vallen ook: een variant van Shor vindt daar het ritme van optellen op de kromme. Een kromme van 256 bits vraagt waarschijnlijk zelfs minder qubits dan RSA van 2048 bits. Geheimschrift met één gedeelde sleutel, zoals AES, valt niet; daar helpt alleen Grover een beetje.", "Key pairs on elliptic curves fall too: a variant of Shor finds the rhythm of adding on the curve there. A curve of 256 bits probably needs even fewer qubits than RSA of 2048 bits. Ciphers with one shared key, such as AES, do not fall; there only Grover helps a little."]
    },
    {
      kop: ["Reken het na: 21 ontbinden", "Check it: factoring 21"],
      tekst: ["Probeer het zelf met 21. Neem 2 en vermenigvuldig steeds met 2, en houd alleen de rest over na delen door 21: 2, 4, 8, 16, 11, 1. Na zes stappen ben je terug bij 1: het ritme is 6 lang. De helft is 3, en 2 × 2 × 2 = 8. Kijk naar 7 en 9, één eronder en één erboven. 7 deelt 21 en 3 deelt 9 en 21. Dus 21 = 3 × 7. Reken het rustig na op papier.", "Try it yourself with 21. Take 2 and keep multiplying by 2, keeping only the remainder after dividing by 21: 2, 4, 8, 16, 11, 1. After six steps you are back at 1: the rhythm is 6 long. Half of that is 3, and 2 × 2 × 2 = 8. Look at 7 and 9, one below and one above. 7 divides 21 and 3 divides 9 and 21. So 21 = 3 × 7. Work it out calmly on paper."],
      bouwer: ["Met grondtal 2 en modulus 21 is de rij 2, 4, 8, 16, 32 mod 21 = 11, 22 mod 21 = 1: de periode is 6, en die is even. 2 tot de macht 3 is 8. De grootste gemene deler van 8 − 1 = 7 en 21 is 7, die van 8 + 1 = 9 en 21 is 3. Het werkt niet bij elk grondtal; dan kies je een ander en probeer je opnieuw.", "With base 2 and modulus 21 the sequence is 2, 4, 8, 16, 32 mod 21 = 11, 22 mod 21 = 1: the period is 6, and it is even. 2 to the power 3 is 8. The greatest common divisor of 8 − 1 = 7 and 21 is 7, that of 8 + 1 = 9 and 21 is 3. It does not work for every base; then you choose another and try again."],
      maker: ["Voor a = 2, N = 21 is de orde r = 6 (2⁶ = 64 ≡ 1 mod 21). Omdat r even is en a^(r/2) = 8 ≢ −1 mod 21, geven ggd(7, 21) = 7 en ggd(9, 21) = 3 niet-triviale factoren. Voor een willekeurig a is de kans op succes minstens 1/2 bij N met twee verschillende oneven priemfactoren. 21 werd in 2012 als eerste zo op een quantumcomputer ontbonden, met vereenvoudigingen.", "For a = 2, N = 21 the order is r = 6 (2⁶ = 64 ≡ 1 mod 21). Because r is even and a^(r/2) = 8 ≢ −1 mod 21, gcd(7, 21) = 7 and gcd(9, 21) = 3 give non-trivial factors. For a random a the chance of success is at least 1/2 for N with two distinct odd prime factors. 21 was first factored this way on a quantum computer in 2012, with simplifications."]
    }
  ],
  proef: {
    w: "shorRitme",
    kop: ["Vind het ritme", "Find the rhythm"],
    tekst: ["Vermenigvuldig steeds met hetzelfde getal en houd alleen de rest over. Na hoeveel stappen kom je weer op 1 uit? Dat is het deel dat een quantumcomputer zo snel kan.", "Keep multiplying by the same number and keep only the remainder. After how many steps do you get back to 1? That is the part a quantum computer can do so quickly."],
    opdracht: ["Vind de periode in alle vier de rondes.", "Find the period in all four rounds."]
  },
  vragen: [
    {
      q: ["Wat is de periode van 2 als je alleen de rest na delen door 15 houdt?", "What is the period of 2 if you keep only the remainder after dividing by 15?"],
      opts: [
        ["4", "4"],
        ["2", "2"],
        ["15", "15"],
        ["8", "8"]
      ],
      a: 0,
      why: ["2, 4, 8, dan 16 met rest 1. Na 4 stappen ben je weer bij 1.", "2, 4, 8, then 16 with remainder 1. After 4 steps you are back at 1."]
    },
    {
      q: ["Zet de stappen van Shor in de goede volgorde.", "Put the steps of Shor in the right order."],
      opts: [
        ["Kies een getal a kleiner dan N", "Choose a number a smaller than N"],
        ["Laat de quantumcomputer de periode van a vinden", "Let the quantum computer find the period of a"],
        ["Reken a tot de halve periode uit, en neem één eronder en één erboven", "Work out a to half the period, and take one below and one above"],
        ["Zoek met de grootste gemene deler de delers van N", "Find the divisors of N with the greatest common divisor"]
      ],
      why: ["Alleen de tweede stap vraagt een quantumcomputer. De rest is snel rekenwerk dat een gewone computer doet.", "Only the second step needs a quantum computer. The rest is quick arithmetic that an ordinary computer does."],
      kind: "order"
    },
    {
      q: ["Waarom is Shor een gevaar voor sleutelparen zoals RSA?", "Why is Shor a danger to key pairs such as RSA?"],
      opts: [
        ["RSA is alleen veilig zolang ontbinden heel lang duurt", "RSA is only safe as long as factoring takes very long"],
        ["RSA gebruikt zelf qubits die je kunt afluisteren", "RSA itself uses qubits that you can eavesdrop on"],
        ["Shor raadt wachtwoorden sneller dan mensen ze typen", "Shor guesses passwords faster than people type them"],
        ["Shor maakt van elke sleutel van 2048 bits een kortere sleutel", "Shor turns every 2048-bit key into a shorter key"]
      ],
      a: 0,
      why: ["Wie het grote getal in zijn twee delers kan splitsen, kan de geheime sleutel uitrekenen. Shor maakt dat snel.", "Anyone who can split the big number into its two divisors can work out the secret key. Shor makes that quick."]
    }
  ],
  kern: [
    ["Steeds vermenigvuldigen en de rest houden geeft een ritme; uit de lengte volgen de delers.", "Repeatedly multiplying and keeping the remainder gives a rhythm; the divisors follow from its length."],
    ["Alleen het ritme vinden is moeilijk, en precies dat doet een quantumcomputer snel.", "Only finding the rhythm is hard, and precisely that is what a quantum computer does quickly."],
    ["Daarom komen er nieuwe sleutelparen, zoals ML-KEM, die niet op ontbinden rusten.", "That is why new key pairs are coming, such as ML-KEM, that do not rest on factoring."]
  ]
});
