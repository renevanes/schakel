/**
 * De kernpunten van elke les: wat je na de les weet, in drie korte zinnen (Nederlands, Engels).
 * Ze staan op het Klaar-scherm onder Dit weet je nu (src/klaar.ts). Schrijf over de inhoud, niet over de les zelf.
 * tests/klaar.test.ts keurt een les zonder drie kernpunten af.
 */
import { RUIMTE_LESSEN } from '../lessen/ruimtevaart';
import { PCB_LESSEN } from '../lessen/pc-samenstellen';
import { NET_LESSEN } from '../lessen/netwerk';
import { BEV_LESSEN, VEILIG_LESSEN } from '../lessen/beveiliging';
import { APP_LESSEN } from '../lessen/apparaten';
import { AI_LESSEN, AI_TECH_LESSEN } from '../lessen/ai';
import { DIEP_LESSEN, GESCHIEDENIS_LESSEN, IDEEEN_LESSEN, PC_LESSEN, REKEN_LESSEN, SOFTWARE_LESSEN, TOEKOMST_LESSEN, VAK_LESSEN, VERHAAL_LESSEN } from '../lessen/computer';
import { kernVan } from '../lessen/les';
import { THEORIE_DELEN } from '../lessen/computer/theorie';
import { LESSEN as VERHAAL_PROGRAMMEREN } from '../lessen/maken/verhaal-programmeren';
import { LESSEN as VERHAAL_ROBOTS } from '../lessen/maken/verhaal-robots';
import { LESSEN as VERHAAL_SENSOREN } from '../lessen/maken/verhaal-sensoren';
import { LESSEN as VERHAAL_PICO } from '../lessen/maken/verhaal-pico';
import { LESSEN as VERHAAL_ESP32 } from '../lessen/maken/verhaal-esp32';
import { LESSEN as VERHAAL_SAMENSTELLEN } from '../lessen/pc-samenstellen/verhaal';
import { LESSEN as VERHAAL_NETWERK } from '../lessen/netwerk/verhaal';
import { LESSEN as VERHAAL_APPARATEN } from '../lessen/apparaten/verhaal';
import { LESSEN as VERHAAL_BEVEILIGING } from '../lessen/beveiliging/verhaal';
import { LESSEN as VERHAAL_RUIMTEVAART } from '../lessen/ruimtevaart/verhaal';
import { AI_PROGRAMMEREN, BINNEN, DATA, SOFTWARE, UITLEG } from '../lessen/maken';

export type Point = [nl: string, en: string];

export const KERNPUNTEN: Record<string, Point[]> = {
  ...kernVan(RUIMTE_LESSEN),
  ...kernVan(PCB_LESSEN),
  ...kernVan(NET_LESSEN),
  ...kernVan(VEILIG_LESSEN),
  ...kernVan(BEV_LESSEN),
  ...kernVan(APP_LESSEN),
  ...kernVan(AI_LESSEN),
  ...kernVan(AI_TECH_LESSEN),
  ...kernVan(VERHAAL_LESSEN),
  ...kernVan(PC_LESSEN),
  ...kernVan(SOFTWARE_LESSEN),
  ...kernVan(REKEN_LESSEN),
  ...kernVan(DIEP_LESSEN),
  ...kernVan(VAK_LESSEN),
  ...kernVan(GESCHIEDENIS_LESSEN),
  ...kernVan(TOEKOMST_LESSEN),
  ...kernVan(IDEEEN_LESSEN),
  ...kernVan(DATA),
  ...kernVan(UITLEG),
  ...kernVan(BINNEN),
  ...kernVan(SOFTWARE),
  ...kernVan(AI_PROGRAMMEREN),
  ...kernVan(VERHAAL_PROGRAMMEREN),
  ...kernVan(VERHAAL_ROBOTS),
  ...kernVan(VERHAAL_SENSOREN),
  ...kernVan(VERHAAL_PICO),
  ...kernVan(VERHAAL_ESP32),
  ...kernVan(VERHAAL_SAMENSTELLEN),
  ...kernVan(VERHAAL_NETWERK),
  ...kernVan(VERHAAL_APPARATEN),
  ...kernVan(VERHAAL_BEVEILIGING),
  ...kernVan(VERHAAL_RUIMTEVAART),
  ...kernVan(THEORIE_DELEN.flatMap((d) => d.modules)),
  'je-spullen': [
    ["Elk onderdeel heeft één taak: het prikbord verbindt, de stroomrem remt, het lampje licht op.", "Every part has one job: the board connects, the brake slows current, the light lights up."],
    ["Een blokje (chip) heeft pootjes met elk een eigen taak.", "A block (chip) has legs that each have their own job."],
    ["Met deze onderdelen bouw je alles, van één lampje tot een rekenmachine.", "With these parts you build everything, from a single light to a calculator."],
  ],
  'het-prikbord': [
    ["Onder het prikbord zitten metalen strips die gaatjes met elkaar verbinden.", "Under the board, metal strips connect holes to each other."],
    ["In het midden zitten steeds vijf gaatjes in een rij aan elkaar vast.", "In the middle, each row of five holes is connected."],
    ["De lange rijen langs de rand zijn voor plus en min, zodat je overal stroom kunt pakken.", "The long rows along the edge are for plus and minus, so you can get power anywhere."],
  ],
  'je-eerste-lampje': [
    ["Stroom loopt alleen als er een rondje is, van plus terug naar min.", "Current only flows when there is a loop, from plus back to minus."],
    ["Een lampje (LED) heeft een goede kant: het lange pootje gaat naar plus.", "A light (LED) has a right way round: the long leg goes to plus."],
    ["De stroomrem (weerstand) zorgt dat het lampje niet te veel stroom krijgt.", "The brake (resistor) makes sure the light does not get too much current."],
  ],
  'meten-en-fouten-zoeken': [
    ["Een meetapparaat (multimeter) laat zien hoeveel spanning er tussen twee plekken staat.", "A meter (multimeter) shows how much voltage there is between two places."],
    ["De spanning van de voeding verdeelt zich over het rondje: ongeveer 2 volt over het lampje, de rest over de stroomrem.", "The voltage of the power supply is shared along the loop: about 2 volts across the light, the rest across the brake."],
    ["Waar de spanning ophoudt, zit de fout. Doorpiepen, zonder voeding, laat zien of een draadje heel is.", "Where the voltage stops, that is where the fault is. A beep test, without power, shows whether a wire is whole."],
  ],
  'de-seinlamp': [
    ["Een knop (schakelaar) is een bruggetje dat het rondje opent of sluit.", "A button (switch) is a little bridge that opens or closes the loop."],
    ["Dicht betekent stroom en heet 1; open betekent geen stroom en heet 0.", "Closed means current and is called 1; open means no current and is called 0."],
    ["Met aan en uit kun je al berichten versturen, zoals met morse.", "With on and off you can already send messages, as with Morse code."],
  ],
  'de-onzichtbare-vinger': [
    ["Een stroomdeurtje (transistor) is een schakelaar zonder knop.", "A valve (transistor) is a switch without a button."],
    ["Een klein stroompje op de basis zet een grote stroom aan of uit.", "A small current on the base turns a big current on or off."],
    ["Zo kan de ene schakeling de volgende bedienen, zonder dat er een vinger aan te pas komt.", "That way one circuit can control the next, without a finger involved."],
  ],
  'het-nachtlampje': [
    ["Een sensor kan de plaats van je vinger innemen.", "A sensor can take the place of your finger."],
    ["De lichtsensor remt minder stroom in het licht en meer in het donker.", "The light sensor brakes less current in light and more in the dark."],
    ["In het donker gaat het stuurstroompje naar het stroomdeurtje en gaat het lampje aan.", "In the dark the control current goes to the valve and the light turns on."],
  ],
  'het-alarm': [
    ["Twee stroomdeurtjes samen beantwoorden een vraag met ja of nee.", "Two valves together answer a question with yes or no."],
    ["Stroom neemt altijd de makkelijkste weg, ook als die langs het lampje gaat.", "Current always takes the easiest path, even if that goes around the light."],
    ["Zijn deur en raam allebei dicht, dan blijft het lampje uit; gaat er één open, dan gaat het aan.", "If door and window are both closed the light stays off; if one opens, it turns on."],
  ],
  'het-geheime-slot': [
    ["Een blokje (chip) zit vol poortwachters (logische poorten).", "A block (chip) is full of gatekeepers (logic gates)."],
    ["Een EN-poort (AND) zegt alleen ja als beide ingangen ja zeggen.", "An AND gate only says yes when both inputs say yes."],
    ["De 74HC08 heeft vier EN-poorten en krijgt stroom via twee eigen pootjes.", "The 74HC08 has four AND gates and gets power through two legs of its own."],
  ],
  'de-traplamp': [
    ["Een ANDERS-poort (XOR) zegt ja als de twee ingangen verschillend zijn.", "An XOR gate says yes when the two inputs are different."],
    ["Zet je één schakelaar om, dan verandert het antwoord altijd.", "If you flip one switch, the answer always changes."],
    ["Daarom kun je een traplamp zowel boven als beneden aan- en uitzetten.", "That is why you can switch a stair light on and off both upstairs and downstairs."],
  ],
  'geheimtaal-van-lampjes': [
    ["Een computer telt met alleen aan en uit: dat heet binair.", "A computer counts with only on and off: that is called binary."],
    ["Elk lampje is twee keer zoveel waard als zijn rechterbuur: 1, 2, 4, 8, 16.", "Each light is worth twice its right-hand neighbour: 1, 2, 4, 8, 16."],
    ["Tel de waarden op van de lampjes die branden, en je hebt het getal.", "Add up the values of the lights that are on and you have the number."],
  ],
  'optellen-met-lampjes': [
    ["Optellen is twee poortwachters die samenwerken.", "Adding is two gatekeepers working together."],
    ["De ANDERS-poort (XOR) geeft het cijfer, de EN-poort (AND) geeft de één die je onthoudt.", "The XOR gate gives the digit, the AND gate gives the one you carry."],
    ["1 + 1 is in lampjestaal 10: een 0 en een 1 naar links.", "In light language 1 + 1 is 10: a 0 and a 1 moved to the left."],
  ],
  'drie-ingangen': [
    ["Een volledige opteller telt drie bits op: A, B en de één uit de vorige kolom.", "A full adder adds three bits: A, B and the carry from the previous column."],
    ["Twee enen samen schuiven één plek naar links op.", "Two ones together move one place to the left."],
    ["Met de derde ingang kun je optellers aan elkaar koppelen.", "The third input lets you link adders together."],
  ],
  'twee-kolommen': [
    ["Een één die naar links verhuist, wordt twee keer zoveel waard.", "A one that moves to the left becomes worth twice as much."],
    ["De meegenomen één (carry) reist over een draadje naar de volgende kolom.", "The carried one travels over a wire to the next column."],
    ["Zo tel je grotere getallen op, kolom voor kolom, net als op papier.", "That way you add bigger numbers, column by column, just like on paper."],
  ],
  'de-rekenmachine': [
    ["Een rekenmachine is een rij optellers die elkaar doorgeven wat ze onthouden.", "A calculator is a row of adders that pass on what they carry."],
    ["In één blokje (74HC283) zitten vier optellers naast elkaar.", "One block (74HC283) holds four adders side by side."],
    ["Met vier bits tel je twee getallen tot 15 op; de uitkomst kan tot 30 gaan.", "With four bits you add two numbers up to 15; the result can go up to 30."],
  ],
  'cijfers-op-een-schermpje': [
    ["Een cijferschermpje bestaat uit zeven streepjes die elk een eigen lampje zijn.", "A digit display is made of seven segments, each its own light."],
    ["Een vertaler (decoder) weet bij elk getal welke streepjes aan moeten.", "A translator (decoder) knows which segments must light up for each number."],
    ["Zo wordt een getal in lampjestaal een cijfer dat iedereen kan lezen.", "That way a number in light language becomes a digit anyone can read."],
  ],
  'het-lampje-dat-onthoudt': [
    ["Geheugen ontstaat als twee poortwachters naar elkaars antwoord luisteren.", "Memory appears when two gatekeepers listen to each other’s answer."],
    ["AAN zet ze in de ene stand, UIT in de andere, en daar blijven ze.", "ON puts them in one state, OFF in the other, and there they stay."],
    ["Zo’n schakeling (latch) onthoudt één bit zolang er stroom is.", "Such a circuit (latch) remembers one bit as long as there is power."],
  ],
  'de-tikker': [
    ["Een emmertje (condensator) loopt langzaam vol met stroom en weer leeg.", "A bucket (capacitor) slowly fills with current and empties again."],
    ["Door dat vol- en leeglopen knippert het lampje vanzelf.", "Because it fills and empties, the light blinks by itself."],
    ["Zo’n tikker (klok) geeft de maat aan waarin een computer werkt.", "Such a ticker (clock) sets the beat a computer works to."],
  ],
  'het-geheugenvakje': [
    ["Een geheugenvakje (flipflop) onthoudt één bit.", "A memory cell (flip-flop) remembers one bit."],
    ["Het kijkt alleen naar de ingang op het moment van het seintje (de klok).", "It only looks at the input at the moment of the signal (the clock)."],
    ["Daarna mag de ingang veranderen: het vakje houdt vast wat het zag.", "After that the input may change: the cell keeps what it saw."],
  ],
  'de-teller': [
    ["Een teller onthoudt een getal en telt bij elke tik er één bij op.", "A counter remembers a number and adds one with each tick."],
    ["Je leest het getal af uit vier lampjes: 1, 2, 4 en 8.", "You read the number from four lights: 1, 2, 4 and 8."],
    ["Een computer houdt met een teller bij welke programmastap aan de beurt is.", "A computer uses a counter to keep track of which program step is next."],
  ],
  'het-getal-dat-blijft-staan': [
    ["Vier geheugenvakjes naast elkaar bewaren één heel getal.", "Four memory cells side by side store a whole number."],
    ["Ze krijgen hetzelfde seintje en kijken dus tegelijk.", "They get the same signal, so they look at the same time."],
    ["Zo’n rij vakjes heet een register.", "Such a row of cells is called a register."],
  ],
  'plus-en-min': [
    ["Aftrekken is optellen met een trucje.", "Subtracting is adding with a trick."],
    ["Keer alle bits van B om en tel er 1 bij: dan trekt de opteller af.", "Flip all the bits of B and add 1: then the adder subtracts."],
    ["ANDERS-poorten (XOR) kunnen B omkeren als de knop Aftrekken aan staat.", "XOR gates can flip B when the Subtract switch is on."],
  ],
  'de-computer-op-je-scherm': [
    ["Een computer bestaat uit een tikker, een teller, een geheugen, een rekenblok en een register.", "A computer consists of a ticker, a counter, a memory, an arithmetic block and a register."],
    ["Een programma is een lijst opdrachten in het geheugen.", "A program is a list of instructions in memory."],
    ["Verander je het programma, dan doet dezelfde computer iets anders.", "Change the program and the same computer does something else."],
  ],
  'eerste-programma': [
    ["De teller kiest bij elke stap één draadje, en dat draadje kiest de handeling.", "At each step the counter picks one wire, and that wire picks the action."],
    ["Het werkgetal blijft in een register staan tot de volgende opdracht het verandert.", "The working number stays in a register until the next instruction changes it."],
    ["De antwoordlampjes nemen het werkgetal pas over bij de opdracht Toon.", "The answer lights only take the working number at the Show instruction."],
  ],
  'rekenen-tot-255': [
    ["Twee optellers achter elkaar rekenen met acht bits: getallen tot 255.", "Two adders in a row calculate with eight bits: numbers up to 255."],
    ["Wat niet in de eerste past, reist over één draadje naar de tweede.", "What does not fit in the first travels over one wire to the second."],
    ["Hetzelfde rekenhart kan optellen en aftrekken.", "The same arithmetic heart can add and subtract."],
  ],
  'de-telmachine': [
    ["Een rekenmachine onthoudt een tussenantwoord in een geheugen: de accumulator.", "A calculator keeps an intermediate answer in a memory: the accumulator."],
    ["Bij elke druk op = neemt de accumulator de nieuwe uitkomst over.", "With each press of = the accumulator takes the new result."],
    ["Zo kun je steeds een getal erbij optellen of eraf halen.", "That way you can keep adding or subtracting a number."],
  ],
  'keer-met-de-tikker': [
    ["Keer is vaak optellen: 3 × 5 is 5 + 5 + 5.", "Multiplying is adding many times: 3 × 5 is 5 + 5 + 5."],
    ["Een teller houdt bij hoe vaak er nog opgeteld moet worden.", "A counter keeps track of how many more additions are needed."],
    ["Een computer werkt in kleine stapjes, in de maat van de klok.", "A computer works in small steps, to the beat of the clock."],
  ],
  'delen-met-rest': [
    ["Delen is vaak aftrekken: hoe vaak past B in het getal?", "Dividing is subtracting many times: how often does B fit into the number?"],
    ["De teller telt hoe vaak het lukt: dat is het antwoord.", "The counter counts how often it works: that is the answer."],
    ["Wat overblijft in het geheugen is de rest.", "What is left in memory is the remainder."],
  ],
  'drie-cijfers-op-een-rij': [
    ["Van lampjestaal (binair) naar gewone cijfers gaat door te tellen.", "Going from light language (binary) to ordinary digits is done by counting."],
    ["Tientellers tellen op terwijl een kopie van het getal aftelt.", "Decimal counters count up while a copy of the number counts down."],
    ["Een vasthouder laat het oude antwoord staan tot het nieuwe klaar is, zodat niets flikkert.", "A holder keeps the old answer until the new one is ready, so nothing flickers."],
  ],
  'de-rekenmachine-van-255': [
    ["Een knop zet een paar bits in een geheugenvakje: dat is de opdracht.", "A button puts a few bits in a memory cell: that is the instruction."],
    ["De besturing kijkt naar die bits en kiest optellen, aftrekken, keer of delen.", "The control looks at those bits and chooses add, subtract, multiply or divide."],
    ["Een rekenmachine is gemaakt van blokjes die je allemaal al kent.", "A calculator is made of blocks you already know."],
  ],
  'de-geheugenchip': [
    ["Een geheugen is een kast met genummerde laatjes; het nummer heet het adres.", "A memory is a cabinet of numbered drawers; the number is called the address."],
    ["De bus is een rij gedeelde draadjes waarover getallen reizen.", "The bus is a row of shared wires that numbers travel over."],
    ["Er mag altijd maar één blokje tegelijk op de bus praten.", "Only one block at a time may talk on the bus."],
  ],
  'de-programmateller': [
    ["De programmateller wijst de plek in het geheugen aan waar de volgende opdracht staat.", "The program counter points to the place in memory where the next instruction is."],
    ["Bij elke tik telt hij één verder, zo leest de computer zijn programma plek voor plek.", "With each tick it counts one further, so the computer reads its program place by place."],
    ["Een kiezer (multiplexer) kiest welke van twee ingangen wordt doorgegeven.", "A selector (multiplexer) chooses which of two inputs is passed on."],
  ],
  'halen-en-doen': [
    ["Een computer doet steeds twee dingen om en om: opdracht halen en opdracht doen.", "A computer keeps doing two things in turn: fetch an instruction and execute it."],
    ["Dat heet de opdrachtcyclus.", "That is called the instruction cycle."],
    ["De opgehaalde opdracht staat in een eigen register, zodat hij blijft staan terwijl hij wordt uitgevoerd.", "The fetched instruction sits in its own register, so it stays put while it runs."],
  ],
  'de-vertaler': [
    ["Een opdracht is een getal: de ene helft zegt wat er moet gebeuren, de andere helft waar.", "An instruction is a number: one half says what to do, the other half where."],
    ["De vertaler (decoder) maakt van het opdrachtnummer één stuurdraadje.", "The translator (decoder) turns the instruction number into one control wire."],
    ["Met Laad en Toon kan de computer een getal uit het geheugen halen en laten zien.", "With Load and Show the computer can fetch a number from memory and show it."],
  ],
  'rekenen-uit-het-geheugen': [
    ["Het rekenhart (ALU) rekent met het werkgetal en een getal uit het geheugen.", "The arithmetic heart (ALU) calculates with the working number and a number from memory."],
    ["De uitkomst gaat terug in het werkgetal.", "The result goes back into the working number."],
    ["Bij Plus en Min laat de kiezer de som door; bij andere opdrachten niet.", "With Plus and Minus the selector passes the sum on; with other instructions it does not."],
  ],
  'springen-bewaren-en-stoppen': [
    ["Bewaar zet het werkgetal terug in het geheugen.", "Store puts the working number back into memory."],
    ["Spring zet de programmateller op een nieuwe plek, zodat het programma kan herhalen.", "Jump sets the program counter to a new place, so the program can repeat."],
    ["Een vlaggetje zegt of de laatste som over de rand ging, zodat de computer kan beslissen.", "A flag says whether the last sum went over the edge, so the computer can decide."],
  ],
  'jouw-programma': [
    ["Met een paar simpele opdrachten kan een computer alles, als je ze slim achter elkaar zet.", "With a few simple instructions a computer can do anything, if you put them in a clever order."],
    ["Een lus herhaalt stappen; zo maak je keer uit optellen.", "A loop repeats steps; that is how you make multiplication from addition."],
    ["Zo werkt alle software: kleine opdrachten, heel vaak achter elkaar.", "All software works like this: small instructions, many times in a row."],
  ],
  'geheugen-dat-blijft': [
    ["Werkgeheugen (RAM) vergeet alles zonder stroom.", "Working memory (RAM) forgets everything without power."],
    ["Een EEPROM sluit elke bit op als lading achter een isolerend laagje, en houdt hem vast zonder stroom.", "An EEPROM locks each bit away as charge behind an insulating layer, and keeps it without power."],
    ["De SSD in een laptop werkt met hetzelfde idee.", "The SSD in a laptop works on the same idea."],
  ],
  'het-toetsenbord': [
    ["Elke toets wordt een getal.", "Every key becomes a number."],
    ["Toetsenchips maken van de ingedrukte toets een nummer van vier bits en melden dat er een toets is.", "Keyboard chips turn the pressed key into a four-bit number and signal that a key was pressed."],
    ["Twee toetsen na elkaar vullen één getal van acht bits: eerst de opdracht, dan de plek.", "Two keys in a row fill one eight-bit number: first the instruction, then the place."],
  ],
  'het-lettervenster': [
    ["Voor een computer is een letter een getal: H is 72.", "To a computer a letter is a number: H is 72."],
    ["Een scherm heeft een eigen chipje dat bij elk getal de letter tekent.", "A display has its own little chip that draws the letter for each number."],
    ["Met commando’s zet je het scherm aan, maak je het leeg of ga je naar de volgende regel.", "With commands you switch the display on, clear it or move to the next line."],
  ],
  'spring-als-nul': [
    ["De nul-vlag zegt of het werkgetal 0 is.", "The zero flag says whether the working number is 0."],
    ["OF-poorten (OR) kijken samen naar alle bits: staat er nergens een 1, dan is het getal 0.", "OR gates look at all bits together: if there is no 1 anywhere, the number is 0."],
    ["Met Spring als nul stopt een lus precies op tijd.", "With Jump if zero a loop stops exactly on time."],
  ],
  'het-lekkende-emmertje': [
    ["Een emmertje (condensator) bewaart een 1 als lading.", "A bucket (capacitor) stores a 1 as charge."],
    ["Via een stroomrem lekt die lading langzaam weg, en dan wordt de 1 een 0.", "Through a brake that charge slowly leaks away, and then the 1 becomes a 0."],
    ["Daarom leest werkgeheugen elk bit vaak uit en vult het de volle emmertjes bij: verversen.", "That is why working memory reads each bit often and tops up the full buckets: refreshing."],
  ],
  'de-omkeerder': [
    ["Een omkeerder doet het omgekeerde van zijn ingang: NIET (NOT).", "An inverter does the opposite of its input: NOT."],
    ["Druk je, dan gaat het stroomdeurtje open en neemt de stroom de makkelijke weg langs het lampje.", "When you press, the valve opens and current takes the easy path around the light."],
    ["Met één stroomdeurtje maak je zo een lampje dat uitgaat als je drukt.", "With one valve you make a light that goes off when you press."],
  ],
  'het-rustlampje': [
    ["Stroomdeurtjes naast elkaar geven de stroom meer wegen.", "Valves side by side give the current more paths."],
    ["Eén open deurtje is dan genoeg om het lampje uit te zetten.", "One open valve is then enough to switch the light off."],
    ["Dat is een NOF-poort (NOR): alleen ja als niemand drukt.", "That is a NOR gate: yes only when nobody presses."],
  ],
  'het-slot-zonder-chip': [
    ["Stroomdeurtjes achter elkaar maken een NEN-poort (NAND): nee als beide knoppen zijn ingedrukt.", "Valves in a row make a NAND gate: no when both buttons are pressed."],
    ["Een omkeerder erachter maakt van NEN een EN-poort (AND).", "An inverter after it turns NAND into an AND gate."],
    ["Dit is precies wat er in een 74HC08 zit, alleen veel kleiner.", "This is exactly what is inside a 74HC08, only much smaller."],
  ],
  'de-bel-voor-en-achter': [
    ["Twee stroomdeurtjes naast elkaar maken een NOF-poort (NOR).", "Two valves side by side make a NOR gate."],
    ["Een omkeerder erachter maakt er een OF-poort (OR) van: ja als één of allebei drukken.", "An inverter after it makes an OR gate: yes when one or both press."],
    ["Zo zit een OF-poort in de 74HC32 van binnen in elkaar.", "That is how an OR gate inside the 74HC32 is put together."],
  ],
  'de-traplamp-zonder-chip': [
    ["ANDERS (XOR) betekent: uit als beide gelijk staan, aan als ze verschillen.", "XOR means: off when both are the same, on when they differ."],
    ["Voor allebei uit en allebei aan bouw je elk een eigen weg langs het lampje.", "For both off and both on you build a separate path around the light."],
    ["Vijf stroomdeurtjes samen maken zo een ANDERS-poort, zoals in de 74HC86.", "Together five valves make an XOR gate this way, as in the 74HC86."],
  ],
  'de-traplamp-uit-vier-nen-poorten': [
    ["Met alleen NEN-poorten (NAND) kun je elke andere poort maken.", "With only NAND gates you can make any other gate."],
    ["Vier NEN-poorten samen vormen een ANDERS-poort (XOR).", "Four NAND gates together form an XOR gate."],
    ["Daarom kun je met één soort poort een hele computer bouwen.", "That is why you can build a whole computer with one kind of gate."],
  ],
  'optellen-zonder-chip': [
    ["Een halve opteller (half adder) is een ANDERS-poort (XOR) en een EN-poort (AND) naast elkaar.", "A half adder is an XOR gate and an AND gate side by side."],
    ["Beide poorten kun je uit stroomdeurtjes maken: samen acht.", "You can make both gates from valves: eight in total."],
    ["Zo zie je dat rekenen in een chip niets anders is dan stroomdeurtjes.", "That shows calculating in a chip is nothing more than valves."],
  ],
  'onthouden-zonder-chip': [
    ["Twee omkeerders die elkaar sturen onthouden één bit.", "Two inverters that control each other remember one bit."],
    ["Staat de ene open, dan blijft de andere dicht, en andersom.", "If one is open the other stays closed, and the other way round."],
    ["Dat kringetje is het hart van elk geheugen.", "That little loop is the heart of every memory."],
  ],
  'het-geheugenvakje-zonder-chip': [
    ["Een geheugenvakje is drie kringetjes van NEN-poorten (NAND).", "A memory cell is three little loops of NAND gates."],
    ["Twee kringetjes letten op de klok en laten alleen op het seintje iets door.", "Two loops watch the clock and only let something through on the signal."],
    ["Het derde kringetje houdt het bit vast, zoals in de 74HC74.", "The third loop holds the bit, as in the 74HC74."],
  ],
  'een-geheugen-met-twee-plekken': [
    ["Een geheugen is een rij plekken, en elke plek heeft een nummer: het adres.", "A memory is a row of places, and each place has a number: the address."],
    ["Het adres kiest welke plek je leest, en bij schrijven welke plek het nieuwe bit krijgt.", "The address chooses which place you read, and when writing which place gets the new bit."],
    ["Een echte geheugenchip werkt precies zo, alleen met veel meer plekken van acht bits.", "A real memory chip works exactly like this, only with many more eight-bit places."],
  ],
  'de-teller-zonder-chip': [
    ["Een teller is een rij geheugenvakjes die op dezelfde tik letten.", "A counter is a row of memory cells that watch the same tick."],
    ["Het eerste vakje klapt bij elke tik om.", "The first cell flips at every tick."],
    ["Een volgend vakje klapt alleen om als alle vakjes ervoor op 1 staan; daar zorgen EN-poorten (AND) voor.", "A later cell only flips when all cells before it are 1; AND gates take care of that."],
  ],
  'op-en-af-tellen-zonder-chip': [
    ["Omlaag tellen is omhoog tellen met de vakjes omgedraaid.", "Counting down is counting up with the cells flipped."],
    ["Een ANDERS-poort (XOR) met de richting doet dat omdraaien.", "An XOR gate with the direction does that flipping."],
    ["Zo kan één teller met één draadje omhoog of omlaag tellen, zoals de 74HC193.", "That way one counter can count up or down with one wire, like the 74HC193."],
  ],
  'de-stappenteller-zonder-chip': [
    ["Geheugenvakjes in een kring lopen langs vaste standen.", "Memory cells in a ring move through fixed states."],
    ["Elke EN-poort (AND) herkent één stand en laat zijn lampje branden.", "Each AND gate recognises one state and lights its light."],
    ["Zo wijst een stappenteller bij elke tik de volgende stap aan, zoals de 74HC4017.", "That way a step counter points to the next step at each tick, like the 74HC4017."],
  ],
  'de-kiezer-zonder-chip': [
    ["Een kiezer (multiplexer) heeft twee wegen die om de beurt open zijn.", "A selector (multiplexer) has two paths that are open in turn."],
    ["Het draadje Kies bepaalt of A of B wordt doorgegeven.", "The Select wire decides whether A or B is passed on."],
    ["Vier kiezers naast elkaar kiezen tussen twee getallen van vier bits, zoals de 74HC157.", "Four selectors side by side choose between two four-bit numbers, like the 74HC157."],
  ],
  'de-vertaler-zonder-chip': [
    ["Een vertaler (decoder) maakt van een getal één draadje per getal.", "A translator (decoder) turns a number into one wire per number."],
    ["Voor elk getal kijkt één EN-poort (AND) naar precies die combinatie van draadjes.", "For each number one AND gate looks at exactly that combination of wires."],
    ["De 74HC138 doet dit voor acht uitgangen, en daar wordt de gekozen uitgang 0.", "The 74HC138 does this for eight outputs, and there the chosen output becomes 0."],
  ],
  'de-toetsenchip-zonder-chip': [
    ["Een toetsenvertaler geeft voorrang aan de hoogste ingedrukte toets.", "A key encoder gives priority to the highest key pressed."],
    ["OF-poorten (OR) maken daarna het nummer van die toets.", "OR gates then make the number of that key."],
    ["Zo worden drie toetsen één getal van twee bits, zoals in de 74HC148.", "That way three keys become one two-bit number, as in the 74HC148."],
  ],
  'het-cijferblokje-zonder-chip': [
    ["Voor elk streepje van een cijfer zoek je uit bij welke cijfers het brandt.", "For each segment of a digit you work out for which digits it lights up."],
    ["Daarvoor maak je een poortje: soms een draadje, soms een omkeerder, soms een OF-poort (OR).", "You make a little gate for that: sometimes a wire, sometimes an inverter, sometimes an OR gate."],
    ["De 74HC4511 doet hetzelfde voor alle zeven streepjes, met meer poorten.", "The 74HC4511 does the same for all seven segments, with more gates."],
  ],
  'het-poortje-zonder-chip': [
    ["Op een bus praten veel onderdelen over hetzelfde draadje, maar om de beurt.", "On a bus many parts talk over the same wire, but in turn."],
    ["Een poortje dat dicht staat laat het draadje helemaal los.", "A gate that is closed lets go of the wire completely."],
    ["Zo voorkom je dat twee zenders tegelijk praten, zoals de 74HC245 doet.", "That stops two senders talking at once, as the 74HC245 does."],
  ],
  'de-volle-opteller-zonder-chip': [
    ["Een volle opteller (full adder) telt drie bits op: A, B en de 1 die van rechts binnenkomt.", "A full adder adds three bits: A, B and the 1 coming in from the right."],
    ["Hij bestaat uit twee halve optellers en een OF-poort (OR).", "It consists of two half adders and an OR gate."],
    ["Vier op een rij tellen tot 15, zoals in de 74HC283.", "Four in a row count to 15, as in the 74HC283."],
  ],
  'de-tikker-zonder-555': [
    ["Een klok is iets dat zichzelf steeds omzet.", "A clock is something that keeps switching itself over."],
    ["Een emmertje (condensator) en een stroomrem bepalen het tempo.", "A bucket (capacitor) and a brake set the pace."],
    ["Een omkeerder met drempel klapt pas om bij een duidelijke spanning, zodat hij niet twijfelt.", "An inverter with a threshold only flips at a clear voltage, so it does not hesitate."],
  ],
  'hallo-bordje': [
    ["Een programma is een rijtje opdrachten.", "A program is a list of instructions."],
    ["Bij start voert het bordje die opdrachten één keer uit.", "On start the board carries out those instructions once."],
    ["Op het scherm van lichtjes teken je een plaatje, zoals een hart.", "On the screen of lights you draw a picture, such as a heart."],
  ],
  'kloppend-hart': [
    ["Steeds herhaalt een rijtje opdrachten zonder te stoppen.", "Forever repeats a list of instructions without stopping."],
    ["Met Wacht bepaal je het tempo.", "With Wait you set the pace."],
    ["Zonder wachten gaat alles zo snel dat je het niet ziet.", "Without waiting everything goes so fast that you cannot see it."],
  ],
  'je-naam': [
    ["Tekst is voor een computer een rij letters na elkaar.", "To a computer text is a row of letters one after another."],
    ["Het bordje tekent elke letter met lichtjes.", "The board draws each letter with lights."],
    ["Past de tekst niet op het scherm, dan schuift hij voorbij.", "If the text does not fit on the screen, it scrolls past."],
  ],
  'blij-of-boos': [
    ["Een gebeurtenis is iets dat buiten het programma gebeurt, zoals een druk op een knop.", "An event is something that happens outside the program, such as a button press."],
    ["Je kiest zelf wat het programma dan doet.", "You choose what the program does then."],
    ["Elke knop kan zijn eigen gebeurtenis hebben.", "Each button can have its own event."],
  ],
  'dobbelsteen': [
    ["Een computer kan een willekeurig getal kiezen.", "A computer can pick a random number."],
    ["Je geeft aan tussen welke getallen hij mag kiezen, zoals 1 tot en met 6.", "You set between which numbers it may choose, such as 1 to 6."],
    ["Schudden is ook een gebeurtenis, net als een knop.", "Shaking is also an event, just like a button."],
  ],
  'teller': [
    ["Een variabele is een vakje in het geheugen met een naam.", "A variable is a box in memory with a name."],
    ["Je kunt er een getal in zetten en het verhogen.", "You can put a number in it and increase it."],
    ["Het programma onthoudt de waarde, zodat je kunt tellen.", "The program remembers the value, so you can count."],
  ],
  'aftellen': [
    ["Herhaal voert een rijtje een vast aantal keer uit.", "Repeat runs a list of instructions a fixed number of times."],
    ["Met een variabele weet je bij welke ronde je bent.", "With a variable you know which round you are on."],
    ["Na de lus gaat het programma verder met de volgende opdracht.", "After the loop the program carries on with the next instruction."],
  ],
  'thermometer': [
    ["Een sensor meet iets uit de echte wereld.", "A sensor measures something from the real world."],
    ["Hij geeft dat als een getal aan je programma.", "It gives that to your program as a number."],
    ["Je programma kan dat getal laten zien of er iets mee beslissen.", "Your program can show that number or make a decision with it."],
  ],
  'nachtlicht-code': [
    ["Met Als kiest het programma zelf wat het doet, afhankelijk van een meting.", "With If the program chooses for itself what to do, depending on a measurement."],
    ["De lichtsensor geeft een getal: hoe lager, hoe donkerder.", "The light sensor gives a number: the lower, the darker."],
    ["Een grens bepaalt waar het programma omslaat van aan naar uit.", "A limit decides where the program switches from on to off."],
  ],
  'steen-papier-schaar': [
    ["Een willekeurig getal kan een keuze worden: 1 is steen, 2 is papier, 3 is schaar.", "A random number can become a choice: 1 is rock, 2 is paper, 3 is scissors."],
    ["Met Als vergelijk je het getal en toon je het juiste plaatje.", "With If you compare the number and show the right picture."],
    ["Omdat de computer niet voorspelbaar kiest, is het spel eerlijk.", "Because the computer does not choose predictably, the game is fair."],
  ],
  'rij-naar-de-vlag': [
    ["Afstand is snelheid keer tijd.", "Distance is speed times time."],
    ["Hoe sneller of hoe langer de motoren draaien, hoe verder de auto rijdt.", "The faster or longer the motors turn, the further the car drives."],
    ["Na het rijden moet je de motoren zelf weer stoppen.", "After driving you have to stop the motors yourself."],
  ],
  'rij-een-vierkant': [
    ["Linkerwiel vooruit en rechterwiel achteruit laat de auto op zijn plek draaien.", "Left wheel forward and right wheel backward make the car turn on the spot."],
    ["Hoe lang je draait, bepaalt hoe groot de hoek wordt.", "How long you turn decides how big the angle is."],
    ["Een vierkant is vier keer hetzelfde stuk: rechtdoor en een kwartslag draaien.", "A square is the same piece four times: straight ahead and a quarter turn."],
  ],
  'stop-voor-de-muur': [
    ["Een robot die meet, kan zich aanpassen.", "A robot that measures can adapt."],
    ["De afstandssensor ziet hoe ver de muur is, dus de robot hoeft dat niet vooraf te weten.", "The distance sensor sees how far the wall is, so the robot does not need to know it in advance."],
    ["Het programma meet steeds opnieuw en stopt zodra de muur dichtbij genoeg is.", "The program keeps measuring and stops as soon as the wall is close enough."],
  ],
  'vaker-meten': [
    ["Een sensor zit er soms naast: een echo die niet terugkomt, lijkt een lege gang.", "A sensor is sometimes wrong: an echo that does not come back looks like an empty corridor."],
    ["Geloof een gevaarlijke meting meteen, en een veilige pas als hij een paar keer terugkomt.", "Believe a dangerous reading straight away, and a safe one only when it comes back a few times."],
    ["Een teller onthoudt hoe vaak de weg al vrij leek; dat kost een fractie van een seconde.", "A counter remembers how often the way already looked clear; that costs a fraction of a second."],
  ],
  'soepel-bijsturen': [
    ["Hoe verder de auto naast de lijn zit, hoe harder hij moet sturen.", "The further the car is off the line, the harder it must steer."],
    ["Een beetje ernaast: één wiel iets langzamer. Helemaal kwijt: draaien op de plaats.", "A little off: one wheel a bit slower. Completely lost: turn on the spot."],
    ["Een variabele onthoudt aan welke kant de lijn het laatst was, zodat de auto weet waar hij moet zoeken.", "A variable remembers on which side the line was last, so the car knows where to look."],
  ],
  'volg-de-lijn': [
    ["Twee lijnsensoren zien of de auto links of rechts van de lijn afdwaalt.", "Two line sensors see whether the car drifts left or right of the line."],
    ["Dwaalt hij af, dan stuurt hij de andere kant op bij.", "If it drifts, it steers back the other way."],
    ["Door steeds te meten en bij te sturen volgt hij ook bochten.", "By measuring and steering all the time it follows bends too."],
  ],
  'uit-het-doolhof': [
    ["Met een paar eenvoudige regels vindt een robot zelf een weg.", "With a few simple rules a robot finds a way by itself."],
    ["Een bekende regel: houd steeds een muur aan dezelfde kant.", "A well-known rule: always keep a wall on the same side."],
    ["Niemand hoeft de weg vooraf uit te stippelen.", "Nobody has to plan the route in advance."],
  ],
  'bezorgrobot': [
    ["Een robot doet vaak meerdere dingen tegelijk: lijn volgen, afstand meten, iets laten zien.", "A robot often does several things at once: follow a line, measure distance, show something."],
    ["De belangrijkste regel, niet botsen, komt eerst.", "The most important rule, do not crash, comes first."],
    ["De volgorde van je regels bepaalt wat er gebeurt als ze tegen elkaar in gaan.", "The order of your rules decides what happens when they conflict."],
  ],
  'vochtmeter': [
    ["Een sensor op een aansluiting geeft een getal.", "A sensor on a pin gives a number."],
    ["Het bordje kan dat getal lezen en ermee rekenen.", "The board can read that number and calculate with it."],
    ["Natte grond geleidt beter dan droge, en dat zie je aan het getal.", "Wet soil conducts better than dry soil, and you see that in the number."],
  ],
  'hoogste-temperatuur': [
    ["Een variabele kan het hoogste getal tot nu toe onthouden.", "A variable can remember the highest number so far."],
    ["Elke nieuwe meting vergelijk je met dat getal.", "You compare each new measurement with that number."],
    ["Is de meting hoger, dan wordt zij het nieuwe hoogste getal.", "If the measurement is higher, it becomes the new highest number."],
  ],
  'temperatuurlogger': [
    ["Loggen is metingen bewaren door de tijd heen, zodat je achteraf ziet hoe het ging.", "Logging is keeping measurements over time, so that afterwards you see how it went."],
    ["Met de som en het aantal reken je het gemiddelde uit, zonder elke meting te bewaren.", "With the sum and the count you work out the average, without keeping every measurement."],
    ["Het gemiddelde ligt altijd tussen de laagste en de hoogste meting.", "The average always lies between the lowest and the highest measurement."],
  ],
  'vochtgrafiek': [
    ["Ruis is toevallig gewiebel: een sensor geeft nooit twee keer precies hetzelfde getal.", "Noise is random wobbling: a sensor never gives exactly the same number twice."],
    ["Het gemiddelde van een paar metingen vlak na elkaar wiebelt minder dan één meting.", "The average of a few readings right after each other wobbles less than one reading."],
    ["Hoe meer metingen je middelt, hoe rustiger de lijn, maar hoe later je een echte verandering ziet.", "The more readings you average, the calmer the line, but the later you see a real change."],
  ],
  'ventilator': [
    ["Een aansluiting kan ook iets aanzetten: aan is ongeveer 3 volt, uit is 0 volt.", "A pin can also switch something on: on is about 3 volts, off is 0 volts."],
    ["Met een grens laat je het programma beslissen wanneer de ventilator draait.", "With a limit you let the program decide when the fan runs."],
    ["Meten en schakelen samen maken een apparaat dat zichzelf regelt.", "Measuring and switching together make a device that controls itself."],
  ],
  'slagboom': [
    ["Een servo is een motortje dat naar een precieze hoek draait.", "A servo is a small motor that turns to an exact angle."],
    ["Met één opdracht zet je hem op bijvoorbeeld 0 of 90 graden.", "With one instruction you set it to, for example, 0 or 90 degrees."],
    ["Knoppen kunnen zo een slagboom openen en sluiten.", "Buttons can open and close a barrier this way."],
  ],
  'plantenwachter': [
    ["Meten en schakelen samen geven een regelkring.", "Measuring and switching together make a control loop."],
    ["Is de grond droog, dan pompt het bordje water tot de grond weer nat is.", "If the soil is dry, the board pumps water until the soil is wet again."],
    ["Zo houdt een apparaat zelf iets op peil, zonder dat jij oplet.", "That way a device keeps something at the right level by itself, without you watching."],
  ],
  'deuralarm': [
    ["Een schakelaar op een meetaansluiting geeft maar twee getallen: 0 of 1023.", "A switch on a measuring pin gives only two numbers: 0 or 1023."],
    ["Gaat de deur open, dan verandert het getal en kan het programma alarm slaan.", "When the door opens, the number changes and the program can raise the alarm."],
    ["Een zoemer en een plaatje laten zien dat er iets gebeurt.", "A buzzer and a picture show that something is happening."],
  ],
  'codeslot': [
    ["Een variabele telt wat je intikt.", "A variable counts what you type in."],
    ["Bij de laatste knop vergelijk je dat met de geheime code.", "At the last button you compare that with the secret code."],
    ["Klopt het niet, dan begin je weer bij nul.", "If it does not match, you start again from zero."],
  ],
  'hallo-pico': [
    ["Een programma is een rijtje opdrachten.", "A program is a list of instructions."],
    ["Steeds herhaalt het rijtje, zo lang de Pico stroom heeft.", "Forever repeats the list for as long as the Pico has power."],
    ["Aan, wachten, uit, wachten laat een lampje knipperen.", "On, wait, off, wait makes a light blink."],
  ],
  'lampje-op-het-prikbord': [
    ["Elk pootje van de Pico heeft een nummer, zoals GP15.", "Every pin of the Pico has a number, such as GP15."],
    ["In je programma zeg je welk pootje aan of uit moet.", "In your program you say which pin must be on or off."],
    ["Een lampje op een pootje heeft ook een stroomrem nodig.", "A light on a pin also needs a brake."],
  ],
  'stoplicht-pico': [
    ["Een stoplicht is een vaste volgorde van stappen.", "A traffic light is a fixed order of steps."],
    ["Elke stap heeft zijn eigen tijd.", "Each step has its own time."],
    ["Na de laatste stap begint de volgorde weer opnieuw.", "After the last step the order starts again."],
  ],
  'knop-en-lampje': [
    ["Een ingang leest of er spanning op een pootje staat: 1 of 0.", "An input reads whether there is voltage on a pin: 1 or 0."],
    ["Met Als … anders kies je wat er gebeurt.", "With If … else you choose what happens."],
    ["Het programma kijkt steeds opnieuw, zodat het lampje meteen volgt.", "The program keeps checking, so the light follows straight away."],
  ],
  'teller-in-de-shell': [
    ["Een variabele onthoudt een getal.", "A variable remembers a number."],
    ["Een druk telt één keer, niet zolang je drukt.", "A press counts once, not for as long as you press."],
    ["In de shell zie je de teller veranderen.", "In the shell you see the counter change."],
  ],
  'lichtmeter-pico': [
    ["Sommige pootjes meten een spanning in plaats van alleen 0 of 1.", "Some pins measure a voltage instead of only 0 or 1."],
    ["Meer licht geeft hier een hoger getal.", "Here more light gives a higher number."],
    ["Door het getal steeds te schrijven, zie je de meting veranderen.", "By writing the number again and again, you see the measurement change."],
  ],
  'nachtlampje-pico': [
    ["Een programma kan meten en beslissen.", "A program can measure and decide."],
    ["Het getal waar het omslaat kies je zelf.", "You choose the number where it switches yourself."],
    ["Zet je die grens in een variabele, dan pas je hem makkelijk aan.", "If you put that limit in a variable, you can easily change it."],
  ],
  'schakelaar-esp32': [
    ["Een variabele onthoudt of het lampje aan of uit is.", "A variable remembers whether the light is on or off."],
    ["1 min de oude waarde maakt van 0 een 1 en van 1 een 0.", "1 minus the old value turns 0 into 1 and 1 into 0."],
    ["Zo werkt één knop als aan-uitschakelaar.", "That way one button works as an on-off switch."],
  ],
  'bericht-esp32': [
    ["Twee ESP32’s kunnen rechtstreeks berichten sturen via radio, zonder router (ESP-NOW).", "Two ESP32s can send messages to each other directly by radio, without a router (ESP-NOW)."],
    ["Beide bordjes draaien hetzelfde programma: elk kan zenden en ontvangen.", "Both boards run the same program: each can send and receive."],
    ["Wat binnenkomt staat in een variabele, en die zet je daarna weer op 0.", "What arrives is in a variable, and you then set it back to 0."],
  ],
  'zuinig-meten-esp32': [
    ["Wakker gebruikt de ESP32 veel meer stroom dan in diepe slaap.", "Awake, the ESP32 uses much more current than in deep sleep."],
    ["Kort meten en lang slapen maakt het gemiddelde klein, zodat een batterij veel langer meegaat.", "Measuring briefly and sleeping long makes the average small, so a battery lasts much longer."],
    ["Na diepe slaap begint het programma opnieuw: variabelen zijn dan vergeten.", "After deep sleep the program starts again: variables are forgotten by then."],
  ],
  'lamp-via-telefoon': [
    ["Een webpagina is tekst die een computer op verzoek terugstuurt.", "A web page is text that a computer sends back on request."],
    ["Een knop op de pagina is een verzoek naar een ander adres, zoals /a.", "A button on the page is a request to another address, such as /a."],
    ["Het bordje kijkt welk adres wordt gevraagd en zet het lampje aan of uit.", "The board looks at which address is requested and switches the light on or off."],
  ],
  'meting-op-telefoon': [
    ["Meten en laten zien zijn twee aparte dingen.", "Measuring and showing are two separate things."],
    ["Het programma meet steeds en bewaart de laatste meting.", "The program keeps measuring and stores the latest measurement."],
    ["De webpagina laat de bewaarde meting zien, zodat je hem overal in huis ziet.", "The web page shows the stored measurement, so you can see it anywhere in the house."],
  ],
  'slim-nachtlampje': [
    ["Een slim apparaat heeft een stand, zoals Automatisch of Altijd uit.", "A smart device has a mode, such as Automatic or Always off."],
    ["Per stand gelden andere regels.", "Each mode has different rules."],
    ["Je telefoon kiest de stand, het bordje voert de regels uit.", "Your phone chooses the mode, the board carries out the rules."],
  ],
  'het-neuron': [
    ["Een neuron telt zijn ingangen en zegt ja vanaf een drempel.", "A neuron counts its inputs and says yes from a threshold."],
    ["Met poorten kun je dat nabouwen: hier zegt het ja als minstens twee van de drie ingangen aan staan.", "You can rebuild that with gates: here it says yes when at least two of the three inputs are on."],
    ["Een echt neuron in een AI leert zijn gewichten zelf.", "A real neuron in an AI learns its weights by itself."],
  ],
  'de-toonzoemer': [
    ["Een tikker die honderden keren per seconde aan en uit gaat, hoor je als een toon.", "A ticker that switches on and off hundreds of times per second, you hear as a tone."],
    ["Een kleiner emmertje of een kleinere stroomrem laat de tikker sneller tikken.", "A smaller bucket or a smaller brake makes the ticker tick faster."],
    ["Sneller trillen klinkt hoger: de toonhoogte is hoe vaak per seconde iets trilt.", "Vibrating faster sounds higher: the pitch is how many times per second something vibrates."],
  ],
  'het-neuron-met-stroomremmen': [
    ["Een stroomrem kan een gewicht zijn: een kleine stroomrem laat meer stroom door en telt zwaarder.", "A brake can be a weight: a small brake lets more current through and counts more heavily."],
    ["De stromen van alle ingangen komen samen tot één spanning: de som.", "The currents of all inputs come together into one voltage: the sum."],
    ["Een vergelijker zegt ja als die som boven de drempel van de draaiknop komt.", "A comparator says yes when that sum goes above the threshold set by the knob."],
  ],
  /* Deep dive deel 6: Leren beter laten gaan (18 dec 2026). */
  /* Deep dive deel 7: Een taalmodel van binnen (18 dec 2026). */
  'het-berichtje-over-de-draad': [
    ["Vier geheugenvakjes in een ketting heten een schuifregister.", "Four memory cells in a chain are called a shift register."],
    ["Bij elke tik neemt elk vakje de bit van zijn buurman over.", "At each tick each cell takes the bit from its neighbour."],
    ["Zo worden bits die na elkaar komen weer een getal naast elkaar, zoals in elke netwerkkaart.", "That way bits that arrive one after another become a number side by side again, as in every network card."],
  ],
  /* Theorie */
};
