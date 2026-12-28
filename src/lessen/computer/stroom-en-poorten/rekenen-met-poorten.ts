import { les } from '../../les.ts';

export default les({
  slug: "vak-rekenen-met-poorten",
  titel: ["Rekenen met poorten", "Calculating with gates"],
  doel: ["Schrijf een schakeling op als formule, reken ermee en maak hem kleiner, zodat je minder poorten nodig hebt.", "Write a circuit as a formula, calculate with it and make it smaller, so you need fewer gates."],
  leer: ["Met de rekenkunde van Boole maak je van een waarheidstabel een formule, en van een lange formule een korte.", "With Boolean algebra you turn a truth table into a formula, and a long formula into a short one."],
  kaarten: [
    {
      kop: ["Poorten als rekensommen", "Gates as sums"],
      tekst: ["Een poort kun je opschrijven als een rekensom met alleen 0 en 1. EN schrijf je als een puntje, zoals keer: A·B is alleen 1 als A en B allebei 1 zijn. OF schrijf je als plus: A + B is 1 als er minstens één 1 is. NIET schrijf je met een streepje ervoor: ¬A. Zo past een hele tekening vol poorten op één regel. Net als bij gewone sommen gaat keer voor plus: A + B·C betekent dus eerst B EN C, en daarna OF met A.", "You can write a gate as a sum with only 0 and 1. AND is written as a dot, like times: A·B is only 1 if A and B are both 1. OR is written as plus: A + B is 1 if at least one is 1. NOT is written with a mark in front: ¬A. That way a whole drawing full of gates fits on one line. Just as with ordinary sums, times goes before plus: so A + B·C means first B AND C, and then OR with A."],
      bouwer: ["Dit heet de algebra van Boole, naar George Boole. EN (AND) is A·B, OF (OR) is A + B, NIET (NOT) is ¬A of A met een streep erboven. Het lijkt gewoon rekenen, met één verschil: 1 + 1 = 1, want OF is al waar zodra één ingang 1 is.", "This is called Boolean algebra, after George Boole. AND is A·B, OR is A + B, NOT is ¬A or A with a bar on top. It looks like ordinary arithmetic, with one difference: 1 + 1 = 1, because OR is already true as soon as one input is 1."],
      maker: ["Booleaanse algebra werkt op de verzameling {0, 1} met ·, + en ¬. In code schrijf je vaak &, | en ~. Claude Shannon liet in 1937 zien dat schakelingen met relais precies deze algebra volgen; sindsdien ontwerp je digitale schakelingen op papier voordat je ze bouwt.", "Boolean algebra works on the set {0, 1} with ·, + and ¬. In code you often write &, | and ~. Claude Shannon showed in 1937 that circuits with relays follow exactly this algebra; since then digital circuits are designed on paper before they are built."]
    },
    {
      kop: ["Rekenregels die tijd besparen", "Rules that save time"],
      tekst: ["Sommige regels ken je van gewoon rekenen: A·1 = A en A·0 = 0. Andere zijn nieuw: A + 1 = 1, want OF met een 1 is altijd 1. En A + A = A: twee keer hetzelfde aan zetten verandert niets. Zo zie je soms meteen dat een poort overbodig is. Twijfel je aan een regel, vul dan gewoon alle gevallen in. Bij één letter zijn dat er maar twee, bij twee letters vier. Klopt het in elk geval, dan klopt de regel altijd.", "Some rules you know from ordinary arithmetic: A·1 = A and A·0 = 0. Others are new: A + 1 = 1, because OR with a 1 is always 1. And A + A = A: switching the same thing on twice changes nothing. That way you sometimes see straight away that a gate is unnecessary. If you doubt a rule, simply fill in all the cases. With one letter there are only two, with two letters four. If it is right in every case, the rule is always right."],
      bouwer: ["Belangrijke regels: A·¬A = 0 en A + ¬A = 1. Absorptie: A + A·B = A, want als A 1 is maakt B niet uit. Een schakeling die A + A·B uitrekent, kun je dus vervangen door een draadje van A.", "Important rules: A·¬A = 0 and A + ¬A = 1. Absorption: A + A·B = A, because if A is 1, B does not matter. So a circuit that calculates A + A·B can be replaced by a wire from A."],
      maker: ["Distributief werkt hier zelfs twee kanten op: A·(B + C) = A·B + A·C, maar ook A + B·C = (A + B)·(A + C), wat bij gewone getallen niet klopt. Elke regel bewijs je door alle combinaties in een waarheidstabel na te lopen.", "The distributive law works both ways here: A·(B + C) = A·B + A·C, but also A + B·C = (A + B)·(A + C), which is false for ordinary numbers. You prove every rule by checking all combinations in a truth table."]
    },
    {
      kop: ["De regel van De Morgan", "De Morgan’s rule"],
      tekst: ["Een NEN-poort zegt: niet allebei. Dat is hetzelfde als: A is uit, of B is uit. In formule: ¬(A·B) = ¬A + ¬B. Zo kun je een OF-poort bouwen uit een NEN-poort met twee NIET-poorten ervoor, zoals bij Eigen chips. Je gebruikt hem in gewone taal ook. Niet zowel moe als hongerig zijn betekent: ik ben niet moe, of ik heb geen honger. Let op dat EN daarbij in OF verandert; dat vergeten mensen het vaakst.", "A NAND gate says: not both. That is the same as: A is off, or B is off. As a formula: ¬(A·B) = ¬A + ¬B. That way you can build an OR gate from a NAND gate with two NOT gates in front, as in Own chips. You use it in everyday language too. Not being both tired and hungry means: I am not tired, or I am not hungry. Note that AND turns into OR; that is what people forget most often."],
      bouwer: ["De Morgan: ¬(A·B) = ¬A + ¬B en ¬(A + B) = ¬A·¬B. Draai je de ingangen én de uitgang om, dan wordt EN een OF en andersom. Daarom kun je met alleen NEN (NAND) elke schakeling maken.", "De Morgan: ¬(A·B) = ¬A + ¬B and ¬(A + B) = ¬A·¬B. Invert the inputs and the output, and AND becomes OR and vice versa. That is why you can make any circuit with only NAND."],
      maker: ["In CMOS is NEN goedkoper dan EN: één poort van vier transistors tegen zes. Ontwerpprogramma’s zetten een formule daarom vaak om naar twee lagen NEN: een som van producten A·B + C·D wordt ¬(¬(A·B)·¬(C·D)), precies volgens De Morgan.", "In CMOS, NAND is cheaper than AND: one gate of four transistors against six. Design programs therefore often convert a formula into two layers of NAND: a sum of products A·B + C·D becomes ¬(¬(A·B)·¬(C·D)), exactly by De Morgan."]
    },
    {
      kop: ["Van tabel naar formule", "From table to formula"],
      tekst: ["Stel, je wilt een meerderheidsschakeling: het lampje gaat aan als minstens twee van de drie knoppen aan staan. Schrijf de tabel met alle acht combinaties. Voor elke rij met een 1 maak je een term met alle drie de knoppen. Tel die termen op, en je hebt een formule die altijd klopt. Hij is wel lang: bij de meerderheid zijn vier van de acht rijen een 1, dus vier termen van drie letters.", "Say you want a majority circuit: the light goes on if at least two of the three buttons are on. Write the table with all eight combinations. For each row with a 1 you make a term with all three buttons. Add those terms up, and you have a formula that is always right. It is long, though: for the majority four of the eight rows are a 1, so four terms of three letters."],
      bouwer: ["Meerderheid van A, B en C is 1 in rij 011, 101, 110 en 111. Dat geeft ¬A·B·C + A·¬B·C + A·B·¬C + A·B·C: vier EN-poorten met drie ingangen, een grote OF-poort en drie NIET-poorten. Het klopt, maar het is veel.", "Majority of A, B and C is 1 in rows 011, 101, 110 and 111. That gives ¬A·B·C + A·¬B·C + A·B·¬C + A·B·C: four three-input AND gates, a large OR gate and three NOT gates. It works, but it is a lot."],
      maker: ["Zo’n term met elke ingang heet een minterm; de som ervan is de canonieke som van producten. Elke waarheidstabel heeft er precies één. Met n ingangen heeft de tabel 2ⁿ rijen: bij 3 ingangen 8, bij 16 ingangen al 65 536.", "Such a term with every input is called a minterm; their sum is the canonical sum of products. Every truth table has exactly one. With n inputs the table has 2ⁿ rows: 8 for 3 inputs, already 65,536 for 16 inputs."]
    },
    {
      kop: ["Kleiner maken met buren", "Making it smaller with neighbours"],
      tekst: ["Kijk naar A·B·¬C en A·B·C. Ze verschillen alleen in C. Of C nu aan of uit is: als A en B aan zijn, is het antwoord 1. Die twee termen worden samen A·B. Doe je dat bij elk paar buren, dan wordt de meerderheid kort: A·B + A·C + B·C. Je mag een term daarbij vaker gebruiken, want A + A is gewoon A. Vul ter controle een rij uit de tabel in: met A en C aan en B uit geeft de korte formule ook 1.", "Look at A·B·¬C and A·B·C. They only differ in C. Whether C is on or off: if A and B are on, the answer is 1. Those two terms together become A·B. Do that for every pair of neighbours and the majority becomes short: A·B + A·C + B·C. You may use a term more than once here, because A + A is simply A. To check, fill in a row from the table: with A and C on and B off the short formula also gives 1."],
      bouwer: ["Dit heet vereenvoudigen. Een Karnaugh-kaart zet de rijen zo neer dat buren maar in één ingang verschillen; je omcirkelt groepjes van 2, 4 of 8 enen. Elke groep wordt één term. De meerderheid kost nu drie EN-poorten met twee ingangen en één OF-poort, en geen NIET-poorten.", "This is called simplifying. A Karnaugh map arranges the rows so that neighbours differ in only one input; you circle groups of 2, 4 or 8 ones. Each group becomes one term. The majority now costs three two-input AND gates and one OR gate, and no NOT gates."],
      maker: ["De regel erachter is X·C + X·¬C = X. Een term die je zo niet meer kunt inkorten heet een priemimplicant. Je kiest de kleinste set priemimplicanten die alle enen bedekt. Voor veel ingangen doen programma’s dat met Quine-McCluskey of de snellere benadering Espresso.", "The rule behind it is X·C + X·¬C = X. A term that can no longer be shortened this way is called a prime implicant. You pick the smallest set of prime implicants that covers all ones. For many inputs programs do this with Quine-McCluskey or the faster approximation Espresso."]
    },
    {
      kop: ["Waarom kleiner beter is", "Why smaller is better"],
      tekst: ["Elke poort kost ruimte, stroom en tijd. Minder poorten betekent een goedkopere chip, die minder warm wordt en sneller rekent. De lange formule voor de meerderheid had acht poorten nodig, de korte vier. In een processor zitten miljarden poorten, dus elke besparing telt. Gelukkig doet software dit werk nu voor je, maar die gebruikt precies de regels die je net zag.", "Every gate costs space, current and time. Fewer gates means a cheaper chip that gets less warm and calculates faster. The long formula for the majority needed eight gates, the short one four. A processor contains billions of gates, so every saving counts. Luckily software now does this work for you, but it uses exactly the rules you just saw."],
      bouwer: ["Bij het ontwerpen let je op twee dingen: het aantal poorten (oppervlak en stroom) en het aantal poorten achter elkaar (snelheid). De korte meerderheid is twee lagen diep: eerst EN, dan OF. Hoe minder lagen, hoe eerder het antwoord klaar is.", "When designing you watch two things: the number of gates (area and current) and the number of gates in a row (speed). The short majority is two layers deep: first AND, then OR. The fewer layers, the sooner the answer is ready."],
      maker: ["Tegenwoordig beschrijf je een schakeling in een hardwaretaal, en een synthese-programma maakt er poorten van. Het optimaliseert voor oppervlak, vertraging of stroom, vaak een afweging. De meerderheidsfunctie is ook de carry van een opteller: de carry-uit is maj(A, B, C_in).", "Nowadays you describe a circuit in a hardware language, and a synthesis program turns it into gates. It optimises for area, delay or power, often a trade-off. The majority function is also the carry of an adder: the carry-out is maj(A, B, C_in)."]
    },
    {
      kop: ["Alles uit NEN", "Everything from NAND"],
      tekst: ["Met alleen NEN-poorten kun je elke andere poort maken. Verbind beide ingangen van een NEN, en je hebt een NIET. Zet een NIET achter een NEN, en je hebt weer een EN. Zet een NIET voor elke ingang van een NEN, dan krijg je OF. Een chipfabriek hoeft dus maar één soort poort heel goed te maken. De Apollo-computer die naar de maan ging, was helemaal van NOF-poorten gebouwd.", "With only NAND gates you can make every other gate. Connect both inputs of a NAND, and you have a NOT. Put a NOT after a NAND, and you have an AND again. Put a NOT before each input of a NAND, and you get OR. So a chip factory only needs to make one kind of gate really well. The Apollo computer that went to the moon was built entirely from NOR gates."],
      bouwer: ["NEN heet daarom universeel. ¬(A·A) = ¬A geeft NIET. ¬(¬(A·B)) = A·B geeft EN met twee NEN-poorten. Met De Morgan is ¬(¬A·¬B) = A + B, dus OF kost drie NEN-poorten. NOF is ook universeel. In een chip is NEN bovendien de goedkoopste poort na NIET: vier stroomdeurtjes.", "NAND is therefore called universal. ¬(A·A) = ¬A gives NOT. ¬(¬(A·B)) = A·B gives AND with two NAND gates. With De Morgan ¬(¬A·¬B) = A + B, so OR costs three NAND gates. NOR is universal too. In a chip NAND is also the cheapest gate after NOT: four transistors."],
      maker: ["Functionele volledigheid: {NAND} en {NOR} genereren elk alle Booleaanse functies. Een XOR kost vier NAND-poorten, een volledige opteller negen. De Apollo Guidance Computer gebruikte circa 2800 geïntegreerde schakelingen met elk twee NOR-poorten met drie ingangen. Synthesetools mappen een netlijst op een bibliotheek waarin NAND en NOR met inverters de basis vormen.", "Functional completeness: {NAND} and {NOR} each generate all Boolean functions. An XOR costs four NAND gates, a full adder nine. The Apollo Guidance Computer used about 2800 integrated circuits each with two three-input NOR gates. Synthesis tools map a netlist onto a library in which NAND and NOR with inverters form the basis."]
    }
  ],
  proef: {
    w: "kaart",
    kop: ["Proefje: maak een tabel en zie de kortste formule", "Try it: make a table and see the shortest formula"],
    tekst: ["Tik in elke rij op de uitgang om hem 0 of 1 te maken. Schakel zoekt meteen de kortste formule en telt hoeveel poorten die kost.", "Tap the output in each row to make it 0 or 1. Schakel immediately finds the shortest formula and counts how many gates it costs."],
    opdracht: ["Maak de meerderheidsschakeling: 1 als minstens twee van de drie ingangen 1 zijn.", "Make the majority circuit: 1 if at least two of the three inputs are 1."]
  },
  vragen: [
    {
      q: ["Hoeveel is 1 + 1 in de rekenkunde van Boole?", "What is 1 + 1 in Boolean algebra?"],
      opts: [
        ["1", "1"],
        ["2", "2"],
        ["0", "0"],
        ["10", "10"]
      ],
      a: 0,
      why: ["Plus betekent OF: zodra één ingang 1 is, is de uitkomst 1.", "Plus means OR: as soon as one input is 1, the result is 1."]
    },
    {
      q: ["Welke formule is gelijk aan ¬(A·B)?", "Which formula equals ¬(A·B)?"],
      opts: [
        ["¬A + ¬B", "¬A + ¬B"],
        ["¬A·¬B", "¬A·¬B"],
        ["¬A + B", "¬A + B"],
        ["A·B", "A·B"]
      ],
      a: 0,
      why: ["De Morgan: niet allebei betekent dat er minstens één uit is.", "De Morgan: not both means at least one is off."]
    },
    {
      q: ["Hoeveel rijen heeft de waarheidstabel van een schakeling met 3 ingangen?", "How many rows does the truth table of a circuit with 3 inputs have?"],
      opts: [
        ["8", "8"],
        ["3", "3"],
        ["6", "6"],
        ["9", "9"]
      ],
      a: 0,
      why: ["Elke ingang verdubbelt het aantal combinaties: 2 × 2 × 2 = 8.", "Every input doubles the number of combinations: 2 × 2 × 2 = 8."]
    },
    {
      q: ["Welke formules zijn altijd gelijk aan A?", "Which formulas are always equal to A?"],
      opts: [
        ["A·1", "A·1"],
        ["A + A", "A + A"],
        ["A + A·B", "A + A·B"],
        ["A·0", "A·0"],
        ["A + 1", "A + 1"]
      ],
      a: [0, 1, 2],
      why: ["A·1 = A en A + A = A. En A + A·B: is A 1, dan is alles 1; is A 0, dan is A·B ook 0. A·0 is altijd 0 en A + 1 altijd 1.", "A·1 = A and A + A = A. And A + A·B: if A is 1, everything is 1; if A is 0, then A·B is 0 too. A·0 is always 0 and A + 1 always 1."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Met de rekenkunde van Boole schrijf je poorten als sommen met alleen 0 en 1.", "With Boolean algebra you write gates as sums with only 0 and 1."],
    ["De regel van De Morgan: niet allebei is hetzelfde als A uit of B uit.", "De Morgan’s rule: not both is the same as A off or B off."],
    ["Van een waarheidstabel maak je een formule, en met rekenregels maak je die korter.", "From a truth table you make a formula, and with rules you make it shorter."]
  ],
  gebouwd: {
    slug: "het-geheime-slot",
    wat: ["Bij het geheime slot gebruikte je een EN-poort. Nu schrijf je zo’n poort als formule.", "With the secret lock you used an AND gate. Now you write such a gate as a formula."]
  }
});
