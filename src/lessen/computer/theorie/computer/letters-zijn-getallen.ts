import { theorie } from '../../../theorie';

export default theorie({
  slug: "letters-zijn-getallen",
  titel: ["Letters zijn getallen", "Letters are numbers"],
  sub: ["Het lettervenster", "The letter window"],
  icoon: "cpu",
  les: "het-lettervenster",
  kaarten: [
    {
      kop: ["Een nummer per letter", "A number per letter"],
      tekst: ["Voor een computer is een letter een getal. A is 65, B is 66, H is 72, een spatie is 32. Die lijst heet ASCII.", "To a computer a letter is a number. A is 65, B is 66, H is 72, a space is 32. That list is called ASCII."]
    },
    {
      kop: ["Een scherm met een eigen chipje", "A screen with its own chip"],
      tekst: ["Het lettervenster heeft een chipje dat bij elk getal de letter tekent, en onthoudt waar de volgende letter komt.", "The letter window has a little chip that draws the letter for every number, and remembers where the next letter goes."]
    },
    {
      kop: ["Letter of commando", "Letter or command"],
      tekst: ["Met RS hoog is het getal een letter. Met RS laag is het een commando: 12 zet het scherm aan, 1 maakt het leeg, 56 zet het op twee regels en 192 springt naar de tweede regel.", "With RS high the number is a letter. With RS low it is a command: 12 switches the screen on, 1 clears it, 56 sets two lines and 192 jumps to the second line."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: HOI", "Step by step: HI!"],
      tekst: ["H is 72, O is 79 en I is 73. Het lettervenster krijgt drie getallen na elkaar en zet ze op de volgende plekken. Kleine letters zijn 32 hoger: h is 104.", "H is 72, I is 73 and ! is 33. The letter window gets three numbers one after another and puts them in the next places. Small letters are 32 higher: h is 104."]
    },
    {
      kop: ["Meer dan 256 tekens", "More than 256 characters"],
      tekst: ["Acht lampjes geven 256 tekens: te weinig voor Chinees of emoji. Daarom gebruiken computers nu Unicode, een lijst met meer dan honderdvijftigduizend tekens. Eén teken kost dan soms twee tot vier getallen.", "Eight lights give 256 characters: too few for Chinese or emoji. That is why computers now use Unicode, a list of more than a hundred and fifty thousand characters. One character then sometimes takes two to four numbers."]
    }
  ],
  vragen: [
    {
      q: ["Welke letter is 66?", "Which letter is 66?"],
      opts: [
        ["B", "B"],
        ["A", "A"],
        ["C", "C"],
        ["D", "D"]
      ],
      a: 0,
      why: ["A is 65, dus 66 is B.", "A is 65, so 66 is B."]
    },
    {
      q: ["Waarom zie je niets voordat het commando 12 komt?", "Why do you see nothing before the command 12 comes?"],
      opts: [
        ["Het scherm staat na het aanzetten uit", "The screen is off after switching on"],
        ["Er is nog geen stroom", "There is no power yet"],
        ["De letters zijn wit op wit", "The letters are white on white"],
        ["Het scherm wacht totdat het werkgetal 0 is", "The display waits for the working value to become 0"]
      ],
      a: 0,
      why: ["Na het aanzetten wacht het scherm op het commando om aan te gaan.", "After switching on, the screen waits for the command to switch on."]
    },
    {
      q: ["Wat doet de opdracht Commando (208) anders dan Toon (80)?", "What does the instruction Command (208) do differently from Show (80)?"],
      opts: [
        ["Het scherm leest het werkgetal als commando", "The screen reads the working number as a command"],
        ["Het werkgetal wordt groter", "The working number gets bigger"],
        ["De computer stopt", "The computer stops"],
        ["Het scherm leest hetzelfde getal als letter en schrijft het twee keer", "The display treats the same number as a letter and writes it twice"]
      ],
      a: 0,
      why: ["208 is 80 + 128. Dat extra bit van 128 maakt RS laag: het scherm ziet een commando in plaats van een letter.", "208 is 80 + 128. That extra bit worth 128 makes RS low: the screen sees a command instead of a letter."]
    }
  ],
  kern: [
    ["Voor een computer is een letter een getal: A is 65, H is 72.", "To a computer a letter is a number: A is 65, H is 72."],
    ["Het lettervenster tekent bij elk getal de letter en weet waar de volgende komt.", "The character display draws the letter for each number and knows where the next one goes."],
    ["Unicode is een lijst met meer dan honderdvijftigduizend tekens, ook voor andere schriften.", "Unicode is a list of more than a hundred and fifty thousand characters, also for other scripts."]
  ]
});
