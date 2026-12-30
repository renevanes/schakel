import { les } from '../../les.ts';

export default les({
  slug: "maak-binnen-als-het-vastloopt",
  titel: ["Als het bordje vastloopt", "When the board gets stuck"],
  doel: ["Ontdek hoe een chip zichzelf bewaakt, en hoe je uitzoekt waarom een bordje hangt of opnieuw opstart.", "Discover how a chip watches over itself, and how you find out why a board hangs or restarts."],
  leer: ["Een chip heeft eigen bewakers. De waakhond start opnieuw als je programma niet meer reageert. De spanningsbewaker grijpt in als de spanning te laag wordt. En de processor meldt een fout als je programma iets onmogelijks doet. Met een debugger kijk je zelf in de chip terwijl hij draait.", "A chip has its own guards. The watchdog restarts when your program no longer responds. The voltage guard steps in when the voltage gets too low. And the processor reports a fault when your program does something impossible. With a debugger you look inside the chip yourself while it runs."],
  kaarten: [
    {
      kop: ["De waakhond", "The watchdog"],
      tekst: ["Een apparaat dat ergens alleen hangt, zoals een weerstation in de tuin, mag niet voorgoed blijven hangen. Daarom zit er in de chip een teller die aftelt. Je programma zet hem steeds terug. Lukt dat niet meer, omdat het ergens vastzit, dan telt hij tot 0 en start hij de chip opnieuw. Het is als iemand die elk uur moet bellen dat alles goed is. Blijft het stil, dan komt er iemand kijken.", "A device that hangs somewhere alone, like a weather station in the garden, must not stay stuck forever. That is why there is a counter in the chip that counts down. Your program keeps resetting it. If that no longer works, because it is stuck somewhere, it counts to 0 and restarts the chip. It is like someone who has to call every hour to say that all is well. If it stays quiet, someone comes to look."],
      bouwer: ["Die teller heet de watchdog, de waakhond. Zet hem terug op één plek in je hoofdlus, niet in een onderbreking: een onderbreking blijft vaak gewoon draaien terwijl de hoofdlus vastzit, en dan merkt de waakhond niets.", "That counter is called the watchdog. Reset it in one place in your main loop, not in an interrupt: an interrupt often just keeps running while the main loop is stuck, and then the watchdog notices nothing."],
      maker: ["Een strenge waakhond heeft ook een venster: terugzetten te vroeg is ook fout. Zo vang je ook een programma dat in een te korte lus rondraait. De waakhond loopt op een eigen klokje, zodat hij blijft werken als de hoofdklok stilvalt.", "A strict watchdog also has a window: resetting too early is wrong too. That way you also catch a program spinning in a loop that is too short. The watchdog runs on its own little clock, so it keeps working if the main clock stops."]
    },
    {
      kop: ["De spanningsbewaker", "The voltage guard"],
      tekst: ["Als een motor aangaat, trekt hij ineens veel stroom. Een zwakke batterij zakt dan even weg. Komt de spanning te laag, dan kan de processor verkeerd rekenen of half in het flashgeheugen schrijven. Een bewaker in de chip ziet dat en houdt de chip stil tot de spanning terug is. Zie je dat je bordje steeds opnieuw start zodra de motor draait, geef die motor dan een eigen batterij.", "When a motor switches on, it suddenly draws a lot of current. A weak battery then dips for a moment. If the voltage gets too low, the processor can calculate wrongly or write halfway into flash memory. A guard in the chip sees that and holds the chip still until the voltage is back. If you see your board restart whenever the motor runs, give that motor its own battery."],
      bouwer: ["Die bewaker heet de brown-outdetector. Herstart een bordje steeds als de motor aangaat, dan is hij het meestal. De oplossing zit in de voeding: een eigen batterij voor de motor, of een condensator die de dip opvangt.", "That guard is called the brown-out detector. If a board keeps restarting when the motor switches on, it is usually that. The solution is in the power supply: a separate battery for the motor, or a capacitor that absorbs the dip."],
      maker: ["Op de ESP32 ligt de grens rond 2,4 tot 2,7 volt. Wifi zenden trekt pieken van 300 milliampère; een te dunne USB-kabel of een zwakke voeding geeft dan al een herstart. Een condensator van 100 tot 470 microfarad dicht bij de chip helpt.", "On the ESP32 the limit is around 2.4 to 2.7 volts. Sending over wifi draws peaks of 300 milliamps; a USB cable that is too thin or a weak supply already gives a restart then. A capacitor of 100 to 470 microfarads close to the chip helps."]
    },
    {
      kop: ["De processor meldt een fout", "The processor reports a fault"],
      tekst: ["Soms vraagt je programma iets wat niet kan: lezen op een adres waar geen geheugen zit, of een opdracht uitvoeren die niet bestaat. De processor stopt dan meteen en springt naar een vast stukje voor fouten. Zonder eigen stukje blijft het bordje daar hangen. Voor jou lijkt het dan of er niets gebeurt. Laat dat stukje daarom een lampje knipperen, dan zie je tenminste dat er iets mis is.", "Sometimes your program asks for something that cannot be done: reading at an address where there is no memory, or running an instruction that does not exist. The processor then stops at once and jumps to a fixed piece for faults. Without a piece of its own, the board stays stuck there. To you it then seems as if nothing is happening. So let that piece flash a light, and at least you can see that something is wrong."],
      bouwer: ["Die sprong staat ook in de vectortabel, vlak na het beginadres. Een stapel die te ver groeit, eindigt vaak zo: hij schrijft buiten het werkgeheugen, en dan meldt de processor een fout.", "That jump is also in the vector table, just after the start address. A stack that grows too far often ends like this: it writes outside working memory, and then the processor reports a fault."],
      maker: ["Op een Cortex-M heet dat een hard fault. In registers staat dan het foute adres en de soort fout, en op de stapel staat waar de processor was. MicroPython vangt de meeste fouten zelf op en geeft een nette foutmelding met regelnummer; een harde fout zie je daar vooral na een fout in C-code.", "On a Cortex-M that is called a hard fault. Registers then hold the wrong address and the kind of fault, and the stack holds where the processor was. MicroPython catches most faults itself and gives a neat error message with a line number; you mostly see a hard fault there after a mistake in C code."]
    },
    {
      kop: ["Zelf in de chip kijken", "Looking inside the chip yourself"],
      tekst: ["Met print() laat je zien wat je programma doet. Maar soms wil je het programma stilzetten en rondkijken: wat staat er in dat getal, waar is de processor nu? Daarvoor heeft de chip een aparte ingang, waar een computer mee kan praten terwijl het programma draait. Je kunt dan regel voor regel meelopen, alsof je de film stilzet en beeldje voor beeldje bekijkt. Dat kost even werk om aan te sluiten.", "With print() you show what your program does. But sometimes you want to pause the program and look around: what is in that number, where is the processor now? For that the chip has a separate entrance, which a computer can talk to while the program runs. You can then follow line by line, as if you pause the film and watch it frame by frame. It takes a little work to connect."],
      bouwer: ["Een programma dat zo meekijkt, heet een debugger. Je zet een stopplek op een regel; komt de processor daar, dan staat hij stil en kun je alle getallen bekijken. Daarna laat je hem een stap verder gaan.", "A program that watches along like that is called a debugger. You put a stopping point on a line; when the processor gets there, it stands still and you can look at all numbers. Then you let it go one step further."],
      maker: ["Op een Arm-chip gaat dat via twee draden, een voor gegevens en een voor de klok. De micro:bit heeft die debugger al op het bordje, in dezelfde aparte chip als de bootloader. Een stopplek in flash kost geen extra opdrachten: de chip vergelijkt het adres in hardware, met zo’n zes stopplekken tegelijk.", "On an Arm chip that goes via two wires, one for data and one for the clock. The micro:bit already has that debugger on the board, in the same separate chip as the bootloader. A stopping point in flash costs no extra instructions: the chip compares the address in hardware, with about six stopping points at once."]
    },
    {
      kop: ["Een fout opsporen", "Tracking down a fault"],
      tekst: ["Werkt een bordje niet, begin dan bij de vraag: start het opnieuw, of hangt het? Een herstart wijst vaak naar de voeding of de waakhond. Hangen wijst naar een lus die nooit eindigt, of naar wachten op iets dat nooit komt, zoals een sensor die niet antwoordt. Zo halveer je met één vraag het zoeken. Laat het bordje ook op vaste plekken iets melden, dan weet je tot waar het kwam.", "If a board does not work, start with the question: does it restart, or does it hang? A restart often points to the power supply or the watchdog. Hanging points to a loop that never ends, or to waiting for something that never comes, like a sensor that does not answer. One question halves the search like this. Also let the board report something at fixed points, and you know how far it got."],
      bouwer: ["Maak de fout klein: haal stukken weg tot hij verdwijnt, en zet ze dan één voor één terug. Laat het bordje bij het opstarten de reden van de laatste herstart zien. En wacht nooit eindeloos op een sensor; geef elke wachtlus een grens.", "Make the fault small: remove pieces until it disappears, and then put them back one by one. Let the board show the reason for the last restart at start-up. And never wait endlessly for a sensor; give every waiting loop a limit."],
      maker: ["Zet een vrije pin aan aan het begin van een stuk en uit aan het eind, en meet hem met een oscilloscoop of logische analysator: dan zie je precies hoe lang het duurt en hoe vaak het draait, zonder dat print() de tijd verandert. Zo vind je ook een onderbreking die te lang duurt.", "Switch a free pin on at the start of a piece and off at the end, and measure it with an oscilloscope or logic analyser: then you see exactly how long it takes and how often it runs, without print() changing the timing. That way you also find an interrupt that takes too long."]
    },
    {
      kop: ["Waarom startte hij opnieuw?", "Why did it restart?"],
      tekst: ["Na een herstart weet je programma niet wat er daarvoor gebeurde. Toch onthoudt de chip één ding: waarom hij opnieuw begon. Was het de waakhond, een te lage spanning, de knop of gewoon de stroom erop? Dat staat in een vakje dat je bij het opstarten kunt lezen. Schrijf die reden meteen op of stuur hem mee. Na een maand zie je dan of het toeval was of steeds hetzelfde.", "After a restart your program does not know what happened before. Still the chip remembers one thing: why it started again. Was it the watchdog, too low a voltage, the button or just the power coming on? That is stored in a box you can read at start-up. Write that reason down at once or send it along. After a month you can then see whether it was chance or always the same thing."],
      bouwer: ["Schrijf dat bij elke start op, bijvoorbeeld in een logboekje in het flashgeheugen of via wifi naar je computer. Zie je na een week dat de waakhond elke nacht toeslaat, dan weet je dat er iets vastloopt. Is het steeds de spanning, dan zoek je het in de batterij of een motor. Zonder die aanwijzing zoek je in het donker.", "Write it down at every start, for example in a small log in flash memory or over wifi to your computer. If after a week you see the watchdog strikes every night, you know something hangs. If it is always the voltage, you look at the battery or a motor. Without that clue you are searching in the dark."],
      maker: ["Microcontrollers hebben een reset-cause-register, zoals RCC_CSR bij STM32 of de functie esp_reset_reason() bij de ESP32, en in MicroPython machine.reset_cause(). Een stukje werkgeheugen dat bij een herstart niet gewist wordt (noinit), kan extra gegevens bewaren, zoals waar het programma was toen de waakhond afging.", "Microcontrollers have a reset cause register, such as RCC_CSR on STM32 or the function esp_reset_reason() on the ESP32, and in MicroPython machine.reset_cause(). A part of working memory that is not cleared on restart (noinit) can keep extra data, such as where the program was when the watchdog fired."]
    }
  ],
  proef: {
    w: "maak-binnen-vastlopen",
    kop: ["Welke bewaker grijpt in?", "Which guard steps in?"],
    tekst: ["Tik bij elke fout aan wie er in de chip op reageert.", "For each fault, tap who in the chip responds to it."],
    opdracht: ["Zet alle zes goed.", "Put all six right."]
  },
  vragen: [
    {
      q: ["Wat doet de waakhond als je programma vastzit?", "What does the watchdog do when your program is stuck?"],
      opts: [
        ["Hij telt af tot 0 en start de chip opnieuw", "It counts down to 0 and restarts the chip"],
        ["Hij laat een lampje knipperen tot jij op een knop drukt", "It blinks a light until you press a button"],
        ["Hij wist je programma uit het flashgeheugen", "It erases your program from flash memory"],
        ["Hij stuurt een bericht naar je telefoon via wifi", "It sends a message to your phone over wifi"]
      ],
      a: 0,
      why: ["Je programma moet hem steeds terugzetten; lukt dat niet, dan volgt een herstart.", "Your program has to keep resetting it; if that fails, a restart follows."]
    },
    {
      q: ["Je robotauto start opnieuw zodra de motoren aangaan. Wat is het meest waarschijnlijk?", "Your robot car restarts as soon as the motors switch on. What is most likely?"],
      opts: [
        ["De spanning zakt weg en de spanningsbewaker grijpt in", "The voltage dips and the voltage guard steps in"],
        ["De waakhond is te streng afgesteld voor de motoren", "The watchdog is set too strictly for the motors"],
        ["Het flashgeheugen is versleten door te vaak schrijven", "The flash memory is worn out by writing too often"],
        ["De motoren wissen de vectortabel in het geheugen", "The motors erase the vector table in memory"]
      ],
      a: 0,
      why: ["Een motor trekt bij het aangaan veel stroom en laat de batterij even wegzakken.", "A motor draws a lot of current when it starts and makes the battery dip for a moment."]
    },
    {
      q: ["Hoe gebruik je de waakhond goed? Kies er twee.", "How do you use the watchdog well? Choose two."],
      opts: [
        ["Zet hem terug op één plek in je hoofdlus", "Reset it in one place in your main loop"],
        ["Zet hem pas aan na het opstarten, met ruim de tijd", "Only switch it on after starting up, with ample time"],
        ["Zet hem terug in elke onderbreking van de timer", "Reset it in every interrupt of the timer"],
        ["Zet hem zo vaak mogelijk terug, op tien plekken", "Reset it as often as possible, in ten places"]
      ],
      a: [0, 1],
      why: ["In een onderbreking merkt hij niet dat de hoofdlus vastzit.", "In an interrupt it does not notice that the main loop is stuck."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De waakhond start opnieuw als je hoofdlus hem niet meer terugzet.", "The watchdog restarts when your main loop no longer resets it."],
    ["De spanningsbewaker grijpt in als de spanning wegzakt, bijvoorbeeld door een motor.", "The voltage guard steps in when the voltage dips, for example because of a motor."],
    ["Met een debugger zet je het programma stil en kijk je in de chip.", "With a debugger you pause the program and look inside the chip."]
  ]
});
