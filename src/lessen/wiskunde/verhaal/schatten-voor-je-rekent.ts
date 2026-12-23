import { les } from '../../les';

export default les({
  slug: "verhaal-wiskunde-schatten-voor-je-rekent",
  titel: ["Schatten voor je rekent", "Estimating before you calculate"],
  doel: ["Ontdek hoe je met een snelle schatting weet hoe groot een antwoord ongeveer moet zijn, en zo fouten vangt.", "Discover how a quick estimate tells you roughly how big an answer should be, so you catch mistakes."],
  leer: ["Voordat je precies rekent, schat je: rond af op mooie getallen en tel de nullen. Komt de echte uitkomst ver van je schatting, dan zit er een fout in de som, de komma of de eenheid.", "Before you calculate exactly, you estimate: round to easy numbers and count the zeros. If the real answer is far from your estimate, there is a mistake in the sum, the decimal point or the unit."],
  kaarten: [
    {
      kop: ["Eerst ongeveer", "First roughly"],
      tekst: ["Iemand die iets ontwerpt, rekent eerst ongeveer. Hoeveel stroom gaat dit gebruiken, past dit in het geheugen, is deze kabel dik genoeg? Een schatting in een paar tellen zegt al of een idee kan werken, voordat je uren aan precies rekenwerk besteedt. Stel dat je een lamp op batterijen wilt die een week brandt. Schat je dat er tien batterijen per dag nodig zijn, dan weet je genoeg: dit plan moet anders. Precies uitrekenen of het er negen of elf zijn, heeft dan geen zin.", "Someone who designs something first calculates roughly. How much electricity will this use, does this fit in the memory, is this cable thick enough? An estimate in a few seconds already says whether an idea can work, before you spend hours on exact calculating. Suppose you want a battery lamp that burns for a week. If you estimate that it needs ten batteries a day, you know enough: this plan has to change. Working out whether it is exactly nine or eleven is then pointless."],
      bouwer: ["Zo’n snelle schatting heet ook wel rekenen op de achterkant van een envelop. Het hoeft niet precies te zijn, als het maar de goede grootte heeft.", "Such a quick estimate is also called a back-of-the-envelope calculation. It does not have to be exact, as long as it has the right size."],
      maker: ["De natuurkundige Enrico Fermi stond erom bekend dat hij zulke schattingen uit zijn hoofd maakte, zoals hoeveel pianostemmers er in een stad zijn. Daarom heet zo’n vraag een Fermi-vraag.", "The physicist Enrico Fermi was known for making such estimates in his head, like how many piano tuners there are in a city. That is why such a question is called a Fermi question."]
    },
    {
      kop: ["Afronden op mooie getallen", "Rounding to easy numbers"],
      tekst: ["Hoeveel pixels heeft een scherm van 1920 bij 1080? Rond af: ongeveer 2000 bij 1000, dus zo’n 2 miljoen. Precies is het 2 073 600. Je schatting zat er maar een paar procent naast, en je had hem in een tel. Kies getallen waar je makkelijk mee rekent: tientallen, honderdtallen, of 25 en 50. Drie boodschappen van 2,95, 4,10 en 7,89 euro worden 3, 4 en 8, dus ongeveer 15 euro. Precies is het 14,94.", "How many pixels does a screen of 1920 by 1080 have? Round off: about 2000 by 1000, so about 2 million. Exactly it is 2,073,600. Your estimate was only a few percent off, and you had it in a second. Choose numbers that are easy to work with: tens, hundreds, or 25 and 50. Three groceries at 2.95, 4.10 and 7.89 euros become 3, 4 and 8, so about 15 euros. Exactly, it is 14.94."],
      bouwer: ["Rond het ene getal omhoog en het andere omlaag af, dan heffen de fouten elkaar deels op. 1920 werd 2000 (iets meer) en 1080 werd 1000 (iets minder).", "Round one number up and the other down, and the errors partly cancel out. 1920 became 2000 (a bit more) and 1080 became 1000 (a bit less)."],
      maker: ["Bij een vermenigvuldiging van veel getallen worden kleine afrondfouten wel groter. Wie tien getallen elk tien procent te hoog afrondt, zit er al ruim twee keer naast.", "When you multiply many numbers, small rounding errors do get bigger. Anyone who rounds ten numbers each ten percent too high is already more than twice too high."]
    },
    {
      kop: ["Nullen tellen", "Counting zeros"],
      tekst: ["Bij een schatting is het belangrijkste hoeveel nullen er in het antwoord zitten. Is het tientallen, duizenden of miljoenen? Een antwoord dat een factor 2 naast de waarheid zit, is vaak goed genoeg. Een antwoord met een nul te veel is tien keer fout. Denk aan een emmer water: is dat 1 liter, 10 liter of 100 liter? Bijna iedereen kiest 10, en dat klopt. Zo kun je heel veel dingen op waarde schatten zonder iets te meten, alleen door de nullen goed te hebben.", "In an estimate, the most important thing is how many zeros the answer has. Is it tens, thousands or millions? An answer that is a factor 2 off is often good enough. An answer with one zero too many is ten times wrong. Think of a bucket of water: is that 1 litre, 10 litres or 100 litres? Almost everyone picks 10, and that is right. You can judge many things this way without measuring anything, just by getting the zeros right."],
      bouwer: ["Een factor tien heet een orde van grootte. Een goede schatting zit in de goede orde van grootte, ook als de eerste cijfers niet kloppen.", "A factor of ten is called an order of magnitude. A good estimate is in the right order of magnitude, even if the first digits are not right."],
      maker: ["Bij een schatting met veel stappen helpt het om alles als een macht van tien te schrijven. Dan tel je alleen de exponenten op en rond je de rest af.", "For an estimate with many steps it helps to write everything as a power of ten. Then you only add up the exponents and round off the rest."]
    },
    {
      kop: ["Een voorbeeld: je laptop", "An example: your laptop"],
      tekst: ["Wat kost je laptop per jaar aan stroom? Hij gebruikt zo’n 50 watt, 8 uur per dag. Dat is 400 wattuur, of 0,4 kilowattuur per dag. Keer 365 dagen is zo’n 150 kilowattuur. Bij 30 cent per kilowattuur is dat ruim 40 euro per jaar. Elke stap is klein: van watt naar wattuur, van een dag naar een jaar, en van kilowattuur naar euro’s. Zo knip je een lastige vraag op in vragen die je wel kunt beantwoorden. Dat is het hele geheim van schatten.", "What does your laptop cost per year in electricity? It uses about 50 watts, 8 hours a day. That is 400 watt-hours, or 0.4 kilowatt-hours a day. Times 365 days is about 150 kilowatt-hours. At 30 cents per kilowatt-hour that is just over 40 euros a year. Each step is small: from watts to watt-hours, from a day to a year, and from kilowatt-hours to euros. That way you cut a hard question into questions you can answer. That is the whole secret of estimating."],
      heel: ['bouwer'], bouwer: ["Precies is het 0,4 × 365 = 146 kilowattuur en 146 × 0,30 = 43,80 euro. De schatting van ruim 40 euro was goed genoeg om te weten dat het geen honderden euro’s zijn.", "Exactly it is 0.4 × 365 = 146 kilowatt-hours and 146 × 0.30 = 43.80 euros. The estimate of just over 40 euros was good enough to know that it is not hundreds of euros."],
      maker: ["De grootste onzekerheid zit hier niet in het rekenen, maar in de 50 watt en de 8 uur. Wie dat wil weten, meet het met een stekker die het verbruik meet. Een schatting laat zien welk getal het meest uitmaakt.", "The biggest uncertainty here is not in the calculating, but in the 50 watts and the 8 hours. Anyone who wants to know measures it with a plug that measures use. An estimate shows which number matters most."]
    },
    {
      kop: ["Narekenen met je schatting", "Checking with your estimate"],
      tekst: ["Zegt je rekenmachine dat de laptop 4380 euro per jaar kost? Dan weet je meteen dat er iets mis is: je schatting was ruim 40. Waarschijnlijk staat er een komma verkeerd of reken je in centen. Een schatting is je vangnet voor typefouten en verkeerde eenheden. Doe het daarom in deze volgorde: eerst schatten, dan rekenen. Schat je pas achteraf, dan ga je de uitkomst van de rekenmachine al snel geloven, gewoon omdat hij er zo precies uitziet.", "Does your calculator say that the laptop costs 4380 euros a year? Then you know straight away that something is wrong: your estimate was just over 40. Probably a decimal point is in the wrong place or you are calculating in cents. An estimate is your safety net for typing mistakes and wrong units. So do it in this order: estimate first, then calculate. If you only estimate afterwards, you soon start to believe the calculator’s answer, simply because it looks so precise."],
      bouwer: ["4380 is precies honderd keer 43,80. Een factor honderd wijst bijna altijd op centen tegen euro’s, of op procenten tegen gewone getallen.", "4380 is exactly a hundred times 43.80. A factor of a hundred almost always points to cents against euros, or percentages against ordinary numbers."],
      maker: ["Ook computers maken zulke fouten als iemand de verkeerde eenheid invoert. Goede software laat daarom naast de uitkomst een eenheid zien, of controleert of het antwoord in een redelijk gebied ligt.", "Computers make such mistakes too when someone enters the wrong unit. Good software therefore shows a unit next to the answer, or checks whether the answer lies in a reasonable range."]
    }
  ],
  proef: {
    w: "pv-wiskunde-schatten",
    kop: ["Hoeveel ongeveer?", "Roughly how many?"],
    tekst: ["Hier zie je zeven vragen. Schat bij elke vraag hoe groot het antwoord ongeveer is: minder dan duizend, tussen duizend en een miljoen, of meer dan een miljoen.", "Here you see seven questions. For each one, estimate roughly how big the answer is: less than a thousand, between a thousand and a million, or more than a million."],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Een scherm heeft 3840 bij 2160 pixels. Wat is een goede schatting?", "A screen has 3840 by 2160 pixels. What is a good estimate?"],
      opts: [
        ["Zo’n 8 miljoen pixels", "About 8 million pixels"],
        ["Zo’n 80 000 pixels", "About 80,000 pixels"],
        ["Zo’n 800 000 pixels", "About 800,000 pixels"],
        ["Zo’n 800 miljoen pixels", "About 800 million pixels"]
      ],
      a: 0,
      why: ["Rond af op 4000 bij 2000: dat is 8 miljoen. Precies is het 8 294 400.", "Round off to 4000 by 2000: that is 8 million. Exactly it is 8,294,400."]
    },
    {
      q: ["Je rekenmachine geeft een antwoord dat honderd keer groter is dan je schatting. Wat is de meest waarschijnlijke oorzaak?", "Your calculator gives an answer a hundred times bigger than your estimate. What is the most likely cause?"],
      opts: [
        ["Een verkeerde eenheid, zoals centen in plaats van euro’s", "A wrong unit, like cents instead of euros"],
        ["De batterij van de rekenmachine is bijna leeg", "The calculator battery is nearly flat"],
        ["Rekenmachines ronden altijd sterk af", "Calculators always round heavily"],
        ["Je schatting is altijd te laag", "Your estimate is always too low"]
      ],
      a: 0,
      why: ["Een factor honderd past bij een eenheid die honderd keer kleiner is, zoals centen, of bij een komma die twee plekken verschoven is.", "A factor of a hundred fits a unit that is a hundred times smaller, like cents, or a decimal point that has moved two places."]
    },
    {
      q: ["Welke zinnen over schatten kloppen?", "Which sentences about estimating are true?"],
      opts: [
        ["Het aantal nullen is het belangrijkste", "The number of zeros matters most"],
        ["Een schatting vangt fouten in de komma", "An estimate catches mistakes in the decimal point"],
        ["Een schatting moet tot op de cent kloppen", "An estimate has to be right to the cent"],
        ["Schatten heeft alleen zin zonder rekenmachine", "Estimating only makes sense without a calculator"]
      ],
      a: [0, 1],
      why: ["Een schatting moet de goede orde van grootte hebben. Juist naast een rekenmachine vangt hij fouten in komma’s en eenheden.", "An estimate must have the right order of magnitude. Right next to a calculator it catches mistakes in decimal points and units."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Schat eerst: rond af op mooie getallen en tel de nullen.", "Estimate first: round to easy numbers and count the zeros."],
    ["Een goede schatting heeft de goede orde van grootte, ook als de cijfers niet precies kloppen.", "A good estimate has the right order of magnitude, even if the digits are not exactly right."],
    ["Ligt de uitkomst ver van je schatting, zoek dan een fout in de komma of de eenheid.", "If the answer is far from your estimate, look for a mistake in the decimal point or the unit."]
  ]
});
