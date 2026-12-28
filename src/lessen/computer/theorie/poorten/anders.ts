import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "anders",
  titel: ["ANDERS: ja als ze verschillen", "XOR: yes when they differ"],
  sub: ["De poortwachter van de traplamp", "The gatekeeper of the stair light"],
  icoon: "gates",
  les: "de-traplamp",
  kaarten: [
    {
      kop: ["Ja als ze verschillen", "Yes when they differ"],
      tekst: ["De poortwachter ANDERS (XOR) zegt 1 als A en B verschillend staan. Staan ze hetzelfde, allebei 0 of allebei 1, dan zegt hij 0. De naam zegt dus precies wat hij doet: is er iets anders, dan ja. Je kunt hem gebruiken om twee dingen te vergelijken, zoals twee rijtjes bits. Komt er ergens een 1 uit, dan zijn ze niet gelijk.", "The XOR gatekeeper says 1 when A and B are different. When they are the same, both 0 or both 1, it says 0. It says yes to a difference. You can use it to compare two things, such as two rows of bits: put an XOR gate on each pair. If a 1 comes out anywhere, the rows are not the same, and you even see where."]
    },
    {
      kop: ["Twee schakelaars, één lamp", "Two switches, one light"],
      tekst: ["Boven en onder aan de trap zit een schakelaar. Zet je er één om, dan verandert het antwoord altijd: van aan naar uit, of van uit naar aan. Je hoeft dus niet te weten hoe de andere staat, en je loopt nooit in het donker naar boven. Bij een EN of een OF zou dat niet lukken: daar doet de ene knop soms niets, omdat de andere al beslist heeft.", "There is a switch at the top and at the bottom of the stairs. Flip one, and the answer always changes: from on to off, or from off to on. So you do not need to know how the other one is set, and you never walk upstairs in the dark. With an AND or an OR that would not work: there one button sometimes does nothing, because the other has already decided."]
    },
    {
      kop: ["Je ziet hem straks weer", "You will meet it again"],
      tekst: ["ANDERS zit ook in elke opteller. Daar rekent hij het cijfer van de kolom uit. Onthoud hem dus goed. Kijk maar: 0 + 1 is 1, en ze verschillen. 1 + 1 is 10: het cijfer in de kolom is 0, en ze zijn gelijk. Zo blijkt een poort die alleen vergelijkt ook te kunnen helpen bij het rekenen.", "XOR is also inside every adder. There it works out the digit of the column. So remember it well. Just look: 0 + 1 is 1, and they differ. 1 + 1 is 10: the digit in the column is 0, and they are the same. So a gate that only compares turns out to help with sums as well."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: de trap", "Step by step: the stairs"],
      tekst: ["Beneden 0, boven 0: de lamp is uit. Zet beneden om: 1 en 0 verschillen, de lamp gaat aan. Zet boven ook om: 1 en 1 zijn gelijk, de lamp gaat uit. Elke keer omzetten verandert de lamp. Probeer ook eens andersom te beginnen, met de knop boven: het verhaal blijft hetzelfde.", "Downstairs 0, upstairs 0: the lamp is off. Flip downstairs: 1 and 0 differ, the lamp goes on. Flip upstairs too: 1 and 1 are the same, the lamp goes off. Every flip changes the lamp. Try starting the other way round too, with the switch upstairs: the story stays the same."]
    },
    {
      kop: ["Een geheimschrift", "A secret code"],
      tekst: ["Neem het bericht 1010 en de geheime sleutel 0110. ANDERS per kolom geeft 1100: dat stuur je op. De ontvanger doet weer ANDERS met dezelfde sleutel en krijgt 1010 terug. Wie de sleutel niet kent, ziet alleen 1100 en kan er niets van maken. Gebruik een sleutel wel maar één keer, anders verklap je te veel.", "Take the message 1010 and the secret key 0110. XOR per column gives 1100: that is what you send. The receiver does XOR again with the same key and gets 1010 back. Whoever does not know the key only sees 1100 and can make nothing of it. Do use a key only once, though, or you give too much away."]
    }
  ],
  vragen: [
    {
      q: ["A blijft 1. B is eerst 1, daarna 0. Wat geeft ANDERS?", "A stays 1. B is 1 first, then 0. What does XOR output?"],
      opts: [
        ["0 → 1", "0 → 1"],
        ["0 → 0", "0 → 0"],
        ["1 → 0", "1 → 0"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["A en B zijn hetzelfde, dus 0. Met B op 0 verschillen ze, dus dan krijg je 1.", "A and B are the same, so 0. With B at 0 they differ, so then you get 1."]
    },
    {
      q: ["Je zet één trapschakelaar om. Wat doet de lamp?", "You flip one stair switch. What does the light do?"],
      opts: [
        ["Hij wisselt altijd", "It always changes"],
        ["Hij gaat altijd aan", "It always goes on"],
        ["Er gebeurt niets", "Nothing happens"],
        ["Hij gaat altijd uit", "It always goes off"]
      ],
      a: 0,
      why: ["Eén schakelaar om maakt verschillend gelijk, of gelijk verschillend. Dus de lamp wisselt.", "Flipping one switch turns different into the same, or the same into different. So the light changes."]
    },
    {
      q: ["A blijft 0. B is eerst 1, daarna 0. Wat geeft ANDERS?", "A stays 0. B is 1 first, then 0. What does XOR output?"],
      opts: [
        ["1 → 0", "1 → 0"],
        ["0 → 0", "0 → 0"],
        ["0 → 1", "0 → 1"],
        ["1 → 1", "1 → 1"]
      ],
      a: 0,
      why: ["Ze verschillen, dus 1. Daarna zijn ze allebei 0 en is de uitgang ook 0.", "They differ, so 1. Then they are both 0, and the output is 0 too."]
    }
  ],
  kern: [
    ["ANDERS (XOR) zegt 1 als A en B verschillend staan.", "XOR says 1 when A and B are different."],
    ["Zet je één ingang om, dan verandert het antwoord altijd, zoals bij een traplamp.", "Flip one input and the answer always changes, like a stair light."],
    ["ANDERS rekent in elke opteller het cijfer van de kolom uit.", "XOR works out the digit of the column in every adder."]
  ]
});
