import { les } from '../../les';

export default les({
  slug: "wis-wetenschappelijke-notatie",
  titel: ["Wetenschappelijke notatie", "Scientific notation"],
  doel: ["Ontdek hoe je heel grote en heel kleine getallen kort en zonder fouten opschrijft, en hoe je ermee rekent.", "Discover how you write very large and very small numbers briefly and without mistakes, and how you calculate with them."],
  leer: ["In wetenschappelijke notatie schrijf je een getal als een getal tussen 1 en 10 maal een macht van 10, zoals 3 × 10⁸ meter per seconde voor de snelheid van licht. Een negatieve exponent maakt een getal klein.", "In scientific notation you write a number as a number between 1 and 10 times a power of 10, like 3 × 10⁸ metres per second for the speed of light. A negative exponent makes a number small."],
  kaarten: [
    {
      kop: ["Te veel nullen", "Too many zeros"],
      tekst: ["Licht gaat 300 000 000 meter per seconde. Een transistor op een nieuwe chip is een paar miljardste meter breed. Zulke getallen zijn lastig te lezen, en een nul vergeet je snel. Daarom schrijven ingenieurs ze in wetenschappelijke notatie.", "Light travels 300,000,000 metres per second. A transistor on a new chip is a few billionths of a metre wide. Such numbers are hard to read, and you easily forget a zero. That is why engineers write them in scientific notation."],
      bouwer: ["In wetenschappelijke notatie wordt 300 000 000 dan 3 × 10⁸. Je ziet meteen: een 3 met acht nullen erachter.", "In scientific notation 300,000,000 becomes 3 × 10⁸. You see straight away: a 3 with eight zeros after it."],
      maker: ["Het getal voor de macht staat altijd tussen 1 en 10. Zo is er maar één manier om een getal te schrijven: 30 × 10⁷ is goed gerekend, maar geen nette notatie.", "The number in front of the power is always between 1 and 10. That way there is only one way to write a number: 30 × 10⁷ is correctly calculated, but not tidy notation."]
    },
    {
      kop: ["Een getal tussen 1 en 10", "A number between 1 and 10"],
      tekst: ["Zo werkt het: zet de komma achter het eerste cijfer dat geen nul is, en tel hoeveel plekken hij is verschoven. 4 700 000 wordt 4,7 × 10⁶, want de komma schoof zes plekken naar links. Zo schrijf je elk groot getal kort en precies.", "This is how it works: put the decimal point after the first digit that is not zero, and count how many places it has moved. 4,700,000 becomes 4.7 × 10⁶, because the decimal point moved six places to the left. That way you write any big number briefly and exactly."],
      bouwer: ["De aarde weegt zo’n 6 000 000 000 000 000 000 000 000 kilo. In wetenschappelijke notatie is dat 6 × 10²⁴ kilo: de komma schuift 24 plekken.", "The Earth weighs about 6,000,000,000,000,000,000,000,000 kilos. In scientific notation that is 6 × 10²⁴ kilos: the decimal point moves 24 places."],
      maker: ["Ook rekenen gaat zo snel. Drie maal 10⁸ keer twee maal 10³ is zes maal 10¹¹: vermenigvuldig de gewone getallen en tel de exponenten op.", "Calculating gets quick this way too. Three times 10⁸ times two times 10³ is six times 10¹¹: multiply the ordinary numbers and add the exponents."]
    },
    {
      kop: ["Kleine getallen", "Small numbers"],
      tekst: ["Voor kleine getallen gebruik je een negatieve exponent. Een duizendste is 10⁻³, een miljardste 10⁻⁹. Een transistor van 5 nanometer is 5 × 10⁻⁹ meter. De min zegt: de komma schoof naar rechts in plaats van naar links.", "For small numbers you use a negative exponent. A thousandth is 10⁻³, a billionth 10⁻⁹. A 5 nanometre transistor is 5 × 10⁻⁹ metres. The minus says: the decimal point moved to the right instead of to the left."],
      bouwer: ["0,00025 seconde wordt 2,5 × 10⁻⁴ seconde: de komma schuift vier plekken naar rechts, tot hij achter de 2 staat.", "0.00025 seconds becomes 2.5 × 10⁻⁴ seconds: the decimal point moves four places to the right, until it is behind the 2."],
      maker: ["Een processor van 3 GHz doet één tik in ongeveer 3,3 × 10⁻¹⁰ seconde. In die tijd komt licht maar zo’n 10 centimeter ver.", "A 3 GHz processor does one tick in about 3.3 × 10⁻¹⁰ seconds. In that time light only gets about 10 centimetres."]
    },
    {
      kop: ["Op je rekenmachine", "On your calculator"],
      tekst: ["Een rekenmachine of spreadsheet laat 3 × 10⁸ vaak zien als 3E8. De E betekent maal 10 tot de macht. 2,5E-4 is dus 2,5 × 10⁻⁴. Zie je zo’n E in een uitkomst, dan is het getal heel groot of heel klein.", "A calculator or spreadsheet often shows 3 × 10⁸ as 3E8. The E means times 10 to the power. 2.5E-4 is therefore 2.5 × 10⁻⁴. If you see such an E in an answer, the number is very big or very small."],
      bouwer: ["In programmeertalen schrijf je het ook zo, met een kleine e. Een computer bewaart zulke getallen als een getal en een exponent, net als jij op papier.", "In programming languages you write it like that too, with a small e. A computer stores such numbers as a number and an exponent, just like you do on paper."],
      maker: ["Een computer doet dit vaak met 64 bits: 53 bits voor de cijfers, 11 voor de exponent en 1 voor plus of min. Zo past alles van 10⁻³⁰⁸ tot 10³⁰⁸ erin, met ongeveer 16 cijfers die kloppen.", "A computer often does this with 64 bits: 53 bits for the digits, 11 for the exponent and 1 for plus or minus. That way everything from 10⁻³⁰⁸ to 10³⁰⁸ fits in, with about 16 digits that are right."]
    },
    {
      kop: ["Ordes van grootte", "Orders of magnitude"],
      tekst: ["Met wetenschappelijke notatie zie je in één oogopslag hoe ver dingen uit elkaar liggen. Een mens is ongeveer 10⁰ meter, een cel 10⁻⁵, een transistor 10⁻⁸ en de aarde 10⁷ meter breed. Elke stap in de exponent is tien keer zo groot of zo klein.", "With scientific notation you see at a glance how far apart things are. A person is about 10⁰ metres, a cell 10⁻⁵, a transistor 10⁻⁸ and the Earth 10⁷ metres across. Every step in the exponent is ten times as big or as small."],
      bouwer: ["Zo’n stap van tien keer heet een orde van grootte. Een schatting die een orde van grootte mis is, zit er tien keer naast.", "Such a step of ten times is called an order of magnitude. An estimate that is an order of magnitude off is ten times wrong."],
      maker: ["Ingenieurs rekenen vaak eerst alleen met ordes van grootte. Klopt de uitkomst daar niet, dan heeft precies rekenen geen zin.", "Engineers often first calculate only with orders of magnitude. If the answer does not work out there, exact calculating makes no sense."]
    }
  ],
  proef: {
    w: "wisNotatie",
    kop: ["Welke macht van 10?", "Which power of 10?"],
    tekst: ["Bij elke ronde staat een getal. Kies de macht van 10 waarmee je het in wetenschappelijke notatie schrijft.", "In each round there is a number. Choose the power of 10 with which you write it in scientific notation."],
    opdracht: ["Schrijf alle vier de getallen goed.", "Write all four numbers correctly."]
  },
  vragen: [
    {
      q: ["Hoe schrijf je 52 000 000 in wetenschappelijke notatie?", "How do you write 52,000,000 in scientific notation?"],
      opts: [["52 × 10⁶", "52 × 10⁶"], ["5,2 × 10⁷", "5.2 × 10⁷"], ["5,2 × 10⁶", "5.2 × 10⁶"], ["0,52 × 10⁸", "0.52 × 10⁸"]],
      a: 1,
      why: ["De komma moet achter de 5 komen: dat is zeven plekken naar links, dus 5,2 × 10⁷.", "The decimal point has to go after the 5: that is seven places to the left, so 5.2 × 10⁷."]
    },
    {
      q: ["Wat betekent 2E-3 op een rekenmachine?", "What does 2E-3 mean on a calculator?"],
      opts: [["0,002", "0.002"], ["0,0002", "0.0002"], ["2000", "2000"], ["Min 6", "Minus 6"]],
      a: 0,
      why: ["E-3 is maal 10⁻³, een duizendste: 2 × 0,001 = 0,002.", "E-3 is times 10⁻³, a thousandth: 2 × 0.001 = 0.002."]
    },
    {
      q: ["Zet op volgorde, van klein naar groot.", "Put in order, from small to big."],
      opts: [
        ["2 × 10⁻⁹ meter", "2 × 10⁻⁹ metres"],
        ["4 × 10⁻⁶ meter", "4 × 10⁻⁶ metres"],
        ["3 × 10⁻² meter", "3 × 10⁻² metres"],
        ["1,7 × 10⁰ meter", "1.7 × 10⁰ metres"],
        ["1,3 × 10⁷ meter", "1.3 × 10⁷ metres"]
      ],
      why: ["Kijk eerst naar de exponent: −9, −6, −2, 0 en 7. Hoe hoger de exponent, hoe groter het getal.", "Look at the exponent first: −9, −6, −2, 0 and 7. The higher the exponent, the bigger the number."],
      kind: "order"
    }
  ],
  kern: [
    ["Wetenschappelijke notatie: een getal tussen 1 en 10 maal een macht van 10.", "Scientific notation: a number between 1 and 10 times a power of 10."],
    ["Een positieve exponent geeft een groot getal, een negatieve een klein getal.", "A positive exponent gives a big number, a negative one a small number."],
    ["Op een rekenmachine staat 3E8 voor 3 × 10⁸.", "On a calculator 3E8 stands for 3 × 10⁸."]
  ]
});
