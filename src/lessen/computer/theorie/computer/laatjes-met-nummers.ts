import { theorie } from '../../../theorie';

export default theorie({
  slug: "laatjes-met-nummers",
  titel: ["Laatjes met nummers", "Numbered drawers"],
  sub: ["Het werkgeheugen (RAM)", "Working memory (RAM)"],
  icoon: "register",
  les: "de-geheugenchip",
  kaarten: [
    {
      kop: ["Een kast met laatjes", "A cupboard with drawers"],
      tekst: ["Een geheugenchip is een kast met genummerde laatjes. In elk laatje past één getal. Het nummer van het laatje heet het adres.", "A memory chip is a cupboard with numbered drawers. Each drawer holds one number. The number of the drawer is called the address."]
    },
    {
      kop: ["Lezen en schrijven", "Reading and writing"],
      tekst: ["Lezen: je kiest een adres en de chip laat zien wat erin ligt. Schrijven: je kiest een adres, maakt een getal en drukt op Schrijf. Het oude getal is dan weg.", "Reading: you choose an address and the chip shows what is inside. Writing: you choose an address, make a number and press Write. The old number is then gone."]
    },
    {
      kop: ["Eén tegelijk op de bus", "One at a time on the bus"],
      tekst: ["De bus is een rij draadjes waarover getallen reizen. Er mag maar één blokje tegelijk op praten. Bij schrijven zet een poortje jouw getal op de bus en zwijgt de chip. Bij lezen praat de chip en zwijgt het poortje.", "The bus is a row of wires that numbers travel along. Only one block at a time may talk on it. When writing, a gate puts your number on the bus and the chip is silent. When reading, the chip talks and the gate is silent."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee: hoeveel laatjes?", "Work it out: how many drawers?"],
      tekst: ["Met 4 adresdraadjes kies je uit 16 laatjes, van 0 tot en met 15. Met 8 draadjes zijn het er 256. Elk draadje erbij verdubbelt het aantal laatjes, net als bij lampjes.", "With 4 address wires you choose from 16 drawers, from 0 to 15. With 8 wires there are 256. Every extra wire doubles the number of drawers, just like with lights."]
    },
    {
      kop: ["Twee tegelijk op de bus", "Two on the bus at once"],
      tekst: ["Praten de chip en het poortje tegelijk, dan duwt de één misschien een 1 en de ander een 0 op hetzelfde draadje. Er loopt dan veel stroom en het getal klopt niet. Daarom zwijgt er altijd één.", "If the chip and the gate talk at the same time, one may push a 1 and the other a 0 onto the same wire. Then a lot of current flows and the number is wrong. That is why one of them always stays quiet."]
    }
  ],
  vragen: [
    {
      q: ["Hoeveel plekken kies je met vier adresdraadjes?", "How many places can you choose with four address wires?"],
      opts: [
        ["16", "16"],
        ["4", "4"],
        ["8", "8"],
        ["15", "15"]
      ],
      a: 0,
      why: ["Vier bits gaan van 0 tot en met 15: zestien plekken.", "Four bits go from 0 to 15: sixteen places."]
    },
    {
      q: ["Op plek 3 staat 5. Je schrijft 9 op plek 3. Wat staat er nu?", "Place 3 holds 5. You write 9 to place 3. What is in it now?"],
      opts: [
        ["9", "9"],
        ["5", "5"],
        ["14", "14"],
        ["3", "3"]
      ],
      a: 0,
      why: ["Schrijven vervangt het oude getal.", "Writing replaces the old number."]
    },
    {
      q: ["Wat gebeurt er als het poortje en de chip tegelijk op de bus praten?", "What happens when the gate and the chip talk on the bus at the same time?"],
      opts: [
        ["Ze duwen tegen elkaar in", "They push against each other"],
        ["Ze tellen op", "They add up"],
        ["Niets", "Nothing"],
        ["De chip wacht vanzelf tot het poortje klaar is", "The chip automatically waits for the gate to finish"]
      ],
      a: 0,
      why: ["Twee uitgangen tegelijk aan: wie wint is toeval, en blokjes worden warm.", "Two outputs on at once: who wins is chance, and blocks get warm."]
    }
  ],
  kern: [
    ["Een geheugenchip is een kast met genummerde laatjes; het nummer is het adres.", "A memory chip is a cabinet of numbered drawers; the number is the address."],
    ["Met 4 adresdraadjes kies je uit 16 laatjes, met 8 uit 256.", "With 4 address wires you choose from 16 drawers, with 8 from 256."],
    ["Op de bus mag maar één blokje tegelijk praten.", "Only one block at a time may talk on the bus."]
  ]
});
