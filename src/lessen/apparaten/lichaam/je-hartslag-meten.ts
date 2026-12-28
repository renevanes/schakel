import { les } from '../../les.ts';

export default les({
  slug: "app-je-hartslag-meten",
  titel: ["Je hartslag meten", "Measuring your heartbeat"],
  doel: ["Ontdek hoe een hartfilmpje en een slim horloge je hartslag meten, de een met stroom en de ander met licht.", "Discover how a heart trace and a smartwatch measure your heartbeat, one with current and the other with light."],
  leer: ["Bij elke slag stuurt je hart een klein stroompje door je hartspier. Plakkers op je huid vangen dat op: dat is een hartfilmpje. Een slim horloge meet anders: het schijnt groen licht in je pols en meet hoeveel terugkomt. Bij elke slag zit er even meer bloed in je pols, en bloed neemt groen licht op. Uit de tijd tussen twee pieken reken je je hartslag uit: 60 gedeeld door die tijd in seconden.", "With every beat your heart sends a small current through your heart muscle. Pads on your skin pick that up: that is a heart trace. A smartwatch measures differently: it shines green light into your wrist and measures how much comes back. With every beat there is briefly more blood in your wrist, and blood absorbs green light. From the time between two peaks you work out your heartbeat: 60 divided by that time in seconds."],
  kaarten: [
    {
      kop: ["Je hart is elektrisch", "Your heart is electric"],
      tekst: ["Een plekje in je hart geeft steeds een klein elektrisch seintje. Dat seintje loopt door de hartspier, en de spier trekt samen: een hartslag. Een deel van dat stroompje komt tot aan je huid. Je merkt er zelf niets van, want het gaat om een paar duizendste volt. Maar met goede plakkers en een gevoelige meter is het van buiten te meten, zonder dat er iets je lichaam in hoeft. Zo is de eerste meting al meer dan honderd jaar oud.", "A spot in your heart keeps giving a small electrical signal. That signal runs through the heart muscle, and the muscle contracts: a heartbeat. Part of that current reaches all the way to your skin. You notice nothing of it yourself, because it is only a few thousandths of a volt. But with good stickers and a sensitive meter it can be measured from outside, without anything entering your body. The first such measurement is more than a hundred years old."],
      bouwer: ["Dat plekje heet de sinusknoop, je natuurlijke pacemaker. Het seintje gaat eerst door de boezems, dan even een pauze, en dan door de kamers. Daardoor knijpen de boezems net vóór de kamers.", "That spot is called the sinus node, your natural pacemaker. The signal first goes through the atria, then a brief pause, and then through the ventricles. That is why the atria squeeze just before the ventricles."],
      maker: ["De spanning op je huid is ongeveer 1 millivolt. Een ecg-versterker moet die meten naast storing van het lichtnet (50 hertz) die veel groter kan zijn. Hij meet daarom het verschil tussen twee plakkers (verschilversterker) en filtert de netbrom weg.", "The voltage on your skin is about 1 millivolt. An ECG amplifier has to measure that next to interference from the mains (50 hertz) that can be much bigger. That is why it measures the difference between two pads (differential amplifier) and filters out the mains hum."]
    },
    {
      kop: ["Het hartfilmpje", "The heart trace"],
      tekst: ["Bij een hartfilmpje krijg je plakkers op je borst, armen en benen. Een apparaat tekent de spanning tussen de plakkers als een lijn. Bij elke slag zie je hetzelfde golfje met een hoge piek. Elk stukje van dat golfje hoort bij een ander deel van de slag. Een arts ziet aan de vorm of het seintje overal goed doorkomt, en of een deel van de spier te weinig bloed krijgt. Het doet geen pijn: er gaat alleen iets uit, niets in.", "For a heart trace you get pads on your chest, arms and legs. A device draws the voltage between the pads as a line. With every beat you see the same little wave with a high peak. Each part of that wave belongs to a different part of the beat. From the shape a doctor sees whether the signal gets through everywhere, and whether part of the muscle gets too little blood. It does not hurt: something only comes out, nothing goes in."],
      bouwer: ["Een arts leest uit de vorm van dat golfje of het seintje goed door het hart loopt. Een golfje dat te breed is of op een vreemd moment komt, zegt iets over waar het misgaat.", "A doctor reads from the shape of that little wave whether the signal runs properly through the heart. A wave that is too wide or comes at a strange moment says something about where it goes wrong."],
      maker: ["Een hartfilmpje heet ecg (elektrocardiogram). Een gewoon ecg heeft 12 afleidingen: twaalf kijkrichtingen uit 10 plakkers. De golfjes heten P (boezems), QRS (kamers, de hoge piek) en T (herstel van de kamers).", "A heart trace is called an ECG (electrocardiogram). A standard ECG has 12 leads: twelve viewing directions from 10 pads. The waves are called P (atria), QRS (ventricles, the high peak) and T (recovery of the ventricles)."]
    },
    {
      kop: ["Groen licht in je pols", "Green light in your wrist"],
      tekst: ["Achterop een slim horloge zitten groene lampjes en een lichtmeter. Het licht gaat je huid in, en een deel kaatst terug. Bloed neemt groen licht goed op. Bij elke slag stroomt er even meer bloed door je pols, dus komt er even minder licht terug. Zit het bandje te los, dan valt er licht van buiten bij en klopt het getal niet. Kijk maar eens in het donker onder je horloge.", "On the back of a smartwatch are green lights and a light sensor. The light goes into your skin, and part of it bounces back. Blood absorbs green light well. With every beat a little more blood flows through your wrist, so a little less light comes back. If the strap is too loose, outside light gets in and the number is wrong. Just look under your watch in the dark."],
      bouwer: ["Zo ziet het horloge een golfje bij elke slag. Beweeg je veel, dan schuift het horloge en verandert het licht ook. Daarom gebruikt het ook een bewegingsmeter, om dat stuk eruit te halen.", "That way the watch sees a little wave with every beat. If you move a lot, the watch slides and the light changes too. That is why it also uses a motion sensor, to take that part out."],
      maker: ["Dit heet fotoplethysmografie (PPG). Met rood en infrarood licht samen meet een vingerklem ook hoeveel zuurstof je bloed draagt (saturatie), omdat bloed met en zonder zuurstof die kleuren anders opneemt. Op een donkere huid en bij koude handen is het signaal zwakker.", "This is called photoplethysmography (PPG). With red and infrared light together a finger clip also measures how much oxygen your blood carries (saturation), because blood with and without oxygen absorbs those colours differently. On dark skin and with cold hands the signal is weaker."]
    },
    {
      kop: ["Van pieken naar slagen per minuut", "From peaks to beats per minute"],
      tekst: ["Je hartslag tel je in slagen per minuut. Het apparaat meet de tijd tussen twee pieken. Is dat 1 seconde, dan zijn het 60 slagen per minuut. Is het een halve seconde, dan 120. De som is steeds: 60 gedeeld door de tijd. Eén tussentijd zegt weinig, dus neemt het apparaat het gemiddelde van een stuk of tien. Je kunt het zelf controleren: voel je pols, tel een kwart minuut en doe het maal vier.", "You count your heartbeat in beats per minute. The device measures the time between two peaks. If that is 1 second, it is 60 beats per minute. If it is half a second, 120. The sum is always: 60 divided by the time. One gap says little, so the device takes the average of about ten. You can check it yourself: feel your pulse, count for a quarter of a minute and multiply by four."],
      bouwer: ["In rust ligt de hartslag van een volwassene meestal tussen 60 en 100. Bij sporten kan hij naar 180 of meer. Een goed getrainde sporter heeft in rust soms maar 45.", "At rest the heartbeat of an adult usually lies between 60 and 100. During sport it can go to 180 or more. A well-trained athlete sometimes has only 45 at rest."],
      maker: ["De tijd tussen twee slagen is nooit precies gelijk: hij schommelt met je ademhaling. Die schommeling heet hartslagvariabiliteit (HRV); horloges gebruiken haar als maat voor herstel en stress. Een horloge kan ook onregelmatige slagen opmerken en dan een ecg met de vinger voorstellen.", "The time between two beats is never exactly equal: it fluctuates with your breathing. That fluctuation is called heart rate variability (HRV); watches use it as a measure of recovery and stress. A watch can also notice irregular beats and then suggest an ECG with your finger."]
    },
    {
      kop: ["Een voorbeeld: een ecg met je horloge", "An example: an ECG with your watch"],
      tekst: ["Sommige horloges kunnen ook een eenvoudig hartfilmpje maken. Je houdt een vinger op de kroon, terwijl de achterkant op je andere pols ligt. Zo meet het horloge 30 seconden het stroompje tussen je twee armen. Zo’n filmpje kan een onregelmatige slag opmerken, maar het kijkt maar vanuit één richting. In het ziekenhuis kijken ze vanuit twaalf. Voel je je niet goed, wacht dan niet op je horloge, maar bel een arts.", "Some watches can also make a simple heart trace. You hold a finger on the crown, while the back lies on your other wrist. That way the watch measures the current between your two arms for 30 seconds. Such a recording can notice an irregular beat, but it only looks from one direction. In hospital they look from twelve. If you do not feel well, do not wait for your watch, but call a doctor."],
      bouwer: ["Dat is één kijkrichting in plaats van twaalf. Het horloge kan zo een onregelmatig ritme herkennen, maar vervangt geen onderzoek bij de huisarts of in het ziekenhuis.", "That is one viewing direction instead of twelve. The watch can recognise an irregular rhythm that way, but does not replace an examination by the doctor or in hospital."],
      maker: ["Zo’n horloge geeft een ecg met één afleiding (afleiding I, tussen linker- en rechterarm). Software zoekt naar boezemfibrilleren: geen P-golf en onregelmatige afstanden tussen de pieken. Zulke functies zijn als medisch hulpmiddel goedgekeurd, met een beperkte taak.", "Such a watch gives a single-lead ECG (lead I, between left and right arm). Software looks for atrial fibrillation: no P wave and irregular distances between the peaks. Such functions are approved as a medical device, with a limited task."]
    },
    {
      kop: ["Meten tijdens het rennen", "Measuring while running"],
      tekst: ["Tijdens het hardlopen schuift een horloge een beetje heen en weer over je pols. Daardoor verandert ook het licht dat terugkaatst, en dat ziet de lichtmeter als extra hartslagen. Soms telt het horloge dan je passen in plaats van je hartslag. Daarom meet het horloge ook hoe hij beweegt, met de bewegingsmeter. Een band om je borst heeft daar minder last van.", "While running, a watch slides a little back and forth over your wrist. That also changes the light that bounces back, and the light meter sees that as extra heartbeats. Sometimes the watch then counts your steps instead of your heartbeat. That is why the watch also measures how it moves, with the motion sensor. A strap round your chest suffers less from this."],
      bouwer: ["Het horloge haalt het ritme van je passen uit het lichtsignaal, zodat het ritme van je hart overblijft. Een strakke band helpt ook. Bij sporters is een band om de borst nog steeds preciezer: die meet het elektrische seintje van je hart direct, net als een hartfilmpje, en schuift niet met je pols mee.", "The watch removes the rhythm of your steps from the light signal, so the rhythm of your heart remains. A tight strap helps too. For athletes a strap around the chest is still more accurate: it measures the electric signal of your heart directly, just like an ECG, and does not move with your wrist."],
      maker: ["PPG-signalen bevatten bewegingsartefacten in dezelfde frequentieband als de hartslag (1 tot 3 Hz). Adaptieve filters gebruiken het versnellingsmetersignaal als referentie; spectrale methoden volgen de hartslagpiek naast de cadanspiek. Meerdere golflengtes en LED-fotodiodeafstanden verbeteren de robuustheid. Een borstband meet het ECG met R-piekdetectie.", "PPG signals contain motion artefacts in the same frequency band as the heart rate (1 to 3 Hz). Adaptive filters use the accelerometer signal as a reference; spectral methods track the heart rate peak next to the cadence peak. Several wavelengths and LED-photodiode distances improve robustness. A chest strap measures the ECG with R-peak detection."]
    },
    {
      kop: ["Zuurstof in je bloed", "Oxygen in your blood"],
      tekst: ["Bij de huisarts of in het ziekenhuis krijg je soms een knijpertje op je vinger. Dat meet hoeveel zuurstof je bloed meedraagt. Bloed met veel zuurstof is helderrood, bloed met weinig zuurstof donkerder. Het knijpertje schijnt rood licht en onzichtbaar licht door je vinger en meet hoeveel van elk erdoorheen komt. Koude vingers geven soms een te lage waarde.", "At the doctor or in hospital you sometimes get a little clip on your finger. It measures how much oxygen your blood carries. Blood with a lot of oxygen is bright red, blood with little oxygen darker. The clip shines red light and invisible light through your finger and measures how much of each gets through. Cold fingers sometimes give too low a value."],
      bouwer: ["Uit de verhouding tussen die twee rekent het apparaat uit hoeveel procent van je bloed vol zuurstof zit. Bij gezonde mensen is dat meestal tussen 95 en 100 procent. Het werkt minder goed met koude vingers of nagellak. En onderzoek liet zien dat sommige meters bij een donkere huid te hoog uitkwamen; daar wordt nu aan gewerkt.", "From the ratio between those two, the device works out what percentage of your blood is full of oxygen. In healthy people that is usually between 95 and 100 percent. It works less well with cold fingers or nail polish. And research showed that some meters read too high on dark skin; work is now being done on that."],
      maker: ["Pulsoximetrie meet bij 660 nm (rood) en 940 nm (infrarood); oxy- en deoxyhemoglobine hebben verschillende absorptiespectra. De ratio R = (AC/DC)rood / (AC/DC)IR wordt via een empirische kalibratiecurve omgezet in SpO₂. Melanine, perfusie en bewegingsartefacten beïnvloeden de nauwkeurigheid; de FDA publiceerde in 2025 ontwerpregels voor tests op diverse huidtinten.", "Pulse oximetry measures at 660 nm (red) and 940 nm (infrared); oxy- and deoxyhaemoglobin have different absorption spectra. The ratio R = (AC/DC)red / (AC/DC)IR is converted to SpO₂ via an empirical calibration curve. Melanin, perfusion and motion artefacts affect accuracy; in 2025 the FDA published draft rules for testing on diverse skin tones."]
    }
  ],
  proef: {
    w: "hartslagTellen",
    kop: ["Proefje: hoeveel slagen per minuut?", "Try it: how many beats per minute?"],
    tekst: ["Reken uit de tijd tussen twee pieken de hartslag uit: 60 gedeeld door de seconden.", "Work out the heartbeat from the time between two peaks: 60 divided by the seconds."],
    opdracht: ["Reken alle vier goed uit.", "Work out all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom gebruikt een slim horloge groen licht?", "Why does a smartwatch use green light?"],
      opts: [
        ["Bloed neemt groen licht goed op", "Blood absorbs green light well"],
        ["Groen licht gaat het diepst je arm in", "Green light goes deepest into your arm"],
        ["Groen licht gebruikt geen stroom", "Green light uses no power"],
        ["Groen licht verwarmt je bloed", "Green light warms your blood"]
      ],
      a: 0,
      why: ["Bij elke slag is er even meer bloed, dus komt er even minder groen licht terug.", "With every beat there is briefly more blood, so a little less green light comes back."]
    },
    {
      q: ["De tijd tussen twee pieken is 0,75 seconde. Wat is de hartslag?", "The time between two peaks is 0.75 seconds. What is the heartbeat?"],
      opts: [
        ["80 slagen per minuut", "80 beats per minute"],
        ["75 slagen per minuut", "75 beats per minute"],
        ["45 slagen per minuut", "45 beats per minute"],
        ["133 slagen per minuut", "133 beats per minute"]
      ],
      a: 0,
      why: ["60 ÷ 0,75 = 80.", "60 ÷ 0.75 = 80."]
    },
    {
      q: ["Wat meet een hartfilmpje met plakkers?", "What does a heart trace with pads measure?"],
      opts: [
        ["Het stroompje van je hart op je huid", "Your heart’s current on your skin"],
        ["Hoe het seintje door het hart loopt", "How the signal runs through the heart"],
        ["Hoeveel bloed er in je pols zit", "How much blood is in your wrist"],
        ["Hoe warm je hart is", "How warm your heart is"]
      ],
      a: [0, 1],
      why: ["Een hartfilmpje meet spanning; het horloge met licht meet bloed in je pols.", "A heart trace measures voltage; the watch with light measures blood in your wrist."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een hartfilmpje meet het stroompje van je hart met plakkers op je huid.", "A heart trace measures your heart’s current with pads on your skin."],
    ["Een slim horloge meet met groen licht hoeveel bloed er bij elke slag in je pols stroomt.", "A smartwatch measures with green light how much blood flows into your wrist with every beat."],
    ["Hartslag = 60 gedeeld door de seconden tussen twee pieken.", "Heartbeat = 60 divided by the seconds between two peaks."]
  ]
});
