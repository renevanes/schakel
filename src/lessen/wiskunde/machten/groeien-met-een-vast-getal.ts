import { les } from '../../les.ts';

export default les({
  slug: "wis-groeien-met-een-vast-getal",
  titel: ["Groeien met een vast getal", "Growing by a fixed factor"],
  doel: ["Ontdek het verschil tussen groeien met steeds hetzelfde erbij en groeien met steeds dezelfde factor, en wat de wet van Moore daarmee te maken heeft.", "Discover the difference between growing by the same amount each time and growing by the same factor each time, and what Moore’s law has to do with it."],
  leer: ["Steeds hetzelfde erbij groeit gelijkmatig; steeds met hetzelfde getal vermenigvuldigen groeit steeds harder. Dat heet exponentiële groei. Het aantal transistors op een chip groeide zo vijftig jaar lang: de wet van Moore.", "The same amount added each time grows evenly; multiplying by the same number each time grows faster and faster. That is called exponential growth. The number of transistors on a chip grew like that for fifty years: Moore’s law."],
  kaarten: [
    {
      kop: ["Erbij of keer", "Plus or times"],
      tekst: ["Leg je elke maand 10 euro opzij, dan heb je na een jaar 120 euro. Verdubbelt een bedrag elke maand, van 10 naar 20, 40 en 80 euro, dan is het na een jaar 40 960 euro. Groei met steeds hetzelfde erbij heet lineair, groei waarbij je steeds met hetzelfde getal vermenigvuldigt heet exponentieel. De eerste maanden merk je het verschil amper: na drie keer verdubbelen heb je pas 80 euro. Juist daarom verrast deze groei mensen zo vaak.", "If you put 10 euros aside every month, you have 120 euros after a year. If an amount doubles every month, from 10 to 20, 40 and 80 euros, after a year it is 40,960 euros. Growth with the same amount added each time is called linear, growth where you multiply by the same number each time is called exponential. In the first months you hardly notice the difference: after doubling three times you only have 80 euros. That is exactly why this growth surprises people so often."],
      bouwer: ["In het begin lijkt exponentiële groei klein, omdat de stappen klein zijn. Maar elke stap is groter dan de vorige, en na een tijd haalt hij alles in wat er steeds hetzelfde bij krijgt.", "At first exponential growth looks small, because the steps are small. But every step is bigger than the one before, and after a while it overtakes anything that gets the same amount added each time."],
      maker: ["Exponentieel schrijf je als y = a × g tot de macht t: a is het begin, g het getal waarmee je elke stap vermenigvuldigt en t het aantal stappen. Bij verdubbelen is g = 2, bij 7 procent groei per jaar is g = 1,07.", "You write exponential as y = a × g to the power t: a is the start, g the number you multiply by at each step and t the number of steps. For doubling g = 2, for 7 percent growth a year g = 1.07."]
    },
    {
      kop: ["De verdubbelingstijd", "The doubling time"],
      tekst: ["Bij exponentiële groei hoort een vaste tijd waarin alles verdubbelt. Groeit iets 7 procent per jaar, dan is het na zo’n 10 jaar twee keer zo groot, na 20 jaar vier keer en na 30 jaar acht keer. Die tijd heet de verdubbelingstijd. Het maakt niet uit waar je begint. Van 1 naar 2 duurt even lang als van een miljoen naar twee miljoen. Ken je de verdubbelingstijd, dan hoef je alleen nog te tellen hoe vaak hij in een periode past.", "Exponential growth has a fixed time in which everything doubles. If something grows 7 percent a year, after about 10 years it is twice as big, after 20 years four times and after 30 years eight times. That time is called the doubling time. It does not matter where you start. Going from 1 to 2 takes just as long as going from a million to two million. If you know the doubling time, you only have to count how often it fits in a period."],
      bouwer: ["Een vuistregel: deel 70 door het groeipercentage. Bij 7 procent per jaar verdubbelt iets in ongeveer 70 ÷ 7 = 10 jaar, bij 2 procent in 35 jaar.", "A rule of thumb: divide 70 by the growth percentage. At 7 percent a year something doubles in about 70 ÷ 7 = 10 years, at 2 percent in 35 years."],
      maker: ["Die 70 komt van de natuurlijke logaritme van 2, ongeveer 0,69. Voor kleine percentages is de groei per stap bijna gelijk aan die logaritme, en dus is de verdubbelingstijd 0,69 gedeeld door de groei.", "That 70 comes from the natural logarithm of 2, about 0.69. For small percentages the growth per step is almost equal to that logarithm, so the doubling time is 0.69 divided by the growth."]
    },
    {
      kop: ["De wet van Moore", "Moore’s law"],
      tekst: ["In 1965 zag Gordon Moore dat het aantal transistors op een chip elk jaar verdubbelde; later werd dat elke twee jaar. De eerste microprocessor uit 1971 had 2300 transistors. Vijftig jaar later hebben chips er tientallen miljarden. Dat heet de wet van Moore. Daardoor kan een telefoon in je broekzak nu veel meer dan een computer die vroeger een hele kamer vulde. Kleinere transistors passen niet alleen met meer op een chip, ze gebruiken ook elk minder stroom.", "In 1965 Gordon Moore saw that the number of transistors on a chip doubled every year; later that became every two years. The first microprocessor from 1971 had 2300 transistors. Fifty years later chips have tens of billions. That is called Moore’s law. Because of this, a phone in your pocket can now do far more than a computer that once filled a whole room. Smaller transistors not only fit on a chip in larger numbers, each one also uses less power."],
      bouwer: ["Vijftig jaar is 25 keer verdubbelen. 2300 × 2²⁵ is ongeveer 77 miljard. Echte chips uit 2021 haalden zo’n 50 tot 60 miljard: de wet klopte verrassend lang.", "Fifty years is doubling 25 times. 2300 × 2²⁵ is about 77 billion. Real chips from 2021 reached about 50 to 60 billion: the law held surprisingly long."],
      maker: ["Het is geen natuurwet, maar een verwachting waar chipmakers zich naar richtten. Sinds een jaar of tien gaat het langzamer: transistors kunnen niet veel kleiner meer, dus stapelen fabrikanten ze of maken ze grotere chips.", "It is not a law of nature, but an expectation that chipmakers steered by. For the last ten years or so it has been slower: transistors cannot get much smaller, so manufacturers stack them or make bigger chips."]
    },
    {
      kop: ["Groei stopt altijd ergens", "Growth always stops somewhere"],
      tekst: ["Niets groeit eeuwig exponentieel. Bacteriën in een bakje verdubbelen tot het voedsel op is. Transistors krimpen tot ze maar een paar atomen breed zijn. Meestal buigt de lijn dan af en wordt hij vlak: de groei loopt tegen een grens aan. Vraag dus bij elke grafiek die steil omhoog gaat: waar zit de grens? Bij een virus is dat het aantal mensen dat het nog kan krijgen, bij een nieuwe app het aantal mensen met een telefoon.", "Nothing grows exponentially forever. Bacteria in a dish double until the food runs out. Transistors shrink until they are only a few atoms wide. Usually the line then bends and goes flat: the growth runs into a limit. So with every graph that climbs steeply, ask: where is the limit? For a virus it is the number of people who can still catch it, for a new app the number of people with a phone."],
      bouwer: ["Zo’n kromme die eerst exponentieel stijgt en dan afvlakt, heet een S-kromme. Het aantal mensen met een telefoon met internet volgde zo’n lijn: eerst snel erbij, nu groeit het nauwelijks nog.", "Such a curve that first rises exponentially and then flattens is called an S-curve. The number of people with a phone with internet followed such a line: fast at first, now it hardly grows any more."],
      maker: ["Wie een exponentiële lijn ver vooruit doortrekt, komt op onzin uit. Na nog eens vijftig jaar wet van Moore zou een chip meer transistors hebben dan er atomen in passen. Leg een voorspelling dus altijd naast de grenzen.", "Anyone who extends an exponential line far ahead ends up with nonsense. After another fifty years of Moore’s law a chip would have more transistors than there are atoms to fit in it. So always set a prediction against the limits."]
    },
    {
      kop: ["Zelf uitrekenen", "Working it out yourself"],
      tekst: ["Geheugenkaarten werden lange tijd elke twee jaar twee keer zo groot. Begin je bij 1 gigabyte, dan heb je na 2 jaar 2, na 4 jaar 4 en na 10 jaar 32 gigabyte. Na 20 jaar is het al 1024 gigabyte: een terabyte. Schrijf het rijtje maar eens op: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. Elf getallen, tien stappen. Met een vaste toename van 1 gigabyte per twee jaar was je na 20 jaar pas bij 11 gigabyte geweest.", "Memory cards for a long time got twice as big every two years. If you start at 1 gigabyte, you have 2 after 2 years, 4 after 4 years and 32 gigabytes after 10 years. After 20 years it is already 1024 gigabytes: a terabyte. Just write down the row: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. Eleven numbers, ten steps. With a fixed increase of 1 gigabyte every two years you would only have reached 11 gigabytes after 20 years."],
      bouwer: ["Je telt hoe vaak je verdubbelt en neemt die macht van 2. Twintig jaar met een verdubbeling per twee jaar is 10 keer verdubbelen: 2¹⁰ = 1024.", "You count how often you double and take that power of 2. Twenty years with a doubling every two years is doubling 10 times: 2¹⁰ = 1024."],
      maker: ["Andersom reken je met een logaritme uit hoe lang het duurt. Wil je van 1 naar 1000 keer zo groot, dan moet je ongeveer 10 keer verdubbelen, want 2¹⁰ is ongeveer 1000.", "The other way round, you use a logarithm to work out how long it takes. To go from 1 to 1000 times as big, you have to double about 10 times, because 2¹⁰ is about 1000."]
    },
    {
      kop: ["Krimpen met een vast getal", "Shrinking by a fixed number"],
      tekst: ["Groei met een vast getal werkt ook andersom. Een kop koffie geeft je lichaam cafeïne, en ongeveer elke 5 uur is daar de helft van over. Na 5 uur nog de helft, na 10 uur een kwart, na 15 uur een achtste. Het wordt nooit precies nul, maar wel snel heel weinig. Die vaste tijd waarin de helft verdwijnt, heet de halveringstijd. Daarom kun je ’s avonds nog wakker liggen van koffie die je ’s middags dronk.", "Growth by a fixed number also works the other way round. A cup of coffee gives your body caffeine, and roughly every 5 hours half of it is left. After 5 hours a half, after 10 hours a quarter, after 15 hours an eighth. It never becomes exactly zero, but it quickly becomes very little. That fixed time in which half disappears is called the half-life. That is why coffee you drank in the afternoon can still keep you awake at night."],
      bouwer: ["Halveringstijd is het spiegelbeeld van verdubbelingstijd. Je vermenigvuldigt steeds met een half in plaats van met twee. Na n halveringstijden is er nog (½)ⁿ over: na 10 keer halveren ongeveer een duizendste.", "Half-life is the mirror image of doubling time. You keep multiplying by a half instead of by two. After n half-lives there is still (½)ⁿ left: after halving 10 times about a thousandth."],
      maker: ["Exponentieel verval volgt N(t) = N₀ · (½)^(t/T), met T de halveringstijd. Hetzelfde model beschrijft het ontladen van een condensator, het afkoelen van thee richting kamertemperatuur en radioactief verval. Op een logaritmische as wordt het een dalende rechte lijn, en uit de helling lees je T af.", "Exponential decay follows N(t) = N₀ · (½)^(t/T), with T the half-life. The same model describes the discharging of a capacitor, tea cooling towards room temperature and radioactive decay. On a logarithmic axis it becomes a falling straight line, and you read T from the slope."]
    },
    {
      kop: ["Rente op rente", "Interest on interest"],
      tekst: ["Zet je 100 euro op een rekening met 3 procent rente per jaar, dan heb je na een jaar 103 euro. Het jaar daarna krijg je rente over 103 euro, niet over 100: dan wordt het 106,09. Elk jaar groeit de rente zelf ook mee. Na 24 jaar is je geld ongeveer verdubbeld, zonder dat je er iets bij hebt gedaan. Zonder rente op rente kreeg je elk jaar 3 euro en was je na 24 jaar pas op 172 euro.", "If you put 100 euros in an account with 3 percent interest per year, you have 103 euros after a year. The year after you get interest on 103 euros, not on 100: then it becomes 106.09. Every year the interest itself grows along too. After 24 years your money has roughly doubled, without you adding anything. Without interest on interest you would get 3 euros a year and only have 172 euros after 24 years."],
      bouwer: ["Een snelle schatting is de regel van 72: deel 72 door het percentage en je hebt de verdubbelingstijd in jaren. Bij 3 procent is dat 24 jaar, bij 6 procent 12 jaar. Het werkt ook bij prijzen die elk jaar stijgen.", "A quick estimate is the rule of 72: divide 72 by the percentage and you have the doubling time in years. At 3 percent that is 24 years, at 6 percent 12 years. It also works for prices that rise every year."],
      maker: ["De verdubbelingstijd is ln 2 / ln(1 + r). Voor kleine r is ln(1 + r) ongeveer r, dus T ≈ 0,693 / r. Met 72 in plaats van 69,3 klopt de schatting beter bij percentages rond 8 procent, en 72 is makkelijk deelbaar door 2, 3, 4, 6, 8, 9 en 12.", "The doubling time is ln 2 / ln(1 + r). For small r, ln(1 + r) is about r, so T ≈ 0.693 / r. Using 72 instead of 69.3 makes the estimate better for percentages around 8 percent, and 72 divides easily by 2, 3, 4, 6, 8, 9 and 12."]
    }
  ],
  proef: {
    w: "wisGroei",
    kop: ["Optellen tegen verdubbelen", "Adding against doubling"],
    tekst: ["Twee chips beginnen met 1000 transistors. De ene krijgt er elke twee jaar 4000 bij, de andere verdubbelt elke twee jaar. Schuif de jaren en kijk welke wint.", "Two chips start with 1000 transistors. One gets 4000 more every two years, the other doubles every two years. Slide the years and see which one wins."],
    opdracht: ["Zoek het jaar waarin verdubbelen het optellen inhaalt.", "Find the year in which doubling overtakes adding."]
  },
  vragen: [
    {
      q: ["Iets verdubbelt elke 2 jaar. Hoeveel keer zo groot is het na 10 jaar?", "Something doubles every 2 years. How many times as big is it after 10 years?"],
      opts: [["5 keer", "5 times"], ["10 keer", "10 times"], ["20 keer", "20 times"], ["32 keer", "32 times"]],
      a: 3,
      why: ["10 jaar is 5 keer verdubbelen: 2⁵ = 32.", "10 years is doubling 5 times: 2⁵ = 32."]
    },
    {
      q: ["Wat beschrijft de wet van Moore?", "What does Moore’s law describe?"],
      opts: [
        ["Chips werden elk jaar twee keer zo duur", "Chips got twice as expensive every year"],
        ["Licht gaat in een chip steeds sneller", "Light travels ever faster in a chip"],
        ["Het aantal transistors op een chip verdubbelde steeds", "The number of transistors on a chip kept doubling"],
        ["Een chip gebruikte steeds de helft van de stroom", "A chip kept using half the electricity"]
      ],
      a: 2,
      why: ["Moore zag dat het aantal transistors op een chip ongeveer elke twee jaar verdubbelde. Dat hield zo’n vijftig jaar stand.", "Moore saw that the number of transistors on a chip doubled about every two years. That held for about fifty years."]
    },
    {
      q: ["Welke groeien exponentieel, zolang er geen grens is?", "Which grow exponentially, as long as there is no limit?"],
      opts: [
        ["Een bedrag met elk jaar 5 procent rente erbij", "An amount with 5 percent interest added every year"],
        ["Bacteriën die zich elk half uur delen", "Bacteria that split every half hour"],
        ["Een spaarpot met elke week 2 euro erbij", "A money box with 2 euros added every week"],
        ["De afstand van een auto die even hard blijft rijden", "The distance of a car that keeps the same speed"]
      ],
      a: [0, 1],
      why: ["Rente en delende bacteriën vermenigvuldigen elke stap met hetzelfde getal. De spaarpot en de auto krijgen steeds hetzelfde erbij: dat is lineair.", "Interest and dividing bacteria multiply by the same number at every step. The money box and the car get the same amount added each time: that is linear."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Steeds hetzelfde erbij groeit lineair; steeds met hetzelfde getal vermenigvuldigen groeit exponentieel.", "The same amount added each time grows linearly; multiplying by the same number each time grows exponentially."],
    ["Bij exponentiële groei hoort een vaste verdubbelingstijd: deel 70 door het groeipercentage.", "Exponential growth has a fixed doubling time: divide 70 by the growth percentage."],
    ["De wet van Moore: het aantal transistors op een chip verdubbelde ongeveer elke twee jaar, tot de grenzen dichtbij kwamen.", "Moore’s law: the number of transistors on a chip doubled about every two years, until the limits came close."]
  ]
});
