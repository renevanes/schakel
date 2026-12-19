import { theorie } from '../../../theorie';

export default theorie({
  slug: "nen",
  titel: ["NEN: nee als ze allebei ja zeggen", "NAND: no when both say yes"],
  sub: ["Je eerste poortwachter", "Your first gatekeeper"],
  icoon: "gates",
  les: "het-alarm",
  kaarten: [
    {
      kop: ["Een vraag met twee ingangen", "A question with two inputs"],
      tekst: ["Een poortwachter (logische poort) kijkt naar zijn ingangen A en B en geeft één antwoord: 1 of 0. Elke soort poortwachter volgt een eigen regel.", "A gatekeeper (logic gate) looks at its inputs A and B and gives one answer: 1 or 0. Every kind of gatekeeper follows its own rule."]
    },
    {
      kop: ["De regel van NEN", "The rule of NAND"],
      tekst: ["De poortwachter NEN (NAND) zegt 1, behalve als A en B allebei 1 zijn. Dan zegt hij 0. In je alarm: alleen als deur en raam allebei dicht zijn, is het stil.", "The NAND gatekeeper says 1, except when A and B are both 1. Then it says 0. In your alarm: only when door and window are both closed is it quiet."]
    },
    {
      kop: ["Twee deurtjes achter elkaar", "Two valves in a row"],
      tekst: ["Je bouwt NEN met twee stroomdeurtjes achter elkaar. Alleen als ze allebei open staan, slaat de stroom het lampje over en gaat het uit.", "You build NAND with two valves in a row. Only when both are open does the current skip the light, so it goes out."]
    },
    {
      kop: ["Je ziet hem straks weer", "You will see it again"],
      tekst: ["Met alleen NEN-poorten kun je elke andere poortwachter bouwen. In de volgende lessen leer je nog meer poortwachters kennen.", "With only NAND gates you can build every other gatekeeper. In the next lessons you meet more gatekeepers."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: het alarm", "Step by step: the alarm"],
      tekst: ["Deur dicht is 1, raam dicht is 1. Allebei dicht: NEN zegt 0 en het alarm is stil. Gaat de deur open, dan is A 0 en zegt NEN 1: het alarm gaat af. Bij een open raam net zo.", "Door closed is 1, window closed is 1. Both closed: NAND says 0 and the alarm is quiet. If the door opens, A is 0 and NAND says 1: the alarm goes off. The same with an open window."]
    },
    {
      kop: ["Waarom juist NEN?", "Why NAND of all gates?"],
      tekst: ["Een NEN-poort is in een chip het makkelijkst te maken: met maar vier stroomdeurtjes. Daarom bestaan veel chips vanbinnen vooral uit NEN-poorten, ook als ze iets heel anders doen.", "A NAND gate is the easiest to make in a chip: with only four valves. That is why many chips are mostly made of NAND gates inside, even when they do something quite different."]
    }
  ],
  vragen: [
    {
      q: ["A is 1. B staat eerst op 1 en daarna op 0. Wat geeft NEN?", "A is 1. B is 1 first and then 0. What does NAND output?"],
      opts: [
        ["0 → 1", "0 → 1"],
        ["0 → 0", "0 → 0"],
        ["1 → 0", "1 → 0"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["Allebei 1: dan zegt NEN 0. In alle andere standen zegt hij 1. Hier gaat de uitgang na het omzetten dus naar 1.", "Both 1: then NAND says 0. In every other setting it says 1. So after changing B the output becomes 1."]
    },
    {
      q: ["A is 1. B staat eerst op 0 en daarna op 1. Wat geeft NEN?", "A is 1. B is 0 first and then 1. What does NAND output?"],
      opts: [
        ["1 → 0", "1 → 0"],
        ["0 → 0", "0 → 0"],
        ["0 → 1", "0 → 1"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["Ze zijn niet allebei 1, dus NEN zegt 1. Zodra allebei 1 zijn, geeft NEN 0.", "They are not both 1, so NAND says 1. When both become 1, NAND outputs 0."]
    },
    {
      q: ["De deur is dicht, het raam is open. Welke uitleg klopt?", "The door is closed and the window is open. Which explanation is correct?"],
      opts: [
        ["Alarm: één opening is genoeg.", "Alarm: one opening is enough."],
        ["Stil: beide moeten tegelijk open.", "Quiet: both must be open at the same time."],
        ["Alarm: de gesloten deur activeert het alarm.", "Alarm: the closed door triggers it."],
        ["Stil: de gesloten deur zet het alarm uit.", "Quiet: the closed door turns it off."]
      ],
      a: 0,
      why: ["Het alarm is alleen stil als deur en raam allebei dicht zijn.", "The alarm is only quiet when door and window are both closed."]
    }
  ],
  kern: [
    ["NEN (NAND) zegt 1, behalve als A en B allebei 1 zijn.", "NAND says 1, except when A and B are both 1."],
    ["Je bouwt hem met twee stroomdeurtjes achter elkaar.", "You build it with two valves in a row."],
    ["Met alleen NEN-poorten kun je elke andere poort maken, en in een chip is hij het goedkoopst.", "With only NAND gates you can make any other gate, and in a chip it is the cheapest."]
  ]
});
