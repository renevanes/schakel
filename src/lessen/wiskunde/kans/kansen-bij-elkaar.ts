import { les } from '../../les.ts';

export default les({
  slug: "wis-kansen-bij-elkaar",
  titel: ["Kansen bij elkaar", "Chances combined"],
  doel: ["Ontdek hoe je de kans op twee dingen tegelijk uitrekent, en waarom reserve-onderdelen zo goed werken.", "Discover how to work out the chance of two things together, and why spare parts work so well."],
  leer: ["Moeten twee dingen allebei gebeuren, dan vermenigvuldig je de kansen, en wordt de kans kleiner. Mag het een of het ander, dan tel je op. Vaak is het makkelijker om eerst uit te rekenen dat iets níet gebeurt. Zo snap je ook waarom een reserve-onderdeel een apparaat zo betrouwbaar maakt.", "If two things must both happen, you multiply the chances, and the chance gets smaller. If one or the other will do, you add. It is often easier to first work out that something does not happen. That also shows why a spare part makes a device so reliable."],
  kaarten: [
    {
      kop: ["Allebei: vermenigvuldigen", "Both: multiply"],
      tekst: ["Hoe groot is de kans op twee zessen met twee dobbelstenen? Bij de eerste is het 1 op 6. En van die keren lukt de tweede ook maar 1 op de 6 keer. Samen is dat 1 op 36. Moeten er meer dingen tegelijk goed gaan, dan wordt de kans snel kleiner. Zo werkt een code ook. Eén cijfer raden lukt 1 op de 10 keer, twee cijfers 1 op 100, vier cijfers 1 op 10.000. Elk extra cijfer maakt het tien keer zo moeilijk.", "How big is the chance of two sixes with two dice? For the first it is 1 in 6. And of those times, the second also succeeds only 1 in 6 times. Together that is 1 in 36. If more things must go right at once, the chance quickly gets smaller. A code works like this too. Guessing one digit works 1 time in 10, two digits 1 in 100, four digits 1 in 10,000. Every extra digit makes it ten times as hard."],
      bouwer: ["Je vermenigvuldigt de kansen: 1/6 × 1/6 = 1/36. Dat mag alleen als het een niets met het ander te maken heeft. Teken het als een vierkant van 6 bij 6 vakjes: elke combinatie is één vakje, en maar één vakje is dubbel zes.", "You multiply the chances: 1/6 × 1/6 = 1/36. That is only allowed if one has nothing to do with the other. Draw it as a square of 6 by 6 boxes: each combination is one box, and only one box is a double six."],
      maker: ["Voor onafhankelijke gebeurtenissen geldt P(A en B) = P(A) × P(B). Een apparaat met 50 onderdelen die elk 99,9 procent zeker werken, werkt in zijn geheel met kans 0,999⁵⁰ = 0,951. Bij 1.000 van zulke onderdelen is dat nog maar 0,368. Daarom moeten losse onderdelen zo extreem goed zijn.", "For independent events P(A and B) = P(A) × P(B). A device with 50 parts that each work with 99.9 percent certainty works as a whole with chance 0.999⁵⁰ = 0.951. With 1,000 such parts that is only 0.368. That is why separate parts must be so extremely good."]
    },
    {
      kop: ["Het een of het ander: optellen", "One or the other: add"],
      tekst: ["De kans op een 1 of een 2 met één dobbelsteen is 1 op 6 plus 1 op 6, dus 2 op 6. Mag het een of het ander, dan tel je de kansen op. De kans wordt dan groter, want er zijn meer manieren waarop het goed gaat. Onthoud het zo: moet het en-en zijn, dan vermenigvuldig je en wordt de kans kleiner. Mag het of-of zijn, dan tel je op en wordt hij groter. Komt er meer dan 1 uit, dan heb je ergens iets dubbel geteld.", "The chance of a 1 or a 2 with one die is 1 in 6 plus 1 in 6, so 2 in 6. If one or the other will do, you add the chances. The chance then gets bigger, because there are more ways for it to go right. Remember it like this: if it has to be both, you multiply and the chance gets smaller. If either will do, you add and it gets bigger. If you end up above 1, you have counted something twice."],
      bouwer: ["Daarom valt bij twee dobbelstenen zeven het vaakst. Er zijn zes manieren om zeven te maken: 1 en 6, 2 en 5, 3 en 4, en dat ook andersom. Dat is 6 van de 36. Voor twaalf is er maar één manier. In bordspellen zie je dat terug.", "That is why seven comes up most often with two dice. There are six ways to make seven: 1 and 6, 2 and 5, 3 and 4, and also the other way round. That is 6 of the 36. For twelve there is only one way. You see that in board games."],
      maker: ["Optellen mag alleen als beide niet tegelijk kunnen. Anders tel je de overlap dubbel: P(A of B) = P(A) + P(B) − P(A en B). De kans op een even getal of hoger dan 4 is 3/6 + 2/6 − 1/6 = 4/6, want de zes hoort bij allebei.", "Adding is only allowed if both cannot happen at once. Otherwise you count the overlap twice: P(A or B) = P(A) + P(B) − P(A and B). The chance of an even number or higher than 4 is 3/6 + 2/6 − 1/6 = 4/6, because the six belongs to both."]
    },
    {
      kop: ["Draai de vraag om", "Turn the question round"],
      tekst: ["Je gooit vier keer. Hoe groot is de kans op minstens één zes? Dat kan op heel veel manieren, dus tellen is lastig. Draai het om: hoe groot is de kans dat je géén zes gooit? De rest van de tijd heb je er minstens één. Die truc werkt bij bijna elke vraag met minstens één erin. Hoe groot is de kans dat minstens één van je koffers kwijtraakt, of dat het deze week minstens één keer regent? Reken uit dat het nooit gebeurt, en trek dat van 1 af.", "You throw four times. How big is the chance of at least one six? That can happen in very many ways, so counting is hard. Turn it round: how big is the chance that you throw no six? The rest of the time you have at least one. That trick works for almost any question with at least one in it. What is the chance that at least one of your suitcases gets lost, or that it rains at least once this week? Work out that it never happens, and subtract that from 1."],
      bouwer: ["Geen zes heeft kans 5 op 6. Vier keer achter elkaar: 5/6 × 5/6 × 5/6 × 5/6, en dat is ongeveer 0,48. Minstens één zes is de rest, dus 1 − 0,48 = 0,52. Net iets meer dan de helft, en niet vier zesde, zoals je misschien dacht.", "No six has a chance of 5 in 6. Four times in a row: 5/6 × 5/6 × 5/6 × 5/6, and that is about 0.48. At least one six is the rest, so 1 − 0.48 = 0.52. Just over half, and not four sixths, as you may have thought."],
      maker: ["In het algemeen: P(minstens één) = 1 − (1 − p)ⁿ. Een storing met een kans van 1 op 1.000 per dag lijkt zeldzaam. Over een jaar is de kans op minstens één storing 1 − 0,999³⁶⁵ = 0,306. Bij 100 van zulke apparaten is het bijna zeker dat er één uitvalt.", "In general: P(at least one) = 1 − (1 − p)ⁿ. A failure with a chance of 1 in 1,000 per day seems rare. Over a year the chance of at least one failure is 1 − 0.999³⁶⁵ = 0.306. With 100 such devices it is almost certain that one fails."]
    },
    {
      kop: ["Samen jarig", "Sharing a birthday"],
      tekst: ["Hoeveel mensen heb je nodig voor een goede kans dat er twee op dezelfde dag jarig zijn? Veel mensen zeggen 180. Het antwoord is 23. Je vergelijkt namelijk niet alleen jezelf met de rest, maar iedereen met iedereen. Zit je met 23 mensen in een zaal, dan is de kans dat iemand op jóúw dag jarig is maar klein, zo’n 6 procent. Maar dat was de vraag niet. Elke dag is goed, zolang het maar twee mensen zijn.", "How many people do you need for a good chance that two share a birthday? Many people say 180. The answer is 23. That is because you do not just compare yourself with the rest, but everyone with everyone. If you are in a room with 23 people, the chance that someone shares your own birthday is small, about 6 percent. But that was not the question. Any day will do, as long as it is two people."],
      bouwer: ["Bij 23 mensen zijn er 253 verschillende tweetallen. Elk tweetal heeft een kleine kans, maar het zijn er zoveel dat het samen boven de helft komt. Computers hebben hier echt mee te maken: twee bestanden kunnen toevallig hetzelfde kenmerk krijgen.", "With 23 people there are 253 different pairs. Each pair has a small chance, but there are so many that together they pass one half. Computers really have to deal with this: two files can happen to get the same fingerprint."],
      maker: ["De kans dat 23 mensen allemaal een andere dag hebben is 365/365 × 364/365 × … × 343/365 = 0,493. Dus 50,7 procent kans op minstens één paar. Vuistregel: bij N mogelijkheden verwacht je de eerste dubbele rond √N. Daarom heeft een hash van 256 bits maar 128 bits weerstand tegen dubbele uitkomsten.", "The chance that 23 people all have a different day is 365/365 × 364/365 × … × 343/365 = 0.493. So a 50.7 percent chance of at least one pair. Rule of thumb: with N possibilities you expect the first double around √N. That is why a 256-bit hash has only 128 bits of resistance against doubles."]
    },
    {
      kop: ["Waarom reserve zo goed werkt", "Why a spare works so well"],
      tekst: ["Een schijf gaat in een jaar met kans 1 op 100 stuk. Zet je alles op twee schijven, dan ben je pas iets kwijt als ze allebei stukgaan. Dat is 1 op 100 van 1 op 100, dus 1 op 10.000. Eén reserve maakt het honderd keer zo veilig. Bij drie schijven wordt het zelfs 1 op een miljoen. Je betaalt dus maar een klein beetje meer en krijgt er heel veel zekerheid voor terug. Daarom heeft een fiets twee remmen en een ziekenhuis een noodaggregaat.", "A disk fails in a year with a chance of 1 in 100. If you put everything on two disks, you only lose something if both fail. That is 1 in 100 of 1 in 100, so 1 in 10,000. One spare makes it a hundred times as safe. With three disks it even becomes 1 in a million. So you pay only a little more and get a lot of certainty in return. That is why a bike has two brakes and a hospital has an emergency generator."],
      bouwer: ["Die som klopt alleen als de schijven los van elkaar stukgaan. Staan ze in dezelfde kast en slaat de bliksem in, dan zijn ze samen weg. Daarom staat een goede reservekopie op een andere plek, en heeft een vliegtuig motoren met elk een eigen brandstoftoevoer.", "That sum is only right if the disks fail separately from each other. If they are in the same cupboard and lightning strikes, both are gone. That is why a good backup is in another place, and why an aircraft has engines that each have their own fuel supply."],
      maker: ["Een gezamenlijke oorzaak (common cause) bepaalt al snel het resultaat. Is de kans op zo’n oorzaak 1 op 1.000, dan is de totale kans ongeveer 0,0001 + 0,001 = 0,0011. Een derde schijf in dezelfde kast helpt dan nauwelijks: 0,000001 + 0,001. Eerst de gezamenlijke oorzaak weghalen dus.", "A common cause soon decides the result. If the chance of such a cause is 1 in 1,000, the total chance is about 0.0001 + 0.001 = 0.0011. A third disk in the same cupboard then hardly helps: 0.000001 + 0.001. So first remove the common cause."]
    }
  ],
  proef: {
    w: "wis-kansen-bij-elkaar-p",
    kop: ["Proefje: keer of plus?", "Try it: times or plus?"],
    tekst: ["Moet het allebei gebeuren, of is één van de twee genoeg?", "Must both happen, or is one of the two enough?"],
    opdracht: ["Kies bij elke vraag of je de kansen vermenigvuldigt of optelt.", "For each question choose whether you multiply or add the chances."]
  },
  vragen: [
    {
      q: ["Een lamp en een schakelaar moeten allebei werken. Elk werkt 9 van de 10 keer. Hoe vaak gaat het licht aan?", "A lamp and a switch must both work. Each works 9 out of 10 times. How often does the light come on?"],
      opts: [
        ["81 van de 100 keer", "81 out of 100 times"],
        ["90 van de 100 keer", "90 out of 100 times"],
        ["95 van de 100 keer", "95 out of 100 times"],
        ["99 van de 100 keer", "99 out of 100 times"]
      ],
      a: 0,
      why: ["Allebei betekent vermenigvuldigen: 0,9 × 0,9 = 0,81. Samen is de kans dus kleiner dan los.", "Both means multiplying: 0.9 × 0.9 = 0.81. So together the chance is smaller than separately."]
    },
    {
      q: ["Waarom staat een goede reservekopie op een andere plek?", "Why is a good backup kept in another place?"],
      opts: [
        ["Dan raakt één ramp ze niet allebei", "Then one disaster does not hit both"],
        ["Dan is de kopie sneller klaar", "Then the copy is finished sooner"],
        ["Dan past er meer op de schijf", "Then more fits on the disk"],
        ["Dan slijt de schijf minder hard", "Then the disk wears out less"]
      ],
      a: 0,
      why: ["Kansen vermenigvuldigen mag alleen als de schijven los van elkaar stukgaan. Brand in één huis raakt ze samen.", "You may only multiply chances if the disks fail separately. A fire in one house hits both."]
    },
    {
      q: ["De kans op regen is morgen 0,3. Hoe groot is de kans dat het droog blijft?", "The chance of rain tomorrow is 0.3. How big is the chance that it stays dry?"],
      opts: [
        ["0,7", "0.7"],
        ["0,3", "0.3"],
        ["0,09", "0.09"],
        ["1,3", "1.3"]
      ],
      a: 0,
      why: ["Regen en droog zijn samen 1. Het omgekeerde is dus 1 − 0,3.", "Rain and dry together are 1. So the opposite is 1 − 0.3."]
    },
    {
      q: ["Wat klopt er over kansen? Kies er twee.", "What is true about chances? Choose two."],
      opts: [
        ["Iets én iets anders is nooit waarschijnlijker dan één van de twee", "One thing and another is never more likely than one of the two"],
        ["Een kans boven de 1 wijst op een rekenfout", "A chance above 1 points to a mistake in the sum"],
        ["Twee reserveschijven in één kast zijn volledig veilig voor elke ramp", "Two spare disks in one cupboard are fully safe from every disaster"],
        ["Bij 23 mensen is een gedeelde verjaardag onmogelijk, want er zijn 365 dagen", "With 23 people a shared birthday is impossible, because there are 365 days"]
      ],
      a: [0, 1],
      why: ["Vermenigvuldigen met een getal onder de 1 maakt altijd kleiner, en geen kans is groter dan 1.", "Multiplying by a number below 1 always makes it smaller, and no chance is bigger than 1."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Moet het allebei, dan vermenigvuldig je de kansen.", "If both must happen, you multiply the chances."],
    ["Mag het een of het ander, dan tel je de kansen op.", "If one or the other will do, you add the chances."],
    ["Een reserve helpt enorm, zolang ze niet samen stuk kunnen gaan.", "A spare helps enormously, as long as they cannot fail together."]
  ]
});
