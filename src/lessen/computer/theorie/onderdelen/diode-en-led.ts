import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "diode-en-led",
  titel: ["De diode en het lampje", "The diode and the light"],
  sub: ["Stroom in één richting", "Current in one direction"],
  icoon: "diode",
  les: "je-eerste-lampje",
  kaarten: [
    {
      kop: ["Een deur die één kant op gaat", "A door that opens one way"],
      tekst: ["Een diode is P tegen N. Duw je van de P-kant, dan wordt het muurtje dun en loopt de stroom. Duw je andersom, dan wordt het muurtje dikker en stopt alles. Een draaihekje bij een zwembad werkt net zo: naar binnen gaat vanzelf, terug niet. Daarom zitten er diodes in opladers: ze maken van stroom die heen en weer gaat stroom die maar één kant op loopt.", "A diode is P against N. Push from the P side and the wall gets thin and current flows. Push the other way and the wall gets thicker and everything stops. A turnstile at a swimming pool works in the same way: in is easy, back is not. That is why there are diodes in chargers: they turn current that goes back and forth into current that runs only one way."],
      proef: { t: "diode" },
      opdracht: ["Laat de stroom lopen.", "Make the current flow."]
    },
    {
      kop: ["Anode en kathode", "Anode and cathode"],
      tekst: ["De P-kant heet de anode: daar komt plus. De N-kant heet de kathode: daar komt min. In een tekening wijst het pijltje van anode naar kathode. Het streepje waar het pijltje tegenaan wijst, is de kathode. Bij veel diodes staat dat streepje ook echt op het onderdeel: een ring aan één kant. Zo weet je zonder te meten hoe je hem moet prikken.", "The P side is called the anode: plus goes there. The N side is called the cathode: minus goes there. In a drawing the arrow points from anode to cathode. The line the arrow points at is the cathode. On many diodes that line is really printed on the part: a band at one end. So you know how to plug it in without measuring."]
    },
    {
      kop: ["Zo herken je ze", "How to recognise them"],
      tekst: ["Bij een lampje (LED) is de lange poot de anode en de korte poot de kathode. Aan de kant van de kathode heeft het kapje een plat randje. Zijn de poten al afgeknipt, dan kijk of voel je dus naar dat platte randje. Weet je het nog niet zeker, dan probeer je het gewoon met een stroomrem ervoor: de goede kant op brandt hij, andersom blijft hij uit.", "On a light (LED) the long leg is the anode and the short leg is the cathode. On the cathode side the cap has a flat edge. If the legs have already been cut, you look or feel for that flat edge. If you are still not sure, simply try it with a brake in front: the right way round it lights up, the other way it stays off."]
    },
    {
      kop: ["Waarom een LED licht geeft", "Why an LED gives light"],
      tekst: ["Bij de grens valt een elektron in een gat. Daarbij komt een beetje energie vrij, als een flitsje licht. Miljarden flitsjes per seconde: het lampje brandt. Er hoeft dus niets heet te worden, zoals in een ouderwetse gloeilamp. Daardoor gebruikt een LED veel minder stroom voor hetzelfde licht.", "At the border an electron falls into a hole. A little energy is released, as a tiny flash of light. Billions of flashes per second: the light glows. So nothing has to get hot, as in an old-fashioned bulb. That is why an LED uses much less power for the same light."]
    },
    {
      kop: ["Andersom geprikt?", "Plugged in the wrong way?"],
      tekst: ["Dan brandt het lampje niet: het muurtje houdt de stroom tegen. Draai het om en het werkt. Met de 5 volt van Schakel gaat het lampje daar meestal niet van stuk. Een verkeerd geprikt lampje is dus de eerste fout om op te letten als er niets gebeurt. Bij hogere spanning, zoals van een grote accu, kan het wel stukgaan.", "Then the light does not glow: the wall holds the current back. Turn it round and it works. With the 5 volts Schakel uses, the light usually does not break from it. So a light plugged in the wrong way is the first mistake to look for when nothing happens. At a higher voltage, such as from a large battery, it can break."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Kleur en spanning", "Colour and voltage"],
      tekst: ["Elke kleur lampje heeft een eigen spanning nodig voordat het muurtje opengaat. Een rood lampje begint bij ongeveer 2 volt, een blauw of wit lampje pas bij ongeveer 3 volt. Blauw licht heeft meer energie per flitsje. Een lege knoopcel laat daarom een rood lampje soms nog wel branden en een blauw niet meer.", "Each colour of light needs its own voltage before the wall opens. A red light starts at about 2 volts, a blue or white light only at about 3 volts. Blue light has more energy per flash. That is why a flat coin cell sometimes still lights a red LED but no longer a blue one. Energy decides the colour."]
    },
    {
      kop: ["Volg de stroom", "Follow the current"],
      tekst: ["Begin bij plus. De stroom gaat door de stroomrem, dan de lange poot van het lampje in, door het lampje naar de korte poot, en terug naar min. Draai je alleen het lampje om, dan stopt alles. Het maakt niet uit of de stroomrem ervoor of erna zit: het is één rondje, en overal loopt evenveel.", "Start at plus. The current goes through the brake, into the long leg of the light, through the light to the short leg, and back to minus. Turn only the light around and everything stops. It does not matter whether the brake comes before or after: it is one loop, and the current is the same everywhere."]
    }
  ],
  vragen: [
    {
      q: ["Welke poot van een lampje is de anode?", "Which leg of a light is the anode?"],
      opts: [
        ["De lange poot", "The long leg"],
        ["De korte poot", "The short leg"],
        ["Dat maakt niet uit", "It does not matter"],
        ["De poot aan de platte kant van de behuizing", "The wire on the flat side of the LED body"]
      ],
      a: 0,
      why: ["Lang is anode, de kant van plus.", "Long is anode, the plus side."]
    },
    {
      q: ["Hoe sluit je een diode aan zodat hij stroom doorlaat?", "How do you connect a diode so it conducts current?"],
      opts: [
        ["Plus aan de anode, min aan de kathode", "Plus to the anode, minus to the cathode"],
        ["Plus aan de kathode, min aan de anode", "Plus to the cathode, minus to the anode"],
        ["Beide kanten aan plus", "Both sides to plus"],
        ["Anode aan plus, kathode niet aangesloten", "Anode to plus, cathode unconnected"]
      ],
      a: 0,
      why: ["Van anode naar kathode laat hij stroom door.", "From anode to cathode it lets current through."]
    },
    {
      q: ["Waardoor geeft een LED licht?", "What makes an LED give light?"],
      opts: [
        ["Elektronen vallen in gaten en geven een flitsje energie", "Electrons fall into holes and release a flash of energy"],
        ["Er zit een gloeidraadje in", "There is a glowing wire inside"],
        ["Het plastic wordt warm", "The plastic gets warm"],
        ["De diode vangt daglicht dat hij terugkaatst", "The diode catches daylight and reflects it back"]
      ],
      a: 0,
      why: ["Bij de grens vallen elektronen in gaten. Die energie komt vrij als licht.", "At the border electrons fall into holes. That energy comes out as light."]
    },
    {
      q: ["Je prikt een lampje andersom. Wat gebeurt er?", "You plug a light in the wrong way round. What happens?"],
      opts: [
        ["Hij brandt niet", "It does not glow"],
        ["Hij brandt feller", "It glows brighter"],
        ["Hij knippert", "It blinks"],
        ["Hij werkt pas zodra je er een grotere stroomrem voor zet", "It only works once you add a bigger resistor"]
      ],
      a: 0,
      why: ["Het muurtje houdt de stroom tegen.", "The wall holds the current back."]
    }
  ],
  kern: [
    ["Een diode is P tegen N: stroom gaat er maar één kant door.", "A diode is P against N: current only goes through it one way."],
    ["Bij een lampje (LED) is de lange poot de anode (plus) en de korte de kathode (min).", "On a light (LED) the long leg is the anode (plus) and the short one the cathode (minus)."],
    ["Elke kleur heeft een eigen spanning nodig: rood ongeveer 2 volt, blauw en wit ongeveer 3 volt.", "Each colour needs its own voltage: red about 2 volts, blue and white about 3 volts."]
  ]
});
