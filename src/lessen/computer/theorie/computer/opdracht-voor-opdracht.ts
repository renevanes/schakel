import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "opdracht-voor-opdracht",
  titel: ["Opdracht voor opdracht", "Instruction by instruction"],
  sub: ["Halen en doen", "Fetch and do"],
  icoon: "cpu",
  les: "halen-en-doen",
  kaarten: [
    {
      kop: ["Halen", "Fetch"],
      tekst: ["De computer haalt de opdracht van de plek waar de teller staat, en zet hem in het opdrachtregister. Daarna telt de teller één verder. Dat ophalen is nodig omdat het geheugen maar één plek tegelijk laat zien. Straks wijst het adres misschien ergens anders heen, en dan moet de opdracht zelf al veilig in een vakje liggen, zoals je een regel uit een recept even onthoudt.", "The computer fetches the instruction from the place the counter points at, and puts it in the instruction register. Then the counter moves one on. That fetching is needed because the memory only shows one place at a time. Soon the address may point somewhere else, and by then the instruction itself must be safe in a box, just as you remember a line from a recipe for a moment."]
    },
    {
      kop: ["Doen", "Do"],
      tekst: ["De besturing kijkt naar de opdracht in het register en voert hem uit. De opdracht is één getal: de grote helft (de zestientallen) zegt wat, de kleine helft (0 tot en met 15) met welke plek. Bij Laad zet hij bijvoorbeeld het geheugen aan het woord en laat hij het werkgetal luisteren. Meer dan draadjes hoog en laag maken doet de besturing niet.", "The control looks at the instruction in the register and carries it out. The instruction is one number: the big half (the sixteens) says what, the small half (0 to 15) which place. For Load, for example, it lets the memory speak and has the working number listen. The control does nothing more than make wires high and low."]
    },
    {
      kop: ["Steeds opnieuw", "Again and again"],
      tekst: ["Een computer haalt een opdracht, doet hem, haalt de volgende en doet die ook. Een geheugenvakje onthoudt welke van de twee aan de beurt is. Zo werkt elke computer, ook die in je telefoon. Dat ene vakje klapt bij elke tik om: halen, doen, halen, doen, zoals je linker- en rechtervoet bij het lopen.", "A computer fetches an instruction, does it, fetches the next one and does that too. A memory box remembers which of the two is next. Every computer works like this, including the one in your phone. That one box flips at every tick: fetch, do, fetch, do, like your left and right foot when walking."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: twee tikken", "Step by step: two ticks"],
      tekst: ["Tik 1, halen: de teller staat op 2, de opdracht van plek 2 gaat in het register en de teller wordt 3. Tik 2, doen: de besturing voert de opdracht uit. Dan weer halen, nu van plek 3. Een programma van tien opdrachten kost zo dus twintig tikken. Tel gerust mee als je de tikker langzaam zet.", "Tick 1, fetch: the counter is at 2, the instruction from place 2 goes into the register and the counter becomes 3. Tick 2, do: the control carries out the instruction. Then fetch again, now from place 3. So a program of ten instructions takes twenty ticks this way. Feel free to count along if you set the ticker slow."]
    },
    {
      kop: ["Waarom twee stappen?", "Why two steps?"],
      tekst: ["Halen en doen gebruiken allebei de bus: eerst komt de opdracht erover, daarna het getal waar hij mee werkt. Dat kan niet op hetzelfde moment, dus doet de computer het om de beurt. Grotere processors halen alvast de volgende opdracht op terwijl ze de vorige nog doen, zoals een kok die al snijdt terwijl het water nog warm wordt.", "Fetching and doing both use the bus: first the instruction comes over it, then the number it works with. That cannot happen at the same moment, so the computer takes turns. Larger processors already fetch the next instruction while still doing the previous one, like a cook who is chopping while the water is still heating."]
    }
  ],
  vragen: [
    {
      q: ["Hoeveel tikken kost één opdracht in jouw computer?", "How many ticks does one instruction take in your computer?"],
      opts: [
        ["2", "2"],
        ["1", "1"],
        ["8", "8"],
        ["4", "4"]
      ],
      a: 0,
      why: ["Eén tik om te halen en één om te doen.", "One tick to fetch and one to do."]
    },
    {
      q: ["Wanneer telt de programmateller één verder?", "When does the program counter move one on?"],
      opts: [
        ["Bij Halen", "At Fetch"],
        ["Bij Doen", "At Do"],
        ["Bij elke tik", "At every tick"],
        ["Alleen wanneer het werkgetal nul is", "Only when the working value is zero"]
      ],
      a: 0,
      why: ["Bij Halen. Zo gaat hij één plek per opdracht verder.", "At Fetch. That way it moves one place per instruction."]
    },
    {
      q: ["In het opdrachtregister staat 35. Wat zegt de grote helft?", "The instruction register holds 35. What does the big half say?"],
      opts: [
        ["Opdracht 2", "Instruction 2"],
        ["Plek 3", "Place 3"],
        ["Opdracht 35", "Instruction 35"],
        ["Opdracht 3", "Instruction 3"]
      ],
      a: 0,
      why: ["35 = 32 + 3. De grote helft is 2 (32 = 2 × 16), de kleine helft is 3.", "35 = 32 + 3. The big half is 2 (32 = 2 × 16), the small half is 3."]
    }
  ],
  kern: [
    ["Halen: de opdracht gaat in het opdrachtregister en de teller telt één verder.", "Fetch: the instruction goes into the instruction register and the counter moves on one."],
    ["Doen: de besturing voert de opdracht uit.", "Execute: the control carries out the instruction."],
    ["Halen en doen gebruiken allebei de bus, daarom gebeuren ze na elkaar.", "Fetch and execute both use the bus, so they happen one after the other."]
  ]
});
