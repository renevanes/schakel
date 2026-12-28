import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "rekenblok",
  titel: ["Het rekenblok", "The calculating block"],
  sub: ["Eén blok, veel sommen", "One block, many sums"],
  icoon: "alu",
  les: "plus-en-min",
  kaarten: [
    {
      kop: ["Kies wat het doet", "Choose what it does"],
      tekst: ["Het rekenblok (ALU) krijgt twee getallen en een keuze: optellen, aftrekken, EN, OF of ANDERS (XOR). Het rekent ze in feite allemaal tegelijk uit, en de keuze bepaalt welk antwoord naar buiten mag. Het is als een snoepautomaat: alles ligt klaar, maar er valt alleen uit wat je aanwijst. Zo hoeft er nooit iets omgebouwd te worden.", "The calculating block (ALU) gets two numbers and a choice: add, subtract, AND, OR or XOR. In fact it works them all out at once, and the choice decides which answer may come out. It is like a vending machine: everything is ready, but only what you point at drops out. So nothing ever has to be rebuilt."],
      proef: { t: "alu" },
      opdracht: ["Laat het rekenblok 0 geven met A en B allebei niet 0.", "Make the block give 0 with neither A nor B being 0."]
    },
    {
      kop: ["Overal tegelijk", "Everywhere at once"],
      tekst: ["Bij EN, OF en ANDERS (XOR) werkt elke kolom los van de andere. 1100 EN 1010 = 1000. Alleen in de eerste kolom staan er twee enen onder elkaar, dus alleen daar komt een 1. Bij optellen gaat dat anders: daar kan een kolom iets doorgeven aan zijn buurman. Daarom zijn EN en OF ook iets sneller klaar dan een plussom.", "With AND, OR and XOR every column works on its own. 1100 AND 1010 = 1000. Only in the first column are there two ones below each other, so only there a 1 appears. Adding is different: there a column can pass something on to its neighbour. That is why AND and OR are finished a little sooner than an addition."]
    },
    {
      kop: ["Het hart", "The heart"],
      tekst: ["In elke processor zit een rekenblok. Het doet het echte rekenwerk, miljarden keren per seconde. Alles eromheen is er om het te voeden: getallen aanleveren, de uitkomst wegbrengen, de volgende som klaarzetten. Een kok die snel snijdt heeft ook mensen nodig die de borden aanreiken. In een videokaart zitten zelfs duizenden van zulke blokken naast elkaar.", "Every processor has a calculating block. It does the real calculating, billions of times per second. Everything around it is there to feed it: bringing in numbers, taking the result away, setting up the next sum. A cook who chops fast also needs people to pass the plates. A graphics card even has thousands of such blocks side by side."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: OF en ANDERS", "Step by step: OR and XOR"],
      tekst: ["1100 OF 1010: per kolom is één 1 genoeg, dus 1110. 1100 ANDERS 1010: per kolom 1 als ze verschillen, dus 0110. Kijk naar de eerste kolom: daar staan twee enen, en dat is het enige verschil. OF vindt dat goed, ANDERS niet, want ze zijn gelijk. In de andere drie kolommen geven beide poorten hetzelfde antwoord.", "1100 OR 1010: per column one 1 is enough, so 1110. 1100 XOR 1010: per column 1 if they differ, so 0110. Look at the first column: there are two ones there, and that is the only difference. OR is happy with that, XOR is not, because they are the same. In the other three columns both gates give the same answer."]
    },
    {
      kop: ["Bits kiezen met EN", "Picking bits with AND"],
      tekst: ["Wil je alleen de rechter twee bits van 1011 bekijken? Doe EN met 0011: uit komt 0011. Waar 0011 een 0 heeft, wordt alles 0. Zo kiest een programma welke bits het bekijkt. Het is als een kaart met gaatjes die je op een tekst legt: je ziet alleen wat onder een gaatje valt.", "Want to look only at the right two bits of 1011? Do AND with 0011: out comes 0011. Wherever 0011 has a 0, everything becomes 0. That is how a program picks which bits it looks at. It is like a card with holes laid over a text: you only see what falls under a hole."]
    }
  ],
  vragen: [
    {
      q: ["Wat is 1100 EN 1010?", "What is 1100 AND 1010?"],
      opts: [
        ["1000", "1000"],
        ["1110", "1110"],
        ["0110", "0110"],
        ["1100", "1100"]
      ],
      a: 0,
      why: ["Alleen de kolom waar allebei 1 staat, blijft 1.", "Only the column where both are 1 stays 1."]
    },
    {
      q: ["Wat is 1100 OF 1010?", "What is 1100 OR 1010?"],
      opts: [
        ["1110", "1110"],
        ["1000", "1000"],
        ["0110", "0110"],
        ["0100", "0100"]
      ],
      a: 0,
      why: ["Elke kolom met minstens één 1 wordt 1.", "Every column with at least one 1 becomes 1."]
    },
    {
      q: ["Wat bepaalt wat het rekenblok doet?", "What decides what the calculating block does?"],
      opts: [
        ["Een keuze, met draadjes", "A choice, made with wires"],
        ["Het getal A", "The number A"],
        ["De voeding", "The power supply"],
        ["Het aantal lampjes dat al brandt", "The number of lights already on"]
      ],
      a: 0,
      why: ["Een paar draadjes kiezen de som.", "A few wires choose the sum."]
    }
  ],
  kern: [
    ["Het rekenblok (ALU) kan optellen, aftrekken, EN, OF en ANDERS.", "The arithmetic block (ALU) can add, subtract, AND, OR and XOR."],
    ["Bij EN, OF en ANDERS werkt elke kolom los van de andere.", "With AND, OR and XOR each column works separately from the others."],
    ["Met EN kun je bits uitkiezen die je wilt bekijken.", "With AND you can pick out the bits you want to look at."]
  ]
});
