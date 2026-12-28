import { les } from '../../les.ts';

export default les({
  slug: "verhaal-esp32-zuinig-met-stroom",
  titel: ["Zuinig met stroom", "Saving power"],
  doel: ["Ontdek waarom zenden over wifi veel stroom kost, en hoe een bordje op een batterij maanden meegaat door bijna altijd te slapen.", "Discover why sending over wifi uses a lot of power, and how a board on a battery lasts for months by sleeping almost all the time."],
  leer: ["Wifi zenden kost honderden keren meer stroom dan slapen. Een bordje dat even wakker wordt, meet, zendt en weer slaapt, gaat op een batterij maanden mee.", "Sending over wifi uses hundreds of times more power than sleeping. A board that wakes briefly, measures, sends and sleeps again lasts for months on a battery."],
  kaarten: [
    {
      kop: ["Zenden kost veel", "Sending costs a lot"],
      tekst: ["Een ESP32 die over wifi zendt, gebruikt ongeveer 150 milliampère: zoveel als een paar fel brandende lampjes samen. Een batterij van 2000 milliampère-uur is dan na zo’n 13 uur leeg. Een bordje dat altijd aan staat, kan dus beter aan een stekker. Wil je hem toch ergens zonder stopcontact neerzetten, in de tuin bijvoorbeeld, dan moet je iets slimmers bedenken dan een grotere batterij.", "An ESP32 that sends over wifi uses about 150 milliamperes: as much as a few brightly lit lights together. A battery of 2000 milliampere-hours is then empty after about 13 hours. So a board that is always on is better off on a plug. If you do want to put it somewhere without a socket, in the garden for example, you have to think of something smarter than a bigger battery."],
      bouwer: ["Een milliampère-uur (mAh) zegt hoeveel lading een batterij heeft. 2000 mAh betekent: 2000 milliampère een uur lang, of 100 milliampère twintig uur lang. Tijdens het zenden piekt de stroom soms tot 250 milliampère.", "A milliampere-hour (mAh) says how much charge a battery holds. 2000 mAh means: 2000 milliamperes for one hour, or 100 milliamperes for twenty hours. While sending, the current sometimes peaks at 250 milliamperes."],
      maker: ["Gebruiksduur ≈ capaciteit ÷ gemiddelde stroom. In de praktijk haal je 70 tot 80 procent van de opgegeven capaciteit, want de spanning zakt en de spanningsregelaar verbruikt zelf ook.", "Run time ≈ capacity ÷ average current. In practice you get 70 to 80 percent of the stated capacity, because the voltage drops and the voltage regulator uses some itself."]
    },
    {
      kop: ["Diep slapen", "Deep sleep"],
      tekst: ["In diepe slaap zet de ESP32 bijna alles uit: de processor, de radio en het geheugen. Alleen een klein klokje blijft lopen om hem op tijd te wekken. Dan gebruikt de chip zo’n 10 microampère, vijftienduizend keer minder dan tijdens het zenden. Het is als een wekker zetten en je bed in kruipen: je merkt niets, tot het tijd is. Bij het wakker worden begint het programma wel weer helemaal vooraan.", "In deep sleep the ESP32 switches off almost everything: the processor, the radio and the memory. Only a small clock keeps running to wake it in time. Then the chip uses about 10 microamperes, fifteen thousand times less than while sending. It is like setting an alarm and crawling into bed: you notice nothing until it is time. On waking up, though, the program does start again from the very beginning."],
      bouwer: ["Een microampère (µA) is een duizendste milliampère. Let op: een heel bordje met een USB-chip en een aan-lampje verbruikt in slaap vaak toch een paar milliampère. Voor een batterij kies je daarom een zuinig bordje.", "A microampere (µA) is a thousandth of a milliampere. Note: a whole board with a USB chip and a power light often still uses a few milliamperes while asleep. For a battery you therefore choose an economical board."],
      maker: ["Na diepe slaap start het programma opnieuw vanaf het begin; alleen een klein stukje geheugen bij het klokje (RTC-geheugen) onthoudt waarden. Wekken kan met een tijd, een pin of een aanraking.", "After deep sleep the program starts again from the beginning; only a small piece of memory next to the clock (RTC memory) keeps values. Waking can be done with a timer, a pin or a touch."]
    },
    {
      kop: ["Even wakker, lang slapen", "Briefly awake, long asleep"],
      tekst: ["Stel: een weerstation wordt elke 10 minuten 2 seconden wakker, meet en zendt met 150 milliampère, en slaapt de rest van de tijd. Gemiddeld gebruikt het dan maar een halve milliampère. Met 2000 milliampère-uur gaat het zo’n 4000 uur mee: meer dan vijf maanden. Wek je hem elk uur in plaats van elke 10 minuten, dan gaat het nog veel langer. Vraag je dus af hoe vers het getal echt moet zijn.", "Suppose a weather station wakes every 10 minutes for 2 seconds, measures and sends at 150 milliamperes, and sleeps the rest of the time. On average it then uses only half a milliampere. With 2000 milliampere-hours it lasts about 4000 hours: more than five months. Wake it every hour instead of every 10 minutes, and it lasts much longer still. So ask yourself how fresh the number really needs to be."],
      bouwer: ["Reken het gemiddelde zo uit: 2 van de 600 seconden is het wakker, dus 150 × 2 ÷ 600 = 0,5 milliampère. Het slapen telt bijna niet mee. Hoe korter wakker, hoe langer de batterij.", "Calculate the average like this: it is awake for 2 of the 600 seconds, so 150 × 2 ÷ 600 = 0.5 milliamperes. Sleeping hardly counts. The shorter awake, the longer the battery."],
      maker: ["Gemiddelde stroom = (I_wakker × t_wakker + I_slaap × t_slaap) ÷ periode = (150 × 2 + 0,01 × 598) ÷ 600 ≈ 0,51 mA. De meeste tijd gaat zitten in verbinding maken met de router; een vast adres en onthouden kanaal korten dat in.", "Average current = (I_awake × t_awake + I_sleep × t_sleep) ÷ period = (150 × 2 + 0.01 × 598) ÷ 600 ≈ 0.51 mA. Most of the time goes into connecting to the router; a fixed address and remembered channel shorten that."]
    },
    {
      kop: ["Alleen zenden als het nodig is", "Only send when needed"],
      tekst: ["Nog zuiniger: zend alleen als er iets veranderd is. Blijft de temperatuur gelijk, dan meet het bordje en slaapt meteen weer, zonder wifi aan te zetten. Zo bespaar je de duurste stap. Hetzelfde idee zit in je telefoon: apps die stilliggen, mogen niet steeds zenden. Stuur wel af en toe een teken van leven, ook als er niets verandert. Anders weet je niet of het rustig is of dat de batterij leeg is.", "Even more economical: only send when something changed. If the temperature stays the same, the board measures and goes back to sleep straight away, without switching wifi on. That way you save the most expensive step. Your phone has the same idea: apps that are idle are not allowed to keep sending. Do send a sign of life now and then, even if nothing changes. Otherwise you do not know whether all is calm or the battery is flat."],
      bouwer: ["Je kunt een paar metingen bewaren in het RTC-geheugen en ze samen in één bericht sturen. Eén keer verbinding maken kost minder dan tien keer.", "You can keep a few readings in the RTC memory and send them together in one message. Connecting once costs less than ten times."],
      maker: ["Zuinige radio’s zoals Bluetooth Low Energy of ESP-NOW (rechtstreeks tussen ESP32’s, zonder router) maken verbinding in milliseconden in plaats van seconden; daardoor kan het bordje veel korter wakker zijn.", "Economical radios such as Bluetooth Low Energy or ESP-NOW (directly between ESP32s, without a router) connect in milliseconds instead of seconds; that lets the board be awake for much shorter."]
    },
    {
      kop: ["Een voorbeeld: een sensor in de brievenbus", "An example: a sensor in the letterbox"],
      tekst: ["Je bouwt een sensor voor de brievenbus. Hij slaapt, en wordt alleen wakker als de klep opengaat, twee keer per dag. Elke keer zendt hij 3 seconden met 150 milliampère. Samen met het slapen is dat ongeveer een halve milliampère-uur per dag. Een batterij van 2000 milliampère-uur houdt dat meer dan tien jaar vol, als hij zelf niet eerder leegloopt.", "You build a sensor for the letterbox. It sleeps, and only wakes up when the flap opens, twice a day. Each time it transmits for 3 seconds at 150 milliamps. Together with the sleeping that is about half a milliamp-hour a day. A 2000 milliamp-hour battery can keep that up for more than ten years, if it does not run down by itself sooner."],
      bouwer: ["150 milliampère gedurende 3 seconden is 150 × 3 ÷ 3600 = 0,125 milliampère-uur. Twee keer per dag is 0,25. Slapen met 10 microampère kost 24 uur × 0,01 = 0,24 milliampère-uur. Bij zo’n zuinig ontwerp kost slapen dus evenveel als zenden.", "150 milliamps for 3 seconds is 150 × 3 ÷ 3600 = 0.125 milliamp-hours. Twice a day makes 0.25. Sleeping at 10 microamps costs 24 hours × 0.01 = 0.24 milliamp-hours. In such a frugal design, sleeping costs as much as transmitting."],
      maker: ["De ESP32 kan wakker worden van een pin, zoals een schakelaar aan de klep. In de praktijk bepalen ook de zelfontlading van de batterij en de stroom die de spanningsregelaar en de sensor in rust gebruiken hoe lang het duurt. Een regelaar die 50 microampère vraagt, kost vijf keer meer dan de slapende chip.", "The ESP32 can wake up from a pin, such as a switch on the flap. In practice the self-discharge of the battery and the current the voltage regulator and sensor use at rest also decide how long it lasts. A regulator that needs 50 microamps costs five times more than the sleeping chip."]
    }
  ],
  proef: {
    w: "pv-esp32-stroom",
    kop: ["Veel of weinig stroom?", "A lot or little power?"],
    tekst: ["Kies bij elke bezigheid van het bordje of die veel of weinig stroom kost.", "For each thing the board does, choose whether it uses a lot or little power."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Waarom gaat een bordje dat steeds over wifi zendt snel leeg?", "Why does a board that keeps sending over wifi run flat quickly?"],
      opts: [
        ["Zenden kost honderden keren meer stroom dan slapen", "Sending uses hundreds of times more power than sleeping"],
        ["De batterij wordt warm van de wifi en lekt dan leeg", "The battery gets hot from the wifi and then drains"],
        ["Wifi gebruikt de batterij als antenne om ver te zenden", "Wifi uses the battery as an antenna to send far"],
        ["De router zuigt via de wifi stroom uit het bordje", "The router draws power out of the board over the wifi"]
      ],
      a: 0,
      why: ["Zenden kost ongeveer 150 milliampère, diep slapen ongeveer 10 microampère.", "Sending uses about 150 milliamperes, deep sleep about 10 microamperes."]
    },
    {
      q: ["Een bordje is 1 van de 100 seconden wakker met 100 milliampère. Hoeveel gebruikt het gemiddeld, als je slapen niet meetelt?", "A board is awake 1 out of 100 seconds at 100 milliamperes. How much does it use on average, if you do not count sleeping?"],
      opts: [
        ["1 milliampère", "1 milliampere"],
        ["100 milliampère", "100 milliamperes"],
        ["50 milliampère", "50 milliamperes"],
        ["10 milliampère", "10 milliamperes"]
      ],
      a: 0,
      why: ["100 × 1 ÷ 100 = 1 milliampère. Kort wakker maakt het gemiddelde klein.", "100 × 1 ÷ 100 = 1 milliampere. Being awake briefly keeps the average small."]
    },
    {
      q: ["Hoe maak je een weerstation op batterij zuiniger?", "How do you make a battery weather station more economical?"],
      opts: [
        ["Alleen zenden als de meting echt verandert", "Only send when the measurement really changes"],
        ["Slapen tussen twee metingen", "Sleep between two measurements"],
        ["Vaker zenden, dan is het sneller klaar", "Send more often, so it is done sooner"],
        ["De wifi altijd aan laten", "Leave the wifi on all the time"]
      ],
      a: [0, 1],
      why: ["Zenden kost veel meer stroom dan slapen. Hoe minder vaak het bordje wakker is en zendt, hoe langer de batterij meegaat.", "Sending costs much more power than sleeping. The less often the board is awake and sending, the longer the battery lasts."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Wifi zenden kost honderden keren meer stroom dan slapen.", "Sending over Wi-Fi uses hundreds of times more current than sleeping."],
    ["In diepe slaap staat bijna alles uit; een klokje wekt het bordje op tijd.", "In deep sleep almost everything is off; a little clock wakes the board on time."],
    ["Even wakker, meten, zenden en weer slapen laat een batterij maanden meegaan.", "Briefly waking, measuring, sending and sleeping again makes a battery last for months."]
  ]
});
