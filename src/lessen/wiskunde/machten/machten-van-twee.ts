import { les } from '../../les';

export default les({
  slug: "wis-machten-van-twee",
  titel: ["Machten van 2: bits en bytes", "Powers of 2: bits and bytes"],
  doel: ["Ontdek waarom elk extra bit het aantal mogelijkheden verdubbelt, en hoe je uitrekent hoeveel bits je nodig hebt.", "Discover why every extra bit doubles the number of possibilities, and how you work out how many bits you need."],
  leer: ["Elk extra bit verdubbelt het aantal mogelijkheden. Met n bits maak je 2 tot de macht n verschillende getallen: 8 bits geven 256, 24 bits ruim 16 miljoen kleuren. 2¹⁰ is 1024, ongeveer duizend.", "Every extra bit doubles the number of possibilities. With n bits you make 2 to the power n different numbers: 8 bits give 256, 24 bits over 16 million colours. 2¹⁰ is 1024, about a thousand."],
  kaarten: [
    {
      kop: ["Elk bit verdubbelt", "Every bit doubles"],
      tekst: ["Eén lampje kan aan of uit: twee mogelijkheden. Twee lampjes geven er vier: uit en uit, uit en aan, aan en uit, aan en aan. Drie lampjes geven er acht. Elk lampje erbij verdubbelt het aantal. In een computer heet zo’n lampje een bit.", "One light can be on or off: two possibilities. Two lights give four: off and off, off and on, on and off, on and on. Three lights give eight. Every extra light doubles the number. In a computer such a light is called a bit."],
      bouwer: ["Met n bits maak je 2 × 2 × 2 enzovoort, n keer, verschillende getallen. Bij 8 bits is dat 256: genoeg voor de getallen 0 tot en met 255.", "With n bits you make 2 × 2 × 2 and so on, n times, different numbers. With 8 bits that is 256: enough for the numbers 0 up to and including 255."],
      maker: ["Het grootste getal met n bits is 2ⁿ − 1, omdat je ook bij 0 begint. Een byte gaat dus tot 255, en een getal van 16 bits tot 65 535.", "The biggest number with n bits is 2ⁿ − 1, because you also start at 0. A byte therefore goes up to 255, and a 16-bit number up to 65,535."]
    },
    {
      kop: ["Een macht schrijf je kort", "You write a power briefly"],
      tekst: ["Steeds met hetzelfde getal vermenigvuldigen schrijf je kort als een macht. Acht keer 2 met zichzelf vermenigvuldigd is 2⁸, twee tot de macht acht: 256. Het kleine getal rechtsboven heet de exponent. Het zegt hoe vaak je vermenigvuldigt.", "Multiplying by the same number again and again is written briefly as a power. 2 multiplied by itself eight times is 2⁸, two to the power eight: 256. The small number at the top right is called the exponent. It says how often you multiply."],
      bouwer: ["2¹⁰ is 1024. Dat ligt zo dicht bij 1000 dat computers het lang een kilobyte noemden. Daarom lijkt een schijf van 1 terabyte op je laptop wat kleiner: de computer telt met 1024.", "2¹⁰ is 1024. That is so close to 1000 that computers long called it a kilobyte. That is why a 1 terabyte disk looks a bit smaller on your laptop: the computer counts with 1024."],
      maker: ["Een schijf van 1 terabyte heeft 10¹² bytes. De computer deelt vier keer door 1024 en laat zo’n 931 gigabyte zien. Er is niets kwijt: het is dezelfde hoeveelheid in een andere maat.", "A 1 terabyte disk has 10¹² bytes. The computer divides by 1024 four times and shows about 931 gigabytes. Nothing is missing: it is the same amount in a different measure."]
    },
    {
      kop: ["Kleuren op je scherm", "Colours on your screen"],
      tekst: ["Een pixel op je scherm mengt rood, groen en blauw. Elke kleur heeft 8 bits, dus 256 standen. Samen is dat 256 × 256 × 256 = 2²⁴: ruim 16,7 miljoen kleuren. Dat zijn meer kleuren dan je ogen uit elkaar kunnen houden.", "A pixel on your screen mixes red, green and blue. Each colour has 8 bits, so 256 settings. Together that is 256 × 256 × 256 = 2²⁴: over 16.7 million colours. That is more colours than your eyes can tell apart."],
      bouwer: ["Je telt de bits op en neemt dan de macht: 8 + 8 + 8 = 24 bits, en 2²⁴ mogelijkheden. Exponenten optellen is hetzelfde als machten met elkaar vermenigvuldigen.", "You add up the bits and then take the power: 8 + 8 + 8 = 24 bits, and 2²⁴ possibilities. Adding exponents is the same as multiplying powers together."],
      maker: ["Schermen voor foto’s en films gebruiken soms 10 bits per kleur: 2³⁰, ruim een miljard kleuren. Dan zie je geen streepjes meer in een lucht die langzaam van licht naar donker blauw gaat.", "Screens for photos and films sometimes use 10 bits per colour: 2³⁰, over a billion colours. Then you no longer see stripes in a sky that slowly goes from light to dark blue."]
    },
    {
      kop: ["Hoeveel bits heb je nodig?", "How many bits do you need?"],
      tekst: ["Wil je 26 letters uit elkaar houden, hoeveel bits heb je dan nodig? Met 4 bits maak je 16 getallen, te weinig. Met 5 bits maak je er 32, genoeg. Zo kies je altijd: het kleinste aantal bits waarvan de macht van 2 groot genoeg is.", "If you want to tell 26 letters apart, how many bits do you need? With 4 bits you make 16 numbers, too few. With 5 bits you make 32, enough. That is how you always choose: the smallest number of bits whose power of 2 is big enough."],
      bouwer: ["Voor 100 verschillende waarden heb je 7 bits nodig, want 2⁶ is 64 en 2⁷ is 128. Voor een miljoen heb je 20 bits nodig: 2²⁰ is 1 048 576.", "For 100 different values you need 7 bits, because 2⁶ is 64 and 2⁷ is 128. For a million you need 20 bits: 2²⁰ is 1,048,576."],
      maker: ["Elk bit erbij verdubbelt, dus elke 10 bits erbij is ongeveer keer 1000. Daarom is 20 bits ongeveer een miljoen, 30 bits een miljard en 40 bits duizend miljard.", "Every extra bit doubles, so every 10 extra bits is about times 1000. That is why 20 bits is about a million, 30 bits a billion and 40 bits a thousand billion."]
    },
    {
      kop: ["Grenzen die je tegenkomt", "Limits you run into"],
      tekst: ["Gewone internetadressen zijn 32 bits lang. Dat geeft 2³², bijna 4,3 miljard adressen. Toen er meer apparaten dan adressen kwamen, was een nieuwe soort nodig, met 128 bits. Zo’n grens in de techniek komt bijna altijd van een macht van 2.", "Ordinary internet addresses are 32 bits long. That gives 2³², almost 4.3 billion addresses. When there were more devices than addresses, a new kind was needed, with 128 bits. Such a limit in technology almost always comes from a power of 2."],
      bouwer: ["Een teller van 32 bits gaat tot bijna 4,3 miljard. Telt hij elke milliseconde één verder, dan is hij na zo’n 50 dagen vol en springt hij terug naar 0. Zo’n fout heeft echte apparaten laten vastlopen.", "A 32-bit counter goes up to almost 4.3 billion. If it counts one further every millisecond, it is full after about 50 days and jumps back to 0. Such a mistake has made real devices freeze."],
      maker: ["Met 128 bits zijn er 2¹²⁸ adressen, een getal van 39 cijfers. Dat is ruim genoeg voor elk apparaat dat ooit gemaakt wordt, en nog heel veel meer.", "With 128 bits there are 2¹²⁸ addresses, a number of 39 digits. That is more than enough for every device that will ever be made, and a great many more."]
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
