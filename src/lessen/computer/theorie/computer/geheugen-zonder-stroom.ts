import { theorie } from '../../../theorie';

export default theorie({
  slug: "geheugen-zonder-stroom",
  titel: ["Geheugen zonder stroom", "Memory without power"],
  sub: ["Werkgeheugen en EEPROM", "Working memory and EEPROM"],
  icoon: "chip",
  les: "geheugen-dat-blijft",
  kaarten: [
    {
      kop: ["Vergeten zonder stroom", "Forgetting without power"],
      tekst: ["Werkgeheugen (RAM) en registers houden elke bit vast met stroom. Haal je de stroom eraf, dan is alles weg.", "Working memory (RAM) and registers hold every bit with power. Take the power off, and everything is gone."]
    },
    {
      kop: ["Lading achter een laagje", "Charge behind a layer"],
      tekst: ["Een EEPROM sluit elke bit op als een beetje lading achter een isolerend laagje. Dat blijft jarenlang zitten, ook zonder stroom. Schrijven duurt wel langer: ongeveer een honderdste seconde per getal.", "An EEPROM locks every bit in as a bit of charge behind an insulating layer. It stays there for years, even without power. Writing does take longer: about a hundredth of a second per number."]
    },
    {
      kop: ["Allebei nodig", "Both are needed"],
      tekst: ["Een computer rekent in snel werkgeheugen en bewaart in geheugen dat blijft. Je laptop haalt bij het opstarten alles uit de SSD naar het werkgeheugen.", "A computer calculates in fast working memory and keeps things in memory that lasts. When your laptop starts up, it copies everything from the SSD into working memory."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee: hoe lang schrijven?", "Work it out: how long to write?"],
      tekst: ["Eén getal schrijven duurt ongeveer een honderdste seconde. 256 getallen kosten dus ruim twee seconden. Werkgeheugen schrijft dezelfde 256 getallen in minder dan een duizendste seconde.", "Writing one number takes about a hundredth of a second. So 256 numbers take more than two seconds. Working memory writes the same 256 numbers in less than a thousandth of a second."]
    },
    {
      kop: ["Slijt het?", "Does it wear out?"],
      tekst: ["Elke plek kun je ongeveer honderdduizend keer beschrijven. Daarna lekt het laagje. Lezen kan zo vaak als je wilt. Een SSD verdeelt het schrijven daarom over alle plekken.", "You can write each place about a hundred thousand times. After that the layer leaks. Reading can be done as often as you like. That is why an SSD spreads the writing over all places."]
    }
  ],
  vragen: [
    {
      q: ["Je haalt de stroom eraf en zet hem weer aan. Wat staat er nog?", "You take the power off and switch it on again. What is still there?"],
      opts: [
        ["Wat in de EEPROM staat", "What is in the EEPROM"],
        ["Wat in de registers stond", "What was in the registers"],
        ["Niets", "Nothing"],
        ["De laatst getoonde waarde op de uitgang", "The last value shown on the output"]
      ],
      a: 0,
      why: ["Alleen geheugen dat blijft onthoudt zonder stroom. Registers beginnen weer bij 0.", "Only memory that lasts remembers without power. Registers start at 0 again."]
    },
    {
      q: ["Waarom rekent een computer niet gewoon in de EEPROM?", "Why does a computer not just calculate in the EEPROM?"],
      opts: [
        ["Schrijven is te langzaam en slijt de chip", "Writing is too slow and wears the chip out"],
        ["Hij kan geen getallen onthouden", "It cannot remember numbers"],
        ["Hij is te groot", "It is too big"],
        ["Omdat lezen de getallen meteen wist", "Because reading immediately erases the numbers"]
      ],
      a: 0,
      why: ["Een EEPROM schrijft ongeveer een honderdste seconde per getal, en elke plek kan maar zo’n honderdduizend keer beschreven worden.", "An EEPROM writes about a hundredth of a second per number, and each place can only be written about a hundred thousand times."]
    },
    {
      q: ["Welk geheugen in je laptop lijkt het meest op een EEPROM?", "Which memory in your laptop is most like an EEPROM?"],
      opts: [
        ["De SSD", "The SSD"],
        ["Het werkgeheugen", "The working memory"],
        ["De registers in de processor", "The registers in the processor"],
        ["Het werkgeheugen van de videokaart", "The graphics card’s working memory"]
      ],
      a: 0,
      why: ["Een SSD is flashgeheugen: een snel familielid van de EEPROM.", "An SSD is flash memory: a fast relative of the EEPROM."]
    }
  ],
  kern: [
    ["Werkgeheugen (RAM) en registers vergeten alles zonder stroom.", "Working memory (RAM) and registers forget everything without power."],
    ["Een EEPROM houdt lading achter een isolerend laagje jarenlang vast.", "An EEPROM holds charge behind an insulating layer for years."],
    ["Schrijven is traag en elke plek slijt na zo’n honderdduizend keer.", "Writing is slow and each place wears out after about a hundred thousand writes."]
  ]
});
