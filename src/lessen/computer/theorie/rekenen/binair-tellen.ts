import { theorie } from '../../../theorie';

export default theorie({
  slug: "binair-tellen",
  titel: ["Binair tellen", "Counting in binary"],
  sub: ["Getallen van lampjes", "Numbers made of lights"],
  icoon: "bits",
  les: "geheimtaal-van-lampjes",
  spel: "bits-op-tijd",
  kaarten: [
    {
      kop: ["Elk lampje een waarde", "Every light has a value"],
      tekst: ["Het lampje rechts is 1 waard, de volgende 2, dan 4, dan 8. Steeds twee keer zoveel.", "The light on the right is worth 1, the next 2, then 4, then 8. Twice as much every time."],
      proef: { t: "bits", width: 4 },
      opdracht: ["Maak het getal 6.", "Make the number 6."]
    },
    {
      kop: ["Optellen wat brandt", "Add up what glows"],
      tekst: ["Tel de waarden van de lampjes die aan zijn. 1010 is 8 + 2 = 10.", "Add the values of the lights that are on. 1010 is 8 + 2 = 10."]
    },
    {
      kop: ["Zo tel je", "How to count"],
      tekst: ["Tik op +1 en kijk: het rechterlampje wisselt elke keer. Gaat het uit, dan schuift er een 1 naar links.", "Tap +1 and watch: the right light changes every time. When it goes out, a 1 moves to the left."],
      proef: { t: "count" }
    },
    {
      kop: ["Hoe groot?", "How big?"],
      tekst: ["Met 4 lampjes tel je tot 15. Met 8 lampjes tot 255. Acht bits samen heten een byte.", "With 4 lights you count to 15. With 8 lights to 255. Eight bits together are called a byte."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 13", "Step by step: 13"],
      tekst: ["Welke lampjes moeten aan voor 13? Past 8 erin? Ja, 13 − 8 = 5. Past 4? Ja, 5 − 4 = 1. Past 2? Nee. Past 1? Ja. Dus 1101.", "Which lights must be on for 13? Does 8 fit? Yes, 13 − 8 = 5. Does 4 fit? Yes, 5 − 4 = 1. Does 2 fit? No. Does 1 fit? Yes. So 1101."]
    },
    {
      kop: ["Een getal verdubbelen", "Doubling a number"],
      tekst: ["Schuif alle lampjes één plek naar links en zet rechts een 0. Dan is het getal twee keer zo groot: 0011 is 3, 0110 is 6. Bij gewone getallen maakt een 0 erachter het tien keer zo groot.", "Shift all lights one place to the left and put a 0 on the right. Then the number is twice as big: 0011 is 3, 0110 is 6. With ordinary numbers a 0 at the end makes it ten times as big."]
    }
  ],
  vragen: [
    {
      q: ["Welk getal is 0101?", "Which number is 0101?"],
      opts: [
        ["5", "5"],
        ["101", "101"],
        ["3", "3"],
        ["10", "10"]
      ],
      a: 0,
      why: ["4 + 1 = 5.", "4 + 1 = 5."]
    },
    {
      q: ["Hoe schrijf je 9 met vier lampjes?", "How do you write 9 with four lights?"],
      opts: [
        ["1001", "1001"],
        ["1100", "1100"],
        ["0110", "0110"],
        ["1010", "1010"]
      ],
      a: 0,
      why: ["8 + 1 = 9.", "8 + 1 = 9."]
    },
    {
      q: ["Wat is het grootste getal met 4 lampjes?", "What is the biggest number with 4 lights?"],
      opts: [
        ["15", "15"],
        ["16", "16"],
        ["4", "4"],
        ["14", "14"]
      ],
      a: 0,
      why: ["Alle vier aan: 8 + 4 + 2 + 1 = 15.", "All four on: 8 + 4 + 2 + 1 = 15."]
    },
    {
      q: ["Hoeveel bits zitten er in een byte?", "How many bits are in a byte?"],
      opts: [
        ["8", "8"],
        ["4", "4"],
        ["10", "10"],
        ["16", "16"]
      ],
      a: 0,
      why: ["Een byte is acht bits: getallen van 0 tot en met 255.", "A byte is eight bits: numbers from 0 up to 255."]
    }
  ],
  kern: [
    ["Elk lampje is twee keer zoveel waard als zijn rechterbuur: 1, 2, 4, 8.", "Each light is worth twice its right-hand neighbour: 1, 2, 4, 8."],
    ["Tel de waarden op van de lampjes die branden: 1010 is 8 + 2 = 10.", "Add the values of the lights that are on: 1010 is 8 + 2 = 10."],
    ["Met 4 lampjes tel je tot 15, met 8 tot 255; één plek naar links schuiven verdubbelt het getal.", "With 4 lights you count to 15, with 8 to 255; shifting one place left doubles the number."]
  ]
});
