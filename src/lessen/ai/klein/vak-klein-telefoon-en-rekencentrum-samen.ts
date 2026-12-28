import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-klein-telefoon-en-rekencentrum-samen",
  titel: ["Telefoon en rekencentrum samen", "Phone and data centre together"],
  doel: ["Ontdek hoe je telefoon en een rekencentrum samenwerken, en wat er dan je toestel verlaat.", "Discover how your phone and a data centre work together, and what leaves your device then."],
  leer: ["Een vraag gaat eerst naar het kleine model op je telefoon. Is die te moeilijk, dan gaat alleen wat nodig is naar een groot model in een rekencentrum. Met hulpmiddelen op het toestel en kleine aanpasstukjes per taak kan het kleine model veel zelf, en een open model kun je ook zelf op je laptop draaien.", "A question first goes to the small model on your phone. If it is too hard, only what is needed goes to a large model in a data centre. With tools on the device and small add-ons per task the small model can do a lot itself, and you can also run an open model yourself on your laptop."],
  kaarten: [
    {
      kop: ["Eerst zelf proberen", "Try yourself first"],
      tekst: ["Veel assistenten werken in twee lagen. Een vraag gaat eerst naar het kleine model op je telefoon. Kan dat het aan, dan blijft alles op je toestel. Is de vraag te moeilijk, dan gaat hij naar een groot model in een rekencentrum. Het lijkt op de huisarts en het ziekenhuis: de meeste klachten kan de eerste zelf af, en alleen voor de lastige word je doorgestuurd. Goede apps laten zien wanneer je vraag het toestel verlaat.", "Many assistants work in two layers. A question first goes to the small model on your phone. If it can handle it, everything stays on your device. If the question is too hard, it goes to a large model in a data centre. It is like the family doctor and the hospital: the first can handle most complaints, and only for the difficult ones are you sent on. Good apps show when your question leaves the device."],
      bouwer: ["Een klein model beslist welke kant op: het schat in hoe moeilijk de vraag is en of er kennis nodig is die alleen in de cloud zit.", "A small model decides which way to go: it estimates how hard the question is and whether knowledge is needed that only the cloud has."],
      maker: ["De verdeler kan een apart klein model zijn of een stap van het lokale model zelf. Hij moet goedkoop zijn, en vooral geen moeilijke vragen lokaal houden die het kleine model slecht doet.", "The dispatcher can be a separate small model or a step of the local model itself. It must be cheap, and above all not keep hard questions local that the small model does badly."]
    },
    {
      kop: ["Wat er mee naar de cloud gaat", "What goes along to the cloud"],
      tekst: ["Gaat een vraag naar het rekencentrum, dan gaat er ook informatie mee. Een goed ontwerp stuurt alleen wat nodig is: niet je hele berichtenarchief, maar de paar zinnen die ertoe doen. Zo blijft het meeste op je telefoon. Vraag je hoe laat je vlucht gaat, dan is die ene mail met het ticket genoeg. Kijk in de instellingen of je dit kunt uitzetten, als je liever hebt dat er helemaal niets weggaat.", "When a question goes to the data centre, information goes along too. A good design sends only what is needed: not your whole message archive, but the few sentences that matter. That way most stays on your phone. If you ask what time your flight leaves, that one email with the ticket is enough. Check in the settings whether you can switch this off, if you would rather nothing left at all."],
      bouwer: ["Sommige makers bouwen hun rekencentrum zo dat zelfs zij de vragen niet kunnen inzien en niets bewaren, en laten buitenstaanders dat controleren. Of dat klopt, moet je wel op hun woord en op die controles geloven.", "Some makers build their data centre so that even they cannot see the questions and keep nothing, and let outsiders check that. Whether that is true, you do have to take on their word and those checks."],
      maker: ["Technieken zijn alleen de nodige context meesturen, verzoeken niet opslaan en een versleutelde verbinding met een server waarvan de software publiek te controleren is. Het blijft een afweging: lokaal rekenen is de sterkste garantie.", "Techniques are sending only the necessary context, not storing requests and an encrypted connection to a server whose software can be publicly checked. It remains a trade-off: computing locally is the strongest guarantee."]
    },
    {
      kop: ["Kennis van nu", "Knowledge of now"],
      tekst: ["Een model op je telefoon weet alleen wat er tijdens zijn training in ging. Voor het weer, het nieuws of een treintijd moet het iets opzoeken. Dat kan het kleine model zelf doen met een hulpmiddel, zonder dat er een groot model nodig is. Het kleine model hoeft het antwoord dus niet te weten; het moet alleen snappen waar het te vinden is. Zonder verbinding valt dat weg, en dan hoort het eerlijk te zeggen dat het dit nu niet kan.", "A model on your phone only knows what went in during its training. For the weather, the news or a train time it has to look something up. The small model can do that itself with a tool, without needing a large model. So the small model does not need to know the answer; it only has to understand where to find it. Without a connection that falls away, and then it should honestly say it cannot do this now."],
      bouwer: ["Kleine modellen met goede hulpmiddelen komen zo ver. Het model hoeft niet alles te weten, als het maar weet waar het moet zoeken.", "Small models with good tools get far this way. The model does not need to know everything, as long as it knows where to look."],
      maker: ["Hulpmiddelen op het toestel, zoals agenda, contacten en instellingen, maken het lokale model nuttig zonder dat persoonlijke gegevens de telefoon verlaten. Alleen voor kennis van buiten is een verzoek over het netwerk nodig.", "Tools on the device, like calendar, contacts and settings, make the local model useful without personal data leaving the phone. Only for outside knowledge is a request over the network needed."]
    },
    {
      kop: ["Eén basis, veel taken", "One base, many tasks"],
      tekst: ["Een telefoon kan geen tien losse modellen voor tien taken bewaren. Daarom is er één basismodel, met voor elke taak een klein aanpasstukje: een voor samenvatten, een voor berichten herschrijven, een voor meldingen sorteren. Het juiste stukje wordt erbij geladen als het nodig is. Vergelijk het met een boormachine met losse boortjes: één motor, en voor elke klus een ander opzetstuk.", "A phone cannot keep ten separate models for ten tasks. That is why there is one base model, with a small add-on for every task: one for summarising, one for rewriting messages, one for sorting notifications. The right add-on is loaded when it is needed. Compare it with a drill with separate bits: one motor, and a different attachment for each job."],
      bouwer: ["Zo’n aanpasstukje is een handvol extra gewichten naast het basismodel. Het is maar een paar procent van de grootte, en wisselen gaat snel.", "Such an add-on is a handful of extra weights next to the base model. It is only a few percent of the size, and switching is fast."],
      maker: ["Per taak legt men twee smalle extra tabellen over de gewichten van het basismodel, samen enkele tientallen megabytes. Het basismodel blijft één keer in het geheugen staan en wordt door alle taken gedeeld.", "Per task two narrow extra tables are laid over the weights of the base model, together a few tens of megabytes. The base model stays in memory once and is shared by all tasks."]
    },
    {
      kop: ["Open modellen op je laptop", "Open models on your laptop"],
      tekst: ["Je kunt ook zelf een open model downloaden en op je laptop of telefoon draaien, met een gratis app. Dan bepaal jij welk model het is, en gaat er niets naar buiten. Zo ontdek je zelf wat kleine modellen wel en niet kunnen. Begin met een model van een paar gigabyte en stel het dezelfde vragen als je gewone chatbot. Reken wel op een warme telefoon, en op antwoorden die korter en soms wat simpeler zijn.", "You can also download an open model yourself and run it on your laptop or phone, with a free app. Then you decide which model it is, and nothing goes out. That way you discover yourself what small models can and cannot do. Start with a model of a few gigabytes and ask it the same questions as your usual chatbot. Do expect a warm phone, and answers that are shorter and sometimes a bit simpler."],
      bouwer: ["Let op de grootte: kies een model dat met 4 bits ruim in het geheugen past. Op een laptop met 16 gigabyte past een model van 7 of 8 miljard gewichten goed.", "Watch the size: choose a model that fits comfortably in memory with 4 bits. On a laptop with 16 gigabytes a model of 7 or 8 billion weights fits well."],
      maker: ["Open gewichten worden in verschillende kwantiseringen aangeboden; 4 bits met een schaal per groepje is een gangbare middenweg. Kijk ook naar de licentie: niet elk open model mag je voor alles gebruiken.", "Open weights are offered in different quantisations; 4 bits with a scale per group is a common middle way. Also look at the licence: not every open model may be used for everything."]
    },
    {
      kop: ["Een voorbeeld: drie vragen", "An example: three questions"],
      tekst: ["Je zegt: zet een wekker om zeven uur. Dat doet het kleine model op je telefoon meteen, zonder internet. Je vraagt: vat dit lange artikel samen. Dat gaat misschien ook nog op je telefoon. Je vraagt: plan een reis van vier dagen door Italië met treinen en hotels. Dat is te groot, en gaat naar het rekencentrum. Jij merkt alleen dat het ene antwoord wat langer duurt.", "You say: set an alarm for seven o’clock. The small model on your phone does that straight away, without internet. You ask: summarise this long article. That may still work on your phone. You ask: plan a four-day trip through Italy by train with hotels. That is too big, and goes to the data centre. You only notice that one answer takes a bit longer."],
      bouwer: ["Een kleine kiezer op de telefoon schat hoe moeilijk een vraag is en of er kennis van buiten nodig is. Eenvoudige opdrachten blijven lokaal. Lastige vragen gaan, met zo min mogelijk persoonlijke gegevens, naar een groot model. Sommige makers laten die servers controleren zodat ze niets bewaren.", "A small chooser on the phone estimates how hard a question is and whether outside knowledge is needed. Simple commands stay local. Hard questions go, with as little personal data as possible, to a large model. Some makers have those servers checked so that they keep nothing."],
      maker: ["Hybride inferentie gebruikt een router (vaak het lokale model zelf) om te bepalen wanneer te escaleren. Privacy-ontwerpen zoals Private Cloud Compute laten de serverkant stateloos draaien op controleerbare software, zonder opslag van verzoeken en zonder toegang voor beheerders.", "Hybrid inference uses a router (often the local model itself) to decide when to escalate. Privacy designs such as Private Cloud Compute run the server side statelessly on verifiable software, without storing requests and without access for administrators."]
    }
  ],
  proef: {
    w: "kleinSamen",
    kop: ["Van telefoon naar rekencentrum", "From phone to data centre"],
    tekst: ["Zet op volgorde wat er gebeurt als een vraag te moeilijk is voor je telefoon.", "Put in order what happens when a question is too hard for your phone."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Wat gaat er naar het rekencentrum als je telefoon een vraag niet aankan?", "What goes to the data centre when your phone cannot handle a question?"],
      opts: [
        ["Alleen de vraag en de zinnen die nodig zijn", "Only the question and the sentences it needs"],
        ["Al je berichten en foto’s, voor de zekerheid", "All your messages and photos, to be safe"],
        ["Het hele model van je telefoon", "The whole model of your phone"],
        ["Niets, de telefoon geeft dan geen antwoord", "Nothing, the phone then gives no answer"]
      ],
      a: 0,
      why: ["Een goed ontwerp stuurt alleen wat nodig is.", "A good design sends only what is needed."]
    },
    {
      q: ["Hoe doet één basismodel op je telefoon toch veel verschillende taken?", "How does one base model on your phone still do many different tasks?"],
      opts: [
        ["Met een klein aanpasstukje per taak dat erbij geladen wordt", "With a small add-on per task that is loaded alongside"],
        ["Door voor elke taak een nieuw model te downloaden", "By downloading a new model for every task"],
        ["Door elke taak naar de cloud te sturen", "By sending every task to the cloud"],
        ["Door elke nacht opnieuw te leren van al je gegevens", "By learning again from all your data every night"]
      ],
      a: 0,
      why: ["Aanpasstukjes zijn een paar procent van de grootte.", "Add-ons are a few percent of the size."]
    },
    {
      q: ["Hoe weet een klein model op je telefoon hoe laat je trein gaat?", "How does a small model on your phone know when your train leaves?"],
      opts: [
        ["Het zoekt het op met een hulpmiddel", "It looks it up with a tool"],
        ["Het heeft alle dienstregelingen uit zijn hoofd geleerd", "It has learned all timetables by heart"],
        ["Het raadt een tijd die logisch klinkt", "It guesses a time that sounds logical"],
        ["Het vraagt het aan andere telefoons in de buurt", "It asks other phones nearby"]
      ],
      a: 0,
      why: ["Kennis van nu komt uit opzoeken, niet uit training.", "Knowledge of now comes from looking up, not from training."]
    }
  ],
  kern: [
    ["Een vraag gaat eerst naar het kleine model, en pas als het moet naar buiten.", "A question first goes to the small model, and only out if it must."],
    ["Een goed ontwerp stuurt alleen mee wat nodig is.", "A good design only sends along what is needed."],
    ["Eén basismodel krijgt per taak een klein aanpasstukje.", "One base model gets a small adapter per task."]
  ]
});
