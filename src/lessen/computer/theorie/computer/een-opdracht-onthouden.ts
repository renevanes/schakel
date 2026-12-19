import { theorie } from '../../../theorie';

export default theorie({
  slug: "een-opdracht-onthouden",
  titel: ["Een opdracht onthouden", "Remembering an instruction"],
  sub: ["Vier knoppen, twee bits", "Four buttons, two bits"],
  icoon: "cpu",
  les: "de-rekenmachine-van-255",
  kaarten: [
    {
      kop: ["Vier knoppen, twee bits", "Four buttons, two bits"],
      tekst: ["Voor +, −, × en ÷ heb je maar twee bits nodig: Aftrekken en Keer, in die volgorde. 00 is +, 10 is −, 01 is × en 11 is ÷.", "For +, −, × and ÷ you only need two bits: Subtract and Multiply, in that order. 00 is +, 10 is −, 01 is × and 11 is ÷."]
    },
    {
      kop: ["Het vakje onthoudt het", "The box remembers it"],
      tekst: ["Een knop zet de twee bits in een geheugenvakje. Laat je de knop los, dan weet de machine nog steeds wat je wilde. Dat vakje heet het opdrachtregister.", "A button puts the two bits in a memory box. When you let go of the button, the machine still knows what you wanted. That box is called the instruction register."]
    },
    {
      kop: ["Een computer in het klein", "A computer in miniature"],
      tekst: ["Elke processor onthoudt opdrachten, rekent, telt en toont cijfers. Alleen heeft die veel meer opdrachten en tikt hij miljarden keren per seconde.", "Every processor remembers instructions, calculates, counts and shows digits. It just has many more instructions and ticks billions of times per second."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 12 ÷ 4", "Step by step: 12 ÷ 4"],
      tekst: ["Je drukt op ÷: het opdrachtregister wordt 11. Aftrekken en Keer staan allebei aan, dus de machine trekt steeds 4 af en telt mee. Na drie keer is 12 op en zie je 3.", "You press ÷: the instruction register becomes 11. Subtract and Multiply are both on, so the machine keeps taking off 4 and counting. After three times 12 is used up and you see 3."]
    },
    {
      kop: ["Waarom onthouden?", "Why remember?"],
      tekst: ["Zonder register werkt de machine alleen zolang je de knop vasthoudt. Met het register druk je één keer op ÷ en typ je daarna rustig de getallen in.", "Without a register the machine only works while you hold the button. With the register you press ÷ once and then calmly type in the numbers."]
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
