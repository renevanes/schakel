import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "poorten-uit-poorten",
  titel: ["Poorten uit poorten", "Gates from gates"],
  sub: ["Elke poort uit stroomdeurtjes of uit NEN", "Every gate from valves or from NAND"],
  icoon: "gates",
  les: "de-traplamp-uit-vier-nen-poorten",
  spel: "poortpuzzel",
  kaarten: [
    {
      kop: ["Achter elkaar of naast elkaar", "In a row or side by side"],
      tekst: ["Twee knoppen achter elkaar vóór het lampje: dat is EN (hieronder). Zet twee stroomdeurtjes achter elkaar langs het lampje. Zijn ze allebei open, dan gaat het lampje uit: NEN (NAND). Naast elkaar is één open deurtje genoeg: NOF (NOR). De plek van de deurtjes bepaalt dus welke regel je krijgt, met precies dezelfde onderdelen.", "Two buttons in a row in front of the light: that is AND (below). Put two valves in a row alongside the light. When both are open, the light goes out: NAND. Side by side, one open valve is enough: NOR. So the position of the valves decides which rule you get, with exactly the same parts."],
      proef: { t: "series" }
    },
    {
      kop: ["Een omkeerder erachter", "An inverter after it"],
      tekst: ["Zet je een omkeerder achter NEN, dan krijg je EN (AND). Achter NOF krijg je OF (OR). Zo zitten de blokjes 74HC08 en 74HC32 vanbinnen in elkaar. Dat voelt als een omweg: eerst omkeren en dan weer terug. Toch is het in een chip de kortste weg, want de poorten met een rondje zijn het makkelijkst te maken en de omkeerder is heel klein.", "Put an inverter after NAND and you get AND. After NOR you get OR. That is how the 74HC08 and 74HC32 blocks are built inside. That feels like a detour: first invert and then back again. Yet in a chip it is the shortest way, because the gates with a circle are the easiest to make and the inverter is very small."],
      proef: { t: "gates" }
    },
    {
      kop: ["ANDERS uit vier NEN-poorten", "XOR from four NAND gates"],
      tekst: ["Poort 1 kijkt of A en B allebei 1 zijn. Poort 2 en 3 vergelijken A en B elk met dat antwoord. Poort 4 voegt ze samen. Uit komt ANDERS (XOR): 1 als A en B verschillen. Zo ontstaat er een nieuwe regel, terwijl er niets anders gebruikt wordt dan vier keer dezelfde poort. Op een 74HC00 zitten er precies vier: één blokje is dus genoeg.", "Gate 1 checks whether A and B are both 1. Gates 2 and 3 each compare A and B with that answer. Gate 4 combines them. Out comes XOR: 1 when A and B differ. That gives a new rule, while nothing is used except the same gate four times. A 74HC00 holds exactly four: so one block is enough."],
      proef: { t: "nand" }
    }
  ],
  voorbeelden: [
    {
      kop: ["NIET uit NEN", "NOT from NAND"],
      tekst: ["Verbind beide ingangen van een NEN-poort met hetzelfde draadje. Dan zijn A en B altijd gelijk. 0 en 0 geeft 1, 1 en 1 geeft 0. Zo wordt NEN een omkeerder. Een poort met twee ingangen kan dus ook doen alsof hij er maar één heeft. Heb je op je blokje nog een NEN over, dan hoef je voor een omkeerder geen nieuw blokje te pakken.", "Connect both inputs of a NAND gate to the same wire. Then A and B are always the same. 0 and 0 gives 1, 1 and 1 gives 0. That turns NAND into an inverter. So a gate with two inputs can also act as if it had only one. If you have a NAND left on your block, you need not fetch a new block for an inverter."]
    },
    {
      kop: ["Reken het na", "Check it"],
      tekst: ["Neem A 1 en B 0. Alle vier zijn NEN-poorten. Poort 1 krijgt 1 en 0: uit komt 1. Poort 2 krijgt A en 1: 0. Poort 3 krijgt B en 1: 1. Poort 4 krijgt 0 en 1: 1. A en B verschillen, dus dat klopt. Doe de andere drie gevallen ook eens; met een blaadje erbij is het in een paar minuten gedaan.", "Take A 1 and B 0. All four are NAND gates. Gate 1 gets 1 and 0: out comes 1. Gate 2 gets A and 1: 0. Gate 3 gets B and 1: 1. Gate 4 gets 0 and 1: 1. A and B differ, so that is right. Try the other three cases too; with a piece of paper it takes only a few minutes."]
    }
  ],
  vragen: [
    {
      q: ["Welke poort krijg je met een omkeerder achter een NOF (NOR)?", "Which gate do you get with an inverter after a NOR?"],
      opts: [
        ["OF (OR)", "OR"],
        ["EN (AND)", "AND"],
        ["ANDERS (XOR)", "XOR"],
        ["NOF (NOR), want de omkeerder verandert de regel niet", "NOR, because the inverter does not change the rule"]
      ],
      a: 0,
      why: ["NOF is OF omgekeerd. Nog een keer omkeren geeft weer OF.", "NOR is OR flipped. Flipping it once more gives OR again."]
    },
    {
      q: ["Hoeveel NEN-poorten (NAND) heb je nodig voor één ANDERS-poort (XOR)?", "How many NAND gates do you need for one XOR gate?"],
      opts: [
        ["Vier", "Four"],
        ["Twee", "Two"],
        ["Eén", "One"],
        ["Drie", "Three"]
      ],
      a: 0,
      why: ["Eén die A en B samen bekijkt, twee die elk een ingang vergelijken, en één die alles samenvoegt.", "One that looks at A and B together, two that each compare one input, and one that combines everything."]
    },
    {
      q: ["Neem de eerste NEN-poort van een ANDERS met vier NEN-poorten. A is 1. B is eerst 1, daarna 0. Wat geeft die eerste poort?", "Take the first NAND gate in an XOR made of four NAND gates. A is 1. B is 1 first, then 0. What does that first gate output?"],
      opts: [
        ["0 → 1", "0 → 1"],
        ["0 → 0", "0 → 0"],
        ["1 → 0", "1 → 0"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["NEN zegt alleen 0 als beide ingangen 1 zijn. Hier zijn ze allebei 1. Met B op 0 zijn ze niet allebei 1 en geeft die poort 1.", "NAND only says 0 when both inputs are 1. Here they are both 1. With B at 0 they are not both 1, so that gate outputs 1."]
    }
  ],
  kern: [
    ["Een omkeerder achter NEN geeft EN; achter NOF geeft OF.", "An inverter after NAND gives AND; after NOR gives OR."],
    ["Een NEN-poort met beide ingangen aan elkaar is een NIET-poort.", "A NAND gate with both inputs tied together is a NOT gate."],
    ["Vier NEN-poorten samen maken een ANDERS-poort (XOR).", "Four NAND gates together make an XOR gate."]
  ]
});
