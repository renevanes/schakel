import { les } from '../../../les.ts';

export default les({
  slug: "ai-werk-kennis-doorzoekbaar",
  titel: ["Je eigen kennis doorzoekbaar maken", "Making your own knowledge searchable"],
  doel: ["Ontdek hoe een AI-hulp antwoorden haalt uit de eigen documenten van je organisatie, en waarom die documenten dan goed op orde moeten zijn.", "Discover how an AI helper gets answers from your organisation’s own documents, and why those documents then need to be in good order."],
  leer: ["Een AI-hulp kan eerst zoeken in eigen documenten en daarmee antwoorden, met de bron erbij. Dat werkt alleen als de documenten kloppen, actueel zijn en alleen zichtbaar zijn voor wie ze mag zien.", "An AI helper can first search in its own documents and answer with them, with the source included. That only works if the documents are right, up to date and only visible to those allowed to see them."],
  kaarten: [
    {
      kop: ["Waar stond dat ook alweer?", "Where was that again?"],
      tekst: ["In elke organisatie staat kennis verspreid over mappen, mails, handleidingen en intranetpagina’s. Wie iets zoekt, vraagt vaak een collega, omdat zoeken te lang duurt. Een AI-hulp die in al die documenten kan zoeken en in gewone taal antwoordt, maakt die kennis veel makkelijker bereikbaar, vooral voor nieuwe collega’s. Ook wie er al jaren werkt, vindt zo dingen terug die niemand meer wist.", "In every organisation knowledge is spread over folders, emails, manuals and intranet pages. Whoever looks for something often asks a colleague, because searching takes too long. An AI helper that can search all those documents and answers in plain language makes that knowledge much easier to reach, especially for new colleagues. Even people who have worked there for years find things this way that nobody remembered."],
      bouwer: ["Zo’n hulp kent de documenten niet uit zijn hoofd: hij zoekt ze op bij elke vraag. Hij zoekt op betekenis, niet alleen op woorden. Vraag je naar ‘vrije dagen’, dan vindt hij ook het stuk dat over verlof gaat.", "Such a helper does not know the documents by heart: it looks them up with every question. It searches by meaning, not only by words. If you ask about ‘days off’, it also finds the piece about leave."],
      maker: ["De documenten worden in stukjes geknipt en als getallen opgeslagen die de betekenis vastleggen. Bij een vraag zoekt het systeem de stukjes die er het meest op lijken en geeft die aan het taalmodel. Zo hoeft het model niet opnieuw getraind te worden.", "The documents are cut into pieces and stored as numbers that capture the meaning. With a question the system looks for the pieces that resemble it most and gives those to the language model. That way the model does not need to be retrained."]
    },
    {
      kop: ["Met de bron erbij", "With the source included"],
      tekst: ["Een goede kennishulp zegt niet alleen het antwoord, maar ook uit welk document het komt, met een link. Zo kun je zelf nakijken of het klopt en of het document nog geldt. Geeft de hulp geen bron, of een bron die er niet over gaat? Wees dan voorzichtig: misschien heeft hij het antwoord zelf aangevuld. Eén tik op de link is sneller dan een fout herstellen die al bij de klant ligt.", "A good knowledge helper does not only give the answer, but also which document it comes from, with a link. That way you can check yourself whether it is right and whether the document still applies. If the helper gives no source, or a source that is not about it? Then be careful: perhaps it filled in the answer itself. One tap on the link is quicker than fixing a mistake that has already reached the customer."],
      bouwer: ["Klik de bron af en toe echt aan. Dat kost even, maar zo zie je of je de hulp kunt vertrouwen. Kijk vooral bij uitzonderingen. De hoofdregel haalt hij meestal goed uit een document, maar het zinnetje ‘tenzij’ valt makkelijk weg.", "Actually click the source now and then. That takes a moment, but that way you see whether you can trust the helper. Check exceptions in particular. It usually gets the main rule from a document right, but the little sentence with ‘unless’ is easily lost."],
      maker: ["Ook met bronnen kan een model een zin verkeerd samenvatten of twee documenten door elkaar halen. Teams testen daarom met een vaste set vragen waarvan ze het goede antwoord kennen.", "Even with sources a model can summarise a sentence wrongly or mix up two documents. Teams therefore test with a fixed set of questions whose right answer they know."]
    },
    {
      kop: ["Rommel erin, rommel eruit", "Garbage in, garbage out"],
      tekst: ["Een kennishulp is zo goed als de documenten waarin hij zoekt. Staan er drie versies van dezelfde regeling, waarvan twee verouderd? Dan kan hij de verkeerde kiezen. Staat iets nergens op papier? Dan kan hij het niet vinden. Wie zo’n hulp invoert, moet dus eerst opruimen: oude versies weg, eigenaars per document en een datum erbij. Dat opruimen loont ook zonder AI.", "A knowledge helper is as good as the documents it searches in. Are there three versions of the same regulation, two of them outdated? Then it may choose the wrong one. Is something not written down anywhere? Then it cannot find it. Whoever introduces such a helper must therefore clean up first: old versions out, owners per document and a date added. That tidying up pays off even without AI."],
      bouwer: ["Opruimen is saai werk, maar het levert ook zonder AI veel op: iedereen vindt sneller het goede document. Begin bij de tien documenten waar het meest naar gevraagd wordt. Alles tegelijk opruimen lukt bijna nooit, en dit merk je de volgende dag al.", "Cleaning up is boring work, but it yields a lot even without AI: everyone finds the right document faster. Start with the ten documents people ask about most. Tidying everything at once almost never works, and this you notice the very next day."],
      maker: ["Bij grote verzamelingen helpt het om documenten te labelen met onderwerp, geldigheid en doelgroep. Dan kan het zoeksysteem verouderde stukken uitsluiten en de nieuwste versie voorrang geven.", "With large collections it helps to label documents with topic, validity and target group. Then the search system can exclude outdated pieces and give priority to the newest version."]
    },
    {
      kop: ["Wie mag wat zien?", "Who may see what?"],
      tekst: ["Niet iedereen mag alle documenten zien. Salarissen, personeelsdossiers en vertrouwelijke plannen zijn alleen voor sommige mensen. Een kennishulp moet zich aan dezelfde regels houden: hij mag alleen zoeken in wat jij ook zelf mag openen. Anders kan iemand met een slimme vraag ineens dingen lezen die geheim zijn. Test dat voordat iedereen hem gebruikt, met een vraag naar iets wat je niet mag zien.", "Not everyone may see all documents. Salaries, personnel files and confidential plans are only for some people. A knowledge helper must keep to the same rules: it may only search in what you are also allowed to open yourself. Otherwise someone with a clever question can suddenly read things that are secret. Test that before everyone uses it, with a question about something you are not allowed to see."],
      bouwer: ["Controleer vooraf welke mappen de hulp kan doorzoeken. Een map die per ongeluk voor iedereen open stond, wordt zo ineens vindbaar.", "Check in advance which folders the helper can search. A folder that was accidentally open to everyone suddenly becomes findable this way."],
      maker: ["Bij invoering blijkt vaak dat rechten op mappen te ruim stonden. Vroeger viel dat niet op omdat niemand die map vond; een zoekende AI vindt hem wel. Rechten opschonen hoort daarom bij de voorbereiding.", "On introduction it often turns out that rights on folders were too broad. Previously that went unnoticed because nobody found the folder; a searching AI does find it. Cleaning up rights is therefore part of the preparation."]
    },
    {
      kop: ["Kennis blijft bewegen", "Knowledge keeps moving"],
      tekst: ["Regels, prijzen en werkwijzen veranderen. Een kennishulp moet daarom bijgehouden worden: nieuwe documenten erin, oude eruit. Spreek af wie dat doet. Vraag collega’s ook om te melden als een antwoord niet klopt. Zo wordt de hulp steeds beter, en blijft de kennis van de organisatie levend in plaats van verstopt in mappen. Een knop ‘dit klopt niet’ onder elk antwoord helpt daarbij.", "Rules, prices and ways of working change. A knowledge helper must therefore be maintained: new documents in, old ones out. Agree who does that. Also ask colleagues to report when an answer is wrong. That way the helper keeps getting better, and the organisation’s knowledge stays alive instead of hidden in folders. A button ‘this is wrong’ under each answer helps with that."],
      bouwer: ["Een knop om een fout antwoord te melden is een eenvoudige manier om dat te organiseren. Laat zo’n melding bij een echt persoon uitkomen die het document kan aanpassen. Komt er nooit antwoord, dan tikt na een maand niemand er meer op.", "A button to report a wrong answer is a simple way to organise that. Make such a report reach a real person who can change the document. If no answer ever comes, nobody taps it any more after a month."],
      maker: ["Teams houden bij welke vragen vaak gesteld worden en welke slecht beantwoord. Dat laat zien welke kennis ontbreekt, en welk document geschreven of verbeterd moet worden.", "Teams keep track of which questions are asked often and which are answered badly. That shows which knowledge is missing, and which document needs to be written or improved."]
    }
  ],
  proef: {
    w: "ai-werk-p-kennis",
    kop: ["Klaar voor een kennishulp?", "Ready for a knowledge helper?"],
    tekst: ["Zeven dingen over de documenten van een organisatie. Helpt dit een kennishulp, of zorgt het voor foute antwoorden?", "Seven things about an organisation’s documents. Does this help a knowledge helper, or does it cause wrong answers?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom geeft een goede kennishulp de bron bij zijn antwoord?", "Why does a good knowledge helper give the source with its answer?"],
      opts: [
        ["Zodat je zelf kunt nakijken of het klopt", "So you can check it yourself"],
        ["Omdat het antwoord dan langer is", "Because the answer is then longer"],
        ["Omdat bronnen altijd kloppen", "Because sources are always right"],
        ["Zodat de schrijver betaald wordt", "So that the writer gets paid for it"]
      ],
      a: 0,
      why: ["Met de bron zie je of het antwoord klopt en of het document nog geldt.", "With the source you see whether the answer is right and whether the document still applies."]
    },
    {
      q: ["Wat moet je doen voordat je een kennishulp invoert?", "What must you do before introducing a knowledge helper?"],
      opts: [
        ["Oude versies van documenten opruimen", "Clearing out old versions of documents"],
        ["Nakijken wie welke mappen mag zien", "Checking who may see which folders"],
        ["Alle documenten voor iedereen openzetten", "Opening all documents to everyone"],
        ["Alle handleidingen weggooien", "Throwing away all manuals"]
      ],
      a: [0, 1],
      why: ["Opruimen en rechten controleren. Alles openzetten maakt geheimen vindbaar.", "Clean up and check rights. Opening everything makes secrets findable."],
      kind: "multiple"
    },
    {
      q: ["Wat kan er gebeuren als rechten op mappen te ruim staan?", "What can happen if rights on folders are too broad?"],
      opts: [
        ["Iemand vindt geheime stukken", "Someone finds secret papers"],
        ["De AI weigert vanaf dan alle vragen", "From then on the AI refuses all questions"],
        ["De mappen worden vanzelf leeg", "The folders empty by themselves"],
        ["Niemand kan nog inloggen", "Nobody can log in any more"]
      ],
      a: 0,
      why: ["Een zoekende AI vindt ook mappen die vroeger niemand vond.", "A searching AI also finds folders that nobody used to find."]
    }
  ],
  kern: [
    ["Een kennishulp zoekt bij elke vraag in de eigen documenten.", "A knowledge helper searches the own documents with every question."],
    ["Hij is zo goed als de documenten: ruim op en houd ze bij.", "It is as good as the documents: clean up and maintain them."],
    ["Hij mag alleen laten zien wat jij zelf mag openen.", "It may only show what you are allowed to open yourself."]
  ]
});
