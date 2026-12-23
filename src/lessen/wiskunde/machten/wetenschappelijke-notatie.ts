import { les } from '../../les';

export default les({
  slug: "wis-wetenschappelijke-notatie",
  titel: ["Wetenschappelijke notatie", "Scientific notation"],
  doel: ["Ontdek hoe je heel grote en heel kleine getallen kort en zonder fouten opschrijft, en hoe je ermee rekent.", "Discover how you write very large and very small numbers briefly and without mistakes, and how you calculate with them."],
  leer: ["In wetenschappelijke notatie schrijf je een getal als een getal tussen 1 en 10 maal een macht van 10, zoals 3 × 10⁸ meter per seconde voor de snelheid van licht. Een negatieve exponent maakt een getal klein.", "In scientific notation you write a number as a number between 1 and 10 times a power of 10, like 3 × 10⁸ metres per second for the speed of light. A negative exponent makes a number small."],
  kaarten: [
    {
      kop: ["Te veel nullen", "Too many zeros"],
      tekst: ["Licht gaat 300 000 000 meter per seconde. Een transistor op een nieuwe chip is een paar miljardste meter breed. Zulke getallen zijn lastig te lezen, en een nul vergeet je snel. Daarom schrijven ingenieurs ze in wetenschappelijke notatie. Het idee is simpel: je splitst een getal in twee delen. Het ene deel zegt welke cijfers erin zitten, het andere hoe groot het is. Zo kun je de lichtsnelheid en de maat van een transistor op dezelfde manier opschrijven.", "Light travels 300,000,000 metres per second. A transistor on a new chip is a few billionths of a metre wide. Such numbers are hard to read, and you easily forget a zero. That is why engineers write them in scientific notation. The idea is simple: you split a number into two parts. One part says which digits are in it, the other how big it is. That way you can write the speed of light and the size of a transistor in the same way."],
      bouwer: ["In wetenschappelijke notatie wordt 300 000 000 dan 3 × 10⁸. Je ziet meteen: een 3 met acht nullen erachter.", "In scientific notation 300,000,000 becomes 3 × 10⁸. You see straight away: a 3 with eight zeros after it."],
      maker: ["Het getal voor de macht staat altijd tussen 1 en 10. Zo is er maar één manier om een getal te schrijven: 30 × 10⁷ is goed gerekend, maar geen nette notatie.", "The number in front of the power is always between 1 and 10. That way there is only one way to write a number: 30 × 10⁷ is correctly calculated, but not tidy notation."]
    },
    {
      kop: ["Een getal tussen 1 en 10", "A number between 1 and 10"],
      tekst: ["Zo werkt het: zet de komma achter het eerste cijfer dat geen nul is, en tel hoeveel plekken hij is verschoven. 4 700 000 wordt 4,7 × 10⁶, want de komma schoof zes plekken naar links. Zo schrijf je elk groot getal kort en precies. Terug gaat het net zo. Bij 6,02 × 10⁴ schuif je de komma vier plekken naar rechts en vul je lege plekken met nullen: 60 200. Probeer het zelf met het aantal mensen op aarde: ruim 8 miljard is 8 × 10⁹.", "This is how it works: put the decimal point after the first digit that is not zero, and count how many places it has moved. 4,700,000 becomes 4.7 × 10⁶, because the decimal point moved six places to the left. That way you write any big number briefly and exactly. Going back works the same way. With 6.02 × 10⁴ you move the point four places to the right and fill empty places with zeros: 60,200. Try it yourself with the number of people on earth: just over 8 billion is 8 × 10⁹."],
      bouwer: ["De aarde weegt zo’n 6 000 000 000 000 000 000 000 000 kilo. In wetenschappelijke notatie is dat 6 × 10²⁴ kilo: de komma schuift 24 plekken.", "The Earth weighs about 6,000,000,000,000,000,000,000,000 kilos. In scientific notation that is 6 × 10²⁴ kilos: the decimal point moves 24 places."],
      maker: ["Ook rekenen gaat zo snel. Drie maal 10⁸ keer twee maal 10³ is zes maal 10¹¹: vermenigvuldig de gewone getallen en tel de exponenten op.", "Calculating gets quick this way too. Three times 10⁸ times two times 10³ is six times 10¹¹: multiply the ordinary numbers and add the exponents."]
    },
    {
      kop: ["Kleine getallen", "Small numbers"],
      tekst: ["Voor kleine getallen gebruik je een negatieve exponent. Een duizendste is 10⁻³, een miljardste 10⁻⁹. Een transistor van 5 nanometer is 5 × 10⁻⁹ meter. De min zegt: de komma schoof naar rechts in plaats van naar links. Een min in de exponent maakt het getal dus niet negatief, alleen klein. 5 × 10⁻⁹ is nog steeds meer dan nul. Hoe groter het getal achter de min, hoe kleiner het is: 10⁻⁹ is duizend keer kleiner dan 10⁻⁶.", "For small numbers you use a negative exponent. A thousandth is 10⁻³, a billionth 10⁻⁹. A 5 nanometre transistor is 5 × 10⁻⁹ metres. The minus says: the decimal point moved to the right instead of to the left. So a minus in the exponent does not make the number negative, only small. 5 × 10⁻⁹ is still more than zero. The bigger the number after the minus, the smaller it is: 10⁻⁹ is a thousand times smaller than 10⁻⁶."],
      bouwer: ["0,00025 seconde wordt 2,5 × 10⁻⁴ seconde: de komma schuift vier plekken naar rechts, tot hij achter de 2 staat.", "0.00025 seconds becomes 2.5 × 10⁻⁴ seconds: the decimal point moves four places to the right, until it is behind the 2."],
      maker: ["Een processor van 3 GHz doet één tik in ongeveer 3,3 × 10⁻¹⁰ seconde. In die tijd komt licht maar zo’n 10 centimeter ver.", "A 3 GHz processor does one tick in about 3.3 × 10⁻¹⁰ seconds. In that time light only gets about 10 centimetres."]
    },
    {
      kop: ["Op je rekenmachine", "On your calculator"],
      tekst: ["Een rekenmachine of spreadsheet laat 3 × 10⁸ vaak zien als 3E8. De E betekent maal 10 tot de macht. 2,5E-4 is dus 2,5 × 10⁻⁴. Zie je zo’n E in een uitkomst, dan is het getal heel groot of heel klein. Probeer het maar: vermenigvuldig op je telefoon een paar keer 999 999 met zichzelf. Zodra het antwoord niet meer op het scherm past, springt de rekenmachine over op de E. Het is dus geen foutmelding, al denken veel mensen dat wel.", "A calculator or spreadsheet often shows 3 × 10⁸ as 3E8. The E means times 10 to the power. 2.5E-4 is therefore 2.5 × 10⁻⁴. If you see such an E in an answer, the number is very big or very small. Just try it: on your phone, multiply 999,999 by itself a few times. As soon as the answer no longer fits on the screen, the calculator switches to the E. So it is not an error message, although many people think it is."],
      bouwer: ["In programmeertalen schrijf je het ook zo, met een kleine e. Een computer bewaart zulke getallen als een getal en een exponent, net als jij op papier.", "In programming languages you write it like that too, with a small e. A computer stores such numbers as a number and an exponent, just like you do on paper."],
      maker: ["Een computer doet dit vaak met 64 bits: 52 bits voor de cijfers, 11 voor de exponent en 1 voor plus of min. Zo past alles van 10⁻³⁰⁸ tot 10³⁰⁸ erin, met ongeveer 16 cijfers die kloppen.", "A computer often does this with 64 bits: 52 bits for the digits, 11 for the exponent and 1 for plus or minus. That way everything from 10⁻³⁰⁸ to 10³⁰⁸ fits in, with about 16 digits that are right."]
    },
    {
      kop: ["Ordes van grootte", "Orders of magnitude"],
      tekst: ["Met wetenschappelijke notatie zie je in één oogopslag hoe ver dingen uit elkaar liggen. Een mens is ongeveer 10⁰ meter, een cel 10⁻⁵, een transistor 10⁻⁸ en de aarde 10⁷ meter breed. Elke stap in de exponent is tien keer zo groot of zo klein. Trek je de exponenten van elkaar af, dan weet je het verschil. De aarde is 10⁷ en een mens 10⁰: zeven stappen, dus tien miljoen mensen op een rij liggen ongeveer zo lang als de aarde breed is.", "With scientific notation you see at a glance how far apart things are. A person is about 10⁰ metres, a cell 10⁻⁵, a transistor 10⁻⁸ and the Earth 10⁷ metres across. Every step in the exponent is ten times as big or as small. If you subtract the exponents, you know the difference. The earth is 10⁷ and a person 10⁰: seven steps, so ten million people lying in a row are about as long as the earth is wide."],
      bouwer: ["Zo’n stap van tien keer heet een orde van grootte. Een schatting die een orde van grootte mis is, zit er tien keer naast.", "Such a step of ten times is called an order of magnitude. An estimate that is an order of magnitude off is ten times wrong."],
      maker: ["Ingenieurs rekenen vaak eerst alleen met ordes van grootte. Klopt de uitkomst daar niet, dan heeft precies rekenen geen zin.", "Engineers often first calculate only with orders of magnitude. If the answer does not work out there, exact calculating makes no sense."]
    },
    {
      kop: ["Rekenen met machten", "Calculating with powers"],
      tekst: ["Wetenschappelijke notatie maakt ook rekenen makkelijker. Licht gaat 3 × 10⁸ meter per seconde en doet er zo’n 500 seconden over om van de zon hier te komen. Hoe ver is de zon? Vermenigvuldig de gewone getallen, 3 keer 5 is 15, en tel de exponenten op, 8 plus 2 is 10. Dat geeft 15 × 10¹⁰, ofwel 1,5 × 10¹¹ meter. Met alle nullen uitgeschreven had je een lange rij cijfers moeten overschrijven. Nu paste de hele som in je hoofd.", "Scientific notation also makes calculating easier. Light travels 3 × 10⁸ metres per second and takes about 500 seconds to get here from the sun. How far away is the sun? Multiply the ordinary numbers, 3 times 5 is 15, and add the exponents, 8 plus 2 is 10. That gives 15 × 10¹⁰, or 1.5 × 10¹¹ metres. Written out with all the zeros you would have had to copy a long row of digits. Now the whole sum fitted in your head."],
      heel: ['bouwer'], bouwer: ["Bij vermenigvuldigen tel je exponenten op, bij delen trek je ze af: 10⁸ / 10³ = 10⁵. Komt er voor de komma meer dan één cijfer uit, schuif dan de komma en verhoog de exponent: 15 × 10¹⁰ wordt 1,5 × 10¹¹.", "When multiplying you add exponents, when dividing you subtract them: 10⁸ / 10³ = 10⁵. If you get more than one digit before the decimal point, shift the point and raise the exponent: 15 × 10¹⁰ becomes 1.5 × 10¹¹."],
      maker: ["Optellen gaat alleen bij gelijke exponenten: 3 × 10⁵ + 4 × 10⁴ = 3 × 10⁵ + 0,4 × 10⁵ = 3,4 × 10⁵. Een computer slaat zulke getallen op als drijvende komma: een mantisse en een exponent van 2, en hij schuift bij het optellen ook eerst de mantisse.", "Adding only works with equal exponents: 3 × 10⁵ + 4 × 10⁴ = 3 × 10⁵ + 0.4 × 10⁵ = 3.4 × 10⁵. A computer stores such numbers as floating point: a mantissa and an exponent of 2, and when adding it also shifts the mantissa first."]
    },
    {
      kop: ["Hoe precies is een getal?", "How precise is a number?"],
      tekst: ["Staat er dat de zon 150 000 000 kilometer ver is, dan weet je niet of iemand dat tot op de kilometer heeft gemeten. In wetenschappelijke notatie zie je het wel. 1,5 × 10⁸ kilometer zegt: twee cijfers zeker. 1,496 × 10⁸ zegt: vier cijfers zeker. Het aantal cijfers voor de macht vertelt hoe precies het getal is. Een weegschaal die 70,0 kilo aangeeft, belooft dus meer dan een die 70 zegt: hij kijkt ook naar het cijfer achter de komma.", "If it says the sun is 150,000,000 kilometres away, you do not know whether someone measured that to the kilometre. In scientific notation you can see it. 1.5 × 10⁸ kilometres says: two digits certain. 1.496 × 10⁸ says: four digits certain. The number of digits before the power tells you how precise the number is. So a scale that shows 70.0 kilos promises more than one that says 70: it also looks at the digit after the point."],
      bouwer: ["Die cijfers heten significante cijfers. Reken je met gemeten getallen, dan is de uitkomst niet preciezer dan het minst precieze getal. 3,0 keer 1,234 geef je dus als 3,7, niet als 3,702.", "Those digits are called significant figures. When you calculate with measured numbers, the result is not more precise than the least precise number. So 3.0 times 1.234 is given as 3.7, not as 3.702."],
      maker: ["Bij vermenigvuldigen bepaalt het kleinste aantal significante cijfers de uitkomst, bij optellen het laatste gemeenschappelijke decimaal. Een double in een computer heeft zo’n 15 tot 16 significante cijfers; meer precisie in een uitkomst tonen dan de meting had, wekt een schijnnauwkeurigheid.", "When multiplying, the smallest number of significant figures decides the result, when adding the last shared decimal place. A double in a computer has some 15 to 16 significant figures; showing more precision in a result than the measurement had creates a false precision."]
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
