import { les } from '../../les.ts';

export default les({
  slug: "verhaal-pico-python",
  titel: ["Opdrachten in woorden: Python", "Instructions in words: Python"],
  doel: ["Ontdek hoe een programma in Python een lampje laat knipperen, en hoe je met de shell ziet wat de Pico doet.", "Discover how a program in Python makes a light blink, and how you see what the Pico is doing with the shell."],
  leer: ["MicroPython is Python voor kleine bordjes. Je schrijft regels tekst; de Pico voert ze van boven naar beneden uit. In de shell zie je wat er gebeurt en kun je zelf een opdracht typen.", "MicroPython is Python for small boards. You write lines of text; the Pico carries them out from top to bottom. In the shell you see what happens and can type an instruction yourself."],
  kaarten: [
    {
      kop: ["Een programma is tekst", "A program is text"],
      tekst: ["Op de Pico schrijf je het programma in Python. Dat zijn regels met Engelse woorden, zoals sleep voor wachten. De Pico leest de regels één voor één en doet wat er staat. Je hoeft niets te vertalen: dat doet de Pico zelf. Wel is hij streng: vergeet je een haakje, dan stopt hij en zegt hij op welke regel. Kopieer in het begin gerust een voorbeeld en verander daarna steeds één ding. Zo zie je wat elke regel doet.", "On the Pico you write the program in Python. Those are lines with English words, like sleep for waiting. The Pico reads the lines one by one and does what they say. You do not need to translate anything: the Pico does that itself. It is strict, though: if you forget a bracket, it stops and tells you on which line. At first, feel free to copy an example and then change one thing at a time. That way you see what each line does."],
      bouwer: ["MicroPython is een kleine versie van Python die op de Pico zelf draait. Je zet een bestand main.py op de Pico; zodra hij stroom krijgt, voert hij dat bestand regel voor regel uit. Inspringen (spaties vooraan) laat zien welke regels bij een herhaling horen.", "MicroPython is a small version of Python that runs on the Pico itself. You put a file main.py on the Pico; as soon as it gets power, it runs that file line by line. Indentation (spaces at the start) shows which lines belong to a loop."],
      maker: ["MicroPython vertaalt je tekst op de Pico naar bytecode en voert die uit in een vertaler. Dat is trager dan C, maar je kunt direct regels uitproberen. De module machine geeft toegang tot pinnen: Pin(15, Pin.OUT) maakt GP15 een uitgang.", "MicroPython compiles your text on the Pico into bytecode and runs it in an interpreter. That is slower than C, but you can try lines directly. The machine module gives access to pins: Pin(15, Pin.OUT) makes GP15 an output."]
    },
    {
      kop: ["De shell: praat met de Pico", "The shell: talk to the Pico"],
      tekst: ["De shell is een venster waarin de Pico terugpraat. Laat je programma een getal of een zin printen, dan zie je dat in de shell. Je kunt er ook zelf een opdracht in typen, en de Pico voert hem meteen uit. Het is de beste plek om uit te zoeken wat er misgaat. Laat het programma bijvoorbeeld printen wat een sensor meet, dan weet je of de meting niet klopt of de regel die er iets mee doet.", "The shell is a window in which the Pico talks back. If your program prints a number or a sentence, you see it in the shell. You can also type an instruction there yourself, and the Pico carries it out at once. It is the best place to find out what is going wrong. Let the program print what a sensor measures, for example, and you know whether the measurement is wrong or the line that uses it."],
      bouwer: ["Via de USB-kabel stuurt de Pico tekst naar je computer. Met print laat je zien wat een variabele is of welke knop is ingedrukt. Zo vind je fouten: je ziet precies waar het programma is en wat het denkt.", "Through the USB cable the Pico sends text to your computer. With print you show what a variable is or which button is pressed. That is how you find mistakes: you see exactly where the program is and what it thinks."],
      maker: ["De shell is een REPL (lees, voer uit, toon, herhaal) over een seriële verbinding via USB. Een foutmelding toont het regelnummer en het soort fout. Print-regels zijn de eenvoudigste manier om de toestand van een programma te volgen.", "The shell is a REPL (read, evaluate, print, loop) over a serial connection through USB. An error message shows the line number and the kind of error. Print lines are the simplest way to follow the state of a program."]
    },
    {
      kop: ["Blokken en Python naast elkaar", "Blocks and Python side by side"],
      tekst: ["In de lessen bouw je het programma met blokken, en ernaast staat meteen dezelfde Python-code. Zo leer je de taal lezen terwijl je bouwt. Later kun je de tekst ook zelf typen. Het is als een film met ondertiteling: je volgt het verhaal, en intussen leer je vanzelf woorden. Je hoeft ze niet uit je hoofd te leren. Na een paar programma’s herken je de regels die steeds terugkomen.", "In the lessons you build the program with blocks, and right next to it is the same Python code. That way you learn to read the language while you build. Later you can type the text yourself too. It is like a film with subtitles: you follow the story and pick up words along the way. You do not have to learn them by heart. After a few programs you recognise the lines that keep coming back."],
      bouwer: ["Elk blok hoort bij één of een paar regels Python. Een herhaalblok wordt while True, een als-danblok wordt if. Omdat je beide ziet, herken je de patronen en kun je straks code van anderen lezen en aanpassen.", "Every block belongs to one or a few lines of Python. A repeat block becomes while True, an if-then block becomes if. Because you see both, you recognise the patterns and can soon read and change other people’s code."],
      maker: ["De blokken zijn een andere weergave van dezelfde code: een blok in een herhaalblok wordt ingesprongen tekst onder while True. Wie de structuur leest, kan ook voorbeelden uit de MicroPython-documentatie en van AI-assistenten beoordelen en aanpassen.", "The blocks are another view of the same code: a block inside a repeat block becomes indented text under while True. Whoever reads the structure can also judge and adapt examples from the MicroPython documentation and from AI assistants."]
    },
    {
      kop: ["Een voorbeeld: een knipperlicht", "An example: a blinking light"],
      tekst: ["Een knipperlicht in Python is maar een paar regels. Eerst zeg je dat pin 15 een uitgang is, en je geeft hem de naam lampje. Dan komt een herhaling: lampje aan, wacht een halve seconde, lampje uit, wacht een halve seconde. De Pico doet die vier opdrachten steeds opnieuw, zolang hij stroom heeft. Maak je het wachten korter, dan knippert het sneller.", "A blinking light in Python is only a few lines. First you say that pin 15 is an output, and you give it the name light. Then comes a repeat: light on, wait half a second, light off, wait half a second. The Pico does those four instructions again and again, as long as it has power. If you make the wait shorter, it blinks faster."],
      bouwer: ["Pin, on, off en sleep zijn namen die MicroPython al kent. lampje is een naam die jij kiest: een variabele die nu bij pin 15 hoort. Alles wat ingesprongen onder while True staat, hoort bij de herhaling.", "Pin, on, off and sleep are names MicroPython already knows. light is a name you choose: a variable that now belongs to pin 15. Everything indented under while True belongs to the repeat."],
      maker: ["Pin(15, Pin.OUT) maakt van GP15 een uitgang; on() zet hem hoog. sleep(0.5) houdt de processor een halve seconde bezig met wachten. Wil je tussendoor ook een knop lezen, dan kijk je met ticks_ms() hoe lang het geleden is, in plaats van stil te wachten.", "Pin(15, Pin.OUT) makes GP15 an output; on() sets it high. sleep(0.5) keeps the processor busy waiting for half a second. If you also want to read a button in between, you check with ticks_ms() how long ago it was, instead of waiting idly."]
    },
    {
      kop: ["Een foutmelding lezen", "Reading an error message"],
      tekst: ["Typ je Sleep met een hoofdletter, dan stopt de Pico en zegt de shell: NameError op regel 6. Dat klinkt eng, maar het is hulp. De Pico vertelt welke regel hij niet snapt en waarom. Python let op elke letter, ook op hoofdletters en op de spaties aan het begin van een regel. Begin dus bij het regelnummer en kijk daar, of één regel erboven. Ook wie al jaren programmeert, krijgt elke dag zulke meldingen.", "Type Sleep with a capital letter and the Pico stops and the shell says: NameError on line 6. That sounds scary, but it is help. The Pico tells you which line it does not understand and why. Python pays attention to every letter, including capitals and the spaces at the start of a line. So start at the line number and look there, or one line above. Even people who have programmed for years get such messages every day."],
      bouwer: ["Een NameError betekent: deze naam ken ik niet. Een SyntaxError: deze zin klopt niet volgens de regels van de taal. Een IndentationError: de regels springen niet goed in. Lees altijd eerst het regelnummer, en kijk dan ook naar de regel erboven.", "A NameError means: I do not know this name. A SyntaxError: this sentence does not follow the rules of the language. An IndentationError: the lines are not indented correctly. Always read the line number first, and then also look at the line above it."],
      maker: ["Python geeft bij een fout een traceback: de rij aanroepen die tot de fout leidde, met de laatste onderaan. Ging het mis in een functie, dan zie je zowel waar de functie werd aangeroepen als de regel erin waar het misging. Onderaan staan altijd het soort fout en een korte uitleg.", "On an error Python gives a traceback: the chain of calls that led to the error, with the last one at the bottom. If it went wrong inside a function, you see both where the function was called and the line inside it where it went wrong. At the bottom there is always the kind of error and a short explanation."]
    }
  ],
  proef: {
    w: "pv-knipper",
    kop: ["Een knipperlicht op volgorde", "A blinking light in order"],
    tekst: ["Dit zijn de regels van een knipperprogramma, in gewone woorden. Tik ze aan in de volgorde waarin ze in Python staan.", "These are the lines of a blink program, in plain words. Tap them in the order in which they are in Python."],
    opdracht: ["Zet alle zes de regels in de goede volgorde.", "Put all six lines in the right order."]
  },
  vragen: [
    {
      q: ["Wanneer begint een programma op de Pico?", "When does a program on the Pico start?"],
      opts: [
        ["Zodra hij stroom krijgt", "As soon as it gets power"],
        ["Als je op het scherm van de Pico tikt", "When you tap the Pico’s screen"],
        ["Pas na een uur opwarmen", "Only after an hour of warming up"],
        ["Als je het programma uitprint", "When you print the program on paper"]
      ],
      a: 0,
      why: ["Het bestand main.py start vanzelf als de Pico stroom krijgt. Een scherm heeft hij niet.", "The file main.py starts by itself when the Pico gets power. It has no screen."]
    },
    {
      q: ["Waarvoor gebruik je de shell?", "What do you use the shell for?"],
      opts: [
        ["Kijken wat je programma print", "Seeing what your program prints"],
        ["Zelf een opdracht typen die de Pico meteen uitvoert", "Typing a command yourself that the Pico runs at once"],
        ["De Pico opladen terwijl hij werkt", "Charging the Pico while it works"],
        ["De lampjes op het bordje feller maken", "Making the lights on the board brighter"]
      ],
      a: [0, 1],
      why: ["In de shell praat de Pico terug: daar zie je wat het programma print, en je kunt er zelf een opdracht in typen. Met stroom en lampjes heeft de shell niets te maken.", "In the shell the Pico talks back: there you see what the program prints, and you can type a command into it yourself. The shell has nothing to do with power or lights."],
      kind: "multiple"
    },
    {
      q: ["Je wilt dat een lampje blijft knipperen. Wat heb je nodig?", "You want a light to keep blinking. What do you need?"],
      opts: [
        ["Een herhaling met aan, wachten, uit, wachten", "A loop with light on, wait, off, wait"],
        ["Alleen een regel die het lampje aanzet", "Only a line that switches the light on"],
        ["Een tweede Pico die het lampje uitzet", "A second Pico that switches the light off"],
        ["Een grotere stroomrem, zodat het lampje flikkert", "A bigger brake, so the light flickers"]
      ],
      a: 0,
      why: ["Zonder herhaling knippert het één keer. In de herhaling gaat het steeds opnieuw aan en uit.", "Without a loop it blinks once. Inside the loop it goes on and off again and again."]
    }
  ],
  kern: [
    ["MicroPython is Python voor kleine bordjes.", "MicroPython is Python for small boards."],
    ["Je schrijft regels tekst, en de Pico voert ze van boven naar beneden uit.", "You write lines of text, and the Pico runs them from top to bottom."],
    ["In de shell zie je wat er gebeurt en kun je zelf een opdracht typen.", "In the shell you see what happens and can type an instruction yourself."]
  ]
});
