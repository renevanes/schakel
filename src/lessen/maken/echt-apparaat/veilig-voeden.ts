import { les } from '../../les.ts';

export default les({
  slug: "maak-veilig-voeden",
  titel: ["Veilig voeden", "Powering it safely"],
  doel: ["Ontdek hoe je een zelfgemaakt apparaat stroom geeft zonder dat er iets heet wordt of in brand vliegt.", "Discover how to power a home-made device without anything getting hot or catching fire."],
  leer: ["Blijf zelf van het stopcontact af: laat een goedgekeurde adapter daar veilige lage spanning van maken. Reken uit hoeveel stroom je nodig hebt en neem ruimte. Zet een zekering in de voeding, wees voorzichtig met lithiumaccu’s en blijf erbij de eerste keer dat je iets lang aan laat.", "Stay away from the mains yourself: let an approved adapter turn it into a safe low voltage. Work out how much current you need and leave some room. Put a fuse in the supply, be careful with lithium batteries and stay with it the first time you leave something on for long."],
  kaarten: [
    {
      kop: ["Blijf uit het stopcontact", "Stay out of the socket"],
      tekst: ["Op een stopcontact staat 230 volt, en dat kan dodelijk zijn. Daar maak je zelf niets op vast. Gelukkig hoeft dat ook niet: een gewone telefoonlader maakt er al 5 volt van, en dat voel je niet eens. Laat dat gevaarlijke stuk dus aan een gekochte adapter over. Daarin zitten onderdelen en afstanden die precies kloppen, en die zijn getest. Zo blijft alles wat jij aanraakt aan de veilige kant.", "A wall socket carries 230 volts, and that can be deadly. You do not connect anything of your own to it. Luckily you do not have to: an ordinary phone charger already turns it into 5 volts, and you cannot even feel that. So leave that dangerous part to an adapter you bought. It contains parts and distances that are exactly right, and that have been tested. That way everything you touch stays on the safe side."],
      bouwer: ["In een goede adapter zitten twee lagen isolatie tussen het stopcontact en jou. Je herkent dat aan het teken met twee vierkantjes in elkaar. Koop hem bij een gewone winkel: in heel goedkope namaakladers zit er tussen de 230 volt en jouw kant soms maar een halve millimeter.", "A good adapter has two layers of insulation between the socket and you. You recognise it by the sign with two squares inside each other. Buy it in an ordinary shop: in very cheap counterfeit chargers there is sometimes only half a millimetre between the 230 volts and your side."],
      maker: ["Spanningen onder 50 volt wisselspanning of 120 volt gelijkspanning gelden bij droge handen als veilig laag (SELV, als ze goed gescheiden zijn van het net). Lage spanning is niet hetzelfde als ongevaarlijk: 12 volt met 20 ampère is 240 watt, genoeg om een draad te laten gloeien.", "Voltages below 50 volts AC or 120 volts DC count as safely low with dry hands (SELV, if they are properly separated from the mains). Low voltage is not the same as harmless: 12 volts at 20 amps is 240 watts, enough to make a wire glow."]
    },
    {
      kop: ["Hoeveel stroom heb je nodig?", "How much current do you need?"],
      tekst: ["Op een adapter staan twee getallen. Volt moet precies kloppen. Ampère is wat hij hoogstens kan geven, dus meer mag altijd: je apparaat pakt zelf wat het nodig heeft. Neemt je apparaat meer dan de adapter kan, dan valt het uit of wordt de adapter heet. Tel van alle onderdelen op wat ze vragen en neem er de helft bij. Reken met het moment dat alles tegelijk aanstaat, want dan is het het zwaarst.", "There are two numbers on an adapter. The volts must match exactly. Amps are what it can give at most, so more is always fine: your device takes what it needs itself. If your device takes more than the adapter can give, it cuts out or the adapter gets hot. Add up what all the parts ask for and add half. Calculate with the moment when everything is on at once, because that is when it is heaviest."],
      bouwer: ["Tel op wat elk onderdeel vraagt, op zijn drukst. Een wifi-bordje, een rijtje lampjes, een motortje dat start. Neem daarna de helft extra. Let ook op de stekker: bij ronde stekkertjes zit de plus meestal binnenin, maar niet altijd. Het tekentje op de adapter vertelt het.", "Add up what each part asks for at its busiest. A wifi board, a row of lights, a motor starting up. Then take half as much extra. Mind the plug too: with round plugs the plus is usually inside, but not always. The little sign on the adapter tells you."],
      maker: ["Voorbeeld: een ESP32 met pieken van 500 milliampère, 30 lampjes van 20 milliampère en een servo van 700 is samen 0,5 + 0,6 + 0,7 = 1,8 ampère. Met de helft extra kom je op 2,7, dus neem 5 volt en 3 ampère. Vang de pieken op met een condensator van een paar honderd microfarad.", "Example: an ESP32 with peaks of 500 milliamps, 30 lights of 20 milliamps and a servo of 700 is together 0.5 + 0.6 + 0.7 = 1.8 amps. With half extra you get 2.7, so take 5 volts and 3 amps. Absorb the peaks with a capacitor of a few hundred microfarads."]
    },
    {
      kop: ["Een zekering als bewaker", "A fuse as a guard"],
      tekst: ["Raakt de plus direct de min, dan loopt er ineens heel veel stroom. Draadjes worden gloeiend heet. Een zekering is een expres zwak stukje: hij onderbreekt de stroom voordat de rest te warm wordt. Zet hem vooraan, vlak na de stekker of de accu. Kies hem iets hoger dan wat je apparaat gewoon gebruikt. Te laag en hij gaat steeds zonder reden, te hoog en hij doet niets als het echt nodig is.", "If the plus touches the minus directly, a huge current suddenly flows. Wires get glowing hot. A fuse is a deliberately weak piece: it interrupts the current before the rest gets too warm. Put it at the front, right after the plug or the battery. Choose it a little higher than what your device normally uses. Too low and it keeps going for no reason, too high and it does nothing when it is really needed."],
      bouwer: ["Kies een zekering die net boven je gewone gebruik zit, en onder wat je dunste draad aankan. Er zijn ook zekeringen die zichzelf herstellen: die worden bij te veel stroom warm en laten bijna niets meer door. Na afkoelen doen ze het weer.", "Choose a fuse just above your normal use, and below what your thinnest wire can handle. There are also fuses that reset themselves: they get warm with too much current and then let almost nothing through. After cooling they work again."],
      maker: ["Zo’n herstelbare zekering (PTC) reageert traag, soms pas na seconden. Een elektronische zekering of labvoeding met stroomgrens is veel sneller. Bij P = I² × R telt de stroom kwadratisch: van 1 naar 10 ampère geeft in dezelfde draad 100 keer zoveel warmte.", "Such a resettable fuse (PTC) reacts slowly, sometimes only after seconds. An electronic fuse or a lab supply with a current limit is much faster. With P = I² × R the current counts squared: from 1 to 10 amps gives 100 times as much heat in the same wire."]
    },
    {
      kop: ["Accu’s zijn sterker dan ze lijken", "Batteries are stronger than they look"],
      tekst: ["Een lithiumaccu is klein, maar er zit veel energie in. Prik je erin of maak je kortsluiting, dan kan hij fel branden. Neem er dus een met bescherming erin, en laad hem met een lader die ervoor gemaakt is. Is hij bol, gedeukt of nat geweest? Dan naar het inleverpunt. Laad hem ook niet als je slaapt of weg bent. Dat klinkt streng, maar een accubrand gaat snel en is lastig te blussen.", "A lithium battery is small, but it holds a lot of energy. If you puncture it or short it, it can burn fiercely. So take one with protection inside, and charge it with a charger made for it. Is it swollen, dented or has it been wet? Then to the collection point. Do not charge it while you sleep or are out either. That sounds strict, but a battery fire is quick and hard to put out."],
      bouwer: ["Laad als je thuis en wakker bent, op een plek die niet kan branden, zoals tegels. Dek hem niet af en haal hem eraf als hij vol is. Soldeer nooit op een accu zelf: de hitte beschadigt hem van binnen. Koop er een met draadjes of een houder. Voor een eerste project zijn gewone AA-batterijen veel vergevingsgezinder.", "Charge when you are home and awake, in a place that cannot burn, such as tiles. Do not cover it and unplug it when it is full. Never solder on a battery itself: the heat damages it inside. Buy one with wires or a holder. For a first project ordinary AA batteries are much more forgiving."],
      maker: ["Een lithiumcel hoort tussen 3,0 en 4,2 volt te blijven. Laden gaat eerst met vaste stroom, dan met vaste spanning van 4,2 volt, met hooguit 0,05 volt afwijking. Een cel van 3,7 volt en 2,5 ampère-uur bevat 9,25 wattuur, zo’n 33 kilojoule. Laad nooit onder 0 graden: dan zet zich metallisch lithium af.", "A lithium cell should stay between 3.0 and 4.2 volts. Charging goes first with constant current, then with constant voltage of 4.2 volts, with at most 0.05 volts deviation. A cell of 3.7 volts and 2.5 amp-hours holds 9.25 watt-hours, about 33 kilojoules. Never charge below 0 degrees: metallic lithium then forms."]
    },
    {
      kop: ["De eerste keer aan", "Switching on the first time"],
      tekst: ["Klaar om hem aan te zetten? Kijk eerst nog één keer: zit plus aan plus, zit er niets los, liggen er geen stukjes draad? Zet hem aan en let op. Wordt er iets heet, ruik je iets of doet hij raar, trek dan meteen de stekker eruit. Daarna pas nadenken. Laat hem het eerste uur niet alleen, en voel af en toe met de rug van je hand of iets warmer wordt dan je verwacht.", "Ready to switch it on? Look one more time first: is plus on plus, is nothing loose, are there no bits of wire? Switch it on and pay attention. If something gets hot, you smell something or it acts strange, unplug it right away. Only then think. Do not leave it alone for the first hour, and now and then feel with the back of your hand whether something gets warmer than you expect."],
      bouwer: ["Meet eerst zonder stroom of plus en min niet verbonden zijn. Laat het apparaat dan een middag draaien terwijl jij in de buurt bent, en voel af en toe voorzichtig aan het kastje. Pas als dat goed gaat, laat je het langer alleen. Aan een muur of bed hangt alleen iets dat je echt vertrouwt.", "First measure without power that plus and minus are not connected. Then let the device run for an afternoon while you are nearby, and carefully feel the case now and then. Only if that goes well do you leave it alone for longer. On a wall or bed you only hang something you really trust."],
      maker: ["Met een labvoeding zet je de stroomgrens eerst laag, zeg 100 milliampère, en kijk je of de spanning blijft staan. Zakt die in, dan is er kortsluiting. Bedenk daarna de ergste fout: wat als de motor vastloopt, of de software hangt met de verwarming aan? Daar hoort een beveiliging bij die zonder software werkt.", "With a lab supply you first set the current limit low, say 100 milliamps, and see whether the voltage holds. If it collapses, there is a short circuit. Then think of the worst fault: what if the motor jams, or the software hangs with the heater on? That needs a protection that works without software."]
    }
  ],
  proef: {
    w: "maak-veilig-voeden-p",
    kop: ["Proefje: veilig of niet?", "Try it: safe or not?"],
    tekst: ["Je krijgt zes plannen om een apparaat stroom te geven. Welke zijn veilig?", "You get six plans to power a device. Which are safe?"],
    opdracht: ["Kies of het plan veilig is of niet.", "Choose whether the plan is safe or not."]
  },
  vragen: [
    {
      q: ["Je apparaat vraagt 5 volt en 1 ampère. Welke adapter is goed?", "Your device needs 5 volts and 1 amp. Which adapter is right?"],
      opts: [
        ["5 volt, 3 ampère", "5 volts, 3 amps"],
        ["12 volt, 1 ampère", "12 volts, 1 amp"],
        ["5 volt, 0,5 ampère", "5 volts, 0.5 amps"],
        ["9 volt, 3 ampère", "9 volts, 3 amps"]
      ],
      a: 0,
      why: ["De volt moet kloppen. De 3 ampère is wat hij kan geven; je apparaat neemt er zelf 1.", "The volts must match. The 3 amps are what it can give; your device takes 1 itself."]
    },
    {
      q: ["Waar hoort een zekering?", "Where does a fuse belong?"],
      opts: [
        ["Vlak na de accu of de stekker", "Right after the battery or plug"],
        ["Achter het laatste lampje", "Behind the last light"],
        ["Los in het kastje erbij", "Loose in the case"],
        ["Alleen in de afstandsbediening", "Only in the remote control, if it has one"]
      ],
      a: 0,
      why: ["Dan beschermt hij alles wat erna komt, ook de draden.", "Then it protects everything that comes after it, including the wires."]
    },
    {
      q: ["Er komt een vreemde lucht uit je apparaat. Wat doe je eerst?", "A strange smell comes from your device. What do you do first?"],
      opts: [
        ["De stekker eruit trekken", "Unplug it"],
        ["De kast openmaken en voelen", "Open the case and feel"],
        ["Kijken of het vanzelf overgaat", "See whether it passes by itself"],
        ["De helderheid lager zetten", "Lower the brightness"]
      ],
      a: 0,
      why: ["Eerst de stroom eraf, dan pas zoeken waar het vandaan kwam.", "First remove the power, only then look for where it came from."]
    },
    {
      q: ["Wat zijn twee goede regels voor een lithiumaccu?", "What are two good rules for a lithium battery?"],
      opts: [
        ["Laden met een lader die erbij hoort", "Charge with a charger that belongs to it"],
        ["Een bolle accu inleveren", "Hand in a swollen battery"],
        ["Draden rechtstreeks op de accu solderen", "Solder wires directly onto the battery"],
        ["Laden onder je kussen", "Charge it under your pillow"]
      ],
      a: [0, 1],
      why: ["Hitte en verkeerd laden zijn de grootste gevaren.", "Heat and wrong charging are the biggest dangers."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Laat het stopcontact aan een goedgekeurde adapter over.", "Leave the mains to an approved adapter."],
    ["Volt moet precies kloppen, ampère mag meer zijn.", "Volts must match exactly, amps may be more."],
    ["Zet er een zekering in en blijf erbij de eerste keer.", "Put in a fuse and stay with it the first time."]
  ]
});
