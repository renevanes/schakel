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
      'Bij elke les lees je eerst kort wat je maakt en waarom. Dan bouw je het stap voor stap op het scherm, en als je wilt ook met echte onderdelen. Schakel rekent na of je schakeling klopt. Na een paar lessen haal je een mijlpaal: dan werkt er iets echts. Bij de extra routes laat Van computer tot software zien hoe woorden opdrachten worden en je laptop apps tegelijk draait. Rekenen met lampjes laat op het scherm zien hoe lampjes plus, min, keer en delen. Bij Eigen chips bouw je wat er in een blokje zit; Nog dieper laat zien hoe onderdelen gemaakt worden. De Vakroute rekent op Technisch niveau na wat je bouwde, zoals een vakopleiding elektronica dat doet.',
      'In every lesson you first read briefly what you make and why. Then you build it step by step on the screen, and if you like with real parts too. Schakel checks whether your circuit works. After a few lessons you reach a milestone: then something real works. In the extensions, From computer to software shows how words become instructions and your laptop runs apps side by side. Calculating with lights shows how lights add, subtract, multiply and divide. In Own chips you build what is inside a block; Even deeper explains how parts are made. The Specialist route works out at Technical level what you built, the way a vocational electronics course does.',
    ],
    voorkennis: ['Niets. Je begint bij nul, met het verhaal van wat een computer doet.', 'Nothing. You start from zero, with the story of what a computer does.'],
    verder: ['ai', 'netwerk', 'samenstellen', 'programmeren'],
    doel: ['Je begrijpt hoe een computer werkt, van stroom tot programma, omdat je hem stap voor stap zelf bouwt.', 'You understand how a computer works, from current to program, because you build one yourself, step by step.'],
    kort: [
      'Je begint met één lampje en eindigt met een 8-bit computer die jouw programma uitvoert. Elk hoofdstuk beantwoordt één vraag, en na elk hoofdstuk werkt er iets echts.',
      'You start with one light and end with an 8-bit computer that runs your program. Every chapter answers one question, and after every chapter something real works.',
    ],
    reis: [
      { titel: ['Je weet wat een computer doet', 'You know what a computer does'], hoofdstuk: '15', les: 'verhaal-jouw-reis' },
      { titel: ['Je spullen en je prikbord zijn klaar', 'Your parts and your board are ready'], hoofdstuk: '0', les: 'het-prikbord' },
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
      '16': ['Hoe worden woorden opdrachten en hoe laat je één processor apps delen?', 'How do words become instructions and how do apps share one processor?'],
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
  },
  robots: {
    intro: [
      'Een robot is een computer die meet, beslist en beweegt. In dit pad programmeer je een robotauto op een micro:bit. Je leert hem rijden, draaien, op tijd stoppen voor een muur en een zwarte lijn volgen. Als eindproject maak je een bezorgrobot die zelf zijn pakketje vindt.',
      'A robot is a computer that measures, decides and moves. In this path you program a robot car on a micro:bit. You teach it to drive, turn, stop in time before a wall and follow a black line. As a final project you make a delivery robot that finds its own parcel.',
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
  },
  sensoren: {
    intro: [
      'Slimme apparaten in huis meten iets en zetten dan zelf iets aan. In dit pad bouw je dat met een micro:bit en een paar losse onderdelen: een vochtmeter, een ventilator die aangaat als het warm is, een slagboom, een plant die zichzelf water geeft en een deuralarm met codeslot.',
      'Smart devices at home measure something and then switch something on by themselves. In this path you build that with a micro:bit and a few loose parts: a moisture meter, a fan that switches on when it is warm, a barrier, a plant that waters itself and a door alarm with a code lock.',
    ],
    kun: [
      ['Een sensor aansluiten en de meting lezen, zoals vocht, warmte en een deurcontact.', 'Connect a sensor and read the measurement, like moisture, warmth and a door contact.'],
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
  },
  esp32: {
    intro: [
      'Een ESP32 is een bordje met wifi. In dit pad maak je er een slim apparaat van dat in je eigen wifi werkt, zonder cloud of app van een bedrijf. Het bordje maakt zelf een webpagina, zodat je met je telefoon het licht bedient en ziet hoe licht het in huis is.',
      'An ESP32 is a board with wifi. In this path you turn it into a smart device that works on your own wifi, without a cloud or an app from a company. The board makes its own web page, so you control the light with your phone and see how light it is at home.',
    ],
    kun: [
      ['Een ESP32 aansluiten en er een programma in Python op zetten.', 'Connect an ESP32 and put a Python program on it.'],
      ['Een knop laten werken als lichtschakelaar: één keer drukken aan, nog een keer uit.', 'Make a button work like a light switch: press once for on, again for off.'],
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
      { titel: ['Mijn eerste toets', 'My first test'], hoofdstuk: '10-2', les: 'ai-leer-een-cijfer' },
      { titel: ['Een neuron laten leren', 'Train a neuron'], hoofdstuk: '10-3', les: 'ai-leren-van-voorbeelden' },
      { titel: ['Een herkenner', 'A recogniser'], hoofdstuk: '10-4', les: 'ai-een-cijferherkenner' },
      { titel: ['Een taalmodel controleren', 'Check a language model'], hoofdstuk: '10-5', les: 'ai-geheugen-en-verzinnen' },
      { titel: ['AI om je heen doorzien', 'See through the AI around you'], hoofdstuk: '10-6', les: 'ai-assistenten-die-zelf-doen' },
      { titel: ['Mijn eigen model', 'My own model'], hoofdstuk: '10-7', les: 'ai-eindproject' },
    ],
    vragen: {
      '10-1': ['Wat doet AI eigenlijk, en waar draait het op?', 'What does AI actually do, and what does it run on?'],
      '10-2': ['Hoe zie je of een model met iets nieuws overweg kan?', 'How do you know whether a model can handle something new?'],
      '10-3': ['Wat leert een model van voorbeelden?', 'What does a model learn from examples?'],
      '10-4': ['Hoe wordt een tekening een voorspelling?', 'How does a drawing become a prediction?'],
      '10-5': ['Waarom is een vloeiende zin niet altijd een goed antwoord?', 'Why is a fluent sentence not always a good answer?'],
      '10-6': ['Waar kom je AI elke dag tegen, en wie houdt het eerlijk en veilig?', 'Where do you meet AI every day, and who keeps it fair and safe?'],
      '10-7': ['Wat blijkt uit de toets van je eigen model?', 'What does the test of your own model show?'],
    },
  },
  samenstellen: {
    intro: [
      'In dit pad zet je zelf een echte pc in elkaar, stap voor stap en veilig. Je oefent alles eerst op het scherm: de processor in de voet, het werkgeheugen in de goede sleuven, de kabels op de goede plek. Daarna start je hem voor het eerst op en installeer je het besturingssysteem.',
      'In this path you put a real PC together yourself, step by step and safely. You practise everything on the screen first: the processor in the socket, the working memory in the right slots, the cables in the right place. Then you start it for the first time and install the operating system.',
    ],
    kun: [
      ['Een veilige werkplek inrichten en onderdelen pakken zonder ze kapot te maken (statische elektriciteit).', 'Set up a safe workspace and handle parts without breaking them (static electricity).'],
      ['Een processor, koeler, werkgeheugen en SSD op het moederbord zetten.', 'Fit a processor, cooler, working memory and SSD on the motherboard.'],
      ['Moederbord en voeding in de kast zetten en elke kabel op de goede plek aansluiten.', 'Put the motherboard and power supply in the case and connect each cable in the right place.'],
      ['De pc voor het eerst aanzetten en aan de lampjes zien wat er mis is als hij niet start.', 'Switch the PC on for the first time and tell from the lights what is wrong if it does not start.'],
      ['Een besturingssysteem installeren, in de goede volgorde.', 'Install an operating system, in the right order.'],
    ],
    zo: [
      'Elke les is een praktische klus. Op het scherm pak je het onderdeel en zet je het op de goede plek; Schakel zegt wat er goed gaat en wat mis kan gaan. Bij het echte werk houd je de handleiding van je moederbord erbij. Dit pad noemt geen winkels of prijzen.',
      'Every lesson is a practical job. On the screen you pick up the part and put it in the right place; Schakel tells you what goes well and what can go wrong. For the real work you keep the manual of your motherboard at hand. This path names no shops or prices.',
    ],
    voorkennis: ['Niets. Het helpt als je het hoofdstuk Van jouw computer naar je laptop uit Computer bouwen kent: daar leer je wat elk onderdeel doet.', 'Nothing. It helps if you know the chapter From your computer to your laptop from Build a computer: there you learn what each part does.'],
    verder: ['netwerk', 'ai'],
  },
  netwerk: {
    intro: [
      'Computers praten de hele dag met elkaar. In dit pad zie je hoe dat gaat: van bits over één draad tot pakketjes die via routers de wereld over gaan. Je bouwt zelf een berichtje over de draad op het prikbord. Daarna leer je hoe je jezelf beschermt: met sterke wachtwoorden, versleuteling en een scherp oog voor nepberichten.',
      'Computers talk to each other all day long. In this path you see how: from bits over one wire to packets that travel around the world through routers. You build a message over the wire on the board yourself. Then you learn how to protect yourself: with strong passwords, encryption and a sharp eye for fake messages.',
    ],
    kun: [
      ['Uitleggen hoe een letter als rij bits over één draad gaat, en dat zelf bouwen (schuifregister).', 'Explain how a letter travels over one wire as a row of bits, and build that yourself (shift register).'],
      ['Uitleggen hoe een bericht in pakketjes gaat en aan de andere kant weer heel wordt.', 'Explain how a message is split into packets and becomes whole again at the other end.'],
      ['Uitleggen hoe een pakketje het goede apparaat vindt, met adressen en een router.', 'Explain how a packet finds the right device, with addresses and a router.'],
      ['Uitrekenen hoe sterk een wachtwoord is, en een sterk wachtwoord kiezen.', 'Work out how strong a password is, and choose a strong password.'],
      ['Uitleggen wat versleuteling is en waarom goede versleuteling niet te kraken is.', 'Explain what encryption is and why good encryption cannot be cracked.'],
      ['Nepberichten herkennen voordat je klikt.', 'Recognise fake messages before you click.'],
    ],
    zo: [
      'Elke les heeft korte uitleg en een proefje op het scherm: je stuurt bits, knipt een bericht in pakketjes, zoekt de weg langs routers, kraakt een geheim bericht. In de bouwles Het berichtje over de draad bouw je met twee blokjes op het prikbord hoe bits na elkaar over één draad gaan.',
      'Every lesson has a short explanation and an experiment on the screen: you send bits, cut a message into packets, find the way past routers, crack a secret message. In the build lesson The message over the wire you build with two blocks on the board how bits go one after another over one wire.',
    ],
    voorkennis: ['Niets. Het helpt als je Geheimtaal van lampjes en Het geheugenvakje uit Computer bouwen kent.', 'Nothing. It helps if you know The secret language of lights and The memory box from Build a computer.'],
    verder: ['esp32', 'ai'],
  },
};
