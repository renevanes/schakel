import { les } from '../../les';

export default les({
  slug: "wis-machten-van-tien",
  titel: ["Machten van 10 en voorvoegsels", "Powers of 10 and prefixes"],
  doel: ["Ontdek hoe machten van 10 werken en wat kilo, mega, giga, milli, micro en nano voor een eenheid betekenen.", "Discover how powers of 10 work and what kilo, mega, giga, milli, micro and nano mean in front of a unit."],
  leer: ["10³ is 1000 en 10⁶ een miljoen: de exponent zegt hoeveel nullen er achter de 1 staan. Een voorvoegsel zoals kilo, mega of milli zet zo’n macht van 10 voor een eenheid, zodat je 4700 ohm kort schrijft als 4,7 kilo-ohm.", "10³ is 1000 and 10⁶ a million: the exponent says how many zeros follow the 1. A prefix such as kilo, mega or milli puts such a power of 10 in front of a unit, so you write 4700 ohms briefly as 4.7 kilo-ohms."],
  kaarten: [
    {
      kop: ["Nullen tellen", "Counting zeros"],
      tekst: ["10 tot de macht 3 is 10 × 10 × 10 = 1000: een 1 met drie nullen. 10⁶ is een miljoen, met zes nullen, en 10⁹ een miljard. Bij machten van 10 zegt de exponent gewoon hoeveel nullen er achter de 1 staan. Dat scheelt schrijven en vooral tellen. Is 10000000 nu een miljoen of tien miljoen? Je moet de nullen echt aanwijzen om het te weten. Bij 10⁷ staat het antwoord er gewoon: zeven nullen, dus tien miljoen.", "10 to the power 3 is 10 × 10 × 10 = 1000: a 1 with three zeros. 10⁶ is a million, with six zeros, and 10⁹ a billion. With powers of 10 the exponent simply says how many zeros follow the 1. That saves writing and above all counting. Is 10000000 a million or ten million? You really have to point at the zeros to know. With 10⁷ the answer is simply there: seven zeros, so ten million."],
      heel: ['bouwer'], bouwer: ["Daarom rekent een macht van 10 zo makkelijk. 10³ × 10⁶ is 10⁹: duizend maal een miljoen is een miljard. Je telt de nullen op.", "That is why a power of 10 is so easy to calculate with. 10³ × 10⁶ is 10⁹: a thousand times a million is a billion. You add up the zeros."],
      maker: ["Een negatieve exponent betekent delen. 10⁻³ is 1 ÷ 1000, een duizendste, en 10⁰ is 1. Elke stap omlaag in de exponent is een keer delen door 10.", "A negative exponent means dividing. 10⁻³ is 1 ÷ 1000, a thousandth, and 10⁰ is 1. Every step down in the exponent is dividing by 10 once more."]
    },
    {
      kop: ["Kilo, mega en giga", "Kilo, mega and giga"],
      tekst: ["Voor grote getallen zet je een voorvoegsel voor de eenheid. Kilo is duizend: een kilometer is 1000 meter, een kilowatt 1000 watt. Mega is een miljoen en giga een miljard. Een processor van 3 gigahertz tikt 3 miljard keer per seconde. Je gebruikt ze al zonder erbij na te denken. Een kilo suiker is eigenlijk een kilogram, dus 1000 gram. Een foto van 3 megabyte is 3 miljoen bytes, en een film van 3 gigabyte is dus zo groot als duizend van die foto’s.", "For big numbers you put a unit prefix in front of the unit. Kilo is a thousand: a kilometre is 1000 metres, a kilowatt 1000 watts. Mega is a million and giga a billion. A 3 gigahertz processor ticks 3 billion times per second. You already use them without thinking. A kilo of sugar is really a kilogram, so 1000 grams. A photo of 3 megabytes is 3 million bytes, and a film of 3 gigabytes is therefore as big as a thousand of those photos."],
      bouwer: ["Kilo, mega en giga passen bij elke eenheid: een megawatt, een gigabyte, een kilohertz. Een windmolen op zee levert zo’n 15 megawatt, een kerncentrale ruim een gigawatt.", "Kilo, mega and giga fit any unit: a megawatt, a gigabyte, a kilohertz. A wind turbine at sea delivers about 15 megawatts, a nuclear power station over a gigawatt."],
      maker: ["Een kleine k staat voor kilo, een grote M voor mega en een grote G voor giga. Een kleine m is juist milli. Eén letter verkeerd en je zit er een miljard keer naast.", "A small k stands for kilo, a capital M for mega and a capital G for giga. A small m is milli instead. One wrong letter and you are a billion times out."]
    },
    {
      kop: ["Milli, micro en nano", "Milli, micro and nano"],
      tekst: ["Voor kleine getallen gaat het de andere kant op. Milli is een duizendste: een milliampère is een duizendste ampère. Micro is een miljoenste en nano een miljardste. De kleinste onderdelen op een nieuwe chip zijn maar een paar nanometer groot. Hoe klein is dat? Een haar is ongeveer 80 micrometer dik. Knip je die dikte in duizend plakjes, dan is elk plakje 80 nanometer, en zelfs dat is nog veel dikker dan zo’n onderdeeltje.", "For small numbers it goes the other way. Milli is a thousandth: a milliamp is a thousandth of an amp. Micro is a millionth and nano a billionth. The smallest parts on a new chip are only a few nanometres in size. How small is that? A hair is about 80 micrometres thick. If you cut that thickness into a thousand slices, each slice is 80 nanometres, and even that is still much thicker than such a tiny part."],
      bouwer: ["Micro schrijf je met de Griekse letter µ. Een emmertje van 100 µF is 100 microfarad, en 5 µs duurt 5 miljoenste seconde.", "Micro is written with the Greek letter µ. A 100 µF bucket is 100 microfarads, and 5 µs lasts 5 millionths of a second."],
      maker: ["Een rood lampje vraagt zo’n 10 milliampère. Een slimme sensor die slaapt, gebruikt misschien 5 microampère: 2000 keer zo weinig. Zo gaat hij op één knoopcel jaren mee.", "A red light needs about 10 milliamps. A smart sensor that is asleep uses perhaps 5 microamps: 2000 times as little. That way it lasts years on one button cell."]
    },
    {
      kop: ["Omrekenen tussen voorvoegsels", "Converting between prefixes"],
      tekst: ["Op een stroomrem staat 4,7k. Dat is 4,7 kilo-ohm: 4,7 maal 1000 is 4700 ohm. Op een wifi-kastje staat 2,4 GHz: 2,4 miljard keer per seconde. Een voorvoegsel omrekenen is de komma drie plekken opschuiven. Weet je even niet welke kant op, denk dan aan iets bekends: 1 kilometer is 1000 meter. Bij een kleinere eenheid hoort een groter getal, want er passen er meer van in. Komt er een kleiner getal uit, dan schoof je verkeerd.", "A brake says 4.7k. That is 4.7 kilo-ohms: 4.7 times 1000 is 4700 ohms. A wifi box says 2.4 GHz: 2.4 billion times per second. Converting a prefix is moving the decimal point three places. If you are not sure which way to go, think of something familiar: 1 kilometre is 1000 metres. A smaller unit goes with a bigger number, because more of them fit in. If you get a smaller number, you shifted the wrong way."],
      bouwer: ["Naar een groter voorvoegsel schuif je de komma naar links: 4700 ohm is 4,7 kilo-ohm. Naar een kleiner schuif je hem naar rechts: 0,025 ampère is 25 milliampère.", "To a bigger prefix you move the decimal point to the left: 4700 ohms is 4.7 kilo-ohms. To a smaller one you move it to the right: 0.025 amps is 25 milliamps."],
      maker: ["Let op bij oppervlak en inhoud. Een vierkante kilometer is niet 1000 maar een miljoen vierkante meter, want 1000 × 1000. En een liter is 1000 milliliter.", "Watch out with area and volume. A square kilometre is not 1000 but a million square metres, because 1000 × 1000. And a litre is 1000 millilitres."]
    },
    {
      kop: ["Waarom stappen van 1000", "Why steps of 1000"],
      tekst: ["Voorvoegsels gaan in stappen van duizend. Dat past bij hoe we grote getallen uitspreken: duizend, miljoen, miljard. Een getal met een voorvoegsel blijft daardoor kort, meestal tussen 1 en 1000, en je ziet in één oogopslag hoe groot het ongeveer is. Vergelijk 0,000047 farad met 47 microfarad. Het is precies hetzelfde, maar het tweede kun je hardop zeggen en onthouden. Daarom kiezen makers het voorvoegsel waarbij het getal het prettigst leest.", "Prefixes go in steps of a thousand. That fits how we say big numbers: thousand, million, billion. A number with a prefix therefore stays short, usually between 1 and 1000, and you see at a glance roughly how big it is. Compare 0.000047 farad with 47 microfarads. It is exactly the same, but the second you can say out loud and remember. That is why makers choose the prefix that makes the number easiest to read."],
      bouwer: ["Centi is een uitzondering: een honderdste, zoals in centimeter. In de techniek kom je verder vooral de stappen van 1000 tegen.", "Centi is an exception: a hundredth, as in centimetre. Otherwise in technology you mostly meet the steps of 1000."],
      maker: ["Tussen twee voorvoegsels zit steeds een factor 1000. Van milliampère naar ampère deel je door 1000, van megabyte naar gigabyte ook. Wie de rij kent, rekent alles om zonder rekenmachine.", "Between two prefixes there is always a factor of 1000. From milliamps to amps you divide by 1000, from megabytes to gigabytes too. Anyone who knows the row converts everything without a calculator."]
    },
    {
      kop: ["Tera, peta en exa", "Tera, peta and exa"],
      tekst: ["Na giga komt tera: duizend keer zo groot. Een grote harde schijf thuis is een paar terabyte. Weer duizend keer zo groot is peta, en daarna exa. Een groot datacenter bewaart petabytes, alle opslag op de wereld samen is vele duizenden exabytes. Elke nieuwe naam zet er weer drie nullen achter. Hoe veel dat is? Een terabyte is genoeg voor zo’n 300 000 foto’s van 3 megabyte.", "After giga comes tera: a thousand times as big. A large hard drive at home is a few terabytes. Again a thousand times as big is peta, and after that exa. A large data centre stores petabytes, all storage in the world together is many thousands of exabytes. Every new name adds another three zeros. How much is that? A terabyte is enough for about 300,000 photos of 3 megabytes."],
      bouwer: ["Tera is 10¹², peta 10¹⁵ en exa 10¹⁸. De korte letters zijn T, P en E. Kijk goed naar hoofdletters: M is mega, maar m is milli, en dat scheelt een factor van een miljard.", "Tera is 10¹², peta 10¹⁵ and exa 10¹⁸. The short letters are T, P and E. Look carefully at capitals: M is mega, but m is milli, and that makes a difference of a factor of a billion."],
      maker: ["Het SI-stelsel kreeg in 2022 nog twee stappen erbij: ronna (10²⁷) en quetta (10³⁰), met aan de kleine kant ronto (10⁻²⁷) en quecto (10⁻³⁰). De aanleiding was dat de hoeveelheid opgeslagen data richting de zettabyte (10²¹) en yottabyte (10²⁴) ging.", "In 2022 the SI system got two more steps: ronna (10²⁷) and quetta (10³⁰), with ronto (10⁻²⁷) and quecto (10⁻³⁰) on the small side. The reason was that the amount of stored data was heading towards the zettabyte (10²¹) and yottabyte (10²⁴)."]
    },
    {
      kop: ["Gigahertz en nanoseconde", "Gigahertz and nanosecond"],
      tekst: ["Een processor van 3 gigahertz tikt drie miljard keer per seconde. Hoe lang duurt één tik? Een seconde gedeeld door drie miljard is een derde nanoseconde. In die tijd gaat licht maar 10 centimeter ver. Grote getallen aan de ene kant horen dus bij kleine getallen aan de andere: giga en nano zijn elkaars spiegelbeeld. Zo weet je ook meteen dat iets dat vaker per seconde gebeurt, per keer korter duurt.", "A processor of 3 gigahertz ticks three billion times per second. How long does one tick take? A second divided by three billion is a third of a nanosecond. In that time light travels only 10 centimetres. So big numbers on one side belong to small numbers on the other: giga and nano are each other’s mirror image. This also tells you straight away that something that happens more often per second takes less time each go."],
      bouwer: ["Hertz is keer per seconde. De tijd van één tik is 1 gedeeld door de frequentie: 1 / (3 × 10⁹) ≈ 0,33 × 10⁻⁹ seconde. Zo hoort kilohertz bij milliseconden en megahertz bij microseconden.", "Hertz means times per second. The time of one tick is 1 divided by the frequency: 1 / (3 × 10⁹) ≈ 0.33 × 10⁻⁹ seconds. In the same way kilohertz goes with milliseconds and megahertz with microseconds."],
      maker: ["Licht gaat 3 × 10⁸ meter per seconde, dus ongeveer 30 centimeter per nanoseconde; in koper of een printplaat zo’n 15 tot 20. Bij 3 gigahertz legt een signaal per tik dus maar 5 tot 7 centimeter af. Daarom moeten signaallijnen op een moederbord even lang zijn en zitten de snelste delen van een chip dicht bij elkaar.", "Light travels 3 × 10⁸ metres per second, so about 30 centimetres per nanosecond; in copper or a circuit board some 15 to 20. At 3 gigahertz a signal therefore covers only 5 to 7 centimetres per tick. That is why signal lines on a motherboard must have equal length and the fastest parts of a chip sit close together."]
    }
  ],
  proef: {
    w: "wisVoorvoegsel",
    kop: ["Welk voorvoegsel?", "Which prefix?"],
    tekst: ["Hier staan zes hoeveelheden. Kies bij elke hoeveelheid het voorvoegsel dat erbij hoort.", "Here are six amounts. For each amount, choose the prefix that goes with it."],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Hoeveel ohm is een stroomrem van 2,2 kilo-ohm?", "How many ohms is a 2.2 kilo-ohm brake?"],
      opts: [["22 ohm", "22 ohms"], ["220 ohm", "220 ohms"], ["2200 ohm", "2200 ohms"], ["22 000 ohm", "22,000 ohms"]],
      a: 2,
      why: ["Kilo is duizend: 2,2 × 1000 = 2200 ohm.", "Kilo is a thousand: 2.2 × 1000 = 2200 ohms."]
    },
    {
      q: ["Hoeveel is 10³ × 10⁶?", "How much is 10³ × 10⁶?"],
      opts: [["10⁹", "10⁹"], ["10¹⁸", "10¹⁸"], ["10³", "10³"], ["10²", "10²"]],
      a: 0,
      why: ["Bij machten van 10 tel je de exponenten op: 3 + 6 = 9. Duizend maal een miljoen is een miljard.", "With powers of 10 you add the exponents: 3 + 6 = 9. A thousand times a million is a billion."]
    },
    {
      q: ["Zet op volgorde, van klein naar groot.", "Put in order, from small to big."],
      opts: [
        ["Een nanometer", "A nanometre"],
        ["Een micrometer", "A micrometre"],
        ["Een millimeter", "A millimetre"],
        ["Een meter", "A metre"],
        ["Een kilometer", "A kilometre"]
      ],
      why: ["Elke stap is duizend keer zo groot: nano, micro, milli, de meter zelf en dan kilo.", "Every step is a thousand times as big: nano, micro, milli, the metre itself and then kilo."],
      kind: "order"
    }
  ],
  kern: [
    ["Bij een macht van 10 zegt de exponent hoeveel nullen er achter de 1 staan.", "With a power of 10, the exponent says how many zeros follow the 1."],
    ["Kilo, mega en giga zijn duizend, een miljoen en een miljard; milli, micro en nano een duizendste, een miljoenste en een miljardste.", "Kilo, mega and giga are a thousand, a million and a billion; milli, micro and nano a thousandth, a millionth and a billionth."],
    ["Tussen twee voorvoegsels zit steeds een factor 1000: de komma schuift drie plekken.", "Between two prefixes there is always a factor of 1000: the decimal point moves three places."]
  ]
});
