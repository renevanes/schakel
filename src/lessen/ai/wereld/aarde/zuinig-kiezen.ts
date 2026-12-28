import { les } from '../../../les.ts';

export default les({
  slug: "ai-wereld-zuinig-kiezen",
  titel: ["Zuinig kiezen", "Choosing economically"],
  doel: ["Ontdek wat jij en bedrijven kunnen doen om AI zuiniger te gebruiken, zonder het nut kwijt te raken.", "Discover what you and companies can do to use AI more economically, without losing its usefulness."],
  leer: ["Kies het kleinste hulpmiddel dat de klus goed doet, laat niet onnodig veel maken en vergelijk met wat je anders zou doen. Bedrijven kiezen kleinere modellen, schone stroom en meten hun verbruik.", "Choose the smallest tool that does the job well, do not have more made than necessary and compare with what you would do otherwise. Companies choose smaller models, clean electricity and measure their use."],
  kaarten: [
    {
      kop: ["Vergelijk eerlijk", "Compare fairly"],
      tekst: ["Of AI veel of weinig is, hangt af van waarmee je vergelijkt. Eén vraag aan een chatbot kost minder dan een minuut stofzuigen. Een kwartier video kijken kost meer dan tientallen vragen. Een autoritje naar de bibliotheek om iets op te zoeken kost veel meer. Zet het verbruik dus naast wat je anders zou doen. Je hoeft je dus niet schuldig te voelen over een vraag; het gaat om de gewoonte.", "Whether AI is a lot or a little depends on what you compare it with. One question to a chatbot costs less than a minute of vacuuming. Watching a quarter of an hour of video costs more than dozens of questions. A car trip to the library to look something up costs much more. So put the use next to what you would otherwise do. So you need not feel guilty about a question; it is the habit that counts."],
      bouwer: ["Je eigen verbruik door AI is klein vergeleken met verwarmen, autorijden en vliegen. Het grote verbruik zit in de optelsom van iedereen en in het trainen.", "Your own use through AI is small compared with heating, driving and flying. The big use is in the sum of everyone and in training."],
      maker: ["Een eerlijke vergelijking kijkt naar de hele keten: chips maken, trainen, gebruiken en afval. Studies die alleen naar het moment van de vraag kijken, onderschatten de totale last.", "A fair comparison looks at the whole chain: making chips, training, using and waste. Studies that only look at the moment of the question underestimate the total burden."]
    },
    {
      kop: ["Het kleinste dat werkt", "The smallest that works"],
      tekst: ["Niet elke klus heeft het grootste model nodig. Een spellingscontrole, een korte vertaling of een samenvatting doet een klein model prima, soms gewoon op je telefoon. Een denkmodel dat minutenlang nadenkt, gebruik je alleen voor echt lastige vragen. Veel apps kiezen dat al automatisch, maar je kunt het ook zelf kiezen. Je neemt ook geen vrachtwagen om een brood te halen.", "Not every job needs the biggest model. A spell check, a short translation or a summary is done fine by a small model, sometimes just on your phone. A reasoning model that thinks for minutes you only use for really hard questions. Many apps already choose this automatically, but you can also choose it yourself. You do not take a lorry to fetch a loaf either."],
      bouwer: ["Een klein model op je eigen toestel stuurt niets naar een rekencentrum en gebruikt maar een beetje accu. Vaak is zo’n klein model geleerd om een groot model na te doen (distillatie). Het kan dan minder verschillende dingen, maar die paar wel goed.", "A small model on your own device sends nothing to a data centre and uses only a little battery. Often such a small model learned to imitate a large one (distillation). It can then do fewer different things, but those few it does well."],
      maker: ["Een model dat tien keer kleiner is, kost per vraag ruwweg tien keer minder rekenwerk. Bedrijven sturen vragen daarom eerst naar een klein model en alleen lastige vragen naar een groot.", "A model that is ten times smaller costs roughly ten times less computation per question. That is why companies first send questions to a small model and only hard questions to a large one."]
    },
    {
      kop: ["Niet onnodig veel", "Not unnecessarily much"],
      tekst: ["Laat je honderd plaatjes maken om er één te kiezen, of telkens opnieuw antwoorden omdat je vraag vaag was, dan kost dat veel meer dan nodig. Een duidelijke vraag scheelt rondes. En een filmpje laten maken voor de grap kost meer dan honderden tekstvragen. Bedenk of het echt iets toevoegt. Weet je het antwoord al bijna, zoek het dan gewoon even op. Dat is zuiniger en vaak ook sneller.", "If you have a hundred pictures made to choose one, or keep asking for new answers because your question was vague, that costs much more than needed. A clear question saves rounds. And having a video made as a joke costs more than hundreds of text questions. Consider whether it really adds something. If you almost know the answer, simply look it up. That is thriftier and often faster too."],
      bouwer: ["Beeld en video maken kost per stuk veel meer rekenwerk dan tekst, omdat er veel meer getallen berekend moeten worden.", "Making images and video costs much more computation per item than text, because many more numbers have to be calculated."],
      maker: ["Bij video wordt elk beeldje over vele ontruisstappen berekend. Een paar seconden video kan zoveel energie kosten als honderden tot duizenden tekstantwoorden, afhankelijk van model en lengte.", "With video every frame is calculated over many denoising steps. A few seconds of video can cost as much energy as hundreds to thousands of text answers, depending on model and length."]
    },
    {
      kop: ["Wat bedrijven doen", "What companies do"],
      tekst: ["Bedrijven die AI inzetten, kunnen veel meer verschil maken dan één gebruiker. Ze kiezen een rekencentrum met schone stroom, gebruiken kleinere of afgeslankte modellen en bewaren antwoorden op vragen die vaak terugkomen. En ze meten hoeveel stroom hun AI gebruikt, zodat ze kunnen zien of het zuiniger kan. Vraag er gerust naar als je klant bent: wat mensen vragen, gaan ze ook meten.", "Companies using AI can make much more difference than one user. They choose a data centre with clean electricity, use smaller or slimmed-down models and store answers to questions that come back often. And they measure how much electricity their AI uses, so they can see whether it can be more efficient. Feel free to ask about it as a customer: what people ask about, companies start to measure."],
      bouwer: ["Antwoorden bewaren en opnieuw gebruiken heet cachen. Dan hoeft het model een veelgestelde vraag niet steeds opnieuw uit te rekenen.", "Storing and reusing answers is called caching. Then the model does not have to recalculate a frequently asked question every time."],
      maker: ["Afslanken gebeurt met minder bits per getal en met een klein model dat leert van een groot. Samen met slimmere chips daalt het verbruik per vraag elk jaar sterk, maar het totaal stijgt doordat er veel meer gevraagd wordt.", "Slimming down happens with fewer bits per number and with a small model learning from a large one. Together with smarter chips the use per question falls sharply every year, but the total rises because much more is being asked."]
    },
    {
      kop: ["AI voor het klimaat", "AI for the climate"],
      tekst: ["AI kost energie, maar kan ook helpen besparen. Het voorspelt hoeveel zon- en windstroom er komt, zodat het net beter wordt gebruikt. Het helpt bij het ontwerpen van zuinigere materialen en batterijen. Het spoort lekkende leidingen op. Of AI de aarde per saldo helpt of schaadt, hangt af van waar we het voor gebruiken. Dat kiezen we met elkaar.", "AI costs energy, but can also help save. It predicts how much solar and wind power will come, so the grid is used better. It helps design more efficient materials and batteries. It detects leaking pipes. Whether AI on balance helps or harms the planet depends on what we use it for. We choose that together."],
      bouwer: ["Weersvoorspellingen met AI zijn inmiddels net zo goed als de klassieke, en kosten veel minder rekenwerk. Een rekenkamer vol computers was er uren mee bezig; een getraind model doet het in minuten op één kaart. De metingen zelf blijven wel nodig.", "Weather forecasts with AI are now as good as the classic ones, and cost much less computation. A hall full of computers took hours over it; a trained model does it in minutes on a single card. The measurements themselves are still needed."],
      maker: ["Het Europees weercentrum in Reading draait sinds 2025 een AI-weermodel naast zijn klassieke model. Zo’n voorspelling kost een fractie van de rekentijd van een natuurkundige simulatie.", "The European weather centre in Reading has been running an AI weather model alongside its classic model since 2025. Such a forecast costs a fraction of the computing time of a physical simulation."]
    }
  ],
  proef: {
    w: "ai-wereld-p-zuinig",
    kop: ["Zuinig of niet?", "Economical or not?"],
    tekst: ["Zeven manieren om AI te gebruiken. Is het een zuinige keuze, of kost het onnodig veel?", "Seven ways to use AI. Is it an economical choice, or does it cost unnecessarily much?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom moet je stroomverbruik van AI altijd met iets vergelijken?", "Why must you always compare AI’s electricity use with something?"],
      opts: [
        ["Veel of weinig hangt af van wat je anders doet", "That depends on what you would do instead"],
        ["Stroom heeft geen eenheid", "Electricity has no unit"],
        ["AI gebruikt nooit stroom", "AI never uses electricity"],
        ["Vergelijken is verplicht volgens de Europese wet", "Comparing is required by European law"]
      ],
      a: 0,
      why: ["Eén vraag is minder dan een minuut stofzuigen, maar honderd filmpjes is veel. De vergelijking maakt het duidelijk.", "One question is less than a minute of vacuuming, but a hundred videos is a lot. The comparison makes it clear."]
    },
    {
      q: ["Waarom gebruik je voor een spellingscontrole beter geen groot denkmodel?", "Why is it better not to use a large reasoning model for a spell check?"],
      opts: [
        ["Een klein model doet het even goed en goedkoper", "A small model does it as well, more cheaply"],
        ["Grote modellen kennen geen spelling", "Large models do not know spelling"],
        ["Denkmodellen mogen van de makers geen tekst lezen", "Reasoning models may not read text by their makers’ rules"],
        ["Spelling bestaat niet meer", "Spelling no longer exists"]
      ],
      a: 0,
      why: ["Kies het kleinste hulpmiddel dat de klus goed doet.", "Choose the smallest tool that does the job well."]
    },
    {
      q: ["Wat kunnen bedrijven doen om hun AI zuiniger te maken?", "What can companies do to make their AI more economical?"],
      opts: [
        ["Kleinere modellen gebruiken waar het kan", "Using smaller models where possible"],
        ["Antwoorden op veelgestelde vragen bewaren", "Storing answers to frequent questions"],
        ["Elke vraag naar het grootste model sturen", "Sending every question to the largest model"],
        ["Hun verbruik niet meer meten", "No longer measuring their use"]
      ],
      a: [0, 1],
      why: ["Kleinere modellen en bewaren besparen. Alles naar het grootste model en niet meten doen het tegenovergestelde.", "Smaller models and storing save. Everything to the largest model and not measuring do the opposite."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Vergelijk het verbruik van AI met wat je anders zou doen.", "Compare AI’s use with what you would otherwise do."],
    ["Kies het kleinste hulpmiddel dat werkt en laat niet onnodig veel maken.", "Choose the smallest tool that works and do not have more made than necessary."],
    ["Bedrijven maken het grootste verschil: schone stroom, kleine modellen en meten.", "Companies make the biggest difference: clean electricity, small models and measuring."]
  ]
});
