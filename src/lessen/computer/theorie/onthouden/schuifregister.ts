import { theorie } from '../../../theorie';

export default theorie({
  slug: "schuifregister",
  titel: ["Het schuifregister", "The shift register"],
  sub: ["Bits na elkaar worden bits naast elkaar", "Bits one after another become bits side by side"],
  icoon: "register",
  les: "het-berichtje-over-de-draad",
  kaarten: [
    {
      kop: ["Na elkaar en naast elkaar", "One after another and side by side"],
      tekst: ["Over een netwerk komen bits na elkaar, over één draad. In de computer staan ze naast elkaar, op acht draadjes. Een schuifregister zet het ene om in het andere.", "Over a network bits arrive one after another, over one wire. Inside the computer they stand side by side, on eight wires. A shift register turns one into the other."]
    },
    {
      kop: ["Een ketting van vakjes", "A chain of boxes"],
      tekst: ["Een schuifregister is een rij geheugenvakjes. Bij elke tik neemt elk vakje de bit van zijn buurman over, en het eerste vakje leest de draad.", "A shift register is a row of memory boxes. At every tick each box takes over the bit of its neighbour, and the first box reads the wire."]
    },
    {
      kop: ["Overal", "Everywhere"],
      tekst: ["USB, wifi, je netwerkkabel en de draadjes naar een schermpje: allemaal sturen ze bits na elkaar, en aan de andere kant zit een schuifregister.", "USB, wifi, your network cable and the wires to a small screen: all of them send bits one after another, and at the other end sits a shift register."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Stap voor stap: 1011 versturen", "Step by step: sending 1011"],
      tekst: ["De draad brengt eerst 1, dan 0, dan 1, dan 1. Na de eerste tik staat in het eerste vakje een 1. Bij elke tik schuift alles één vakje op. Na vier tikken staan alle vier de bits naast elkaar.", "The wire brings 1 first, then 0, then 1, then 1. After the first tick the first box holds a 1. On every tick everything moves one box on. After four ticks all four bits stand side by side."]
    },
    {
      kop: ["Hoe snel kan dat?", "How fast can that go?"],
      tekst: ["Een gewone USB-aansluiting stuurt tot 480 miljoen bits per seconde na elkaar over één paar draadjes. Zender en ontvanger moeten dan precies dezelfde maat houden, anders schuift de ontvanger op het verkeerde moment.", "An ordinary USB connection sends up to 480 million bits per second one after another over one pair of wires. Sender and receiver must keep exactly the same beat, otherwise the receiver shifts at the wrong moment."]
    }
  ],
  vragen: [
    {
      q: ["Je stuurt 1, 1, 0 met drie tikken in een leeg schuifregister van vier vakjes. Wat staat er dan in het eerste vakje?", "You send 1, 1, 0 with three ticks into an empty four-box shift register. What is in the first box then?"],
      opts: [
        ["0", "0"],
        ["1", "1"],
        ["Niets", "Nothing"],
        ["Het eerste vakje toont de som van alle drie de bits", "The first cell shows the sum of all three bits"]
      ],
      a: 0,
      why: ["Het eerste vakje heeft altijd de laatst gestuurde bit.", "The first box always has the last bit sent."]
    },
    {
      q: ["Hoeveel tikken heb je nodig om een getal van 8 bits binnen te halen?", "How many ticks do you need to bring in an 8-bit number?"],
      opts: [
        ["8", "8"],
        ["1", "1"],
        ["4", "4"],
        ["16", "16"]
      ],
      a: 0,
      why: ["Elke tik brengt één bit binnen.", "Every tick brings in one bit."]
    },
    {
      q: ["Waarom krijgen alle vakjes dezelfde tik?", "Why do all boxes get the same tick?"],
      opts: [
        ["Zodat alles precies één plek opschuift", "So everything moves exactly one place"],
        ["Om stroom te sparen", "To save power"],
        ["Dat hoeft niet", "It is not needed"],
        ["Om alle vakjes tegelijk op dezelfde waarde te zetten", "To set all the cells to the same value at once"]
      ],
      a: 0,
      why: ["Ze kijken allemaal op hetzelfde moment naar hun buurman.", "They all look at their neighbour at the same moment."]
    }
  ],
  kern: [
    ["Over een netwerk komen bits na elkaar, in de computer staan ze naast elkaar.", "Over a network bits arrive one after another; in the computer they sit side by side."],
    ["Een schuifregister is een rij geheugenvakjes die bij elke tik de bit van hun buurman overnemen.", "A shift register is a row of memory cells that take their neighbour’s bit at each tick."],
    ["USB, wifi en netwerkkabels gebruiken allemaal dit idee.", "USB, Wi-Fi and network cables all use this idea."]
  ]
});
