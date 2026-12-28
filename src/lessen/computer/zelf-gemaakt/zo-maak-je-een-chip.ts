import { les } from '../../les.ts';

export default les({
  slug: "diep-zo-maak-je-een-chip",
  titel: ["Zo maak je een chip", "How a chip is made"],
  doel: ["Zie hoe er miljarden stroomdeurtjes op één chip passen, met licht als stempel.", "See how billions of valves fit on one chip, using light as a stamp."],
  leer: ["Een chip wordt laag voor laag gemaakt door licht door een masker te schijnen, zoals een stempel.", "A chip is made layer by layer by shining light through a mask, like a stamp."],
  kaarten: [
    {
      kop: ["Een plak silicium", "A slice of silicon"],
      tekst: ["Een fabriek zaagt een staaf zuiver silicium in dunne ronde plakken (wafers), zo groot als een bord. Op één plak komen honderden chips naast elkaar. Een plak is dunner dan een millimeter en moet volkomen glad zijn: elk stofje kan een chip kapotmaken. De mensen die er werken, dragen een pak van top tot teen: niet om zichzelf te beschermen, maar om de chips te beschermen tegen huid en haar.", "A factory saws a rod of pure silicon into thin round slices (wafers), as big as a plate. Hundreds of chips go side by side on one slice. A slice is thinner than a millimetre and must be perfectly smooth: every speck of dust can ruin a chip. The people who work there wear a suit from head to toe: not to protect themselves, but to protect the chips from skin and hair."],
      bouwer: ["De meeste wafers zijn 30 centimeter in doorsnede. Reken maar mee: het oppervlak is ongeveer 700 vierkante centimeter. Van een chip van 1 bij 1 centimeter passen er dus ruim 600 op. Niet allemaal werken ze. Het deel dat goed is heet de opbrengst (yield), en dat bepaalt voor een groot deel wat een chip kost.", "Most wafers are 30 centimetres across. Do the sum: the area is about 700 square centimetres. So over 600 chips of 1 by 1 centimetre fit on it. Not all of them work. The share that is good is called the yield, and it largely decides the price."],
      maker: ["Een wafer van 300 mm is minder dan een millimeter dik en wordt spiegelglad gepolijst. Elk stukje (die) wordt getest; de goede gaan in een behuizing met pootjes, zoals de DIP-behuizing van jouw 74HC-chips.", "A 300 mm wafer is less than a millimetre thick and is polished mirror-smooth. Each piece (die) is tested; the good ones go into a package with legs, such as the DIP package of your 74HC chips."]
    },
    {
      kop: ["Licht als stempel", "Light as a stamp"],
      tekst: ["De plak krijgt een laagje dat verandert door licht. Licht schijnt door een masker met de tekening van één laag, net als een stempel. Wat belicht is, wordt weggespoeld of gedoteerd. Dat heet lithografie. Lenzen maken de tekening onderweg veel kleiner, zoals een beamer andersom. Elk masker moet precies op de vorige laag passen, tot op een paar miljoenste millimeter. Zit het ernaast, dan is de hele plak voor niets gemaakt.", "The slice gets a coating that changes in light. Light shines through a mask with the drawing of one layer, just like a stamp. What is lit gets washed away or doped. That is called lithography. On the way lenses make the drawing much smaller, like a projector in reverse. Each mask must fit exactly on the previous layer, to within a few millionths of a millimetre. If it is off, the whole wafer was made for nothing."],
      bouwer: ["Het laagje dat door licht verandert heet fotolak. Na het belichten en wegspoelen ligt het silicium op sommige plekken bloot. Daar etst de fabriek materiaal weg, of brengt hij vreemde atomen in (doteren). Hoe korter de golflengte van het licht, hoe fijner de lijntjes. De nieuwste machines gebruiken extreem ultraviolet licht van 13,5 nanometer.", "The layer that light changes is called photoresist. After exposing and rinsing, the silicon lies bare in some places. There the factory etches material away or adds foreign atoms (doping). The shorter the wavelength of the light, the finer the lines. The newest machines use extreme ultraviolet light of 13.5 nanometres."],
      maker: ["Fotolithografie: fotolak, belichting door een masker met verkleinende lenzen, ontwikkelen, dan etsen of doteren. Hoe korter de golflengte van het licht, hoe kleiner de tekening kan; de nieuwste machines gebruiken licht van 13,5 nanometer (EUV).", "Photolithography: photoresist, exposure through a mask with reducing lenses, developing, then etching or doping. The shorter the wavelength of the light, the smaller the drawing can be; the newest machines use light of 13.5 nanometres (EUV)."]
    },
    {
      kop: ["Tientallen lagen", "Dozens of layers"],
      tekst: ["Eerst de stroomdeurtjes, daarna laag op laag de draadjes ertussen, van koper. Een moderne chip gaat door honderden van die stappen. Een van de machines die het licht maakt, komt uit Nederland. Tussen twee lagen komt steeds glas, zodat de draadjes elkaar niet raken. Het lijkt op een flat die verdieping voor verdieping omhooggaat, met trappen ertussen. Alles bij elkaar duurt het maken van één plak een maand of drie.", "First the valves, then layer upon layer the wires between them, made of copper. A modern chip goes through hundreds of those steps. One of the machines that makes the light comes from the Netherlands. Between two layers there is always glass, so that the wires do not touch. It is like a block of flats going up floor by floor, with stairs in between. All in all, making one wafer takes about three months."],
      bouwer: ["Het glas tussen de lagen is een isolator, en de verbindingen van de ene laag naar de andere heten via’s. Een moderne chip heeft vaak meer dan tien lagen koper. De onderste draadjes zijn het fijnst, de bovenste het dikst: die brengen de voeding. De Nederlandse maker van de belichtingsmachines is ASML.", "The glass between the layers is an insulator, and the connections from one layer to the next are called vias. A modern chip often has more than ten layers of copper. The lowest wires are the finest, the top ones the thickest: they carry the power. The Dutch maker of the exposure machines is ASML."],
      maker: ["Onderin liggen de transistors, daarboven tot vijftien lagen koperbedrading, onderaan dun en bovenaan dik. In totaal zijn het honderden stappen van belichten, etsen, doteren en polijsten, en duurt één wafer enkele maanden.", "At the bottom lie the transistors, above them up to fifteen layers of copper wiring, thin at the bottom and thick at the top. In total there are hundreds of steps of exposure, etching, doping and polishing, and one wafer takes several months."]
    },
    {
      kop: ["Hoe klein is klein?", "How small is small?"],
      tekst: ["Een haar is ongeveer 80 000 nanometer dik. De stroomdeurtjes op een nieuwe chip zijn een paar tientallen nanometer, en de dunste laagjes maar een paar atomen. Op de punt van een speld passen honderden miljoenen stroomdeurtjes. Zichtbaar licht is daar veel te grof voor: je kunt ook geen dun lijntje trekken met een dikke stift. Zelfs met een gewone microscoop zie je ze niet meer.", "A hair is about 80,000 nanometres thick. The valves on a new chip are a few tens of nanometres, and the thinnest layers only a few atoms. Hundreds of millions of valves fit on the head of a pin. Visible light is far too coarse for that: you cannot draw a thin line with a thick marker either. Even with an ordinary microscope you can no longer see them."],
      bouwer: ["Een nanometer is een miljardste meter. Chipfabrieken noemen hun techniek naar een getal zoals 3 nanometer, maar dat is een naam: de echte delen zijn meestal groter.", "A nanometre is a billionth of a metre. Chip factories name their process after a number such as 3 nanometres, but that is a name: the real parts are usually bigger."],
      maker: ["Met de nieuwste technieken haalt men meer dan 100 miljoen stroomdeurtjes per vierkante millimeter. De poort omsluit het kanaal aan drie of vier kanten, zodat zo’n klein stroomdeurtje toch goed dichtgaat.", "With the newest processes more than 100 million valves fit on a square millimetre. The gate wraps around the channel on three or four sides, so that such a small valve still closes properly."]
    },
    {
      kop: ["Testen en inpakken", "Testing and packing"],
      tekst: ["Na alle lagen gaan er naaldjes over elke chip op de plak om te testen of hij werkt. Daarna zaagt de fabriek de plak in losse chips. De goede gaan in een zwart huisje met pootjes of balletjes eronder: dat is het blokje dat jij op je bord prikt. Van een nieuwe soort is in het begin soms de helft nog kapot. Hoe groter de chip, hoe groter de kans dat er net een stofje op ligt.", "After all the layers, tiny needles go over every chip on the wafer to test whether it works. Then the factory saws the wafer into separate chips. The good ones go into a black housing with legs or balls underneath: that is the block you push into your board. With a new type half may still be broken at first. The bigger the chip, the greater the chance that a speck of dust lies on it."],
      bouwer: ["Het deel van de chips op een plak dat goed werkt, heet de opbrengst. Het zwarte huisje beschermt het stukje silicium en verbindt het met dunne gouddraadjes of bolletjes soldeer met de pootjes.", "The share of chips on a wafer that work is called the yield. The black housing protects the piece of silicon and connects it to the legs with thin gold wires or little balls of solder."],
      maker: ["Bij een nieuwe techniek is de opbrengst vaak laag, en hoe groter de chip, hoe groter de kans dat er een stofje of fout in zit. Daarom splitsen fabrikanten grote processors steeds vaker op in kleinere stukjes, die samen in één huisje gaan.", "With a new process the yield is often low, and the bigger the chip, the bigger the chance of a speck or fault in it. That is why manufacturers increasingly split big processors into smaller pieces, which go together into one housing."]
    },
    {
      kop: ["Schoner dan een operatiekamer", "Cleaner than an operating theatre"],
      tekst: ["Eén stofje op een chip is groter dan duizenden stroomdeurtjes samen. Valt het op de verkeerde plek, dan werkt die chip niet. Daarom worden chips gemaakt in een ruimte die veel schoner is dan een operatiekamer. De lucht wordt steeds gefilterd, en mensen dragen een pak van top tot teen. Machines brengen de plakken in dichte doosjes van stap naar stap.", "One speck of dust on a chip is bigger than thousands of transistors together. If it lands in the wrong place, that chip does not work. That is why chips are made in a room that is much cleaner than an operating theatre. The air is filtered all the time, and people wear a suit from head to toe. Machines carry the wafers in closed boxes from step to step."],
      bouwer: ["Zo’n ruimte heet een cleanroom. In gewone lucht zweven per kubieke meter miljoenen stofjes; in een cleanroom voor chips hooguit een paar duizend, en geen enkel groot. Mensen zijn de grootste bron van stof, dus ze dragen pakken, kappen en handschoenen. De plakken reizen in afgesloten bakken, zodat ze bijna nooit gewone lucht zien.", "Such a room is called a cleanroom. In ordinary air millions of specks float per cubic metre; in a cleanroom for chips at most a few thousand, and not a single big one. People are the biggest source of dust, so they wear suits, hoods and gloves. The wafers travel in sealed boxes, so they almost never see ordinary air."],
      maker: ["Fabs werken op ISO 14644-1 klasse 1 tot 5 in de minienvironments rond de wafers; buitenlucht is circa klasse 9. Wafers reizen in afgesloten bakken met stikstofspoeling via een automatisch transportsysteem aan het plafond. De opbrengst volgt bij benadering Y = e^(−D·A): bij defectdichtheid D en chipoppervlak A verliezen grote chips onevenredig veel.", "Fabs run at ISO 14644-1 class 1 to 5 in the mini-environments around the wafers; outside air is about class 9. Wafers travel in sealed pods with nitrogen purging via an automated overhead transport system. Yield roughly follows Y = e^(−D·A): with defect density D and die area A, big chips lose disproportionately much."]
    }
  ],
  proef: {
    w: "shrink",
    kop: ["Proefje: steeds kleiner", "Try it: ever smaller"],
    tekst: ["Schuif door de jaren. Kijk hoeveel stroomdeurtjes er in één processor zitten.", "Slide through the years. See how many valves there are in one processor."],
    opdracht: ["Ga naar een processor met meer dan een miljard stroomdeurtjes.", "Go to a processor with more than a billion valves."]
  },
  vragen: [
    {
      q: ["Zet de stappen om een chip te maken op volgorde.", "Put the steps for making a chip in order."],
      opts: [
        ["Een staaf zuiver silicium in dunne plakken zagen", "Saw a rod of pure silicon into thin slices"],
        ["De plak bedekken met een laagje dat verandert door licht", "Coat the slice with a layer that changes with light"],
        ["Licht door een masker met de tekening schijnen", "Shine light through a mask with the drawing"],
        ["Laag op laag de koperen draadjes erop maken", "Build the copper wires on top, layer by layer"]
      ],
      why: ["Het masker werkt als een stempel voor één laag. Eerst komen de stroomdeurtjes, daarna laag op laag de draadjes ertussen.", "The mask works like a stamp for one layer. First come the valves, then layer by layer the wires between them."],
      kind: "order"
    },
    {
      q: ["Hoeveel stroomdeurtjes had de eerste processor op één chip, in 1971?", "How many valves did the first processor on one chip have, in 1971?"],
      opts: [
        ["Ongeveer 2.300", "About 2,300"],
        ["Ongeveer een miljard", "About a billion"],
        ["Acht", "Eight"],
        ["Ongeveer 230.000", "About 230,000"]
      ],
      a: 0,
      why: ["Vandaag zijn het er tientallen miljarden.", "Today there are tens of billions."]
    },
    {
      q: ["Waarom passen er steeds meer stroomdeurtjes op een chip?", "Why do more and more valves fit on a chip?"],
      opts: [
        ["Ze worden steeds kleiner gemaakt", "They are made smaller and smaller"],
        ["Chips worden zo groot als een boek", "Chips become as big as a book"],
        ["Ze worden op elkaar gestapeld als blokken", "They are stacked like blocks"],
        ["Ze gebruiken geen aansluitingen meer, zodat er ruimte vrijkomt", "They no longer use connections, freeing up space"]
      ],
      a: 0,
      why: ["Met fijner licht teken je kleinere stroomdeurtjes.", "With finer light you draw smaller valves."]
    }
  ],
  kern: [
    ["Een chip begint als een dunne plak zuiver silicium (wafer).", "A chip starts as a thin slice of pure silicon (wafer)."],
    ["Licht door een masker tekent elke laag, zoals een stempel.", "Light through a mask draws each layer, like a stamp."],
    ["Laag op laag komen eerst de stroomdeurtjes en dan de koperen draadjes ertussen.", "Layer by layer come first the valves and then the copper wires between them."]
  ],
  gebouwd: {
    slug: "het-geheime-slot",
    wat: ["In de 74HC08 van het geheime slot zitten vier EN-poorten (AND). Die zijn zo gemaakt.", "The 74HC08 of the secret lock holds four AND gates. They were made like this."]
  }
});
