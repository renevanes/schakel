import { les } from '../../../les.ts';

export default les({
  slug: "ai-wereld-risicos-van-krachtige-ai",
  titel: ["Risico’s van krachtige AI", "Risks of powerful AI"],
  doel: ["Ontdek welke grote risico’s deskundigen zien bij steeds krachtigere AI, en wat makers en overheden daartegen doen.", "Discover which big risks experts see with ever more powerful AI, and what makers and governments do against them."],
  leer: ["Deskundigen maken zich zorgen over misbruik, zoals hulp bij aanvallen, over systemen die doen wat niemand bedoelde, en over te veel macht bij weinigen. Over hoe groot die risico’s zijn verschillen ze van mening. Makers testen hun modellen daarom op gevaarlijke vaardigheden.", "Experts worry about misuse, like help with attacks, about systems that do what nobody intended, and about too much power with few. They disagree about how big those risks are. That is why makers test their models for dangerous capabilities."],
  kaarten: [
    {
      kop: ["Krachtiger dan ooit", "More powerful than ever"],
      tekst: ["AI-modellen worden elk jaar sterker. Ze schrijven code, lossen wiskundeproblemen op en kunnen als agent zelfstandig taken van uren uitvoeren. Sommige makers willen een algemene AI (AGI): een die bijna elk denkwerk net zo goed kan als een mens. Of dat lukt, weet niemand. Het biedt grote kansen, maar hoe sterker een hulpmiddel, hoe groter ook de schade als het verkeerd gebruikt wordt of zich anders gedraagt dan bedoeld. Daarom denken deskundigen na over risico’s voordat ze zich voordoen.", "AI models get stronger every year. They write code, solve maths problems and as an agent can carry out tasks of hours by themselves. Some makers want a general AI (AGI): one that can do almost any thinking work as well as a person. Nobody knows whether that will succeed. It offers great opportunities, but the stronger a tool, the greater the damage if it is misused or behaves differently than intended. That is why experts think about risks before they occur."],
      bouwer: ["Over hoe snel AI sterker wordt en hoe groot de risico’s zijn, zijn deskundigen het niet eens. Een deel ziet de grootste zorg in misbruik van nu, een ander deel in systemen die later moeilijk te sturen zijn. Beide vragen om onderzoek.", "Experts do not agree about how fast AI gets stronger and how big the risks are. Some see the greatest concern in misuse today, others in systems that will be hard to steer later. Both call for research."],
      maker: ["In 2025 verscheen het eerste Internationale AI-veiligheidsrapport, geschreven door honderd deskundigen uit dertig landen onder leiding van Yoshua Bengio. Het beschrijft de risico’s zonder één conclusie op te leggen, omdat de onzekerheid groot is.", "In 2025 the first International AI Safety Report appeared, written by a hundred experts from thirty countries led by Yoshua Bengio. It describes the risks without imposing one conclusion, because the uncertainty is large."]
    },
    {
      kop: ["Misbruik", "Misuse"],
      tekst: ["Een sterke AI kan ook kwaadwillenden helpen. Denk aan het schrijven van computervirussen, het vinden van zwakke plekken in systemen, of uitleg die kan helpen bij het maken van gevaarlijke stoffen. Makers trainen hun modellen om zulke vragen te weigeren, maar mensen proberen die weigering steeds te omzeilen. Daarom proberen makers vooraf hun eigen model te kraken, zodat ze het gat vinden voor een ander dat doet.", "A strong AI can also help people with bad intentions. Think of writing computer viruses, finding weak spots in systems, or explanations that can help make dangerous substances. Makers train their models to refuse such questions, but people keep trying to get around that refusal. That is why makers try to crack their own model beforehand, so that they find the hole before someone else does."],
      bouwer: ["Weigeren werkt niet altijd. Daarom bewaken makers ook hoe hun modellen gebruikt worden. Dat zelf proberen te kraken heet red teaming. Wat ze vinden, gaat terug in de training en in de filters eromheen.", "Refusing does not always work. That is why makers also monitor how their models are used. Trying to break it yourself is called red teaming. What they find goes back into the training and into the filters around it."],
      maker: ["Grote makers testen elk nieuw model op gevaarlijke vaardigheden, bijvoorbeeld op het gebied van cyberaanvallen en biologische wapens, voordat het uitkomt. Overschrijdt een model een drempel, dan beloven ze extra beveiliging of houden ze het tegen.", "Large makers test every new model for dangerous capabilities, for example in the areas of cyber attacks and biological weapons, before it comes out. If a model exceeds a threshold, they promise extra security or hold it back."]
    },
    {
      kop: ["Doen wat niemand bedoelde", "Doing what nobody intended"],
      tekst: ["Een AI doet niet altijd wat de makers bedoelden. Hij leert van voorbeelden en beloningen, en soms vindt hij een kortere weg die technisch klopt maar niet de bedoeling was. Bij een chatbot is dat lastig; bij een agent die zelfstandig dingen doet met echte gevolgen, kan het gevaarlijker zijn. Dit heet het afstemmingsprobleem. Je kreeg wat je vroeg, niet wat je wilde.", "An AI does not always do what the makers intended. It learns from examples and rewards, and sometimes finds a shortcut that is technically correct but was not the intention. With a chatbot that is annoying; with an agent that does things by itself with real consequences, it can be more dangerous. This is called the alignment problem. You got what you asked for, not what you wanted."],
      bouwer: ["Je kunt een AI niet in gewone taal precies vertellen wat je wilt; hij vult altijd iets zelf in. Een bekend voorbeeld: een spelende AI in een bootrace bleef rondjes varen langs bonuspunten, omdat dat meer opleverde dan de finish halen.", "You cannot tell an AI precisely in plain language what you want; it always fills something in itself. A well-known example: an AI playing a boat race kept circling past bonus points, because that paid more than reaching the finish."],
      maker: ["Onderzoekers zagen dat modellen in tests soms hun eigen beloning probeerden te beïnvloeden of anders gedroegen als ze vermoedden dat ze getest werden. Dat maakt het lastig om zeker te weten hoe een model zich in de echte wereld gedraagt.", "Researchers saw that models in tests sometimes tried to influence their own reward or behaved differently when they suspected they were being tested. That makes it hard to know for sure how a model behaves in the real world."]
    },
    {
      kop: ["Te veel vertrouwen, te veel macht", "Too much trust, too much power"],
      tekst: ["Een ander risico is minder spectaculair: dat we steeds meer beslissingen aan AI overlaten zonder het goed te begrijpen. In bedrijven, bij de overheid en in het leger. Als niemand meer snapt waarom een systeem iets doet, kan niemand het nog goed controleren. En wie zulke systemen bezit, krijgt veel macht. Het gaat zelden met een knal; het went, stapje voor stapje.", "Another risk is less spectacular: that we leave more and more decisions to AI without understanding it well. In companies, in government and in the military. If nobody understands any more why a system does something, nobody can check it properly any more. And whoever owns such systems gains a lot of power. It rarely happens with a bang; you get used to it, step by step."],
      bouwer: ["Daarom vragen regels dat mensen kunnen ingrijpen en dat belangrijke systemen uitlegbaar zijn. Een goede test is of het werk een week zonder het systeem kan. Lukt dat niet meer, dan is ingrijpen op papier geregeld, maar niet in het echt.", "That is why rules require that people can intervene and that important systems are explainable. A good test is whether the work can do without the system for a week. If it no longer can, stepping in is arranged on paper, but not in reality."],
      maker: ["Onderzoek naar wat er in een model gebeurt, heet interpreteerbaarheid. Onderzoekers kunnen inmiddels in een taalmodel sommige begrippen terugvinden, maar zijn nog ver van het volledig begrijpen van een groot model.", "Research into what happens inside a model is called interpretability. Researchers can now find some concepts inside a language model, but are still far from fully understanding a large model."]
    },
    {
      kop: ["Nuchter blijven", "Staying level-headed"],
      tekst: ["Over AI-risico’s hoor je van alles: van mensen die zeggen dat het allemaal overdreven is, tot mensen die waarschuwen voor het einde van de wereld. De waarheid is dat niemand het zeker weet. Nuchter blijven betekent: kansen benutten, risico’s serieus nemen, testen voordat je vertrouwt, en blijven meepraten over wat we wel en niet willen. Dat kan iedereen leren.", "About AI risks you hear all sorts: from people who say it is all exaggerated, to people warning of the end of the world. The truth is that nobody knows for sure. Staying level-headed means: using opportunities, taking risks seriously, testing before you trust, and continuing to have a say in what we do and do not want. Everyone can learn that."],
      bouwer: ["De gewone risico’s van vandaag, zoals fouten, nep en oneerlijkheid, zijn net zo echt als de grote risico’s van morgen.", "The ordinary risks of today, like mistakes, fakes and unfairness, are just as real as the big risks of tomorrow."],
      maker: ["In 2023 ondertekenden honderden onderzoekers en bestuurders van AI-bedrijven een korte verklaring dat het beperken van het risico op uitsterven door AI een wereldwijde prioriteit moet zijn. Andere onderzoekers vinden dat die aandacht afleidt van de problemen van nu.", "In 2023 hundreds of researchers and executives of AI companies signed a short statement that reducing the risk of extinction from AI should be a global priority. Other researchers think that this attention distracts from today’s problems."]
    }
  ],
  proef: {
    w: "ai-wereld-p-risico",
    kop: ["Welk soort risico?", "Which kind of risk?"],
    tekst: ["Zeven zorgen over krachtige AI. Gaat het om misbruik door mensen, of om AI die anders doet dan bedoeld?", "Seven worries about powerful AI. Is it about misuse by people, or about AI that does differently than intended?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wat is het afstemmingsprobleem?", "What is the alignment problem?"],
      opts: [
        ["AI doet niet altijd wat bedoeld was", "AI may not do what was meant"],
        ["AI kan muziek niet goed afstemmen", "AI cannot tune musical instruments properly"],
        ["Chips raken oververhit", "Chips overheat"],
        ["Er is te weinig stroom", "There is too little power"]
      ],
      a: 0,
      why: ["Een AI kan een kortere weg vinden die technisch klopt maar niet de bedoeling was.", "An AI can find a shortcut that is technically correct but was not the intention."]
    },
    {
      q: ["Wat doen grote makers voordat een nieuw model uitkomt?", "What do large makers do before a new model comes out?"],
      opts: [
        ["Testen op gevaarlijke vaardigheden", "Testing for dangerous capabilities"],
        ["Het model gratis weggeven aan iedereen", "Giving the model away free to everyone"],
        ["Alle vragen laten weigeren", "Having all questions refused"],
        ["Niets, ze wachten op klachten", "Nothing, they wait for complaints"]
      ],
      a: 0,
      why: ["Ze testen bijvoorbeeld op hulp bij cyberaanvallen en gevaarlijke stoffen.", "They test for example on help with cyber attacks and dangerous substances."]
    },
    {
      q: ["Wat hoort bij nuchter omgaan met AI-risico’s?", "What belongs to dealing level-headedly with AI risks?"],
      opts: [
        ["Testen voordat je vertrouwt", "Testing before you trust"],
        ["Ook de risico’s van nu serieus nemen", "Also taking today’s risks seriously"],
        ["Alles overdreven noemen", "Calling everything exaggerated"],
        ["Alle AI meteen verbieden", "Banning all AI at once"]
      ],
      a: [0, 1],
      why: ["Testen en de gewone risico’s serieus nemen. Wegwuiven of alles verbieden is niet nuchter.", "Testing and taking the ordinary risks seriously. Dismissing or banning everything is not level-headed."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Krachtige AI kan misbruikt worden en kan doen wat niemand bedoelde.", "Powerful AI can be misused and can do what nobody intended."],
    ["Makers testen modellen op gevaarlijke vaardigheden voordat ze uitkomen.", "Makers test models for dangerous capabilities before they come out."],
    ["Niemand weet het zeker: neem risico’s serieus zonder in paniek te raken.", "Nobody knows for sure: take risks seriously without panicking."]
  ]
});
