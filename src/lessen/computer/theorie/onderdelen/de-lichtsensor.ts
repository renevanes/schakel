import { theorie } from '../../../theorie';

export default theorie({
  slug: "de-lichtsensor",
  titel: ["De lichtsensor", "The light sensor"],
  sub: ["Een stroomrem die licht voelt", "A brake that feels light"],
  icoon: "flow",
  les: "het-nachtlampje",
  kaarten: [
    {
      kop: ["Een stroomrem die licht voelt", "A brake that feels light"],
      tekst: ["Een lichtsensor (LDR) is een stroomrem die verandert met het licht. In het licht remt hij bijna niets. In het donker remt hij heel veel.", "A light sensor (LDR) is a brake that changes with the light. In the light it hardly brakes at all. In the dark it brakes a lot."]
    },
    {
      kop: ["Twee wegen", "Two ways"],
      tekst: ["Het stuurstroompje kan twee kanten op: naar het stroomdeurtje (transistor), of via de lichtsensor naar min. De meeste stroom kiest de makkelijkste weg.", "The control current can go two ways: to the valve (transistor), or through the light sensor to minus. Most of the current takes the easiest way."]
    },
    {
      kop: ["Donker: deurtje open", "Dark: valve open"],
      tekst: ["In het donker remt de lichtsensor zo hard dat het stroompje naar het deurtje gaat. Het deurtje gaat open en het lampje brandt. Een straatlantaarn werkt ook zo.", "In the dark the light sensor brakes so hard that the current goes to the valve. The valve opens and the light comes on. A street lamp works the same way."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Een voorbeeld met getallen", "An example with numbers"],
      tekst: ["In het licht remt de sensor bijvoorbeeld 1000 ohm, in het donker wel een miljoen ohm. Dat is duizend keer zoveel. Daarom kiest het stroompje in het donker de weg naar het deurtje.", "In the light the sensor brakes, for example, 1000 ohms, in the dark as much as a million ohms. That is a thousand times as much. That is why in the dark the small current takes the path to the valve."]
    },
    {
      kop: ["Waar je hem tegenkomt", "Where you find it"],
      tekst: ["Straatlantaarns en tuinlampjes gaan vanzelf aan als het donker wordt. Je telefoon meet het licht ook en maakt het scherm feller in de zon en zachter in het donker, zodat je het altijd goed kunt lezen.", "Street lights and garden lights switch on by themselves when it gets dark. Your phone measures the light too, and makes the screen brighter in the sun and dimmer in the dark, so you can always read it well."]
    }
  ],
  vragen: [
    {
      q: ["Wat doet een lichtsensor in het donker?", "What does a light sensor do in the dark?"],
      opts: [
        ["Hij remt de stroom heel veel", "It brakes the current a lot"],
        ["Hij geeft zelf licht", "It gives light itself"],
        ["Hij laat alles door", "It lets everything through"],
        ["Hij remt precies evenveel als in het licht", "It resists exactly as much as it does in the light"]
      ],
      a: 0,
      why: ["In het donker remt hij veel. In het licht bijna niets.", "In the dark it brakes a lot. In the light hardly at all."]
    },
    {
      q: ["Waarom gaat het lampje uit als het licht is?", "Why does the light go off when it is bright?"],
      opts: [
        ["Het stuurstroompje glipt via de sensor naar min", "The control current slips through the sensor to minus"],
        ["De batterij raakt leeg", "The battery runs out"],
        ["Het lampje wordt te warm", "The light gets too warm"],
        ["De sensor stuurt in het licht juist méér stroom naar de basis", "The sensor sends more current to the base in the light"]
      ],
      a: 0,
      why: ["In het licht is de sensor de makkelijkste weg. Dan krijgt het deurtje bijna niets.", "In the light the sensor is the easiest way. Then the valve gets almost nothing."]
    },
    {
      q: ["Waar zie je zo’n lichtschakeling in het echt?", "Where do you see a light circuit like this in real life?"],
      opts: [
        ["Een straatlantaarn die vanzelf aangaat", "A street lamp that switches on by itself"],
        ["Een deurbel", "A doorbell"],
        ["Een rekenmachine", "A calculator"],
        ["Een traplamp die je alleen met twee wandschakelaars bedient", "A stair light you control only with two wall switches"]
      ],
      a: 0,
      why: ["Een straatlantaarn gaat vanzelf aan als het donker wordt.", "A street lamp switches on by itself when it gets dark."]
    }
  ],
  kern: [
    ["Een lichtsensor (LDR) is een stroomrem die verandert met het licht.", "A light sensor (LDR) is a brake that changes with light."],
    ["In het licht remt hij weinig, in het donker heel veel.", "In light it brakes little, in the dark a great deal."],
    ["Stroom kiest de makkelijkste weg, dus in het donker gaat het stuurstroompje naar het stroomdeurtje.", "Current takes the easiest path, so in the dark the control current goes to the valve."]
  ]
});
