import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "de-vinger-die-aanwijst",
  titel: ["De vinger die aanwijst", "The pointing finger"],
  sub: ["De programmateller", "The program counter"],
  icoon: "register",
  les: "de-programmateller",
  kaarten: [
    {
      kop: ["Een vinger langs de regels", "A finger along the lines"],
      tekst: ["Lees je een recept, dan wijst je vinger de regel aan waar je bent. In een computer doet de programmateller dat: hij wijst de plek in het geheugen aan die aan de beurt is. Word je gestoord, dan weet je dankzij die vinger waar je verder moet. De teller zelf weet niet wat er op die plek staat; hij onthoudt alleen het nummer.", "When you read a recipe, your finger points at the line you are on. In a computer the program counter does that: it points at the place in the memory whose turn it is. If someone interrupts you, that finger tells you where to go on. The counter itself does not know what is in that place; it only remembers the number."]
    },
    {
      kop: ["Elke tik één verder", "One on at every tick"],
      tekst: ["Bij elke tik telt de teller één op. De chip laat dan het getal van de volgende plek zien. Na plek 15 begint hij weer bij 0. Een kilometerteller in een auto doet net zoiets: na 999 begint hij weer bij 000. De teller heeft hier vier lampjes, en daarmee kun je nu eenmaal niet verder dan 15. Zo leest hij de plekken netjes op volgorde.", "At every tick the counter adds one. The chip then shows the number of the next place. After place 15 it starts at 0 again. An old mileage counter in a car does something similar: after 999 it starts at 000 again. The counter here has four lights, and with those you simply cannot go beyond 15. So it reads the places neatly in order."]
    },
    {
      kop: ["Wie kiest de plek?", "Who chooses the place?"],
      tekst: ["Een kiezer laat één van twee ingangen door. Met het draadje Teller op 0 kies jij de plek, om een programma in te typen. Op 1 kiest de teller, om het programma te lezen. Het is net een wissel bij het spoor: er liggen twee sporen, maar er komt er maar één uit. Eerst rijd je er zelf overheen met je opdrachten, daarna neemt de teller het over.", "A chooser lets one of two inputs through. With the Counter wire on 0 you choose the place, to type in a program. On 1 the counter chooses, to read the program. It is just like points on a railway: two tracks come in, but only one goes out. First you use it yourself with your instructions, then the counter takes over."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap", "Step by step"],
      tekst: ["De teller staat op 3, de chip laat plek 3 zien. Tik: de teller wordt 4 en je ziet plek 4. Zo lees je het geheugen van boven naar beneden, zonder zelf een adres te kiezen. Vergeet je om de teller eerst op 0 te zetten, dan begint hij ergens middenin, en klopt er van het programma niets. Daarom heeft bijna elke computer een knop om opnieuw te beginnen.", "The counter is at 3, the chip shows place 3. Tick: the counter becomes 4 and you see place 4. That way you read the memory from top to bottom without choosing an address yourself. If you forget to set the counter to 0 first, it starts somewhere in the middle, and nothing of the program is right. That is why nearly every computer has a button to start again."]
    },
    {
      kop: ["In je laptop", "In your laptop"],
      tekst: ["Ook je laptop heeft een programmateller. Hij wijst naar een plek in een werkgeheugen met miljarden plekken. Open je een app, dan springt de teller naar de eerste opdracht van die app. Heb je meerdere apps open, dan onthoudt de computer voor elke app waar hij gebleven was. Hij springt zo snel heen en weer dat het lijkt alsof alles tegelijk loopt.", "Your laptop has a program counter too. It points to a place in a working memory with billions of places. When you open an app, the counter jumps to the first instruction of that app. If you have several apps open, the computer remembers for each one where it had got to. It jumps back and forth so fast that everything seems to run at the same time."]
    }
  ],
  vragen: [
    {
      q: ["De teller staat op 6. Je geeft twee tikken. Waar staat hij nu?", "The counter is at 6. You give two ticks. Where is it now?"],
      opts: [
        ["8", "8"],
        ["7", "7"],
        ["6", "6"],
        ["0", "0"]
      ],
      a: 0,
      why: ["Elke tik één verder: 7, dan 8.", "One on at every tick: 7, then 8."]
    },
    {
      q: ["De teller staat op 15. Je geeft één tik. Waar staat hij nu?", "The counter is at 15. You give one tick. Where is it now?"],
      opts: [
        ["0", "0"],
        ["16", "16"],
        ["15", "15"],
        ["14", "14"]
      ],
      a: 0,
      why: ["Vier lampjes gaan tot 15. Daarna begint hij weer bij 0.", "Four lights go up to 15. After that it starts at 0 again."]
    },
    {
      q: ["Wat doet de kiezer?", "What does the chooser do?"],
      opts: [
        ["Hij laat één van twee ingangen door", "It lets one of two inputs through"],
        ["Hij telt op", "It adds up"],
        ["Hij onthoudt een getal", "It remembers a number"],
        ["Hij kiest de grootste van de twee getallen", "It picks the larger of the two numbers"]
      ],
      a: 0,
      why: ["De 74HC157 kiest: jouw draadjes of de teller.", "The 74HC157 chooses: your wires or the counter."]
    }
  ],
  kern: [
    ["De programmateller wijst de plek aan van de opdracht die nu aan de beurt is.", "The program counter points to the place of the instruction that is next."],
    ["Bij elke tik telt hij één op.", "At each tick it adds one."],
    ["Een kiezer laat jou de plek kiezen om een programma in te typen.", "A selector lets you choose the place to type in a program."]
  ]
});
