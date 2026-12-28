import { les } from '../../les.ts';

export default les({
  slug: "wis-machten-van-twee",
  titel: ["Machten van 2: bits en bytes", "Powers of 2: bits and bytes"],
  doel: ["Ontdek waarom elk extra bit het aantal mogelijkheden verdubbelt, en hoe je uitrekent hoeveel bits je nodig hebt.", "Discover why every extra bit doubles the number of possibilities, and how you work out how many bits you need."],
  leer: ["Elk extra bit verdubbelt het aantal mogelijkheden. Met n bits maak je 2 tot de macht n verschillende getallen: 8 bits geven 256, 24 bits ruim 16 miljoen kleuren. 2¹⁰ is 1024, ongeveer duizend.", "Every extra bit doubles the number of possibilities. With n bits you make 2 to the power n different numbers: 8 bits give 256, 24 bits over 16 million colours. 2¹⁰ is 1024, about a thousand."],
  kaarten: [
    {
      kop: ["Elk bit verdubbelt", "Every bit doubles"],
      tekst: ["Eén lampje kan aan of uit: twee mogelijkheden. Twee lampjes geven er vier: uit en uit, uit en aan, aan en uit, aan en aan. Drie lampjes geven er acht. Elk lampje erbij verdubbelt het aantal. In een computer heet zo’n lampje een bit. Dat gaat hard. Met acht lampjes heb je al 256 patronen, met twintig ruim een miljoen. De reden is simpel: bij elk patroon dat je al had, kan het nieuwe lampje aan of uit zijn, dus je krijgt alles twee keer.", "One light can be on or off: two possibilities. Two lights give four: off and off, off and on, on and off, on and on. Three lights give eight. Every extra light doubles the number. In a computer such a light is called a bit. That goes fast. With eight lights you already have 256 patterns, with twenty more than a million. The reason is simple: for every pattern you already had, the new light can be on or off, so you get everything twice."],
      bouwer: ["Met n bits maak je 2 × 2 × 2 enzovoort, n keer, verschillende getallen. Bij 8 bits is dat 256: genoeg voor de getallen 0 tot en met 255.", "With n bits you make 2 × 2 × 2 and so on, n times, different numbers. With 8 bits that is 256: enough for the numbers 0 up to and including 255."],
      maker: ["Het grootste getal met n bits is 2ⁿ − 1, omdat je ook bij 0 begint. Een byte gaat dus tot 255, en een getal van 16 bits tot 65 535.", "The biggest number with n bits is 2ⁿ − 1, because you also start at 0. A byte therefore goes up to 255, and a 16-bit number up to 65,535."]
    },
    {
      kop: ["Een macht schrijf je kort", "You write a power briefly"],
      tekst: ["Steeds met hetzelfde getal vermenigvuldigen schrijf je kort als een macht. Acht keer 2 met zichzelf vermenigvuldigd is 2⁸, twee tot de macht acht: 256. Het kleine getal rechtsboven heet de exponent. Het zegt hoe vaak je vermenigvuldigt. Verwar het niet met keer: 2⁸ is niet 2 × 8 = 16, maar 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2. Het rijtje 2, 4, 8, 16, 32, 64, 128, 256 kom je in de computerwereld overal tegen, van geheugen tot schermen.", "Multiplying by the same number again and again is written briefly as a power. 2 multiplied by itself eight times is 2⁸, two to the power eight: 256. The small number at the top right is called the exponent. It says how often you multiply. Do not confuse it with times: 2⁸ is not 2 × 8 = 16, but 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2. You meet the row 2, 4, 8, 16, 32, 64, 128, 256 everywhere in the computer world, from memory to screens."],
      bouwer: ["2¹⁰ is 1024. Dat ligt zo dicht bij 1000 dat computers het lang een kilobyte noemden. Daarom lijkt een schijf van 1 terabyte op je laptop wat kleiner: de computer telt met 1024.", "2¹⁰ is 1024. That is so close to 1000 that computers long called it a kilobyte. That is why a 1 terabyte disk looks a bit smaller on your laptop: the computer counts with 1024."],
      maker: ["Een schijf van 1 terabyte heeft 10¹² bytes. De computer deelt drie keer door 1024 en laat zo’n 931 gigabyte zien. Er is niets kwijt: het is dezelfde hoeveelheid in een andere maat.", "A 1 terabyte disk has 10¹² bytes. The computer divides by 1024 three times and shows about 931 gigabytes. Nothing is missing: it is the same amount in a different measure."]
    },
    {
      kop: ["Kleuren op je scherm", "Colours on your screen"],
      tekst: ["Een pixel op je scherm mengt rood, groen en blauw. Elke kleur heeft 8 bits, dus 256 standen. Samen is dat 256 × 256 × 256 = 2²⁴: ruim 16,7 miljoen kleuren. Dat zijn meer kleuren dan je ogen uit elkaar kunnen houden. Rood is 255 rood, 0 groen en 0 blauw. Geel is 255 rood en 255 groen. Staan alle drie op 255, dan zie je wit, en op 0 is de pixel zwart. Elke kleur op je scherm is dus niets anders dan drie getallen.", "A pixel on your screen mixes red, green and blue. Each colour has 8 bits, so 256 settings. Together that is 256 × 256 × 256 = 2²⁴: over 16.7 million colours. That is more colours than your eyes can tell apart. Red is 255 red, 0 green and 0 blue. Yellow is 255 red and 255 green. If all three are at 255 you see white, and at 0 the pixel is black. So every colour on your screen is nothing more than three numbers."],
      bouwer: ["Je telt de bits op en neemt dan de macht: 8 + 8 + 8 = 24 bits, en 2²⁴ mogelijkheden. Exponenten optellen is hetzelfde als machten met elkaar vermenigvuldigen.", "You add up the bits and then take the power: 8 + 8 + 8 = 24 bits, and 2²⁴ possibilities. Adding exponents is the same as multiplying powers together."],
      maker: ["Schermen voor foto’s en films gebruiken soms 10 bits per kleur: 2³⁰, ruim een miljard kleuren. Dan zie je geen streepjes meer in een lucht die langzaam van licht naar donker blauw gaat.", "Screens for photos and films sometimes use 10 bits per colour: 2³⁰, over a billion colours. Then you no longer see stripes in a sky that slowly goes from light to dark blue."]
    },
    {
      kop: ["Hoeveel bits heb je nodig?", "How many bits do you need?"],
      tekst: ["Wil je 26 letters uit elkaar houden, hoeveel bits heb je dan nodig? Met 4 bits maak je 16 getallen, te weinig. Met 5 bits maak je er 32, genoeg. Zo kies je altijd: het kleinste aantal bits waarvan de macht van 2 groot genoeg is. Tel ook mee wat je nog vergeet. Wil je hoofdletters, kleine letters en cijfers, dan zijn dat er 26 plus 26 plus 10: samen 62. Dan heb je 6 bits nodig, want die geven 64 mogelijkheden. Er blijven er maar twee over voor een punt en een spatie.", "If you want to tell 26 letters apart, how many bits do you need? With 4 bits you make 16 numbers, too few. With 5 bits you make 32, enough. That is how you always choose: the smallest number of bits whose power of 2 is big enough. Also count what you might forget. If you want capitals, small letters and digits, that is 26 plus 26 plus 10: 62 together. Then you need 6 bits, because those give 64 possibilities. Only two are left, for a full stop and a space."],
      bouwer: ["Voor 100 verschillende waarden heb je 7 bits nodig, want 2⁶ is 64 en 2⁷ is 128. Voor een miljoen heb je 20 bits nodig: 2²⁰ is 1 048 576.", "For 100 different values you need 7 bits, because 2⁶ is 64 and 2⁷ is 128. For a million you need 20 bits: 2²⁰ is 1,048,576."],
      maker: ["Elk bit erbij verdubbelt, dus elke 10 bits erbij is ongeveer keer 1000. Daarom is 20 bits ongeveer een miljoen, 30 bits een miljard en 40 bits duizend miljard.", "Every extra bit doubles, so every 10 extra bits is about times 1000. That is why 20 bits is about a million, 30 bits a billion and 40 bits a thousand billion."]
    },
    {
      kop: ["Grenzen die je tegenkomt", "Limits you run into"],
      tekst: ["Gewone internetadressen zijn 32 bits lang. Dat geeft 2³², bijna 4,3 miljard adressen. Toen er meer apparaten dan adressen kwamen, was een nieuwe soort nodig, met 128 bits. Zo’n grens in de techniek komt bijna altijd van een macht van 2. Oude spelcomputers rekenden met 8 bits. Daarom kon je in sommige spellen nooit meer dan 255 munten hebben: het vakje in het geheugen was gewoon vol. Wie nu iets ontwerpt, kiest liever te ruim dan te krap.", "Ordinary internet addresses are 32 bits long. That gives 2³², almost 4.3 billion addresses. When there were more devices than addresses, a new kind was needed, with 128 bits. Such a limit in technology almost always comes from a power of 2. Old game computers worked with 8 bits. That is why in some games you could never have more than 255 coins: the box in memory was simply full. Anyone designing something now prefers too roomy over too tight."],
      bouwer: ["Een teller van 32 bits gaat tot bijna 4,3 miljard. Telt hij elke milliseconde één verder, dan is hij na zo’n 50 dagen vol en springt hij terug naar 0. Zo’n fout heeft echte apparaten laten vastlopen.", "A 32-bit counter goes up to almost 4.3 billion. If it counts one further every millisecond, it is full after about 50 days and jumps back to 0. Such a mistake has made real devices freeze."],
      maker: ["Met 128 bits zijn er 2¹²⁸ adressen, een getal van 39 cijfers. Dat is ruim genoeg voor elk apparaat dat ooit gemaakt wordt, en nog heel veel meer.", "With 128 bits there are 2¹²⁸ addresses, a number of 39 digits. That is more than enough for every device that will ever be made, and a great many more."]
    },
    {
      kop: ["Rijst op een schaakbord", "Rice on a chessboard"],
      tekst: ["Een oud verhaal: iemand vraagt als beloning één rijstkorrel op het eerste vakje van een schaakbord, twee op het tweede, vier op het derde, en zo steeds het dubbele. Dat klinkt bescheiden. Maar op het laatste vakje, het 64e, liggen meer korrels dan er in honderden jaren op de hele wereld rijst groeit. De eerste rij vakjes is nog te doen: het achtste vakje heeft maar 128 korrels.", "An old story: someone asks as a reward for one grain of rice on the first square of a chessboard, two on the second, four on the third, and so on, always double. That sounds modest. But on the last square, the 64th, there are more grains than the whole world grows in hundreds of years of rice. The first row of squares is still manageable: the eighth square only has 128 grains."],
      bouwer: ["Op vakje n liggen 2ⁿ⁻¹ korrels. Het laatste vakje heeft 2⁶³ korrels, ongeveer 9 × 10¹⁸. Alle vakjes samen zijn 2⁶⁴ − 1: precies het grootste getal dat in 64 bits past.", "Square n holds 2ⁿ⁻¹ grains. The last square has 2⁶³ grains, about 9 × 10¹⁸. All squares together are 2⁶⁴ − 1: exactly the largest number that fits in 64 bits."],
      maker: ["2⁶⁴ − 1 ≈ 1,8 × 10¹⁹. Met zo’n 25 milligram per korrel is dat ruim 4 × 10¹¹ ton, honderden keren de wereldoogst van een jaar. De som 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 is ook waarom een teller van n bits na 2ⁿ − 1 weer op nul springt.", "2⁶⁴ − 1 ≈ 1.8 × 10¹⁹. At some 25 milligrams per grain that is over 4 × 10¹¹ tonnes, hundreds of times the world harvest of a year. The sum 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 is also why an n-bit counter jumps back to zero after 2ⁿ − 1."]
    },
    {
      kop: ["Tellen op je vingers", "Counting on your fingers"],
      tekst: ["Met tien vingers tel je normaal tot tien. Maar laat elke vinger een bit zijn: omhoog is aan, omlaag is uit. De duim is 1, de wijsvinger 2, de middelvinger 4, en zo verdubbelt het per vinger. Dan tel je met twee handen tot 1023. Met dezelfde tien vingers kom je honderd keer zo ver. Probeer het getal 5: duim en middelvinger omhoog, want 1 plus 4 is 5. Voor 6 zijn het de wijsvinger en de middelvinger.", "With ten fingers you normally count to ten. But let every finger be a bit: up is on, down is off. The thumb is 1, the index finger 2, the middle finger 4, and so it doubles per finger. Then you count to 1023 with two hands. With the same ten fingers you get a hundred times as far. Try the number 5: thumb and middle finger up, because 1 plus 4 is 5. For 6 it is the index finger and the middle finger."],
      bouwer: ["Tien vingers zijn tien bits, dus 2¹⁰ = 1024 standen, van 0 tot 1023. Zo werkt elk binair getal: de plek van een bit bepaalt zijn waarde, en elke plek naar links is twee keer zoveel waard.", "Ten fingers are ten bits, so 2¹⁰ = 1024 states, from 0 to 1023. Every binary number works like this: the position of a bit decides its value, and every position to the left is worth twice as much."],
      maker: ["Gewone vingertelling is een eenheidscode: elke stand gebruikt een vinger meer, dus n vingers geven n + 1 standen. Binair geeft 2ⁿ standen. Dat verschil tussen lineair en exponentieel is waarom een getal van 64 bits tot ruim 18 triljoen gaat, terwijl een eenheidscode daar 18 triljoen draadjes voor nodig zou hebben.", "Ordinary finger counting is a unary code: every state uses one more finger, so n fingers give n + 1 states. Binary gives 2ⁿ states. That difference between linear and exponential is why a 64-bit number reaches over 18 quintillion, while a unary code would need 18 quintillion wires for that."]
    }
  ],
  proef: {
    w: "wisBits",
    kop: ["Hoeveel bits?", "How many bits?"],
    tekst: ["Schuif het aantal bits. Je ziet hoeveel verschillende getallen je ermee maakt. Zoek steeds het kleinste aantal bits dat genoeg is.", "Slide the number of bits. You see how many different numbers you make with them. Each time, find the smallest number of bits that is enough."],
    opdracht: ["Vind het kleinste aantal bits bij alle drie de vragen.", "Find the smallest number of bits for all three questions."]
  },
  vragen: [
    {
      q: ["Hoeveel verschillende getallen maak je met 4 bits?", "How many different numbers do you make with 4 bits?"],
      opts: [["4", "4"], ["8", "8"], ["16", "16"], ["32", "32"]],
      a: 2,
      why: ["2 × 2 × 2 × 2 = 16: de getallen 0 tot en met 15.", "2 × 2 × 2 × 2 = 16: the numbers 0 up to and including 15."]
    },
    {
      q: ["Je wilt 500 verschillende waarden opslaan. Hoeveel bits heb je minstens nodig?", "You want to store 500 different values. How many bits do you need at least?"],
      opts: [["8", "8"], ["9", "9"], ["10", "10"], ["500", "500"]],
      a: 1,
      why: ["2⁸ is 256, te weinig. 2⁹ is 512, genoeg.", "2⁸ is 256, too few. 2⁹ is 512, enough."]
    },
    {
      q: ["Zet op volgorde, van weinig naar veel mogelijkheden.", "Put in order, from few to many possibilities."],
      opts: [
        ["Een getal van 8 bits", "A number of 8 bits"],
        ["Een getal van 16 bits", "A number of 16 bits"],
        ["Een kleur van 24 bits", "A colour of 24 bits"],
        ["Een internetadres van 32 bits", "An internet address of 32 bits"]
      ],
      why: ["256, 65 536, ruim 16 miljoen en bijna 4,3 miljard: elk bit erbij verdubbelt.", "256, 65,536, over 16 million and almost 4.3 billion: every extra bit doubles."],
      kind: "order"
    }
  ],
  kern: [
    ["Elk bit erbij verdubbelt het aantal mogelijkheden.", "Every extra bit doubles the number of possibilities."],
    ["Met n bits maak je 2ⁿ verschillende getallen: 8 bits geven 256.", "With n bits you make 2ⁿ different numbers: 8 bits give 256."],
    ["2¹⁰ is 1024, ongeveer duizend: elke 10 bits erbij is ongeveer keer 1000.", "2¹⁰ is 1024, about a thousand: every 10 extra bits is about times 1000."]
  ]
});
