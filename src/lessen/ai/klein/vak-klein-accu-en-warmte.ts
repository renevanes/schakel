import { les } from '../../les';

export default les({
  slug: "ai-vak-klein-accu-en-warmte",
  titel: ["Accu en warmte", "Battery and heat"],
  doel: ["Ontdek wat AI op je telefoon kost aan accu, en waarom een warme telefoon trager rekent.", "Discover what AI on your phone costs in battery, and why a warm phone computes more slowly."],
  leer: ["Elk woordstukje kost stroom, vooral voor het lezen van gewichten. Een telefoon heeft geen ventilator, dus bij hitte rekent hij trager. Snel klaar zijn is vaak zuiniger, zware klussen wachten op de lader, en een piepklein model dat altijd aan staat, maakt pas een groot model wakker als het nodig is.", "Every token costs power, mainly for reading weights. A phone has no fan, so when hot it computes more slowly. Finishing fast is often more frugal, heavy jobs wait for the charger, and a tiny model that is always on only wakes a large model when needed."],
  kaarten: [
    {
      kop: ["Elk woord kost stroom", "Every word costs power"],
      tekst: ["Een model op je telefoon gebruikt stroom uit je accu. Een paar korte taken merk je niet, maar een lang gesprek met een taalmodel kan je accu merkbaar leegtrekken. Ook dat is een reden waarom telefoonmodellen klein zijn. Je scherm en het zoeken naar bereik kosten ook stroom, maar die lopen rustig door. Rekenen gaat in pieken: even heel veel, en dan weer niets. Hoe minder gewichten er langs moeten, hoe korter zo’n piek.", "A model on your phone uses power from your battery. A few short tasks you do not notice, but a long conversation with a language model can noticeably drain your battery. That too is a reason why phone models are small. Your screen and the search for a signal use power too, but those run on steadily. Calculating comes in peaks: a great deal for a moment, and then nothing. The fewer weights have to be fetched, the shorter such a peak."],
      bouwer: ["De meeste stroom gaat naar het lezen van gewichten uit het geheugen. Een kleiner model leest per woordstukje minder en is dus zuiniger.", "Most power goes to reading weights from memory. A smaller model reads less per token and is therefore more frugal."],
      maker: ["De energie per token is ongeveer het aantal gelezen bytes keer de energie per byte, plus het rekenwerk. Een accu van 15 wattuur bevat 54.000 joule. Daarom is elke halvering van de modelgrootte ook bijna een halvering van het verbruik per woord.", "The energy per token is roughly the number of bytes read times the energy per byte, plus the computation. A battery of 15 watt-hours holds 54,000 joules. That is why every halving of the model size is also almost a halving of the use per word."]
    },
    {
      kop: ["Warm en dan trager", "Warm and then slower"],
      tekst: ["Rekenen maakt warmte, en een telefoon heeft geen ventilator. Wordt de chip te warm, dan gaat hij vanzelf langzamer rekenen om af te koelen. Een model dat eerst vlot schrijft, kan na een minuut merkbaar trager worden. Je merkt dat het eerst op een warme dag of met een dikke hoes eromheen. Een laptop met een ventilator houdt hetzelfde tempo veel langer vol, en een kast in een rekencentrum dag en nacht.", "Computing makes heat, and a phone has no fan. If the chip gets too warm, it automatically computes more slowly to cool down. A model that first writes smoothly can become noticeably slower after a minute. You notice it first on a hot day or with a thick case around it. A laptop with a fan keeps up the same pace much longer, and a cabinet in a data centre does so day and night."],
      bouwer: ["Dat heet terugschakelen bij hitte. Daarom meten makers niet alleen de snelheid in de eerste seconde, maar ook na een paar minuten doorlopend gebruik.", "That is called throttling when hot. That is why makers measure not only the speed in the first second, but also after a few minutes of continuous use."],
      maker: ["Het vermogen dat een telefoonchip langdurig mag gebruiken, ligt rond een paar watt; korte pieken mogen hoger. Een NPU haalt binnen dat budget veel meer werk dan de processor of de grafische kern.", "The power a phone chip may use for a long time is around a few watts; short peaks may be higher. An NPU gets much more work done within that budget than the processor or the graphics core."]
    },
    {
      kop: ["Snel klaar is zuinig", "Finishing fast is frugal"],
      tekst: ["Het klinkt vreemd, maar een taak snel afmaken is vaak zuiniger dan rustig aan doen. Zolang de chip werkt, staat er veel aan. Is hij klaar, dan kan alles weer in slaapstand. Daarom zijn snelle rekenblokken goed voor je accu. Je kunt ook beter één keer met een volle oven bakken dan drie keer met een halfvolle: het warm houden kost het meest. Een trage chip die een minuut wakker blijft, verliest het zo van een snelle die in tien tellen klaar is.", "It sounds strange, but finishing a task fast is often more frugal than taking it easy. As long as the chip works, a lot is switched on. When it is done, everything can go back to sleep. That is why fast computing blocks are good for your battery. It is also better to bake once with a full oven than three times with a half-full one: keeping it warm costs the most. So a slow chip that stays awake for a minute loses to a fast one that is done in ten seconds."],
      bouwer: ["Makers noemen dit snel klaar en dan slapen. Het geldt ook voor de lengte van antwoorden: een kort antwoord kost minder stroom dan een lang.", "Makers call this finish fast and then sleep. It also applies to the length of answers: a short answer costs less power than a long one."],
      maker: ["Een deel van het verbruik loopt door zolang de chip aan is; hoe korter de actieve tijd, hoe minder daarvan. Dat werkt tot het punt waar een hogere kloksnelheid onevenredig veel meer stroom vraagt.", "Part of the use continues as long as the chip is on; the shorter the active time, the less of that. That works up to the point where a higher clock speed demands disproportionately more power."]
    },
    {
      kop: ["Wachten op de lader", "Waiting for the charger"],
      tekst: ["Zware AI-taken, zoals al je foto’s doorzoeken op gezichten of een groot model bijwerken, doet je telefoon het liefst ’s nachts, als hij aan de lader ligt. Overdag merk je er dan niets van, en je accu blijft vol. Vandaar dat zoeken in je foto’s op een nieuwe telefoon de eerste dagen nog niet alles vindt. Laat hem een paar nachten aan de lader liggen, en ineens werkt het.", "Heavy AI tasks, like searching all your photos for faces or updating a large model, your phone prefers to do at night, when it is on the charger. During the day you then notice nothing, and your battery stays full. That is why searching your photos on a new phone does not find everything in the first few days. Leave it charging for a few nights, and suddenly it works."],
      bouwer: ["Het besturingssysteem plant zulke taken als de telefoon laadt en wifi heeft. Een app kan om zo’n moment vragen, maar het systeem beslist wanneer.", "The operating system schedules such tasks when the phone is charging and has wifi. An app can ask for such a moment, but the system decides when."],
      maker: ["Achtergrondtaken krijgen voorwaarden mee, zoals laden, wifi en niet in gebruik, en een tijdslimiet. Foto’s en tekst doorzoekbaar maken gebeurt zo in kleine stukken, verspreid over meerdere nachten.", "Background tasks get conditions, like charging, wifi and not in use, and a time limit. Making photos and text searchable happens this way in small pieces, spread over several nights."]
    },
    {
      kop: ["Klein waar het kan", "Small where possible"],
      tekst: ["Niet elke taak heeft hetzelfde model nodig. Een woord herkennen kan een piepklein model, dat altijd aan mag staan. Pas als het woord gehoord is, wordt een groter model wakker gemaakt. Zo blijft het meeste rekenwerk zuinig. Het is als een portier die alleen kijkt wie er belt, en pas dan iemand van boven roept. Die ene portier mag de hele nacht wakker blijven, want veel kost het niet.", "Not every task needs the same model. Recognising a word can be done by a tiny model, which may always be on. Only when the word has been heard is a larger model woken up. That way most of the computation stays frugal. It is like a doorman who only checks who is ringing, and only then calls someone from upstairs. That one doorman can stay awake all night, because it does not cost much."],
      bouwer: ["Zo werkt een spraakassistent: een klein model luistert de hele dag naar het wekwoord, met bijna geen stroom. Pas daarna start de echte spraakherkenning.", "That is how a voice assistant works: a small model listens all day for the wake word, with almost no power. Only after that does the real speech recognition start."],
      maker: ["Zo’n opzet in trappen heet een cascade: een goedkoop model filtert, een duur model behandelt alleen wat overblijft. Het totale verbruik hangt dan vooral af van hoe vaak het grote model wakker wordt.", "Such a set-up in steps is called a cascade: a cheap model filters, an expensive model only handles what remains. The total use then depends mainly on how often the large model wakes up."]
    },
    {
      kop: ["Reken mee: een accu vol antwoorden", "Work it out: a battery full of answers"],
      tekst: ["Een telefoonaccu bevat zo’n 15 wattuur. Stel dat de chip 5 watt gebruikt terwijl het model rekent, en een antwoord 4 seconden duurt. Dan kost één antwoord 20 joule: ongeveer 0,0056 wattuur. Met een volle accu kun je dan zo’n 2700 antwoorden laten maken, als de telefoon verder niets deed. In het echt gebruikt het scherm ook veel. Je haalt er dus lang geen 2700.", "A phone battery holds about 15 watt-hours. Suppose the chip uses 5 watts while the model calculates, and an answer takes 4 seconds. Then one answer costs 20 joules: about 0.0056 watt-hours. With a full battery you could then have about 2700 answers made, if the phone did nothing else. In reality the screen also uses a lot. So you will not get anywhere near 2700."],
      heel: ['bouwer'], bouwer: ["5 watt × 4 seconden = 20 joule, en een wattuur is 3600 joule, dus 0,0056 wattuur. 15 ÷ 0,0056 ≈ 2700 antwoorden. Een zuiniger rekenblok of een kleiner model verlaagt het vermogen of de tijd, en dus allebei het verbruik per antwoord.", "5 watts × 4 seconds = 20 joules, and a watt-hour is 3600 joules, so 0.0056 watt-hours. 15 ÷ 0.0056 ≈ 2700 answers. A more efficient calculating block or a smaller model lowers the power or the time, and so both reduce the use per answer."],
      maker: ["Energie per antwoord = P × t = 5 W × 4 s = 20 J = 5,6 mWh. Met 15 Wh is dat circa 2700 antwoorden. In de praktijk bepalen DRAM-toegang en het scherm een groot deel; energie per token wordt vooral door geheugenverkeer gedomineerd, niet door de vermenigvuldigingen.", "Energy per answer = P × t = 5 W × 4 s = 20 J = 5.6 mWh. With 15 Wh that is about 2700 answers. In practice DRAM access and the screen take a large share; energy per token is dominated mainly by memory traffic, not by the multiplications."]
    }
  ],
  proef: {
    w: "kleinAccu",
    kop: ["Hoe lang houdt de accu het?", "How long does the battery last?"],
    tekst: ["Reken uit hoeveel uur een volle accu meegaat als het model steeds zoveel watt gebruikt.", "Work out how many hours a full battery lasts if the model keeps using this many watts."],
    opdracht: ["Reken vier keer goed.", "Calculate right four times."]
  },
  vragen: [
    {
      q: ["Waarom wordt een model op je telefoon na een minuut soms trager?", "Why does a model on your phone sometimes get slower after a minute?"],
      opts: [
        ["De chip wordt warm en gaat langzamer rekenen", "The chip gets warm and computes more slowly"],
        ["Het model raakt moe van de vragen", "The model gets tired of the questions"],
        ["De accu wordt zwaarder als hij leegloopt", "The battery gets heavier as it runs down"],
        ["Het model gaat dan stiekem iets anders doen", "The model then secretly does something else"]
      ],
      a: 0,
      why: ["Een telefoon heeft geen ventilator.", "A phone has no fan."]
    },
    {
      q: ["Waarom luistert een klein model de hele dag naar het wekwoord, en niet de echte spraakherkenning?", "Why does a small model listen for the wake word all day, and not the real speech recognition?"],
      opts: [
        ["Het kleine is zuinig en wekt het grote pas als het moet", "The small one is frugal and only wakes the large one if needed"],
        ["De echte spraakherkenning mag overdag niet aan", "The real speech recognition is not allowed on during the day"],
        ["Het kleine model verstaat alle talen beter", "The small model understands all languages better"],
        ["Het grote model kan geen korte woorden goed horen", "The large model cannot hear short words properly"]
      ],
      a: 0,
      why: ["Een cascade houdt het meeste rekenwerk zuinig.", "A cascade keeps most of the computation frugal."]
    },
    {
      q: ["Een accu van 15 wattuur en een model dat 3 watt gebruikt. Hoeveel uur houdt de accu het?", "A battery of 15 watt-hours and a model that uses 3 watts. How many hours does the battery last?"],
      opts: [
        ["5 uur", "5 hours"],
        ["45 uur", "45 hours"],
        ["3 uur", "3 hours"],
        ["18 uur", "18 hours"]
      ],
      a: 0,
      why: ["15 wattuur gedeeld door 3 watt is 5 uur.", "15 watt-hours divided by 3 watts is 5 hours."]
    }
  ],
  kern: [
    ["Elk woordstukje kost stroom uit je accu.", "Every token costs power from your battery."],
    ["Een warme chip gaat vanzelf langzamer rekenen.", "A warm chip automatically computes more slowly."],
    ["Zware taken wachten op de lader, een piepklein model luistert altijd.", "Heavy tasks wait for the charger, a tiny model always listens."]
  ]
});
