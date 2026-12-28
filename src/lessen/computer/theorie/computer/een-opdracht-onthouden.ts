import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "een-opdracht-onthouden",
  titel: ["Een opdracht onthouden", "Remembering an instruction"],
  sub: ["Vier knoppen, twee bits", "Four buttons, two bits"],
  icoon: "cpu",
  les: "de-rekenmachine-van-255",
  kaarten: [
    {
      kop: ["Vier knoppen, twee bits", "Four buttons, two bits"],
      tekst: ["Voor +, −, × en ÷ heb je maar twee bits nodig: Aftrekken en Keer, in die volgorde. 00 is +, 10 is −, 01 is × en 11 is ÷. Met één bit kun je maar twee dingen uit elkaar houden, met twee bits vier, en met drie al acht. Wil je er later een vijfde bewerking bij, dan heb je dus een derde bit nodig.", "For +, −, × and ÷ you only need two bits: Subtract and Multiply, in that order. 00 is +, 10 is −, 01 is × and 11 is ÷. With one bit you can only tell two things apart, with two bits four, and with three already eight. So if you want to add a fifth operation later, you need a third bit."]
    },
    {
      kop: ["Het vakje onthoudt het", "The box remembers it"],
      tekst: ["Een knop zet de twee bits in een geheugenvakje. Laat je de knop los, dan weet de machine nog steeds wat je wilde. Dat vakje heet het opdrachtregister. Het is als een ober die je bestelling opschrijft: jij hoeft het niet te blijven roepen tot het eten komt. Pas bij een nieuwe bestelling wordt het briefje vervangen.", "A button puts the two bits in a memory box. When you let go of the button, the machine still knows what you wanted. That box is called the instruction register. It is like a waiter who writes down your order: you do not have to keep calling it out until the food comes. Only with a new order is the note replaced."]
    },
    {
      kop: ["Een computer in het klein", "A computer in miniature"],
      tekst: ["Elke processor onthoudt opdrachten, rekent, telt en toont cijfers. Alleen heeft die veel meer opdrachten en tikt hij miljarden keren per seconde. Jouw machine doet er vier, een processor in een laptop kent er honderden. Maar ook daar gaat het zo: eerst onthouden wat er gevraagd is, dan de delen aanzetten die daarvoor nodig zijn.", "Every processor remembers instructions, calculates, counts and shows digits. It just has many more instructions and ticks billions of times per second. Your machine does four, a processor in a laptop knows hundreds. But there it goes the same way: first remember what was asked, then switch on the parts that are needed for it."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 12 ÷ 4", "Step by step: 12 ÷ 4"],
      tekst: ["Je drukt op ÷: het opdrachtregister wordt 11. Aftrekken en Keer staan allebei aan, dus de machine trekt steeds 4 af en telt mee. Na drie keer is 12 op en zie je 3. Dezelfde bits zeggen dus twee dingen tegelijk: welke knop je koos, en welke draadjes aan moeten. Zo is er geen aparte lijst nodig om dat op te zoeken.", "You press ÷: the instruction register becomes 11. Subtract and Multiply are both on, so the machine keeps taking off 4 and counting. After three times 12 is used up and you see 3. So the same bits say two things at once: which button you chose, and which wires must be on. No separate list is needed to look that up."]
    },
    {
      kop: ["Waarom onthouden?", "Why remember?"],
      tekst: ["Zonder register werkt de machine alleen zolang je de knop vasthoudt. Met het register druk je één keer op ÷ en typ je daarna rustig de getallen in. Bij een zakrekenmachine merk je het ook: je drukt op keer, en pas vele tellen later op het volgende cijfer. Al die tijd heeft iets onthouden dat het keer moest worden.", "Without a register the machine only works while you hold the button. With the register you press ÷ once and then calmly type in the numbers. You notice it with a pocket calculator too: you press times, and only many seconds later the next digit. All that time something has remembered that it had to be times."]
    }
  ],
  vragen: [
    {
      q: ["Hoeveel keuzes passen in twee bits?", "How many choices fit in two bits?"],
      opts: [
        ["4", "4"],
        ["2", "2"],
        ["8", "8"],
        ["16", "16"]
      ],
      a: 0,
      why: ["Twee bits kunnen 00, 01, 10 en 11 zijn. Dat zijn vier keuzes.", "Two bits can be 00, 01, 10 and 11. That makes four choices."]
    },
    {
      q: ["Waar onthoudt de machine welke knop je indrukte?", "Where does the machine remember which button you pressed?"],
      opts: [
        ["In een geheugenvakje", "In a memory box"],
        ["In het rekenhart", "In the calculating heart"],
        ["In de schermpjes", "In the displays"],
        ["In de voeding, tot je de stekker eruit haalt", "In the power supply until you disconnect it"]
      ],
      a: 0,
      why: ["Het opdrachtregister houdt de twee bits vast.", "The instruction register holds on to the two bits."]
    },
    {
      q: ["Welke twee bits horen bij ÷?", "Which two bits belong to ÷?"],
      opts: [
        ["11", "11"],
        ["00", "00"],
        ["10", "10"],
        ["01", "01"]
      ],
      a: 0,
      why: ["Aftrekken én Keer: vaak aftrekken is delen.", "Subtract and Multiply: subtracting many times is dividing."]
    }
  ],
  kern: [
    ["Voor +, −, × en ÷ zijn twee bits genoeg.", "For +, −, × and ÷ two bits are enough."],
    ["Een knop zet die bits in een geheugenvakje: het opdrachtregister.", "A button puts those bits in a memory cell: the instruction register."],
    ["Zo weet de machine nog wat je wilde nadat je de knop loslaat.", "That way the machine still knows what you wanted after you release the button."]
  ]
});
