import { theorie } from '../../../theorie';

export default theorie({
  slug: "keer-is-vaak-optellen",
  titel: ["Keer is vaak optellen", "Times is adding many times"],
  sub: ["Een teller telt af", "A counter counts down"],
  icoon: "register",
  les: "keer-met-de-tikker",
  kaarten: [
    {
      kop: ["4 × 3 = 3 + 3 + 3 + 3", "4 × 3 = 3 + 3 + 3 + 3"],
      tekst: ["Keer is niets anders dan vaak optellen. Vier keer drie is drie, vier keer achter elkaar opgeteld.", "Times is nothing more than adding many times. Four times three is three, added four times in a row."]
    },
    {
      kop: ["Een teller telt af", "A counter counts down"],
      tekst: ["De teller onthoudt hoe vaak het nog moet. Bij elke tik telt het rekenhart B erbij en gaat de teller één omlaag.", "The counter remembers how many times are left. At every tick the calculating heart adds B and the counter goes down by one."]
    },
    {
      kop: ["Klaar is klaar", "Done is done"],
      tekst: ["Staat de teller op 0, dan zet het geheugenvakje BEZIG de machine stil. Zo weet de machine zelf wanneer hij klaar is.", "When the counter reaches 0, the BUSY memory box stops the machine. That is how the machine knows by itself when it is done."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 4 × 3", "Step by step: 4 × 3"],
      tekst: ["Teller 4, geheugen 0, B is 3. Tik: geheugen 3, teller 3. Tik: 6 en 2. Tik: 9 en 1. Tik: 12 en 0. De teller is 0, dus de machine stopt. Antwoord 12.", "Counter 4, memory 0, B is 3. Tick: memory 3, counter 3. Tick: 6 and 2. Tick: 9 and 1. Tick: 12 and 0. The counter is 0, so the machine stops. Answer 12."]
    },
    {
      kop: ["Slimmer: schuiven", "Smarter: shifting"],
      tekst: ["Een echte processor telt bij 13 × 5 niet dertien keer op. 13 is 8 + 4 + 1, dus telt hij 5 × 8, 5 × 4 en 5 × 1 op. Keer 8 is drie plekken schuiven.", "A real processor does not add thirteen times for 13 × 5. 13 is 8 + 4 + 1, so it adds 5 × 8, 5 × 4 and 5 × 1. Times 8 is shifting three places."]
    }
  ],
  vragen: [
    {
      q: ["Hoe reken je 5 × 2 met optellen?", "How do you work out 5 × 2 by adding?"],
      opts: [
        ["2 + 2 + 2 + 2 + 2", "2 + 2 + 2 + 2 + 2"],
        ["2 + 2 + 2 + 2 + 2 + 2", "2 + 2 + 2 + 2 + 2 + 2"],
        ["5 + 5 + 5", "5 + 5 + 5"],
        ["5 + 2 + 2", "5 + 2 + 2"]
      ],
      a: 0,
      why: ["Vijf keer twee betekent vijf keer een 2 erbij tellen.", "Five times two: add a 2 five times."]
    },
    {
      q: ["Wat zet de machine stil?", "What stops the machine?"],
      opts: [
        ["Het vakje BEZIG, als de teller op 0 staat", "The BUSY box, when the counter is at 0"],
        ["De batterij", "The battery"],
        ["Het schermpje", "The display"],
        ["De knop Aftrekken, zodra de som groter wordt", "The Subtract button, as soon as the sum gets bigger"]
      ],
      a: 0,
      why: ["Bij 0 is het klaar. Dan gaat BEZIG uit.", "At 0 it is done. Then BUSY goes off."]
    },
    {
      q: ["De teller staat op 3. Hoeveel tikken nog tot de machine stopt?", "The counter is at 3. How many ticks until the machine stops?"],
      opts: [
        ["3", "3"],
        ["0", "0"],
        ["6", "6"],
        ["2", "2"]
      ],
      a: 0,
      why: ["Bij elke tik één minder: 2, 1, 0.", "One less at every tick: 2, 1, 0."]
    }
  ],
  kern: [
    ["Keer is vaak optellen: 4 × 3 is 3 + 3 + 3 + 3.", "Multiplying is adding often: 4 × 3 is 3 + 3 + 3 + 3."],
    ["Een teller telt af hoe vaak het nog moet; bij 0 stopt de machine zelf.", "A counter counts down how many more times are needed; at 0 the machine stops itself."],
    ["Echte processors zijn slimmer: ze schuiven en tellen alleen de nodige stukken op.", "Real processors are smarter: they shift and only add the pieces they need."]
  ]
});
