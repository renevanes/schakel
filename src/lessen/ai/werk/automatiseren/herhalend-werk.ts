import { les } from '../../../les.ts';

export default les({
  slug: "ai-werk-herhalend-werk",
  titel: ["Herhalend werk laten lopen", "Letting repetitive work run"],
  doel: ["Ontdek hoe je herhalend werk met AI laat lopen in een vaste werkstroom, en waar een mens moet blijven meekijken.", "Discover how to let repetitive work run with AI in a fixed workflow, and where a person must keep watching."],
  leer: ["Een werkstroom is een vaste reeks stappen die vanzelf loopt: een mail komt binnen, AI sorteert hem, een programma zet hem in het goede vakje. AI is goed in de stap met taal; vaste regels doen de rest. Bij twijfel gaat het naar een mens.", "A workflow is a fixed series of steps that runs by itself: an email comes in, AI sorts it, a program puts it in the right box. AI is good at the language step; fixed rules do the rest. When in doubt it goes to a person."],
  kaarten: [
    {
      kop: ["Steeds hetzelfde werk", "The same work over and over"],
      tekst: ["Veel werk bestaat uit steeds dezelfde stappen. Een factuur komt binnen, je leest het bedrag en de leverancier, en je zet dat in de boekhouding. Een klant mailt, je leest waar het over gaat en stuurt het door naar de goede collega. Zulke stappen kun je laten lopen in een werkstroom, zodat jij alleen nog de uitzonderingen hoeft te doen. Schrijf de stappen eerst eens op papier.", "A lot of work consists of the same steps over and over. An invoice comes in, you read the amount and the supplier, and you enter that into the accounts. A customer emails, you read what it is about and forward it to the right colleague. You can let such steps run in a workflow, so that you only have to handle the exceptions. First write the steps down on paper."],
      bouwer: ["Een werkstroom is een vaste reeks stappen die vanzelf start als er iets binnenkomt. Wat hem laat beginnen heet een trigger, bijvoorbeeld een nieuwe mail. Daarna volgt elke stap op de vorige, tot het klaar is of een mens moet kijken.", "A workflow is a fixed series of steps that starts by itself when something comes in. What makes it start is called a trigger, for example a new email. Then each step follows the previous one, until it is done or a person has to look."],
      maker: ["De trigger is vaak een webhook: de mailserver stuurt zelf een seintje zodra er iets binnenkomt. Dat bericht gaat eerst in een wachtrij, zodat een piek van 500 mails niets laat vallen. Een stap haalt een bericht uit de rij, doet zijn werk en streept het pas daarna af. Valt de stap halverwege uit, dan staat het bericht er nog en is er niets kwijt.", "The trigger is often a webhook: the mail server itself sends a signal as soon as something comes in. That message first goes into a queue, so that a peak of 500 emails drops nothing. A step takes a message from the queue, does its work and only then ticks it off. If the step fails halfway, the message is still there and nothing is lost."]
    },
    {
      kop: ["AI voor de taalstap", "AI for the language step"],
      tekst: ["In een goede werkstroom doet AI alleen de stap waar hij goed in is: taal begrijpen. Hij leest de mail en zegt: ‘dit is een klacht over een levering’. Daarna doet een gewoon programma de rest met vaste regels: klachten gaan naar de klantenservice, met een kopie naar de magazijnchef. Zo weet je precies wat er gebeurt. Gaat er iets mis, dan zie je ook in welke stap het gebeurde.", "In a good workflow AI only does the step it is good at: understanding language. It reads the email and says: ‘this is a complaint about a delivery’. After that a normal program does the rest with fixed rules: complaints go to customer service, with a copy to the warehouse manager. That way you know exactly what happens. If something goes wrong, you can also see in which step it happened."],
      bouwer: ["Laat AI kiezen uit een vaste lijst, zoals klacht, vraag of bestelling. Dan kan hij geen rare antwoorden geven.", "Let AI choose from a fixed list, like complaint, question or order. Then it cannot give strange answers."],
      maker: ["Dit heet classificatie. Het model geeft JSON terug met twee velden: soort, met als keuze klacht, vraag, bestelling of onbekend, en bedrag, een getal. Het programma controleert dat en kiest met een gewone if de volgende stap. De keuze onbekend is belangrijk: zonder die uitweg moet het model een mail die nergens past toch ergens in stoppen.", "This is called classification. The model returns JSON with two fields: type, with the options complaint, question, order or unknown, and amount, a number. The program checks that and picks the next step with an ordinary if. The option unknown is important: without that way out the model has to squeeze an email that fits nowhere into something anyway."]
    },
    {
      kop: ["Twijfel naar een mens", "Doubt to a person"],
      tekst: ["AI weet niet altijd zeker wat iets is. Een mail kan een klacht én een bestelling zijn, of in een andere taal geschreven. Laat de werkstroom daarom alles waar de AI twijfelt, of wat niet in de lijst past, naar een mens sturen. Zo gaat het makkelijke werk vanzelf en ziet een mens de lastige gevallen. Komt er bijna alles bij een mens terecht, dan is je lijst te kort. Komt er nooit iets, dan is hij waarschijnlijk te zeker van zijn zaak.", "AI does not always know for sure what something is. An email can be a complaint and an order, or written in another language. So let the workflow send everything the AI doubts about, or that does not fit the list, to a person. That way the easy work goes by itself and a person sees the hard cases. If almost everything ends up with a person, your list is too short. If nothing ever does, it is probably too sure of itself."],
      bouwer: ["Begin met een werkstroom die alleen voorstelt, en laat een mens elke stap bevestigen. Pas als dat weken goed gaat, laat je het vanzelf lopen.", "Start with a workflow that only suggests, and let a person confirm every step. Only when that goes well for weeks do you let it run by itself."],
      maker: ["Kies de drempel met twee maten. Precisie: van alles wat als klacht doorging, hoeveel was er echt een klacht? Recall: van alle echte klachten, hoeveel ving je er? Een hogere drempel geeft meer precisie, maar ook meer werk voor mensen. En meldt het model 90 procent zekerheid, dan heeft het niet vanzelf 9 van de 10 keer gelijk. Dat meet je na op een steekproef.", "Choose the threshold with two measures. Precision: of everything that passed as a complaint, how much really was one? Recall: of all real complaints, how many did you catch? A higher threshold gives more precision, but also more work for people. And if the model reports 90 percent certainty, it is not automatically right 9 times out of 10. You check that on a sample."]
    },
    {
      kop: ["Steekproeven", "Samples"],
      tekst: ["Ook als een werkstroom goed loopt, kijk je af en toe mee. Neem elke week een paar willekeurige gevallen en kijk of de AI het goed deed. Gaat het ineens vaker mis, bijvoorbeeld omdat klanten over een nieuw product mailen, dan zie je dat op tijd. Zonder steekproeven merk je het pas als een klant boos belt. Schrijf op hoeveel er fout waren, dan zie je na een paar maanden of het beter of slechter gaat.", "Even if a workflow runs well, you still check it now and then. Take a few random cases every week and see whether the AI did it right. If it suddenly goes wrong more often, for example because customers are emailing about a new product, you see that in time. Without samples you only notice when a customer calls angrily. Note how many were wrong, and after a few months you see whether it is getting better or worse."],
      bouwer: ["Een werkstroom die nooit wordt nagekeken, gaat ongemerkt slechter werken. Kies die gevallen echt willekeurig, en niet alleen de rare. Anders weet je niet hoe het met de gewone gevallen gaat, en dat zijn de meeste.", "A workflow that is never checked gets worse unnoticed. Pick those cases truly at random, and not only the odd ones. Otherwise you do not know how the ordinary cases are doing, and those are most of them."],
      maker: ["Hoeveel gevallen zijn genoeg? Vind je in 50 willekeurige gevallen geen enkele fout, dan ligt het echte foutpercentage met 95 procent zekerheid onder ongeveer 3 ÷ 50 = 6 procent. Dit heet de regel van drie. Volg ook welk deel naar een mens gaat. Stijgt dat, dan is de invoer veranderd of heeft de aanbieder een nieuwe versie van het model neergezet.", "How many cases are enough? If you find not a single mistake in 50 random cases, the real error rate is below about 3 ÷ 50 = 6 percent with 95 percent certainty. This is called the rule of three. Also track which share goes to a person. If that rises, the input has changed or the provider has put a new version of the model in place."]
    },
    {
      kop: ["Wat het oplevert", "What it yields"],
      tekst: ["Een goede werkstroom haalt het saaie werk weg, zodat mensen tijd hebben voor wat aandacht vraagt: de boze klant, de bijzondere bestelling, het probleem dat niemand voorzag. Reken vooraf uit hoeveel tijd het scheelt, en reken ook het nakijken en bijhouden mee. En spreek met het team af wie de werkstroom beheert. Zonder beheerder verouderen de regels, en dan loopt het vanzelf de verkeerde kant op.", "A good workflow takes away the boring work, so that people have time for what needs attention: the angry customer, the special order, the problem nobody foresaw. Work out in advance how much time it saves, and include the checking and maintaining. And agree with the team who manages the workflow. Without someone in charge the rules grow old, and then it runs the wrong way by itself."],
      bouwer: ["Een werkstroom zonder eigenaar raakt na een tijd vergeten en gaat fouten maken die niemand opmerkt. Zet daarom de naam van de beheerder in de werkstroom zelf, en een datum waarop iemand hem opnieuw bekijkt. Een vervanger hoort er ook bij.", "A workflow without an owner gets forgotten after a while and starts making mistakes nobody notices. So put the owner’s name in the workflow itself, and a date on which someone reviews it. A stand-in belongs there too."],
      maker: ["Reken met de hele keten. 400 mails per week van 2 minuten is ruim 13 uur. Gaat 80 procent vanzelf en kost nakijken 1 uur, dan blijft er ruim 9 uur winst over. Leg ook vast wat er bij een storing gebeurt: na 3 mislukte pogingen, met steeds een langere pauze ertussen, gaat het bericht naar een aparte lijst voor een mens.", "Calculate with the whole chain. 400 emails a week at 2 minutes each is over 13 hours. If 80 percent goes by itself and checking costs 1 hour, over 9 hours of gain remain. Also record what happens in a fault: after 3 failed attempts, with an ever longer pause in between, the message goes to a separate list for a person."]
    }
  ],
  proef: {
    w: "ai-werk-p-werkstroom",
    kop: ["Bouw de werkstroom", "Build the workflow"],
    tekst: ["Zo loopt een werkstroom voor binnenkomende mails. Zet de stappen in de goede volgorde.", "This is how a workflow for incoming emails runs. Put the steps in the right order."],
    opdracht: ["Zet alle stappen op hun plek.", "Put all steps in their place."]
  },
  vragen: [
    {
      q: ["Welke stap in een werkstroom laat je AI doen?", "Which step in a workflow do you let AI do?"],
      opts: [
        ["De stap met taal begrijpen", "Understanding the language"],
        ["Alle stappen tegelijk, van begin tot eind", "All steps at once, from start to finish"],
        ["Alleen het versturen", "Only the sending"],
        ["Het betalen van facturen", "Paying invoices"]
      ],
      a: 0,
      why: ["AI is goed in taal. Vaste regels doen de rest, zodat je weet wat er gebeurt.", "AI is good at language. Fixed rules do the rest, so you know what happens."]
    },
    {
      q: ["Wat gebeurt er met gevallen waar de AI over twijfelt?", "What happens to cases the AI doubts about?"],
      opts: [
        ["Ze gaan naar een mens", "They go to a person"],
        ["Ze worden weggegooid", "They are thrown away"],
        ["AI kiest gewoon iets", "AI just picks something"],
        ["Ze blijven liggen", "They are left lying"]
      ],
      a: 0,
      why: ["Het makkelijke werk gaat vanzelf; een mens ziet de lastige gevallen.", "The easy work goes by itself; a person sees the hard cases."]
    },
    {
      q: ["Zet de stappen van een werkstroom in de goede volgorde.", "Put the steps of a workflow in the right order."],
      opts: [
        ["Een mail komt binnen", "An email comes in"],
        ["AI kiest de soort uit een vaste lijst", "AI chooses the type from a fixed list"],
        ["Een programma stuurt hem naar de goede collega", "A program sends it to the right colleague"],
        ["Een mens kijkt een steekproef na", "A person checks a sample"]
      ],
      why: ["Binnenkomen, AI leest, vaste regels sturen door, en een mens kijkt mee.", "Coming in, AI reads, fixed rules forward, and a person watches along."],
      kind: "order"
    }
  ],
  kern: [
    ["Een werkstroom laat herhalend werk vanzelf lopen.", "A workflow lets repetitive work run by itself."],
    ["AI doet de taalstap; vaste regels en een mens doen de rest.", "AI does the language step; fixed rules and a person do the rest."],
    ["Kijk met steekproeven mee en geef de werkstroom een eigenaar.", "Watch along with samples and give the workflow an owner."]
  ]
});
