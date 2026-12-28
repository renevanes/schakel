import { les } from '../../les.ts';

export default les({
  slug: "ruimte-waarom-een-raket-in-stukken-gaat",
  titel: ["Waarom een raket in stukken gaat", "Why a rocket goes in pieces"],
  doel: ["Ontdek waarom een raket bijna helemaal uit brandstof bestaat, en waarom hij onderweg delen afwerpt.", "Discover why a rocket consists almost entirely of fuel, and why it drops parts along the way."],
  leer: ["Brandstof moet zelf ook mee omhoog, en dat kost weer brandstof. Daarom is een raket voor 90 procent brandstof. Door lege tanks en motoren af te werpen, hoeft de raket geen dood gewicht mee te slepen.", "Fuel has to go up too, and that costs fuel again. That is why a rocket is 90 percent fuel. By dropping empty tanks and engines, the rocket does not have to drag dead weight along."],
  kaarten: [
    {
      kop: ["Brandstof voor de brandstof", "Fuel for the fuel"],
      tekst: ["Wil je harder gaan, dan heb je meer brandstof nodig. Maar die extra brandstof maakt de raket zwaarder, dus heb je nog meer brandstof nodig om hem te tillen. Zo wordt een raket steeds groter, terwijl de lading bovenin klein blijft. Het is als een lange tocht waarbij je al je eten zelf draagt. Neem je meer mee, dan word je sneller moe en heb je ook meer nodig. Op een gegeven moment helpt extra eten bijna niet meer.", "If you want to go faster, you need more fuel. But that extra fuel makes the rocket heavier, so you need even more fuel to lift it. That is how a rocket keeps getting bigger, while the cargo at the top stays small. It is like a long hike on which you carry all your own food. If you take more, you get tired sooner and need more as well. At some point extra food hardly helps any more."],
      bouwer: ["Konstantin Tsiolkovski schreef dit in 1903 op in de raketvergelijking. Die zegt hoeveel snelheid een raket kan maken uit de snelheid van zijn gas en hoe zwaar hij vol en leeg is. Elke extra stap snelheid kost meer brandstof dan de vorige.", "Konstantin Tsiolkovsky wrote this down in 1903 in the rocket equation. It says how much speed a rocket can gain from the speed of its gas and how heavy it is full and empty. Every extra step of speed costs more fuel than the one before."],
      maker: ["De vergelijking is Δv = v_uit · ln(m_vol / m_leeg). Met een gassnelheid van 3,5 km/s en 9,4 km/s nodig voor een lage baan (met verliezen aan lucht en zwaartekracht), moet de volle raket ongeveer 15 keer zo zwaar zijn als de lege. Met één trap lukt dat nauwelijks.", "The equation is Δv = v_out · ln(m_full / m_empty). With a gas speed of 3.5 km/s and 9.4 km/s needed for a low orbit (including losses to air and gravity), the full rocket has to be about 15 times as heavy as the empty one. With one stage that hardly works."]
    },
    {
      kop: ["Lege tanks weggooien", "Throwing away empty tanks"],
      tekst: ["Als een tank leeg is, is het alleen nog gewicht. Daarom bouwen ze raketten in stukken op elkaar. Het onderste stuk brandt eerst en valt dan af. Het volgende stuk begint al hoog en snel, en hoeft die lege tank niet mee te slepen. Elke keer dat er een stuk afvalt, begint er eigenlijk een nieuwe, kleinere raket aan zijn reis. Die staat alleen niet op de grond, maar is al tientallen kilometers hoog en heel hard op weg.", "When a tank is empty, it is only weight. That is why rockets are built in pieces on top of each other. The bottom piece burns first and then drops off. The next piece already starts high and fast, and does not have to drag that empty tank along. Every time a piece drops off, a new, smaller rocket really starts its journey. Only, it is not standing on the ground, but is already tens of kilometres up and going very fast."],
      bouwer: ["Die stukken heten trappen. Een raket met twee of drie trappen haalt veel meer snelheid dan één grote raket met evenveel brandstof. Soms zitten er aan de zijkant nog extra hulpraketten (boosters) die na een paar minuten afvallen.", "Those pieces are called stages. A rocket with two or three stages reaches much more speed than one big rocket with the same amount of fuel. Sometimes there are extra helper rockets (boosters) on the side that drop off after a few minutes."],
      maker: ["Elke trap rekent met zijn eigen vol-leegverhouding, en de snelheden tellen op. De bovenste trap heeft een motor met een grote straalpijp voor in het vacuüm, waar het gas verder kan uitzetten en sneller wordt. Onderste trappen hebben kleinere straalpijpen, die bij luchtdruk beter werken.", "Each stage works with its own full-to-empty ratio, and the speeds add up. The top stage has an engine with a large nozzle for in the vacuum, where the gas can expand further and gets faster. Bottom stages have smaller nozzles, which work better in air pressure."]
    },
    {
      kop: ["Wat er bovenin zit", "What sits at the top"],
      tekst: ["Van een raket van 500.000 kilo komt maar zo’n 15.000 kilo in een baan: een paar procent. Dat is de lading, zoals een satelliet of een capsule met mensen. Een neuskap beschermt hem tegen de wind van de lucht en klapt open zodra de raket boven de lucht is. Elke gram telt dus mee. Makers van satellieten boren gaten in metalen steunen en kiezen de lichtste schroeven, want een kilo minder aan de ene kant is een kilo extra meetapparatuur aan de andere.", "Of a rocket of 500,000 kilos only about 15,000 kilos reaches orbit: a few percent. That is the cargo, like a satellite or a capsule with people. A nose cover protects it from the wind of the air and opens as soon as the rocket is above the air. So every gram counts. Satellite makers drill holes in metal brackets and choose the lightest screws, because a kilo less on one side is a kilo of extra instruments on the other."],
      bouwer: ["De lading heet ook wel het nuttige gewicht. De neuskap (kuip) valt af op ongeveer 110 kilometer. Een satelliet zit vast met veren en ontploffende bouten die hem op het goede moment zachtjes wegduwen.", "The cargo is also called the payload. The nose cover (fairing) drops off at about 110 kilometres. A satellite is held with springs and exploding bolts that push it away gently at the right moment."],
      maker: ["Voor een geostationaire baan is nog eens zo’n 4 km/s extra nodig. Daar haalt dezelfde raket maar een derde van de lading voor een lage baan. Zware satellieten draaien daarom soms zelf maanden lang met een zuinige elektrische motor omhoog: met weinig duw, maar met heel snel gas.", "For a geostationary orbit about another 4 km/s is needed. There the same rocket reaches only a third of the cargo for a low orbit. That is why heavy satellites sometimes spiral up themselves for months with an economical electric engine: with little push, but with very fast gas."]
    },
    {
      kop: ["Weer landen en opnieuw vliegen", "Landing and flying again"],
      tekst: ["Vroeger viel elke trap in zee en was hij weg. Nu keren sommige eerste trappen om, remmen met hun eigen motoren en landen rechtop op een platform of een schip. Na een controle vliegen ze opnieuw, soms wel meer dan dertig keer. Dat scheelt enorm, want de motoren zijn verreweg het duurste deel. Alleen het bovenste stuk gaat meestal nog verloren: dat gaat zo hard dat het bij terugkeer zou verbranden.", "In the past every stage fell into the sea and was gone. Now some first stages turn around, brake with their own engines and land upright on a pad or a ship. After a check they fly again, sometimes more than thirty times. That makes a huge difference, because the engines are by far the most expensive part. Only the top piece is usually still lost: it goes so fast that it would burn up on the way back."],
      bouwer: ["Om te landen houdt de trap wat brandstof over. Kleine roosters bovenaan (gridvinnen) sturen hem door de lucht, en uitklappende poten vangen de landing op. De motor kan heel precies zachter en harder.", "To land, the stage keeps some fuel in reserve. Small grids at the top (grid fins) steer it through the air, and unfolding legs catch the landing. The engine can go softer and harder very precisely."],
      maker: ["Brandstof bewaren voor de landing kost lading: een herbruikbare raket brengt zo’n 30 procent minder omhoog. Dat is het waard omdat de eerste trap het grootste deel van de prijs is. De landing wordt pas tijdens de val uitgerekend, met een rekenmethode die steeds de zuinigste weg naar het platform zoekt.", "Saving fuel for landing costs cargo: a reusable rocket carries about 30 percent less up. It is worth it because the first stage is most of the price. The landing is only calculated during the fall, with a method that keeps searching for the most economical way to the pad."]
    },
    {
      kop: ["Reken het na: hoeveel komt boven?", "Work it out: how much gets up there?"],
      tekst: ["Van 500 000 kilo komt 15 000 kilo in een baan: 15 000 ÷ 500 000 = 3 procent. De andere 97 procent is brandstof, tanks en motoren. Een auto die zo was gebouwd, zou een tank hebben zo groot als een huis, voor één rit. Drie procent klinkt weinig, maar er is geen andere manier om van de aarde af te komen. Alle satellieten, ruimtestations en marswagens die er zijn, waren ooit zo’n klein puntje op een reuzentank.", "Of 500,000 kilos, 15,000 kilos reach orbit: 15,000 ÷ 500,000 = 3 per cent. The other 97 per cent is fuel, tanks and engines. A car built like that would have a tank as big as a house, for a single trip. Three percent sounds little, but there is no other way to leave the earth. All the satellites, space stations and Mars rovers that exist were once such a small tip on a giant tank."],
      bouwer: ["Een raket in één stuk zou bijna niets boven krijgen. Door lege stukken af te werpen, wordt die paar procent mogelijk.", "A rocket in one piece would get almost nothing up there. By dropping empty pieces, those few per cent become possible."],
      maker: ["De raketvergelijking van Tsiolkovski: snelheid erbij = uitstroomsnelheid × ln(volle massa ÷ lege massa). Voor een baan heb je zo’n 9,4 kilometer per seconde nodig; met één trap haal je dat bijna niet, met twee wel.", "Tsiolkovsky’s rocket equation: speed gained = exhaust speed × ln(full mass ÷ empty mass). For orbit you need about 9.4 kilometres per second; with one stage you barely manage, with two you can."]
    },
    {
      kop: ["Drie stukken of twee?", "Three stages or two?"],
      tekst: ["Als in stukken bouwen zo goed werkt, waarom dan niet tien stukken? Omdat elk stuk eigen motoren, tanks, buizen en een manier om los te komen nodig heeft. Dat is extra gewicht, en elk onderdeel kan misgaan. Meestal is twee of drie stukken het beste midden. Voor een reis naar de Maan of verder komt er vaak nog een klein stuk bovenop. Zo is het bouwen van een raket steeds kiezen tussen licht en eenvoudig.", "If building in stages works so well, why not ten stages? Because every stage needs its own engines, tanks, pipes and a way to come loose. That is extra weight, and every part can go wrong. Usually two or three stages is the best middle ground. For a trip to the Moon or further a small stage is often added on top. So building a rocket is always a choice between light and simple."],
      bouwer: ["Het loskomen gaat met kleine explosieve bouten of veren. Daarna moet de volgende motor in gewichtloosheid starten, terwijl de brandstof in de tank rondzweeft. Kleine raketjes geven de trap daarom eerst een duwtje, zodat de brandstof weer onderin zakt.", "Coming loose happens with small explosive bolts or springs. After that the next engine has to start in weightlessness, while the fuel floats around in the tank. Small rocket motors therefore first give the stage a push, so the fuel settles at the bottom again."],
      maker: ["Dit heet trapscheiding (staging). Het rekenvoordeel volgt uit de raketvergelijking: de snelheid die elke trap toevoegt hangt af van de logaritme van zijn massaverhouding. Een lege trap meeslepen verlaagt die verhouding voor de rest van de vlucht. Het duwtje om de brandstof te laten zakken heet ullage-ontsteking.", "This is called staging. The calculation benefit follows from the rocket equation: the speed each stage adds depends on the logarithm of its mass ratio. Dragging along an empty stage lowers that ratio for the rest of the flight. The push to settle the fuel is called an ullage burn."]
    },
    {
      kop: ["Een trap die terugkomt", "A stage that comes back"],
      tekst: ["Een eerste trap die weer landt, moet brandstof overhouden. Die tank is dus niet helemaal leeg als hij loskomt. Hij draait om, remt af boven zee, opent kleine vinnetjes om te sturen en zet vlak boven het platform zijn motor nog één keer aan. Daardoor kan hij wat minder lading omhoog brengen, maar hij kan wel opnieuw vliegen in plaats van in zee te verdwijnen.", "A first stage that lands again has to keep some fuel. So its tank is not completely empty when it comes loose. It turns around, slows down above the sea, opens small fins to steer and fires its engine one last time just above the platform. Because of that it can carry a bit less payload, but it can fly again instead of disappearing into the sea."],
      bouwer: ["De landing duurt maar een paar seconden en gaat helemaal vanzelf. Een computer meet steeds hoogte en snelheid met radar en satellietnavigatie, en rekent uit hoe hard de motor moet duwen om precies op nul snelheid bij de grond te komen.", "The landing takes only a few seconds and is fully automatic. A computer keeps measuring height and speed with radar and satellite navigation, and works out how hard the engine must push to reach exactly zero speed at the ground."],
      maker: ["Hergebruik kost ongeveer een derde tot de helft van de lading die een wegwerpversie zou halen, door de extra brandstof, landingspoten en vinnen. Het loont omdat de eerste trap het duurste stuk is. De landing is een optimaliseringsprobleem dat de boordcomputer meerdere keren per seconde opnieuw oplost: zo min mogelijk brandstof, en precies stilstaan op het platform.", "Reuse costs roughly a third to half of the payload an expendable version would carry, because of the extra fuel, landing legs and fins. It pays off because the first stage is the most expensive part. The landing is an optimisation problem that the flight computer solves again several times per second: as little fuel as possible, and stopping exactly on the platform."]
    }
  ],
  proef: {
    w: "ruimte-trappen",
    kop: ["Wat doet elk deel?", "What does each part do?"],
    tekst: ["Een raket bestaat uit delen op elkaar. Kies bij elk deel wat het doet.", "A rocket consists of parts on top of each other. For each part, choose what it does."],
    opdracht: ["Zet alle vier goed.", "Get all four right."]
  },
  vragen: [
    {
      q: ["Waarom bestaat een raket bijna helemaal uit brandstof?", "Why does a rocket consist almost entirely of fuel?"],
      opts: [
        ["Ook de brandstof zelf moet omhoog, en dat kost brandstof", "The fuel itself must go up too, and that costs fuel"],
        ["Brandstof is goedkoper dan metaal, dus bouwen ze er veel mee", "Fuel is cheaper than metal, so they build a lot with it"],
        ["Brandstof houdt de motoren en de lading lekker koel", "Fuel keeps the engines and the cargo nicely cool"],
        ["Zonder volle tanks zou de raket in elkaar zakken", "Without full tanks the rocket would collapse"]
      ],
      a: 0,
      why: ["Meer brandstof maakt de raket zwaarder, dus heb je nog meer nodig.", "More fuel makes the rocket heavier, so you need even more."]
    },
    {
      q: ["Waarom werpt een raket lege trappen af?", "Why does a rocket drop empty stages?"],
      opts: [
        ["Zo hoeft hij geen dood gewicht mee te slepen", "That way it does not have to drag dead weight along"],
        ["Zo kunnen ze de trappen op aarde terugvinden", "That way they can find the stages on Earth again"],
        ["Lege tanks zouden ontploffen in de ruimte", "Empty tanks would explode in space"],
        ["De trappen zijn nodig om de baan te verlichten", "The stages are needed to light up the orbit"]
      ],
      a: 0,
      why: ["Wat leeg is, levert niets meer. Het kost alleen nog brandstof.", "Whatever is empty delivers nothing any more. It only costs fuel."]
    },
    {
      q: ["Welk deel van een volle raket komt ongeveer in een baan?", "About what part of a full rocket reaches orbit?"],
      opts: [
        ["Een paar procent", "A few percent"],
        ["Ongeveer de helft", "About half"],
        ["Zo’n driekwart", "About three quarters"],
        ["Bijna de hele raket", "Almost the whole rocket"]
      ],
      a: 0,
      why: ["Van 500.000 kilo gaat er zo’n 15.000 kilo de baan in.", "Of 500,000 kilos about 15,000 kilos goes into orbit."]
    }
  ],
  kern: [
    ["Extra brandstof maakt een raket zwaarder, dus elke extra snelheid kost steeds meer brandstof.", "Extra fuel makes a rocket heavier, so every extra bit of speed costs more and more fuel."],
    ["Een raket bestaat uit trappen: een lege trap valt af, zodat de rest geen dood gewicht meesleept.", "A rocket is made of stages: an empty stage drops off, so the rest carries no dead weight."],
    ["Maar een paar procent van de raket komt in een baan; sommige eerste trappen landen en vliegen opnieuw.", "Only a few percent of the rocket reaches orbit; some first stages land and fly again."]
  ]
});
