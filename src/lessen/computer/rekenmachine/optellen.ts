import { les } from '../../les.ts';

export default les({
  slug: "reken-optellen",
  titel: ["Plus met lampjes", "Plus with lights"],
  doel: ["Tel twee getallen op, kolom voor kolom, zoals op papier.", "Add two numbers, column by column, just like on paper."],
  leer: ["1 + 1 past niet in één lampje: je schrijft 0 op en geeft 1 door aan de buurman. Twee poortwachters doen dat voor je.", "1 + 1 does not fit in one light: you write 0 and pass 1 on to the neighbour. Two gatekeepers do that for you."],
  kaarten: [
    {
      kop: ["Optellen per kolom", "Adding per column"],
      tekst: ["Op papier tel je van rechts naar links, kolom voor kolom. Met lampjes doe je precies hetzelfde. 0 + 0 = 0, 0 + 1 = 1 en 1 + 0 = 1. Alleen 1 + 1 is lastig: dat is 2, en 2 schrijf je met lampjes als 10. Je schrijft 0 op en geeft 1 door aan de volgende kolom. Meer gevallen zijn er niet. Op papier moet je alle sommen tot 9 + 9 kennen, dat zijn er honderd; een computer heeft er aan vier genoeg. Daarom is een rekenchip zo eenvoudig te bouwen.", "On paper you add from right to left, column by column. With lights you do exactly the same. 0 + 0 = 0, 0 + 1 = 1 and 1 + 0 = 1. Only 1 + 1 is tricky: that is 2, and with lights you write 2 as 10. You write down 0 and carry 1 to the next column. There are no more cases. On paper you have to know all sums up to 9 + 9, which is a hundred; a computer needs only four. That is why a calculating chip is so easy to build."],
      bouwer: ["Je telt per kolom (bit) op, van de minst belangrijke bit rechts naar links. 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1. Dat gaat precies zoals optellen op papier.", "You add per column (bit), from the least significant bit on the right to the left. 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1. That works exactly like adding on paper."],
      maker: ["Binair optellen gaat per bitpositie, van LSB naar MSB. Per kolom tel je drie bits op: Aᵢ, Bᵢ en de carry-in Cᵢ. Het resultaat is een sombit Sᵢ en een carry-out Cᵢ₊₁.", "Binary addition works per bit position, from LSB to MSB. Per column you add three bits: Aᵢ, Bᵢ and the carry-in Cᵢ. The result is a sum bit Sᵢ and a carry-out Cᵢ₊₁."]
    },
    {
      kop: ["1 + 1 = 10", "1 + 1 = 10"],
      tekst: ["1 + 1 is twee. Dat past niet in één lampje. Je zet het lampje uit en geeft 1 door aan het lampje links, dat twee keer zoveel waard is. Net als 5 + 5 = 10 op papier: 0 opschrijven, 1 onthouden. Het lijkt op een eierdoos: zit hij vol, dan schuif je hem door en begin je met een lege. Lees 10 hier dus niet als tien, maar als één twee en nul enen. Dat doorgeven heet de overdracht (carry), en die kom je bij elke opteller tegen.", "1 + 1 is two. That does not fit in one light. You turn the light off and pass 1 to the light on the left, which is worth twice as much. Just like 5 + 5 = 10 on paper: write 0, carry 1. It is like an egg box: when it is full, you pass it on and start with an empty one. So do not read 10 here as ten, but as one two and zero ones. That passing on is called the carry, and you will meet it in every adder."],
      bouwer: ["1 + 1 = 10 binair: de sombit wordt 0 en er gaat een 1 naar de volgende kolom. Die 1 heet de carry (overdracht). Met de carry erbij kan een kolom ook 1 + 1 + 1 = 11 krijgen.", "1 + 1 = 10 in binary: the sum bit becomes 0 and a 1 goes to the next column. That 1 is called the carry. With the carry, a column can also get 1 + 1 + 1 = 11."],
      maker: ["Per kolom geldt Aᵢ + Bᵢ + Cᵢ = 2·Cᵢ₊₁ + Sᵢ. De grootste kolomsom is 3 = 11₂. Twee getallen van n bits geven samen hooguit n + 1 bits: 15 + 15 = 30 = 11110₂.", "Per column Aᵢ + Bᵢ + Cᵢ = 2·Cᵢ₊₁ + Sᵢ. The largest column sum is 3 = 11₂. Two n-bit numbers together give at most n + 1 bits: 15 + 15 = 30 = 11110₂."]
    },
    {
      kop: ["Twee poortwachters", "Two gatekeepers"],
      tekst: ["Per kolom zijn er twee poortwachters. ANDERS (XOR) zegt 1 als precies één ingang 1 is: dat is het cijfer. EN (AND) zegt 1 als ze allebei 1 zijn: dat is wat je doorgeeft. Meer is optellen niet. Samen heten ze een halve opteller. Half, omdat er nog geen plek is voor de 1 die van rechts kan komen. Zet je er twee achter elkaar, met een OF erbij, dan kan een kolom drie dingen optellen, en dat is genoeg voor elk getal.", "Each column has two gatekeepers. XOR says 1 if exactly one input is 1: that is the digit. AND says 1 if both are 1: that is what you carry. That is all adding is. Together they are called a half adder. Half, because there is no place yet for the 1 that may come from the right. Put two in a row, with an OR added, and a column can add three things, which is enough for any number."],
      bouwer: ["Een halve opteller (half adder) is één ANDERS-poort (XOR) voor de som en één EN-poort (AND) voor de carry. Voor de volgende kolommen heb je een volle opteller (full adder) nodig, die ook de carry van rechts meeneemt.", "A half adder is one XOR gate for the sum and one AND gate for the carry. For the next columns you need a full adder, which also takes the carry from the right."],
      maker: ["Halve opteller: S = A ⊕ B, C = A · B. Volle opteller: S = A ⊕ B ⊕ Cᵢₙ, Cₒᵤₜ = A·B + Cᵢₙ·(A ⊕ B). Vier volle optellers achter elkaar zijn een ripple-carry adder; de 74HC283 versnelt het met carry lookahead.", "Half adder: S = A ⊕ B, C = A · B. Full adder: S = A ⊕ B ⊕ Cᵢₙ, Cₒᵤₜ = A·B + Cᵢₙ·(A ⊕ B). Four full adders in a row form a ripple-carry adder; the 74HC283 speeds it up with carry lookahead."]
    },
    {
      kop: ["Reken het na: 5 + 3", "Work it out: 5 + 3"],
      tekst: ["5 is 0101 en 3 is 0011. Rechts: 1 + 1 = 10, schrijf 0 en geef 1 door. Tweede kolom: 0 + 1 en de doorgegeven 1 is weer 10: schrijf 0, geef 1 door. Derde kolom: 1 + 0 + 1 = 10: schrijf 0, geef 1 door. Vierde kolom: 0 + 0 + 1 = 1. Het antwoord is 1000, en dat is 8. Hier schoof de 1 dus helemaal van rechts naar links door. Dat kost een chip de meeste tijd: de laatste kolom weet zijn antwoord pas als alle andere klaar zijn.", "5 is 0101 and 3 is 0011. On the right: 1 + 1 = 10, write 0 and pass 1 on. Second column: 0 + 1 and the passed-on 1 is 10 again: write 0, pass 1 on. Third column: 1 + 0 + 1 = 10: write 0, pass 1 on. Fourth column: 0 + 0 + 1 = 1. The answer is 1000, and that is 8. So here the 1 moved all the way from right to left. That takes a chip the most time: the last column only knows its answer when all the others are done."],
      bouwer: ["Wat je doorgeeft, heet de overdracht. In elke kolom tel je drie dingen op: het cijfer van A, het cijfer van B en de overdracht uit de kolom ernaast.", "What you pass on is called the carry. In every column you add three things: the digit of A, the digit of B and the carry from the column next to it."],
      maker: ["Een kolom met drie ingangen heet een volle opteller. Het cijfer is A ANDERS B ANDERS de overdracht. De nieuwe overdracht is 1 als minstens twee van de drie 1 zijn. Vier volle optellers naast elkaar maken een opteller voor vier bits.", "A column with three inputs is called a full adder. The digit is A XOR B XOR the carry. The new carry is 1 if at least two of the three are 1. Four full adders side by side make an adder for four bits."]
    },
    {
      kop: ["Als het niet meer past", "When it no longer fits"],
      tekst: ["Met vier lampjes kom je tot 15. Tel je 9 + 9 op, dan is het antwoord 18. Dat past niet. De laatste kolom geeft nog 1 door, maar er is geen lampje meer om die op te vangen. Je ziet 0010, en dat is 2. Een rekenchip heeft daarom een extra lampje dat aangaat als het niet meer past. Een oude kilometerteller doet hetzelfde: na 99999 staat hij weer op 0.", "With four lights you get up to 15. Add 9 + 9 and the answer is 18. That does not fit. The last column still passes 1 on, but there is no light left to catch it. You see 0010, and that is 2. That is why a calculating chip has an extra light that goes on when it no longer fits. An old mileage counter does the same: after 99,999 it is back at 0."],
      bouwer: ["Dat extra lampje heet de overloop. Een programma kijkt ernaar om te weten of het antwoord nog klopt. In een processor is dat één bit in een apart vakje, de carry-vlag. Met die bit kan hij ook grotere getallen in twee stukken optellen.", "That extra light is called the overflow. A program looks at it to know whether the answer is still right. In a processor that is one bit in a separate spot, the carry flag. With that bit it can also add larger numbers in two parts."],
      maker: ["Bij getallen zonder min is de overdracht uit de hoogste kolom het teken van overloop. Bij getallen die ook negatief kunnen zijn, is er overloop als de overdracht in en uit de hoogste kolom verschillen.", "With numbers without a minus, the carry out of the highest column is the sign of overflow. With numbers that can also be negative, there is overflow when the carries into and out of the highest column differ."]
    },
    {
      kop: ["Doorgeven kost tijd", "Passing on takes time"],
      tekst: ["Bij 0111 + 0001 moet de 1 die je doorgeeft van rechts helemaal naar links lopen. De tweede kolom moet wachten op de eerste, de derde op de tweede. Met vier lampjes is dat snel genoeg. Maar met 64 lampjes moet het laatste lampje wachten tot 63 andere klaar zijn. Daarom kijken snelle rekenchips vooruit: ze rekenen tegelijk uit waar er iets wordt doorgegeven.", "With 0111 + 0001 the 1 you pass on has to travel from the right all the way to the left. The second column has to wait for the first, the third for the second. With four lights that is fast enough. But with 64 lights the last light has to wait until 63 others are done. That is why fast arithmetic chips look ahead: they work out at the same time where something is passed on."],
      bouwer: ["Een opteller waarbij elke kolom wacht op de vorige heet een ripple-carry-opteller. Elke kolom kost een paar poorten aan vertraging, dus bij 64 bits wordt het traag. Een vooruitkijkende opteller (carry-lookahead) rekent per groepje kolommen meteen uit of er een 1 doorgegeven zal worden. Dat kost meer poorten, maar het antwoord is veel sneller klaar.", "An adder where each column waits for the previous one is called a ripple-carry adder. Each column costs a few gates of delay, so at 64 bits it gets slow. A look-ahead adder (carry-lookahead) works out per group of columns straight away whether a 1 will be passed on. That costs more gates, but the answer is ready much sooner."],
      maker: ["Per bit definieer je genereren g = a·b en doorlaten p = a ⊕ b; de carry is c(i+1) = g(i) + p(i)·c(i). Lookahead vouwt die recursie uit, zodat de vertraging O(log n) wordt in plaats van O(n). Prefix-optellers als Kogge-Stone en Brent-Kung zijn de standaard in processors; de 74HC283 · vier-bit opteller gebruikt intern al lookahead.", "Per bit you define generate g = a·b and propagate p = a ⊕ b; the carry is c(i+1) = g(i) + p(i)·c(i). Lookahead unrolls that recursion, so the delay becomes O(log n) instead of O(n). Prefix adders such as Kogge-Stone and Brent-Kung are the standard in processors; the 74HC283 · four-bit adder already uses lookahead internally."]
    }
  ],
  proef: {
    w: "plus",
    kop: ["Tel op met lampjes", "Add with lights"],
    tekst: ["Zet getal A en getal B met de lampjes. Onderaan zie je het antwoord, en bovenaan wat er wordt doorgegeven.", "Set number A and number B with the lights. At the bottom you see the answer, and at the top what is carried."],
    opdracht: ["Reken 6 + 7 uit.", "Work out 6 + 7."]
  },
  vragen: [
    {
      q: ["Wat is 1 + 1 met lampjes?", "What is 1 + 1 with lights?"],
      opts: [
        ["10: dit lampje uit, de buurman aan", "10: this light off, the neighbour on"],
        ["2: het lampje brandt dubbel zo fel", "2: the light shines twice as bright"],
        ["11", "11"],
        ["00: beide lampjes zijn uit en er schuift niets door", "00: both lights are off and nothing carries over"]
      ],
      a: 0,
      why: ["Twee past niet in één lampje. Je geeft 1 door aan het lampje dat 2 waard is.", "Two does not fit in one light. You pass 1 to the light worth 2."]
    },
    {
      q: ["Welke poortwachter geeft het cijfer van een kolom?", "Which gatekeeper gives the digit of a column?"],
      opts: [
        ["ANDERS (XOR)", "XOR"],
        ["EN (AND)", "AND"],
        ["NIET (NOT)", "NOT"],
        ["OF (OR)", "OR"]
      ],
      a: 0,
      why: ["ANDERS zegt 1 als precies één ingang 1 is. Bij 1 + 1 zegt hij 0, want je schrijft 0 op.", "XOR says 1 if exactly one input is 1. For 1 + 1 it says 0, because you write 0."]
    },
    {
      q: ["Je telt 15 + 1 op met vier lampjes. Wat gebeurt er?", "You add 15 + 1 with four lights. What happens?"],
      opts: [
        ["Er is een vijfde lampje nodig: het antwoord is 16", "A fifth light is needed: the answer is 16"],
        ["Het antwoord is 15", "The answer is 15"],
        ["Alle lampjes gaan aan", "All the lights come on"],
        ["De vier lampjes laten 1 zien, zonder extra lampje", "The four lights show 1 without an extra light"]
      ],
      a: 0,
      why: ["Alle vier geven ze 1 door, tot er links één overblijft. Dat is het lampje van 16.", "All four pass on 1, until one is left over on the left. That is the light for 16."]
    }
  ],
  kern: [
    ["Met lampjes tel je kolom voor kolom op, van rechts naar links.", "With lights you add column by column, from right to left."],
    ["1 + 1 past niet in één lampje: je schrijft 0 op en geeft 1 door aan de buurman.", "1 + 1 does not fit in one light: you write 0 and pass 1 to the neighbour."],
    ["ANDERS (XOR) geeft het cijfer, EN (AND) geeft wat je doorgeeft.", "XOR gives the digit, AND gives what you carry."]
  ],
  bouw: "optellen-met-lampjes"
});
