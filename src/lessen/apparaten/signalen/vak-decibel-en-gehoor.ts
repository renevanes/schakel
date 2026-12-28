import { les } from '../../les.ts';

export default les({
  slug: "app-vak-decibel-en-gehoor",
  titel: ["Decibel en je gehoor", "Decibels and your hearing"],
  doel: ["Reken met decibel, en ontdek waarom je oor een schaal nodig heeft die met vermenigvuldigen werkt.", "Calculate with decibels, and discover why your ear needs a scale that works by multiplying."],
  leer: ["Je oor hoort van een fluistering tot een straaljager: een verschil van een miljoen miljoen keer zoveel vermogen. Daarom meet je geluid in decibel. Elke 10 decibel erbij is tien keer zoveel vermogen, elke 3 decibel is twee keer zoveel. Zo worden enorme verschillen gewone getallen.", "Your ear hears from a whisper to a jet engine: a difference of a million million times as much power. That is why you measure sound in decibels. Every 10 decibels more is ten times as much power, every 3 decibels is twice as much. That way huge differences become ordinary numbers."],
  kaarten: [
    {
      kop: ["Een schaal van keer", "A scale of times"],
      tekst: ["Bij decibel tel je niet op, maar vermenigvuldig je. 10 decibel erbij is tien keer zoveel vermogen, 20 decibel honderd keer, 30 decibel duizend keer. Zo past alles van fluisteren tot een concert op een schaal van 0 tot 120. Zonder zo’n schaal moest je getallen met twaalf nullen opschrijven, want het hardste geluid dat je kunt verdragen is een biljoen keer zo sterk als het zachtste. Zoiets kun je niet meer in een grafiek tekenen.", "With decibels you do not add, you multiply. 10 decibels more is ten times as much power, 20 decibels a hundred times, 30 decibels a thousand times. That way everything from whispering to a concert fits on a scale from 0 to 120. Without such a scale you would have to write numbers with twelve zeros, because the loudest sound you can stand is a million million times as strong as the softest. You could no longer draw that in a graph."],
      bouwer: ["De formule is: decibel is 10 maal de logaritme van de verhouding van de vermogens. De logaritme zegt hoeveel keer je 10 met zichzelf moet vermenigvuldigen om bij de verhouding te komen.", "The formula is: decibels are 10 times the logarithm of the ratio of the powers. The logarithm says how many times you have to multiply 10 by itself to reach the ratio."],
      maker: ["Voor spanning of luchtdruk gebruik je 20 maal de logaritme, omdat vermogen met het kwadraat van de spanning meegaat. Twee keer zoveel spanning is daarom 6 decibel, twee keer zoveel vermogen 3.", "For voltage or air pressure you use 20 times the logarithm, because power goes with the square of the voltage. Twice the voltage is therefore 6 decibels, twice the power 3."]
    },
    {
      kop: ["Waarom je oor zo werkt", "Why your ear works this way"],
      tekst: ["Je oor merkt verschillen in verhouding, niet in hoeveelheid. Eén extra stem in een stille kamer hoor je meteen, op een vol plein niet. Daarom past de decibel zo goed bij je gehoor: gelijke stappen in decibel klinken als gelijke stappen. Met gewicht heb je dat ook: een appel erbij voel je in een lege tas wel, in een volle koffer niet. Tien decibel erbij klinkt voor de meeste mensen ongeveer twee keer zo hard.", "Your ear notices differences in proportion, not in amount. One extra voice in a quiet room you hear at once, on a crowded square you do not. That is why the decibel suits your hearing so well: equal steps in decibels sound like equal steps. You have this with weight too: you feel an extra apple in an empty bag, but not in a full suitcase. Ten decibels more sounds about twice as loud to most people."],
      bouwer: ["Tien decibel erbij klinkt ongeveer twee keer zo hard, ook al is het tien keer zoveel vermogen. Twee luidsprekers in plaats van één klinken dus maar een beetje harder: 3 decibel.", "Ten decibels more sounds about twice as loud, even though it is ten times as much power. Two loudspeakers instead of one therefore sound only a little louder: 3 decibels."],
      maker: ["Hetzelfde geldt voor toonhoogte: een octaaf hoger is twee keer de frequentie, en elk octaaf klinkt als een even grote stap. Veel van je zintuigen werken met verhoudingen.", "The same goes for pitch: an octave higher is twice the frequency, and every octave sounds like an equally big step. Many of your senses work with ratios."]
    },
    {
      kop: ["Nul is niet stil", "Zero is not silent"],
      tekst: ["0 decibel betekent niet geen geluid, maar het zachtste geluid dat een jong oor nog hoort. Een fluistering is 30 decibel, praten 60, druk verkeer 80, een concert 105. Boven 85 decibel kan je gehoor op den duur beschadigen. Je oor geeft zelf geen waarschuwing op tijd. Een piep na afloop betekent dat het eigenlijk al te veel was. Oordopjes met een filter halen er twintig decibel af, en de muziek blijft gewoon mooi.", "0 decibels does not mean no sound, but the quietest sound a young ear can still hear. A whisper is 30 decibels, talking 60, busy traffic 80, a concert 105. Above 85 decibels your hearing can be damaged over time. Your ear itself gives no warning in time. A ringing afterwards means that it was already too much. Earplugs with a filter take twenty decibels off, and the music still sounds good."],
      bouwer: ["Decibel zegt altijd: zoveel keer meer dan iets. Bij geluid is dat de gehoordrempel, bij een versterker het signaal dat erin ging. Een versterker die 20 decibel versterkt, maakt het vermogen honderd keer zo groot.", "A decibel always says: so many times more than something. With sound that is the threshold of hearing, with an amplifier the signal that went in. An amplifier that amplifies by 20 decibels makes the power a hundred times as big."],
      maker: ["De haarcellen in je slakkenhuis beschadigen bij te veel geluid en groeien niet terug. Elke 3 decibel harder halveert de tijd die veilig is: 85 decibel mag 8 uur, 100 decibel nog maar een kwartier.", "The hair cells in your cochlea are damaged by too much sound and do not grow back. Every 3 decibels louder halves the safe time: 85 decibels is fine for 8 hours, 100 decibels only for a quarter of an hour."]
    },
    {
      kop: ["Rekenen met decibel", "Calculating with decibels"],
      tekst: ["Omdat decibel vermenigvuldigen in optellen verandert, is rekenen makkelijk. Een versterker van 20 decibel en daarna een kabel die 6 decibel kwijtraakt, geeft samen 14 decibel. Je hoeft niets te vermenigvuldigen. Loop zo de hele keten langs, van zender tot ontvanger: alles wat versterkt tel je erbij, alles wat verzwakt haal je eraf. Zo weet een monteur vooraf op papier of het signaal aan het eind sterk genoeg is.", "Because decibels turn multiplying into adding, calculating is easy. An amplifier of 20 decibels followed by a cable that loses 6 decibels gives 14 decibels together. You do not need to multiply anything. Go through the whole chain this way, from transmitter to receiver: add everything that amplifies, subtract everything that weakens. That way an engineer knows on paper beforehand whether the signal will be strong enough at the end."],
      bouwer: ["Zo rekenen radiomakers een hele verbinding door: zender plus antenne, min de verliezen onderweg, plus de ontvangstantenne. Wat overblijft moet boven de ruis van de ontvanger uitkomen.", "That is how radio engineers work out a whole link: transmitter plus antenna, minus the losses on the way, plus the receiving antenna. What is left has to rise above the noise of the receiver."],
      maker: ["Zo’n optelsom heet een linkbudget. Een GPS-signaal komt op aarde aan met zo’n 180 decibel minder dan wat de satelliet uitzond.", "Such a sum is called a link budget. A GPS signal reaches the earth about 180 decibels weaker than what the satellite sent."]
    },
    {
      kop: ["Reken het na: hoe lang mag het?", "Work it out: how long is it safe?"],
      tekst: ["Bij 80 decibel kan je oor zo’n 40 uur per week aan. Elke 3 decibel erbij is twee keer zoveel vermogen, dus mag het maar half zo lang. Bij 83 is het 20 uur, bij 86 nog 10 uur, en bij een concert van 104 decibel nog geen tien minuten per week. Iets verder van de luidspreker gaan staan helpt dus echt: elke 3 decibel minder geeft je twee keer zoveel tijd.", "At 80 decibels your ear can take about 40 hours a week. Every 3 decibels more is twice the power, so it is only safe for half as long. At 83 it is 20 hours, at 86 just 10 hours, and at a concert of 104 decibels less than ten minutes a week. So standing a little further from the loudspeaker really helps: every 3 decibels less gives you twice as much time."],
      bouwer: ["Oordopjes bij een concert halen er vaak 15 tot 20 decibel af. Dat lijkt weinig, maar het is dertig tot honderd keer minder vermogen in je oor.", "Earplugs at a concert often take off 15 to 20 decibels. That seems little, but it is thirty to a hundred times less power in your ear."],
      maker: ["3 decibel is een factor 2 omdat 10 × log₁₀(2) ≈ 3,01. Dit heet de regel van gelijke energie: een verdubbeling van de duur geeft dezelfde schade als 3 decibel harder.", "3 decibels is a factor of 2 because 10 × log₁₀(2) ≈ 3.01. This is called the equal-energy rule: doubling the time does the same damage as 3 decibels louder."]
    },
    {
      kop: ["Decibel zoals je oor het hoort", "Decibels as your ear hears them"],
      tekst: ["Je oor is niet voor elke toon even gevoelig. Een lage brom moet veel meer energie hebben dan een fluittoon om even hard te klinken. Daarom tellen geluidsmeters niet alle tonen even zwaar. Ze laten lage en heel hoge tonen minder meetellen, net zoals je oor doet. Achter de waarde staat dan een A: decibel A. Je ziet dat op veel apparaten staan, van stofzuiger tot vaatwasser.", "Your ear is not equally sensitive to every tone. A low hum needs much more energy than a whistle to sound equally loud. That is why sound meters do not count all tones equally. They let low and very high tones count less, just as your ear does. The value then has an A after it: decibel A. You see this on many devices, from vacuum cleaner to dishwasher."],
      bouwer: ["Zo zegt een meting in decibel A iets over hoe hard mensen het vinden, en hoe schadelijk het is. Bij heel hard geluid, zoals een concert, hoort je oor lage tonen al bijna even goed als middentonen. Daarom gebruikt men daar soms een andere weging, met een C, die de bas wel meetelt. Op een festivalterrein kunnen die twee flink verschillen.", "That way a measurement in decibel A says something about how loud people find it, and how harmful it is. With very loud sound, such as a concert, your ear already hears low tones almost as well as middle tones. So a different weighting is sometimes used there, with a C, which does count the bass. On a festival site the two can differ quite a lot."],
      maker: ["A-weging volgt ruwweg de 40-phon-isofoon: bij 100 Hz circa −19 dB, bij 1 kHz 0 dB, bij 2 tot 4 kHz licht positief (IEC 61672-1). C-weging is vlakker en benadert de isofonen bij hoge niveaus. Geluidsnormen voor evenementen hanteren vaak zowel dB(A)- als dB(C)-limieten.", "A-weighting roughly follows the 40-phon isophone: at 100 Hz about −19 dB, at 1 kHz 0 dB, at 2 to 4 kHz slightly positive (IEC 61672-1). C-weighting is flatter and approximates the isophones at high levels. Noise rules for events often use both dB(A) and dB(C) limits."]
    }
  ],
  proef: {
    w: "decibelRekenen",
    kop: ["Hoeveel decibel erbij?", "How many decibels more?"],
    tekst: ["Het vermogen wordt zoveel keer zo groot. Kies hoeveel decibel erbij komt.", "The power becomes so many times as big. Choose how many decibels are added."],
    opdracht: ["Reken alle drie de keren goed uit.", "Work out all three correctly."]
  },
  vragen: [
    {
      q: ["Wat betekent 10 decibel erbij?", "What does 10 decibels more mean?"],
      opts: [
        ["Tien keer zoveel vermogen", "Ten times as much power"],
        ["Tien watt meer", "Ten watts more"],
        ["Twee keer zoveel vermogen", "Twice as much power"],
        ["Tien procent meer", "Ten percent more"]
      ],
      a: 0,
      why: ["Decibel werkt met vermenigvuldigen.", "Decibels work by multiplying."]
    },
    {
      q: ["Waarom past de decibel goed bij je gehoor?", "Why does the decibel suit your hearing well?"],
      opts: [
        ["Je oor merkt verschillen in verhouding", "Your ear notices differences in proportion"],
        ["Je oor telt de trillingen per seconde", "Your ear counts the vibrations per second"],
        ["Je oor hoort alleen harde geluiden goed", "Your ear only hears loud sounds well"],
        ["Decibel is een kort woord en makkelijk te onthouden", "Decibels are short and easy to remember"]
      ],
      a: 0,
      why: ["Gelijke stappen in decibel klinken als gelijke stappen.", "Equal steps in decibels sound like equal steps."]
    },
    {
      q: ["Een versterker van 20 decibel en een kabel die 6 decibel kwijtraakt. Hoeveel samen?", "An amplifier of 20 decibels and a cable that loses 6 decibels. How much together?"],
      opts: [
        ["14 decibel", "14 decibels"],
        ["120 decibel", "120 decibels"],
        ["26 decibel", "26 decibels"],
        ["3,3 decibel", "3.3 decibels"]
      ],
      a: 0,
      why: ["Bij decibel tel je op en trek je af.", "With decibels you add and subtract."]
    }
  ],
  kern: [
    ["Elke 10 decibel erbij is tien keer zoveel vermogen, 3 decibel twee keer.", "Every 10 decibels more is ten times the power, 3 decibels twice."],
    ["Je oor hoort verhoudingen, daarom past de decibel erbij.", "Your ear hears ratios, which is why the decibel suits it."],
    ["Met decibel wordt vermenigvuldigen optellen.", "With decibels multiplying becomes adding."]
  ]
});
