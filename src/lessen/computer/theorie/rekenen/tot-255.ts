import { theorie } from '../../../theorie';

export default theorie({
  slug: "tot-255",
  titel: ["Rekenen tot 255", "Calculating up to 255"],
  sub: ["Acht lampjes, twee optellers", "Eight lights, two adders"],
  icoon: "bits",
  les: "rekenen-tot-255",
  kaarten: [
    {
      kop: ["Acht lampjes", "Eight lights"],
      tekst: ["Met acht lampjes kun je tot 255. Tik op de lampjes en kijk welk getal het wordt.", "With eight lights you can count to 255. Tap the lights and see which number it makes."],
      proef: { t: "bits", width: 8 }
    },
    {
      kop: ["Twee optellers aan elkaar", "Two adders together"],
      tekst: ["Eén opteller van vier bits telt tot 15. Zet er een tweede naast en geef de 1 die over is door. In de tweede opteller is die 1 zestien waard.", "One four-bit adder counts to 15. Put a second one next to it and pass on the 1 that is left over. In the second adder that 1 is worth sixteen."]
    },
    {
      kop: ["Te groot", "Too big"],
      tekst: ["200 + 100 past niet in acht lampjes. Dan begint de uitkomst weer bij 0, net als een teller die rond gaat: je ziet 44, want 300 − 256 = 44. Het lampje 256 laat zien dat het niet paste.", "200 + 100 does not fit in eight lights. Then the answer starts again at 0, just like a counter that goes round: you see 44, because 300 − 256 = 44. The 256 light shows that it did not fit."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 100 + 50", "Step by step: 100 + 50"],
      tekst: ["100 is 0110 0100, 50 is 0011 0010. De rechter opteller telt 0100 + 0010 = 0110. De linker telt 0110 + 0011 = 1001. Samen 1001 0110: 128 + 16 + 4 + 2 = 150.", "100 is 0110 0100, 50 is 0011 0010. The right adder adds 0100 + 0010 = 0110. The left one adds 0110 + 0011 = 1001. Together 1001 0110: 128 + 16 + 4 + 2 = 150."]
    },
    {
      kop: ["Hoeveel lampjes heb je nodig?", "How many lights do you need?"],
      tekst: ["Voor getallen tot 1000 zijn acht lampjes te weinig. Met tien lampjes tel je tot 1023. Elk lampje erbij verdubbelt hoe ver je komt. Je laptop rekent met 64 lampjes tegelijk.", "For numbers up to 1000 eight lights are too few. With ten lights you count to 1023. Every extra light doubles how far you get. Your laptop calculates with 64 lights at once."]
    }
  ],
  vragen: [
    {
      q: ["Wat is het grootste getal met acht lampjes?", "What is the biggest number with eight lights?"],
      opts: [
        ["255", "255"],
        ["256", "256"],
        ["100", "100"],
        ["254", "254"]
      ],
      a: 0,
      why: ["128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.", "128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255."]
    },
    {
      q: ["Wat reist er van de eerste naar de tweede opteller?", "What travels from the first to the second adder?"],
      opts: [
        ["De 1 die over is", "The 1 that is left over"],
        ["Het hele getal", "The whole number"],
        ["De voeding", "The power"],
        ["De plaats van het hoogste lampje", "The position of the highest light"]
      ],
      a: 0,
      why: ["Alleen de 1 die niet meer past. In de tweede is hij 16 waard.", "Only the 1 that no longer fits. In the second adder it is worth 16."]
    },
    {
      q: ["Hoeveel is de 1 waard die naar de tweede opteller reist?", "How much is the 1 worth that travels to the second adder?"],
      opts: [
        ["16", "16"],
        ["2", "2"],
        ["8", "8"],
        ["4", "4"]
      ],
      a: 0,
      why: ["De tweede opteller begint bij het lampje van 16.", "The second adder starts at the 16 light."]
    }
  ],
  kern: [
    ["Met acht lampjes tel je tot 255.", "With eight lights you count to 255."],
    ["Twee optellers van vier bits aan elkaar geven de 1 die over is door.", "Two four-bit adders linked together pass on the 1 that is left over."],
    ["Is de uitkomst te groot, dan begint hij weer bij 0, net als een teller die rondgaat.", "If the result is too big it starts again at 0, like a counter that wraps around."]
  ]
});
