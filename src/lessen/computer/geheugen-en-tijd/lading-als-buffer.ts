import { les } from '../../les';

export default les({
  slug: "vak-lading-als-buffer",
  titel: ["Een buffer tegen stroomdipjes", "A buffer against power dips"],
  doel: ["Ontdek hoe een klein emmertje een korte onderbreking overbrugt.", "Discover how a small bucket bridges a brief interruption."],
  leer: ["Een emmertje (condensator) geeft tijdens een korte onderbreking een beetje lading terug aan de schakeling.", "A bucket (capacitor) briefly supplies charge to the circuit during an interruption."],
  kaarten: [
    {
      kop: ["Even op eigen voorraad", "Running on reserves"],
      tekst: ["Stel dat de voeding heel even niets levert. Een geladen condensator naast de chip kan dan nog even stroom geven. Zo merkt de chip niets van een korte hapering, net zoals een emmertje water nog even doorloopt als je de kraan dichtdraait.", "Suppose the supply briefly stops delivering power. A charged capacitor next to the chip can supply current for a short while. That way the chip notices nothing of a short hiccup, just as a bucket of water keeps running for a moment when you turn off the tap."],
      bouwer: ["Een condensator staat parallel aan de voeding van de schakeling. Zodra de spanning zakt, kan hij een deel van de stroom leveren.", "A capacitor sits in parallel with the circuit supply. When voltage drops, it can supply part of the current."],
      maker: ["De proef modelleert een onderbreking waarbij de bron geen stroom trekt. Een bron met kortsluiting zou de condensator ook ontladen, dus dat is een ander probleem.", "The experiment models an interruption where the source draws no current. A supply with a short circuit would drain the capacitor too, which is a different problem."]
    },
    {
      kop: ["Een groter emmertje", "A bigger bucket"],
      tekst: ["Een groter emmertje zakt bij dezelfde stroom minder snel in spanning. Maar op een gegeven moment is ook dat emmertje te ver leeg. Het werk is dus kiezen: groot genoeg voor de langste dip die je verwacht, maar niet groter dan nodig.", "A larger bucket loses voltage more slowly at the same current. But it too eventually drops below the useful voltage. So the job is choosing: big enough for the longest dip you expect, but no bigger than needed."],
      bouwer: ["Capaciteit meet je in farad. Eén microfarad (µF) is een miljoenste farad. Verdubbel de capaciteit en de spanningsval wordt half zo groot in dit model.", "Capacitance is measured in farads. One microfarad (µF) is one millionth of a farad. Double the capacitance and the voltage drop halves in this model."],
      maker: ["Spanningsval = stroom × tijd / capaciteit. Met 20 mA tijdens 10 milliseconden en 400 µF is dat 0,5 V.", "Voltage drop = current × time / capacitance. At 20 mA for 10 milliseconds and 400 µF, that is 0.5 V."]
    },
    {
      kop: ["De grens van het model", "The limit of the model"],
      tekst: ["Een buffer is geen batterij voor de hele avond. Gebruik hem tegen korte dipjes, niet tegen een lege batterij. Voor uren stroom zonder net heb je een accu nodig. Een emmertje vangt alleen een paar duizendste seconde op.", "A buffer is not a battery for the whole evening. Use it against brief dips, not an empty battery. For hours of power without the mains you need a battery. A bucket only covers a few thousandths of a second."],
      bouwer: ["Voor snelle dipjes telt ook waar het onderdeel zit: lange draden tussen chip en condensator maken het moeilijker om snel stroom te leveren.", "For fast dips, placement matters too: long wires between chip and capacitor make it harder to supply current quickly."],
      maker: ["Echte condensatoren hebben serieweerstand en draadjes hebben zelfinductie. Daarom zit een kleine keramische condensator vaak vlak bij de voedingspootjes van een chip.", "Real capacitors have series resistance and leads have inductance. That is why a small ceramic capacitor often sits right by a chip’s supply pins."]
    },
    {
      kop: ["Dubbel zo lang wachten", "Wait twice as long"],
      tekst: ["De buffer van 400 µF haalt net 4,5 V bij een dipje van 10 milliseconden. Voorspel of dat ook bij 20 milliseconden lukt. Twee keer zo lang leveren betekent twee keer zoveel lading eruit, dus de spanning zakt ook twee keer zo ver.", "The 400 µF buffer just achieves 4.5 V in a 10 millisecond dip. Predict whether it can do the same for 20 milliseconds. Delivering for twice as long means taking out twice as much charge, so the voltage also drops twice as far."],
      bouwer: ["Bij dezelfde stroom verlaat in het dubbele van de tijd dubbel zoveel lading het emmertje. Daardoor valt nu 1 V weg en blijft 4 V over.", "With the same current over twice the time, twice the charge leaves the bucket. The drop is now 1 V, leaving 4 V."],
      maker: ["Bij dezelfde stroom is voor 20 milliseconden en maximaal 0,5 V minder minstens 800 µF nodig in dit model.", "With constant current, 20 milliseconds and a maximum drop of 0.5 V need at least 800 µF in this model."]
    },
    {
      kop: ["Hoe groot moet het emmertje zijn?", "How big must the bucket be?"],
      tekst: ["Een chip vraagt 50 milliampère en de voeding valt 2 milliseconden weg. De spanning mag van 5 naar 4,5 volt zakken. Reken uit hoe groot het emmertje dan minstens moet zijn.", "A chip draws 50 milliamps and the supply drops out for 2 milliseconds. The voltage may sag from 5 to 4.5 volts. Work out how big the bucket must be at least."],
      bouwer: ["Draai de regel om: capaciteit = stroom × tijd ÷ toegestane val. Dat is 0,05 × 0,002 ÷ 0,5 = 0,0002 farad, dus 200 µF. Je kiest de eerstvolgende gewone waarde: 220 µF.", "Turn the rule around: capacitance = current × time ÷ allowed drop. That is 0.05 × 0.002 ÷ 0.5 = 0.0002 farads, so 200 µF. You pick the next common value: 220 µF."],
      maker: ["Een emmertje van 220 µF mag uit de fabriek tot 20 procent kleiner zijn: 176 µF. Dan zakt de spanning 0,0001 ÷ 0,000176 ≈ 0,57 V en kom je onder de grens. Kies daarom met marge, zoals 330 µF.", "A 220 µF bucket may come out of the factory up to 20 percent smaller: 176 µF. Then the voltage drops 0.0001 ÷ 0.000176 ≈ 0.57 V and you fall below the limit. So choose with a margin, such as 330 µF."]
    }
  ],
  proef: {
    w: "condensatorPiek",
    kop: ["Overbrug een kort dipje", "Ride through a short dip"],
    tekst: ["Je start op 5 V. Tijdens 10 milliseconden levert alleen het emmertje de gevraagde 20 mA. Kies de kleinste stand die 4,5 V overlaat.", "Start at 5 V. For 10 milliseconds, only the bucket supplies the requested 20 mA. Pick the smallest option that leaves 4.5 V."],
    opdracht: ["Houd ten minste 4,5 V over.", "Keep at least 4.5 V."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er met de spanningsval als de onderbreking twee keer zo lang duurt bij gelijke stroom?", "What happens to the voltage drop if the interruption lasts twice as long at the same current?"],
      opts: [
        ["De spanningsval wordt twee keer zo groot", "The voltage drop doubles"],
        ["De spanningsval wordt half zo groot", "The voltage drop is halved"],
        ["De spanning stijgt in plaats van te zakken", "The voltage rises instead of falling"],
        ["De spanningsval blijft precies gelijk", "The voltage drop stays exactly the same"]
      ],
      a: 0,
      why: ["De schakeling haalt twee keer zoveel lading uit hetzelfde emmertje.", "The circuit draws twice as much charge from the same bucket."]
    },
    {
      q: ["Wat doet een geladen condensator bij een kort dipje?", "What does a charged capacitor do during a brief dip?"],
      opts: [
        ["Hij levert tijdelijk lading", "It supplies charge for a while"],
        ["Hij maakt zonder voeding nieuwe energie", "It makes new energy without a supply"],
        ["Hij houdt iedere spanning altijd exact gelijk", "It keeps every voltage perfectly constant"],
        ["Hij blokkeert de draad naar de chip", "It blocks the wire to the chip"]
      ],
      a: 0,
      why: ["Hij gebruikt eerder opgeslagen lading.", "It uses previously stored charge."]
    },
    {
      q: ["Welke waarde overbrugt onder dezelfde omstandigheden het langste dipje?", "Which value bridges the longest dip under otherwise identical conditions?"],
      opts: [
        ["400 µF", "400 µF"],
        ["200 µF", "200 µF"],
        ["100 µF", "100 µF"],
        ["50 µF", "50 µF"]
      ],
      a: 0,
      why: ["Bij gelijke beginspanning en stroom kost het langer om een grotere condensator tot dezelfde ondergrens te ontladen.", "At the same starting voltage and current, a bigger capacitor takes longer to discharge to the same limit."]
    }
  ],
  kern: [
    ["Een condensator kan bij een kort dipje stroom leveren uit opgeslagen lading.", "A capacitor can supply current from stored charge during a brief dip."],
    ["Een grotere condensator zakt minder snel in spanning bij dezelfde stroom.", "A larger capacitor drops in voltage more slowly at the same current."],
    ["Na een te lange onderbreking is ook een buffer te ver leeg.", "After too long an interruption even a buffer is too depleted."]
  ],
  gebouwd: {
    slug: "het-lekkende-emmertje",
    wat: ["Bij het lekkende emmertje liep een condensator langzaam leeg. Nu gebruik je die lading om een kort dipje in de voeding te overbruggen.", "With the leaking bucket a capacitor slowly emptied. Now you use that charge to ride through a brief dip in the supply."]
  }
});
