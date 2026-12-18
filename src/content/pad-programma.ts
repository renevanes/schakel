/**
 * Het opleidingsprogramma per pad: wat je leert, wat je daarna kunt, hoe je leert, wat je vooraf weet en waar je daarna heen kunt.
 * Staat op de padpagina (#pad-<key>) onder Wat je leert. De hoofdstukken zelf komen uit paths.ts; die staan hier niet nog een keer.
 * Elke tekst is [Nederlands, Engels]. Noem geen leeftijden: iedereen kiest zelf een niveau.
 */
import type { Words } from './pc-lessen';

export interface PadProgramma {
  /** Twee of drie zinnen: waar dit pad over gaat en wat je aan het eind gemaakt hebt. */
  intro: Words;
  /** Na dit pad kun je … (vier tot zes punten, elk één zin). */
  kun: Words[];
  /** Hoe je in dit pad leert: bouwen, op het scherm, met een bordje. */
  zo: Words;
  /** Wat je vooraf moet weten. */
  voorkennis: Words;
  /** Waar je daarna verder kunt, als padnamen uit paths.ts. */
  verder: string[];
  /** Het leerdoel van het pad in één zin: wat je gaat begrijpen, niet alleen wat je bouwt. Staat bovenaan de padpagina. */
  doel?: Words;
  /** De korte samenvatting onder Wat je leert, twee zinnen. De rest staat achter Lees meer over dit pad. */
  kort?: Words;
  /** De mijlpalen (keuze Rene, 14 dec 2026): elk hoofdstuk van de hoofdroute eindigt met één mijlpaal, iets dat daarna werkt. hoofdstuk is de sleutel van het hoofdstuk; les is de les waarna het werkt. */
  reis?: { titel: Words; hoofdstuk: string; les: string }[];
  /** Per hoofdstuk (sleutel uit de inhoudsopgave) de vraag die het hoofdstuk beantwoordt: het leerdoel van het hoofdstuk. */
  vragen?: Record<string, Words>;
}

export const PAD_PROGRAMMA: Record<string, PadProgramma> = {
  computer: {
    intro: [
      'Dit is de kern van Schakel. Je begint met één lampje op een prikbord en eindigt met een echte 8-bit computer die jouw programma uitvoert, met een toetsenbord en een scherm met letters. Elke les bouwt voort op de vorige. Aan het eind weet je wat er in een computer gebeurt, van stroom tot programma, en herken je dat terug in een gewone laptop.',
      'This is the heart of Schakel. You start with one light on a board and end with a real 8-bit computer that runs your program, with a keyboard and a screen with letters. Every lesson builds on the one before. At the end you know what happens inside a computer, from current to program, and you recognise it in an ordinary laptop.',
    ],
    kun: [
      ['Een stroomkring bouwen en uitleggen waarom een lampje een stroomrem (weerstand) nodig heeft.', 'Build a circuit and explain why a light needs a brake (resistor).'],
      ['Met stroomdeurtjes (transistors) en poortwachters (logische poorten) schakelingen maken die een vraag beantwoorden, zoals een slot of een traplamp.', 'Use valves (transistors) and gatekeepers (logic gates) to make circuits that answer a question, like a lock or a stairway light.'],
      ['Tellen en rekenen met alleen aan en uit (binair): optellen, aftrekken, keer en delen met getallen tot 255.', 'Count and calculate with only on and off (binary): add, subtract, multiply and divide with numbers up to 255.'],
      ['Uitleggen hoe een computer onthoudt, met geheugenvakjes (flipflops), een tikker (klok) en een geheugenchip.', 'Explain how a computer remembers, with memory boxes (flip-flops), a ticker (clock) and a memory chip.'],
      ['Een eigen computer bouwen die opdrachten ophaalt, uitvoert, herhaalt en beslist, en er zelf een programma voor schrijven.', 'Build your own computer that fetches, runs, repeats and decides on instructions, and write a program for it yourself.'],
      ['De onderdelen van een gewone pc aanwijzen en zeggen welk stukje je daarvan zelf al gebouwd hebt.', 'Point out the parts of an ordinary PC and say which piece of it you already built yourself.'],
    ],
    zo: [
      'Bij elke les lees je eerst kort wat je maakt en waarom. Dan bouw je het stap voor stap op het scherm, en als je wilt ook met echte onderdelen. Schakel rekent na of je schakeling klopt. Na een paar lessen werkt er iets echts. Bij de extra routes laat Van computer tot software zien hoe woorden opdrachten worden, wat een bestand is, hoe je laptop apps tegelijk draait en hoe een spel een wereld tekent. Rekenen met lampjes laat op het scherm zien hoe lampjes plus, min, keer en delen. Bij Eigen chips bouw je wat er in een blokje zit; Nog dieper laat zien hoe onderdelen gemaakt worden. De Vakroute rekent op Technisch niveau na wat je bouwde, zoals een vakopleiding elektronica dat doet. Hoe de computer ontstond vertelt van telraam tot telefoon welke ideeën een computer maakten, en waar je ze terugziet in wat je bouwt. Waar de computer heen gaat laat zien wat er nu verandert: kleinere chips, chips voor AI, quantumcomputers en zuinig rekenen.',
      'In every lesson you first read briefly what you make and why. Then you build it step by step on the screen, and if you like with real parts too. Schakel checks whether your circuit works. After a few lessons something real works. In the extensions, From computer to software shows how words become instructions, what a file is, how your laptop runs apps side by side and how a game draws a world. Calculating with lights shows how lights add, subtract, multiply and divide. In Own chips you build what is inside a block; Even deeper explains how parts are made. The Specialist route works out at Technical level what you built, the way a vocational electronics course does. How the computer came about tells, from abacus to phone, which ideas made a computer, and where you see them again in what you build. Where the computer is going shows what is changing now: smaller chips, chips for AI, quantum computers and thrifty computing.',
    ],
    voorkennis: ['Niets. Je begint bij nul, met het verhaal van wat een computer doet.', 'Nothing. You start from zero, with the story of what a computer does.'],
    verder: ['ai', 'netwerk', 'samenstellen', 'programmeren'],
    doel: ['Je begrijpt hoe een computer werkt, van stroom tot programma, omdat je hem stap voor stap zelf bouwt.', 'You understand how a computer works, from current to program, because you build one yourself, step by step.'],
    kort: [
      'Je begint met één lampje en eindigt met een 8-bit computer die jouw programma uitvoert. Elk hoofdstuk beantwoordt één vraag, en na elk hoofdstuk werkt er iets echts.',
      'You start with one light and end with an 8-bit computer that runs your program. Every chapter answers one question, and after every chapter something real works.',
    ],
    reis: [
      { titel: ['Je weet wat een computer doet', 'You know what a computer does'], hoofdstuk: '15', les: 'verhaal-van-rekenkamer-tot-telefoon' },
      { titel: ['Je weet hoe stroom door het prikbord loopt', 'You know how current runs through the board'], hoofdstuk: '0', les: 'het-prikbord' },
      { titel: ['Een lampje dat vanzelf aangaat in het donker', 'A light that turns on by itself in the dark'], hoofdstuk: '1', les: 'het-nachtlampje' },
      { titel: ['Een slot dat beslist', 'A lock that decides'], hoofdstuk: '2', les: 'het-geheime-slot' },
      { titel: ['Een rekenmachine van lampjes', 'A calculator made of lights'], hoofdstuk: '3', les: 'de-rekenmachine' },
      { titel: ['Een lampje dat onthoudt', 'A light that remembers'], hoofdstuk: '4', les: 'het-geheugenvakje' },
      { titel: ['Je eerste programma', 'Your first program'], hoofdstuk: '5', les: 'eerste-programma' },
      { titel: ['Plus, min, keer en delen tot 255', 'Plus, minus, times and divide up to 255'], hoofdstuk: '7', les: 'de-rekenmachine-van-255' },
      { titel: ['Jouw 8-bit computer', 'Your 8-bit computer'], hoofdstuk: '8', les: 'het-lettervenster' },
      { titel: ['Je herkent alles in een laptop', 'You recognise everything in a laptop'], hoofdstuk: '9', les: 'pc-samenstellen' },
    ],
    vragen: {
      '16': ['Hoe worden woorden opdrachten, hoe delen apps één processor en één geheugen, en hoe tekent een spel een wereld?', 'How do words become instructions, how do apps share one processor and one memory, and how does a game draw a world?'],
      '15': ['Wat doet een computer, en uit welke lagen is hij opgebouwd?', 'What does a computer do, and which layers is it built from?'],
      '0': ['Wat heb je nodig, en hoe werkt een prikbord?', 'What do you need, and how does a breadboard work?'],
      '1': ['Hoe stuur je stroom, en hoe kan stroom zelf een schakelaar bedienen?', 'How do you steer current, and how can current work a switch by itself?'],
      '2': ['Hoe kan een schakeling een vraag beantwoorden?', 'How can a circuit answer a question?'],
      '3': ['Hoe reken je met alleen aan en uit?', 'How do you calculate with only on and off?'],
      '4': ['Hoe onthoudt een schakeling iets, ook als je de knop loslaat?', 'How does a circuit remember something, even after you let go of the button?'],
      '5': ['Hoe volgt een machine stappen na elkaar?', 'How does a machine follow steps one after another?'],
      '7': ['Hoe reken je met getallen tot 255, ook keer en delen?', 'How do you calculate with numbers up to 255, including times and divide?'],
      '8': ['Hoe voert een computer jouw programma uit?', 'How does a computer run your program?'],
      '9': ['Waar zit wat jij bouwde in een gewone laptop?', 'Where is what you built inside an ordinary laptop?'],
      '14': ['Hoe rekent een rij lampjes plus, min, keer en delen?', 'How does a row of lights do plus, minus, times and divide?'],
      '6': ['Wat zit er in een blokje, en kun je dat zelf bouwen?', 'What is inside a block, and can you build it yourself?'],
      '18': ['Hoe reken je na hoeveel stroom er loopt, hoe een schakeling kleiner wordt en hoe snel hij mag tikken?', 'How do you work out how much current flows, how a circuit gets smaller and how fast it may tick?'],
      '12': ['Hoe worden onderdelen zoals een stroomrem en een chip gemaakt?', 'How are parts like a brake and a chip made?'],
      '26': ['Welke ideeën maakten van een rekenhulp een computer, en waar zie je ze terug in wat je bouwt?', 'Which ideas turned a calculating aid into a computer, and where do you see them again in what you build?'],
      '27': ['Wat verandert er nu aan computers, en waarom kunnen ze niet gewoon steeds kleiner en sneller worden?', 'What is changing about computers now, and why can they not just keep getting smaller and faster?'],
      '30': ['Wat kan een computer uitrekenen, hoe snel, en wat kan hij nooit?', 'What can a computer work out, how fast, and what can it never do?'],
    },
  },
  programmeren: {
    intro: [
      'In dit pad geef je een klein computerbordje, de micro:bit, je eigen opdrachten. Je programmeert met blokken die je in elkaar schuift, en ziet ernaast dezelfde code in Python. Je begint met een hartje op het schermpje en eindigt met een spel dat je tegen een vriend speelt.',
      'In this path you give a small computer board, the micro:bit, your own instructions. You program with blocks that you snap together, and next to them you see the same code in Python. You start with a heart on the little screen and end with a game you play against a friend.',
    ],
    kun: [
      ['Een programma schrijven en op een echt bordje zetten.', 'Write a program and put it on a real board.'],
      ['Een programma laten herhalen (lus) en laten kiezen met als-dan (voorwaarde).', 'Make a program repeat (loop) and choose with if-then (condition).'],
      ['Iets onthouden in een geheugenplekje met een naam (variabele), zoals een teller of een score.', 'Remember something in a named memory spot (variable), like a counter or a score.'],
      ['Knoppen, schudden, licht en warmte meten en daar iets mee doen (sensoren).', 'Measure buttons, shaking, light and warmth and do something with them (sensors).'],
      ['Een blokkenprogramma lezen als Python, zodat je later ook zonder blokken kunt programmeren.', 'Read a block program as Python, so later you can program without blocks too.'],
    ],
    zo: [
      'Elke les is een opdracht. Je bouwt het programma op het scherm en probeert het meteen uit op een micro:bit die daar ook staat. Schakel kijkt of je programma doet wat de opdracht vraagt. Heb je een echte micro:bit, dan zet je het programma er met één klik op. In het programmeerlab maak je daarna je eigen programma’s en deel je ze met een link.',
      'Every lesson is a task. You build the program on the screen and try it right away on a micro:bit that is shown there too. Schakel checks whether your program does what the task asks. If you have a real micro:bit, you put the program on it with one click. In the programming lab you then make your own programs and share them with a link.',
    ],
    voorkennis: ['Niets. Het helpt als je de lessen Het geheime slot en Geheimtaal van lampjes uit Computer bouwen al kent.', 'Nothing. It helps if you already know the lessons The secret lock and The secret language of lights from Build a computer.'],
    verder: ['robots', 'sensoren', 'pico'],
    doel: ['Je begrijpt hoe een programma een bordje laat reageren op knoppen, beweging en sensoren, omdat je het stap voor stap zelf maakt.', 'You understand how a program makes a board react to buttons, movement and sensors, because you make it yourself, step by step.'],
    kort: ['Je begint met een hartje op een micro:bit en eindigt met een spel dat je tegen een vriend speelt. Elk hoofdstuk beantwoordt één vraag, en na elk hoofdstuk doet je bordje iets nieuws.', 'You start with a heart on a micro:bit and end with a game you play against a friend. Every chapter answers one question, and after every chapter your board does something new.'],
    reis: [
      { titel: ['Je weet wat een programma is en wat een bordje kan', 'You know what a program is and what a board can do'], hoofdstuk: '19', les: 'verhaal-programmeren-van-ponskaart-tot-blokken' },
      { titel: ['Een hartje op je bordje', 'A heart on your board'], hoofdstuk: 'kennen', les: 'hallo-bordje' },
      { titel: ['Je naam in lichtjes', 'Your name in lights'], hoofdstuk: 'lichtjes', les: 'je-naam' },
      { titel: ['Een dobbelsteen die je schudt', 'A dice you shake'], hoofdstuk: 'knoppen', les: 'dobbelsteen' },
      { titel: ['Aftellen tot de lancering', 'A countdown to launch'], hoofdstuk: 'herhalen', les: 'aftellen' },
      { titel: ['Een nachtlicht dat zelf aangaat', 'A night light that switches on by itself'], hoofdstuk: 'sensoren', les: 'nachtlicht-code' },
      { titel: ['Steen, papier, schaar tegen een vriend', 'Rock, paper, scissors against a friend'], hoofdstuk: 'spelletjes', les: 'steen-papier-schaar' },
    ],
    vragen: {
      '19': ['Wat is een programma, en hoe reageert een bordje op wat er binnenkomt?', 'What is a program, and how does a board react to what comes in?'],
      'kennen': ['Hoe komt een programma op een bordje, en wanneer begint het?', 'How does a program get onto a board, and when does it start?'],
      'lichtjes': ['Hoe maak je een plaatje of een woord van 25 lampjes?', 'How do you make a picture or a word out of 25 lights?'],
      'knoppen': ['Hoe kiest een programma wat het doet als je op een knop drukt of schudt?', 'How does a program choose what to do when you press a button or shake?'],
      'herhalen': ['Hoe laat je een computer tellen en iets herhalen?', 'How do you make a computer count and repeat something?'],
      'sensoren': ['Hoe meet een bordje warmte en licht, en wat doet het met die meting?', 'How does a board measure warmth and light, and what does it do with that reading?'],
      'spelletjes': ['Hoe maak je van toeval en regels een eerlijk spel?', 'How do you turn chance and rules into a fair game?'],
      '32': ['Hoe zit software in elkaar, en hoe laat je een AI het maken en controleer je het?', 'How is software put together, and how do you let an AI make it and check it?'],
      '33': ['Hoe laat je een AI programmeren, en hoe weet je dat het klopt?', 'How do you let an AI program, and how do you know it is right?'],
    },
  },
  robots: {
    intro: [
      'Een robot is een computer die meet, beslist en beweegt. In dit pad programmeer je een robotauto op een micro:bit. Je leert hem rijden, draaien, op tijd stoppen voor een muur, ook als de sensor zich vergist, en soepel een zwarte lijn volgen. Als eindproject maak je een bezorgrobot die zelf zijn pakketje vindt.',
      'A robot is a computer that measures, decides and moves. In this path you program a robot car on a micro:bit. You teach it to drive, turn, stop in time before a wall, even when the sensor gets it wrong, and smoothly follow a black line. As a final project you make a delivery robot that finds its own parcel.',
    ],
    kun: [
      ['Twee motoren aansturen, zodat een robot rechtuit rijdt, draait en een vorm rijdt.', 'Control two motors, so a robot drives straight, turns and drives a shape.'],
      ['Een afstandsmeter (ultrasone sensor) gebruiken om op tijd te stoppen.', 'Use a distance meter (ultrasonic sensor) to stop in time.'],
      ['Met twee lijnsensoren een lijn volgen, en uitleggen waarom dat steeds bijsturen is.', 'Follow a line with two line sensors, and explain why that means steering again and again.'],
      ['Een robot telkens laten meten en kiezen (regellus), zodat hij zelf de weg vindt.', 'Make a robot measure and choose over and over (control loop), so it finds its own way.'],
      ['Uitleggen waarom een robot soms toch botst, en hoe je dat verbetert.', 'Explain why a robot sometimes still crashes, and how you improve that.'],
    ],
    zo: [
      'Je programmeert met blokken, net als in het pad Programmeren. Op het scherm rijdt een robotauto die net zo werkt als de echte, in een speelveld met muren, lijnen en een vlag. Werkt het daar, dan zet je het op je echte robotauto. In het robotlab bedenk je zelf opdrachten en speelvelden.',
      'You program with blocks, just like in the Programming path. On the screen a robot car drives that works just like the real one, in a playing field with walls, lines and a flag. Once it works there, you put it on your real robot car. In the robot lab you invent your own tasks and playing fields.',
    ],
    voorkennis: ['Handig: de eerste lessen van Programmeren, zodat je weet hoe blokken, herhalen en als-dan werken.', 'Useful: the first lessons of Programming, so you know how blocks, repeating and if-then work.'],
    verder: ['sensoren', 'esp32'],
    doel: ['Je begrijpt hoe een robot meet, beslist en beweegt, en waarom hij soms toch ergens tegenaan rijdt.', 'You understand how a robot measures, decides and moves, and why it still bumps into things sometimes.'],
    kort: ['Je begint met een robotauto die rechtdoor rijdt en eindigt met een bezorgrobot die zelf zijn weg vindt. Elk hoofdstuk beantwoordt één vraag, en na elk hoofdstuk kan je robot iets meer.', 'You start with a robot car that drives straight ahead and end with a delivery robot that finds its own way. Every chapter answers one question, and after every chapter your robot can do a little more.'],
    reis: [
      { titel: ['Je weet hoe een robot meet, beslist en stuurt', 'You know how a robot measures, decides and steers'], hoofdstuk: '20', les: 'verhaal-robots-waar-ben-ik' },
      { titel: ['Rechtdoor naar de vlag', 'Straight to the flag'], hoofdstuk: 'rijden', les: 'rij-naar-de-vlag' },
      { titel: ['Een vierkant rijden', 'Driving a square'], hoofdstuk: 'bochten', les: 'rij-een-vierkant' },
      { titel: ['Op tijd stoppen, ook als een echo wegvalt', 'Stopping in time, even when an echo goes missing'], hoofdstuk: 'afstand', les: 'vaker-meten' },
      { titel: ['Soepel een lijn met scherpe bochten volgen', 'Smoothly following a line with sharp bends'], hoofdstuk: 'lijn', les: 'soepel-bijsturen' },
      { titel: ['Zelf de weg uit een doolhof', 'Finding the way out of a maze'], hoofdstuk: 'beslissen', les: 'uit-het-doolhof' },
      { titel: ['Een robot die zelf een pakje bezorgt', 'A robot that delivers a parcel by itself'], hoofdstuk: 'eindproject', les: 'bezorgrobot' },
    ],
    vragen: {
      '20': ['Wat maakt iets een robot, en hoe stuurt een auto met twee wielen?', 'What makes something a robot, and how does a car with two wheels steer?'],
      'rijden': ['Hoe weet een robot hoe ver hij gereden heeft?', 'How does a robot know how far it has driven?'],
      'bochten': ['Hoe maakt een auto met twee wielen een bocht?', 'How does a car with two wheels make a turn?'],
      'afstand': ['Hoe meet een robot de afstand tot een muur, en wat doet hij als die meting fout is?', 'How does a robot measure the distance to a wall, and what does it do when that reading is wrong?'],
      'lijn': ['Hoe ziet een robot een zwarte lijn, en hoe blijft hij er ook in een scherpe bocht op?', 'How does a robot see a black line, and how does it stay on it even in a sharp bend?'],
      'beslissen': ['Hoe kiest een robot zelf welke kant hij op gaat?', 'How does a robot choose by itself which way to go?'],
      'eindproject': ['Hoe werken meten, beslissen en bewegen samen in één robot?', 'How do measuring, deciding and moving work together in one robot?'],
    },
  },
  sensoren: {
    intro: [
      'Slimme apparaten in huis meten iets en zetten dan zelf iets aan. In dit pad bouw je dat met een micro:bit en een paar losse onderdelen: een vochtmeter, een logger die een grafiek van de temperatuur maakt, een ventilator die aangaat als het warm is, een slagboom, een plant die zichzelf water geeft en een deuralarm met codeslot.',
      'Smart devices at home measure something and then switch something on by themselves. In this path you build that with a micro:bit and a few loose parts: a moisture meter, a logger that makes a graph of the temperature, a fan that switches on when it is warm, a barrier, a plant that waters itself and a door alarm with a code lock.',
    ],
    kun: [
      ['Een sensor aansluiten en de meting lezen, zoals vocht, warmte en een deurcontact.', 'Connect a sensor and read the measurement, like moisture, warmth and a door contact.'],
      ['Metingen een tijd lang bewaren, er een grafiek van maken en het gemiddelde uitrekenen; een uitschieter en een misleidende grafiek herkennen.', 'Keep measurements for a while, make a graph of them and work out the average; recognise an outlier and a misleading graph.'],
      ['Met een kleine stroom een grote stroom aanzetten, zoals een ventilator of pompje (schakelmodule met MOSFET).', 'Switch on a big current with a small one, like a fan or a pump (switch module with MOSFET).'],
      ['Een servo precies naar een stand laten draaien.', 'Make a servo turn to an exact position.'],
      ['Een grens kiezen, zoals 25 graden of droge grond, en daar een automatische regeling mee maken.', 'Choose a limit, like 25 degrees or dry soil, and make an automatic control with it.'],
      ['Een alarm en een codeslot bouwen en uitleggen hoe je dat veiliger maakt.', 'Build an alarm and a code lock and explain how to make them safer.'],
    ],
    zo: [
      'Je programmeert met blokken. Op het scherm zie je de onderdelen reageren: de grond wordt droger, de pomp maakt hem weer nat, de deur gaat open. Zo probeer je alles eerst uit voordat je iets koopt. Op de padpagina zie je welke onderdelen je voor het hele pad nodig hebt.',
      'You program with blocks. On the screen you see the parts respond: the soil gets drier, the pump makes it wet again, the door opens. That way you try everything first before you buy anything. On the path page you see which parts you need for the whole path.',
    ],
    voorkennis: ['Handig: Programmeren, en de lessen Het nachtlampje en Het alarm uit Computer bouwen.', 'Useful: Programming, and the lessons The night light and The alarm from Build a computer.'],
    verder: ['esp32', 'pico'],
    doel: ['Je begrijpt hoe apparaten in huis meten en zelf iets aan- of uitzetten, omdat je zulke apparaten zelf maakt.', 'You understand how devices at home measure and switch something on or off by themselves, because you make such devices yourself.'],
    kort: ['Je begint met een vochtmeter en eindigt met een codeslot en een alarm. Elk hoofdstuk beantwoordt één vraag, en na elk hoofdstuk werkt er een slim apparaatje.', 'You start with a moisture meter and end with a code lock and an alarm. Every chapter answers one question, and after every chapter a smart little device works.'],
    reis: [
      { titel: ['Je weet hoe een apparaat meet en zelf regelt', 'You know how a device measures and controls by itself'], hoofdstuk: '21', les: 'verhaal-sensoren-van-meting-tot-getal' },
      { titel: ['Een weerstation dat de hoogste temperatuur onthoudt', 'A weather station that remembers the highest temperature'], hoofdstuk: 'meten', les: 'hoogste-temperatuur' },
      { titel: ['Een rustige grafiek van je metingen, en je weet hoe je een grafiek leest', 'A calm graph of your measurements, and you know how to read a graph'], hoofdstuk: 'data', les: 'vochtgrafiek' },
      { titel: ['Een ventilator en een slagboom die zelf schakelen', 'A fan and a barrier that switch by themselves'], hoofdstuk: 'schakelen', les: 'slagboom' },
      { titel: ['Een plant die zichzelf water geeft', 'A plant that waters itself'], hoofdstuk: 'plant', les: 'plantenwachter' },
      { titel: ['Een alarm en een codeslot', 'An alarm and a code lock'], hoofdstuk: 'alarm', les: 'codeslot' },
    ],
    vragen: {
      '21': ['Hoe meet een apparaat iets, en hoe houdt het iets zelf op de goede waarde?', 'How does a device measure something, and how does it keep something at the right value by itself?'],
      'meten': ['Hoe wordt vocht of warmte een getal dat een bordje kan lezen?', 'How does moisture or warmth become a number a board can read?'],
      'data': ['Wat vertelt een rij metingen je, en hoe laat een grafiek de waarheid zien?', 'What does a row of measurements tell you, and how does a graph show the truth?'],
      'schakelen': ['Hoe zet een klein bordje een grote motor of ventilator aan?', 'How does a small board switch on a big motor or fan?'],
      'plant': ['Hoe houdt een apparaat iets vanzelf op de goede waarde?', 'How does a device keep something at the right level by itself?'],
      'alarm': ['Hoe merkt een apparaat dat er iets verandert, en hoe controleert het een code?', 'How does a device notice that something changes, and how does it check a code?'],
    },
  },
  pico: {
    intro: [
      'De Raspberry Pi Pico is een computertje van een paar euro dat je op je prikbord zet. Je sluit er de lampjes, knoppen en lichtsensor op aan die je al hebt, en schrijft er echte Python-code voor (MicroPython). Zo zie je hoe een computerbordje met de onderdelen om zich heen praat.',
      'The Raspberry Pi Pico is a tiny computer of a few euros that you put on your board. You connect the lights, buttons and light sensor you already have, and write real Python code for it (MicroPython). That way you see how a computer board talks to the parts around it.',
    ],
    kun: [
      ['Een Pico aansluiten en er een programma in Python op zetten.', 'Connect a Pico and put a Python program on it.'],
      ['Een pin als uitgang gebruiken om lampjes aan te sturen, zoals een stoplicht.', 'Use a pin as an output to control lights, like a traffic light.'],
      ['Een pin als ingang gebruiken om een knop te lezen, en tellen hoe vaak je drukt.', 'Use a pin as an input to read a button, and count how often you press.'],
      ['Licht meten met een analoge ingang (ADC) en daar een nachtlampje mee maken.', 'Measure light with an analogue input (ADC) and make a night light with it.'],
      ['De shell gebruiken om te zien wat je programma doet, en zo fouten vinden.', 'Use the shell to see what your program does, and find mistakes that way.'],
    ],
    zo: [
      'Je bouwt het programma op het scherm met blokken en ziet ernaast de Python-code. De Pico, het prikbord en de shell staan er ook, zodat je alles eerst kunt proberen. Daarna zet je dezelfde onderdelen op je echte prikbord.',
      'You build the program on the screen with blocks and see the Python code next to it. The Pico, the board and the shell are shown too, so you can try everything first. Then you put the same parts on your real board.',
    ],
    voorkennis: ['Handig: Het nachtlampje uit Computer bouwen en het begin van Programmeren.', 'Useful: The night light from Build a computer and the start of Programming.'],
    verder: ['esp32'],
    doel: ['Je begrijpt hoe een programma in Python lampjes, knoppen en een sensor op een prikbord bestuurt.', 'You understand how a program in Python controls lights, buttons and a sensor on a breadboard.'],
    kort: ['Je begint met een knipperend lampje op een Raspberry Pi Pico en eindigt met een nachtlampje dat zelf aangaat. Elk hoofdstuk beantwoordt één vraag, en na elk hoofdstuk werkt er iets op je prikbord.', 'You start with a blinking light on a Raspberry Pi Pico and end with a night light that switches on by itself. Every chapter answers one question, and after every chapter something works on your breadboard.'],
    reis: [
      { titel: ['Je weet wat een microcontroller en een pin zijn', 'You know what a microcontroller and a pin are'], hoofdstuk: '22', les: 'verhaal-pico-half-aan' },
      { titel: ['Een stoplicht op je prikbord', 'A traffic light on your breadboard'], hoofdstuk: 'kennen', les: 'stoplicht-pico' },
      { titel: ['Een teller met twee knoppen', 'A counter with two buttons'], hoofdstuk: 'knoppen', les: 'teller-in-de-shell' },
      { titel: ['Een nachtlampje dat zelf aangaat', 'A night light that switches on by itself'], hoofdstuk: 'meten', les: 'nachtlampje-pico' },
    ],
    vragen: {
      '22': ['Hoe zet een computertje op één chip lampjes aan en leest het knoppen?', 'How does a tiny computer on one chip switch lights on and read buttons?'],
      'kennen': ['Hoe zet een programma een pin aan en uit, en hoe zie je wat de Pico doet?', 'How does a program switch a pin on and off, and how do you see what the Pico is doing?'],
      'knoppen': ['Hoe leest een programma of een knop is ingedrukt?', 'How does a program read whether a button is pressed?'],
      'meten': ['Hoe wordt licht een getal, en hoe beslist een programma daarmee?', 'How does light become a number, and how does a program decide with it?'],
    },
  },
  esp32: {
    intro: [
      'Een ESP32 is een bordje met wifi. In dit pad maak je er een slim apparaat van dat in je eigen wifi werkt, zonder cloud of app van een bedrijf. Twee bordjes sturen elkaar een bericht zonder router, een meetbordje slaapt tussendoor diep om stroom te sparen, en het bordje maakt zelf een webpagina, zodat je met je telefoon het licht bedient en ziet hoe licht het in huis is.',
      'An ESP32 is a board with wifi. In this path you turn it into a smart device that works on your own wifi, without a cloud or an app from a company. Two boards send each other a message without a router, a measuring board sleeps deeply in between to save power, and the board makes its own web page, so you control the light with your phone and see how light it is at home.',
    ],
    kun: [
      ['Een ESP32 aansluiten en er een programma in Python op zetten.', 'Connect an ESP32 and put a Python program on it.'],
      ['Een knop laten werken als lichtschakelaar: één keer drukken aan, nog een keer uit.', 'Make a button work like a light switch: press once for on, again for off.'],
      ['Twee bordjes elkaar een bericht laten sturen via radio, zonder router (ESP-NOW).', 'Have two boards send each other a message by radio, without a router (ESP-NOW).'],
      ['Een bordje laten meten en tussendoor diep laten slapen, zodat een batterij lang meegaat.', 'Have a board measure and sleep deeply in between, so a battery lasts long.'],
      ['Het bordje verbinden met je wifi en een eigen webpagina laten maken (webserver).', 'Connect the board to your wifi and have it make its own web page (web server).'],
      ['Een meting op je telefoon laten zien en het apparaat vanaf je telefoon bedienen.', 'Show a measurement on your phone and control the device from your phone.'],
      ['Uitleggen waarom een slim apparaat zonder cloud je privacy beter beschermt.', 'Explain why a smart device without a cloud protects your privacy better.'],
    ],
    zo: [
      'Net als bij de Pico bouw je het programma met blokken en zie je de Python-code ernaast. Op het scherm zie je ook de webpagina die je bordje maakt, zoals je hem straks op je telefoon ziet. Daarna zet je het op je echte ESP32.',
      'Just like with the Pico, you build the program with blocks and see the Python code next to it. On the screen you also see the web page your board makes, as you will later see it on your phone. Then you put it on your real ESP32.',
    ],
    voorkennis: ['Handig: Het nachtlampje uit Computer bouwen. Heb je Pico op het prikbord gedaan, dan herken je veel.', 'Useful: The night light from Build a computer. If you did Pico on the board, you will recognise a lot.'],
    verder: ['netwerk'],
    doel: ['Je begrijpt hoe een slim apparaat op je eigen wifi meet, beslist en een webpagina voor je telefoon maakt.', 'You understand how a smart device on your own wifi measures, decides and makes a web page for your phone.'],
    kort: ['Je begint met een lampje met een aan-uitknop op een ESP32 en eindigt met een slim nachtlampje dat je met je telefoon bedient. Elk hoofdstuk beantwoordt één vraag, en na elk hoofdstuk werkt er iets in huis.', 'You start with a light with an on-off button on an ESP32 and end with a smart night light you control with your phone. Every chapter answers one question, and after every chapter something works at home.'],
    reis: [
      { titel: ['Je weet hoe een bordje op je wifi komt', 'You know how a board joins your wifi'], hoofdstuk: '23', les: 'verhaal-esp32-zuinig-met-stroom' },
      { titel: ['Een deurbel zonder draad tussen twee bordjes', 'A wireless doorbell between two boards'], hoofdstuk: 'kennen', les: 'bericht-esp32' },
      { titel: ['Een lichtmeter die tussendoor diep slaapt', 'A light meter that sleeps deeply in between'], hoofdstuk: 'meten', les: 'zuinig-meten-esp32' },
      { titel: ['Een slim nachtlampje op je telefoon', 'A smart night light on your phone'], hoofdstuk: 'slimhuis', les: 'slim-nachtlampje' },
    ],
    vragen: {
      '23': ['Hoe praat een bordje via je wifi met je telefoon, en waar blijven je gegevens?', 'How does a board talk to your phone through your wifi, and where does your data stay?'],
      'kennen': ['Hoe onthoudt een programma of een lampje aan of uit staat, en hoe stuurt een bordje een ander een bericht?', 'How does a program remember whether a light is on or off, and how does one board send another a message?'],
      'meten': ['Hoe meet een ESP32 licht en gaat zijn batterij toch lang mee?', 'How does an ESP32 measure light and still make its battery last long?'],
      'slimhuis': ['Hoe maakt een klein bordje een webpagina die je telefoon kan openen?', 'How does a small board make a web page your phone can open?'],
    },
  },
  ai: {
    doel: ['Je snapt hoe AI patronen leert, waarom het fouten maakt en hoe je een uitkomst eerlijk controleert.', 'You understand how AI learns patterns, why it makes mistakes and how to check a result fairly.'],
    kort: ['Eerst het verhaal: wat AI doet en waar het op draait. Dan voorspel, train en toets je zelf een model, ontdek je hoe beeldherkenning en taalmodellen werken en maak je een eigen herkenner.', 'First the story: what AI does and what it runs on. Then you predict, train and test a model yourself, find out how image recognition and language models work and make your own recogniser.'],
    intro: [
      'Je begint met het verhaal: waar je AI elke dag tegenkomt, en dat het draait op dezelfde schakelaartjes als elke computer. Kan een computer ook jouw scheve 1 herkennen? Dat probeer je daarna met tekeningen van 0 en 1. Je leert eerst hoe een model voorbeelden gebruikt en waarom je andere tekeningen nodig hebt om het te toetsen. Daarna ontdek je hoe een neuron werkt, hoe netwerken beeld herkennen en hoe een taalmodel tekst aanvult. Je ziet hoe je tijdlijn, je spraakassistent en AI-assistenten werken. Je controleert uitkomsten en traint als eindproject een eigen herkenner.',
      'You start with the story: where you meet AI every day, and that it runs on the same tiny switches as any computer. Can a computer recognise your crooked 1 too? Then you try it with drawings of 0 and 1. First, see how a model uses examples and why you need different drawings to test it. Then find out how a neuron works, how networks recognise images and how a language model continues text. You see how your feed, your voice assistant and AI assistants work. You check results and train your own recogniser as a final project.',
    ],
    kun: [
      ['Vaste regels vergelijken met patronen die een model uit voorbeelden haalt.', 'Compare fixed rules with patterns a model learns from examples.'],
      ['Een model eerlijk toetsen met nieuwe tekeningen, en fouten verklaren.', 'Test a model fairly with new drawings and explain mistakes.'],
      ['Uitleggen hoe gewichten, neuronen en lagen samen een afbeelding herkennen.', 'Explain how weights, neurons and layers work together to recognise a picture.'],
      ['Uitleggen waarom een taalmodel een geloofwaardig maar fout antwoord kan geven, en het antwoord controleren.', 'Explain why a language model can give a plausible but wrong answer, and check the answer.'],
      ['Uitleggen hoe je tijdlijn, spraakherkenning en een AI-assistent werken, en meten of een model eerlijk is voor iedereen.', 'Explain how your feed, speech recognition and an AI assistant work, and measure whether a model is fair to everyone.'],
      ['Een eigen herkenner trainen zonder privégegevens te delen, en uitleggen wat je toets wel en niet bewijst.', 'Train your own recogniser without sharing private data, and explain what your test does and does not prove.'],
    ],
    zo: [
      'Elke les heeft korte kaarten, een proefje en vragen. Alles kan op het scherm. Wil je echt bouwen, maak dan Het neuron of Het neuron met stroomremmen op een prikbord. Wie verder wil, kiest Onder de motorkap van AI: fouten, gewichten, filters, aandacht, beeld maken en AI-code toetsen. De compiler en het besturingssysteem staan bij Computer bouwen in de extra route Van computer tot software.',
      'Each lesson has short cards, an experiment and questions. Everything works on screen. If you want to build physically, make The neuron or The neuron with brakes on a board. For more depth, choose Under the hood of AI: errors, weights, filters, attention, generating images and testing AI code. The compiler and operating system are in Build a computer, in the From computer to software extension.',
    ],
    voorkennis: ['Geen programmeerervaring, account of onderdelen nodig. Heb je Computer bouwen gedaan, dan herken je de poorten en getallen.', 'No coding experience, account or parts needed. If you did Build a computer, you will recognise the gates and numbers.'],
    verder: ['computer', 'netwerk'],
    reis: [
      { titel: ['Je weet wat AI doet, waar het op draait en hoe het ontstond', 'You know what AI does, what it runs on and how it came about'], hoofdstuk: '10-1', les: 'ai-verhaal-van-schaakcomputer-tot-chatbot' },
      { titel: ['Een computer die 0 en 1 leert herkennen', 'A computer that learns to tell 0 from 1'], hoofdstuk: '10-2', les: 'ai-leer-een-cijfer' },
      { titel: ['Je rekent zelf uit wat een neuron beslist', 'You work out yourself what a neuron decides'], hoofdstuk: '10-3', les: 'ai-reken-een-neuron-na' },
      { titel: ['Een netwerk met lagen dat van zijn fouten leert', 'A network with layers that learns from its mistakes'], hoofdstuk: '10-4', les: 'ai-een-netwerk-narekenen' },
      { titel: ['Een netwerk dat getekende cijfers herkent', 'A network that recognises drawn digits'], hoofdstuk: '10-5', les: 'ai-een-cijferherkenner' },
      { titel: ['Je snapt hoe een taalmodel woord voor woord schrijft', 'You understand how a language model writes word by word'], hoofdstuk: '10-6', les: 'ai-een-antwoord-woord-voor-woord' },
      { titel: ['Je snapt waarom een chatbot soms verzint en hoe je dat merkt', 'You understand why a chatbot sometimes makes things up and how to notice'], hoofdstuk: '10-7', les: 'ai-zo-wordt-een-chatbot-gemaakt' },
      { titel: ['Je ziet hoe AI om je heen voor jou kiest en werkt', 'You see how the AI around you chooses and works for you'], hoofdstuk: '10-8', les: 'ai-waar-rekent-ai' },
      { titel: ['Een eigen herkenner die jij hebt getraind', 'Your own recogniser that you trained'], hoofdstuk: '10-9', les: 'ai-eindproject' },
    ],
    vragen: {
      '10-1': ['Wat doet AI eigenlijk, en waar draait het op?', 'What does AI actually do, and what does it run on?'],
      '10-2': ['Hoe zie je of een model met iets nieuws overweg kan?', 'How do you know whether a model can handle something new?'],
      '10-3': ['Hoe weegt een neuron zijn aanwijzingen?', 'How does a neuron weigh its clues?'],
      '10-4': ['Hoe leert een netwerk van een fout?', 'How does a network learn from a mistake?'],
      '10-5': ['Hoe wordt een tekening een voorspelling?', 'How does a drawing become a prediction?'],
      '10-6': ['Hoe kiest een taalmodel het volgende woord?', 'How does a language model choose the next word?'],
      '10-7': ['Waarom is een vloeiende zin niet altijd een goed antwoord?', 'Why is a fluent sentence not always a good answer?'],
      '10-8': ['Waar kom je AI elke dag tegen, en wie houdt het eerlijk en veilig?', 'Where do you meet AI every day, and who keeps it fair and safe?'],
      '10-9': ['Wat blijkt uit de toets van je eigen model?', 'What does the test of your own model show?'],
    },
  },
  samenstellen: {
    intro: [
      'In dit pad zet je zelf een echte pc in elkaar, stap voor stap en veilig. Je oefent alles eerst op het scherm: de processor in de voet, het werkgeheugen in de goede sleuven, de kabels op de goede plek. Daarna start je hem voor het eerst op en installeer je het besturingssysteem. Tot slot zie je hoe een computer langer meegaat: sneller maken, schoonmaken, een nieuwe accu, en wat er met een oud apparaat gebeurt.',
      'In this path you put a real PC together yourself, step by step and safely. You practise everything on the screen first: the processor in the socket, the working memory in the right slots, the cables in the right place. Then you start it for the first time and install the operating system. Finally you see how a computer lasts longer: making it faster, cleaning it, a new battery, and what happens to an old device.',
    ],
    kun: [
      ['Een veilige werkplek inrichten en onderdelen pakken zonder ze kapot te maken (statische elektriciteit).', 'Set up a safe workspace and handle parts without breaking them (static electricity).'],
      ['Een processor, koeler, werkgeheugen en SSD op het moederbord zetten.', 'Fit a processor, cooler, working memory and SSD on the motherboard.'],
      ['Moederbord en voeding in de kast zetten en elke kabel op de goede plek aansluiten.', 'Put the motherboard and power supply in the case and connect each cable in the right place.'],
      ['De pc voor het eerst aanzetten en aan de lampjes zien wat er mis is als hij niet start.', 'Switch the PC on for the first time and tell from the lights what is wrong if it does not start.'],
      ['Een besturingssysteem installeren, in de goede volgorde.', 'Install an operating system, in the right order.'],
      ['Een oude computer sneller en koeler maken, een accu vervangen en een oud apparaat goed wegbrengen.', 'Make an old computer faster and cooler, replace a battery and dispose of an old device properly.'],
    ],
    zo: [
      'Elke les is een praktische klus. Op het scherm pak je het onderdeel en zet je het op de goede plek; Schakel zegt wat er goed gaat en wat mis kan gaan. Bij het echte werk houd je de handleiding van je moederbord erbij. Dit pad noemt geen winkels of prijzen.',
      'Every lesson is a practical job. On the screen you pick up the part and put it in the right place; Schakel tells you what goes well and what can go wrong. For the real work you keep the manual of your motherboard at hand. This path names no shops or prices.',
    ],
    voorkennis: ['Niets. Je leert hier wat elk onderdeel van een pc doet en hoe je hem veilig in elkaar zet.', 'Nothing. Here you learn what each part of a PC does and how to put it together safely.'],
    verder: ['netwerk', 'ai'],
    doel: ['Je begrijpt welk onderdeel van een pc wat doet, omdat je er zelf veilig een in elkaar zet en opstart.', 'You understand which part of a PC does what, because you safely put one together and start it yourself.'],
    kort: ['Je begint met een veilige werkplek en bouwt een pc die opstart en een besturingssysteem heeft. Daarna leer je hoe hij langer meegaat. Je oefent alles eerst op het scherm.', 'You start with a safe workspace and build a PC that starts and has an operating system. Then you learn how to make it last longer. You practise everything on the screen first.'],
    reis: [
      { titel: ['Je weet wat elk onderdeel doet en wat bij elkaar past', 'You know what every part does and what fits together'], hoofdstuk: '24', les: 'verhaal-samenstellen-opstarten' },
      { titel: ['Alle onderdelen zitten in de kast', 'All parts are in the case'], hoofdstuk: '11-1', les: 'pcb-alles-in-de-kast' },
      { titel: ['Je pc start en is klaar voor gebruik', 'Your PC starts and is ready to use'], hoofdstuk: '11-2', les: 'pcb-besturingssysteem-erop' },
      { titel: ['Je houdt een computer langer goed en weet waar hij daarna heen gaat', 'You keep a computer going longer and know where it goes after that'], hoofdstuk: '11-3', les: 'pcb-een-tweede-leven' },
    ],
    vragen: {
      '24': ['Wat doet elk onderdeel van een pc, en waarom past niet alles bij elkaar?', 'What does every part of a PC do, and why does not everything fit together?'],
      '11-1': ['Waar komt elk onderdeel in een pc, en hoe voorkom je schade?', 'Where does each part go in a PC, and how do you avoid damage?'],
      '11-2': ['Wat gebeurt er als een pc voor het eerst aangaat, en waarom heeft hij een besturingssysteem nodig?', 'What happens when a PC switches on for the first time, and why does it need an operating system?'],
      '11-3': ['Hoe houd je een computer langer goed, en wat gebeurt er als hij echt op is?', 'How do you keep a computer going for longer, and what happens when it is truly finished?'],
    },
  },
  netwerk: {
    intro: [
      'Computers praten de hele dag met elkaar. In dit pad zie je hoe dat gaat: van bits over één draad tot pakketjes die via routers de wereld over gaan. Je bouwt zelf een berichtje over de draad op het prikbord. Daarna leer je hoe je jezelf beschermt, met sterke wachtwoorden, versleuteling en een scherp oog voor nepberichten, en hoe sleutels, een portier (firewall), updates en reservekopieën je apparaten beschermen. Dan kijk je in het internet zelf: glasvezel, zeekabels, zendmasten, satellieten en datacenters, en hoe een datacenter blijft werken als er iets kapotgaat. In Onder de motorkap en de Vakroute reken je op Technisch niveau na hoe een geheim lekt zonder dat iemand de versleuteling breekt, hoe je een aanval opmerkt en hoe een pakketje de kortste weg vindt.',
      'Computers talk to each other all day long. In this path you see how: from bits over one wire to packets that travel around the world through routers. You build a message over the wire on the board yourself. Then you learn how to protect yourself, with strong passwords, encryption and a sharp eye for fake messages, and how keys, a doorkeeper (firewall), updates and backups protect your devices. Next you look inside the internet itself: fibre, sea cables, phone masts, satellites and data centres, and how a data centre keeps working when something breaks. In Under the hood and the Specialist route you work out at Technical level how a secret leaks without anyone breaking the encryption, how you notice an attack and how a packet finds the shortest route.',
    ],
    kun: [
      ['Uitleggen hoe een letter als rij bits over één draad gaat, en dat zelf bouwen (schuifregister).', 'Explain how a letter travels over one wire as a row of bits, and build that yourself (shift register).'],
      ['Uitleggen hoe een bericht in pakketjes gaat en aan de andere kant weer heel wordt.', 'Explain how a message is split into packets and becomes whole again at the other end.'],
      ['Uitleggen hoe een pakketje het goede apparaat vindt, met adressen en een router.', 'Explain how a packet finds the right device, with addresses and a router.'],
      ['Uitrekenen hoe sterk een wachtwoord is, en een sterk wachtwoord kiezen.', 'Work out how strong a password is, and choose a strong password.'],
      ['Uitleggen wat versleuteling is en waarom goede versleuteling niet te kraken is.', 'Explain what encryption is and why good encryption cannot be cracked.'],
      ['Nepberichten herkennen voordat je klikt.', 'Recognise fake messages before you click.'],
      ['Een bron en een foto nakijken, en uitleggen wat apps over je weten en wat versleuteling van begin tot eind wel en niet beschermt.', 'Check a source and a photo, and explain what apps know about you and what end-to-end encryption does and does not protect.'],
      ['Uitleggen hoe een vingerafdruk (hash), een sleutelpaar en een certificaat knoeien en meekijken tegenhouden.', 'Explain how a fingerprint (hash), a key pair and a certificate stop tampering and eavesdropping.'],
      ['Je router, wifi en apparaten beschermen met een portier (firewall), tweestapsverificatie en updates.', 'Protect your router, wifi and devices with a doorkeeper (firewall), two-step verification and updates.'],
      ['Uitleggen hoe internet via glasvezel, zeekabels, zendmasten en satellieten reist, en wat er in een datacenter staat.', 'Explain how the internet travels through fibre, sea cables, phone masts and satellites, and what is inside a data centre.'],
    ],
    zo: [
      'Elke les heeft korte uitleg en een proefje op het scherm: je stuurt bits, knipt een bericht in pakketjes, zoekt de weg langs routers, kraakt een geheim bericht. In de bouwles Het berichtje over de draad bouw je met twee blokjes op het prikbord hoe bits na elkaar over één draad gaan.',
      'Every lesson has a short explanation and an experiment on the screen: you send bits, cut a message into packets, find the way past routers, crack a secret message. In the build lesson The message over the wire you build with two blocks on the board how bits go one after another over one wire.',
    ],
    voorkennis: ['Niets. Het helpt als je Geheimtaal van lampjes en Het geheugenvakje uit Computer bouwen kent.', 'Nothing. It helps if you know The secret language of lights and The memory box from Build a computer.'],
    verder: ['esp32', 'ai'],
    doel: ['Je begrijpt hoe berichten over een draad en over het internet reizen, en hoe je jezelf online beschermt.', 'You understand how messages travel over a wire and over the internet, and how you protect yourself online.'],
    kort: ['Je begint met bits over één draad en volgt een bericht tot de andere kant van de wereld. Daarna leer je jezelf en je apparaten beschermen, en zie je hoe zeekabels, zendmasten en datacenters het internet altijd aan houden.', 'You start with bits over one wire and follow a message to the other side of the world. Then you learn to protect yourself and your devices, and see how sea cables, phone masts and data centres keep the internet always on.'],
    reis: [
      { titel: ['Je weet hoe een bericht reist en waar het kwetsbaar is', 'You know how a message travels and where it is vulnerable'], hoofdstuk: '25', les: 'verhaal-netwerk-koper-glas-radio' },
      { titel: ['Je volgt een berichtje van jou naar een ander', 'You follow a message from you to someone else'], hoofdstuk: '13-1', les: 'net-adressen' },
      { titel: ['Je herkent een nepbericht en kiest een sterk wachtwoord', 'You spot a fake message and pick a strong password'], hoofdstuk: '13-2', les: 'net-echt-of-nep' },
      { titel: ['Je kijkt een bron en een foto na, en weet wie wat over jou weet', 'You check a source and a photo, and know who knows what about you'], hoofdstuk: '13-8', les: 'net-van-begin-tot-eind-versleuteld' },
      { titel: ['Je weet hoe sleutels, de portier, updates en reservekopieën je apparaten beschermen', 'You know how keys, the doorkeeper, updates and backups protect your devices'], hoofdstuk: '13-3', les: 'net-ai-om-de-tuin' },
      { titel: ['Je legt uit hoe het internet via glasvezel, zeekabels, masten en satellieten reist, en wat er in een datacenter gebeurt', 'You explain how the internet travels through fibre, sea cables, masts and satellites, and what happens in a data centre'], hoofdstuk: '13-4', les: 'net-de-cloud' },
      { titel: ['Je legt uit hoe een datacenter blijft werken als er een schijf of server kapotgaat', 'You explain how a data centre keeps working when a disk or server breaks'], hoofdstuk: '13-5', les: 'net-een-kopie-dichtbij' },
      { titel: ['Je rekent een sleutelafspraak na en weet hoe tijd, stroom en logboeken een aanval verraden', 'You work out a key agreement and know how time, current and logs give an attack away'], hoofdstuk: '13-6', les: 'net-vak-aanval-in-het-logboek' },
      { titel: ['Je rekent een blok adressen en de kortste weg uit, en volgt hoe TCP een kwijt stukje opnieuw stuurt', 'You work out a block of addresses and the shortest route, and follow how TCP sends a lost piece again'], hoofdstuk: '13-7', les: 'net-vak-tcp-raakt-niets-kwijt' },
    ],
    vragen: {
      '25': ['Hoe reist een bericht over het internet, en wie kan er onderweg meekijken?', 'How does a message travel across the internet, and who can look along on the way?'],
      '13-1': ['Hoe reist een bericht over een draad en over het internet naar het goede apparaat?', 'How does a message travel over a wire and over the internet to the right device?'],
      '13-2': ['Hoe houd je je berichten en je account veilig?', 'How do you keep your messages and your account safe?'],
      '13-8': ['Hoe weet je wat waar is online, en wie weet wat over jou?', 'How do you know what is true online, and who knows what about you?'],
      '13-3': ['Hoe beschermen computers zich tegen knoeien, inbreken en lekken?', 'How do computers protect themselves against tampering, break-ins and holes?'],
      '13-4': ['Hoe komt het internet bij je thuis, en waar draait het eigenlijk?', 'How does the internet reach your home, and where does it actually run?'],
      '13-5': ['Hoe blijft een datacenter werken als er iets kapotgaat?', 'How does a data centre keep working when something breaks?'],
      '13-6': ['Hoe lekt een geheim zonder dat iemand de versleuteling breekt, en hoe merk je een aanval op?', 'How does a secret leak without anyone breaking the encryption, and how do you notice an attack?'],
      '13-7': ['Hoe vindt een pakketje de weg door het internet, en hoe weet je zeker dat alles aankomt?', 'How does a packet find its way through the internet, and how do you know for sure that everything arrives?'],
    },
  },
  apparaten: {
    intro: [
      'Een radio, een telefoon en een tv lijken heel verschillend, maar ze doen hetzelfde: ze zetten een trilling, een golf of licht om in een signaal, sturen het verder en maken er weer geluid of beeld van. In dit pad volg je die weg stap voor stap. Je begint bij geluid: wat het is, hoe je oor het hoort en hoe een luidspreker, een toon en een versterker werken. Daarna zie je hoe geluid getallen wordt, hoe een liedje via het internet in je oor komt, hoe radio, wifi en 5G door de lucht reizen en hoe een camera en een scherm beeld maken. Dan gaat het over energie: hoe een batterij werkt en hoe stroom van zon en wind in je stopcontact komt. Je ziet hoe stroom een motor laat draaien, hoe de magnetron, de koelkast en de wasmachine werken, hoe GPS je plek uitrekent en wat er allemaal in je telefoon zit. In de Vakroute reken je signalen na, met de sommen erbij.',
      'A radio, a phone and a TV look very different, but they do the same thing: they turn a vibration, a wave or light into a signal, send it on and turn it back into sound or pictures. In this path you follow that route step by step. You start with sound: what it is, how your ear hears it and how a loudspeaker, a tone and an amplifier work. Then you see how sound becomes numbers, how a song reaches your ear over the internet, how radio, wifi and 5G travel through the air and how a camera and a screen make pictures. Then it is about energy: how a battery works and how electricity from sun and wind reaches your socket. You see how current makes a motor turn, how the microwave, the fridge and the washing machine work, how GPS works out where you are and what is inside your phone. In the Specialist route you work out signals, with the sums.',
    ],
    kun: [
      ['Uitleggen wat een signaal is en waarom apparaten golven omzetten in getallen.', 'Explain what a signal is and why devices turn waves into numbers.'],
      ['Uitleggen wat geluid is, en wat een toon hoog, laag, hard of zacht maakt.', 'Explain what sound is, and what makes a tone high, low, loud or soft.'],
      ['Een geluidsgolf volgen door je oor, en zeggen hoe je je oren beschermt.', 'Follow a sound wave through your ear, and say how you protect your ears.'],
      ['Uitleggen hoe een luidspreker, een microfoon, een oscillator en een versterker werken.', 'Explain how a loudspeaker, a microphone, an oscillator and an amplifier work.'],
      ['Uitrekenen hoeveel getallen een liedje is, en uitleggen hoe een MP3 en streamen werken.', 'Work out how many numbers a song is, and explain how an MP3 and streaming work.'],
      ['Uitleggen hoe een zender, AM en FM, afstemmen en een ontvanger werken, en waarom wifi en 5G andere frequenties kiezen.', 'Explain how a transmitter, AM and FM, tuning and a receiver work, and why wifi and 5G choose different frequencies.'],
      ['Uitleggen hoe je oog, pixels, kleur uit drie lampjes, een camera en video-inpakken werken.', 'Explain how your eye, pixels, colour from three lights, a camera and video packing work.'],
      ['Uitleggen hoe een tv lijn voor lijn tekent, hoe een LCD- en een OLED-scherm licht maken en hoe een aanraakscherm je vinger vindt.', 'Explain how a TV draws line by line, how an LCD and an OLED screen make light and how a touchscreen finds your finger.'],
      ['Uitleggen hoe een batterij en een accu werken, wat een kilowattuur is en hoe stroom van zon en wind via het net naar je stopcontact komt.', 'Explain how a battery and a rechargeable battery work, what a kilowatt-hour is and how electricity from sun and wind reaches your socket through the grid.'],
      ['Uitleggen hoe stroom een magneet maakt, hoe een motor en een dynamo werken en hoe een stappenmotor en een servo precies naar een stand gaan.', 'Explain how current makes a magnet, how a motor and a dynamo work and how a stepper motor and a servo go exactly to a position.'],
      ['Uitleggen hoe een magnetron, een inductieplaat, een koelkast, een wasmachine en een afstandsbediening werken.', 'Explain how a microwave, an induction hob, a fridge, a washing machine and a remote control work.'],
      ['Uitleggen hoe GPS, sonar en radar afstanden meten, en wat er in je telefoon zit.', 'Explain how GPS, sonar and radar measure distances, and what is inside your phone.'],
    ],
    zo: [
      'Elke les heeft korte uitleg op drie niveaus en een proefje op het scherm: je rekent uit hoe ver het onweer is, maakt een golf na, laat een luidspreker trillen, bouwt een klank uit boventonen en hoort hoe te weinig bits gaan sissen. Bij een paar proefjes hoor je de toon die je maakt. Wil je echt bouwen, maak dan De toonzoemer op een prikbord: een tikker die een toon speelt, die je met een draaiknop hoger of lager draait.',
      'Every lesson has a short explanation at three levels and an experiment on the screen: you work out how far away the storm is, copy a wave, make a loudspeaker vibrate, build a sound from overtones and hear how too few bits start to hiss. In a few experiments you hear the tone you make. If you want to really build, make The tone buzzer on a board: a ticker that plays a tone, which you turn higher or lower with a knob.',
    ],
    voorkennis: ['Niets. Je begint bij het verhaal van wat een signaal is.', 'Nothing. You start with the story of what a signal is.'],
    verder: ['netwerk', 'ai', 'sensoren'],
    doel: ['Je begrijpt hoe een apparaat een trilling, een golf of licht omzet in een signaal, het verstuurt en er weer geluid of beeld van maakt.', 'You understand how a device turns a vibration, a wave or light into a signal, sends it and turns it back into sound or pictures.'],
    kort: ['Je begint met wat een signaal is en volgt geluid, radio en beeld van de bron tot je oor of je scherm. Daarna ontdek je waar je stroom vandaan komt, hoe een motor draait en hoe apparaten in huis, GPS en je telefoon werken.', 'You start with what a signal is and follow sound, radio and pictures from the source to your ear or your screen. Then you find out where your electricity comes from, how a motor turns and how appliances at home, GPS and your phone work.'],
    reis: [
      { titel: ['Je weet wat een signaal is en waarom apparaten met getallen werken', 'You know what a signal is and why devices work with numbers'], hoofdstuk: '28', les: 'verhaal-apparaten-van-golf-naar-getallen' },
      { titel: ['Je legt uit hoe je stem uit een luidspreker komt', 'You explain how your voice comes out of a loudspeaker'], hoofdstuk: '29-1', les: 'app-versterker' },
      { titel: ['Je legt uit hoe een liedje als getallen naar je oor komt', 'You explain how a song reaches your ear as numbers'], hoofdstuk: '29-2', les: 'app-muziek-streamen' },
      { titel: ['Je legt uit hoe je radio één zender uit duizenden golven haalt', 'You explain how your radio picks one station out of thousands of waves'], hoofdstuk: '29-3', les: 'app-afstemmen' },
      { titel: ['Je legt uit hoe wat je ziet een rij getallen wordt', 'You explain how what you see becomes a row of numbers'], hoofdstuk: '29-4', les: 'app-beeld-kleiner-maken' },
      { titel: ['Je legt uit hoe een uitzending als bewegend beeld op je scherm komt', 'You explain how a broadcast reaches your screen as a moving picture'], hoofdstuk: '29-5', les: 'app-van-uitzending-tot-stream' },
      { titel: ['Je legt uit waar je stroom vandaan komt en hoe het net in balans blijft', 'You explain where your electricity comes from and how the grid stays in balance'], hoofdstuk: '29-6', les: 'app-vraag-en-aanbod' },
      { titel: ['Je legt uit hoe stroom beweging wordt, en beweging weer stroom', 'You explain how current becomes movement, and movement current again'], hoofdstuk: '29-7', les: 'app-de-elektrische-fiets-en-auto' },
      { titel: ['Je legt uit hoe apparaten in huis golven, magneten en standen gebruiken', 'You explain how appliances at home use waves, magnets and states'], hoofdstuk: '29-8', les: 'app-de-afstandsbediening' },
      { titel: ['Je legt uit hoe je telefoon weet waar hij is en hoe hij staat', 'You explain how your phone knows where it is and how it sits'], hoofdstuk: '29-9', les: 'app-kompas-en-bewegingsmeter' },
      { titel: ['Je legt uit wat er in je telefoon zit, hoe een foto in je galerij komt en hoe je ermee betaalt', 'You explain what is inside your phone, how a photo gets into your gallery and how you pay with it'], hoofdstuk: '29-10', les: 'app-betalen-met-pas-en-telefoon' },
      { titel: ['Je rekent met decibel, spectrum, filters, bandbreedte en de grens van Shannon', 'You calculate with decibels, spectrum, filters, bandwidth and Shannon’s limit'], hoofdstuk: '29-11', les: 'app-vak-beeld-in-blokjes' },
    ],
    vragen: {
      '28': ['Wat hebben een radio, een telefoon en een tv gemeen?', 'What do a radio, a phone and a TV have in common?'],
      '29-1': ['Hoe wordt een trilling in de lucht een stroom in een draad, en weer terug?', 'How does a vibration in the air become a current in a wire, and back again?'],
      '29-2': ['Hoe past een liedje in een rij nullen en enen?', 'How does a song fit into a row of zeros and ones?'],
      '29-3': ['Hoe kiest je radio één zender uit duizenden golven?', 'How does your radio pick one station out of thousands of waves?'],
      '29-4': ['Hoe wordt wat je ziet een rij getallen?', 'How does what you see become a row of numbers?'],
      '29-5': ['Hoe komt een uitzending als bewegend beeld op je scherm?', 'How does a broadcast reach your screen as a moving picture?'],
      '29-6': ['Waar komt de stroom uit het stopcontact vandaan, en hoe bewaar je hem?', 'Where does the electricity from the socket come from, and how do you store it?'],
      '29-7': ['Hoe laat stroom iets bewegen, en hoe maakt beweging stroom?', 'How does current make something move, and how does movement make current?'],
      '29-8': ['Hoe gebruiken apparaten in huis golven, magneten en standen?', 'How do appliances at home use waves, magnets and states?'],
      '29-9': ['Hoe weet een apparaat waar het is en hoe het staat?', 'How does a device know where it is and how it sits?'],
      '29-10': ['Wat zit er allemaal in je telefoon, en hoe werkt het samen?', 'What is inside your phone, and how does it work together?'],
      '29-11': ['Hoe reken je uit wat een signaal doet, en hoeveel er door een verbinding kan?', 'How do you work out what a signal does, and how much a connection can carry?'],
    },
  },
  beveiliging: {
    intro: [
      'Elk bericht dat je verstuurt, elke betaling en elke keer dat je inlogt, rust op een paar slimme ideeën: een geheim dat in de sleutel zit, rekenwerk dat de ene kant op makkelijk is en de andere kant op bijna onmogelijk, en bewijs dat jij het echt bent. In dit pad leer je die ideeën in alle details. Je begint met het verhaal: welke drie vragen je bij elk bericht stelt, waarom het geheim in de sleutel zit en hoe je bewijst wie je bent. Daarna volg je geheimschrift door de eeuwen heen: van letters verschuiven en het sleutelwoord, via de Enigma en het onkraakbare kladblok, naar echt toeval, DES, AES en hoe je blokken aan elkaar rijgt.',
      'Every message you send, every payment and every time you log in rests on a few clever ideas: a secret that lives in the key, sums that are easy one way and almost impossible the other way, and proof that it is really you. In this path you learn those ideas in full detail. You start with the story: which three questions you ask about every message, why the secret is in the key and how you prove who you are. Then you follow secret writing through the centuries: from shifting letters and the key word, through the Enigma and the unbreakable notepad, to real chance, DES, AES and how you chain blocks together.',
    ],
    kun: [
      ['Bij elk bericht zeggen of het om geheimhouden, niet knoeien of bewijzen wie het is gaat.', 'Say for every message whether it is about keeping it secret, not tampering or proving who it is.'],
      ['Uitleggen waarom een goed geheim in de sleutel zit en niet in de werkwijze.', 'Explain why a good secret lives in the key and not in the method.'],
      ['Een sleutelwoord vinden met het tellen van letters, en uitleggen hoe de Enigma gekraakt werd.', 'Find a key word by counting letters, and explain how the Enigma was cracked.'],
      ['Uitleggen waarom het kladblok onkraakbaar is en waarom een sleutel echt toeval nodig heeft.', 'Explain why the notepad cannot be cracked and why a key needs real chance.'],
      ['Een mini-DES met de hand heen en terug rekenen, en uitleggen hoe AES een blok husselt en vervangt.', 'Work a mini DES forwards and back by hand, and explain how AES shuffles and replaces a block.'],
      ['Uitleggen waarom je blokken niet los mag versleutelen, en wat CBC, CTR en GCM anders doen.', 'Explain why you must not encrypt blocks separately, and what CBC, CTR and GCM do differently.'],
    ],
    zo: [
      'Elke les heeft korte uitleg op drie niveaus en een proefje op het scherm: je zoekt een sleutelwoord, schuift een bekend woord langs een Enigma-bericht, laat één geheimtekst twee woorden zeggen, voorspelt een slechte toevalsmaker, rekent een mini-DES terug, ziet het lawine-effect en ontdekt waarom een versleuteld plaatje je kan verraden. Je hebt geen spullen nodig.',
      'Every lesson has a short explanation at three levels and an experiment on the screen: you look for a key word, slide a known word along an Enigma message, make one secret text say two words, predict a bad random maker, work a mini DES backwards, see the avalanche effect and find out why an encrypted picture can give you away. You need no parts.',
    ],
    voorkennis: ['Niets. Je begint bij het verhaal van wat beveiligen is. Heb je het pad Netwerk en veiligheid gedaan, dan ken je al het slotje en het sleutelpaar.', 'Nothing. You start with the story of what securing means. If you did the path Network and safety, you already know the padlock and the key pair.'],
    verder: ['netwerk', 'ai', 'computer'],
    doel: ['Je begrijpt hoe versleuteling echt werkt, van geheimschrift tot AES, en waarom een goed geheim in de sleutel zit.', 'You understand how encryption really works, from secret writing to AES, and why a good secret lives in the key.'],
    kort: ['Je begint met drie vragen bij elk bericht en waarom het geheim in de sleutel zit. Daarna volg je geheimschrift van Caesar en de Enigma tot DES en AES, en zie je hoe je blokken veilig aan elkaar rijgt.', 'You start with three questions about every message and why the secret is in the key. Then you follow secret writing from Caesar and the Enigma to DES and AES, and see how to chain blocks together safely.'],
    reis: [
      { titel: ['Je weet welke drie vragen je bij elk bericht stelt', 'You know which three questions to ask about every message'], hoofdstuk: '36', les: 'verhaal-beveiliging-wie-ben-jij' },
      { titel: ['Je legt uit hoe AES een blok versleutelt en hoe je blokken veilig aan elkaar rijgt', 'You explain how AES encrypts a block and how to chain blocks together safely'], hoofdstuk: '35-1', les: 'bev-blokken-aan-elkaar' },
    ],
    vragen: {
      '36': ['Wat wil je eigenlijk beschermen als je een bericht beveiligt?', 'What do you actually want to protect when you secure a message?'],
      '35-1': ['Hoe maak je een bericht onleesbaar voor iedereen zonder de sleutel?', 'How do you make a message unreadable for everyone without the key?'],
    },
  },
};
