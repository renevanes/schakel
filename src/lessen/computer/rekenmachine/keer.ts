import { les } from '../../les.ts';

export default les({
  slug: "reken-keer",
  titel: ["Keer met lampjes", "Times with lights"],
  doel: ["Reken keer door vaak op te tellen, en zie waarom keer 2 schuiven is.", "Multiply by adding often, and see why times 2 is shifting."],
  leer: ["3 × 5 is 5 + 5 + 5. Een teller houdt bij hoe vaak. Keer 2 is nog makkelijker: alle lampjes schuiven één plek naar links.", "3 × 5 is 5 + 5 + 5. A counter keeps track of how often. Times 2 is even easier: all the lights shift one place to the left."],
  kaarten: [
    {
      kop: ["Keer is vaak optellen", "Times is adding often"],
      tekst: ["3 × 5 betekent: tel drie keer 5 op. 5 + 5 + 5 = 15. Een rekenmachine met alleen een opteller kan dus ook keer, als hij maar weet hoe vaak. Bij grote getallen wordt dat wel veel optellen. Verderop zie je een snellere manier. Het maakt daarbij niet uit wie je vooraan zet: vijf keer 3 geeft ook 15. Slim is dus om het kleinste getal te laten tellen, want dan ben je na drie keer klaar in plaats van vijf.", "3 × 5 means: add 5 three times. 5 + 5 + 5 = 15. A calculator with only an adder can therefore also multiply, as long as it knows how often. With big numbers that does mean a lot of adding. Further on you will see a faster way. It does not matter which you put first: five times 3 also gives 15. So it is clever to let the smallest number do the counting, because then you are done after three times instead of five."],
      bouwer: ["Vermenigvuldigen is herhaald optellen: 3 × 5 = 5 + 5 + 5. Een machine met alleen een opteller en een geheugen (register) kan dus ook vermenigvuldigen.", "Multiplying is repeated addition: 3 × 5 = 5 + 5 + 5. A machine with only an adder and a memory (register) can therefore also multiply."],
      maker: ["Herhaald optellen kost A optelslagen: voor 15 × 15 dus 15 klokpulsen. Het product van twee n-bit getallen past in 2n bits: 15 × 15 = 225 past in 8 bits.", "Repeated addition takes A additions: so 15 clock pulses for 15 × 15. The product of two n-bit numbers fits in 2n bits: 15 × 15 = 225 fits in 8 bits."]
    },
    {
      kop: ["Een teller telt mee", "A counter counts along"],
      tekst: ["Een teller begint op 3 en telt bij elke optelling 1 af. Staat hij op 0, dan stopt de machine. Wat er dan staat, is het antwoord. Zo weet de machine precies wanneer hij genoeg keer heeft opgeteld, zonder dat jij hoeft mee te tellen. Je hebt dus drie onderdelen nodig: een opteller, een plek voor het tussenantwoord en een teller. Dat tussenantwoord begint op 0 en groeit: 5, 10, 15. Vergeet je het eerst leeg te maken, dan tel je de vorige som er nog bij op.", "A counter starts at 3 and counts down 1 at every addition. When it reaches 0, the machine stops. What is there then is the answer. That way the machine knows exactly when it has added enough times, without you having to count along. So you need three parts: an adder, a place for the running answer and a counter. That running answer starts at 0 and grows: 5, 10, 15. If you forget to clear it first, you add the previous sum to it."],
      bouwer: ["In de bouwles doet een 74HC193 het aftellen, met de tikker (klok) als ritme. Dat is een chip die op en af kan tellen. De plek voor het tussenantwoord heet een register. Na elke tik staat er: 0, 5, 10, 15, en de teller gaat van 3 naar 2, 1 en 0. Drie tikken, en de som is klaar.", "In the building lesson a 74HC193 does the counting down, with the clock as its rhythm. That is a chip that can count up and down. The place for the answer so far is called a register. After each tick it holds 0, 5, 10, 15, and the counter goes from 3 to 2, 1 and 0. Three ticks and the sum is done."],
      maker: ["Een down-counter (74HC193) wordt geladen met A; elke klokpuls telt hij af en tel je B op in de accumulator. De besturing stopt de klok op de borrow-uitgang (teller = 0). Dit is een eenvoudige toestandsmachine.", "A down-counter (74HC193) is loaded with A; every clock pulse it counts down and B is added into the accumulator. The control stops the clock on the borrow output (counter = 0). This is a simple state machine."]
    },
    {
      kop: ["Keer 2 is schuiven", "Times 2 is shifting"],
      tekst: ["Schuif alle lampjes één plek naar links. Elk lampje is daar twee keer zoveel waard, dus het getal is verdubbeld. Net als bij gewone cijfers: een 0 erachter is keer 10. Probeer het met 3, dat is 0011. Eén plek naar links wordt 0110: dat is 6. Nog een plek: 1100, en dat is 12. Rechts schuift er steeds een 0 binnen. Voor een chip is dit de goedkoopste som die er is, want er hoeft niets opgeteld te worden.", "Shift all the lights one place to the left. Each light is worth twice as much there, so the number has doubled. Just like ordinary digits: a 0 at the end is times 10. Try it with 3, which is 0011. One place to the left becomes 0110: that is 6. One more place: 1100, and that is 12. A 0 slides in on the right each time. For a chip this is the cheapest sum there is, because nothing has to be added."],
      bouwer: ["Alle bits één plek naar links schuiven (shift left) is keer 2, omdat elke positie twee keer zoveel waard is. Rechts komt een 0 bij. Twee keer schuiven is keer 4.", "Moving all bits one place to the left (shift left) is times 2, because each position is worth twice as much. A 0 comes in on the right. Shifting twice is times 4."],
      maker: ["Shift left met k plaatsen = × 2ᵏ. Snelle vermenigvuldigers gebruiken shift-and-add: voor elke 1-bit in A tel je B, k plaatsen opgeschoven, op. Zo kost 15 × 15 maar 4 optellingen in plaats van 15.", "Shifting left by k places = × 2ᵏ. Fast multipliers use shift-and-add: for every 1 bit in A you add B shifted by k places. That way 15 × 15 takes only 4 additions instead of 15."]
    },
    {
      kop: ["Reken het na: 6 × 5 met schuiven", "Work it out: 6 × 5 with shifting"],
      tekst: ["5 is 4 + 1. Dus 6 × 5 = 6 × 4 + 6 × 1. 6 × 4 is twee keer schuiven: 0110 wordt 11000, en dat is 24. Tel er 6 bij op: 24 + 6 = 30. Zo doet een rekenchip keer: schuiven en optellen, alleen bij de lampjes die branden. Bij 5 branden er twee lampjes, dus één keer optellen is genoeg. Dat is precies hoe je op papier rekent: per cijfer een regel, elke regel een plek opgeschoven, en aan het eind alles bij elkaar.", "5 is 4 + 1. So 6 × 5 = 6 × 4 + 6 × 1. 6 × 4 is shifting twice: 0110 becomes 11000, and that is 24. Add 6: 24 + 6 = 30. That is how a calculating chip multiplies: shifting and adding, only for the lights that shine. With 5 two lights are on, so adding once is enough. That is exactly how you do it on paper: one line per digit, each line shifted one place, and everything added together at the end."],
      bouwer: ["Voor elk lampje van het tweede getal dat brandt, tel je het eerste getal op, zo vaak geschoven als dat lampje naar links staat. Dat is hetzelfde als een vermenigvuldiging onder elkaar op papier.", "For every light of the second number that shines, you add the first number, shifted as many times as that light is to the left. That is the same as long multiplication on paper."],
      maker: ["Met vier bits per getal zijn er hooguit vier optellingen nodig, in plaats van tot vijftien keer optellen. Een snelle chip doet die vier optellingen bovendien tegelijk, met een boom van optellers.", "With four bits per number at most four additions are needed, instead of up to fifteen. A fast chip also does those four additions at the same time, with a tree of adders."]
    },
    {
      kop: ["Waarom schuiven sneller is", "Why shifting is faster"],
      tekst: ["13 × 11 door steeds op te tellen: 11 keer optellen. Met schuiven: 11 is 8 + 2 + 1, dus maar drie optellingen. Bij grote getallen scheelt dat enorm: 1000 × 999 kost met optellen 999 stappen, met schuiven hooguit tien. Hoe langer het getal, hoe groter de winst, want het aantal stappen hangt nu af van het aantal lampjes en niet van de waarde. Een snelle chip gaat nog verder: die maakt alle opgeschoven regels tegelijk en telt ze in één keer op.", "13 × 11 by adding again and again: 11 additions. With shifting: 11 is 8 + 2 + 1, so only three additions. With big numbers that makes a huge difference: 1000 × 999 takes 999 steps with adding, at most ten with shifting. The longer the number, the bigger the gain, because the number of steps now depends on the number of lights and not on the value. A fast chip goes even further: it makes all the shifted lines at once and adds them in one go."],
      bouwer: ["Het aantal optellingen is gelijk aan het aantal lampjes dat brandt in het tweede getal. Bij een getal van 10 bits zijn dat er hooguit 10, hoe groot het getal ook is.", "The number of additions equals the number of lights that shine in the second number. For a 10-bit number that is at most 10, however big the number is."],
      maker: ["Steeds optellen kost tijd die meegroeit met de waarde van het getal; schuiven en optellen kost tijd die meegroeit met het aantal bits. Dat verschil, groeien met het getal of met het aantal cijfers, kom je bij veel rekenregels tegen.", "Repeated adding takes time that grows with the value of the number; shifting and adding takes time that grows with the number of bits. That difference, growing with the number or with the number of digits, comes up in many rules for calculating."]
    },
    {
      kop: ["Reken mee: hoe groot wordt het antwoord?", "Work it out: how big does the answer get?"],
      tekst: ["Met vier lampjes kom je tot 15. Het grootste keersommetje is dan 15 × 15 = 225. Dat past niet in vier lampjes, en ook niet in vijf of zes. Je hebt er acht nodig: daarmee kom je tot 255. Daarom heeft een keerschakeling twee keer zoveel lampjes voor het antwoord als voor elk getal dat erin gaat. Bij gewone cijfers zie je het ook: 99 × 99 is 9801, twee keer zo lang.", "With four lights you get to 15. The biggest times sum is then 15 × 15 = 225. That does not fit in four lights, nor in five or six. You need eight: with them you get to 255. That is why a multiplying circuit has twice as many lights for the answer as for each number that goes in. You see it with ordinary digits too: 99 × 99 is 9801, twice as long."],
      bouwer: ["Een getal van 4 bits is hooguit 15, dus het product is hooguit 225. Dat vraagt 8 bits, want 7 bits gaat maar tot 127. In het algemeen geeft n bits keer n bits een antwoord van 2n bits. Een processor van 64 bits zet het antwoord van een keersom daarom soms in twee registers: de lage en de hoge helft.", "A 4-bit number is at most 15, so the product is at most 225. That needs 8 bits, because 7 bits only go up to 127. In general n bits times n bits gives an answer of 2n bits. A 64-bit processor therefore sometimes puts the answer of a multiplication in two registers: the low and the high half."],
      maker: ["(2^n − 1)² = 2^(2n) − 2^(n+1) + 1 < 2^(2n), dus 2n bits volstaan altijd. x86 MUL r64 levert het 128-bit product in RDX:RAX; ARM heeft een aparte opdracht voor de lage en een voor de hoge 64 bits. Programmeertalen houden meestal alleen de lage helft, zodat een keersom stil kan overlopen als je de grootte niet controleert.", "(2^n − 1)² = 2^(2n) − 2^(n+1) + 1 < 2^(2n), so 2n bits always suffice. x86 MUL r64 delivers the 128-bit product in RDX:RAX; ARM has a separate instruction for the low and one for the high 64 bits. Programming languages usually keep only the low half, so a multiplication can silently overflow if you do not check the size."]
    }
  ],
  proef: {
    w: "keer",
    kop: ["Reken keer, stap voor stap", "Multiply, step by step"],
    tekst: ["Kies twee getallen en druk op Tel op tot de teller op 0 staat. Probeer daarna Schuif naar links.", "Choose two numbers and press Add until the counter is at 0. Then try Shift left."],
    opdracht: ["Reken 3 × 5 uit, stap voor stap.", "Work out 3 × 5, step by step."]
  },
  vragen: [
    {
      q: ["Hoe reken je 4 × 3 met alleen een opteller?", "How do you work out 4 × 3 with only an adder?"],
      opts: [
        ["Tel vier keer 3 op", "Add 3 four times"],
        ["Tel 4 en 3 op", "Add 4 and 3"],
        ["Dat kan niet", "That is not possible"],
        ["Tel 3 en 3 op, en tel daarna één keer 4 erbij", "Add 3 and 3, then add 4 once"]
      ],
      a: 0,
      why: ["3 + 3 + 3 + 3 = 12. De teller zorgt dat het precies vier keer gebeurt.", "3 + 3 + 3 + 3 = 12. The counter makes sure it happens exactly four times."]
    },
    {
      q: ["Je schuift de lampjes van 5 één plek naar links. Welk getal krijg je?", "You shift the lights of 5 one place to the left. What number do you get?"],
      opts: [
        ["10", "10"],
        ["6", "6"],
        ["50", "50"],
        ["2 met rest 1", "2 remainder 1"]
      ],
      a: 0,
      why: ["Elk lampje is links twee keer zoveel waard: 5 × 2 = 10.", "Each light is worth twice as much on the left: 5 × 2 = 10."]
    },
    {
      q: ["Wanneer stopt de machine met optellen?", "When does the machine stop adding?"],
      opts: [
        ["Als de teller op 0 staat", "When the counter is at 0"],
        ["Als alle lampjes branden", "When all the lights are on"],
        ["Na tien keer", "After ten times"],
        ["Zodra het tussentotaal groter is dan 4", "As soon as the running total is bigger than 4"]
      ],
      a: 0,
      why: ["De teller telt af hoe vaak er nog opgeteld moet worden.", "The counter counts down how many more additions are needed."]
    }
  ],
  kern: [
    ["Keer is vaak optellen: 3 × 5 is 5 + 5 + 5.", "Multiplying is adding often: 3 × 5 is 5 + 5 + 5."],
    ["Een teller telt af hoe vaak er nog opgeteld moet worden.", "A counter counts down how many more additions are needed."],
    ["Keer 2 is alle lampjes één plek naar links schuiven.", "Times 2 is shifting all lights one place to the left."]
  ],
  bouw: "keer-met-de-tikker"
});
