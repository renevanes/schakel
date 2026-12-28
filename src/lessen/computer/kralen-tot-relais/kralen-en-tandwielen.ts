import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-kralen-en-tandwielen",
  titel: ["Rekenen met kralen en tandwielen", "Calculating with beads and gears"],
  doel: ["Ontdek hoe mensen rekenden voordat er stroom was, en welk lastig stukje van optellen een machine van tandwielen al moest oplossen.", "Discover how people calculated before there was electricity, and which tricky part of adding a gear machine already had to solve."],
  leer: ["Een telraam en een rekenmachine van tandwielen schrijven getallen met plekken, net als jij. Het lastige is het doorschuiven naar de volgende plek: dat moet jouw opteller van lampjes ook.", "An abacus and a calculator of gears write numbers with places, just like you. The tricky part is carrying over to the next place: your adder of lights has to do that too."],
  kaarten: [
    {
      kop: ["Rekenen kost moeite", "Calculating takes effort"],
      tekst: ["Duizenden jaren lang rekenden mensen met steentjes en kralen. Op een telraam schuif je kralen over staafjes. Elk staafje is een plek: het eerste telt de enen, het volgende de tientallen, dan de honderdtallen. Zo schrijf je ook nu nog getallen op. Het telraam is nooit helemaal verdwenen: in delen van Azië leren mensen er nog mee, en een geoefende rekenaar is er bij plussommen verrassend snel mee. Het onthouden doet het raam, het denken doe je zelf.", "For thousands of years people calculated with pebbles and beads. On an abacus you slide beads along rods. Every rod is a place: the first counts the ones, the next the tens, then the hundreds. That is still how you write numbers today. The abacus has never quite disappeared: in parts of Asia people still learn with it, and a skilled user is surprisingly fast at additions. The frame does the remembering, you do the thinking."],
      bouwer: ["Een telraam gebruikt een plaatsstelsel: dezelfde kraal is meer waard op een staafje verder naar links. In het tientallig stelsel is elke plek tien keer zoveel waard als de plek rechts ervan.", "An abacus uses a place-value system: the same bead is worth more on a rod further to the left. In the decimal system every place is worth ten times the place to its right."],
      maker: ["Een getal in een plaatsstelsel is een som van cijfer keer grondtal tot een macht: 352 = 3 × 10² + 5 × 10¹ + 2 × 10⁰. Het telraam rekent met de kralen precies zo, en een computer ook, alleen met grondtal 2.", "A number in a place-value system is a sum of digit times base to a power: 352 = 3 × 10² + 5 × 10¹ + 2 × 10⁰. The abacus calculates with its beads exactly like that, and so does a computer, only with base 2."]
    },
    {
      kop: ["Staafjes met tafels", "Rods with times tables"],
      tekst: ["Keersommen zijn nog lastiger dan plussommen. In 1617 bedacht de Schotse wiskundige John Napier staafjes waar de tafels op stonden. Leg je ze naast elkaar, dan lees je een grote keersom af als een rij kleine plussommen. Kooplieden en sterrenkundigen waren er blij mee, want die zaten uren per dag te rekenen. Dezelfde Napier bedacht ook de logaritmen, die van keer een plus maken. Het idee erachter is steeds: maak van een moeilijke som een paar makkelijke.", "Times sums are even harder than plus sums. In 1617 the Scottish mathematician John Napier came up with rods with the times tables on them. Put them side by side and you read a big times sum as a row of small plus sums. Merchants and astronomers were glad of them, because they spent hours a day calculating. The same Napier also invented logarithms, which turn times into plus. The idea behind it is always: turn a hard sum into a few easy ones."],
      bouwer: ["De staafjes van Napier splitsen vermenigvuldigen op in optellen per plek: 7 × 46 is 7 × 40 plus 7 × 6. Uit zijn andere vinding, de logaritmen, maakte men later de rekenlat: een liniaal waarmee je keersommen schuift.", "Napier’s rods split multiplying into adding per place: 7 × 46 is 7 × 40 plus 7 × 6. His other invention, logarithms, later led to the slide rule: a ruler with which you slide times sums."],
      maker: ["Op een rekenlat is de afstand van 1 tot 10 even groot als van 10 tot 100. Schuif je twee van zulke schalen langs elkaar, dan tel je afstanden op en vermenigvuldig je de getallen. Tot in de jaren zeventig rekende elke technicus ermee.", "On a slide rule the distance from 1 to 10 is as large as from 10 to 100. Slide two such scales along each other and you add distances and multiply the numbers. Until the 1970s every technician calculated with one."]
    },
    {
      kop: ["Een machine met tandwielen", "A machine with gears"],
      tekst: ["In 1642 bouwde de Franse Blaise Pascal, toen negentien jaar, een rekenmachine voor zijn vader, die belastingen moest uitrekenen. Binnenin zaten tandwielen met tien tanden: één wiel voor de enen, één voor de tientallen, enzovoort. Draai je een wiel verder, dan tel je erbij op. Er zijn er zo’n vijftig gemaakt en een paar staan nu in een museum. Echt populair werden ze niet, want ze waren duur en alleen de maker kon ze repareren.", "In 1642 the Frenchman Blaise Pascal, then nineteen, built a calculator for his father, who had to work out taxes. Inside were gears with ten teeth: one wheel for the ones, one for the tens, and so on. Turn a wheel on and you add to it. About fifty were made and a few are now in a museum. They never became really popular, because they were expensive and only the maker could repair them."],
      bouwer: ["Elk wiel van Pascal heeft tien standen, voor de cijfers 0 tot en met 9. Een wiel is dus één plek in het tientallig stelsel. Optellen is een wiel een aantal tanden verder draaien.", "Each of Pascal’s wheels has ten positions, for the digits 0 to 9. So a wheel is one place in the decimal system. Adding means turning a wheel on by a number of teeth."],
      maker: ["Een tandwiel met tien standen is een teller modulo 10. Een rij wielen is een decadeteller van meerdere cijfers. Aftrekken deed Pascal door een omgekeerd getal op te tellen (9 min elk cijfer), zoals een computer aftrekt met het tweecomplement.", "A gear with ten positions is a counter modulo 10. A row of wheels is a multi-digit decade counter. Pascal subtracted by adding a flipped number (9 minus each digit), just as a computer subtracts with two’s complement."]
    },
    {
      kop: ["Het lastige stukje: doorschuiven", "The tricky part: carrying"],
      tekst: ["Draait het wiel van de enen van 9 naar 0, dan moet het wiel van de tientallen één tand verder. Pascal liet een pennetje dat doen. Bij 999 plus 1 moeten drie wielen tegelijk doorschuiven. Pascal gebruikte een gewichtje dat valt en het volgende wiel een duwtje geeft, zodat het niet vastliep. Je kent het van een oude kilometerteller in een auto: ineens verspringen er een paar cijfers samen.", "When the ones wheel turns from 9 to 0, the tens wheel has to move on one tooth. Pascal had a little pin do that. With 999 plus 1, three wheels have to carry at once. Pascal used a small weight that drops and gives the next wheel a push, so it did not jam. You know it from an old mileage counter in a car: suddenly a few digits roll over together."],
      bouwer: ["Het doorschuiven heet de overdracht (carry). Een overdracht kan door alle plekken heen lopen: 999 + 1 = 1000 geeft drie overdrachten achter elkaar. Dat is het langzaamste geval voor elke optelmachine.", "Carrying is called the carry. A carry can run through every place: 999 + 1 = 1000 gives three carries one after another. That is the slowest case for any adding machine."],
      maker: ["Een overdracht die van plek naar plek loopt heet ripple carry. Bij n plekken duurt het ergste geval n stappen. Snelle processors rekenen de overdrachten vooruit uit (carry lookahead) in plaats van ze te laten doorlopen.", "A carry that runs from place to place is called ripple carry. With n places the worst case takes n steps. Fast processors work out the carries in advance (carry lookahead) instead of letting them ripple."]
    },
    {
      kop: ["Leibniz en het tellen met 0 en 1", "Leibniz and counting with 0 and 1"],
      tekst: ["De Duitse Gottfried Leibniz bouwde in 1673 een machine die ook keer kon rekenen. In 1703 schreef hij over een manier van tellen met alleen 0 en 1: elke plek is twee keer zoveel waard als de plek ernaast. Dat is precies hoe jouw lampjes tellen, alleen wist nog niemand er een machine voor. Hij vond het vooral mooi dat je met zo weinig zoveel kunt zeggen. Het duurde nog ruim tweehonderd jaar voor iemand er iets mee bouwde.", "The German Gottfried Leibniz built a machine in 1673 that could also multiply. In 1703 he wrote about a way of counting with only 0 and 1: every place is worth twice the place next to it. That is exactly how your lights count, but nobody yet knew a machine for it. Leibniz mainly found it beautiful that you can say so much with so little. It took over two hundred years before anyone built something with it."],
      bouwer: ["Leibniz beschreef het binaire (tweetallige) stelsel: de plekken zijn 1, 2, 4, 8 enzovoort waard. Optellen is daarin heel eenvoudig, want je hoeft maar vier sommetjes te kennen: 0 + 0, 0 + 1, 1 + 0 en 1 + 1 = 10.", "Leibniz described the binary system: the places are worth 1, 2, 4, 8 and so on. Adding in it is very simple, because you only need to know four little sums: 0 + 0, 0 + 1, 1 + 0 and 1 + 1 = 10."],
      maker: ["Het rekenmechanisme van Leibniz zat tot ver na 1900 nog in rekenmachines. Zijn binaire stelsel werd pas bruikbaar toen een schakelaar met twee standen het kon uitvoeren: twee standen zijn veel makkelijker betrouwbaar te maken dan tien.", "Leibniz’s calculating mechanism was still inside calculators long after 1900. His binary system only became useful when a switch with two positions could carry it out: two positions are much easier to make reliable than ten."]
    },
    {
      kop: ["Waarom jouw lampjes maar twee standen hebben", "Why your lights have only two positions"],
      tekst: ["Een wiel met tien standen kan half tussen twee tanden blijven hangen. Een lampje dat aan of uit is, is altijd duidelijk. Daarom rekent een computer met 0 en 1. Het doorschuiven bleef: jouw opteller van lampjes schuift de onthouden één door, net als het pennetje van Pascal. Er zijn wel meer lampjes nodig dan wielen: voor 999 heb je drie wielen of tien lampjes. Maar lampjes zijn klein en snel, en daardoor is dat geen probleem.", "A wheel with ten positions can get stuck halfway between two teeth. A light that is on or off is always clear. That is why a computer calculates with 0 and 1. Carrying stayed: your adder of lights carries the one over, just like Pascal’s little pin. You do need more lights than wheels: for 999 you need three wheels or ten lights. But lights are small and fast, so that is no problem."],
      bouwer: ["Met twee standen is het verschil tussen 0 en 1 groot, zodat een beetje ruis of slijtage geen fout geeft. In je opteller maakt een ANDERS-poort (XOR) het cijfer en een EN-poort (AND) de overdracht.", "With two positions the difference between 0 and 1 is large, so a bit of noise or wear does not cause an error. In your adder an XOR gate makes the digit and an AND gate makes the carry."],
      maker: ["Een binaire plek heeft een ruismarge: bij 74HC-chips op 5 V telt alles boven 3,5 V als 1 en alles onder 1,5 V als 0. Met tien niveaus in dezelfde spanning zou elke stap maar een halve volt zijn, en dan geeft elke storing een ander cijfer.", "A binary place has a noise margin: with 74HC chips at 5 V anything above 3.5 V counts as 1 and anything below 1.5 V as 0. With ten levels in the same voltage every step would be only half a volt, and then any disturbance gives a different digit."]
    },
    {
      kop: ["De rekenliniaal", "The slide rule"],
      tekst: ["Rond 1620 bedachten Engelse wiskundigen een slim stuk gereedschap: de rekenliniaal. Twee latjes met een schaal die naast elkaar schuiven. Door ze te verschuiven en af te lezen, kun je snel vermenigvuldigen en delen. Niet heel precies, maar wel snel genoeg voor ingenieurs. Bruggen, vliegtuigen en zelfs de raketten naar de maan werden ermee uitgerekend, tot de zakrekenmachine rond 1975 kwam.", "Around 1620 English mathematicians came up with a clever tool: the slide rule. Two sticks with a scale that slide past each other. By shifting and reading them, you can multiply and divide quickly. Not very precisely, but fast enough for engineers. Bridges, aeroplanes and even the rockets to the moon were calculated with it, until the pocket calculator arrived around 1975."],
      bouwer: ["De rekenliniaal werkt met logaritmen, een idee van Napier uit 1614. Op de schaal staat elk getal op een afstand die past bij zijn logaritme. Twee afstanden optellen is dan hetzelfde als de getallen vermenigvuldigen. Je leest het antwoord op twee of drie cijfers nauwkeurig af. Waar de komma staat, moet je zelf schatten.", "The slide rule works with logarithms, an idea of Napier’s from 1614. On the scale each number sits at a distance that matches its logarithm. Adding two distances is then the same as multiplying the numbers. You read the answer to two or three digits of precision. Where the decimal point goes, you have to estimate yourself."],
      maker: ["Omdat log(a·b) = log a + log b, zet de C-schaal t.o.v. de D-schaal een lengte log a, en lees je bij log b op C de waarde a·b op D. Gunter maakte in 1620 een logaritmische schaal, Oughtred rond 1622 de schuivende variant. De relatieve nauwkeurigheid van een 25-centimeterliniaal is circa 0,1 tot 0,3 procent: analoog rekenen met een vaste relatieve fout.", "Because log(a·b) = log a + log b, the C scale sets a length log a against the D scale, and at log b on C you read the value a·b on D. Gunter made a logarithmic scale in 1620, Oughtred the sliding version around 1622. The relative accuracy of a 25-centimetre rule is about 0.1 to 0.3 percent: analogue computing with a fixed relative error."]
    }
  ],
  proef: {
    w: "tandwielen",
    kop: ["Tel op met tandwielen", "Add with gears"],
    tekst: ["Tik op een wiel om het één tand verder te draaien, of tik op Plus 1. Kijk wat er gebeurt als een wiel van 9 naar 0 gaat.", "Tap a wheel to turn it on by one tooth, or tap Plus 1. Watch what happens when a wheel goes from 9 to 0."],
    opdracht: ["Laat met één tik twee wielen tegelijk doorschuiven.", "Make two wheels carry at once with one tap."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er in de machine van Pascal als het wiel van de enen van 9 naar 0 draait?", "What happens in Pascal’s machine when the ones wheel turns from 9 to 0?"],
      opts: [
        ["Het wiel van de tientallen schuift één tand verder", "The tens wheel moves on one tooth"],
        ["De machine stopt en je moet opnieuw beginnen", "The machine stops and you have to start again"],
        ["Het wiel van de enen draait terug naar 9", "The ones wheel turns back to 9"],
        ["Er gaat een lampje branden", "A light comes on"]
      ],
      a: 0,
      why: ["Dat is de overdracht: een pennetje duwt het volgende wiel verder. Jouw opteller doet hetzelfde met de onthouden één.", "That is the carry: a little pin pushes the next wheel on. Your adder does the same with the carried one."]
    },
    {
      q: ["Waarom rekent een computer met twee standen in plaats van tien?", "Why does a computer calculate with two positions instead of ten?"],
      opts: [
        ["Aan of uit is altijd duidelijk te onderscheiden, ook bij een beetje storing", "On or off can always be told apart clearly, even with a bit of disturbance"],
        ["Omdat Pascal zijn rekenmachine met tandwielen al zo had gebouwd", "Because Pascal had already built his calculator with gears that way"],
        ["Omdat tien standen niet in een chip passen, want die is daar te klein voor", "Because ten positions do not fit in a chip, as it is too small for that"],
        ["Omdat je met twee standen nooit hoeft door te schuiven naar de volgende plek", "Because with two positions you never need to carry to the next place"]
      ],
      a: 0,
      why: ["Een wiel kan tussen twee tanden blijven hangen. Bij aan of uit is het verschil zo groot dat een kleine afwijking geen ander getal geeft.", "A wheel can get stuck between two teeth. With on or off the difference is so large that a small deviation does not give a different number."]
    },
    {
      q: ["Wat heeft een telraam gemeen met hoe jij getallen schrijft?", "What does an abacus have in common with how you write numbers?"],
      opts: [
        ["Elk staafje is een plek met een eigen waarde: enen, tientallen, honderdtallen", "Every rod is a place with its own value: ones, tens, hundreds"],
        ["Het gebruikt alleen 0 en 1, net als een computer die met stroom rekent", "It uses only 0 and 1, just like a computer that calculates with current"],
        ["Het rekent vanzelf uit, zodat je zelf niets hoeft te schuiven of te tellen", "It works it out by itself, so you never have to slide or count anything"],
        ["Elke kraal is evenveel waard, waar hij ook staat", "Every bead is worth the same, wherever it is"]
      ],
      a: 0,
      why: ["Op het telraam is een kraal meer waard op een staafje verder naar links, net als een cijfer in 352.", "On the abacus a bead is worth more on a rod further to the left, just like a digit in 352."]
    }
  ],
  kern: [
    ["Een telraam en de machine van Pascal schrijven getallen met plekken: enen, tientallen, honderdtallen.", "An abacus and Pascal’s machine write numbers with places: ones, tens, hundreds."],
    ["Het lastige van optellen is doorschuiven: van 9 naar 0 duwt het volgende wiel één verder.", "The tricky part of adding is carrying: from 9 to 0 pushes the next wheel on by one."],
    ["Een computer telt met twee standen, omdat aan of uit altijd duidelijk is.", "A computer counts with two positions, because on or off is always clear."]
  ],
  gebouwd: {
    slug: "optellen-met-lampjes",
    wat: ["Bij Optellen met lampjes schoof de onthouden één door naar het volgende lampje. Dat is hetzelfde doorschuiven als in de machine van Pascal, maar dan met stroom.", "In Adding with lights the carried one moved on to the next light. That is the same carrying as in Pascal’s machine, but with current."]
  }
});
