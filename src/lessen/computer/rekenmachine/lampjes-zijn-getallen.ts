import { les } from '../../les.ts';

export default les({
  slug: "reken-lampjes-zijn-getallen",
  titel: ["Lampjes zijn getallen", "Lights are numbers"],
  doel: ["Maak getallen met vier lampjes.", "Make numbers with four lights."],
  leer: ["Elk lampje heeft een waarde: 8, 4, 2 en 1. Tel de lampjes op die aan zijn, en je hebt het getal.", "Each light has a value: 8, 4, 2 and 1. Add up the lights that are on, and you have the number."],
  kaarten: [
    {
      kop: ["Eén lampje is te weinig", "One light is not enough"],
      tekst: ["Met één lampje kun je alleen 0 of 1 zeggen. Wil je verder tellen, dan zet je lampjes naast elkaar. Met twee lampjes heb je al vier standen: uit-uit, uit-aan, aan-uit en aan-aan. Zo kun je tot 3 tellen. De volgorde doet er dus toe: uit-aan is iets anders dan aan-uit, net zoals 12 iets anders is dan 21. Dat is het hele idee achter getallen in een computer: niet elk lampje een eigen betekenis, maar de rij als geheel.", "With one light you can only say 0 or 1. To count further, you put lights next to each other. With two lights you already have four settings: off-off, off-on, on-off and on-on. That way you can count to 3. So the order matters: off-on is different from on-off, just as 12 is different from 21. That is the whole idea behind numbers in a computer: not each light with its own meaning, but the row as a whole."],
      bouwer: ["Eén bit kan maar twee waarden hebben: 0 of 1. Voor grotere getallen zet je bits naast elkaar. Vier bits samen heten een nibble.", "One bit can only have two values: 0 or 1. For bigger numbers you put bits next to each other. Four bits together are called a nibble."],
      maker: ["Met n bits maak je 2ⁿ verschillende waarden. Vier bits (een nibble) geven 2⁴ = 16 waarden: 0 tot en met 15. Acht bits (een byte) geven 256.", "With n bits you make 2ⁿ different values. Four bits (a nibble) give 2⁴ = 16 values: 0 to 15. Eight bits (a byte) give 256."]
    },
    {
      kop: ["Elk lampje is dubbel zoveel waard", "Each light is worth double"],
      tekst: ["Het rechter lampje is 1 waard. Het lampje links ervan 2, dan 4, dan 8. Steeds twee keer zoveel als de buurman. Bij gewone getallen is het net zo, alleen met tien: de eenheden, de tientallen, de honderdtallen. Dat wij tien gebruiken, komt waarschijnlijk door onze vingers. Een lampje heeft maar twee standen, en daarom past verdubbelen daar het best bij. Het rijtje loopt eindeloos door: 16, 32, 64, 128.", "The right light is worth 1. The light to its left 2, then 4, then 8. Always twice as much as its neighbour. With ordinary numbers it is the same, only with ten: the units, the tens, the hundreds. That we use ten is probably because of our fingers. A light has only two positions, and so doubling suits it best. The row goes on endlessly: 16, 32, 64, 128."],
      bouwer: ["Elke plek (positie) is een macht van 2 waard: 1, 2, 4, 8. Dit heet het binaire talstelsel (tweetallig stelsel), zoals ons gewone stelsel met 1, 10, 100 het decimale is.", "Each place (position) is worth a power of 2: 1, 2, 4, 8. This is the binary number system, just as our ordinary system with 1, 10, 100 is the decimal one."],
      maker: ["Positie k (van rechts, vanaf 0) heeft gewicht 2ᵏ. De rechter bit heet de LSB (least significant bit), de linker de MSB (most significant bit).", "Position k (from the right, starting at 0) has weight 2ᵏ. The right bit is called the LSB (least significant bit), the left one the MSB (most significant bit)."]
    },
    {
      kop: ["Tel op wat brandt", "Add up what is lit"],
      tekst: ["Branden 4 en 1? Dan is het getal 5. Branden ze alle vier? Dan is het 8 + 4 + 2 + 1 = 15. Dit heet binair (tweetallig): tellen met alleen 0 en 1. Brandt er niets, dan is het 0. Zo kun je met vier lampjes alle getallen van 0 tot en met 15 maken. Bijzonder is dat elk getal maar op één manier te maken is. Er is dus nooit twijfel over welke lampjes aan moeten, en elke combinatie is ook echt een ander getal.", "Are 4 and 1 lit? Then the number is 5. All four lit? Then it is 8 + 4 + 2 + 1 = 15. This is called binary: counting with only 0 and 1. If nothing is lit, it is 0. That way you can make every number from 0 to 15 with four lights. What is special is that each number can be made in only one way. So there is never any doubt about which lights must be on, and each combination really is a different number."],
      bouwer: ["Tel de gewichten op van de bits die 1 zijn. 0101 is 4 + 1 = 5. 1111 is 8 + 4 + 2 + 1 = 15, het grootste getal met vier bits.", "Add up the weights of the bits that are 1. 0101 is 4 + 1 = 5. 1111 is 8 + 4 + 2 + 1 = 15, the largest number with four bits."],
      maker: ["Waarde = Σ bₖ · 2ᵏ. Zo is 0101₂ = 5₁₀ en 1111₂ = 15₁₀ = 2⁴ − 1. Vier bits schrijf je ook als één hexadecimaal cijfer: 1111 = F.", "Value = Σ bₖ · 2ᵏ. So 0101₂ = 5₁₀ and 1111₂ = 15₁₀ = 2⁴ − 1. Four bits can also be written as one hexadecimal digit: 1111 = F."]
    },
    {
      kop: ["Een voorbeeld: 11 maken", "An example: making 11"],
      tekst: ["Wil je 11 maken met vier lampjes, begin dan bij het grootste. Past 8? Ja: lampje 8 aan, er blijft 3 over. Past 4? Nee. Past 2? Ja, er blijft 1 over. Past 1? Ja. Dus branden 8, 2 en 1: aan, uit, aan, aan. Dat schrijf je als 1011. Controleer het door terug te tellen: 8 + 2 + 1 = 11. Deze manier werkt voor elk getal, zolang je maar steeds bij de grootste begint. Probeer zelf eens 13 of 6.", "If you want to make 11 with four lights, start with the biggest. Does 8 fit? Yes: light 8 on, 3 is left. Does 4 fit? No. Does 2 fit? Yes, 1 is left. Does 1 fit? Yes. So 8, 2 and 1 shine: on, off, on, on. You write that as 1011. Check it by adding up again: 8 + 2 + 1 = 11. This way works for every number, as long as you always start with the biggest. Try 13 or 6 yourself."],
      bouwer: ["Zo zet je een gewoon getal om in een binair getal. Er is nog een manier: deel steeds door 2 en schrijf de rest op. 11 is 5 rest 1, 5 is 2 rest 1, 2 is 1 rest 0 en 1 is 0 rest 1. Lees de resten van onder naar boven en je krijgt ook 1011.", "That is how you turn an ordinary number into a binary number. There is another way: keep dividing by 2 and write down the remainder. 11 is 5 remainder 1, 5 is 2 remainder 1, 2 is 1 remainder 0 and 1 is 0 remainder 1. Read the remainders from bottom to top and you also get 1011."],
      maker: ["De waarde is Σ bᵢ · 2ⁱ, met i vanaf 0 rechts: 1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 11. In code haal je bit i eruit met (n >> i) & 1. Het aantal bits dat n nodig heeft is ⌊log₂ n⌋ + 1, dus 4 voor 11.", "The value is Σ bᵢ · 2ⁱ, with i starting at 0 on the right: 1·2³ + 0·2² + 1·2¹ + 1·2⁰ = 11. In code you extract bit i with (n >> i) & 1. The number of bits n needs is ⌊log₂ n⌋ + 1, so 4 for 11."]
    },
    {
      kop: ["Meer lampjes, grotere getallen", "More lights, bigger numbers"],
      tekst: ["Met vier lampjes kom je tot 15. Zet je er een vijfde lampje bij, dat 16 waard is, dan kom je tot 31. Elk lampje erbij verdubbelt hoeveel getallen je kunt maken. Met acht lampjes kom je tot 255. Dat verdubbelen gaat hard: met tien lampjes kom je al boven de duizend, met twintig boven een miljoen, en met dertig boven een miljard. Een computer hoeft voor grote getallen dus maar weinig extra lampjes te hebben.", "With four lights you get up to 15. Add a fifth light, worth 16, and you get up to 31. Every extra light doubles how many numbers you can make. With eight lights you get up to 255. That doubling goes fast: with ten lights you already pass a thousand, with twenty a million, and with thirty a billion. So a computer needs only a few extra lights for big numbers."],
      bouwer: ["Eén lampje heet een bit. Acht bits samen heten een byte: daarmee maak je 256 getallen, van 0 tot en met 255. Met n bits maak je 2 tot de macht n getallen.", "One light is called a bit. Eight bits together are called a byte: with that you make 256 numbers, from 0 to 255. With n bits you make 2 to the power n numbers."],
      maker: ["Het grootste getal met n bits is 2ⁿ − 1, omdat 1 + 2 + 4 + … + 2ⁿ⁻¹ samen 2ⁿ − 1 is. Een computer van 64 bits kan zo in één keer getallen tot ruim 18 triljoen bewaren.", "The largest number with n bits is 2ⁿ − 1, because 1 + 2 + 4 + … + 2ⁿ⁻¹ adds up to 2ⁿ − 1. A 64-bit computer can store numbers up to more than 18 quintillion in one go like that."]
    },
    {
      kop: ["Tellen op je vingers", "Counting on your fingers"],
      tekst: ["Op je vingers tel je normaal tot 10. Maar gebruik je elke vinger als lampje, omhoog of omlaag, dan kom je veel verder. De duim rechts is 1 waard, de wijsvinger 2, de middelvinger 4, en zo verder, steeds dubbel. Met één hand kom je dan tot 31. Met twee handen, tien lampjes, kom je tot 1023. Steek je dus alleen je duim en middelvinger op, dan is dat 1 + 4 = 5. Het voelt eerst vreemd, maar na een paar keer tellen gaat het vanzelf.", "On your fingers you normally count to 10. But if you use every finger as a light, up or down, you get much further. The right thumb is worth 1, the index finger 2, the middle finger 4, and so on, doubling each time. With one hand you then get to 31. With two hands, ten lights, you get to 1023. So if you only hold up your thumb and middle finger, that is 1 + 4 = 5. It feels strange at first, but after counting a few times it comes naturally."],
      bouwer: ["Elke vinger is een bit. Vijf bits hebben 2 × 2 × 2 × 2 × 2 = 32 standen, van 0 tot en met 31. Tien bits hebben 1024 standen, van 0 tot en met 1023. Gewoon tellen op tien vingers gebruikt elke vinger als één streepje: dat is maar 11 standen, van 0 tot en met 10. Binair haalt er bijna honderd keer zoveel uit.", "Every finger is a bit. Five bits have 2 × 2 × 2 × 2 × 2 = 32 states, from 0 to 31. Ten bits have 1024 states, from 0 to 1023. Ordinary counting on ten fingers uses each finger as one tally mark: that is only 11 states, from 0 to 10. Binary gets almost a hundred times as much out of it."],
      maker: ["Unair tellen met n symbolen geeft n + 1 waarden, binair 2^n. Bij n = 10 is dat 11 tegen 1024. Dezelfde verhouding verklaart waarom een adresbus van 32 lijnen 4 GiB kan adresseren. Gray-code, waarbij elke stap maar één bit verandert, wordt gebruikt bij draaiknoppen en tellers waar meerdere bits tegelijk wisselen tot foute tussenwaarden kan leiden.", "Unary counting with n symbols gives n + 1 values, binary 2^n. For n = 10 that is 11 against 1024. The same ratio explains why an address bus of 32 lines can address 4 GiB. Gray code, where every step changes only one bit, is used in rotary knobs and counters where several bits changing at once can lead to wrong intermediate values."]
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
