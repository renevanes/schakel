import { theorie } from '../../../theorie';

export default theorie({
  slug: "de-accumulator",
  titel: ["Een tussenantwoord onthouden", "Remembering an answer so far"],
  sub: ["De accumulator", "The accumulator"],
  icoon: "register",
  les: "de-telmachine",
  kaarten: [
    {
      kop: ["Een tussenantwoord", "An answer so far"],
      tekst: ["Een rekenmachine onthoudt de uitkomst, zodat je verder kunt rekenen. Dat geheugen heet de accumulator: hij verzamelt het antwoord.", "A calculator remembers the result, so you can keep calculating. That memory is called the accumulator: it collects the answer."]
    },
    {
      kop: ["Steeds een rondje", "Round and round"],
      tekst: ["Het rekenhart rekent geheugen plus B. Druk je op =, dan neemt het geheugen die uitkomst over. Daarna rekent het hart meteen verder met het nieuwe getal.", "The calculating heart works out memory plus B. When you press =, the memory takes over that result. Then the heart carries on straight away with the new number."]
    },
    {
      kop: ["Waarom de knop =", "Why the = button"],
      tekst: ["Zonder = zou het geheugen steeds opnieuw optellen, duizenden keren per seconde. De druk op = zorgt dat het precies één keer gebeurt.", "Without = the memory would keep adding, thousands of times per second. Pressing = makes sure it happens exactly once."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 5 + 3 + 2", "Step by step: 5 + 3 + 2"],
      tekst: ["Het geheugen staat op 0. B is 5, druk op =: het geheugen wordt 5. B is 3, druk op =: 8. B is 2, druk op =: 10. Zo tel je een hele rij getallen op.", "The memory is 0. B is 5, press =: the memory becomes 5. B is 3, press =: 8. B is 2, press =: 10. That is how you add up a whole row of numbers."]
    },
    {
      kop: ["Op je rekenmachine", "On your calculator"],
      tekst: ["Typ op een rekenmachine 5 + 3 + 2. Na elke plus zie je het tussenantwoord: eerst 5, dan 8, dan 10. Dat tussenantwoord zit in precies zo’n geheugen.", "Type 5 + 3 + 2 on a calculator. After every plus you see the running total: first 5, then 8, then 10. That running total sits in exactly such a memory."]
    }
  ],
  vragen: [
    {
      q: ["In het geheugen staat 7 en B is 3. Je drukt op =. Wat staat er nu in het geheugen?", "The memory holds 7 and B is 3. You press =. What is in the memory now?"],
      opts: [
        ["10", "10"],
        ["3", "3"],
        ["7", "7"],
        ["21", "21"]
      ],
      a: 0,
      why: ["7 + 3 = 10. Het geheugen neemt de uitkomst over.", "7 + 3 = 10. The memory takes over the result."]
    },
    {
      q: ["Je drukt nog een keer op =. Wat staat er nu?", "You press = once more. What is in it now?"],
      opts: [
        ["13", "13"],
        ["10", "10"],
        ["6", "6"],
        ["30", "30"]
      ],
      a: 0,
      why: ["Het hart rekende al verder: 10 + 3 = 13.", "The heart already carried on: 10 + 3 = 13."]
    },
    {
      q: ["Wat betekent accumulator?", "What does accumulator mean?"],
      opts: [
        ["Verzamelaar", "Collector"],
        ["Rekenaar", "Calculator"],
        ["Teller", "Counter"],
        ["Kiezer", "Selector"]
      ],
      a: 0,
      why: ["Hij verzamelt het antwoord.", "It collects the answer."]
    }
  ],
  kern: [
    ["De accumulator onthoudt het tussenantwoord van een rekenmachine.", "The accumulator remembers a calculator’s intermediate answer."],
    ["Bij een druk op = neemt hij de nieuwe uitkomst over.", "At a press of = it takes the new result."],
    ["Zonder = zou het geheugen duizenden keren per seconde opnieuw optellen.", "Without = the memory would add again thousands of times a second."]
  ]
});
