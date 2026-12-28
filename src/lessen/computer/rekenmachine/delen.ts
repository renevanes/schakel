import { les } from '../../les.ts';

export default les({
  slug: "reken-delen",
  titel: ["Delen met lampjes", "Dividing with lights"],
  doel: ["Deel door vaak af te trekken, en zie wat de rest is.", "Divide by subtracting often, and see what the remainder is."],
  leer: ["13 ÷ 4: haal 4 eraf zolang het past. Een teller telt hoe vaak: 3 keer. Wat overblijft is de rest: 1. Delen door 2 is schuiven naar rechts.", "13 ÷ 4: take 4 away as long as it fits. A counter counts how often: 3 times. What is left is the remainder: 1. Dividing by 2 is shifting right."],
  kaarten: [
    {
      kop: ["Delen is: hoe vaak past het?", "Dividing is: how often does it fit?"],
      tekst: ["13 ÷ 4 vraagt: hoe vaak past 4 in 13? Haal 4 eraf: 9. Nog eens: 5. Nog eens: 1. Nu past 4 er niet meer in. Je hebt drie keer 4 weggehaald. Dat is het antwoord, en de 1 die over is, is de rest. Je kent het van uitdelen: dertien koekjes in zakjes van vier geeft drie volle zakjes, en één koekje blijft over. Een rekenmachine doet precies dat: aftrekken, kijken of er nog genoeg is, en anders stoppen.", "13 ÷ 4 asks: how often does 4 fit into 13? Take 4 away: 9. Again: 5. Again: 1. Now 4 no longer fits. You took 4 away three times. That is the answer, and the 1 that is left over is the remainder. You know it from sharing things out: thirteen biscuits in bags of four gives three full bags, and one biscuit is left. A calculator does exactly that: subtract, check whether there is still enough, and otherwise stop."],
      bouwer: ["Het getal dat je verdeelt heet het deeltal (13) en waardoor je deelt de deler (4). Na elke stap vergelijkt de machine: is wat over is nog minstens 4? Bij 13, 9 en 5 wel, bij 1 niet. Voor een deler van 0 stopt het nooit, want er gaat niets af. Daarom geeft een computer dan een foutmelding.", "The number you share out is called the dividend (13) and what you divide by the divisor (4). After each step the machine compares: is what is left still at least 4? With 13, 9 and 5 it is, with 1 it is not. With a divisor of 0 it never stops, because nothing comes off. That is why a computer then reports an error."],
      maker: ["Herhaald aftrekken: zolang R ≥ D, doe R := R − D en Q := Q + 1. Het aantal stappen is het quotiënt Q, dus voor 15 ÷ 1 al 15 stappen. De vergelijking R ≥ D is de carry-out van de aftrekker.", "Repeated subtraction: as long as R ≥ D, do R := R − D and Q := Q + 1. The number of steps is the quotient Q, so 15 ÷ 1 already takes 15 steps. The comparison R ≥ D is the carry-out of the subtractor."]
    },
    {
      kop: ["De teller en de rest", "The counter and the remainder"],
      tekst: ["Een teller telt elke keer dat je aftrekt 1 op. Hij staat op 3: dat is het antwoord. Wat er overbleef, 1, is de rest. 13 ÷ 4 = 3 rest 1. Kijk het na: 3 × 4 = 12, plus de rest 1 is weer 13. De rest is altijd kleiner dan het getal waardoor je deelt; anders had het er nog een keer in gepast. Je gebruikt hem vaker dan je denkt: 13 uur na middernacht wijst een klok met twaalf uren 1 aan, en dat is de rest.", "A counter adds 1 every time you subtract. It is at 3: that is the answer. What was left, 1, is the remainder. 13 ÷ 4 = 3 remainder 1. Check it: 3 × 4 = 12, plus the remainder 1 is 13 again. The remainder is always smaller than the number you divide by; otherwise it would have fitted once more. You use it more often than you think: 13 hours after midnight a clock with twelve hours points to 1, and that is the remainder."],
      bouwer: ["Hoe vaak het past heet het quotiënt. De rest heeft in veel programmeertalen een eigen teken: 13 % 4 geeft 1. Daarmee zie je ook of een getal even is, want dan is de rest na delen door 2 precies 0. Een groot antwoord kost wel veel stappen: 200 ÷ 2 is honderd keer aftrekken.", "How often it fits is called the quotient. In many programming languages the remainder has its own sign: 13 % 4 gives 1. With it you can also see whether a number is even, because then the remainder after dividing by 2 is exactly 0. A big answer does take many steps: 200 ÷ 2 is subtracting a hundred times."],
      maker: ["Er geldt altijd A = Q · D + R met 0 ≤ R < D. Delen door 0 heeft geen antwoord: de lus zou nooit stoppen, dus de besturing moet D = 0 afvangen.", "It always holds that A = Q · D + R with 0 ≤ R < D. Dividing by 0 has no answer: the loop would never stop, so the control must catch D = 0."]
    },
    {
      kop: ["Delen door 2 is schuiven", "Dividing by 2 is shifting"],
      tekst: ["Schuif alle lampjes één plek naar rechts. Elk lampje is daar half zoveel waard. Het lampje dat er rechts af valt, is de rest: 1 bij een oneven getal, 0 bij een even getal. Probeer het met 13, dat is 1101. Eén plek naar rechts wordt het 110, en dat is 6. De 1 die eraf valt, is de rest. Nog een keer schuiven is delen door 4, en nog eens door 8. Een chip hoeft daarvoor niets te rekenen, alleen draadjes een plek op te schuiven.", "Shift all the lights one place to the right. Each light is worth half as much there. The light that falls off on the right is the remainder: 1 for an odd number, 0 for an even number. Try it with 13, which is 1101. One place to the right it becomes 110, and that is 6. The 1 that falls off is the remainder. Shifting once more is dividing by 4, and again by 8. A chip does not have to calculate anything for this, only move wires one place along."],
      bouwer: ["Dit heet een shift right. Het bit helemaal rechts heet het LSB, het bit dat het minst waard is. Andersom schuiven, naar links, is keer 2: 110 wordt 1100, van 6 naar 12. Twee plekken naar rechts is delen door 4, en de twee bits die eraf vallen zijn samen de rest. Bij 1101 zijn dat 01, dus rest 1.", "This is called a shift right. The bit on the far right is called the LSB, the bit that is worth the least. Shifting the other way, to the left, is times 2: 110 becomes 1100, from 6 to 12. Two places to the right is dividing by 4, and the two bits that fall off are the remainder together. For 1101 those are 01, so remainder 1."],
      maker: ["Shift right met k plaatsen = ⌊A / 2ᵏ⌋, en de weggeschoven bits zijn A mod 2ᵏ. Echte delers combineren schuiven en aftrekken (een binaire staartdeling): één bit van het quotiënt per stap.", "Shifting right by k places = ⌊A / 2ᵏ⌋, and the shifted-out bits are A mod 2ᵏ. Real dividers combine shifting and subtracting (binary long division): one bit of the quotient per step."]
    },
    {
      kop: ["Reken het na: 14 ÷ 3", "Work it out: 14 ÷ 3"],
      tekst: ["Hoe vaak past 3 in 14? 14 − 3 = 11, 11 − 3 = 8, 8 − 3 = 5 en 5 − 3 = 2. Vier keer afgetrokken, en 2 is kleiner dan 3. Dus 14 ÷ 3 = 4 rest 2. Kijk het na: 4 × 3 + 2 = 14. In lampjes ziet het er zo uit: 1110 gaat stap voor stap naar 0010, terwijl de teller van 0000 naar 0100 loopt. Meer dan een aftrekker, een teller en een vergelijker is er niet nodig, en die drie zijn alle drie van gewone poorten te maken.", "How often does 3 fit in 14? 14 − 3 = 11, 11 − 3 = 8, 8 − 3 = 5 and 5 − 3 = 2. Subtracted four times, and 2 is smaller than 3. So 14 ÷ 3 = 4 remainder 2. Check it: 4 × 3 + 2 = 14. In lights it looks like this: 1110 goes step by step to 0010, while the counter runs from 0000 to 0100. No more is needed than a subtractor, a counter and a comparator, and all three can be made from ordinary gates."],
      bouwer: ["De teller die meetelt, geeft de uitkomst; wat overblijft is de rest. Altijd geldt: uitkomst × deler + rest = het getal waarmee je begon. Zo kun je elke deling nakijken.", "The counter that counts along gives the result; what is left is the remainder. It is always true that result × divisor + remainder = the number you started with. That lets you check any division."],
      maker: ["Een rekenchip deelt meestal met schuiven en aftrekken, net als een staartdeling op papier. Per bit kijkt hij of de deler past in wat er nu staat, en schrijft hij 1 of 0 op. Zo kost delen hooguit één stap per bit.", "A calculating chip usually divides with shifting and subtracting, just like long division on paper. For every bit it checks whether the divisor fits into what is there now, and writes down 1 or 0. That way dividing takes at most one step per bit."]
    },
    {
      kop: ["Delen door 0", "Dividing by 0"],
      tekst: ["Hoe vaak past 0 in 5? Je kunt 0 blijven aftrekken, maar er verandert niets: 5, 5, 5, 5. De teller blijft tellen en de machine stopt nooit. Daarom kan delen door 0 niet. Een rekenmachine laat dan een foutmelding zien in plaats van een antwoord. Een echte processor kijkt daarom eerst of de deler 0 is, en slaat dan alarm. Doet een programma daar niets mee, dan stopt het vaak helemaal. Zo lag een marineschip in 1997 eens uren stil door een ingevulde 0.", "How often does 0 fit in 5? You can keep subtracting 0, but nothing changes: 5, 5, 5, 5. The counter keeps counting and the machine never stops. That is why dividing by 0 is impossible. A calculator shows an error message instead of an answer. So a real processor first checks whether the divisor is 0, and then raises the alarm. If a program does nothing with that, it often stops completely. That is how a navy ship once lay still for hours in 1997 because someone had entered a 0."],
      bouwer: ["Een rekenchip kijkt eerst of de deler 0 is. Is dat zo, dan zet hij een foutlampje aan en rekent hij niet verder. Anders zou het programma eeuwig blijven hangen.", "A calculating chip first checks whether the divisor is 0. If so, it switches on an error light and does not calculate any further. Otherwise the program would hang forever."],
      maker: ["Er is geen getal dat keer 0 iets anders dan 0 geeft, dus delen door 0 heeft geen uitkomst. Processors geven bij hele getallen een foutmelding; bij kommagetallen geven ze oneindig, of een teken dat zegt: dit is geen getal.", "There is no number that gives anything but 0 when multiplied by 0, so dividing by 0 has no result. Processors give an error for whole numbers; for decimal numbers they give infinity, or a sign that says: this is not a number."]
    },
    {
      kop: ["Reken mee: delen zoals op papier", "Work it out: dividing like on paper"],
      tekst: ["Herhaald aftrekken is traag: 200 ÷ 2 kost honderd keer aftrekken. Op papier doe je het slimmer, met een staartdeling: je kijkt per cijfer hoe vaak de deler past. Een computer doet hetzelfde per bit. Bij bits past de deler steeds 0 keer of 1 keer, dus elke stap levert één bit van het antwoord. Voor een getal van 8 bits zijn dat dus acht stappen, hoe groot het antwoord ook is.", "Repeated subtraction is slow: 200 ÷ 2 takes a hundred subtractions. On paper you do it smarter, with long division: you look per digit how often the divisor fits. A computer does the same per bit. With bits the divisor always fits 0 times or 1 time, so every step gives one bit of the answer. So for an 8-bit number that is eight steps, however big the answer is."],
      bouwer: ["13 ÷ 4 in bits is 1101 ÷ 100. Pak 1, dan 11: 100 past niet, schrijf 0 0. Pak 110: past, schrijf 1, over 10. Haal de laatste 1 erbij: 101, past, schrijf 1, over 1. Antwoord 0011 = 3, rest 1.", "13 ÷ 4 in bits is 1101 ÷ 100. Take 1, then 11: 100 does not fit, write 0 0. Take 110: fits, write 1, left 10. Bring down the last 1: 101, fits, write 1, left 1. Answer 0011 = 3, remainder 1."],
      maker: ["Een staartdeling in bits kost voor een getal van n bits precies n stappen van schuiven, vergelijken en aftrekken. Voor 8 bits zijn dat 8 stappen, waar herhaald aftrekken er tot 255 nodig heeft.", "Binary long division takes exactly n steps of shifting, comparing and subtracting for an n-bit number. For 8 bits that is 8 steps, where repeated subtraction needs up to 255."]
    },
    {
      kop: ["Kommagetallen", "Decimals"],
      tekst: ["13 ÷ 4 is 3 rest 1. Maar je kunt ook verder delen: zet een nul achter de rest. 10 ÷ 4 is 2, rest 2. Nog een nul: 20 ÷ 4 is 5, rest 0. Dus 13 ÷ 4 = 3,25. Soms stopt het nooit: 1 ÷ 3 = 0,333… Dan rondt de machine af. In lampjes gaat het net zo, alleen zijn de plekken achter de komma daar een half, een kwart en een achtste waard. Daarom rondt een computer soms ook af bij gewone getallen zoals 0,1: dat past niet precies in halven en kwarten.", "13 ÷ 4 is 3 remainder 1. But you can also keep dividing: put a zero after the remainder. 10 ÷ 4 is 2, remainder 2. Another zero: 20 ÷ 4 is 5, remainder 0. So 13 ÷ 4 = 3.25. Sometimes it never stops: 1 ÷ 3 = 0.333… Then the machine rounds. It works the same in lights, only the places after the point are worth a half, a quarter and an eighth there. That is why a computer sometimes also rounds ordinary numbers such as 0.1: that does not fit exactly into halves and quarters."],
      bouwer: ["In bits werkt het net zo, maar dan met machten van 2 achter de komma: een half, een kwart, een achtste. 3,25 is 11,01 in bits. Een getal als 0,1 past in bits nooit precies, net als een derde in gewone cijfers.", "In bits it works the same way, but with powers of 2 after the point: a half, a quarter, an eighth. 3.25 is 11.01 in bits. A number like 0.1 never fits exactly in bits, just like a third in ordinary digits."],
      maker: ["Daarom geeft 0,1 + 0,2 in veel programmeertalen 0,30000000000000004. Kommagetallen (floating point) hebben een vast aantal bits, 53 voor de cijfers bij gewone dubbele precisie, en ronden de rest af.", "That is why 0.1 + 0.2 gives 0.30000000000000004 in many programming languages. Floating point numbers have a fixed number of bits, 53 for the digits in ordinary double precision, and round off the rest."]
    },
    {
      kop: ["Delen is de traagste som", "Dividing is the slowest sum"],
      tekst: ["Optellen gaat in één tik van de klok. Vermenigvuldigen is een paar keer optellen tegelijk. Delen moet echt stap na stap, want elke stap hangt af van wat er bij de vorige overbleef. Daarom is delen ook in een snelle processor de traagste van de vier. Programmeurs weten dat, en delen liever niet als het anders kan. Delen door 2 wordt schuiven, en delen door 10 wordt soms keer 0,1. Het antwoord blijft hetzelfde, maar het gaat veel sneller.", "Adding takes one tick of the clock. Multiplying is a few additions at the same time. Dividing really has to go step after step, because every step depends on what was left at the previous one. That is why dividing is the slowest of the four, even in a fast processor. Programmers know this, and avoid division if they can. Dividing by 2 becomes shifting, and dividing by 10 sometimes becomes times 0.1. The answer stays the same, but it goes much faster."],
      bouwer: ["Programmeurs en vertalers (compilers) omzeilen het waar het kan. Delen door 8 wordt drie plekken schuiven. Delen door 10 wordt vermenigvuldigen met een slim gekozen getal en dan schuiven.", "Programmers and compilers avoid it where they can. Dividing by 8 becomes shifting three places. Dividing by 10 becomes multiplying by a cleverly chosen number and then shifting."],
      maker: ["Op een moderne processor kost een vermenigvuldiging met hele getallen zo’n 3 tikken, een deling vaak 10 tot 40. Delen door een vaste d wordt vermenigvuldigen met ongeveer 2ⁿ / d en daarna n plekken naar rechts schuiven.", "On a modern processor a multiplication of whole numbers takes about 3 ticks, a division often 10 to 40. Dividing by a fixed d becomes multiplying by about 2ⁿ / d and then shifting n places to the right."]
    }
  ],
  proef: {
    w: "delen",
    kop: ["Deel, stap voor stap", "Divide, step by step"],
    tekst: ["Kies twee getallen en druk op Haal eraf zolang het past. Probeer daarna Schuif naar rechts.", "Choose two numbers and press Take away as long as it fits. Then try Shift right."],
    opdracht: ["Reken 13 ÷ 4 uit: hoe vaak, en wat is de rest?", "Work out 13 ÷ 4: how often, and what is the remainder?"]
  },
  vragen: [
    {
      q: ["Wat is 10 ÷ 3?", "What is 10 ÷ 3?"],
      opts: [
        ["3 rest 1", "3 remainder 1"],
        ["3", "3"],
        ["7", "7"],
        ["2 rest 4", "2 remainder 4"]
      ],
      a: 0,
      why: ["10 − 3 − 3 − 3 = 1. Drie keer paste het, 1 bleef over.", "10 − 3 − 3 − 3 = 1. It fitted three times, 1 was left."]
    },
    {
      q: ["Wat telt de teller bij delen?", "What does the counter count when dividing?"],
      opts: [
        ["Hoe vaak je hebt afgetrokken", "How often you subtracted"],
        ["Hoeveel lampjes branden", "How many lights are on"],
        ["De rest", "The remainder"],
        ["Met welk getal je begon", "Which number you started with"]
      ],
      a: 0,
      why: ["Het aantal keer aftrekken is het antwoord van de deling.", "The number of subtractions is the answer to the division."]
    },
    {
      q: ["Je schuift 7 één plek naar rechts. Wat krijg je?", "You shift 7 one place to the right. What do you get?"],
      opts: [
        ["3, en het lampje van 1 valt eraf als rest", "3, and the light for 1 falls off as remainder"],
        ["14", "14"],
        ["3,5", "3.5"],
        ["4, omdat het afgevallen lampje naar boven afrondt", "4, because the dropped light rounds it up"]
      ],
      a: 0,
      why: ["7 ÷ 2 = 3 rest 1. Lampjes kennen geen halve getallen.", "7 ÷ 2 = 3 remainder 1. Lights know no half numbers."]
    }
  ],
  kern: [
    ["Delen is vragen hoe vaak een getal past: haal het eraf zolang het kan.", "Dividing asks how often a number fits: take it away as long as you can."],
    ["De teller telt hoe vaak het lukt, en wat overblijft is de rest.", "The counter counts how often it works, and what is left is the remainder."],
    ["Delen door 2 is alle lampjes één plek naar rechts schuiven.", "Dividing by 2 is shifting all lights one place to the right."]
  ],
  bouw: "delen-met-rest"
});
