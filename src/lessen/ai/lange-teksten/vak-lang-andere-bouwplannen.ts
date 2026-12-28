import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-lang-andere-bouwplannen",
  titel: ["Andere bouwplannen", "Other designs"],
  doel: ["Ontdek welke andere bouwplannen makers proberen om lange teksten goedkoper te maken, van een schuivend venster tot modellen met een vast geheugen.", "Discover which other designs makers try to make long texts cheaper, from a sliding window to models with a fixed memory."],
  leer: ["Omdat volle aandacht duur is, proberen makers andere bouwplannen: alleen naar de buurt kijken, of een vast geheugen dat steeds wordt bijgewerkt. Die zijn goedkoper, maar vergeten makkelijker details. Veel nieuwe modellen mengen beide.", "Because full attention is expensive, makers try other designs: only looking at the neighbourhood, or a fixed memory that keeps being updated. Those are cheaper, but forget details more easily. Many new models mix both."],
  kaarten: [
    {
      kop: ["Alleen naar de buurt kijken", "Only looking at the neighbourhood"],
      tekst: ["Een simpele oplossing: laat elk woordstukje alleen naar de laatste paar duizend stukjes kijken, niet naar alles. Dat heet een schuivend venster. Het rekenwerk groeit dan gewoon mee met de lengte, niet in het kwadraat. Omdat lagen op elkaar bouwen, kan informatie toch verder reizen: laag twee kijkt naar wat laag één al van verder terug verzamelde.", "A simple solution: let every token look only at the last few thousand pieces, not at everything. That is called a sliding window. The computing then simply grows along with the length, not with the square. Because layers build on each other, information can still travel further: layer two looks at what layer one already gathered from further back."],
      bouwer: ["Het nadeel: een detail van heel ver terug moet via veel lagen doorgegeven worden, en dat gaat vaak mis. Sommige modellen laten daarom een paar vaste woordstukjes, zoals het begin van de tekst, altijd zichtbaar voor alle lagen.", "The drawback: a detail from very far back has to be passed on through many layers, and that often goes wrong. So some models keep a few fixed word pieces, such as the start of the text, always visible to all layers."],
      maker: ["Met een venster van w woordstukjes en L lagen kan informatie in theorie w × L woordstukjes ver reizen. Een open model uit 2023 gebruikte een venster van 4096 met 32 lagen. Vaak mengen makers lagen met een schuivend venster en een paar lagen met volle aandacht.", "With a window of w tokens and L layers information can in theory travel w × L tokens far. An open model from 2023 used a window of 4096 with 32 layers. Makers often mix layers with a sliding window and a few layers with full attention."]
    },
    {
      kop: ["Een vast geheugen dat bijwerkt", "A fixed memory that updates"],
      tekst: ["Een heel ander idee: geef het model een geheugen van vaste grootte, zoals een notitieblok met een vast aantal regels. Bij elk nieuw woordstukje werkt het model dat blok bij: wat belangrijk is erbij, wat minder belangrijk is vervaagt. Het geheugen groeit dan niet mee met de tekst. Schrijven kost per woordstukje steeds evenveel, hoe lang de tekst ook is.", "A completely different idea: give the model a memory of fixed size, like a notepad with a fixed number of lines. With every new token the model updates that pad: what is important is added, what is less important fades. The memory then does not grow with the text. Writing costs the same per token, however long the text is."],
      bouwer: ["Zo werkten oudere taalmodellen al, voor aandacht bestond. Ze waren alleen slecht in onthouden en moeilijk snel te trainen. Nieuwere versies lossen dat op met een som die je tijdens het oefenen naast elkaar kunt uitrekenen. Een bekende soort heet Mamba.", "Older language models already worked like this, before attention existed. They were just bad at remembering and hard to train fast. Newer versions solve that with a sum that can be worked out side by side during training. A well-known kind is called Mamba."],
      maker: ["Moderne varianten heten toestandsruimtemodellen (state space models), zoals Mamba uit 2023. Ze kiezen per woordstukje hoeveel ze vergeten en opslaan, en hun berekening kan bij het trainen toch parallel. Hun geheugen per gesprek is vast in plaats van groeiend.", "Modern variants are called state space models, such as Mamba from 2023. They choose per token how much to forget and store, and their computation can still run in parallel during training. Their memory per conversation is fixed instead of growing."]
    },
    {
      kop: ["Wat een vast geheugen vergeet", "What a fixed memory forgets"],
      tekst: ["Een notitieblok van vaste grootte moet kiezen. Vraag je na een lang document naar een precies telefoonnummer dat ergens vroeg stond, dan is dat misschien al vervaagd. Aandacht kan altijd precies terugkijken; een vast geheugen niet. Daarom zijn zulke modellen sterk in samenvatten en doorgaan, maar zwakker in precies terughalen en kopiëren.", "A notepad of fixed size has to choose. If after a long document you ask for an exact phone number that was somewhere early on, that may already have faded. Attention can always look back exactly; a fixed memory cannot. That is why such models are strong at summarising and continuing, but weaker at exactly retrieving and copying."],
      bouwer: ["Daarom is het slim om een vraag vooraan te zetten bij zo’n model: dan weet het tijdens het lezen al wat het moet onthouden. Staat de vraag pas achteraan, dan heeft het blok al gekozen wat het bewaart, zonder te weten waar jij naar zou vragen.", "That is why it is smart to put a question at the front with such a model: then it knows while reading what it must remember. If the question only comes at the end, the block has already chosen what to keep, without knowing what you would ask about."],
      maker: ["Onderzoek liet zien dat een model met vast geheugen voor precies kopiëren van een tekst van n woordstukjes een geheugen nodig heeft dat met n meegroeit. Wat een vast geheugen niet kan opslaan, kan het niet teruggeven, hoe slim het ook bijwerkt.", "Research showed that a model with fixed memory needs a memory that grows with n to exactly copy a text of n tokens. What a fixed memory cannot store, it cannot give back, however cleverly it updates."]
    },
    {
      kop: ["Het beste van beide", "The best of both"],
      tekst: ["Veel nieuwe modellen mengen de bouwplannen. De meeste lagen hebben een goedkoop vast geheugen of een schuivend venster, en af en toe zit er een laag met volle aandacht tussen. Die paar dure lagen zorgen dat het model precies kan terugkijken; de goedkope lagen houden het geheugen en het rekenwerk klein. Zo krijg je lange teksten tegen een lagere prijs.", "Many new models mix the designs. Most layers have a cheap fixed memory or a sliding window, and now and then there is a layer with full attention in between. Those few expensive layers make sure the model can look back exactly; the cheap layers keep the memory and the computing small. That way you get long texts at a lower price."],
      bouwer: ["Welke mix het beste werkt, is nog volop onderzoek. Elke paar maanden komt er een nieuw recept. Makers vergelijken zo’n mix met een gewoon model op dezelfde proef: even goed antwoorden, met minder geheugen en minder wachttijd.", "Which mix works best is still very much under research. Every few months a new recipe appears. Makers compare such a mix with an ordinary model on the same test: equally good answers, with less memory and less waiting."],
      maker: ["Een bekende mengvorm uit 2024 had één aandachtslaag op elke acht lagen. Andere modellen gebruiken lineaire aandacht, waarin de tabel van scores wordt vervangen door een lopende som, ook een soort vast geheugen.", "A well-known mixed form from 2024 had one attention layer for every eight layers. Other models use linear attention, in which the table of scores is replaced by a running sum, also a kind of fixed memory."]
    },
    {
      kop: ["Geheugen buiten het model", "Memory outside the model"],
      tekst: ["Soms is de beste oplossing om het model niet alles te laten onthouden. Een hulp kan lange gesprekken samenvatten en de samenvatting meenemen, of feiten opslaan in een notitiebestand en ze later opzoeken. Zo gebruiken assistenten een geheugen buiten het model, dat jij soms zelf kunt bekijken en wissen. Het nadeel: wat niet in de samenvatting kwam, is echt weg.", "Sometimes the best solution is not to let the model remember everything. A helper can summarise long conversations and carry the summary along, or store facts in a notes file and look them up later. That is how assistants use a memory outside the model, which you can sometimes view and delete yourself. The drawback: what did not make it into the summary is really gone."],
      bouwer: ["Een samenvatting verliest details. Wat niet in de samenvatting staat, weet het model daarna niet meer. Een notitiebestand bewaart wel de precieze zin, maar dan moet de hulp op het goede moment bedenken dat hij daar moet zoeken.", "A summary loses details. What is not in the summary the model no longer knows afterwards. A notes file does keep the exact sentence, but then the assistant has to realise at the right moment that it should look there."],
      maker: ["Agents die urenlang werken, vatten hun context regelmatig samen of verplaatsen oude delen naar bestanden die ze met een gereedschap kunnen teruglezen. Zo blijft het venster klein, en kiest het model zelf wat het terughaalt.", "Agents that work for hours regularly summarise their context or move old parts to files they can read back with a tool. That keeps the window small, and the model chooses itself what to bring back."]
    }
  ],
  proef: {
    w: "ai-binnen-p-bouwplan",
    kop: ["Welk bouwplan?", "Which design?"],
    tekst: ["Welke eigenschappen horen bij volle aandacht, en welke bij een model met een vast geheugen?", "Which properties belong to full attention, and which to a model with a fixed memory?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Wat is het voordeel van een schuivend venster?", "What is the advantage of a sliding window?"],
      opts: [
        ["Het rekenwerk groeit niet in het kwadraat", "The computing does not grow with the square"],
        ["Het onthoudt elk detail perfect", "It remembers every detail perfectly"],
        ["Het heeft geen lagen nodig", "It needs no layers"],
        ["Het leest alleen het begin van de tekst", "It only reads the beginning of the text"]
      ],
      a: 0,
      why: ["Elk woordstukje kijkt maar naar een vast aantal buren.", "Every token only looks at a fixed number of neighbours."]
    },
    {
      q: ["Waarin is een model met een vast geheugen zwakker dan aandacht?", "In what is a model with a fixed memory weaker than attention?"],
      opts: [
        ["Precies iets van ver terug ophalen", "Retrieving a detail from far back"],
        ["Doorgaan met een tekst", "Continuing a text in the same style"],
        ["Per woordstukje snel schrijven", "Writing fast per token"],
        ["Weinig geheugen gebruiken", "Using little memory"]
      ],
      a: 0,
      why: ["Wat al vervaagd is uit het notitieblok, kan het niet meer teruggeven.", "What has already faded from the notepad it can no longer give back."]
    },
    {
      q: ["Zet in de goede volgorde hoe een agent omgaat met een venster dat vol raakt.", "Put in the right order how an agent deals with a window that fills up."],
      opts: [
        ["Het venster raakt bijna vol", "The window nearly fills up"],
        ["De agent vat oude delen samen of zet ze in een bestand", "The agent summarises old parts or puts them in a file"],
        ["Het venster heeft weer ruimte", "The window has room again"],
        ["Later leest de agent het bestand terug als het nodig is", "Later the agent reads the file back when needed"]
      ],
      why: ["Samenvatten en wegzetten houdt het venster klein; terughalen gebeurt alleen als het nodig is.", "Summarising and storing keeps the window small; retrieving happens only when needed."],
      kind: "order"
    }
  ],
  kern: [
    ["Een schuivend venster kijkt alleen naar de buurt en is goedkoper.", "A sliding window only looks at the neighbourhood and is cheaper."],
    ["Een vast geheugen groeit niet mee, maar vergeet makkelijker details.", "A fixed memory does not grow, but forgets details more easily."],
    ["Nieuwe modellen mengen goedkope lagen met een paar lagen volle aandacht.", "New models mix cheap layers with a few layers of full attention."]
  ]
});
