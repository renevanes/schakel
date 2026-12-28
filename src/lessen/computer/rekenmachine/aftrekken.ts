import { les } from '../../les.ts';

export default les({
  slug: "reken-aftrekken",
  titel: ["Min met lampjes", "Minus with lights"],
  doel: ["Haal een getal van een ander af, met lenen, zoals op papier.", "Take one number away from another, with borrowing, just like on paper."],
  leer: ["Aftrekken gaat ook kolom voor kolom. Is een kolom te klein, dan leen je 1 van de buurman. Een chip doet het slimmer: hij telt het omgekeerde op.", "Subtracting also goes column by column. If a column is too small, you borrow 1 from the neighbour. A chip does it more cleverly: it adds the opposite."],
  kaarten: [
    {
      kop: ["Weghalen per kolom", "Taking away per column"],
      tekst: ["1 − 0 = 1, 1 − 1 = 0 en 0 − 0 = 0. Dat is makkelijk. Alleen 0 − 1 lukt niet zomaar. Dan leen je bij de buurman links, net als op papier. Hoe dat werkt, zie je zo. Het lijkt op betalen met briefjes: heb je alleen een briefje van tien en moet je drie euro geven, dan wissel je het eerst om. Bij lampjes wissel je om in tweeën in plaats van tienen. De rest van de som blijft gewoon kolom voor kolom, van rechts naar links.", "1 − 0 = 1, 1 − 1 = 0 and 0 − 0 = 0. That is easy. Only 0 − 1 does not work just like that. Then you borrow from the neighbour on the left, just like on paper. You will see how that works in a moment. It is like paying with notes: if you only have a ten and have to pay three euros, you change it first. With lights you change into twos instead of tens. The rest of the sum simply stays column by column, from right to left."],
      bouwer: ["Zo’n lampje heet een bit, en omwisselen heet lenen (borrow). Leen je bij de buurman links, dan krijg je er 2 bij, want zijn lampje is twee keer zoveel waard. Dus 0 − 1 wordt 2 − 1 = 1, en links gaat er 1 af. Zo wordt 10 − 01, dat is 2 − 1, precies 01.", "Such a light is called a bit, and exchanging is called borrowing. If you borrow from the neighbour on the left, you get 2, because that light is worth twice as much. So 0 − 1 becomes 2 − 1 = 1, and 1 goes off on the left. That way 10 − 01, which is 2 − 1, becomes exactly 01."],
      maker: ["Per kolom: D = A ⊕ B ⊕ Bᵢₙ en Bₒᵤₜ = ¬A·B + Bᵢₙ·¬(A ⊕ B). Dat is een volle aftrekker (full subtractor), het spiegelbeeld van de volle opteller.", "Per column: D = A ⊕ B ⊕ Bᵢₙ and Bₒᵤₜ = ¬A·B + Bᵢₙ·¬(A ⊕ B). That is a full subtractor, the mirror image of the full adder."]
    },
    {
      kop: ["Lenen bij de buurman", "Borrowing from the neighbour"],
      tekst: ["Bij 0 − 1 leen je 1 van het lampje links. Dat is hier 2 waard, dus 2 − 1 = 1. De buurman heeft er nu wel één minder. Op papier doe je hetzelfde bij 20 − 7. De 0 leent bij de 2, die daardoor een 1 wordt, en je rekent 10 − 7 = 3. Samen is dat 13. Staat er bij de buurman ook een 0, dan leent die op zijn beurt weer een plek verder. Zo kan lenen een heel stuk doorschuiven, net als onthouden bij plus.", "For 0 − 1 you borrow 1 from the light on the left. Here it is worth 2, so 2 − 1 = 1. The neighbour now has one less. On paper you do the same for 20 − 7. The 0 borrows from the 2, which becomes a 1, and you work out 10 − 7 = 3. Together that is 13. If the neighbour is also a 0, it in turn borrows one place further. That way borrowing can move along quite a distance, just like carrying in addition."],
      bouwer: ["Bij 0 − 1 leen je van de bit links, die 2 waard is in deze kolom: 2 − 1 = 1. De bit links wordt één lager (borrow). Kan de linker bit niet uitlenen, dan leent hij zelf verder.", "For 0 − 1 you borrow from the bit on the left, which is worth 2 in this column: 2 − 1 = 1. The bit on the left goes down by one (borrow). If the left bit cannot lend, it borrows further itself."],
      maker: ["Een borrow maakt de kolom 2 groter en de volgende kolom 1 kleiner. Blijft er links een borrow over, dan is B > A en het antwoord negatief: met alleen positieve bits (unsigned) kun je dat niet tonen.", "A borrow makes the column 2 larger and the next column 1 smaller. If a borrow is left over at the left, B > A and the answer is negative: with only positive bits (unsigned) you cannot show that."]
    },
    {
      kop: ["Zo doet een chip het", "How a chip does it"],
      tekst: ["Een rekenchip heeft geen apart aftrekblok. Hij draait alle lampjes van B om, telt er 1 bij en gebruikt dan gewoon de opteller. Dat trucje heet tweecomplement. Zo heeft de chip aan één blok genoeg, en dat scheelt poorten, ruimte en warmte. Het werkt omdat een getal plus zijn omgedraaide versie altijd alleen maar brandende lampjes geeft. Tel je daar nog 1 bij op, dan klapt alles om naar nul, precies wat je wilt bij A − A.", "A calculator chip has no separate subtracting block. It flips all the lights of B, adds 1 and then just uses the adder. That trick is called two’s complement. That way the chip needs only one block, which saves gates, space and heat. It works because a number plus its inverted version always gives nothing but lit lights. Add 1 more, and everything flips to zero, exactly what you want for A − A."],
      bouwer: ["Een ALU (rekenblok) trekt af met de opteller: keer alle bits van B om met ANDERS-poorten (XOR) en zet de carry-in op 1. A + (omgekeerde B) + 1 = A − B. Dat heet tweecomplement.", "An ALU subtracts with the adder: flip all bits of B with XOR gates and set the carry-in to 1. A + (flipped B) + 1 = A − B. That is called two’s complement."],
      maker: ["In n bits geldt −B ≡ ¬B + 1 (mod 2ⁿ), dus A − B = A + ¬B + 1. Met één stuurlijn M gaat B via XOR-poorten (B ⊕ M) en M als C₀ naar de 74HC283. De carry-out is dan 1 als er géén borrow was.", "In n bits −B ≡ ¬B + 1 (mod 2ⁿ), so A − B = A + ¬B + 1. With one control line M, B goes through XOR gates (B ⊕ M) and M goes to C₀ of the 74HC283. The carry-out is then 1 when there was no borrow."]
    },
    {
      kop: ["Reken het na: 6 − 3", "Work it out: 6 − 3"],
      tekst: ["6 is 0110 en 3 is 0011. Rechts: 0 − 1 lukt niet, dus leen je bij de buurman: 2 − 1 = 1. De buurman was 1, maar gaf er één weg, en moet zelf ook 1 weghalen: weer lenen, 2 − 1 = 1. Derde kolom: 1, maar die gaf er één weg: 0. Vierde kolom: 0. Het antwoord is 0011, en dat is 3. Kijk het na door terug te tellen: 0011 plus 0011 is weer 0110. Zo’n controle met plus werkt bij elke aftreksom.", "6 is 0110 and 3 is 0011. On the right: 0 − 1 does not work, so you borrow from the neighbour: 2 − 1 = 1. The neighbour was 1, but gave one away, and also has to take 1 away itself: borrow again, 2 − 1 = 1. Third column: 1, but it gave one away: 0. Fourth column: 0. The answer is 0011, and that is 3. Check it by adding back: 0011 plus 0011 is 0110 again. Such a check with addition works for every subtraction."],
      bouwer: ["In elke kolom haal je twee dingen weg: het cijfer van B en wat de kolom rechts ervan leende. Lukt dat niet, dan leen je zelf bij de kolom links.", "In every column you take away two things: the digit of B and what the column to the right borrowed. If that does not work, you borrow from the column to the left yourself."],
      maker: ["Per kolom is het verschil A ANDERS B ANDERS wat er geleend werd. Lenen naar links gebeurt als A kleiner is dan B plus wat er al geleend was. Een rekenchip doet dit zelden apart: hij gebruikt de opteller met het trucje van de volgende kaart.", "Per column the difference is A XOR B XOR what was borrowed. Borrowing to the left happens when A is smaller than B plus what was already borrowed. A calculating chip rarely does this separately: it uses the adder with the trick on the next card."]
    },
    {
      kop: ["Reken het na: het trucje", "Work it out: the trick"],
      tekst: ["Reken 6 − 3 met het trucje. Draai de lampjes van 3 om: 0011 wordt 1100. Tel er 1 bij: 1101. Tel dat op bij 6: 0110 + 1101 = 10011. Het voorste lampje past niet meer en valt weg. Over blijft 0011: dat is 3. Dezelfde opteller kan dus ook aftrekken. Dat wegvallen is geen slordigheid, maar hoort erbij: er zijn maar vier lampjes. Een klok doet hetzelfde: drie uur terug komt op dezelfde plek uit als negen uur vooruit, want het rondje van twaalf valt weg.", "Work out 6 − 3 with the trick. Flip the lights of 3: 0011 becomes 1100. Add 1: 1101. Add that to 6: 0110 + 1101 = 10011. The front light no longer fits and drops off. What is left is 0011: that is 3. So the same adder can also subtract. That dropping off is not carelessness, it is part of the trick: there are only four lights. A clock does the same: three hours back ends in the same place as nine hours forward, because the full circle of twelve drops off."],
      bouwer: ["Omdraaien en 1 erbij heet het tweecomplement van een getal. In vier bits is het tweecomplement van 3 gelijk aan 13, en 6 + 13 = 19, wat in vier bits 3 is.", "Flipping and adding 1 is called the two’s complement of a number. In four bits the two’s complement of 3 equals 13, and 6 + 13 = 19, which in four bits is 3."],
      maker: ["In tweecomplement is het voorste bit bij vier bits min 8 waard: 1101 is −8 + 4 + 1 = −3. Daarom is A − B gelijk aan A + (NIET B) + 1, en heeft een rekenchip voor min alleen een rij NIET-poorten en een ingang voor die 1 nodig.", "In two’s complement the front bit is worth minus 8 with four bits: 1101 is −8 + 4 + 1 = −3. That is why A − B equals A + (NOT B) + 1, and a calculating chip only needs a row of NOT gates and an input for that 1 to subtract."]
    },
    {
      kop: ["Getallen onder nul", "Numbers below zero"],
      tekst: ["Wat is 3 − 6? Met het trucje komt er 1101 uit, en er valt niets voor af. Dat lijkt 13, maar het antwoord is −3. Daarom maken computers een afspraak: het linker lampje telt niet voor 8, maar voor −8. Dan is 1101 gelijk aan −8 + 4 + 1 = −3. Zo kunnen vier lampjes de getallen van −8 tot en met 7 laten zien. Brandt het linker lampje, dan weet je dus meteen: dit is een getal onder nul.", "What is 3 − 6? With the trick 1101 comes out, and nothing falls off the front. That looks like 13, but the answer is −3. That is why computers make an agreement: the left light does not count for 8, but for −8. Then 1101 equals −8 + 4 + 1 = −3. That way four lights can show the numbers from −8 to 7. So if the left light is on, you know at once: this is a number below zero."],
      bouwer: ["Deze afspraak heet het tweecomplement. Het linker bit heeft een negatief gewicht, de andere bits tellen gewoon. Een getal is dus negatief als het linker lampje brandt. Het mooie is dat de opteller niets hoeft te weten: dezelfde schakeling rekent goed met en zonder min. Met 8 lampjes kom je zo van −128 tot en met 127.", "This agreement is called two’s complement. The left bit has a negative weight, the other bits count as usual. So a number is negative when the left light is on. The nice part is that the adder needs to know nothing: the same circuit calculates correctly with and without minus. With 8 lights you get from −128 to 127."],
      maker: ["In n-bit tweecomplement is de waarde −b(n−1)·2^(n−1) + Σ b(i)·2^i, bereik −2^(n−1) tot 2^(n−1) − 1. Negeren is inverteren plus 1, dus 0 heeft één representatie. Optellen modulo 2^n werkt identiek voor signed en unsigned; alleen de overloopvlag verschilt: signed overloop treedt op als de carry in en uit het tekenbit verschillen.", "In n-bit two’s complement the value is −b(n−1)·2^(n−1) + Σ b(i)·2^i, range −2^(n−1) to 2^(n−1) − 1. Negation is invert plus 1, so 0 has one representation. Addition modulo 2^n works identically for signed and unsigned; only the overflow flag differs: signed overflow occurs when the carry into and out of the sign bit differ."]
    }
  ],
  proef: {
    w: "min",
    kop: ["Trek af met lampjes", "Subtract with lights"],
    tekst: ["Zet getal A en getal B. Onderaan zie je wat overblijft, en bovenaan waar je moest lenen.", "Set number A and number B. At the bottom you see what is left, and at the top where you had to borrow."],
    opdracht: ["Reken 12 − 5 uit.", "Work out 12 − 5."]
  },
  vragen: [
    {
      q: ["Wat doe je bij 0 − 1 in een kolom?", "What do you do for 0 − 1 in a column?"],
      opts: [
        ["Je leent 1 van het lampje links", "You borrow 1 from the light on the left"],
        ["Je schrijft −1 op", "You write −1"],
        ["Je slaat de kolom over", "You skip the column"],
        ["Je leent 1 van het lampje rechts", "You borrow 1 from the light on the right"]
      ],
      a: 0,
      why: ["Het lampje links is twee keer zoveel waard. Met die 2 kun je wel 1 weghalen.", "The light on the left is worth twice as much. With that 2 you can take away 1."]
    },
    {
      q: ["Wat is 7 − 7?", "What is 7 − 7?"],
      opts: [
        ["0: alle lampjes uit", "0: all lights off"],
        ["7", "7"],
        ["14", "14"],
        ["1: er blijft één lampje over", "1: one light stays on"]
      ],
      a: 0,
      why: ["Alles wat aan was, wordt weggehaald.", "Everything that was on is taken away."]
    },
    {
      q: ["Hoe trekt een rekenchip af?", "How does a calculator chip subtract?"],
      opts: [
        ["Hij draait B om, telt er 1 bij en telt op", "It flips B, adds 1 and adds up"],
        ["Met een apart aftrekblok", "With a separate subtracting block"],
        ["Dat kan een chip niet", "A chip cannot do that"],
        ["Hij draait A om, telt er 1 bij en telt op", "It flips A, adds 1 and adds"]
      ],
      a: 0,
      why: ["Zo kan dezelfde opteller ook aftrekken. Dat bouw je in Plus en min.", "That way the same adder can also subtract. You build that in Plus and minus."]
    }
  ],
  kern: [
    ["Aftrekken gaat ook kolom voor kolom.", "Subtracting also goes column by column."],
    ["Bij 0 − 1 leen je 1 van de buurman links; die is daar 2 waard.", "With 0 − 1 you borrow 1 from the neighbour on the left; there it is worth 2."],
    ["Een chip trekt af door B om te keren, er 1 bij te tellen en dan op te tellen.", "A chip subtracts by flipping B, adding 1 and then adding."]
  ],
  bouw: "plus-en-min"
});
