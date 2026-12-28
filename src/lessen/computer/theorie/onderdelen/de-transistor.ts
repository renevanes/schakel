import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "de-transistor",
  titel: ["De transistor", "The transistor"],
  sub: ["Een klein stroompje opent een grote", "A small current opens a big one"],
  icoon: "npn",
  les: "de-onzichtbare-vinger",
  kaarten: [
    {
      kop: ["Drie laagjes", "Three layers"],
      tekst: ["Een NPN-transistor is een broodje: N, dan een heel dun laagje P, dan weer N. Er zitten twee muurtjes in, dus normaal kan er geen stroom door. Aan elk van die twee grenzen is een strook waar geen losse deeltjes meer zijn, en daar komt de stroom niet overheen. Het P-laagje is met opzet heel dun, want daardoor werkt straks de truc.", "An NPN transistor is a sandwich: N, then a very thin layer of P, then N again. It has two walls inside, so normally no current can get through. At each of those two borders there is a strip without any loose particles, and the current cannot cross it. The P layer is very thin on purpose, because that is what makes the trick work later."],
      proef: { t: "npn" },
      opdracht: ["Laat het lampje branden.", "Make the light glow."]
    },
    {
      kop: ["Drie pootjes", "Three legs"],
      tekst: ["De collector en de emitter zitten aan de twee N-kanten. De basis zit aan het dunne P-laagje. Bij de BC547, platte kant naar je toe: collector, basis, emitter. Verwissel je ze, dan werkt je schakeling niet of nauwelijks. Bij een andere soort transistor kan de volgorde anders zijn, dus kijk altijd even in het blaadje dat erbij hoort.", "The collector and the emitter sit on the two N sides. The base sits on the thin P layer. On the BC547, flat side towards you: collector, base, emitter. If you swap them, your circuit works badly or not at all. With another kind of transistor the order can be different, so always check the sheet that goes with it."]
    },
    {
      kop: ["De truc", "The trick"],
      tekst: ["Stuur je een klein stroompje in de basis, dan schieten er ineens veel elektronen van de emitter dwars door het dunne laagje naar de collector. Het deurtje staat open. Omdat dat laagje zo dun is, zijn ze eroverheen voordat ze in een gat kunnen vallen. Haal je het stroompje weg, dan sluit het deurtje meteen weer.", "Send a small current into the base and suddenly lots of electrons shoot from the emitter right through the thin layer to the collector. The valve is open. Because that layer is so thin, they are across before they can fall into a hole. Take the small current away, and the valve closes again at once."]
    },
    {
      kop: ["Klein stuurt groot", "Small controls big"],
      tekst: ["Het stroompje in de basis kan honderd keer kleiner zijn dan de stroom die erdoor gaat. Daarom zet je een stroomrem van 10 000 ohm (10k) voor de basis: een klein stroompje is genoeg. Zo draai je ook met één vinger een kraan open waar emmers water doorheen gaan.", "The current into the base can be a hundred times smaller than the current going through. That is why you put a 10,000 ohm (10k) brake in front of the base: a small current is enough. That is also how one finger opens a tap that lets buckets of water through."]
    },
    {
      kop: ["Van deurtje tot chip", "From valve to chip"],
      tekst: ["In een chip zitten precies zulke deurtjes, maar piepklein. In je telefoon zitten er miljarden op een stukje silicium zo groot als een vingernagel. Ze schakelen miljarden keren per seconde. Alles wat zo’n telefoon doet, van bellen tot foto’s maken, is dus een kwestie van deurtjes open en dicht.", "A chip holds exactly these valves, but tiny. Your phone has billions of them on a piece of silicon the size of a fingernail. They switch billions of times per second. So everything such a phone does, from calling to taking photos, is a matter of valves opening and closing."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee: de basis", "Work it out: the base"],
      tekst: ["Van 5 volt gaat ongeveer 0,7 volt verloren in het deurtje zelf. Over de stroomrem van 10 000 ohm staat dus 4,3 volt. 4,3 / 10 000 is 0,43 milliampère. Honderd keer zoveel is ruim genoeg voor het lampje. Honderd keer 0,43 is 43 milliampère, en een lampje vraagt er maar een stuk of vijftien.", "Of the 5 volts, about 0.7 volts is lost in the valve itself. So the 10,000 ohm brake gets 4.3 volts. 4.3 / 10,000 is 0.43 milliamperes. A hundred times that is plenty for the light. A hundred times 0.43 is 43 milliamps, and a light only asks for about fifteen."]
    },
    {
      kop: ["Helemaal of half open", "Fully or half open"],
      tekst: ["In Schakel staat het deurtje altijd helemaal open of helemaal dicht, net als een schakelaar. In een versterker, zoals bij een luidspreker, staat het deurtje half open en volgt het precies het kleine stroompje. Een computer gebruikt alleen die eerste manier, omdat open en dicht niet te verwarren zijn.", "In Schakel the valve is always fully open or fully closed, just like a switch. In an amplifier, such as for a loudspeaker, the valve is half open and follows the small current exactly. A computer only uses the first way, because open and closed cannot be confused."]
    }
  ],
  vragen: [
    {
      q: ["Hoeveel laagjes heeft een NPN-transistor?", "How many layers does an NPN transistor have?"],
      opts: [
        ["Drie", "Three"],
        ["Twee", "Two"],
        ["Eén", "One"],
        ["Vier", "Four"]
      ],
      a: 0,
      why: ["Een NPN-transistor heeft drie laagjes: N, P en N.", "An NPN transistor has three layers: N, P and N."]
    },
    {
      q: ["Welk pootje bedient het deurtje?", "Which leg works the valve?"],
      opts: [
        ["De basis", "The base"],
        ["De collector", "The collector"],
        ["De emitter", "The emitter"],
        ["Het lampje aan de uitgang", "The light on the output"]
      ],
      a: 0,
      why: ["Een stroompje in de basis opent het deurtje.", "A small current into the base opens the valve."]
    },
    {
      q: ["Waarom staat er een stroomrem van 10k voor de basis?", "Why is there a 10k brake in front of the base?"],
      opts: [
        ["Een klein stroompje is genoeg om het deurtje te openen", "A small current is enough to open the valve"],
        ["Anders brandt het lampje niet", "Otherwise the light does not glow"],
        ["Alleen voor de kleur", "Only for the colour"],
        ["De 10k-stroomrem levert zelf de stroom voor het lampje", "The 10k resistor supplies the lamp current itself"]
      ],
      a: 0,
      why: ["Klein stuurt groot. Te veel stroom in de basis is zonde, of maakt de transistor stuk.", "Small controls big. Too much current into the base is wasted, or breaks the transistor."]
    }
  ],
  kern: [
    ["Een NPN-transistor is drie laagjes: N, een dun laagje P en weer N.", "An NPN transistor is three layers: N, a thin layer of P and N again."],
    ["De pootjes heten collector, basis en emitter.", "The legs are called collector, base and emitter."],
    ["Een klein stroompje in de basis laat een veel grotere stroom door: klein stuurt groot.", "A small current into the base lets a much larger current through: small controls large."]
  ]
});
