import { les } from '../../les.ts';

export default les({
  slug: "net-vak-een-aanval-afhandelen",
  titel: ["Een aanval afhandelen", "Handling an attack"],
  doel: ["Volg hoe een organisatie een aanval stap voor stap afhandelt, van de eerste melding tot wat ze ervan leert.", "Follow how an organisation handles an attack step by step, from the first report to what it learns from it."],
  leer: ["Als een aanval toch lukt, telt elke minuut. Een organisatie werkt dan met een vast draaiboek: ontdekken, indammen, opruimen, herstellen en terugkijken. Ze bewaart sporen voor later onderzoek, en meldt een datalek binnen 72 uur bij de toezichthouder. Wie vooraf oefent, maakt onder druk minder fouten.", "If an attack does succeed, every minute counts. An organisation then works with a fixed playbook: detect, contain, clean up, restore and look back. It keeps traces for later investigation, and reports a data breach to the regulator within 72 hours. Whoever practises beforehand makes fewer mistakes under pressure."],
  kaarten: [
    {
      kop: ["Voorbereiden voordat het misgaat", "Preparing before it goes wrong"],
      tekst: ["Een brand blus je beter als je weet waar de blusser hangt. Zo is het ook met een aanval: wie belt wie, wie mag een server uitzetten, en waar liggen de reservekopieën? Dat staat in een draaiboek voor incidentrespons, en dat oefen je. Leg het ook op papier in een la, want als alle computers versleuteld zijn, kun je er op het scherm niet meer bij. Denk ook aan telefoonnummers die je normaal in je toestel opzoekt.", "You put out a fire better if you know where the extinguisher hangs. It is the same with an attack: who calls whom, who may switch off a server, and where are the backups? That is in an incident response playbook, and you practise it. Also keep it on paper in a drawer, because if all the computers are encrypted, you can no longer reach it on screen. Think too of phone numbers you normally look up in your device."],
      bouwer: ["Het draaiboek heet een incidentresponsplan. Er staat een team in (vaak CSIRT genoemd), wie beslist, wie met de pers praat en welke hulp van buiten er is. Oefenen gaat met een tafeloefening: het team speelt aan tafel een verzonnen aanval na.", "The playbook is called an incident response plan. It names a team (often called a CSIRT), who decides, who talks to the press and what outside help there is. Practising is done with a tabletop exercise: the team plays out an invented attack at the table."],
      maker: ["Een bekende indeling komt van NIST (SP 800-61): voorbereiden, ontdekken en analyseren, indammen, uitroeien en herstellen, en terugkijken. Een draaiboek per soort aanval, zoals gijzelsoftware of een gestolen account, maakt de eerste uren sneller. Reservekopieën moeten offline of onveranderbaar zijn, anders versleutelt de aanvaller die ook.", "A well-known division comes from NIST (SP 800-61): prepare, detect and analyse, contain, eradicate and recover, and look back. A playbook per kind of attack, such as ransomware or a stolen account, makes the first hours faster. Backups must be offline or unchangeable, or the attacker encrypts those too."]
    },
    {
      kop: ["Ontdekken", "Detecting"],
      tekst: ["Een aanval begint vaak met iets kleins: een melding van een medewerker, een vreemde regel in het logboek of een klant die belt. Eerst zoek je uit: is dit echt, hoe groot is het en wat is er geraakt? Schrijf vanaf dat moment alles op met de tijd erbij, ook wat je denkt maar nog niet weet. Vaak zit de aanvaller er al langer dan gedacht, soms weken. Stel die ene vraag dus steeds opnieuw: waar begon het?", "An attack often starts with something small: a report from an employee, a strange line in the log or a customer who calls. First you find out: is this real, how big is it and what has been hit? From that moment write everything down with the time, including what you think but do not know yet. Often the attacker has been there longer than thought, sometimes weeks. So keep asking that one question again: where did it start?"],
      bouwer: ["Signalen komen uit logboeken, uit de beveiliging op laptops (EDR) en uit meldingen van mensen. Een SIEM verzamelt alle logboeken op één plek en waarschuwt bij verdachte patronen. Het team noteert vanaf het eerste moment alles met tijd: wat ze zagen en wat ze deden.", "Signals come from logs, from the security software on laptops (EDR) and from reports by people. A SIEM collects all logs in one place and warns about suspicious patterns. From the first moment the team notes everything with the time: what they saw and what they did."],
      maker: ["Bij het analyseren zoekt het team sporen: adressen, bestandsnamen en vingerafdrukken van bestanden. Daarmee bouwen ze een tijdlijn: wanneer kwam de aanvaller binnen? De tijd tussen binnenkomen en ontdekken heet dwell time, en is vaak dagen tot weken.", "While analysing, the team looks for traces: addresses, file names and fingerprints of files. With those they build a timeline: when did the attacker get in? The time between getting in and being detected is called dwell time, and is often days to weeks."]
    },
    {
      kop: ["Indammen", "Containing"],
      tekst: ["Daarna moet de schade stoppen. Haal een besmette laptop van het netwerk, blokkeer een gestolen account, sluit een open deur. Maar zet niet alles meteen uit: in het geheugen staan sporen die je nodig hebt om te snappen wat er gebeurde. Het is als bij een lekkende kraan: eerst de hoofdkraan dicht, dan pas dweilen. Soms betekent dit dat er een dag niets werkt, en dat iemand dat besluit moet durven nemen.", "Then the damage must stop. Take an infected laptop off the network, block a stolen account, close an open door. But do not switch everything off at once: the memory holds traces you need to understand what happened. It is as with a leaking tap: first close the main tap, only then mop. Sometimes this means that nothing works for a day, and that someone has to dare to take that decision."],
      bouwer: ["Kort indammen is snel isoleren. Lang indammen is een systeem afgeschermd laten draaien terwijl je een schone vervanging bouwt. Voor bewijs maak je eerst een kopie van het geheugen en de schijf, met een vingerafdruk erbij, zodat je later kunt aantonen dat er niets aan veranderd is.", "Short-term containment is quickly isolating. Long-term containment is letting a system run walled off while you build a clean replacement. For evidence you first make a copy of the memory and the disk, with a fingerprint, so you can later show nothing was changed."],
      maker: ["Die zorg voor bewijs heet chain of custody: wie had de kopie wanneer in handen. Een aanvaller die merkt dat hij ontdekt is, kan haast maken of sporen wissen. Daarom dam je soms op alle plekken tegelijk in, in plaats van één gat per keer.", "That care for evidence is called the chain of custody: who had the copy in hand when. An attacker who notices they have been discovered may hurry or wipe traces. That is why you sometimes contain everywhere at once, instead of one hole at a time."]
    },
    {
      kop: ["Opruimen en herstellen", "Cleaning up and restoring"],
      tekst: ["Dan gaat de aanvaller eruit: de kwaadaardige software weg, wachtwoorden en sleutels vervangen, het gat dicht. Daarna zet je systemen terug vanaf een schone reservekopie, en kijk je extra goed mee of hij niet terugkomt. Begin met wat het hardst nodig is, zoals bellen en betalen. Haast is hier een valkuil: zit het gat er nog, dan ben je volgende week weer terug bij af.", "Then the attacker goes out: the malicious software removed, passwords and keys replaced, the hole closed. After that you put systems back from a clean backup, and watch extra carefully that they do not come back. Start with what is needed most, such as phoning and paying. Haste is a trap here: if the hole is still there, you are back where you started next week."],
      bouwer: ["Opruimen moet overal tegelijk, anders gebruikt de aanvaller een achterdeur die je miste. Na het herstel let het team weken extra op dezelfde sporen. Een reservekopie terugzetten helpt alleen als die van vóór de inbraak is.", "Cleaning up must happen everywhere at once, or the attacker uses a back door you missed. After restoring, the team watches extra closely for the same traces for weeks. Restoring a backup only helps if it is from before the break-in."],
      maker: ["Bij een grote inbraak gaat het niet alleen om wachtwoorden van mensen, maar ook om sleutels van servers en diensten. Vaak is opnieuw installeren vanaf nul veiliger dan schoonmaken, omdat je nooit zeker weet of je alles vond.", "With a big break-in it is not only about people’s passwords, but also about the keys of servers and services. Reinstalling from scratch is often safer than cleaning, because you never know for sure that you found everything."]
    },
    {
      kop: ["Melden en leren", "Reporting and learning"],
      tekst: ["Zijn er persoonsgegevens gelekt, dan meldt de organisatie dat binnen 72 uur bij de Autoriteit Persoonsgegevens, en soms ook aan de mensen zelf. Na afloop kijkt het team rustig terug: wat ging goed, wat kan beter, zonder een schuldige aan te wijzen. Meestal blijkt dat er al dagen eerder iets te zien was, en dat niemand het durfde te zeggen. Dat lossen de besten als eerste op.", "If personal data has leaked, the organisation reports it within 72 hours to the Dutch Data Protection Authority, and sometimes also to the people themselves. Afterwards the team looks back calmly: what went well, what can be better, without blaming anyone. It usually turns out that something was visible days earlier, and that nobody dared to say so. The best teams solve that first."],
      bouwer: ["De meldplicht voor datalekken komt uit de AVG, de Europese privacywet. Door de Europese NIS2-richtlijn moeten belangrijke organisaties ook een flinke aanval melden, met een eerste waarschuwing binnen 24 uur. Het terugkijken heet een evaluatie, of post-mortem.", "The duty to report data breaches comes from the GDPR, the European privacy law. Through the European NIS2 directive, important organisations must also report a serious attack, with a first warning within 24 hours. The looking back is called an evaluation, or post-mortem."],
      maker: ["NIS2 vraagt een vroege waarschuwing binnen 24 uur, een melding binnen 72 uur en een eindverslag binnen een maand. Elk EU-land zet NIS2 om in een eigen wet. Een evaluatie zonder schuldvraag (blameless) levert eerlijkere antwoorden op, en dus betere verbeteringen.", "NIS2 asks for an early warning within 24 hours, a notification within 72 hours and a final report within a month. Every EU country turns NIS2 into its own law. An evaluation without blame (blameless) gives more honest answers, and therefore better improvements."]
    },
    {
      kop: ["Oefenen aan tafel", "Practising at the table"],
      tekst: ["Net als een brandoefening kun je ook een aanval oefenen, zonder dat er echt iets gebeurt. De belangrijkste mensen zitten een ochtend aan tafel. Iemand vertelt stap voor stap een verzonnen aanval: de bestanden op de server zijn versleuteld en er ligt een losgeldbrief. Wat doe je nu? Wie bel je? Wat zeg je tegen klanten? Vaak blijkt een nummer dan niet te kloppen.", "Just like a fire drill you can also practise an attack, without anything really happening. The key people sit at a table for a morning. Someone tells a made-up attack step by step: the files on the server are encrypted and there is a ransom note. What do you do now? Who do you call? What do you tell customers? Often a number then turns out to be wrong."],
      bouwer: ["Zo’n oefening laat zien wat ontbreekt. Het telefoonnummer van de beheerder staat alleen op de server die net op slot zit. Niemand weet of de reservekopieën echt werken. Of niemand mag beslissen om de webwinkel uit te zetten. Dat soort gaten vind je liever op een rustige ochtend dan midden in de nacht tijdens een echte aanval.", "Such an exercise shows what is missing. The admin’s phone number is only on the server that has just been locked. Nobody knows whether the backups really work. Or nobody is allowed to decide to switch off the web shop. You would rather find such gaps on a quiet morning than in the middle of the night during a real attack."],
      maker: ["Een tabletop exercise doorloopt een scenario met injects per fase (detectie, escalatie, containment, communicatie, herstel) tegen het incident response plan. Uitkomsten: ontbrekende playbooks, out-of-band communicatiemiddelen, onduidelijke beslisbevoegdheid, niet-geteste restores. NIS2 verplicht essentiële entiteiten tot incidentmelding binnen 24 uur (early warning).", "A tabletop exercise walks through a scenario with injects per phase (detection, escalation, containment, communication, recovery) against the incident response plan. Outcomes: missing playbooks, out-of-band communication means, unclear decision authority, untested restores. NIS2 requires essential entities to report incidents within 24 hours (early warning)."]
    }
  ],
  proef: {
    w: "incident",
    kop: ["Proefje: de stappen bij een aanval", "Try it: the steps in an attack"],
    tekst: ["Zet de stappen waarmee een organisatie een aanval afhandelt in de goede volgorde.", "Put the steps an organisation uses to handle an attack in the right order."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom zet je een besmette server niet meteen uit?", "Why do you not switch off an infected server straight away?"],
      opts: [
        ["In het geheugen staan sporen die je nodig hebt", "The memory holds traces you need"],
        ["Uitzetten maakt de server altijd kapot", "Switching off always breaks the server"],
        ["Een server mag je volgens de wet nooit uitzetten", "By law you may never switch off a server"],
        ["De aanvaller ziet dan meteen je wachtwoord", "The attacker then sees your password at once"]
      ],
      a: 0,
      why: ["Eerst bewijs veiligstellen, dan isoleren.", "First secure evidence, then isolate."]
    },
    {
      q: ["Binnen hoeveel tijd meldt een organisatie een datalek bij de Autoriteit Persoonsgegevens?", "Within how much time does an organisation report a data breach to the Dutch Data Protection Authority?"],
      opts: [
        ["72 uur", "72 hours"],
        ["Een week", "A week"],
        ["30 dagen", "30 days"],
        ["Een jaar", "A year"]
      ],
      a: 0,
      why: ["Zo staat het in de AVG.", "That is what the GDPR says."]
    },
    {
      q: ["Zet de stappen bij een aanval in de goede volgorde.", "Put the steps in an attack in the right order."],
      opts: [
        ["Ontdekken", "Detect"],
        ["Indammen", "Contain"],
        ["Opruimen", "Clean up"],
        ["Herstellen", "Restore"],
        ["Terugkijken", "Look back"]
      ],
      why: ["Eerst stop je de schade, dan maak je schoon, en daarna herstel en leer je.", "First you stop the damage, then you clean up, and after that you restore and learn."],
      kind: "order"
    }
  ],
  kern: [
    ["Een aanval afhandelen gaat in stappen: ontdekken, indammen, opruimen, herstellen en terugkijken.", "Handling an attack goes in steps: detect, contain, clean up, restore and look back."],
    ["Eerst sporen veiligstellen, dan isoleren: in het geheugen zit bewijs dat bij uitzetten verdwijnt.", "First secure traces, then isolate: the memory holds evidence that disappears when switched off."],
    ["Een datalek meld je binnen 72 uur bij de Autoriteit Persoonsgegevens.", "A data breach is reported within 72 hours to the Dutch Data Protection Authority."]
  ]
});
