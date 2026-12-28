import { theorie } from '../../../theorie.ts';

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
      tekst: ["Het lampje rechts is 1 waard, de volgende 2, dan 4, dan 8. Steeds twee keer zoveel. Bij gewone getallen gaat het met keer tien: een, tien, honderd, duizend. Hier gaat het met keer twee, omdat een lampje maar twee standen heeft. Ken je het rijtje 1, 2, 4, 8, 16, dan kun je elk patroon van lampjes lezen.", "The light on the right is worth 1, the next 2, then 4, then 8. Twice as much every time. With ordinary numbers it goes by ten: one, ten, a hundred, a thousand. Here it goes by two, because a light has only two states. If you know the row 1, 2, 4, 8, 16, you can read any pattern of lights."],
      proef: { t: "bits", width: 4 },
      opdracht: ["Maak het getal 6.", "Make the number 6."]
    },
    {
      kop: ["Optellen wat brandt", "Add up what glows"],
      tekst: ["Tel de waarden van de lampjes die aan zijn. 1010 is 8 + 2 = 10. De lampjes die uit zijn, tellen gewoon niet mee, maar ze houden wel de plek vast. Zonder die nullen zou 1010 er net zo uitzien als 11, en dat is 3. Probeer zelf 0110: dat is 4 + 2, dus 6. Zo lees je na een tijdje een getal in één oogopslag.", "Add the values of the lights that are on. 1010 is 8 + 2 = 10. The lights that are off simply do not count, but they do hold the place. Without those zeros 1010 would look just like 11, and that is 3. Try 0110 yourself: that is 4 + 2, so 6. After a while you read a number at a glance."]
    },
    {
      kop: ["Zo tel je", "How to count"],
      tekst: ["Tik op +1 en kijk: het rechterlampje wisselt elke keer. Gaat het uit, dan schuift er een 1 naar links. Dat is precies wat er op een kilometerteller gebeurt als een 9 weer 0 wordt, alleen ben je hier al na 1 aan de beurt. Het tweede lampje wisselt om de twee tikken, het derde om de vier.", "Tap +1 and watch: the right light changes every time. When it goes out, a 1 moves to the left. That is exactly what happens on a mileage counter when a 9 becomes 0 again, only here it is already the turn after 1. The second light changes every two taps, the third every four."],
      proef: { t: "count" }
    },
    {
      kop: ["Hoe groot?", "How big?"],
      tekst: ["Met 4 lampjes tel je tot 15. Met 8 lampjes tot 255. Acht bits samen heten een byte. Reken het na: 8 + 4 + 2 + 1 is 15, en met de nul erbij zijn dat 16 verschillende getallen. Eén lampje erbij verdubbelt dat steeds. In een byte past zo één letter, of hoe fel één stipje op je scherm is.", "With 4 lights you count to 15. With 8 lights to 255. Eight bits together are called a byte. Check it: 8 + 4 + 2 + 1 is 15, and with zero included that is 16 different numbers. Each extra light doubles that. One letter fits in a byte, or how bright one dot on your screen is."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 13", "Step by step: 13"],
      tekst: ["Welke lampjes moeten aan voor 13? Past 8 erin? Ja, 13 − 8 = 5. Past 4? Ja, 5 − 4 = 1. Past 2? Nee. Past 1? Ja. Dus 1101. Begin altijd bij de grootste waarde, dan kan het maar op één manier uitkomen. Het is als betalen met zo weinig mogelijk munten: eerst de grote, en dan steeds kleiner.", "Which lights must be on for 13? Does 8 fit? Yes, 13 − 8 = 5. Does 4 fit? Yes, 5 − 4 = 1. Does 2 fit? No. Does 1 fit? Yes. So 1101. Always start with the largest value, and there is only one way it can come out. It is like paying with as few coins as possible: first the big ones, then smaller and smaller."]
    },
    {
      kop: ["Een getal verdubbelen", "Doubling a number"],
      tekst: ["Schuif alle lampjes één plek naar links en zet rechts een 0. Dan is het getal twee keer zo groot: 0011 is 3, 0110 is 6. Bij gewone getallen maakt een 0 erachter het tien keer zo groot. Zo kan een computer keer twee doen zonder te rekenen: opschuiven is genoeg. Naar rechts schuiven halveert juist.", "Shift all lights one place to the left and put a 0 on the right. Then the number is twice as big: 0011 is 3, 0110 is 6. With ordinary numbers a 0 at the end makes it ten times as big. So a computer can multiply by two without calculating: shifting is enough. Shifting to the right halves instead."]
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
