/**
 * Extra uitlegkaarten bij de theorie van Computer bouwen (wens Rene, 14 dec 2026: lessen dieper, stap voor stap, met voorbeelden).
 * Per module komen er kaarten achter de kaarten die hij al had: een voorbeeld dat je kunt narekenen en iets uit het echt.
 * theorie.ts en en-theorie.ts voegen ze toe, de tekeningen staan in src/theory-art-verdieping.ts. Elke tekst blijft onder 40 woorden.
 */
type Words = readonly [nl: string, en: string];
export interface ExtraTheoryCard { h: Words; p: Words }

export const THEORIE_VERDIEPING: Record<string, ExtraTheoryCard[]> = {
  /* ---------- Hoe onderdelen werken ---------- */
  'stroom-en-spanning': [
    { h: ['Reken mee: welke stroomrem?', 'Work it out: which brake?'], p: ['Een lampje wil ongeveer 15 milliampère en gebruikt zelf 2 volt. Van de 5 volt blijft 3 volt over voor de stroomrem. 3 / 0,015 = 200 ohm. Daarom gebruik je 220 ohm: de eerste maat die groter is.', 'A light wants about 15 milliamperes and uses 2 volts itself. Of the 5 volts, 3 volts are left for the brake. 3 / 0.015 = 200 ohms. That is why you use 220 ohms: the first size that is bigger.'] },
    { h: ['Zonder stroomrem', 'Without a brake'], p: ['Prik je een lampje zonder stroomrem op 5 volt, dan remt bijna niets de stroom. Er loopt veel te veel, het lampje wordt heet en gaat kapot. Een stroomrem hoort er dus altijd bij.', 'Put a light on 5 volts without a brake and almost nothing slows the current. Far too much flows, the light gets hot and breaks. So a brake always belongs with it.'] },
  ],
  geleiders: [
    { h: ['Een voorbeeld: een snoer', 'An example: a cable'], p: ['Knip een oud snoer door en je ziet twee lagen. Binnenin zitten koperdraadjes waar de stroom door gaat. Daaromheen zit plastic dat geen stroom doorlaat. Zo gaat de stroom waar hij moet, en raak jij hem niet.', 'Cut an old cable and you see two layers. Inside are copper wires that carry the current. Around them is plastic that lets no current through. So the current goes where it should, and you do not touch it.'] },
    { h: ['Hoeveel beter?', 'How much better?'], p: ['Koper laat stroom ongeveer honderd miljard keer beter door dan zuiver silicium. Plastic is weer veel slechter dan silicium. Silicium zit er precies tussenin, en juist daarom kun je het met een snufje of een stroompje veranderen.', 'Copper lets current through about a hundred billion times better than pure silicon. Plastic is much worse again than silicon. Silicon sits right in between, and that is exactly why a pinch or a small current can change it.'] },
  ],
  'n-en-p': [
    { h: ['Hoe klein is een snufje?', 'How small is a pinch?'], p: ['Op een miljoen deeltjes silicium komt bijvoorbeeld één deeltje van de andere stof. Dat lijkt niets. Toch geleidt het silicium daardoor ongeveer een miljoen keer beter dan zuiver silicium.', 'For every million particles of silicon there is, for example, one particle of the other material. That seems like nothing. Yet it makes the silicon conduct about a million times better than pure silicon.'] },
    { h: ['Welke stof?', 'Which material?'], p: ['Fosfor heeft één elektron meer dan nodig is om in het silicium te passen: dat geeft N. Boor heeft er juist één te weinig: dat geeft P. Op die plek ontstaat een gat dat door het silicium kan schuiven.', 'Phosphorus has one electron more than it needs to fit into the silicon: that gives N. Boron has one too few: that gives P. At that spot a hole appears that can move through the silicon.'] },
  ],
  'diode-en-led': [
    { h: ['Kleur en spanning', 'Colour and voltage'], p: ['Elke kleur lampje heeft een eigen spanning nodig voordat het muurtje opengaat. Een rood lampje begint bij ongeveer 2 volt, een blauw of wit lampje pas bij ongeveer 3 volt. Blauw licht heeft meer energie per flitsje.', 'Each colour of light needs its own voltage before the wall opens. A red light starts at about 2 volts, a blue or white light only at about 3 volts. Blue light has more energy per flash.'] },
    { h: ['Volg de stroom', 'Follow the current'], p: ['Begin bij plus. De stroom gaat door de stroomrem, dan de lange poot van het lampje in, door het lampje naar de korte poot, en terug naar min. Draai je alleen het lampje om, dan stopt alles.', 'Start at plus. The current goes through the brake, into the long leg of the light, through the light to the short leg, and back to minus. Turn only the light around and everything stops.'] },
  ],
  'de-transistor': [
    { h: ['Reken mee: de basis', 'Work it out: the base'], p: ['Van 5 volt gaat ongeveer 0,7 volt verloren in het deurtje zelf. Over de stroomrem van 10 000 ohm staat dus 4,3 volt. 4,3 / 10 000 is 0,43 milliampère. Honderd keer zoveel is ruim genoeg voor het lampje.', 'Of the 5 volts, about 0.7 volts is lost in the valve itself. So the 10,000 ohm brake gets 4.3 volts. 4.3 / 10,000 is 0.43 milliamperes. A hundred times that is plenty for the light.'] },
    { h: ['Helemaal of half open', 'Fully or half open'], p: ['In Schakel staat het deurtje altijd helemaal open of helemaal dicht, net als een schakelaar. In een versterker, zoals bij een luidspreker, staat het deurtje half open en volgt het precies het kleine stroompje.', 'In Schakel the valve is always fully open or fully closed, just like a switch. In an amplifier, such as for a loudspeaker, the valve is half open and follows the small current exactly.'] },
  ],
  'de-lichtsensor': [
    { h: ['Een voorbeeld met getallen', 'An example with numbers'], p: ['In het licht remt de sensor bijvoorbeeld 1000 ohm, in het donker wel een miljoen ohm. Dat is duizend keer zoveel. Daarom kiest het stroompje in het donker de weg naar het deurtje.', 'In the light the sensor brakes, for example, 1000 ohms, in the dark as much as a million ohms. That is a thousand times as much. That is why in the dark the small current takes the path to the valve.'] },
    { h: ['Waar je hem tegenkomt', 'Where you find it'], p: ['Straatlantaarns en tuinlampjes gaan vanzelf aan als het donker wordt. Je telefoon meet het licht ook en maakt het scherm feller in de zon en zachter in het donker, zodat je het altijd goed kunt lezen.', 'Street lights and garden lights switch on by themselves when it gets dark. Your phone measures the light too, and makes the screen brighter in the sun and dimmer in the dark, so you can always read it well.'] },
  ],
  /* ---------- Schakelaars en poorten ---------- */
  'aan-en-uit': [
    { h: ['Een voorbeeld: drie lampjes', 'An example: three lights'], p: ['Met één lampje heb je twee standen. Met twee lampjes vier: 00, 01, 10 en 11. Met drie lampjes acht. Elk lampje erbij verdubbelt het aantal standen.', 'With one light you have two states. With two lights four: 00, 01, 10 and 11. With three lights eight. Every extra light doubles the number of states.'] },
    { h: ['Wanneer is het een 1?', 'When is it a 1?'], p: ['Bij de blokjes van Schakel is alles boven ongeveer 3,5 volt een 1 en alles onder ongeveer 1,5 volt een 0. Daartussen ligt een veilige marge. Een beetje schommelen maakt dus niets uit.', 'For the Schakel blocks everything above about 3.5 volts is a 1 and everything below about 1.5 volts is a 0. In between is a safe margin. So a little wobble makes no difference.'] },
  ],
  niet: [
    { h: ['Een voorbeeld: het nachtlampje', 'An example: the night light'], p: ['Het nachtlampje is een omkeerder. Licht is 1, maar dan moet het lampje uit: 0. Donker is 0, en dan gaat het lampje aan: 1. Wil je dat iets gebeurt als iets anders niet zo is, dan gebruik je NIET.', 'The night light is an inverter. Light is 1, but then the light must be off: 0. Dark is 0, and then the light goes on: 1. If you want something to happen when something else is not so, you use NOT.'] },
    { h: ['Twee keer omdraaien', 'Turning around twice'], p: ['Zet je twee omkeerders achter elkaar, dan krijg je terug wat je erin stopte: 1 wordt 0 wordt weer 1. Dat lijkt nutteloos, maar zo maak je een zwak geworden signaal weer sterk en scherp.', 'Put two inverters in a row and you get back what you put in: 1 becomes 0 becomes 1 again. That seems useless, but it makes a signal that has become weak strong and sharp again.'] },
  ],
  en: [
    { h: ['Stap voor stap: de tabel', 'Step by step: the table'], p: ['A 0 en B 0 geeft 0. A 1 en B 0 geeft 0. A 0 en B 1 geeft 0. Alleen A 1 en B 1 geeft 1. Zo’n lijst met alle gevallen heet een waarheidstabel.', 'A 0 and B 0 gives 0. A 1 and B 0 gives 0. A 0 and B 1 gives 0. Only A 1 and B 1 gives 1. Such a list of all cases is called a truth table.'] },
    { h: ['Drie ingangen', 'Three inputs'], p: ['Wil je dat drie knoppen allemaal ingedrukt zijn? Zet twee EN-poorten achter elkaar. De eerste kijkt naar A en B, de tweede naar dat antwoord en C. Alleen als alle drie 1 zijn, komt er 1 uit.', 'Do you want three buttons all to be pressed? Put two AND gates in a row. The first looks at A and B, the second at that answer and C. Only if all three are 1 does a 1 come out.'] },
  ],
  of: [
    { h: ['Stap voor stap: de tabel', 'Step by step: the table'], p: ['A 0 en B 0 geeft 0. A 1 en B 0 geeft 1. A 0 en B 1 geeft 1. A 1 en B 1 geeft ook 1. Alleen als geen van beide iets zegt, blijft het 0.', 'A 0 and B 0 gives 0. A 1 and B 0 gives 1. A 0 and B 1 gives 1. A 1 and B 1 also gives 1. Only if neither says anything does it stay 0.'] },
    { h: ['Of in gewone taal', 'Or in everyday words'], p: ['Wil je thee of limonade? Dan bedoel je meestal één van de twee. De OF-poort is ruimer: allebei mag ook. Voor precies één van de twee bestaat een andere poort: ANDERS.', 'Would you like tea or lemonade? Usually you mean one of the two. The OR gate is more generous: both is fine too. For exactly one of the two there is another gate: XOR.'] },
  ],
  nen: [
    { h: ['Stap voor stap: het alarm', 'Step by step: the alarm'], p: ['Deur dicht is 1, raam dicht is 1. Allebei dicht: NEN zegt 0 en het alarm is stil. Gaat de deur open, dan is A 0 en zegt NEN 1: het alarm gaat af. Bij een open raam net zo.', 'Door closed is 1, window closed is 1. Both closed: NAND says 0 and the alarm is quiet. If the door opens, A is 0 and NAND says 1: the alarm goes off. The same with an open window.'] },
    { h: ['Waarom juist NEN?', 'Why NAND of all gates?'], p: ['Een NEN-poort is in een chip het makkelijkst te maken: met maar vier stroomdeurtjes. Daarom bestaan veel chips vanbinnen vooral uit NEN-poorten, ook als ze iets heel anders doen.', 'A NAND gate is the easiest to make in a chip: with only four valves. That is why many chips are mostly made of NAND gates inside, even when they do something quite different.'] },
  ],
  anders: [
    { h: ['Stap voor stap: de trap', 'Step by step: the stairs'], p: ['Beneden 0, boven 0: de lamp is uit. Zet beneden om: 1 en 0 verschillen, de lamp gaat aan. Zet boven ook om: 1 en 1 zijn gelijk, de lamp gaat uit. Elke keer omzetten verandert de lamp.', 'Downstairs 0, upstairs 0: the lamp is off. Flip downstairs: 1 and 0 differ, the lamp goes on. Flip upstairs too: 1 and 1 are the same, the lamp goes off. Every flip changes the lamp.'] },
    { h: ['Een geheimschrift', 'A secret code'], p: ['Neem het bericht 1010 en de geheime sleutel 0110. ANDERS per kolom geeft 1100: dat stuur je op. De ontvanger doet weer ANDERS met dezelfde sleutel en krijgt 1010 terug.', 'Take the message 1010 and the secret key 0110. XOR per column gives 1100: that is what you send. The receiver does XOR again with the same key and gets 1010 back.'] },
  ],
  'meer-poorten': [
    { h: ['NOF stap voor stap', 'NOR step by step'], p: ['NOF (NOR) zegt alleen 1 als A en B allebei 0 zijn. Zodra één van de twee 1 is, zegt hij 0. Het is precies OF met een omkeerder erachter.', 'NOR says 1 only if A and B are both 0. As soon as one of the two is 1, it says 0. It is exactly OR with an inverter behind it.'] },
    { h: ['Welke poort kies je?', 'Which gate do you choose?'], p: ['Is minstens één aan genoeg? Neem OF. Moeten ze allebei aan? Neem EN. Moeten ze verschillen? Neem ANDERS. Wil je precies het omgekeerde, neem dan de poort met een rondje: NEN of NOF.', 'Is at least one on enough? Take OR. Must both be on? Take AND. Must they differ? Take XOR. Want exactly the opposite? Take the gate with a little circle: NAND or NOR.'] },
  ],
  'poorten-uit-poorten': [
    { h: ['NIET uit NEN', 'NOT from NAND'], p: ['Verbind beide ingangen van een NEN-poort met hetzelfde draadje. Dan zijn A en B altijd gelijk. 0 en 0 geeft 1, 1 en 1 geeft 0. Zo wordt NEN een omkeerder.', 'Connect both inputs of a NAND gate to the same wire. Then A and B are always the same. 0 and 0 gives 1, 1 and 1 gives 0. That turns NAND into an inverter.'] },
    { h: ['Reken het na', 'Check it'], p: ['Neem A 1 en B 0. Alle vier zijn NEN-poorten. Poort 1 krijgt 1 en 0: uit komt 1. Poort 2 krijgt A en 1: 0. Poort 3 krijgt B en 1: 1. Poort 4 krijgt 0 en 1: 1.', 'Take A 1 and B 0. All four are NAND gates. Gate 1 gets 1 and 0: out comes 1. Gate 2 gets A and 1: 0. Gate 3 gets B and 1: 1. Gate 4 gets 0 and 1: 1.'] },
  ],
  /* ---------- Rekenen met bits ---------- */
  'binair-tellen': [
    { h: ['Stap voor stap: 13', 'Step by step: 13'], p: ['Welke lampjes moeten aan voor 13? Past 8 erin? Ja, 13 − 8 = 5. Past 4? Ja, 5 − 4 = 1. Past 2? Nee. Past 1? Ja. Dus 1101.', 'Which lights must be on for 13? Does 8 fit? Yes, 13 − 8 = 5. Does 4 fit? Yes, 5 − 4 = 1. Does 2 fit? No. Does 1 fit? Yes. So 1101.'] },
    { h: ['Een getal verdubbelen', 'Doubling a number'], p: ['Schuif alle lampjes één plek naar links en zet rechts een 0. Dan is het getal twee keer zo groot: 0011 is 3, 0110 is 6. Bij gewone getallen maakt een 0 erachter het tien keer zo groot.', 'Shift all lights one place to the left and put a 0 on the right. Then the number is twice as big: 0011 is 3, 0110 is 6. With ordinary numbers a 0 at the end makes it ten times as big.'] },
  ],
  'het-emmertje': [
    { h: ['Hoe snel tikt hij?', 'How fast does it tick?'], p: ['Een grotere stroomrem of een groter emmertje maakt elke tik langzamer. Twee keer zoveel remmen geeft ongeveer twee keer zo lang wachten. Zo kies je zelf hoe snel de tikker gaat.', 'A bigger brake or a bigger bucket makes every tick slower. Twice as much braking gives about twice as long a wait. That way you choose how fast the ticker goes.'] },
    { h: ['Reken mee: een miljard tikken', 'Work it out: a billion ticks'], p: ['Een laptop van 3 gigahertz tikt drie miljard keer per seconde. Eén tik duurt dan een derde van een miljardste seconde. In die tijd komt licht maar tien centimeter ver.', 'A 3 gigahertz laptop ticks three billion times per second. One tick then lasts a third of a billionth of a second. In that time light only travels ten centimetres.'] },
  ],
  'binair-optellen': [
    { h: ['Stap voor stap: 3 + 1', 'Step by step: 3 + 1'], p: ['0011 plus 0001. Rechts: 1 + 1 = 10, schrijf 0 en onthoud 1. Volgende kolom: 1 + 0 + 1 = 10, schrijf 0 en onthoud 1. Dan 0 + 0 + 1 = 1. Samen 0100: 4.', '0011 plus 0001. On the right: 1 + 1 = 10, write 0 and carry 1. Next column: 1 + 0 + 1 = 10, write 0 and carry 1. Then 0 + 0 + 1 = 1. Result 0100: that is 4.'] },
    { h: ['Controleer het zelf', 'Check it yourself'], p: ['Twijfel je? Reken beide getallen om naar gewone getallen, tel op en reken terug. 0101 is 5, 0110 is 6, samen 11. En 1011 is 8 + 2 + 1 = 11. Het klopt.', 'Not sure? Convert both numbers to ordinary numbers, add them and convert back. 0101 is 5, 0110 is 6, together 11. And 1011 is 8 + 2 + 1 = 11. It checks out.'] },
  ],
  aftrekken: [
    { h: ['Stap voor stap: 7 − 3', 'Step by step: 7 − 3'], p: ['3 is 0011. Omkeren geeft 1100, plus 1 geeft 1101. Tel op bij 7: 0111 + 1101 = 10100. De vijfde 1 past niet in vier bits en valt weg. Over blijft 0100: 4.', '3 is 0011. Flipping gives 1100, plus 1 gives 1101. Add to 7: 0111 + 1101 = 10100. The fifth 1 does not fit in four bits and falls off. What remains is 0100: 4.'] },
    { h: ['Net als op de klok', 'Just like on a clock'], p: ['Op een klok is 3 uur terug hetzelfde als 9 uur vooruit, want 3 + 9 = 12. Met vier bits is 3 terug hetzelfde als 13 vooruit, want 3 + 13 = 16.', 'On a clock, 3 hours back is the same as 9 hours forward, because 3 + 9 = 12. With four bits, 3 back is the same as 13 forward, because 3 + 13 = 16.'] },
  ],
  'halve-opteller': [
    { h: ['Alle vier de gevallen', 'All four cases'], p: ['0 + 0: ANDERS 0, EN 0. 0 + 1 en 1 + 0: ANDERS 1, EN 0. 1 + 1: ANDERS 0, EN 1. Samen gelezen: 00, 01, 01 en 10, dus 0, 1, 1 en 2.', '0 + 0: XOR 0, AND 0. 0 + 1 and 1 + 0: XOR 1, AND 0. 1 + 1: XOR 0, AND 1. Read together: 00, 01, 01 and 10, so 0, 1, 1 and 2.'] },
    { h: ['Op je bord', 'On your board'], p: ['Op je bord komt ANDERS uit het ene blokje en EN uit het andere. Elk blokje heeft vier poortwachters, dus je hebt er nog zes over voor later.', 'On your board XOR comes from one block and AND from the other. Each block has four gatekeepers, so you have six left for later.'] },
  ],
  'hele-opteller': [
    { h: ['Stap voor stap: 1 + 1 + 1', 'Step by step: 1 + 1 + 1'], p: ['In een kolom staan A 1, B 1 en een 1 die meereist. Samen is dat drie: in lampjestaal 11. Je schrijft 1 in deze kolom en geeft 1 door naar links.', 'A column holds A 1, B 1 and a 1 that travels along. Together that is three: in light language 11. You write 1 in this column and pass 1 on to the left.'] },
    { h: ['Gemaakt van twee halve', 'Made of two halves'], p: ['Een hele opteller is twee halve optellers achter elkaar. De eerste telt A en B op, de tweede de 1 die meereist. Geeft één van beide iets door, dan regelt een OF-poort de 1 naar links.', 'A full adder is two half adders in a row. The first adds A and B, the second the 1 that travels along. If either carries, an OR gate sends the 1 to the left.'] },
  ],
  cijferschermpje: [
    { h: ['Stap voor stap: de 7', 'Step by step: the 7'], p: ['De streepjes heten a tot en met g. Voor een 7 moeten a, b en c aan: bovenaan en de twee rechts. Voor een 8 gaan ze alle zeven aan. Voor een 1 alleen b en c.', 'The segments are called a to g. For a 7, a, b and c must be on: the top one and the two on the right. For an 8 all seven go on. For a 1 only b and c.'] },
    { h: ['Elk streepje een stroomrem', 'A brake for every segment'], p: ['Elk streepje is een eigen lampje en heeft dus een eigen stroomrem nodig. Deel je één stroomrem voor alle streepjes, dan brandt een 1 veel feller dan een 8.', 'Every segment is its own light, so it needs its own brake. Share one brake between all segments and a 1 shines much brighter than an 8.'] },
  ],
  'tot-255': [
    { h: ['Stap voor stap: 100 + 50', 'Step by step: 100 + 50'], p: ['100 is 0110 0100, 50 is 0011 0010. De rechter opteller telt 0100 + 0010 = 0110. De linker telt 0110 + 0011 = 1001. Samen 1001 0110: 128 + 16 + 4 + 2 = 150.', '100 is 0110 0100, 50 is 0011 0010. The right adder adds 0100 + 0010 = 0110. The left one adds 0110 + 0011 = 1001. Together 1001 0110: 128 + 16 + 4 + 2 = 150.'] },
    { h: ['Hoeveel lampjes heb je nodig?', 'How many lights do you need?'], p: ['Voor getallen tot 1000 zijn acht lampjes te weinig. Met tien lampjes tel je tot 1023. Elk lampje erbij verdubbelt hoe ver je komt. Je laptop rekent met 64 lampjes tegelijk.', 'For numbers up to 1000 eight lights are too few. With ten lights you count to 1023. Every extra light doubles how far you get. Your laptop calculates with 64 lights at once.'] },
  ],
  /* ---------- Onthouden ---------- */
  flipflop: [
    { h: ['Stap voor stap: zetten', 'Step by step: setting'], p: ['Het lampje is uit. Druk op S: de poort bij S geeft 0, de andere poort daardoor 1, en het lampje gaat aan. Laat S los: die 1 houdt de poort bij S op 0. Het lampje blijft aan.', 'The light is off. Press S: the gate at S gives 0, so the other gate gives 1, and the light goes on. Let go of S: that 1 keeps the gate at S at 0. The light stays on.'] },
    { h: ['Allebei tegelijk?', 'Both at once?'], p: ['Druk je S en R tegelijk in, dan geven beide poorten 0. Laat je ze precies tegelijk los, dan weet niemand hoe het lampje eindigt. Daarom druk je ze nooit allebei tegelijk.', 'Press S and R at the same time and both gates give 0. Let go of them at exactly the same moment and nobody knows how the light ends up. That is why you never press both at once.'] },
  ],
  'lekkend-geheugen': [
    { h: ['Reken mee: hoeveel emmertjes?', 'Work it out: how many buckets?'], p: ['Een laptop met 16 gigabyte werkgeheugen heeft zo’n 128 miljard emmertjes. Elk emmertje krijgt ongeveer elke 64 duizendste seconde een beurt om bijgevuld te worden. Dat is ruim vijftien keer per seconde.', 'A laptop with 16 gigabytes of working memory has about 128 billion buckets. Each bucket gets a turn to be topped up about every 64 thousandths of a second. That is more than fifteen times per second.'] },
    { h: ['Waarom dan toch emmertjes?', 'Why buckets anyway?'], p: ['Een bit als flipflop kost zes stroomdeurtjes, een bit als emmertje maar één deurtje en een emmertje. Zo past er veel meer werkgeheugen op een chip en is het goedkoper. Het verversen neem je op de koop toe.', 'A bit as a flip-flop costs six valves, a bit as a bucket only one valve and a bucket. That way much more working memory fits on a chip and it is cheaper. You accept the refreshing as part of the deal.'] },
  ],
  schuifregister: [
    { h: ['Stap voor stap: 1011 versturen', 'Step by step: sending 1011'], p: ['De draad brengt eerst 1, dan 0, dan 1, dan 1. Na de eerste tik staat in het eerste vakje een 1. Bij elke tik schuift alles één vakje op. Na vier tikken staan alle vier de bits naast elkaar.', 'The wire brings 1 first, then 0, then 1, then 1. After the first tick the first box holds a 1. On every tick everything moves one box on. After four ticks all four bits stand side by side.'] },
    { h: ['Hoe snel kan dat?', 'How fast can that go?'], p: ['Een gewone USB-aansluiting stuurt tot 480 miljoen bits per seconde na elkaar over één paar draadjes. Zender en ontvanger moeten dan precies dezelfde maat houden, anders schuift de ontvanger op het verkeerde moment.', 'An ordinary USB connection sends up to 480 million bits per second one after another over one pair of wires. Sender and receiver must keep exactly the same beat, otherwise the receiver shifts at the wrong moment.'] },
  ],
  'een-neuron': [
    { h: ['Reken mee', 'Work it out'], p: ['Ingangen 1, 0 en 1, gewichten 2, 1 en 1, drempel 3. Reken: 1 × 2 + 0 × 1 + 1 × 1 = 3. Dat haalt de drempel, dus het neuron zegt ja.', 'Inputs 1, 0 and 1, weights 2, 1 and 1, threshold 3. Work it out: 1 × 2 + 0 × 1 + 1 × 1 = 3. That reaches the threshold, so the neuron says yes.'] },
    { h: ['Een neuron kan EN en OF zijn', 'A neuron can be AND and OR'], p: ['Twee ingangen met gewicht 1. Met drempel 2 moeten ze allebei aan: dat is EN. Met drempel 1 is één genoeg: dat is OF. Alleen door de drempel te veranderen krijg je een andere poortwachter.', 'Two inputs with weight 1. With threshold 2 both must be on: that is AND. With threshold 1 one is enough: that is OR. Just by changing the threshold you get a different gatekeeper.'] },
  ],
  'register-en-teller': [
    { h: ['Stap voor stap: van 7 naar 8', 'Step by step: from 7 to 8'], p: ['De teller staat op 0111: dat is 7. Bij de volgende tik wordt het 1000: 8. Drie lampjes gaan uit en één gaat aan, allemaal op hetzelfde moment, omdat ze dezelfde tik volgen.', 'The counter shows 0111: that is 7. On the next tick it becomes 1000: 8. Three lights go off and one goes on, all at the same moment, because they follow the same tick.'] },
    { h: ['Een teller als klok', 'A counter as a clock'], p: ['Een teller die elke seconde één optelt, is een stopwatch. Laat hem na 59 weer bij 0 beginnen en geef dan een tik aan een tweede teller. Die telt de minuten.', 'A counter that adds one every second is a stopwatch. Let it start at 0 again after 59 and then give a tick to a second counter. That one counts the minutes.'] },
  ],
  'kijken-op-de-tik': [
    { h: ['Stap voor stap', 'Step by step'], p: ['D staat op 1. Tik: Q wordt 1. Zet D op 0: Q blijft 1. Zet D weer op 1 en daarna op 0, nog steeds zonder tik: Q blijft 1. Pas bij de volgende tik wordt Q 0.', 'D is 1. Tick: Q becomes 1. Set D to 0: Q stays 1. Set D to 1 again and then to 0, still without a tick: Q stays 1. Only on the next tick does Q become 0.'] },
    { h: ['Waarom op de tik?', 'Why on the tick?'], p: ['In een computer wiebelen draadjes even heen en weer voordat ze stil staan. Kijkt elk vakje alleen op de tik, dan maakt dat gewiebel niets uit. Iedereen kijkt tegelijk, als alles klaar is.', 'In a computer wires wobble back and forth for a moment before they settle. If every box only looks on the tick, that wobbling does not matter. Everyone looks at the same time, when everything is ready.'] },
  ],
  'de-accumulator': [
    { h: ['Stap voor stap: 5 + 3 + 2', 'Step by step: 5 + 3 + 2'], p: ['Het geheugen staat op 0. B is 5, druk op =: het geheugen wordt 5. B is 3, druk op =: 8. B is 2, druk op =: 10. Zo tel je een hele rij getallen op.', 'The memory is 0. B is 5, press =: the memory becomes 5. B is 3, press =: 8. B is 2, press =: 10. That is how you add up a whole row of numbers.'] },
    { h: ['Op je rekenmachine', 'On your calculator'], p: ['Typ op een rekenmachine 5 + 3 + 2. Na elke plus zie je het tussenantwoord: eerst 5, dan 8, dan 10. Dat tussenantwoord zit in precies zo’n geheugen.', 'Type 5 + 3 + 2 on a calculator. After every plus you see the running total: first 5, then 8, then 10. That running total sits in exactly such a memory.'] },
  ],
  'keer-is-vaak-optellen': [
    { h: ['Stap voor stap: 4 × 3', 'Step by step: 4 × 3'], p: ['Teller 4, geheugen 0, B is 3. Tik: geheugen 3, teller 3. Tik: 6 en 2. Tik: 9 en 1. Tik: 12 en 0. De teller is 0, dus de machine stopt. Antwoord 12.', 'Counter 4, memory 0, B is 3. Tick: memory 3, counter 3. Tick: 6 and 2. Tick: 9 and 1. Tick: 12 and 0. The counter is 0, so the machine stops. Answer 12.'] },
    { h: ['Slimmer: schuiven', 'Smarter: shifting'], p: ['Een echte processor telt bij 13 × 5 niet dertien keer op. 13 is 8 + 4 + 1, dus telt hij 5 × 8, 5 × 4 en 5 × 1 op. Keer 8 is drie plekken schuiven.', 'A real processor does not add thirteen times for 13 × 5. 13 is 8 + 4 + 1, so it adds 5 × 8, 5 × 4 and 5 × 1. Times 8 is shifting three places.'] },
  ],
  'delen-is-vaak-aftrekken': [
    { h: ['Stap voor stap: 20 : 6', 'Step by step: 20 ÷ 6'], p: ['Geheugen 20, teller 0. Tik: 14 en 1. Tik: 8 en 2. Tik: 2 en 3. Nu past 6 niet meer in 2. Antwoord 3, rest 2. Controle: 3 × 6 + 2 = 20.', 'Memory 20, counter 0. Tick: 14 and 1. Tick: 8 and 2. Tick: 2 and 3. Now 6 no longer fits into 2. Answer 3, remainder 2. Check: 3 × 6 + 2 = 20.'] },
    { h: ['Delen door 0', 'Dividing by 0'], p: ['Probeer 5 : 0. Er gaat steeds 0 af, dus het geheugen wordt nooit kleiner en hoeft nooit te lenen. De machine zou eeuwig doortellen. Daarom geeft een rekenmachine bij delen door 0 een foutmelding.', 'Try 5 ÷ 0. Each time 0 is taken off, so the memory never gets smaller and never has to borrow. The machine would count forever. That is why a calculator gives an error when you divide by 0.'] },
  ],
  'van-bits-naar-cijfers': [
    { h: ['Stap voor stap: 23', 'Step by step: 23'], p: ['De kopie staat op 23 en telt af. De eenheden tellen 1, 2, tot 9, en dan 0 met een tik voor de tientallen. Na 23 stappen staan er 2 tientallen en 3 eenheden: 23.', 'The copy shows 23 and counts down. The ones count 1, 2, up to 9, and then 0 with a tick for the tens. After 23 steps there are 2 tens and 3 ones: 23.'] },
    { h: ['Het kan ook met delen', 'It also works by dividing'], p: ['Deel door 10 en de rest is het laatste cijfer. 237 : 10 = 23, rest 7. 23 : 10 = 2, rest 3. Zo krijg je 2, 3 en 7. Een processor met een deelopdracht doet het zo.', 'Divide by 10 and the remainder is the last digit. 237 ÷ 10 = 23, remainder 7. 23 ÷ 10 = 2, remainder 3. That gives 2, 3 and 7. A processor with a divide instruction does it this way.'] },
  ],
  rekenblok: [
    { h: ['Stap voor stap: OF en ANDERS', 'Step by step: OR and XOR'], p: ['1100 OF 1010: per kolom is één 1 genoeg, dus 1110. 1100 ANDERS 1010: per kolom 1 als ze verschillen, dus 0110.', '1100 OR 1010: per column one 1 is enough, so 1110. 1100 XOR 1010: per column 1 if they differ, so 0110.'] },
    { h: ['Bits kiezen met EN', 'Picking bits with AND'], p: ['Wil je alleen de rechter twee bits van 1011 bekijken? Doe EN met 0011: uit komt 0011. Waar 0011 een 0 heeft, wordt alles 0. Zo kiest een programma welke bits het bekijkt.', 'Want to look only at the right two bits of 1011? Do AND with 0011: out comes 0011. Wherever 0011 has a 0, everything becomes 0. That is how a program picks which bits it looks at.'] },
  ],
  /* ---------- De computer ---------- */
  'de-processor': [
    { h: ['Stap voor stap: drie opdrachten', 'Step by step: three instructions'], p: ['Plek 0 zegt: zet 5 klaar. Plek 1 zegt: tel er 3 bij. Plek 2 zegt: laat het zien. De teller wijst 0, 1 en dan 2 aan. Na drie keer halen en doen staat er 8 in beeld.', 'Place 0 says: get 5 ready. Place 1 says: add 3. Place 2 says: show it. The counter points at 0, 1 and then 2. After fetching and doing three times, 8 is on the screen.'] },
    { h: ['Een echte processor', 'A real processor'], p: ['De processor in een laptop doet miljarden opdrachten per seconde en heeft meerdere kernen: losse processors op één chip. Toch doet elke kern hetzelfde als jouw computer: halen, begrijpen, doen.', 'The processor in a laptop does billions of instructions per second and has several cores: separate processors on one chip. Yet every core does the same as your computer: fetch, understand, do.'] },
  ],
  'een-opdracht-onthouden': [
    { h: ['Stap voor stap: 12 ÷ 4', 'Step by step: 12 ÷ 4'], p: ['Je drukt op ÷: het opdrachtregister wordt 11. Aftrekken en Keer staan allebei aan, dus de machine trekt steeds 4 af en telt mee. Na drie keer is 12 op en zie je 3.', 'You press ÷: the instruction register becomes 11. Subtract and Multiply are both on, so the machine keeps taking off 4 and counting. After three times 12 is used up and you see 3.'] },
    { h: ['Waarom onthouden?', 'Why remember?'], p: ['Zonder register werkt de machine alleen zolang je de knop vasthoudt. Met het register druk je één keer op ÷ en typ je daarna rustig de getallen in.', 'Without a register the machine only works while you hold the button. With the register you press ÷ once and then calmly type in the numbers.'] },
  ],
  'laatjes-met-nummers': [
    { h: ['Reken mee: hoeveel laatjes?', 'Work it out: how many drawers?'], p: ['Met 4 adresdraadjes kies je uit 16 laatjes, van 0 tot en met 15. Met 8 draadjes zijn het er 256. Elk draadje erbij verdubbelt het aantal laatjes, net als bij lampjes.', 'With 4 address wires you choose from 16 drawers, from 0 to 15. With 8 wires there are 256. Every extra wire doubles the number of drawers, just like with lights.'] },
    { h: ['Twee tegelijk op de bus', 'Two on the bus at once'], p: ['Praten de chip en het poortje tegelijk, dan duwt de één misschien een 1 en de ander een 0 op hetzelfde draadje. Er loopt dan veel stroom en het getal klopt niet. Daarom zwijgt er altijd één.', 'If the chip and the gate talk at the same time, one may push a 1 and the other a 0 onto the same wire. Then a lot of current flows and the number is wrong. That is why one of them always stays quiet.'] },
  ],
  'de-vinger-die-aanwijst': [
    { h: ['Stap voor stap', 'Step by step'], p: ['De teller staat op 3, de chip laat plek 3 zien. Tik: de teller wordt 4 en je ziet plek 4. Zo lees je het geheugen van boven naar beneden, zonder zelf een adres te kiezen.', 'The counter is at 3, the chip shows place 3. Tick: the counter becomes 4 and you see place 4. That way you read the memory from top to bottom without choosing an address yourself.'] },
    { h: ['In je laptop', 'In your laptop'], p: ['Ook je laptop heeft een programmateller. Hij wijst naar een plek in een werkgeheugen met miljarden plekken. Open je een app, dan springt de teller naar de eerste opdracht van die app.', 'Your laptop has a program counter too. It points to a place in a working memory with billions of places. When you open an app, the counter jumps to the first instruction of that app.'] },
  ],
  'opdracht-voor-opdracht': [
    { h: ['Stap voor stap: twee tikken', 'Step by step: two ticks'], p: ['Tik 1, halen: de teller staat op 2, de opdracht van plek 2 gaat in het register en de teller wordt 3. Tik 2, doen: de besturing voert de opdracht uit. Dan weer halen, nu van plek 3.', 'Tick 1, fetch: the counter is at 2, the instruction from place 2 goes into the register and the counter becomes 3. Tick 2, do: the control carries out the instruction. Then fetch again, now from place 3.'] },
    { h: ['Waarom twee stappen?', 'Why two steps?'], p: ['Halen en doen gebruiken allebei de bus: eerst komt de opdracht erover, daarna het getal waar hij mee werkt. Dat kan niet op hetzelfde moment, dus doet de computer het om de beurt.', 'Fetching and doing both use the bus: first the instruction comes over it, then the number it works with. That cannot happen at the same moment, so the computer takes turns.'] },
  ],
  'een-getal-als-opdracht': [
    { h: ['Reken mee', 'Work it out'], p: ['80 = 16 × 5 + 0: opdracht 5, Toon. Bij Toon doet de plek er niet toe. En Laad met plek 12? Dat is 16 × 1 + 12 = 28.', '80 = 16 × 5 + 0: instruction 5, Show. With Show the place does not matter. And Load with place 12? That is 16 × 1 + 12 = 28.'] },
    { h: ['In lampjes', 'In lights'], p: ['23 is 0001 0111. De linker vier lampjes zijn 0001: opdracht 1, Laad. De rechter vier zijn 0111: plek 7. Zo hoeft de vertaler maar naar vier draadjes te kijken.', '23 is 0001 0111. The left four lights are 0001: instruction 1, Load. The right four are 0111: place 7. So the translator only needs to look at four wires.'] },
  ],
  'het-rekenhart-van-de-computer': [
    { h: ['Stap voor stap: 9 − 4', 'Step by step: 9 − 4'], p: ['4 is 0000 0100. Omdraaien geeft 1111 1011, plus 1 geeft 1111 1100. Optellen bij 9 geeft 1 0000 0101. De negende 1 valt weg en er blijft 5 over.', '4 is 0000 0100. Flipping gives 1111 1011, plus 1 gives 1111 1100. Adding to 9 gives 1 0000 0101. The ninth 1 falls off and 5 remains.'] },
    { h: ['Het bit van 32', 'The bit worth 32'], p: ['Laad is 16, Plus 32 en Min 48. In lampjes is de linker helft 0001, 0010 en 0011. Het lampje van 32 brandt bij Plus en Min, en niet bij Laad.', 'Load is 16, Add 32 and Subtract 48. In lights the left half is 0001, 0010 and 0011. The light worth 32 is on for Add and Subtract, and not for Load.'] },
  ],
  'herhalen-en-beslissen': [
    { h: ['Stap voor stap: een lus', 'Step by step: a loop'], p: ['Plek 0: Min, haal 1 af. Plek 1: Spring als over, naar plek 0. Begin met 3. Bij 2, 1 en 0 paste het, dus springt hij terug. Bij 0 − 1 past het niet: door naar plek 2.', 'Place 0: Subtract, take off 1. Place 1: Jump if over, to place 0. Start with 3. At 2, 1 and 0 it fitted, so it jumps back. At 0 − 1 it does not fit: on to place 2.'] },
    { h: ['Bewaren voor later', 'Saving for later'], p: ['Bewaar zet het werkgetal op een plek, zodat je het later terug kunt laden. Zo onthoudt een programma een teller of een tussenantwoord, terwijl het werkgetal iets anders doet.', 'Save puts the working number in a place, so you can load it back later. That way a program remembers a counter or a running total while the working number does something else.'] },
  ],
  'keer-zonder-keer': [
    { h: ['Stap voor stap: 6 × 3', 'Step by step: 6 × 3'], p: ['De som is 0, de teller 3. Elke ronde: som plus 6 en teller min 1. Na ronde 1: 6 en 2. Na ronde 2: 12 en 1. Na ronde 3: 18 en 0. Klaar: 18.', 'The sum is 0, the counter 3. Every round: sum plus 6 and counter minus 1. After round 1: 6 and 2. After round 2: 12 and 1. After round 3: 18 and 0. Done: 18.'] },
    { h: ['Software in je telefoon', 'Software in your phone'], p: ['Een app op je telefoon bestaat ook uit simpele opdrachten: laden, rekenen, vergelijken, springen en bewaren. Alleen zijn het er miljoenen, en een vertaalprogramma maakte ze uit een taal die mensen kunnen lezen.', 'An app on your phone also consists of simple instructions: load, calculate, compare, jump and save. Only there are millions of them, and a translating program made them from a language people can read.'] },
  ],
  'toetsen-worden-getallen': [
    { h: ['Stap voor stap: 4 en 2', 'Step by step: 4 and 2'], p: ['Je typt 4: het getal wordt 4. Je typt 2: de 4 schuift op en wordt 4 × 16 = 64, en de 2 komt erbij: 66. In lampjes is dat 0100 0010.', 'You type 4: the number becomes 4. You type 2: the 4 moves up and becomes 4 × 16 = 64, and the 2 is added: 66. In lights that is 0100 0010.'] },
    { h: ['Waarom 16 en niet 10?', 'Why 16 and not 10?'], p: ['Een toets is vier bits, en vier bits opschuiven maakt een getal 16 keer zo groot. Daarom zijn er 16 toetsen, van 0 tot en met 15. Voor 10 tot en met 15 schrijft men A tot F.', 'A key is four bits, and shifting four bits makes a number 16 times as big. That is why the keypad has 16 keys, from 0 to 15. People often write 10 to 15 as A to F.'] },
  ],
  'letters-zijn-getallen': [
    { h: ['Stap voor stap: HOI', 'Step by step: HI!'], p: ['H is 72, O is 79 en I is 73. Het lettervenster krijgt drie getallen na elkaar en zet ze op de volgende plekken. Kleine letters zijn 32 hoger: h is 104.', 'H is 72, I is 73 and ! is 33. The letter window gets three numbers one after another and puts them in the next places. Small letters are 32 higher: h is 104.'] },
    { h: ['Meer dan 256 tekens', 'More than 256 characters'], p: ['Acht lampjes geven 256 tekens: te weinig voor Chinees of emoji. Daarom gebruiken computers nu Unicode, een lijst met meer dan honderdvijftigduizend tekens. Eén teken kost dan soms twee tot vier getallen.', 'Eight lights give 256 characters: too few for Chinese or emoji. That is why computers now use Unicode, a list of more than a hundred and fifty thousand characters. One character then sometimes takes two to four numbers.'] },
  ],
  'beslissen-op-nul': [
    { h: ['Stap voor stap: 0000 0100', 'Step by step: 0000 0100'], p: ['Ronde 1: OF van elk paar geeft 0, 0, 1 en 0. Ronde 2: 0 en 1. Ronde 3: 1. Er staat dus een 1 in het getal. Het is niet 0 en de computer springt niet.', 'Round 1: OR of each pair gives 0, 0, 1 and 0. Round 2: 0 and 1. Round 3: 1. So there is a 1 in the number. It is not 0 and the computer does not jump.'] },
    { h: ['Tel af tot nul', 'Count down to zero'], p: ['Een lus die 3 keer moet: zet 3 klaar. Spring als nul naar het eind. Doe het werk, haal 1 af, spring terug. Bij 3, 2 en 1 werkt hij, bij 0 springt hij eruit.', 'A loop that must run 3 times: get 3 ready. Jump if zero to the end. Do the work, take off 1, jump back. At 3, 2 and 1 it works, at 0 it jumps out.'] },
  ],
  'geheugen-zonder-stroom': [
    { h: ['Reken mee: hoe lang schrijven?', 'Work it out: how long to write?'], p: ['Eén getal schrijven duurt ongeveer een honderdste seconde. 256 getallen kosten dus ruim twee seconden. Werkgeheugen schrijft dezelfde 256 getallen in minder dan een duizendste seconde.', 'Writing one number takes about a hundredth of a second. So 256 numbers take more than two seconds. Working memory writes the same 256 numbers in less than a thousandth of a second.'] },
    { h: ['Slijt het?', 'Does it wear out?'], p: ['Elke plek kun je ongeveer honderdduizend keer beschrijven. Daarna lekt het laagje. Lezen kan zo vaak als je wilt. Een SSD verdeelt het schrijven daarom over alle plekken.', 'You can write each place about a hundred thousand times. After that the layer leaks. Reading can be done as often as you like. That is why an SSD spreads the writing over all places.'] },
  ],
};
