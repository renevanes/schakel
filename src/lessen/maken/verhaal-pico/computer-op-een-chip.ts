import { les } from '../../les.ts';

export default les({
  slug: "verhaal-pico-computer-op-een-chip",
  titel: ["Een computer op één chip", "A computer on one chip"],
  doel: ["Ontdek wat een microcontroller is, en hoe hij met pinnen lampjes aanzet en knoppen leest.", "Discover what a microcontroller is, and how it switches lights on and reads buttons with pins."],
  leer: ["Een Pico is een computertje op één chip, met pinnen naar buiten. Een pin als uitgang zet 3,3 volt of 0 volt neer; een pin als ingang leest of er spanning op staat.", "A Pico is a tiny computer on one chip, with pins to the outside. A pin as an output puts down 3.3 volts or 0 volts; a pin as an input reads whether there is voltage on it."],
  kaarten: [
    {
      kop: ["Alles op één chip", "Everything on one chip"],
      tekst: ["In je laptop zitten losse onderdelen: een processor, geheugen, een opslag. Op een Pico zit bijna alles in één zwart blokje van een paar millimeter: een processor, geheugen en de aansluitingen naar buiten. Zo’n computertje heet een microcontroller. Vergelijk het met een zakmes: niet het beste mes en niet de beste zaag, maar wel alles in één ding dat in je hand past. Voor een filmpje is hij te klein, voor een lampje meer dan genoeg.", "Your laptop has separate parts: a processor, memory, storage. On a Pico almost everything is in one small black block of a few millimetres: a processor, memory and the connections to the outside. Such a tiny computer is called a microcontroller. Compare it with a pocket knife: not the best knife and not the best saw, but everything in one thing that fits in your hand. It is too small for a video, but more than enough for a light."],
      bouwer: ["Een microcontroller is een processor, werkgeheugen en aansluitingen op één chip. De Pico gebruikt de RP2040 met twee processorkernen en 264 kB werkgeheugen; het programma staat in een flashchip ernaast. Hij heeft geen scherm en geen toetsenbord.", "A microcontroller is a processor, working memory and connections on one chip. The Pico uses the RP2040 with two processor cores and 264 kB of working memory; the program is stored in a flash chip next to it. It has no screen and no keyboard."],
      maker: ["De RP2040 heeft twee ARM Cortex-M0+-kernen op 133 MHz, 264 kB SRAM en leest zijn programma uit 2 MB externe flash. Een microcontroller draait één programma dat begint zodra er stroom op komt, zonder besturingssysteem.", "The RP2040 has two ARM Cortex-M0+ cores at 133 MHz, 264 kB of SRAM and reads its program from 2 MB of external flash. A microcontroller runs one program that starts as soon as power arrives, without an operating system."]
    },
    {
      kop: ["Overal in huis", "All over the house"],
      tekst: ["In een wasmachine, een magnetron, een afstandsbediening en een speelgoedrobot zit zo’n chip. Er worden er elk jaar miljarden gemaakt. Ze doen steeds één klusje, en ze zijn goedkoop: een Pico kost een paar euro. Meestal zie je er niets van, want er zit geen scherm aan en je hoeft niets te starten. Je merkt pas dat er een computer in zat als hij kapot is en de knoppen niets meer doen.", "A washing machine, a microwave, a remote control and a toy robot all contain a chip like that. Billions are made every year. Each one does a single job, and they are cheap: a Pico costs a few euros. Usually you see nothing of it, because there is no screen and nothing to start up. You only notice there was a computer in it when it breaks and the buttons do nothing."],
      bouwer: ["Microcontrollers zitten in bijna elk apparaat met knoppen: een magnetron leest de knoppen en zet de klok en de magnetronbuis aan. Omdat ze goedkoop en zuinig zijn, krijgt elk klein apparaat er een, met een eigen programma.", "Microcontrollers are in almost every device with buttons: a microwave reads the buttons and switches the clock and the heating tube. Because they are cheap and use little power, every small device gets one, with its own program."],
      maker: ["Er worden jaarlijks meer dan twintig miljard microcontrollers verkocht. Ze gebruiken vaak maar milliwatts en kunnen jaren op een batterij werken door tussen taken te slapen. Een auto heeft er tientallen, verbonden via een eigen netwerk.", "More than twenty billion microcontrollers are sold every year. They often use only milliwatts and can run for years on a battery by sleeping between tasks. A car has dozens, connected through their own network."]
    },
    {
      kop: ["Pinnen: draadjes naar buiten", "Pins: wires to the outside"],
      tekst: ["Aan de randen van de Pico zitten pootjes: pinnen. Maak je van een pin een uitgang, dan zet het programma er spanning op of niet. Zo gaat een lampje aan. Maak je er een ingang van, dan leest het programma of er spanning op staat, bijvoorbeeld van een knop. Elke pin heeft een eigen nummer, en dat nummer gebruik je in het programma. Sluit je het lampje op een andere pin aan, dan moet je dat dus ook in het programma veranderen.", "Along the edges of the Pico are little legs: pins. If you make a pin an output, the program puts voltage on it or not. That is how a light goes on. If you make it an input, the program reads whether there is voltage on it, for example from a button. Each pin has its own number, and you use that number in the program. So if you connect the light to another pin, you have to change that in the program too."],
      bouwer: ["Een uitgangspin is 3,3 volt (een 1) of 0 volt (een 0). Een lampje sluit je aan met een stroomrem ertussen. Een ingangspin leest 1 of 0; met een knop naar 3,3 volt en een zwakke stroomrem naar min (pull-down) leest hij 1 als je drukt.", "An output pin is 3.3 volts (a 1) or 0 volts (a 0). You connect a light with a brake in between. An input pin reads 1 or 0; with a button to 3.3 volts and a weak brake to minus (pull-down) it reads 1 when you press."],
      maker: ["De pinnen heten GP0 tot GP28. Een uitgang levert hooguit zo’n 12 mA; voor een rode LED kies je dus een stroomrem van rond 220 Ω. De ingang heeft ingebouwde pull-up- en pull-downweerstanden van ongeveer 50 kΩ, die je in het programma aanzet. Drie pinnen kunnen ook spanning meten (ADC).", "The pins are called GP0 to GP28. An output supplies at most about 12 mA; for a red LED you therefore choose a brake of around 220 Ω. The input has built-in pull-up and pull-down resistors of about 50 kΩ, which you switch on in the program. Three pins can also measure voltage (ADC)."]
    },
    {
      kop: ["Een voorbeeld: de magnetron", "An example: the microwave"],
      tekst: ["Druk je op 1 minuut en Start, dan leest de chip in de magnetron de knoppen, zet hij de verwarming aan, telt hij de seconden af op het schermpje en piept hij aan het eind. Gaat de deur open, dan stopt hij meteen. Eén chip, één programma, steeds hetzelfde klusje. Er zit geen internet in en geen scherm vol knoppen, en juist daarom gaat er zo weinig mis.", "Press 1 minute and Start, and the chip in the microwave reads the buttons, switches on the heating, counts down the seconds on the little screen and beeps at the end. If the door opens, it stops at once. One chip, one program, always the same little job. There is no internet in it and no screen full of buttons, and that is exactly why so little goes wrong."],
      bouwer: ["De knoppen zijn ingangen. De verwarming, het lampje en de piep zijn uitgangen. De deur heeft een schakelaar die het programma steeds leest. Voor de veiligheid zit er ook een schakelaar die de stroom onderbreekt, los van de chip.", "The buttons are inputs. The heating, the light and the beep are outputs. The door has a switch that the program reads all the time. For safety there is also a switch that cuts the power, separately from the chip."],
      maker: ["Belangrijke veiligheid hangt nooit alleen aan het programma: de deurschakelaars onderbreken de hoge spanning ook zonder chip. Daarnaast heeft de microcontroller een waakhond: een teller die de chip opnieuw start als het programma vastloopt en de teller niet meer op tijd terugzet.", "Important safety never depends on the program alone: the door switches cut the high voltage even without the chip. On top of that the microcontroller has a watchdog: a counter that restarts the chip if the program gets stuck and stops resetting the counter in time."]
    },
    {
      kop: ["Hoe het programma erop komt", "How the program gets onto it"],
      tekst: ["Je schrijft het programma op je laptop en stuurt het via een USB-kabel naar de Pico. Daar wordt het bewaard in geheugen dat het onthoudt, ook zonder stroom. Haal je de kabel eruit en sluit je een batterij aan, dan begint de Pico meteen weer met hetzelfde programma. Je kunt het dus in een doosje stoppen en je laptop gewoon dichtklappen. Wil je iets veranderen, dan steek je de kabel er weer in.", "You write the program on your laptop and send it to the Pico through a USB cable. There it is kept in memory that remembers it, even without power. Unplug the cable and connect a battery, and the Pico starts the same program again straight away. So you can put it in a box and simply close your laptop. If you want to change something, you plug the cable back in."],
      bouwer: ["Het programma staat in flashgeheugen: geheugen dat zijn inhoud houdt zonder stroom, net als een USB-stick. Bij het opstarten leest de Pico daar zijn programma uit. Het werkgeheugen is sneller, maar vergeet alles als de stroom eraf gaat.", "The program sits in flash memory: memory that keeps its contents without power, just like a USB stick. When starting up, the Pico reads its program from there. The working memory is faster, but forgets everything when the power goes off."],
      maker: ["Houd je de BOOTSEL-knop ingedrukt tijdens het aansluiten, dan gedraagt de Pico zich als een USB-stick. Een .uf2-bestand erop slepen schrijft het flashgeheugen vol. Met MicroPython staat de vertaler zelf in het flashgeheugen en zet je jouw bestanden ernaast; main.py start vanzelf.", "Hold the BOOTSEL button while plugging in and the Pico behaves like a USB stick. Dragging a .uf2 file onto it fills the flash memory. With MicroPython the translator itself sits in flash memory and you put your files next to it; main.py starts by itself."]
    }
  ],
  proef: {
    w: "pv-pin",
    kop: ["Een uitgang en een ingang", "An output and an input"],
    tekst: ["Links zet je pin GP15 op 1 of 0; daar zit een lampje aan. Rechts zit een knop aan pin GP14; houd hem ingedrukt en kijk wat het programma leest.", "On the left you set pin GP15 to 1 or 0; a light is connected to it. On the right a button is connected to pin GP14; hold it down and look at what the program reads."],
    opdracht: ["Zet het lampje aan, en laat het programma een 1 lezen op de knop.", "Switch the light on, and make the program read a 1 on the button."]
  },
  vragen: [
    {
      q: ["Wat is een microcontroller?", "What is a microcontroller?"],
      opts: [
        ["Een processor, geheugen en aansluitingen op één chip", "A processor, memory and connections on one chip"],
        ["Een heel kleine laptop met een scherm en toetsen", "A very small laptop with a screen and keys"],
        ["Een losse geheugenkaart waarop programma’s staan", "A separate memory card that holds programs"],
        ["Een snoer dat een bordje met de computer verbindt", "A wire that connects a board to the computer"]
      ],
      a: 0,
      why: ["Alles om één programma te draaien zit op één chip. Daarom is hij klein en goedkoop.", "Everything to run one program is on one chip. That is why it is small and cheap."]
    },
    {
      q: ["Een uitgangspin staat op 1. Wat is de spanning?", "An output pin is set to 1. What is the voltage?"],
      opts: [
        ["3,3 volt", "3.3 volts"],
        ["0 volt", "0 volts"],
        ["230 volt", "230 volts"],
        ["1 volt", "1 volt"]
      ],
      a: 0,
      why: ["Een 1 is de voedingsspanning van de Pico: 3,3 volt. Een 0 is 0 volt.", "A 1 is the Pico’s supply voltage: 3.3 volts. A 0 is 0 volts."]
    },
    {
      q: ["Je drukt een knop in die aan een ingangspin en 3,3 volt zit. Wat leest het programma?", "You press a button connected to an input pin and 3.3 volts. What does the program read?"],
      opts: [
        ["Een 1", "A 1"],
        ["Een 0", "A 0"],
        ["Het getal 33", "The number 33"],
        ["Niets, een ingang leest geen knoppen", "Nothing, an input does not read buttons"]
      ],
      a: 0,
      why: ["Er komt spanning op de pin, dus leest hij een 1. Laat je los, dan trekt de zwakke stroomrem hem naar 0.", "Voltage reaches the pin, so it reads a 1. Let go and the weak brake pulls it to 0."]
    }
  ],
  kern: [
    ["Een Pico is een computertje op één chip: processor, geheugen en aansluitingen samen.", "A Pico is a little computer on one chip: processor, memory and connections together."],
    ["Een pin als uitgang zet 3,3 volt of 0 volt neer.", "A pin as output puts out 3.3 volts or 0 volts."],
    ["Een pin als ingang leest of er spanning op staat.", "A pin as input reads whether there is voltage on it."]
  ]
});
