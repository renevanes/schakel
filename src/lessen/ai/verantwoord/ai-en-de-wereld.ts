import { les } from '../../les.ts';

export default les({
  slug: "ai-ai-en-de-wereld",
  titel: ["AI en de wereld", "AI and the world"],
  doel: ["Denk na over wat AI met mensen doet: eerlijkheid, nepbeelden, stroom en makers.", "Think about what AI does to people: fairness, fakes, power and makers."],
  leer: ["AI is gereedschap; mensen kiezen hoe het gebruikt wordt, en daar mag jij iets van vinden.", "AI is a tool; people choose how it is used, and you may have an opinion about that."],
  kaarten: [
    {
      kop: ["Vooroordelen", "Bias"],
      tekst: ["Een AI leert van voorbeelden van mensen, en dus ook van hun vooroordelen. Kozen mensen vroeger vooral mannen voor een baan, dan leert de AI dat ook. En zaten er weinig mensen met een donkere huid in de foto’s, dan herkent hij hen slechter. Makers moeten daarom controleren of hun AI eerlijk is voor iedereen. Dat zie je pas als je per groep meet, niet aan het gemiddelde.", "An AI learns from examples made by people, and so also from their biases. If people used to pick mostly men for a job, the AI learns that too. And if there were few people with dark skin in the photos, it recognises them worse. That is why makers must check whether their AI is fair to everyone. You only see that if you measure per group, not from the average."],
      bouwer: ["In vaktaal heet dit bias in de trainingsdata. Een voorbeeld van meten per groep: van honderd geschikte mannen kiest het model er 60, van honderd geschikte vrouwen 40. Gemiddeld lijkt dat 50 procent, maar het verschil is 20 punten. Alleen het woord man of vrouw weglaten helpt vaak niet, omdat een sportclub of school het toch verraadt.", "The technical name is bias in the training data. An example of measuring per group: out of a hundred suitable men the model picks 60, out of a hundred suitable women 40. The average looks like 50 per cent, but the gap is 20 points. Just leaving out the word man or woman often does not help, because a sports club or school gives it away."],
      maker: ["Bias meet je door de fout per groep te vergelijken. In 2018 vond onderzoek bij gezichtsherkenning tot 35 procent fouten bij vrouwen met een donkere huid tegen minder dan 1 procent bij mannen met een lichte huid. Betere data en eerlijkheidstests verkleinen zulke verschillen.", "You measure bias by comparing the error per group. In 2018 research on face analysis found up to 35 percent errors for women with dark skin against less than 1 percent for men with light skin. Better data and fairness tests reduce such gaps."]
    },
    {
      kop: ["Nep dat echt lijkt", "Fake that looks real"],
      tekst: ["AI kan foto’s, stemmen en filmpjes maken die echt lijken (deepfakes). Iemand kan zo een bekend persoon iets laten zeggen wat die nooit zei. Zie je iets geks of schokkends? Kijk waar het vandaan komt, en of betrouwbare nieuwssites het ook melden, voordat je het doorstuurt. Een korte clip zonder datum of bron is al een waarschuwing. Wil iemand je bang of boos maken, neem dan juist extra de tijd.", "AI can make photos, voices and videos that look real (deepfakes). Someone can make a famous person say something they never said. See something strange or shocking? Check where it comes from, and whether reliable news sites report it too, before you pass it on. A short clip without a date or source is already a warning. If someone wants to make you afraid or angry, take extra time instead."],
      bouwer: ["Achter zulke plaatjes zit vaak een diffusiemodel, dat uit ruis een beeld opbouwt. Voor een stem is soms een opname van minder dan een minuut al genoeg. Sommige makers zetten een onzichtbaar watermerk in hun beelden. Dat helpt, maar het verdwijnt soms bij bijsnijden of opnieuw opslaan.", "Behind such pictures there is often a diffusion model, which builds an image out of noise. For a voice, a recording of less than a minute is sometimes enough. Some makers put an invisible watermark in their images. That helps, but it sometimes disappears when an image is cropped or saved again."],
      maker: ["Detectoren voor nepbeelden zijn onbetrouwbaar en lopen achter. Daarom zetten makers steeds vaker een onzichtbaar watermerk of herkomstgegevens in gemaakte beelden. Ontbreekt dat, dan bewijst het niets.", "Detectors for fake images are unreliable and lag behind. That is why makers increasingly add an invisible watermark or origin data to generated images. If that is missing, it proves nothing."]
    },
    {
      kop: ["Stroom en water", "Power and water"],
      tekst: ["Een groot AI-model trainen en gebruiken kost heel veel stroom, en water om de computers koel te houden. Een vraag aan een chatbot kost veel meer stroom dan een gewone zoekvraag. Daarom is het slim om AI te gebruiken als het echt helpt, en niet voor alles. Voor één persoon gaat het om weinig, maar er stellen elke dag honderden miljoenen mensen vragen. Een plaatje of filmpje kost veel meer dan een kort stukje tekst, dus daar valt ook het meest te besparen.", "Training and using a big AI model takes a lot of power, and water to keep the computers cool. A question to a chatbot uses much more power than an ordinary search. That is why it is smart to use AI when it really helps, and not for everything. For one person it is little, but hundreds of millions of people ask questions every day. A picture or video costs much more than a short piece of text, so that is where most can be saved too."],
      bouwer: ["Het rekenwerk gebeurt in rekencentra vol videokaarten (GPU’s). Trainen is één grote klus. Gebruiken (inferentie) is per vraag weinig, maar telt op. Reken maar mee: kost een vraag 0,3 wattuur, dan is dat bij een miljard vragen per dag 300 megawattuur, elke dag opnieuw.", "The calculating happens in data centres full of graphics cards (GPUs). Training is one big job. Using the model (inference) is little per question, but it adds up. Do the sum: if a question costs 0.3 watt-hours, a billion questions a day is 300 megawatt-hours, every day again."],
      maker: ["Schattingen voor één chatbotvraag lopen uiteen van ongeveer 0,3 tot enkele wattuur, afhankelijk van model en lengte; een zoekvraag kost rond 0,3 wattuur. Rekencentra gebruikten in 2024 ongeveer 1,5 procent van alle stroom ter wereld, met AI als snelste groeier.", "Estimates for one chatbot question range from about 0.3 to several watt-hours, depending on model and length; a search costs around 0.3 watt-hours. Data centres used about 1.5 percent of all electricity in the world in 2024, with AI growing fastest."]
    },
    {
      kop: ["Wie heeft het gemaakt?", "Who made it?"],
      tekst: ["AI leerde van teksten, tekeningen en muziek van echte mensen, vaak zonder het hun te vragen. Of dat mag, daar wordt nu veel over gepraat. In Europa gelden sinds 2024 regels voor AI (de AI-verordening). En voor jou: gebruik je AI voor je werkstuk, zeg dat er dan eerlijk bij. Eén zinnetje is genoeg: welke hulp je gebruikte, en waarvoor. Dan kan niemand je later verwijten dat je iets verborgen hield.", "AI learned from texts, drawings and music by real people, often without asking them. Whether that is allowed is being discussed a lot right now. In Europe there have been rules for AI since 2024 (the AI Act). And for you: if you use AI for a school report, say so honestly. One sentence is enough: which tool you used, and for what. Then nobody can accuse you later of hiding something."],
      bouwer: ["Het gaat hier om auteursrecht: wie iets maakt, beslist wie het mag kopiëren. Over het trainen op zulk werk lopen rechtszaken. De AI-verordening deelt AI in naar risico: hoe meer kwaad een systeem kan doen, hoe strenger de regels. Een chatbot moet bijvoorbeeld laten weten dat je met een computer praat.", "This is about copyright: whoever makes something decides who may copy it. Court cases are running about training on such work. The AI Act sorts AI by risk: the more harm a system can do, the stricter the rules. A chatbot, for example, must let you know that you are talking to a computer."],
      maker: ["De AI-verordening (EU 2024/1689) deelt AI in naar risico: sommige toepassingen zijn verboden, voor hoog risico gelden strenge eisen, en makers van grote modellen moeten een samenvatting van hun trainingsdata geven. De regels gaan stap voor stap in tot 2027.", "The AI Act (EU 2024/1689) sorts AI by risk: some uses are banned, strict requirements apply to high risk, and makers of large models must publish a summary of their training data. The rules come into force step by step until 2027."]
    },
    {
      kop: ["Werk en AI", "Work and AI"],
      tekst: ["AI neemt taken over, vaak geen hele banen. Een vertaler laat een eerste versie maken en verbetert die. Een programmeur laat code schrijven en controleert die. Wie snapt hoe AI werkt, kan het goed inzetten en ziet ook wanneer het misgaat. Wie alleen typt wat de AI zegt, mist de fouten; wie het controleert, wordt er sneller en beter van. Dat geldt in elk vak.", "AI takes over tasks, often not whole jobs. A translator has a first version made and improves it. A programmer has code written and checks it. People who understand how AI works can use it well and also see when it goes wrong. Whoever only types what the AI says misses the mistakes; whoever checks it becomes faster and better with it. That goes for every trade."],
      bouwer: ["Onderzoek laat zien dat AI vooral taken binnen een beroep verandert. Werk met veel tekst, code of standaardantwoorden verandert het snelst. Vaardigheden als controleren, uitleggen en beslissen worden belangrijker.", "Research shows that AI mainly changes tasks within a job. Work with a lot of text, code or standard answers changes fastest. Skills such as checking, explaining and deciding become more important."],
      maker: ["Economen meten blootstelling per taak: welk deel van de taken in een beroep AI kan versnellen. Of dat tot minder banen of tot meer werk leidt, hangt af van hoeveel vraag er bij lagere kosten bijkomt. De effecten verschillen sterk per sector.", "Economists measure exposure per task: what share of the tasks in a job AI can speed up. Whether that leads to fewer jobs or more work depends on how much extra demand comes with lower costs. The effects differ strongly per sector."]
    },
    {
      kop: ["Wat de wet zegt", "What the law says"],
      tekst: ["De Europese AI-verordening deelt AI in naar risico. Sommige toepassingen zijn verboden, zoals mensen een sociale score geven. Voor AI die beslist over werk, onderwijs of uitkeringen gelden strenge regels: goede data, uitleg en een mens die meekijkt. En wie met een chatbot praat of een nepfilmpje ziet, moet kunnen weten dat het AI is. Zo weet je waar je staat.", "The European AI Act sorts AI by risk. Some uses are banned, such as giving people a social score. For AI that decides about work, education or benefits strict rules apply: good data, explanation and a person who keeps an eye on it. And anyone who talks to a chatbot or sees a fake video must be able to know it is AI. That way you know where you stand."],
      bouwer: ["De AI-verordening kent vier niveaus: verboden, hoog risico, transparantieplicht en minimaal risico. Makers van grote algemene modellen moeten documentatie bijhouden en hun trainingsdata samenvatten. De regels gaan tussen 2025 en 2027 stap voor stap in.", "The AI Act has four levels: banned, high risk, transparency obligation and minimal risk. Makers of large general-purpose models must keep documentation and summarise their training data. The rules take effect step by step between 2025 and 2027."],
      maker: ["Hoog-risicosystemen moeten een risicobeheersysteem, datakwaliteitseisen, logging, menselijk toezicht en een conformiteitsbeoordeling hebben. Voor algemene modellen met systeemrisico gelden extra eisen, zoals evaluaties en het melden van ernstige incidenten.", "High-risk systems must have a risk management system, data quality requirements, logging, human oversight and a conformity assessment. General-purpose models with systemic risk face extra requirements, such as evaluations and reporting serious incidents."]
    },
    {
      kop: ["Een label op AI-beelden", "A label on AI images"],
      tekst: ["Steeds meer makers van AI-beelden zetten er een onzichtbaar label in: dit is met AI gemaakt. Sommige camera’s en apps doen het omgekeerde en zetten erin waar een foto echt vandaan komt. Dat helpt, maar het is geen garantie. Zo’n label kan eraf gaan als iemand een schermafbeelding maakt. Geen label betekent dus niet dat een beeld echt is. Kijk dus ook wie het stuurt.", "More and more makers of AI images put an invisible label in them: this was made with AI. Some cameras and apps do the opposite and record where a photo really comes from. That helps, but it is no guarantee. Such a label can be lost when someone takes a screenshot. So no label does not mean an image is real. So also look at who sends it."],
      bouwer: ["Er zijn twee soorten labels. Een watermerk zit verstopt in de pixels zelf. Gegevens over de herkomst zitten naast het beeld in het bestand, met een digitale handtekening. Het tweede gaat makkelijk verloren bij kopiëren, het eerste kan met bewerken verzwakken.", "There are two kinds of label. A watermark is hidden in the pixels themselves. Data about the origin sits next to the image in the file, with a digital signature. The second is easily lost when copying, the first can weaken with editing."],
      maker: ["Herkomstgegevens volgens de open standaard Content Credentials is cryptografisch ondertekend maar valt weg bij hercodering. Onzichtbare watermerken in de pixels overleven meer bewerkingen, maar niet alles. De AI-verordening verplicht aanbieders om synthetische inhoud machineleesbaar te markeren.", "Provenance data following the open standard Content Credentials is cryptographically signed but disappears on re-encoding. Invisible watermarks in the pixels survive more edits, but not all. The AI Act requires providers to mark synthetic content in a machine-readable way."]
    },
    {
      kop: ["AI die de wetenschap helpt", "AI that helps science"],
      tekst: ["AI doet ook veel goeds. Eiwitten zijn de kleine machientjes in je lichaam, en hun vorm bepaalt wat ze doen. Die vorm uitzoeken kostte vroeger soms jaren werk. Het AI-programma AlphaFold voorspelt hem nu in minuten, voor bijna alle bekende eiwitten. De makers kregen er in 2024 de Nobelprijs voor scheikunde voor. AI helpt ook bij weersvoorspellingen.", "AI also does a lot of good. Proteins are the tiny machines in your body, and their shape decides what they do. Working out that shape used to take years of work sometimes. The AI program AlphaFold now predicts it in minutes, for almost all known proteins. Its makers received the Nobel Prize in Chemistry for it in 2024. AI also helps with weather forecasts."],
      bouwer: ["AlphaFold leerde van zo’n 170.000 eiwitten waarvan de vorm al gemeten was. Daarna voorspelde het de vorm van ruim 200 miljoen eiwitten. Onderzoekers gebruiken die voorspellingen als startpunt voor nieuwe medicijnen, en meten belangrijke vormen daarna nog na.", "AlphaFold learned from about 170,000 proteins whose shape had already been measured. It then predicted the shape of over 200 million proteins. Researchers use those predictions as a starting point for new medicines, and still measure important shapes afterwards."],
      maker: ["AlphaFold 2 voorspelt de 3D-structuur uit de aminozuurvolgorde, getraind op de Protein Data Bank. De database bevat ruim 200 miljoen voorspelde structuren met een betrouwbaarheidsscore per deel. Hassabis en Jumper deelden de Nobelprijs 2024 met eiwitontwerper Baker.", "AlphaFold 2 predicts the 3D structure from the amino acid sequence, trained on the Protein Data Bank. The database holds over 200 million predicted structures with a confidence score per part. Hassabis and Jumper shared the 2024 Nobel Prize with protein designer Baker."]
    }
  ],
  proef: {
    w: "wereld",
    kop: ["Proefje: wat is hier aan de hand?", "Try it: what is going on here?"],
    tekst: ["Kies bij elk voorbeeld welk probleem het laat zien.", "For each example choose which problem it shows."],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Een AI leerde van oude keuzes waarin vooral mannen werden gekozen. Wat doet hij?", "An AI learned from old choices in which mostly men were picked. What does it do?"],
      opts: [
        ["Hij kiest zelf ook vooral mannen", "It also picks mostly men"],
        ["Hij kiest vanzelf eerlijk", "It picks fairly by itself"],
        ["Hij weigert te kiezen", "It refuses to pick"],
        ["Hij heeft geen neiging tot een voorkeur zolang je geslacht niet letterlijk noemt", "It has no tendency towards bias as long as gender is not named explicitly"]
      ],
      a: 0,
      why: ["Een AI neemt over wat in zijn voorbeelden zit, ook wat oneerlijk was.", "An AI copies what is in its examples, including what was unfair."]
    },
    {
      q: ["Je ziet een schokkend filmpje van een bekend persoon. Wat doe je eerst?", "You see a shocking video of a famous person. What do you do first?"],
      opts: [
        ["Kijken waar het vandaan komt en wie het nog meldt", "Check where it comes from and who else reports it"],
        ["Meteen doorsturen, zodat anderen het ook weten", "Pass it on straight away so others know too"],
        ["Geloven, want een filmpje kun je niet verzinnen", "Believe it, because a video cannot be made up"],
        ["Alleen controleren of het filmpje scherp genoeg is", "Only check whether the video is sharp enough"]
      ],
      a: 0,
      why: ["Met AI kan een filmpje nep zijn, ook als het echt lijkt.", "With AI a video can be fake, even when it looks real."]
    },
    {
      q: ["Wie beslist hoe AI gebruikt wordt?", "Who decides how AI is used?"],
      opts: [
        ["Mensen: makers, gebruikers en de wet", "People: makers, users and the law"],
        ["De AI zelf", "The AI itself"],
        ["Niemand", "Nobody"],
        ["Alleen degene van wie het model een antwoord gebruikt", "Only the person whose answer the model uses"]
      ],
      a: 0,
      why: ["AI is gereedschap. De keuzes maken mensen, ook jij.", "AI is a tool. People make the choices, you too."]
    }
  ],
  kern: [
    ["AI leert van mensen, en dus ook van hun vooroordelen.", "AI learns from people, and so also from their biases."],
    ["AI kan nep maken dat echt lijkt, en kost veel stroom en water.", "AI can make fakes that look real, and uses a lot of power and water."],
    ["AI is gereedschap: mensen en wetten bepalen hoe het gebruikt wordt.", "AI is a tool: people and laws decide how it is used."]
  ]
});
