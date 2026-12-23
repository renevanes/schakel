import { les } from '../../les';

export default les({
  slug: "ai-waar-rekent-ai",
  titel: ["Waar rekent AI, en wat kost het?", "Where does AI calculate, and what does it cost?"],
  doel: ["Ontdek welke AI op je telefoon rekent en welke in een rekencentrum, en wat dat kost aan stroom en privacy.", "Discover which AI calculates on your phone and which in a data centre, and what that costs in electricity and privacy."],
  leer: ["Kleine modellen rekenen op je telefoon: snel, zuinig en privé. Grote modellen draaien in rekencentra vol videokaarten, die veel stroom en koeling vragen.", "Small models calculate on your phone: fast, frugal and private. Large models run in data centres full of graphics cards, which need a lot of electricity and cooling."],
  kaarten: [
    {
      kop: ["Hallen vol videokaarten", "Halls full of graphics cards"],
      tekst: ["Een grote chatbot past niet op je telefoon: hij heeft honderden gigabytes aan gewichten. Hij draait in een rekencentrum, een hal vol computers met videokaarten. Jouw vraag reist over internet daarheen, en het antwoord komt terug. Die computers worden warm en moeten gekoeld worden, soms met water. Zo’n hal staat het liefst dicht bij veel stroom en koel water. Op de kaart staat er vast ook een niet zo ver bij jou vandaan.", "A large chatbot does not fit on your phone: it has hundreds of gigabytes of weights. It runs in a data centre, a hall full of computers with graphics cards. Your question travels over the internet to it, and the answer comes back. Those computers get hot and need cooling, sometimes with water. Such a hall is best placed close to plenty of power and cool water. There is probably one on the map not that far from you either."],
      bouwer: ["Grote modellen draaien op servers met veel GPU’s in een rekencentrum. Elke GPU gebruikt honderden watt. Een groot rekencentrum gebruikt zoveel stroom als een kleine stad, en koeling kost extra stroom of water.", "Large models run on servers with many GPUs in a data centre. Each GPU uses hundreds of watts. A large data centre uses as much electricity as a small town, and cooling costs extra electricity or water."],
      maker: ["Een AI-server met acht GPU’s gebruikt al gauw 10 kilowatt. Rekencentra gebruikten in 2024 ongeveer 1,5 procent van alle stroom ter wereld; het Internationaal Energieagentschap verwacht dat dit voor 2030 ongeveer verdubbelt, vooral door AI.", "An AI server with eight GPUs easily uses 10 kilowatts. Data centres used about 1.5 percent of all electricity in the world in 2024; the International Energy Agency expects this to roughly double by 2030, mainly because of AI."]
    },
    {
      kop: ["Klein en slim op je telefoon", "Small and smart on your phone"],
      tekst: ["Je gezicht herkennen of foto’s met een hond vinden, dat doet je telefoon zelf. Daarvoor zit er een klein model op, met ingekorte getallen (kwantisatie) zodat het weinig ruimte en stroom kost. Je foto’s gaan dan nergens heen. Dat is sneller, werkt zonder internet en is beter voor je privacy. Je kunt het testen: zet je telefoon in vliegtuigstand en probeer het. Wat het dan nog doet, rekent hij zelf uit; wat stilvalt, gebeurde ergens anders.", "Recognising your face or finding photos with a dog, your phone does that itself. It has a small model for that, with shortened numbers (quantisation) so it costs little space and electricity. Your photos then go nowhere. That is faster, works without internet and is better for your privacy. You can test it: put your phone in flight mode and try. What still works then it calculates itself; what falls silent happened somewhere else."],
      bouwer: ["Telefoons hebben een eigen AI-rekenblok (NPU) voor kleine modellen. Door kwantiseren nemen de gewichten maar 8 of 4 bits in. Omdat er geen gegevens naar een server gaan, blijft je informatie op je eigen apparaat.", "Phones have their own AI arithmetic block (NPU) for small models. Through quantising the weights take only 8 or 4 bits. Because no data goes to a server, your information stays on your own device."],
      maker: ["Een NPU haalt enkele tientallen biljoenen bewerkingen per seconde bij een paar watt. Modellen van een paar miljard parameters passen gekwantiseerd in enkele gigabytes en draaien lokaal; grotere taken gaan alsnog naar de cloud.", "An NPU reaches a few dozen trillion operations per second at a few watts. Models of a few billion parameters fit in a few gigabytes when quantised and run locally; larger tasks still go to the cloud."]
    },
    {
      kop: ["Leren kost meer dan gebruiken", "Learning costs more than using"],
      tekst: ["Een groot model trainen kost weken rekenen op duizenden videokaarten, dat gebeurt één keer per versie. Daarna stellen miljoenen mensen er vragen aan. Eén vraag kost weinig, maar samen tellen ze flink op. Daarom is het slim om AI te gebruiken als het echt helpt. Het is als een brug bouwen en er daarna overheen rijden: het bouwen is het zwaarst, maar bij genoeg auto’s kost het rijden uiteindelijk meer. Dat punt is bij populaire chatbots al na een paar maanden bereikt.", "Training a large model costs weeks of calculation on thousands of graphics cards, once per version. After that millions of people ask it questions. One question costs little, but together they add up. That is why it is smart to use AI when it really helps. It is like building a bridge and then driving over it: building is the heaviest, but with enough cars the driving costs more in the end. With popular chatbots that point is reached after just a few months."],
      bouwer: ["Training is één grote rekenklus per modelversie. Gebruik (inferentie) kost per vraag weinig, maar gebeurt miljarden keren. Langere antwoorden, plaatjes en filmpjes maken kost meer rekenwerk dan een korte vraag.", "Training is one big calculation job per model version. Use (inference) costs little per question, but happens billions of times. Longer answers, pictures and videos cost more computation than a short question."],
      maker: ["Trainen kost ongeveer 6 · N · D bewerkingen, gebruik ongeveer 2 · N per token. Bij veel gebruikers is de totale inferentie over de levensduur van een model vaak groter dan de training. Kleinere, gespecialiseerde modellen besparen daarom veel.", "Training costs about 6 · N · D operations, use about 2 · N per token. With many users the total inference over a model’s lifetime is often larger than the training. Smaller, specialised models therefore save a lot."]
    },
    {
      kop: ["Reken het na: hoe groot is een model?", "Work it out: how big is a model?"],
      tekst: ["Een model met 70 miljard gewichten, elk 2 bytes groot, is 140 miljard bytes: 140 gigabyte. Een telefoon heeft vaak 8 gigabyte werkgeheugen. Dat past dus nergens. Een klein model met 3 miljard gewichten van een halve byte is 1,5 gigabyte. Dat past wel. Daarom draaien kleine modellen op je telefoon en grote in een rekencentrum. Er zit ook iets tussenin: laptops.", "A model with 70 billion weights, each 2 bytes big, is 140 billion bytes: 140 gigabytes. A phone often has 8 gigabytes of working memory. So that does not fit anywhere. A small model with 3 billion weights of half a byte each is 1.5 gigabytes. That does fit. That is why small models run on your phone and big ones in a data centre. There is something in between too: laptops."],
      bouwer: ["Geheugen voor de gewichten = aantal parameters × bytes per parameter. Met 16 bits is dat 2 bytes, met 4 bits een halve byte. Daarbij komt nog geheugen voor het gesprek. Het hele model moet in het werkgeheugen van de chip passen om snel te zijn.", "Memory for the weights = number of parameters × bytes per parameter. With 16 bits that is 2 bytes, with 4 bits half a byte. On top of that comes memory for the conversation. The whole model has to fit in the chip’s working memory to be fast."],
      maker: ["Bij genereren moet voor elk token het hele model uit het geheugen gelezen worden. De snelheid hangt daarom vooral af van de geheugenbandbreedte: een videokaart met 3 terabyte per seconde haalt met 140 gigabyte aan gewichten hooguit zo’n 20 tokens per seconde per gesprek, tenzij je veel gesprekken tegelijk bundelt.", "When generating, the whole model has to be read from memory for every token. So the speed depends mostly on the memory bandwidth: a graphics card with 3 terabytes per second manages at most about 20 tokens per second per conversation with 140 gigabytes of weights, unless you batch many conversations together."]
    },
    {
      kop: ["Hoeveel stroom is een vraag?", "How much power is a question?"],
      tekst: ["Schattingen voor één vraag aan een chatbot lopen uiteen van ongeveer 0,3 tot 3 wattuur. Dat is zoiets als een ledlamp een paar minuten laten branden. Eén vraag is dus weinig. Maar honderden miljoenen vragen per dag tellen op, net als het trainen. Lange antwoorden, plaatjes en filmpjes kosten veel meer dan een korte vraag. Een waterkoker gebruikt meer dan een hele middag vragen.", "Estimates for one question to a chatbot range from about 0.3 to 3 watt-hours. That is about the same as leaving an LED bulb on for a few minutes. So one question is little. But hundreds of millions of questions a day add up, just like the training. Long answers, pictures and videos cost much more than a short question. A kettle uses more than a whole afternoon of questions."],
      bouwer: ["Het stroomverbruik per vraag hangt af van de grootte van het model, de lengte van het antwoord en hoe efficiënt het rekencentrum is. Daarbij komt koeling, soms met water. Rekencentra gebruiken samen ongeveer 1 tot 2 procent van alle stroom ter wereld, en AI is een snel groeiend deel daarvan.", "The power use per question depends on the size of the model, the length of the answer and how efficient the data centre is. Cooling comes on top, sometimes with water. Data centres together use about 1 to 2 percent of all electricity in the world, and AI is a fast-growing part of that."],
      maker: ["Rekencentra drukken hun efficiëntie uit in PUE (power usage effectiveness): totale stroom gedeeld door stroom voor de computers, vaak 1,1 tot 1,5. De energie per token daalt met elke nieuwe generatie chips, maar het totale gebruik stijgt omdat er veel meer gevraagd wordt.", "Data centres express their efficiency as PUE (power usage effectiveness): total power divided by power for the computers, often 1.1 to 1.5. The energy per token falls with every new generation of chips, but total use rises because much more is being asked."]
    },
    {
      kop: ["Waarom videokaarten?", "Why graphics cards?"],
      tekst: ["Een gewone processor heeft een paar tot enkele tientallen rekenkernen. Elke kern is slim en snel, en doet steeds iets anders. Een videokaart heeft duizenden kleine rekenkernen die allemaal tegelijk dezelfde soort som doen. Voor een plaatje op je scherm is dat handig, en voor een neuraal netwerk ook: dat is vooral heel veel keersommen die op elkaar lijken.", "An ordinary processor has a few to several dozen cores. Each core is clever and fast, and keeps doing something different. A graphics card has thousands of small cores that all do the same kind of sum at the same time. For a picture on your screen that is handy, and for a neural network too: that is mostly a huge number of multiplications that look alike."],
      bouwer: ["Een netwerk rekenen is vooral rijen getallen met elkaar vermenigvuldigen en optellen. Die sommen hangen niet van elkaar af, dus ze kunnen tegelijk. De duizenden kernen van een videokaart doen dat parallel, en daardoor veel sneller dan een processor.", "Calculating a network is mostly multiplying rows of numbers and adding them up. Those sums do not depend on each other, so they can happen at once. The thousands of cores of a graphics card do that in parallel, and so much faster than a processor."],
      maker: ["Matrixvermenigvuldiging is massaal parallel. Een gpu heeft duizenden eenvoudige kernen plus speciale tensorkernen die kleine matrixblokken in één stap vermenigvuldigen, vaak in 16-bits of 8-bits getallen. Daarnaast is de geheugenbandbreedte veel groter dan bij een cpu.", "Matrix multiplication is massively parallel. A GPU has thousands of simple cores plus special tensor cores that multiply small matrix blocks in one step, often in 16-bit or 8-bit numbers. On top of that the memory bandwidth is much larger than for a CPU."]
    },
    {
      kop: ["Bijna alle stroom wordt warmte", "Almost all power becomes heat"],
      tekst: ["Vrijwel alle stroom die een computer gebruikt, wordt uiteindelijk warmte. Een kast vol AI-servers kan meer dan 40 kilowatt gebruiken. Dat is zoveel als 20 waterkokers die steeds aanstaan. Gewone ventilatoren kunnen dat niet meer wegblazen. Daarom lopen er in nieuwe rekencentra buisjes met water langs de chips, die de warmte afvoeren naar buiten.", "Practically all the power a computer uses ends up as heat. A cabinet full of AI servers can use more than 40 kilowatts. That is as much as 20 kettles that are always on. Ordinary fans can no longer blow that away. That is why new data centres have little water pipes running past the chips, carrying the heat outside."],
      heel: ['bouwer'], bouwer: ["Een waterkoker gebruikt ongeveer 2 kilowatt, dus 40 kilowatt is 20 waterkokers. Water neemt veel meer warmte op dan lucht. Met vloeistofkoeling op de chips kunnen er meer servers in één kast, en soms wordt de warmte gebruikt om huizen te verwarmen.", "A kettle uses about 2 kilowatts, so 40 kilowatts is 20 kettles. Water absorbs much more heat than air. With liquid cooling on the chips more servers fit in one cabinet, and sometimes the heat is used to warm homes."],
      maker: ["Het vermogen per rack stijgt met AI-servers van zo’n 10 naar 40 tot meer dan 100 kilowatt. Direct-to-chip vloeistofkoeling voert die warmte af.", "Power per rack rises with AI servers from about 10 to 40 to more than 100 kilowatts. Direct-to-chip liquid cooling removes that heat."]
    }
  ],
  proef: {
    w: "waarrekent",
    kop: ["Telefoon of rekencentrum?", "Phone or data centre?"],
    tekst: ["Kies bij elk voorbeeld waar het rekenwerk meestal gebeurt.", "For each example, choose where the calculation usually happens."],
    opdracht: ["Zet alle vijf de voorbeelden op de goede plek.", "Put all five examples in the right place."]
  },
  vragen: [
    {
      q: ["Waarom draait een grote chatbot niet op je telefoon?", "Why does a large chatbot not run on your phone?"],
      opts: [
        ["Hij heeft veel te veel gewichten", "It has far too many weights"],
        ["Telefoons kunnen geen tekst tonen", "Phones cannot show text"],
        ["Hij is verboden op telefoons", "It is forbidden on phones"],
        ["Telefoons hebben geen chips", "Phones have no chips"]
      ],
      a: 0,
      why: ["Honderden gigabytes passen niet in het geheugen van een telefoon.", "Hundreds of gigabytes do not fit in a phone’s memory."]
    },
    {
      q: ["Wat is een voordeel als AI op je telefoon zelf rekent?", "What is an advantage when AI calculates on your phone itself?"],
      opts: [
        ["Je gegevens hoeven nergens heen", "Your data does not have to go anywhere"],
        ["Het model wordt vanzelf groter", "The model gets bigger by itself"],
        ["Je telefoon wordt nooit warm", "Your phone never gets warm"],
        ["Het werkt alleen met internet", "It only works with internet"]
      ],
      a: 0,
      why: ["Lokaal rekenen is snel, werkt offline en houdt je foto’s bij jou.", "Calculating locally is fast, works offline and keeps your photos with you."]
    },
    {
      q: ["Wat kost bij een populair model samen vaak het meest stroom?", "What often costs the most electricity together for a popular model?"],
      opts: [
        ["Alle vragen van alle gebruikers bij elkaar", "All questions from all users together"],
        ["Het aanzetten van alle computers in het rekencentrum", "Switching on all the computers in the data centre"],
        ["Het opladen van jouw telefoon na elke vraag", "Charging your phone after every question"],
        ["Het typen van je vraag", "Typing your question"]
      ],
      a: 0,
      why: ["Eén vraag is weinig, maar miljarden vragen tellen op.", "One question is little, but billions of questions add up."]
    }
  ],
  kern: [
    ["Kleine modellen rekenen op je telefoon: snel, zuinig en privé.", "Small models run on your phone: fast, efficient and private."],
    ["Grote modellen draaien in rekencentra vol videokaarten, die veel stroom en koeling vragen.", "Big models run in data centres full of graphics cards, which need lots of power and cooling."],
    ["Trainen kost veel meer dan één vraag beantwoorden, maar al die vragen samen tellen ook op.", "Training costs far more than answering one question, but all those questions together add up too."]
  ]
});
