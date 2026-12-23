import { les } from '../../les';

export default les({
  slug: "ai-vak-praktijk-een-model-aanroepen",
  titel: ["Een taalmodel aanroepen", "Calling a language model"],
  doel: ["Ontdek wat er gebeurt als een app een taalmodel een vraag stelt: het bericht, de instructie en wat terugkomt.", "Discover what happens when an app asks a language model a question: the message, the instruction and what comes back."],
  leer: ["Een app praat met een taalmodel via een API. Hij stuurt een bericht met een vaste systeeminstructie en het gesprek tot nu toe, en krijgt een antwoord terug. Het model onthoudt zelf niets: elke keer stuurt de app het hele gesprek opnieuw mee.", "An app talks to a language model through an API. It sends a message with a fixed system instruction and the conversation so far, and gets an answer back. The model remembers nothing itself: every time the app sends the whole conversation again."],
  kaarten: [
    {
      kop: ["Een vraag over internet", "A question over the internet"],
      tekst: ["Een app met een chatbot erin heeft het taalmodel meestal niet zelf. Hij stuurt je vraag over internet naar een API van een aanbieder, die het model draait. Een paar seconden later komt het antwoord terug, en de app laat het zien. Een API is een soort loket voor programma’s: je levert een bericht in een vaste vorm in en krijgt er een terug. Valt het loket uit, dan doet de chatbot in je app het dus ook even niet.", "An app with a chatbot inside usually does not have the language model itself. It sends your question over the internet to an API of a provider, which runs the model. A few seconds later the answer comes back, and the app shows it. An API is a kind of counter for programs: you hand in a message in a fixed form and get one back. So if the counter goes down, the chatbot in your app stops working for a while too."],
      bouwer: ["Zo’n bericht is gewone tekst in een vaste vorm, met een lijst van beurten: wie zei wat. De app zet er ook bij welk model hij wil en hoe lang het antwoord hooguit mag zijn.", "Such a message is ordinary text in a fixed form, with a list of turns: who said what. The app also adds which model it wants and how long the answer may be at most."],
      maker: ["Het bericht is meestal JSON met een lijst messages, elk met een rol (system, user, assistant) en inhoud. Het antwoord bevat de tekst, de reden dat het model stopte en het aantal woordstukjes in en uit, waarmee de aanbieder de rekening maakt.", "The message is usually JSON with a list of messages, each with a role (system, user, assistant) and content. The answer contains the text, the reason the model stopped and the number of tokens in and out, which the provider uses to bill."]
    },
    {
      kop: ["Een vaste instructie vooraf", "A fixed instruction up front"],
      tekst: ["Bovenaan elk bericht zet de app een systeeminstructie: wie het model is en hoe het moet antwoorden. Bijvoorbeeld: je helpt klanten van een fietsenwinkel, antwoord kort en verwijs bij twijfel naar een medewerker. De gebruiker ziet die instructie niet. Zie het als het briefje dat een invaller op de eerste dag krijgt. Schrijf er vooral in wat er moet gebeuren als iets onduidelijk is, want daar gaat het anders mis.", "At the top of every message the app puts a system instruction: who the model is and how it should answer. For example: you help customers of a bike shop, answer briefly and refer to a staff member when in doubt. The user does not see that instruction. See it as the note a stand-in gets on the first day. Above all, write down what should happen when something is unclear, because that is where it goes wrong otherwise."],
      bouwer: ["Met een goede systeeminstructie stuur je de toon, de lengte en wat het model wel en niet doet. Het blijft wel een verzoek: een model volgt hem meestal, maar niet altijd.", "With a good system instruction you steer the tone, the length and what the model does and does not do. It is still a request: a model usually follows it, but not always."],
      maker: ["Zet in de systeeminstructie wat vaststaat (rol, regels, vorm van het antwoord) en houd hem kort. Lange lijsten met verboden werken slechter dan duidelijke voorbeelden. Geheimen horen er niet in: met slimme vragen kan een gebruiker hem vaak toch boven water krijgen.", "Put what is fixed (role, rules, form of the answer) in the system instruction and keep it short. Long lists of prohibitions work worse than clear examples. Secrets do not belong in it: with clever questions a user can often still dig it up."]
    },
    {
      kop: ["Het model onthoudt niets", "The model remembers nothing"],
      tekst: ["Een taalmodel onthoudt niets tussen twee vragen. Dat het toch een gesprek lijkt, komt doordat de app bij elke nieuwe vraag het hele gesprek tot nu toe opnieuw meestuurt. Het model leest alles weer van voren af aan. Het lijkt op een arts die voor elk gesprek je hele dossier leest. Als maker kun je daardoor ook zelf kiezen wat je weglaat, zoals oude berichten die er niet meer toe doen.", "A language model remembers nothing between two questions. That it still seems like a conversation is because the app sends the whole conversation so far again with every new question. The model reads everything again from the start. It is like a doctor who reads your whole file before each conversation. As the maker you can therefore also choose what to leave out, such as old messages that no longer matter."],
      bouwer: ["Daardoor wordt elke vraag in een lang gesprek duurder en trager: er gaan steeds meer woordstukjes heen. Past het gesprek niet meer in het contextvenster, dan moet de app oude stukken weglaten of samenvatten.", "That makes every question in a long conversation more expensive and slower: more and more tokens go along. If the conversation no longer fits in the context window, the app has to leave out or summarise old parts."],
      maker: ["Aanbieders bewaren het begin van een bericht dat steeds gelijk is, zoals de systeeminstructie, tijdelijk in een tussengeheugen. Dan kost dat stuk bij de volgende vraag een fractie van de prijs. Zet daarom wat vaststaat altijd vooraan en wat verandert achteraan.", "Providers temporarily keep the start of a message that is always the same, like the system instruction, in a cache. Then that part costs a fraction of the price at the next question. So always put what is fixed at the front and what changes at the back."]
    },
    {
      kop: ["Knoppen aan de aanroep", "Knobs on the call"],
      tekst: ["Bij de aanroep kun je een paar dingen instellen. Hoe lang het antwoord hooguit mag zijn. Hoe vrij het model mag kiezen: precies en voorspelbaar, of met meer afwisseling. En of het antwoord in een vaste vorm moet komen, zoals een lijstje met velden. Voor een formulier kies je streng en vast, voor een lijst met namen voor een kat mag het losser. Begin met de standaard en draai aan één knop tegelijk, anders weet je niet wat hielp.", "With the call you can set a few things. How long the answer may be at most. How freely the model may choose: precise and predictable, or with more variety. And whether the answer must come in a fixed form, like a list with fields. For a form you choose strict and fixed, for a list of names for a cat it can be looser. Start with the defaults and turn one setting at a time, or you will not know what helped."],
      heel: ['maker'], bouwer: ["Die vrijheid is de temperatuur die je bij taalmodellen al tegenkwam. Voor een klantenservice zet je hem laag, voor ideeën bedenken hoger.", "That freedom is the temperature you already met with language models. For customer service you set it low, for coming up with ideas higher."],
      maker: ["Een vaste vorm vraag je met een schema: het model mag dan alleen JSON maken met precies die velden. De aanbieder dwingt dat af tijdens het kiezen van woordstukjes, dus je app hoeft geen kapotte antwoorden meer op te vangen.", "You ask for a fixed form with a schema: the model may then only produce JSON with exactly those fields. The provider enforces that while choosing tokens, so your app no longer has to catch broken answers."]
    },
    {
      kop: ["Woord voor woord binnen", "Word by word coming in"],
      tekst: ["Een antwoord van een paar honderd woorden duurt een paar seconden. Daarom laten de meeste apps het al zien terwijl het binnenkomt, woord voor woord. Zo hoef je niet te wachten tot alles klaar is. Dat voelt sneller, ook al duurt het geheel net zo lang. Er zit wel een addertje onder het gras: wat er al staat, kun je niet meer tegenhouden. Moet een antwoord eerst gekeurd worden, dan toon je het pas als het helemaal af is.", "An answer of a few hundred words takes a few seconds. That is why most apps already show it while it comes in, word by word. That way you do not have to wait until everything is ready. That feels faster, even though the whole takes just as long. There is a catch, though: what is already on the screen you can no longer hold back. If an answer must be checked first, you only show it when it is completely finished."],
      bouwer: ["De app houdt de verbinding open en krijgt telkens een klein stukje binnen. Twee getallen tellen: hoe lang het duurt tot het eerste stukje, en hoeveel stukjes per seconde daarna.", "The app keeps the connection open and keeps receiving a small piece. Two numbers count: how long it takes until the first piece, and how many pieces per second after that."],
      maker: ["Een typisch groot model geeft het eerste woordstukje na een halve tot twee seconden en daarna 50 tot 150 per seconde. Gaat er onderweg iets mis, zoals een time-out of een te volle aanbieder, dan moet je app het netjes opnieuw proberen, met steeds langere pauzes.", "A typical large model gives the first token after half a second to two seconds and then 50 to 150 per second. If something goes wrong on the way, like a timeout or an overloaded provider, your app has to retry neatly, with longer and longer pauses."]
    },
    {
      kop: ["Reken mee: een lang gesprek", "Work it out: a long conversation"],
      tekst: ["Omdat het model niets onthoudt, stuurt de app bij elke beurt het hele gesprek opnieuw. Stel dat elke beurt 200 stukjes toevoegt. Bij beurt 1 stuur je 200 stukjes, bij beurt 2 al 400, bij beurt 10 zelfs 2000. Over tien beurten samen is dat 11.000 stukjes invoer. Een lang gesprek wordt dus steeds duurder en trager, ook als je korte vragen stelt.", "Because the model remembers nothing, the app sends the whole conversation again with every turn. Suppose each turn adds 200 pieces. At turn 1 you send 200 pieces, at turn 2 already 400, at turn 10 even 2000. Over ten turns together that is 11,000 pieces of input. So a long conversation keeps getting more expensive and slower, even if you ask short questions."],
      bouwer: ["De invoer groeit met elke beurt: 200 × (1 + 2 + … + 10) = 200 × 55 = 11.000 stukjes. Veel aanbieders bewaren het begin van een gesprek even, zodat herhaalde invoer goedkoper en sneller is. Begin bij een nieuw onderwerp daarom liever een nieuw gesprek.", "The input grows with every turn: 200 × (1 + 2 + … + 10) = 200 × 55 = 11,000 pieces. Many providers keep the beginning of a conversation for a while, so repeated input is cheaper and faster. When starting a new topic it is therefore better to start a new conversation."],
      maker: ["Bij n beurten van k tokens is de totale invoer k · n(n + 1)/2, kwadratisch in n. Prompt caching hergebruikt de KV-cache van een identiek voorvoegsel; gecachte invoertokens kosten bij veel aanbieders rond een tiende. Zet daarom vaste delen (systeeminstructie, documenten) vooraan.", "For n turns of k tokens the total input is k · n(n + 1)/2, quadratic in n. Prompt caching reuses the KV cache of an identical prefix; cached input tokens cost around a tenth at many providers. That is why you put fixed parts (system instruction, documents) at the front."]
    }
  ],
  proef: {
    w: "praktijkAanroep",
    kop: ["Van vraag tot antwoord", "From question to answer"],
    tekst: ["Zet op volgorde wat er gebeurt als een app het model een vraag stelt.", "Put in order what happens when an app asks the model a question."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Hoe lijkt het alsof een taalmodel een gesprek onthoudt?", "How does it seem as if a language model remembers a conversation?"],
      opts: [
        ["De app stuurt elke keer het hele gesprek mee", "The app sends the whole conversation along every time"],
        ["Het model schrijft elk gesprek in zijn gewichten", "The model writes every conversation into its weights"],
        ["De aanbieder bewaart een kopie van jouw brein", "The provider keeps a copy of your brain"],
        ["Het model zoekt je oude gesprekken op internet op", "The model looks up your old conversations on the internet"]
      ],
      a: 0,
      why: ["Het model zelf onthoudt niets tussen twee vragen.", "The model itself remembers nothing between two questions."]
    },
    {
      q: ["Wat zet je in de systeeminstructie?", "What do you put in the system instruction?"],
      opts: [
        ["Wie het model is en hoe het moet antwoorden", "Who the model is and how it should answer"],
        ["Het wachtwoord van de database, zodat het model erbij kan", "The database password, so the model can get to it"],
        ["De vraag die de gebruiker net heeft getypt", "The question the user has just typed"],
        ["Een lijst met alle klanten en hun adressen", "A list of all customers and their addresses"]
      ],
      a: 0,
      why: ["Vaste regels en rol vooraf; geheimen horen er niet in.", "Fixed rules and role up front; secrets do not belong in it."]
    },
    {
      q: ["Waarom wordt elke vraag in een lang gesprek duurder?", "Why does every question in a long conversation get more expensive?"],
      opts: [
        ["Er gaan steeds meer woordstukjes mee", "More and more tokens go along"],
        ["De aanbieder rekent extra voor trouwe klanten", "The provider charges extra for loyal customers"],
        ["Het model wordt moe van lange gesprekken", "The model gets tired of long conversations"],
        ["Elke vraag krijgt automatisch een langer antwoord", "Every question automatically gets a longer answer"]
      ],
      a: 0,
      why: ["Je betaalt per woordstukje dat erin en eruit gaat.", "You pay per token going in and out."]
    }
  ],
  kern: [
    ["Een app stuurt een systeeminstructie en het gesprek via een API naar het model.", "An app sends a system instruction and the conversation to the model through an API."],
    ["Het model onthoudt niets: het hele gesprek gaat elke keer opnieuw mee.", "The model remembers nothing: the whole conversation goes along again every time."],
    ["Zet wat vaststaat vooraan, dan kan de aanbieder het goedkoop hergebruiken.", "Put what is fixed at the front, so the provider can reuse it cheaply."]
  ]
});
