import { les } from '../../les';

export default les({
  slug: "reken-delen",
  titel: ["Delen met lampjes", "Dividing with lights"],
  doel: ["Deel door vaak af te trekken, en zie wat de rest is.", "Divide by subtracting often, and see what the remainder is."],
  leer: ["13 ÷ 4: haal 4 eraf zolang het past. Een teller telt hoe vaak: 3 keer. Wat overblijft is de rest: 1. Delen door 2 is schuiven naar rechts.", "13 ÷ 4: take 4 away as long as it fits. A counter counts how often: 3 times. What is left is the remainder: 1. Dividing by 2 is shifting right."],
  kaarten: [
    {
      kop: ["Delen is: hoe vaak past het?", "Dividing is: how often does it fit?"],
      tekst: ["13 ÷ 4 vraagt: hoe vaak past 4 in 13? Haal 4 eraf: 9. Nog eens: 5. Nog eens: 1. Nu past 4 er niet meer in. Je hebt drie keer 4 weggehaald. Dat is het antwoord, en de 1 die over is, is de rest.", "13 ÷ 4 asks: how often does 4 fit into 13? Take 4 away: 9. Again: 5. Again: 1. Now 4 no longer fits. You took 4 away three times. That is the answer, and the 1 that is left over is the remainder."],
      bouwer: ["Delen is herhaald aftrekken: haal de deler eraf zolang wat over is minstens zo groot is als de deler. 13 ÷ 4: 13 → 9 → 5 → 1.", "Dividing is repeated subtraction: take the divisor away as long as what is left is at least as big as the divisor. 13 ÷ 4: 13 → 9 → 5 → 1."],
      maker: ["Herhaald aftrekken: zolang R ≥ D, doe R := R − D en Q := Q + 1. Het aantal stappen is het quotiënt Q, dus voor 15 ÷ 1 al 15 stappen. De vergelijking R ≥ D is de carry-out van de aftrekker.", "Repeated subtraction: as long as R ≥ D, do R := R − D and Q := Q + 1. The number of steps is the quotient Q, so 15 ÷ 1 already takes 15 steps. The comparison R ≥ D is the carry-out of the subtractor."]
    },
    {
      kop: ["De teller en de rest", "The counter and the remainder"],
      tekst: ["Een teller telt elke keer dat je aftrekt 1 op. Hij staat op 3: dat is het antwoord. Wat er overbleef, 1, is de rest. 13 ÷ 4 = 3 rest 1. Kijk het na: 3 × 4 = 12, plus de rest 1 is weer 13.", "A counter adds 1 every time you subtract. It is at 3: that is the answer. What was left, 1, is the remainder. 13 ÷ 4 = 3 remainder 1. Check it: 3 × 4 = 12, plus the remainder 1 is 13 again."],
      bouwer: ["De teller telt hoe vaak je kon aftrekken: dat is het quotiënt. Wat overblijft is de rest. 13 ÷ 4 = 3 rest 1, en 3 × 4 + 1 = 13.", "The counter counts how often you could subtract: that is the quotient. What is left is the remainder. 13 ÷ 4 = 3 remainder 1, and 3 × 4 + 1 = 13."],
      maker: ["Er geldt altijd A = Q · D + R met 0 ≤ R < D. Delen door 0 heeft geen antwoord: de lus zou nooit stoppen, dus de besturing moet D = 0 afvangen.", "It always holds that A = Q · D + R with 0 ≤ R < D. Dividing by 0 has no answer: the loop would never stop, so the control must catch D = 0."]
    },
    {
      kop: ["Delen door 2 is schuiven", "Dividing by 2 is shifting"],
      tekst: ["Schuif alle lampjes één plek naar rechts. Elk lampje is daar half zoveel waard. Het lampje dat er rechts af valt, is de rest: 1 bij een oneven getal, 0 bij een even getal.", "Shift all the lights one place to the right. Each light is worth half as much there. The light that falls off on the right is the remainder: 1 for an odd number, 0 for an even number."],
      bouwer: ["Alle bits één plek naar rechts schuiven (shift right) is delen door 2. De bit die er rechts af valt (de LSB) is de rest: 1 bij een oneven getal, 0 bij een even getal.", "Moving all bits one place to the right (shift right) is dividing by 2. The bit that falls off on the right (the LSB) is the remainder: 1 for an odd number, 0 for an even number."],
      maker: ["Shift right met k plaatsen = ⌊A / 2ᵏ⌋, en de weggeschoven bits zijn A mod 2ᵏ. Echte delers combineren schuiven en aftrekken (een binaire staartdeling): één bit van het quotiënt per stap.", "Shifting right by k places = ⌊A / 2ᵏ⌋, and the shifted-out bits are A mod 2ᵏ. Real dividers combine shifting and subtracting (binary long division): one bit of the quotient per step."]
    },
    {
      kop: ["Reken het na: 14 ÷ 3", "Work it out: 14 ÷ 3"],
      tekst: ["Hoe vaak past 3 in 14? 14 − 3 = 11, 11 − 3 = 8, 8 − 3 = 5 en 5 − 3 = 2. Vier keer afgetrokken, en 2 is kleiner dan 3. Dus 14 ÷ 3 = 4 rest 2. Kijk het na: 4 × 3 + 2 = 14.", "How often does 3 fit in 14? 14 − 3 = 11, 11 − 3 = 8, 8 − 3 = 5 and 5 − 3 = 2. Subtracted four times, and 2 is smaller than 3. So 14 ÷ 3 = 4 remainder 2. Check it: 4 × 3 + 2 = 14."],
      bouwer: ["De teller die meetelt, geeft de uitkomst; wat overblijft is de rest. Altijd geldt: uitkomst × deler + rest = het getal waarmee je begon. Zo kun je elke deling nakijken.", "The counter that counts along gives the result; what is left is the remainder. It is always true that result × divisor + remainder = the number you started with. That lets you check any division."],
      maker: ["Een rekenchip deelt meestal met schuiven en aftrekken, net als een staartdeling op papier. Per bit kijkt hij of de deler past in wat er nu staat, en schrijft hij 1 of 0 op. Zo kost delen hooguit één stap per bit.", "A calculating chip usually divides with shifting and subtracting, just like long division on paper. For every bit it checks whether the divisor fits into what is there now, and writes down 1 or 0. That way dividing takes at most one step per bit."]
    },
    {
      kop: ["Delen door 0", "Dividing by 0"],
      tekst: ["Hoe vaak past 0 in 5? Je kunt 0 blijven aftrekken, maar er verandert niets: 5, 5, 5, 5. De teller blijft tellen en de machine stopt nooit. Daarom kan delen door 0 niet. Een rekenmachine laat dan een foutmelding zien in plaats van een antwoord.", "How often does 0 fit in 5? You can keep subtracting 0, but nothing changes: 5, 5, 5, 5. The counter keeps counting and the machine never stops. That is why dividing by 0 is impossible. A calculator shows an error message instead of an answer."],
      bouwer: ["Een rekenchip kijkt eerst of de deler 0 is. Is dat zo, dan zet hij een foutlampje aan en rekent hij niet verder. Anders zou het programma eeuwig blijven hangen.", "A calculating chip first checks whether the divisor is 0. If so, it switches on an error light and does not calculate any further. Otherwise the program would hang forever."],
      maker: ["Er is geen getal dat keer 0 iets anders dan 0 geeft, dus delen door 0 heeft geen uitkomst. Processors geven bij hele getallen een foutmelding; bij kommagetallen geven ze oneindig, of een teken dat zegt: dit is geen getal.", "There is no number that gives anything but 0 when multiplied by 0, so dividing by 0 has no result. Processors give an error for whole numbers; for decimal numbers they give infinity, or a sign that says: this is not a number."]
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
