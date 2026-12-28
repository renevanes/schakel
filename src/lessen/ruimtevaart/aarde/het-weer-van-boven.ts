import { les } from '../../les.ts';

export default les({
  slug: "ruimte-het-weer-van-boven",
  titel: ["Het weer van boven", "The weather from above"],
  doel: ["Ontdek hoe weersatellieten wolken zien, ook ’s nachts, en hoe dat in de weersverwachting komt.", "Discover how weather satellites see clouds, even at night, and how that ends up in the weather forecast."],
  leer: ["Weersatellieten kijken van twee hoogtes naar de aarde. Hoog boven de evenaar hangt er een stil boven Europa en maakt elke paar minuten een nieuw beeld. Laag over de polen vliegen andere die de hele aarde scherp opmeten. Ze kijken met licht, met warmte en naar waterdamp. Weermodellen rekenen met al die metingen de verwachting uit.", "Weather satellites look at the Earth from two heights. High above the equator one hangs still over Europe and makes a new picture every few minutes. Low over the poles others fly that measure the whole Earth sharply. They look with light, with heat and at water vapour. Weather models use all those measurements to work out the forecast."],
  kaarten: [
    {
      kop: ["Een satelliet die stil boven Europa hangt", "A satellite that hangs still above Europe"],
      tekst: ["Op 36.000 kilometer hoogte boven de evenaar draait een satelliet precies even snel rond als de aarde zelf. Vanaf de grond lijkt hij stil te staan. De Europese weersatelliet Meteosat hangt daar en ziet steeds dezelfde helft van de aarde, met Europa en Afrika. Zo kan hij elke tien minuten een nieuw beeld maken. Zet die beelden achter elkaar en je ziet de wolken draaien, groeien en verdwijnen.", "At 36,000 kilometres above the equator a satellite goes round exactly as fast as the Earth itself turns. From the ground it seems to stand still. The European weather satellite Meteosat hangs there and always sees the same half of the Earth, with Europe and Africa. That way it can make a new picture every ten minutes. Put those images one after another and you see the clouds turn, grow and disappear."],
      bouwer: ["Zo’n satelliet in een geostationaire baan is goed om buien en stormen te volgen terwijl ze ontstaan. Van Europa maakt de nieuwste Meteosat zelfs om de paar minuten een beeld. Het nadeel is de afstand: de polen ziet hij schuin en wazig.", "Such a satellite in a geostationary orbit is good for following showers and storms while they form. Of Europe the newest Meteosat even makes a picture every few minutes. The drawback is the distance: it sees the poles at a slant and blurred."],
      maker: ["Meteosat hangt recht boven de Golf van Guinee, voor de kust van Afrika. Voor de rest van de wereld hangen Amerikaanse, Japanse en Chinese weersatellieten op andere plekken boven de evenaar. Samen zien ze de hele aarde, behalve de polen.", "Meteosat hangs right above the Gulf of Guinea, off the coast of Africa. For the rest of the world, American, Japanese and Chinese weather satellites hang at other spots above the equator. Together they see the whole Earth, except the poles."]
    },
    {
      kop: ["Laag over de polen", "Low over the poles"],
      tekst: ["Andere weersatellieten vliegen veel lager, op zo’n 800 kilometer, in een baan over de Noordpool en de Zuidpool: een poolbaan. Onder hen draait de aarde verder. Zo komt elke plek op aarde twee keer per dag onder zo’n satelliet door, en ziet hij alles van dichtbij en scherp. De twee soorten vullen elkaar aan. De hoge ziet alles steeds, maar van ver. De lage ziet elke plek maar even, maar met veel detail, ook de polen, die de hoge bijna niet kan zien.", "Other weather satellites fly much lower, at about 800 kilometres, in an orbit over the North Pole and the South Pole: a polar orbit. Beneath them the Earth keeps turning. That way every place on Earth passes under such a satellite twice a day, and it sees everything close up and sharp. The two kinds complement each other. The high one sees everything all the time, but from afar. The low one sees each place only briefly, but in great detail, including the poles, which the high one can hardly see."],
      bouwer: ["Zo’n poolbaan duurt ongeveer 100 minuten per rondje, dus zo’n veertien rondjes per dag. Deze satellieten meten niet alleen wolken, maar ook de temperatuur en het vocht op allerlei hoogtes in de lucht, laag voor laag.", "Such a polar orbit takes about 100 minutes per lap, so about fourteen laps a day. These satellites measure not only clouds, but also the temperature and moisture at all kinds of heights in the air, layer by layer."],
      maker: ["De baan is zonsynchroon: hij draait een klein beetje mee met de aarde om de zon, zodat de satelliet elke plek op dezelfde tijd van de dag passeert. De Europese Metop-satellieten komen ’s ochtends rond half tien over; Amerikaanse satellieten ’s middags. Samen vullen ze elkaar aan.", "The orbit is sun-synchronous: it turns a little along with the Earth around the Sun, so the satellite passes every place at the same time of day. The European Metop satellites come over in the morning around half past nine; American satellites in the afternoon. Together they complement each other."]
    },
    {
      kop: ["Wolken zien in het donker", "Seeing clouds in the dark"],
      tekst: ["Een gewone camera ziet ’s nachts niets. Daarom kijkt een weersatelliet ook naar warmtestraling (infrarood). Alles straalt warmte uit, ook wolken. Hoge wolken zijn heel koud en lichten op een warmtebeeld fel op, terwijl de warme grond donker blijft. Zo zie je dag en nacht waar de buien zitten. Een warmtecamera op een huis werkt hetzelfde: daar zie je juist waar warmte door de ramen lekt.", "An ordinary camera sees nothing at night. That is why a weather satellite also looks at heat radiation (infrared). Everything gives off heat, clouds too. High clouds are very cold and show up brightly on a heat picture, while the warm ground stays dark. That way you see where the showers are, day and night. A thermal camera pointed at a house works the same way: there you see where heat leaks out through the windows."],
      bouwer: ["Hoe kouder de top van een wolk, hoe hoger hij reikt. Een buienwolk die tot 12 kilometer hoog groeit, heeft een top van min 50 graden. Zo’n koude, snel groeiende vlek is een teken van onweer en hagel.", "The colder the top of a cloud, the higher it reaches. A shower cloud that grows to 12 kilometres high has a top of minus 50 degrees. Such a cold, fast-growing patch is a sign of thunder and hail."],
      maker: ["Een satelliet meet in een tiental smalle kleurbanden. Rond 11 micrometer laat de lucht warmtestraling goed door: daar zie je de temperatuur van wolkentoppen en grond. Rond 6 micrometer houdt waterdamp de straling juist tegen: daar zie je hoe vochtig de hoge lucht is, ook waar geen wolk is.", "A satellite measures in about ten narrow colour bands. Around 11 micrometres the air lets heat radiation through well: there you see the temperature of cloud tops and ground. Around 6 micrometres water vapour holds the radiation back: there you see how moist the high air is, even where there is no cloud."]
    },
    {
      kop: ["Van meting naar weersverwachting", "From measurement to weather forecast"],
      tekst: ["Een satellietbeeld is nog geen weersverwachting. Een weermodel is een rekenprogramma dat de lucht verdeelt in miljoenen blokjes en uitrekent hoe die de komende dagen veranderen. Het begint bij een zo goed mogelijk beeld van nu, en het grootste deel van die metingen komt van satellieten. Een klein foutje aan het begin groeit elke dag. Daarom klopt morgen bijna altijd, en is over twee weken vooral een gok.", "A satellite picture is not yet a weather forecast. A weather model is a computer program that divides the air into millions of little blocks and works out how they change over the coming days. It starts from the best possible picture of now, and most of those measurements come from satellites. A small error at the start grows every day. That is why tomorrow is nearly always right, and two weeks ahead is mostly a guess."],
      bouwer: ["Een supercomputer rekent het model een paar keer per dag opnieuw door. Hoe beter de begintoestand, hoe langer de verwachting klopt. Een verwachting voor vijf dagen is nu ongeveer even goed als een verwachting voor drie dagen dertig jaar geleden.", "A supercomputer runs the model again a few times a day. The better the starting state, the longer the forecast stays right. A forecast for five days is now about as good as a forecast for three days was thirty years ago."],
      maker: ["Het Europese weercentrum in Reading en Bologna verwerkt elke dag tientallen miljoenen metingen. Ruim 90 procent komt van satellieten. Het model zoekt de begintoestand die het best past bij alle metingen samen, en rekent daarna vijftig licht verschillende versies door om te zien hoe zeker de verwachting is.", "The European weather centre in Reading and Bologna processes tens of millions of measurements every day. Over 90 percent come from satellites. The model looks for the starting state that best fits all the measurements together, and then runs fifty slightly different versions to see how certain the forecast is."]
    },
    {
      kop: ["Een voorbeeld: satelliet of buienradar?", "An example: satellite or rain radar?"],
      tekst: ["De buienradar in je app komt niet van een satelliet. Radars op de grond, zoals die van het Nederlandse weerinstituut in Den Helder en Herwijnen, sturen radiogolven de lucht in en vangen de echo van regendruppels op. Een satelliet ziet wolken van boven, maar niet of er regen uit valt. Samen geven ze het hele beeld. Kijk dus voor het volgende uur naar de radar, en voor morgen naar de verwachting.", "The rain radar in your app does not come from a satellite. Radars on the ground, such as those of the Dutch weather service in Den Helder and Herwijnen, send radio waves into the sky and catch the echo from raindrops. A satellite sees clouds from above, but not whether rain is falling from them. Together they give the whole picture. So for the next hour look at the radar, and for tomorrow at the forecast."],
      bouwer: ["Een weerradar draait rond en meet hoe sterk de echo is: grote druppels en hagel kaatsen meer terug dan motregen. Boven zee en ver weg is er geen radar, en daar helpt de satelliet om een storm aan te zien komen.", "A weather radar turns round and measures how strong the echo is: big drops and hail reflect more than drizzle. Over the sea and far away there is no radar, and there the satellite helps to see a storm coming."],
      maker: ["De radar meet om de vijf minuten tot zo’n 200 kilometer ver. Een buienradar voor de komende twee uur schuift de laatste beelden gewoon door in de richting van de wind. Daarom klopt hij goed voor buien die al bestaan, maar mist hij een bui die net ontstaat.", "The radar measures every five minutes up to about 200 kilometres away. A rain forecast for the next two hours simply shifts the latest pictures on in the direction of the wind. That is why it works well for showers that already exist, but misses a shower that is just forming."]
    },
    {
      kop: ["Wind meten vanuit de ruimte", "Measuring wind from space"],
      tekst: ["Wind zie je niet, dus kan een camera hem niet fotograferen. Toch is wind heel belangrijk voor een weersverwachting. Een slimme manier: kijk naar wolken op twee beelden kort na elkaar. Hoe ver is die wolk opgeschoven? Dat is de wind op die hoogte. Waar geen wolken zijn, schoot een Europese satelliet een laser naar beneden en mat hoe de lucht het licht terugkaatst.", "You cannot see wind, so a camera cannot photograph it. Yet wind is very important for a weather forecast. A clever way: look at clouds in two images taken shortly after each other. How far has that cloud moved? That is the wind at that height. Where there are no clouds, a European satellite fired a laser downwards and measured how the air reflected the light."],
      bouwer: ["Bewegende lucht verandert de kleur van het teruggekaatste licht een heel klein beetje, net als bij een ambulance die voorbij rijdt. Uit die verschuiving reken je de snelheid van de wind uit, ook boven oceanen waar weinig andere metingen zijn.", "Moving air changes the colour of the reflected light a tiny bit, just like with an ambulance driving past. From that shift you calculate the speed of the wind, also above oceans where there are few other measurements."],
      maker: ["De Europese satelliet Aeolus (2018 tot 2023) had een ultraviolette Doppler-lidar en mat windprofielen tot zo’n 30 kilometer hoogte. Weerinstituten zagen hun verwachtingen meetbaar verbeteren, vooral boven de tropen en de oceanen. Wolkverplaatsing uit opeenvolgende beelden heet atmospheric motion vectors en wordt al tientallen jaren gebruikt.", "The European satellite Aeolus (2018 to 2023) carried an ultraviolet Doppler lidar and measured wind profiles up to about 30 kilometres high. Weather services saw their forecasts measurably improve, especially over the tropics and the oceans. Cloud movement from successive images is called atmospheric motion vectors and has been used for decades."]
    },
    {
      kop: ["Bliksem van boven", "Lightning from above"],
      tekst: ["Een nieuwe Europese weersatelliet kan ook bliksem zien, overdag en ’s nachts. Hij telt de flitsen boven heel Europa en Afrika, meer dan honderd keer per seconde. Een onweersbui die snel meer bliksem krijgt, wordt vaak heftiger. Zo kan het weerinstituut eerder waarschuwen voor hagel, harde windstoten of zware regen, ook boven zee waar geen bliksemmeters staan.", "A new European weather satellite can also see lightning, by day and by night. It counts the flashes over all of Europe and Africa, more than a hundred times per second. A thunderstorm that quickly gets more lightning often becomes more violent. That way the weather service can warn earlier about hail, strong gusts or heavy rain, also above the sea where there are no lightning sensors."],
      bouwer: ["Overdag is een bliksemflits naast het zonlicht op de wolken nauwelijks te zien. De camera kijkt daarom naar één heel smalle kleur die bliksem sterk uitzendt, en vergelijkt elk beeld met het vorige. Alleen wat plotseling oplicht telt.", "During the day a lightning flash is hardly visible next to sunlight on the clouds. The camera therefore looks at one very narrow colour that lightning emits strongly, and compares each image with the previous one. Only what suddenly lights up counts."],
      maker: ["Dit is de Lightning Imager op Meteosat Third Generation (MTG-I1, gelanceerd in 2022). Hij kijkt op 777,4 nanometer, een lijn van zuurstof, en neemt zo’n 1000 beelden per seconde. Op de satelliet worden de achtergrond afgetrokken en alleen de veranderde pixels doorgestuurd, anders zou de hoeveelheid gegevens veel te groot zijn.", "This is the Lightning Imager on Meteosat Third Generation (MTG-I1, launched in 2022). It looks at 777.4 nanometres, a line of oxygen, and takes about 1000 images per second. On board the background is subtracted and only the changed pixels are sent, otherwise the amount of data would be far too large."]
    }
  ],
  proef: {
    w: "ruimte-weer",
    kop: ["Proefje: welke satelliet past?", "Try it: which satellite fits?"],
    tekst: ["Een satelliet die stil boven Europa hangt of een satelliet laag over de polen: welke past bij elke taak?", "A satellite hanging still above Europe or a satellite low over the poles: which fits each task?"],
    opdracht: ["Kies bij elke taak de satelliet die het best past.", "Choose for each task the satellite that fits best."]
  },
  vragen: [
    {
      q: ["Hoe ziet een weersatelliet ’s nachts waar de wolken zitten?", "How does a weather satellite see where the clouds are at night?"],
      opts: [
        ["Met een lamp die de wolken verlicht", "With a lamp that lights up the clouds"],
        ["Hij meet hoe koud de wolken zijn", "It measures how cold the clouds are"],
        ["Hij hoort de regen vallen", "It hears the rain falling"],
        ["Hij wacht tot de maan schijnt", "It waits until the Moon shines"]
      ],
      a: 1,
      why: ["Alles straalt warmte uit. Koude wolkentoppen lichten op tegen de warmere grond.", "Everything gives off heat. Cold cloud tops stand out against the warmer ground."]
    },
    {
      q: ["Waarom heb je naast de satelliet boven Europa ook satellieten laag over de polen?", "Why do you need satellites low over the poles as well as the one above Europe?"],
      opts: [
        ["Die zijn goedkoper om te lanceren", "Those are cheaper to launch"],
        ["De hoge satelliet werkt alleen overdag", "The high satellite only works by day"],
        ["Zij komen overal dichtbij, ook bij de polen", "They come close everywhere, the poles too"],
        ["Zij maken elke minuut een beeld van Europa", "They make a picture of Europe every minute"]
      ],
      a: 2,
      why: ["De hoge satelliet ziet de polen schuin en wazig. Een lage satelliet in een poolbaan komt twee keer per dag overal overheen.", "The high satellite sees the poles at a slant and blurred. A low satellite in a polar orbit passes over everywhere twice a day."]
    },
    {
      q: ["Waar komt de buienradar in je weerapp vandaan?", "Where does the rain radar in your weather app come from?"],
      opts: [
        ["Van radars op de grond die regendruppels zien", "From radars on the ground that see raindrops"],
        ["Van een camera op het ruimtestation", "From a camera on the space station"],
        ["Van regenmeters in tuinen", "From rain gauges in gardens"],
        ["Van de satelliet boven Europa", "From the satellite above Europe"]
      ],
      a: 0,
      why: ["Een weerradar vangt de echo van regendruppels. Een satelliet ziet wolken, maar niet of er regen uit valt.", "A weather radar catches the echo from raindrops. A satellite sees clouds, but not whether rain falls from them."]
    }
  ],
  kern: [
    ["Een weersatelliet hoog boven de evenaar ziet steeds dezelfde helft van de aarde; lage satellieten over de polen zien alles scherp.", "A weather satellite high above the equator always sees the same half of the Earth; low satellites over the poles see everything sharply."],
    ["Met warmtestraling zie je wolken ook ’s nachts; koude toppen betekenen hoge buienwolken.", "With heat radiation you see clouds at night too; cold tops mean tall shower clouds."],
    ["Een weermodel begint bij metingen van nu, en de meeste komen van satellieten.", "A weather model starts from measurements of now, and most of them come from satellites."]
  ]
});
