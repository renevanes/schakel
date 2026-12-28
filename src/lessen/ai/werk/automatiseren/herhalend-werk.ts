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
      maker: ["Werkstromen bestaan al lang, maar konden alleen met vaste regels werken. Nieuw is dat AI een stap met rommelige tekst kan doen, zoals een mail begrijpen of gegevens uit een scan halen, die vroeger een mens moest doen.", "Workflows have existed for a long time, but could only work with fixed rules. What is new is that AI can do a step with messy text, like understanding an email or pulling data from a scan, which a person used to have to do."]
    },
    {
      kop: ["AI voor de taalstap", "AI for the language step"],
      tekst: ["In een goede werkstroom doet AI alleen de stap waar hij goed in is: taal begrijpen. Hij leest de mail en zegt: ‘dit is een klacht over een levering’. Daarna doet een gewoon programma de rest met vaste regels: klachten gaan naar de klantenservice, met een kopie naar de magazijnchef. Zo weet je precies wat er gebeurt. Gaat er iets mis, dan zie je ook in welke stap het gebeurde.", "In a good workflow AI only does the step it is good at: understanding language. It reads the email and says: ‘this is a complaint about a delivery’. After that a normal program does the rest with fixed rules: complaints go to customer service, with a copy to the warehouse manager. That way you know exactly what happens. If something goes wrong, you can also see in which step it happened."],
      bouwer: ["Laat AI kiezen uit een vaste lijst, zoals klacht, vraag of bestelling. Dan kan hij geen rare antwoorden geven.", "Let AI choose from a fixed list, like complaint, question or order. Then it cannot give strange answers."],
      maker: ["Door AI een vast formaat te laten teruggeven, bijvoorbeeld een veld soort en een veld bedrag, kan het programma daarna betrouwbaar verder. Veel aanbieders kunnen afdwingen dat het model zich aan zo’n vast formaat houdt.", "By having AI return a fixed format, for example a field type and a field amount, the program can then continue reliably. Many providers can enforce that the model sticks to such a fixed format."]
    },
    {
      kop: ["Twijfel naar een mens", "Doubt to a person"],
      tekst: ["AI weet niet altijd zeker wat iets is. Een mail kan een klacht én een bestelling zijn, of in een andere taal geschreven. Laat de werkstroom daarom alles waar de AI twijfelt, of wat niet in de lijst past, naar een mens sturen. Zo gaat het makkelijke werk vanzelf en ziet een mens de lastige gevallen. Komt er bijna alles bij een mens terecht, dan is je lijst te kort. Komt er nooit iets, dan is hij waarschijnlijk te zeker van zijn zaak.", "AI does not always know for sure what something is. An email can be a complaint and an order, or written in another language. So let the workflow send everything the AI doubts about, or that does not fit the list, to a person. That way the easy work goes by itself and a person sees the hard cases. If almost everything ends up with a person, your list is too short. If nothing ever does, it is probably too sure of itself."],
      bouwer: ["Begin met een werkstroom die alleen voorstelt, en laat een mens elke stap bevestigen. Pas als dat weken goed gaat, laat je het vanzelf lopen.", "Start with a workflow that only suggests, and let a person confirm every step. Only when that goes well for weeks do you let it run by itself."],
      maker: ["Je kunt de AI ook laten zeggen hoe zeker hij is, maar die zekerheid klopt niet altijd. Betrouwbaarder is meten: hoe vaak zat hij goed bij een steekproef die een mens nakeek? Zet de drempel op basis van die meting.", "You can also have the AI say how sure it is, but that certainty is not always right. More reliable is measuring: how often was it right in a sample a person checked? Set the threshold based on that measurement."]
    },
    {
      kop: ["Steekproeven", "Samples"],
      tekst: ["Ook als een werkstroom goed loopt, kijk je af en toe mee. Neem elke week een paar willekeurige gevallen en kijk of de AI het goed deed. Gaat het ineens vaker mis, bijvoorbeeld omdat klanten over een nieuw product mailen, dan zie je dat op tijd. Zonder steekproeven merk je het pas als een klant boos belt. Schrijf op hoeveel er fout waren, dan zie je na een paar maanden of het beter of slechter gaat.", "Even if a workflow runs well, you still check it now and then. Take a few random cases every week and see whether the AI did it right. If it suddenly goes wrong more often, for example because customers are emailing about a new product, you see that in time. Without samples you only notice when a customer calls angrily. Note how many were wrong, and after a few months you see whether it is getting better or worse."],
      bouwer: ["Een werkstroom die nooit wordt nagekeken, gaat ongemerkt slechter werken. Kies die gevallen echt willekeurig, en niet alleen de rare. Anders weet je niet hoe het met de gewone gevallen gaat, en dat zijn de meeste.", "A workflow that is never checked gets worse unnoticed. Pick those cases truly at random, and not only the odd ones. Otherwise you do not know how the ordinary cases are doing, and those are most of them."],
      maker: ["Houd ook bij hoeveel gevallen naar een mens gaan. Stijgt dat aandeel, dan verandert er iets in wat er binnenkomt, of is er bij de aanbieder iets aan het model veranderd.", "Also track how many cases go to a person. If that share rises, something is changing in what comes in, or something has changed in the model at the provider."]
    },
    {
      kop: ["Wat het oplevert", "What it yields"],
      tekst: ["Een goede werkstroom haalt het saaie werk weg, zodat mensen tijd hebben voor wat aandacht vraagt: de boze klant, de bijzondere bestelling, het probleem dat niemand voorzag. Reken vooraf uit hoeveel tijd het scheelt, en reken ook het nakijken en bijhouden mee. En spreek met het team af wie de werkstroom beheert. Zonder beheerder verouderen de regels, en dan loopt het vanzelf de verkeerde kant op.", "A good workflow takes away the boring work, so that people have time for what needs attention: the angry customer, the special order, the problem nobody foresaw. Work out in advance how much time it saves, and include the checking and maintaining. And agree with the team who manages the workflow. Without someone in charge the rules grow old, and then it runs the wrong way by itself."],
      bouwer: ["Een werkstroom zonder eigenaar raakt na een tijd vergeten en gaat fouten maken die niemand opmerkt. Zet daarom de naam van de beheerder in de werkstroom zelf, en een datum waarop iemand hem opnieuw bekijkt. Een vervanger hoort er ook bij.", "A workflow without an owner gets forgotten after a while and starts making mistakes nobody notices. So put the owner’s name in the workflow itself, and a date on which someone reviews it. A stand-in belongs there too."],
      maker: ["Leg ook vast wat er gebeurt als de AI-dienst niet bereikbaar is. Een goede werkstroom valt dan terug op handwerk in plaats van berichten kwijt te raken.", "Also record what happens if the AI service is unreachable. A good workflow then falls back on manual work instead of losing messages."]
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
