/**
 * Denkpuzzels (keuze Rene, 16 dec 2026): bij elk hoofdstuk één probleem zonder stappenplan. Je rekent of redeneert
 * zelf en vult een getal in. Er zijn twee hints en een uitwerking. Een puzzel gaat over de inhoud, nooit over de les.
 * De sleutel is <pad>/<hoofdstuk>, met het hoofdstuk zoals in PAD_PROGRAMMA.vragen. Verhaalhoofdstukken hebben geen puzzel.
 * In de uitwerking staat het antwoord letterlijk, zonder punt tussen duizendtallen (de test kijkt dat na).
 * Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen';

export interface Denkpuzzel {
  titel: Words;
  /** De situatie en de vraag. */
  vraag: Words;
  antwoord: number;
  /** Hoeveel het antwoord mag afwijken (standaard 0). */
  marge?: number;
  /** De eenheid achter het invulvak, zoals volt of seconden. */
  eenheid?: Words;
  hints: [Words, Words];
  uitwerking: Words;
}

export const DENKPUZZELS: Record<string, Denkpuzzel> = {
  /* ---------- Computer bouwen ---------- */
  'computer/0': {
    titel: ['Drie batterijen op een rij', 'Three batteries in a row'],
    vraag: ['Je zet drie batterijen van 1,5 volt achter elkaar in een houder: de plus van de ene tegen de min van de volgende. Hoeveel volt geeft de houder?', 'You put three 1.5 volt batteries in a row in a holder: the plus of one against the minus of the next. How many volts does the holder give?'],
    antwoord: 4.5, eenheid: ['volt', 'volts'],
    hints: [['Achter elkaar duwt elke batterij een stukje extra.', 'In a row, every battery pushes a bit extra.'], ['Tel de spanningen op.', 'Add the voltages up.']],
    uitwerking: ['Achter elkaar tellen spanningen op: 1,5 + 1,5 + 1,5 = 4,5 volt. Zo komen vier batterijen op 6 volt, wat al te veel is voor de meeste chips.', 'In a row, voltages add up: 1.5 + 1.5 + 1.5 = 4.5 volts. Four batteries would give 6 volts, which is already too much for most chips.'],
  },
  'computer/1': {
    titel: ['Hoeveel stroom door je lampje?', 'How much current through your light?'],
    vraag: ['Een rood lampje (LED) neemt 2 volt voor zichzelf. De voeding is 5 volt en de stroomrem is 220 ohm. Hoeveel milliampère loopt er ongeveer, afgerond op hele milliampère?', 'A red light (LED) takes 2 volts for itself. The supply is 5 volts and the brake is 220 ohms. About how many milliamps flow, rounded to whole milliamps?'],
    antwoord: 14, marge: 1, eenheid: ['milliampère', 'milliamps'],
    hints: [['Hoeveel volt blijft er over voor de stroomrem?', 'How many volts are left for the brake?'], ['Stroom is spanning gedeeld door de rem: deel de overgebleven volt door 220.', 'Current is voltage divided by the brake: divide the remaining volts by 220.']],
    uitwerking: ['Over de stroomrem staat 5 − 2 = 3 volt. De stroom is 3 gedeeld door 220 = 0,0136 ampère, ongeveer 14 milliampère. Genoeg om fel te branden en veilig voor het lampje.', 'Across the brake there is 5 − 2 = 3 volts. The current is 3 divided by 220 = 0.0136 amps, about 14 milliamps. Enough to shine brightly and safe for the light.'],
  },
  'computer/2': {
    titel: ['Een lamp voor drie schakelaars', 'A lamp for three switches'],
    vraag: ['Een lamp brandt als een oneven aantal van drie schakelaars aan staat, zoals bij een traplamp met drie knoppen. Drie schakelaars hebben samen 8 standen. Bij hoeveel standen brandt de lamp?', 'A lamp is on when an odd number of three switches is on, like a stair light with three buttons. Three switches have 8 positions together. In how many positions is the lamp on?'],
    antwoord: 4,
    hints: [['Schrijf de 8 standen op, van uit uit uit tot aan aan aan.', 'Write out the 8 positions, from off off off to on on on.'], ['Oneven is 1 of 3 schakelaars aan.', 'Odd means 1 or 3 switches on.']],
    uitwerking: ['Eén schakelaar aan kan op 3 manieren, alle drie aan op 1 manier: samen 4 standen. Zo werkt een ANDERS-poort (XOR) met drie ingangen: elke knop keert de lamp om.', 'One switch on can happen in 3 ways, all three on in 1 way: 4 positions together. That is how an XOR with three inputs works: every button flips the lamp.'],
  },
  'computer/3': {
    titel: ['Optellen met een vijfde lampje', 'Adding with a fifth light'],
    vraag: ['Vier lampjes staan voor 8, 4, 2 en 1. Je telt aan-uit-aan-aan op bij uit-aan-aan-uit. Er is een vijfde lampje voor wat niet past. Welk gewoon getal komt eruit?', 'Four lights stand for 8, 4, 2 and 1. You add on-off-on-on to off-on-on-off. There is a fifth light for what does not fit. Which ordinary number comes out?'],
    antwoord: 17,
    hints: [['Zet eerst allebei om naar een gewoon getal.', 'First turn both into an ordinary number.'], ['Aan-uit-aan-aan is 8 + 2 + 1.', 'On-off-on-on is 8 + 2 + 1.']],
    uitwerking: ['Aan-uit-aan-aan is 8 + 2 + 1 = 11, uit-aan-aan-uit is 4 + 2 = 6. Samen 17. Dat past niet in vier lampjes (hooguit 15), dus het vijfde lampje (16) gaat aan en daarnaast alleen het lampje voor 1.', 'On-off-on-on is 8 + 2 + 1 = 11, off-on-on-off is 4 + 2 = 6. Together 17. That does not fit in four lights (at most 15), so the fifth light (16) turns on, plus only the light for 1.'],
  },
  'computer/4': {
    titel: ['Rondjes van een teller', 'Laps of a counter'],
    vraag: ['Een teller van vier geheugenvakjes telt bij elke tik één verder en springt na 15 terug naar 0. Hij staat op 0 en krijgt 37 tikken. Op welk getal staat hij dan?', 'A counter of four memory cells counts up by one at every tick and jumps back to 0 after 15. It is at 0 and gets 37 ticks. Which number is it on then?'],
    antwoord: 5,
    hints: [['Na hoeveel tikken staat hij weer op 0?', 'After how many ticks is it back on 0?'], ['Na 16 tikken is hij één rondje rond. Hoeveel blijft er over na twee rondjes?', 'After 16 ticks it has done one lap. How many are left after two laps?']],
    uitwerking: ['Een rondje is 16 tikken. Twee rondjes zijn 32 tikken, dan staat hij weer op 0. Er blijven 37 − 32 = 5 tikken over, dus hij staat op 5.', 'One lap is 16 ticks. Two laps are 32 ticks, then it is back on 0. That leaves 37 − 32 = 5 ticks, so it is on 5.'],
  },
  'computer/5': {
    titel: ['Waar stopt het programma?', 'Where does the program stop?'],
    vraag: ['Een programma begint met 0 in een vakje. Elke stap telt het er 3 bij. Daarna springt het terug zolang het getal kleiner is dan 20. Welk getal staat er in het vakje als het programma stopt?', 'A program starts with 0 in a box. Every step it adds 3. Then it jumps back as long as the number is smaller than 20. Which number is in the box when the program stops?'],
    antwoord: 21,
    hints: [['Schrijf de getallen op: 3, 6, 9 …', 'Write out the numbers: 3, 6, 9 …'], ['Het kijkt pas na het optellen of het moet terugspringen.', 'It only checks whether to jump back after adding.']],
    uitwerking: ['Het vakje wordt 3, 6, 9, 12, 15, 18. Bij 18 is het nog kleiner dan 20, dus het springt terug en telt nog eens 3 op: 21. Nu is het niet meer kleiner dan 20, en het programma stopt op 21.', 'The box becomes 3, 6, 9, 12, 15, 18. At 18 it is still smaller than 20, so it jumps back and adds 3 once more: 21. Now it is no longer smaller than 20, and the program stops at 21.'],
  },
  'computer/6': {
    titel: ['Een OF-poort uit NEN-poorten', 'An OR gate from NAND gates'],
    vraag: ['Een NIET-poort (NOT) maak je uit één NEN-poort (NAND) door beide ingangen aan elkaar te knopen. Een OF-poort (OR) is een NEN-poort waarvan je eerst beide ingangen omkeert. Hoeveel NEN-poorten heb je samen nodig voor één OF-poort?', 'You make a NOT gate from one NAND gate by tying both inputs together. An OR gate is a NAND gate whose two inputs you first flip. How many NAND gates do you need together for one OR gate?'],
    antwoord: 3,
    hints: [['Elke ingang moet eerst door een NIET-poort.', 'Every input first has to go through a NOT gate.'], ['Twee NIET-poorten, en dan nog de NEN-poort zelf.', 'Two NOT gates, and then the NAND gate itself.']],
    uitwerking: ['Twee NEN-poorten als NIET keren A en B om, en een derde NEN-poort maakt daar OF van: 3 samen. Een 74HC00 · vier NEN-poorten heeft er vier, dus je houdt er nog één over.', 'Two NAND gates as NOT flip A and B, and a third NAND gate turns that into OR: 3 together. A 74HC00 · four NAND gates has four, so you still have one left.'],
  },
  'computer/7': {
    titel: ['Te groot voor acht lampjes', 'Too big for eight lights'],
    vraag: ['Je telt 200 en 100 op met acht lampjes, die samen tot 255 gaan. Het lampje voor wat niet past (de overloop) zit er niet op. Welk getal laten de acht lampjes zien?', 'You add 200 and 100 with eight lights, which together go up to 255. The light for what does not fit (the overflow) is missing. Which number do the eight lights show?'],
    antwoord: 44,
    hints: [['200 + 100 is meer dan 255. Wat gebeurt er met wat niet past?', '200 + 100 is more than 255. What happens to what does not fit?'], ['Het negende lampje is 256 waard. Haal dat eraf.', 'The ninth light is worth 256. Take that off.']],
    uitwerking: ['200 + 100 = 300. Het negende lampje zou 256 betekenen, maar dat ontbreekt, dus je ziet 300 − 256 = 44. Zo loopt een teller in een oud spelletje van 255 ineens terug naar een klein getal.', '200 + 100 = 300. The ninth light would mean 256, but it is missing, so you see 300 − 256 = 44. That is how a counter in an old game suddenly runs from 255 back to a small number.'],
  },
  'computer/8': {
    titel: ['Een opdracht als getal', 'An instruction as a number'],
    vraag: ['In de computer die je bouwde is een opdrachtgetal 16 keer het opdrachtnummer plus de plek. Plus heeft nummer 2. Welk opdrachtgetal betekent: tel het getal op plek 9 erbij?', 'In the computer you built an instruction code is 16 times the instruction number plus the place. Plus has number 2. Which instruction code means: add the number at place 9?'],
    antwoord: 41,
    hints: [['Reken eerst 16 keer 2.', 'First work out 16 times 2.'], ['Tel de plek erbij op.', 'Add the place.']],
    uitwerking: ['16 × 2 = 32 voor Plus, en 32 + 9 = 41. De computer haalt 41 op, ziet in de bovenste vier bits een 2 (Plus) en in de onderste vier een 9 (de plek).', '16 × 2 = 32 for Plus, and 32 + 9 = 41. The computer fetches 41, sees a 2 (Plus) in the top four bits and a 9 (the place) in the bottom four.'],
  },
  'computer/9-1': {
    titel: ['Hoeveel doet een laptop per seconde?', 'How much does a laptop do per second?'],
    vraag: ['De tikker van een processor tikt 3 miljard keer per seconde. Per tik voert één kern 4 opdrachten uit, en de processor heeft 8 kernen. Hoeveel miljard opdrachten per seconde zijn dat?', 'A processor’s ticker ticks 3 billion times per second. Per tick one core runs 4 instructions, and the processor has 8 cores. How many billion instructions per second is that?'],
    antwoord: 96, eenheid: ['miljard', 'billion'],
    hints: [['Hoeveel doet één kern per seconde?', 'How much does one core do per second?'], ['3 × 4 voor één kern, dan keer het aantal kernen.', '3 × 4 for one core, then times the number of cores.']],
    uitwerking: ['Eén kern doet 3 × 4 = 12 miljard opdrachten per seconde, acht kernen samen 12 × 8 = 96 miljard. De computer die je op het prikbord bouwde, doet er een paar per seconde.', 'One core does 3 × 4 = 12 billion instructions per second, eight cores together 12 × 8 = 96 billion. The computer you built on the board does a few per second.'],
  },
  'computer/9-2': {
    titel: ['Stroom uit het stopcontact', 'Power from the socket'],
    vraag: ['In een pc gebruikt de processor 65 watt, de videokaart 200 watt en de rest samen 35 watt. De voeding haalt 80 procent van wat hij uit het stopcontact neemt goed door; de rest wordt warmte. Hoeveel watt neemt de pc uit het stopcontact?', 'In a PC the processor uses 65 watts, the graphics card 200 watts and the rest together 35 watts. The power supply passes on 80 percent of what it takes from the socket; the rest becomes heat. How many watts does the PC take from the socket?'],
    antwoord: 375, eenheid: ['watt', 'watts'],
    hints: [['Tel eerst op wat de onderdelen samen gebruiken.', 'First add up what the parts use together.'], ['Wat de onderdelen krijgen is 80 procent van wat erin gaat: deel door 0,8.', 'What the parts get is 80 percent of what goes in: divide by 0.8.']],
    uitwerking: ['65 + 200 + 35 = 300 watt. Dat is 80 procent van wat erin gaat, dus 300 ÷ 0,8 = 375 watt. De 75 watt verschil wordt warmte in de voeding, en die moet de ventilator weer kwijt.', '65 + 200 + 35 = 300 watts. That is 80 percent of what goes in, so 300 ÷ 0.8 = 375 watts. The 75 watts difference becomes heat in the power supply, which the fan has to get rid of.'],
  },
  'computer/12': {
    titel: ['Goede chips uit één plak', 'Good chips from one slice'],
    vraag: ['Op een ronde plak silicium passen 600 chips. Door stofjes en kleine fouten werkt 1 op de 10 chips niet. Hoeveel goede chips haal je uit één plak?', 'A round slice of silicon has room for 600 chips. Because of dust and small faults, 1 in 10 chips does not work. How many good chips do you get from one slice?'],
    antwoord: 540, eenheid: ['chips', 'chips'],
    hints: [['Hoeveel chips zijn kapot?', 'How many chips are broken?'], ['Een tiende van 600 is 60.', 'A tenth of 600 is 60.']],
    uitwerking: ['Een tiende van 600 is 60 kapotte chips, dus 600 − 60 = 540 goede. Daarom werkt een chipfabriek in een ruimte die schoner is dan een operatiekamer: elk stofje kost een chip.', 'A tenth of 600 is 60 broken chips, so 600 − 60 = 540 good ones. That is why a chip factory works in a room cleaner than an operating theatre: every speck of dust costs a chip.'],
  },
  'computer/14': {
    titel: ['Delen door af te trekken', 'Dividing by subtracting'],
    vraag: ['Een rij lampjes deelt 45 door 7 door steeds 7 af te trekken, tot er minder dan 7 over is. Hoe vaak lukt het aftrekken?', 'A row of lights divides 45 by 7 by subtracting 7 again and again, until less than 7 is left. How many times does subtracting work?'],
    antwoord: 6,
    hints: [['Trek 7 af: 38, 31, …', 'Subtract 7: 38, 31, …'], ['Tel hoe vaak je aftrok voordat er minder dan 7 over was.', 'Count how often you subtracted before less than 7 was left.']],
    uitwerking: ['45, 38, 31, 24, 17, 10, 3: dat is 6 keer aftrekken, met 3 als rest. Dus 45 gedeeld door 7 is 6, rest 3. Zo deelt een eenvoudige rekenschakeling.', '45, 38, 31, 24, 17, 10, 3: that is 6 subtractions, with 3 left over. So 45 divided by 7 is 6, remainder 3. That is how a simple calculating circuit divides.'],
  },
  'computer/16-1': {
    titel: ['Eén processor, vier apps', 'One processor, four apps'],
    vraag: ['Een processor wisselt elke 10 milliseconden naar een andere app. Er draaien 4 apps om de beurt. Hoe vaak per seconde komt elke app aan de beurt?', 'A processor switches to another app every 10 milliseconds. 4 apps take turns. How many times per second does each app get a turn?'],
    antwoord: 25, eenheid: ['keer', 'times'],
    hints: [['Hoeveel beurten zijn er in totaal in een seconde?', 'How many turns are there in total in one second?'], ['Een seconde is 1000 milliseconden. Verdeel de beurten over 4 apps.', 'A second is 1000 milliseconds. Share the turns over 4 apps.']],
    uitwerking: ['In een seconde passen 1000 ÷ 10 = 100 beurten. Verdeeld over 4 apps krijgt elke app er 25. Dat gaat zo snel dat het lijkt alsof ze allemaal tegelijk draaien.', 'A second holds 1000 ÷ 10 = 100 turns. Shared over 4 apps, each app gets 25. That is so fast that it looks as if they all run at once.'],
  },
  'computer/16-2': {
    titel: ['Op welke pagina?', 'On which page?'],
    vraag: ['Het besturingssysteem verdeelt geheugen in pagina’s van 4096 bytes. Pagina 0 loopt van adres 0 tot 4095, pagina 1 van 4096 tot 8191, enzovoort. Op welke pagina staat adres 20000?', 'The operating system divides memory into pages of 4096 bytes. Page 0 runs from address 0 to 4095, page 1 from 4096 to 8191, and so on. Which page is address 20000 on?'],
    antwoord: 4, eenheid: ['pagina', 'page'],
    hints: [['Deel het adres door 4096 en kijk naar het hele getal.', 'Divide the address by 4096 and look at the whole number.'], ['4 × 4096 = 16384 en 5 × 4096 = 20480.', '4 × 4096 = 16384 and 5 × 4096 = 20480.']],
    uitwerking: ['20000 / 4096 = 4, met rest 3616. Adres 20000 staat dus op pagina 4, op plek 3616 binnen die pagina. De paginatabel zegt waar pagina 4 echt in het geheugen staat.', '20000 / 4096 = 4, with remainder 3616. So address 20000 is on page 4, at place 3616 inside that page. The page table says where page 4 really is in memory.'],
  },
  'computer/18-1': {
    titel: ['De goede stroomrem kiezen', 'Choosing the right brake'],
    vraag: ['Een rood lampje neemt 2 volt, de voeding is 5 volt en je wilt dat er 10 milliampère loopt. Hoeveel ohm moet de stroomrem zijn?', 'A red light takes 2 volts, the supply is 5 volts and you want 10 milliamps to flow. How many ohms should the brake be?'],
    antwoord: 300, eenheid: ['ohm', 'ohms'],
    hints: [['Hoeveel volt staat er over de stroomrem?', 'How many volts are across the brake?'], ['Rem is spanning gedeeld door stroom. 10 milliampère is 0,01 ampère.', 'Brake is voltage divided by current. 10 milliamps is 0.01 amps.']],
    uitwerking: ['Over de rem staat 5 − 2 = 3 volt. De rem is 3 ÷ 0,01 = 300 ohm. Die waarde bestaat niet in de vaste reeks, dus je neemt de eerstvolgende grotere: 330 ohm.', 'Across the brake there is 5 − 2 = 3 volts. The brake is 3 ÷ 0.01 = 300 ohms. That value does not exist in the fixed series, so you take the next bigger one: 330 ohms.'],
  },
  'computer/18-2': {
    titel: ['Hoe snel een emmertje volloopt', 'How fast a bucket fills'],
    vraag: ['Een emmertje (condensator) van 100 microfarad laadt op via een stroomrem van 10000 ohm. De tijd waarin het emmertje voor ongeveer twee derde vol is, is weerstand keer capaciteit. Hoeveel seconden is dat?', 'A bucket (capacitor) of 100 microfarads charges through a brake of 10000 ohms. The time in which the bucket is about two thirds full is resistance times capacitance. How many seconds is that?'],
    antwoord: 1, eenheid: ['seconden', 'seconds'],
    hints: [['100 microfarad is 0,0001 farad.', '100 microfarads is 0.0001 farads.'], ['10000 × 0,0001.', '10000 × 0.0001.']],
    uitwerking: ['10000 × 0,0001 = 1 seconde. Na ongeveer vijf keer die tijd is het emmertje zo goed als vol. Met een tien keer zo grote stroomrem duurt alles tien keer zo lang: zo maak je een tikker langzamer.', '10000 × 0.0001 = 1 second. After about five times that time the bucket is nearly full. With a brake ten times as large everything takes ten times as long: that is how you make a ticker slower.'],
  },
  'computer/18-3': {
    titel: ['Letters over één draad', 'Letters over one wire'],
    vraag: ['Twee chips praten met elkaar over UART met 9600 bits per seconde. Elke letter kost 10 bits: een startbit, 8 databits en een stopbit. Hoeveel letters per seconde gaan er over de draad?', 'Two chips talk to each other over UART at 9600 bits per second. Every letter costs 10 bits: a start bit, 8 data bits and a stop bit. How many letters per second go over the wire?'],
    antwoord: 960, eenheid: ['letters', 'letters'],
    hints: [['Deel het aantal bits per seconde door de bits per letter.', 'Divide the bits per second by the bits per letter.'], ['9600 ÷ 10.', '9600 ÷ 10.']],
    uitwerking: ['9600 ÷ 10 = 960 letters per seconde. Een vijfde van de bits is dus geen inhoud maar start en stop. SPI heeft die extra bits niet nodig, omdat er een aparte draad met de maat meeloopt.', '9600 ÷ 10 = 960 letters per second. So a fifth of the bits is not content but start and stop. SPI does not need those extra bits, because a separate wire carries the beat.'],
  },
  'computer/18-4': {
    titel: ['Een microfoon versterken', 'Amplifying a microphone'],
    vraag: ['Een microfoon geeft een signaal van 20 millivolt. Een opamp versterkt het met een terugkoppelrem van 99 kilo-ohm en een rem naar de min van 1 kilo-ohm. De versterking is 1 plus de terugkoppelrem gedeeld door de rem naar de min. Hoeveel millivolt komt eruit?', 'A microphone gives a signal of 20 millivolts. An op-amp amplifies it with a feedback resistor of 99 kilohms and a resistor to the minus of 1 kilohm. The gain is 1 plus the feedback resistor divided by the resistor to the minus. How many millivolts come out?'],
    antwoord: 2000, eenheid: ['millivolt', 'millivolts'],
    hints: [['Reken eerst de versterking uit: 1 + 99 / 1.', 'First work out the gain: 1 + 99 / 1.'], ['De versterking is 100. Doe 20 × 100.', 'The gain is 100. Do 20 × 100.']],
    uitwerking: ['1 + 99 / 1 = 100 keer. 20 × 100 = 2000 millivolt, dus 2 volt. Dat is genoeg voor een ADC die van 0 tot 3,3 volt meet. Met een rem van 9 kilo-ohm was het maar 10 keer geweest.', '1 + 99 / 1 = 100 times. 20 × 100 = 2000 millivolts, so 2 volts. That is enough for an ADC that measures from 0 to 3.3 volts. With a 9 kilohm resistor it would only have been 10 times.'],
  },
  'computer/18-5': {
    titel: ['Alle functies in één tabel', 'All functions in one table'],
    vraag: ['Een opzoektabel met 3 ingangen heeft 8 rijen, en in elke rij staat een 0 of een 1. Elke andere vulling is een andere schakeling. Hoeveel verschillende schakelingen met 3 ingangen en één uitgang kan zo’n tabel worden?', 'A lookup table with 3 inputs has 8 rows, and each row holds a 0 or a 1. Every different filling is a different circuit. How many different circuits with 3 inputs and one output can such a table become?'],
    antwoord: 256, eenheid: ['schakelingen', 'circuits'],
    hints: [['Elke rij heeft twee mogelijkheden: 0 of 1.', 'Each row has two options: 0 or 1.'], ['Dat is 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2.', 'That is 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2.']],
    uitwerking: ['8 rijen met elk 2 mogelijkheden geeft 2⁸ = 256 schakelingen. EN, OF, ANDERS en nog 253 andere passen allemaal in hetzelfde blokje. Met 4 ingangen zijn het er al 65.536.', '8 rows with 2 options each gives 2⁸ = 256 circuits. AND, OR, XOR and 253 others all fit in the same block. With 4 inputs there are already 65,536.'],
  },
  'computer/26-1': {
    titel: ['Rekenen met tandwielen', 'Calculating with gears'],
    vraag: ['Oude rekenmachines rekenden met tandwielen. Elk wiel had 10 standen, voor de cijfers 0 tot en met 9. Hoeveel wielen heb je nodig om elk getal tot en met 999999 te kunnen laten zien?', 'Old calculating machines worked with gears. Every wheel had 10 positions, for the digits 0 to 9. How many wheels do you need to show every number up to 999999?'],
    antwoord: 6, eenheid: ['wielen', 'wheels'],
    hints: [['Elk wiel is één cijfer.', 'Every wheel is one digit.'], ['Tel de cijfers van 999999.', 'Count the digits of 999999.']],
    uitwerking: ['999999 heeft zes cijfers, dus 6 wielen. Met lampjes die alleen aan of uit kunnen heb je er 20 nodig voor zo’n groot getal, maar een lampje is veel eenvoudiger en sneller dan een wiel.', '999999 has six digits, so 6 wheels. With lights that can only be on or off you need 20 for such a big number, but a light is much simpler and faster than a wheel.'],
  },
  'computer/26-2': {
    titel: ['Een geheugen van ringetjes', 'A memory of little rings'],
    vraag: ['Een oud kerngeheugen had 64 rijen van 64 magnetische ringetjes. Elk ringetje onthoudt één bit, en 8 bits zijn één byte. Hoeveel bytes past er in dat geheugen?', 'An old core memory had 64 rows of 64 magnetic rings. Each ring remembers one bit, and 8 bits are one byte. How many bytes fit in that memory?'],
    antwoord: 512, eenheid: ['bytes', 'bytes'],
    hints: [['Reken eerst uit hoeveel ringetjes er zijn.', 'First work out how many rings there are.'], ['64 × 64, en dat gedeeld door 8.', '64 × 64, and that divided by 8.']],
    uitwerking: ['64 × 64 = 4096 ringetjes, dus 4096 bits. Gedeeld door 8 is dat 512 bytes. Elk ringetje werd met de hand geregen; een telefoon heeft nu miljarden keer zo veel geheugen.', '64 × 64 = 4096 rings, so 4096 bits. Divided by 8 that is 512 bytes. Every ring was threaded by hand; a phone now has billions of times as much memory.'],
  },
  'computer/26-3': {
    titel: ['Steeds twee keer zo veel', 'Twice as many every time'],
    vraag: ['De eerste processor op één chip had 2300 transistors. Stel dat het aantal elke twee jaar verdubbelt. Hoeveel transistors zitten er dan tien jaar later op een chip?', 'The first processor on one chip had 2300 transistors. Suppose the number doubles every two years. How many transistors are on a chip ten years later?'],
    antwoord: 73600, eenheid: ['transistors', 'transistors'],
    hints: [['Tien jaar is vijf keer verdubbelen.', 'Ten years is doubling five times.'], ['2300 × 2 × 2 × 2 × 2 × 2.', '2300 × 2 × 2 × 2 × 2 × 2.']],
    uitwerking: ['Vijf keer verdubbelen is keer 32: 2300 × 32 = 73600 transistors. Zo ging het tientallen jaren door, en daardoor past nu een hele computer in je zak.', 'Doubling five times is times 32: 2300 × 32 = 73600 transistors. It went on like that for decades, and that is why a whole computer now fits in your pocket.'],
  },
  'computer/27': {
    titel: ['Steeds twee keer zoveel', 'Twice as many every time'],
    vraag: ['Het aantal schakelaartjes op een chip verdubbelde lange tijd elke twee jaar. Hoeveel keer zoveel schakelaartjes zijn er na 20 jaar verdubbelen?', 'For a long time the number of tiny switches on a chip doubled every two years. How many times as many switches are there after 20 years of doubling?'],
    antwoord: 1024, eenheid: ['keer', 'times'],
    hints: [['Hoe vaak verdubbelt het in 20 jaar?', 'How many times does it double in 20 years?'], ['Tien keer verdubbelen is 2 × 2 × 2 … tien keer.', 'Doubling ten times is 2 × 2 × 2 … ten times.']],
    uitwerking: ['In 20 jaar verdubbelt het 10 keer: 2 tot de macht 10 = 1024 keer zoveel. Nu de schakelaartjes bijna zo klein zijn als een paar atomen, gaat dat verdubbelen steeds langzamer.', 'In 20 years it doubles 10 times: 2 to the power 10 = 1024 times as many. Now that the switches are almost as small as a few atoms, the doubling is getting slower and slower.'],
  },
  'computer/30-1': {
    titel: ['Raad het getal', 'Guess the number'],
    vraag: ['Iemand denkt aan een getal van 1 tot en met 1000. Na elke gok hoor je hoger of lager. Je kiest steeds het midden van wat er nog kan. Hoeveel gokken heb je hooguit nodig?', 'Someone thinks of a number from 1 to 1000. After every guess you hear higher or lower. You always pick the middle of what is still possible. How many guesses do you need at most?'],
    antwoord: 10, eenheid: ['gokken', 'guesses'],
    hints: [['Elke gok halveert wat er nog kan.', 'Every guess halves what is still possible.'], ['Hoe vaak halveer je 1000 tot er één getal over is?', 'How many times do you halve 1000 until one number is left?']],
    uitwerking: ['Elke gok halveert de rest: 1000, 500, 250, 125, 63, 32, 16, 8, 4, 2, 1. Dat zijn 10 halveringen, dus hooguit 10 gokken. Bij een miljoen getallen zijn het er maar 20.', 'Every guess halves the rest: 1000, 500, 250, 125, 63, 32, 16, 8, 4, 2, 1. That is 10 halvings, so at most 10 guesses. With a million numbers it is only 20.'],
  },
  'computer/30-2': {
    titel: ['Elk paar vergelijken', 'Comparing every pair'],
    vraag: ['Je wilt weten of er in een stapel van 1000 kaarten twee dezelfde zitten. Je vergelijkt elk paar kaarten precies één keer. Hoeveel vergelijkingen zijn dat?', 'You want to know whether a pile of 1000 cards has two the same. You compare every pair of cards exactly once. How many comparisons is that?'],
    antwoord: 499500, eenheid: ['vergelijkingen', 'comparisons'],
    hints: [['Elke kaart vergelijk je met de 999 andere, maar zo tel je elk paar twee keer.', 'You compare every card with the 999 others, but that counts every pair twice.'], ['1000 × 999 ÷ 2.', '1000 × 999 ÷ 2.']],
    uitwerking: ['1000 × 999 ÷ 2 = 499500 vergelijkingen. Bij twee keer zo veel kaarten wordt het werk vier keer zo groot. Als je de kaarten eerst sorteert, hoef je alleen buren te vergelijken en ben je veel sneller klaar.', '1000 × 999 ÷ 2 = 499500 comparisons. With twice as many cards the work becomes four times as big. If you sort the cards first, you only need to compare neighbours and you finish much faster.'],
  },

  /* ---------- Programmeren ---------- */
  'maken/32': {
    titel: ['Alles testen', 'Testing everything'],
    vraag: ['Een app heeft drie instellingen die elk aan of uit kunnen. Je wilt elke combinatie één keer testen. Hoeveel tests zijn dat?', 'An app has three settings that can each be on or off. You want to test every combination once. How many tests is that?'],
    antwoord: 8, eenheid: ['tests', 'tests'],
    hints: [['Met één instelling zijn er 2 mogelijkheden.', 'With one setting there are 2 possibilities.'], ['Elke instelling erbij verdubbelt het aantal.', 'Every extra setting doubles the number.']],
    uitwerking: ['2 × 2 × 2 = 8 combinaties. Met tien instellingen zijn het er al 1024. Daarom laat je een computer de tests doen, en kies je slim welke combinaties het meest uitmaken.', '2 × 2 × 2 = 8 combinations. With ten settings it is already 1024. That is why you let a computer run the tests, and choose cleverly which combinations matter most.'],
  },
  'maken/33': {
    titel: ['Tests voor een schrikkeljaar', 'Tests for a leap year'],
    vraag: ['Je laat een AI een functie schrijven die zegt of een jaar een schrikkeljaar is. De regel: deelbaar door 4 is een schrikkeljaar, behalve deelbaar door 100, behalve weer deelbaar door 400. Je wilt voor elk geval één test. Hoeveel tests schrijf je minstens?', 'You let an AI write a function that says whether a year is a leap year. The rule: divisible by 4 is a leap year, except divisible by 100, except again divisible by 400. You want one test for each case. How many tests do you write at least?'],
    antwoord: 4, eenheid: ['tests', 'tests'],
    hints: [['Er is ook een geval waarin geen enkele regel geldt.', 'There is also a case where no rule applies.'], ['Denk aan 2024, 1900, 2000 en 2023.', 'Think of 2024, 1900, 2000 and 2023.']],
    uitwerking: ['Vier gevallen: 2024 is deelbaar door 4 (ja), 1900 door 100 (nee), 2000 door 400 (ja) en 2023 door geen van alle (nee). Een AI vergeet vaak het geval van 400. Met deze vier tests merk je dat meteen.', 'Four cases: 2024 is divisible by 4 (yes), 1900 by 100 (no), 2000 by 400 (yes) and 2023 by none of them (no). An AI often forgets the 400 case. With these four tests you notice that straight away.'],
  },
  'maken/bordje': {
    titel: ['Een rand van lichtjes', 'A border of lights'],
    vraag: ['Je bordje heeft 5 bij 5 lampjes. Je zet alleen de buitenrand aan. Hoeveel lampjes branden er?', 'Your board has 5 by 5 lights. You turn on only the outer border. How many lights are on?'],
    antwoord: 16, eenheid: ['lampjes', 'lights'],
    hints: [['Alle 25 min de lampjes die binnen de rand vallen.', 'All 25 minus the lights inside the border.'], ['Binnen de rand zit een vierkant van 3 bij 3.', 'Inside the border there is a square of 3 by 3.']],
    uitwerking: ['Binnen de rand zitten 3 × 3 = 9 lampjes. Die blijven uit, dus 25 − 9 = 16 branden er. Tel je vier keer 5, dan tel je de vier hoeken dubbel: 20 − 4 = 16.', 'Inside the border there are 3 × 3 = 9 lights. They stay off, so 25 − 9 = 16 are on. If you count four times 5, you count the four corners twice: 20 − 4 = 16.'],
  },
  'maken/knoppen': {
    titel: ['Aftellen', 'Counting down'],
    vraag: ['Een programma telt af van 10 tot en met 0 en toont elk getal één seconde. Hoeveel seconden duurt het aftellen?', 'A program counts down from 10 to 0 and shows each number for one second. How many seconds does the countdown take?'],
    antwoord: 11, eenheid: ['seconden', 'seconds'],
    hints: [['Tel de getallen die op het scherm komen.', 'Count the numbers that appear on the screen.'], ['Vergeet de 0 niet.', 'Do not forget the 0.']],
    uitwerking: ['Van 10 tot en met 0 zijn 11 getallen: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 en 0. Elk staat een seconde, dus 11 seconden. Een herhaling die één te veel of te weinig doet, is een van de bekendste fouten in programma’s.', 'From 10 down to 0 there are 11 numbers: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1 and 0. Each stays one second, so 11 seconds. A loop that runs one time too many or too few is one of the best-known mistakes in programs.'],
  },
  'maken/sensoren': {
    titel: ['Wanneer gaat het nachtlicht aan?', 'When does the night light turn on?'],
    vraag: ['Een nachtlicht gaat aan als de lichtmeting onder 40 komt. Op vijf momenten meet het bordje 120, 60, 35, 20 en 45. Op hoeveel van die momenten brandt het lampje?', 'A night light turns on when the light reading drops below 40. At five moments the board measures 120, 60, 35, 20 and 45. At how many of those moments is the light on?'],
    antwoord: 2, eenheid: ['momenten', 'moments'],
    hints: [['Kijk bij elke meting: is hij kleiner dan 40?', 'Check each reading: is it smaller than 40?'], ['45 is net niet donker genoeg.', '45 is just not dark enough.']],
    uitwerking: ['Alleen 35 en 20 zijn kleiner dan 40: 2 momenten. Bij 45 gaat het lampje weer uit. Schommelt het licht rond de grens, dan knippert het lampje; daarom gebruik je vaak twee grenzen, een om aan en een om uit te gaan.', 'Only 35 and 20 are smaller than 40: 2 moments. At 45 the light turns off again. If the light wobbles around the limit, the lamp flickers; that is why you often use two limits, one for on and one for off.'],
  },

  /* ---------- Robots ---------- */
  'maken/rijden': {
    titel: ['Een hoek van een vierkant', 'A corner of a square'],
    vraag: ['Je robot draait op zijn plek: het ene wiel rijdt vooruit, het andere even ver achteruit. Als elk wiel 30 centimeter rijdt, draait de robot één heel rondje. Hoeveel centimeter moet elk wiel rijden voor één hoek van een vierkant?', 'Your robot turns on the spot: one wheel drives forwards, the other the same distance backwards. If each wheel drives 30 centimetres, the robot turns one full circle. How many centimetres must each wheel drive for one corner of a square?'],
    antwoord: 7.5, eenheid: ['centimeter', 'centimetres'],
    hints: [['Een hoek van een vierkant is een kwart rondje.', 'A corner of a square is a quarter turn.'], ['Een kwart van 30.', 'A quarter of 30.']],
    uitwerking: ['Een hoek van een vierkant is 90 graden, een kwart van een rondje. Elk wiel rijdt dus 30 ÷ 4 = 7,5 centimeter. Vier hoeken samen zijn weer precies één rondje.', 'A corner of a square is 90 degrees, a quarter of a circle. So each wheel drives 30 ÷ 4 = 7.5 centimetres. Four corners together are exactly one circle again.'],
  },
  'maken/zien': {
    titel: ['Hoe ver is de muur?', 'How far is the wall?'],
    vraag: ['Je robot stuurt een piepje en hoort de echo na 2 milliseconden terug. Geluid gaat 340 meter per seconde, dat is 34 centimeter per milliseconde. Hoeveel centimeter is de muur van de robot?', 'Your robot sends a beep and hears the echo after 2 milliseconds. Sound travels 340 metres per second, which is 34 centimetres per millisecond. How many centimetres is the wall from the robot?'],
    antwoord: 34, eenheid: ['centimeter', 'centimetres'],
    hints: [['Hoe ver reist het geluid in 2 milliseconden?', 'How far does the sound travel in 2 milliseconds?'], ['Het geluid gaat heen én terug.', 'The sound goes there and back.']],
    uitwerking: ['In 2 milliseconden reist het geluid 2 × 34 = 68 centimeter. Dat is heen en terug, dus de muur staat op 68 ÷ 2 = 34 centimeter. Vergeet je het halveren, dan denkt de robot dat de muur twee keer zo ver is en botst hij.', 'In 2 milliseconds the sound travels 2 × 34 = 68 centimetres. That is there and back, so the wall is at 68 ÷ 2 = 34 centimetres. If you forget to halve, the robot thinks the wall is twice as far and crashes.'],
  },

  /* ---------- Sensoren en slim huis ---------- */
  'maken/meten': {
    titel: ['Van spanning naar graden', 'From voltage to degrees'],
    vraag: ['Een warmtemeter geeft 500 millivolt bij 0 graden, en 10 millivolt meer voor elke graad warmer. Het bordje meet 750 millivolt. Hoe warm is het?', 'A temperature sensor gives 500 millivolts at 0 degrees, and 10 millivolts more for every degree warmer. The board measures 750 millivolts. How warm is it?'],
    antwoord: 25, eenheid: ['graden', 'degrees'],
    hints: [['Hoeveel millivolt is er bij gekomen boven 0 graden?', 'How many millivolts were added above 0 degrees?'], ['Deel dat door 10.', 'Divide that by 10.']],
    uitwerking: ['750 − 500 = 250 millivolt erbij, en 250 ÷ 10 = 25 graden. Dankzij de 500 bij 0 graden kan de meter ook vorst meten: 400 millivolt is 10 graden onder nul.', '750 − 500 = 250 millivolts added, and 250 ÷ 10 = 25 degrees. Thanks to the 500 at 0 degrees the sensor can also measure frost: 400 millivolts is 10 degrees below zero.'],
  },
  'maken/data': {
    titel: ['Het gemiddelde van een dag', 'The average of a day'],
    vraag: ['Je logger meet vier keer op een dag: 12, 18, 22 en 16 graden. Wat is de gemiddelde temperatuur?', 'Your logger measures four times in a day: 12, 18, 22 and 16 degrees. What is the average temperature?'],
    antwoord: 17, eenheid: ['graden', 'degrees'],
    hints: [['Tel eerst alle metingen op.', 'First add up all the measurements.'], ['Deel de som door het aantal metingen.', 'Divide the sum by the number of measurements.']],
    uitwerking: ['12 + 18 + 22 + 16 = 68, en 68 ÷ 4 = 17 graden. Kwam er een vijfde meting van 47 graden bij omdat de zon op de sensor scheen, dan werd het gemiddelde 115 ÷ 5 = 23 graden: één uitschieter trekt het flink omhoog.', '12 + 18 + 22 + 16 = 68, and 68 ÷ 4 = 17 degrees. If a fifth reading of 47 degrees came in because the sun shone on the sensor, the average would become 115 ÷ 5 = 23 degrees: one outlier pulls it up a lot.'],
  },
  'maken/schakelen': {
    titel: ['Te zwak voor de ventilator', 'Too weak for the fan'],
    vraag: ['Een pin van je bordje kan hooguit 20 milliampère geven. De ventilator heeft 200 milliampère nodig. Hoeveel keer te weinig stroom levert de pin?', 'A pin on your board can give at most 20 milliamps. The fan needs 200 milliamps. How many times too little current does the pin give?'],
    antwoord: 10, eenheid: ['keer', 'times'],
    hints: [['Vergelijk wat nodig is met wat de pin kan.', 'Compare what is needed with what the pin can give.'], ['200 gedeeld door 20.', '200 divided by 20.']],
    uitwerking: ['200 ÷ 20 = 10 keer te weinig. Daarom laat de pin een stroomdeurtje (transistor) of een relais schakelen: de pin geeft een klein stroompje, en het deurtje laat de grote stroom uit de voeding door.', '200 ÷ 20 = 10 times too little. That is why the pin switches a valve (transistor) or a relay: the pin gives a small current, and the valve lets the big current from the supply through.'],
  },

  /* ---------- Pico ---------- */
  'maken/pico': {
    titel: ['Rondes van een stoplicht', 'Rounds of a traffic light'],
    vraag: ['Je stoplicht staat 8 seconden op groen, 2 seconden op oranje en 10 seconden op rood, en begint dan opnieuw. Hoeveel rondes maakt het in een minuut?', 'Your traffic light is green for 8 seconds, orange for 2 seconds and red for 10 seconds, and then starts again. How many rounds does it make in a minute?'],
    antwoord: 3, eenheid: ['rondes', 'rounds'],
    hints: [['Hoe lang duurt één ronde?', 'How long does one round take?'], ['8 + 2 + 10 seconden, en een minuut is 60 seconden.', '8 + 2 + 10 seconds, and a minute is 60 seconds.']],
    uitwerking: ['Eén ronde duurt 8 + 2 + 10 = 20 seconden, dus in 60 seconden passen 60 ÷ 20 = 3 rondes.', 'One round takes 8 + 2 + 10 = 20 seconds, so 60 seconds hold 60 ÷ 20 = 3 rounds.'],
  },
  'maken/pico-meten': {
    titel: ['Wanneer is het donker?', 'When is it dark?'],
    vraag: ['Je Pico meet licht als een getal van 0 tot 65535. Het nachtlampje gaat aan onder 20000. Je meet 30000, 18000, 25000, 9000 en 21000. Bij hoeveel metingen brandt het lampje?', 'Your Pico measures light as a number from 0 to 65535. The night light turns on below 20000. You measure 30000, 18000, 25000, 9000 and 21000. In how many readings is the light on?'],
    antwoord: 2, eenheid: ['metingen', 'readings'],
    hints: [['Kijk bij elke meting of hij onder 20000 ligt.', 'Check for each reading whether it is below 20000.'], ['21000 is net te veel.', '21000 is just too much.']],
    uitwerking: ['Alleen 18000 en 9000 liggen onder 20000: 2 metingen. Het grote getal komt doordat MicroPython de meting in 16 bits geeft: 2 tot de macht 16 is 65536 tussen helemaal donker en helemaal licht.', 'Only 18000 and 9000 are below 20000: 2 readings. The big number comes from MicroPython giving the reading in 16 bits: 2 to the power 16 is 65536 between fully dark and fully light.'],
  },

  /* ---------- ESP32 ---------- */
  'maken/esp32': {
    titel: ['Aan of uit na elf drukken', 'On or off after eleven presses'],
    vraag: ['Een lampje begint uit. Elke druk op de knop zet het om: uit wordt aan, aan wordt uit. Je drukt 11 keer. Na hoeveel van die 11 drukken staat het lampje aan?', 'A light starts off. Every press of the button flips it: off becomes on, on becomes off. You press 11 times. After how many of those 11 presses is the light on?'],
    antwoord: 6, eenheid: ['drukken', 'presses'],
    hints: [['Na de eerste druk is het aan, na de tweede uit.', 'After the first press it is on, after the second off.'], ['Het staat aan na elke oneven druk.', 'It is on after every odd press.']],
    uitwerking: ['Na druk 1, 3, 5, 7, 9 en 11 staat het aan: 6 keer. Het programma onthoudt de stand in één vakje en keert dat bij elke druk om.', 'After presses 1, 3, 5, 7, 9 and 11 it is on: 6 times. The program remembers the state in one box and flips it at every press.'],
  },
  'maken/esp32-huis': {
    titel: ['Hoe druk is je wifi?', 'How busy is your wifi?'],
    vraag: ['Je telefoon vraagt elke 2 seconden de stand van het lampje op bij de ESP32. Een vraag en een antwoord zijn samen 500 bytes, en een kilobyte is 1000 bytes. Hoeveel kilobyte gaat er in een minuut over je wifi?', 'Your phone asks the ESP32 for the state of the light every 2 seconds. A question and an answer are 500 bytes together, and a kilobyte is 1000 bytes. How many kilobytes cross your wifi in a minute?'],
    antwoord: 15, eenheid: ['kilobyte', 'kilobytes'],
    hints: [['Hoeveel keer vraagt de telefoon in een minuut?', 'How many times does the phone ask in a minute?'], ['60 ÷ 2 vragen, elk 500 bytes.', '60 ÷ 2 questions, each 500 bytes.']],
    uitwerking: ['In een minuut vraagt de telefoon 60 ÷ 2 = 30 keer. 30 × 500 = 15000 bytes, dat is 15 kilobyte. Weinig voor je wifi, maar wel 30 keer per minuut werk voor een klein bordje.', 'In a minute the phone asks 60 ÷ 2 = 30 times. 30 × 500 = 15000 bytes, which is 15 kilobytes. Not much for your wifi, but still 30 jobs a minute for a small board.'],
  },
  'maken/binnen': {
    titel: ['Een knipperlicht uit een timer', 'A blinking light from a timer'],
    vraag: ['De klok van een bordje tikt 16 miljoen keer per seconde. Een deler laat elke 64e tik door naar de timer. Het lampje moet elke halve seconde omschakelen. Tot welk getal moet de timer tellen?', 'The clock of a board ticks 16 million times per second. A divider lets every 64th tick through to the timer. The light must switch over every half second. Up to which number must the timer count?'],
    antwoord: 125000, eenheid: ['tikken', 'ticks'],
    hints: [['Hoeveel tikken komen er per seconde bij de timer?', 'How many ticks per second reach the timer?'], ['16000000 ÷ 64 = 250000 per seconde. En in een halve seconde?', '16000000 ÷ 64 = 250000 per second. And in half a second?']],
    uitwerking: ['Na de deler komen er 16000000 ÷ 64 = 250000 tikken per seconde bij de timer. Een halve seconde is de helft: 125000. Een timer van 16 bits telt maar tot 65535; daarvoor heb je dus een grotere deler of een timer van 32 bits nodig.', 'After the divider 16000000 ÷ 64 = 250000 ticks per second reach the timer. Half a second is half of that: 125000. A 16-bit timer only counts to 65535; so for this you need a bigger divider or a 32-bit timer.'],
  },

  /* ---------- Hoe AI werkt ---------- */
  'ai/10-1': {
    titel: ['Wat kost een vraag?', 'What does a question cost?'],
    vraag: ['Stel dat één vraag aan een chatbot in het datacenter 0,3 wattuur stroom kost. Hoeveel wattuur kosten 1000 vragen?', 'Suppose one question to a chatbot costs 0.3 watt-hours of electricity in the data centre. How many watt-hours do 1000 questions cost?'],
    antwoord: 300, eenheid: ['wattuur', 'watt-hours'],
    hints: [['Het is 1000 keer zoveel als één vraag.', 'It is 1000 times as much as one question.'], ['0,3 keer 1000.', '0.3 times 1000.']],
    uitwerking: ['0,3 × 1000 = 300 wattuur. Daarmee brandt een lamp van 10 watt 30 uur. Eén vraag kost weinig, maar honderden miljoenen mensen die elke dag vragen stellen, maken er een flinke stroomvreter van.', '0.3 × 1000 = 300 watt-hours. That keeps a 10 watt lamp on for 30 hours. One question costs little, but hundreds of millions of people asking questions every day make it a big user of power.'],
  },
  'ai/10-2': {
    titel: ['Geleerd of uit het hoofd?', 'Learned or memorised?'],
    vraag: ['Een model herkent 95 van de 100 oefenvoorbeelden goed, maar maar 60 van de 100 nieuwe voorbeelden. Hoeveel procentpunt scheelt dat?', 'A model recognises 95 of the 100 practice examples correctly, but only 60 of the 100 new examples. How many percentage points is the difference?'],
    antwoord: 35, eenheid: ['procentpunt', 'percentage points'],
    hints: [['Reken beide uit als procent.', 'Work both out as a percentage.'], ['95 procent min 60 procent.', '95 percent minus 60 percent.']],
    uitwerking: ['95 − 60 = 35 procentpunt. Zo’n groot verschil betekent dat het model de oefenvoorbeelden uit zijn hoofd heeft geleerd in plaats van wat ze gemeen hebben. Je weet pas wat een model kan als je het met nieuwe voorbeelden toetst.', '95 − 60 = 35 percentage points. Such a big gap means the model memorised the practice examples instead of what they have in common. You only know what a model can do when you test it with new examples.'],
  },
  'ai/10-3': {
    titel: ['Vuurt het neuron?', 'Does the neuron fire?'],
    vraag: ['Een neuron krijgt drie aanwijzingen die alle drie aan staan (1). De gewichten zijn 4, −3 en 2. Wat is de som die het neuron uitrekent?', 'A neuron gets three clues that are all on (1). The weights are 4, −3 and 2. What is the sum the neuron works out?'],
    antwoord: 3,
    hints: [['Vermenigvuldig elke aanwijzing met zijn gewicht.', 'Multiply each clue by its weight.'], ['Alle aanwijzingen zijn 1, dus tel de gewichten op.', 'All clues are 1, so add the weights up.']],
    uitwerking: ['1 × 4 + 1 × −3 + 1 × 2 = 4 − 3 + 2 = 3. Is de drempel 2, dan vuurt het neuron. Het negatieve gewicht werkt als een aanwijzing tegen.', '1 × 4 + 1 × −3 + 1 × 2 = 4 − 3 + 2 = 3. If the threshold is 2, the neuron fires. The negative weight works as a clue against.'],
  },
  'ai/10-4': {
    titel: ['Eén leerstap', 'One learning step'],
    vraag: ['Een gewicht is 0,5. Het netwerk zat er 2 te laag naast, de aanwijzing was 1 en de leerstap is 0,1. Het nieuwe gewicht is het oude plus leerstap keer fout keer aanwijzing. Wat is het nieuwe gewicht?', 'A weight is 0.5. The network was 2 too low, the clue was 1 and the learning step is 0.1. The new weight is the old one plus step times error times clue. What is the new weight?'],
    antwoord: 0.7,
    hints: [['Reken eerst leerstap keer fout keer aanwijzing.', 'First work out step times error times clue.'], ['0,1 × 2 × 1 = 0,2.', '0.1 × 2 × 1 = 0.2.']],
    uitwerking: ['0,1 × 2 × 1 = 0,2, en 0,5 + 0,2 = 0,7. Het gewicht wordt groter omdat het antwoord te laag was. Met een kleine leerstap leert het netwerk langzaam maar rustig; met een grote schiet het steeds voorbij.', '0.1 × 2 × 1 = 0.2, and 0.5 + 0.2 = 0.7. The weight grows because the answer was too low. With a small step the network learns slowly but steadily; with a big one it keeps overshooting.'],
  },
  'ai/10-5': {
    titel: ['Een tekening als getallen', 'A drawing as numbers'],
    vraag: ['Een getekend cijfer wordt verkleind tot 28 bij 28 vakjes. Elk vakje wordt één getal. Hoeveel getallen gaan het netwerk in?', 'A drawn digit is shrunk to 28 by 28 squares. Every square becomes one number. How many numbers go into the network?'],
    antwoord: 784, eenheid: ['getallen', 'numbers'],
    hints: [['Het is een rooster: rijen keer kolommen.', 'It is a grid: rows times columns.'], ['28 keer 28.', '28 times 28.']],
    uitwerking: ['28 × 28 = 784 getallen. Elk neuron in de eerste laag krijgt ze allemaal, met 784 gewichten. Een gewone foto heeft miljoenen vakjes, daarom kijken beeldnetwerken eerst naar kleine stukjes tegelijk.', '28 × 28 = 784 numbers. Every neuron in the first layer gets them all, with 784 weights. An ordinary photo has millions of squares, which is why image networks first look at small patches at a time.'],
  },
  'ai/10-6': {
    titel: ['Het volgende woord', 'The next word'],
    vraag: ['Na de zin "Ik heb een" geeft een taalmodel deze kansen: kat 50 procent, hond 30 procent, vis 20 procent. Het kiest willekeurig volgens die kansen. Je laat het 200 keer kiezen. Hoe vaak verwacht je hond?', 'After the sentence "I have a" a language model gives these chances: cat 50 percent, dog 30 percent, fish 20 percent. It picks at random according to those chances. You let it pick 200 times. How often do you expect dog?'],
    antwoord: 60, eenheid: ['keer', 'times'],
    hints: [['30 procent van 200.', '30 percent of 200.'], ['10 procent van 200 is 20.', '10 percent of 200 is 20.']],
    uitwerking: ['30 procent van 200 is 3 × 20 = 60 keer. Daarom geeft dezelfde vraag aan een chatbot niet altijd hetzelfde antwoord: het model kiest elke keer opnieuw volgens de kansen.', '30 percent of 200 is 3 × 20 = 60 times. That is why the same question to a chatbot does not always give the same answer: the model picks again each time according to the chances.'],
  },
  'ai/10-7': {
    titel: ['Waar zitten de verzonnen antwoorden?', 'Where are the made-up answers?'],
    vraag: ['Een chatbot beantwoordt 20 vragen, en 3 antwoorden zijn verzonnen. Bij 15 antwoorden staat een bron, en daarvan is er 1 verzonnen. Hoeveel verzonnen antwoorden zitten bij de antwoorden zonder bron?', 'A chatbot answers 20 questions, and 3 answers are made up. 15 answers come with a source, and 1 of those is made up. How many made-up answers are among the answers without a source?'],
    antwoord: 2, eenheid: ['antwoorden', 'answers'],
    hints: [['Hoeveel antwoorden hebben geen bron?', 'How many answers have no source?'], ['Van de 3 verzonnen zit er 1 bij de bronnen.', 'Of the 3 made-up ones, 1 is among the answers with a source.']],
    uitwerking: ['3 − 1 = 2 verzonnen antwoorden zitten bij de 5 zonder bron. Dat is 2 op de 5, veel meer dan 1 op de 15 met bron. Een bron helpt, maar kijk die bron dan ook echt na: ook daar zat er één fout.', '3 − 1 = 2 made-up answers are among the 5 without a source. That is 2 in 5, far more than 1 in 15 with a source. A source helps, but then really check that source: one was wrong there too.'],
  },
  'ai/10-8': {
    titel: ['Eerlijk voor iedereen?', 'Fair for everyone?'],
    vraag: ['Een gezichtsherkenner herkent 90 van de 100 mensen met een lichte huid goed, en 70 van de 100 met een donkere huid. Hoeveel fouten meer maakt hij bij de tweede groep?', 'A face recogniser gets 90 of 100 people with light skin right, and 70 of 100 with dark skin. How many more mistakes does it make with the second group?'],
    antwoord: 20, eenheid: ['fouten', 'mistakes'],
    hints: [['Hoeveel fouten maakt hij in elke groep?', 'How many mistakes does it make in each group?'], ['100 − 90 en 100 − 70.', '100 − 90 and 100 − 70.']],
    uitwerking: ['Bij de eerste groep 10 fouten, bij de tweede 30: 20 meer, drie keer zoveel. Dat komt meestal doordat er in de oefenvoorbeelden veel minder mensen uit de tweede groep zaten. Gemiddeld 80 procent goed klinkt aardig, maar verbergt dit verschil.', 'With the first group 10 mistakes, with the second 30: 20 more, three times as many. That usually happens because the practice examples held far fewer people from the second group. An average of 80 percent right sounds fine, but hides this difference.'],
  },
  'ai/10-9': {
    titel: ['De toets van je herkenner', 'The test of your recogniser'],
    vraag: ['Je toetst je herkenner met 20 katten en 20 honden die hij nooit zag. Hij herkent 18 katten en 14 honden goed. Hoeveel procent goed is dat samen?', 'You test your recogniser with 20 cats and 20 dogs it never saw. It gets 18 cats and 14 dogs right. What percentage is right together?'],
    antwoord: 80, eenheid: ['procent', 'percent'],
    hints: [['Hoeveel goed van de 40?', 'How many right out of 40?'], ['Deel het aantal goed door 40 en keer 100.', 'Divide the number right by 40 and multiply by 100.']],
    uitwerking: ['18 + 14 = 32 goed van de 40, en 32 ÷ 40 = 0,8: 80 procent. Kijk ook per soort: katten 90 procent, honden 70 procent. Oefenen met meer en duidelijkere hondenfoto’s helpt dus het meest.', '18 + 14 = 32 right out of 40, and 32 ÷ 40 = 0.8: 80 percent. Look per kind as well: cats 90 percent, dogs 70 percent. So practising with more and clearer dog photos helps most.'],
  },

  /* ---------- Pc samenstellen ---------- */
  'samenstellen/11-1': {
    titel: ['Een voeding die genoeg geeft', 'A power supply that gives enough'],
    vraag: ['De processor gebruikt hooguit 125 watt, de grafische kaart 200 watt en de rest van de pc 75 watt. Je neemt de helft extra als marge. Hoeveel watt moet de voeding kunnen leveren?', 'The processor uses at most 125 watts, the graphics card 200 watts and the rest of the PC 75 watts. You take half extra as a margin. How many watts must the power supply be able to deliver?'],
    antwoord: 600, eenheid: ['watt', 'watts'],
    hints: [['Tel eerst alles op.', 'First add everything up.'], ['De helft extra is keer 1,5.', 'Half extra is times 1.5.']],
    uitwerking: ['125 + 200 + 75 = 400 watt, en de helft extra is 400 × 1,5 = 600 watt. Een voeding werkt het zuinigst als hij niet op zijn grens draait, en een grafische kaart vraagt soms heel even veel meer.', '125 + 200 + 75 = 400 watts, and half extra is 400 × 1.5 = 600 watts. A power supply works most efficiently when it does not run at its limit, and a graphics card sometimes briefly asks for much more.'],
  },
  'samenstellen/11-4': {
    titel: ['De voeding van Daan', 'Daan’s power supply'],
    vraag: ['Daan zet een processor van 125 watt, een videokaart van 285 watt en voor de rest 50 watt in zijn pc. Hij telt alles op en neemt er de helft bij. Hoeveel watt komt eruit?', 'Daan puts a 125-watt processor, a 285-watt graphics card and 50 watts for the rest in his PC. He adds it all up and adds half. How many watts come out?'],
    antwoord: 690, eenheid: ['watt', 'watts'],
    hints: [['Tel eerst de drie getallen op.', 'First add up the three numbers.'], ['125 + 285 + 50 = 460. De helft daarvan is 230.', '125 + 285 + 50 = 460. Half of that is 230.']],
    uitwerking: ['125 + 285 + 50 = 460 watt. De helft erbij is 460 + 230 = 690 watt. De eerstvolgende gangbare maat is 750 watt; die kiest Daan.', '125 + 285 + 50 = 460 watts. Adding half gives 460 + 230 = 690 watts. The next common size is 750 watts; that is what Daan chooses.'],
  },
  'samenstellen/11-5': {
    titel: ['Zoeken door te halveren', 'Searching by halving'],
    vraag: ['Een van de 16 programma’s die meestarten, laat je pc vastlopen. Je zet steeds de helft van de verdachte programma’s uit en start opnieuw. Hoeveel keer opnieuw starten heb je hooguit nodig om het ene programma te vinden?', 'One of the 16 programs that start along makes your PC freeze. Each time you switch off half of the suspect programs and restart. At most how many restarts do you need to find the one program?'],
    antwoord: 4, eenheid: ['keer', 'times'],
    hints: [['Na één keer heb je nog 8 verdachten over.', 'After one time you have 8 suspects left.'], ['16, 8, 4, 2, 1: tel de stappen.', '16, 8, 4, 2, 1: count the steps.']],
    uitwerking: ['Elke keer valt de helft af: 16, 8, 4, 2, 1. Dat zijn 4 keer opnieuw starten. Eén voor één had tot 16 keer kunnen kosten; halveren is veel sneller, zolang je per keer maar één ding verandert: welke helft aan staat.', 'Each time half drops out: 16, 8, 4, 2, 1. That is 4 restarts. One by one could have taken up to 16; halving is much faster, as long as you change only one thing each time: which half is on.'],
  },
  'samenstellen/11-3': {
    titel: ['Een moe geworden accu', 'A tired battery'],
    vraag: ['Een nieuwe laptopaccu bewaart 60 wattuur. Na drie jaar houdt hij nog 80 procent vast. Je laptop gebruikt gemiddeld 12 watt. Hoeveel uur doet hij het nu op een volle accu?', 'A new laptop battery stores 60 watt hours. After three years it still holds 80 percent. Your laptop uses 12 watts on average. How many hours does it run on a full battery now?'],
    antwoord: 4, eenheid: ['uur', 'hours'],
    hints: [['Hoeveel wattuur is 80 procent van 60?', 'How many watt hours is 80 percent of 60?'], ['Deel de wattuur door de watt.', 'Divide the watt hours by the watts.']],
    uitwerking: ['80 procent van 60 is 48 wattuur, en 48 ÷ 12 = 4 uur. Nieuw was dat 60 ÷ 12 = 5 uur. Met een nieuwe accu heb je die 5 uur weer terug, en de rest van de laptop kan gewoon blijven.', '80 percent of 60 is 48 watt hours, and 48 ÷ 12 = 4 hours. New, that was 60 ÷ 12 = 5 hours. With a new battery you get those 5 hours back, and the rest of the laptop can simply stay.'],
  },

  /* ---------- Netwerk en veiligheid ---------- */
  'netwerk/13-1': {
    titel: ['Een foto in pakketjes', 'A photo in packets'],
    vraag: ['Je stuurt een foto van 3000 kilobyte. Het internet knipt hem in pakketjes van 1,5 kilobyte. Hoeveel pakketjes zijn dat?', 'You send a photo of 3000 kilobytes. The internet cuts it into packets of 1.5 kilobytes. How many packets is that?'],
    antwoord: 2000, eenheid: ['pakketjes', 'packets'],
    hints: [['Deel de foto door de grootte van een pakketje.', 'Divide the photo by the size of a packet.'], ['Hoeveel pakketjes van 1,5 passen er in 3?', 'How many packets of 1.5 fit in 3?']],
    uitwerking: ['3000 ÷ 1,5 = 2000 pakketjes. Elk pakketje kan een andere weg nemen en ze komen soms door elkaar aan. Het nummer op elk pakketje laat de ontvanger ze weer op volgorde leggen.', '3000 ÷ 1.5 = 2000 packets. Each packet can take a different route and they sometimes arrive mixed up. The number on each packet lets the receiver put them back in order.'],
  },
  'beveiliging/39-1': {
    titel: ['Een pincode raden', 'Guessing a PIN'],
    vraag: ['Een pincode heeft 4 cijfers. Een computer probeert er 1000 per seconde. Hoeveel seconden is hij hooguit bezig om de goede te vinden?', 'A PIN has 4 digits. A computer tries 1000 per second. How many seconds does it take at most to find the right one?'],
    antwoord: 10, eenheid: ['seconden', 'seconds'],
    hints: [['Hoeveel pincodes van 4 cijfers zijn er?', 'How many PIN codes of 4 digits are there?'], ['10000 codes, 1000 per seconde.', '10000 codes, 1000 per second.']],
    uitwerking: ['Er zijn 10000 codes, en 10000 ÷ 1000 = 10 seconden. Daarom blokkeert je bankpas na drie fouten. Een wachtwoord van vier losse woorden heeft zoveel mogelijkheden dat raden eeuwen duurt.', 'There are 10000 codes, and 10000 ÷ 1000 = 10 seconds. That is why your bank card locks after three mistakes. A password of four separate words has so many possibilities that guessing takes centuries.'],
  },
  'netwerk/13-8': {
    titel: ['Zo snel gaat een gerucht', 'How fast a rumour travels'],
    vraag: ['Jij stuurt een nepbericht naar 3 mensen. Elk uur stuurt iedereen die het net kreeg het door naar 3 nieuwe mensen. Na hoeveel uur hebben meer dan 1000 mensen het gekregen?', 'You send a fake message to 3 people. Every hour, everyone who just got it passes it on to 3 new people. After how many hours have more than 1000 people received it?'],
    antwoord: 6, eenheid: ['uur', 'hours'],
    hints: [['Elk uur komen er drie keer zoveel nieuwe mensen bij als het uur ervoor.', 'Every hour three times as many new people join as the hour before.'], ['Tel 3, 9, 27, 81 … steeds bij elkaar op.', 'Keep adding up 3, 9, 27, 81 …']],
    uitwerking: ['Na 1 uur hebben 3 mensen het, dan 3 + 9 = 12, dan 39, 120 en 363. Na 6 uur zijn het er 363 + 729 = 1092. Elk uur komt er drie keer zoveel bij, dus het gaat steeds sneller. Stuur jij een twijfelachtig bericht niet door, dan begint de rij niet eens.', 'After 1 hour 3 people have it, then 3 + 9 = 12, then 39, 120 and 363. After 6 hours it is 363 + 729 = 1092. Every hour three times as many join, so it keeps getting faster. If you do not pass on a doubtful message, the chain does not even start.'],
  },
  'beveiliging/39-2': {
    titel: ['Afsluiten met de open sleutel', 'Locking with the open key'],
    vraag: ['Met een sleutelpaar van kleine getallen versleutel je een getal door het tot de macht 3 te doen en de rest te nemen na delen door 33. Wat wordt het getal 2?', 'With a key pair of small numbers you encrypt a number by raising it to the power 3 and taking the remainder after dividing by 33. What does the number 2 become?'],
    antwoord: 8,
    hints: [['2 tot de macht 3 is 2 × 2 × 2.', '2 to the power 3 is 2 × 2 × 2.'], ['Is het kleiner dan 33, dan is dat al de rest.', 'If it is smaller than 33, that is already the remainder.']],
    uitwerking: ['2 × 2 × 2 = 8, en 8 is kleiner dan 33, dus de rest is 8. Alleen wie de geheime sleutel 7 heeft, rekent 8 tot de macht 7 met rest uit en krijgt weer 2.', '2 × 2 × 2 = 8, and 8 is smaller than 33, so the remainder is 8. Only someone with the secret key 7 works out 8 to the power 7 with remainder and gets 2 back.'],
  },
  'netwerk/13-4': {
    titel: ['Licht onder de oceaan', 'Light under the ocean'],
    vraag: ['Licht in glasvezel gaat 200 kilometer per milliseconde. De zeekabel van Nederland naar Amerika is 6000 kilometer lang. Hoeveel milliseconden is een berichtje onderweg?', 'Light in fibre travels 200 kilometres per millisecond. The sea cable from Europe to America is 6000 kilometres long. How many milliseconds is a message on its way?'],
    antwoord: 30, eenheid: ['milliseconden', 'milliseconds'],
    hints: [['Deel de afstand door de snelheid.', 'Divide the distance by the speed.'], ['6000 gedeeld door 200.', '6000 divided by 200.']],
    uitwerking: ['6000 ÷ 200 = 30 milliseconden. Heen en terug is al 60, en dat is de snelste mogelijke weg. Daarom zetten websites vaak een kopie dicht bij jou.', '6000 ÷ 200 = 30 milliseconds. There and back is already 60, and that is the fastest possible way. That is why websites often keep a copy close to you.'],
  },
  'netwerk/13-11': {
    titel: ['Een pagina vol onderdelen', 'A page full of parts'],
    vraag: ['Een webpagina bestaat uit 1 HTML-bestand, 3 stijlbestanden, 6 scripts en 30 plaatjes. De browser vraagt elk onderdeel apart op. Elke vraag en elk antwoord samen duren 20 milliseconden, en de browser vraagt er 6 tegelijk. Hoeveel milliseconden duurt het om alles binnen te halen?', 'A web page consists of 1 HTML file, 3 style files, 6 scripts and 30 images. The browser requests each part separately. Each request and answer together take 20 milliseconds, and the browser asks for 6 at a time. How many milliseconds does it take to fetch everything?'],
    antwoord: 160, eenheid: ['milliseconden', 'milliseconds'],
    hints: [['Eerst komt de HTML, pas daarna weet de browser wat er verder nodig is.', 'First the HTML arrives; only then does the browser know what else it needs.'], ['1 ronde voor de HTML, dan 39 onderdelen in groepjes van 6.', '1 round for the HTML, then 39 parts in groups of 6.']],
    uitwerking: ['De HTML kost 1 ronde van 20 ms. Daarna zijn er 3 + 6 + 30 = 39 onderdelen; in groepjes van 6 zijn dat 7 rondes (6 × 6 = 36, en er blijven er 3 over). Samen 8 rondes × 20 = 160 ms. Daarom bundelen websites hun onderdelen, en kan HTTP/2 alles over één verbinding tegelijk sturen.', 'The HTML costs 1 round of 20 ms. Then there are 3 + 6 + 30 = 39 parts; in groups of 6 that is 7 rounds (6 × 6 = 36, and 3 are left). Together 8 rounds × 20 = 160 ms. That is why websites bundle their parts, and HTTP/2 can send everything over one connection at once.'],
  },
  'netwerk/13-12': {
    titel: ['Adressen in huis', 'Addresses at home'],
    vraag: ['Je router deelt de adressen 192.168.1.2 tot en met 192.168.1.254 uit. Je hebt 14 apparaten aan, en er komen 3 gasten met elk 2 apparaten. Hoeveel adressen blijven er vrij?', 'Your router hands out the addresses 192.168.1.2 up to and including 192.168.1.254. You have 14 devices switched on, and 3 guests come with 2 devices each. How many addresses stay free?'],
    antwoord: 233, eenheid: ['adressen', 'addresses'],
    hints: [['Hoeveel adressen zitten er van 2 tot en met 254?', 'How many addresses are there from 2 up to and including 254?'], ['254 − 2 + 1 = 253. Trek daar alle apparaten van af.', '254 − 2 + 1 = 253. Subtract all the devices from that.']],
    uitwerking: ['Van 2 tot en met 254 zijn 254 − 2 + 1 = 253 adressen. Er gebruiken 14 + 3 × 2 = 20 apparaten een adres. Er blijven 253 − 20 = 233 vrij: ruim genoeg voor een gewoon huis.', 'From 2 up to and including 254 there are 254 − 2 + 1 = 253 addresses. 14 + 3 × 2 = 20 devices use an address. 253 − 20 = 233 stay free: plenty for an ordinary home.'],
  },
  'netwerk/13-10': {
    titel: ['Koelen in het datacenter', 'Cooling in the data centre'],
    vraag: ['De servers in een datacenter gebruiken samen 500 kilowatt. Met koelen, licht en al het andere erbij gebruikt het hele gebouw 1,2 keer zo veel als de servers alleen. Hoeveel kilowatt gebruikt het hele datacenter?', 'The servers in a data centre use 500 kilowatts together. With cooling, lights and everything else added, the whole building uses 1.2 times as much as the servers alone. How many kilowatts does the whole data centre use?'],
    antwoord: 600, eenheid: ['kilowatt', 'kilowatts'],
    hints: [['Keer 1,2 is er een vijfde bij.', 'Times 1.2 adds a fifth.'], ['500 × 1,2.', '500 × 1.2.']],
    uitwerking: ['500 × 1,2 = 600 kilowatt. Er gaat dus 100 kilowatt naar koelen en de rest. Een oud datacenter zat soms op 2 keer zo veel; koelen met buitenlucht of water scheelt veel stroom.', '500 × 1.2 = 600 kilowatts. So 100 kilowatts go to cooling and the rest. An old data centre was sometimes at 2 times as much; cooling with outside air or water saves a lot of power.'],
  },
  'netwerk/13-5': {
    titel: ['Drie negens', 'Three nines'],
    vraag: ['Een website belooft 99,9 procent van de tijd te werken. Een jaar heeft 8760 uur. Hoeveel uur mag hij dan per jaar uit zijn?', 'A website promises to work 99.9 percent of the time. A year has 8760 hours. How many hours may it then be down per year?'],
    antwoord: 8.76, marge: 0.01, eenheid: ['uur', 'hours'],
    hints: [['Hoeveel procent mag hij uit zijn?', 'What percentage may it be down?'], ['0,1 procent is een duizendste.', '0.1 percent is a thousandth.']],
    uitwerking: ['Hij mag 0,1 procent uit zijn, een duizendste: 8760 ÷ 1000 = 8,76 uur per jaar. Elke negen erbij maakt dat tien keer korter: bij 99,99 procent nog geen uur.', 'It may be down 0.1 percent, a thousandth: 8760 ÷ 1000 = 8.76 hours per year. Every extra nine makes that ten times shorter: at 99.99 percent less than an hour.'],
  },
  'beveiliging/39-3': {
    titel: ['Hoeveel werk kwijt?', 'How much work lost?'],
    vraag: ['Je maakt elke avond om 23 uur een reservekopie. De volgende dag om 15 uur versleutelt gijzelsoftware al je bestanden. Hoeveel uur werk ben je hooguit kwijt?', 'You make a backup every evening at 23:00. The next day at 15:00 ransomware encrypts all your files. At most how many hours of work have you lost?'],
    antwoord: 16, eenheid: ['uur', 'hours'],
    hints: [['Tel van 23 uur tot middernacht, en dan door tot 15 uur.', 'Count from 23:00 to midnight, and then on to 15:00.'], ['1 uur tot middernacht, en dan nog 15 uur.', '1 hour to midnight, and then 15 more hours.']],
    uitwerking: ['Van 23 uur tot middernacht is 1 uur, en van middernacht tot 15 uur nog 15: samen 16 uur. Alles van daarvoor staat veilig in je reservekopie. Maak je vaker een kopie, dan ben je minder kwijt, maar alleen als de kopie niet aan je computer vastzit.', 'From 23:00 to midnight is 1 hour, and from midnight to 15:00 another 15: 16 hours in all. Everything before that is safe in your backup. Back up more often and you lose less, but only if the backup is not attached to your computer.'],
  },
  'beveiliging/39-4': {
    titel: ['Steeds langer wachten', 'Waiting longer and longer'],
    vraag: ['Na elke foute inlogpoging wacht een server twee keer zo lang: eerst 1 seconde, dan 2, dan 4, enzovoort. Hoeveel seconden moet een rader samen wachten na 8 foute pogingen?', 'After every wrong login attempt a server waits twice as long: first 1 second, then 2, then 4, and so on. How many seconds does a guesser have to wait in total after 8 wrong attempts?'],
    antwoord: 255, eenheid: ['seconden', 'seconds'],
    hints: [['Schrijf de acht wachttijden op.', 'Write out the eight waiting times.'], ['1 + 2 + 4 + 8 + 16 + 32 + 64 + 128.', '1 + 2 + 4 + 8 + 16 + 32 + 64 + 128.']],
    uitwerking: ['1 + 2 + 4 + 8 + 16 + 32 + 64 + 128 = 255 seconden, ruim 4 minuten. Dat is één minder dan de volgende wachttijd van 256. Iemand die zich één keer vertypt, merkt er niets van; een rader komt niet vooruit.', '1 + 2 + 4 + 8 + 16 + 32 + 64 + 128 = 255 seconds, just over 4 minutes. That is one less than the next wait of 256. Someone who mistypes once notices nothing; a guesser gets nowhere.'],
  },

  'netwerk/13-7': {
    titel: ['Een foto in pakketjes', 'A photo in packets'],
    vraag: ['Een pakketje over een kabel mag 1500 bytes zijn. Het IP-kopje en het TCP-kopje zijn elk 20 bytes. Hoeveel pakketjes zijn er nodig voor een foto van 146 000 bytes?', 'A packet over a cable may be 1500 bytes. The IP header and the TCP header are 20 bytes each. How many packets are needed for a photo of 146,000 bytes?'],
    antwoord: 100, eenheid: ['pakketjes', 'packets'],
    hints: [['Hoeveel bytes van de foto passen er in één pakketje?', 'How many bytes of the photo fit in one packet?'], ['1500 − 20 − 20 = 1460. Deel de foto daardoor.', '1500 − 20 − 20 = 1460. Divide the photo by that.']],
    uitwerking: ['Per pakketje blijft er 1500 − 40 = 1460 bytes over voor de foto. 146 000 ÷ 1460 = 100 pakketjes. Zonder kopjes waren het er 98 geweest: de kopjes kosten dus zo’n 3 procent.', 'Each packet leaves 1500 − 40 = 1460 bytes for the photo. 146,000 ÷ 1460 = 100 packets. Without headers it would have been 98: so the headers cost about 3 percent.'],
  },

  'netwerk/13-9': {
    titel: ['Wifi aan het eind van de tuin', 'Wifi at the end of the garden'],
    vraag: ['Op 1 meter van de router meet je −20 dBm. Hoeveel dB zwakker is het signaal op 16 meter, als er niets tussen zit?', 'At 1 metre from the router you measure −20 dBm. How many dB weaker is the signal at 16 metres, if nothing is in between?'],
    antwoord: 24, eenheid: ['dB', 'dB'],
    hints: [['Hoe vaak moet je de afstand verdubbelen om van 1 naar 16 meter te komen?', 'How often do you have to double the distance to get from 1 to 16 metres?'], ['1, 2, 4, 8, 16: vier keer verdubbelen, en elke keer kost 6 dB.', '1, 2, 4, 8, 16: doubling four times, and every time costs 6 dB.']],
    uitwerking: ['Van 1 naar 16 meter is vier keer verdubbelen: 4 × 6 = 24 dB. Je meet dan −44 dBm. Met ruis rond −90 dBm is dat nog 46 dB boven de ruis: genoeg voor het fijnste rooster, zolang er geen muur tussen zit.', 'From 1 to 16 metres is doubling four times: 4 × 6 = 24 dB. You then measure −44 dBm. With noise around −90 dBm that is still 46 dB above the noise: enough for the finest grid, as long as there is no wall in between.'],
  },

  /* ---------- Hoe apparaten werken ---------- */
  'apparaten/29-15': {
    titel: ['Hoe diep ligt de nier?', 'How deep is the kidney?'],
    vraag: ['Bij een echo komt de echo van de rand van een nier na 104 microseconden terug. Geluid gaat 1,54 millimeter per microseconde door je lichaam. Hoeveel millimeter diep ligt die rand, afgerond op hele millimeters?', 'In an ultrasound scan the echo from the edge of a kidney returns after 104 microseconds. Sound travels 1.54 millimetres per microsecond through your body. How many millimetres deep is that edge, rounded to whole millimetres?'],
    antwoord: 80, eenheid: ['millimeter', 'millimetres'],
    hints: [['Het geluid gaat heen en terug.', 'The sound goes there and back.'], ['104 × 1,54 is de hele weg; de helft is de diepte.', '104 × 1.54 is the whole way; half is the depth.']],
    uitwerking: ['104 × 1,54 = 160,16 millimeter heen en terug. De helft is 80,08, dus ongeveer 80 millimeter: 8 centimeter onder de huid.', '104 × 1.54 = 160.16 millimetres there and back. Half is 80.08, so about 80 millimetres: 8 centimetres under the skin.'],
  },
  'apparaten/29-1': {
    titel: ['Hoe ver is het onweer?', 'How far is the storm?'],
    vraag: ['Je ziet de bliksem en hoort de donder 6 seconden later. Licht is er meteen, geluid gaat 340 meter per seconde. Hoeveel meter is het onweer van je af?', 'You see the lightning and hear the thunder 6 seconds later. Light arrives at once, sound travels 340 metres per second. How many metres away is the storm?'],
    antwoord: 2040, eenheid: ['meter', 'metres'],
    hints: [['Het geluid was 6 seconden onderweg.', 'The sound was on its way for 6 seconds.'], ['6 keer 340.', '6 times 340.']],
    uitwerking: ['6 × 340 = 2040 meter, ongeveer 2 kilometer. Vuistregel: tel de seconden en deel door 3, dan heb je ongeveer de kilometers.', '6 × 340 = 2040 metres, about 2 kilometres. Rule of thumb: count the seconds and divide by 3 to get roughly the kilometres.'],
  },
  'apparaten/29-2': {
    titel: ['Een seconde telefoongeluid', 'One second of phone sound'],
    vraag: ['Een ouderwetse telefoonlijn meet je stem 8000 keer per seconde en bewaart elke meting in 8 bits, dat is 1 byte. Hoeveel bytes is één seconde praten?', 'An old phone line measures your voice 8000 times per second and stores each measurement in 8 bits, which is 1 byte. How many bytes is one second of talking?'],
    antwoord: 8000, eenheid: ['bytes', 'bytes'],
    hints: [['Hoeveel metingen zijn er per seconde?', 'How many measurements are there per second?'], ['Elke meting is precies 1 byte.', 'Every measurement is exactly 1 byte.']],
    uitwerking: ['8000 metingen van 1 byte zijn 8000 bytes per seconde. Een cd meet 44100 keer per seconde met 2 bytes, voor links en rechts apart. Daarom klinkt muziek op een cd veel voller dan een stem door de telefoon.', '8000 measurements of 1 byte are 8000 bytes per second. A CD measures 44100 times per second with 2 bytes, separately for left and right. That is why music on a CD sounds much fuller than a voice on the phone.'],
  },
  'apparaten/29-3': {
    titel: ['Hoe lang is een radiogolf?', 'How long is a radio wave?'],
    vraag: ['Een radiozender zendt op 100 megahertz. De lengte van één golf in meter is 300 gedeeld door het aantal megahertz. Hoe lang is één golf?', 'A radio station transmits at 100 megahertz. The length of one wave in metres is 300 divided by the number of megahertz. How long is one wave?'],
    antwoord: 3, eenheid: ['meter', 'metres'],
    hints: [['Vul 100 in de regel in.', 'Put 100 into the rule.'], ['300 gedeeld door 100.', '300 divided by 100.']],
    uitwerking: ['300 ÷ 100 = 3 meter. De 300 komt van de snelheid van licht: 300 miljoen meter per seconde. Een antenne werkt goed als hij ongeveer een kwart of de helft van een golf lang is, dus zo’n 75 centimeter.', '300 ÷ 100 = 3 metres. The 300 comes from the speed of light: 300 million metres per second. An antenna works well if it is about a quarter or half a wave long, so around 75 centimetres.'],
  },
  'apparaten/29-4': {
    titel: ['Hoe groot is een foto?', 'How big is a photo?'],
    vraag: ['Een foto heeft 4000 bij 3000 beeldpuntjes. Elk puntje bewaart rood, groen en blauw in 1 byte elk. Een megabyte is een miljoen bytes. Hoeveel megabyte is de foto zonder inpakken?', 'A photo has 4000 by 3000 picture dots. Each dot stores red, green and blue in 1 byte each. A megabyte is a million bytes. How many megabytes is the photo without packing?'],
    antwoord: 36, eenheid: ['megabyte', 'megabytes'],
    hints: [['Hoeveel puntjes zijn er?', 'How many dots are there?'], ['12 miljoen puntjes, elk 3 bytes.', '12 million dots, each 3 bytes.']],
    uitwerking: ['4000 × 3000 = 12 miljoen puntjes, keer 3 bytes is 36 miljoen bytes: 36 megabyte. Ingepakt is dezelfde foto vaak maar 3 tot 5 megabyte, omdat naast elkaar liggende puntjes op elkaar lijken.', '4000 × 3000 = 12 million dots, times 3 bytes is 36 million bytes: 36 megabytes. Packed, the same photo is often only 3 to 5 megabytes, because neighbouring dots look alike.'],
  },
  'apparaten/29-5': {
    titel: ['Hoe kort is een beeldje?', 'How short is one frame?'],
    vraag: ['Een scherm toont 50 beeldjes per seconde. Hoeveel milliseconden staat elk beeldje in beeld?', 'A screen shows 50 frames per second. How many milliseconds is each frame on screen?'],
    antwoord: 20, eenheid: ['milliseconden', 'milliseconds'],
    hints: [['Een seconde is 1000 milliseconden.', 'A second is 1000 milliseconds.'], ['1000 gedeeld door 50.', '1000 divided by 50.']],
    uitwerking: ['1000 ÷ 50 = 20 milliseconden per beeldje. Een scherm van 120 beeldjes per seconde heeft er nog geen 9 voor. In die tijd moet de grafische kaart het hele beeld klaar hebben.', '1000 ÷ 50 = 20 milliseconds per frame. A 120 frame per second screen has less than 9 for it. In that time the graphics card has to have the whole picture ready.'],
  },
  'apparaten/29-8': {
    titel: ['Soep opwarmen', 'Heating soup'],
    vraag: ['Een magnetron werkt met 800 watt en staat 3 minuten aan. Een uur is 60 minuten. Hoeveel wattuur energie gaat er in de soep?', 'A microwave works at 800 watts and runs for 3 minutes. An hour is 60 minutes. How many watt-hours of energy go into the soup?'],
    antwoord: 40, eenheid: ['wattuur', 'watt-hours'],
    hints: [['Welk deel van een uur is 3 minuten?', 'What part of an hour is 3 minutes?'], ['3 minuten is een twintigste uur.', '3 minutes is a twentieth of an hour.']],
    uitwerking: ['3 minuten is 3 ÷ 60 = 0,05 uur, en 800 × 0,05 = 40 wattuur. De magnetron gebruikt zelf iets meer, want niet alle stroom wordt golven die de soep opwarmen.', '3 minutes is 3 ÷ 60 = 0.05 hours, and 800 × 0.05 = 40 watt-hours. The microwave itself uses a bit more, because not all the power becomes waves that heat the soup.'],
  },
  'apparaten/29-9': {
    titel: ['Hoe ver is de satelliet?', 'How far is the satellite?'],
    vraag: ['Een signaal van een plaatsbepalingssatelliet doet 0,07 seconde over de reis naar je telefoon. Radiogolven gaan 300000 kilometer per seconde. Hoeveel kilometer is de satelliet van je af?', 'A signal from a positioning satellite takes 0.07 seconds to reach your phone. Radio waves travel 300000 kilometres per second. How many kilometres away is the satellite?'],
    antwoord: 21000, eenheid: ['kilometer', 'kilometres'],
    hints: [['Afstand is snelheid keer tijd.', 'Distance is speed times time.'], ['300000 keer 0,07.', '300000 times 0.07.']],
    uitwerking: ['300000 × 0,07 = 21000 kilometer. Een duizendste seconde fout in de klok scheelt al 300 kilometer, daarom hebben die satellieten heel precieze atoomklokken.', '300000 × 0.07 = 21000 kilometres. An error of one thousandth of a second in the clock already makes 300 kilometres of difference, which is why those satellites have very precise atomic clocks.'],
  },
  'apparaten/29-10': {
    titel: ['Hoe lang houdt je accu het?', 'How long does your battery last?'],
    vraag: ['De accu van een telefoon is 4000 milliampère-uur. De telefoon gebruikt gemiddeld 250 milliampère. Hoeveel uur doet hij met een volle accu?', 'A phone’s battery is 4000 milliamp-hours. The phone uses 250 milliamps on average. How many hours does it last on a full battery?'],
    antwoord: 16, eenheid: ['uur', 'hours'],
    hints: [['Milliampère-uur gedeeld door milliampère geeft uren.', 'Milliamp-hours divided by milliamps gives hours.'], ['4000 gedeeld door 250.', '4000 divided by 250.']],
    uitwerking: ['4000 ÷ 250 = 16 uur. Met het scherm vol aan en een spelletje kan de telefoon 1000 milliampère gebruiken, en dan is de accu na 4 uur leeg.', '4000 ÷ 250 = 16 hours. With the screen fully on and a game the phone can use 1000 milliamps, and then the battery is empty after 4 hours.'],
  },
  'apparaten/29-11': {
    titel: ['Rekenen met decibel', 'Calculating with decibels'],
    vraag: ['Elke 10 decibel erbij betekent 10 keer zoveel vermogen. Een versterker maakt een signaal 30 decibel sterker. Hoeveel keer zoveel vermogen is dat?', 'Every 10 decibels more means 10 times as much power. An amplifier makes a signal 30 decibels stronger. How many times as much power is that?'],
    antwoord: 1000, eenheid: ['keer', 'times'],
    hints: [['30 decibel is drie stappen van 10.', '30 decibels is three steps of 10.'], ['Elke stap is keer 10.', 'Every step is times 10.']],
    uitwerking: ['Drie stappen van keer 10: 10 × 10 × 10 = 1000 keer zoveel vermogen. Daarom rekenen technici in decibel: optellen is veel makkelijker dan grote getallen vermenigvuldigen.', 'Three steps of times 10: 10 × 10 × 10 = 1000 times as much power. That is why engineers calculate in decibels: adding is much easier than multiplying big numbers.'],
  },
  'beveiliging/35-2': {
    titel: ['Een klein sleutelpaar', 'A small key pair'],
    vraag: ['Je maakt een RSA-sleutelpaar met de priemgetallen 3 en 11. Je vermenigvuldigt (3 − 1) en (11 − 1), en kiest de openbare macht 3. Welk getal d onder de 20 geeft 3 × d een rest 1 na delen door die uitkomst?', 'You make an RSA key pair with the primes 3 and 11. You multiply (3 − 1) and (11 − 1), and choose the public power 3. Which number d below 20 makes 3 × d leave a remainder of 1 after dividing by that result?'],
    antwoord: 7,
    hints: [['(3 − 1) × (11 − 1) = 20.', '(3 − 1) × (11 − 1) = 20.'], ['Zoek een veelvoud van 3 dat net 1 meer is dan 20.', 'Look for a multiple of 3 that is just 1 more than 20.']],
    uitwerking: ['3 × 7 = 21, en 21 gedeeld door 20 is 1 rest 1. De openbare sleutel is dus (33, 3) en de geheime (33, 7). Bij echte RSA zijn de priemgetallen honderden cijfers lang, zodat niemand 20 kan uitrekenen zonder ze te kennen.', '3 × 7 = 21, and 21 divided by 20 is 1 remainder 1. So the public key is (33, 3) and the secret one (33, 7). In real RSA the primes are hundreds of digits long, so nobody can work out 20 without knowing them.'],
  },
  'beveiliging/35-3': {
    titel: ['Een logboek nakijken', 'Checking a log'],
    vraag: ['Een openbaar logboek bevat 1024 certificaten met de sleutels van websites in een boom van vingerafdrukken: steeds twee samen worden één, tot er één wortel over is. Hoeveel vingerafdrukken heb je nodig om te bewijzen dat één certificaat in de boom zit?', 'A public log contains 1024 certificates in a tree of fingerprints: each time two together become one, until one root is left. How many fingerprints do you need to prove that one certificate is in the tree?'],
    antwoord: 10, eenheid: ['vingerafdrukken', 'fingerprints'],
    hints: [['Op elke laag heb je de vingerafdruk van de buurman nodig.', 'At each level you need the fingerprint of the neighbour.'], ['Hoe vaak kun je 1024 halveren tot je bij 1 bent?', 'How many times can you halve 1024 until you reach 1?']],
    uitwerking: ['1024 is 2 tot de macht 10, dus de boom heeft 10 lagen. Per laag geef je één vingerafdruk van de buurman, en de controleur rekent zelf omhoog tot de wortel. Bij een miljard certificaten zijn het er maar 30.', '1024 is 2 to the power 10, so the tree has 10 levels. Per level you give one fingerprint of the neighbour, and the checker works up to the root by itself. With a billion certificates it is only 30.'],
  },
  'beveiliging/35-6': {
    titel: ['Eén rondje minder', 'One round trip less'],
    vraag: ['Een pakketje heen en terug naar een website duurt 40 milliseconden. De oude handdruk (TLS 1.2) heeft 2 keer heen en terug nodig, de nieuwe (TLS 1.3) maar 1 keer. Hoeveel milliseconden eerder kan je browser bij de nieuwe handdruk versleuteld beginnen?', 'A packet there and back to a website takes 40 milliseconds. The old handshake (TLS 1.2) needs 2 round trips, the new one (TLS 1.3) only 1. How many milliseconds earlier can your browser start encrypted with the new handshake?'],
    antwoord: 40, eenheid: ['milliseconden', 'milliseconds'],
    hints: [['Reken beide handdrukken uit.', 'Work out both handshakes.'], ['2 × 40 en 1 × 40.', '2 × 40 and 1 × 40.']],
    uitwerking: ['De oude handdruk duurt 2 × 40 = 80 milliseconden, de nieuwe 40. Je wint 40 milliseconden bij elke nieuwe verbinding. Op een trage mobiele verbinding is dat het verschil tussen een pagina die meteen opent en een die even hapert.', 'The old handshake takes 2 × 40 = 80 milliseconds, the new one 40. You gain 40 milliseconds on every new connection. On a slow mobile connection that is the difference between a page that opens at once and one that stutters.'],
  },
  'beveiliging/35-4': {
    titel: ['Codes raden', 'Guessing codes'],
    vraag: ['Een code-app maakt codes van zes cijfers. De server accepteert de code van nu, van de vorige en van de volgende halve minuut, en blokkeert na 5 foute pogingen. Hoeveel codes van de miljoen mogelijke zijn op één moment goed?', 'A code app makes six-digit codes. The server accepts the code for now, for the previous and for the next half minute, and blocks after 5 wrong attempts. How many of the million possible codes are correct at one moment?'],
    antwoord: 3, eenheid: ['codes', 'codes'],
    hints: [['Elke halve minuut hoort bij één code.', 'Every half minute belongs to one code.'], ['Vorige, nu en volgende.', 'Previous, now and next.']],
    uitwerking: ['3 codes zijn goed: die van de vorige, de huidige en de volgende tijdstap. Met 5 pogingen is de kans om te raden dus 15 op een miljoen. Zonder blokkade zou een aanvaller in een paar uur alle codes kunnen proberen.', '3 codes are correct: those of the previous, the current and the next time step. With 5 attempts the chance of guessing is therefore 15 in a million. Without blocking an attacker could try all codes within a few hours.'],
  },
  'beveiliging/35-7': {
    titel: ['Eén keer inloggen', 'Logging in once'],
    vraag: ['Op je werk gebruik je 12 diensten. Zonder één keer inloggen log je elke dag bij elke dienst apart in, 20 seconden per keer. Met één keer inloggen doe je het maar één keer per dag, ook 20 seconden. Hoeveel seconden scheelt dat per dag?', 'At work you use 12 services. Without single sign-on you log in to every service separately each day, 20 seconds each time. With single sign-on you do it only once a day, also 20 seconds. How many seconds does that save per day?'],
    antwoord: 220, eenheid: ['seconden', 'seconds'],
    hints: [['Reken eerst uit hoe lang het zonder duurt.', 'First work out how long it takes without.'], ['12 × 20, min één keer 20.', '12 × 20, minus one time 20.']],
    uitwerking: ['Zonder: 12 × 20 = 240 seconden. Met: 20 seconden. Dat scheelt 220 seconden per dag. Belangrijker nog: je hoeft maar één sterk wachtwoord te onthouden, en de organisatie kan je toegang op één plek intrekken.', 'Without: 12 × 20 = 240 seconds. With: 20 seconds. That saves 220 seconds per day. More important still: you only need to remember one strong password, and the organisation can withdraw your access in one place.'],
  },
  'beveiliging/35-5': {
    titel: ['Startwaarden van WEP', 'Starting values of WEP'],
    vraag: ['WEP gaf elk pakketje een startwaarde van 24 bits mee. Hoeveel verschillende startwaarden zijn er?', 'WEP gave every packet a starting value of 24 bits. How many different starting values are there?'],
    antwoord: 16777216, eenheid: ['startwaarden', 'starting values'],
    hints: [['Elk bit verdubbelt het aantal.', 'Each bit doubles the number.'], ['Reken 2 tot de macht 24.', 'Work out 2 to the power 24.']],
    uitwerking: ['2 tot de macht 24 is 16777216. Dat lijkt veel, maar een druk netwerk verstuurt duizenden pakketjes per seconde. Door de verjaardagsparadox herhaalt een willekeurige startwaarde zich al na een paar duizend pakketjes, en dan gebruiken twee pakketjes dezelfde sleutelstroom.', '2 to the power 24 is 16777216. That seems a lot, but a busy network sends thousands of packets per second. Because of the birthday paradox a random starting value repeats after just a few thousand packets, and then two packets use the same key stream.'],
  },

  'beveiliging/35-1': {
    titel: ['Alle sleutelwoorden proberen', 'Trying every key word'],
    vraag: ['Een bericht is versleuteld met een sleutelwoord van drie letters. Elke letter kan een van de 26 letters van het alfabet zijn. Hoeveel sleutelwoorden moet een kraker hooguit proberen?', 'A message was encrypted with a key word of three letters. Each letter can be any of the 26 letters of the alphabet. How many key words does a cracker have to try at most?'],
    antwoord: 17576, eenheid: ['sleutelwoorden', 'key words'],
    hints: [['Voor de eerste letter zijn er 26 keuzes, en bij elk daarvan weer 26 voor de tweede.', 'For the first letter there are 26 choices, and for each of those another 26 for the second.'], ['26 × 26 × 26.', '26 × 26 × 26.']],
    uitwerking: ['26 × 26 × 26 = 17576. Een computer probeert dat in een flits. Daarom tel je bij een moderne sleutel in bits: AES met 128 bits heeft 2 tot de macht 128 sleutels, een getal van 39 cijfers.', '26 × 26 × 26 = 17576. A computer tries that in a flash. That is why a modern key is counted in bits: AES with 128 bits has 2 to the power 128 keys, a number with 39 digits.'],
  },

  'beveiliging/35-8': {
    titel: ['Een worm die verdubbelt', 'A worm that doubles'],
    vraag: ['Om middernacht is één computer besmet met een computerworm. Elk uur besmet elke besmette computer precies één nieuwe. Na hoeveel uur zijn er voor het eerst meer dan 1000 computers besmet?', 'At midnight one computer is infected with a computer worm. Every hour each infected computer infects exactly one new one. After how many hours are more than 1000 computers infected for the first time?'],
    antwoord: 10, eenheid: ['uur', 'hours'],
    hints: [['Elk uur verdubbelt het aantal: 1, 2, 4, 8, …', 'Every hour the number doubles: 1, 2, 4, 8, …'], ['Hoe vaak moet je 1 verdubbelen om boven 1000 te komen?', 'How many times must you double 1 to get above 1000?']],
    uitwerking: ['Na 9 uur zijn er 512, na 10 uur 1024 besmet. Na 20 uur zou het al ruim een miljoen zijn. Zo snel verspreidde WannaCry zich ook: wie pas ’s ochtends een update installeert, is te laat.', 'After 9 hours there are 512, after 10 hours 1024 infected. After 20 hours it would already be over a million. WannaCry spread just as fast: anyone who only installs an update in the morning is too late.'],
  },

  'apparaten/29-16': {
    titel: ['Remmen op de snelweg', 'Braking on the motorway'],
    vraag: ['Op een droge weg sta je vanaf 50 kilometer per uur na 12 meter stil. De remweg groeit met de snelheid keer de snelheid. Hoeveel meter remweg heb je vanaf 150 kilometer per uur?', 'On a dry road you stop from 50 kilometres per hour after 12 metres. The braking distance grows with the speed times the speed. How many metres of braking distance do you need from 150 kilometres per hour?'],
    antwoord: 108, eenheid: ['meter', 'metres'],
    hints: [['150 is drie keer zo snel als 50.', '150 is three times as fast as 50.'], ['Drie keer zo snel is 3 × 3 = 9 keer zo ver.', 'Three times as fast is 3 × 3 = 9 times as far.']],
    uitwerking: ['Drie keer zo snel geeft 3 × 3 = 9 keer zo’n lange remweg: 9 × 12 = 108 meter. Daar komt nog de seconde schrikken bij, en dan rijd je al ruim 40 meter door voordat je remt.', 'Three times as fast gives a braking distance 3 × 3 = 9 times as long: 9 × 12 = 108 metres. On top of that comes the second of reacting, in which you already drive on over 40 metres before you brake.'],
  },
  /* ---------- Ruimtevaart ---------- */
  'ruimtevaart/38-1': {
    titel: ['Een bericht naar Mars', 'A message to Mars'],
    vraag: ['Mars staat 225 miljoen kilometer van de aarde. Een radiobericht gaat met 300.000 kilometer per seconde. Hoeveel seconden is het bericht onderweg?', 'Mars is 225 million kilometres from the Earth. A radio message travels at 300,000 kilometres per second. How many seconds is the message on its way?'],
    antwoord: 750, eenheid: ['seconden', 'seconds'],
    hints: [['Deel de afstand door de snelheid.', 'Divide the distance by the speed.'], ['225000000 gedeeld door 300000.', '225000000 divided by 300000.']],
    uitwerking: ['225000000 gedeeld door 300000 is 750 seconden, ruim 12 minuten. Een vraag en een antwoord duren samen dus 25 minuten. Daarom moet een rover op Mars veel zelf beslissen.', '225000000 divided by 300000 is 750 seconds, over 12 minutes. A question and an answer together take 25 minutes. That is why a rover on Mars has to decide a lot by itself.'],
  },
  'ruimtevaart/38-3': {
    titel: ['Wachten op Mars', 'Waiting for Mars'],
    vraag: ['De aarde gaat in een jaar 360 graden om de zon, Mars 191 graden. Hoeveel graden per jaar loopt de aarde op Mars in?', 'In a year the Earth goes 360 degrees around the Sun, Mars 191 degrees. How many degrees per year does the Earth gain on Mars?'],
    antwoord: 169, eenheid: ['graden', 'degrees'],
    hints: [['Beide draaien dezelfde kant op.', 'Both turn in the same direction.'], ['Trek de twee van elkaar af.', 'Subtract the two from each other.']],
    uitwerking: ['360 − 191 = 169 graden per jaar. Een hele ronde inhalen kost dan 360 ÷ 169, ruim 2 jaar: daarom komt het lanceervenster naar Mars maar eens in de 26 maanden.', '360 − 191 = 169 degrees per year. Gaining a whole lap then takes 360 ÷ 169, just over 2 years: that is why the launch window to Mars only comes once every 26 months.'],
  },
  'ruimtevaart/38-2': {
    titel: ['Een schaduwtje meten', 'Measuring a shadow'],
    vraag: ['Een ster zo groot als de zon heeft een straal van 700.000 kilometer. Een planeet gaat ervoor langs en de ster wordt 0,04 procent donkerder. De dip is (straal planeet / straal ster) in het kwadraat. Hoeveel kilometer is de straal van de planeet?', 'A star as big as the Sun has a radius of 700,000 kilometres. A planet passes in front of it and the star gets 0.04 percent darker. The dip is (radius of planet / radius of star) squared. How many kilometres is the radius of the planet?'],
    antwoord: 14000, eenheid: ['kilometer', 'kilometres'],
    hints: [['0,04 procent is 0,0004. Welk getal maal zichzelf is 0,0004?', '0.04 percent is 0.0004. Which number times itself is 0.0004?'], ['0,02 × 0,02 = 0,0004. De planeet is dus 0,02 keer zo breed als de ster.', '0.02 × 0.02 = 0.0004. So the planet is 0.02 times as wide as the star.']],
    uitwerking: ['De wortel van 0,0004 is 0,02, en 0,02 × 700000 = 14000 kilometer. Dat is ruim twee keer de straal van de aarde (6.400 km): een grote rotsplaneet of een kleine gasplaneet. Of het rots of gas is, zegt het wiebelen van de ster.', 'The square root of 0.0004 is 0.02, and 0.02 × 700000 = 14000 kilometres. That is over twice the radius of the Earth (6,400 km): a large rocky planet or a small gas planet. Whether it is rock or gas is told by the wobbling of the star.'],
  },
  'ruimtevaart/38-4': {
    titel: ['Een bolletje van een centimeter', 'A ball of one centimetre'],
    vraag: ['Een bolletje aluminium van 1,4 gram raakt een satelliet met 10 kilometer per seconde. Bewegingsenergie is ½ × massa in kilo × snelheid in meter per seconde in het kwadraat. Hoeveel kilojoule energie heeft het bolletje?', 'A ball of aluminium weighing 1.4 grams hits a satellite at 10 kilometres per second. Kinetic energy is ½ × mass in kilos × speed in metres per second squared. How many kilojoules of energy does the ball have?'],
    antwoord: 70, eenheid: ['kilojoule', 'kilojoules'],
    hints: [['1,4 gram is 0,0014 kilo en 10 kilometer per seconde is 10000 meter per seconde.', '1.4 grams is 0.0014 kilos and 10 kilometres per second is 10000 metres per second.'], ['10000 in het kwadraat is 100 miljoen. Neem daar de helft van en maal 0,0014.', '10000 squared is 100 million. Take half of that and times 0.0014.']],
    uitwerking: ['½ × 0,0014 × 100000000 = 70000 joule, dus 70 kilojoule. Dat is meer dan een auto van 1000 kilo die 40 kilometer per uur rijdt. Daarom is een stukje puin van een centimeter al genoeg om een satelliet kapot te maken.', '½ × 0.0014 × 100000000 = 70000 joules, so 70 kilojoules. That is more than a 1000 kilo car driving at 40 kilometres per hour. That is why a piece of debris of one centimetre is enough to destroy a satellite.'],
  },
  /* ---------- Energie en elektriciteit ---------- */
  'energie/42-1': {
    titel: ['Een uur fietsen', 'An hour of cycling'],
    vraag: ['Je fietst een uur lang en levert met je benen gemiddeld 100 watt. Hoeveel kilojoule energie geef je aan de trappers?', 'You cycle for an hour and deliver 100 watts on average with your legs. How many kilojoules of energy do you give to the pedals?'],
    antwoord: 360, eenheid: ['kilojoule', 'kilojoules'],
    hints: [['Energie is vermogen maal tijd, in watt maal seconden.', 'Energy is power times time, in watts times seconds.'], ['Een uur is 3600 seconden. Duizend joule is een kilojoule.', 'An hour is 3600 seconds. A thousand joules is a kilojoule.']],
    uitwerking: ['100 × 3600 = 360000 joule, dat is 360 kilojoule. Je lijf haalt maar zo’n een kwart van de energie uit je eten als beweging; de rest wordt warmte. Je hebt dus zo’n 1440 kilojoule uit je eten gebruikt, en daarom krijg je het warm.', '100 × 3600 = 360000 joules, which is 360 kilojoules. Your body turns only about a quarter of the energy from your food into movement; the rest becomes heat. So you used about 1440 kilojoules from your food, and that is why you get warm.'],
  },
  'energie/42-2': {
    titel: ['Een emmer warm water', 'A bucket of warm water'],
    vraag: ['Je maakt 10 liter water van 15 graden warm tot 40 graden. Een liter water één graad warmer maken kost 4,2 kilojoule. Hoeveel kilojoule kost het?', 'You heat 10 litres of water from 15 degrees to 40 degrees. Making a litre of water one degree warmer takes 4.2 kilojoules. How many kilojoules does it take?'],
    antwoord: 1050, eenheid: ['kilojoule', 'kilojoules'],
    hints: [['Hoeveel graden warmer wordt het water?', 'How many degrees warmer does the water get?'], ['10 liter × 4,2 × 25 graden.', '10 litres × 4.2 × 25 degrees.']],
    uitwerking: ['Het water wordt 25 graden warmer: 10 × 4,2 × 25 = 1050 kilojoule. Dat is ongeveer 0,3 kilowattuur. Met een warmtepomp met een prestatiefactor van 4 kost dat maar een kwart daarvan aan stroom.', 'The water gets 25 degrees warmer: 10 × 4.2 × 25 = 1050 kilojoules. That is about 0.3 kilowatt-hours. With a heat pump with a coefficient of performance of 4 it takes only a quarter of that in electricity.'],
  },
  'energie/42-3': {
    titel: ['Een accu die slijt', 'A battery that wears out'],
    vraag: ['Een nieuwe telefoonaccu bewaart 4000 milliampère-uur. Na 500 keer opladen houdt hij nog 80 procent vast. Hoeveel milliampère-uur bewaart hij dan nog?', 'A new phone battery stores 4000 milliamp-hours. After charging 500 times it still holds 80 percent. How many milliamp-hours does it still store then?'],
    antwoord: 3200, eenheid: ['milliampère-uur', 'milliamp-hours'],
    hints: [['80 procent is acht tiende.', '80 percent is eight tenths.'], ['4000 × 0,8.', '4000 × 0.8.']],
    uitwerking: ['4000 × 0,8 = 3200 milliampère-uur. Je telefoon gaat dus een vijfde korter mee op een volle accu. Niet helemaal leeg en niet steeds tot 100 procent laden laat een accu langzamer slijten.', '4000 × 0.8 = 3200 milliamp-hours. Your phone therefore lasts a fifth shorter on a full battery. Not running it completely empty and not always charging to 100 percent makes a battery wear out more slowly.'],
  },
  'energie/42-4': {
    titel: ['Wat de waterkoker gebruikt', 'What the kettle uses'],
    vraag: ['Een waterkoker gebruikt 2000 watt. Je zet hem 4 keer per dag aan, elke keer 3 minuten. Hoeveel wattuur gebruikt hij per dag?', 'A kettle uses 2000 watts. You switch it on 4 times a day, 3 minutes each time. How many watt-hours does it use per day?'],
    antwoord: 400, eenheid: ['wattuur', 'watt-hours'],
    hints: [['3 minuten is een twintigste uur.', '3 minutes is a twentieth of an hour.'], ['Hoeveel minuten samen, en hoeveel uur is dat?', 'How many minutes together, and how many hours is that?']],
    uitwerking: ['4 × 3 = 12 minuten, dat is 0,2 uur. 2000 × 0,2 = 400 wattuur per dag, ofwel 0,4 kilowattuur. Een apparaat met veel watt dat kort aanstaat, kan zuiniger zijn dan een klein apparaat dat de hele dag aanstaat.', '4 × 3 = 12 minutes, which is 0.2 hours. 2000 × 0.2 = 400 watt-hours per day, or 0.4 kilowatt-hours. An appliance with many watts that is on briefly can use less than a small one that is on all day.'],
  },
  'energie/42-5': {
    titel: ['Stroom van het dak', 'Power from the roof'],
    vraag: ['Een zonnepaneel geeft 400 watt in volle zon. Op een zonnige dag is dat samen 5 uur volle zon. Hoeveel kilowattuur levert het paneel die dag?', 'A solar panel gives 400 watts in full sun. On a sunny day that adds up to 5 hours of full sun. How many kilowatt-hours does the panel deliver that day?'],
    antwoord: 2, eenheid: ['kilowattuur', 'kilowatt-hours'],
    hints: [['Wattuur is watt keer uur.', 'Watt-hours is watts times hours.'], ['400 × 5 wattuur, en 1000 wattuur is 1 kilowattuur.', '400 × 5 watt-hours, and 1000 watt-hours is 1 kilowatt-hour.']],
    uitwerking: ['400 × 5 = 2000 wattuur, dat is 2 kilowattuur. Een huishouden gebruikt er zo’n 8 per dag. In de winter levert hetzelfde paneel soms maar een tiende daarvan.', '400 × 5 = 2000 watt-hours, which is 2 kilowatt-hours. A household uses about 8 per day. In winter the same panel sometimes delivers only a tenth of that.'],
  },
  'energie/42-6': {
    titel: ['Hoe sterk is de motor?', 'How strong is the motor?'],
    vraag: ['Een motortje krijgt 12 volt en trekt 2 ampère. Hoeveel watt gebruikt het?', 'A small motor gets 12 volts and draws 2 amps. How many watts does it use?'],
    antwoord: 24, eenheid: ['watt', 'watts'],
    hints: [['Vermogen is spanning keer stroom.', 'Power is voltage times current.'], ['12 keer 2.', '12 times 2.']],
    uitwerking: ['12 × 2 = 24 watt. Niet alles wordt beweging: een deel wordt warmte in de draadjes. Zit de motor vast, dan loopt de stroom flink op en wordt hij heet.', '12 × 2 = 24 watts. Not all of it becomes movement: part becomes heat in the wires. If the motor is stuck, the current rises a lot and it gets hot.'],
  },
  'energie/42-8': {
    titel: ['De stille stroom van een huis', 'The silent electricity of a home'],
    vraag: ['Om drie uur ’s nachts wijst de slimme meter 50 watt aan. Dat loopt het hele jaar door, en een kilowattuur kost 30 cent. Hoeveel hele euro’s kost die stille stroom per jaar?', 'At three in the morning the smart meter shows 50 watts. That runs all year round, and a kilowatt-hour costs 30 cents. How many whole euros does that silent electricity cost per year?'],
    antwoord: 131, eenheid: ['euro', 'euros'],
    hints: [['Een jaar heeft 8760 uur. Reken eerst uit hoeveel kilowattuur het is.', 'A year has 8760 hours. First work out how many kilowatt-hours it is.'], ['50 × 8760 = 438.000 wattuur, dat is 438 kilowattuur. Maal 0,30.', '50 × 8760 = 438,000 watt-hours, which is 438 kilowatt-hours. Times 0.30.']],
    uitwerking: ['50 × 8760 = 438.000 wattuur, dat is 438 kilowattuur. Maal 0,30 euro is 131,40 euro, afgerond 131 euro. Een deel daarvan is nodig, zoals de koelkast en de router. Maar elke 10 watt sluipverbruik die je wegneemt, scheelt al 26 euro per jaar.', '50 × 8760 = 438,000 watt-hours, which is 438 kilowatt-hours. Times 0.30 euros is 131.40 euros, rounded 131 euros. Part of it is needed, such as the fridge and the router. But every 10 watts of standby use you remove already saves 26 euros a year.'],
  },
  'energie/42-9': {
    titel: ['Een bad warm water', 'A bath of hot water'],
    vraag: ['Je laat een bad vollopen met 120 liter water. Het kraanwater is 10 graden, het bad wordt 40 graden. Een liter één graad warmer maken kost 4,2 kilojoule. Een kilowattuur is 3600 kilojoule. Hoeveel hele kilowattuur kost het opwarmen?', 'You fill a bath with 120 litres of water. The tap water is 10 degrees, the bath gets to 40 degrees. Making a litre one degree warmer takes 4.2 kilojoules. A kilowatt-hour is 3600 kilojoules. How many whole kilowatt-hours does the heating take?'],
    antwoord: 4, eenheid: ['kilowattuur', 'kilowatt-hours'],
    hints: [['Het water wordt 30 graden warmer. Reken liter maal 4,2 maal graden.', 'The water gets 30 degrees warmer. Work out litres times 4.2 times degrees.'], ['120 × 4,2 × 30 = 15.120 kilojoule. Deel door 3600.', '120 × 4.2 × 30 = 15,120 kilojoules. Divide by 3600.']],
    uitwerking: ['120 × 4,2 × 30 = 15.120 kilojoule, en 15.120 ÷ 3600 = 4,2 kilowattuur, afgerond 4. Het water zelf, 120 liter, kost om te zuiveren en te pompen maar 0,06 kilowattuur. Bijna alle energie van een bad zit dus in de warmte.', '120 × 4.2 × 30 = 15,120 kilojoules, and 15,120 ÷ 3600 = 4.2 kilowatt-hours, rounded 4. The water itself, 120 litres, takes only 0.06 kilowatt-hours to clean and pump. So almost all the energy of a bath is in the heat.'],
  },
  'energie/42-7': {
    titel: ['De fietsaccu op een tocht', 'The bike battery on a ride'],
    vraag: ['Een fietsaccu heeft 36 volt en 14 ampère-uur. De motor helpt gemiddeld met 126 watt. Hoeveel uur kun je met hulp fietsen?', 'A bike battery has 36 volts and 14 amp-hours. The motor helps with 126 watts on average. How many hours can you ride with help?'],
    antwoord: 4, eenheid: ['uur', 'hours'],
    hints: [['Hoeveel wattuur zit er in de accu?', 'How many watt-hours are in the battery?'], ['36 × 14 = 504 wattuur. Deel dat door het vermogen van de motor.', '36 × 14 = 504 watt-hours. Divide that by the power of the motor.']],
    uitwerking: ['In de accu zit 36 × 14 = 504 wattuur. Bij 126 watt is dat 504 ÷ 126 = 4 uur. In de praktijk iets minder: de regelaar en de motor kosten samen een paar procent, en een koude accu levert minder.', 'The battery holds 36 × 14 = 504 watt-hours. At 126 watts that is 504 ÷ 126 = 4 hours. In practice a bit less: the controller and the motor together cost a few percent, and a cold battery delivers less.'],
  },
  'wiskunde/46-1': {
    titel: ['Een film downloaden', 'Downloading a film'],
    vraag: ['Je downloadt een film van 3 gigabyte met een verbinding van 40 megabit per seconde. Hoeveel seconden duurt dat?', 'You download a 3 gigabyte film over a 40 megabits per second connection. How many seconds does that take?'],
    antwoord: 600, eenheid: ['seconden', 'seconds'],
    hints: [['Reken eerst de gigabyte om naar megabyte, en dan naar megabit: een byte is 8 bits.', 'First convert the gigabytes to megabytes, and then to megabits: a byte is 8 bits.'], ['3 gigabyte is 3000 megabyte, en dat is 24000 megabit.', '3 gigabytes is 3000 megabytes, and that is 24000 megabits.']],
    uitwerking: ['3 gigabyte is 3000 megabyte, en maal 8 is dat 24000 megabit. Bij 40 megabit per seconde duurt het 24000 ÷ 40 = 600 seconden, dus 10 minuten. Wie vergeet dat een byte 8 bits is, komt acht keer te laag uit.', '3 gigabytes is 3000 megabytes, and times 8 that is 24000 megabits. At 40 megabits per second it takes 24000 ÷ 40 = 600 seconds, so 10 minutes. Anyone who forgets that a byte is 8 bits ends up eight times too low.'],
  },
  'wiskunde/46-2': {
    titel: ['Een foto zonder inpakken', 'A photo without compression'],
    vraag: ['Een camera maakt foto’s van 4000 bij 3000 pixels. Elke pixel krijgt 24 bits kleur. Hoeveel megabyte is één foto als je hem niet inpakt?', 'A camera takes photos of 4000 by 3000 pixels. Every pixel gets 24 bits of colour. How many megabytes is one photo if you do not compress it?'],
    antwoord: 36, eenheid: ['megabyte', 'megabytes'],
    hints: [['Hoeveel pixels zijn het samen? En 24 bits is hoeveel bytes?', 'How many pixels is that in total? And 24 bits is how many bytes?'], ['4000 × 3000 = 12 miljoen pixels, elk 3 bytes.', '4000 × 3000 = 12 million pixels, each 3 bytes.']],
    uitwerking: ['4000 × 3000 = 12 miljoen pixels. 24 bits is 3 bytes, dus 12 miljoen × 3 = 36 miljoen bytes: 36 megabyte. Een foto op je telefoon is meestal maar een paar megabyte, omdat hij slim wordt ingepakt.', '4000 × 3000 = 12 million pixels. 24 bits is 3 bytes, so 12 million × 3 = 36 million bytes: 36 megabytes. A photo on your phone is usually only a few megabytes, because it is cleverly compressed.'],
  },
  'wiskunde/46-3': {
    titel: ['Gemiddeld fietsen', 'Cycling on average'],
    vraag: ['Je fietst een half uur met 20 kilometer per uur en daarna een half uur met 10 kilometer per uur tegen de wind in. Wat is je gemiddelde snelheid in kilometer per uur?', 'You cycle for half an hour at 20 kilometres per hour and then for half an hour at 10 kilometres per hour into the wind. What is your average speed in kilometres per hour?'],
    antwoord: 15, eenheid: ['kilometer per uur', 'kilometres per hour'],
    hints: [['Hoeveel kilometer fiets je in elk half uur?', 'How many kilometres do you cycle in each half hour?'], ['Samen 10 + 5 kilometer, in één uur.', 'Together 10 + 5 kilometres, in one hour.']],
    uitwerking: ['In het eerste half uur fiets je 10 kilometer, in het tweede 5 kilometer. Samen 15 kilometer in één uur: gemiddeld 15 kilometer per uur. Pas op: rijd je dezelfde afstand heen en terug, dan ben je langer met de lage snelheid bezig en is het gemiddelde lager.', 'In the first half hour you cycle 10 kilometres, in the second 5 kilometres. Together 15 kilometres in one hour: on average 15 kilometres per hour. Watch out: if you ride the same distance there and back, you spend longer at the low speed and the average is lower.'],
  },
};
