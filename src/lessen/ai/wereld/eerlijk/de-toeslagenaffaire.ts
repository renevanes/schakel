import { les } from '../../../les.ts';

export default les({
  slug: "ai-wereld-de-toeslagenaffaire",
  titel: ["Wat er misging bij de toeslagen", "What went wrong with the benefits"],
  doel: ["Ontdek hoe een risicomodel bij de Nederlandse Belastingdienst meehielp aan een groot onrecht, en welke lessen Nederland daaruit trok.", "Discover how a risk model at the Dutch Tax Administration contributed to a great injustice, and which lessons the Netherlands drew from it."],
  leer: ["Bij de kinderopvangtoeslag werden tienduizenden ouders ten onrechte als fraudeur behandeld. Een risicomodel gebruikte onder meer nationaliteit. Het leert dat een systeem uitlegbaar moet zijn en dat mensen bezwaar moeten kunnen maken.", "With the childcare benefit tens of thousands of parents were wrongly treated as fraudsters. A risk model used nationality, among other things. It teaches that a system must be explainable and that people must be able to object."],
  kaarten: [
    {
      kop: ["Een land in shock", "A country in shock"],
      tekst: ["Tussen ongeveer 2013 en 2019 moesten tienduizenden ouders in Nederland hun kinderopvangtoeslag terugbetalen, soms tienduizenden euro’s. Vaak om een kleine fout, zoals een ontbrekende handtekening. Gezinnen raakten in de schulden, sommigen verloren hun huis. In 2021 trad de regering daarom af. Hun kant van het verhaal telde jarenlang nauwelijks mee.", "Between roughly 2013 and 2019 tens of thousands of parents in the Netherlands had to pay back their childcare benefit, sometimes tens of thousands of euros. Often for a small mistake, like a missing signature. Families fell into debt, some lost their home. In 2021 the government resigned because of it. For years their side of the story hardly counted."],
      bouwer: ["Dit heet de toeslagenaffaire. Een parlementair onderzoek sprak in 2020 van ongekend onrecht. Sindsdien loopt er een grote hersteloperatie, waarbij ouders geld en hulp krijgen. Die duurt al jaren, want elk dossier moet apart bekeken worden.", "This is called the childcare benefits scandal. A parliamentary inquiry in 2020 called it unprecedented injustice. Since then there has been a large recovery operation, in which parents get money and help. It has been going on for years, because each file has to be looked at separately."],
      maker: ["De oorzaken waren breed: strenge wetten zonder ruimte voor kleine fouten, een harde fraudeaanpak en weinig oog voor de mensen. Een risicomodel was één onderdeel van dat geheel, maar wel een belangrijk.", "The causes were broad: strict laws without room for small mistakes, a harsh approach to fraud and little attention to the people. A risk model was one part of the whole, but an important one."]
    },
    {
      kop: ["Het risicomodel", "The risk model"],
      tekst: ["De Belastingdienst gebruikte een computermodel dat aanvragen een risicoscore gaf. Aanvragen met een hoge score werden extra streng gecontroleerd. Eén van de dingen die het model meewoog, was of iemand de Nederlandse nationaliteit had. Zo werden mensen met een andere nationaliteit vaker verdacht, alleen om wie ze waren. Dat is verboden, ook als een computer het doet.", "The Tax Administration used a computer model that gave applications a risk score. Applications with a high score were checked extra strictly. One of the things the model weighed was whether someone had Dutch nationality. That way people with another nationality were suspected more often, just because of who they were. That is forbidden, also when a computer does it."],
      bouwer: ["Het model was een zelflerend model: het leerde uit eerdere gevallen welke kenmerken bij fraude zouden horen. Zo’n model neemt over wat er in oude dossiers staat. Werd een groep vroeger vaker gecontroleerd, dan lijkt die groep daarna ook vaker fout te zitten.", "The model was a self-learning model: it learned from earlier cases which features supposedly went with fraud. Such a model takes over what is in old files. If a group used to be checked more often, that group then also seems to be wrong more often."],
      maker: ["De Autoriteit Persoonsgegevens legde de Belastingdienst in 2021 een boete op van 2,75 miljoen euro, omdat nationaliteit op discriminerende wijze werd gebruikt in het risicoclassificatiemodel.", "In 2021 the Dutch Data Protection Authority fined the Tax Administration 2.75 million euros, because nationality was used in a discriminatory way in the risk classification model."]
    },
    {
      kop: ["Een zwarte doos", "A black box"],
      tekst: ["Medewerkers zagen vaak alleen dat een aanvraag hoog scoorde, niet waarom. Ouders kregen geen uitleg en konden dus ook niet zeggen wat er niet klopte. Wie bezwaar maakte, liep vast. Een systeem dat niemand kan uitleggen, kun je ook niet corrigeren. Dat bleek een van de grootste problemen. Vraag bij elk systeem dus: wie kan mij vertellen waarom dit eruit kwam? Weet niemand dat, dan is er iets mis, nog voor er een fout gemaakt is.", "Staff often only saw that an application scored high, not why. Parents got no explanation and so could not say what was wrong. Anyone who objected got stuck. A system nobody can explain, you also cannot correct. That turned out to be one of the biggest problems. So ask about every system: who can tell me why this came out? If nobody knows, something is wrong, even before a mistake has been made."],
      bouwer: ["Een systeem waarvan je niet ziet hoe het tot een uitkomst komt, heet een zwarte doos. Bij een ondoorzichtig model kun je wel navragen welke gegevens erin gaan, hoe vaak het zich vergist en wie erover beslist. Ook dat was hier niet geregeld.", "A system where you cannot see how it reaches an outcome is called a black box. With an opaque model you can still ask which data goes in, how often it is wrong and who decides about it. That was not arranged here either."],
      maker: ["Daarnaast stonden ouders op een zwarte lijst, de Fraude Signalering Voorziening, zonder dat ze dat wisten. Die lijst werd in 2020 stopgezet; de AP noemde ook die onrechtmatig.", "In addition parents were on a blacklist, the Fraud Signalling Facility, without knowing it. That list was stopped in 2020; the Data Protection Authority also called it unlawful."]
    },
    {
      kop: ["Mensen volgen de computer", "People follow the computer"],
      tekst: ["Een computer gaf een score, en mensen namen die vaak over. Een hoge score voelde als bewijs. Dat is een bekend probleem: als een systeem zegt dat iets verdacht is, zoeken mensen naar wat het bevestigt in plaats van wat het tegenspreekt. Een mens in de lus helpt alleen als die mens echt durft af te wijken. Daar moet dan ook tijd voor zijn.", "A computer gave a score, and people often adopted it. A high score felt like proof. That is a well-known problem: when a system says something is suspicious, people look for what confirms it instead of what contradicts it. A human in the loop only helps if that person really dares to deviate. There has to be time for that too."],
      bouwer: ["Te veel vertrouwen in de uitkomst van een computer heet automatiseringsvooroordeel. Het helpt als de medewerker eerst zelf oordeelt en de score pas daarna ziet. Dan is de score een tweede mening in plaats van een startpunt.", "Too much trust in the outcome of a computer is called automation bias. It helps if the employee judges first and only then sees the score. Then the score is a second opinion instead of a starting point."],
      maker: ["Echte menselijke controle vraagt tijd, kennis van hoe het systeem werkt, en de bevoegdheid om anders te beslissen zonder dat dat als fout wordt gezien.", "Real human oversight requires time, knowledge of how the system works, and the authority to decide differently without that being seen as a mistake."]
    },
    {
      kop: ["Wat Nederland ervan leerde", "What the Netherlands learned from it"],
      tekst: ["Na de affaire kwamen er nieuwe afspraken. Overheden zetten hun algoritmes in een openbaar register. Er is een toezichthouder die algoritmes in de gaten houdt. Organisaties moeten vooraf toetsen of een systeem mensenrechten raakt. En gedupeerde ouders krijgen geld terug, al gaat dat traag. Het is dus niet alleen een verhaal over techniek, maar over mensen die te laat durfden te twijfelen.", "After the scandal new agreements were made. Governments put their algorithms in a public register. There is a supervisor that keeps an eye on algorithms. Organisations must assess beforehand whether a system affects human rights. And affected parents get money back, though that is slow. So it is not just a story about technology, but about people who dared to doubt too late."],
      bouwer: ["Het algoritmeregister staat op algoritmes.overheid.nl. Iedereen kan daar zien welke overheid welk algoritme gebruikt.", "The algorithm register is at algoritmes.overheid.nl. Anyone can see there which government uses which algorithm."],
      maker: ["Sinds 2023 is de Autoriteit Persoonsgegevens ook coördinerend algoritmetoezichthouder. Onder de AI-verordening krijgen overheden die hoogrisicosystemen gebruiken de plicht tot een grondrechteneffectbeoordeling vooraf.", "Since 2023 the Data Protection Authority is also the coordinating algorithm supervisor. Under the AI Act governments using high-risk systems get the duty to carry out a fundamental rights impact assessment beforehand."]
    }
  ],
  proef: {
    w: "ai-wereld-p-toeslagen",
    kop: ["Wat ging er mis?", "What went wrong?"],
    tekst: ["Zet de stappen op volgorde, van het moment dat een aanvraag binnenkwam tot de schade voor het gezin.", "Put the steps in order, from the moment an application came in to the harm for the family."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Waarom kreeg de Belastingdienst een boete voor het risicomodel?", "Why did the Tax Administration get a fine for the risk model?"],
      opts: [
        ["Het gebruikte nationaliteit als risico", "It used nationality as a risk"],
        ["Het model was te traag", "The model was too slow"],
        ["Het model stond op een oude computer", "The model ran on an old computer"],
        ["Het model gaf alle ouders precies dezelfde score", "The model gave all parents exactly the same score"]
      ],
      a: 0,
      why: ["Mensen met een andere nationaliteit werden vaker verdacht, alleen om wie ze waren.", "People with another nationality were suspected more often, just because of who they were."]
    },
    {
      q: ["Waarom is een zwarte doos een probleem bij beslissingen over mensen?", "Why is a black box a problem in decisions about people?"],
      opts: [
        ["Zonder uitleg vind je een fout niet", "Without an explanation you cannot find a mistake"],
        ["Zwarte dozen kosten meer stroom", "Black boxes use more electricity"],
        ["Zwarte dozen zijn in Nederland altijd verboden", "Black boxes are always forbidden in the Netherlands"],
        ["Een zwarte doos werkt alleen ’s nachts goed", "A black box only works properly at night"]
      ],
      a: 0,
      why: ["Ouders en medewerkers zagen niet waarom iemand hoog scoorde, en konden dus niets corrigeren.", "Parents and staff did not see why someone scored high, and so could correct nothing."]
    },
    {
      q: ["Wat veranderde er in Nederland na de affaire?", "What changed in the Netherlands after the scandal?"],
      opts: [
        ["Een openbaar register van overheidsalgoritmes", "A public register of government algorithms"],
        ["Een toezichthouder die algoritmes in de gaten houdt", "A supervisor that keeps an eye on algorithms"],
        ["Alle computers bij de overheid gingen uit", "All government computers were switched off"],
        ["Toeslagen werden afgeschaft", "Benefits were abolished"]
      ],
      a: [0, 1],
      why: ["Er kwam een algoritmeregister en de AP werd algoritmetoezichthouder. Computers bleven aan en toeslagen bestaan nog.", "An algorithm register came and the Data Protection Authority became algorithm supervisor. Computers stayed on and benefits still exist."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een risicomodel dat nationaliteit meewoog, hielp mee aan groot onrecht.", "A risk model that weighed nationality contributed to great injustice."],
    ["Zonder uitleg en bezwaar kun je fouten van een systeem niet herstellen.", "Without explanation and objection you cannot fix a system’s mistakes."],
    ["Nederland kreeg een algoritmeregister en een toezichthouder voor algoritmes.", "The Netherlands got an algorithm register and a supervisor for algorithms."]
  ]
});
