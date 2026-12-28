import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "binair-optellen",
  titel: ["Binair optellen", "Adding in binary"],
  sub: ["Onder elkaar, met onthouden", "In columns, with carrying"],
  icoon: "plus",
  les: "de-rekenmachine",
  spel: "optelrace",
  kaarten: [
    {
      kop: ["Net als op papier", "Just like on paper"],
      tekst: ["0 + 0 = 0. 0 + 1 = 1. Maar 1 + 1 = 10: je schrijft 0 en onthoudt 1 voor de volgende kolom. Meer hoef je niet te kennen: waar jij vroeger een hele tabel met plussommen leerde, heeft een computer genoeg aan deze drie. Dat onthouden doe je bij gewone getallen ook: 7 + 5 is 12, schrijf 2 en onthoud 1. Je begint ook hier altijd rechts.", "0 + 0 = 0. 0 + 1 = 1. But 1 + 1 = 10: you write 0 and carry 1 to the next column. You need to know no more than that: where you once learned a whole table of additions, a computer has enough with these three. You carry with ordinary numbers too: 7 + 5 is 12, write 2 and carry 1. Here too you always start on the right."]
    },
    {
      kop: ["Probeer het", "Try it"],
      tekst: ["Zet twee getallen. Bovenaan zie je wat er wordt onthouden, onderaan het antwoord. Begin met iets makkelijks, zoals 1 + 2: daar valt niets te onthouden. Neem dan 1 + 3 en kijk hoe de 1 een paar kolommen meereist. Zo zie je waarom één lampje rechts soms alles links ervan verandert.", "Set two numbers. At the top you see what is carried, at the bottom the answer. Start with something easy, such as 1 + 2: there is nothing to carry. Then take 1 + 3 and see how the 1 travels along a few columns. That shows you why one light on the right sometimes changes everything to its left."],
      proef: { t: "columns" },
      opdracht: ["Maak een som waarbij elke kolom iets onthoudt.", "Make a sum where every column carries something."]
    },
    {
      kop: ["De halve opteller", "The half adder"],
      tekst: ["ANDERS (XOR) geeft het cijfer van de kolom, EN geeft wat je onthoudt. Twee poorten en je kunt optellen. Ze kijken tegelijk naar dezelfde twee lampjes, maar stellen elk een andere vraag: zijn ze verschillend, en zijn ze allebei aan? Rekenen is hier dus niets anders dan twee simpele vragen beantwoorden.", "XOR gives the digit of the column, AND gives what you carry. Two gates and you can add. They look at the same two lights at the same time, but each asks a different question: are they different, and are they both on? So calculating here is nothing more than answering two simple questions."],
      proef: { t: "halfadder" }
    },
    {
      kop: ["Kolom na kolom", "Column after column"],
      tekst: ["Zet vier van die optellers naast elkaar en elke kolom geeft zijn 1 door. Dat is de 74HC283 uit de les De rekenmachine. Zo’n blokje telt dus getallen tot en met 15 bij elkaar op, in minder tijd dan licht nodig heeft om een voetbalveld over te steken. Wil je grotere getallen, dan geef je de laatste 1 door aan een tweede blokje.", "Put four of those adders side by side and each column passes on its 1. That is the 74HC283 from the lesson The calculator. So such a block adds numbers up to 15 in less time than light takes to cross a football field. If you want larger numbers, you pass the last 1 on to a second block."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 3 + 1", "Step by step: 3 + 1"],
      tekst: ["0011 plus 0001. Rechts: 1 + 1 = 10, schrijf 0 en onthoud 1. Volgende kolom: 1 + 0 + 1 = 10, schrijf 0 en onthoud 1. Dan 0 + 0 + 1 = 1. Samen 0100: 4. De 1 reisde dus twee kolommen door voordat hij een plek vond, net als bij 99 + 1 op papier.", "0011 plus 0001. On the right: 1 + 1 = 10, write 0 and carry 1. Next column: 1 + 0 + 1 = 10, write 0 and carry 1. Then 0 + 0 + 1 = 1. Result 0100: that is 4. So the 1 travelled two columns before it found a place, just like 99 + 1 on paper."]
    },
    {
      kop: ["Controleer het zelf", "Check it yourself"],
      tekst: ["Twijfel je? Reken beide getallen om naar gewone getallen, tel op en reken terug. 0101 is 5, 0110 is 6, samen 11. En 1011 is 8 + 2 + 1 = 11. Het klopt. Klopt het niet, kijk dan eerst naar wat je onthield: dat is bijna altijd de plek waar het misging.", "Not sure? Convert both numbers to ordinary numbers, add them and convert back. 0101 is 5, 0110 is 6, together 11. And 1011 is 8 + 2 + 1 = 11. It checks out. If it is not right, first look at what you carried: that is nearly always the culprit."]
    }
  ],
  vragen: [
    {
      q: ["Wat is 1 + 1 in binair?", "What is 1 + 1 in binary?"],
      opts: [
        ["10", "10"],
        ["2", "2"],
        ["11", "11"],
        ["01", "01"]
      ],
      a: 0,
      why: ["Twee schrijf je als 10: 0 opschrijven, 1 onthouden.", "You write two as 10: write 0, carry 1."]
    },
    {
      q: ["Wat is 0011 + 0001?", "What is 0011 + 0001?"],
      opts: [
        ["0100", "0100"],
        ["0012", "0012"],
        ["0010", "0010"],
        ["0000: de overdracht valt weg", "0000: the carry disappears"]
      ],
      a: 0,
      why: ["3 + 1 = 4. Twee kolommen onthouden een 1.", "3 + 1 = 4. Two columns carry a 1."]
    },
    {
      q: ["Welke poort geeft bij de halve opteller wat je onthoudt?", "Which gate in the half adder gives what you carry?"],
      opts: [
        ["EN", "AND"],
        ["ANDERS", "XOR"],
        ["NIET", "NOT"],
        ["OF", "OR"]
      ],
      a: 0,
      why: ["Je onthoudt alleen iets als beide bits 1 zijn: EN.", "You only carry something when both bits are 1: AND."]
    }
  ],
  kern: [
    ["Binair optellen gaat kolom voor kolom, net als op papier.", "Binary addition goes column by column, just like on paper."],
    ["1 + 1 is 10: schrijf 0 en onthoud 1.", "1 + 1 is 10: write 0 and carry 1."],
    ["Je kunt het nakijken door om te rekenen naar gewone getallen.", "You can check it by converting to ordinary numbers."]
  ]
});
