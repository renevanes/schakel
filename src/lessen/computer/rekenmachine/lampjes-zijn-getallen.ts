import { les } from '../../les';

export default les({
  slug: "reken-lampjes-zijn-getallen",
  titel: ["Lampjes zijn getallen", "Lights are numbers"],
  doel: ["Maak getallen met vier lampjes.", "Make numbers with four lights."],
  leer: ["Elk lampje heeft een waarde: 8, 4, 2 en 1. Tel de lampjes op die aan zijn, en je hebt het getal.", "Each light has a value: 8, 4, 2 and 1. Add up the lights that are on, and you have the number."],
  kaarten: [
    {
      kop: ["Eén lampje is te weinig", "One light is not enough"],
      tekst: ["Met één lampje kun je alleen 0 of 1 zeggen. Wil je verder tellen, dan zet je lampjes naast elkaar. Met twee lampjes heb je al vier standen: uit-uit, uit-aan, aan-uit en aan-aan. Zo kun je tot 3 tellen.", "With one light you can only say 0 or 1. To count further, you put lights next to each other. With two lights you already have four settings: off-off, off-on, on-off and on-on. That way you can count to 3."],
      bouwer: ["Eén bit kan maar twee waarden hebben: 0 of 1. Voor grotere getallen zet je bits naast elkaar. Vier bits samen heten een nibble.", "One bit can only have two values: 0 or 1. For bigger numbers you put bits next to each other. Four bits together are called a nibble."],
      maker: ["Met n bits maak je 2ⁿ verschillende waarden. Vier bits (een nibble) geven 2⁴ = 16 waarden: 0 tot en met 15. Acht bits (een byte) geven 256.", "With n bits you make 2ⁿ different values. Four bits (a nibble) give 2⁴ = 16 values: 0 to 15. Eight bits (a byte) give 256."]
    },
    {
      kop: ["Elk lampje is dubbel zoveel waard", "Each light is worth double"],
      tekst: ["Het rechter lampje is 1 waard. Het lampje links ervan 2, dan 4, dan 8. Steeds twee keer zoveel als de buurman. Bij gewone getallen is het net zo, alleen met tien: de eenheden, de tientallen, de honderdtallen.", "The right light is worth 1. The light to its left 2, then 4, then 8. Always twice as much as its neighbour. With ordinary numbers it is the same, only with ten: the units, the tens, the hundreds."],
      bouwer: ["Elke plek (positie) is een macht van 2 waard: 1, 2, 4, 8. Dit heet het binaire talstelsel (tweetallig stelsel), zoals ons gewone stelsel met 1, 10, 100 het decimale is.", "Each place (position) is worth a power of 2: 1, 2, 4, 8. This is the binary number system, just as our ordinary system with 1, 10, 100 is the decimal one."],
      maker: ["Positie k (van rechts, vanaf 0) heeft gewicht 2ᵏ. De rechter bit heet de LSB (least significant bit), de linker de MSB (most significant bit).", "Position k (from the right, starting at 0) has weight 2ᵏ. The right bit is called the LSB (least significant bit), the left one the MSB (most significant bit)."]
    },
    {
      kop: ["Tel op wat brandt", "Add up what is lit"],
      tekst: ["Branden 4 en 1? Dan is het getal 5. Branden ze alle vier? Dan is het 8 + 4 + 2 + 1 = 15. Dit heet binair (tweetallig): tellen met alleen 0 en 1. Brandt er niets, dan is het 0. Zo kun je met vier lampjes alle getallen van 0 tot en met 15 maken.", "Are 4 and 1 lit? Then the number is 5. All four lit? Then it is 8 + 4 + 2 + 1 = 15. This is called binary: counting with only 0 and 1. If nothing is lit, it is 0. That way you can make every number from 0 to 15 with four lights."],
      bouwer: ["Tel de gewichten op van de bits die 1 zijn. 0101 is 4 + 1 = 5. 1111 is 8 + 4 + 2 + 1 = 15, het grootste getal met vier bits.", "Add up the weights of the bits that are 1. 0101 is 4 + 1 = 5. 1111 is 8 + 4 + 2 + 1 = 15, the largest number with four bits."],
      maker: ["Waarde = Σ bₖ · 2ᵏ. Zo is 0101₂ = 5₁₀ en 1111₂ = 15₁₀ = 2⁴ − 1. Vier bits schrijf je ook als één hexadecimaal cijfer: 1111 = F.", "Value = Σ bₖ · 2ᵏ. So 0101₂ = 5₁₀ and 1111₂ = 15₁₀ = 2⁴ − 1. Four bits can also be written as one hexadecimal digit: 1111 = F."]
    },
    {
      kop: ["Een voorbeeld: 11 maken", "An example: making 11"],
      tekst: ["Wil je 11 maken met vier lampjes, begin dan bij het grootste. Past 8? Ja: lampje 8 aan, er blijft 3 over. Past 4? Nee. Past 2? Ja, er blijft 1 over. Past 1? Ja. Dus branden 8, 2 en 1: aan, uit, aan, aan. Dat schrijf je als 1011.", "If you want to make 11 with four lights, start with the biggest. Does 8 fit? Yes: light 8 on, 3 is left. Does 4 fit? No. Does 2 fit? Yes, 1 is left. Does 1 fit? Yes. So 8, 2 and 1 shine: on, off, on, on. You write that as 1011."],
      bouwer: ["Zo maak je van een gewoon getal een binair getal: neem steeds het grootste lampje dat nog past. Andersom tel je de waarden op van de lampjes die branden: 8 + 2 + 1 = 11.", "That is how you turn an ordinary number into a binary number: always take the biggest light that still fits. The other way round, you add the values of the lights that shine: 8 + 2 + 1 = 11."],
      maker: ["Je kunt ook steeds door 2 delen en de rest opschrijven: 11 is 5 rest 1, 5 is 2 rest 1, 2 is 1 rest 0, en 1 is 0 rest 1. Lees de resten van onder naar boven, en je hebt 1011.", "You can also keep dividing by 2 and write down the remainder: 11 is 5 remainder 1, 5 is 2 remainder 1, 2 is 1 remainder 0, and 1 is 0 remainder 1. Read the remainders from bottom to top, and you have 1011."]
    },
    {
      kop: ["Meer lampjes, grotere getallen", "More lights, bigger numbers"],
      tekst: ["Met vier lampjes kom je tot 15. Zet je er een vijfde lampje bij, dat 16 waard is, dan kom je tot 31. Elk lampje erbij verdubbelt hoeveel getallen je kunt maken. Met acht lampjes kom je tot 255.", "With four lights you get up to 15. Add a fifth light, worth 16, and you get up to 31. Every extra light doubles how many numbers you can make. With eight lights you get up to 255."],
      bouwer: ["Eén lampje heet een bit. Acht bits samen heten een byte: daarmee maak je 256 getallen, van 0 tot en met 255. Met n bits maak je 2 tot de macht n getallen.", "One light is called a bit. Eight bits together are called a byte: with that you make 256 numbers, from 0 to 255. With n bits you make 2 to the power n numbers."],
      maker: ["Het grootste getal met n bits is 2ⁿ − 1, omdat 1 + 2 + 4 + … + 2ⁿ⁻¹ samen 2ⁿ − 1 is. Een computer van 64 bits kan zo in één keer getallen tot ruim 18 triljoen bewaren.", "The largest number with n bits is 2ⁿ − 1, because 1 + 2 + 4 + … + 2ⁿ⁻¹ adds up to 2ⁿ − 1. A 64-bit computer can store numbers up to more than 18 quintillion in one go like that."]
    }
  ],
  proef: {
    w: "getal",
    kop: ["Maak het getal", "Make the number"],
    tekst: ["Tik op de lampjes tot je het getal hebt.", "Tap the lights until you have the number."],
    opdracht: ["Maak 5, dan 9 en dan 14.", "Make 5, then 9 and then 14."]
  },
  vragen: [
    {
      q: ["Welke lampjes branden bij het getal 6?", "Which lights are on for the number 6?"],
      opts: [
        ["Het lampje van 8", "The light worth 8"],
        ["Het lampje van 4", "The light worth 4"],
        ["Het lampje van 2", "The light worth 2"],
        ["Het lampje van 1", "The light worth 1"]
      ],
      a: [1, 2],
      why: ["4 + 2 = 6. Het lampje van 8 is te veel, en met 1 erbij kom je op 7.", "4 + 2 = 6. The light worth 8 is too much, and adding 1 makes 7."],
      kind: "multiple"
    },
    {
      q: ["Wat is het grootste getal met vier lampjes?", "What is the largest number with four lights?"],
      opts: [
        ["15", "15"],
        ["4", "4"],
        ["16", "16"],
        ["14", "14"]
      ],
      a: 0,
      why: ["8 + 4 + 2 + 1 = 15. Voor 16 heb je een vijfde lampje nodig.", "8 + 4 + 2 + 1 = 15. For 16 you need a fifth light."]
    },
    {
      q: ["Een vijfde lampje komt links erbij. Wat is het waard?", "A fifth light is added on the left. What is it worth?"],
      opts: [
        ["16", "16"],
        ["10", "10"],
        ["9", "9"],
        ["8", "8"]
      ],
      a: 0,
      why: ["Steeds dubbel: 1, 2, 4, 8, 16.", "Always double: 1, 2, 4, 8, 16."]
    }
  ],
  kern: [
    ["Met lampjes naast elkaar kun je verder tellen dan 1.", "With lights side by side you can count beyond 1."],
    ["Elk lampje is dubbel zoveel waard als zijn rechterbuur: 1, 2, 4, 8.", "Each light is worth double its right-hand neighbour: 1, 2, 4, 8."],
    ["Tel de waarden van de brandende lampjes op, en je hebt het getal.", "Add the values of the lights that are on and you have the number."]
  ],
  bouw: "geheimtaal-van-lampjes"
});
