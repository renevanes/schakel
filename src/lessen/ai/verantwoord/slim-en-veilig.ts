import { les } from '../../les.ts';

export default les({
  slug: "ai-slim-en-veilig",
  titel: ["Slim en veilig met AI", "Smart and safe with AI"],
  doel: ["Leer waar AI goed in is, en waar je zelf moet blijven opletten.", "Learn what AI is good at, and where you must keep paying attention yourself."],
  leer: ["AI is een sterk gereedschap; jij blijft verantwoordelijk.", "AI is a strong tool; you stay responsible."],
  kaarten: [
    {
      kop: ["Waar AI goed in is", "What AI is good at"],
      tekst: ["AI is goed in tekst samenvatten, ideeën bedenken, code schrijven en een foto beschrijven. Van zulke dingen bestaan heel veel voorbeelden. Hoe meer voorbeelden het model zag, hoe beter het gaat. Bij iets nieuws of zeldzaams gaat het vaker mis. Je merkt dat bijvoorbeeld bij een vraag over je eigen dorp of een zeldzaam gerecht. Daarover stond weinig in de teksten, dus vult het de gaten op met iets dat er wel op lijkt.", "AI is good at summarising text, coming up with ideas, writing code and describing a photo. There are lots of examples of things like that. The more examples the model saw, the better it goes. With something new or rare it goes wrong more often. You notice this, for example, with a question about your own village or a rare dish. Little was written about those in the texts, so it fills the gaps with something that looks right."],
      bouwer: ["Wat vaak in de trainingsdata stond, heeft het model goed geleerd. In vaktaal: het presteert goed binnen de verdeling van zijn trainingsdata, en slechter daarbuiten. Je kunt helpen door zelf een paar voorbeelden in je vraag te zetten. Dat heet few-shot prompting.", "What appeared often in the training data, the model learned well. In technical terms: it performs well within the distribution of its training data, and worse outside it. You can help by putting a few examples in your question yourself. That is called few-shot prompting."],
      maker: ["Een model presteert het best op taken die lijken op zijn trainingsdata en waar een antwoord dat goed klinkt meestal ook goed is. Bij samenvatten en herschrijven staat de informatie al in het contextvenster.", "A model performs best on tasks that resemble its training data and where an answer that sounds right usually is right. For summarising and rewriting, the information is already in the context window."]
    },
    {
      kop: ["Waar je moet opletten", "Where you need to pay attention"],
      tekst: ["Bij feiten, rekenwerk, het nieuws van vandaag en medisch of juridisch advies kan AI heel zeker klinken en het toch fout hebben. Controleer het bij een tweede bron. Een goede tweede bron is iets waar een mens met een naam achter staat: een krant, een arts, de website van de overheid. Dezelfde vraag nog een keer aan een andere chatbot stellen telt niet mee, want die leerde vaak van dezelfde teksten. Hoe belangrijker het is, hoe meer tijd je ervoor neemt.", "With facts, arithmetic, today’s news and medical or legal advice, AI can sound very sure and still be wrong. Check it with a second source. A good second source is something with a named person behind it: a newspaper, a doctor, the government’s website. Asking another chatbot the same question does not count, because it often learned from the same texts. The more important it is, the more time you take for it."],
      bouwer: ["Zeker klinken en toch fout zijn heet hallucineren. Bij rekenwerk komt dat doordat een taalmodel tekst voorspelt en niet echt rekent. Daarom laten makers het soms een rekenmachine of een zoekmachine gebruiken. Staat er een bron bij, open die dan ook: soms staat er iets anders dan het antwoord zegt.", "Sounding certain and still being wrong is called hallucinating. With sums it happens because a language model predicts text and does not really calculate. That is why makers sometimes let it use a calculator or a search engine. If a source is given, open it: sometimes it says something different from the answer."],
      maker: ["Rekenen gaat token voor token en niet met een echte rekenmachine, tenzij het model een hulpmiddel mag gebruiken. Nieuws ligt vaak na de kennisgrens. Bij medische en juridische vragen hangt het antwoord af van details die het model niet kent.", "Arithmetic goes token by token and not with a real calculator, unless the model may use a tool. News often lies after the knowledge cutoff. For medical and legal questions the answer depends on details the model does not know."]
    },
    {
      kop: ["Wat je niet deelt", "What you do not share"],
      tekst: ["Wat je in een chatbot typt, kan bewaard worden. Deel geen wachtwoorden, adressen of dingen die alleen van jou of van anderen zijn. Je privacy is dat jij bepaalt wie wat over je weet. In Europa beschermt de privacywet AVG je gegevens. Ook een foto telt mee: op de achtergrond staat soms meer dan je denkt, zoals een naambordje of een brief op tafel. Wil je hulp bij een echte situatie, verander dan de namen; het antwoord wordt er niet slechter van.", "What you type into a chatbot may be stored. Do not share passwords, addresses or things that belong only to you or to other people. Your privacy means you decide who knows what about you. In Europe the privacy law GDPR protects your data. A photo counts too: there is sometimes more in the background than you think, such as a name plate or a letter on the table. If you want help with a real situation, change the names; the answer will not be any worse."],
      bouwer: ["Wat je typt gaat naar een server van de aanbieder, vaak in een ander land. Informatie waarmee je iemand kunt herkennen heet een persoonsgegeven. Namen vervangen door bijvoorbeeld Persoon A heet pseudonimiseren. Let op: een beroep plus een dorp kan samen toch één persoon aanwijzen.", "What you type goes to a server of the provider, often in another country. Information that lets you recognise someone is called personal data. Replacing names with, for example, Person A is called pseudonymising. Take care: a job plus a village together can still point to one person."],
      maker: ["Invoer gaat versleuteld naar de servers van de aanbieder en valt onder diens voorwaarden. In Europa beschermt de AVG (GDPR) persoonsgegevens. Een model dat lokaal op je eigen apparaat draait, stuurt niets weg.", "Input travels encrypted to the provider’s servers and falls under its terms. In Europe the GDPR protects personal data. A model that runs locally on your own device sends nothing away."]
    },
    {
      kop: ["Een voorbeeld: een spreekbeurt", "An example: a presentation"],
      tekst: ["Je maakt een spreekbeurt over haaien. Een chatbot kan je helpen met een indeling: wat eten ze, hoe jagen ze en zijn ze gevaarlijk? Dat is handig. Maar als hij schrijft dat een haai 300 tanden heeft, zoek je dat op in een boek of op de site van een aquarium. En de tekst schrijf je zelf, met wat je ervan begrijpt. Dan leer je er ook echt iets van.", "You are preparing a presentation about sharks. A chatbot can help you with an outline: what do they eat, how do they hunt and are they dangerous? That is handy. But if it writes that a shark has 300 teeth, you look it up in a book or on an aquarium’s website. And you write the text yourself, with what you understand of it. Then you really learn something too."],
      bouwer: ["Gebruik AI voor structuur en ideeën, en controleer feiten bij een betrouwbare bron. Schrijf het eindresultaat zelf: wat je zelf formuleert, onthoud je beter. Vermeld het als je AI hebt gebruikt, zoals je ook andere bronnen noemt.", "Use AI for structure and ideas, and check facts with a reliable source. Write the final result yourself: what you put into your own words, you remember better. Mention it if you used AI, as you also mention other sources."],
      maker: ["Veel scholen en werkgevers hebben regels voor AI-gebruik: wat mag, wat je vermeldt en wat je zelf moet doen. Onderzoek laat zien dat wie AI alles laat schrijven, minder onthoudt dan wie AI gebruikt om te oefenen en feedback te krijgen.", "Many schools and employers have rules for using AI: what is allowed, what you mention and what you must do yourself. Research shows that people who let AI write everything remember less than people who use AI to practise and get feedback."]
    },
    {
      kop: ["Wat er met je invoer gebeurt", "What happens to your input"],
      tekst: ["Wat je in een chatbot typt, gaat via internet naar de computers van het bedrijf. Daar wordt het verwerkt, en vaak een tijd bewaard. Sommige bedrijven gebruiken gesprekken om hun volgende model te verbeteren, tenzij je dat uitzet. Een goede regel: typ niets wat je ook niet op een ansichtkaart zou schrijven. Dat uitzetten staat meestal bij Instellingen, onder iets als Gegevens of Privacy.", "What you type into a chatbot travels over the internet to the company’s computers. There it is processed, and often kept for a while. Some companies use conversations to improve their next model, unless you switch that off. A good rule: type nothing you would not also write on a postcard. Turning that off is usually under Settings, in something like Data or Privacy."],
      bouwer: ["Je invoer wordt naar een server gestuurd en daar door het model verwerkt. Bedrijven bewaren gesprekken voor veiligheid en soms voor training. In de instellingen kun je vaak kiezen of je gesprekken voor training gebruikt mogen worden. In Europa beschermt de AVG (privacywet) je gegevens.", "Your input is sent to a server and processed there by the model. Companies keep conversations for safety and sometimes for training. In the settings you can often choose whether your conversations may be used for training. In Europe the GDPR (privacy law) protects your data."],
      maker: ["Ook als gesprekken niet voor training gebruikt worden, kunnen ze tijdelijk bewaard worden om misbruik te herkennen. Organisaties gebruiken daarom vaak een zakelijke versie met afspraken over opslag, of een model dat op hun eigen computers draait.", "Even if conversations are not used for training, they can be kept temporarily to detect misuse. Organisations therefore often use a business version with agreements about storage, or a model that runs on their own computers."]
    },
    {
      kop: ["Leren met AI, niet laten doen", "Learning with AI, not leaving it to AI"],
      tekst: ["Een chatbot kan je huiswerk of een rapport in een paar seconden maken. Maar dan heb jij niets geleerd. Je kunt hem ook anders gebruiken. Vraag hem iets uit te leggen op een andere manier. Laat hem vragen stellen om te kijken of je het snapt. Of laat hem jouw tekst nakijken en vraag waarom iets beter kan. Dan word je zelf slimmer. Het werk is dan van jou.", "A chatbot can do your homework or a report in a few seconds. But then you have learned nothing. You can also use it differently. Ask it to explain something in another way. Have it ask you questions to see whether you understand. Or let it check your text and ask why something could be better. Then you get smarter yourself. The work is then yours."],
      bouwer: ["Je onthoudt iets beter als je er zelf moeite voor doet. Laat de chatbot dus niet het werk doen, maar gebruik hem als oefenmaatje: overhoren, uitleg in andere woorden, feedback op je eigen tekst. Controleer zijn uitleg wel met een tweede bron.", "You remember something better when you make the effort yourself. So do not let the chatbot do the work, but use it as a practice partner: testing you, explaining in other words, feedback on your own text. Do check its explanation with a second source."],
      maker: ["Actief ophalen (retrieval practice) en zelf uitleggen leiden tot beter onthouden dan herlezen of overnemen. Een taalmodel als tutor werkt het best als het vragen stelt en hints geeft in plaats van antwoorden. Laat je het werk doen, dan sla je het leren over.", "Active recall (retrieval practice) and explaining yourself lead to better retention than rereading or copying. A language model as a tutor works best when it asks questions and gives hints instead of answers. If you let it do the work, you skip the learning."]
    },
    {
      kop: ["Wanneer liever geen AI", "When better not to use AI"],
      tekst: ["Soms is een chatbot niet de goede hulp. Voel je je echt niet goed of zit je met iets moeilijks, praat dan met iemand die je vertrouwt, of bel een hulplijn. Moet je zeker weten dat iets klopt, zoals een medicijn of een regel van de gemeente, vraag het dan aan iemand die het echt weet. En voor iets persoonlijks schrijf je zelf beter. Een mens kan echt luisteren.", "Sometimes a chatbot is not the right help. If you really do not feel well or are dealing with something hard, talk to someone you trust, or call a helpline. If you must be sure something is right, such as a medicine or a rule of the council, ask someone who really knows. And for something personal you write better yourself. A person can really listen."],
      bouwer: ["Een chatbot kent jou en je situatie niet, en kan zeker klinken terwijl hij gokt. Bij je gezondheid, geld of rechten hoort een deskundige mens die verantwoordelijk is. Bij gevoelens hoort echte steun van mensen om je heen.", "A chatbot does not know you or your situation, and can sound sure while guessing. Your health, money or rights call for an expert human who is responsible. Feelings call for real support from people around you."],
      maker: ["Taalmodellen zijn niet gevalideerd als medisch of juridisch hulpmiddel en dragen geen aansprakelijkheid. Bij crisis horen menselijke hulp en officiële hulplijnen. Gebruik AI hooguit om je vragen voor de deskundige voor te bereiden.", "Language models are not validated as medical or legal tools and carry no liability. A crisis calls for human help and official helplines. Use AI at most to prepare your questions for the expert."]
    }
  ],
  proef: {
    w: "sort",
    kop: ["Proefje: wat laat je AI doen?", "Try it: what do you let AI do?"],
    tekst: ["Kies bij elke taak: AI doet het, met AI maar controleer zelf, of niet delen.", "Choose for each task: AI does it, with AI but check yourself, or do not share."],
    opdracht: ["Zet alle zes taken goed.", "Place all six tasks correctly."]
  },
  vragen: [
    {
      q: ["Een chatbot noemt een datum uit de geschiedenis. Wat doe je?", "A chatbot gives a date from history. What do you do?"],
      opts: [
        ["Controleren bij een tweede bron", "Check it with a second source"],
        ["Meteen in je werkstuk zetten", "Put it straight into your report"],
        ["Niets, chatbots weten alles", "Nothing, chatbots know everything"],
        ["Dezelfde chatbot om precies dezelfde datum vragen", "Ask the same chatbot for exactly the same date again"]
      ],
      a: 0,
      why: ["Feiten kunnen fout zijn, ook als ze zeker klinken.", "Facts can be wrong, even when they sound sure."]
    },
    {
      q: ["Mag je je wachtwoord aan een chatbot geven om te helpen inloggen?", "May you give your password to a chatbot to help you log in?"],
      opts: [
        ["Nee, nooit", "No, never"],
        ["Ja, als hij het vraagt", "Yes, if it asks"],
        ["Alleen op school", "Only at school"],
        ["Ja, als je het wachtwoord na afloop uit de chat wist", "Yes, if you delete the password from the chat afterwards"]
      ],
      a: 0,
      why: ["Een wachtwoord deel je met niemand, ook niet met een AI.", "You share a password with nobody, not with an AI either."]
    },
    {
      q: ["Waar is AI meestal goed in?", "What is AI usually good at?"],
      opts: [
        ["Een lange tekst samenvatten", "Summarising a long text"],
        ["Ideeën bedenken", "Coming up with ideas"],
        ["Weten wat er vandaag in het nieuws is", "Knowing what is in the news today"],
        ["Altijd foutloos rekenen", "Always calculating without mistakes"]
      ],
      a: [0, 1],
      why: ["Van samenvatten en ideeën bedenken heeft een taalmodel heel veel voorbeelden gezien. Bij het nieuws van vandaag en bij rekenwerk kan het heel zeker klinken en het toch fout hebben.", "A language model has seen lots of examples of summarising and coming up with ideas. With today’s news and with calculations it can sound very sure and still be wrong."],
      kind: "multiple"
    }
  ],
  kern: [
    ["AI is goed in samenvatten, ideeën bedenken en code schrijven.", "AI is good at summarising, coming up with ideas and writing code."],
    ["Bij feiten, rekenwerk en advies kan het zeker klinken en toch fout zijn: controleer het.", "With facts, calculations and advice it can sound sure and still be wrong: check it."],
    ["Wat je in een chatbot typt kan bewaard worden, dus deel geen wachtwoorden, adressen of privézaken.", "What you type into a chatbot may be stored, so do not share passwords, addresses or private matters."]
  ]
});
