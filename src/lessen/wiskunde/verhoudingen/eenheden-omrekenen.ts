import { les } from '../../les.ts';

export default les({
  slug: "wis-eenheden-omrekenen",
  titel: ["Eenheden omrekenen", "Converting units"],
  doel: ["Ontdek waarom een getal zonder eenheid gevaarlijk is, en hoe je met een vaste factor van de ene eenheid naar de andere rekent.", "Discover why a number without a unit is dangerous, and how you go from one unit to another with a fixed factor."],
  leer: ["Een getal in de techniek heeft altijd een eenheid. Omrekenen doe je met een vaste factor, zoals 3,6 tussen kilometer per uur en meter per seconde of 8 tussen bits en bytes. Eenheden reken je mee als gewone woorden.", "A number in technology always has a unit. You convert with a fixed factor, like 3.6 between kilometres per hour and metres per second or 8 between bits and bytes. You carry units through the sum like ordinary words."],
  kaarten: [
    {
      kop: ["Een getal zonder eenheid", "A number without a unit"],
      tekst: ["In 1999 ging een ruimtesonde naar Mars verloren. Het ene team rekende in Amerikaanse eenheden, het andere in meters en newtons. Niemand had de getallen omgerekend, en de sonde kwam veel te dicht bij Mars. Een getal zonder eenheid is in de techniek een gok. Ook thuis gaat het mis: een recept met 200 erbij kan gram of milliliter zijn, en dat is bij meel een groot verschil. Vraag bij elk getal dus eerst: tweehonderd wat?", "In 1999 a space probe to Mars was lost. One team calculated in American units, the other in metres and newtons. Nobody had converted the numbers, and the probe came much too close to Mars. In technology, a number without a unit is a guess. It goes wrong at home too: a recipe that says 200 could mean grams or millilitres, and with flour that is a big difference. So with every number, ask first: two hundred what?"],
      bouwer: ["Daarom schrijf je bij elk getal de eenheid erbij, en reken je eenheden mee als gewone woorden: meter gedeeld door seconde geeft meter per seconde.", "That is why you write the unit with every number, and carry units through the sum like ordinary words: metres divided by seconds gives metres per second."],
      maker: ["Het verschil tussen de twee eenheden was een factor van ongeveer 4,5. Daardoor kwam de sonde op zo’n 57 kilometer van Mars in plaats van ruim 140, en verbrandde hij in de lucht rond de planeet.", "The difference between the two units was a factor of about 4.5. Because of that the probe came within about 57 kilometres of Mars instead of over 140, and burned up in the air around the planet."]
    },
    {
      kop: ["Omrekenen met een factor", "Converting with a factor"],
      tekst: ["Een kilometer is 1000 meter en een uur is 3600 seconden. Dus 36 kilometer per uur is 36 000 meter in 3600 seconden: 10 meter per seconde. Van kilometer per uur naar meter per seconde deel je altijd door 3,6. Waarom 3,6? Omdat 3600 seconden gedeeld door 1000 meter 3,6 is. Een auto die 50 rijdt in de stad, gaat dus bijna 14 meter per seconde. Kijk je een tel op je telefoon, dan ben je drie auto’s verder.", "A kilometre is 1000 metres and an hour is 3600 seconds. So 36 kilometres per hour is 36,000 metres in 3600 seconds: 10 metres per second. To go from kilometres per hour to metres per second you always divide by 3.6. Why 3.6? Because 3600 seconds divided by 1000 metres is 3.6. So a car doing 50 in town covers almost 14 metres per second. Glance at your phone for a second and you are three cars further on."],
      bouwer: ["Schrijf de factor als een breuk die 1 is: 1000 meter per kilometer en 1 uur per 3600 seconden. Vermenigvuldig ermee, en de eenheden die je kwijt wilt vallen tegen elkaar weg.", "Write the factor as a fraction that equals 1: 1000 metres per kilometre and 1 hour per 3600 seconds. Multiply by it, and the units you want to lose cancel each other out."],
      maker: ["Een fietser van 18 kilometer per uur gaat 5 meter per seconde. Een auto van 108 kilometer per uur gaat 30 meter per seconde: wie één seconde niet oplet, rijdt 30 meter blind.", "A cyclist at 18 kilometres per hour goes 5 metres per second. A car at 108 kilometres per hour goes 30 metres per second: anyone who is not paying attention for one second drives 30 metres blind."]
    },
    {
      kop: ["Bits en bytes", "Bits and bytes"],
      tekst: ["Internetsnelheid staat in megabit per seconde, een bestand in megabyte. Een byte is 8 bits. Een verbinding van 100 megabit per seconde haalt dus hooguit 12,5 megabyte per seconde. Daarom lijkt een download vaak acht keer trager dan je abonnement belooft. Een spel van 50 gigabyte is 400 gigabit. Over die verbinding duurt dat 4000 seconden, ruim een uur. Reken dus eerst alles om naar bits of alles naar bytes, en deel daarna pas.", "Internet speed is given in megabits per second, a file in megabytes. A byte is 8 bits. A connection of 100 megabits per second therefore manages at most 12.5 megabytes per second. That is why a download often seems eight times slower than your subscription promises. A game of 50 gigabytes is 400 gigabits. Over that connection it takes 4000 seconds, more than an hour. So first convert everything to bits or everything to bytes, and only then divide."],
      bouwer: ["Let op de letters: een kleine b is bit, een grote B is byte. 100 Mbit/s is 12,5 MB/s. Let ook op het voorvoegsel: mega is een miljoen en giga een miljard. Schrijf de eenheden in je som mee, dan zie je meteen of ze wegvallen.", "Watch the letters: a small b is bit, a capital B is byte. 100 Mbit/s is 12.5 MB/s. Watch the prefix as well: mega is a million and giga a billion. Write the units in your sum, and you see at once whether they cancel out."],
      maker: ["In de praktijk haal je nog wat minder, omdat elk pakketje ook een adres en een controle meestuurt. Bij 100 megabit per seconde blijft er meestal zo’n 11 tot 12 megabyte per seconde over voor je bestand.", "In practice you get a bit less still, because every packet also carries an address and a check. At 100 megabits per second there is usually about 11 to 12 megabytes per second left for your file."]
    },
    {
      kop: ["Tijd omrekenen", "Converting time"],
      tekst: ["Een uur heeft 60 minuten van 60 seconden: 3600 seconden. Een dag heeft 86 400 seconden. Een computer die elke seconde een miljard stappen zet, doet er in een dag dus 86 400 miljard. Voor een mens is een dag kort, voor een chip is het een eeuwigheid. Bij kleine tijden gaat het wel in stappen van duizend: een milliseconde is een duizendste seconde, een microseconde weer een duizendste daarvan. Een oogknipper duurt al gauw 200 milliseconden.", "An hour has 60 minutes of 60 seconds: 3600 seconds. A day has 86,400 seconds. A computer that takes a billion steps every second therefore does 86,400 billion of them in a day. For a person a day is short, for a chip it is an eternity. Short times do go in steps of a thousand: a millisecond is a thousandth of a second, a microsecond a thousandth of that. A blink of an eye easily takes 200 milliseconds."],
      bouwer: ["Tijden reken je om met 60 en 24, niet met 10. Daarom is anderhalf uur 90 minuten en geen 150. Een half uur is 0,5 uur en een kwartier 0,25 uur. Zo maak je van 2 uur en 15 minuten 2,25 uur, en kun je ermee vermenigvuldigen.", "You convert times with 60 and 24, not with 10. That is why an hour and a half is 90 minutes and not 150. Half an hour is 0.5 hours and a quarter is 0.25 hours. So 2 hours and 15 minutes becomes 2.25 hours, and you can multiply with it."],
      maker: ["Een milliseconde is een duizendste seconde. Een netwerkvertraging van 20 milliseconden lijkt kort, maar een processor van 3 GHz tikt in die tijd 60 miljoen keer.", "A millisecond is a thousandth of a second. A network delay of 20 milliseconds seems short, but a 3 GHz processor ticks 60 million times in that time."]
    },
    {
      kop: ["Eenheden vermenigvuldigen", "Multiplying units"],
      tekst: ["Op een powerbank staat 10 000 milliampère-uur bij 3,7 volt. Hoeveel energie is dat? Reken om naar 10 ampère-uur en vermenigvuldig met 3,7 volt: 37 wattuur. Zo vergelijk je accu’s met een verschillende spanning eerlijk met elkaar. Alleen milliampère-uren vergelijken is niet eerlijk. Een fietsaccu met 10 ampère-uur bij 36 volt bevat 360 wattuur, bijna tien keer zoveel als de powerbank, terwijl er hetzelfde aantal ampère-uren op staat.", "A power bank says 10,000 milliamp-hours at 3.7 volts. How much energy is that? Convert to 10 amp-hours and multiply by 3.7 volts: 37 watt-hours. That way you compare batteries with a different voltage fairly. Comparing only milliampere-hours is not fair. A bike battery with 10 ampere-hours at 36 volts holds 360 watt-hours, almost ten times as much as the power bank, although it shows the same number of ampere-hours."],
      bouwer: ["Ampère maal volt is watt, en ampère-uur maal volt is wattuur. De eenheden vermenigvuldig je net zo mee als de getallen.", "Amps times volts is watts, and amp-hours times volts is watt-hours. You multiply the units along just like the numbers."],
      maker: ["Een telefoonaccu van 5000 milliampère-uur bij 3,85 volt is zo’n 19 wattuur. Een powerbank van 37 wattuur laadt hem dus geen twee keer helemaal op, want bij het omzetten naar de 5 volt van de kabel gaat zo’n 20 procent verloren.", "A 5000 milliamp-hour phone battery at 3.85 volts is about 19 watt-hours. So a 37 watt-hour power bank does not charge it fully twice, because about 20 percent is lost converting to the 5 volts of the cable."]
    },
    {
      kop: ["Kilowatt of kilowattuur?", "Kilowatt or kilowatt-hour?"],
      tekst: ["Kilowatt en kilowattuur lijken op elkaar, maar zijn heel verschillend. Kilowatt zegt hoe hard iets energie gebruikt, op dit moment: een waterkoker van 2 kilowatt. Kilowattuur zegt hoeveel energie er in totaal is gebruikt: die waterkoker een half uur aan is 1 kilowattuur. Een kilowattuur is dus geen kilowatt per uur, maar kilowatt maal uur. Vergelijk het met een kraan: kilowatt is hoe hard hij stroomt, kilowattuur is hoeveel water er in de emmer zit.", "Kilowatt and kilowatt-hour look alike, but are very different. Kilowatt says how fast something uses energy, at this moment: a kettle of 2 kilowatts. Kilowatt-hour says how much energy was used in total: that kettle on for half an hour is 1 kilowatt-hour. So a kilowatt-hour is not a kilowatt per hour, but kilowatt times hour. Compare it with a tap: kilowatt is how hard it flows, kilowatt-hour is how much water is in the bucket."],
      bouwer: ["Je ziet de fout vaak in nieuws: een accu van 50 kilowatt, terwijl 50 kilowattuur bedoeld wordt. Een accu heeft allebei: hoeveel hij bevat (kilowattuur) en hoe snel hij kan laden en ontladen (kilowatt).", "You often see the mistake in news: a 50 kilowatt battery, while 50 kilowatt-hours is meant. A battery has both: how much it holds (kilowatt-hours) and how fast it can charge and discharge (kilowatts)."],
      maker: ["Een kilowattuur is 1000 W × 3600 s = 3,6 megajoule. Vermogen is de afgeleide van energie naar de tijd, energie de integraal van vermogen over de tijd. Eenheden als kilowatt per uur bestaan wel, maar betekenen een verandering van vermogen, zoals de snelheid waarmee een centrale opregelt.", "One kilowatt-hour is 1000 W × 3600 s = 3.6 megajoules. Power is the derivative of energy with respect to time, energy the integral of power over time. Units like kilowatt per hour do exist, but they mean a change of power, like the speed at which a power station ramps up."]
    },
    {
      kop: ["Duimen en schermen", "Inches and screens"],
      tekst: ["Een scherm van 27 inch is niet 27 inch breed, maar 27 inch schuin, van hoek tot hoek. Een inch is 2,54 centimeter, dus dat is ongeveer 69 centimeter. Hoe breed hij echt is, hangt af van de verhouding. Bij 16 bij 9 is een scherm van 27 inch ongeveer 60 centimeter breed en 34 centimeter hoog. Vergelijk twee schermen dus niet alleen op inches. Een ouder, vierkanter scherm met dezelfde diagonaal is minder breed maar hoger.", "A 27-inch screen is not 27 inches wide, but 27 inches diagonally, from corner to corner. An inch is 2.54 centimetres, so that is about 69 centimetres. How wide it really is depends on the ratio. At 16 by 9 a 27-inch screen is about 60 centimetres wide and 34 centimetres high. So do not compare two screens on inches alone. An older, squarer screen with the same diagonal is less wide but taller."],
      bouwer: ["Breedte en hoogte reken je uit met de stelling van Pythagoras: breedte² + hoogte² = diagonaal². Bij 16:9 is de breedte ongeveer 0,87 maal de diagonaal en de hoogte 0,49 maal.", "You calculate width and height with Pythagoras' theorem: width² + height² = diagonal². At 16:9 the width is about 0.87 times the diagonal and the height 0.49 times."],
      maker: ["Met verhouding b:h en diagonaal d is de breedte d · b / √(b² + h²): voor 16:9 is √(256 + 81) ≈ 18,36, dus breedte ≈ 0,871 · d. Pixeldichtheid in pixels per inch is het aantal pixels op de diagonaal gedeeld door d: 2560 × 1440 op 27 inch geeft ongeveer 109 ppi.", "With ratio w:h and diagonal d the width is d · w / √(w² + h²): for 16:9 √(256 + 81) ≈ 18.36, so width ≈ 0.871 · d. Pixel density in pixels per inch is the number of pixels on the diagonal divided by d: 2560 × 1440 at 27 inches gives about 109 ppi."]
    },
    {
      kop: ["Waar de meter vandaan komt", "Where the metre comes from"],
      tekst: ["Vroeger had bijna elke streek een eigen voet of el. Wie over de grens handelde, was steeds aan het omrekenen. In 1791 koos Frankrijk een maat die van niemand was: de aarde zelf. Een meter werd het tienmiljoenste deel van de afstand van de Noordpool naar de evenaar. Twee sterrenkundigen maten daarvoor jarenlang een stuk van die lijn na, van Duinkerken tot Barcelona.", "In the past almost every region had its own foot or ell. Anyone trading across a border was always converting. In 1791 France chose a measure that belonged to nobody: the Earth itself. A metre became one ten-millionth of the distance from the North Pole to the equator. For this, two astronomers spent years measuring a piece of that line, from Dunkirk to Barcelona."],
      bouwer: ["Er was ook een ander plan. Een slinger die in precies één seconde van links naar rechts zwaait, is bijna een meter lang. Maar de zwaartekracht is niet overal even sterk, dus op elke plek zou de meter anders zijn. De aarde won. Toch kwam de meter ongeveer 0,2 millimeter te kort uit, en dat is zo gebleven.", "There was another plan too. A pendulum that swings from left to right in exactly one second is almost a metre long. But gravity is not equally strong everywhere, so the metre would differ from place to place. The Earth won. Still, the metre came out about 0.2 millimetres too short, and it has stayed that way."],
      maker: ["Sinds 1983 hangt de meter aan het licht: het is de afstand die licht in een vacuüm aflegt in 1 ÷ 299 792 458 seconde. Daarmee ligt de lichtsnelheid per afspraak vast. De inch hangt op zijn beurt aan de meter: sinds 1959 is hij precies 25,4 millimeter. Een Amerikaanse duim is dus ook een metrische maat.", "Since 1983 the metre has been tied to light: it is the distance light travels in a vacuum in 1 ÷ 299,792,458 of a second. That fixes the speed of light by agreement. The inch in turn is tied to the metre: since 1959 it has been exactly 25.4 millimetres. So an American inch is a metric measure too."]
    }
  ],
  proef: {
    w: "wisEenheden",
    kop: ["Reken om", "Convert"],
    tekst: ["Bij elke ronde staat een getal met een eenheid. Kies wat het is in de andere eenheid.", "In each round there is a number with a unit. Choose what it is in the other unit."],
    opdracht: ["Reken alle vier de rondes goed om.", "Convert all four rounds correctly."]
  },
  vragen: [
    {
      q: ["Een fietser rijdt 18 kilometer per uur. Hoeveel meter per seconde is dat?", "A cyclist rides at 18 kilometres per hour. How many metres per second is that?"],
      opts: [["3 meter per seconde", "3 metres per second"], ["5 meter per seconde", "5 metres per second"], ["18 meter per seconde", "18 metres per second"], ["65 meter per seconde", "65 metres per second"]],
      a: 1,
      why: ["18 ÷ 3,6 = 5 meter per seconde.", "18 ÷ 3.6 = 5 metres per second."]
    },
    {
      q: ["Je abonnement belooft 200 megabit per seconde. Hoeveel megabyte per seconde haal je hooguit?", "Your subscription promises 200 megabits per second. How many megabytes per second do you get at most?"],
      opts: [["8", "8"], ["25", "25"], ["200", "200"], ["1600", "1600"]],
      a: 1,
      why: ["Een byte is 8 bits: 200 ÷ 8 = 25 megabyte per seconde.", "A byte is 8 bits: 200 ÷ 8 = 25 megabytes per second."]
    },
    {
      q: ["Zet op volgorde, van langzaam naar snel.", "Put in order, from slow to fast."],
      opts: [
        ["5 meter per seconde", "5 metres per second"],
        ["36 kilometer per uur", "36 kilometres per hour"],
        ["50 kilometer per uur", "50 kilometres per hour"],
        ["20 meter per seconde", "20 metres per second"]
      ],
      why: ["Reken alles om naar meter per seconde: 5, 10, bijna 14 en 20.", "Convert everything to metres per second: 5, 10, almost 14 and 20."],
      kind: "order"
    }
  ],
  kern: [
    ["Een getal in de techniek is niets waard zonder eenheid.", "A number in technology is worth nothing without a unit."],
    ["Van kilometer per uur naar meter per seconde deel je door 3,6; van bits naar bytes door 8.", "From kilometres per hour to metres per second you divide by 3.6; from bits to bytes by 8."],
    ["Eenheden reken je mee als woorden: ampère-uur maal volt is wattuur.", "You carry units through like words: amp-hours times volts is watt-hours."]
  ]
});
