import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "het-emmertje",
  titel: ["Het emmertje en de tik", "The bucket and the tick"],
  sub: ["Tijd maken met stroom", "Making time with current"],
  icoon: "bucket",
  les: "de-tikker",
  kaarten: [
    {
      kop: ["Een emmertje voor stroom", "A bucket for current"],
      tekst: ["Een emmertje (condensator) loopt vol met stroom en kan weer leeglopen. Een grotere stroomrem laat hem langzamer vollopen. Net als een echte emmer onder een kraan: met de kraan bijna dicht duurt het lang. En een grotere emmer heeft ook meer tijd nodig. Met die twee dingen, de rem en de maat van het emmertje, kun je dus tijd maken.", "A bucket (capacitor) fills up with current and can drain again. A bigger brake makes it fill more slowly. Just like a real bucket under a tap: with the tap almost closed it takes long. And a larger bucket needs more time as well. So with those two things, the brake and the size of the bucket, you can make time."],
      proef: { t: "bucket" },
      opdracht: ["Maak het vollopen twee keer zo langzaam.", "Make the filling twice as slow."]
    },
    {
      kop: ["Vol, leeg, vol", "Full, empty, full"],
      tekst: ["Een blokje kijkt hoe vol het emmertje is. Is het vol, dan gaat het lampje uit en loopt het emmertje leeg. Is het leeg, dan gaat het lampje aan en vult het zich weer. Zo ontstaat een tik. Een schommel gaat ook vanzelf heen en weer, zolang iemand op het goede moment duwt. Hier zorgt het blokje voor dat duwtje.", "A block watches how full the bucket is. When it is full, the light goes off and the bucket drains. When it is empty, the light goes on and it fills again. That makes a tick. A swing also goes back and forth by itself, as long as someone pushes at the right moment. Here the block takes care of that push."],
      proef: { t: "tick" }
    },
    {
      kop: ["De maat van de computer", "The beat of the computer"],
      tekst: ["Bij elke tik doet een computer één stap. Je laptop tikt miljarden keren per seconde. Dat getal heet de kloksnelheid. Eén gigahertz is een miljard tikken per seconde. Zonder tik zouden alle delen door elkaar heen werken, zoals een orkest zonder dirigent. Iedereen speelt dan wel, maar niemand op hetzelfde moment.", "At every tick a computer does one step. Your laptop ticks billions of times per second. That number is the clock speed. One gigahertz is a billion ticks per second. Without a tick all the parts would work at random, like an orchestra without a conductor. Everyone does play then, but nobody at the same moment."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Hoe snel tikt hij?", "How fast does it tick?"],
      tekst: ["Een grotere stroomrem of een groter emmertje maakt elke tik langzamer. Twee keer zoveel remmen geeft ongeveer twee keer zo lang wachten. Zo kies je zelf hoe snel de tikker gaat. Voor een knipperlicht wil je ongeveer één tik per seconde, voor een pieptoon honderden. Het is steeds dezelfde schakeling met andere onderdelen.", "A bigger brake or a bigger bucket makes every tick slower. Twice as much braking gives about twice as long a wait. That way you choose how fast the ticker goes. For a flashing light you want about one tick per second, for a beep hundreds. It is always the same circuit with different parts."]
    },
    {
      kop: ["Reken mee: een miljard tikken", "Work it out: a billion ticks"],
      tekst: ["Een laptop van 3 gigahertz tikt drie miljard keer per seconde. Eén tik duurt dan een derde van een miljardste seconde. In die tijd komt licht maar tien centimeter ver. Daarom moet een processor zo klein zijn: anders komt een signaal niet op tijd aan de overkant voor de volgende tik.", "A 3 gigahertz laptop ticks three billion times per second. One tick then lasts a third of a billionth of a second. In that time light only travels ten centimetres. That is why a processor has to be so small: otherwise a signal does not reach the other side in time for the next tick."]
    }
  ],
  vragen: [
    {
      q: ["Je kiest een grotere stroomrem. Wat gebeurt er met het tikken?", "You choose a bigger brake. What happens to the ticking?"],
      opts: [
        ["Het gaat langzamer", "It gets slower"],
        ["Het gaat sneller", "It gets faster"],
        ["Er verandert niets", "Nothing changes"],
        ["Hij tikt even snel, maar het lampje brandt minder fel", "It ticks at the same speed, but the light is dimmer"]
      ],
      a: 0,
      why: ["Minder stroom per seconde: het emmertje is later vol.", "Less current per second: the bucket is full later."]
    },
    {
      q: ["Waar gebruikt een computer de tik voor?", "What does a computer use the tick for?"],
      opts: [
        ["Om stap voor stap te werken", "To work step by step"],
        ["Om het scherm te verlichten", "To light the screen"],
        ["Om stroom te sparen", "To save power"],
        ["Om aan elk geheugenadres een eigen getal te geven", "To give each memory address its own number"]
      ],
      a: 0,
      why: ["Elke tik is één stap in het programma.", "Every tick is one step in the program."]
    },
    {
      q: ["Wat doet een emmertje (condensator)?", "What does a bucket (capacitor) do?"],
      opts: [
        ["Stroom even opslaan en weer afgeven", "Store current for a moment and give it back"],
        ["Stroom omkeren", "Flip current"],
        ["Licht maken", "Make light"],
        ["De voeding vervangen als de batterij leeg is", "Replace the power supply when the battery runs flat"]
      ],
      a: 0,
      why: ["Vollopen en leeglopen kost tijd. Daarmee maak je een tik.", "Filling and draining takes time. That is how you make a tick."]
    }
  ],
  kern: [
    ["Een emmertje (condensator) loopt vol met stroom en weer leeg.", "A bucket (capacitor) fills with current and empties again."],
    ["Een grotere stroomrem of een groter emmertje maakt elke tik langzamer.", "A bigger brake or a bigger bucket makes each tick slower."],
    ["Bij elke tik doet een computer één stap; een laptop tikt miljarden keren per seconde.", "At each tick a computer does one step; a laptop ticks billions of times a second."]
  ]
});
