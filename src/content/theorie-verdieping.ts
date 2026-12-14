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
};
