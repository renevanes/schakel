import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "delen-is-vaak-aftrekken",
  titel: ["Delen is vaak aftrekken", "Dividing is subtracting many times"],
  sub: ["Hoe vaak past het?", "How many times does it fit?"],
  icoon: "register",
  les: "delen-met-rest",
  kaarten: [
    {
      kop: ["Hoe vaak past het?", "How many times does it fit?"],
      tekst: ["13 gedeeld door 4: haal er 4 af zo vaak als het kan. 13, 9, 5, 1. Dat lukt drie keer, en 1 blijft over. Dus 13 : 4 = 3, rest 1. Je doet hetzelfde als je 13 koekjes in zakjes van 4 stopt: je vult zakjes tot het niet meer lukt, en telt dan hoeveel het er zijn. Wat er op tafel blijft liggen, is de rest.", "13 divided by 4: take 4 away as often as you can. 13, 9, 5, 1. That works three times, and 1 is left. So 13 ÷ 4 = 3, remainder 1. You do the same when you put 13 biscuits in bags of 4: you fill bags until you no longer can, and then count how many there are. What stays on the table is the remainder."]
    },
    {
      kop: ["De teller telt mee", "The counter counts along"],
      tekst: ["Bij elke tik gaat er B van het geheugen af en telt de teller één op. Aan het eind is de teller het antwoord en het geheugen de rest. Je hebt dus twee dingen nodig die elk iets anders onthouden: hoeveel er nog over is, en hoe vaak het al gelukt is. Alles daartussen is gewoon aftrekken, en dat kon de machine al.", "At every tick B is taken from the memory and the counter goes up by one. At the end the counter is the answer and the memory is the remainder. So you need two things that each remember something different: how much is left, and how often it has worked so far. Everything in between is just subtracting, and the machine could already do that."]
    },
    {
      kop: ["Lenen betekent stop", "Borrowing means stop"],
      tekst: ["Past B er niet meer in, dan moet het rekenhart lenen. Dat seintje zet de machine stil, voordat het geheugen onder 0 komt. Net als bij aftrekken op papier: moet je links van het eerste cijfer nog iets lenen, dan is er niets meer om van te lenen. Zo ontdekt de machine zelf dat ze klaar is, zonder dat iemand meekijkt.", "When B no longer fits, the calculating heart has to borrow. That signal stops the machine before the memory goes below 0. Just like subtracting on paper: if you still have to borrow to the left of the first digit, there is nothing left to borrow from. So the machine discovers by itself that it is finished, without anyone watching."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 20 : 6", "Step by step: 20 ÷ 6"],
      tekst: ["Geheugen 20, teller 0. Tik: 14 en 1. Tik: 8 en 2. Tik: 2 en 3. Nu past 6 niet meer in 2. Antwoord 3, rest 2. Controle: 3 × 6 + 2 = 20. Die controle werkt altijd: antwoord keer deler, plus de rest, geeft het getal terug waarmee je begon. Doe hem gerust ook bij een deling op papier.", "Memory 20, counter 0. Tick: 14 and 1. Tick: 8 and 2. Tick: 2 and 3. Now 6 no longer fits into 2. Answer 3, remainder 2. Check: 3 × 6 + 2 = 20. That check always works: answer times divisor, plus the remainder, gives back the number you started with. Feel free to use it for a division on paper too."]
    },
    {
      kop: ["Delen door 0", "Dividing by 0"],
      tekst: ["Probeer 5 : 0. Er gaat steeds 0 af, dus het geheugen wordt nooit kleiner en hoeft nooit te lenen. De machine zou eeuwig doortellen. Daarom geeft een rekenmachine bij delen door 0 een foutmelding. Met koekjes: hoeveel zakjes van niets haal je uit 5 koekjes? Daar bestaat gewoon geen antwoord op.", "Try 5 ÷ 0. Each time 0 is taken off, so the memory never gets smaller and never has to borrow. The machine would count forever. That is why a calculator gives an error when you divide by 0. With biscuits: how many bags of nothing do you get from 5 biscuits? There is simply no answer to that."]
    }
  ],
  vragen: [
    {
      q: ["Hoeveel is 17 : 5?", "What is 17 ÷ 5?"],
      opts: [
        ["3, rest 2", "3, remainder 2"],
        ["3, rest 0", "3, remainder 0"],
        ["4, rest 1", "4, remainder 1"],
        ["2, rest 7", "2, remainder 7"]
      ],
      a: 0,
      why: ["17, 12, 7, 2: drie keer 5 eraf, en 2 blijft over.", "17, 12, 7, 2: three times 5 taken away, and 2 is left."]
    },
    {
      q: ["Waar staat de rest als de machine klaar is?", "Where is the remainder when the machine is done?"],
      opts: [
        ["In het geheugen", "In the memory"],
        ["In de teller", "In the counter"],
        ["In het vakje BEZIG", "In the BUSY box"],
        ["In het getal dat je bij B instelde", "In the number you set for B"]
      ],
      a: 0,
      why: ["De teller telde hoe vaak. Wat in het geheugen overbleef, is de rest.", "The counter counted how many times. What was left in the memory is the remainder."]
    },
    {
      q: ["Hoeveel is 20 : 4?", "What is 20 ÷ 4?"],
      opts: [
        ["5, rest 0", "5, remainder 0"],
        ["4, rest 4", "4, remainder 4"],
        ["5, rest 1", "5, remainder 1"],
        ["6, rest 0", "6, remainder 0"]
      ],
      a: 0,
      why: ["20, 16, 12, 8, 4, 0: vijf keer, en er blijft niets over.", "20, 16, 12, 8, 4, 0: five times, and nothing is left."]
    }
  ],
  kern: [
    ["Delen is aftrekken zo vaak als het past.", "Dividing is subtracting as often as it fits."],
    ["De teller is het antwoord, wat in het geheugen overblijft is de rest.", "The counter is the answer, what is left in memory is the remainder."],
    ["Moet het rekenhart lenen, dan past het niet meer en stopt de machine.", "When the arithmetic heart has to borrow, it no longer fits and the machine stops."]
  ]
});
