import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-slimmer-bergaf",
  titel: ["Slimmer bergaf", "Smarter downhill"],
  doel: ["Zie waarom gewoon bergaf lopen in een smal dal traag gaat, en hoe vaart en eigen stapjes per gewicht helpen.", "See why plain downhill walking is slow in a narrow valley, and how speed and separate steps per weight help."],
  leer: ["Vaart onthoudt de richting van eerdere stappen, en Adam geeft elk gewicht een stapje dat past bij hoe steil het daar is.", "Speed remembers the direction of earlier steps, and Adam gives every weight a step that fits how steep it is there."],
  kaarten: [
    {
      kop: ["Een dal met twee richtingen", "A valley with two directions"],
      tekst: ["Een echt netwerk heeft miljoenen gewichten. Wij nemen er twee, a en b, en bedenken zelf een fout waarin ze heel verschillend meetellen: 0,1 × a² + 10 × b². Die 0,1 en 10 zijn het hele punt: draaien aan b telt honderd keer zo zwaar als draaien aan a. In de richting van b is het dal dus heel steil, in de richting van a bijna vlak. Het lijkt op een lange, smalle geul: steile wanden links en rechts, en een bodem die in de lengte bijna niet afloopt. De fout is 0 als a en b allebei 0 zijn. We beginnen bij a = 5 en b = 1.", "A real network has millions of weights. We take two, a and b, and make up an error ourselves in which they count very differently: 0.1 × a² + 10 × b². That 0.1 and 10 are the whole point: turning b counts a hundred times as much as turning a. So in the direction of b the valley is very steep, in the direction of a almost flat. It is like a long, narrow gully: steep walls on the left and right, and a floor that hardly slopes along its length. The error is 0 when a and b are both 0. We start at a = 5 and b = 1."],
      bouwer: ["De verliesfunctie heeft hier de vorm van een smalle goot. De helling (gradiënt) is (0,2 × a; 20 × b): honderd keer zo steil in de richting van b als in die van a. Zulke goten komen in echte netwerken overal voor.", "The loss function here has the shape of a narrow gutter. The slope (gradient) is (0.2 × a, 20 × b): a hundred times steeper in the direction of b than in that of a. Such gutters appear everywhere in real networks."],
      maker: ["De kromming per richting staat in de tweede afgeleiden: 0,2 en 20. Hun verhouding heet het conditiegetal, hier 100. Hoe groter dat getal, hoe slechter gewone gradiëntafdaling werkt. In grote netwerken loopt het in de duizenden.", "The curvature per direction is in the second derivatives: 0.2 and 20. Their ratio is called the condition number, here 100. The bigger that number, the worse plain gradient descent works. In large networks it runs into the thousands."]
    },
    {
      kop: ["Waarom gewoon bergaf traag is", "Why plain downhill is slow"],
      tekst: ["Elke stap is: gewicht min leertempo keer helling. Bij een kwadraat is de helling 2 keer het getal zelf. Dus 10 × b² heeft helling 20 × b, en 0,1 × a² heeft helling 0,2 × a. Bij b = 1 en leertempo 0,1 is de stap 0,1 × 20 = 2: je springt van 1 naar −1, even ver aan de andere kant. Nog groter, en b schiet steeds verder weg. Met 0,05 blijft b rustig. Maar a zakt dan per stap maar 0,05 × 0,2 = 0,01 deel, 1 procent. Na 60 stappen staat a nog op 2,7. Eén tempo voor allebei is dus een slecht compromis.", "Every step is: weight minus learning rate times slope. For a square the slope is 2 times the number itself. So 10 × b² has slope 20 × b, and 0.1 × a² has slope 0.2 × a. At b = 1 and learning rate 0.1 the step is 0.1 × 20 = 2: you jump from 1 to −1, just as far on the other side. Any bigger, and b shoots further and further away. With 0.05 b stays calm. But then a drops only 0.05 × 0.2 = 0.01 part per step, 1 percent. After 60 steps a is still at 2.7. So one rate for both is a bad compromise."],
      bouwer: ["Het leertempo moet passen bij de steilste richting, anders gaat het mis. Daardoor is het voor de vlakke richting veel te klein. Bij a geldt elke stap a ← a × (1 − 0,2 × 0,05) = a × 0,99.", "The learning rate must suit the steepest direction, or things go wrong. That makes it far too small for the flat direction. For a every step does a ← a × (1 − 0.2 × 0.05) = a × 0.99."],
      maker: ["Voor een kwadratisch dal met kromming h is gradiëntafdaling stabiel als η < 2 ÷ h. De traagste richting krimpt per stap met factor 1 − η × h_min. Het aantal stappen groeit dus ongeveer met het conditiegetal.", "For a quadratic valley with curvature h, gradient descent is stable when η < 2 ÷ h. The slowest direction shrinks per step by a factor 1 − η × h_min. So the number of steps grows roughly with the condition number."]
    },
    {
      kop: ["Vaart: onthoud waar je heen ging", "Speed: remember where you were heading"],
      tekst: ["Een bal die van een helling rolt, krijgt vaart. Doe hetzelfde met de stappen: tel bij elke nieuwe helling 0,9 keer de vorige beweging op. In de vlakke richting wijzen alle hellingen dezelfde kant op, dus de vaart groeit tot bijna tien keer zo groot. In de steile richting wisselen de hellingen steeds van kant en heffen ze elkaar op. Zo rol je vlot door de lengte van het dal.", "A ball rolling down a slope picks up speed. Do the same with the steps: add 0.9 times the previous movement to each new slope. In the flat direction all slopes point the same way, so the speed grows to almost ten times as big. In the steep direction the slopes keep switching sides and cancel each other out. So you roll quickly along the length of the valley."],
      bouwer: ["Dit heet momentum. Je houdt een snelheid v bij: v ← 0,9 × v + helling, en dan gewicht ← gewicht − leertempo × v. Bij een gelijke helling wordt v ongeveer 1 ÷ (1 − 0,9) = 10 keer de helling.", "This is called momentum. You keep a velocity v: v ← 0.9 × v + slope, and then weight ← weight − learning rate × v. With a constant slope v becomes about 1 ÷ (1 − 0.9) = 10 times the slope."],
      maker: ["Momentum is een uitgestelde, gedempte veer: met β = 0,9 is de effectieve stap η ÷ (1 − β) in vlakke richtingen. Nesterov-momentum kijkt eerst vooruit en meet de helling op het punt waar de vaart je heen brengt; dat dempt het overschieten iets meer.", "Momentum is a delayed, damped spring: with β = 0.9 the effective step is η ÷ (1 − β) in flat directions. Nesterov momentum looks ahead first and measures the slope at the point where the speed is taking you; that damps the overshooting a little more."]
    },
    {
      kop: ["Elk gewicht een eigen stapje", "A separate step for each weight"],
      tekst: ["Je kunt ook per gewicht bijhouden hoe groot zijn hellingen meestal zijn. Is het daar steil, dan deel je de stap door een groot getal. Is het vlak, dan door een klein getal. Zo zet a ongeveer even grote stappen als b, ook al is zijn helling honderd keer zo klein. Dit idee zit in Adam, de meest gebruikte methode: die combineert eigen stapjes met vaart, en werkt vaak goed zonder veel afstellen.", "You can also keep track, per weight, of how big its slopes usually are. If it is steep there, you divide the step by a big number. If it is flat, by a small number. That way a takes about the same size steps as b, even though its slope is a hundred times smaller. This idea is in Adam, the most widely used method: it combines individual steps with momentum, and often works well without much adjusting."],
      bouwer: ["Dit is het idee achter RMSprop en Adam. Adam houdt per gewicht twee lopende gemiddelden bij: van de helling (de vaart) en van de helling in het kwadraat (hoe steil het meestal is). De stap is vaart gedeeld door de wortel van dat tweede gemiddelde.", "This is the idea behind RMSprop and Adam. Adam keeps two running averages per weight: of the slope (the speed) and of the slope squared (how steep it usually is). The step is the speed divided by the square root of that second average."],
      maker: ["Adam: m ← β₁m + (1 − β₁)g, v ← β₂v + (1 − β₂)g², met β₁ = 0,9 en β₂ = 0,999. Omdat m en v bij 0 beginnen, deel je ze eerst door 1 − βᵗ (biascorrectie). Dan w ← w − η × m̂ ÷ (√v̂ + ε). De stap is ongeveer η groot, wat de schaal van de helling ook is.", "Adam: m ← β₁m + (1 − β₁)g, v ← β₂v + (1 − β₂)g², with β₁ = 0.9 and β₂ = 0.999. Because m and v start at 0, you first divide them by 1 − βᵗ (bias correction). Then w ← w − η × m̂ ÷ (√v̂ + ε). The step is about η in size, whatever the scale of the slope."]
    },
    {
      kop: ["Wat het geheugen kost", "What it costs in memory"],
      tekst: ["Vaart en eigen stapjes zijn niet gratis. Bij vaart bewaar je voor elk gewicht één extra getal. Bij Adam zelfs twee. Een model met 1 miljard gewichten heeft dan nog eens 2 miljard getallen nodig, alleen om het leren bij te houden. Na het trainen gooi je die weg: het model zelf heeft ze niet nodig. Voor trainen heb je daarom veel meer geheugen nodig dan voor gebruiken.", "Speed and separate steps are not free. With speed you store one extra number for every weight. With Adam even two. A model with 1 billion weights then needs another 2 billion numbers, just to keep track of the learning. After training you throw those away: the model itself does not need them. That is why you need much more memory for training than for using."],
      bouwer: ["Dit heet de toestand van de optimalisator (optimizer state). Bij grote modellen is die vaak groter dan het model zelf, omdat men hem in 32 bits bewaart terwijl de gewichten in 16 bits staan.", "This is called the optimizer state. With big models it is often larger than the model itself, because it is stored in 32 bits while the weights are in 16 bits."],
      maker: ["Daarom bestaan zuinigere varianten: Adafactor bewaart voor een tabel alleen gemiddelden per rij en per kolom, en 8-bit Adam kwantiseert m en v. Bij verdeeld trainen wordt de toestand over de videokaarten verdeeld (ZeRO), zodat elke kaart maar een stukje bewaart.", "That is why more frugal variants exist: Adafactor stores only averages per row and per column for a table, and 8-bit Adam quantises m and v. In distributed training the state is split across the graphics cards (ZeRO), so every card only stores a piece."]
    },
    {
      kop: ["Welke kies je?", "Which one do you choose?"],
      tekst: ["Voor de meeste netwerken, en zeker voor taalmodellen, is Adam de standaard: hij werkt meteen redelijk, ook met een leertempo dat niet perfect is. Bij beeldherkenning haalt gewoon bergaf met vaart soms net een betere toetsscore, maar alleen als je het leertempo heel goed instelt. Heb je weinig tijd om af te stellen, begin dan met Adam en kijk pas daarna verder.", "For most networks, and certainly for language models, Adam is the standard: it works reasonably right away, even with a learning rate that is not perfect. For image recognition plain downhill with speed sometimes gets a slightly better test score, but only if you set the learning rate very carefully. If you have little time for adjusting, start with Adam and only then look further."],
      bouwer: ["Bijna alle grote taalmodellen trainen met AdamW: Adam met een los strafje op grote gewichten. Typische waarden zijn een leertempo rond 0,0003 en β₂ = 0,95 in plaats van 0,999, omdat dat stabieler is bij lange trainingen.", "Almost all large language models train with AdamW: Adam with a separate penalty on large weights. Typical values are a learning rate around 0.0003 and β₂ = 0.95 instead of 0.999, because that is more stable in long training runs."],
      maker: ["Nieuwere methoden als Lion (alleen het teken van de vaart) en Muon (de update van een hele tabel eerst rechtzetten tot een orthogonale matrix) halen soms dezelfde fout met minder stappen of minder geheugen. Wat het beste werkt, hangt af van het model; daarom meet men het altijd opnieuw.", "Newer methods like Lion (only the sign of the speed) and Muon (first straightening the update of a whole table into an orthogonal matrix) sometimes reach the same error with fewer steps or less memory. What works best depends on the model; that is why it is always measured again."]
    },
    {
      kop: ["Het strafje apart houden", "Keeping the penalty separate"],
      tekst: ["Bij gewoon bergaf werkt een strafje op grote gewichten prima. Bij Adam gaat het mis: het strafje komt in de helling terecht, en Adam deelt die helling door hoe groot hellingen meestal zijn. Gewichten met grote hellingen worden dan nauwelijks gestraft. De oplossing is simpel: trek het strafje er los van af, na de stap. Die versie heet AdamW.", "With plain downhill steps, a penalty on large weights works fine. With Adam it goes wrong: the penalty ends up in the slope, and Adam divides that slope by how large slopes usually are. Weights with large slopes are then hardly penalised. The solution is simple: subtract the penalty separately, after the step. That version is called AdamW."],
      bouwer: ["Bij AdamW krimpt elk gewicht na de gewone stap een vast stukje, bijvoorbeeld een tienduizendste van het leertempo keer het gewicht. Dat krimpen hangt niet af van de grootte van de hellingen. Bijna alle grote taalmodellen trainen met AdamW.", "With AdamW each weight shrinks by a fixed bit after the normal step, for example a ten-thousandth of the learning rate times the weight. That shrinking does not depend on the size of the slopes. Almost all large language models train with AdamW."],
      maker: ["L2-regularisatie in de gradiënt wordt bij Adam geschaald door 1/√v̂, waardoor de effectieve regularisatie per parameter verschilt. AdamW (Loshchilov en Hutter) ontkoppelt het: w ← w − η(m̂/(√v̂ + ε) + λw). Typische λ ligt rond 0,1.", "L2 regularisation in the gradient is scaled by 1/√v̂ in Adam, so the effective regularisation differs per parameter. AdamW (Loshchilov and Hutter) decouples it: w ← w − η(m̂/(√v̂ + ε) + λw). A typical λ is around 0.1."]
    }
  ],
  proef: {
    w: "diepBergaf",
    kop: ["Proefje: drie manieren door het dal", "Try it: three ways through the valley"],
    tekst: ["Je begint bij a = 5 en b = 1 en mag 60 stappen zetten. Kies een manier en een leertempo, en kijk welke weg je door het dal neemt.", "You start at a = 5 and b = 1 and may take 60 steps. Choose a method and a learning rate, and see which path you take through the valley."],
    opdracht: ["Kom in 60 stappen onder een fout van 0,02.", "Get below an error of 0.02 within 60 steps."]
  },
  vragen: [
    {
      q: ["Waarom kun je het leertempo bij gewoon bergaf niet groter maken om a sneller te laten zakken?", "Why can you not make the learning rate bigger in plain downhill to make a drop faster?"],
      opts: [
        ["Dan schiet b in de steile richting steeds verder door", "Then b overshoots further and further in the steep direction"],
        ["Dan wordt de helling van a negatief en loopt a weg", "Then the slope of a turns negative and a runs away"],
        ["Een leertempo boven 0,01 is niet toegestaan", "A learning rate above 0.01 is not allowed"],
        ["Dan onthoudt het netwerk zijn vorige stappen niet meer", "Then the network no longer remembers its earlier steps"]
      ],
      a: 0,
      why: ["Het leertempo moet passen bij de steilste richting. Boven 0,1 ontploft b.", "The learning rate has to suit the steepest direction. Above 0.1, b explodes."]
    },
    {
      q: ["Bij vaart met 0,9 en een helling die steeds even groot is: hoeveel keer zo groot wordt de stap ongeveer?", "With speed of 0.9 and a slope that stays the same size: about how many times bigger does the step become?"],
      opts: [
        ["10 keer", "10 times"],
        ["0,9 keer", "0.9 times"],
        ["2 keer", "2 times"],
        ["90 keer", "90 times"]
      ],
      a: 0,
      why: ["1 ÷ (1 − 0,9) = 10.", "1 ÷ (1 − 0.9) = 10."]
    },
    {
      q: ["Wat doet Adam met een gewicht waar de hellingen meestal heel klein zijn?", "What does Adam do with a weight where the slopes are usually very small?"],
      opts: [
        ["Hij deelt door een klein getal, zodat de stap toch normaal groot wordt", "It divides by a small number, so the step still becomes a normal size"],
        ["Hij slaat dat gewicht over tot de helling groter wordt", "It skips that weight until the slope gets bigger"],
        ["Hij zet dat gewicht op 0, omdat het toch weinig doet", "It sets that weight to 0, because it does little anyway"],
        ["Hij maakt de stap daar extra klein voor de zekerheid", "It makes the step there extra small to be safe"]
      ],
      a: 0,
      why: ["Adam deelt door de wortel van het gemiddelde kwadraat van de helling: klein bij een vlak stuk.", "Adam divides by the square root of the average squared slope: small on a flat stretch."]
    },
    {
      q: ["Wat klopt er over vaart (momentum) en Adam?", "What is true about speed (momentum) and Adam?"],
      opts: [
        ["Adam bewaart per gewicht twee extra getallen", "Adam stores two extra numbers per weight"],
        ["Vaart dempt het heen en weer in een steile richting", "Speed damps the back and forth in a steep direction"],
        ["Na het trainen heeft het model die extra getallen niet meer nodig", "After training the model no longer needs those extra numbers"],
        ["Met Adam heb je geen leertempo meer nodig", "With Adam you no longer need a learning rate"],
        ["Vaart maakt elke stap precies even groot", "Speed makes every step exactly the same size"]
      ],
      a: [0, 1, 2],
      why: ["Adam houdt vaart en gemiddeld kwadraat bij: twee getallen per gewicht, alleen tijdens het leren. Vaart telt eerdere stappen op, zodat heen en weer elkaar opheft. Een leertempo blijft nodig, en stappen worden juist groter in vlakke richtingen.", "Adam keeps speed and the average square: two numbers per weight, only during learning. Speed adds up earlier steps, so back and forth cancel out. A learning rate is still needed, and steps actually grow in flat directions."],
      kind: "multiple"
    }
  ],
  kern: [
    ["In een smal dal moet het leertempo passen bij de steilste richting, dus gaat de vlakke richting traag.", "In a narrow valley the learning rate must suit the steepest direction, so the flat direction is slow."],
    ["Vaart telt eerdere stappen op: heen en weer heft zich op, dezelfde kant op groeit.", "Speed adds up earlier steps: back and forth cancels out, the same direction grows."],
    ["Adam geeft elk gewicht een eigen stapje en bewaart daarvoor twee extra getallen per gewicht.", "Adam gives each weight its own step and stores two extra numbers per weight for it."]
  ]
});
