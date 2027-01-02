/**
 * De kernpunten van elke les: wat je na de les weet, in drie korte zinnen (Nederlands, Engels).
 * Ze staan op het Klaar-scherm onder Dit weet je nu (src/klaar.ts). Schrijf over de inhoud, niet over de les zelf.
 * tests/klaar.test.ts keurt een les zonder drie kernpunten af.
 */
import { RUIMTE_LESSEN } from '../lessen/ruimtevaart/index.ts';
import { PCB_LESSEN } from '../lessen/pc-samenstellen/index.ts';
import { NET_LESSEN } from '../lessen/netwerk/index.ts';
import { BEV_LESSEN, VEILIG_LESSEN } from '../lessen/beveiliging/index.ts';
import { APP_LESSEN } from '../lessen/apparaten/index.ts';
import { ENERGIE_LESSEN } from '../lessen/energie/index.ts';
import { WISKUNDE_LESSEN } from '../lessen/wiskunde/index.ts';
import { AI_BOUW_LESSEN, AI_LESSEN, AI_TECH_LESSEN } from '../lessen/ai/index.ts';
import { LESSEN as VERHAAL_AI_BINNEN } from '../lessen/ai/verhaal-binnen/index.ts';
import { LESSEN as VERHAAL_AI_BOUWEN } from '../lessen/ai/verhaal-bouwen/index.ts';
import { LESSEN as VERHAAL_AI_GEBRUIKEN } from '../lessen/ai/verhaal-gebruiken/index.ts';
import { AI_GEBRUIK_LESSEN } from '../lessen/ai/gebruiken/index.ts';
import { LESSEN as VERHAAL_AI_WERELD } from '../lessen/ai/verhaal-wereld/index.ts';
import { AI_WERELD_LESSEN } from '../lessen/ai/wereld/index.ts';
import { LESSEN as VERHAAL_AI_WERK } from '../lessen/ai/verhaal-werk/index.ts';
import { AI_WERK_LESSEN } from '../lessen/ai/werk/index.ts';
import { AI_BOUW_KERN_LESSEN } from '../lessen/ai/bouwen/index.ts';
import { DIEP_LESSEN, GESCHIEDENIS_LESSEN, IDEEEN_LESSEN, PC_LESSEN, REKEN_LESSEN, SOFTWARE_LESSEN, TOEKOMST_LESSEN, VAK_LESSEN, VERHAAL_LESSEN } from '../lessen/computer/index.ts';
import { kernVan } from '../lessen/les.ts';
import { LESSEN as BOUWLESSEN } from '../lessen/computer/bouw/index.ts';
import { bouwSlug } from '../lessen/bouwles.ts';
import { LESSEN as CODE_MICROBIT } from '../lessen/maken/code-microbit/index.ts';
import { LESSEN as CODE_ROBOTS } from '../lessen/maken/code-robots/index.ts';
import { LESSEN as CODE_SENSOREN } from '../lessen/maken/code-sensoren/index.ts';
import { LESSEN as CODE_PICO } from '../lessen/maken/code-pico/index.ts';
import { LESSEN as CODE_ESP32 } from '../lessen/maken/code-esp32/index.ts';
import { THEORIE_DELEN } from '../lessen/computer/theorie/index.ts';
import { LESSEN as VERHAAL_PROGRAMMEREN } from '../lessen/maken/verhaal-programmeren/index.ts';
import { LESSEN as VERHAAL_ROBOTS } from '../lessen/maken/verhaal-robots/index.ts';
import { LESSEN as VERHAAL_SENSOREN } from '../lessen/maken/verhaal-sensoren/index.ts';
import { LESSEN as VERHAAL_PICO } from '../lessen/maken/verhaal-pico/index.ts';
import { LESSEN as VERHAAL_ESP32 } from '../lessen/maken/verhaal-esp32/index.ts';
import { LESSEN as VERHAAL_SAMENSTELLEN } from '../lessen/pc-samenstellen/verhaal/index.ts';
import { LESSEN as VERHAAL_NETWERK } from '../lessen/netwerk/verhaal/index.ts';
import { LESSEN as VERHAAL_APPARATEN } from '../lessen/apparaten/verhaal/index.ts';
import { LESSEN as VERHAAL_BEVEILIGING } from '../lessen/beveiliging/verhaal/index.ts';
import { LESSEN as VERHAAL_RUIMTEVAART } from '../lessen/ruimtevaart/verhaal/index.ts';
import { LESSEN as VERHAAL_ENERGIE } from '../lessen/energie/verhaal/index.ts';
import { LESSEN as VERHAAL_WISKUNDE } from '../lessen/wiskunde/verhaal/index.ts';
import { AI_PROGRAMMEREN, BINNEN, DATA, DATABASE, ECHT_APPARAAT, SOFTWARE, TALEN, TOOLS, UITLEG } from '../lessen/maken/index.ts';

export type Point = [nl: string, en: string];

export const KERNPUNTEN: Record<string, Point[]> = {
  ...kernVan(RUIMTE_LESSEN),
  ...kernVan(PCB_LESSEN),
  ...kernVan(NET_LESSEN),
  ...kernVan(VEILIG_LESSEN),
  ...kernVan(BEV_LESSEN),
  ...kernVan(APP_LESSEN),
  ...kernVan(ENERGIE_LESSEN),
  ...kernVan(WISKUNDE_LESSEN),
  ...kernVan(AI_LESSEN),
  ...kernVan(AI_TECH_LESSEN),
  ...kernVan(AI_BOUW_LESSEN),
  ...kernVan(AI_GEBRUIK_LESSEN),
  ...kernVan(VERHAAL_AI_GEBRUIKEN),
  ...kernVan(AI_WERELD_LESSEN),
  ...kernVan(VERHAAL_AI_WERELD),
  ...kernVan(AI_WERK_LESSEN),
  ...kernVan(AI_BOUW_KERN_LESSEN),
  ...kernVan(VERHAAL_AI_WERK),
  ...kernVan(VERHAAL_AI_BINNEN),
  ...kernVan(VERHAAL_AI_BOUWEN),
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
  ...kernVan(ECHT_APPARAAT),
  ...kernVan(DATABASE),
  ...kernVan(SOFTWARE),
  ...kernVan(AI_PROGRAMMEREN),
  ...kernVan(TALEN),
  ...kernVan(TOOLS),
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
  ...kernVan(VERHAAL_ENERGIE),
  ...kernVan(VERHAAL_WISKUNDE),
  ...kernVan(THEORIE_DELEN.flatMap((d) => d.modules)),
  ...kernVan(BOUWLESSEN.map((l) => ({ slug: bouwSlug(l.nl.title), kern: l.kern }))),
  ...kernVan([...CODE_MICROBIT, ...CODE_ROBOTS, ...CODE_SENSOREN, ...CODE_PICO, ...CODE_ESP32]),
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
  'eerste-programma': [
    ["De teller kiest bij elke stap één draadje, en dat draadje kiest de handeling.", "At each step the counter picks one wire, and that wire picks the action."],
    ["Het werkgetal blijft in een register staan tot de volgende opdracht het verandert.", "The working number stays in a register until the next instruction changes it."],
    ["De antwoordlampjes nemen het werkgetal pas over bij de opdracht Toon.", "The answer lights only take the working number at the Show instruction."],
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
  /* Deep dive deel 6: Leren beter laten gaan (18 dec 2026). */
  /* Deep dive deel 7: Een taalmodel van binnen (18 dec 2026). */
  /* Theorie */
};
