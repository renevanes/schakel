import { theorie } from '../../../theorie';

export default theorie({
  slug: "rekenblok",
  titel: ["Het rekenblok", "The calculating block"],
  sub: ["Eén blok, veel sommen", "One block, many sums"],
  icoon: "alu",
  les: "plus-en-min",
  kaarten: [
    {
      kop: ["Kies wat het doet", "Choose what it does"],
      tekst: ["Het rekenblok (ALU) krijgt twee getallen en een keuze: optellen, aftrekken, EN, OF of ANDERS (XOR).", "The calculating block (ALU) gets two numbers and a choice: add, subtract, AND, OR or XOR."],
      proef: { t: "alu" },
      opdracht: ["Laat het rekenblok 0 geven met A en B allebei niet 0.", "Make the block give 0 with neither A nor B being 0."]
    },
    {
      kop: ["Overal tegelijk", "Everywhere at once"],
      tekst: ["Bij EN, OF en ANDERS (XOR) werkt elke kolom los van de andere. 1100 EN 1010 = 1000.", "With AND, OR and XOR every column works on its own. 1100 AND 1010 = 1000."]
    },
    {
      kop: ["Het hart", "The heart"],
      tekst: ["In elke processor zit een rekenblok. Het doet het echte rekenwerk, miljarden keren per seconde.", "Every processor has a calculating block. It does the real calculating, billions of times per second."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: OF en ANDERS", "Step by step: OR and XOR"],
      tekst: ["1100 OF 1010: per kolom is één 1 genoeg, dus 1110. 1100 ANDERS 1010: per kolom 1 als ze verschillen, dus 0110.", "1100 OR 1010: per column one 1 is enough, so 1110. 1100 XOR 1010: per column 1 if they differ, so 0110."]
    },
    {
      kop: ["Bits kiezen met EN", "Picking bits with AND"],
      tekst: ["Wil je alleen de rechter twee bits van 1011 bekijken? Doe EN met 0011: uit komt 0011. Waar 0011 een 0 heeft, wordt alles 0. Zo kiest een programma welke bits het bekijkt.", "Want to look only at the right two bits of 1011? Do AND with 0011: out comes 0011. Wherever 0011 has a 0, everything becomes 0. That is how a program picks which bits it looks at."]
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
